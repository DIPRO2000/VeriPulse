import { motion } from "framer-motion";
import { Activity, CheckCircle } from "lucide-react";

export default function SystemPulse() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-600 via-violet-600 to-cyan-600 p-6 md:p-8 text-white"
    >
      {/* Animated background */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <motion.path
            d="M0,50 Q25,30 50,50 T100,50"
            fill="none"
            stroke="white"
            strokeWidth="0.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
          <motion.path
            d="M0,60 Q25,40 50,60 T100,60"
            fill="none"
            stroke="white"
            strokeWidth="0.3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "linear", delay: 0.5 }}
          />
        </svg>
      </div>

      <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4 md:gap-6">
          <div className="relative">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full bg-white/20"
            />
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
              <Activity className="h-8 w-8" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold">System Pulse</h2>
            <div className="flex items-center gap-2 mt-1">
              <CheckCircle className="h-4 w-4 text-emerald-300" />
              <span className="text-cyan-100">All Agents Operational</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-8">
          <div className="text-right">
            <p className="text-3xl font-bold">99.7%</p>
            <p className="text-sm text-cyan-200">Uptime</p>
          </div>
          <div className="w-px h-12 bg-white/20" />
          <div className="text-right">
            <p className="text-3xl font-bold">47ms</p>
            <p className="text-sm text-cyan-200">Avg. Response</p>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute -right-8 -bottom-8 h-32 w-32 rounded-full bg-white/5" />
      <div className="absolute -right-4 -bottom-4 h-24 w-24 rounded-full bg-white/5" />
    </motion.div>
  );
}