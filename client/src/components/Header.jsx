import React from 'react';

const Header = () => {
  return (
    <header className="fixed w-full bg-primary/90 backdrop-blur-sm z-50 py-4">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="text-2xl font-bold text-white">
          NEX<span className="text-secondary">AI</span>
        </div>
        <nav className="hidden md:flex space-x-8 text-white/80">
          <a href="#home" className="hover:text-secondary transition-colors">Home</a>
          <a href="#services" className="hover:text-secondary transition-colors">Services</a>
          <a href="#about" className="hover:text-secondary transition-colors">About</a>
          <a href="#contact" className="hover:text-secondary transition-colors">Contact</a>
        </nav>
        <button className="bg-secondary hover:bg-blue-600 text-white px-6 py-2 rounded-full font-medium transition-colors">
          Get Started
        </button>
      </div>
    </header>
  );
};

export default Header;
