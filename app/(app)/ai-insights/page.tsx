import { Card } from "@/components/ui/Card";

const insights = [
  {
    title: "Best time to contact high-value leads",
    detail:
      "Tuesday 10:00-12:00 shows 18% higher meeting acceptance for leads with score above 85.",
    confidence: "93%"
  },
  {
    title: "Pricing objection trend",
    detail:
      "Luxury segment objections increased by 11% in the last 2 weeks. Recommend emphasizing financing scenarios.",
    confidence: "89%"
  },
  {
    title: "Agent assignment optimization",
    detail:
      "Re-routing inbound condo leads to Jordan Lee increases close probability by 7.4%.",
    confidence: "91%"
  }
];

export default function AiInsightsPage() {
  return (
    <section className="space-y-6">
      <Card>
        <p className="text-xs uppercase tracking-[0.08em] text-brand-muted">AI Insights</p>
        <h2 className="font-headline text-3xl font-semibold text-brand-primary">Intelligence Briefing</h2>
      </Card>

      <div className="grid gap-4">
        {insights.map((insight) => (
          <Card key={insight.title} className="border-l-2 border-emerald-500 space-y-2">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-headline text-lg font-semibold text-brand-primary">{insight.title}</h3>
              <span className="animate-pulseSlow rounded-full bg-emerald-100 px-2 py-1 text-xs text-emerald-700">
                {insight.confidence}
              </span>
            </div>
            <p className="text-sm text-brand-muted">{insight.detail}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
