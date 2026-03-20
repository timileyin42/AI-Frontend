import { LeadsTable } from "@/components/features/leads/LeadsTable";
import { Card } from "@/components/ui/Card";
import { leads } from "@/lib/mock-data";

export default function LeadsPage() {
  return (
    <section className="space-y-6">
      <Card>
        <p className="text-xs uppercase tracking-[0.08em] text-brand-muted">Leads Page</p>
        <h2 className="font-headline text-3xl font-semibold text-brand-primary">Leads Management</h2>
        <p className="mt-2 text-sm text-brand-muted">
          Search, filter, and prioritize leads with AI scoring and lifecycle context.
        </p>
      </Card>
      <LeadsTable rows={leads} />
    </section>
  );
}
