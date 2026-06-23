"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Search, Filter, MapPin, ThumbsUp, MessageSquare, Clock,
  ChevronDown, AlertTriangle, CheckCircle, Loader2, Eye,
  SortAsc, RefreshCcw
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { MOCK_ISSUES } from "@/lib/mock-data";
import { getStatusColor, formatRelativeTime, truncate } from "@/lib/utils";
import type { Issue } from "@/lib/mock-data";
import { toast } from "sonner";

const CATEGORIES = ["All", "Road Damage", "Water Leakage", "Garbage Dump", "Broken Streetlight", "Drainage Problem"];
const STATUSES = ["All", "Reported", "Verified", "Assigned", "In Progress", "Resolved"];
const SORT_OPTIONS = ["Newest", "Most Voted", "Highest Priority", "Severity"];

const severityConfig: Record<string, { color: string; bg: string; label: string }> = {
  critical: { color: "#EF4444", bg: "rgba(239,68,68,0.1)", label: "CRITICAL" },
  high: { color: "#F97316", bg: "rgba(249,115,22,0.1)", label: "HIGH" },
  medium: { color: "#EAB308", bg: "rgba(234,179,8,0.1)", label: "MEDIUM" },
  low: { color: "#10B981", bg: "rgba(16,185,129,0.1)", label: "LOW" },
};

function IssueCard({ issue, index }: { issue: Issue; index: number }) {
  const [upvoted, setUpvoted] = useState(false);
  const [upvotes, setUpvotes] = useState(issue.upvotes);
  const sev = severityConfig[issue.severity];

  const handleUpvote = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!upvoted) {
      setUpvotes(u => u + 1);
      setUpvoted(true);
      toast.success("+5 points! Thanks for verifying 🎉");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link href={`/issues/${issue.id}`}>
        <div className="glass-card p-0 overflow-hidden cursor-pointer group">
          <div className="flex">
            {/* Image */}
            <div className="w-32 sm:w-40 shrink-0 relative">
              {issue.images[0] ? (
                <img src={issue.images[0]} alt="" className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity" style={{ minHeight: "120px" }} />
              ) : (
                <div className="w-full h-full bg-white/03 flex items-center justify-center" style={{ minHeight: "120px" }}>
                  <MapPin className="w-8 h-8 text-slate-600" />
                </div>
              )}
              {/* Severity badge */}
              <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded text-xs font-bold"
                style={{ background: sev.bg, color: sev.color, border: `1px solid ${sev.color}30` }}>
                {sev.label}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 p-4">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-1">
                  {issue.title}
                </h3>
                <span className={`badge shrink-0 text-xs ${getStatusColor(issue.status)}`}>
                  {issue.status.replace("_", " ")}
                </span>
              </div>

              <p className="text-xs text-slate-400 mb-3 line-clamp-2">{issue.description}</p>

              <div className="flex items-center gap-1 text-xs text-slate-500 mb-3">
                <MapPin className="w-3 h-3 shrink-0" />
                <span>{truncate(issue.address, 40)}</span>
              </div>

              {/* AI Badge */}
              <div className="flex items-center gap-2 mb-3">
                <div className="text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{ background: "rgba(37,99,235,0.1)", color: "#60a5fa", border: "1px solid rgba(37,99,235,0.2)" }}>
                  🤖 {issue.aiCategory} • {issue.aiConfidence}% confident
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button
                    onClick={handleUpvote}
                    className={`flex items-center gap-1.5 text-xs transition-colors ${upvoted ? "text-blue-400" : "text-slate-500 hover:text-blue-400"}`}
                  >
                    <ThumbsUp className={`w-3.5 h-3.5 ${upvoted ? "fill-blue-400" : ""}`} />
                    {upvotes}
                  </button>
                  <span className="flex items-center gap-1.5 text-xs text-slate-500">
                    <MessageSquare className="w-3.5 h-3.5" />
                    {issue.comments.length}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-slate-500">
                    <CheckCircle className="w-3.5 h-3.5" />
                    {issue.verifiedCount} verified
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <img src={issue.userAvatar} className="w-5 h-5 rounded-full" alt="" />
                  <span className="text-xs text-slate-500">{formatRelativeTime(issue.createdAt)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function FeedPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("Newest");

  const filtered = MOCK_ISSUES.filter(issue => {
    const matchSearch = search === "" ||
      issue.title.toLowerCase().includes(search.toLowerCase()) ||
      issue.description.toLowerCase().includes(search.toLowerCase()) ||
      issue.address.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "All" || issue.category === category;
    const matchStatus = status === "All" || issue.status === status.toLowerCase().replace(" ", "_");
    return matchSearch && matchCategory && matchStatus;
  }).sort((a, b) => {
    if (sort === "Most Voted") return b.upvotes - a.upvotes;
    if (sort === "Highest Priority") return b.priorityScore - a.priorityScore;
    if (sort === "Severity") {
      const order = { critical: 4, high: 3, medium: 2, low: 1 };
      return (order[b.severity] || 0) - (order[a.severity] || 0);
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0f" }}>
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-black text-white mb-1">Community <span className="gradient-text">Feed</span></h1>
          <p className="text-slate-400 text-sm">{filtered.length} issues in your area</p>
        </motion.div>

        {/* Search & Filters */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-4 mb-6">
          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search issues, locations, categories..."
              className="input-field pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Filter row */}
          <div className="flex flex-wrap gap-3">
            {/* Category */}
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                    category === cat
                      ? "gradient-primary text-white shadow-md"
                      : "text-slate-400 hover:text-white"
                  }`}
                  style={category !== cat ? { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" } : {}}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="ml-auto flex items-center gap-2">
              <SortAsc className="w-4 h-4 text-slate-500" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="text-xs rounded-lg px-2 py-1 text-slate-300"
                style={{ background: "rgba(22,23,35,0.8)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                {SORT_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Status Filter Pills */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                status === s ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
              }`}
              style={status !== s ? { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" } : {}}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Issue List */}
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="glass-card p-16 text-center">
              <Search className="w-12 h-12 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400 font-medium">No issues found</p>
              <p className="text-slate-600 text-sm mt-1">Try changing your filters</p>
            </motion.div>
          ) : (
            <motion.div key="list" className="space-y-4">
              {filtered.map((issue, i) => (
                <IssueCard key={issue.id} issue={issue} index={i} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
