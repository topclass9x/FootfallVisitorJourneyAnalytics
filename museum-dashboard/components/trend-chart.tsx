"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { DAILY_TRENDS } from "@/lib/data";

export function TrendChart() {
  const avgWeekday =
    DAILY_TRENDS.filter((d) => !d.weekend).reduce((s, d) => s + d.visitors, 0) /
    DAILY_TRENDS.filter((d) => !d.weekend).length;

  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={DAILY_TRENDS} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
        <defs>
          <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#6366f1" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="date" tick={{ fontSize: 10 }} interval={2} />
        <YAxis tick={{ fontSize: 11 }} domain={[4000, 9000]} />
        <Tooltip
          contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e5e5" }}
          formatter={(v: unknown, name: unknown) => [Number(v).toLocaleString(), String(name)]}
          labelFormatter={(l) => {
            const d = DAILY_TRENDS.find((x) => x.date === l);
            return `${l} (${d?.dow})${d?.weekend ? " - Weekend" : ""}`;
          }}
        />
        <ReferenceLine
          y={avgWeekday}
          stroke="#94a3b8"
          strokeDasharray="5 5"
          label={{ value: "Weekday avg", fontSize: 10, fill: "#94a3b8" }}
        />
        <Area
          type="monotone"
          dataKey="visitors"
          name="Total Visitors"
          stroke="#6366f1"
          fill="url(#grad)"
          strokeWidth={2}
          dot={(props: Record<string, unknown>) => {
            const d = DAILY_TRENDS[props.index as number];
            if (!d?.weekend) return <circle key={props.index as number} r={0} />;
            return (
              <circle
                key={props.index as number}
                cx={props.cx as number}
                cy={props.cy as number}
                r={4}
                fill="#6366f1"
                stroke="#fff"
                strokeWidth={2}
              />
            );
          }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
