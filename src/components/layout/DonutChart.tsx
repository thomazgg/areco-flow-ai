
/* File: src/components/layout/DonutChart.tsx */

import { useState } from "react";

interface DonutChartItem {
  label: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  data: DonutChartItem[];
  total: number;
}

export default function DonutChart({
  data,
  total,
}: DonutChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const strokeWidth = 12;

  let offset = 0;

  const segments = data.map((item) => {
    const percentage = total > 0 ? item.value / total : 0;
    const dash = percentage * circumference;

    const segment = {
      ...item,
      dash,
      offset,
      percentage: Math.round(percentage * 100),
    };

    offset += dash;

    return segment;
  });

  const activeSegment =
    activeIndex !== null ? segments[activeIndex] : null;

  return (
    <div className="flex flex-col items-center gap-5">
      {/* CHART */}
      <div className="relative w-full max-w-48">
        <svg
          viewBox="0 0 120 120"
          className="size-full -rotate-90"
          role="img"
          aria-label={`Distribuição de ${total} automações`}
        >
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-gray-700"
          />

          {segments.map((segment, index) => (
            <circle
              key={segment.label}
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke={segment.color}
              strokeWidth={activeIndex === index ? 16 : strokeWidth}
              strokeDasharray={`${segment.dash} ${circumference}`}
              strokeDashoffset={-segment.offset}
              opacity={
                activeIndex !== null && activeIndex !== index
                  ? 0.35
                  : 1
              }
              className="cursor-pointer transition-all duration-200"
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

        {/* CENTER */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          {activeSegment ? (
            <>
              <span
                className="text-3xl font-semibold tabular-nums"
                style={{ color: activeSegment.color }}
              >
                {activeSegment.value}
              </span>

              <span className="r6 mt-1 text-text">
                {activeSegment.label}
              </span>

              <span className="r7 mt-0.5 text-gray-200">
                {activeSegment.percentage}%
              </span>
            </>
          ) : (
            <>
              <span className="text-4xl font-semibold tracking-tight text-text tabular-nums">
                {total}
              </span>

              <span className="r7 mt-1 text-gray-200">
                Total
              </span>
            </>
          )}
        </div>
      </div>

      {/* LEGEND */}
      <div className="flex w-full flex-col gap-1">
        {segments.map((segment, index) => {
          const isActive = activeIndex === index;
          const isInactive =
            activeIndex !== null && !isActive;

          return (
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
                isActive ? "bg-gray-700" : "hover:bg-gray-800"
              } ${isInactive ? "opacity-40" : ""}`}
              aria-pressed={isActive}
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
          );
        })}
      </div>
    </div>
  );
}
