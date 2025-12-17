import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import AiDemo from './components/AiDemo';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-brand-500/30 selection:text-brand-200">
      <ParticleBackground />
      <Header />
      <main>
        <Hero />
        <Features />
        <AiDemo />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;