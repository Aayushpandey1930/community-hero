"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  TrendingUp, MapPin, Zap, Award, CheckCircle, Clock,
  AlertTriangle, FileText, ArrowRight, ThumbsUp, Plus,
  Activity, Star, Shield
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/context/AuthContext";
import { MOCK_ISSUES, ANALYTICS_DATA } from "@/lib/mock-data";
import { getStatusColor, formatRelativeTime, truncate } from "@/lib/utils";

const quickActions = [
  { label: "Report Issue", href: "/report", icon: Zap, color: "from-blue-500 to-indigo-600", desc: "Snap & report" },
  { label: "View Map", href: "/map", icon: MapPin, color: "from-emerald-500 to-teal-600", desc: "Nearby issues" },
  { label: "Community Feed", href: "/feed", icon: FileText, color: "from-orange-500 to-red-600", desc: "Browse all" },
  { label: "Leaderboard", href: "/leaderboard", icon: Award, color: "from-purple-500 to-pink-600", desc: "Your ranking" },
];

const achievements = [
  { icon: "🏆", name: "Community Hero", desc: "Reported 50+ issues", earned: true },
  { icon: "🔍", name: "Problem Solver", desc: "Verified 25+ issues", earned: true },
  { icon: "⚡", name: "Quick Responder", desc: "First 10 reporters", earned: false },
  { icon: "🌟", name: "Top Contributor", desc: "Top 10 this month", earned: false },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const recentIssues = MOCK_ISSUES.slice(0, 4);
  const resolvedCount = MOCK_ISSUES.filter(i => i.status === "resolved").length;
  const activeCount = MOCK_ISSUES.filter(i => i.status !== "resolved" && i.status !== "closed").length;

  const stats = [
    { label: "Issues Reported", value: user?.issuesReported || 47, icon: FileText, color: "#2563EB", change: "+3 this week" },
    { label: "Issues Verified", value: user?.issuesVerified || 89, icon: CheckCircle, color: "#10B981", change: "+8 this week" },
    { label: "Points Earned", value: user?.points || 1240, icon: Star, color: "#F97316", change: "+50 today" },
    { label: "Community Rank", value: "#12", icon: Award, color: "#8B5CF6", change: "↑ 3 places" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0f" }}>
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Welcome Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 mb-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-30"
            style={{ background: "radial-gradient(ellipse at right, rgba(37, 99, 235, 0.2) 0%, transparent 60%)" }} />
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center shadow-lg">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-white">
                  Welcome back, <span className="gradient-text">{user?.name?.split(" ")[0] || "Hero"}!</span>
                </h1>
                <p className="text-slate-400 text-sm mt-0.5">
                  {user?.location} • Level {user?.level} • {user?.points} points
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Link href="/report">
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="btn-primary">
                  <Plus className="w-4 h-4" />
                  Report Issue
                </motion.button>
              </Link>
            </div>
          </div>

          {/* Points progress */}
          <div className="relative z-10 mt-4 pt-4 border-t border-white/06">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-500">Progress to Level {(user?.level || 8) + 1}</span>
              <span className="text-xs text-blue-400">{user?.points || 1240} / 1500 pts</span>
            </div>
            <div className="progress-bar">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((user?.points || 1240) / 1500) * 100}%` }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                className="progress-fill"
              />
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="stat-card"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `${stat.color}20`, border: `1px solid ${stat.color}30` }}>
                  <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                </div>
                <span className="text-xs text-emerald-400 font-medium">{stat.change}</span>
              </div>
              <div className="text-2xl font-black text-white mb-1">{stat.value}</div>
              <div className="text-xs text-slate-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Actions */}
            <div>
              <h2 className="section-title mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {quickActions.map((action, i) => (
                  <Link key={action.label} href={action.href}>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.08 }}
                      whileHover={{ scale: 1.04, y: -2 }}
                      className="glass-card p-4 text-center cursor-pointer group"
                    >
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform shadow-lg`}>
                        <action.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-sm font-semibold text-white">{action.label}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{action.desc}</div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Recent Issues */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="section-title">Recent Issues</h2>
                <Link href="/feed">
                  <button className="btn-ghost text-sm">View All <ArrowRight className="w-3.5 h-3.5" /></button>
                </Link>
              </div>
              <div className="space-y-3">
                {recentIssues.map((issue, i) => (
                  <motion.div
                    key={issue.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <Link href={`/issues/${issue.id}`}>
                      <div className="glass-card p-4 cursor-pointer group hover:border-blue-500/20">
                        <div className="flex items-start gap-3">
                          <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-white/05">
                            {issue.images[0] && (
                              <img src={issue.images[0]} alt="" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                                {truncate(issue.title, 45)}
                              </h3>
                              <span className={`badge shrink-0 ${getStatusColor(issue.status)}`}>
                                {issue.status.replace("_", " ")}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-500">
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {truncate(issue.address, 30)}
                              </span>
                              <span className="flex items-center gap-1">
                                <ThumbsUp className="w-3 h-3" />
                                {issue.upvotes}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {formatRelativeTime(issue.createdAt)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Community Stats */}
            <div className="glass-card p-5">
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-400" />
                City Overview
              </h3>
              <div className="space-y-4">
                {[
                  { label: "Total Issues", value: ANALYTICS_DATA.totalIssues, color: "#2563EB" },
                  { label: "Resolved", value: ANALYTICS_DATA.resolvedIssues, color: "#10B981" },
                  { label: "Active", value: ANALYTICS_DATA.activeIssues, color: "#F97316" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-slate-400">{item.label}</span>
                      <span className="text-white font-semibold">{item.value.toLocaleString()}</span>
                    </div>
                    <div className="progress-bar">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(item.value / ANALYTICS_DATA.totalIssues) * 100}%` }}
                        transition={{ duration: 1.2, delay: 0.3 }}
                        className="h-full rounded-full"
                        style={{ background: item.color }}
                      />
                    </div>
                  </div>
                ))}
                <div className="pt-2 border-t border-white/06">
                  <div className="flex justify-between">
                    <span className="text-xs text-slate-500">Resolution Rate</span>
                    <span className="text-sm font-bold text-emerald-400">{ANALYTICS_DATA.resolutionRate}%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="glass-card p-5">
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                Your Achievements
              </h3>
              <div className="space-y-2">
                {achievements.map((badge) => (
                  <div key={badge.name} className={`flex items-center gap-3 p-2.5 rounded-xl transition-all ${
                    badge.earned ? "bg-amber-500/10 border border-amber-500/20" : "opacity-40"
                  }`}>
                    <span className="text-2xl">{badge.icon}</span>
                    <div>
                      <div className="text-sm font-semibold text-white">{badge.name}</div>
                      <div className="text-xs text-slate-500">{badge.desc}</div>
                    </div>
                    {badge.earned && <CheckCircle className="w-4 h-4 text-amber-400 ml-auto" />}
                  </div>
                ))}
              </div>
            </div>

            {/* Critical Alert */}
            <motion.div
              animate={{ borderColor: ["rgba(239,68,68,0.3)", "rgba(239,68,68,0.6)", "rgba(239,68,68,0.3)"] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="p-4 rounded-xl border"
              style={{ background: "rgba(239, 68, 68, 0.05)" }}
            >
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-red-400" />
                <span className="text-sm font-bold text-red-400">Critical Alert</span>
              </div>
              <p className="text-xs text-slate-400 mb-3">Road cave-in detected near Yeshwanthpur. Emergency response dispatched.</p>
              <Link href="/issues/i6">
                <button className="text-xs text-red-400 hover:text-red-300 font-semibold flex items-center gap-1">
                  View Issue <ArrowRight className="w-3 h-3" />
                </button>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
