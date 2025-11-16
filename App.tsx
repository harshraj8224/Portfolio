
import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import {
  CodeIcon,
  DatabaseIcon,
  ReactIcon,
  NodeIcon,
  FigmaIcon,
  CloudIcon,
  GithubIcon,
  LinkedInIcon,
  MailIcon,
  TypescriptIcon
} from './components/Icons';
import type { Skill, Project, Experience as ExperienceType, Education as EducationType } from './types';


const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('about');
  const sections = ['about', 'skills', 'projects', 'experience', 'education', 'contact'];
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if(el) {
        sectionRefs.current[id] = el;
        observer.observe(el);
      }
    });

    return () => {
      sections.forEach((id) => {
        const el = sectionRefs.current[id];
        if (el) {
          observer.unobserve(el);
        }
      });
    };
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // --- DUMMY DATA ---
  const skillsData: Skill[] = [
    { name: 'React', icon: <ReactIcon /> },
    { name: 'TypeScript', icon: <TypescriptIcon /> },
    { name: 'Node.js', icon: <NodeIcon /> },
    { name: 'Databases', icon: <DatabaseIcon /> },
    { name: 'UI/UX Design', icon: <FigmaIcon /> },
    { name: 'Cloud Services', icon: <CloudIcon /> },
    { name: 'RESTful APIs', icon: <CodeIcon /> },
  ];

  const projectsData: Project[] = [
    {
      title: 'E-commerce Platform',
      description: 'A full-featured e-commerce website with product listings, user authentication, and a shopping cart.',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
      link: '#',
      image: 'https://picsum.photos/seed/project1/400/300',
    },
    {
      title: 'Data Visualization Dashboard',
      description: 'An interactive dashboard for visualizing complex datasets using charts and graphs.',
      technologies: ['React', 'D3.js', 'TypeScript', 'Firebase'],
      link: '#',
      image: 'https://picsum.photos/seed/project2/400/300',
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management tool with real-time updates and notifications.',
      technologies: ['React', 'WebSocket', 'PostgreSQL', 'Tailwind CSS'],
      link: '#',
      image: 'https://picsum.photos/seed/project3/400/300',
    },
  ];

  const experienceData: ExperienceType[] = [
    {
      role: 'Senior Frontend Engineer',
      company: 'Tech Solutions Inc.',
      duration: '2020 - Present',
      description: [
        'Led the development of a large-scale single-page application using React and TypeScript.',
        'Mentored junior developers and conducted code reviews to ensure high-quality code.',
        'Collaborated with UI/UX designers to implement modern and responsive user interfaces.',
      ],
    },
    {
      role: 'Software Engineer',
      company: 'Innovate Co.',
      duration: '2018 - 2020',
      description: [
        'Developed and maintained web applications using JavaScript, HTML, and CSS.',
        'Worked in an Agile environment to deliver new features and bug fixes.',
        'Contributed to the improvement of development processes and tools.',
      ],
    },
  ];

  const educationData: EducationType[] = [
    {
      degree: 'Master of Science in Computer Science',
      institution: 'University of Technology',
      duration: '2016 - 2018',
    },
    {
      degree: 'Bachelor of Science in Software Engineering',
      institution: 'State College',
      duration: '2012 - 2016',
    },
  ];

  const contactData = {
    email: 'harshraj@example.com',
    socials: [
      { name: 'GitHub', url: '#', icon: <GithubIcon /> },
      { name: 'LinkedIn', url: '#', icon: <LinkedInIcon /> },
      { name: 'Email', url: 'mailto:harshraj@example.com', icon: <MailIcon /> },
    ],
  };

  return (
    <div className="relative">
      <Header navLinks={sections} activeLink={activeSection} />
      <main className="container mx-auto px-6 md:px-12 lg:px-24">
        <About />
        <Skills skills={skillsData} />
        <Projects projects={projectsData} />
        <Experience experiences={experienceData} />
        <Education education={educationData} />
        <Contact contact={contactData} />
      </main>
    </div>
  );
};

export default App;