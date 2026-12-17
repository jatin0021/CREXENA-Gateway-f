import React from 'react';

export interface TableColumn<T> {
  key: string;
  header: string;
  align?: 'left' | 'right';
  render: (row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  keyExtractor: (row: T) => string;
  emptyTitle?: string;
  emptyDescription?: string;
}

export function DataTable<T>({
  columns,
  data,
  keyExtractor,
  emptyTitle = 'No records found',
  emptyDescription = 'There are no items matching the current filter.',
}: DataTableProps<T>): JSX.Element {
  if (data.length === 0) {
    return (
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-10 text-center shadow-sm">
        <div className="text-sm font-bold text-[var(--text-primary)]">{emptyTitle}</div>
        <div className="mt-1 text-xs text-[var(--text-muted)]">{emptyDescription}</div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border-color)]/80 bg-[var(--bg-surface)] shadow-[0_14px_38px_rgba(5,35,28,0.06)] dark:shadow-[0_14px_38px_rgba(0,0,0,0.28)]">
      {/* Desktop / Tablet Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--border-color)] bg-[var(--bg-subtle)]">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-5 py-3.5 text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] ${
                    col.align === 'right' ? 'text-right' : 'text-left'
                  }`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr
                key={keyExtractor(row)}
                className="border-b border-[var(--border-color)]/60 transition-colors last:border-b-0 hover:bg-[var(--bg-subtle)]/60"
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`px-5 py-3.5 text-sm text-[var(--text-primary)] ${
                      col.align === 'right' ? 'text-right' : 'text-left'
                    }`}
                  >
                    {col.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Cards */}
      <div className="divide-y divide-[var(--border-color)]/70 md:hidden">
        {data.map((row) => (
          <div key={keyExtractor(row)} className="space-y-2.5 p-4">
            {columns.map((col) => (
              <div key={col.key} className="flex items-center justify-between gap-4 text-xs">
                <span className="font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {col.header}
                </span>
                <span className="text-right font-medium text-[var(--text-primary)]">
                  {col.render(row)}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
