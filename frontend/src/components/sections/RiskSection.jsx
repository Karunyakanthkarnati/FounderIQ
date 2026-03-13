'use client';

import { AlertTriangle, CheckCircle } from 'lucide-react';
import { getRiskColor } from '@/lib/utils';

export default function RiskSection({ risks }) {
  if (!risks?.length) return null;

  return (
    <div className="card p-6">
      <div className="flex items-center gap-2 mb-1">
        <AlertTriangle className="w-5 h-5 text-amber-400" />
        <h2 className="section-title !mb-0">Risk Assessment</h2>
      </div>
      <p className="section-subtitle">Potential risks and mitigation strategies</p>
      <div className="space-y-3">
        {risks.map((risk, i) => (
          <div key={i} className="p-4 rounded-xl border border-white/5">
            <div className="flex items-start justify-between mb-2">
              <h4 className="text-sm font-semibold text-white">{risk.category || risk.risk}</h4>
              <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full flex-shrink-0 ml-2 ${getRiskColor(risk.level || risk.severity)}`}>
                {risk.level || risk.severity}
              </span>
            </div>
            <p className="text-xs text-gray-500 mb-2">{risk.description}</p>
            <div className="flex items-start gap-2 p-2 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
              <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-medium text-emerald-400 uppercase tracking-wider">Mitigation</p>
                <p className="text-xs text-emerald-300 mt-0.5">{risk.mitigation}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
