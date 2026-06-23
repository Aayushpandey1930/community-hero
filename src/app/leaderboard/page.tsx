"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Medal, Award, Star, TrendingUp, Crown, Zap, ChevronUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import { LEADERBOARD_DATA } from "@/lib/mock-data";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

const TABS = ["Weekly", "Monthly", "All Time"];

const rankConfig = [
  { icon: Crown, color: "#F59E0B", bg: "rgba(245,158,11,0.15)", size: "w-16 h-16", textSize: "text-3xl" },
  { icon: Medal, color: "#94A3B8", bg: "rgba(148,163,184,0.15)", size: "w-12 h-12", textSize: "text-xl" },
  { icon: Award, color: "#EA580C", bg: "rgba(234,88,12,0.15)", size: "w-12 h-12", textSize: "text-xl" },
];

const BADGES = [
  { icon: "🏆", name: "Community Hero", desc: "Reported 100+ issues", holders: 23 },
  { icon: "🔍", name: "Problem Solver", desc: "Verified 50+ reports", holders: 89 },
  { icon: "🌟", name: "Top Contributor", desc: "Top 10 for a month", holders: 45 },
  { icon: "⚡", name: "Quick Responder", desc: "First on 10+ reports", holders: 67 },
  { icon: "🛡️", name: "Neighborhood Guardian", desc: "Active for 6+ months", holders: 112 },
  { icon: "💎", name: "Diamond Citizen", desc: "1000+ points earned", holders: 18 },
];

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState("Weekly");
  const { user } = useAuth();

  const data = activeTab === "Weekly" ? LEADERBOARD_DATA.weekly :
               activeTab === "Monthly" ? LEADERBOARD_DATA.monthly :
               LEADERBOARD_DATA.allTime;

  const top3 = data.slice(0, 3);
  const rest = data.slice(3);

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0f" }}>
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-xl"
            style={{ background: "linear-gradient(135deg, #F59E0B, #D97706)" }}>
            <Trophy className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-black text-white mb-2">
            Community <span className="gradient-text-orange">Leaderboard</span>
          </h1>
          <p className="text-slate-400 text-sm">Top citizens making their city better</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex p-1 rounded-xl mb-8 max-w-xs mx-auto"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
          {TABS.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                activeTab === tab ? "gradient-primary text-white shadow-lg" : "text-slate-400 hover:text-white"
              }`}>
              {tab}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            {/* Top 3 Podium */}
            <div className="flex items-end justify-center gap-4 mb-10">
              {/* Reorder: 2nd, 1st, 3rd */}
              {[top3[1], top3[0], top3[2]].map((entry, podiumIndex) => {
                if (!entry) return <div key={podiumIndex} className="w-28" />;
                const rank = podiumIndex === 1 ? 0 : podiumIndex === 0 ? 1 : 2; // map podium to rank 0,1,2
                const rc = rankConfig[rank];
                const heights = ["h-24", "h-32", "h-20"];

                return (
                  <motion.div
                    key={entry.user.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: podiumIndex * 0.1 }}
                    className="flex flex-col items-center"
                  >
                    {rank === 0 && (
                      <motion.div
                        animate={{ rotate: [-5, 5, -5] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="text-3xl mb-2">👑</motion.div>
                    )}
                    <div className={`${rc.size} rounded-full border-4 overflow-hidden mb-2`}
                      style={{ borderColor: rc.color }}>
                      <img src={entry.user.avatar} className="w-full h-full object-cover" alt="" />
                    </div>
                    <div className="text-sm font-bold text-white text-center">{entry.user.name.split(" ")[0]}</div>
                    <div className="text-xs font-black mb-2" style={{ color: rc.color }}>{entry.points.toLocaleString()} pts</div>
                    <div className={`${heights[podiumIndex === 1 ? 0 : podiumIndex === 0 ? 1 : 2]} w-24 rounded-t-xl flex items-center justify-center`}
                      style={{ background: rc.bg, border: `1px solid ${rc.color}30` }}>
                      <span className={`${rc.textSize} font-black`} style={{ color: rc.color }}>#{rank + 1}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Rest of leaderboard */}
            {rest.length > 0 && (
              <div className="glass-card p-2 mb-8">
                {rest.map((entry, i) => (
                  <motion.div
                    key={entry.user.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/03 transition-colors"
                  >
                    <div className="w-8 text-center font-black text-slate-500">#{entry.rank}</div>
                    <img src={entry.user.avatar} className="w-10 h-10 rounded-full border border-white/10" alt="" />
                    <div className="flex-1">
                      <div className="text-sm font-bold text-white">{entry.user.name}</div>
                      <div className="text-xs text-slate-500">{entry.user.location}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-black text-amber-400">{entry.points.toLocaleString()} pts</div>
                      <div className="text-xs text-slate-600">{entry.issues} reports • {entry.verified} verified</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Your Position */}
            {user && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="glass-card p-4 mb-8 border border-blue-500/30"
                style={{ background: "rgba(37,99,235,0.05)" }}
              >
                <div className="text-xs text-slate-500 mb-3 font-semibold uppercase tracking-wider">Your Position</div>
                <div className="flex items-center gap-4">
                  <div className="w-8 text-center font-black text-blue-400">#12</div>
                  <img src={user.avatar} className="w-10 h-10 rounded-full border-2 border-blue-500/50" alt="" />
                  <div className="flex-1">
                    <div className="text-sm font-bold text-white">{user.name}</div>
                    <div className="text-xs text-slate-500">Level {user.level} • {user.location}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-black text-amber-400">{user.points.toLocaleString()} pts</div>
                    <div className="text-xs text-emerald-400 flex items-center gap-1"><ChevronUp className="w-3 h-3" /> 3 places this week</div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Achievements Showcase */}
        <div>
          <h2 className="section-title mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-400" />
            Achievement Badges
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {BADGES.map((badge, i) => (
              <motion.div
                key={badge.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="glass-card p-4 text-center cursor-pointer"
              >
                <div className="text-4xl mb-3">{badge.icon}</div>
                <div className="text-sm font-bold text-white mb-1">{badge.name}</div>
                <div className="text-xs text-slate-500 mb-2">{badge.desc}</div>
                <div className="text-xs text-blue-400">{badge.holders} holders</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Points Guide */}
        <div className="mt-8 glass-card p-6">
          <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            How to Earn Points
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { action: "Report Issue", pts: "+10", emoji: "📸" },
              { action: "Verify Report", pts: "+5", emoji: "✅" },
              { action: "Helpful Comment", pts: "+3", emoji: "💬" },
              { action: "Issue Resolved", pts: "+15", emoji: "🎉" },
            ].map((item) => (
              <div key={item.action} className="bg-white/03 rounded-xl p-3 text-center border border-white/06">
                <div className="text-2xl mb-2">{item.emoji}</div>
                <div className="text-sm font-black text-amber-400">{item.pts}</div>
                <div className="text-xs text-slate-400">{item.action}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
