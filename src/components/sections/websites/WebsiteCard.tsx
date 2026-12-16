import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { publicUrl } from '../../../lib/publicUrl';
import { TagList } from '../../ui/TagList';
import { BrowserFrame } from './BrowserFrame';
import { SkeletonPage } from './SkeletonPage';
import type { WebsiteProject } from '../../../types';

interface WebsiteCardProps {
  project: WebsiteProject;
  categoryLabel: string;
  visitLabel: string;
}

const hostname = (project: WebsiteProject) =>
  project.url ? new URL(project.url).hostname.replace(/^www\./, '') : project.client;

export const WebsiteCard: React.FC<WebsiteCardProps> = ({ project, categoryLabel, visitLabel }) => (
  <article className="group glass-card glass-card-hover flex h-full flex-col p-4 md:p-5">
    <BrowserFrame address={hostname(project)}>
      {project.image ? (
        <img
          src={publicUrl(project.image)}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <SkeletonPage category={project.category} />
      )}
    </BrowserFrame>

    <div className="flex flex-1 flex-col px-2 pb-2 pt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="tag">{categoryLabel}</span>
        {project.year && <span className="micro-v">{project.year}</span>}
      </div>
      <h3 className="mt-5 text-xl font-semibold tracking-tight">{project.title}</h3>
      <p className="mt-1 text-xs uppercase tracking-nav text-text-subtle">{project.client}</p>
      <p className="mt-3 text-sm leading-7 text-text-muted">{project.description}</p>

      {project.results && project.results.length > 0 && (
        <dl className="mt-5 grid grid-cols-2 gap-3">
          {project.results.map((result) => (
            <div key={result.label} className="flex flex-col rounded-2xl border border-white/5 bg-white/[0.03] p-3">
              <dt className="micro-v mt-1">{result.label}</dt>
              <dd className="order-first text-gradient-cyan text-xl font-semibold tracking-tight">{result.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <TagList items={project.technologies} className="mt-5" />

      {project.url && (
        <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm mt-6 self-start">
          {visitLabel}
          <ArrowUpRight size={16} className="arrow" aria-hidden="true" />
        </a>
      )}
    </div>
  </article>
);
