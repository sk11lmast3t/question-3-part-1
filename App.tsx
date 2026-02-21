
import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import KPIStrip from './components/KPIStrip';
import IntelligenceBlock from './components/IntelligenceBlock';
import RiskMap from './components/RiskMap';
import FilterBar from './components/FilterBar';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { NewsArticle, FilterState, DashboardView } from './types';
import { fetchNewsData } from './services/googleSheetsService';

const SkeletonLoader = () => (
  <div className="space-y-4">
    {[1, 2, 3, 4].map((i) => (
      <div key={i} className="glass-panel rounded-xl p-4 h-32 flex gap-4">
        <div className="w-[100px] border-r border-white/5 flex flex-col items-center justify-between">
          <div className="w-12 h-12 skeleton rounded-lg"></div>
          <div className="w-12 h-4 skeleton"></div>
        </div>
        <div className="flex-1 space-y-3">
          <div className="flex justify-between">
            <div className="w-1/4 h-3 skeleton"></div>
            <div className="w-1/6 h-3 skeleton"></div>
          </div>
          <div className="w-3/4 h-5 skeleton"></div>
          <div className="w-full h-8 skeleton"></div>
        </div>
      </div>
    ))}
  </div>
);

const App: React.FC = () => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState<DashboardView>(DashboardView.OVERVIEW);
  const [filters, setFilters] = useState<FilterState>({
    search: '', category: '', sentiment: '', dateRange: { start: '', end: '' }
  });

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const data = await fetchNewsData();
      setArticles(data);
      // Extra delay for aesthetic skeleton demo
      setTimeout(() => setLoading(false), 1200);
    };
    loadData();
  }, []);

  const handleFilterChange = (updates: Partial<FilterState>) => {
    setFilters(prev => ({ ...prev, ...updates }));
  };

  const filteredArticles = useMemo(() => {
    return articles.filter(article => {
      const matchesSearch = filters.search === '' || 
        article.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        article.summary.toLowerCase().includes(filters.search.toLowerCase());
      const matchesCategory = filters.category === '' || article.category === filters.category;
      const matchesSentiment = filters.sentiment === '' || article.sentimentLabel === filters.sentiment;
      const articleDate = new Date(article.publishedDate);
      const matchesStartDate = filters.dateRange.start === '' || articleDate >= new Date(filters.dateRange.start);
      const matchesEndDate = filters.dateRange.end === '' || articleDate <= new Date(filters.dateRange.end);
      return matchesSearch && matchesCategory && matchesSentiment && matchesStartDate && matchesEndDate;
    });
  }, [articles, filters]);

  const trendData = useMemo(() => {
    interface DailyData {
      date: string;
      score: number;
      count: number;
    }
    const daily = articles.reduce((acc, curr) => {
      const date = new Date(curr.publishedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      if (!acc[date]) acc[date] = { date, score: 0, count: 0 };
      acc[date].score += curr.sentimentScore;
      acc[date].count += 1;
      return acc;
    }, {} as Record<string, DailyData>);
    
    return (Object.values(daily) as DailyData[]).map(d => ({ date: d.date, value: Math.round((d.score / d.count) * 100) }));
  }, [articles]);

  const renderContent = () => {
    switch (currentView) {
      case DashboardView.OVERVIEW:
        return (
          <div className="flex-1 overflow-hidden grid grid-cols-12 gap-0 animate-in fade-in duration-700">
            <div className="col-span-12 lg:col-span-8 flex flex-col h-full bg-gradient-to-b from-black/20 to-transparent">
              <div className="flex justify-between items-center px-6 pt-6 pb-2 shrink-0">
                <div className="flex flex-col">
                  <h2 className="text-white text-xl font-black mono tracking-tight">Intelligence Signal Feed</h2>
                  <p className="text-[10px] mono text-white/20 uppercase tracking-widest mt-1">Ingesting real-time global news vectors</p>
                </div>
                <div className="flex gap-2">
                   <div className="px-3 py-1 bg-white/5 rounded border border-white/5 mono text-[10px]">AUTO_SCAN: ON</div>
                   <div className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded border border-blue-500/20 mono text-[10px]">SYNC_OK</div>
                </div>
              </div>

              <div className="px-6 py-4 shrink-0 border-b-2 border-blue-500/40 mb-2 bg-gradient-to-r from-blue-500/10 to-cyan-500/5">
                <FilterBar filters={filters} onFilterChange={handleFilterChange} />
              </div>

              <div className="flex-1 overflow-y-auto scroll-smooth pr-2 custom-scrollbar px-6">
                {loading ? (
                  <SkeletonLoader />
                ) : filteredArticles.length > 0 ? (
                  filteredArticles.map(article => (
                    <IntelligenceBlock key={article.id} article={article} />
                  ))
                ) : (
                  <div className="h-full flex items-center justify-center">
                     <p className="mono text-[10px] text-white/10 uppercase tracking-[0.3em]">No valid signals identified in this sector</p>
                  </div>
                )}
              </div>
            </div>

            <div className="col-span-12 lg:col-span-4 p-6 border-l border-blue-500/20 bg-black/30 overflow-y-auto scroll-smooth custom-scrollbar">
              <RiskMap articles={filteredArticles} />
              
              <div className="mt-6 glass-panel p-6 rounded-xl border border-white/5">
                <h4 className="text-[10px] mono text-white/30 uppercase tracking-[0.2em] mb-8">Temporal Vector Drift</h4>
                <div className="h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trendData}>
                      <defs>
                        <linearGradient id="driftColor" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                      <XAxis dataKey="date" hide />
                      <YAxis hide domain={[-100, 100]} />
                      <Tooltip contentStyle={{ background: '#0B0F19', border: 'none', fontSize: '9px', borderRadius: '8px' }} />
                      <Area 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#3B82F6" 
                        strokeWidth={2} 
                        fillOpacity={1} 
                        fill="url(#driftColor)" 
                        dot={false}
                        animationDuration={1500}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        );

      case DashboardView.NEWS_FEED:
        return (
          <div className="flex-1 flex flex-col h-full overflow-hidden animate-in fade-in duration-500">
            <div className="px-6 pt-6 pb-2 shrink-0">
              <h2 className="text-white text-xl font-black mono tracking-tight uppercase mb-4">Expanded Intel Feed</h2>
            </div>
            <div className="px-6 py-4 shrink-0 border-b-2 border-blue-500/40 mb-2 bg-gradient-to-r from-blue-500/10 to-cyan-500/5">
              <FilterBar filters={filters} onFilterChange={handleFilterChange} />
            </div>
            <div className="flex-1 overflow-y-auto scroll-smooth pr-2 custom-scrollbar max-w-5xl mx-auto w-full px-6">
              {loading ? <SkeletonLoader /> : filteredArticles.map(article => (
                <IntelligenceBlock key={article.id} article={article} />
              ))}
            </div>
          </div>
        );

      case DashboardView.ANALYTICS:
        return (
          <div className="flex-1 overflow-y-auto scroll-smooth custom-scrollbar animate-in slide-in-from-bottom-4 duration-500 p-6">
            <h2 className="text-white text-xl font-black mono tracking-tight uppercase mb-8">Strategic Sentiment Analytics</h2>
            <AnalyticsDashboard articles={filteredArticles} />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-[#0B0F19] overflow-hidden text-slate-400">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-1 flex flex-col min-w-0 relative h-full">
        <Header 
          searchTerm={filters.search} 
          onSearchChange={(val) => handleFilterChange({ search: val })} 
          articleCount={filteredArticles.length}
        />
        <KPIStrip articles={articles} />
        
        {renderContent()}

        {/* Tactical Footer Overlay */}
        <div className="h-8 border-t border-white/5 glass-panel flex items-center px-6 justify-between pointer-events-none shrink-0">
           <div className="flex items-center gap-4">
              <span className="text-[8px] mono text-white/20 uppercase tracking-widest">Sys_Ver: 4.2.0-Stable</span>
              <span className="text-[8px] mono text-white/20 uppercase tracking-widest">Sector: Global_Intelligence</span>
           </div>
           <div className="flex items-center gap-4">
              <span className="text-[8px] mono text-blue-500/60 uppercase tracking-widest animate-pulse">Monitoring Active...</span>
              <span className="text-[8px] mono text-white/20 uppercase tracking-widest">{new Date().toISOString()}</span>
           </div>
        </div>
      </main>
    </div>
  );
};

export default App;
