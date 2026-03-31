"use client";

import { Stat } from "@/components/stat";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/card";
import { TrendChart } from "@/components/trend-chart";
import { HourlyChart } from "@/components/hourly-chart";
import { ZoneHeatmap } from "@/components/zone-heatmap";
import { DwellAnalysis } from "@/components/dwell-analysis";
import { FlowDiagram } from "@/components/flow-diagram";
import { JourneyTable } from "@/components/journey-table";
import { FloorComparison } from "@/components/floor-comparison";
import { FloorPlanMap } from "@/components/floor-plan-map";
import { JourneyPathMap } from "@/components/journey-path-map";
import {
  DAILY_TRENDS,
  ZONE_STATS,
  ZONES,
  TOP_JOURNEYS,
  TOP_TRANSITIONS,
} from "@/lib/data";

const totalVisitors = DAILY_TRENDS.reduce((s, d) => s + d.visitors, 0);
const avgDaily = Math.round(totalVisitors / DAILY_TRENDS.length);
const weekendAvg = Math.round(
  DAILY_TRENDS.filter((d) => d.weekend).reduce((s, d) => s + d.visitors, 0) /
    DAILY_TRENDS.filter((d) => d.weekend).length
);
const topZone = ZONE_STATS[0];
const topJourney = TOP_JOURNEYS[0];
const totalTransitions = TOP_TRANSITIONS.reduce((s, t) => s + t.count, 0);

export default function Dashboard() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-neutral-200 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center">
              <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2}>
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-bold text-neutral-900">
                National Gallery Singapore — Video Analytics
              </h1>
              <p className="text-xs text-neutral-400">
                15 zones &middot; B1–Level 6 &middot; City Hall + Supreme Court Wings &middot; March 2026
              </p>
            </div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Live — Snowflake Dynamic Tables
            </div>
            <span className="text-[10px] text-neutral-400 bg-neutral-100 px-2 py-1 rounded-full">
              Powered by Snowflake
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-6 py-6 space-y-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
          <Card className="p-4">
            <Stat
              label="Total Visitors"
              value={totalVisitors.toLocaleString()}
              sub="March 2026"
              accent="#6366f1"
            />
          </Card>
          <Card className="p-4">
            <Stat
              label="Daily Average"
              value={avgDaily.toLocaleString()}
              sub="across 15 zones"
            />
          </Card>
          <Card className="p-4">
            <Stat
              label="Weekend Avg"
              value={weekendAvg.toLocaleString()}
              sub={`+${Math.round(((weekendAvg - avgDaily) / avgDaily) * 100)}% vs weekday`}
              accent="#a78bfa"
            />
          </Card>
          <Card className="p-4">
            <Stat label="Active Zones" value={ZONES.length} sub="B1 to L6" />
          </Card>
          <Card className="p-4">
            <Stat
              label="Top Zone"
              value={topZone.name}
              sub={`${topZone.avgDaily.toLocaleString()}/day`}
              accent="#0ea5e9"
            />
          </Card>
          <Card className="p-4">
            <Stat
              label="Transitions"
              value={totalTransitions.toLocaleString()}
              sub="zone-to-zone"
              accent="#10b981"
            />
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>Gallery Floor Plan</CardTitle>
              <p className="text-xs text-neutral-400 mt-1">
                National Gallery Singapore — City Hall Wing (left) + Supreme Court Wing (right)
              </p>
            </div>
          </CardHeader>
          <CardContent>
            <FloorPlanMap />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>Visitor Journey Patterns</CardTitle>
              <p className="text-xs text-neutral-400 mt-1">
                Common visitor paths through the gallery — select a route to see the journey
              </p>
            </div>
          </CardHeader>
          <CardContent>
            <JourneyPathMap />
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Daily Visitor Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <TrendChart />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Hourly Traffic Pattern (Avg per Zone)</CardTitle>
            </CardHeader>
            <CardContent>
              <HourlyChart />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Zone Performance Heatmap</CardTitle>
          </CardHeader>
          <CardContent>
            <ZoneHeatmap />
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Visitor Dwell Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <DwellAnalysis />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Level Comparison — Weekday vs Weekend</CardTitle>
            </CardHeader>
            <CardContent>
              <FloorComparison />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Visitor Flow — Zone Transitions</CardTitle>
          </CardHeader>
          <CardContent>
            <FlowDiagram />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Top Visitor Journeys</CardTitle>
              <span className="text-[10px] text-neutral-400">
                Most common path: {topJourney.visitors} visitors
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <JourneyTable />
          </CardContent>
        </Card>

        <div className="text-center py-4 text-xs text-neutral-400">
          Data sourced from Snowflake Dynamic Tables (MUSEUM_VA_DEMO.PUBLIC) &middot;
          National Gallery Singapore &middot; 15 VA zones &middot; 7 transformation layers &middot;{" "}
          {totalVisitors.toLocaleString()} total events
        </div>
      </main>
    </div>
  );
}
