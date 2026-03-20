"use client";

import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";

const integrations = [
  { name: "Salesforce", status: "Connected", category: "CRM" },
  { name: "HubSpot", status: "Connected", category: "CRM" },
  { name: "Twilio", status: "Connected", category: "Messaging" },
  { name: "DocuSign", status: "Pending", category: "Contracts" }
];

export default function IntegrationsPage() {
  const [open, setOpen] = useState(false);

  return (
    <section className="space-y-6">
      <Card>
        <p className="text-xs uppercase tracking-[0.08em] text-brand-muted">Integrations</p>
        <h2 className="font-headline text-3xl font-semibold text-brand-primary">Platform Connectivity Hub</h2>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {integrations.map((integration) => (
          <Card key={integration.name} className="flex items-center justify-between">
            <div>
              <h3 className="font-headline text-lg font-semibold text-brand-primary">{integration.name}</h3>
              <p className="text-sm text-brand-muted">{integration.category}</p>
            </div>
            <span className="rounded-full bg-brand-low px-3 py-1 text-xs text-brand-muted">{integration.status}</span>
          </Card>
        ))}
      </div>

      <Button onClick={() => setOpen(true)}>Connect New Integration</Button>

      <Modal title="Connect Integration" open={open} onClose={() => setOpen(false)}>
        <form className="space-y-3">
          <input
            className="w-full rounded-lg bg-brand-high px-3 py-2 text-sm outline-none ring-2 ring-transparent focus:ring-brand-primary/20"
            placeholder="Integration name"
          />
          <input
            className="w-full rounded-lg bg-brand-high px-3 py-2 text-sm outline-none ring-2 ring-transparent focus:ring-brand-primary/20"
            placeholder="API key"
          />
          <Button type="button" className="w-full">
            Save Integration
          </Button>
        </form>
      </Modal>
    </section>
  );
}
