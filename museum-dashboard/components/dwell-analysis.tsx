"use client";

import { ZONE_STATS, ZONE_TYPE_COLORS, ZONE_TYPE_LABELS } from "@/lib/data";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ZAxis,
} from "recharts";

export function DwellAnalysis() {
  const types = [...new Set(ZONE_STATS.map((z) => z.type))];

  return (
    <div>
      <ResponsiveContainer width="100%" height={300}>
        <ScatterChart margin={{ top: 10, right: 20, left: -5, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="avgDaily"
            name="Avg Daily Visitors"
            tick={{ fontSize: 11 }}
            label={{ value: "Visitors/Day", position: "bottom", fontSize: 10, offset: -2 }}
          />
          <YAxis
            dataKey="avgDwell"
            name="Avg Dwell (min)"
            tick={{ fontSize: 11 }}
            label={{ value: "Dwell (min)", angle: -90, position: "insideLeft", fontSize: 10 }}
          />
          <ZAxis dataKey="avgPeak" range={[40, 400]} name="Peak Occupancy" />
          <Tooltip
            contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e5e5" }}
            formatter={(v: unknown, name: unknown) => [
              name === "Avg Dwell (min)" ? `${v}m` : Number(v).toLocaleString(),
              String(name),
            ]}
            labelFormatter={() => ""}
            content={({ payload }) => {
              if (!payload?.length) return null;
              const d = payload[0].payload;
              return (
                <div className="bg-white border border-neutral-200 rounded-lg shadow-md p-3 text-xs">
                  <div className="font-semibold text-neutral-800">{d.name}</div>
                  <div className="text-neutral-500">
                    {ZONE_TYPE_LABELS[d.type]} &middot; Floor {d.floor}
                  </div>
                  <div className="mt-1 space-y-0.5">
                    <div>{d.avgDaily.toLocaleString()} visitors/day</div>
                    <div>{d.avgDwell} min avg dwell</div>
                    <div>{d.avgPeak} peak occupancy</div>
                  </div>
                </div>
              );
            }}
          />
          {types.map((type) => (
            <Scatter
              key={type}
              name={ZONE_TYPE_LABELS[type]}
              data={ZONE_STATS.filter((z) => z.type === type)}
              fill={ZONE_TYPE_COLORS[type]}
              fillOpacity={0.8}
            />
          ))}
        </ScatterChart>
      </ResponsiveContainer>
      <div className="flex flex-wrap gap-3 mt-3 justify-center">
        {types.map((t) => (
          <div key={t} className="flex items-center gap-1.5 text-xs text-neutral-600">
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: ZONE_TYPE_COLORS[t] }}
            />
            {ZONE_TYPE_LABELS[t]}
          </div>
        ))}
      </div>
    </div>
  );
}
