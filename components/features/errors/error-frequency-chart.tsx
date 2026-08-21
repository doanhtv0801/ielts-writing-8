"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { ERROR_CATEGORY_META, type UserErrorRecord } from "@/types/domain";

export function ErrorFrequencyChart({ errors }: { errors: UserErrorRecord[] }) {
  const data = errors
    .slice(0, 8)
    .map((e) => ({ label: ERROR_CATEGORY_META[e.category]?.label ?? e.category, occurrences: e.occurrences }));

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ left: 24, right: 16, top: 8, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} className="stroke-border" />
          <XAxis type="number" tick={{ fontSize: 12 }} allowDecimals={false} />
          <YAxis type="category" dataKey="label" width={150} tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{ fontSize: 12, borderRadius: 8 }}
            formatter={(value) => [`${value} occurrences`, ""]}
          />
          <Bar dataKey="occurrences" fill="var(--color-chart-1)" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
