import { motion } from "framer-motion";
import {
  DollarSign, Users, ShoppingCart, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight
} from "lucide-react";

const iconMap = { DollarSign, Users, ShoppingCart, TrendingUp };

const colorMap = {
  cyan: { icon: "text-cyan-400", glow: "shadow-cyan-500/20", ring: "ring-cyan-500/20" },
  violet: { icon: "text-violet-400", glow: "shadow-violet-500/20", ring: "ring-violet-500/20" },
  emerald: { icon: "text-emerald-400", glow: "shadow-emerald-500/20", ring: "ring-emerald-500/20" },
  amber: { icon: "text-amber-400", glow: "shadow-amber-500/20", ring: "ring-amber-500/20" },
};

export default function StatCard({ stat, index, darkMode }) {
  const Icon = iconMap[stat.icon];
  const colors = colorMap[stat.color];
  const isUp = stat.trend === "up";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`relative rounded-2xl border p-5 cursor-default overflow-hidden group transition-all duration-300 ${
        darkMode
          ? `bg-gradient-to-br ${stat.bg} ${stat.border} hover:shadow-xl hover:${colors.glow}`
          : `bg-white border-slate-200 hover:shadow-xl hover:shadow-slate-200/60`
      }`}
    >
      {/* Decorative blob */}
      <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full bg-gradient-to-br opacity-10 group-hover:opacity-20 transition-opacity duration-300 ${
        stat.color === 'cyan' ? 'from-cyan-400 to-cyan-600' :
        stat.color === 'violet' ? 'from-violet-400 to-violet-600' :
        stat.color === 'emerald' ? 'from-emerald-400 to-emerald-600' :
        'from-amber-400 to-amber-600'
      }`} />

      <div className="relative flex items-start justify-between">
        <div>
          <p className={`text-xs font-medium uppercase tracking-wider mb-1 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
            {stat.title}
          </p>
          <p className={`text-3xl font-bold mt-1 mb-2 ${darkMode ? "text-white" : "text-slate-900"}`}
            style={{ fontFamily: "'Syne', sans-serif" }}>
            {stat.value}
          </p>
          <div className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
            isUp
              ? darkMode ? "bg-emerald-500/15 text-emerald-400" : "bg-emerald-50 text-emerald-600"
              : darkMode ? "bg-rose-500/15 text-rose-400" : "bg-rose-50 text-rose-600"
          }`}>
            {isUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {stat.growth} vs last month
          </div>
        </div>

        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ring-1 ${colors.ring} ${
          darkMode ? "bg-slate-800/80" : "bg-slate-50"
        }`}>
          <Icon size={20} className={colors.icon} />
        </div>
      </div>
    </motion.div>
  );
}
