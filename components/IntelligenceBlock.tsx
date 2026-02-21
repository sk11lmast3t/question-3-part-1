
import React, { useState } from 'react';
import { NewsArticle } from '../types';
import { SENTIMENT_THEME, SOURCE_DOMAINS } from '../constants';

interface IntelligenceBlockProps {
  article: NewsArticle;
  searchTerm?: string;
}

const IntelligenceBlock: React.FC<IntelligenceBlockProps> = ({ article, searchTerm = '' }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [logoError, setLogoError] = useState(false);
  
  const theme = SENTIMENT_THEME[article.sentimentLabel];
  const sourceDomain = SOURCE_DOMAINS[article.source];
  const logoUrl = sourceDomain ? `https://logo.clearbit.com/${sourceDomain}` : null;
  
  const trustScore = sourceDomain ? 94 : 78;
  const strength = Math.round(Math.abs(article.sentimentScore) * 100);
  const isHighRisk = article.sentimentLabel === 'Negative' && Math.abs(article.sentimentScore) > 0.5;

  return (
    <div 
      className={`glass-panel rounded-xl overflow-hidden mb-4 relative hover:-translate-y-1 hover:shadow-2xl group transition-all duration-300 ${
        article.sentimentLabel === 'Positive' ? 'gradient-panel-positive' :
        article.sentimentLabel === 'Negative' ? 'gradient-panel-negative' : 
        'gradient-panel-neutral'
      } ${
        article.sentimentLabel === 'Negative' ? 'animate-glow-negative' : 
        article.sentimentLabel === 'Positive' ? 'animate-glow-positive' :
        'animate-glow-neutral'
      }`}
    >
      {/* Severity Beam */}
      <div className={`severity-beam ${
        article.sentimentLabel === 'Positive' ? 'bg-gradient-to-b from-emerald-500 to-emerald-600 shadow-[0_0_15px_rgba(16,185,129,0.6)]' : 
        article.sentimentLabel === 'Negative' ? 'bg-gradient-to-b from-rose-500 to-rose-600 shadow-[0_0_20px_rgba(239,68,68,0.6)]' : 
        'bg-gradient-to-b from-slate-400 to-slate-500 shadow-[0_0_10px_rgba(148,163,184,0.4)]'
      }`} style={{ width: isHighRisk ? '6px' : '4px' }}></div>

      <div className="p-4 flex flex-col sm:flex-row gap-4 pl-6">
        {/* Left: Metadata Column */}
        <div className="flex flex-col items-center justify-between border-r border-white/10 pr-4 min-w-[100px]">
          <div className={`w-12 h-12 rounded-lg p-2 flex items-center justify-center relative backdrop-blur ${
            article.sentimentLabel === 'Positive' ? 'bg-gradient-to-br from-emerald-500/20 to-green-600/10 border border-emerald-500/40' :
            article.sentimentLabel === 'Negative' ? 'bg-gradient-to-br from-rose-500/20 to-red-600/10 border border-rose-500/40' :
            'bg-gradient-to-br from-slate-500/15 to-slate-600/10 border border-slate-500/30'
          }`}>
            {logoUrl && !logoError ? (
              <img src={logoUrl} alt="" className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500" onError={() => setLogoError(true)} />
            ) : (
              <span className="text-white/40 font-black">{article.source.charAt(0)}</span>
            )}
            <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-[#0B0F19] transition-transform duration-300 group-hover:scale-125 ${article.sentimentLabel === 'Positive' ? 'bg-emerald-500' : article.sentimentLabel === 'Negative' ? 'bg-rose-500' : 'bg-slate-500'}`}></div>
          </div>
          <div className="text-center mt-2">
            <p className="text-[10px] mono text-white/30 uppercase tracking-tighter">Trust Score</p>
            <p className="text-xs font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mono">{trustScore}%</p>
          </div>
        </div>

        {/* Right: Content Column */}
        <div className="flex-1">
          <div className="flex justify-between items-start mb-1">
            <span className={`text-[10px] mono font-bold uppercase tracking-widest transition-colors duration-300 ${
              article.sentimentLabel === 'Positive' ? 'text-emerald-400' :
              article.sentimentLabel === 'Negative' ? 'text-rose-400' :
              'text-slate-400'
            }`}>
              [{article.category}] // {article.sentimentLabel} Signal
            </span>
            <span className="text-[10px] mono text-white/30">
              {new Date(article.publishedDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })} Zulu
            </span>
          </div>

          <h3 className="text-sm font-bold text-white/90 leading-tight mb-2 group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
            {article.title}
          </h3>

          <div className="flex items-center gap-3 mb-3">
             <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/10">
                <div 
                  className={`h-full transition-all duration-1000 ease-out ${
                    article.sentimentLabel === 'Positive' ? 'bg-gradient-to-r from-emerald-500 to-green-400' : 
                    article.sentimentLabel === 'Negative' ? 'bg-gradient-to-r from-rose-500 to-red-400' : 
                    'bg-gradient-to-r from-slate-500 to-slate-400'
                  }`} 
                  style={{ width: `${strength}%` }}
                ></div>
             </div>
             <span className="text-[10px] mono text-white/40">{strength}% Magnitude</span>
          </div>

          <p className={`text-xs text-slate-400 leading-relaxed transition-all duration-300 ${isExpanded ? '' : 'line-clamp-2'}`}>
            {article.summary}
          </p>

          <div className="mt-4 flex items-center justify-between">
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-[10px] mono font-bold bg-gradient-to-r from-blue-500/30 to-cyan-500/20 text-blue-300 hover:text-blue-200 hover:from-blue-500/50 hover:to-cyan-500/40 uppercase tracking-widest flex items-center gap-1 transition-all px-2 py-1 rounded border border-blue-500/30 hover:border-blue-400/50"
            >
              {isExpanded ? '<< CLS_INTEL' : '>> EXP_INTEL'}
            </button>
            <a href={article.articleUrl} target="_blank" rel="noopener" className="p-1.5 rounded bg-gradient-to-br from-blue-600/20 to-cyan-600/10 hover:from-blue-600/40 hover:to-cyan-600/30 text-blue-300 hover:text-cyan-200 transition-all border border-blue-500/30 hover:border-blue-400/60 hover:shadow-[0_0_12px_rgba(59,130,246,0.3)]">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            </a>
          </div>
        </div>
      </div>
      
      {/* Expandable Drawer with smooth transition */}
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className={`border-t backdrop-blur p-4 ${
          article.sentimentLabel === 'Positive' ? 'bg-gradient-to-b from-emerald-500/10 to-transparent border-emerald-500/20' :
          article.sentimentLabel === 'Negative' ? 'bg-gradient-to-b from-rose-500/10 to-transparent border-rose-500/20' :
          'bg-gradient-to-b from-slate-500/10 to-transparent border-slate-500/20'
        }`}>
          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-1">
                <p className="text-[9px] mono text-white/20 uppercase tracking-widest">Temporal Vector</p>
                <p className="text-[11px] text-white/60">{new Date(article.publishedDate).toLocaleString()}</p>
             </div>
             <div className="space-y-1">
                <p className="text-[9px] mono text-white/20 uppercase tracking-widest">Source Entity</p>
                <p className="text-[11px] text-white/60">{article.source}</p>
             </div>
          </div>
          <div className={`mt-4 p-3 rounded backdrop-blur transition-all duration-500 border ${
            article.sentimentLabel === 'Positive' ? 'bg-emerald-500/10 border-emerald-500/20' :
            article.sentimentLabel === 'Negative' ? 'bg-rose-500/10 border-rose-500/20' :
            'bg-blue-500/10 border-blue-500/20'
          }`}>
             <p className={`text-[10px] mono mb-1 tracking-widest uppercase font-bold ${
              article.sentimentLabel === 'Positive' ? 'text-emerald-400' :
              article.sentimentLabel === 'Negative' ? 'text-rose-400' :
              'text-blue-400'
             }`}>Analyst Guidance</p>
             <p className="text-[11px] text-slate-400 italic">"The reported {article.category.toLowerCase()} development suggests a {article.sentimentLabel.toLowerCase()} shift in sector trajectory. High priority monitoring recommended for persistent {article.sentimentLabel.toLowerCase()} signals."</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntelligenceBlock;
