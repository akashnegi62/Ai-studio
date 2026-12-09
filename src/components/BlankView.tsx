import React from 'react';
import { BLANK_PAGE_META } from '../data/workspaceData';
import { Card, ViewHead } from './Primitives';

export function BlankView({
  id,
}: {
  id: keyof typeof BLANK_PAGE_META;
}) {
  const meta = BLANK_PAGE_META[id];

  return (
    <>
      <ViewHead id={`fy-h-${id}`} title={meta.title} sub={meta.subtitle} />

      <Card label={meta.title} className="flex min-h-[420px] flex-1 flex-col items-center justify-center border border-dashed border-[var(--border)] bg-card/60 text-center">
        <p className="text-xs font-medium text-muted-foreground">{meta.section}</p>
        <h2 className="mt-1.5 text-[20px] font-semibold tracking-[-0.02em] text-foreground">
          {meta.title}
        </h2>
        <p className="mt-1 text-[14px] text-muted-foreground">This page is blank for now.</p>
      </Card>
    </>
  );
}
