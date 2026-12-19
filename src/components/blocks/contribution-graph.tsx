import { Band, SectionHeading } from "@/components/panel";
import { Reveal } from "@/components/motion";
import { getContributions } from "@/lib/github-contributions";

const CELL = 11;
const GAP = 3;
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// Level 0 is a faint box; 1–4 are the foreground colour at rising strength.
const levelFill = ["var(--chip)", "color-mix(in srgb, var(--foreground) 25%, transparent)", "color-mix(in srgb, var(--foreground) 50%, transparent)", "color-mix(in srgb, var(--foreground) 75%, transparent)", "var(--foreground)"];

/** GitHub contribution graph for the last year. Renders nothing if GitHub can't be reached. */
export async function ContributionGraph() {
  const data = await getContributions();
  if (!data) return null;

  // Columns are weeks starting on Sunday; pad the first week so days land on the right row.
  const first = new Date(`${data.days[0].date}T00:00:00Z`).getUTCDay();
  const cells: (typeof data.days[number] | null)[] = [...Array(first).fill(null), ...data.days];
  const weeks = Math.ceil(cells.length / 7);
  const width = weeks * (CELL + GAP) - GAP;
  const top = 16;
  const height = 7 * (CELL + GAP) - GAP + top;

  const labels: { x: number; text: string }[] = [];
  let lastMonth = -1;
  for (let w = 0; w < weeks; w++) {
    const day = cells[w * 7] ?? cells[w * 7 + 1];
    if (!day) continue;
    const m = new Date(`${day.date}T00:00:00Z`).getUTCMonth();
    if (m !== lastMonth) {
      if (lastMonth !== -1 || w === 0) labels.push({ x: w * (CELL + GAP), text: months[m] });
      lastMonth = m;
    }
  }

  return (
    <section aria-labelledby="contributions">
      <SectionHeading id="contributions">Contributions</SectionHeading>
      <Band edge="none" columnClassName="px-4 py-4">
        <p className="font-mono text-xs text-label">
          {data.total.toLocaleString("en-IN")} contributions in the last year ·{" "}
          <a href="https://github.com/CodedByYash" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground">
            @CodedByYash
          </a>
        </p>
        {/* direction: rtl starts the scroller at the right edge, so phones open on the latest weeks */}
        <div className="mt-3 overflow-x-auto pb-2 [direction:rtl]" data-lenis-prevent>
        <Reveal as="div" kind="fade" className="w-max min-w-[640px] [direction:ltr]">
          <svg
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label={`${data.total} GitHub contributions in the last year`}
            className="min-w-[640px]"
          >
            {labels.map((l) => (
              <text key={l.x} x={l.x} y={10} className="fill-label font-mono" fontSize={10}>
                {l.text}
              </text>
            ))}
            {cells.map((d, i) =>
              d ? (
                <rect
                  key={d.date}
                  x={Math.floor(i / 7) * (CELL + GAP)}
                  y={top + (i % 7) * (CELL + GAP)}
                  width={CELL}
                  height={CELL}
                  rx={2}
                  fill={levelFill[d.level]}
                  stroke="var(--chip-line)"
                  strokeWidth={0.5}
                >
                  <title>{`${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}`}</title>
                </rect>
              ) : null,
            )}
          </svg>
        </Reveal>
        </div>
        <div className="mt-1 flex items-center justify-end gap-1.5 font-mono text-[10px] text-label">
          Less
          {levelFill.map((f, i) => (
            <span key={i} aria-hidden className="size-2.5 rounded-[2px] border border-chip-line" style={{ background: f }} />
          ))}
          More
        </div>
      </Band>
    </section>
  );
}
