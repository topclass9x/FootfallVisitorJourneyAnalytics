"use client";

import { TOP_TRANSITIONS } from "@/lib/data";

export function FlowDiagram() {
  const maxCount = TOP_TRANSITIONS[0].count;

  return (
    <div className="space-y-1.5">
      {TOP_TRANSITIONS.slice(0, 15).map((t, i) => {
        const width = (t.count / maxCount) * 100;
        return (
          <div key={i} className="flex items-center gap-2 text-xs">
            <div className="w-28 truncate text-right text-neutral-600 font-medium">
              {t.from}
            </div>
            <svg width={20} height={16} className="shrink-0">
              <path
                d="M2 8 L14 8 M10 4 L14 8 L10 12"
                fill="none"
                stroke="#6366f1"
                strokeWidth={1.5}
              />
            </svg>
            <div className="w-28 truncate text-neutral-600 font-medium">
              {t.to}
            </div>
            <div className="flex-1 relative h-5">
              <div
                className="absolute inset-y-0 left-0 rounded-r bg-indigo-100"
                style={{ width: `${width}%` }}
              />
              <span className="relative z-10 pl-2 text-[11px] text-indigo-700 font-semibold leading-5">
                {t.count.toLocaleString()}
              </span>
            </div>
            <div className="w-14 text-right text-neutral-400 text-[10px]">
              {Math.round(t.dwell / 60)}m dwell
            </div>
          </div>
        );
      })}
    </div>
  );
}
