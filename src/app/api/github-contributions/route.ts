import { NextResponse } from "next/server";
import { buildGithubFallback } from "@/data/githubFallback";
import type {
  GithubContributionDay,
  GithubContributionsPayload,
} from "@/types/portfolio";

const GITHUB_USERNAME = "aprioadam09";
const CACHE_TTL_MS = 15 * 60 * 1000;
const FETCH_TIMEOUT_MS = 6500;

interface JogruberResponse {
  total?: Record<string, number>;
  contributions?: { date: string; count: number; level: number }[];
}

interface GraphQLWeek {
  contributionDays: {
    date: string;
    contributionCount: number;
    contributionLevel: string;
  }[];
}

interface RepoNode {
  owner: { login: string };
  name: string;
  pushedAt: string;
  defaultBranchRef: { name: string } | null;
}

interface BranchCommitNode {
  oid: string;
  committedDate?: string;
}

interface BranchRepoResult {
  defaultBranchRef?: {
    name: string;
    target?: { history?: { nodes?: BranchCommitNode[] } };
  } | null;
  refs?: {
    nodes?: {
      name: string;
      target?: { history?: { nodes?: BranchCommitNode[] } };
    }[];
  };
}

let cachedPayload: { data: GithubContributionsPayload; expiresAt: number } | null =
  null;
let inFlightPromise: Promise<GithubContributionsPayload> | null = null;

function mapGraphqlLevel(level: string): 0 | 1 | 2 | 3 | 4 {
  switch (level) {
    case "FIRST_QUARTILE":
      return 1;
    case "SECOND_QUARTILE":
      return 2;
    case "THIRD_QUARTILE":
      return 3;
    case "FOURTH_QUARTILE":
      return 4;
    default:
      return 0;
  }
}

function recalcIntensityLevels(weeks: { days: GithubContributionDay[] }[]) {
  let maxCount = 0;
  for (const w of weeks) {
    for (const d of w.days) {
      if (d.count > maxCount) maxCount = d.count;
    }
  }
  if (maxCount === 0) return;
  for (const w of weeks) {
    for (const d of w.days) {
      if (d.count <= 0) {
        d.level = 0;
      } else {
        const ratio = d.count / maxCount;
        if (ratio <= 0.25) d.level = 1;
        else if (ratio <= 0.5) d.level = 2;
        else if (ratio <= 0.75) d.level = 3;
        else d.level = 4;
      }
    }
  }
}

async function graphqlRequest<T>(
  token: string,
  query: string,
  variables: Record<string, unknown>,
): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query, variables }),
      signal: controller.signal,
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`GitHub GraphQL ${res.status}`);
    return (await res.json()) as T;
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Fetches unique commits authored by the user on non-default branches across
 * owned & collaborator/organization repos over the last 365 days, deduplicated
 * by commit SHA against each repo's default branch so nothing is double-counted.
 */
async function fetchExtraNonDefaultBranchCounts(
  token: string,
  authorId: string,
  repos: RepoNode[],
  sinceIso: string,
): Promise<Map<string, number>> {
  const extraByDate = new Map<string, number>();
  const activeRepos = repos
    .filter((r) => r.pushedAt >= sinceIso && r.owner?.login && r.name)
    .slice(0, 20);

  if (activeRepos.length === 0) return extraByDate;

  const repoFragments = activeRepos
    .map(
      (repo, idx) => `
      r${idx}: repository(owner: ${JSON.stringify(repo.owner.login)}, name: ${JSON.stringify(repo.name)}) {
        defaultBranchRef {
          name
          target {
            ... on Commit {
              history(first: 100, since: $since, author: { id: $authorId }) {
                nodes { oid }
              }
            }
          }
        }
        refs(refPrefix: "refs/heads/", first: 15) {
          nodes {
            name
            target {
              ... on Commit {
                history(first: 100, since: $since, author: { id: $authorId }) {
                  nodes { oid committedDate }
                }
              }
            }
          }
        }
      }`,
    )
    .join("\n");

  const query = `
    query($since: GitTimestamp!, $authorId: ID!) {
      ${repoFragments}
    }
  `;

  try {
    const json = await graphqlRequest<{
      data?: Record<string, BranchRepoResult | null>;
    }>(token, query, { since: sinceIso, authorId });

    const data = json?.data;
    if (!data) return extraByDate;

    const seenExtraShas = new Set<string>();

    for (const repoResult of Object.values(data)) {
      if (!repoResult) continue;
      const defaultName = repoResult.defaultBranchRef?.name ?? "";
      const defaultShas = new Set<string>(
        (repoResult.defaultBranchRef?.target?.history?.nodes ?? [])
          .map((n) => n?.oid)
          .filter((oid): oid is string => Boolean(oid)),
      );

      for (const ref of repoResult.refs?.nodes ?? []) {
        if (!ref || ref.name === defaultName) continue;
        for (const commit of ref.target?.history?.nodes ?? []) {
          if (!commit?.oid || !commit.committedDate) continue;
          if (defaultShas.has(commit.oid) || seenExtraShas.has(commit.oid)) {
            continue;
          }
          seenExtraShas.add(commit.oid);
          const dateKey = new Intl.DateTimeFormat("en-CA", {
            timeZone: "Asia/Jakarta",
          }).format(new Date(commit.committedDate));
          extraByDate.set(dateKey, (extraByDate.get(dateKey) ?? 0) + 1);
        }
      }
    }
  } catch {
    // Non-fatal: if token lacks repo scope or rate-limited, keep base calendar intact
  }

  return extraByDate;
}

async function fetchViaGraphQL(
  token: string,
): Promise<GithubContributionsPayload> {
  const baseQuery = `
    query($login: String!) {
      viewer {
        repositories(
          first: 40
          affiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]
          orderBy: { field: PUSHED_AT, direction: DESC }
        ) {
          nodes {
            owner { login }
            name
            pushedAt
            defaultBranchRef { name }
          }
        }
      }
      user(login: $login) {
        id
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  const json = await graphqlRequest<{
    data?: {
      viewer?: { repositories?: { nodes?: RepoNode[] } };
      user?: {
        id?: string;
        contributionsCollection?: {
          contributionCalendar?: {
            totalContributions: number;
            weeks: GraphQLWeek[];
          };
        };
      };
    };
  }>(token, baseQuery, { login: GITHUB_USERNAME });

  const user = json?.data?.user;
  const cal = user?.contributionsCollection?.contributionCalendar;
  if (!cal || !Array.isArray(cal.weeks)) {
    throw new Error("Invalid GraphQL calendar payload");
  }

  const weeks = cal.weeks.slice(-53).map((w) => ({
    days: w.contributionDays.map((d) => ({
      date: d.date,
      count: d.contributionCount,
      level: mapGraphqlLevel(d.contributionLevel),
    })),
  }));

  let totalContributions = Number(cal.totalContributions) || 0;

  // Merge non-default branch commits from owned + collaborator repos (SHA-deduplicated)
  const firstDate = weeks[0]?.days[0]?.date;
  const repos = (json?.data?.viewer?.repositories?.nodes ?? []).filter(Boolean);
  if (user?.id && firstDate && repos.length > 0) {
    const sinceIso = `${firstDate}T00:00:00Z`;
    const extraByDate = await fetchExtraNonDefaultBranchCounts(
      token,
      user.id,
      repos,
      sinceIso,
    );

    if (extraByDate.size > 0) {
      let addedTotal = 0;
      for (const week of weeks) {
        for (const day of week.days) {
          const extra = extraByDate.get(day.date);
          if (extra && extra > 0) {
            day.count += extra;
            addedTotal += extra;
          }
        }
      }
      if (addedTotal > 0) {
        totalContributions += addedTotal;
        recalcIntensityLevels(weeks);
      }
    }
  }

  return {
    username: GITHUB_USERNAME,
    totalContributions,
    weeks,
    isFallback: false,
    fetchedAt: new Date().toISOString(),
  };
}

function groupIntoWeeks(
  items: { date: string; count: number; level: number }[],
): { days: GithubContributionDay[] }[] {
  const weeks: { days: GithubContributionDay[] }[] = [];
  let currentWeek: GithubContributionDay[] = [];

  for (const item of items) {
    const level = Math.max(0, Math.min(4, Number(item.level) || 0)) as
      | 0
      | 1
      | 2
      | 3
      | 4;
    currentWeek.push({
      date: String(item.date),
      count: Math.max(0, Number(item.count) || 0),
      level,
    });
    if (currentWeek.length === 7) {
      weeks.push({ days: currentWeek });
      currentWeek = [];
    }
  }
  if (currentWeek.length > 0) {
    weeks.push({ days: currentWeek });
  }
  return weeks.slice(-53);
}

async function fetchViaPublicApi(): Promise<GithubContributionsPayload> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
      { signal: controller.signal, cache: "no-store" },
    );
    if (!res.ok) throw new Error(`Upstream status ${res.status}`);

    const raw = (await res.json()) as JogruberResponse;
    if (!Array.isArray(raw.contributions) || raw.contributions.length === 0) {
      throw new Error("Empty contributions array");
    }

    const total =
      typeof raw.total?.lastYear === "number"
        ? raw.total.lastYear
        : raw.contributions.reduce((acc, item) => acc + (item.count || 0), 0);

    return {
      username: GITHUB_USERNAME,
      totalContributions: total,
      weeks: groupIntoWeeks(raw.contributions),
      isFallback: false,
      fetchedAt: new Date().toISOString(),
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

async function loadContributions(): Promise<GithubContributionsPayload> {
  const token = process.env.GITHUB_TOKEN;
  return token ? fetchViaGraphQL(token) : fetchViaPublicApi();
}

export async function GET() {
  const now = Date.now();
  if (cachedPayload && cachedPayload.expiresAt > now) {
    return NextResponse.json(cachedPayload.data, {
      headers: {
        "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600",
      },
    });
  }

  try {
    // Coalesce concurrent requests during cache miss
    if (!inFlightPromise) {
      inFlightPromise = loadContributions().finally(() => {
        inFlightPromise = null;
      });
    }
    const payload = await inFlightPromise;
    cachedPayload = { data: payload, expiresAt: Date.now() + CACHE_TTL_MS };

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600",
      },
    });
  } catch {
    const fallback = buildGithubFallback();
    return NextResponse.json(fallback, {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
      },
    });
  }
}
