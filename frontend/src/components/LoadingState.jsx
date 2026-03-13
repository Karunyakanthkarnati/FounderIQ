'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Search, Users, FileText, CheckCircle } from 'lucide-react';

const STEPS = [
  { label: 'Extracting information', detail: 'Analyzing your idea and problem statement...', icon: Sparkles },
  { label: 'Researching market', detail: 'Gathering data from the web using Firecrawl...', icon: Search },
  { label: 'Analyzing competitors', detail: 'Identifying key players and market gaps...', icon: Users },
  { label: 'Generating report', detail: 'Building your comprehensive feasibility report...', icon: FileText },
];

export default function LoadingState() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-lg mx-auto pt-20 text-center">
      <div className="flex justify-center mb-8">
        <div className="relative">
          <div className="spinner w-16 h-16" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-indigo-400" />
          </div>
        </div>
      </div>

      <h3 className="text-xl font-bold text-white mb-2">Analyzing Your Startup Idea</h3>
      <p className="text-sm text-gray-500 mb-10">This typically takes 30-60 seconds. Please wait...</p>

      <div className="space-y-3 text-left">
        {STEPS.map((step, i) => {
          const Icon = i < currentStep ? CheckCircle : step.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15, duration: 0.4 }}
              className={`flex items-start gap-3 p-4 rounded-xl transition-all duration-500 ${
                i < currentStep
                  ? 'bg-emerald-500/10 border border-emerald-500/20'
                  : i === currentStep
                  ? 'bg-indigo-500/10 border border-indigo-500/20'
                  : 'bg-white/[0.02] border border-white/5'
              }`}
            >
              <div className="mt-0.5">
                {i < currentStep ? (
                  <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                ) : i === currentStep ? (
                  <div className="w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center animate-pulse">
                    <Icon className="w-3.5 h-3.5 text-white" />
                  </div>
                ) : (
                  <div className="w-6 h-6 rounded-full bg-gray-800 flex items-center justify-center">
                    <Icon className="w-3.5 h-3.5 text-gray-600" />
                  </div>
                )}
              </div>
              <div>
                <p className={`text-sm font-medium ${
                  i < currentStep ? 'text-emerald-400' : i === currentStep ? 'text-indigo-300' : 'text-gray-600'
                }`}>
                  {step.label}
                </p>
                {i === currentStep && <p className="text-xs text-indigo-400/70 mt-0.5">{step.detail}</p>}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
