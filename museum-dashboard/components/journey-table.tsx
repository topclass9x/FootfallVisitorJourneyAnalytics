"use client";

import { TOP_JOURNEYS } from "@/lib/data";

export function JourneyTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-neutral-100">
            <th className="text-left py-2 pr-3 font-semibold text-neutral-500">#</th>
            <th className="text-left py-2 pr-3 font-semibold text-neutral-500">Path</th>
            <th className="text-right py-2 px-2 font-semibold text-neutral-500">Visitors</th>
            <th className="text-right py-2 px-2 font-semibold text-neutral-500">Avg Dwell</th>
            <th className="text-right py-2 px-2 font-semibold text-neutral-500">Duration</th>
            <th className="text-right py-2 pl-2 font-semibold text-neutral-500">Zones</th>
          </tr>
        </thead>
        <tbody>
          {TOP_JOURNEYS.map((j, i) => (
            <tr key={i} className="border-b border-neutral-50 hover:bg-neutral-50/50">
              <td className="py-2.5 pr-3 text-neutral-400 font-medium">{i + 1}</td>
              <td className="py-2.5 pr-3">
                <div className="flex items-center gap-1 flex-wrap">
                  {j.path.split(" → ").map((step, si) => (
                    <span key={si} className="flex items-center gap-1">
                      {si > 0 && (
                        <svg width={12} height={10} className="text-neutral-300">
                          <path d="M1 5 L9 5 M6 2 L9 5 L6 8" fill="none" stroke="currentColor" strokeWidth={1.2} />
                        </svg>
                      )}
                      <span className="bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded font-medium whitespace-nowrap">
                        {step}
                      </span>
                    </span>
                  ))}
                </div>
              </td>
              <td className="py-2.5 px-2 text-right font-semibold text-neutral-700">
                {j.visitors}
              </td>
              <td className="py-2.5 px-2 text-right text-neutral-500">
                {j.dwell}m
              </td>
              <td className="py-2.5 px-2 text-right text-neutral-500">
                {j.duration}m
              </td>
              <td className="py-2.5 pl-2 text-right text-neutral-500">
                {j.zones}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
