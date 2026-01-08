'use client';

import { ProcessedYield, CHAIN_INFO } from '@/types/yield';
import { formatApy, formatTvl, formatChange } from '@/lib/api';
import { RiskBadge, RiskScoreBar } from './RiskBadge';

interface YieldCardProps {
  pool: ProcessedYield;
}

export function YieldCard({ pool }: YieldCardProps) {
  const chainInfo = CHAIN_INFO[pool.chain] || { name: pool.chain, color: '#888888' };

  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition-all hover:shadow-lg hover:shadow-black/20">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: chainInfo.color }}
            />
            <span className="text-xs text-zinc-500">{chainInfo.name}</span>
          </div>
          <h3 className="text-lg font-semibold text-white truncate" title={pool.symbol}>
            {pool.symbol}
          </h3>
          <p className="text-sm text-zinc-400">{formatProtocolName(pool.protocol)}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-emerald-400">{formatApy(pool.apy)}</div>
          <div className="text-xs text-zinc-500">APY</div>
        </div>
      </div>

      {/* APY Breakdown */}
      <div className="grid grid-cols-2 gap-3 mb-4 p-3 bg-zinc-800/50 rounded-lg">
        <div>
          <div className="text-xs text-zinc-500 mb-0.5">Base APY</div>
          <div className="text-sm font-medium text-zinc-300">{formatApy(pool.apyBase)}</div>
        </div>
        <div>
          <div className="text-xs text-zinc-500 mb-0.5">Reward APY</div>
          <div className="text-sm font-medium text-zinc-300">
            {pool.apyReward > 0 ? formatApy(pool.apyReward) : '—'}
          </div>
        </div>
        <div>
          <div className="text-xs text-zinc-500 mb-0.5">30d Avg</div>
          <div className="text-sm font-medium text-zinc-300">
            {pool.apyMean30d ? formatApy(pool.apyMean30d) : '—'}
          </div>
        </div>
        <div>
          <div className="text-xs text-zinc-500 mb-0.5">7d Change</div>
          <div className={`text-sm font-medium ${
            pool.apyChange7d === null ? 'text-zinc-500' :
            pool.apyChange7d >= 0 ? 'text-emerald-400' : 'text-red-400'
          }`}>
            {formatChange(pool.apyChange7d)}
          </div>
        </div>
      </div>

      {/* TVL */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-xs text-zinc-500 mb-0.5">Total Value Locked</div>
          <div className="text-lg font-semibold text-white">{formatTvl(pool.tvl)}</div>
        </div>
        {pool.predictions && (
          <div className="text-right">
            <div className="text-xs text-zinc-500 mb-0.5">Prediction</div>
            <div className={`text-sm font-medium ${
              pool.predictions.predictedClass === 'Up' ? 'text-emerald-400' :
              pool.predictions.predictedClass === 'Down' ? 'text-red-400' : 'text-zinc-400'
            }`}>
              {pool.predictions.predictedClass === 'Up' ? '📈' : pool.predictions.predictedClass === 'Down' ? '📉' : '➡️'}
              {' '}{pool.predictions.predictedClass}
            </div>
          </div>
        )}
      </div>

      {/* Risk Section */}
      <div className="border-t border-zinc-800 pt-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-zinc-500">Risk Assessment</span>
          <RiskBadge
            riskLevel={pool.riskLevel}
            riskScore={pool.riskScore}
            riskFactors={pool.riskFactors}
          />
        </div>
        <RiskScoreBar score={pool.riskScore} />
      </div>

      {/* Pool Meta */}
      {pool.poolMeta && (
        <div className="mt-3 text-xs text-zinc-500 truncate" title={pool.poolMeta}>
          ℹ️ {pool.poolMeta}
        </div>
      )}
    </div>
  );
}

function formatProtocolName(protocol: string): string {
  return protocol
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function YieldCardSkeleton() {
  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 animate-pulse">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="h-4 w-20 bg-zinc-800 rounded mb-2" />
          <div className="h-6 w-32 bg-zinc-800 rounded mb-1" />
          <div className="h-4 w-24 bg-zinc-800 rounded" />
        </div>
        <div className="text-right">
          <div className="h-8 w-20 bg-zinc-800 rounded mb-1" />
          <div className="h-3 w-12 bg-zinc-800 rounded" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-4 p-3 bg-zinc-800/30 rounded-lg">
        {[...Array(4)].map((_, i) => (
          <div key={i}>
            <div className="h-3 w-16 bg-zinc-700 rounded mb-1" />
            <div className="h-4 w-12 bg-zinc-700 rounded" />
          </div>
        ))}
      </div>
      <div className="h-6 w-24 bg-zinc-800 rounded mb-4" />
      <div className="border-t border-zinc-800 pt-4">
        <div className="h-4 w-full bg-zinc-800 rounded" />
      </div>
    </div>
  );
}
