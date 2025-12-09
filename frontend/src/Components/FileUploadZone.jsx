import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileJson, FileSpreadsheet, Check, Loader2, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/Components/ui/button";
import StatusBadge from "./StatusBadge";

export default function FileUploadZone() {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer?.files || []);
    if (files.length > 0) {
      const newFiles = files.map((file) => ({
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: file.size,
        type: file.name.endsWith(".csv") ? "csv" : "json",
        status: "processing",
        progress: 0,
      }));
      setUploadedFiles((prev) => [...prev, ...newFiles]);

      // Simulate processing
      newFiles.forEach((file) => {
        simulateProcessing(file.id);
      });
    }
  }, []);

  const simulateProcessing = (fileId) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 20;
      if (progress >= 100) {
        clearInterval(interval);
        setUploadedFiles((prev) =>
          prev.map((f) =>
            f.id === fileId ? { ...f, status: "complete", progress: 100 } : f
          )
        );
      } else {
        setUploadedFiles((prev) =>
          prev.map((f) => (f.id === fileId ? { ...f, progress } : f))
        );
      }
    }, 500);
  };

  const removeFile = (fileId) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  return (
    <div className="space-y-6">
      {/* Drop Zone */}
      <motion.div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        animate={{ scale: isDragging ? 1.02 : 1 }}
        className={cn(
          "relative rounded-2xl border-2 border-dashed p-12 text-center transition-all cursor-pointer",
          isDragging
            ? "border-violet-400 bg-violet-50"
            : "border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-slate-100"
        )}
      >
        <input
          type="file"
          accept=".csv,.json"
          multiple
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={(e) => {
            const files = Array.from(e.target.files || []);
            if (files.length > 0) {
              const newFiles = files.map((file) => ({
                id: Math.random().toString(36).substr(2, 9),
                name: file.name,
                size: file.size,
                type: file.name.endsWith(".csv") ? "csv" : "json",
                status: "processing",
                progress: 0,
              }));
              setUploadedFiles((prev) => [...prev, ...newFiles]);
              newFiles.forEach((file) => simulateProcessing(file.id));
            }
          }}
        />

        <div className="flex flex-col items-center">
          <motion.div
            animate={{ y: isDragging ? -5 : 0 }}
            className={cn(
              "mb-4 rounded-2xl p-4",
              isDragging ? "bg-violet-100" : "bg-white border border-slate-200"
            )}
          >
            <Upload className={cn("h-8 w-8", isDragging ? "text-violet-600" : "text-slate-400")} />
          </motion.div>
          <h3 className="text-lg font-semibold text-slate-700 mb-2">
            {isDragging ? "Drop your files here" : "Drag & drop your data files"}
          </h3>
          <p className="text-sm text-slate-500 mb-4">or click to browse</p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <FileSpreadsheet className="h-4 w-4 text-emerald-500" />
              <span>CSV</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <FileJson className="h-4 w-4 text-amber-500" />
              <span>JSON</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Uploaded Files */}
      <AnimatePresence>
        {uploadedFiles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-3"
          >
            {uploadedFiles.map((file) => (
              <motion.div
                key={file.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className={cn(
                  "rounded-lg p-2",
                  file.type === "csv" ? "bg-emerald-100" : "bg-amber-100"
                )}>
                  {file.type === "csv" ? (
                    <FileSpreadsheet className="h-5 w-5 text-emerald-600" />
                  ) : (
                    <FileJson className="h-5 w-5 text-amber-600" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-slate-700 truncate">
                      {file.name}
                    </span>
                    <span className="text-xs text-slate-400">{formatSize(file.size)}</span>
                  </div>

                  {file.status === "processing" ? (
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-cyan-500 to-violet-500 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${file.progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-500">{Math.round(file.progress)}%</span>
                    </div>
                  ) : (
                    <StatusBadge status="success">Processed</StatusBadge>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {file.status === "processing" ? (
                    <Loader2 className="h-4 w-4 text-violet-500 animate-spin" />
                  ) : (
                    <Check className="h-4 w-4 text-emerald-500" />
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-400 hover:text-slate-600"
                    onClick={() => removeFile(file.id)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}