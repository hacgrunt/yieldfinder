import { DeFiLlamaPool, ProcessedYield, STABLECOINS } from '@/types/yield';
import { processPool } from './risk-scoring';

const DEFILLAMA_YIELDS_API = 'https://yields.llama.fi/pools';

export async function fetchYieldPools(): Promise<ProcessedYield[]> {
  const response = await fetch(DEFILLAMA_YIELDS_API, {
    next: { revalidate: 300 }, // Cache for 5 minutes
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch yield data: ${response.statusText}`);
  }

  const data = await response.json();
  const pools: DeFiLlamaPool[] = data.data;

  // Filter for stablecoin pools and process them
  const stablecoinPools = pools.filter(pool => {
    // Use DeFiLlama's stablecoin flag
    if (pool.stablecoin) return true;

    // Also check symbol for known stablecoins
    const symbol = pool.symbol.toUpperCase();
    return STABLECOINS.some(stable =>
      symbol.includes(stable) ||
      symbol.startsWith(stable) ||
      symbol.endsWith(stable)
    );
  });

  // Process and filter out invalid/outlier pools
  const processedPools = stablecoinPools
    .filter(pool => {
      // Filter out pools with:
      // - No TVL or APY
      // - Marked as outliers
      // - Extremely high APY (likely errors or unsustainable)
      if (!pool.tvlUsd || pool.tvlUsd < 10000) return false; // Min $10K TVL
      if (pool.apy === null || pool.apy === undefined) return false;
      if (pool.apy < 0 || pool.apy > 100) return false; // Reasonable range
      if (pool.outlier) return false;
      return true;
    })
    .map(processPool)
    .sort((a, b) => b.apy - a.apy);

  return processedPools;
}

export async function fetchPoolDetails(poolId: string): Promise<ProcessedYield | null> {
  const pools = await fetchYieldPools();
  return pools.find(p => p.id === poolId) || null;
}

// Get unique chains from pools
export function getUniqueChains(pools: ProcessedYield[]): string[] {
  const chains = new Set(pools.map(p => p.chain));
  return Array.from(chains).sort();
}

// Get unique protocols from pools
export function getUniqueProtocols(pools: ProcessedYield[]): string[] {
  const protocols = new Set(pools.map(p => p.protocol));
  return Array.from(protocols).sort();
}

// Format functions
export function formatApy(apy: number): string {
  return `${apy.toFixed(2)}%`;
}

export function formatTvl(tvl: number): string {
  if (tvl >= 1_000_000_000) return `$${(tvl / 1_000_000_000).toFixed(2)}B`;
  if (tvl >= 1_000_000) return `$${(tvl / 1_000_000).toFixed(2)}M`;
  if (tvl >= 1_000) return `$${(tvl / 1_000).toFixed(0)}K`;
  return `$${tvl.toFixed(0)}`;
}

export function formatChange(change: number | null): string {
  if (change === null) return 'N/A';
  const prefix = change >= 0 ? '+' : '';
  return `${prefix}${change.toFixed(1)}%`;
}
