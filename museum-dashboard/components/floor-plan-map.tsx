"use client";

import { useState } from "react";
import {
  FLOOR_PLAN_ROOMS,
  FLOOR_LABELS,
  ZONE_STATS,
  ZONE_TYPE_COLORS,
  TOP_TRANSITIONS,
  type FloorPlanRoom,
} from "@/lib/data";

const WING_COLORS = {
  cityhall: { bg: "#eff6ff", border: "#93c5fd", label: "City Hall Wing" },
  supremecourt: { bg: "#fef3c7", border: "#fcd34d", label: "Supreme Court Wing" },
  link: { bg: "#f0fdf4", border: "#86efac", label: "Link" },
};

function getZoneStat(id: string) {
  return ZONE_STATS.find((z) => z.id === id);
}

function getTransitionsForFloor(floor: number) {
  const roomIds = (FLOOR_PLAN_ROOMS[floor] || []).map((r) => r.id);
  const roomNames = (FLOOR_PLAN_ROOMS[floor] || []).map((r) => r.name);
  return TOP_TRANSITIONS.filter(
    (t) => roomNames.includes(t.from) && roomNames.includes(t.to)
  ).slice(0, 5);
}

function RoomRect({ room, maxVisitors }: { room: FloorPlanRoom; maxVisitors: number }) {
  const stat = getZoneStat(room.id);
  const visitors = stat?.avgDaily || 0;
  const intensity = visitors / maxVisitors;
  const bg = ZONE_TYPE_COLORS[room.type] || "#6366f1";

  return (
    <g>
      <rect
        x={room.x}
        y={room.y}
        width={room.w}
        height={room.h}
        rx={6}
        fill={bg}
        fillOpacity={0.15 + intensity * 0.55}
        stroke={bg}
        strokeWidth={2}
        strokeOpacity={0.7}
      />
      <text
        x={room.x + room.w / 2}
        y={room.y + room.h / 2 - 8}
        textAnchor="middle"
        className="text-[11px] font-semibold"
        fill={bg}
      >
        {room.shortName}
      </text>
      <text
        x={room.x + room.w / 2}
        y={room.y + room.h / 2 + 8}
        textAnchor="middle"
        className="text-[10px]"
        fill="#64748b"
      >
        {visitors.toLocaleString()}/day
      </text>
      {stat && (
        <text
          x={room.x + room.w / 2}
          y={room.y + room.h / 2 + 22}
          textAnchor="middle"
          className="text-[9px]"
          fill="#94a3b8"
        >
          {stat.avgDwell}m dwell
        </text>
      )}
    </g>
  );
}

function FloorTransitionArrows({ floor, rooms }: { floor: number; rooms: FloorPlanRoom[] }) {
  const transitions = getTransitionsForFloor(floor);
  if (transitions.length === 0) return null;

  return (
    <g>
      {transitions.map((t, i) => {
        const fromRoom = rooms.find((r) => r.name === t.from);
        const toRoom = rooms.find((r) => r.name === t.to);
        if (!fromRoom || !toRoom) return null;

        const fx = fromRoom.x + fromRoom.w / 2;
        const fy = fromRoom.y + fromRoom.h / 2;
        const tx = toRoom.x + toRoom.w / 2;
        const ty = toRoom.y + toRoom.h / 2;

        const dx = tx - fx;
        const dy = ty - fy;
        const len = Math.sqrt(dx * dx + dy * dy);
        const offset = 20;
        const x1 = fx + (dx / len) * offset;
        const y1 = fy + (dy / len) * offset;
        const x2 = tx - (dx / len) * offset;
        const y2 = ty - (dy / len) * offset;

        return (
          <g key={i} opacity={0.5 + (t.count / transitions[0].count) * 0.5}>
            <defs>
              <marker
                id={`arrow-${floor}-${i}`}
                markerWidth="8"
                markerHeight="6"
                refX="8"
                refY="3"
                orient="auto"
              >
                <path d="M0,0 L8,3 L0,6" fill="#6366f1" fillOpacity={0.6} />
              </marker>
            </defs>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#6366f1"
              strokeWidth={Math.max(1.5, (t.count / transitions[0].count) * 3)}
              strokeOpacity={0.4}
              markerEnd={`url(#arrow-${floor}-${i})`}
              strokeDasharray="4 3"
            />
          </g>
        );
      })}
    </g>
  );
}

export function FloorPlanMap() {
  const [selectedFloor, setSelectedFloor] = useState(1);
  const maxVisitors = Math.max(...ZONE_STATS.map((z) => z.avgDaily));
  const rooms = FLOOR_PLAN_ROOMS[selectedFloor] || [];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-1.5 flex-wrap">
        {Object.entries(FLOOR_LABELS).map(([f, label]) => {
          const fl = Number(f);
          const isActive = fl === selectedFloor;
          const roomCount = (FLOOR_PLAN_ROOMS[fl] || []).length;
          return (
            <button
              key={fl}
              onClick={() => setSelectedFloor(fl)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                isActive
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"
              }`}
            >
              {fl === 0 ? "B1" : `L${fl}`}
              <span className="ml-1 opacity-60">({roomCount})</span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-4 text-[10px] text-neutral-400">
        {Object.entries(WING_COLORS).map(([key, val]) => (
          <div key={key} className="flex items-center gap-1.5">
            <div
              className="w-3 h-3 rounded border"
              style={{ backgroundColor: val.bg, borderColor: val.border }}
            />
            {val.label}
          </div>
        ))}
      </div>

      <div className="relative bg-neutral-50 rounded-xl border border-neutral-200 overflow-hidden">
        <div className="absolute top-3 left-4 text-xs font-semibold text-neutral-600">
          {FLOOR_LABELS[selectedFloor]}
        </div>

        <div className="flex">
          <div className="flex-1">
            <svg viewBox="0 0 520 200" className="w-full h-auto" style={{ minHeight: 200 }}>
              <rect x={20} y={10} width={230} height={180} rx={8} fill={WING_COLORS.cityhall.bg} stroke={WING_COLORS.cityhall.border} strokeWidth={1} strokeDasharray="4 2" />
              <text x={135} y={195} textAnchor="middle" className="text-[8px]" fill="#93c5fd">City Hall Wing</text>

              <rect x={270} y={10} width={230} height={180} rx={8} fill={WING_COLORS.supremecourt.bg} stroke={WING_COLORS.supremecourt.border} strokeWidth={1} strokeDasharray="4 2" />
              <text x={385} y={195} textAnchor="middle" className="text-[8px]" fill="#fbbf24">Supreme Court Wing</text>

              {rooms.map((room) => (
                <RoomRect key={room.id} room={room} maxVisitors={maxVisitors} />
              ))}

              <FloorTransitionArrows floor={selectedFloor} rooms={rooms} />
            </svg>
          </div>

          <div className="w-48 border-l border-neutral-200 p-3 space-y-2 shrink-0">
            <div className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">
              Zones on this floor
            </div>
            {rooms.map((room) => {
              const stat = getZoneStat(room.id);
              const bg = ZONE_TYPE_COLORS[room.type] || "#6366f1";
              return (
                <div key={room.id} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: bg }} />
                  <div className="text-[10px] leading-tight">
                    <div className="font-medium text-neutral-700">{room.shortName}</div>
                    {stat && (
                      <div className="text-neutral-400">
                        {stat.avgDaily}/day &middot; {stat.avgDwell}m
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            {rooms.length === 0 && (
              <div className="text-[10px] text-neutral-400 italic">No zones on this floor</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
