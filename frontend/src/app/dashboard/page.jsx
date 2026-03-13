'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { analyzeIdea, getIdeaReport } from '@/lib/api';
import IdeaForm from '@/components/IdeaForm';
import Dashboard from '@/components/Dashboard';
import LoadingState from '@/components/LoadingState';
import DashboardNav from '@/components/DashboardNav';

export default function DashboardPage() {
  const searchParams = useSearchParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [step, setStep] = useState(0); // 0=form, 1=loading, 2=dashboard

  // Load existing report if ideaId is provided in URL
  useEffect(() => {
    const ideaId = searchParams.get('id');
    if (ideaId) {
      setStep(1);
      setLoading(true);
      getIdeaReport(ideaId)
        .then((data) => {
          setReport(data);
          setStep(2);
        })
        .catch((err) => {
          setError(err instanceof Error ? err.message : 'Failed to load report');
          setStep(0);
        })
        .finally(() => setLoading(false));
    }
  }, [searchParams]);

  const handleSubmit = async (idea, problem) => {
    setLoading(true);
    setError(null);
    setStep(1);
    try {
      const result = await analyzeIdea(idea, problem);
      setReport(result);
      setStep(2);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'An error occurred';
      setError(message);
      setStep(0);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setReport(null);
    setError(null);
    setStep(0);
  };

  return (
    <div className="min-h-screen bg-gray-950 relative">
      <div className="fixed inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <DashboardNav />

      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        {step === 0 && (
          <div className="animate-fade-in">
            <IdeaForm onSubmit={handleSubmit} error={error} />
          </div>
        )}

        {step === 1 && <LoadingState />}

        {step === 2 && report && (
          <div className="animate-fade-in">
            <div className="flex justify-end mb-4">
              <button
                onClick={handleReset}
                className="btn-secondary text-sm inline-flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                New Analysis
              </button>
            </div>
            <Dashboard report={report} />
          </div>
        )}
      </main>
    </div>
  );
}
