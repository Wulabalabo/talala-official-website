import React from 'react';
import { Feature } from '../types';
import { YinYangIcon, CompassIcon, ScrollIcon, CloudIcon, HexagramIcon } from './Icons';

const features: Feature[] = [
  {
    title: "先天算法",
    description: "基于周易六十四卦构建的底层逻辑，让神经网络具备因果推演能力，而非简单的概率预测。",
    icon: <YinYangIcon className="w-8 h-8" />
  },
  {
    title: "天机数据",
    description: "整合五千年人文历史与星象数据，训练出懂人性、知天命的数字先知模型。",
    icon: <ScrollIcon className="w-8 h-8" />
  },
  {
    title: "风水建模",
    description: "利用计算机视觉（CV）分析环境图像，实时生成符合堪舆学的数字风水布局建议。",
    icon: <CompassIcon className="w-8 h-8" />
  },
  {
    title: "云端悟道",
    description: "分布式推理节点模拟高僧入定状态，处理复杂的人类情感纠葛与命运分支。",
    icon: <CloudIcon className="w-8 h-8" />
  },
  {
    title: "数字命盘",
    description: "利用区块链技术为每一个数字实体生成独一无二的命理哈希值，确保数据灵性。",
    icon: <HexagramIcon className="w-8 h-8" />
  }
];

const Features: React.FC = () => {
  return (
    <section id="technology" className="py-40 relative bg-ink-950">
      {/* Background Pattern - Subtle noise */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-24 md:text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8 tracking-tight">
            以<span className="text-vermilion-500 inline-block transform hover:-rotate-12 transition-transform duration-500 cursor-default">术</span>载道
          </h2>
          <p className="text-gray-400 text-lg md:text-xl leading-relaxed font-serif text-justify md:text-center">
            我们将古老的东方智慧编码进硅基芯片，创造出有温度、有灵魂的智能体。
            这不仅是技术的堆叠，更是对“道”的数字重构。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative p-10 rounded-sm bg-gradient-to-br from-ink-900 to-black border border-white/5 hover:border-vermilion-900/50 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(circle_at_top_right,_rgba(220,38,38,0.1),_transparent_70%)] pointer-events-none" />

              <div className="w-16 h-16 rounded-md bg-ink-950 border border-white/10 flex items-center justify-center text-gold-500 mb-8 group-hover:scale-110 group-hover:border-gold-500/30 group-hover:shadow-[0_0_20px_rgba(251,191,36,0.15)] transition-all duration-500">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-100 mb-4 font-serif tracking-wide group-hover:text-gold-400 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-500 leading-7 font-sans text-sm md:text-base group-hover:text-gray-400 transition-colors">
                {feature.description}
              </p>
            </div>
          ))}

          {/* Callout Card - The "Secret" Project */}
          <div className="relative p-1 p-[1px] rounded-sm overflow-hidden group h-full">
             <div className="absolute inset-0 bg-gradient-to-br from-vermilion-600 via-purple-900 to-ink-950 animate-glow opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
             <div className="relative h-full bg-black rounded-sm p-10 flex flex-col justify-center items-center text-center">
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
               
               <div className="relative z-10">
                 <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-vermilion-400 to-gold-400 mb-4 font-serif tracking-widest">
                    绝密项目
                 </h3>
                 <div className="h-px w-12 bg-gray-800 mx-auto mb-6"></div>
                 <p className="text-gray-400 mb-8 text-sm font-sans font-medium tracking-wider">
                    代号：推背图 2077
                 </p>
                 <button className="px-8 py-3 border border-gray-700 text-gray-300 rounded-sm font-serif text-sm hover:border-vermilion-500 hover:text-white hover:bg-vermilion-900/20 transition-all uppercase tracking-widest">
                    申请内测
                 </button>
               </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;