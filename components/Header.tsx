import React from 'react';
import { Home } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 md:px-8 lg:px-12 sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-brand-900 rounded-lg flex items-center justify-center text-white font-serif font-bold text-xl">
          O
        </div>
        <h1 className="font-serif text-xl font-bold text-slate-900 tracking-tight">
          Owkahin <span className="text-gold-500 font-sans text-sm font-medium tracking-normal ml-1">Logo</span>
        </h1>
      </div>
      
      <div className="flex items-center gap-4">
        <a href="#" className="text-sm font-medium text-slate-500 hover:text-brand-900 transition-colors">Documentation</a>
        <a href="#" className="text-sm font-medium text-slate-500 hover:text-brand-900 transition-colors">Support</a>
        <div className="w-px h-4 bg-slate-300 mx-2"></div>
         <button className="p-2 text-slate-400 hover:text-brand-900 transition-colors rounded-full hover:bg-slate-100">
            <Home className="w-5 h-5" />
         </button>
      </div>
    </header>
  );
};