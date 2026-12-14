import React, { useState } from 'react';
import { History, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { Card, ViewHead } from './Primitives';

type LayerFilter = 'All' | 'Ritvam' | 'Sutra' | 'MIRA' | 'Agents';
type TimeRangeFilter = 'All Time' | 'Today' | 'Last 24h' | 'Last Week' | 'Last Month';
type SortOrder = 'Newest First' | 'Oldest First';

interface UsageEvent {
  id: string;
  layer: Exclude<LayerFilter, 'All'>;
  action: string;
  actor: string;
  credits: string;
  timestamp: string;
}

const LAYER_OPTIONS: LayerFilter[] = ['All', 'Ritvam', 'Sutra', 'MIRA', 'Agents'];
const TIME_RANGE_OPTIONS: TimeRangeFilter[] = [
  'All Time',
  'Today',
  'Last 24h',
  'Last Week',
  'Last Month',
];
const SORT_OPTIONS: SortOrder[] = ['Newest First', 'Oldest First'];

export function UsageHistoryView({ q }: { q: string }) {
  const [layer, setLayer] = useState<LayerFilter>('All');
  const [timeRange, setTimeRange] = useState<TimeRangeFilter>('All Time');
  const [sort, setSort] = useState<SortOrder>('Newest First');

  const events: UsageEvent[] = [];

  const filteredEvents = events
    .filter((ev) => (layer === 'All' ? true : ev.layer === layer))
    .filter((ev) =>
      q
        ? `${ev.id} ${ev.layer} ${ev.action} ${ev.actor}`.toLowerCase().includes(q)
        : true,
    );

  const hasCustomFilter =
    layer !== 'All' || timeRange !== 'All Time' || sort !== 'Newest First';

  const selectClass =
    'mt-1.5 h-11 w-full rounded-[12px] border border-[#d8ddd9] bg-[var(--card)] px-3.5 text-[14.5px] text-[var(--foreground)] outline-none transition-[box-shadow,border-color] focus-visible:border-[var(--fy-600)] focus-visible:shadow-[0_0_0_3px_var(--fy-soft)] dark:border-[#2a362e]';

  return (
    <>
      <ViewHead
        id="fy-h-usage-history"
        title="Usage History"
        sub="Execution logs and credit consumption ledger."
      />

      <div className="grid gap-4">
        {/* Filters */}
        <Card label="Filters" className="!border-[#d8ddd9] dark:!border-[#2a362e]">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal
                className="h-4 w-4 text-[var(--fy-mark)]"
                strokeWidth={2}
                aria-hidden="true"
              />
              <h2 className="text-[15.5px] font-semibold tracking-[-0.015em]">Filters</h2>
            </div>

            {hasCustomFilter ? (
              <button
                type="button"
                onClick={() => {
                  setLayer('All');
                  setTimeRange('All Time');
                  setSort('Newest First');
                }}
                className="fy-focus inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12.5px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} />
                Reset
              </button>
            ) : null}
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <label className="grid text-[13px] font-medium text-foreground">
              <span>Layer</span>
              <select
                value={layer}
                onChange={(e) => setLayer(e.target.value as LayerFilter)}
                className={selectClass}
              >
                {LAYER_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid text-[13px] font-medium text-foreground">
              <span>Time Range</span>
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value as TimeRangeFilter)}
                className={selectClass}
              >
                {TIME_RANGE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid text-[13px] font-medium text-foreground">
              <span>Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOrder)}
                className={selectClass}
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </Card>

        {/* Usage History Table / Empty State */}
        <Card label="Usage History" className="!border-[#d8ddd9] dark:!border-[#2a362e]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[18px] font-semibold tracking-[-0.02em]">Usage History</h2>
            <span className="rounded-full bg-[var(--fy-soft)] px-3 py-1 text-[12px] font-semibold text-[var(--fy-text)]">
              Showing {filteredEvents.length}{' '}
              {filteredEvents.length === 1 ? 'event' : 'events'}
            </span>
          </div>

          <div className="mt-4 flex min-h-[280px] flex-col items-center justify-center rounded-[16px] border border-dashed border-[#d8ddd9] bg-muted/35 p-6 text-center dark:border-[#2a362e]">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--fy-soft)] text-[var(--fy-mark)]">
              <History className="h-5 w-5" strokeWidth={1.85} />
            </span>
            <p className="mt-3.5 text-[15.5px] font-medium text-foreground">
              No actions recorded yet
            </p>
            <p className="mt-1 max-w-md text-[13.5px] text-muted-foreground">
              Governance blocks, Sutra context reads, MIRA inference calls, and agent runs will
              appear here as activity occurs.
            </p>
          </div>
        </Card>
      </div>
    </>
  );
}
