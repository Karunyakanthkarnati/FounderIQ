'use client';

import { formatCurrency } from '@/lib/utils';
import LTVvsCAChart from '@/components/charts/LTVvsCAChart';

export default function UnitEconomicsSection({ unitEconomics }) {
  if (!unitEconomics) return null;

  const metrics = [
    { label: 'Customer Acquisition Cost', value: unitEconomics.cac, numValue: unitEconomics.cac_value, prefix: '$', color: 'text-red-400' },
    { label: 'Lifetime Value', value: unitEconomics.ltv, numValue: unitEconomics.ltv_value, prefix: '$', color: 'text-emerald-400' },
    { label: 'LTV:CAC Ratio', value: unitEconomics.ltv_cac_ratio, numValue: unitEconomics.ltv_cac_ratio_value, prefix: '', color: 'text-indigo-400' },
    { label: 'Payback Period', value: unitEconomics.payback_period, numValue: null, prefix: '', color: 'text-amber-400' },
    { label: 'Gross Margin', value: unitEconomics.gross_margin, numValue: unitEconomics.gross_margin_value, prefix: '', suffix: '%', color: 'text-purple-400' },
  ];

  return (
    <div className="card p-6">
      <h2 className="section-title">Unit Economics</h2>
      <p className="section-subtitle">Key financial metrics and projections</p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <div className="grid grid-cols-2 gap-3">
            {metrics.map((m, i) => (
              <div key={i} className={`p-3 rounded-xl border border-white/5 bg-white/[0.02] ${i === metrics.length - 1 ? 'col-span-2' : ''}`}>
                <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">{m.label}</p>
                <p className={`text-xl font-bold mt-1 ${m.color}`}>
                  {m.value || `${m.prefix}${m.numValue != null ? (m.prefix === '$' ? formatCurrency(m.numValue) : m.numValue) : 'N/A'}${m.suffix || ''}`}
                </p>
              </div>
            ))}
          </div>

          {unitEconomics.explanation && (
            <div className="mt-4 p-3 rounded-lg bg-white/[0.02] border border-white/5">
              <p className="text-xs text-gray-400 leading-relaxed">{unitEconomics.explanation}</p>
            </div>
          )}
        </div>
        <div>
          <LTVvsCAChart ltv={unitEconomics.ltv_value} cac={unitEconomics.cac_value} />
        </div>
      </div>
    </div>
  );
}
