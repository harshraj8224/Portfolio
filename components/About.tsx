
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="section flex items-center justify-center py-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Hi, I'm Harsh Raj</h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-orange-600 mb-6">A Passionate Frontend Developer</h2>
          <p className="text-lg text-stone-700 leading-relaxed mb-8">
            I specialize in building exceptional digital experiences. With a strong foundation in modern web technologies, I focus on creating responsive, user-friendly, and visually appealing applications. Let's build something amazing together.
          </p>
          <a href="#contact" className="inline-block bg-orange-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-700 transition-colors duration-300">
            Get In Touch
          </a>
        </div>
        <div className="order-1 md:order-2 flex justify-center">
          <img
            src="https://picsum.photos/seed/portfolio-avatar/400/400"
            alt="Harshraj"
            className="rounded-full w-64 h-64 md:w-96 md:h-96 object-cover shadow-xl border-8 border-white"
          />
        </div>
      </div>
    </section>
  );
};

export default About;