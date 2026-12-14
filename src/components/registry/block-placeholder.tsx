import type { PlaceholderKind } from "@/registry/block-meta";

/* Wireframes: dashed outlines and soft bars drawn from the site's own tokens,
 * so each card has a quiet picture of its block before the live one loads. */

const bar = "fill-(--chip-line)";
const soft = "fill-(--chip)";
const line = "stroke-(--chip-line)";

function Bars({ x, y, widths, h = 7, gap = 13 }: { x: number; y: number; widths: number[]; h?: number; gap?: number }) {
  return (
    <>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height={h} rx={1.5} className={bar} />
      ))}
    </>
  );
}

function Chip({ x, y, w }: { x: number; y: number; w: number }) {
  return <rect x={x} y={y} width={w} height={20} className={`${soft} ${line}`} strokeDasharray="3 3" />;
}

function Shapes({ kind }: { kind: PlaceholderKind }) {
  switch (kind) {
    case "profile":
      return (
        <>
          <circle cx={70} cy={100} r={38} className={`${soft} ${line}`} strokeDasharray="4 4" />
          <rect x={130} y={72} width={180} height={18} rx={2} className={bar} />
          <circle cx={322} cy={81} r={7} className={bar} />
          <rect x={130} y={102} width={190} height={7} rx={1.5} className={bar} />
          <rect x={130} y={116} width={130} height={7} rx={1.5} className={bar} />
        </>
      );
    case "contact":
      return (
        <>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={40} y={52 + i * 36} width={22} height={22} className={`${soft} ${line}`} />
              <rect x={74} y={58 + i * 36} width={[110, 90, 130][i]} height={8} rx={1.5} className={bar} />
            </g>
          ))}
          {[0, 1].map((i) => (
            <g key={i}>
              <rect x={220} y={52 + i * 36} width={22} height={22} className={`${soft} ${line}`} />
              <rect x={254} y={58 + i * 36} width={[100, 76][i]} height={8} rx={1.5} className={bar} />
            </g>
          ))}
        </>
      );
    case "text":
      return (
        <>
          <rect x={40} y={46} width={90} height={14} rx={2} className={bar} />
          <Bars x={40} y={78} widths={[320, 300, 330, 250]} h={7} gap={15} />
          <Bars x={40} y={146} widths={[200]} />
        </>
      );
    case "stack":
      return (
        <>
          <rect x={40} y={36} width={80} height={14} rx={2} className={bar} />
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => <Chip key={`${r}${c}`} x={40 + c * 88} y={66 + r * 32} w={78} />),
          )}
        </>
      );
    case "timeline":
      return (
        <>
          {[0, 1].map((i) => (
            <g key={i}>
              <rect x={40} y={34 + i * 74} width={26} height={26} rx={2} className={`${soft} ${line}`} />
              <path d={`M53 ${62 + i * 74}v${40}`} className={line} strokeDasharray="3 3" fill="none" />
              <rect x={82} y={36 + i * 74} width={150} height={10} rx={2} className={bar} />
              <rect x={82} y={54 + i * 74} width={100} height={7} rx={1.5} className={bar} />
              <rect x={82} y={70 + i * 74} width={260} height={7} rx={1.5} className={bar} />
            </g>
          ))}
        </>
      );
    case "projects":
      return (
        <>
          {[0, 1].map((i) => (
            <g key={i}>
              <rect x={40} y={34 + i * 78} width={320} height={64} className={`${soft} ${line}`} strokeDasharray="4 4" />
              <rect x={54} y={46 + i * 78} width={120} height={10} rx={2} className={bar} />
              <rect x={54} y={64 + i * 78} width={250} height={6} rx={1.5} className={bar} />
              <Chip x={54} y={76 + i * 78} w={52} />
              <Chip x={114} y={76 + i * 78} w={52} />
            </g>
          ))}
        </>
      );
    case "board":
      return (
        <>
          {Array.from({ length: 6 }, (_, r) =>
            Array.from({ length: 24 }, (_, c) => (
              <rect key={`${r}${c}`} x={32 + c * 14} y={40 + r * 20} width={9} height={11} className={(r + c * 3) % 4 === 0 ? bar : soft} />
            )),
          )}
        </>
      );
    case "logos":
      return (
        <>
          {[0, 1].map((r) =>
            [0, 1, 2, 3].map((c) => <Chip key={`${r}${c}`} x={-10 + c * 112 + r * 52} y={64 + r * 40} w={98} />),
          )}
        </>
      );
    case "landscape":
      return (
        <>
          <path d="M70 168Q200 24 330 168Z" className={`${bar}`} opacity={0.7} />
          <path d="M150 168Q210 80 270 168Z" className={bar} />
          <rect x={192} y={42} width={16} height={34} className={bar} />
          <rect x={0} y={168} width={400} height={32} className={soft} />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={40 + i * 40} y={178 + i * 6} width={70} height={2} className={bar} />
          ))}
        </>
      );
    case "footer":
      return (
        <>
          <rect x={40} y={40} width={110} height={16} rx={2} className={bar} />
          <Bars x={40} y={66} widths={[170, 140]} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={220 + i * 60} y={40} width={44} height={8} rx={1.5} className={bar} />
              <Bars x={220 + i * 60} y={58} widths={[36, 40, 30]} h={5} gap={12} />
            </g>
          ))}
          <rect x={40} y={140} width={320} height={22} className={`${soft} ${line}`} strokeDasharray="4 4" />
        </>
      );
  }
}

/** A wireframe of a block, in a 400x200 viewBox. */
export function BlockPlaceholder({ kind }: { kind: PlaceholderKind }) {
  return (
    <svg viewBox="0 0 400 200" aria-hidden className="size-full" preserveAspectRatio="xMidYMid slice">
      <Shapes kind={kind} />
    </svg>
  );
}
