import React, { useRef, useState } from 'react';
import { ProjectCard } from './ProjectCard';
import type { Project } from '../../../types';
import type { TranslationState } from '../../../data/translations';

interface ProjectStageProps {
  projects: Project[];
  labels: TranslationState['projects'];
}

/** Palco 3D: o card mais próximo do cursor ganha foco e os outros recuam (só em telas largas, via CSS). */
export const ProjectStage: React.FC<ProjectStageProps> = ({ projects, labels }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const cards = Array.from(ref.current?.children ?? []);
    let nearest = 0;
    let shortest = Infinity;
    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(event.clientX - (rect.left + rect.width / 2));
      if (distance < shortest) {
        shortest = distance;
        nearest = index;
      }
    });
    if (nearest + 1 !== active) setActive(nearest + 1);
  };

  return (
    <div
      ref={ref}
      className="stage3d grid gap-5 md:grid-cols-2 xl:grid-cols-3"
      data-active={active ?? undefined}
      onMouseMove={handleMove}
      onMouseLeave={() => setActive(null)}
      onBlur={() => setActive(null)}
    >
      {projects.map((project, index) => (
        <div key={project.title} className="stage-card h-full" onFocus={() => setActive(index + 1)}>
          <ProjectCard project={project} index={index + 2} labels={labels} />
        </div>
      ))}
    </div>
  );
};
