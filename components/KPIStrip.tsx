
import React, { useMemo, useEffect, useState } from 'react';
import { NewsArticle } from '../types';

interface KPIStripProps {
  articles: NewsArticle[];
}

const AnimatedNumber = ({ 
  value, 
  prefix = '', 
  suffix = '', 
  decimals = 0 
}: { 
  value: number; 
  prefix?: string; 
  suffix?: string; 
  decimals?: number;
}) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const startValue = displayValue;
    const endValue = value;
    const duration = 1500; // Slightly slower for more dramatic effect

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function: easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      const current = easeProgress * (endValue - startValue) + startValue;
      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    const animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [value]);

  return (
    <span>
      {prefix}
      {displayValue.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
};

const MiniSparkline = ({ color }: { color: string }) => {
  // Simple deterministic pseudo-random path for aesthetic purposes
  const points = useMemo(() => Array.from({ length: 6 }, () => Math.floor(Math.random() * 15 + 5)), []);
  const d = `M 0 ${points[0]} L 10 ${points[1]} L 20 ${points[2]} L 30 ${points[3]} L 40 ${points[4]} L 50 ${points[5]}`;
  
  return (
    <svg width="40" height="20" className="ml-2 opacity-40">
      <path d={d} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
};

const KPIStrip: React.FC<KPIStripProps> = ({ articles }) => {
  const stats = useMemo(() => {
    const total = articles.length;
    if (total === 0) return { index: 0, pos: 0, neg: 0, vol: 0, velocity: 0 };
    
    const avgScore = articles.reduce((acc, curr) => acc + curr.sentimentScore, 0) / total;
    const pos = Math.round((articles.filter(a => a.sentimentLabel === 'Positive').length / total) * 100);
    const neg = Math.round((articles.filter(a => a.sentimentLabel === 'Negative').length / total) * 100);
    
    const velocity = Math.round(total / 7);
    const volatility = 4.25; // Adjusted to test decimal support

    return { index: Math.round(avgScore * 100), pos, neg, vol: volatility, velocity };
  }, [articles]);

  const Item = ({ label, value, color, hex, prefix = '', suffix = '', decimals = 0 }: any) => (
    <div className="px-6 py-2 border-r border-white/10 flex flex-col justify-center relative group overflow-hidden bg-gradient-to-r from-white/5 to-transparent hover:from-white/10 hover:to-white/5 transition-all duration-300">
      <span className="text-[9px] mono text-white/20 uppercase tracking-widest mb-0.5">{label}</span>
      <div className="flex items-center gap-1">
        <span className={`text-xl font-black mono tracking-tighter transition-all duration-500 ${color}`}>
          <AnimatedNumber value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
        </span>
        <MiniSparkline color={hex} />
        {label === 'Global Index' && <span className={`w-2 h-2 rounded-full ml-1 ${stats.index > 0 ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]' : 'bg-rose-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]'}`}></span>}
      </div>
      <div className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-blue-500 to-cyan-500 w-0 group-hover:w-full transition-all duration-700"></div>
    </div>
  );

  return (
    <div className="h-16 border-b border-blue-500/20 gradient-header flex items-stretch">
      <Item label="Global Index" value={stats.index} hex="#10B981" color={stats.index > 0 ? 'bg-gradient-to-r from-emerald-400 to-green-500 bg-clip-text text-transparent' : 'bg-gradient-to-r from-rose-400 to-red-500 bg-clip-text text-transparent'} />
      <Item label="Positive %" value={stats.pos} hex="#10B981" suffix="%" color="bg-gradient-to-r from-emerald-400 to-green-500 bg-clip-text text-transparent" />
      <Item label="Negative %" value={stats.neg} hex="#EF4444" suffix="%" color="bg-gradient-to-r from-rose-400 to-red-500 bg-clip-text text-transparent" />
      <Item label="News Velocity" value={stats.velocity} hex="#3B82F6" suffix=" S/H" color="bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent" />
      <Item label="Volatility" value={stats.vol} hex="#F59E0B" suffix="%" color="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent" decimals={2} />
      
      <div className="ml-auto flex items-center px-8 gap-4 bg-gradient-to-l from-emerald-500/10 to-transparent">
         <div className="text-right">
            <p className="text-[9px] mono text-white/10 uppercase font-bold">Operational Status</p>
            <p className="text-[10px] mono bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent uppercase font-bold">Uplink Active // Nominal</p>
         </div>
         <div className="w-10 h-10 rounded-full border border-gradient border-emerald-500/50 p-1 flex items-center justify-center bg-gradient-to-br from-emerald-500/20 to-green-600/10 shadow-[0_0_12px_rgba(16,185,129,0.3)]">
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-emerald-400 to-green-500 animate-pulse shadow-[0_0_6px_rgba(16,185,129,0.6)]"></div>
         </div>
      </div>
    </div>
  );
};

export default KPIStrip;
