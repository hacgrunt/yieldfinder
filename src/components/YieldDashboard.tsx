'use client';

import { useState } from 'react';
import { ProcessedYield, CHAIN_INFO } from '@/types/yield';
import { useYields } from '@/hooks/useYields';
import { formatApy, formatTvl, formatChange } from '@/lib/api';
import { YieldCard } from './YieldCard';
import { FilterPanel } from './FilterPanel';
import { StatsBar } from './StatsBar';
import { RiskBadge } from './RiskBadge';

interface YieldDashboardProps {
  initialPools: ProcessedYield[];
}

export function YieldDashboard({ initialPools }: YieldDashboardProps) {
  const { pools, filters, updateFilters, resetFilters, chains, protocols, stats } = useYields(initialPools);
  const [showFilters, setShowFilters] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-950/50 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Stablecoin Yield Finder
              </h1>
              <p className="text-sm text-zinc-500 mt-0.5">
                Find the best risk-adjusted yields across all chains
              </p>
            </div>
            <div className="flex items-center gap-3">
              {/* View toggle */}
              <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white'}`}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white'}`}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              {/* Filter toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${
                  showFilters
                    ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400'
                    : 'bg-zinc-900 border-zinc-700 text-zinc-400 hover:border-zinc-600'
                }`}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Filters
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats */}
        <div className="mb-6">
          <StatsBar {...stats} />
        </div>

        {/* Quick Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-sm text-zinc-500">Quick filters:</span>
          <button
            onClick={() => updateFilters({ minApy: 3, maxApy: 10, maxRiskLevel: 'low', minTvl: 10_000_000 })}
            className="px-3 py-1.5 text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full hover:bg-emerald-500/20 transition-colors"
          >
            🛡️ Safest (3-10% APY, Low Risk)
          </button>
          <button
            onClick={() => updateFilters({ minApy: 5, maxApy: 15, maxRiskLevel: 'medium', minTvl: 5_000_000 })}
            className="px-3 py-1.5 text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-full hover:bg-amber-500/20 transition-colors"
          >
            ⚖️ Balanced (5-15% APY)
          </button>
          <button
            onClick={() => updateFilters({ minApy: 10, maxApy: 50, maxRiskLevel: 'high', minTvl: 1_000_000 })}
            className="px-3 py-1.5 text-xs font-medium bg-orange-500/10 text-orange-400 border border-orange-500/30 rounded-full hover:bg-orange-500/20 transition-colors"
          >
            🔥 Higher Yield (10%+ APY)
          </button>
          <button
            onClick={() => updateFilters({ chains: ['Ethereum'] })}
            className="px-3 py-1.5 text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/30 rounded-full hover:bg-blue-500/20 transition-colors"
          >
            Ξ Ethereum Only
          </button>
          <button
            onClick={() => updateFilters({ minTvl: 100_000_000 })}
            className="px-3 py-1.5 text-xs font-medium bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded-full hover:bg-purple-500/20 transition-colors"
          >
            💎 $100M+ TVL
          </button>
        </div>

        <div className="flex gap-6">
          {/* Filters Sidebar */}
          {showFilters && (
            <div className="w-72 flex-shrink-0">
              <div className="sticky top-24">
                <FilterPanel
                  filters={filters}
                  onUpdate={updateFilters}
                  onReset={resetFilters}
                  chains={chains}
                  protocols={protocols}
                />
              </div>
            </div>
          )}

          {/* Results */}
          <div className="flex-1">
            {pools.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-white mb-2">No pools match your criteria</h3>
                <p className="text-zinc-500 mb-4">Try adjusting your filters to find more opportunities</p>
                <button
                  onClick={resetFilters}
                  className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                {pools.map((pool) => (
                  <YieldCard key={pool.id} pool={pool} />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {pools.map((pool) => (
                  <YieldListItem key={pool.id} pool={pool} />
                ))}
              </div>
            )}

            {/* Load more indicator */}
            {pools.length > 0 && (
              <div className="text-center py-8 text-zinc-500 text-sm">
                Showing {pools.length} pools
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-zinc-500">
              Data provided by <a href="https://defillama.com" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300">DeFiLlama</a>
            </div>
            <div className="text-xs text-zinc-600">
              ⚠️ This is not financial advice. Always DYOR before investing.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// List view item component
function YieldListItem({ pool }: { pool: ProcessedYield }) {
  const chainInfo = CHAIN_INFO[pool.chain] || { name: pool.chain, color: '#888888' };

  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 hover:border-zinc-700 transition-all flex items-center gap-6">
      {/* Chain & Symbol */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: chainInfo.color }} />
          <span className="text-xs text-zinc-500">{chainInfo.name}</span>
        </div>
        <h3 className="text-base font-semibold text-white truncate">{pool.symbol}</h3>
        <p className="text-sm text-zinc-500 truncate">{formatProtocolName(pool.protocol)}</p>
      </div>

      {/* APY */}
      <div className="text-right w-24">
        <div className="text-xl font-bold text-emerald-400">{formatApy(pool.apy)}</div>
        <div className="text-xs text-zinc-500">APY</div>
      </div>

      {/* 30d Avg */}
      <div className="text-right w-20 hidden md:block">
        <div className="text-sm font-medium text-zinc-300">
          {pool.apyMean30d ? formatApy(pool.apyMean30d) : '—'}
        </div>
        <div className="text-xs text-zinc-500">30d Avg</div>
      </div>

      {/* 7d Change */}
      <div className="text-right w-20 hidden lg:block">
        <div className={`text-sm font-medium ${
          pool.apyChange7d === null ? 'text-zinc-500' :
          pool.apyChange7d >= 0 ? 'text-emerald-400' : 'text-red-400'
        }`}>
          {formatChange(pool.apyChange7d)}
        </div>
        <div className="text-xs text-zinc-500">7d Change</div>
      </div>

      {/* TVL */}
      <div className="text-right w-24 hidden sm:block">
        <div className="text-sm font-semibold text-white">{formatTvl(pool.tvl)}</div>
        <div className="text-xs text-zinc-500">TVL</div>
      </div>

      {/* Risk */}
      <div className="w-32">
        <RiskBadge
          riskLevel={pool.riskLevel}
          riskScore={pool.riskScore}
          riskFactors={pool.riskFactors}
        />
      </div>
    </div>
  );
}

function formatProtocolName(protocol: string): string {
  return protocol
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
