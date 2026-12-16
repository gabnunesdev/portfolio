import React from 'react';
import { Award, GraduationCap } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

interface TimelineItem {
  key: string;
  meta: string;
  title: string;
  subtitle: string;
  status?: string;
}

const TimelineCard: React.FC<{ title: string; icon: React.ReactNode; items: TimelineItem[] }> = ({ title, icon, items }) => (
  <div className="glass-card h-full p-7 md:p-9">
    <div className="flex items-center gap-4">
      <span className="icon-tile" aria-hidden="true">{icon}</span>
      <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
    </div>
    <ul className="mt-8 grid gap-6">
      {items.map((item) => (
        <li key={item.key} className="relative border-l border-white/10 pl-6">
          <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.7)]" aria-hidden="true" />
          <p className="label-v">{item.meta}</p>
          <p className="mt-2 font-semibold tracking-tight">{item.title}</p>
          <p className="mt-1 text-sm text-text-muted">{item.subtitle}</p>
          {item.status && <span className="tag mt-3 text-[0.65rem]!">{item.status}</span>}
        </li>
      ))}
    </ul>
  </div>
);

export const Education: React.FC = () => {
  const { t } = useLanguage();
  const { education, certifications } = t.data;

  return (
    <section id="education" className="section-v">
      <div className="container-v">
        <SectionHeader number={t.education.number} title={t.education.title} />

        <div className="grid gap-5 lg:grid-cols-2">
          <Reveal className="h-full">
            <TimelineCard
              title={t.education.educationTitle}
              icon={<GraduationCap size={20} />}
              items={education.map((edu) => ({ key: edu.degree, meta: edu.period, title: edu.degree, subtitle: edu.institution, status: edu.status }))}
            />
          </Reveal>
          <Reveal delay={120} className="h-full">
            <TimelineCard
              title={t.education.certificationsTitle}
              icon={<Award size={20} />}
              items={certifications.map((cert) => ({ key: cert.title, meta: cert.date, title: cert.title, subtitle: cert.institution }))}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
};
