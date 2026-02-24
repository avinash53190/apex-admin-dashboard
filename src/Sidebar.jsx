import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, BarChart3, ShoppingCart, Users,
  Package, Settings, LogOut, ChevronLeft, Zap,
} from "lucide-react";

const iconMap = {
  LayoutDashboard, BarChart3, ShoppingCart, Users, Package, Settings,
};

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: "LayoutDashboard" },
  { id: "analytics", label: "Analytics", icon: "BarChart3" },
  { id: "orders", label: "Orders", icon: "ShoppingCart" },
  { id: "users", label: "Users", icon: "Users" },
  { id: "products", label: "Products", icon: "Package" },
  { id: "settings", label: "Settings", icon: "Settings" },
];

export default function Sidebar({ collapsed, setCollapsed, activePage, setActivePage }) {
  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="fixed left-0 top-0 h-full z-40 flex flex-col overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0a0f1e 0%, #0d1528 50%, #0a0f1e 100%)" }}
    >
      {/* Subtle grid overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: "linear-gradient(rgba(6,182,212,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.3) 1px, transparent 1px)",
        backgroundSize: "24px 24px"
      }} />

      {/* Logo */}
      <div className="relative flex items-center h-16 px-4 border-b border-cyan-500/10">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
            <Zap size={16} className="text-white" fill="white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="font-display text-white font-bold text-lg tracking-tight whitespace-nowrap"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Apex<span className="text-cyan-400">UI</span>
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full border border-slate-600 bg-slate-800 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-all duration-200 ${collapsed ? "ml-auto" : ""}`}
        >
          <motion.div animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.3 }}>
            <ChevronLeft size={12} />
          </motion.div>
        </button>
      </div>

      {/* Nav */}
      <nav className="relative flex-1 px-2 py-4 space-y-1 overflow-y-auto overflow-x-hidden">
        <AnimatePresence>
          {!collapsed && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs font-semibold text-slate-500 uppercase tracking-widest px-3 mb-3"
            >
              Main Menu
            </motion.p>
          )}
        </AnimatePresence>

        {navItems.map((item, i) => {
          const Icon = iconMap[item.icon];
          const isActive = activePage === item.id;
          return (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setActivePage(item.id)}
              className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                isActive
                  ? "bg-gradient-to-r from-cyan-500/20 to-cyan-500/5 text-cyan-400"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-cyan-400 rounded-full"
                />
              )}
              <Icon size={18} className={`flex-shrink-0 ${isActive ? "text-cyan-400" : ""}`} />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.15 }}
                    className="text-sm font-medium whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="relative px-2 pb-4 border-t border-cyan-500/10 pt-4">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all duration-200">
          <LogOut size={18} className="flex-shrink-0" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.15 }}
                className="text-sm font-medium whitespace-nowrap"
              >
                Logout
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.aside>
  );
}
