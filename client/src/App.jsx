import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import ContactForm from './components/ContactForm';

function App() {
  return (
    <div className="min-h-screen bg-primary text-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <ContactForm />
      </main>
      <footer className="bg-primary py-10 border-t border-white/5">
        <div className="container mx-auto px-6 text-center">
          <div className="text-2xl font-bold mb-4">
            NEX<span className="text-secondary">AI</span>
          </div>
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} NEXAI Services. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
