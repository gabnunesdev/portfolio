import React from 'react';
import { ArrowRight } from 'lucide-react';
import { StatusBadge } from '../../ui/StatusBadge';
import { TagList } from '../../ui/TagList';
import { ProjectActions } from './ProjectActions';
import type { Project } from '../../../types';
import type { TranslationState } from '../../../data/translations';

interface FeaturedCaseProps {
  project: Project;
  labels: TranslationState['projects'];
}

export const FeaturedCase: React.FC<FeaturedCaseProps> = ({ project, labels }) => (
  <article className="gradient-border relative overflow-hidden rounded-5xl shadow-[0_24px_64px_rgba(0,0,0,0.45)]">
    <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-violet-500/20 blur-[120px]" />

    <div className="relative grid gap-10 p-7 md:p-12 lg:grid-cols-[1.2fr_1fr]">
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="label-v">{labels.featured}</span>
          {project.badge && <StatusBadge tone="violet">{project.badge}</StatusBadge>}
        </div>
        <h3 className="text-4xl font-semibold uppercase tracking-tight md:text-6xl">{project.title}</h3>
        <blockquote className="border-l border-violet-500 pl-5 leading-8 text-text-soft">
          <span className="micro-v mb-1 block text-violet-300!">{labels.problem}</span>
          {project.problem}
        </blockquote>
        <p className="leading-8 text-text-muted">{project.description}</p>
        {project.confidential && <p className="text-xs text-text-faint">{labels.privateCode}</p>}
        <TagList items={project.technologies} />
        <ProjectActions project={project} labels={labels} />
      </div>

      <div className="flex flex-col gap-5">
        {project.architecture && (
          <div className="rounded-3xl border border-white/5 bg-black/40 p-6">
            <p className="micro-v">{labels.architecture}</p>
            <ol className="mt-4 flex flex-wrap items-center gap-2">
              {project.architecture.map((node, index, nodes) => (
                <li key={node} className="flex items-center gap-2">
                  <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1.5 font-mono text-xs text-blue-100">{node}</span>
                  {index < nodes.length - 1 && <ArrowRight size={12} className="text-blue-300/60" aria-hidden="true" />}
                </li>
              ))}
            </ol>
          </div>
        )}

        {project.challenges && project.challenges.length > 0 && (
          <p className="micro-v mt-2">{labels.challenges}</p>
        )}
        {project.challenges?.map((challenge, index) => (
          <div key={challenge.title} className="rounded-3xl border border-white/5 bg-white/[0.03] p-6">
            <p className="label-v">0{index + 1}</p>
            <h4 className="mt-2 font-semibold tracking-tight">{challenge.title}</h4>
            <p className="mt-2 text-sm leading-7 text-text-muted">{challenge.text}</p>
          </div>
        ))}
      </div>
    </div>
  </article>
);
