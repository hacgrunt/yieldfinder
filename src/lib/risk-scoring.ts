import { DeFiLlamaPool, RiskFactor, ProcessedYield } from '@/types/yield';

// Risk scoring weights
const WEIGHTS = {
  tvl: 0.25,           // Higher TVL = lower risk
  protocol: 0.20,      // Established protocols = lower risk
  chain: 0.15,         // Established chains = lower risk
  apyStability: 0.15,  // Stable APY = lower risk
  predictions: 0.15,   // DeFiLlama predictions
  complexity: 0.10,    // Simpler = lower risk
};

// Protocols with established track records (lower risk)
const TIER1_PROTOCOLS = [
  'aave-v3', 'aave-v2', 'compound-v3', 'compound-v2', 'maker',
  'spark', 'morpho', 'morpho-blue', 'sky', 'lido', 'rocket-pool'
];

const TIER2_PROTOCOLS = [
  'curve-dex', 'convex-finance', 'yearn-finance', 'balancer-v2',
  'uniswap-v3', 'pancakeswap-amm-v3', 'sushiswap', 'frax-ether',
  'venus', 'benqi-lending', 'gmx', 'radiant-v2', 'stargate',
  'instadapp', 'fluid', 'ethena', 'pendle', 'eigenlayer'
];

// Chains with established track records
const TIER1_CHAINS = ['Ethereum', 'Arbitrum', 'Optimism', 'Base', 'Polygon'];
const TIER2_CHAINS = ['BSC', 'Avalanche', 'Gnosis', 'zkSync Era', 'Linea'];

export function calculateRiskScore(pool: DeFiLlamaPool): {
  score: number;
  factors: RiskFactor[];
} {
  const factors: RiskFactor[] = [];

  // 1. TVL Risk (0-100, lower is better)
  const tvlRisk = calculateTvlRisk(pool.tvlUsd);
  factors.push({
    name: 'Liquidity',
    score: tvlRisk,
    weight: WEIGHTS.tvl,
    description: getTvlDescription(pool.tvlUsd),
    severity: tvlRisk < 30 ? 'low' : tvlRisk < 60 ? 'medium' : 'high',
  });

  // 2. Protocol Risk (0-100)
  const protocolRisk = calculateProtocolRisk(pool.project);
  factors.push({
    name: 'Protocol',
    score: protocolRisk,
    weight: WEIGHTS.protocol,
    description: getProtocolDescription(pool.project),
    severity: protocolRisk < 30 ? 'low' : protocolRisk < 60 ? 'medium' : 'high',
  });

  // 3. Chain Risk (0-100)
  const chainRisk = calculateChainRisk(pool.chain);
  factors.push({
    name: 'Chain',
    score: chainRisk,
    weight: WEIGHTS.chain,
    description: getChainDescription(pool.chain),
    severity: chainRisk < 30 ? 'low' : chainRisk < 60 ? 'medium' : 'high',
  });

  // 4. APY Stability Risk (0-100)
  const stabilityRisk = calculateStabilityRisk(pool);
  factors.push({
    name: 'Yield Stability',
    score: stabilityRisk,
    weight: WEIGHTS.apyStability,
    description: getStabilityDescription(pool),
    severity: stabilityRisk < 30 ? 'low' : stabilityRisk < 60 ? 'medium' : 'high',
  });

  // 5. Prediction Risk (0-100)
  const predictionRisk = calculatePredictionRisk(pool.predictions);
  factors.push({
    name: 'Sustainability',
    score: predictionRisk,
    weight: WEIGHTS.predictions,
    description: getPredictionDescription(pool.predictions),
    severity: predictionRisk < 30 ? 'low' : predictionRisk < 60 ? 'medium' : 'high',
  });

  // 6. Complexity Risk (0-100)
  const complexityRisk = calculateComplexityRisk(pool);
  factors.push({
    name: 'Complexity',
    score: complexityRisk,
    weight: WEIGHTS.complexity,
    description: getComplexityDescription(pool),
    severity: complexityRisk < 30 ? 'low' : complexityRisk < 60 ? 'medium' : 'high',
  });

  // Calculate weighted average
  const totalScore = factors.reduce((sum, f) => sum + f.score * f.weight, 0);

  return { score: Math.round(totalScore), factors };
}

function calculateTvlRisk(tvl: number): number {
  if (tvl >= 100_000_000) return 10;  // $100M+ - Very safe
  if (tvl >= 50_000_000) return 20;   // $50M-$100M
  if (tvl >= 10_000_000) return 30;   // $10M-$50M
  if (tvl >= 5_000_000) return 40;    // $5M-$10M
  if (tvl >= 1_000_000) return 55;    // $1M-$5M
  if (tvl >= 500_000) return 70;      // $500K-$1M
  if (tvl >= 100_000) return 85;      // $100K-$500K
  return 95;                           // <$100K - High risk
}

function getTvlDescription(tvl: number): string {
  const formatted = formatTvl(tvl);
  if (tvl >= 100_000_000) return `Excellent liquidity (${formatted})`;
  if (tvl >= 10_000_000) return `Strong liquidity (${formatted})`;
  if (tvl >= 1_000_000) return `Moderate liquidity (${formatted})`;
  return `Low liquidity (${formatted}) - Exit risk`;
}

function calculateProtocolRisk(project: string): number {
  const normalized = project.toLowerCase();
  if (TIER1_PROTOCOLS.some(p => normalized.includes(p))) return 15;
  if (TIER2_PROTOCOLS.some(p => normalized.includes(p))) return 35;
  return 65; // Unknown protocol
}

function getProtocolDescription(project: string): string {
  const normalized = project.toLowerCase();
  if (TIER1_PROTOCOLS.some(p => normalized.includes(p))) return 'Blue-chip protocol with extensive track record';
  if (TIER2_PROTOCOLS.some(p => normalized.includes(p))) return 'Established protocol with good history';
  return 'Less established protocol - DYOR recommended';
}

function calculateChainRisk(chain: string): number {
  if (TIER1_CHAINS.includes(chain)) return 15;
  if (TIER2_CHAINS.includes(chain)) return 35;
  return 55;
}

function getChainDescription(chain: string): string {
  if (TIER1_CHAINS.includes(chain)) return `${chain} - Battle-tested network`;
  if (TIER2_CHAINS.includes(chain)) return `${chain} - Established network`;
  return `${chain} - Newer or less established chain`;
}

function calculateStabilityRisk(pool: DeFiLlamaPool): number {
  const { apyPct7D, apyMean30d, apy, sigma } = pool;

  // Check for high volatility via sigma
  if (sigma && sigma > 50) return 85;
  if (sigma && sigma > 30) return 65;

  // Check 7-day change
  if (apyPct7D !== null) {
    const absChange = Math.abs(apyPct7D);
    if (absChange > 50) return 80;
    if (absChange > 30) return 60;
    if (absChange > 15) return 45;
  }

  // Compare current to 30d mean
  if (apyMean30d && apy) {
    const deviation = Math.abs(apy - apyMean30d) / apyMean30d;
    if (deviation > 0.5) return 70;
    if (deviation > 0.25) return 50;
  }

  return 25; // Stable
}

function getStabilityDescription(pool: DeFiLlamaPool): string {
  const { apyPct7D, sigma } = pool;
  if (sigma && sigma > 50) return 'High yield volatility - Expect significant changes';
  if (sigma && sigma > 30) return 'Moderate volatility - Yield may fluctuate';
  if (apyPct7D !== null && Math.abs(apyPct7D) > 30) return 'Recent significant APY change';
  return 'Relatively stable yield history';
}

function calculatePredictionRisk(predictions: DeFiLlamaPool['predictions']): number {
  if (!predictions) return 50; // No data, medium risk

  const { predictedClass, predictedProbability } = predictions;

  // DeFiLlama predicts if yield will stay stable, increase, or decrease
  if (predictedClass === 'Down' && predictedProbability > 0.7) return 75;
  if (predictedClass === 'Down' && predictedProbability > 0.5) return 60;
  if (predictedClass === 'Stable' || predictedClass === 'Up') return 25;

  return 45;
}

function getPredictionDescription(predictions: DeFiLlamaPool['predictions']): string {
  if (!predictions) return 'No prediction data available';

  const { predictedClass, predictedProbability } = predictions;
  const confidence = Math.round(predictedProbability * 100);

  if (predictedClass === 'Down') return `Yield expected to decrease (${confidence}% confidence)`;
  if (predictedClass === 'Up') return `Yield expected to increase (${confidence}% confidence)`;
  return `Yield expected to remain stable (${confidence}% confidence)`;
}

function calculateComplexityRisk(pool: DeFiLlamaPool): number {
  let risk = 20;

  // Multiple underlying tokens = more complex
  if (pool.underlyingTokens && pool.underlyingTokens.length > 2) {
    risk += 20;
  }

  // Reward tokens add complexity
  if (pool.rewardTokens && pool.rewardTokens.length > 0) {
    risk += 15;
  }

  // Pool metadata suggests complexity
  if (pool.poolMeta) {
    const meta = pool.poolMeta.toLowerCase();
    if (meta.includes('leverage') || meta.includes('borrow')) risk += 25;
    if (meta.includes('lock') || meta.includes('vest')) risk += 10;
  }

  // IL risk
  if (pool.ilRisk === 'yes') risk += 15;

  return Math.min(risk, 100);
}

function getComplexityDescription(pool: DeFiLlamaPool): string {
  const factors: string[] = [];

  if (pool.underlyingTokens && pool.underlyingTokens.length > 2) {
    factors.push('multi-asset');
  }
  if (pool.rewardTokens && pool.rewardTokens.length > 0) {
    factors.push('reward tokens');
  }
  if (pool.ilRisk === 'yes') {
    factors.push('IL exposure');
  }
  if (pool.poolMeta?.toLowerCase().includes('leverage')) {
    factors.push('leveraged');
  }

  if (factors.length === 0) return 'Simple single-asset strategy';
  return `Complex: ${factors.join(', ')}`;
}

export function getRiskLevel(score: number): 'low' | 'medium' | 'high' | 'very-high' {
  if (score <= 30) return 'low';
  if (score <= 50) return 'medium';
  if (score <= 70) return 'high';
  return 'very-high';
}

export function processPool(pool: DeFiLlamaPool): ProcessedYield {
  const { score, factors } = calculateRiskScore(pool);

  return {
    id: pool.pool,
    chain: pool.chain,
    protocol: pool.project,
    symbol: pool.symbol,
    tvl: pool.tvlUsd,
    apy: pool.apy,
    apyBase: pool.apyBase || 0,
    apyReward: pool.apyReward || 0,
    apyMean30d: pool.apyMean30d,
    apyChange7d: pool.apyPct7D,
    riskScore: score,
    riskLevel: getRiskLevel(score),
    riskFactors: factors,
    stablecoin: pool.stablecoin,
    poolMeta: pool.poolMeta,
    predictions: pool.predictions ? {
      predictedClass: pool.predictions.predictedClass,
      predictedProbability: pool.predictions.predictedProbability,
    } : null,
  };
}

function formatTvl(tvl: number): string {
  if (tvl >= 1_000_000_000) return `$${(tvl / 1_000_000_000).toFixed(2)}B`;
  if (tvl >= 1_000_000) return `$${(tvl / 1_000_000).toFixed(2)}M`;
  if (tvl >= 1_000) return `$${(tvl / 1_000).toFixed(2)}K`;
  return `$${tvl.toFixed(2)}`;
}
