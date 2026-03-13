'use client';

import { formatCurrency } from '@/lib/utils';
import TAMSAMSOMChart from '@/components/charts/TAMSAMSOMChart';
import { TrendingUp } from 'lucide-react';

export default function MarketSection({ marketSize, marketGrowth }) {
  return (
    <div className="card p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="section-title">Market Opportunity</h2>
          <p className="section-subtitle">Total addressable market, growth rate, and your slice of the pie</p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'TAM', full: 'Total Addressable Market', value: marketSize.tam, numValue: marketSize.tam_value, color: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400' },
              { label: 'SAM', full: 'Serviceable Addressable Market', value: marketSize.sam, numValue: marketSize.sam_value, color: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' },
              { label: 'SOM', full: 'Serviceable Obtainable Market', value: marketSize.som, numValue: marketSize.som_value, color: 'bg-amber-500/10 border-amber-500/20 text-amber-400' },
            ].map((m, i) => (
              <div key={i} className={`rounded-xl border p-4 ${m.color}`}>
                <p className="text-xs font-bold uppercase tracking-wider opacity-70">{m.label}</p>
                <p className="text-lg font-bold mt-1">{typeof m.value === 'string' ? m.value : (m.value?.value || formatCurrency(m.numValue))}</p>
                <p className="text-[10px] mt-1 opacity-60">{m.full}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-purple-500/10 to-indigo-500/10 border border-purple-500/20">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-xs font-medium text-purple-400 uppercase tracking-wider">Market Growth (CAGR)</p>
              <p className="text-2xl font-bold text-purple-300">{typeof marketGrowth.cagr === 'string' ? marketGrowth.cagr : `${marketGrowth.cagr_value || 0}%`}</p>
              <p className="text-xs text-purple-500 mt-0.5">Compound Annual Growth Rate</p>
            </div>
          </div>

          {marketSize.explanation && (
            <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
              <p className="text-xs font-medium text-gray-500 mb-1">How was this calculated?</p>
              <p className="text-xs text-gray-400 leading-relaxed">{marketSize.explanation}</p>
            </div>
          )}
        </div>
        <div>
          <TAMSAMSOMChart tam={marketSize.tam_value} sam={marketSize.sam_value} som={marketSize.som_value} />
        </div>
      </div>
    </div>
  );
}
