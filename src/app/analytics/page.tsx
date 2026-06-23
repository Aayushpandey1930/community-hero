"use client";

import { motion } from "framer-motion";
import {
  BarChart3, TrendingUp, CheckCircle, Clock, Users,
  AlertTriangle, MapPin, Zap, ArrowUpRight, Brain
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Area, AreaChart, Legend
} from "recharts";
import Navbar from "@/components/Navbar";
import { ANALYTICS_DATA, PREDICTIVE_ZONES } from "@/lib/mock-data";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="glass-card px-3 py-2 text-xs border border-white/10">
        <p className="text-slate-400 mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value}</p>
        ))}
      </div>
    );
  }
  return null;
};

const riskColors: Record<string, string> = {
  Critical: "#EF4444",
  High: "#F97316",
  Medium: "#EAB308",
  Low: "#10B981",
};

export default function AnalyticsPage() {
  const metricCards = [
    { label: "Total Issues", value: ANALYTICS_DATA.totalIssues.toLocaleString(), icon: BarChart3, color: "#2563EB", change: "+12% vs last month" },
    { label: "Resolved", value: ANALYTICS_DATA.resolvedIssues.toLocaleString(), icon: CheckCircle, color: "#10B981", change: "+18% vs last month" },
    { label: "Resolution Rate", value: `${ANALYTICS_DATA.resolutionRate}%`, icon: TrendingUp, color: "#8B5CF6", change: "+2.3% vs last month" },
    { label: "Avg Resolution", value: `${ANALYTICS_DATA.avgResolutionTime} days`, icon: Clock, color: "#F97316", change: "-0.5 days vs last month" },
    { label: "Active Issues", value: ANALYTICS_DATA.activeIssues, icon: AlertTriangle, color: "#EF4444", change: "-8 vs last week" },
    { label: "Citizens Engaged", value: ANALYTICS_DATA.citizensEngaged.toLocaleString(), icon: Users, color: "#06B6D4", change: "+234 this month" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0f" }}>
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-black text-white mb-1">Analytics <span className="gradient-text">Dashboard</span></h1>
              <p className="text-slate-400 text-sm">Bengaluru Civic Data • Last 6 months</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-emerald-400"
              style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)" }}>
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Live Data
            </div>
          </div>
        </motion.div>

        {/* Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {metricCards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="stat-card col-span-1"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
                style={{ background: `${card.color}15`, border: `1px solid ${card.color}30` }}>
                <card.icon className="w-4 h-4" style={{ color: card.color }} />
              </div>
              <div className="text-xl font-black text-white mb-0.5">{card.value}</div>
              <div className="text-xs text-slate-500 mb-1">{card.label}</div>
              <div className="text-xs text-emerald-400">{card.change}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Monthly Trend Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 glass-card p-6"
          >
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              Monthly Report vs Resolution Trend
            </h3>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={ANALYTICS_DATA.monthlyData}>
                <defs>
                  <linearGradient id="reportedGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="resolvedGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: "11px", color: "#94a3b8" }} />
                <Area type="monotone" dataKey="reported" stroke="#2563EB" strokeWidth={2} fill="url(#reportedGrad)" name="Reported" />
                <Area type="monotone" dataKey="resolved" stroke="#10B981" strokeWidth={2} fill="url(#resolvedGrad)" name="Resolved" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Category Pie Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="glass-card p-6"
          >
            <h3 className="text-base font-bold text-white mb-4">Issue Categories</h3>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={ANALYTICS_DATA.categoryBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {ANALYTICS_DATA.categoryBreakdown.map((entry, i) => (
                    <Cell key={i} fill={entry.color} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5 mt-2">
              {ANALYTICS_DATA.categoryBreakdown.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                    <span className="text-xs text-slate-400">{item.name}</span>
                  </div>
                  <span className="text-xs font-semibold text-white">{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Severity Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6"
          >
            <h3 className="text-base font-bold text-white mb-4">Severity Distribution</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={ANALYTICS_DATA.severityBreakdown} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                <XAxis type="number" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} width={60} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {ANALYTICS_DATA.severityBreakdown.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Top Areas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="glass-card p-6"
          >
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-orange-400" />
              Top Areas Requiring Attention
            </h3>
            <div className="space-y-3">
              {ANALYTICS_DATA.topAreas.map((area, i) => (
                <div key={area.area}>
                  <div className="flex justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-500">#{i + 1}</span>
                      <span className="text-sm text-white">{area.area}</span>
                    </div>
                    <div className="text-xs text-slate-500">{area.issues} issues</div>
                  </div>
                  <div className="progress-bar">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(area.resolved / area.issues) * 100}%` }}
                      transition={{ duration: 1.2, delay: 0.4 + i * 0.1 }}
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, #2563EB, #10B981)` }}
                    />
                  </div>
                  <div className="text-xs text-emerald-400 mt-0.5">{area.resolved} resolved ({Math.round((area.resolved / area.issues) * 100)}%)</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Resolution Rate Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6 mb-6"
        >
          <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            Resolution Rate Trend (Weekly)
          </h3>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={ANALYTICS_DATA.resolutionTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="week" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 80]} tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} unit="%" />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="rate" stroke="#10B981" strokeWidth={2.5} dot={{ fill: "#10B981", r: 4 }} name="Resolution Rate" />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Predictive Analytics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="glass-card p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">AI Predictive Risk Zones</h3>
              <p className="text-xs text-slate-500">Forecasted high-risk areas for next 30 days</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PREDICTIVE_ZONES.map((zone, i) => (
              <motion.div
                key={zone.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="p-4 rounded-xl border transition-all hover:border-opacity-60"
                style={{
                  background: `${riskColors[zone.riskLevel]}08`,
                  borderColor: `${riskColors[zone.riskLevel]}30`,
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-white">{zone.area}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full font-bold"
                    style={{ background: `${riskColors[zone.riskLevel]}20`, color: riskColors[zone.riskLevel] }}>
                    {zone.riskLevel}
                  </span>
                </div>
                <div className="text-xs text-slate-400 mb-2">Risk: {zone.category}</div>
                <div className="text-xs text-slate-500 mb-3">{zone.reason}</div>
                <div className="flex items-center justify-between">
                  <div className="progress-bar flex-1 mr-3">
                    <div className="h-full rounded-full" style={{ width: `${zone.riskScore}%`, background: riskColors[zone.riskLevel] }} />
                  </div>
                  <span className="text-sm font-black" style={{ color: riskColors[zone.riskLevel] }}>{zone.riskScore}%</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
