'use client';

import { useState, useEffect, useMemo } from 'react';
import { ProcessedYield, FilterState } from '@/types/yield';

const DEFAULT_FILTERS: FilterState = {
  minApy: 3,
  maxApy: 10,
  minTvl: 1_000_000, // $1M minimum TVL for safety
  chains: [],
  protocols: [],
  maxRiskLevel: 'medium',
  searchQuery: '',
  sortBy: 'apy',
  sortDirection: 'desc',
};

export function useYields(initialPools: ProcessedYield[]) {
  const [pools] = useState(initialPools);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  // Get unique values for filter options
  const chains = useMemo(() => {
    const chainSet = new Set(pools.map(p => p.chain));
    return Array.from(chainSet).sort();
  }, [pools]);

  const protocols = useMemo(() => {
    const protocolSet = new Set(pools.map(p => p.protocol));
    return Array.from(protocolSet).sort();
  }, [pools]);

  // Filter and sort pools
  const filteredPools = useMemo(() => {
    const riskLevelOrder = { 'low': 0, 'medium': 1, 'high': 2, 'very-high': 3 };
    const maxRiskValue = riskLevelOrder[filters.maxRiskLevel];

    let result = pools.filter(pool => {
      // APY range
      if (pool.apy < filters.minApy || pool.apy > filters.maxApy) return false;

      // TVL minimum
      if (pool.tvl < filters.minTvl) return false;

      // Risk level
      if (riskLevelOrder[pool.riskLevel] > maxRiskValue) return false;

      // Chains filter
      if (filters.chains.length > 0 && !filters.chains.includes(pool.chain)) return false;

      // Protocols filter
      if (filters.protocols.length > 0 && !filters.protocols.includes(pool.protocol)) return false;

      // Search query
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const searchable = `${pool.symbol} ${pool.protocol} ${pool.chain}`.toLowerCase();
        if (!searchable.includes(query)) return false;
      }

      return true;
    });

    // Sort
    result.sort((a, b) => {
      let comparison = 0;
      switch (filters.sortBy) {
        case 'apy':
          comparison = a.apy - b.apy;
          break;
        case 'tvl':
          comparison = a.tvl - b.tvl;
          break;
        case 'riskScore':
          comparison = a.riskScore - b.riskScore;
          break;
        case 'apyMean30d':
          comparison = (a.apyMean30d || 0) - (b.apyMean30d || 0);
          break;
      }
      return filters.sortDirection === 'desc' ? -comparison : comparison;
    });

    return result;
  }, [pools, filters]);

  // Stats
  const stats = useMemo(() => {
    if (filteredPools.length === 0) {
      return { avgApy: 0, totalTvl: 0, poolCount: 0, avgRisk: 0 };
    }

    const totalTvl = filteredPools.reduce((sum, p) => sum + p.tvl, 0);
    const avgApy = filteredPools.reduce((sum, p) => sum + p.apy, 0) / filteredPools.length;
    const avgRisk = filteredPools.reduce((sum, p) => sum + p.riskScore, 0) / filteredPools.length;

    return {
      avgApy,
      totalTvl,
      poolCount: filteredPools.length,
      avgRisk: Math.round(avgRisk),
    };
  }, [filteredPools]);

  const updateFilters = (updates: Partial<FilterState>) => {
    setFilters(prev => ({ ...prev, ...updates }));
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  return {
    pools: filteredPools,
    allPools: pools,
    filters,
    updateFilters,
    resetFilters,
    chains,
    protocols,
    stats,
  };
}
