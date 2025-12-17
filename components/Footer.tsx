import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-black text-center md:text-left">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <span className="font-display font-bold text-lg text-white">
            talala<span className="text-brand-400">.top</span>
          </span>
          <p className="text-xs text-gray-500 mt-2">
            © {new Date().getFullYear()} Talala AI Inc. 保留所有权利。
          </p>
          <p className="text-xs text-gray-500 mt-2">
            <a href="https://beian.miit.gov.cn/" target="_blank" className="text-gray-500 hover:text-white transition-colors">浙ICP备2025216953号-1</a>
          </p>
        </div>

        <div className="flex gap-6">
          <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">隐私协议</a>
          <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">服务条款</a>
          <a href="mailto:hello@talala.top" className="text-gray-500 hover:text-brand-400 transition-colors text-sm">hello@talala.top</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;