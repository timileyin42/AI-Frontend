import Link from "next/link";
import { ArrowRight, BarChart2, Zap, BrainCircuit, Activity } from "lucide-react";

import { Button } from "@/components/ui/Button";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-surface font-body text-brand-text">
      {/* Navigation */}
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-100 bg-white/80 px-6 py-4 backdrop-blur-md lg:px-12">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-primary text-white">
            <BotIcon />
          </div>
          <span className="font-headline text-lg font-bold tracking-tight text-brand-primary">Prophet Intelligence</span>
        </div>
        <nav className="hidden items-center gap-8 md:flex">
          <Link href="#intelligence" className="text-sm font-medium text-brand-muted hover:text-brand-primary">Intelligence</Link>
          <Link href="#inventory" className="text-sm font-medium text-brand-muted hover:text-brand-primary">Inventory</Link>
          <Link href="#performance" className="text-sm font-medium text-brand-muted hover:text-brand-primary">Performance</Link>
          <Link href="#agents" className="text-sm font-medium text-brand-muted hover:text-brand-primary">Agents</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-sm font-medium text-brand-muted hover:text-brand-primary">
            Sign In
          </Link>
          <Button asChild>
            <Link href="/dashboard">Get Started</Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden px-6 pt-20 pb-24 lg:px-12 lg:pt-32 lg:pb-32">
          {/* Subtle background pill shapes / grad */}
          <div className="absolute top-0 right-0 -z-10 h-[600px] w-[800px] -translate-y-1/4 translate-x-1/4 rounded-full bg-brand-low/50 blur-3xl" />
          
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div className="max-w-xl space-y-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200">
                  <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
                  AI Motion Intelligence
                </div>
                
                <h1 className="font-headline text-5xl font-extrabold leading-[1.1] text-brand-primary lg:text-7xl">
                  AI-Powered Real Estate Lead Conversion.
                </h1>
                <p className="text-lg leading-relaxed text-brand-muted">
                  Precision-engineered algorithms that score, nurture, and close leads with architectural accuracy. Transform your agency into a data-driven powerhouse.
                </p>
                <div className="flex items-center gap-4">
                  <Button asChild className="h-12 px-8 text-base">
                    <Link href="/dashboard">Get Started</Link>
                  </Button>
                  <Button asChild variant="ghost" className="h-12 px-8 text-base ring-1 ring-slate-200">
                    <Link href="#demo">Request Demo</Link>
                  </Button>
                </div>
              </div>

              {/* Hero Visual showing Prophet Analysis Card */}
              <div className="relative mx-auto w-full max-w-lg">
                <div className="relative flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-ambient ring-1 ring-slate-100">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-brand-canvas p-2 text-emerald-600">
                        <Activity className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-headline text-sm font-semibold text-brand-primary">Prophet Analysis</h3>
                        <p className="text-xs text-brand-muted">Live Evaluation</p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <div className="h-2 w-2 rounded-full bg-emerald-500" />
                      <div className="h-2 w-2 rounded-full bg-slate-200" />
                      <div className="h-2 w-2 rounded-full bg-slate-200" />
                    </div>
                  </div>

                  <div className="mt-2 grid grid-cols-2 gap-4">
                    <div className="rounded-xl bg-slate-50 p-4">
                      <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">AI Score Level</p>
                      <p className="mt-2 text-2xl font-bold text-slate-900">Critical</p>
                    </div>
                    <div className="rounded-xl bg-emerald-50 p-4 ring-1 ring-emerald-200">
                      <p className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">Recommended Action</p>
                      <p className="mt-2 text-2xl font-bold text-emerald-900">Follow up</p>
                    </div>
                  </div>

                  <div className="space-y-3 mt-4">
                    {[65, 85, 40].map((width, i) => (
                      <div key={i} className="flex h-3 w-full items-center overflow-hidden rounded-full bg-slate-100">
                        <div className={`h-full bg-slate-900`} style={{ width: `${width}%` }} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Bento Grid */}
        <section className="bg-brand-canvas px-6 py-24 lg:px-12">
          <div className="mx-auto max-w-7xl space-y-16">
            <div className="max-w-2xl">
              <h2 className="font-headline text-3xl font-bold text-brand-primary lg:text-4xl">The Precision Ledger</h2>
              <p className="mt-4 text-lg text-brand-muted">
                Our platform doesn&apos;t just store data; it interprets the structural nuances of real estate lead behavior to accelerate conversions.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-12 lg:grid-rows-2">
              {/* Intelligent Ranking */}
              <div className="rounded-3xl bg-white p-8 shadow-ambient ring-1 ring-slate-100 lg:col-span-5 lg:row-span-1">
                <BarChart2 className="h-8 w-8 text-brand-primary mb-6" />
                <h3 className="font-headline text-xl font-bold text-brand-primary">Intelligent Ranking</h3>
                <p className="mt-3 text-sm text-brand-muted">
                  Every lead is evaluated against 40+ architecture data points, including search history, property interactions, and local market shifts.
                </p>
              </div>

              {/* Automated Follow-ups */}
              <div className="rounded-3xl bg-white p-8 shadow-ambient ring-1 ring-slate-100 lg:col-span-5 lg:row-span-1 lg:col-start-1 lg:row-start-2">
                <Zap className="h-8 w-8 text-brand-primary mb-6" />
                <h3 className="font-headline text-xl font-bold text-brand-primary">Automated Follow-ups</h3>
                <p className="mt-3 text-sm text-brand-muted">
                  Smart sequences that optimize timing based on demographic shifts to provide leads with context-rich data.
                </p>
              </div>

              {/* Agency Intelligence */}
              <div className="relative overflow-hidden rounded-3xl bg-white p-8 shadow-ambient ring-1 ring-slate-100 lg:col-span-7 lg:row-span-2 lg:col-start-6 lg:row-start-1 flex flex-col">
                <div className="relative z-10 flex-1">
                  <BrainCircuit className="h-8 w-8 text-brand-primary mb-6" />
                  <h3 className="font-headline text-2xl font-bold text-brand-primary">Agency Intelligence</h3>
                  <p className="mt-3 max-w-md text-brand-muted">
                    Deep integration with regional datasets unlocks unprecedented agency-level efficiency and performance.
                  </p>
                </div>
                
                {/* Mock Card inside the grid */}
                <div className="mt-8 rounded-2xl bg-slate-900 p-6 text-white shadow-2xl lg:ml-auto lg:w-3/4">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-700">
                    <span className="text-sm font-medium text-slate-300">Performance Metrics</span>
                    <span className="flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                  </div>
                  <div className="mt-6 flex items-end justify-between">
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wider">Conversion Lift</p>
                      <p className="mt-1 font-headline text-5xl font-bold text-white">+42%</p>
                    </div>
                    <div className="flex h-12 w-24 items-end gap-1">
                      {[30, 45, 60, 40, 80, 100].map((h, i) => (
                        <div key={i} className="w-full bg-emerald-500 rounded-t-sm" style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-slate-900 px-6 py-32 text-center lg:px-12">
          <div className="mx-auto max-w-3xl space-y-8">
            <h2 className="font-headline text-4xl font-bold text-white lg:text-5xl">
              Architect Your Future<br />Success Today.
            </h2>
            <p className="text-lg text-slate-300">
              Join 2,400+ premium agencies using Prophet Intelligence to dominate their markets with surgical precision.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row pt-4">
              <Button asChild className="h-14 bg-emerald-500 px-10 text-base text-slate-900 hover:bg-emerald-400">
                <Link href="/dashboard">Start Free Trial</Link>
              </Button>
              <Button asChild variant="ghost" className="h-14 px-10 text-base text-white ring-1 ring-slate-700 hover:bg-slate-800 hover:text-white">
                <Link href="#pricing">View Enterprise Pricing</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white px-6 py-8 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm font-medium text-brand-primary">Prophet Intelligence</p>
        <div className="flex gap-6 text-xs text-brand-muted">
          <Link href="#" className="hover:text-brand-primary">Privacy Policy</Link>
          <Link href="#" className="hover:text-brand-primary">Terms of Service</Link>
          <Link href="#" className="hover:text-brand-primary">API Documentation</Link>
        </div>
      </footer>
    </div>
  );
}

function BotIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round">
      <path d="M12 8V4H8" />
      <rect width="16" height="12" x="4" y="8" rx="2" />
      <path d="M2 14h2" />
      <path d="M20 14h2" />
      <path d="M15 13v2" />
      <path d="M9 13v2" />
    </svg>
  );
}

