import React from 'react';
import { ArrowUpRight, Github, Lock } from 'lucide-react';
import type { Project } from '../../../types';

interface ProjectActionsProps {
  project: Project;
  labels: { demo: string; code: string; product: string };
}

export const ProjectActions: React.FC<ProjectActionsProps> = ({ project, labels }) => (
  <div className="flex flex-wrap items-center gap-3">
    {project.demoUrl && (
      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
        {project.confidential ? labels.product : labels.demo}
        <ArrowUpRight size={16} className="arrow" aria-hidden="true" />
      </a>
    )}
    {project.repoUrl ? (
      <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
        <Github size={14} aria-hidden="true" />
        {labels.code}
      </a>
    ) : (
      <span className="inline-flex items-center gap-2 px-2 text-xs font-semibold uppercase tracking-label text-text-faint">
        <Lock size={14} aria-hidden="true" />
        {labels.code}
      </span>
    )}
  </div>
);
