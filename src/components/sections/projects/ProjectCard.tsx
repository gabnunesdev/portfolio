import React from 'react';
import { TagList } from '../../ui/TagList';
import { ProjectActions } from './ProjectActions';
import type { Project } from '../../../types';
import type { TranslationState } from '../../../data/translations';

interface ProjectCardProps {
  project: Project;
  index: number;
  labels: TranslationState['projects'];
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, labels }) => (
  <article className="glass-card glass-card-hover flex h-full flex-col p-7 md:p-8">
    <div className="flex items-start justify-between gap-4">
      <span className="label-v">{String(index).padStart(2, '0')}</span>
      {project.badge && (
        <span className="max-w-[16rem] rounded-full border border-fuchsia-500/30 bg-fuchsia-500/[0.08] px-3 py-1 text-right text-[0.65rem] font-medium uppercase tracking-label text-fuchsia-200">
          {project.badge}
        </span>
      )}
    </div>

    <h3 className="mt-6 text-2xl font-semibold tracking-tight">{project.title}</h3>
    <p className="mt-4 text-sm leading-7 text-text-soft">
      <span className="font-semibold text-violet-300">{labels.problem}: </span>
      {project.problem}
    </p>
    <p className="mt-3 flex-1 text-sm leading-7 text-text-muted">{project.description}</p>

    <TagList items={project.technologies} className="mt-6" />
    <div className="mt-7 border-t border-white/5 pt-6">
      <ProjectActions project={project} labels={labels} />
    </div>
  </article>
);
