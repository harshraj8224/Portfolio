
import React, { useState } from 'react';

interface HeaderProps {
  navLinks: string[];
  activeLink: string;
}

const Header: React.FC<HeaderProps> = ({ navLinks, activeLink }) => {
  const [isOpen, setIsOpen] = useState(false);

  const NavLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => {
    const isActive = activeLink === href.substring(1);
    return (
      <a
        href={href}
        onClick={() => setIsOpen(false)}
        className={`capitalize block py-2 px-3 rounded md:p-0 transition-colors duration-300 ${
          isActive
            ? 'text-white bg-orange-600 md:bg-transparent md:text-orange-600'
            : 'text-stone-700 hover:bg-orange-100 md:hover:bg-transparent md:hover:text-orange-600'
        }`}
      >
        {children}
      </a>
    );
  };

  return (
    <header className="bg-orange-50/80 backdrop-blur-md sticky top-0 z-50">
      <nav className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <a href="#" className="flex items-center space-x-3 rtl:space-x-reverse">
          <span className="self-center text-2xl font-semibold whitespace-nowrap text-orange-600">H</span>
        </a>
        <button
          onClick={() => setIsOpen(!isOpen)}
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-stone-500 rounded-lg md:hidden hover:bg-stone-100 focus:outline-none focus:ring-2 focus:ring-stone-200"
          aria-controls="navbar-default"
          aria-expanded={isOpen}
        >
          <span className="sr-only">Open main menu</span>
          <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15"/>
          </svg>
        </button>
        <div className={`${isOpen ? 'block' : 'hidden'} w-full md:block md:w-auto`} id="navbar-default">
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-stone-100 rounded-lg bg-stone-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-transparent">
            {navLinks.map((link) => (
              <li key={link}>
                <NavLink href={`#${link}`}>{link}</NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;