import { useState } from "react";
import { motion } from "framer-motion";
import { MoreHorizontal, ArrowUpDown, ChevronUp, ChevronDown } from "lucide-react";
import { recentUsers } from "./mockData";

const statusConfig = {
  Active: {
    dot: "bg-emerald-400",
    badge: "bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30",
  },
  Pending: {
    dot: "bg-amber-400",
    badge: "bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/30",
  },
  Cancelled: {
    dot: "bg-rose-400",
    badge: "bg-rose-500/15 text-rose-400 ring-1 ring-rose-500/30",
  },
};

const planColors = {
  Enterprise: "text-cyan-400",
  Professional: "text-violet-400",
  Starter: "text-slate-400",
  Free: "text-slate-500",
};

const avatarColors = [
  "from-cyan-400 to-blue-500",
  "from-violet-400 to-purple-600",
  "from-emerald-400 to-teal-600",
  "from-amber-400 to-orange-500",
  "from-rose-400 to-pink-600",
  "from-indigo-400 to-violet-500",
  "from-teal-400 to-cyan-600",
];

export default function DataTable({ darkMode }) {
  const [actionOpen, setActionOpen] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.4 }}
      className={`rounded-2xl border overflow-hidden ${
        darkMode ? "bg-slate-800/40 border-slate-700/50" : "bg-white border-slate-200"
      }`}
    >
      {/* Table Header */}
      <div className={`flex items-center justify-between px-5 py-4 border-b ${
        darkMode ? "border-slate-700/50" : "border-slate-100"
      }`}>
        <div>
          <h3 className={`font-semibold text-sm ${darkMode ? "text-white" : "text-slate-900"}`}
            style={{ fontFamily: "'Syne', sans-serif" }}>
            Recent Users
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">{recentUsers.length} users total</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-xs px-2.5 py-1 rounded-lg ${
            darkMode ? "bg-slate-700/60 text-slate-300" : "bg-slate-100 text-slate-600"
          }`}>
            Feb 2025
          </span>
          <button className={`text-xs px-3 py-1 rounded-lg font-medium transition-colors ${
            darkMode
              ? "bg-cyan-500/15 text-cyan-400 hover:bg-cyan-500/25 ring-1 ring-cyan-500/30"
              : "bg-cyan-50 text-cyan-600 hover:bg-cyan-100"
          }`}>
            Export
          </button>
        </div>
      </div>

      {/* Scrollable table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px]">
          <thead>
            <tr className={`text-xs uppercase tracking-wider ${
              darkMode ? "bg-slate-900/40 text-slate-500" : "bg-slate-50 text-slate-400"
            }`}>
              {["User", "Email", "Plan", "Date", "Status", "Action"].map(col => (
                <th key={col} className="px-5 py-3 text-left font-semibold">
                  <span className="flex items-center gap-1">
                    {col}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-transparent">
            {recentUsers.map((user, i) => (
              <motion.tr
                key={user.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.05 }}
                className={`group transition-colors duration-150 ${
                  darkMode
                    ? "hover:bg-white/[0.03]"
                    : "hover:bg-slate-50"
                } ${darkMode ? "border-slate-700/30" : "border-slate-100"}`}
                style={{ borderBottom: `1px solid ${darkMode ? "rgba(51,65,85,0.3)" : "rgb(241,245,249)"}` }}
              >
                {/* User */}
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                      {user.avatar}
                    </div>
                    <span className={`text-sm font-medium ${darkMode ? "text-slate-200" : "text-slate-800"}`}>
                      {user.name}
                    </span>
                  </div>
                </td>

                {/* Email */}
                <td className="px-5 py-3.5">
                  <span className="text-sm text-slate-500">{user.email}</span>
                </td>

                {/* Plan */}
                <td className="px-5 py-3.5">
                  <span className={`text-sm font-medium ${planColors[user.plan]}`}>
                    {user.plan}
                  </span>
                </td>

                {/* Date */}
                <td className="px-5 py-3.5">
                  <span className="text-sm text-slate-500">{user.date}</span>
                </td>

                {/* Status */}
                <td className="px-5 py-3.5">
                  <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${statusConfig[user.status].badge}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${statusConfig[user.status].dot}`} />
                    {user.status}
                  </div>
                </td>

                {/* Action */}
                <td className="px-5 py-3.5">
                  <div className="relative">
                    <button
                      onClick={() => setActionOpen(actionOpen === user.id ? null : user.id)}
                      className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                        darkMode
                          ? "text-slate-500 hover:text-slate-300 hover:bg-white/10"
                          : "text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      <MoreHorizontal size={16} />
                    </button>

                    {actionOpen === user.id && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setActionOpen(null)} />
                        <div className={`absolute right-0 top-9 z-20 w-36 rounded-xl border shadow-xl overflow-hidden ${
                          darkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"
                        }`}>
                          {["View Profile", "Edit User", "Suspend", "Delete"].map((action, j) => (
                            <button key={action} onClick={() => setActionOpen(null)}
                              className={`w-full text-left px-3.5 py-2 text-xs transition-colors ${
                                j === 3
                                  ? darkMode ? "text-rose-400 hover:bg-rose-500/10" : "text-rose-500 hover:bg-rose-50"
                                  : darkMode ? "text-slate-300 hover:bg-white/5" : "text-slate-600 hover:bg-slate-50"
                              }`}>
                              {action}
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className={`flex items-center justify-between px-5 py-3 border-t ${
        darkMode ? "border-slate-700/50 text-slate-500" : "border-slate-100 text-slate-400"
      }`}>
        <span className="text-xs">Showing 1–7 of 2,847 users</span>
        <div className="flex items-center gap-1">
          {["Prev", "1", "2", "3", "Next"].map((p, i) => (
            <button key={p} className={`px-2.5 py-1 rounded-lg text-xs transition-colors ${
              p === "1"
                ? "bg-cyan-500/20 text-cyan-400"
                : darkMode
                  ? "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  : "text-slate-500 hover:bg-slate-100"
            }`}>
              {p}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
