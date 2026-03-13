'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { BarChart3, Users, Target, Shield, Zap, TrendingUp, ArrowRight, Sparkles, ChevronRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const FEATURES = [
  { icon: BarChart3, title: 'Market Size Analysis', desc: 'TAM, SAM, SOM breakdown with real market data and growth projections.', color: 'from-blue-500 to-cyan-500' },
  { icon: Users, title: 'Customer Persona Generation', desc: 'AI-generated ideal customer profiles with demographics and pain points.', color: 'from-purple-500 to-pink-500' },
  { icon: Target, title: 'Go-To-Market Strategy', desc: 'Actionable launch plan with channel recommendations and timelines.', color: 'from-orange-500 to-red-500' },
  { icon: Shield, title: 'Competitor Analysis', desc: 'Deep dive into existing players, their strengths, weaknesses, and gaps.', color: 'from-emerald-500 to-teal-500' },
  { icon: Zap, title: 'Idea Viability Score', desc: 'Comprehensive 0-10 score with detailed breakdown across key dimensions.', color: 'from-yellow-500 to-orange-500' },
  { icon: TrendingUp, title: 'Revenue & Unit Economics', desc: 'LTV, CAC, pricing strategy, and projected financial performance.', color: 'from-indigo-500 to-purple-500' },
];

const STEPS = [
  { num: '01', title: 'Enter your startup idea', desc: 'Describe your concept and the problem it solves in a few sentences.' },
  { num: '02', title: 'AI analyzes the market', desc: 'Our AI researches competitors, market size, and validates your assumptions.' },
  { num: '03', title: 'Get insights & strategy', desc: 'Receive a comprehensive report with scores, charts, and actionable next steps.' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-950 relative overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 bg-grid-pattern opacity-50 pointer-events-none" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            Powered by Gemini AI & Real-Time Web Research
          </motion.div>

          <motion.h1 variants={fadeUp} custom={1} className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight mb-6">
            <span className="text-white">FounderIQ</span>
            <br />
            <span className="gradient-text">AI Startup Idea Validator</span>
          </motion.h1>

          <motion.p variants={fadeUp} custom={2} className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Turn your startup ideas into validated opportunities. Get comprehensive market analysis,
            competitor insights, and viability scores — all in under a minute.
          </motion.p>

          <motion.div variants={fadeUp} custom={3} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard" className="btn-primary inline-flex items-center gap-2 text-base px-8 py-4">
              Start Validating <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/login" className="btn-secondary inline-flex items-center gap-2 text-base px-8 py-4">
              Sign In
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div variants={fadeUp} custom={4} className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {[
              { value: '10+', label: 'Analysis Dimensions' },
              { value: '<60s', label: 'Per Analysis' },
              { value: 'AI', label: 'Powered Insights' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <motion.p variants={fadeUp} custom={0} className="text-indigo-400 text-sm font-semibold uppercase tracking-wider mb-3">Features</motion.p>
          <motion.h2 variants={fadeUp} custom={1} className="text-3xl sm:text-4xl font-bold text-white mb-4">Everything you need to validate</motion.h2>
          <motion.p variants={fadeUp} custom={2} className="text-gray-400 max-w-xl mx-auto">Comprehensive AI analysis covering every critical aspect of your startup idea.</motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {FEATURES.map((f, i) => (
            <motion.div key={i} variants={fadeUp} custom={i} className="glass-card-hover p-6 group">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <f.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <motion.p variants={fadeUp} custom={0} className="text-indigo-400 text-sm font-semibold uppercase tracking-wider mb-3">How It Works</motion.p>
          <motion.h2 variants={fadeUp} custom={1} className="text-3xl sm:text-4xl font-bold text-white mb-4">Three simple steps</motion.h2>
          <motion.p variants={fadeUp} custom={2} className="text-gray-400 max-w-xl mx-auto">From idea to validated business plan in under a minute.</motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {STEPS.map((step, i) => (
            <motion.div key={i} variants={fadeUp} custom={i} className="relative">
              <div className="glass-card p-8 text-center relative z-10 h-full">
                <div className="text-5xl font-black text-indigo-500/20 mb-4">{step.num}</div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{step.desc}</p>
              </div>
              {i < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 z-20">
                  <ChevronRight className="w-8 h-8 text-indigo-500/30" />
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.div variants={fadeUp} custom={0}>
            <Link href="/dashboard" className="btn-primary inline-flex items-center gap-2 text-base px-8 py-4">
              Try It Now <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
