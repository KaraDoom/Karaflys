import type { ReactNode } from "react";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <article className="container-page max-w-3xl py-16 sm:py-24">
      <p className="eyebrow">Legal</p>
      <h1 className="mt-4 text-5xl leading-tight">{title}</h1>
      <p className="mt-4 text-sm text-muted">Last updated: {updated}</p>
      <div className="prose-legal mt-10">{children}</div>
    </article>
  );
}
