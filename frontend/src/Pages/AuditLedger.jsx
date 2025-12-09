import { motion } from "framer-motion";
import { FileText, Download, Calendar } from "lucide-react";
import { Button } from "@/Components/ui/button";
import AuditLog from "@/Components/AuditLog";
import MetricCard from "@/Components/MetricCard";
import { CheckCircle, XCircle, Bot } from "lucide-react";

export default function AuditLedger() {
  return (
    <div className="w-full space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Audit Ledger</h1>
          <p className="text-slate-500 mt-1">Complete history of all data modifications</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Date Range
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <MetricCard
          title="Total Actions"
          value="12,847"
          subtitle="Last 30 days"
          icon={FileText}
          variant="teal"
        />
        <MetricCard
          title="AI Actions"
          value="11,234"
          icon={Bot}
          variant="purple"
        />
        <MetricCard
          title="Human Approvals"
          value="1,489"
          icon={CheckCircle}
          variant="emerald"
        />
        <MetricCard
          title="Rejections"
          value="124"
          icon={XCircle}
          variant="amber"
        />
      </div>

      {/* Audit Log */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-2xl border border-slate-200 bg-white p-6"
      >
        <h2 className="text-lg font-semibold text-slate-900 mb-6">Activity Timeline</h2>
        <AuditLog />
      </motion.div>
    </div>
  );
}