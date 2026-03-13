'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Send, Lightbulb } from 'lucide-react';

const EXAMPLES = [
  {
    idea: 'AI crop disease detection app',
    problem: 'Farmers in developing countries detect crop diseases too late, causing massive crop loss and reduced income.',
  },
  {
    idea: 'AI-powered personalized learning platform',
    problem: 'Students learn at different paces but traditional classrooms teach at one speed, causing many students to fall behind.',
  },
  {
    idea: 'Blockchain-based supply chain transparency tool',
    problem: 'Consumers cannot verify the authenticity or ethical sourcing of products they purchase.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5 },
  }),
};

export default function IdeaForm({ onSubmit, error }) {
  const [idea, setIdea] = useState('');
  const [problem, setProblem] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (idea.trim() && problem.trim()) {
      onSubmit(idea.trim(), problem.trim());
    }
  };

  const loadExample = (ex) => {
    setIdea(ex.idea);
    setProblem(ex.problem);
  };

  return (
    <div className="max-w-2xl mx-auto pt-8">
      <motion.div
        initial="hidden"
        animate="visible"
        className="text-center mb-10"
      >
        <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4" />
          Powered by Gemini AI
        </motion.div>
        <motion.h2 variants={fadeUp} custom={1} className="text-3xl sm:text-4xl font-bold text-white mb-3">
          Describe your startup idea
        </motion.h2>
        <motion.p variants={fadeUp} custom={2} className="text-gray-400 text-base max-w-lg mx-auto">
          Get a comprehensive AI-powered feasibility report with market analysis, competitor insights, unit economics, and an overall startup score.
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="glass-card p-6 sm:p-8"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="idea" className="block text-sm font-semibold text-gray-200 mb-2">Startup Idea</label>
            <input
              id="idea"
              type="text"
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="e.g., AI crop disease detection app"
              className="input-dark"
              required
            />
          </div>

          <div>
            <label htmlFor="problem" className="block text-sm font-semibold text-gray-200 mb-2">Problem Statement</label>
            <textarea
              id="problem"
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              placeholder="Describe the problem your startup solves..."
              rows={4}
              className="input-dark resize-none"
              required
            />
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>
          )}

          <button
            type="submit"
            disabled={!idea.trim() || !problem.trim()}
            className="w-full btn-primary flex items-center justify-center gap-2 py-3.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
            Analyze Idea
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/5">
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="w-4 h-4 text-gray-500" />
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Try an example</p>
          </div>
          <div className="space-y-2">
            {EXAMPLES.map((ex, i) => (
              <button key={i} onClick={() => loadExample(ex)} className="w-full text-left p-3 rounded-lg border border-white/5 hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all group">
                <p className="text-sm font-medium text-gray-300 group-hover:text-indigo-300">{ex.idea}</p>
                <p className="text-xs text-gray-600 mt-0.5 line-clamp-1">{ex.problem}</p>
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
