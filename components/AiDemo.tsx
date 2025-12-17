import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { HexagramIcon, RefreshIcon } from './Icons';

const AiDemo: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to result when output starts
  useEffect(() => {
    if (output && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [output]);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsLoading(true);
    setOutput('');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `你现在是一位精通《易经》、赛博朋克哲学和现代心理学的AI占卜师。
        用户输入的内容是：“${prompt}”。
        请以此为基础，为用户求一支“赛博灵签”。
        
        输出格式要求（不要Markdown格式，纯文本即可）：
        【签位】：（例如：中吉 / 上上 / 下下，并配一个赛博风格的卦名，如“二进制·既济”）
        【签文】：（两句或四句富有哲理、古韵但又包含科技隐喻的诗句）
        【解曰】：（用温暖、神秘但有洞察力的语言，简短解释签文，并给出一个行动建议）
        
        语气要神秘、高深但抚慰人心。请确保不要输出Markdown符号。`,
      });

      if (response.text) {
        const text = response.text;
        let i = 0;
        const interval = setInterval(() => {
          setOutput((prev) => prev + text.charAt(i));
          i++;
          if (i >= text.length) clearInterval(interval);
        }, 30);
      }
    } catch (error) {
      console.error("AI Generation Error:", error);
      setOutput("错误：天机网络信号干扰，请重新连接。");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleGenerate();
    }
  };

  return (
    <section id="divination" className="py-32 md:py-48 relative overflow-hidden bg-ink-950">
        {/* Background Decorative Circle - Increased size for grandeur */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border border-white/5 rounded-full animate-spin-slow pointer-events-none opacity-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-dashed border-vermilion-900/30 rounded-full animate-spin-slow pointer-events-none opacity-20" style={{ animationDirection: 'reverse', animationDuration: '20s' }} />

        <div className="max-w-4xl mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
                <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 flex items-center justify-center rounded-full bg-ink-900 border border-vermilion-500/30 shadow-[0_0_30px_rgba(220,38,38,0.2)]">
                        <HexagramIcon className="w-8 h-8 text-vermilion-500" />
                    </div>
                </div>
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 tracking-widest">
                    赛博<span className="text-gold-500">灵签</span>
                </h2>
                <p className="text-gray-400 text-lg md:text-xl font-serif max-w-xl mx-auto leading-relaxed">
                    诚心输入您心中的困惑，让神经网络的随机种子为您推演一线天机。
                </p>
            </div>

            {/* Main Interactive Card */}
            <div className="bg-ink-900/80 border border-white/10 rounded-sm p-1 backdrop-blur-xl shadow-2xl relative">
                <div className="bg-black/50 rounded-sm p-8 md:p-12 flex flex-col gap-10 min-h-[450px]">
                    
                    {/* Input Area */}
                    <div className="relative group">
                        <label htmlFor="question" className="block text-center text-xs text-gray-500 font-mono tracking-widest mb-4 uppercase">
                            Input Your Query
                        </label>
                        <input
                            id="question"
                            type="text"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="在此输入所求之事..."
                            className="w-full bg-transparent border-b border-gray-700 text-center text-2xl md:text-3xl py-4 text-white focus:outline-none focus:border-vermilion-500 transition-all font-serif placeholder:text-gray-800 focus:placeholder:text-gray-700"
                            autoComplete="off"
                        />
                        {/* Subtle glow on focus handled via CSS/Tailwind mostly, but adding a visual underline animation could be nice */}
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-vermilion-500 transition-all duration-500 group-focus-within:w-full"></div>
                    </div>

                    {/* Action Button */}
                    <div className="flex justify-center">
                        <button
                            onClick={handleGenerate}
                            disabled={isLoading || !prompt.trim()}
                            className={`
                                relative overflow-hidden group px-12 py-4 rounded-sm font-serif font-bold text-lg transition-all duration-300 tracking-widest
                                ${isLoading || !prompt.trim() 
                                    ? 'bg-gray-900 text-gray-600 cursor-not-allowed border border-gray-800' 
                                    : 'bg-vermilion-900/20 text-vermilion-400 border border-vermilion-500/50 hover:bg-vermilion-600 hover:text-white hover:border-vermilion-600 shadow-[0_0_15px_rgba(220,38,38,0.1)] hover:shadow-[0_0_30px_rgba(220,38,38,0.4)]'
                                }
                            `}
                        >
                            <span className="relative z-10 flex items-center gap-3">
                                {isLoading ? (
                                    <><RefreshIcon className="w-5 h-5 animate-spin" /> 演算中...</>
                                ) : (
                                    "求 签"
                                )}
                            </span>
                        </button>
                    </div>

                    {/* Output Area - Styled as a digital prophecy card */}
                    <div 
                        ref={resultRef}
                        className={`
                            relative flex-grow flex flex-col justify-center items-center transition-all duration-700 ease-in-out
                            ${output ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
                        `}
                    >
                        {output && (
                            <div className="w-full relative border-t border-b border-gold-500/30 py-10 px-4 md:px-10 bg-gradient-to-b from-gold-500/5 to-transparent mt-8">
                                {/* Decorative corners for the result card */}
                                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-gold-500"></div>
                                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-gold-500"></div>
                                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-gold-500"></div>
                                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-gold-500"></div>

                                <div className="font-serif text-gray-200 text-lg md:text-xl whitespace-pre-wrap text-center leading-loose tracking-wide mix-blend-lighten">
                                    {output}
                                </div>
                                
                                <div className="mt-8 flex justify-center items-center gap-4 opacity-50">
                                    <div className="h-px w-10 bg-gold-500/50"></div>
                                    <div className="w-6 h-6 border border-gold-500/50 rotate-45"></div>
                                    <div className="h-px w-10 bg-gold-500/50"></div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
};

export default AiDemo;