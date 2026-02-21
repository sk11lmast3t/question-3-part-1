
import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell as BarCell } from 'recharts';
import { NewsArticle } from '../types';

interface RiskMapProps {
  articles: NewsArticle[];
}

const COLORS = ['#10B981', '#64748B', '#EF4444']; // Pos, Neu, Neg

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="glass-panel p-3 border border-white/10 rounded shadow-2xl backdrop-blur-xl">
        <p className="text-[10px] mono text-white/50 uppercase mb-1 tracking-widest">{data.name}</p>
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${data.value < 0 ? 'bg-rose-500' : 'bg-emerald-500'}`}></div>
          <p className="text-xs font-black mono text-white">{data.value > 0 ? '+' : ''}{data.value}% Momentum</p>
        </div>
      </div>
    );
  }
  return null;
};

const RiskMap: React.FC<RiskMapProps> = ({ articles }) => {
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

  const heatmapData = useMemo(() => {
    interface CategoryData {
      name: string;
      score: number;
      count: number;
    }
    const categories = articles.reduce((acc, curr) => {
      if (!acc[curr.category]) acc[curr.category] = { name: curr.category, score: 0, count: 0 };
      acc[curr.category].score += curr.sentimentScore;
      acc[curr.category].count += 1;
      return acc;
    }, {} as Record<string, CategoryData>);

    return (Object.values(categories) as CategoryData[]).map(c => ({
      name: c.name,
      value: Math.round((c.score / c.count) * 100)
    })).sort((a, b) => b.value - a.value);
  }, [articles]);

  return (
    <div className="space-y-6">
      <div className="gradient-panel-neutral rounded-xl p-6 relative group overflow-hidden backdrop-blur">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-cyan-500/10 -mr-16 -mt-16 rounded-full blur-3xl transition-all group-hover:opacity-100 opacity-60"></div>
        <h4 className="text-[10px] mono text-white/30 uppercase tracking-[0.2em] mb-6 relative">Sentiment Distribution Ring</h4>
        <div className="h-[200px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie 
                data={sentimentData} 
                innerRadius={65} 
                outerRadius={85} 
                paddingAngle={5} 
                dataKey="value" 
                animationDuration={1500}
                animationEasing="ease-out"
              >
                {sentimentData.map((entry, index) => <Cell key={index} fill={COLORS[index]} stroke={index === 0 ? 'rgba(16, 185, 129, 0.3)' : index === 1 ? 'rgba(100, 116, 139, 0.2)' : 'rgba(239, 68, 68, 0.3)'} strokeWidth={2} />)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
             <span className="text-3xl font-black mono bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent tracking-tighter">{articles.length}</span>
             <span className="text-[8px] mono text-white/20 uppercase">Signals Ingested</span>
          </div>
        </div>
      </div>

      <div className="gradient-panel-negative rounded-xl p-6 relative overflow-hidden backdrop-blur">
        <h4 className="text-[10px] mono text-white/30 uppercase tracking-[0.2em] mb-6">Sector Momentum Analysis</h4>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={heatmapData} layout="vertical">
              <XAxis type="number" hide domain={[-100, 100]} />
              <YAxis dataKey="name" type="category" width={80} tick={{ fill: '#cbd5e1', fontSize: 9, fontWeight: 'bold' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
              <Bar 
                dataKey="value" 
                radius={[0, 4, 4, 0]} 
                barSize={12}
                animationDuration={1000}
                animationEasing="cubic-bezier(0.175, 0.885, 0.32, 1.275)"
              >
                {heatmapData.map((entry, index) => (
                  <BarCell key={index} fill={entry.value < 0 ? '#EF4444' : entry.value > 0 ? '#10B981' : '#64748B'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default RiskMap;
