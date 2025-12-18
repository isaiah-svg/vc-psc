import React from 'react';

interface NavbarProps {
    onSearch: (query: string) => void;
    onNavigate: (page: string) => void;
}

export const Navbar: React.FC < NavbarProps > = ({ onSearch, onNavigate }) => {
    return (
        <header className="bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between py-6 gap-6">
          <div 
            className="flex items-center cursor-pointer group shrink-0"
            onClick={() => onNavigate('home')}
          >
            <div className="bg-blue-600 p-2 rounded-xl mr-3 group-hover:bg-blue-700 transition-colors shadow-sm">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-xl font-black tracking-tighter uppercase italic">
              Elite<span className="text-blue-600">Sports</span>
            </span>
          </div>

          <div className="flex-1 max-w-lg w-full relative">
            <input
              type="text"
              placeholder="Filter schedules, teams or divisions..."
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 px-4 pl-12 focus:ring-2 focus:ring-blue-500 text-sm placeholder-slate-400 transition-all outline-none"
              onChange={(e) => onSearch(e.target.value)}
            />
            <svg className="absolute left-4 top-3 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button 
              onClick={() => onNavigate('livescores')}
              className="px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors flex items-center"
            >
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2 animate-pulse"></span>
              Live
            </button>
            <button 
              onClick={() => onNavigate('home')}
              className="px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest bg-blue-600 hover:bg-blue-700 text-white transition-colors"
            >
              Dashboard
            </button>
          </div>
        </div>
      </div>
    </header>
    );
};