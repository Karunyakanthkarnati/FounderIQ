'use client';

import { Shield } from 'lucide-react';

export default function CompetitorsSection({ competitors }) {
  if (!competitors?.length) return null;

  return (
    <div className="card p-6">
      <div className="flex items-center gap-2 mb-1">
        <Shield className="w-5 h-5 text-indigo-400" />
        <h2 className="section-title !mb-0">Competitor Analysis</h2>
      </div>
      <p className="section-subtitle">Key players in the market</p>

      {/* Table view */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5">
              <th className="text-left py-2 px-3 text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="text-left py-2 px-3 text-xs font-medium text-gray-500 uppercase">Strength</th>
              <th className="text-left py-2 px-3 text-xs font-medium text-gray-500 uppercase">Weakness</th>
            </tr>
          </thead>
          <tbody>
            {competitors.map((c, i) => (
              <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                <td className="py-3 px-3">
                  <span className="font-semibold text-white">{c.name}</span>
                  {c.market_share && <span className="ml-2 text-xs text-gray-500">{c.market_share}</span>}
                </td>
                <td className="py-3 px-3 text-emerald-400 text-xs">{Array.isArray(c.strengths) ? c.strengths.join(', ') : (c.strengths || c.strength)}</td>
                <td className="py-3 px-3 text-red-400 text-xs">{Array.isArray(c.weaknesses) ? c.weaknesses.join(', ') : (c.weaknesses || c.weakness)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
