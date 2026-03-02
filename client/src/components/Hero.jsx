import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-20 md:pt-48 md:pb-32 bg-primary">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
          Empowering Business with <br />
          <span className="text-secondary">AI Innovation</span>
        </h1>
        <p className="text-xl text-white/60 mb-10 max-w-2xl mx-auto">
          NEXAI provides cutting-edge AI Audit and Automation services to streamline your operations and ensure your AI implementations are secure, ethical, and efficient.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-4">
          <a href="#services" className="bg-secondary hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-bold transition-all transform hover:scale-105">
            Our Services
          </a>
          <a href="#contact" className="border border-white/20 hover:border-white/40 text-white px-8 py-3 rounded-lg font-bold transition-all">
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
