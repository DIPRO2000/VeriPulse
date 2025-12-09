import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Upload, 
  Shield, 
  Sparkles, 
  CheckCircle2, 
  Gauge, 
  Database,
  X,
  Activity,
  Clock,
  Zap
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/Components/ui/button";
import StatusBadge from "./StatusBadge";

const agents = [
  {
    id: "input",
    name: "Input Layer",
    icon: Upload,
    status: "active",
    color: "cyan",
    processed: 1247,
    description: "Data ingestion & OCR processing",
  },
  {
    id: "validation",
    name: "Validation Agent",
    icon: Shield,
    status: "active",
    color: "violet",
    processed: 1189,
    description: "Schema validation & format checking",
    logs: [
      { time: "10:42:15", action: "Validated NPI format for batch #892" },
      { time: "10:42:12", action: "Flagged invalid date format in record #4521" },
      { time: "10:41:58", action: "Corrected phone number format (47 records)" },
    ],
  },
  {
    id: "enrichment",
    name: "Enrichment Agent",
    icon: Sparkles,
    status: "active",
    color: "violet",
    processed: 1156,
    description: "Data enhancement & missing field completion",
    logs: [
      { time: "10:42:18", action: "Added specialty 'Cardiology' to Provider #1023" },
      { time: "10:42:05", action: "Verified address via USPS for Clinic #445" },
      { time: "10:41:42", action: "Enriched taxonomy codes for 12 providers" },
    ],
  },
  {
    id: "qa",
    name: "QA Agent",
    icon: CheckCircle2,
    status: "active",
    color: "violet",
    processed: 1134,
    description: "Quality assurance & duplicate detection",
    logs: [
      { time: "10:42:20", action: "Flagged potential duplicate: Dr. Smith / Dr. J. Smith" },
      { time: "10:41:55", action: "Verified cross-references for 89 records" },
      { time: "10:41:30", action: "Quality score: 97.2% for batch #891" },
    ],
  },
  {
    id: "confidence",
    name: "Confidence Engine",
    icon: Gauge,
    status: "active",
    color: "emerald",
    processed: 1098,
    description: "Confidence scoring & routing decisions",
  },
  {
    id: "store",
    name: "Unified Store",
    icon: Database,
    status: "active",
    color: "cyan",
    processed: 1067,
    description: "Final validated data repository",
  },
];

const FlowingLine = ({ active }) => (
  <div className="relative h-1 w-16 mx-2 hidden md:block">
    <div className="absolute inset-0 bg-slate-200 rounded-full" />
    {active && (
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-violet-400 to-cyan-400 rounded-full"
        initial={{ x: "-100%" }}
        animate={{ x: "100%" }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
          ease: "linear",
        }}
        style={{ width: "50%" }}
      />
    )}
  </div>
);

const AgentNode = ({ agent, isSelected, onClick }) => {
  const colorClasses = {
    cyan: {
      bg: "bg-cyan-50 group-hover:bg-cyan-100",
      border: "border-cyan-200 group-hover:border-cyan-300",
      icon: "bg-cyan-500",
      ring: "ring-cyan-500/20",
    },
    violet: {
      bg: "bg-violet-50 group-hover:bg-violet-100",
      border: "border-violet-200 group-hover:border-violet-300",
      icon: "bg-violet-500",
      ring: "ring-violet-500/20",
    },
    emerald: {
      bg: "bg-emerald-50 group-hover:bg-emerald-100",
      border: "border-emerald-200 group-hover:border-emerald-300",
      icon: "bg-emerald-500",
      ring: "ring-emerald-500/20",
    },
  };

  const colors = colorClasses[agent.color];

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "group relative flex flex-col items-center p-4 rounded-2xl border-2 transition-all cursor-pointer",
        colors.bg,
        colors.border,
        isSelected && `ring-4 ${colors.ring}`
      )}
    >
      <div className={cn("p-3 rounded-xl text-white mb-3", colors.icon)}>
        <agent.icon className="h-5 w-5" />
      </div>
      <span className="text-sm font-semibold text-slate-700 text-center">{agent.name}</span>
      <span className="text-xs text-slate-500 mt-1 font-mono">{agent.processed.toLocaleString()}</span>
      
      {/* Pulse indicator */}
      <div className="absolute -top-1 -right-1">
        <span className="relative flex h-3 w-3">
          <span className={cn(
            "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
            agent.color === "cyan" && "bg-cyan-400",
            agent.color === "violet" && "bg-violet-400",
            agent.color === "emerald" && "bg-emerald-400"
          )} />
          <span className={cn(
            "relative inline-flex rounded-full h-3 w-3",
            agent.color === "cyan" && "bg-cyan-500",
            agent.color === "violet" && "bg-violet-500",
            agent.color === "emerald" && "bg-emerald-500"
          )} />
        </span>
      </div>
    </motion.button>
  );
};

export default function AgentPipeline() {
  const [selectedAgent, setSelectedAgent] = useState(null);

  return (
    <div className="relative">
      {/* Pipeline Visualization */}
      <div className="flex flex-wrap items-center justify-center gap-2 md:gap-0">
        {agents.map((agent, index) => (
          <div key={agent.id} className="flex items-center">
            <AgentNode
              agent={agent}
              isSelected={selectedAgent?.id === agent.id}
              onClick={() => setSelectedAgent(selectedAgent?.id === agent.id ? null : agent)}
            />
            {index < agents.length - 1 && <FlowingLine active />}
          </div>
        ))}
      </div>

      {/* Agent Detail Panel */}
      <AnimatePresence>
        {selectedAgent && selectedAgent.logs && (
          <motion.div
            initial={{ opacity: 0, y: 20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: 20, height: 0 }}
            className="mt-6 overflow-hidden"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-violet-100">
                    <selectedAgent.icon className="h-5 w-5 text-violet-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{selectedAgent.name}</h3>
                    <p className="text-sm text-slate-500">{selectedAgent.description}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSelectedAgent(null)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
                  <Activity className="h-4 w-4 text-slate-400" />
                  <div>
                    <p className="text-xs text-slate-500">Status</p>
                    <p className="text-sm font-medium text-emerald-600">Active</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
                  <Zap className="h-4 w-4 text-slate-400" />
                  <div>
                    <p className="text-xs text-slate-500">Throughput</p>
                    <p className="text-sm font-medium text-slate-700">1,247/hr</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
                  <Clock className="h-4 w-4 text-slate-400" />
                  <div>
                    <p className="text-xs text-slate-500">Avg. Latency</p>
                    <p className="text-sm font-medium text-slate-700">45ms</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-slate-700 mb-3">Recent Activity</h4>
                <div className="space-y-2">
                  {selectedAgent.logs.map((log, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 p-3 rounded-lg bg-slate-50"
                    >
                      <span className="font-mono text-xs text-slate-400 whitespace-nowrap">
                        {log.time}
                      </span>
                      <span className="text-sm text-slate-600">{log.action}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}