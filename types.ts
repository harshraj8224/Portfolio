import type React from 'react';

export interface Skill {
  name: string;
  // FIX: Changed JSX.Element to React.ReactElement to resolve missing JSX namespace error.
  icon: React.ReactElement;
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  link: string;
  image: string;
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  description: string[];
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
}
