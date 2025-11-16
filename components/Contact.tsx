import React from 'react';

interface ContactProps {
  contact: {
    email: string;
    socials: {
      name: string;
      url: string;
      // FIX: Changed JSX.Element to React.ReactElement to resolve missing JSX namespace error.
      icon: React.ReactElement;
    }[];
  };
}

const Contact: React.FC<ContactProps> = ({ contact }) => {
  return (
    <section id="contact" className="section flex items-center justify-center py-20">
      <div className="text-center w-full max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
        <p className="text-lg text-stone-700 mb-8">
          I'm currently open to new opportunities. Feel free to reach out!
        </p>

        <div className="flex justify-center space-x-6 mb-12">
          {contact.socials.map((social) => (
            <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="text-stone-600 hover:text-orange-600 transition-colors duration-300">
              <span className="sr-only">{social.name}</span>
              {social.icon}
            </a>
          ))}
        </div>

        <div className="bg-white p-8 rounded-lg shadow-md w-full">
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
              <input type="text" placeholder="Your Name" className="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-300 focus:border-orange-300 outline-none" />
              <input type="email" placeholder="Your Email" className="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-300 focus:border-orange-300 outline-none" />
            </div>
            <textarea placeholder="Your Message" rows={5} className="w-full p-3 mt-6 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-300 focus:border-orange-300 outline-none"></textarea>
            <button type="submit" className="mt-6 bg-orange-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-700 transition-colors duration-300">
              Send Message
            </button>
          </form>
        </div>

        <footer className="mt-16 text-stone-500">
          <p>&copy; {new Date().getFullYear()} Harshraj. All rights reserved.</p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;