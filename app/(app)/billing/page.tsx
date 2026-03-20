import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function BillingPage() {
  return (
    <section className="space-y-6">
      <Card>
        <p className="text-xs uppercase tracking-[0.08em] text-brand-muted">Billing & Usage</p>
        <h2 className="font-headline text-3xl font-semibold text-brand-primary">Subscription and Consumption</h2>
      </Card>

      <div className="grid gap-4 xl:grid-cols-[2fr_1fr]">
        <Card className="space-y-4">
          <h3 className="font-headline text-lg font-semibold">Current Plan</h3>
          <div className="rounded-lg bg-brand-canvas p-4">
            <p className="text-sm text-brand-muted">Enterprise AI Conversion Suite</p>
            <p className="mt-1 font-headline text-2xl font-semibold text-brand-primary">$4,800 / month</p>
          </div>
          <div className="h-3 rounded-full bg-brand-high">
            <div className="h-3 w-[68%] rounded-full bg-gradient-to-r from-emerald-500 to-slate-900" />
          </div>
          <p className="text-sm text-brand-muted">68% of included AI credits used in current cycle.</p>
          <Button>Upgrade Plan</Button>
        </Card>

        <Card className="space-y-3">
          <h3 className="font-headline text-lg font-semibold">Usage Snapshot</h3>
          <div className="rounded-lg bg-brand-canvas p-3 text-sm">
            <p className="text-brand-muted">AI Calls</p>
            <p className="font-semibold text-brand-primary">42,600</p>
          </div>
          <div className="rounded-lg bg-brand-canvas p-3 text-sm">
            <p className="text-brand-muted">SMS Campaigns</p>
            <p className="font-semibold text-brand-primary">11,204</p>
          </div>
          <div className="rounded-lg bg-brand-canvas p-3 text-sm">
            <p className="text-brand-muted">Predictions Generated</p>
            <p className="font-semibold text-brand-primary">8,391</p>
          </div>
        </Card>
      </div>
    </section>
  );
}
