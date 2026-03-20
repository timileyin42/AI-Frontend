"use client";

import { useEffect, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

type ChannelChartProps = {
  data: { name: string; value: number }[];
};

const colors = ["#0F172A", "#10B981", "#6366F1", "#334155"];

export function ChannelChart({ data }: ChannelChartProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const formatPercent = (value: unknown) => {
    if (typeof value === "number") {
      return `${value}%`;
    }
    return "0%";
  };

  if (!mounted) {
    return <div className="h-72 w-full rounded-xl bg-brand-surface p-4 shadow-ambient ring-1 ring-slate-200/50" />;
  }

  return (
    <div className="h-72 w-full rounded-xl bg-brand-surface p-4 shadow-ambient ring-1 ring-slate-200/50">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={60} outerRadius={92} paddingAngle={4}>
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip formatter={formatPercent} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
