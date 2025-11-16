import React from "react";

// Helper for skill icons
export const SkillIcon = ({ icon }: { icon: string }) => {
  const iconMap: { [key: string]: React.ReactNode } = {
    react: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>React</title><path d="M12.001 2.002c-5.524 0-10.001 4.476-10.001 10.001s4.477 10.001 10.001 10.001 10.001-4.476 10.001-10.001-4.477-10.001-10.001-10.001zm0 18.002c-4.412 0-8.001-3.588-8.001-8.001s3.589-8.001 8.001-8.001 8.001 3.588 8.001 8.001-3.589 8.001-8.001 8.001zm-3.468-6.577c.33-.09.66-.18.989-.27 1.579-.45 3.158-.9 4.613-1.579.33-.18.444-.66.264-1.001-.18-.33-.66-.45-.989-.264-1.359.63-2.718 1.17-4.142 1.579-.444.18-.741.63-.561.989.18.45.66.63 1.001.444.09-.09.18-.09.264-.18.001 0 .001 0 0 0zm6.18-1.077c.45-.18.63-.66.444-1.001-.18-.45-.66-.63-1.001-.444-1.92 1.08-3.93 1.89-6.09 2.43-1.26.36-2.52.72-3.78 1.08-.45.18-.741.63-.561.989.18.36.66.541 1.001.361.09-.09.18-.18.264-.264 2.16-1.44 4.32-2.88 6.48-4.32a.803.803 0 0 1 .264-.18zm-1.89-4.86c.36-.18.541-.63.361-1.001-.18-.36-.63-.541-1.001-.361-2.43.9-4.86 1.8-7.2 2.7-.09.09-.18.09-.264.18-.36.18-.541.63-.361.989.18.36.63.541 1.001.361.09-.09.18-.18.264-.264 2.16-1.26 4.32-2.52 6.48-3.78l.09-.09.09-.09z" fill="currentColor"/></svg>,
    java: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Java</title><path d="M12.392 23.32c.31 0 .584-.08.82-.24.238-.159.418-.38.54-.66l.119-.34 2.22-6.66c.119-.32.179-.58.179-.78 0-.32-.1-.58-.3-.78-.2-.2-.47-.3-.81-.3-.36 0-.66.07-.9.21-.24.139-.42.33-.54.57l-1.47 3.3-2.19-6.9c-.1-.3-.27-.51-.51-.63-.24-.12-.51-.18-.81-.18-.31 0-.58.08-.82.24s-.42.38-.54.66l-2.22 6.66c-.12.32-.18.58-.18.78 0 .32.1.58.3.78.2.2.47.3.81.3.36 0 .66-.07.9-.21.24-.139.42-.33.54-.57l1.47-3.3 2.19 6.9c.12.3.29.51.51.63.24.12.51.18.81.18zm4.59-15.639c-.19 0-.38.03-.57.09-.19.06-.38.15-.56.27-.18.12-.34.28-.49.47-.15.19-.28.4-.39.63l-.06.12c-.22-.2-.46-.38-.72-.54-.26-.16-.54-.29-.84-.4l-.18-.06c.21-.29.38-.56.51-.81.13-.25.23-.49.29-.71.06-.22.09-.43.09-.63 0-.4-.11-.74-.33-1.02-.22-.28-.53-.42-.93-.42-.23 0-.45.04-.66.12-.21.08-.4.2-.57.36-.17.16-.3.34-.39.54-.09.2-.14.4-.14.6 0 .26.06.5.18.72l.3.57c-.62.24-1.16.54-1.62.9-.46.36-.85.74-1.17 1.14-.32.4-.56.8-.72 1.2-.16.4-.24.78-.24 1.14 0 .42.08.82.24 1.2.16.38.39.73.69.9.12-.2.25-.38.4-.54.15-.16.3-.3.46-.42.16-.12.33-.2.51-.24.18-.04.36-.06.54-.06.46 0 .86.14 1.2.42.34.28.51.64.51 1.08 0 .2-.03.4-.09.58-.06.18-.15.35-.27.51l-.21.27.15.15c.24.24.49.46.75.66.26.2.53.39.81.54.06-.26.12-.51.18-.75.06-.24.09-.45.09-.63 0-.4-.08-.77-.24-1.11-.16-.34-.39-.65-.69-.93-.15.22-.3.42-.45.6l-.21.24c-.1.12-.17.22-.21.3l-.12.21c.53.25 1.02.55 1.47.9.45.35.83.72 1.14 1.11.31.39.56.79.75 1.2.19.41.28.82.28 1.23 0 .58-.14 1.1-.42 1.56-.28.46-.67.82-1.17 1.08-.24.12-.5.22-.78.3-.28.08-.56.12-.84.12-.56 0-1.07-.15-1.53-.45-.46-.3-.83-.7-1.11-1.2-.28-.5-.42-1.04-.42-1.62 0-.48.11-.94.33-1.38.22-.44.5-.83.84-1.17.18-.18.35-.35.51-.51l.24-.24.3-.33c.3-.32.54-.6.72-.84.18-.24.3-.45.36-.63l.12-.33c-.5-.4-1.02-.75-1.56-1.05-.54-.3-1.05-.51-1.53-.63h-.12c-.12.2-.26.4-.42.6-.16.2-.33.38-.51.54-.18.16-.36.3-.54.42-.18.12-.36.2-.54.24-.48.12-.9.06-1.26-.18s-.54-.58-.54-1.02c0-.34.09-.65.27-.93.18-.28.43-.5.75-.66.32-.16.68-.24 1.08-.24.52 0 1.02.15 1.5.45.48.3.88.66 1.2.99.32.33.58.68.78 1.02.2.34.33.68.39 1.02.1-.14.2-.28.3-.42.1-.14.2-.28.3-.42.16-.24.3-.45.42-.63.12-.18.22-.34.3-.48l.15-.24c-.03-.3-.04-.59-.04-.87 0-.52.11-.98.33-1.38.22-.4.53-.7.93-.9.4-.2.87-.3 1.41-.3z" fill="currentColor"/></svg>,
    flutter: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Flutter</title><path d="m13.844 17.062.01-6.124-6.11 6.124h6.099zm-7.688 4.887 7.678-7.69-4.852-4.852h12.13L13.843 0l-7.687 7.687 4.842 4.842L3.722 21.95l7.434-.001z" fill="currentColor"/></svg>,
    sql: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>SQL</title><path d="M6.01 11.235a.86.86 0 0 0-.85.86c0 .49.38.86.86.86a.86.86 0 0 0 .85-.86c0-.49-.38-.86-.86-.86Zm4.1-6.81a.86.86 0 0 0-1.21 0L4.8 8.525a.86.86 0 0 0 0 1.21l4.1 4.1a.86.86 0 0 0 1.21-1.21l-3.5-3.5 3.5-3.5a.86.86 0 0 0 0-1.21ZM13.89 4.435a.86.86 0 0 0-1.21 0l-4.1 4.1a.86.86 0 0 0 0 1.21l4.1 4.1a.86.86 0 0 0 1.21-1.21l-3.5-3.5 3.5-3.5a.86.86 0 0 0 0-1.21Zm4.1 6.8a.86.86 0 1 0 0 1.72.86.86 0 0 0 0-1.72Z" fill="currentColor"/><path d="M2.2 1.035c-1.18 0-2.14 1-2.14 2.15v17.63c0 1.18 1 2.15 2.14 2.15h19.6c1.18 0 2.14-1 2.14-2.15V3.185c0-1.18-1-2.15-2.14-2.15Zm19.6 21.91h-19.6c-.47 0-.85-.38-.85-.86V3.185c0-.47.38-.85.85-.85h19.6c.47 0 .85.38.85.85v17.63c0 .48-.38.86-.85.86Z" fill="currentColor"/></svg>,
    mongodb: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>MongoDB</title><path d="M12.012 24c-2.33 0-4.03-.31-4.03-2.92 0-2.42 1.49-2.89 2.72-2.89 1.14 0 2.51.36 2.51 2.86 0 2.52-1.2 2.95-1.2 2.95zM10.15 17.15c-.93 1.75-1.63 2.92-2.83 2.92-1.78 0-2.58-1.75-2.58-3.46 0-3.32 2.05-3.72 4.1-3.72 1.17 0 1.48.12 1.48.12s.4-1.63.4-3.57c0-3.48-1.42-4.9-3.9-4.9S2.83 6.94 2.83 11.2s2.04 5.92 6.3 5.92c.7 0 1.02-.24 1.02-.24z" fill="currentColor"/></svg>,
    angular: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Angular</title><path d="m12 0l10.392 2.5-1.536 16.5-8.856 5-8.856-5L1.608 2.5 12 0zm0 4.015L5.472 18.99h3.048l1.524-3.84h3.912l1.524 3.84h3.048L12 4.015zm.948 8.4h-1.896L12 8.49z" fill="currentColor"/></svg>,
    git: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Git</title><path d="M23.363 10.237a1.006 1.006 0 0 0-.964-.782h-4.321l-3.23-3.23a1 1 0 0 0-1.414 0l-3.23 3.23H5.96a1.006 1.006 0 0 0-.964.782L0 20.672a1 1 0 0 0 .964 1.218h22.073a1 1 0 0 0 .964-1.218l-5.001-10.435zM11.293 6.793l2.5-2.5 2.5 2.5H11.293zM5.382 11.455h13.236l4.287 8.93H1.095l4.287-8.93zM10.5 18.84a1.75 1.75 0 1 1-3.5 0 1.75 1.75 0 0 1 3.5 0zm6.5 0a1.75 1.75 0 1 1-3.5 0 1.75 1.75 0 0 1 3.5 0z" fill="currentColor"/></svg>,
  };
  return iconMap[icon] || null;
};

// Data for Skills Section
export const skills = [
  { name: 'React', level: 95, icon: 'react' },
  { name: 'Java', level: 85, icon: 'java' },
  { name: 'Flutter', level: 75, icon: 'flutter' },
  { name: 'SQL', level: 90, icon: 'sql' },
  { name: 'MongoDB', level: 80, icon: 'mongodb' },
  { name: 'Angular', level: 70, icon: 'angular' },
  { name: 'Git', level: 95, icon: 'git' },
];

// Data for Diplomas Section
export const diplomas = [
  {
    id: 1,
    image_id: "diploma-1",
    en: {
      title: 'Master of Computer Science',
      institution: 'University of Technology',
      year: '2022',
    },
    fr: {
      title: 'Master en Informatique',
      institution: 'Université de Technologie',
      year: '2022',
    },
  },
  {
    id: 2,
    image_id: "diploma-2",
    en: {
      title: 'Certified React Developer',
      institution: 'Online Code Academy',
      year: '2021',
    },
    fr: {
      title: 'Développeur React Certifié',
      institution: 'Académie de Code en Ligne',
      year: '2021',
    },
  },
   {
    id: 3,
    image_id: "diploma-3",
    en: {
      title: 'Advanced Java Certification',
      institution: 'Pro Training Institute',
      year: '2020',
    },
    fr: {
      title: 'Certification Java Avancée',
      institution: 'Institut Pro de Formation',
      year: '2020',
    },
  },
];

// Data for Projects Section
export const projects = [
  {
    id: 1,
    image_id: "project-1",
    tech: ['React', 'Node.js', 'MongoDB'],
    demo_url: '#',
    en: {
      name: 'E-commerce Platform',
      description: 'A full-stack e-commerce solution with a custom CMS and payment integration.',
    },
    fr: {
      name: 'Plateforme E-commerce',
      description: 'Une solution e-commerce full-stack avec un CMS personnalisé et intégration de paiement.',
    },
  },
  {
    id: 2,
    image_id: "project-2",
    tech: ['Flutter', 'Firebase'],
    demo_url: '#',
    en: {
      name: 'Mobile Task Manager',
      description: 'A cross-platform mobile app for managing daily tasks and team collaboration.',
    },
    fr: {
      name: 'Gestionnaire de Tâches Mobile',
      description: 'Une application mobile multiplateforme pour la gestion des tâches quotidiennes et la collaboration en équipe.',
    },
  },
  {
    id: 3,
    image_id: "project-3",
    tech: ['Angular', 'Java Spring', 'PostgreSQL'],
    demo_url: '#',
    en: {
      name: 'Corporate Dashboard',
      description: 'An enterprise-level dashboard for data visualization and business intelligence.',
    },
    fr: {
      name: 'Tableau de Bord d\'Entreprise',
      description: 'Un tableau de bord d\'entreprise pour la visualisation de données et la business intelligence.',
    },
  },
];
