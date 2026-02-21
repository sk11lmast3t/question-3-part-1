
import React from 'react';
import { DashboardView } from '../types';

interface SidebarProps {
  currentView: DashboardView;
  setView: (view: DashboardView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const menuItems = [
    { id: DashboardView.OVERVIEW, icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
    { id: DashboardView.NEWS_FEED, icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
    { id: DashboardView.ANALYTICS, icon: 'M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' },
  ];

  return (
    <div className="w-16 bg-gradient-to-b from-blue-950/30 to-slate-950/20 border-r border-blue-500/20 flex flex-col items-center py-8 z-30 backdrop-blur-sm">
      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center text-white shadow-[0_0_15px_rgba(37,99,235,0.5)] mb-12 font-bold">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
      </div>

      <nav className="flex flex-col gap-6">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 relative group ${
              currentView === item.id ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.6)]' : 'text-slate-500 hover:text-cyan-400 hover:bg-gradient-to-br hover:from-white/10 hover:to-white/5'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
            </svg>
            {currentView === item.id && (
              <div className="absolute left-0 w-1 h-4 bg-gradient-to-b from-blue-400 to-cyan-500 rounded-r-full -translate-x-3 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
            )}
            <div className="absolute left-14 px-2 py-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-[10px] mono rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap uppercase tracking-widest shadow-[0_0_10px_rgba(59,130,246,0.3)]">
              {item.id}
            </div>
          </button>
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-6">
         <div className="w-2 h-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-400 animate-pulse mx-auto shadow-[0_0_6px_rgba(16,185,129,0.6)]"></div>
         <div className="w-10 h-10 rounded-full border-2 border-gradient border-blue-500/40 flex items-center justify-center overflow-hidden grayscale hover:grayscale-0 transition-all cursor-pointer bg-gradient-to-br from-blue-500/20 to-cyan-600/10 shadow-[0_0_12px_rgba(59,130,246,0.2)]">
            <img src="https://ui-avatars.com/api/?name=IQ&background=0B0F19&color=fff" alt="" />
         </div>
      </div>
    </div>
  );
};

export default Sidebar;
