
import React from 'react';
import type { Experience } from '../types';

interface ExperienceProps {
  experiences: Experience[];
}

const Experience: React.FC<ExperienceProps> = ({ experiences }) => {
  return (
    <section id="experience" className="section flex items-center justify-center py-20">
      <div className="w-full max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Work Experience</h2>
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-orange-200"></div>
          {experiences.map((exp, index) => (
            <div key={index} className={`mb-8 flex justify-between items-center w-full ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
              <div className="w-5/12"></div>
              <div className="z-10 bg-orange-600 w-4 h-4 rounded-full border-4 border-orange-50"></div>
              <div className="w-5/12 bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-orange-600">{exp.role}</h3>
                <p className="font-semibold text-stone-700 mb-1">{exp.company}</p>
                <p className="text-sm text-stone-500 mb-3">{exp.duration}</p>
                <ul className="list-disc list-inside text-stone-600 space-y-1">
                  {exp.description.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
