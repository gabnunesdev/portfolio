import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { StatusBadge } from '../../ui/StatusBadge';
import { BrowserFrame } from './BrowserFrame';
import { SkeletonPage } from './SkeletonPage';
import type { WebsiteCategory } from '../../../types';

interface WebsiteSlotCardProps {
  category: WebsiteCategory;
  categoryLabel: string;
  status: string;
  title: string;
  text: string;
  cta: string;
  address: string;
}

export const WebsiteSlotCard: React.FC<WebsiteSlotCardProps> = ({ category, categoryLabel, status, title, text, cta, address }) => (
  <article className="group glass-card glass-card-hover flex h-full flex-col border-dashed! p-4 md:p-5">
    <BrowserFrame address={address}>
      <SkeletonPage category={category} />
    </BrowserFrame>

    <div className="flex flex-1 flex-col px-2 pb-2 pt-6">
      <div className="flex flex-wrap items-center gap-3">
        <span className="tag">{categoryLabel}</span>
        <StatusBadge tone="fuchsia">{status}</StatusBadge>
      </div>
      <h3 className="mt-5 text-xl font-semibold tracking-tight">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-text-muted">{text}</p>
      <div className="mt-auto pt-6">
        <a href="#contact" className="btn btn-sm">
          {cta}
          <ArrowUpRight size={16} className="arrow" aria-hidden="true" />
        </a>
      </div>
    </div>
  </article>
);
