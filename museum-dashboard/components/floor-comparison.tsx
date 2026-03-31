"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { FLOOR_SUMMARY } from "@/lib/data";

export function FloorComparison() {
  const weekday = FLOOR_SUMMARY.filter((f) => !f.weekend).map((f) => ({
    floor: f.label || (f.floor === 0 ? "B1" : `L${f.floor}`),
    weekday: f.visitors,
    weekend: FLOOR_SUMMARY.find((x) => x.floor === f.floor && x.weekend)?.visitors || 0,
    dwellWeekday: f.avgDwell,
    dwellWeekend:
      FLOOR_SUMMARY.find((x) => x.floor === f.floor && x.weekend)?.avgDwell || 0,
  }));

  return (
    <div className="space-y-4">
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={weekday} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="floor" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e5e5" }} />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Bar dataKey="weekday" name="Weekday" fill="#6366f1" radius={[4, 4, 0, 0]} />
          <Bar dataKey="weekend" name="Weekend" fill="#a78bfa" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 text-center">
        {weekday.map((f) => (
          <div key={f.floor} className="bg-neutral-50 rounded-lg p-2">
            <div className="text-[10px] text-neutral-500 font-medium">{f.floor}</div>
            <div className="text-sm font-bold text-neutral-800">
              {f.dwellWeekday.toFixed(1)}m
            </div>
            <div className="text-[9px] text-neutral-400">dwell</div>
          </div>
        ))}
      </div>
    </div>
  );
}
