import { motion, AnimatePresence } from "framer-motion";
import { Bot, CheckCircle, AlertTriangle, Sparkles, Shield } from "lucide-react";
import StatusBadge from "./StatusBadge";

const activities = [
  {
    id: 1,
    agent: "Enrichment Agent",
    action: 'Added missing specialty "Cardiology" to Provider #1023',
    time: "2 min ago",
    type: "ai",
    icon: Sparkles,
  },
  {
    id: 2,
    agent: "Validation Agent",
    action: "Corrected NPI format for 47 records in batch #892",
    time: "5 min ago",
    type: "success",
    icon: CheckCircle,
  },
  {
    id: 3,
    agent: "QA Agent",
    action: "Flagged potential duplicate: Dr. Smith / Dr. J. Smith",
    time: "8 min ago",
    type: "warning",
    icon: AlertTriangle,
  },
  {
    id: 4,
    agent: "Confidence Engine",
    action: "Elevated batch #891 to 98.2% confidence score",
    time: "12 min ago",
    type: "success",
    icon: Shield,
  },
  {
    id: 5,
    agent: "Enrichment Agent",
    action: 'Verified address against USPS database for Clinic #445',
    time: "15 min ago",
    type: "ai",
    icon: Bot,
  },
];

export default function ActivityFeed() {
  return (
    <div className="space-y-3">
      <AnimatePresence>
        {activities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group flex items-start gap-4 rounded-xl border border-slate-100 bg-white p-4 transition-all hover:border-slate-200 hover:shadow-sm"
          >
            <div className={`rounded-lg p-2 ${
              activity.type === "ai" ? "bg-violet-100 text-violet-600" :
              activity.type === "success" ? "bg-emerald-100 text-emerald-600" :
              "bg-amber-100 text-amber-600"
            }`}>
              <activity.icon className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <StatusBadge status={activity.type}>{activity.agent}</StatusBadge>
              </div>
              <p className="text-sm text-slate-600 truncate">{activity.action}</p>
            </div>
            <span className="text-xs text-slate-400 whitespace-nowrap">{activity.time}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}