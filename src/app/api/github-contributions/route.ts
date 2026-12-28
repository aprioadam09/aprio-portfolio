import { NextResponse } from "next/server";
import { buildGithubFallback } from "@/data/githubFallback";
import type {
  GithubContributionDay,
  GithubContributionsPayload,
} from "@/types/portfolio";

const GITHUB_USERNAME = "aprioadam09";
const CACHE_TTL_MS = 60 * 60 * 1000;

interface JogruberResponse {
  total?: Record<string, number>;
  contributions?: { date: string; count: number; level: number }[];
}

let cachedPayload: { data: GithubContributionsPayload; expiresAt: number } | null =
  null;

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

export async function GET() {
  const now = Date.now();
  if (cachedPayload && cachedPayload.expiresAt > now) {
    return NextResponse.json(cachedPayload.data, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
      { signal: controller.signal, cache: "no-store" },
    );
    clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`Upstream status ${res.status}`);
    }

    const raw = (await res.json()) as JogruberResponse;
    if (!Array.isArray(raw.contributions) || raw.contributions.length === 0) {
      throw new Error("Empty contributions array");
    }

    const total =
      typeof raw.total?.lastYear === "number"
        ? raw.total.lastYear
        : raw.contributions.reduce((acc, item) => acc + (item.count || 0), 0);

    const payload: GithubContributionsPayload = {
      username: GITHUB_USERNAME,
      totalContributions: total,
      weeks: groupIntoWeeks(raw.contributions),
      isFallback: false,
      fetchedAt: new Date().toISOString(),
    };

    cachedPayload = { data: payload, expiresAt: now + CACHE_TTL_MS };

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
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
