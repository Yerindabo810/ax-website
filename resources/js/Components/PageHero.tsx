import type { ReactNode } from 'react';

export function PageHero({ children }: { children: ReactNode }) {
  return (
    <section className="container py-4 sm:py-6">
      <div className="ax-blue-surface overflow-hidden rounded-2xl px-5 py-9 text-white sm:rounded-3xl sm:px-9 sm:py-12">
        {children}
      </div>
    </section>
  );
}
