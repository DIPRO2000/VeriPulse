import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

export default function ConfidenceRadial({ score = 94.7, size = 200 }) {
  const data = [
    { name: "score", value: score },
    { name: "remaining", value: 100 - score },
  ];

  const getColor = (score) => {
    if (score >= 90) return "#10b981";
    if (score >= 75) return "#0891b2";
    if (score >= 60) return "#f59e0b";
    return "#ef4444";
  };

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={size * 0.35}
            outerRadius={size * 0.45}
            startAngle={90}
            endAngle={-270}
            paddingAngle={0}
            dataKey="value"
            stroke="none"
          >
            <Cell fill={getColor(score)} />
            <Cell fill="#e2e8f0" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="absolute inset-0 flex flex-col items-center justify-center"
      >
        <span className="text-4xl font-bold text-slate-900">{score}%</span>
        <span className="text-sm text-slate-500">Confidence</span>
      </motion.div>
    </div>
  );
}