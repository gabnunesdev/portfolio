import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';
import { websiteSlotCategories, websiteSlots } from '../../../data/websites';
import { Reveal } from '../../ui/Reveal';
import { SectionHeader } from '../../ui/SectionHeader';
import { WebsiteCard } from './WebsiteCard';
import { WebsiteSlotCard } from './WebsiteSlotCard';

export const Websites: React.FC = () => {
  const { t } = useLanguage();
  const { websites } = t;
  const projects = t.data.websites;
  const openSlots = websiteSlotCategories.slice(0, Math.max(websiteSlots - projects.length, 0));

  return (
    <section id="websites" className="section-v">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-96 max-w-4xl rounded-full bg-fuchsia-500/[0.06] blur-[120px]" />

      <div className="container-v relative">
        <SectionHeader number={websites.number} title={websites.title} description={websites.description} />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 120} className="h-full">
              <WebsiteCard
                project={project}
                categoryLabel={websites.categories[project.category]}
                visitLabel={websites.visit}
              />
            </Reveal>
          ))}

          {openSlots.map((category, index) => (
            <Reveal key={category} delay={(projects.length + index) * 120} className="h-full">
              <WebsiteSlotCard
                category={category}
                categoryLabel={websites.categories[category]}
                status={websites.slotStatus}
                title={websites.slotTitle}
                text={websites.slotText}
                cta={websites.slotCta}
                address={websites.slotAddress}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
