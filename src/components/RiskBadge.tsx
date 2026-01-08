'use client';

import { ProcessedYield, RiskFactor } from '@/types/yield';
import { useState } from 'react';

interface RiskBadgeProps {
  riskLevel: ProcessedYield['riskLevel'];
  riskScore: number;
  riskFactors?: RiskFactor[];
  showDetails?: boolean;
}

const riskConfig = {
  low: {
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    text: 'text-emerald-400',
    label: 'Low Risk',
    icon: '🛡️',
  },
  medium: {
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    text: 'text-amber-400',
    label: 'Medium Risk',
    icon: '⚠️',
  },
  high: {
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/20',
    text: 'text-orange-400',
    label: 'High Risk',
    icon: '🔥',
  },
  'very-high': {
    bg: 'bg-red-500/10',
    border: 'border-red-500/20',
    text: 'text-red-400',
    label: 'Very High Risk',
    icon: '💀',
  },
};

export function RiskBadge({ riskLevel, riskScore, riskFactors, showDetails = false }: RiskBadgeProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const config = riskConfig[riskLevel];

  return (
    <div className="relative">
      <button
        onClick={() => riskFactors && setIsExpanded(!isExpanded)}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${config.bg} ${config.border} ${config.text} ${riskFactors ? 'cursor-pointer hover:opacity-80' : ''}`}
      >
        <span>{config.icon}</span>
        <span>{config.label}</span>
        <span className="opacity-70">({riskScore})</span>
        {riskFactors && (
          <svg
            className={`w-3 h-3 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        )}
      </button>

      {/* Risk Factor Details Popup */}
      {isExpanded && riskFactors && (
        <div className="absolute z-50 top-full mt-2 left-0 w-72 bg-zinc-900 border border-zinc-700 rounded-lg shadow-xl p-4">
          <h4 className="text-sm font-semibold text-white mb-3">Risk Analysis</h4>
          <div className="space-y-3">
            {riskFactors.map((factor, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-zinc-300">{factor.name}</span>
                  <span className={`text-xs ${
                    factor.severity === 'low' ? 'text-emerald-400' :
                    factor.severity === 'medium' ? 'text-amber-400' : 'text-red-400'
                  }`}>
                    {factor.score}/100
                  </span>
                </div>
                <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      factor.severity === 'low' ? 'bg-emerald-500' :
                      factor.severity === 'medium' ? 'bg-amber-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${factor.score}%` }}
                  />
                </div>
                <p className="text-xs text-zinc-500">{factor.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-zinc-700">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-400">Overall Risk Score</span>
              <span className={`text-sm font-bold ${config.text}`}>{riskScore}/100</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function RiskScoreBar({ score }: { score: number }) {
  const getColor = () => {
    if (score <= 30) return 'bg-emerald-500';
    if (score <= 50) return 'bg-amber-500';
    if (score <= 70) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${getColor()}`}
          style={{ width: `${score}%` }}
        />
      </div>
      <span className="text-xs text-zinc-400 w-8">{score}</span>
    </div>
  );
}
