import { AI_DOMAIN_LABELS, type AiScores } from "@/lib/scoring/types";

interface Props {
  scores: AiScores;
  size?: number;
}

const AXES = [
  { key: "U", label: AI_DOMAIN_LABELS.U },
  { key: "P", label: AI_DOMAIN_LABELS.P },
  { key: "V", label: AI_DOMAIN_LABELS.V },
  { key: "E", label: AI_DOMAIN_LABELS.E },
  { key: "X", label: AI_DOMAIN_LABELS.X },
  { key: "L", label: AI_DOMAIN_LABELS.L },
] as const;

/** 0~100 6축 점수를 육각 레이더로. 순수 SVG, 외부 라이브러리 없음. */
export function AiRadar({ scores, size = 360 }: Props) {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.36;
  const labelRadius = radius + size * 0.11;

  const point = (i: number, r: number) => {
    const angle = (Math.PI * 2 * i) / AXES.length - Math.PI / 2;
    return { x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r };
  };

  const dataPath =
    AXES.map((ax, i) => {
      const v = Math.max(0, Math.min(100, scores[ax.key]));
      const p = point(i, (v / 100) * radius);
      return `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    }).join(" ") + " Z";

  const gridLevels = [0.25, 0.5, 0.75, 1];

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width="100%"
      height="auto"
      role="img"
      aria-label="PRISM-AI 6축 레이더 차트"
      className="overflow-visible"
    >
      {gridLevels.map((lv) => {
        const d =
          AXES.map((_, i) => {
            const p = point(i, radius * lv);
            return `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          }).join(" ") + " Z";
        return (
          <path
            key={lv}
            d={d}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.12}
            strokeWidth={1}
          />
        );
      })}

      {AXES.map((_, i) => {
        const p = point(i, radius);
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={p.x}
            y2={p.y}
            stroke="currentColor"
            strokeOpacity={0.1}
          />
        );
      })}

      <path
        d={dataPath}
        fill="#0891B2"
        fillOpacity={0.18}
        stroke="#0891B2"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      {AXES.map((ax, i) => {
        const v = Math.max(0, Math.min(100, scores[ax.key]));
        const p = point(i, (v / 100) * radius);
        return <circle key={ax.key} cx={p.x} cy={p.y} r={3.5} fill="#0891B2" />;
      })}

      {AXES.map((ax, i) => {
        const p = point(i, labelRadius);
        const v = Math.max(0, Math.min(100, scores[ax.key]));
        return (
          <g key={ax.key}>
            <text
              x={p.x}
              y={p.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={size * 0.036}
              fontWeight={600}
              fill="currentColor"
            >
              {ax.label}
            </text>
            <text
              x={p.x}
              y={p.y + size * 0.045}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={size * 0.03}
              fill="currentColor"
              fillOpacity={0.55}
            >
              {Math.round(v)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
