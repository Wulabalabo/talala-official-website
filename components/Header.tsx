import React, { useState, useEffect } from 'react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: '缘起', href: '#vision' },     // Origins/Vision
  { label: '神通', href: '#technology' }, // Magic/Tech
  { label: '问卦', href: '#divination' }, // Divination/Demo
];

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        scrolled 
          ? 'bg-ink-950/80 backdrop-blur-md border-white/5 py-4' 
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo - Uses a seal style */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-sm bg-vermilion-600 border border-vermilion-400 flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.4)] group-hover:shadow-[0_0_25px_rgba(220,38,38,0.6)] transition-all duration-300">
            <span className="font-serif font-black text-white text-xl flex items-center justify-center" style={{ writingMode: 'vertical-rl' }}>塔</span>
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-xl tracking-wider text-white leading-none">
              TALALA
            </span>
            <span className="text-[10px] text-vermilion-400 tracking-[0.2em] font-medium mt-1">
              赛博玄学研究局
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-base font-serif text-gray-400 hover:text-white transition-colors relative group"
            >
              {item.label}
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-vermilion-500 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="#contact"
            className="px-6 py-2 text-sm font-serif font-medium text-ink-950 bg-gold-400 hover:bg-gold-300 transition-all rounded hover:scale-105 shadow-[0_0_10px_rgba(251,191,36,0.3)]"
          >
            结缘
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white hover:text-vermilion-400 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" x2="21" y1="6" y2="6" />
            <line x1="3" x2="21" y1="12" y2="12" />
            <line x1="3" x2="21" y1="18" y2="18" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;