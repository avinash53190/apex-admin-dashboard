import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Bell, Sun, Moon, ChevronDown, Settings, User, LogOut, X } from "lucide-react";

export default function Topbar({ darkMode, setDarkMode, sidebarCollapsed }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const notifications = [
    { id: 1, text: "New enterprise signup: TechCorp", time: "2m ago", dot: "bg-cyan-400" },
    { id: 2, text: "Revenue milestone reached: $250K", time: "1h ago", dot: "bg-emerald-400" },
    { id: 3, text: "Server load at 87% — check now", time: "3h ago", dot: "bg-amber-400" },
    { id: 4, text: "3 orders require manual review", time: "5h ago", dot: "bg-violet-400" },
  ];

  return (
    <header className={`fixed top-0 right-0 h-16 z-30 flex items-center px-4 gap-4 border-b transition-all duration-300 ${
      darkMode
        ? "bg-slate-900/80 border-slate-700/50 backdrop-blur-xl"
        : "bg-white/80 border-slate-200/50 backdrop-blur-xl"
    }`}
      style={{ left: sidebarCollapsed ? 72 : 240, transition: "left 0.3s cubic-bezier(0.4,0,0.2,1), background 0.2s" }}
    >
      {/* Search */}
      <div className={`relative flex-1 max-w-md transition-all duration-200 ${searchFocused ? "max-w-lg" : ""}`}>
        <Search size={15} className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${searchFocused ? "text-cyan-400" : "text-slate-500"}`} />
        <input
          type="text"
          placeholder="Search anything..."
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          className={`w-full pl-9 pr-4 py-2 text-sm rounded-xl border outline-none transition-all duration-200 ${
            darkMode
              ? "bg-slate-800/60 border-slate-700/50 text-slate-200 placeholder-slate-500 focus:border-cyan-500/50 focus:bg-slate-800"
              : "bg-slate-100/80 border-slate-200 text-slate-800 placeholder-slate-400 focus:border-cyan-400 focus:bg-white"
          }`}
        />
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {/* Dark mode toggle */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setDarkMode(!darkMode)}
          className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
            darkMode ? "bg-slate-800 text-amber-400 hover:bg-slate-700" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          <motion.div
            key={darkMode ? "moon" : "sun"}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.25 }}
          >
            {darkMode ? <Moon size={16} /> : <Sun size={16} />}
          </motion.div>
        </motion.button>

        {/* Notifications */}
        <div className="relative">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => { setShowNotif(!showNotif); setShowDropdown(false); }}
            className={`relative w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
              darkMode ? "bg-slate-800 text-slate-300 hover:bg-slate-700" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            <Bell size={16} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-cyan-400 rounded-full ring-2 ring-slate-900" />
          </motion.button>

          <AnimatePresence>
            {showNotif && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className={`absolute right-0 top-12 w-80 rounded-2xl border shadow-2xl overflow-hidden ${
                  darkMode ? "bg-slate-900 border-slate-700/50 shadow-black/40" : "bg-white border-slate-200 shadow-slate-200"
                }`}
              >
                <div className={`flex items-center justify-between px-4 py-3 border-b ${darkMode ? "border-slate-700/50" : "border-slate-100"}`}>
                  <span className={`text-sm font-semibold ${darkMode ? "text-white" : "text-slate-900"}`}>Notifications</span>
                  <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded-full font-medium">4 new</span>
                </div>
                {notifications.map(n => (
                  <div key={n.id} className={`flex items-start gap-3 px-4 py-3 hover:bg-white/5 cursor-pointer transition-colors border-b last:border-0 ${darkMode ? "border-slate-700/30" : "border-slate-50"}`}>
                    <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.dot}`} />
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs ${darkMode ? "text-slate-200" : "text-slate-700"}`}>{n.text}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{n.time}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile dropdown */}
        <div className="relative">
          <button
            onClick={() => { setShowDropdown(!showDropdown); setShowNotif(false); }}
            className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl border transition-all duration-200 ${
              darkMode
                ? "border-slate-700/50 hover:border-slate-600 bg-slate-800/60 hover:bg-slate-800"
                : "border-slate-200 hover:border-slate-300 bg-white"
            }`}
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold">
              AK
            </div>
            <div className="hidden sm:block text-left">
              <p className={`text-xs font-semibold leading-tight ${darkMode ? "text-white" : "text-slate-900"}`}>Alex Kim</p>
              <p className="text-xs text-slate-500 leading-tight">Admin</p>
            </div>
            <ChevronDown size={14} className={`text-slate-500 transition-transform ${showDropdown ? "rotate-180" : ""}`} />
          </button>

          <AnimatePresence>
            {showDropdown && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className={`absolute right-0 top-12 w-52 rounded-2xl border shadow-2xl overflow-hidden ${
                  darkMode ? "bg-slate-900 border-slate-700/50 shadow-black/40" : "bg-white border-slate-200 shadow-slate-200"
                }`}
              >
                <div className={`px-4 py-3 border-b ${darkMode ? "border-slate-700/50" : "border-slate-100"}`}>
                  <p className={`text-sm font-semibold ${darkMode ? "text-white" : "text-slate-900"}`}>Alex Kim</p>
                  <p className="text-xs text-slate-500">alex@apexui.dev</p>
                </div>
                {[{ icon: User, label: "My Profile" }, { icon: Settings, label: "Settings" }].map(({ icon: Icon, label }) => (
                  <button key={label} className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                    darkMode ? "text-slate-300 hover:bg-white/5 hover:text-white" : "text-slate-600 hover:bg-slate-50"
                  }`}>
                    <Icon size={15} />
                    {label}
                  </button>
                ))}
                <div className={`border-t ${darkMode ? "border-slate-700/50" : "border-slate-100"}`}>
                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-rose-400 hover:bg-rose-500/10 transition-colors">
                    <LogOut size={15} />
                    Sign out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Click outside to close */}
      {(showDropdown || showNotif) && (
        <div className="fixed inset-0 z-[-1]" onClick={() => { setShowDropdown(false); setShowNotif(false); }} />
      )}
    </header>
  );
}
