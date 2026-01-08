'use client';

import { formatTvl, formatApy } from '@/lib/api';

interface StatsBarProps {
  avgApy: number;
  totalTvl: number;
  poolCount: number;
  avgRisk: number;
}

export function StatsBar({ avgApy, totalTvl, poolCount, avgRisk }: StatsBarProps) {
  const getRiskColor = (risk: number) => {
    if (risk <= 30) return 'text-emerald-400';
    if (risk <= 50) return 'text-amber-400';
    if (risk <= 70) return 'text-orange-400';
    return 'text-red-400';
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4">
        <div className="text-xs text-zinc-500 mb-1">Matching Pools</div>
        <div className="text-2xl font-bold text-white">{poolCount}</div>
      </div>

      <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4">
        <div className="text-xs text-zinc-500 mb-1">Average APY</div>
        <div className="text-2xl font-bold text-emerald-400">{formatApy(avgApy)}</div>
      </div>

      <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4">
        <div className="text-xs text-zinc-500 mb-1">Combined TVL</div>
        <div className="text-2xl font-bold text-white">{formatTvl(totalTvl)}</div>
      </div>

      <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4">
        <div className="text-xs text-zinc-500 mb-1">Avg Risk Score</div>
        <div className={`text-2xl font-bold ${getRiskColor(avgRisk)}`}>{avgRisk}/100</div>
      </div>
    </div>
  );
}
