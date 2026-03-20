"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { LeadsFilters } from "@/components/features/leads/LeadsFilters";
import { Button } from "@/components/ui/Button";
import { Table } from "@/components/ui/Table";
import { type Lead } from "@/lib/mock-data";
import { compactNumber, currency } from "@/lib/utils";

type LeadsTableProps = {
  rows: Lead[];
};

const PAGE_SIZE = 5;

export function LeadsTable({ rows }: LeadsTableProps) {
  const [search, setSearch] = useState("");
  const [stage, setStage] = useState("All");
  const [source, setSource] = useState("All");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return rows.filter((lead) => {
      const searchMatches =
        lead.name.toLowerCase().includes(search.toLowerCase()) ||
        lead.email.toLowerCase().includes(search.toLowerCase());
      const stageMatches = stage === "All" || lead.stage === stage;
      const sourceMatches = source === "All" || lead.source === source;
      return searchMatches && stageMatches && sourceMatches;
    });
  }, [rows, search, source, stage]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const columns = [
    {
      key: "lead",
      header: "Lead",
      render: (row: Lead) => (
        <div>
          <Link href={`/leads/${row.id}`} className="font-medium text-brand-primary hover:underline">
            {row.name}
          </Link>
          <p className="text-xs text-brand-muted">{row.email}</p>
        </div>
      )
    },
    {
      key: "score",
      header: "Score",
      render: (row: Lead) => (
        <span className="rounded-md bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">
          {row.score}
        </span>
      )
    },
    {
      key: "property",
      header: "Property",
      render: (row: Lead) => row.propertyType
    },
    {
      key: "budget",
      header: "Budget",
      render: (row: Lead) => currency(row.budget)
    },
    {
      key: "source",
      header: "Source",
      render: (row: Lead) => row.source
    },
    {
      key: "stage",
      header: "Stage",
      render: (row: Lead) => row.stage
    },
    {
      key: "activity",
      header: "Last Activity",
      render: (row: Lead) => row.lastActivity
    }
  ];

  return (
    <section className="space-y-4">
      <LeadsFilters
        search={search}
        stage={stage}
        source={source}
        onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
        onStageChange={(value) => {
          setStage(value);
          setPage(1);
        }}
        onSourceChange={(value) => {
          setSource(value);
          setPage(1);
        }}
      />
      <Table rows={paginated} columns={columns} rowKey={(row) => row.id} />
      <div className="flex items-center justify-between rounded-xl bg-brand-surface px-4 py-3 shadow-ambient ring-1 ring-slate-200/50">
        <p className="text-sm text-brand-muted">
          Showing {paginated.length} of {compactNumber(filtered.length)} matching leads
        </p>
        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={() => setPage((prev) => Math.max(1, prev - 1))}>
            Previous
          </Button>
          <p className="text-sm text-brand-muted">
            Page {page} / {totalPages}
          </p>
          <Button variant="ghost" onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}>
            Next
          </Button>
        </div>
      </div>
    </section>
  );
}
