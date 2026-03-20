import { Bell, Search } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/30 bg-white/70 px-4 py-3 backdrop-blur-xl lg:px-8">
      <div className="flex items-center justify-between gap-4">
        <label className="flex w-full max-w-xl items-center gap-2 rounded-lg bg-brand-high px-3 py-2 text-brand-muted">
          <Search className="h-4 w-4" />
          <input
            className="w-full bg-transparent text-sm outline-none placeholder:text-brand-muted"
            placeholder="Search leads, properties, and agents"
          />
        </label>
        <div className="flex items-center gap-3">
          <button
            className="rounded-lg bg-brand-high p-2 text-brand-muted transition hover:text-brand-primary"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
          </button>
          <div className="rounded-lg bg-brand-surface px-3 py-1.5 shadow-ambient">
            <p className="text-sm font-medium text-brand-primary">Maverick</p>
            <p className="text-xs text-brand-muted">Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}
