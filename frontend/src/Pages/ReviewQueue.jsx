import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle, Clock, Filter, SortAsc } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/Components/ui/select";
import ReviewTable from "@/Components/ReviewTable";
import MetricCard from "@/Components/MetricCard";

export default function ReviewQueue() {
  return (
    <div className="w-full space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Human-in-the-Loop Review</h1>
          <p className="text-slate-500 mt-1">Review and approve AI-suggested corrections</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <CheckCircle className="h-4 w-4 mr-2 text-emerald-500" />
            Approve All High Confidence
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <MetricCard
          title="Pending Review"
          value="47"
          icon={AlertTriangle}
          variant="amber"
        />
        <MetricCard
          title="Approved Today"
          value="234"
          icon={CheckCircle}
          variant="emerald"
          trend="+18%"
          trendUp
        />
        <MetricCard
          title="Avg. Review Time"
          value="12s"
          icon={Clock}
          variant="teal"
        />
        <MetricCard
          title="Accuracy Rate"
          value="97.8%"
          subtitle="AI suggestions"
          variant="purple"
        />
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
      >
        <div className="relative flex-1 max-w-md">
          <Input
            placeholder="Search by provider, ID, or field..."
            className="pl-10"
          />
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        </div>
        <div className="flex items-center gap-3">
          <Select defaultValue="all">
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Correction Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="typo">Typo Correction</SelectItem>
              <SelectItem value="format">Format Fix</SelectItem>
              <SelectItem value="enrichment">Data Enrichment</SelectItem>
              <SelectItem value="missing">Missing Data</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="confidence">
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="confidence">Confidence Score</SelectItem>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
              <SelectItem value="provider">Provider Name</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </motion.div>

      {/* Review Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <ReviewTable />
      </motion.div>
    </div>
  );
}