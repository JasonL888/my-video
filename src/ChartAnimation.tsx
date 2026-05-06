import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";

const DATA = [
  { month: "JAN", value: 0.28 },
  { month: "FEB", value: 0.24 },
  { month: "MAR", value: 0.50 },
  { month: "APR", value: 0.46 },
  { month: "MAY", value: 0.53 },
  { month: "JUN", value: 0.63 },
  { month: "JUL", value: 0.68 },
  { month: "AUG", value: 0.64 },
  { month: "SEP", value: 0.76 },
];

export const ChartAnimation = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const padLeft = 90;
  const padRight = 70;
  const padTop = 70;
  const padBottom = 90;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  const points = DATA.map((d, i) => ({
    x: padLeft + (i / (DATA.length - 1)) * chartW,
    y: padTop + (1 - d.value) * chartH,
    month: d.month,
  }));

  const gridFadeIn = interpolate(frame, [0, 25], [0, 1], {
    extrapolateRight: "clamp",
  });

  const lineProgress = interpolate(frame, [25, 110], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const labelOpacity = interpolate(frame, [10, 35], [0, 1], {
    extrapolateRight: "clamp",
  });

  const gridYs = [0.25, 0.5, 0.75, 1.0].map((t) => padTop + (1 - t) * chartH);

  return (
    <div style={{ width, height, position: "relative", overflow: "hidden" }}>
      {/* Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 40%, #3a2c4e 0%, #1f1930 55%, #141020 100%)",
        }}
      />
      {/* Center glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 55% at 50% 44%, rgba(90,55,120,0.35) 0%, transparent 70%)",
        }}
      />

      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <clipPath id="lineReveal">
            <rect
              x={padLeft - 10}
              y={0}
              width={Math.max(0, chartW * lineProgress + 10)}
              height={height}
            />
          </clipPath>
        </defs>

        {/* Dashed grid lines */}
        {gridYs.map((y, i) => (
          <line
            key={i}
            x1={padLeft}
            y1={y}
            x2={padLeft + chartW}
            y2={y}
            stroke="rgba(255,255,255,0.11)"
            strokeWidth={1}
            strokeDasharray="4 7"
            opacity={gridFadeIn}
          />
        ))}

        {/* Line chart */}
        <polyline
          points={points.map((p) => `${p.x},${p.y}`).join(" ")}
          fill="none"
          stroke="#e05540"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          clipPath="url(#lineReveal)"
        />

        {/* Dots */}
        {points.map((p, i) => {
          const dotStart = 25 + (i / (DATA.length - 1)) * 85;
          const dotOpacity = interpolate(frame, [dotStart, dotStart + 12], [0, 1], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          });
          const dotR = interpolate(frame, [dotStart, dotStart + 12], [0, 5], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
            easing: Easing.out(Easing.back(2)),
          });
          return (
            <g key={i} opacity={dotOpacity}>
              <circle cx={p.x} cy={p.y} r={dotR + 3} fill="rgba(224,85,64,0.15)" />
              <circle
                cx={p.x}
                cy={p.y}
                r={dotR}
                fill="#1f1930"
                stroke="#e05540"
                strokeWidth={2.2}
              />
            </g>
          );
        })}

        {/* Month labels */}
        {points.map((p, i) => (
          <text
            key={i}
            x={p.x}
            y={padTop + chartH + 38}
            textAnchor="middle"
            fill="rgba(255,255,255,0.45)"
            fontSize={13}
            fontFamily="Arial, sans-serif"
            fontWeight={600}
            letterSpacing={1.8}
            opacity={labelOpacity}
          >
            {p.month}
          </text>
        ))}
      </svg>
    </div>
  );
};
