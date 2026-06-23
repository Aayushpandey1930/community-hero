"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings, Users, FileText, CheckCircle, Clock,
  AlertTriangle, Filter, Search, ChevronDown,
  RefreshCcw, Download, Building2, Zap
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { MOCK_ISSUES, ANALYTICS_DATA } from "@/lib/mock-data";
import { getStatusColor, formatRelativeTime, truncate } from "@/lib/utils";
import { toast } from "sonner";

const DEPARTMENTS = [
  "BBMP Roads Division",
  "BBMP Solid Waste",
  "BWSSB Water Supply",
  "BESCOM Electrical",
  "BBMP Health & Sanitation",
  "BBMP Emergency Division",
  "Traffic Police",
];

const STATUS_OPTIONS = ["reported", "verified", "assigned", "in_progress", "resolved", "closed"];

export default function AdminPage() {
  const [issues, setIssues] = useState(MOCK_ISSUES);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const handleStatusChange = (issueId: string, newStatus: string) => {
    setIssues(prev => prev.map(i => i.id === issueId ? { ...i, status: newStatus as any } : i));
    toast.success(`Status updated to "${newStatus.replace("_", " ")}"`);
  };

  const handleDeptChange = (issueId: string, dept: string) => {
    setIssues(prev => prev.map(i => i.id === issueId ? { ...i, department: dept } : i));
    toast.success(`Assigned to ${dept}`);
  };

  const filtered = issues.filter(i => {
    const matchSearch = search === "" ||
      i.title.toLowerCase().includes(search.toLowerCase()) ||
      i.address.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || i.status === filter || i.severity === filter;
    return matchSearch && matchFilter;
  });

  const stats = [
    { label: "Total Reports", value: ANALYTICS_DATA.totalIssues, icon: FileText, color: "#2563EB" },
    { label: "Resolved", value: ANALYTICS_DATA.resolvedIssues, icon: CheckCircle, color: "#10B981" },
    { label: "Active", value: ANALYTICS_DATA.activeIssues, icon: Clock, color: "#F97316" },
    { label: "Critical", value: issues.filter(i => i.severity === "critical").length, icon: AlertTriangle, color: "#EF4444" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0f" }}>
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-white mb-1">Admin <span className="gradient-text">Panel</span></h1>
            <p className="text-slate-400 text-sm">Manage and respond to civic issues</p>
          </div>
          <div className="flex gap-3">
            <button className="btn-ghost text-sm">
              <Download className="w-4 h-4" />
              Export Report
            </button>
            <button onClick={() => toast.success("Data refreshed!")} className="btn-secondary text-sm">
              <RefreshCcw className="w-4 h-4" />
              Refresh
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="stat-card"
            >
              <div className="flex items-center justify-between mb-2">
                <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                <span className="text-xs text-emerald-400">Live</span>
              </div>
              <div className="text-2xl font-black text-white">{stat.value.toLocaleString()}</div>
              <div className="text-xs text-slate-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-4 mb-6">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 min-w-48">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input type="text" placeholder="Search issues..." className="input-field pl-10 text-sm"
                value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <div className="flex gap-2 flex-wrap">
              {["all", "critical", "in_progress", "reported", "resolved"].map((f) => (
                <button key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                    filter === f ? "gradient-primary text-white" : "text-slate-400 hover:text-white"
                  }`}
                  style={filter !== f ? { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" } : {}}>
                  {f.replace("_", " ")}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Issues Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/06">
                  {["Issue", "Severity", "Location", "Status", "Department", "Reported", "Actions"].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/04">
                {filtered.map((issue, i) => (
                  <motion.tr
                    key={issue.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                    className="hover:bg-white/02 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {issue.images[0] && (
                          <img src={issue.images[0]} className="w-10 h-10 rounded-lg object-cover opacity-70 shrink-0" alt="" />
                        )}
                        <div>
                          <p className="font-semibold text-white text-xs line-clamp-1">{truncate(issue.title, 35)}</p>
                          <p className="text-xs text-slate-600">ID: {issue.id} • {issue.aiConfidence}% AI</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-bold capitalize" style={{
                        color: issue.severity === "critical" ? "#EF4444" :
                               issue.severity === "high" ? "#F97316" :
                               issue.severity === "medium" ? "#EAB308" : "#10B981"
                      }}>
                        {issue.severity}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-xs text-slate-400">{truncate(issue.address, 25)}</p>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={issue.status}
                        onChange={(e) => handleStatusChange(issue.id, e.target.value)}
                        className={`text-xs rounded-lg px-2 py-1 font-medium capitalize border ${getStatusColor(issue.status)}`}
                        style={{ background: "transparent", cursor: "pointer" }}
                      >
                        {STATUS_OPTIONS.map(s => <option key={s} value={s} style={{ background: "#10111a" }}>{s.replace("_", " ")}</option>)}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={issue.department}
                        onChange={(e) => handleDeptChange(issue.id, e.target.value)}
                        className="text-xs rounded-lg px-2 py-1 text-slate-300 max-w-[140px]"
                        style={{ background: "rgba(22,23,35,0.8)", border: "1px solid rgba(255,255,255,0.08)" }}
                      >
                        {DEPARTMENTS.map(d => <option key={d} value={d} style={{ background: "#10111a" }}>{d}</option>)}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-xs text-slate-500">{formatRelativeTime(issue.createdAt)}</p>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <a href={`/issues/${issue.id}`}>
                          <button className="btn-ghost text-xs py-1 px-2">View</button>
                        </a>
                        <button
                          onClick={() => { handleStatusChange(issue.id, "resolved"); toast.success("+15 pts to reporter!"); }}
                          className="text-xs py-1 px-2 rounded-lg text-emerald-400 hover:bg-emerald-500/10 transition-colors font-medium"
                        >
                          Resolve
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>

            {filtered.length === 0 && (
              <div className="py-12 text-center text-slate-600">
                <Search className="w-8 h-8 mx-auto mb-2 opacity-30" />
                No issues match your filters
              </div>
            )}
          </div>
        </motion.div>

        {/* Department Overview */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-6 glass-card p-6">
          <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-blue-400" />
            Department Workload
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {DEPARTMENTS.map((dept) => {
              const count = issues.filter(i => i.department === dept).length;
              const resolved = issues.filter(i => i.department === dept && i.status === "resolved").length;
              return (
                <div key={dept} className="bg-white/03 rounded-xl p-3 border border-white/06">
                  <div className="text-xs font-semibold text-white mb-1">{dept}</div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-slate-500">{count} assigned</span>
                    <span className="text-xs text-emerald-400">{resolved} resolved</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: count > 0 ? `${(resolved / count) * 100}%` : "0%", background: "#10B981" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
