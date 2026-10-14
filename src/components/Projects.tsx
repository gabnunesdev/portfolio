import React from 'react';
import { Github, ExternalLink, Lock, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type { Project } from '../types';

const ProjectActions: React.FC<{ project: Project; demoLabel: string; codeLabel: string; productLabel: string }> = ({
  project,
  demoLabel,
  codeLabel,
  productLabel,
}) => (
  <div className="flex flex-wrap gap-3">
    {project.demoUrl && (
      <a
        href={project.demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white text-sm font-semibold rounded-lg transition-colors"
      >
        <ExternalLink size={16} />
        {project.confidential ? productLabel : demoLabel}
      </a>
    )}
    {project.repoUrl ? (
      <a
        href={project.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 hover:border-white/20 text-text text-sm font-semibold rounded-lg transition-colors"
      >
        <Github size={16} />
        {codeLabel}
      </a>
    ) : (
      <span className="inline-flex items-center gap-2 px-4 py-2 text-text/40 text-sm">
        <Lock size={16} />
        {codeLabel}
      </span>
    )}
  </div>
);

const TechList: React.FC<{ technologies: string[] }> = ({ technologies }) => (
  <div className="flex flex-wrap gap-2">
    {technologies.map((tech) => (
      <span
        key={tech}
        className="px-2 py-1 text-xs font-medium text-primary bg-primary/10 rounded-md"
      >
        {tech}
      </span>
    ))}
  </div>
);

const ArchitectureFlow: React.FC<{ nodes: string[] }> = ({ nodes }) => (
  <ol className="flex flex-wrap items-center gap-2">
    {nodes.map((node, index) => (
      <li key={node} className="flex items-center gap-2">
        <span className="px-3 py-2 rounded-lg border border-primary/40 bg-primary/10 font-mono text-xs md:text-sm text-text">
          {node}
        </span>
        {index < nodes.length - 1 && (
          <ArrowRight size={14} className="text-primary/60 shrink-0" aria-hidden="true" />
        )}
      </li>
    ))}
  </ol>
);

export const Projects: React.FC = () => {
  const { t } = useLanguage();
  const { projects } = t.data;
  const featured = projects.find((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="py-20 bg-surface/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">{t.projects.title}</h2>
          <div className="w-16 h-1 bg-secondary mx-auto rounded-full"></div>
        </div>

        {featured && (
          <article className="mb-12 bg-background rounded-2xl border border-white/5 hover:border-primary/40 transition-all overflow-hidden">
            <div className="p-6 md:p-8 flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-primary/80">01 — case</span>
                {featured.badge && (
                  <span className="px-3 py-1 text-xs font-semibold tracking-wide uppercase rounded-full bg-primary/15 text-primary">
                    {featured.badge}
                  </span>
                )}
              </div>

              <h3 className="text-2xl md:text-4xl font-bold text-text">{featured.title}</h3>

              <blockquote className="border-l-2 border-primary pl-4 text-text/70 leading-relaxed">
                <span className="block text-xs font-semibold uppercase tracking-wider text-primary mb-1">
                  {t.projects.problem}
                </span>
                {featured.problem}
              </blockquote>

              <p className="text-text/70 leading-relaxed max-w-3xl">{featured.description}</p>
              {featured.confidential && (
                <p className="text-xs text-text/40">{t.projects.privateCode}</p>
              )}

              {featured.architecture && (
                <div className="rounded-xl border border-white/5 bg-surface/40 p-4 md:p-5">
                  <h4 className="text-sm font-semibold text-text mb-3">{t.projects.architecture}</h4>
                  <ArchitectureFlow nodes={featured.architecture} />
                </div>
              )}

              <TechList technologies={featured.technologies} />
              <ProjectActions
                project={featured}
                demoLabel={t.projects.demo}
                codeLabel={t.projects.code}
                productLabel={t.projects.product}
              />
            </div>

            {featured.challenges && featured.challenges.length > 0 && (
              <div className="border-t border-white/5 p-6 md:p-8">
                <h4 className="text-lg font-semibold text-text mb-4">{t.projects.challenges}</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {featured.challenges.map((challenge, index) => (
                    <div key={challenge.title} className="bg-surface/40 rounded-xl p-4 border border-white/5">
                      <span className="font-mono text-xs text-primary/70">0{index + 1}</span>
                      <h5 className="font-semibold text-primary mt-1 mb-2">{challenge.title}</h5>
                      <p className="text-sm text-text/60 leading-relaxed">{challenge.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </article>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {others.map((project, index) => (
            <article
              key={project.title}
              className="group bg-background rounded-2xl border border-white/5 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 flex flex-col h-full p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-primary/70">0{index + 2}</span>
                {project.badge && (
                  <span className="px-2.5 py-1 text-[11px] font-semibold rounded-full bg-secondary/15 text-secondary">
                    {project.badge}
                  </span>
                )}
              </div>

              <h3 className="text-xl font-bold text-text mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-text/50 mb-3">
                <span className="font-semibold text-text/70">{t.projects.problem}: </span>
                {project.problem}
              </p>
              <p className="text-text/60 mb-6 flex-1 text-sm leading-relaxed">
                {project.description}
              </p>
              <div className="mt-auto space-y-4">
                <TechList technologies={project.technologies} />
                <ProjectActions
                  project={project}
                  demoLabel={t.projects.demo}
                  codeLabel={t.projects.code}
                  productLabel={t.projects.product}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
