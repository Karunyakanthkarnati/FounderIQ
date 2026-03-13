'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Trash2, ArrowRight, Search, BarChart3, AlertCircle, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import DashboardNav from '@/components/DashboardNav';
import { getIdeas, getIdeaReport, deleteIdea } from '@/lib/api';
import { getScoreColor, getScoreLabel } from '@/lib/utils';

export default function HistoryPage() {
  const router = useRouter();
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState(null);
  const [selectedIdea, setSelectedIdea] = useState(null);
  const [selectedReport, setSelectedReport] = useState(null);
  const [reportLoading, setReportLoading] = useState(false);

  useEffect(() => {
    loadIdeas();
  }, []);

  async function loadIdeas() {
    try {
      setLoading(true);
      const data = await getIdeas();
      setIdeas(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this idea and its analysis?')) return;
    setDeleting(id);
    try {
      await deleteIdea(id);
      setIdeas((prev) => prev.filter((i) => i.id !== id));
      if (selectedIdea === id) {
        setSelectedIdea(null);
        setSelectedReport(null);
      }
    } catch {
      alert('Failed to delete');
    } finally {
      setDeleting(null);
    }
  }

  async function handleView(id) {
    setSelectedIdea(id);
    setReportLoading(true);
    try {
      const report = await getIdeaReport(id);
      setSelectedReport(report);
    } catch {
      setSelectedReport(null);
    } finally {
      setReportLoading(false);
    }
  }

  const filtered = ideas.filter((i) =>
    (i.idea || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-950">
      <DashboardNav />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Analysis History</h1>
          <p className="text-gray-400">Review and revisit your previous startup idea analyses.</p>
        </motion.div>

        {/* Search */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search ideas..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-dark pl-10 w-full"
            />
          </div>
        </motion.div>

        {/* Loading state */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 mb-6">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && ideas.length === 0 && (
          <div className="text-center py-20">
            <BarChart3 className="w-12 h-12 text-gray-700 mx-auto mb-4" />
            <p className="text-gray-400 text-lg mb-2">No analyses yet</p>
            <p className="text-gray-600 text-sm mb-6">Start by analyzing your first startup idea.</p>
            <a href="/dashboard" className="btn-primary inline-flex">Go to Dashboard</a>
          </div>
        )}

        {/* List + Detail */}
        {!loading && filtered.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* List */}
            <div className="lg:col-span-2 space-y-3">
              <AnimatePresence>
                {filtered.map((idea, i) => {
                  const score = idea.overall_score || idea.score;
                  return (
                    <motion.div
                      key={idea.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => router.push(`/dashboard?id=${idea.id}`)}
                      className={`group p-4 rounded-xl cursor-pointer transition-all border ${
                        selectedIdea === idea.id
                          ? 'bg-indigo-500/10 border-indigo-500/30'
                          : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04] hover:border-white/10'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-medium text-white truncate">{idea.idea}</h3>
                          <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {idea.created_at ? new Date(idea.created_at).toLocaleDateString() : 'N/A'}
                            </span>
                            {score != null && (
                              <span className={`font-semibold ${getScoreColor(score)}`}>
                                {score.toFixed?.(1) || score}/10
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={(e) => { e.stopPropagation(); handleDelete(idea.id); }}
                            className="p-1.5 rounded-lg text-gray-600 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                            disabled={deleting === idea.id}
                          >
                            {deleting === idea.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                          </button>
                          <ArrowRight className={`w-4 h-4 transition-colors ${selectedIdea === idea.id ? 'text-indigo-400' : 'text-gray-700'}`} />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Detail panel */}
            <div className="lg:col-span-3">
              {!selectedIdea && (
                <div className="card p-12 text-center">
                  <BarChart3 className="w-10 h-10 text-gray-700 mx-auto mb-3" />
                  <p className="text-gray-500">Select an idea to view its analysis summary</p>
                </div>
              )}
              {selectedIdea && reportLoading && (
                <div className="card p-12 flex items-center justify-center">
                  <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
                </div>
              )}
              {selectedIdea && !reportLoading && selectedReport && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="card p-6 space-y-5">
                  <div>
                    <h2 className="text-lg font-bold text-white mb-1">{selectedReport.idea || selectedReport.startup_idea}</h2>
                    {selectedReport.problem_statement && (
                      <p className="text-sm text-gray-400">{selectedReport.problem_statement}</p>
                    )}
                  </div>

                  {/* Score */}
                  {(selectedReport.report?.overall_score != null || selectedReport.overall_score != null) && (
                    <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5">
                      <div className={`text-3xl font-black ${getScoreColor(selectedReport.report?.overall_score ?? selectedReport.overall_score)}`}>
                        {(selectedReport.report?.overall_score ?? selectedReport.overall_score)?.toFixed?.(1) || '—'}
                      </div>
                      <div>
                        <span className="text-sm text-gray-400">Viability Score</span>
                        <p className="text-white font-medium">
                          {getScoreLabel(selectedReport.report?.overall_score ?? selectedReport.overall_score ?? 0)}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Quick stats */}
                  {selectedReport.report && (
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      {selectedReport.report.market_research?.tam && (
                        <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                          <span className="text-gray-500 text-xs">TAM</span>
                          <p className="text-white font-medium">{selectedReport.report.market_research.tam}</p>
                        </div>
                      )}
                      {selectedReport.report.development_plan?.estimated_timeline && (
                        <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                          <span className="text-gray-500 text-xs">Timeline</span>
                          <p className="text-white font-medium">{selectedReport.report.development_plan.estimated_timeline}</p>
                        </div>
                      )}
                      {selectedReport.report.development_plan?.estimated_cost && (
                        <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                          <span className="text-gray-500 text-xs">Est. Cost</span>
                          <p className="text-white font-medium">{selectedReport.report.development_plan.estimated_cost}</p>
                        </div>
                      )}
                      {selectedReport.report.gtm_strategy?.primary_channel && (
                        <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                          <span className="text-gray-500 text-xs">GTM Channel</span>
                          <p className="text-white font-medium">{selectedReport.report.gtm_strategy.primary_channel}</p>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => router.push(`/dashboard?id=${selectedIdea}`)}
                      className="btn-primary inline-flex items-center gap-2 text-sm"
                    >
                      View Full Report <ArrowRight className="w-4 h-4" />
                    </button>
                    <a
                      href="/dashboard"
                      className="btn-secondary inline-flex items-center gap-2 text-sm"
                    >
                      Analyze New Idea
                    </a>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
