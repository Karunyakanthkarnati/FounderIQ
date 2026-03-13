'use client';

import { Sparkles } from 'lucide-react';

export default function OverviewSection({ report }) {
  const info = report.extracted_info;
  const tags = [
    { label: 'Industry', value: info.industry },
    { label: 'Target Users', value: info.target_users },
    { label: 'Technology', value: info.technology_type },
    { label: 'Business Model', value: info.business_model },
    { label: 'Region', value: info.region },
    { label: 'Problem Category', value: info.problem_category },
  ].filter((t) => t.value);

  return (
    <div className="card p-6 h-full">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="section-title">Startup Overview</h2>
          <p className="section-subtitle">Key details about your startup idea</p>
        </div>
        <div className="badge-blue">
          <Sparkles className="w-3 h-3 mr-1" />
          AI Analyzed
        </div>
      </div>
      <div className="space-y-4">
        <div>
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Idea</p>
          <p className="text-base font-semibold text-white">{report.idea}</p>
        </div>
        <div>
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Problem Statement</p>
          <p className="text-sm text-gray-400 leading-relaxed">{report.problem_statement}</p>
        </div>
        <div className="pt-2">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Extracted Information</p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, i) => (
              <div key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                <span className="text-xs text-gray-500">{tag.label}:</span>
                <span className="text-xs font-medium text-gray-300">{tag.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
