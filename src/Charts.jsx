import { motion } from "framer-motion";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import { revenueData, monthlySalesData, userDistributionData } from "./mockData";

const CustomTooltip = ({ active, payload, label, darkMode, prefix = "" }) => {
  if (active && payload && payload.length) {
    return (
      <div className={`rounded-xl border p-3 shadow-xl text-xs ${
        darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-white border-slate-200 text-slate-900"
      }`}>
        <p className="font-semibold mb-1.5 text-slate-400">{label}</p>
        {payload.map((p, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="capitalize text-xs">{p.name}:</span>
            <span className="font-bold">{prefix}{typeof p.value === 'number' && p.value > 1000 ? `${(p.value/1000).toFixed(0)}k` : p.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const PieTooltip = ({ active, payload, darkMode }) => {
  if (active && payload && payload.length) {
    return (
      <div className={`rounded-xl border p-3 shadow-xl text-xs ${
        darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-white border-slate-200 text-slate-900"
      }`}>
        <p className="font-bold">{payload[0].name}</p>
        <p style={{ color: payload[0].payload.color }}>{payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

function ChartCard({ title, subtitle, children, darkMode, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className={`rounded-2xl border p-5 ${
        darkMode ? "bg-slate-800/40 border-slate-700/50" : "bg-white border-slate-200"
      }`}
    >
      <div className="mb-5">
        <h3 className={`font-semibold text-sm ${darkMode ? "text-white" : "text-slate-900"}`}
          style={{ fontFamily: "'Syne', sans-serif" }}>
          {title}
        </h3>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </motion.div>
  );
}

export default function Charts({ darkMode }) {
  const gridColor = darkMode ? "rgba(148,163,184,0.1)" : "rgba(148,163,184,0.3)";
  const axisColor = darkMode ? "#475569" : "#94a3b8";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* Revenue Line Chart - 2/3 width */}
      <div className="lg:col-span-2">
        <ChartCard title="Revenue Overview" subtitle="Monthly revenue vs target · 2024" darkMode={darkMode} delay={0.1}>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={revenueData} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}k`} />
              <Tooltip content={<CustomTooltip darkMode={darkMode} prefix="$" />} />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 16 }} />
              <Line type="monotone" dataKey="revenue" stroke="#06b6d4" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: "#06b6d4" }} />
              <Line type="monotone" dataKey="target" stroke="#8b5cf6" strokeWidth={2} strokeDasharray="5 4" dot={false} activeDot={{ r: 4, fill: "#8b5cf6" }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Pie Chart - 1/3 width */}
      <ChartCard title="User Plans" subtitle="Distribution by plan type" darkMode={darkMode} delay={0.15}>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={userDistributionData}
              cx="50%"
              cy="45%"
              innerRadius={60}
              outerRadius={85}
              paddingAngle={3}
              dataKey="value"
            >
              {userDistributionData.map((entry, index) => (
                <Cell key={index} fill={entry.color} stroke="transparent" />
              ))}
            </Pie>
            <Tooltip content={<PieTooltip darkMode={darkMode} />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="grid grid-cols-2 gap-2 mt-1">
          {userDistributionData.map(item => (
            <div key={item.name} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: item.color }} />
              <div>
                <p className={`text-xs font-medium ${darkMode ? "text-slate-300" : "text-slate-700"}`}>{item.name}</p>
                <p className="text-xs text-slate-500">{item.value}%</p>
              </div>
            </div>
          ))}
        </div>
      </ChartCard>

      {/* Bar Chart - full width */}
      <div className="lg:col-span-3">
        <ChartCard title="Monthly Sales" subtitle="Sales volume and returns · Jan–Aug 2024" darkMode={darkMode} delay={0.2}>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlySalesData} barGap={4} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip darkMode={darkMode} />} />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
              <Bar dataKey="sales" fill="#06b6d4" radius={[4, 4, 0, 0]} maxBarSize={32} />
              <Bar dataKey="returns" fill="#8b5cf6" radius={[4, 4, 0, 0]} maxBarSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
