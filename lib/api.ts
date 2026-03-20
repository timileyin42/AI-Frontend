import { agents, channelPerformance, leads, monthlyRevenue, pipelineColumns } from "@/lib/mock-data";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getDashboardData() {
  await wait(120);
  return {
    leads,
    agents,
    monthlyRevenue,
    channelPerformance,
    pipelineColumns,
    totals: {
      activeLeads: 138,
      conversionRate: 29.4,
      mrr: 138000,
      aiWins: 34
    }
  };
}

export async function getLeadById(id: string) {
  await wait(80);
  return leads.find((lead) => lead.id === id) ?? null;
}
