import { cn } from "@/lib/utils";

const variants = {
  success: "bg-emerald-50 text-emerald-700 border-emerald-200",
  warning: "bg-amber-50 text-amber-700 border-amber-200",
  error: "bg-red-50 text-red-700 border-red-200",
  info: "bg-cyan-50 text-cyan-700 border-cyan-200",
  ai: "bg-violet-50 text-violet-700 border-violet-200",
};

export default function StatusBadge({ status, children, className, pulse }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full border",
        variants[status] || variants.info,
        className
      )}
    >
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span
            className={cn(
              "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
              status === "success" && "bg-emerald-400",
              status === "warning" && "bg-amber-400",
              status === "error" && "bg-red-400",
              status === "info" && "bg-cyan-400",
              status === "ai" && "bg-violet-400"
            )}
          />
          <span
            className={cn(
              "relative inline-flex rounded-full h-2 w-2",
              status === "success" && "bg-emerald-500",
              status === "warning" && "bg-amber-500",
              status === "error" && "bg-red-500",
              status === "info" && "bg-cyan-500",
              status === "ai" && "bg-violet-500"
            )}
          />
        </span>
      )}
      {children}
    </span>
  );
}