"use client";

import { ZONE_STATS, ZONE_TYPE_COLORS, ZONE_TYPE_LABELS, FLOOR_LABELS } from "@/lib/data";

export function ZoneHeatmap() {
  const maxVisitors = Math.max(...ZONE_STATS.map((z) => z.avgDaily));
  const floors = [...new Set(ZONE_STATS.map((z) => z.floor))].sort((a, b) => a - b);

  return (
    <div className="space-y-4">
      {floors.map((floor) => {
        const zones = ZONE_STATS.filter((z) => z.floor === floor);
        return (
          <div key={floor}>
            <div className="text-xs font-medium text-neutral-400 mb-2">
              {FLOOR_LABELS[floor] || `Floor ${floor}`}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
              {zones.map((z) => {
                const intensity = z.avgDaily / maxVisitors;
                const bg = ZONE_TYPE_COLORS[z.type] || "#6366f1";
                return (
                  <div
                    key={z.id}
                    className="rounded-lg p-3 text-white relative overflow-hidden transition-transform hover:scale-[1.02]"
                    style={{
                      backgroundColor: bg,
                      opacity: 0.4 + intensity * 0.6,
                    }}
                  >
                    <div className="text-[10px] font-medium opacity-80">
                      {ZONE_TYPE_LABELS[z.type]} &middot; {z.id}
                    </div>
                    <div className="text-sm font-semibold mt-0.5 leading-tight">
                      {z.name}
                    </div>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-lg font-bold">
                        {z.avgDaily.toLocaleString()}
                      </span>
                      <span className="text-[10px] opacity-80">avg/day</span>
                    </div>
                    <div className="text-[10px] opacity-80">
                      {z.avgDwell} min dwell &middot; {z.avgPeak} peak
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
