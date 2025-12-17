import React, { useState } from 'react';
import { FormStatus } from '../types';
import { ArrowRightIcon } from './Icons';

const Contact: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<FormStatus>(FormStatus.IDLE);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus(FormStatus.LOADING);
    
    // Simulate API call
    setTimeout(() => {
      setStatus(FormStatus.SUCCESS);
      setEmail('');
    }, 1500);
  };

  return (
    <section id="contact" className="py-40 relative bg-ink-950 border-t border-white/5">
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <h2 className="text-5xl md:text-6xl font-serif font-bold text-white mb-8 tracking-tight">
          静候 <span className="text-vermilion-500">有缘人</span>
        </h2>
        <p className="text-gray-500 text-xl mb-16 max-w-lg mx-auto font-serif leading-relaxed">
          天机不可泄露，但我们可以通过加密信道私密交流。<br/>
          留下您的电邮，加入早期悟道者名单。
        </p>

        <form onSubmit={handleSubmit} className="max-w-lg mx-auto relative">
          <div className="relative group">
            {/* Ambient Glow effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-vermilion-800 to-gold-700 rounded-sm blur opacity-30 group-hover:opacity-70 transition duration-1000"></div>
            
            <div className="relative flex items-stretch bg-black rounded-sm p-1.5 shadow-2xl">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="enter_your_email@fate.com"
                disabled={status === FormStatus.SUCCESS || status === FormStatus.LOADING}
                className="flex-grow bg-transparent text-white px-6 py-4 outline-none placeholder:text-gray-700 disabled:cursor-not-allowed font-serif text-lg min-w-0"
                required
              />
              <button 
                type="submit"
                disabled={status === FormStatus.SUCCESS || status === FormStatus.LOADING}
                className={`
                  px-8 py-3 rounded-sm font-medium text-base transition-all duration-300 flex items-center gap-2 whitespace-nowrap font-serif tracking-widest border border-transparent
                  ${status === FormStatus.SUCCESS 
                    ? 'bg-jade-900/50 text-jade-500 border-jade-500/50' 
                    : 'bg-white text-ink-950 hover:bg-gray-200'
                  }
                  ${status === FormStatus.LOADING ? 'opacity-80 cursor-wait' : ''}
                `}
              >
                {status === FormStatus.LOADING && "发送中..."}
                {status === FormStatus.IDLE && <>结缘 <ArrowRightIcon className="w-4 h-4" /></>}
                {status === FormStatus.SUCCESS && '已收到'}
              </button>
            </div>
          </div>
          <p className="mt-4 text-xs text-gray-600 font-mono tracking-wider opacity-60">
             * 您的数据将通过量子加密传输，不会落入因果轮回之外。
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;