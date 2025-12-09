import { Link, useLocation } from "react-router-dom";
// import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  Upload, 
  Bot, 
  ClipboardCheck, 
  FileText,
  Activity
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard, page: "" },
  { name: "Data Ingestion", icon: Upload, page: "DataIngestion" },
  { name: "Agent Monitor", icon: Bot, page: "AgentMonitor" },
  { name: "Review Queue", icon: ClipboardCheck, page: "ReviewQueue" },
  { name: "Audit Ledger", icon: FileText, page: "AuditLedger" },
];

export default function Sidebar({ currentPage }) {
  return (
    <div className="flex h-full w-64 flex-col border-r border-slate-200 bg-white">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6 border-b border-slate-100">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-violet-500">
          <Activity className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-slate-900">VERIPULSE</h1>
          <p className="text-xs text-slate-500">Healthcare Data AI</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = currentPage === item.page;
          return (
            <Link
              key={item.name}
              to={(item.page)}
              className={cn(
                "relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all",
                isActive
                  ? "text-violet-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0 rounded-xl bg-violet-50 border border-violet-100"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <item.icon className={cn("relative h-5 w-5", isActive && "text-violet-600")} />
              <span className="relative">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-100 p-4">
        <div className="rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-slate-600">System Health</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-1.5">
            <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: "94%" }} />
          </div>
          <p className="text-xs text-slate-500 mt-2">94% optimal performance</p>
        </div>
      </div>
    </div>
  );
}