import { Card } from "@/components/ui/Card";
import { agents } from "@/lib/mock-data";

export default function AgentsPage() {
  return (
    <section className="space-y-6">
      <Card>
        <p className="text-xs uppercase tracking-[0.08em] text-brand-muted">Agent Management</p>
        <h2 className="font-headline text-3xl font-semibold text-brand-primary">Team Performance and Capacity</h2>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        {agents.map((agent) => (
          <Card key={agent.id} className="space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-headline text-lg font-semibold">{agent.name}</h3>
                <p className="text-sm text-brand-muted">{agent.region}</p>
              </div>
              <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs text-emerald-700">{agent.status}</span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg bg-brand-canvas p-3">
                <p className="text-xs uppercase tracking-[0.05em] text-brand-muted">Active Leads</p>
                <p className="mt-1 text-lg font-semibold text-brand-primary">{agent.activeLeads}</p>
              </div>
              <div className="rounded-lg bg-brand-canvas p-3">
                <p className="text-xs uppercase tracking-[0.05em] text-brand-muted">Conversion</p>
                <p className="mt-1 text-lg font-semibold text-brand-primary">{agent.conversionRate}%</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
