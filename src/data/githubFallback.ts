import type {
  GithubContributionDay,
  GithubContributionsPayload,
} from "@/types/portfolio";

export function buildGithubFallback(): GithubContributionsPayload {
  const weeks: { days: GithubContributionDay[] }[] = [];
  const end = new Date("2026-12-28T00:00:00Z");
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - 52 * 7 + 1);

  let total = 0;
  for (let w = 0; w < 52; w++) {
    const days: GithubContributionDay[] = [];
    for (let d = 0; d < 7; d++) {
      const current = new Date(start);
      current.setUTCDate(start.getUTCDate() + w * 7 + d);
      const iso = current.toISOString().slice(0, 10);
      // Deterministic realistic activity pattern weighted toward recent months
      const wave = (w * 7 + d * 3 + (w % 5) * 2) % 11;
      const recentBoost = w > 30 ? 1 : 0;
      const level = (
        wave < 4
          ? 0
          : wave < 7
            ? 1
            : wave < 9
              ? Math.min(4, 2 + recentBoost)
              : Math.min(4, 3 + recentBoost)
      ) as 0 | 1 | 2 | 3 | 4;
      const count = level === 0 ? 0 : level * 2 + (d % 2);
      total += count;
      days.push({ date: iso, count, level });
    }
    weeks.push({ days });
  }

  return {
    username: "aprioadam09",
    totalContributions: total,
    weeks,
    isFallback: true,
    fetchedAt: "2026-12-28T00:00:00.000Z",
  };
}
