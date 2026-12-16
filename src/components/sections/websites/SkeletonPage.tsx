import React from 'react';
import type { WebsiteCategory } from '../../../types';

const gridByCategory: Record<WebsiteCategory, number> = {
  landing: 1,
  institutional: 3,
  ecommerce: 4,
  webapp: 2,
};

interface SkeletonPageProps {
  category: WebsiteCategory;
}

/** Wireframe animado que representa o tipo de site ainda não publicado. */
export const SkeletonPage: React.FC<SkeletonPageProps> = ({ category }) => {
  const columns = gridByCategory[category];

  return (
    <div
      className="absolute inset-0 flex flex-col gap-3 bg-[linear-gradient(135deg,#120b1c,#050505)] p-5 shadow-[inset_0_0_80px_rgba(139,92,246,0.1)]"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between">
        <i className="h-2 w-12 rounded-full bg-white/15" />
        <span className="flex gap-2">
          <i className="h-1.5 w-6 rounded-full bg-white/10" />
          <i className="h-1.5 w-6 rounded-full bg-white/10" />
          <i className="h-1.5 w-6 rounded-full bg-white/10" />
        </span>
      </div>
      <i className="mt-3 h-3.5 w-3/4 animate-pulse rounded-full bg-white/15" />
      <i className="h-3.5 w-1/2 animate-pulse rounded-full bg-linear-to-r from-blue-500/50 via-indigo-400/50 to-fuchsia-500/50" />
      <i className="mt-1 h-5 w-20 rounded-full border border-white/20 bg-white/5" />
      <div className="mt-auto grid gap-2" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
        {Array.from({ length: columns }, (_, index) => (
          <i key={index} className="h-10 rounded-xl border border-white/5 bg-white/[0.04]" />
        ))}
      </div>
    </div>
  );
};
