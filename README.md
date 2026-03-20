# Prophet Intelligence

This is the frontend application for **Prophet Intelligence** (also known internally as ApexConvert AI), a high-end AI-powered Real Estate Lead Conversion platform. The project features a public-facing landing page and a fully authenticated dashboard experience for managing real estate leads, agents, workflows, and analytics.

## Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Charts:** [Recharts](https://recharts.org/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Components/Utilities:** `clsx`, `tailwind-merge`

## Features

- **Marketing Landing Page:** Clean, conversion-optimized public page.
- **Dashboard:** High-level metrics for active leads, MRR, conversion rates, and AI-driven wins.
- **Lead Management:**
  - Robust tables with pagination and filtering.
  - Detailed single-lead view featuring AI qualifications and activity history.
- **Pipeline (Kanban view):** Visual workflow for tracking deals across stages.
- **Analytics:** Data visualizations (Area charts, Pie charts) representing revenue and channel performance.
- **Agent Management:** Performance tracking and capacity monitoring for real estate agents.
- **AI Insights:** Proactive intelligence briefings identifying optimal follow-up times and strategic guidance.

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the landing page.
Navigate to [http://localhost:3000/dashboard](http://localhost:3000/dashboard) to view the SaaS application.

## Project Structure

```text
/app
  ├── page.tsx               # Public Landing Page
  ├── layout.tsx             # Root layout (handles fonts & globals)
  └── (app)/                 # Dashboard Route Group (authenticated area)
      ├── layout.tsx         # Sidebar & Header wrapper
      ├── dashboard/         # Dashboard homepage
      ├── leads/             # Lead management and details
      ├── pipeline/          # Kanban board
      ├── analytics/         # Reporting and charts
      ├── agents/            # Team performance
      ├── billing/           # Subscription and usage
      ├── integrations/      # Connected CRM and messaging tools
      ├── settings/          # Workspace configuration
      └── ai-insights/       # AI recommendations

/components
  ├── layout/                # Global layout elements (Sidebar, Header)
  ├── ui/                    # Reusable UI primitives (Button, Card, Table, Modal)
  └── features/              # Feature-specific components (Charts, Lead Filters)

/lib
  ├── api.ts                 # Data fetching definitions
  ├── mock-data.ts           # Local development data
  └── utils.ts               # Tailwind and formatting utilities
```

## Data Integration 

Currently, the application is wired up using realistic mock data found in `/lib/mock-data.ts`. The access methods in `/lib/api.ts` can be updated to fetch from your real backend endpoints and APIs when ready.
