import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';
import { Reveal } from '../../ui/Reveal';
import { SectionHeader } from '../../ui/SectionHeader';
import { ServiceCard } from './ServiceCard';

export const Services: React.FC = () => {
  const { t } = useLanguage();
  const { services } = t;

  return (
    <section id="services" className="section-v">
      <div className="container-v">
        <SectionHeader number={services.number} title={services.title} description={services.description} />

        <div className="grid gap-5 lg:grid-cols-3">
          {t.data.services.map((service, index) => (
            <Reveal key={service.id} delay={index * 120} className="h-full">
              <ServiceCard service={service} labels={services} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
