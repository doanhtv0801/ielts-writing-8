"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowRight } from "lucide-react";

import type { ChartSpec } from "@/types/domain";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/** Fixed categorical order — never cycled beyond 5 series/categories per chart. */
const CHART_COLORS = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
];

type NonMixedSpec = Exclude<ChartSpec, { kind: "mixed" }>;

function LineChartInner({ spec }: { spec: NonMixedSpec & { kind: "line" } }) {
  const data = spec.categories.map((category, i) => {
    const row: Record<string, string | number> = { category };
    spec.series.forEach((s) => {
      row[s.name] = s.values[i];
    });
    return row;
  });
  const unitSuffix = spec.unit ?? "";

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ left: 8, right: 16, top: 8, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-border" />
          <XAxis dataKey="category" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${v}${unitSuffix}`} width={unitSuffix ? 48 : 36} />
          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} formatter={(value) => [`${value}${unitSuffix}`, ""]} />
          {spec.series.length > 1 && <Legend wrapperStyle={{ fontSize: 12 }} />}
          {spec.series.map((s, i) => (
            <Line
              key={s.name}
              type="monotone"
              dataKey={s.name}
              stroke={CHART_COLORS[i % CHART_COLORS.length]}
              strokeWidth={2}
              dot={{ r: 3 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function BarChartInner({ spec }: { spec: NonMixedSpec & { kind: "bar" } }) {
  const data = spec.categories.map((category, i) => {
    const row: Record<string, string | number> = { category };
    spec.series.forEach((s) => {
      row[s.name] = s.values[i];
    });
    return row;
  });
  const unitSuffix = spec.unit ?? "";
  const horizontal = spec.horizontal ?? false;

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout={horizontal ? "vertical" : "horizontal"}
          margin={{ left: horizontal ? 24 : 8, right: 16, top: 8, bottom: 8 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={!horizontal} vertical={horizontal} className="stroke-border" />
          {horizontal ? (
            <>
              <XAxis type="number" tick={{ fontSize: 12 }} tickFormatter={(v) => `${v}${unitSuffix}`} />
              <YAxis type="category" dataKey="category" width={110} tick={{ fontSize: 12 }} />
            </>
          ) : (
            <>
              <XAxis dataKey="category" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${v}${unitSuffix}`} width={unitSuffix ? 48 : 36} />
            </>
          )}
          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} formatter={(value) => [`${value}${unitSuffix}`, ""]} />
          {spec.series.length > 1 && <Legend wrapperStyle={{ fontSize: 12 }} />}
          {spec.series.map((s, i) => (
            <Bar
              key={s.name}
              dataKey={s.name}
              fill={CHART_COLORS[i % CHART_COLORS.length]}
              radius={horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function PieChartInner({ spec }: { spec: NonMixedSpec & { kind: "pie" } }) {
  return (
    <div className={cn("grid gap-4", spec.charts.length > 1 ? "sm:grid-cols-2" : "grid-cols-1")}>
      {spec.charts.map((chart) => (
        <div key={chart.title} className="flex flex-col items-center gap-1">
          <p className="text-xs font-medium text-muted-foreground">{chart.title}</p>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chart.data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="45%"
                  outerRadius="80%"
                  paddingAngle={2}
                  stroke="var(--color-card)"
                  strokeWidth={2}
                >
                  {chart.data.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} formatter={(value) => [`${value}%`, ""]} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      ))}
    </div>
  );
}

function TableChartInner({ spec }: { spec: NonMixedSpec & { kind: "table" } }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            {spec.columns.map((col) => (
              <th key={col} className="px-3 py-2 text-left font-medium text-muted-foreground">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {spec.rows.map((row, i) => (
            <tr key={i} className={cn("border-b border-border last:border-0", i % 2 === 1 && "bg-muted/40")}>
              {row.map((cell, j) => (
                <td key={j} className={cn("px-3 py-2", j === 0 ? "font-medium" : "text-muted-foreground")}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ProcessChartInner({ spec }: { spec: NonMixedSpec & { kind: "process" } }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {spec.stages.map((stage, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className="flex min-w-32 flex-col gap-0.5 rounded-lg border border-border bg-muted/40 px-3 py-2">
            <span className="text-xs font-medium text-primary">Stage {i + 1}</span>
            <span className="text-xs leading-snug">{stage}</span>
          </div>
          {i < spec.stages.length - 1 && <ArrowRight className="size-4 shrink-0 text-muted-foreground" />}
        </div>
      ))}
    </div>
  );
}

function MapChartInner({ spec }: { spec: NonMixedSpec & { kind: "map" } }) {
  return (
    <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
      <div className="space-y-2 rounded-lg border border-border bg-muted/40 p-3">
        <p className="text-xs font-medium text-primary">{spec.beforeLabel}</p>
        <ul className="space-y-1 text-xs">
          {spec.beforeItems.map((item, i) => (
            <li key={i}>&bull; {item}</li>
          ))}
        </ul>
      </div>
      <ArrowRight className="mx-auto size-5 shrink-0 rotate-90 text-muted-foreground sm:rotate-0" />
      <div className="space-y-2 rounded-lg border border-border bg-muted/40 p-3">
        <p className="text-xs font-medium text-primary">{spec.afterLabel}</p>
        <ul className="space-y-1 text-xs">
          {spec.afterItems.map((item, i) => (
            <li key={i}>&bull; {item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ChartInner({ spec }: { spec: NonMixedSpec }) {
  switch (spec.kind) {
    case "line":
      return <LineChartInner spec={spec} />;
    case "bar":
      return <BarChartInner spec={spec} />;
    case "pie":
      return <PieChartInner spec={spec} />;
    case "table":
      return <TableChartInner spec={spec} />;
    case "process":
      return <ProcessChartInner spec={spec} />;
    case "map":
      return <MapChartInner spec={spec} />;
  }
}

function captionFor(spec: ChartSpec): string | undefined {
  if (spec.kind === "map") return "Simplified before/after schematic — not a literal geographic map.";
  if (spec.kind === "table" || spec.kind === "process") return undefined;
  return "Illustrative chart for this mission's described data — not to exact scale.";
}

/** Renders a Task 1 mission's ChartSpec — dispatches to the matching visual (or, for "mixed", several side by side). */
export function Task1Chart({ spec }: { spec: ChartSpec }) {
  return (
    <Card>
      <CardContent className="space-y-3 pt-2">
        {spec.kind === "mixed" ? (
          <div className={cn("grid gap-4", spec.items.length > 1 ? "sm:grid-cols-2" : "grid-cols-1")}>
            {spec.items.map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">{item.label}</p>
                <ChartInner spec={item.chart} />
              </div>
            ))}
          </div>
        ) : (
          <ChartInner spec={spec} />
        )}
        {captionFor(spec) && <p className="text-center text-xs text-muted-foreground">{captionFor(spec)}</p>}
      </CardContent>
    </Card>
  );
}
