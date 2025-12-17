import React from 'react';
import { ArrowRightIcon } from './Icons';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 py-32 overflow-hidden selection:bg-vermilion-900 selection:text-white">
      
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-ink-800 via-ink-950 to-black -z-20" />
      
      {/* The Red Sun / Cinnabar Dot - Adjusted opacity for better text contrast */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-vermilion-600/10 rounded-full blur-[120px] animate-pulse-slow pointer-events-none -z-10 mix-blend-screen" />
      
      <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center">
        {/* Status Badge */}
        <div className="mb-8 inline-flex items-center gap-3 px-5 py-2 rounded-full border border-vermilion-900/30 bg-black/40 backdrop-blur-md shadow-[0_0_20px_rgba(220,38,38,0.1)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-vermilion-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-vermilion-500"></span>
          </span>
          <span className="text-xs font-mono text-vermilion-300/80 tracking-[0.2em] uppercase">System Online</span>
        </div>

        {/* Main Heading */}
        <h1 className="flex flex-col gap-2 md:gap-6 mb-10">
          <span className="text-sm md:text-xl font-serif text-gold-500 tracking-[0.6em] uppercase opacity-80 animate-float" style={{ animationDuration: '8s' }}>
            Digital Divination
          </span>
          <span className="text-5xl md:text-8xl lg:text-9xl font-serif font-black tracking-tight text-white leading-[0.9] md:leading-[0.85] drop-shadow-2xl">
            赛博<span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-b from-vermilion-500 to-vermilion-700 after:content-[''] after:absolute after:inset-0 after:bg-gradient-to-b after:from-vermilion-500/20 after:to-transparent after:blur-xl after:-z-10">玄学</span>
          </span>
          <span className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-gray-600 tracking-wider mt-2">
            量化<span className="text-gray-300">天命</span>
          </span>
        </h1>

        {/* Subtitle - Increased line-height for better readability */}
        <p className="text-base md:text-xl text-gray-400/90 max-w-2xl mx-auto font-light leading-loose font-serif mb-16 tracking-wide">
          当《易经》遇上神经网络，当八卦图谱化作二进制流。<br className="hidden md:block"/>
          Talala，致力于用 <span className="text-gray-200 border-b border-gray-700 pb-0.5">生成式 AI</span> 重构东方命理哲学。
        </p>

        {/* CTA Buttons - Better visual weight balance */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full sm:w-auto">
          <a 
            href="#divination"
            className="w-full sm:w-auto group relative inline-flex items-center justify-center px-10 py-5 text-lg font-serif font-bold text-white transition-all duration-300 bg-vermilion-800 rounded-sm overflow-hidden hover:scale-[1.02] shadow-[0_10px_40px_-10px_rgba(220,38,38,0.5)] ring-1 ring-white/10 hover:ring-vermilion-500"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-vermilion-600 to-vermilion-800 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative z-10 flex items-center gap-3 tracking-[0.2em]">
              立即卜卦 <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1 duration-300" />
            </span>
          </a>
          
          <a 
            href="#vision"
            className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-5 text-lg font-serif font-medium text-gray-400 transition-all duration-300 bg-transparent border border-white/10 rounded-sm hover:border-gold-500/50 hover:text-gold-400 hover:bg-gold-500/5 tracking-[0.2em]"
          >
            探索愿景
          </a>
        </div>
      </div>
      
      {/* Refined decorative lines */}
      <div className="absolute top-0 left-6 md:left-20 w-px h-32 bg-gradient-to-b from-white/20 to-transparent"></div>
      <div className="absolute bottom-0 right-6 md:right-20 w-px h-32 bg-gradient-to-t from-white/20 to-transparent"></div>
    </section>
  );
};

export default Hero;