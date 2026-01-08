// DeFiLlama API response types
export interface DeFiLlamaPool {
  chain: string;
  project: string;
  symbol: string;
  tvlUsd: number;
  apyBase: number | null;
  apyReward: number | null;
  apy: number;
  rewardTokens: string[] | null;
  pool: string;
  apyPct1D: number | null;
  apyPct7D: number | null;
  apyPct30D: number | null;
  stablecoin: boolean;
  ilRisk: string;
  exposure: string;
  predictions: {
    predictedClass: string;
    predictedProbability: number;
    binnedConfidence: number;
  } | null;
  poolMeta: string | null;
  mu: number | null;
  sigma: number | null;
  count: number | null;
  outlier: boolean;
  underlyingTokens: string[] | null;
  il7d: number | null;
  apyBase7d: number | null;
  apyMean30d: number | null;
  volumeUsd1d: number | null;
  volumeUsd7d: number | null;
  apyBaseInception: number | null;
}

export interface ProcessedYield {
  id: string;
  chain: string;
  protocol: string;
  symbol: string;
  tvl: number;
  apy: number;
  apyBase: number;
  apyReward: number;
  apyMean30d: number | null;
  apyChange7d: number | null;
  riskScore: number;
  riskLevel: 'low' | 'medium' | 'high' | 'very-high';
  riskFactors: RiskFactor[];
  stablecoin: boolean;
  poolMeta: string | null;
  predictions: {
    predictedClass: string;
    predictedProbability: number;
  } | null;
}

export interface RiskFactor {
  name: string;
  score: number;
  weight: number;
  description: string;
  severity: 'low' | 'medium' | 'high';
}

export interface FilterState {
  minApy: number;
  maxApy: number;
  minTvl: number;
  chains: string[];
  protocols: string[];
  maxRiskLevel: 'low' | 'medium' | 'high' | 'very-high';
  searchQuery: string;
  sortBy: 'apy' | 'tvl' | 'riskScore' | 'apyMean30d';
  sortDirection: 'asc' | 'desc';
}

export interface ChainInfo {
  name: string;
  color: string;
  icon?: string;
}

export const CHAIN_INFO: Record<string, ChainInfo> = {
  Ethereum: { name: 'Ethereum', color: '#627EEA' },
  Arbitrum: { name: 'Arbitrum', color: '#28A0F0' },
  Optimism: { name: 'Optimism', color: '#FF0420' },
  Base: { name: 'Base', color: '#0052FF' },
  Polygon: { name: 'Polygon', color: '#8247E5' },
  BSC: { name: 'BNB Chain', color: '#F3BA2F' },
  Avalanche: { name: 'Avalanche', color: '#E84142' },
  Solana: { name: 'Solana', color: '#9945FF' },
  Fantom: { name: 'Fantom', color: '#1969FF' },
  Gnosis: { name: 'Gnosis', color: '#04795B' },
  Celo: { name: 'Celo', color: '#35D07F' },
  Moonbeam: { name: 'Moonbeam', color: '#53CBC9' },
  Cronos: { name: 'Cronos', color: '#002D74' },
  Aurora: { name: 'Aurora', color: '#70D44B' },
  zkSync: { name: 'zkSync Era', color: '#8C8DFC' },
  Linea: { name: 'Linea', color: '#61DFFF' },
  Scroll: { name: 'Scroll', color: '#FFEEDA' },
  Mantle: { name: 'Mantle', color: '#000000' },
  Blast: { name: 'Blast', color: '#FCFC03' },
  Mode: { name: 'Mode', color: '#DFFE00' },
};

export const STABLECOINS = [
  'USDC', 'USDT', 'DAI', 'FRAX', 'LUSD', 'TUSD', 'BUSD',
  'GUSD', 'USDP', 'sUSD', 'UST', 'MIM', 'DOLA', 'alUSD',
  'USDD', 'EURS', 'agEUR', 'crvUSD', 'GHO', 'USDe', 'PYUSD',
  'FDUSD', 'USD+', 'USDA', 'eUSD', 'mkUSD', 'cUSD', 'R'
];
