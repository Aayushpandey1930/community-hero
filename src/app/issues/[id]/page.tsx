"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, ThumbsUp, MessageSquare, CheckCircle, Clock,
  Brain, AlertTriangle, ChevronLeft, Send, User,
  ThumbsDown, Share2, Flag, Zap, ArrowUpRight
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { MOCK_ISSUES } from "@/lib/mock-data";
import { getStatusColor, formatDate, formatRelativeTime } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import Link from "next/link";

const STATUS_STEPS = ["reported", "verified", "assigned", "in_progress", "resolved", "closed"];

const statusIcons: Record<string, React.ReactNode> = {
  reported: <Flag className="w-4 h-4" />,
  verified: <CheckCircle className="w-4 h-4" />,
  assigned: <User className="w-4 h-4" />,
  in_progress: <Zap className="w-4 h-4" />,
  resolved: <CheckCircle className="w-4 h-4" />,
  closed: <CheckCircle className="w-4 h-4" />,
};

export default function IssueDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const issue = MOCK_ISSUES.find(i => i.id === params.id);

  const [upvoted, setUpvoted] = useState(false);
  const [upvotes, setUpvotes] = useState(issue?.upvotes || 0);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState(issue?.comments || []);
  const [verified, setVerified] = useState(false);

  if (!issue) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#0a0a0f" }}>
        <Navbar />
        <div className="text-center">
          <h2 className="text-xl text-white mb-2">Issue not found</h2>
          <Link href="/feed"><button className="btn-primary">Back to Feed</button></Link>
        </div>
      </div>
    );
  }

  const currentStepIndex = STATUS_STEPS.indexOf(issue.status);
  const severityColors: Record<string, string> = {
    critical: "#EF4444", high: "#F97316", medium: "#EAB308", low: "#10B981"
  };

  const handleUpvote = () => {
    if (!upvoted) {
      setUpvotes(u => u + 1);
      setUpvoted(true);
      toast.success("+5 points! Thanks for verifying");
    }
  };

  const handleVerify = () => {
    if (!verified) {
      setVerified(true);
      toast.success("🎉 Report verified! +5 points earned");
    }
  };

  const handleComment = () => {
    if (!comment.trim()) return;
    const newComment = {
      id: `c${Date.now()}`,
      userId: user?.id || "demo",
      userName: user?.name || "Demo User",
      userAvatar: user?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=demo",
      text: comment,
      createdAt: new Date().toISOString(),
      helpful: 0,
    };
    setComments(c => [...c, newComment]);
    setComment("");
    toast.success("+3 points for your comment!");
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard!");
  };

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0f" }}>
      <Navbar />

      {/* Emergency Alert */}
      {issue.severity === "critical" && (
        <motion.div
          animate={{ borderColor: ["rgba(239,68,68,0.4)", "rgba(239,68,68,0.8)", "rgba(239,68,68,0.4)"] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="fixed top-16 left-0 right-0 z-40 border-b px-4 py-2 text-center text-sm font-semibold text-red-400"
          style={{ background: "rgba(239,68,68,0.08)" }}
        >
          <AlertTriangle className="w-4 h-4 inline mr-2" />
          ⚠️ CRITICAL ISSUE — Emergency response may be required
        </motion.div>
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-24 pb-16" style={{ paddingTop: issue.severity === "critical" ? "6rem" : undefined }}>
        {/* Back button */}
        <button onClick={() => router.back()} className="btn-ghost mb-6">
          <ChevronLeft className="w-4 h-4" /> Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Issue Card */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden">
              {/* Image */}
              {issue.images[0] && (
                <div className="relative">
                  <img src={issue.images[0]} alt="" className="w-full h-64 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10111a] via-transparent to-transparent" />
                  {/* Severity badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-bold"
                    style={{ background: `${severityColors[issue.severity]}20`, color: severityColors[issue.severity], border: `1px solid ${severityColors[issue.severity]}40`, backdropFilter: "blur(8px)" }}>
                    {issue.severity.toUpperCase()}
                  </div>
                  <span className={`absolute top-4 right-4 badge ${getStatusColor(issue.status)}`} style={{ backdropFilter: "blur(8px)" }}>
                    {issue.status.replace("_", " ")}
                  </span>
                </div>
              )}

              <div className="p-6">
                <h1 className="text-2xl font-black text-white mb-3">{issue.title}</h1>
                <p className="text-slate-400 leading-relaxed mb-4">{issue.description}</p>

                <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>{issue.address}</span>
                </div>

                {/* Reporter */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={issue.userAvatar} className="w-8 h-8 rounded-full border border-white/10" alt="" />
                    <div>
                      <span className="text-sm font-semibold text-white">{issue.userName}</span>
                      <div className="text-xs text-slate-500">{formatRelativeTime(issue.createdAt)}</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={handleUpvote}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all ${upvoted ? "bg-blue-500/20 text-blue-400 border border-blue-500/30" : "btn-ghost"}`}>
                      <ThumbsUp className={`w-4 h-4 ${upvoted ? "fill-blue-400" : ""}`} />
                      {upvotes}
                    </button>
                    <button onClick={handleShare} className="btn-ghost">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* AI Analysis Panel */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">AI Analysis</h3>
                  <p className="text-xs text-slate-500">Powered by Gemini Vision</p>
                </div>
                <span className="ml-auto text-xs px-2 py-0.5 rounded-full text-emerald-400" style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)" }}>
                  <CheckCircle className="w-3 h-3 inline mr-1" />
                  Analyzed
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                {[
                  { label: "Category", value: issue.aiCategory, color: "#2563EB" },
                  { label: "Confidence", value: `${issue.aiConfidence}%`, color: "#10B981" },
                  { label: "AI Severity", value: issue.aiSeverity, color: severityColors[issue.severity] },
                  { label: "Priority", value: `${issue.priorityScore}/100`, color: "#8B5CF6" },
                ].map((item) => (
                  <div key={item.label} className="bg-white/03 rounded-xl p-3 border border-white/06 text-center">
                    <div className="text-xs text-slate-500 mb-1">{item.label}</div>
                    <div className="text-base font-bold" style={{ color: item.color }}>{item.value}</div>
                  </div>
                ))}
              </div>

              <div className="bg-white/03 rounded-xl p-4 border border-white/06 mb-4">
                <p className="text-sm text-slate-300">{issue.aiDescription}</p>
              </div>

              <div className="flex gap-3">
                <div className="flex-1 bg-white/03 rounded-xl p-3 border border-white/06">
                  <div className="text-xs text-slate-500 mb-1">Assigned Department</div>
                  <div className="text-sm font-semibold text-white">{issue.department}</div>
                </div>
                <div className="flex-1 bg-white/03 rounded-xl p-3 border border-white/06">
                  <div className="text-xs text-slate-500 mb-1">Est. Resolution</div>
                  <div className="text-sm font-semibold text-emerald-400">{issue.estimatedResolution}</div>
                </div>
              </div>
            </motion.div>

            {/* Comments */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6">
              <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-blue-400" />
                Comments ({comments.length})
              </h3>

              <div className="space-y-4 mb-4">
                {comments.map((c) => (
                  <div key={c.id} className="flex gap-3">
                    <img src={c.userAvatar} className="w-8 h-8 rounded-full shrink-0 border border-white/10" alt="" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-white">{c.userName}</span>
                        <span className="text-xs text-slate-600">{formatRelativeTime(c.createdAt)}</span>
                      </div>
                      <p className="text-sm text-slate-300">{c.text}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button className="flex items-center gap-1 text-xs text-slate-500 hover:text-blue-400 transition-colors">
                          <ThumbsUp className="w-3 h-3" /> {c.helpful} helpful
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {comments.length === 0 && (
                  <p className="text-sm text-slate-600 text-center py-4">No comments yet. Be the first!</p>
                )}
              </div>

              {/* Comment Input */}
              <div className="flex gap-3">
                {user && <img src={user.avatar} className="w-8 h-8 rounded-full shrink-0 border border-white/10" alt="" />}
                <div className="flex-1 flex gap-2">
                  <input
                    type="text"
                    placeholder="Add a comment..."
                    className="input-field flex-1"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleComment()}
                  />
                  <button onClick={handleComment} className="btn-primary px-3 py-2">
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Issue Timeline */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-card p-5">
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-400" />
                Resolution Timeline
              </h3>

              {/* Progress bar */}
              <div className="flex items-center gap-1 mb-5">
                {STATUS_STEPS.slice(0, 5).map((s, i) => (
                  <div key={s} className="flex-1 h-1.5 rounded-full transition-all"
                    style={{ background: i <= currentStepIndex ? "#2563EB" : "rgba(255,255,255,0.06)" }} />
                ))}
              </div>

              {/* Timeline events */}
              <div className="space-y-4 relative timeline-line">
                {issue.timeline.map((event, i) => (
                  <div key={event.id} className="flex gap-3 pl-9 relative">
                    <div className="absolute left-0 w-10 h-10 rounded-full flex items-center justify-center shrink-0 border"
                      style={{
                        background: i === issue.timeline.length - 1 ? "linear-gradient(135deg, #2563EB, #1d4ed8)" : "rgba(37,99,235,0.1)",
                        borderColor: i === issue.timeline.length - 1 ? "#2563EB" : "rgba(37,99,235,0.2)",
                      }}>
                      <div className="text-blue-400 scale-75">
                        {statusIcons[event.status] || <CheckCircle className="w-4 h-4" />}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{event.message}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{formatDate(event.timestamp)}</p>
                      <p className="text-xs text-slate-600">by {event.author}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Verify Button */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-5">
              <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                Community Verification
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                {issue.verifiedCount} community members have verified this issue
              </p>
              <div className="progress-bar mb-4">
                <div className="progress-fill" style={{ width: `${Math.min((issue.verifiedCount / 50) * 100, 100)}%` }} />
              </div>
              <button
                onClick={handleVerify}
                disabled={verified}
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                  verified
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-not-allowed"
                    : "btn-secondary border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20"
                }`}
              >
                {verified ? <><CheckCircle className="w-4 h-4 inline mr-2" />Verified!</> : <><CheckCircle className="w-4 h-4 inline mr-2" />Verify This Issue (+5 pts)</>}
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="glass-card p-5">
              <h3 className="text-sm font-bold text-white mb-4">Issue Stats</h3>
              <div className="space-y-3">
                {[
                  { label: "Community Votes", value: upvotes },
                  { label: "Verified By", value: `${issue.verifiedCount} citizens` },
                  { label: "Priority Score", value: `${issue.priorityScore}/100` },
                  { label: "Category", value: issue.category },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between">
                    <span className="text-xs text-slate-500">{item.label}</span>
                    <span className="text-xs font-semibold text-white">{item.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
