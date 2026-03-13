'use client';

import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export default function Header({ onReset }) {
  return (
    <header className="bg-gray-950/80 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">FounderIQ</h1>
              <p className="text-xs text-gray-500 -mt-0.5">AI Startup Validator</p>
            </div>
          </Link>

          {onReset && (
            <button
              onClick={onReset}
              className="btn-secondary text-sm inline-flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              New Analysis
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
