import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

import { ChannelChart } from "@/components/features/analytics/ChannelChart";
import { RevenueChart } from "@/components/features/analytics/RevenueChart";
import { Card } from "@/components/ui/Card";
import { getDashboardData } from "@/lib/api";
import { compactNumber, currency } from "@/lib/utils";

export default async function DashboardPage() {
  const { totals, monthlyRevenue, channelPerformance, leads } = await getDashboardData();

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.08em] text-brand-muted">Dashboard</p>
          <h2 className="font-headline text-3xl font-semibold text-brand-primary">Lead Conversion Command Center</h2>
        </div>
        <Link
          href="/ai-insights"
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-glow"
        >
          <Sparkles className="h-4 w-4 animate-pulseSlow" />
          AI Recommendations
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <p className="text-xs uppercase tracking-[0.05em] text-brand-muted">Active Leads</p>
          <p className="mt-2 font-headline text-3xl font-semibold">{compactNumber(totals.activeLeads)}</p>
        </Card>
        <Card>
          <p className="text-xs uppercase tracking-[0.05em] text-brand-muted">Conversion Rate</p>
          <p className="mt-2 font-headline text-3xl font-semibold">{totals.conversionRate}%</p>
        </Card>
        <Card>
          <p className="text-xs uppercase tracking-[0.05em] text-brand-muted">MRR</p>
          <p className="mt-2 font-headline text-3xl font-semibold">{currency(totals.mrr)}</p>
        </Card>
        <Card>
          <p className="text-xs uppercase tracking-[0.05em] text-brand-muted">AI Wins</p>
          <p className="mt-2 font-headline text-3xl font-semibold">{totals.aiWins}</p>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-[2fr_1fr]">
        <RevenueChart data={monthlyRevenue} />
        <ChannelChart data={channelPerformance} />
      </div>

      <Card className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-headline text-lg font-semibold">High-Intent Leads</h3>
          <Link href="/leads" className="text-sm text-brand-muted hover:text-brand-primary">
            View all
          </Link>
        </div>
        <div className="space-y-2">
          {leads.slice(0, 4).map((lead) => (
            <div key={lead.id} className="flex items-center justify-between rounded-lg bg-brand-canvas px-3 py-2">
              <div>
                <p className="font-medium text-brand-primary">{lead.name}</p>
                <p className="text-xs text-brand-muted">{lead.aiSummary}</p>
              </div>
              <Link href={`/leads/${lead.id}`} className="text-brand-primary">
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}
