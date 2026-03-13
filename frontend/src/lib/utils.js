import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value) {
  if (value == null || isNaN(value)) return '$0';
  if (value >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(1)}B`;
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`;
  return `$${value.toFixed(0)}`;
}

export function getScoreColor(score) {
  if (score == null) return 'text-gray-400';
  if (score >= 7.5) return 'text-emerald-400';
  if (score >= 5) return 'text-amber-400';
  return 'text-red-400';
}

export function getScoreBg(score) {
  if (score == null) return 'bg-white/5 border-white/10';
  if (score >= 7.5) return 'bg-emerald-500/10 border-emerald-500/20';
  if (score >= 5) return 'bg-amber-500/10 border-amber-500/20';
  return 'bg-red-500/10 border-red-500/20';
}

export function getRiskColor(level) {
  const l = (level || '').toLowerCase();
  if (l === 'low') return 'badge-green';
  if (l === 'medium') return 'badge-yellow';
  return 'badge-red';
}

export function getImpactColor(level) {
  const l = (level || '').toLowerCase();
  if (l === 'high') return 'badge-green';
  if (l === 'medium') return 'badge-yellow';
  return 'badge-blue';
}

export function getScoreLabel(score) {
  if (score >= 8) return 'Excellent';
  if (score >= 7) return 'Strong';
  if (score >= 5.5) return 'Promising';
  if (score >= 4) return 'Moderate';
  return 'Risky';
}
