'use client';

export default function SDGSection({ sdgImpacts }) {
  if (!sdgImpacts?.length) return null;

  const sdgColors = {
    1: 'bg-red-500', 2: 'bg-amber-600', 3: 'bg-green-500', 4: 'bg-red-700',
    5: 'bg-red-500', 6: 'bg-sky-400', 7: 'bg-yellow-500', 8: 'bg-rose-700',
    9: 'bg-orange-500', 10: 'bg-pink-600', 11: 'bg-amber-500', 12: 'bg-amber-700',
    13: 'bg-green-700', 14: 'bg-blue-500', 15: 'bg-lime-600', 16: 'bg-blue-700',
    17: 'bg-blue-900',
  };

  return (
    <div className="card p-6">
      <h2 className="section-title">UN SDG Alignment</h2>
      <p className="section-subtitle">How your startup impacts UN Sustainable Development Goals</p>
      <div className="space-y-3">
        {sdgImpacts.map((sdg, i) => (
          <div key={i} className="p-4 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-lg ${sdgColors[sdg.sdg_number || sdg.goal_number] || 'bg-gray-600'} flex items-center justify-center flex-shrink-0`}>
                <span className="text-white text-sm font-bold">{sdg.sdg_number || sdg.goal_number}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-sm font-semibold text-white">{sdg.sdg_title || sdg.goal_name}</h4>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                    sdg.impact_level === 'High' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                    sdg.impact_level === 'Medium' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                    'bg-gray-500/10 text-gray-400 border border-gray-500/20'
                  }`}>
                    {sdg.impact_level} Impact
                  </span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">{sdg.reason || sdg.alignment_explanation}</p>
                {(sdg.specific_contributions || sdg.contributions)?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {(sdg.specific_contributions || sdg.contributions).map((c, j) => (
                      <span key={j} className="inline-block px-2 py-0.5 rounded text-[10px] bg-white/5 text-gray-400 border border-white/5">{c}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
