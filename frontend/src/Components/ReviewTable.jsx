import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronRight, Check, X, AlertTriangle, ArrowRight } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { cn } from "@/lib/utils";
import StatusBadge from "./StatusBadge";

const reviewItems = [
  {
    id: "PRV-1023",
    provider: "Dr. John Smith",
    field: "Specialty",
    before: "Crdiology",
    after: "Cardiology",
    confidence: 98.5,
    agent: "Enrichment Agent",
    timestamp: "2024-01-15 10:42:15",
    type: "typo",
  },
  {
    id: "PRV-1089",
    provider: "Dr. Sarah Johnson",
    field: "NPI Number",
    before: "123456789",
    after: "1234567890",
    confidence: 92.1,
    agent: "Validation Agent",
    timestamp: "2024-01-15 10:38:22",
    type: "format",
  },
  {
    id: "PRV-1156",
    provider: "Metro Health Clinic",
    field: "Address",
    before: "123 Main St, NY",
    after: "123 Main Street, New York, NY 10001",
    confidence: 87.3,
    agent: "Enrichment Agent",
    timestamp: "2024-01-15 10:35:41",
    type: "enrichment",
  },
  {
    id: "PRV-1201",
    provider: "Dr. Michael Chen",
    field: "Phone",
    before: "5551234567",
    after: "(555) 123-4567",
    confidence: 99.9,
    agent: "Validation Agent",
    timestamp: "2024-01-15 10:32:18",
    type: "format",
  },
  {
    id: "PRV-1245",
    provider: "Dr. Emily Davis",
    field: "Taxonomy Code",
    before: "",
    after: "207R00000X",
    confidence: 76.8,
    agent: "Enrichment Agent",
    timestamp: "2024-01-15 10:28:55",
    type: "missing",
  },
];

const ReviewRow = ({ item, onApprove, onReject }) => {
  const [expanded, setExpanded] = useState(false);

  const getTypeColor = (type) => {
    switch (type) {
      case "typo": return "warning";
      case "format": return "info";
      case "enrichment": return "ai";
      case "missing": return "warning";
      default: return "info";
    }
  };

  return (
    <div className="border-b border-slate-100 last:border-0">
      <div
        className="flex items-center gap-4 p-4 hover:bg-slate-50 cursor-pointer transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <button className="text-slate-400">
          {expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </button>

        <div className="w-24">
          <span className="font-mono text-sm text-slate-600">{item.id}</span>
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-slate-700 truncate">{item.provider}</p>
          <p className="text-xs text-slate-500">{item.field}</p>
        </div>

        <StatusBadge status={getTypeColor(item.type)}>
          {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
        </StatusBadge>

        <div className="w-24 text-right">
          <span className={cn(
            "text-sm font-medium",
            item.confidence >= 90 ? "text-emerald-600" :
            item.confidence >= 75 ? "text-amber-600" : "text-red-600"
          )}>
            {item.confidence}%
          </span>
        </div>

        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <Button
            size="sm"
            variant="ghost"
            className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
            onClick={() => onApprove(item.id)}
          >
            <Check className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="text-red-600 hover:text-red-700 hover:bg-red-50"
            onClick={() => onReject(item.id)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-12 pb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Before */}
                <div className="rounded-xl border border-red-100 bg-red-50/50 p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="h-2 w-2 rounded-full bg-red-400" />
                    <span className="text-xs font-medium text-red-600 uppercase tracking-wider">
                      Raw Input
                    </span>
                  </div>
                  <p className="font-mono text-sm text-slate-700 bg-white rounded-lg p-3 border border-red-100">
                    {item.before || <span className="text-slate-400 italic">Empty</span>}
                  </p>
                </div>

                {/* After */}
                <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span className="text-xs font-medium text-emerald-600 uppercase tracking-wider">
                      AI Healed
                    </span>
                  </div>
                  <p className="font-mono text-sm text-slate-700 bg-white rounded-lg p-3 border border-emerald-100">
                    {item.after}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-4">
                  <span>Processed by: <span className="text-violet-600 font-medium">{item.agent}</span></span>
                  <span>•</span>
                  <span className="font-mono">{item.timestamp}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline" className="border-emerald-200 text-emerald-600 hover:bg-emerald-50">
                    <Check className="h-3 w-3 mr-1" />
                    Approve Fix
                  </Button>
                  <Button size="sm" variant="outline" className="border-red-200 text-red-600 hover:bg-red-50">
                    <X className="h-3 w-3 mr-1" />
                    Reject/Override
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function ReviewTable() {
  const [items, setItems] = useState(reviewItems);

  const handleApprove = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleReject = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-4 px-4 py-3 bg-slate-50 border-b border-slate-200">
        <div className="w-8" />
        <div className="w-24 text-xs font-medium text-slate-500 uppercase tracking-wider">ID</div>
        <div className="flex-1 text-xs font-medium text-slate-500 uppercase tracking-wider">Provider / Field</div>
        <div className="w-24 text-xs font-medium text-slate-500 uppercase tracking-wider">Type</div>
        <div className="w-24 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Confidence</div>
        <div className="w-20 text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</div>
      </div>

      {/* Rows */}
      <div>
        {items.map((item) => (
          <ReviewRow
            key={item.id}
            item={item}
            onApprove={handleApprove}
            onReject={handleReject}
          />
        ))}
      </div>

      {items.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-slate-400">
          <Check className="h-12 w-12 mb-4 text-emerald-400" />
          <p className="text-lg font-medium text-slate-600">All caught up!</p>
          <p className="text-sm">No records require review at this time.</p>
        </div>
      )}
    </div>
  );
}