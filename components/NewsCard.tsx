import React, { useState } from 'react';
import { NewsArticle } from '../types';
import { SENTIMENT_COLORS, SOURCE_DOMAINS } from '../constants';

interface NewsCardProps {
  article: NewsArticle;
  searchTerm?: string;
}

const NewsCard: React.FC<NewsCardProps> = ({ article, searchTerm = '' }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [logoError, setLogoError] = useState(false);
  
  const formattedDate = new Date(article.publishedDate).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const isLongSummary = article.summary.length > 150;
  
  const sourceDomain = SOURCE_DOMAINS[article.source];
  const logoUrl = sourceDomain ? `https://logo.clearbit.com/${sourceDomain}` : null;

  const highlightText = (text: string, highlight: string) => {
    if (!highlight.trim()) return text;
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return (
      <>
        {parts.map((part, i) =>
          part.toLowerCase() === highlight.toLowerCase() ? (
            <mark key={i} className="bg-blue-500/30 text-blue-200 rounded-sm font-semibold p-0">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </>
    );
  };

  return (
    <div className="glass-panel border border-white/5 rounded-2xl p-6 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.4)] hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full relative overflow-hidden bg-[#111827]/50">
      {/* Decorative gradient corner */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/5 to-transparent -mr-12 -mt-12 group-hover:from-blue-500/10 transition-colors"></div>

      <div className="flex justify-between items-start mb-5 relative z-10">
        <div className="flex items-center space-x-2">
           <div className="w-8 h-8 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-blue-400 group-hover:border-blue-500/30 transition-colors overflow-hidden">
            {logoUrl && !logoError ? (
              <img 
                src={logoUrl} 
                alt={article.source} 
                className="w-full h-full object-contain p-1"
                onError={() => setLogoError(true)}
              />
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l4 4v10a2 2 0 01-2 2z" />
              </svg>
            )}
          </div>
          <span className="text-[10px] font-bold text-white/30 px-2.5 py-1 bg-white/5 rounded-full uppercase tracking-widest border border-white/5">
            {article.category}
          </span>
        </div>
        <div className={`text-[10px] font-bold px-3 py-1 rounded-full border transition-all ${SENTIMENT_COLORS[article.sentimentLabel]}`}>
          {article.sentimentLabel.toUpperCase()}
        </div>
      </div>
      
      <h3 className="text-[17px] font-bold text-white/90 mb-3 leading-snug group-hover:text-blue-400 transition-colors relative z-10">
        {highlightText(article.title, searchTerm)}
      </h3>
      
      <div className="flex flex-col mb-6 relative z-10">
        <p className={`text-[13px] text-slate-400 leading-relaxed transition-all duration-500 ${isExpanded ? '' : 'line-clamp-3'}`}>
          {highlightText(article.summary, searchTerm)}
        </p>
        
        {isLongSummary && (
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-[11px] font-bold text-blue-500 mt-2.5 hover:text-blue-300 flex items-center self-start transition-colors uppercase tracking-wider mono"
          >
            {/* Fix: Use string literals to prevent JSX from misinterpreting '<<' as a tag start */}
            {isExpanded ? '<< COLLAPSE_SUMMARY' : '>> EXPAND_DETAIL'}
          </button>
        )}
      </div>

      <div className="pt-5 border-t border-white/5 flex items-center justify-between mt-auto relative z-10">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-black/40 border border-white/10 flex items-center justify-center text-[10px] font-black text-white/20 overflow-hidden shadow-sm">
            {logoUrl && !logoError ? (
              <img 
                src={logoUrl} 
                alt={article.source} 
                className="w-full h-full object-contain p-1 bg-white grayscale"
                onError={() => setLogoError(true)}
              />
            ) : (
              article.source.charAt(0)
            )}
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-white/70">{article.source}</span>
            <span className="text-[10px] text-white/20 font-mono uppercase tracking-tighter">{formattedDate}</span>
          </div>
        </div>
        
        <a
          href={article.articleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center px-4 py-2 bg-white/5 text-blue-400 rounded-xl text-xs font-bold hover:bg-blue-600 hover:text-white transition-all border border-white/5 hover:border-blue-600 shadow-sm mono uppercase tracking-widest"
        >
          <span>Intel Source</span>
          <svg className="w-3.5 h-3.5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default NewsCard;