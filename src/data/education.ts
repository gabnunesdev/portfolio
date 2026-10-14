import type { Education, Certification } from '../types';

interface EducationData {
  pt: Education[];
  en: Education[];
}

interface CertificationData {
  pt: Certification[];
  en: Certification[];
}

export const educationData: EducationData = {
  pt: [
    {
      institution: 'UniFatecie',
      degree: 'Análise e Desenvolvimento de Sistemas',
      period: 'Mar. 2025 – Atual',
      status: 'Cursando',
    },
    {
      institution: 'Rocketseat',
      degree: 'Formação Full Stack',
      period: 'Out. 2024 – Out. 2025',
      status: 'Concluído',
    },
    {
      institution: 'Origamid',
      degree: 'UX/UI Design',
      period: '2025 – Atual',
      status: 'Cursando',
    },
  ],
  en: [
    {
      institution: 'UniFatecie',
      degree: 'Systems Analysis and Development',
      period: 'Mar. 2025 – Present',
      status: 'In Progress',
    },
    {
      institution: 'Rocketseat',
      degree: 'Full Stack Program',
      period: 'Oct. 2024 – Oct. 2025',
      status: 'Completed',
    },
    {
      institution: 'Origamid',
      degree: 'UX/UI Design',
      period: '2025 – Present',
      status: 'In Progress',
    },
  ],
};

export const certificationsData: CertificationData = {
  pt: [
    {
      title: 'Formação Full Stack',
      institution: 'Rocketseat',
      date: 'Out/2025',
    },
    {
      title: 'Introdução ao Node.js',
      institution: 'Rocketseat',
      date: 'Out/2025',
    },
    {
      title: 'AWS Cloud Quest: Cloud Practitioner',
      institution: 'Amazon Web Services',
      date: 'Fev/2026',
    },
  ],
  en: [
    {
      title: 'Full Stack Program',
      institution: 'Rocketseat',
      date: 'Oct/2025',
    },
    {
      title: 'Introduction to Node.js',
      institution: 'Rocketseat',
      date: 'Oct/2025',
    },
    {
      title: 'AWS Cloud Quest: Cloud Practitioner',
      institution: 'Amazon Web Services',
      date: 'Feb/2026',
    },
  ],
};
