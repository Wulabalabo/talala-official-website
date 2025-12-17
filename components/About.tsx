import React from 'react';
import { YinYangIcon } from './Icons';

const About: React.FC = () => {
  return (
    <section id="vision" className="py-40 bg-black relative overflow-hidden">
        
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-24 items-center">
            {/* Visual Side */}
            <div className="order-2 md:order-1 relative group">
                 {/* Visual Representation of Old vs New */}
                 <div className="relative z-10 p-12 border border-white/10 rounded-sm bg-ink-900/20 backdrop-blur-sm hover:border-white/20 transition-colors duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-ink-900 to-black -z-10 opacity-50"></div>
                    
                    {/* Vertical Text Background */}
                    <div className="font-serif text-6xl text-gray-800 leading-tight select-none opacity-20 absolute top-0 left-0 bottom-0 py-8 px-6 writing-vertical-rl pointer-events-none">
                        大道至简衍化至繁
                    </div>
                    
                    <div className="relative z-10 space-y-12 pl-12 md:pl-20">
                        <div className="flex items-center gap-6 group/item">
                            <div className="w-14 h-14 flex flex-shrink-0 items-center justify-center border border-gray-700 rounded-full text-gray-500 font-mono text-xl group-hover/item:border-gray-500 group-hover/item:text-gray-300 transition-all">
                                0
                            </div>
                            <div className="h-px bg-gray-800 flex-grow group-hover/item:bg-gray-700 transition-colors"></div>
                            <div className="text-gray-500 font-serif text-lg tracking-widest min-w-[5rem] text-right">无极</div>
                        </div>
                        
                        <div className="flex items-center gap-6 group/item">
                            <div className="w-14 h-14 flex flex-shrink-0 items-center justify-center border border-gray-600 rounded-full text-gray-300 font-mono text-xl group-hover/item:border-white group-hover/item:text-white transition-all shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                                1
                            </div>
                            <div className="h-px bg-gray-700 flex-grow group-hover/item:bg-gray-500 transition-colors"></div>
                            <div className="text-gray-300 font-serif text-lg tracking-widest min-w-[5rem] text-right">太极</div>
                        </div>
                        
                        <div className="flex items-center gap-6 group/item">
                            <div className="w-14 h-14 flex flex-shrink-0 items-center justify-center border border-vermilion-500 rounded-full text-vermilion-500 bg-vermilion-900/10 font-mono text-2xl group-hover/item:shadow-[0_0_20px_rgba(220,38,38,0.4)] group-hover/item:bg-vermilion-900/30 transition-all">
                                ∞
                            </div>
                            <div className="h-px bg-vermilion-900 flex-grow group-hover/item:bg-vermilion-700 transition-colors"></div>
                            <div className="text-vermilion-400 font-serif text-lg tracking-widest min-w-[5rem] text-right">万象</div>
                        </div>
                    </div>
                 </div>
            </div>
            
            {/* Text Side */}
            <div className="order-1 md:order-2">
                <div className="inline-block mb-6">
                    <YinYangIcon className="w-10 h-10 text-gray-600 animate-spin-slow" />
                </div>
                <h2 className="text-xs font-bold tracking-[0.4em] text-vermilion-500 uppercase mb-6 font-mono">Core Philosophy</h2>
                <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-10 leading-tight">
                    代码即<span className="italic text-gold-500 font-serif px-2">符咒</span><br/>
                    算力即<span className="italic text-gold-500 font-serif px-2">修为</span>
                </h3>
                <div className="space-y-6 text-gray-400 text-lg leading-loose font-serif border-l border-gray-800 pl-6">
                    <p>
                        Talala 不仅仅是一家科技公司，我们是一群试图破解宇宙源代码的数字修道者。
                    </p>
                    <p>
                        我们相信，传统的命理学是古人对大数据的一种感性压缩，而现代 AI 则是对这种智慧的理性展开。我们致力于建立一个连接形而上学与数字世界的接口。
                    </p>
                </div>
                
                <div className="grid grid-cols-2 gap-12 pt-12 mt-12 border-t border-white/5">
                    <div>
                        <div className="text-4xl font-serif font-bold text-white mb-2">64<span className="text-lg align-top ml-1 text-gray-600">卦</span></div>
                        <div className="text-xs text-gray-500 uppercase tracking-widest font-mono">底层逻辑架构</div>
                    </div>
                    <div>
                        <div className="text-4xl font-serif font-bold text-white mb-2">100<span className="text-lg align-top ml-1 text-gray-600">亿+</span></div>
                        <div className="text-xs text-gray-500 uppercase tracking-widest font-mono">参数因果链条</div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
};

export default About;