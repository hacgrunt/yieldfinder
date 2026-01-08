'use client';

import { FilterState } from '@/types/yield';

interface FilterPanelProps {
  filters: FilterState;
  onUpdate: (updates: Partial<FilterState>) => void;
  onReset: () => void;
  chains: string[];
  protocols: string[];
}

export function FilterPanel({ filters, onUpdate, onReset, chains, protocols }: FilterPanelProps) {
  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-white">Filters</h2>
        <button
          onClick={onReset}
          className="text-xs text-zinc-400 hover:text-white transition-colors"
        >
          Reset all
        </button>
      </div>

      <div className="space-y-6">
        {/* Search */}
        <div>
          <label className="block text-sm font-medium text-zinc-400 mb-2">Search</label>
          <input
            type="text"
            placeholder="Search pools, protocols..."
            value={filters.searchQuery}
            onChange={(e) => onUpdate({ searchQuery: e.target.value })}
            className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>

        {/* APY Range */}
        <div>
          <label className="block text-sm font-medium text-zinc-400 mb-2">
            APY Range: {filters.minApy}% - {filters.maxApy}%
          </label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min="0"
              max="20"
              step="0.5"
              value={filters.minApy}
              onChange={(e) => onUpdate({ minApy: parseFloat(e.target.value) })}
              className="flex-1 accent-emerald-500"
            />
            <span className="text-xs text-zinc-500 w-8">{filters.minApy}%</span>
          </div>
          <div className="flex items-center gap-3 mt-2">
            <input
              type="range"
              min="1"
              max="50"
              step="0.5"
              value={filters.maxApy}
              onChange={(e) => onUpdate({ maxApy: parseFloat(e.target.value) })}
              className="flex-1 accent-emerald-500"
            />
            <span className="text-xs text-zinc-500 w-8">{filters.maxApy}%</span>
          </div>
        </div>

        {/* Min TVL */}
        <div>
          <label className="block text-sm font-medium text-zinc-400 mb-2">Minimum TVL</label>
          <select
            value={filters.minTvl}
            onChange={(e) => onUpdate({ minTvl: parseInt(e.target.value) })}
            className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 transition-colors"
          >
            <option value="100000">$100K+</option>
            <option value="500000">$500K+</option>
            <option value="1000000">$1M+</option>
            <option value="5000000">$5M+</option>
            <option value="10000000">$10M+</option>
            <option value="50000000">$50M+</option>
            <option value="100000000">$100M+</option>
          </select>
        </div>

        {/* Max Risk Level */}
        <div>
          <label className="block text-sm font-medium text-zinc-400 mb-2">Maximum Risk Level</label>
          <div className="grid grid-cols-2 gap-2">
            {(['low', 'medium', 'high', 'very-high'] as const).map((level) => (
              <button
                key={level}
                onClick={() => onUpdate({ maxRiskLevel: level })}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  filters.maxRiskLevel === level
                    ? level === 'low' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'
                    : level === 'medium' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/50'
                    : level === 'high' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/50'
                    : 'bg-red-500/20 text-red-400 border border-red-500/50'
                    : 'bg-zinc-800 text-zinc-400 border border-zinc-700 hover:border-zinc-600'
                }`}
              >
                {level === 'very-high' ? 'Very High' : level.charAt(0).toUpperCase() + level.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Sort By */}
        <div>
          <label className="block text-sm font-medium text-zinc-400 mb-2">Sort By</label>
          <div className="flex gap-2">
            <select
              value={filters.sortBy}
              onChange={(e) => onUpdate({ sortBy: e.target.value as FilterState['sortBy'] })}
              className="flex-1 px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 transition-colors"
            >
              <option value="apy">APY</option>
              <option value="tvl">TVL</option>
              <option value="riskScore">Risk Score</option>
              <option value="apyMean30d">30d Avg APY</option>
            </select>
            <button
              onClick={() => onUpdate({ sortDirection: filters.sortDirection === 'desc' ? 'asc' : 'desc' })}
              className="px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white hover:border-zinc-600 transition-colors"
            >
              {filters.sortDirection === 'desc' ? '↓' : '↑'}
            </button>
          </div>
        </div>

        {/* Chain Filter */}
        <div>
          <label className="block text-sm font-medium text-zinc-400 mb-2">
            Chains {filters.chains.length > 0 && `(${filters.chains.length})`}
          </label>
          <div className="max-h-40 overflow-y-auto space-y-1 pr-2 custom-scrollbar">
            {chains.map((chain) => (
              <label key={chain} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.chains.length === 0 || filters.chains.includes(chain)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      if (filters.chains.length === 0) {
                        onUpdate({ chains: [chain] });
                      } else {
                        onUpdate({ chains: [...filters.chains, chain] });
                      }
                    } else {
                      const newChains = filters.chains.filter(c => c !== chain);
                      onUpdate({ chains: newChains });
                    }
                  }}
                  className="w-4 h-4 rounded border-zinc-600 bg-zinc-800 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-0"
                />
                <span className="text-sm text-zinc-400 group-hover:text-white transition-colors">{chain}</span>
              </label>
            ))}
          </div>
          {filters.chains.length > 0 && (
            <button
              onClick={() => onUpdate({ chains: [] })}
              className="mt-2 text-xs text-emerald-400 hover:text-emerald-300"
            >
              Select all chains
            </button>
          )}
        </div>

        {/* Protocol Filter */}
        <div>
          <label className="block text-sm font-medium text-zinc-400 mb-2">
            Protocols {filters.protocols.length > 0 && `(${filters.protocols.length})`}
          </label>
          <div className="max-h-40 overflow-y-auto space-y-1 pr-2 custom-scrollbar">
            {protocols.slice(0, 50).map((protocol) => (
              <label key={protocol} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.protocols.length === 0 || filters.protocols.includes(protocol)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      if (filters.protocols.length === 0) {
                        onUpdate({ protocols: [protocol] });
                      } else {
                        onUpdate({ protocols: [...filters.protocols, protocol] });
                      }
                    } else {
                      const newProtocols = filters.protocols.filter(p => p !== protocol);
                      onUpdate({ protocols: newProtocols });
                    }
                  }}
                  className="w-4 h-4 rounded border-zinc-600 bg-zinc-800 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-0"
                />
                <span className="text-sm text-zinc-400 group-hover:text-white transition-colors truncate">
                  {formatProtocolName(protocol)}
                </span>
              </label>
            ))}
          </div>
          {filters.protocols.length > 0 && (
            <button
              onClick={() => onUpdate({ protocols: [] })}
              className="mt-2 text-xs text-emerald-400 hover:text-emerald-300"
            >
              Select all protocols
            </button>
          )}
        </div>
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
