
import React from 'react';
import type { Education } from '../types';

interface EducationProps {
  education: Education[];
}

const Education: React.FC<EducationProps> = ({ education }) => {
  return (
    <section id="education" className="section flex items-center justify-center py-20">
      <div className="w-full max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Education</h2>
        <div className="space-y-8">
          {education.map((edu, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-orange-600">{edu.degree}</h3>
              <p className="font-semibold text-stone-700 text-lg mt-1">{edu.institution}</p>
              <p className="text-md text-stone-500 mt-1">{edu.duration}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
