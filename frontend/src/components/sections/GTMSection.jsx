'use client';

import { Rocket } from 'lucide-react';

export default function GTMSection({ strategy }) {
  if (!strategy) return null;

  return (
    <div className="card p-6">
      <div className="flex items-center gap-2 mb-1">
        <Rocket className="w-5 h-5 text-indigo-400" />
        <h2 className="section-title !mb-0">Go-to-Market Strategy</h2>
      </div>
      <p className="section-subtitle">Launch plan and distribution channels</p>
      <div className="space-y-4">
        {(strategy.summary || strategy.launch_strategy) && (
          <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20">
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">Launch Strategy</p>
            <p className="text-sm text-indigo-200 leading-relaxed">{strategy.summary || strategy.launch_strategy}</p>
          </div>
        )}

        {(strategy.target_channels || strategy.channels)?.length > 0 && (
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Channels</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(strategy.target_channels || strategy.channels).map((ch, i) => (
                <div key={i} className="flex items-start gap-2 p-3 rounded-lg border border-white/5">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-[10px] font-bold text-emerald-400">{i + 1}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{ch.name || ch}</p>
                    {ch.description && <p className="text-xs text-gray-500 mt-0.5">{ch.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(strategy.distribution_strategy || strategy.early_adopter_strategy) && (
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Distribution Strategy</p>
            <p className="text-sm text-gray-400 leading-relaxed">{strategy.distribution_strategy || strategy.early_adopter_strategy}</p>
          </div>
        )}

        {strategy.partnership_opportunities?.length > 0 && (
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Partnership Opportunities</p>
            <div className="flex flex-wrap gap-2">
              {strategy.partnership_opportunities.map((p, i) => (
                <span key={i} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-300">{p}</span>
              ))}
            </div>
          </div>
        )}

        {strategy.pricing_strategy && (
          <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
            <p className="text-xs font-medium text-gray-500 mb-1">Pricing Strategy</p>
            <p className="text-sm text-gray-300">{strategy.pricing_strategy}</p>
          </div>
        )}
      </div>
    </div>
  );
}
