'use client';

import TimelineChart from '@/components/charts/TimelineChart';
import { Code2 } from 'lucide-react';

export default function DevelopmentSection({ complexity, timeline, totalMonths, team, costs, totalCost }) {
  // complexity may be a string OR an object { complexity_score, complexity_level, factors }
  const complexityLabel =
    typeof complexity === 'string'
      ? complexity
      : complexity?.complexity_level || complexity?.complexity_score || 'N/A';

  return (
    <div className="card p-6">
      <div className="flex items-center gap-2 mb-1">
        <Code2 className="w-5 h-5 text-indigo-400" />
        <h2 className="section-title !mb-0">Development Roadmap</h2>
      </div>
      <p className="section-subtitle">Timeline, team, and cost estimates</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
          <p className="text-xs text-indigo-400 font-medium uppercase tracking-wider">Complexity</p>
          <p className="text-lg font-bold text-indigo-300 mt-1">{complexityLabel}</p>
        </div>
        <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
          <p className="text-xs text-purple-400 font-medium uppercase tracking-wider">Timeline</p>
          <p className="text-lg font-bold text-purple-300 mt-1">{totalMonths ? `${totalMonths} months` : 'N/A'}</p>
        </div>
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
          <p className="text-xs text-amber-400 font-medium uppercase tracking-wider">Estimated Cost</p>
          <p className="text-lg font-bold text-amber-300 mt-1">{typeof totalCost === 'string' ? totalCost : totalCost?.amount || 'N/A'}</p>
        </div>
      </div>

      {timeline?.length > 0 && (
        <div className="mb-6">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">Development Timeline</p>
          <TimelineChart timeline={timeline} />
        </div>
      )}

      {team?.length > 0 && (
        <div className="mb-6">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Team Required</p>
          <div className="flex flex-wrap gap-2">
            {team.map((member, i) => (
              <div key={i} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-300">
                {typeof member === 'string' ? member : `${member.role} (${member.count || 1})`}
              </div>
            ))}
          </div>
        </div>
      )}

      {costs && (
        <div>
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Cost Breakdown</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {Array.isArray(costs) ? costs.map((c, i) => (
              <div key={i} className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
                <p className="text-[10px] text-gray-500 uppercase">{c.category || `Item ${i + 1}`}</p>
                <p className="text-sm font-semibold text-white mt-0.5">{c.amount || c.amount_value || 'N/A'}</p>
              </div>
            )) : typeof costs === 'object' ? Object.entries(costs).map(([key, val], i) => (
              <div key={i} className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
                <p className="text-[10px] text-gray-500 uppercase">{key.replace(/_/g, ' ')}</p>
                <p className="text-sm font-semibold text-white mt-0.5">{typeof val === 'object' ? val.amount || JSON.stringify(val) : val}</p>
              </div>
            )) : null}
          </div>
        </div>
      )}
    </div>
  );
}
