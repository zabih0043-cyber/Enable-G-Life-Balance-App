import { useMemo } from "react";
import { motion } from "framer-motion";

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

export default function RadarWheel({
  categories,
  scores,
  targets,
  accentColor = "#3B82F6",
  accentColorLight = "rgba(59,130,246,0.15)",
  targetColor = "#94A3B8",
  size = 400,
  darkMode = false,
}) {
  const padding = size * 0.20;
  const totalSize = size + padding * 2;
  const cx = totalSize / 2;
  const cy = totalSize / 2;
  const maxR = size * 0.38;
  const labelR = size * 0.47;
  const n = categories.length;
  const angleStep = 360 / n;

  const gridLines = useMemo(() => {
    const lines = [];
    for (let level = 1; level <= 10; level++) {
      const r = (level / 10) * maxR;
      const points = [];
      for (let i = 0; i < n; i++) {
        const p = polarToCartesian(cx, cy, r, i * angleStep);
        points.push(`${p.x},${p.y}`);
      }
      lines.push({ level, points: points.join(" ") });
    }
    return lines;
  }, [cx, cy, maxR, n, angleStep]);

  const spokes = useMemo(() => {
    return categories.map((_, i) => {
      const p = polarToCartesian(cx, cy, maxR, i * angleStep);
      return { x1: cx, y1: cy, x2: p.x, y2: p.y };
    });
  }, [cx, cy, maxR, categories, angleStep]);

  const targetPath = useMemo(() => {
    const points = targets.map((t, i) => {
      const r = ((t || 10) / 10) * maxR;
      return polarToCartesian(cx, cy, r, i * angleStep);
    });
    return points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ") + "Z";
  }, [targets, cx, cy, maxR, angleStep]);

  const scorePath = useMemo(() => {
    const points = scores.map((s, i) => {
      const r = ((s || 0) / 10) * maxR;
      return polarToCartesian(cx, cy, r, i * angleStep);
    });
    return points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ") + "Z";
  }, [scores, cx, cy, maxR, angleStep]);

  const labels = useMemo(() => {
    return categories.map((cat, i) => {
      const angle = i * angleStep;
      const p = polarToCartesian(cx, cy, labelR, angle);
      let anchor = "middle";
      if (angle > 10 && angle < 170) anchor = "start";
      else if (angle > 190 && angle < 350) anchor = "end";
      return { ...p, text: cat, anchor, angle };
    });
  }, [categories, cx, cy, labelR, angleStep]);

  const scorePoints = useMemo(() => {
    return scores.map((s, i) => {
      const r = ((s || 0) / 10) * maxR;
      return polarToCartesian(cx, cy, r, i * angleStep);
    });
  }, [scores, cx, cy, maxR, angleStep]);

  const textColor = darkMode ? "#E2E8F0" : "#334155";
  const gridColor = darkMode ? "rgba(148,163,184,0.15)" : "rgba(148,163,184,0.25)";
  const spokeColor = darkMode ? "rgba(148,163,184,0.12)" : "rgba(148,163,184,0.2)";

  return (
    <div className="w-full flex items-center justify-center">
      <svg
        viewBox={`0 0 ${totalSize} ${totalSize}`}
        className="w-full max-w-[460px] h-auto drop-shadow-sm"
      >
        {gridLines.map(({ level, points }) => (
          <polygon
            key={level}
            points={points}
            fill="none"
            stroke={gridColor}
            strokeWidth={level === 5 || level === 10 ? 1.2 : 0.6}
            strokeDasharray={level === 5 ? "4 3" : undefined}
          />
        ))}

        {spokes.map((s, i) => (
          <line key={i} {...s} stroke={spokeColor} strokeWidth={0.7} />
        ))}

        <motion.path
          d={targetPath}
          fill={`${targetColor}15`}
          stroke={targetColor}
          strokeWidth={1.5}
          strokeDasharray="6 4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        />

        <motion.path
          d={scorePath}
          fill={accentColorLight}
          stroke={accentColor}
          strokeWidth={2.5}
          strokeLinejoin="round"
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />

        {scorePoints.map((p, i) => (
          <motion.circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={4}
            fill={accentColor}
            stroke="white"
            strokeWidth={2}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: scores[i] > 0 ? 1 : 0.3, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.4 + i * 0.05 }}
          />
        ))}

        {[2, 4, 6, 8, 10].map((level) => {
          const p = polarToCartesian(cx, cy, (level / 10) * maxR, 0);
          return (
            <text
              key={level}
              x={p.x + 6}
              y={p.y - 4}
              fontSize={9}
              fill={darkMode ? "#94A3B8" : "#94A3B8"}
              fontFamily="var(--font-body)"
            >
              {level}
            </text>
          );
        })}

        {labels.map((l, i) => (
          <text
            key={i}
            x={l.x}
            y={l.y}
            textAnchor={l.anchor}
            dominantBaseline="middle"
            fontSize={size < 350 ? 9 : 10.5}
            fontWeight={500}
            fill={textColor}
            fontFamily="var(--font-body)"
            className="select-none"
          >
            {l.text.length > 18 ? (
              <>
                <tspan x={l.x} dy="-0.4em">{l.text.split(" ").slice(0, Math.ceil(l.text.split(" ").length / 2)).join(" ")}</tspan>
                <tspan x={l.x} dy="1.2em">{l.text.split(" ").slice(Math.ceil(l.text.split(" ").length / 2)).join(" ")}</tspan>
              </>
            ) : l.text}
          </text>
        ))}
      </svg>
    </div>
  );
}
