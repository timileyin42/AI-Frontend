import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type Column<T> = {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  className?: string;
};

type TableProps<T> = {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
};

export function Table<T>({ rows, columns, rowKey }: TableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-xl bg-brand-surface shadow-ambient ring-1 ring-slate-200/50">
      <table className="min-w-full border-separate border-spacing-y-2 px-4 pb-4">
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className={cn(
                  "px-4 pt-4 text-left text-xs uppercase tracking-[0.05em] text-brand-muted",
                  column.className
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)} className="rounded-lg bg-brand-canvas transition hover:bg-brand-low">
              {columns.map((column) => (
                <td key={column.key} className={cn("px-4 py-3 text-sm text-brand-text", column.className)}>
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
