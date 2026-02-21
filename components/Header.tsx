
import React from 'react';

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  articleCount: number;
}

const Header: React.FC<HeaderProps> = ({ searchTerm, onSearchChange, articleCount }) => {
  return (
    <header className="h-14 gradient-header backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-20">
      <div className="flex items-center gap-4">
        <div className="flex flex-col">
          <span className="text-[10px] mono font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent uppercase tracking-widest leading-none">Radar_Core</span>
          <span className="text-[8px] mono text-white/20 uppercase tracking-tighter mt-0.5">Global Intel Node v4.2</span>
        </div>
      </div>

      {/* Dedicated Global Search Bar */}
      <div className="flex-1 max-w-xl mx-8 relative group">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400/70 group-focus-within:text-blue-300 transition-colors">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="GLOBAL_SEARCH: INGEST_KEYWORDS..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-gradient-to-r from-white/8 to-white/5 border border-blue-500/30 rounded-lg pl-10 pr-4 py-1.5 text-[11px] mono text-white placeholder:text-white/30 focus:outline-none focus:border-blue-400/70 focus:bg-white/[0.12] focus:shadow-[0_0_15px_rgba(59,130,246,0.2)] transition-all"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:block">
           <span className="text-[8px] mono text-white/20 px-1.5 py-0.5 border border-blue-500/20 rounded bg-blue-500/5">CTRL + K</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-baseline gap-2">
          <span className="text-[10px] mono text-white/40 uppercase">Live_Signals:</span>
          <span className="text-[11px] mono font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">{articleCount}</span>
        </div>
        
        <div className="h-4 w-px bg-gradient-to-b from-blue-500/40 to-emerald-500/20"></div>
        
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] font-bold text-white/90 leading-none">S. Jobs</p>
            <p className="text-[8px] mono text-blue-400 uppercase tracking-tighter">Analyst_Level_5</p>
          </div>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500/20 to-emerald-500/10 border border-blue-500/30 flex items-center justify-center overflow-hidden">
            <img src="https://ui-avatars.com/api/?name=SJ&background=0B0F19&color=3b82f6" alt="Profile" className="w-full h-full object-cover opacity-90" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
