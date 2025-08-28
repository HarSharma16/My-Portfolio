import React, { useState, useEffect } from 'react';
import { Menu, X, Home, User, Code, Briefcase, Mail } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            HKS
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {[
              { name: 'Home', icon: Home, id: 'home' },
              { name: 'About', icon: User, id: 'about' },
              { name: 'Skills', icon: Code, id: 'skills' },
              { name: 'Projects', icon: Briefcase, id: 'projects' },
              { name: 'Contact', icon: Mail, id: 'contact' },
            ].map(({ name, icon: Icon, id }) => (
              <button
                key={name}
                onClick={() => scrollToSection(id)}
                className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors duration-200"
              >
                <Icon size={18} />
                <span>{name}</span>
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {[
                { name: 'Home', icon: Home, id: 'home' },
                { name: 'About', icon: User, id: 'about' },
                { name: 'Skills', icon: Code, id: 'skills' },
                { name: 'Projects', icon: Briefcase, id: 'projects' },
                { name: 'Contact', icon: Mail, id: 'contact' },
              ].map(({ name, icon: Icon, id }) => (
                <button
                  key={name}
                  onClick={() => scrollToSection(id)}
                  className="flex items-center space-x-2 w-full text-left px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-colors duration-200"
                >
                  <Icon size={18} />
                  <span>{name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;