import { motion } from "framer-motion";
import { 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Bot, 
  User as UserIcon,
  ArrowRight,
  Filter
} from "lucide-react";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import StatusBadge from "./StatusBadge";

const auditEntries = [
  {
    id: "AUD-001",
    timestamp: "2024-01-15 10:45:32",
    action: "Record Approved",
    entity: "Provider #PRV-1023",
    actor: "Dr. Admin",
    actorType: "human",
    details: "Approved specialty correction: Crdiology → Cardiology",
    status: "success",
  },
  {
    id: "AUD-002",
    timestamp: "2024-01-15 10:42:15",
    action: "Auto-Healed",
    entity: "Provider #PRV-1023",
    actor: "Enrichment Agent",
    actorType: "ai",
    details: "Added missing specialty based on NPI registry lookup",
    status: "ai",
  },
  {
    id: "AUD-003",
    timestamp: "2024-01-15 10:38:22",
    action: "Flagged for Review",
    entity: "Provider #PRV-1089",
    actor: "QA Agent",
    actorType: "ai",
    details: "NPI format correction requires human verification",
    status: "warning",
  },
  {
    id: "AUD-004",
    timestamp: "2024-01-15 10:35:41",
    action: "Record Rejected",
    entity: "Provider #PRV-1156",
    actor: "Dr. Admin",
    actorType: "human",
    details: "Address enrichment override - using original value",
    status: "error",
  },
  {
    id: "AUD-005",
    timestamp: "2024-01-15 10:32:18",
    action: "Batch Processed",
    entity: "Batch #892",
    actor: "Validation Agent",
    actorType: "ai",
    details: "47 records validated, 3 flagged for review",
    status: "success",
  },
  {
    id: "AUD-006",
    timestamp: "2024-01-15 10:28:55",
    action: "Data Ingested",
    entity: "providers_jan2024.csv",
    actor: "System",
    actorType: "system",
    details: "1,247 records imported from CSV upload",
    status: "info",
  },
];

const getStatusIcon = (status) => {
  switch (status) {
    case "success": return <CheckCircle className="h-4 w-4 text-emerald-500" />;
    case "error": return <XCircle className="h-4 w-4 text-red-500" />;
    case "warning": return <AlertTriangle className="h-4 w-4 text-amber-500" />;
    case "ai": return <Bot className="h-4 w-4 text-violet-500" />;
    default: return <CheckCircle className="h-4 w-4 text-cyan-500" />;
  }
};

export default function AuditLog() {
  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Input
            placeholder="Search audit logs..."
            className="pl-10"
          />
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">All Actions</Button>
          <Button variant="outline" size="sm">AI Only</Button>
          <Button variant="outline" size="sm">Human Only</Button>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-slate-200" />

        <div className="space-y-4">
          {auditEntries.map((entry, index) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative flex gap-4 ml-6"
            >
              {/* Timeline dot */}
              <div className="absolute -left-6 mt-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-white border-2 border-slate-300">
                <div className="h-1.5 w-1.5 rounded-full bg-slate-400" />
              </div>

              {/* Content */}
              <div className="flex-1 rounded-xl border border-slate-200 bg-white p-4 ml-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="font-medium text-slate-700">{entry.action}</p>
                      <p className="text-sm text-slate-500">{entry.entity}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-slate-400">{entry.timestamp}</span>
                </div>

                <p className="text-sm text-slate-600 mb-3">{entry.details}</p>

                <div className="flex items-center gap-2">
                  {entry.actorType === "ai" ? (
                    <StatusBadge status="ai">
                      <Bot className="h-3 w-3 mr-1" />
                      {entry.actor}
                    </StatusBadge>
                  ) : entry.actorType === "human" ? (
                    <StatusBadge status="info">
                      <UserIcon className="h-3 w-3 mr-1" />
                      {entry.actor}
                    </StatusBadge>
                  ) : (
                    <StatusBadge status="info">{entry.actor}</StatusBadge>
                  )}
                  <span className="text-xs text-slate-400 font-mono">{entry.id}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}