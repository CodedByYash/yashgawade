import { cacheLife } from "next/cache";

export type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type Contributions = { total: number; days: Day[] };

const USER = "CodedByYash";

/** Last year of contributions, cached for a few hours. Returns null when GitHub can't be reached. */
export async function getContributions(): Promise<Contributions | null> {
  "use cache";
  cacheLife("hours");
  if (process.env.CONTRIB_FIXTURE === "1") return fixture();
  try {
    // Public JSON mirror of the profile graph (same numbers GitHub shows).
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`);
    if (res.ok) {
      const data = (await res.json()) as { total?: Record<string, number>; contributions: Day[] };
      const days = data.contributions;
      if (days?.length) {
        return { total: days.reduce((n, d) => n + d.count, 0), days };
      }
    }
  } catch {}
  try {
    // Fallback: the HTML fragment GitHub itself uses on the profile page.
    const res = await fetch(`https://github.com/users/${USER}/contributions`);
    if (!res.ok) return null;
    const html = await res.text();
    const cells = [...html.matchAll(/<td[^>]*data-date="([\d-]+)"[^>]*data-level="(\d)"[^>]*>/g)];
    const tips = new Map<string, number>();
    for (const m of html.matchAll(/for="([^"]+)"[^>]*>\s*(No|\d+) contributions?/g)) {
      tips.set(m[1], m[2] === "No" ? 0 : Number(m[2]));
    }
    const ids = [...html.matchAll(/<td[^>]*data-date="([\d-]+)"[^>]*id="([^"]+)"/g)];
    const idOf = new Map(ids.map((m) => [m[1], m[2]]));
    const days = cells
      .map((m) => ({
        date: m[1],
        level: Number(m[2]) as Day["level"],
        count: tips.get(idOf.get(m[1]) ?? "") ?? 0,
      }))
      .sort((a, b) => a.date.localeCompare(b.date));
    return days.length ? { total: days.reduce((n, d) => n + d.count, 0), days } : null;
  } catch {
    return null;
  }
}

/** Synthetic year of activity, only for local layout checks (CONTRIB_FIXTURE=1). */
function fixture(): Contributions {
  const days: Day[] = [];
  const end = new Date(Date.UTC(2026, 11, 18));
  for (let i = 364; i >= 0; i--) {
    const d = new Date(end.getTime() - i * 86_400_000);
    const r = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
    const count = r < 0.45 ? 0 : Math.floor(r * 9);
    days.push({ date: d.toISOString().slice(0, 10), count, level: (count === 0 ? 0 : Math.min(4, Math.ceil(count / 2))) as Day["level"] });
  }
  return { total: days.reduce((n, d) => n + d.count, 0), days };
}
