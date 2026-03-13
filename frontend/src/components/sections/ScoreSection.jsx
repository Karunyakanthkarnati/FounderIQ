'use client';

import { getScoreColor, getScoreLabel } from '@/lib/utils';
import StartupScoreGauge from '@/components/charts/StartupScoreGauge';

export default function ScoreSection({ score, breakdown }) {
  const overallScore = score?.overall_score ?? score?.total ?? score ?? 0;
  const raw = breakdown || score?.breakdown || score?.category_scores;
  const categories = Array.isArray(raw)
    ? raw
    : raw && typeof raw === 'object'
      ? Object.entries(raw).map(([name, value]) => ({ name: name.replace(/_/g, ' '), score: value, max_score: 10 }))
      : [];

  return (
    <div className="card p-6 h-full">
      <h2 className="section-title">Startup Score</h2>
      <p className="section-subtitle">AI-generated viability score</p>

      <div className="flex flex-col items-center justify-center mb-6">
        <StartupScoreGauge score={overallScore} />
        <p className={`text-lg font-bold mt-2 ${getScoreColor(overallScore)}`}>
          {getScoreLabel(overallScore)}
        </p>
      </div>

      {categories.length > 0 && (
        <div className="space-y-3">
          {categories.map((cat, i) => {
            const name = cat.category || cat.name;
            const val = cat.score ?? cat.value ?? 0;
            const maxVal = cat.max_score ?? cat.max ?? 10;
            const pct = maxVal > 0 ? (val / maxVal) * 100 : 0;
            return (
              <div key={i}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-gray-400">{name}</span>
                  <span className="text-xs font-bold text-white">{val}/{maxVal}</span>
                </div>
                <div className="w-full bg-white/5 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-700 ${
                      pct >= 70 ? 'bg-emerald-500' : pct >= 40 ? 'bg-amber-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
