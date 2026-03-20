import { Card } from "@/components/ui/Card";
import { pipelineColumns } from "@/lib/mock-data";
import { currency } from "@/lib/utils";

export default function PipelinePage() {
  return (
    <section className="space-y-6">
      <Card>
        <p className="text-xs uppercase tracking-[0.08em] text-brand-muted">Pipeline (Kanban)</p>
        <h2 className="font-headline text-3xl font-semibold text-brand-primary">Deal Flow by Stage</h2>
      </Card>

      <div className="grid gap-4 xl:grid-cols-5">
        {pipelineColumns.map((column) => (
          <div key={column.stage} className="space-y-3 rounded-xl bg-brand-low p-3">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-brand-primary">{column.stage}</h3>
              <span className="rounded-full bg-brand-surface px-2 py-1 text-xs text-brand-muted">
                {column.items.length}
              </span>
            </div>
            {column.items.map((lead) => (
              <Card key={lead.id} className="space-y-2 p-3">
                <p className="font-medium text-brand-primary">{lead.name}</p>
                <p className="text-xs text-brand-muted">{lead.propertyType}</p>
                <p className="text-sm font-semibold text-brand-primary">{currency(lead.budget)}</p>
              </Card>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
