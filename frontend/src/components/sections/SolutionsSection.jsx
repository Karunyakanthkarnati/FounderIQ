'use client';

import { Lightbulb } from 'lucide-react';

export default function SolutionsSection({ solutions, opportunity }) {
  return (
    <div className="card p-6">
      <h2 className="section-title">Existing Solutions & Market Gap</h2>
      <p className="section-subtitle">What exists today and where the opportunity lies</p>
      {solutions?.length > 0 && (
        <div className="space-y-2 mb-6">
          {solutions.map((sol, i) => (
            <div key={i} className="p-3 rounded-lg border border-white/5 hover:border-white/10 transition-colors">
              <p className="text-sm font-semibold text-white">{sol.name}</p>
              <div className="grid grid-cols-2 gap-2 mt-1.5 text-xs">
                <div><span className="text-emerald-400 font-medium">Strength: </span><span className="text-gray-400">{sol.strength}</span></div>
                <div><span className="text-red-400 font-medium">Drawback: </span><span className="text-gray-400">{sol.drawback}</span></div>
              </div>
            </div>
          ))}
        </div>
      )}
      {opportunity && (
        <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Lightbulb className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">Market Opportunity</p>
              <p className="text-sm text-emerald-300 leading-relaxed">{opportunity}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
