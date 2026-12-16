import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';
import { Reveal } from '../../ui/Reveal';
import { SectionHeader } from '../../ui/SectionHeader';
import { FeaturedCase } from './FeaturedCase';
import { ProjectStage } from './ProjectStage';

export const Projects: React.FC = () => {
  const { t } = useLanguage();
  const { projects } = t.data;
  const featured = projects.find((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="section-v">
      <div className="container-v">
        <SectionHeader number={t.projects.number} title={t.projects.title} description={t.projects.description} />

        {featured && (
          <Reveal className="mb-5">
            <FeaturedCase project={featured} labels={t.projects} />
          </Reveal>
        )}

        <Reveal delay={120}>
          <ProjectStage projects={others} labels={t.projects} />
        </Reveal>
      </div>
    </section>
  );
};
