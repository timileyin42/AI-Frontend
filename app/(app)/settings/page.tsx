import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function SettingsPage() {
  return (
    <section className="space-y-6">
      <Card>
        <p className="text-xs uppercase tracking-[0.08em] text-brand-muted">Settings</p>
        <h2 className="font-headline text-3xl font-semibold text-brand-primary">Workspace Configuration</h2>
      </Card>

      <Card className="space-y-4">
        <h3 className="font-headline text-lg font-semibold">General Preferences</h3>
        <div className="grid gap-3 md:grid-cols-2">
          <input
            className="rounded-lg bg-brand-high px-3 py-2 text-sm outline-none ring-2 ring-transparent focus:ring-brand-primary/20"
            placeholder="Company name"
            defaultValue="ApexConvert Realty"
          />
          <input
            className="rounded-lg bg-brand-high px-3 py-2 text-sm outline-none ring-2 ring-transparent focus:ring-brand-primary/20"
            placeholder="Timezone"
            defaultValue="America/Los_Angeles"
          />
          <input
            className="rounded-lg bg-brand-high px-3 py-2 text-sm outline-none ring-2 ring-transparent focus:ring-brand-primary/20"
            placeholder="Default lead owner"
            defaultValue="Maya Wells"
          />
          <input
            className="rounded-lg bg-brand-high px-3 py-2 text-sm outline-none ring-2 ring-transparent focus:ring-brand-primary/20"
            placeholder="Notification email"
            defaultValue="ops@apexconvert.ai"
          />
        </div>
        <Button className="w-fit">Save Changes</Button>
      </Card>
    </section>
  );
}
