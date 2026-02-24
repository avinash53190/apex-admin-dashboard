import { motion } from "framer-motion";
import StatCard from "./StatCard";
import Charts from "./Charts";
import DataTable from "./DataTable";
import { statsData } from "./mockData";
import { Activity, ArrowRight } from "lucide-react";

export default function Dashboard({ darkMode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* Page header */}
      <div className="flex items-start justify-between">
        <div>
          <h1
            className={`text-2xl font-bold ${darkMode ? "text-white" : "text-slate-900"}`}
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Dashboard
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Welcome back, Alex — here's what's happening today.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className={`flex items-center gap-2 text-xs px-3 py-1.5 rounded-xl ${
            darkMode ? "bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/25" : "bg-emerald-50 text-emerald-600"
          }`}>
            <Activity size={12} className="animate-pulse" />
            All systems normal
          </div>
          <button className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl font-medium transition-colors ${
            darkMode
              ? "bg-cyan-500/15 text-cyan-400 hover:bg-cyan-500/25 ring-1 ring-cyan-500/25"
              : "bg-cyan-50 text-cyan-600 hover:bg-cyan-100"
          }`}>
            Full Report
            <ArrowRight size={12} />
          </button>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statsData.map((stat, i) => (
          <StatCard key={stat.id} stat={stat} index={i} darkMode={darkMode} />
        ))}
      </div>

      {/* Charts */}
      <Charts darkMode={darkMode} />

      {/* Table */}
      <DataTable darkMode={darkMode} />
    </motion.div>
  );
}
