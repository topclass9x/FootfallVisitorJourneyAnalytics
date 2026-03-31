"use client";

import { useState } from "react";
import {
  JOURNEY_FLOWS,
  ZONES,
  ZONE_STATS,
  ZONE_TYPE_COLORS,
  FLOOR_LABELS,
} from "@/lib/data";

function getZone(id: string) {
  return ZONES.find((z) => z.id === id);
}

function getZoneStat(id: string) {
  return ZONE_STATS.find((z) => z.id === id);
}

const FLOOR_Y: Record<number, number> = {
  0: 280,
  1: 240,
  2: 195,
  3: 150,
  4: 110,
  5: 70,
  6: 30,
};

const ZONE_X_POSITIONS: Record<string, number> = {
  Z01: 260,
  Z02: 120,
  Z03: 180,
  Z04: 380,
  Z05: 60,
  Z06: 280,
  Z07: 100,
  Z08: 180,
  Z09: 260,
  Z10: 340,
  Z11: 420,
  Z12: 460,
  Z13: 140,
  Z14: 320,
  Z15: 400,
};

function NodeDot({
  id,
  active,
  highlightColor,
  onClick,
}: {
  id: string;
  active: boolean;
  highlightColor?: string;
  onClick: () => void;
}) {
  const zone = getZone(id);
  const stat = getZoneStat(id);
  if (!zone) return null;

  const cx = ZONE_X_POSITIONS[id] || 250;
  const cy = FLOOR_Y[zone.floor] ?? 150;
  const color = highlightColor || ZONE_TYPE_COLORS[zone.type] || "#6366f1";

  return (
    <g onClick={onClick} className="cursor-pointer">
      {active && (
        <circle cx={cx} cy={cy} r={18} fill={color} fillOpacity={0.15}>
          <animate attributeName="r" values="16;22;16" dur="2s" repeatCount="indefinite" />
          <animate attributeName="fill-opacity" values="0.15;0.05;0.15" dur="2s" repeatCount="indefinite" />
        </circle>
      )}
      <circle
        cx={cx}
        cy={cy}
        r={active ? 10 : 7}
        fill={color}
        fillOpacity={active ? 0.9 : 0.6}
        stroke="white"
        strokeWidth={2}
      />
      <text
        x={cx}
        y={cy + (active ? 22 : 18)}
        textAnchor="middle"
        className={`${active ? "text-[10px] font-semibold" : "text-[8px]"}`}
        fill={active ? color : "#94a3b8"}
      >
        {zone.name.length > 16 ? zone.name.slice(0, 14) + ".." : zone.name}
      </text>
      {active && stat && (
        <text
          x={cx}
          y={cy + 33}
          textAnchor="middle"
          className="text-[8px]"
          fill="#94a3b8"
        >
          {stat.avgDaily}/day
        </text>
      )}
    </g>
  );
}

function JourneyPath({
  stops,
  color,
  active,
}: {
  stops: string[];
  color: string;
  active: boolean;
}) {
  if (!active) return null;

  const points = stops
    .map((id) => {
      const zone = getZone(id);
      if (!zone) return null;
      return { x: ZONE_X_POSITIONS[id] || 250, y: FLOOR_Y[zone.floor] ?? 150 };
    })
    .filter(Boolean) as { x: number; y: number }[];

  if (points.length < 2) return null;

  let pathD = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const cpx = (prev.x + curr.x) / 2;
    const cpy = Math.min(prev.y, curr.y) - 15;
    pathD += ` Q ${cpx} ${cpy} ${curr.x} ${curr.y}`;
  }

  return (
    <g>
      <path
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeOpacity={0.5}
        strokeLinecap="round"
      >
        <animate
          attributeName="stroke-dasharray"
          values="0 1000;1000 0"
          dur="2s"
          fill="freeze"
        />
      </path>
      {points.map((pt, i) => (
        <g key={i}>
          {i > 0 && (
            <text
              x={pt.x + 12}
              y={pt.y - 12}
              className="text-[8px] font-bold"
              fill={color}
            >
              {i + 1}
            </text>
          )}
          {i === 0 && (
            <text
              x={pt.x + 12}
              y={pt.y - 12}
              className="text-[9px] font-bold"
              fill={color}
            >
              START
            </text>
          )}
        </g>
      ))}
    </g>
  );
}

export function JourneyPathMap() {
  const [activeJourney, setActiveJourney] = useState(0);
  const journey = JOURNEY_FLOWS[activeJourney];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 flex-wrap">
        {JOURNEY_FLOWS.map((j, i) => (
          <button
            key={i}
            onClick={() => setActiveJourney(i)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
              i === activeJourney
                ? "text-white shadow-sm"
                : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"
            }`}
            style={i === activeJourney ? { backgroundColor: j.color } : {}}
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: i === activeJourney ? "white" : j.color }}
            />
            {j.label}
          </button>
        ))}
      </div>

      <div className="flex items-start gap-4 text-[11px] text-neutral-500">
        <div>
          <span className="font-medium text-neutral-700">{journey.label}</span> — {journey.description}
        </div>
        <div className="ml-auto shrink-0 bg-neutral-100 px-2 py-1 rounded text-[10px]">
          {journey.visitors} visitors/month
        </div>
      </div>

      <div className="relative bg-neutral-50 rounded-xl border border-neutral-200 overflow-hidden">
        <svg viewBox="0 0 520 320" className="w-full h-auto" style={{ minHeight: 280 }}>
          {Object.entries(FLOOR_Y).map(([f, y]) => {
            const fl = Number(f);
            return (
              <g key={fl}>
                <line x1={30} y1={y} x2={500} y2={y} stroke="#e5e7eb" strokeWidth={0.5} strokeDasharray="3 3" />
                <text x={12} y={y + 3} className="text-[8px]" fill="#94a3b8" textAnchor="middle">
                  {fl === 0 ? "B1" : `L${fl}`}
                </text>
              </g>
            );
          })}

          <JourneyPath
            stops={journey.stops}
            color={journey.color}
            active={true}
          />

          {ZONES.map((zone) => (
            <NodeDot
              key={zone.id}
              id={zone.id}
              active={journey.stops.includes(zone.id)}
              highlightColor={journey.stops.includes(zone.id) ? journey.color : undefined}
              onClick={() => {}}
            />
          ))}
        </svg>
      </div>

      <div className="flex items-center gap-1 flex-wrap">
        <span className="text-[10px] text-neutral-400 mr-2">Journey stops:</span>
        {journey.stops.map((id, i) => {
          const zone = getZone(id);
          if (!zone) return null;
          return (
            <span key={`${id}-${i}`} className="flex items-center gap-1">
              {i > 0 && (
                <svg width={12} height={10} className="text-neutral-300">
                  <path d="M1 5 L9 5 M6 2 L9 5 L6 8" fill="none" stroke="currentColor" strokeWidth={1.2} />
                </svg>
              )}
              <span
                className="text-[10px] px-1.5 py-0.5 rounded font-medium text-white"
                style={{ backgroundColor: journey.color, opacity: 0.8 }}
              >
                {zone.name.length > 18 ? zone.name.slice(0, 16) + ".." : zone.name}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
