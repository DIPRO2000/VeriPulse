import { motion } from "framer-motion";
import { Database, Sparkles, AlertTriangle, TrendingUp } from "lucide-react";
import SystemPulse from "@/Components/SystemPulse";
import MetricCard from "@/Components/MetricCard";
import ConfidenceRadial from "@/Components/ConfidenceRadial";
import ActivityFeed from "@/Components/ActivityFeed";
import AgentPipeline from "@/Components/AgentPipeline";

export default function Dashboard() {
  return (
    <div className="w-full space-y-6 pb-8">
      {/* System Pulse Hero */}
      <SystemPulse />

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Records Processed"
          value="24,847"
          subtitle="Last 24 hours"
          icon={Database}
          variant="teal"
          trend="+12.5%"
          trendUp
        />
        <MetricCard
          title="Self-Healed Data"
          value="1,892"
          subtitle="Corrections applied"
          icon={Sparkles}
          variant="purple"
          trend="+8.2%"
          trendUp
        />
        <MetricCard
          title="Anomalies Detected"
          value="47"
          subtitle="Flagged for review"
          icon={AlertTriangle}
          variant="amber"
          trend="-3.1%"
          trendUp
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-emerald-50 to-white border-emerald-200 p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Overall Confidence</p>
              <p className="text-sm text-slate-400 mt-1">System-wide score</p>
            </div>
            <ConfidenceRadial score={94.7} size={100} />
          </div>
        </motion.div>
      </div>

      {/* Agent Pipeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-2xl border border-slate-200 bg-white p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Agent Execution Pipeline</h2>
            <p className="text-sm text-slate-500">Real-time data flow visualization</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-emerald-600">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            Live Processing
          </div>
        </div>
        <AgentPipeline />
      </motion.div>

      {/* Activity Feed */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-2xl border border-slate-200 bg-white p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Recent AI Activity</h2>
            <p className="text-sm text-slate-500">Latest agent actions and decisions</p>
          </div>
          <button className="text-sm text-violet-600 hover:text-violet-700 font-medium">
            View all →
          </button>
        </div>
        <ActivityFeed />
      </motion.div>
    </div>
  );
}