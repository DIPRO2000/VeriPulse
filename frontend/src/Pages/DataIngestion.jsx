import { motion } from "framer-motion";
import { Upload, FileSpreadsheet, Globe, Clock, CheckCircle2, Loader2 } from "lucide-react";
import FileUploadZone from "@/Components/FileUploadZone";
import StatusBadge from "@/Components/StatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";

const recentIngestions = [
  { name: "providers_jan2024.csv", records: 1247, status: "complete", time: "10 min ago" },
  { name: "facilities_update.json", records: 89, status: "processing", time: "2 min ago" },
  { name: "npi_registry_sync.csv", records: 5420, status: "complete", time: "1 hour ago" },
];

export default function DataIngestion() {
  return (
    <div className="w-full space-y-6 pb-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Data Ingestion</h1>
        <p className="text-slate-500 mt-1">Upload and process healthcare data files</p>
      </div>

      {/* Upload Zone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <FileUploadZone />
      </motion.div>

      {/* Processing Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-slate-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-500 flex items-center gap-2">
                <div className="p-2 rounded-lg bg-cyan-100">
                  <Upload className="h-4 w-4 text-cyan-600" />
                </div>
                Upload Queue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-slate-900">3</p>
              <p className="text-sm text-slate-500">Files pending</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-slate-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-500 flex items-center gap-2">
                <div className="p-2 rounded-lg bg-violet-100">
                  <FileSpreadsheet className="h-4 w-4 text-violet-600" />
                </div>
                OCR Processing
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 text-violet-500 animate-spin" />
                <span className="text-sm text-slate-600">Active</span>
              </div>
              <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-violet-500 to-cyan-500"
                  initial={{ width: 0 }}
                  animate={{ width: "67%" }}
                  transition={{ duration: 1 }}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-slate-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-500 flex items-center gap-2">
                <div className="p-2 rounded-lg bg-emerald-100">
                  <Globe className="h-4 w-4 text-emerald-600" />
                </div>
                Data Normalization
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span className="text-sm text-slate-600">Ready</span>
              </div>
              <p className="text-sm text-slate-500 mt-2">Awaiting OCR completion</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Ingestions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-2xl border border-slate-200 bg-white p-6"
      >
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Recent Ingestions</h2>
        <div className="space-y-3">
          {recentIngestions.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:border-slate-200 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-lg bg-slate-100">
                  <FileSpreadsheet className="h-5 w-5 text-slate-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-700">{file.name}</p>
                  <p className="text-sm text-slate-500">{file.records.toLocaleString()} records</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <StatusBadge 
                  status={file.status === "complete" ? "success" : "ai"}
                  pulse={file.status === "processing"}
                >
                  {file.status === "complete" ? "Complete" : "Processing"}
                </StatusBadge>
                <div className="flex items-center gap-1 text-sm text-slate-400">
                  <Clock className="h-3 w-3" />
                  {file.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}