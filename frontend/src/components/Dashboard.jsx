'use client';

import { motion } from 'framer-motion';
import OverviewSection from '@/components/sections/OverviewSection';
import MarketSection from '@/components/sections/MarketSection';
import CompetitorsSection from '@/components/sections/CompetitorsSection';
import SolutionsSection from '@/components/sections/SolutionsSection';
import UnitEconomicsSection from '@/components/sections/UnitEconomicsSection';
import SDGSection from '@/components/sections/SDGSection';
import DevelopmentSection from '@/components/sections/DevelopmentSection';
import GTMSection from '@/components/sections/GTMSection';
import RiskSection from '@/components/sections/RiskSection';
import ScoreSection from '@/components/sections/ScoreSection';
import ChatPanel from '@/components/ChatPanel';
import CustomerSegmentsChart from '@/components/charts/CustomerSegmentsChart';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.05, duration: 0.5 },
  }),
};

export default function Dashboard({ report }) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="pt-2 space-y-6"
    >
      <motion.div variants={fadeUp} custom={0} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <OverviewSection report={report} />
        </div>
        <div>
          <ScoreSection score={report.startup_score} breakdown={report.score_breakdown} />
        </div>
      </motion.div>

      <motion.div variants={fadeUp} custom={1}>
        <MarketSection marketSize={report.market_size} marketGrowth={report.market_growth} />
      </motion.div>

      <motion.div variants={fadeUp} custom={2}>
        <UnitEconomicsSection unitEconomics={report.unit_economics} />
      </motion.div>

      <motion.div variants={fadeUp} custom={3} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CompetitorsSection competitors={report.competitors} />
        <SolutionsSection solutions={report.existing_solutions} opportunity={report.opportunity} />
      </motion.div>

      <motion.div variants={fadeUp} custom={4}>
        <CustomerSegmentsChart report={report} />
      </motion.div>

      <motion.div variants={fadeUp} custom={5}>
        <SDGSection sdgImpacts={report.sdg_impact} />
      </motion.div>

      <motion.div variants={fadeUp} custom={6}>
        <DevelopmentSection
          complexity={report.complexity}
          timeline={report.development_timeline}
          totalMonths={report.total_development_months}
          team={report.team_required}
          costs={report.cost_estimate}
          totalCost={report.total_cost}
        />
      </motion.div>

      <motion.div variants={fadeUp} custom={7} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GTMSection strategy={report.gtm_strategy} />
        <RiskSection risks={report.risks} />
      </motion.div>

      <motion.div variants={fadeUp} custom={8}>
        <ChatPanel ideaId={report.idea_id} ideaTitle={report.idea} />
      </motion.div>
    </motion.div>
  );
}
