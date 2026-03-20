import { notFound } from "next/navigation";

import { Card } from "@/components/ui/Card";
import { getLeadById } from "@/lib/api";
import { currency } from "@/lib/utils";

type LeadDetailPageProps = {
  params: {
    id: string;
  };
};

export default async function LeadDetailPage({ params }: LeadDetailPageProps) {
  const lead = await getLeadById(params.id);

  if (!lead) {
    notFound();
  }

  return (
    <section className="space-y-6">
      <Card>
        <p className="text-xs uppercase tracking-[0.08em] text-brand-muted">Lead Detail View</p>
        <h2 className="font-headline text-3xl font-semibold text-brand-primary">{lead.name}</h2>
        <p className="mt-2 text-sm text-brand-muted">{lead.email}</p>
      </Card>

      <div className="grid gap-4 xl:grid-cols-[2fr_1fr]">
        <Card className="space-y-4">
          <h3 className="font-headline text-lg font-semibold">Qualification Snapshot</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg bg-brand-canvas p-3">
              <p className="text-xs uppercase tracking-[0.05em] text-brand-muted">Budget</p>
              <p className="text-lg font-semibold">{currency(lead.budget)}</p>
            </div>
            <div className="rounded-lg bg-brand-canvas p-3">
              <p className="text-xs uppercase tracking-[0.05em] text-brand-muted">AI Score</p>
              <p className="text-lg font-semibold text-emerald-700">{lead.score}</p>
            </div>
            <div className="rounded-lg bg-brand-canvas p-3">
              <p className="text-xs uppercase tracking-[0.05em] text-brand-muted">Stage</p>
              <p className="text-lg font-semibold">{lead.stage}</p>
            </div>
            <div className="rounded-lg bg-brand-canvas p-3">
              <p className="text-xs uppercase tracking-[0.05em] text-brand-muted">Assigned Agent</p>
              <p className="text-lg font-semibold">{lead.assignedAgent}</p>
            </div>
          </div>
        </Card>

        <Card className="space-y-3">
          <h3 className="font-headline text-lg font-semibold">AI Insight</h3>
          <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">{lead.aiSummary}</p>
          <p className="text-xs text-brand-muted">Last activity: {lead.lastActivity}</p>
        </Card>
      </div>
    </section>
  );
}
