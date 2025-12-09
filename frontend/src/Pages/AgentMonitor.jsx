import { motion } from "framer-motion";
import { 
  Shield, 
  Sparkles, 
  CheckCircle2, 
  Gauge, 
  Activity,
  Clock,
  Zap,
  TrendingUp,
  AlertTriangle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";
import AgentPipeline from "@/Components/AgentPipeline";
import StatusBadge from "@/Components/StatusBadge";

const performanceData = [
  { time: "00:00", validation: 1200, enrichment: 1100, qa: 1050 },
  { time: "04:00", validation: 1350, enrichment: 1250, qa: 1180 },
  { time: "08:00", validation: 1800, enrichment: 1650, qa: 1580 },
  { time: "12:00", validation: 2100, enrichment: 1900, qa: 1850 },
  { time: "16:00", validation: 1950, enrichment: 1780, qa: 1720 },
  { time: "20:00", validation: 1600, enrichment: 1480, qa: 1420 },
];

const agents = [
  {
    name: "Validation Agent",
    icon: Shield,
    status: "active",
    color: "violet",
    throughput: "1,892/hr",
    latency: "42ms",
    successRate: "99.2%",
    lastAction: "NPI format correction",
  },
  {
    name: "Enrichment Agent",
    icon: Sparkles,
    status: "active",
    color: "violet",
    throughput: "1,756/hr",
    latency: "78ms",
    successRate: "97.8%",
    lastAction: "Specialty lookup",
  },
  {
    name: "QA Agent",
    icon: CheckCircle2,
    status: "active",
    color: "violet",
    throughput: "1,634/hr",
    latency: "56ms",
    successRate: "98.5%",
    lastAction: "Duplicate detection",
  },
  {
    name: "Confidence Engine",
    icon: Gauge,
    status: "active",
    color: "emerald",
    throughput: "1,589/hr",
    latency: "23ms",
    successRate: "100%",
    lastAction: "Score calculation",
  },
];

export default function AgentMonitor() {
  return (
    <div className="w-full space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Agent Monitor</h1>
          <p className="text-slate-500 mt-1">Real-time AI agent performance tracking</p>
        </div>
        <StatusBadge status="success" pulse>All Systems Operational</StatusBadge>
      </div>

      {/* Pipeline Visualization */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-slate-200 bg-white p-6"
      >
        <h2 className="text-lg font-semibold text-slate-900 mb-6">Execution Pipeline</h2>
        <AgentPipeline />
      </motion.div>

      {/* Performance Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-2xl border border-slate-200 bg-white p-6"
      >
        <h2 className="text-lg font-semibold text-slate-900 mb-6">Agent Throughput (24h)</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="colorValidation" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorEnrichment" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0891b2" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#0891b2" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorQA" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
              />
              <Area type="monotone" dataKey="validation" stroke="#8b5cf6" fill="url(#colorValidation)" strokeWidth={2} />
              <Area type="monotone" dataKey="enrichment" stroke="#0891b2" fill="url(#colorEnrichment)" strokeWidth={2} />
              <Area type="monotone" dataKey="qa" stroke="#10b981" fill="url(#colorQA)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-8 mt-4">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-violet-500" />
            <span className="text-sm text-slate-600">Validation</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-cyan-600" />
            <span className="text-sm text-slate-600">Enrichment</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-emerald-500" />
            <span className="text-sm text-slate-600">QA</span>
          </div>
        </div>
      </motion.div>

      {/* Agent Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {agents.map((agent, index) => (
          <motion.div
            key={agent.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
          >
            <Card className="border-slate-200 hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl ${
                      agent.color === "violet" ? "bg-violet-100" : "bg-emerald-100"
                    }`}>
                      <agent.icon className={`h-5 w-5 ${
                        agent.color === "violet" ? "text-violet-600" : "text-emerald-600"
                      }`} />
                    </div>
                    <CardTitle className="text-base">{agent.name}</CardTitle>
                  </div>
                  <StatusBadge status="success" pulse>Active</StatusBadge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 mt-2">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-500">Throughput</p>
                      <p className="text-sm font-medium text-slate-700">{agent.throughput}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-500">Latency</p>
                      <p className="text-sm font-medium text-slate-700">{agent.latency}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-500">Success</p>
                      <p className="text-sm font-medium text-emerald-600">{agent.successRate}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <p className="text-xs text-slate-500">Last action: <span className="text-slate-700">{agent.lastAction}</span></p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}