import { ChannelChart } from "@/components/features/analytics/ChannelChart";
import { RevenueChart } from "@/components/features/analytics/RevenueChart";
import { Card } from "@/components/ui/Card";
import { channelPerformance, monthlyRevenue } from "@/lib/mock-data";

export default function AnalyticsPage() {
  return (
    <section className="space-y-6">
      <Card>
        <p className="text-xs uppercase tracking-[0.08em] text-brand-muted">Analytics Dashboard</p>
        <h2 className="font-headline text-3xl font-semibold text-brand-primary">Conversion and Revenue Intelligence</h2>
      </Card>

      <div className="grid gap-4 xl:grid-cols-[2fr_1fr]">
        <RevenueChart data={monthlyRevenue} />
        <ChannelChart data={channelPerformance} />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-xs uppercase tracking-[0.05em] text-brand-muted">Time to Close</p>
          <p className="mt-2 font-headline text-2xl font-semibold">31 days</p>
        </Card>
        <Card>
          <p className="text-xs uppercase tracking-[0.05em] text-brand-muted">CAC</p>
          <p className="mt-2 font-headline text-2xl font-semibold">$1,240</p>
        </Card>
        <Card>
          <p className="text-xs uppercase tracking-[0.05em] text-brand-muted">Pipeline Velocity</p>
          <p className="mt-2 font-headline text-2xl font-semibold">+12.8%</p>
        </Card>
      </div>
    </section>
  );
}
