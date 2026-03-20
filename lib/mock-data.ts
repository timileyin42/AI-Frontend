export type LeadStage = "New" | "Qualified" | "Negotiation" | "Won" | "Lost";

export type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string;
  propertyType: "Condo" | "Single Family" | "Townhouse" | "Luxury";
  budget: number;
  score: number;
  source: "Google Ads" | "Referral" | "Organic" | "Zillow";
  stage: LeadStage;
  assignedAgent: string;
  lastActivity: string;
  aiSummary: string;
};

export type Agent = {
  id: string;
  name: string;
  region: string;
  activeLeads: number;
  conversionRate: number;
  status: "Active" | "Onboarding" | "Paused";
};

export const leads: Lead[] = [
  {
    id: "ld-1001",
    name: "Ava Thompson",
    email: "ava.thompson@email.com",
    phone: "(415) 555-1928",
    propertyType: "Luxury",
    budget: 1950000,
    score: 94,
    source: "Referral",
    stage: "Negotiation",
    assignedAgent: "Maya Wells",
    lastActivity: "2h ago",
    aiSummary: "High-intent buyer, financing pre-approved, prefers modern builds near downtown."
  },
  {
    id: "ld-1002",
    name: "Noah Reed",
    email: "noah.reed@email.com",
    phone: "(323) 555-0174",
    propertyType: "Townhouse",
    budget: 875000,
    score: 88,
    source: "Google Ads",
    stage: "Qualified",
    assignedAgent: "Jordan Lee",
    lastActivity: "5h ago",
    aiSummary: "Responds best to SMS, timeline is within 60 days, values school district scores."
  },
  {
    id: "ld-1003",
    name: "Isabella Grant",
    email: "isabella.grant@email.com",
    phone: "(917) 555-1114",
    propertyType: "Condo",
    budget: 670000,
    score: 72,
    source: "Zillow",
    stage: "New",
    assignedAgent: "Maya Wells",
    lastActivity: "1d ago",
    aiSummary: "Early stage explorer, likely to convert with neighborhood comparables."
  },
  {
    id: "ld-1004",
    name: "Liam Carter",
    email: "liam.carter@email.com",
    phone: "(646) 555-2331",
    propertyType: "Single Family",
    budget: 1210000,
    score: 81,
    source: "Organic",
    stage: "Qualified",
    assignedAgent: "Priya Shah",
    lastActivity: "4h ago",
    aiSummary: "Family relocating for work; needs a quick close and flexible viewing windows."
  },
  {
    id: "ld-1005",
    name: "Sophia Miles",
    email: "sophia.miles@email.com",
    phone: "(206) 555-4487",
    propertyType: "Luxury",
    budget: 2300000,
    score: 97,
    source: "Referral",
    stage: "Won",
    assignedAgent: "Jordan Lee",
    lastActivity: "3d ago",
    aiSummary: "Converted after tailored valuation walkthrough and staged offer strategy."
  },
  {
    id: "ld-1006",
    name: "Ethan Brooks",
    email: "ethan.brooks@email.com",
    phone: "(408) 555-0191",
    propertyType: "Condo",
    budget: 740000,
    score: 69,
    source: "Google Ads",
    stage: "Lost",
    assignedAgent: "Priya Shah",
    lastActivity: "1w ago",
    aiSummary: "Budget mismatch and delayed financing paperwork lowered win probability."
  }
];

export const agents: Agent[] = [
  {
    id: "ag-01",
    name: "Maya Wells",
    region: "San Francisco",
    activeLeads: 42,
    conversionRate: 31,
    status: "Active"
  },
  {
    id: "ag-02",
    name: "Jordan Lee",
    region: "Los Angeles",
    activeLeads: 38,
    conversionRate: 28,
    status: "Active"
  },
  {
    id: "ag-03",
    name: "Priya Shah",
    region: "Seattle",
    activeLeads: 29,
    conversionRate: 24,
    status: "Onboarding"
  }
];

export const monthlyRevenue = [
  { month: "Jan", revenue: 84000, leads: 108 },
  { month: "Feb", revenue: 92000, leads: 121 },
  { month: "Mar", revenue: 103000, leads: 132 },
  { month: "Apr", revenue: 111000, leads: 140 },
  { month: "May", revenue: 126000, leads: 151 },
  { month: "Jun", revenue: 138000, leads: 164 }
];

export const channelPerformance = [
  { name: "Google Ads", value: 38 },
  { name: "Referral", value: 27 },
  { name: "Organic", value: 19 },
  { name: "Zillow", value: 16 }
];

export const pipelineColumns: { stage: LeadStage; items: Lead[] }[] = [
  "New",
  "Qualified",
  "Negotiation",
  "Won",
  "Lost"
].map((stage) => ({
  stage: stage as LeadStage,
  items: leads.filter((lead) => lead.stage === stage)
}));
