"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Filter, Layers, TrendingUp, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import { MOCK_ISSUES } from "@/lib/mock-data";
import { getStatusColor, truncate } from "@/lib/utils";
import Link from "next/link";

// Dynamically import the map component to avoid SSR issues with Leaflet
const MapView = dynamic(() => import("@/components/MapView"), { ssr: false, loading: () => (
  <div className="w-full h-full flex items-center justify-center bg-[#1a1b2e]">
    <div className="text-center">
      <div className="w-12 h-12 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
      <p className="text-slate-400 text-sm">Loading Map...</p>
    </div>
  </div>
) });

const FILTERS = ["All", "Critical", "High", "Medium", "Resolved"];
const RADII = ["1 km", "5 km", "10 km"];

export default function MapPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [radius, setRadius] = useState("5 km");
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState<(typeof MOCK_ISSUES)[0] | null>(null);

  const filtered = MOCK_ISSUES.filter(issue => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Resolved") return issue.status === "resolved";
    return issue.severity === activeFilter.toLowerCase();
  });

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0f" }}>
      <Navbar />

      <div className="pt-16 h-screen flex flex-col">
        {/* Top Controls */}
        <div className="glass border-b border-white/05 px-4 py-3 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-semibold text-white">Live Map</span>
            <span className="text-xs text-slate-500">• {filtered.length} issues</span>
          </div>

          <div className="flex gap-2 flex-wrap">
            {FILTERS.map((f) => (
              <button key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  activeFilter === f ? "gradient-primary text-white" : "text-slate-400 hover:text-white"
                }`}
                style={activeFilter !== f ? { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" } : {}}>
                {f}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {/* Radius selector */}
            <select value={radius} onChange={(e) => setRadius(e.target.value)}
              className="text-xs rounded-lg px-2 py-1 text-slate-300"
              style={{ background: "rgba(22,23,35,0.8)", border: "1px solid rgba(255,255,255,0.08)" }}>
              {RADII.map(r => <option key={r}>{r}</option>)}
            </select>

            {/* Heatmap toggle */}
            <button
              onClick={() => setShowHeatmap(h => !h)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                showHeatmap ? "bg-orange-500/20 text-orange-400 border border-orange-500/30" : "btn-ghost"
              }`}>
              <Layers className="w-3.5 h-3.5" />
              Heatmap
            </button>
          </div>
        </div>

        {/* Map + Sidebar layout */}
        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar */}
          <div className="w-80 shrink-0 hidden lg:flex flex-col glass border-r border-white/05 overflow-y-auto">
            <div className="p-4 border-b border-white/05">
              <h3 className="text-sm font-bold text-white mb-1">Issues in View</h3>
              <p className="text-xs text-slate-500">{filtered.length} issues found</p>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {filtered.map((issue) => (
                <div key={issue.id}
                  onClick={() => setSelectedIssue(issue)}
                  className={`p-3 rounded-xl cursor-pointer transition-all border ${
                    selectedIssue?.id === issue.id
                      ? "border-blue-500/50 bg-blue-500/10"
                      : "border-white/06 bg-white/02 hover:border-white/10"
                  }`}>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{
                      background: issue.status === "resolved" ? "#10B981" :
                        issue.severity === "critical" ? "#EF4444" :
                        issue.severity === "high" ? "#F97316" : "#EAB308"
                    }} />
                    <div>
                      <p className="text-sm text-white font-medium line-clamp-1">{issue.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{truncate(issue.address, 30)}</p>
                      <span className={`badge text-xs mt-1 ${getStatusColor(issue.status)}`}>
                        {issue.status.replace("_", " ")}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="p-4 border-t border-white/05">
              <div className="text-xs text-slate-500 mb-3 font-semibold">Map Legend</div>
              <div className="space-y-1.5">
                {[
                  { color: "#EF4444", label: "Critical" },
                  { color: "#F97316", label: "High" },
                  { color: "#EAB308", label: "Medium" },
                  { color: "#10B981", label: "Resolved" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full shrink-0" style={{ background: item.color }} />
                    <span className="text-xs text-slate-400">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="flex-1 relative">
            <MapView issues={filtered} selectedIssue={selectedIssue} onSelectIssue={setSelectedIssue} showHeatmap={showHeatmap} />

            {/* Predictive zones overlay button */}
            <div className="absolute bottom-4 right-4 z-[1000]">
              <Link href="/analytics">
                <button className="glass btn-secondary text-xs flex items-center gap-2">
                  <TrendingUp className="w-3.5 h-3.5" />
                  Predictive Zones
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Issue popup on mobile */}
        {selectedIssue && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className="lg:hidden absolute bottom-0 left-0 right-0 z-[1001] glass-card rounded-b-none rounded-t-2xl p-4 border-t border-white/08"
          >
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-sm font-bold text-white">{selectedIssue.title}</h3>
              <button onClick={() => setSelectedIssue(null)} className="text-slate-500 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-400 mb-3">{selectedIssue.address}</p>
            <div className="flex items-center gap-3">
              <span className={`badge ${getStatusColor(selectedIssue.status)}`}>{selectedIssue.status}</span>
              <Link href={`/issues/${selectedIssue.id}`}>
                <button className="btn-primary text-xs py-1.5 px-3">View Details</button>
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
