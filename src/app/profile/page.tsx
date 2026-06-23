"use client";

import { motion } from "framer-motion";
import {
  User, Star, FileText, CheckCircle, Award, MapPin,
  Edit3, Camera, Shield, TrendingUp, Calendar
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/context/AuthContext";
import { MOCK_ISSUES } from "@/lib/mock-data";
import { getStatusColor, formatDate, formatRelativeTime, getInitials } from "@/lib/utils";
import Link from "next/link";
import { toast } from "sonner";

const ACHIEVEMENTS = [
  { icon: "🏆", name: "Community Hero", earned: true, date: "Dec 2024" },
  { icon: "🔍", name: "Problem Solver", earned: true, date: "Nov 2024" },
  { icon: "🌟", name: "Top Contributor", earned: true, date: "Oct 2024" },
  { icon: "⚡", name: "Quick Responder", earned: false },
  { icon: "🛡️", name: "Neighborhood Guardian", earned: false },
  { icon: "💎", name: "Diamond Citizen", earned: false },
];

export default function ProfilePage() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#0a0a0f" }}>
        <Navbar />
        <Link href="/login"><button className="btn-primary">Sign in to view profile</button></Link>
      </div>
    );
  }

  const myIssues = MOCK_ISSUES.slice(0, 3);
  const levelProgress = (user.points % 500) / 500 * 100;
  const nextLevel = user.level + 1;
  const ptsToNext = 500 - (user.points % 500);

  const stats = [
    { label: "Issues Reported", value: user.issuesReported, icon: FileText, color: "#2563EB" },
    { label: "Issues Verified", value: user.issuesVerified, icon: CheckCircle, color: "#10B981" },
    { label: "Points Earned", value: user.points, icon: Star, color: "#F59E0B" },
    { label: "Current Level", value: user.level, icon: Award, color: "#8B5CF6" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0f" }}>
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        {/* Profile Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 mb-6 relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-20"
            style={{ background: "radial-gradient(ellipse at top right, rgba(37,99,235,0.3) 0%, transparent 60%)" }} />

          <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {/* Avatar */}
            <div className="relative group">
              <div className="w-24 h-24 rounded-2xl border-2 border-blue-500/30 overflow-hidden"
                style={{ boxShadow: "0 0 30px rgba(37,99,235,0.2)" }}>
                <img src={user.avatar} className="w-full h-full object-cover" alt={user.name} />
              </div>
              <button
                onClick={() => toast.info("Photo upload requires Firebase Storage integration")}
                className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full gradient-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="w-3.5 h-3.5 text-white" />
              </button>
            </div>

            {/* Info */}
            <div className="flex-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-3 mb-1">
                <h1 className="text-2xl font-black text-white">{user.name}</h1>
                <span className="px-2 py-0.5 rounded-full text-xs font-semibold capitalize"
                  style={{ background: "rgba(37,99,235,0.2)", color: "#60a5fa", border: "1px solid rgba(37,99,235,0.3)" }}>
                  {user.role}
                </span>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-2 text-sm text-slate-500 mb-3">
                <MapPin className="w-3.5 h-3.5" />
                {user.location}
                <span className="text-slate-700">•</span>
                <Calendar className="w-3.5 h-3.5" />
                Joined {formatDate(user.joinedAt).split(",")[0]}
              </div>

              {/* Level & Progress */}
              <div className="flex items-center gap-3 mb-4">
                <div className="px-3 py-1 rounded-full font-bold text-sm"
                  style={{ background: "rgba(139,92,246,0.2)", color: "#a78bfa", border: "1px solid rgba(139,92,246,0.3)" }}>
                  Level {user.level}
                </div>
                <div className="flex-1 max-w-48">
                  <div className="flex justify-between text-xs text-slate-600 mb-1">
                    <span>{user.points} pts</span>
                    <span>{ptsToNext} to Lvl {nextLevel}</span>
                  </div>
                  <div className="progress-bar">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${levelProgress}%` }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                      className="progress-fill"
                    />
                  </div>
                </div>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                {user.badges.map((badge) => (
                  <span key={badge} className="px-2 py-1 rounded-lg text-xs font-semibold"
                    style={{ background: "rgba(245,158,11,0.1)", color: "#f59e0b", border: "1px solid rgba(245,158,11,0.2)" }}>
                    ⭐ {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Edit Button */}
            <button
              onClick={() => toast.info("Profile editing available with full backend integration")}
              className="btn-ghost text-sm shrink-0">
              <Edit3 className="w-4 h-4" />
              Edit Profile
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="stat-card text-center"
            >
              <stat.icon className="w-6 h-6 mx-auto mb-2" style={{ color: stat.color }} />
              <div className="text-2xl font-black text-white">{stat.value.toLocaleString()}</div>
              <div className="text-xs text-slate-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6"
          >
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              Achievements
            </h3>
            <div className="space-y-3">
              {ACHIEVEMENTS.map((a) => (
                <div key={a.name} className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                  a.earned ? "border border-amber-500/20 bg-amber-500/05" : "opacity-35"
                }`}>
                  <span className="text-2xl">{a.icon}</span>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-white">{a.name}</div>
                    {a.earned && <div className="text-xs text-slate-500">Earned {a.date}</div>}
                    {!a.earned && <div className="text-xs text-slate-700">Locked</div>}
                  </div>
                  {a.earned && <CheckCircle className="w-4 h-4 text-amber-400" />}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="glass-card p-6"
          >
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              My Reported Issues
            </h3>
            <div className="space-y-3">
              {myIssues.map((issue) => (
                <Link key={issue.id} href={`/issues/${issue.id}`}>
                  <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/03 transition-colors cursor-pointer border border-transparent hover:border-white/06">
                    {issue.images[0] && (
                      <img src={issue.images[0]} className="w-10 h-10 rounded-lg object-cover opacity-70 shrink-0" alt="" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white line-clamp-1">{issue.title}</p>
                      <p className="text-xs text-slate-500">{formatRelativeTime(issue.createdAt)}</p>
                    </div>
                    <span className={`badge text-xs shrink-0 ${getStatusColor(issue.status)}`}>
                      {issue.status.replace("_", " ")}
                    </span>
                  </div>
                </Link>
              ))}
              <Link href="/feed">
                <button className="w-full btn-ghost text-sm mt-2">View All Reports</button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
