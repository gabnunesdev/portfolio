import React from 'react';
import type { HeroStat } from '../../../types';

const ACCENT_STRIP = [
  '#DDD6FE', '#C4B5FD', '#A78BFA', '#8B5CF6', '#7C3AED', '#A855F7', '#C084FC',
  '#D946EF', '#E879F9', '#818CF8', '#3B82F6', '#60A5FA', '#22D3EE', '#67E8F9',
];

interface HeroStatsProps {
  stats: HeroStat[];
}

export const HeroStats: React.FC<HeroStatsProps> = ({ stats }) => (
  <div className="mt-12 max-w-3xl">
    <dl className="grid grid-cols-2 gap-x-4 gap-y-6 border-t border-white/10 pt-6 sm:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col">
          <dt className="mt-1 text-xs font-medium uppercase tracking-nav text-text-subtle">{stat.label}</dt>
          <dd className="order-first text-2xl font-medium tracking-tight">{stat.value}</dd>
        </div>
      ))}
    </dl>
    <div className="mt-10 flex h-2 overflow-hidden rounded-full shadow-[0_0_24px_rgba(124,58,237,0.28)]" aria-hidden="true">
      {ACCENT_STRIP.map((color) => (
        <i key={color} className="flex-1" style={{ background: color }} />
      ))}
    </div>
  </div>
);
