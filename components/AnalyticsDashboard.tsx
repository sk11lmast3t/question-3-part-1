
import React, { useMemo } from 'react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  AreaChart, Area
} from 'recharts';
import { NewsArticle } from '../types';

interface AnalyticsDashboardProps {
  articles: NewsArticle[];
}

const COLORS = ['#10b981', '#6366f1', '#f43f5e'];
const CATEGORY_COLORS = ['#6366f1', '#8b5cf6', '#d946ef', '#f43f5e', '#f59e0b', '#10b981'];

const MetricCard = ({ title, value, change, isPositive }: { title: string, value: string | number, change: string, isPositive: boolean }) => (
  <div className="glass-panel p-6 rounded-xl border border-white/5 shadow-sm hover:bg-white/5 transition-all group overflow-hidden relative">
    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-white/5 to-transparent -mr-8 -mt-8"></div>
    <p className="text-[10px] mono font-bold text-white/20 uppercase tracking-widest mb-2 relative z-10">{title}</p>
    <div className="flex items-end justify-between relative z-10">
      <h4 className="text-3xl font-black text-white tracking-tighter mono">{value}</h4>
      <div className={`flex items-center space-x-1 px-2 py-0.5 rounded-lg text-[10px] font-bold mono ${isPositive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
        <span>{isPositive ? '↑' : '↓'}</span>
        <span>{change}</span>
      </div>
    </div>
  </div>
);

const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ articles }) => {
  const stats = useMemo(() => {
    const total = articles.length;
    const pos = articles.filter(a => a.sentimentLabel === 'Positive').length;
    const avgScore = total > 0 ? articles.reduce((acc, curr) => acc + curr.sentimentScore, 0) / total : 0;
    
    return {
      avgSentiment: (avgScore * 100).toFixed(1) + '%',
      positiveRatio: ((pos / total) * 100).toFixed(1) + '%',
      volume: total,
      highImpact: articles.filter(a => Math.abs(a.sentimentScore) > 0.8).length
    };
  }, [articles]);

  const sentimentData = useMemo(() => {
    const counts = articles.reduce((acc, curr) => {
      acc[curr.sentimentLabel] = (acc[curr.sentimentLabel] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return [
      { name: 'Positive', value: counts['Positive'] || 0 },
      { name: 'Neutral', value: counts['Neutral'] || 0 },
      { name: 'Negative', value: counts['Negative'] || 0 }
    ];
  }, [articles]);

  const categoryData = useMemo(() => {
    const counts = articles.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return (Object.entries(counts) as [string, number][])
      .map(([name, value]): { name: string; value: number } => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [articles]);

  const trendData = useMemo(() => {
    const daily = articles.reduce((acc, curr) => {
      const date = new Date(curr.publishedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      if (!acc[date]) acc[date] = { date, score: 0, count: 0 };
      acc[date].score += curr.sentimentScore;
      acc[date].count += 1;
      return acc;
    }, {} as Record<string, { date: string, score: number, count: number }>);

    return (Object.values(daily) as { date: string, score: number, count: number }[])
      .map(d => ({ date: d.date, sentiment: Number((d.score / d.count).toFixed(2)) }))
      .slice(-12);
  }, [articles]);

  return (
    <div className="space-y-8">
      {/* KPI Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard title="Avg Sentiment Index" value={stats.avgSentiment} change="+4.2%" isPositive={true} />
        <MetricCard title="Positive Signal %" value={stats.positiveRatio} change="+1.8%" isPositive={true} />
        <MetricCard title="News Velocity" value={stats.volume} change="-2.1%" isPositive={false} />
        <MetricCard title="High Impact Intel" value={stats.highImpact} change="+12%" isPositive={true} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sentiment Radial */}
        <div className="glass-panel p-8 rounded-xl border border-white/5 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[10px] mono font-bold text-white/30 uppercase tracking-[0.2em]">Sentiment Spectrum</h3>
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"/></svg>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentData}
                  innerRadius={80}
                  outerRadius={105}
                  paddingAngle={8}
                  dataKey="value"
                  animationBegin={200}
                >
                  {sentimentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                  ))}
                </Pie>
                <RechartsTooltip contentStyle={{ background: '#0B0F19', border: '1px solid rgba(255,255,255,0.1)', fontSize: '10px' }} />
                <Legend verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '9px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: 'JetBrains Mono' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Intelligence */}
        <div className="glass-panel p-8 rounded-xl border border-white/5 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[10px] mono font-bold text-white/30 uppercase tracking-[0.2em]">Intelligence by Sector</h3>
            <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z"/></svg>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(255,255,255,0.03)" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 9, fontWeight: 700, fill: '#475569', fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                <RechartsTooltip cursor={{ fill: 'rgba(255,255,255,0.02)' }} contentStyle={{ background: '#0B0F19', border: '1px solid rgba(255,255,255,0.1)', fontSize: '10px' }} />
                <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={12}>
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sentiment Velocity Trend */}
        <div className="glass-panel p-8 rounded-xl border border-white/5 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[10px] mono font-bold text-white/30 uppercase tracking-[0.2em]">Sentiment Velocity Analysis</h3>
             <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1.5">
                <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                <span className="text-[9px] mono font-bold text-white/20 uppercase tracking-widest">Score Vector Drift</span>
              </div>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorSentiment" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="date" tick={{ fontSize: 9, fontWeight: 700, fill: '#475569', fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} dy={10} />
                <YAxis domain={[-1, 1]} tick={{ fontSize: 9, fontWeight: 700, fill: '#475569', fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} dx={-10} />
                <RechartsTooltip contentStyle={{ background: '#0B0F19', border: '1px solid rgba(255,255,255,0.1)', fontSize: '10px' }} />
                <Area 
                  type="monotone" 
                  dataKey="sentiment" 
                  stroke="#3b82f6" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorSentiment)"
                  dot={{ fill: '#3b82f6', r: 3, strokeWidth: 0 }}
                  activeDot={{ r: 6, strokeWidth: 0, fill: '#60a5fa' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
