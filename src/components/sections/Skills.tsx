import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { skillCategoryOrder, skills } from '../../data/skills';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import { TagList } from '../ui/TagList';
import { StackCube } from './skills/StackCube';

export const Skills: React.FC = () => {
  const { t } = useLanguage();

  const groups = skillCategoryOrder.map((category) => ({
    category,
    items: skills.filter((skill) => skill.category === category).map((skill) => skill.name),
  }));

  return (
    <section id="skills" className="section-v">
      <div className="container-v">
        <SectionHeader
          number={t.skills.number}
          title={t.skills.title}
          description={t.skills.description}
          aside={<StackCube faces={t.skills.cube} />}
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {groups.map(({ category, items }, index) => (
            <Reveal key={category} delay={(index % 3) * 100} className="h-full">
              <div className="glass-card h-full p-7">
                <h3 className="micro-v text-violet-300!">{t.skills.categories[category]}</h3>
                <TagList items={items} label={t.skills.categories[category]} className="mt-5" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
