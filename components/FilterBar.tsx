
import React, { useState } from 'react';
import { FilterState } from '../types';
import { CATEGORIES as APP_CATEGORIES } from '../constants';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (updates: Partial<FilterState>) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ filters, onFilterChange }) => {
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);
  const [showSentimentMenu, setShowSentimentMenu] = useState(false);

  const sentimentOptions = [
    { value: '', label: 'ALL_SENTIMENTS', color: 'text-slate-400' },
    { value: 'Positive', label: 'POS_SIGNAL', color: 'text-emerald-400' },
    { value: 'Neutral', label: 'NEU_SIGNAL', color: 'text-slate-400' },
    { value: 'Negative', label: 'NEG_SIGNAL (RISK)', color: 'text-rose-400' },
  ];

  const getSelectedSentimentLabel = () => {
    const option = sentimentOptions.find(opt => opt.value === filters.sentiment);
    return option?.label || 'ALL_SENTIMENTS';
  };

  const getSentimentBadgeColor = (value: string) => {
    switch (value) {
      case 'Positive': return 'bg-gradient-to-r from-emerald-500/20 to-green-600/10 border-emerald-500/40 text-emerald-400';
      case 'Negative': return 'bg-gradient-to-r from-rose-500/20 to-red-600/10 border-rose-500/40 text-rose-400';
      case 'Neutral': return 'bg-gradient-to-r from-slate-500/20 to-slate-600/10 border-slate-500/30 text-slate-400';
      default: return 'bg-gradient-to-r from-slate-500/15 to-slate-600/5 border-slate-500/25 text-slate-400';
    }
  };

  const getCategoryBadgeColor = () => {
    return 'bg-gradient-to-r from-blue-500/20 to-cyan-600/10 border-blue-500/40 text-blue-400';
  };

  return (
    <div className="flex flex-wrap items-center gap-3 gradient-header rounded-lg p-4 backdrop-blur relative z-30 w-full">
      <div className="flex items-center px-3 border-r border-blue-500/20 mr-2">
         <span className="text-[9px] mono text-white/30 uppercase tracking-widest font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">◆ FILTER_PARAMS:</span>
      </div>

      {/* Sector Dropdown */}
      <div className="relative group z-50">
        <button
          onClick={() => {
            setShowCategoryMenu(!showCategoryMenu);
            setShowSentimentMenu(false);
          }}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-300 ${
            filters.category 
              ? getCategoryBadgeColor() + ' border-2'
              : 'bg-gradient-to-r from-white/8 to-white/5 border-blue-500/20 text-white/60 hover:border-blue-500/40 hover:from-white/12 hover:to-white/8'
          }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
          </svg>
          <span className="text-[11px] mono font-bold uppercase">{filters.category || 'ALL_SECTORS'}</span>
          <svg className={`w-3 h-3 transition-transform ${showCategoryMenu ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
        
        {showCategoryMenu && (
          <div className="absolute top-full left-0 mt-2 w-48 gradient-panel-neutral rounded-lg shadow-2xl z-[100] overflow-hidden border border-slate-500/30 backdrop-blur" style={{ position: 'fixed' }}>
            <div className="p-2 max-h-60 overflow-y-auto custom-scrollbar">
              <button
                onClick={() => {
                  onFilterChange({ category: '' });
                  setShowCategoryMenu(false);
                }}
                className="w-full text-left px-3 py-2 text-[10px] mono text-slate-300 hover:bg-white/10 rounded transition-colors uppercase tracking-widest"
              >
                ALL_SECTORS
              </button>
              {APP_CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => {
                    onFilterChange({ category: cat });
                    setShowCategoryMenu(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-[10px] mono rounded transition-colors uppercase tracking-widest ${
                    filters.category === cat
                      ? 'bg-blue-500/30 text-blue-300 border-l-2 border-blue-500'
                      : 'text-white/60 hover:bg-white/10 hover:text-white/80'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sentiment Dropdown */}
      <div className="relative group z-50">
        <button
          onClick={() => {
            setShowSentimentMenu(!showSentimentMenu);
            setShowCategoryMenu(false);
          }}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-300 ${
            filters.sentiment 
              ? getSentimentBadgeColor(filters.sentiment) + ' border-2'
              : 'bg-gradient-to-r from-white/8 to-white/5 border-slate-500/20 text-white/60 hover:border-slate-500/40 hover:from-white/12 hover:to-white/8'
          }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 19c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM1 5h22M3 8h2m2 0h2m2 0h2m2 0h2m2 0h2M3 13h2m2 0h2m2 0h2m2 0h2m2 0h2" />
          </svg>
          <span className="text-[11px] mono font-bold uppercase">{getSelectedSentimentLabel()}</span>
          <svg className={`w-3 h-3 transition-transform ${showSentimentMenu ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
        
        {showSentimentMenu && (
          <div className="absolute top-full left-0 mt-2 w-56 gradient-panel-neutral rounded-lg shadow-2xl z-[100] overflow-hidden border border-slate-500/30 backdrop-blur" style={{ position: 'fixed' }}>
            <div className="p-2 space-y-1">
              {sentimentOptions.map(option => (
                <button
                  key={option.value}
                  onClick={() => {
                    onFilterChange({ sentiment: option.value });
                    setShowSentimentMenu(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 text-[10px] mono rounded transition-all duration-200 uppercase tracking-widest flex items-center gap-2 ${
                    filters.sentiment === option.value
                      ? getSentimentBadgeColor(option.value) + ' border border-current'
                      : 'text-white/60 hover:bg-white/10 hover:text-white/80 border border-transparent'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${
                    option.value === 'Positive' ? 'bg-emerald-500' :
                    option.value === 'Negative' ? 'bg-rose-500' :
                    option.value === 'Neutral' ? 'bg-slate-500' :
                    'bg-slate-400'
                  }`}></span>
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Date Range */}
      <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-white/8 to-white/5 border border-amber-500/20 rounded-lg hover:border-amber-500/40 hover:from-white/12 hover:to-white/8 transition-all">
        <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <span className="text-[9px] mono text-amber-400/80 font-bold">DATE_REF:</span>
        <input
          type="date"
          className="bg-transparent text-[10px] mono text-white/70 focus:outline-none focus:text-white transition-colors"
          value={filters.dateRange.start}
          onChange={(e) => onFilterChange({ dateRange: { ...filters.dateRange, start: e.target.value } })}
        />
        <span className="text-[9px] mono text-amber-400/60">{'->'}</span>
        <input
          type="date"
          className="bg-transparent text-[10px] mono text-white/70 focus:outline-none focus:text-white transition-colors"
          value={filters.dateRange.end}
          onChange={(e) => onFilterChange({ dateRange: { ...filters.dateRange, end: e.target.value } })}
        />
      </div>

      <button
        onClick={() => onFilterChange({ search: '', category: '', sentiment: '', dateRange: { start: '', end: '' } })}
        className="ml-auto px-4 py-2 text-[10px] mono font-bold text-rose-400/70 hover:text-rose-300 bg-gradient-to-r from-rose-500/15 to-red-600/10 hover:from-rose-500/25 hover:to-red-600/15 border border-rose-500/30 hover:border-rose-500/60 rounded-lg transition-all uppercase tracking-widest shadow-[0_0_12px_rgba(244,63,94,0.0)] hover:shadow-[0_0_12px_rgba(244,63,94,0.15)]"
      >
        ✕ CLR_FILTERS
      </button>
    </div>
  );
};

export default FilterBar;
