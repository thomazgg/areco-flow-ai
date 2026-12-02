
/* File: src/components/layout/PieChart.tsx */

import { useState } from "react";

interface PieChartItem {
  label: string;
  value: number;
  color: string;
}

interface PieChartProps {
  data: PieChartItem[];
  total: number;
}

function describeArc(
  startAngle: number,
  endAngle: number,
  radius: number,
) {
  const center = 60;

  const start = {
    x: center + radius * Math.cos(startAngle),
    y: center + radius * Math.sin(startAngle),
  };

  const end = {
    x: center + radius * Math.cos(endAngle),
    y: center + radius * Math.sin(endAngle),
  };

  const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;

  return [
    `M ${center} ${center}`,
    `L ${start.x} ${start.y}`,
    `A ${radius} ${radius} 0 ${largeArc} 1 ${end.x} ${end.y}`,
    "Z",
  ].join(" ");
}

export default function PieChart({
  data,
  total,
}: PieChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  let currentAngle = -Math.PI / 2;

  const segments = data.map((item) => {
    const percentage = total > 0 ? item.value / total : 0;
    const startAngle = currentAngle;
    const endAngle = currentAngle + percentage * Math.PI * 2;

    currentAngle = endAngle;

    return {
      ...item,
      percentage: Math.round(percentage * 100),
      path: describeArc(startAngle, endAngle, 48),
    };
  });

  const activeSegment =
    activeIndex !== null ? segments[activeIndex] : null;

  return (
    <div className="flex flex-col items-center gap-5">
      {/* PIE CHART */}
      <div className="w-full max-w-48">
        <svg
          viewBox="0 0 120 120"
          className="size-full overflow-visible"
          role="img"
          aria-label={`Distribuição de ${total} automações`}
        >
          {segments.map((segment, index) => (
            <path
              key={segment.label}
              d={segment.path}
              fill={segment.color}
              stroke="var(--base-background)"
              strokeWidth="1"
              opacity={
                activeIndex !== null && activeIndex !== index
                  ? 0.35
                  : 1
              }
              className="cursor-pointer transition-all duration-200"
              style={{
                transform:
                  activeIndex === index
                    ? "scale(1.04)"
                    : "scale(1)",
                transformOrigin: "60px 60px",
              }}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              onFocus={() => setActiveIndex(index)}
              onBlur={() => setActiveIndex(null)}
              tabIndex={0}
              role="button"
              aria-label={`${segment.label}: ${segment.value} (${segment.percentage}%)`}
            />
          ))}
        </svg>
      </div>

      {/* LEGEND */}
      <div className="flex w-full flex-col gap-1">
        {segments.map((segment, index) => (
          <button
            key={segment.label}
            type="button"
            onMouseEnter={() => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
            onFocus={() => setActiveIndex(index)}
            onBlur={() => setActiveIndex(null)}
            onClick={() =>
              setActiveIndex((current) =>
                current === index ? null : index,
              )
            }
            className={`flex items-center justify-between rounded-md px-2 py-2 transition-colors ${
              activeIndex === index
                ? "bg-gray-700"
                : "hover:bg-gray-800"
            } ${
              activeIndex !== null && activeIndex !== index
                ? "opacity-40"
                : ""
            }`}
          >
            <span className="flex items-center gap-2.5">
              <span
                className="size-2.5 rounded-full"
                style={{ backgroundColor: segment.color }}
              />

              <span className="r6 text-gray-100">
                {segment.label}
              </span>
            </span>

            <span className="flex items-center gap-3">
              <span className="r7 text-gray-200 tabular-nums">
                {segment.percentage}%
              </span>

              <span className="r6 font-medium text-text tabular-nums">
                {segment.value}
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
