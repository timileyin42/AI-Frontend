"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BarChart3,
  Bot,
  Cable,
  CreditCard,
  LayoutDashboard,
  Settings2,
  UserSquare2,
  Users
} from "lucide-react";

import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/leads", label: "Leads", icon: Users },
  { href: "/pipeline", label: "Pipeline", icon: Activity },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/agents", label: "Agent Management", icon: UserSquare2 },
  { href: "/billing", label: "Billing & Usage", icon: CreditCard },
  { href: "/integrations", label: "Integrations", icon: Cable },
  { href: "/settings", label: "Settings", icon: Settings2 },
  { href: "/ai-insights", label: "AI Insights", icon: Bot }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-72 flex-col justify-between bg-brand-low px-4 py-6 lg:flex">
      <div>
        <div className="rounded-xl bg-brand-surface px-4 py-4 shadow-ambient">
          <p className="text-xs uppercase tracking-[0.08em] text-brand-muted">Architectural Ledger</p>
          <h1 className="mt-1 font-headline text-lg font-semibold text-brand-primary">ApexConvert AI</h1>
        </div>
        <nav className="mt-8 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-brand-muted transition",
                  isActive ? "bg-brand-surface text-brand-primary shadow-ambient" : "hover:bg-brand-high"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="rounded-xl bg-gradient-to-br from-slate-900 to-slate-700 p-4 text-white">
        <p className="text-xs uppercase tracking-[0.08em] text-slate-300">AI Pulse</p>
        <p className="mt-2 text-sm">34 conversion wins this week driven by AI follow-up scoring.</p>
      </div>
    </aside>
  );
}
