"use client";

import { useEffect, useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { currency } from "@/lib/utils";

type RevenueChartProps = {
  data: { month: string; revenue: number }[];
};

export function RevenueChart({ data }: RevenueChartProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const formatCurrency = (value: unknown) => {
    if (typeof value === "number") {
      return currency(value);
    }
    return "$0";
  };

  if (!mounted) {
    return <div className="h-72 w-full rounded-xl bg-brand-surface p-4 shadow-ambient ring-1 ring-slate-200/50" />;
  }

  return (
    <div className="h-72 w-full rounded-xl bg-brand-surface p-4 shadow-ambient ring-1 ring-slate-200/50">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="revGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#0F172A" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 4" stroke="#E2E8F0" />
          <XAxis dataKey="month" stroke="#64748B" />
          <YAxis stroke="#64748B" tickFormatter={(value) => `$${value / 1000}k`} />
          <Tooltip formatter={formatCurrency} />
          <Area type="monotone" dataKey="revenue" stroke="#0F172A" fill="url(#revGradient)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
