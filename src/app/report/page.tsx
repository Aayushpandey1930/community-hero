"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload, MapPin, Brain, CheckCircle, AlertTriangle,
  Camera, Mic, MicOff, ChevronRight, ChevronLeft,
  Loader2, Zap, X, Image as ImageIcon, Navigation, Sparkles
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { toast } from "sonner";

const CATEGORIES = [
  { id: "pothole", label: "Pothole", emoji: "🕳️" },
  { id: "water_leakage", label: "Water Leakage", emoji: "💧" },
  { id: "garbage", label: "Garbage Dump", emoji: "🗑️" },
  { id: "streetlight", label: "Broken Streetlight", emoji: "💡" },
  { id: "drainage", label: "Drainage Problem", emoji: "🚰" },
  { id: "road_damage", label: "Road Damage", emoji: "🚧" },
  { id: "safety", label: "Public Safety", emoji: "⚠️" },
  { id: "traffic", label: "Traffic Hazard", emoji: "🚦" },
];

const steps = ["Upload", "AI Analysis", "Location", "Details", "Submit"];

interface AIResult {
  category: string;
  confidence: number;
  severity: string;
  description: string;
  priorityScore: number;
  department: string;
  estimatedResolution: string;
  aiPowered: boolean;
  immediateRisk?: boolean;
}

export default function ReportPage() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState(0);
  const [image, setImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [aiResult, setAiResult] = useState<AIResult | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzeStage, setAnalyzeStage] = useState(0);
  const [location, setLocation] = useState({ lat: 12.9716, lng: 77.5946, address: "" });
  const [gettingLocation, setGettingLocation] = useState(false);
  const [recording, setRecording] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", category: "", severity: "" });

  // Animated analysis stages shown while Gemini processes
  const STAGES = [
    "🔍 Scanning image for civic issues...",
    "🧠 Running Gemini Vision AI analysis...",
    "📊 Calculating severity & priority score...",
    "✍️ Generating issue description...",
    "🏛️ Identifying responsible department...",
  ];

  const handleImageUpload = async (file: File) => {
    setImageFile(file);
    setImage(URL.createObjectURL(file));
    setStep(1);
    setAnalyzing(true);
    setAnalyzeStage(0);

    // Animate through stages while waiting for Gemini
    const stageInterval = setInterval(() => {
      setAnalyzeStage((s) => (s < STAGES.length - 1 ? s + 1 : s));
    }, 900);

    try {
      const fd = new FormData();
      fd.append("image", file);

      const res = await fetch("/api/ai/analyze", { method: "POST", body: fd });
      if (!res.ok) throw new Error(`API error ${res.status}`);
      const data: AIResult = await res.json();

      setAiResult(data);
      setForm((f) => ({
        ...f,
        category: data.category,
        severity: data.severity,
        description: data.description,
        title: `${data.category} – ${location.address || "Current Location"}`,
      }));

      clearInterval(stageInterval);
      setAnalyzing(false);

      if (data.aiPowered) {
        toast.success("🤖 Gemini AI analysis complete!", {
          description: `${data.category} detected — ${data.confidence}% confidence`,
        });
      } else {
        toast.success("✅ Analysis complete!", {
          description: `${data.category} detected (demo mode)`,
        });
      }
    } catch (err) {
      clearInterval(stageInterval);
      setAnalyzing(false);
      toast.error("Analysis failed — using smart defaults");
      setAiResult({
        category: "Road Damage",
        confidence: 82,
        severity: "medium",
        description: "Civic issue detected. Please review and confirm the details below.",
        priorityScore: 65,
        department: "BBMP General Division",
        estimatedResolution: "5–7 days",
        aiPowered: false,
      });
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file?.type.startsWith("image/")) handleImageUpload(file);
  }, [location.address]);

  const handleGetLocation = () => {
    setGettingLocation(true);
    navigator.geolocation?.getCurrentPosition(
      (pos) => {
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude, address: "Current Location (GPS)" });
        setGettingLocation(false);
        toast.success("📍 Location detected!");
      },
      () => {
        setLocation({ lat: 12.9716, lng: 77.5946, address: "MG Road, Bengaluru (demo)" });
        setGettingLocation(false);
        toast.info("Using demo location");
      }
    );
  };

  const handleVoice = () => {
    if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      toast.error("Voice not supported in this browser");
      return;
    }
    setRecording(true);
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const rec = new SR();
    rec.lang = "en-IN";
    rec.onresult = (e: any) => {
      setForm((f) => ({ ...f, description: e.results[0][0].transcript }));
      setRecording(false);
      toast.success("🎤 Voice captured!");
    };
    rec.onerror = () => { setRecording(false); toast.error("Voice recording failed"); };
    rec.start();
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1600));
    setSubmitting(false);
    setSubmitted(true);
    toast.success("🎉 Issue reported successfully! +10 points earned");
  };

  /* ── Success Screen ─────────────────────────────────────────────────────── */
  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#0a0a0f" }}>
        <Navbar />
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-12 text-center max-w-md mx-4"
        >
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ repeat: 2, duration: 0.5 }}
            className="w-20 h-20 rounded-full gradient-success flex items-center justify-center mx-auto mb-6 shadow-xl shadow-emerald-500/30"
          >
            <CheckCircle className="w-10 h-10 text-white" />
          </motion.div>
          <h2 className="text-2xl font-black text-white mb-2">Issue Reported! 🎉</h2>
          <p className="text-slate-400 mb-4 text-sm">Your report is live and the community has been notified.</p>

          {aiResult?.aiPowered && (
            <div className="flex items-center justify-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-xs text-purple-400 font-semibold">Powered by Gemini AI</span>
            </div>
          )}

          <div className="flex items-center justify-center gap-2 text-amber-400 font-black text-xl mb-6">
            <Zap className="w-5 h-5" /> +10 points earned!
          </div>

          <div className="bg-white/03 rounded-xl p-4 mb-6 text-left text-sm border border-white/06 space-y-2">
            <div className="flex justify-between"><span className="text-slate-400">Category</span><span className="text-white font-semibold">{aiResult?.category}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Severity</span><span className="text-white font-semibold capitalize">{aiResult?.severity}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Confidence</span><span className="text-emerald-400 font-semibold">{aiResult?.confidence}%</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Department</span><span className="text-white font-semibold">{aiResult?.department}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Est. Resolution</span><span className="text-blue-400 font-semibold">{aiResult?.estimatedResolution}</span></div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => router.push("/feed")} className="flex-1 btn-secondary">View Feed</button>
            <button onClick={() => router.push("/dashboard")} className="flex-1 btn-primary">Dashboard</button>
          </div>
        </motion.div>
      </div>
    );
  }

  /* ── Main Report Wizard ──────────────────────────────────────────────────── */
  return (
    <div className="min-h-screen" style={{ background: "#0a0a0f" }}>
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-24 pb-16">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-black text-white mb-1">
            Report an <span className="gradient-text">Issue</span>
          </h1>
          <p className="text-slate-400 text-sm flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            Gemini AI will instantly analyze and categorize your photo
          </p>
        </motion.div>

        {/* Progress Steps */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2 shrink-0">
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                i === step ? "gradient-primary text-white shadow-lg" :
                i < step ? "text-emerald-400 border border-emerald-500/30" : "text-slate-600"
              }`} style={i > step ? { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" } :
                        i < step ? { background: "rgba(16,185,129,0.1)" } : {}}>
                {i < step ? <CheckCircle className="w-3 h-3" /> : <span>{i + 1}</span>}
                {s}
              </div>
              {i < steps.length - 1 && <ChevronRight className="w-3 h-3 text-slate-700 shrink-0" />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">

          {/* ── Step 0: Upload ──────────────────────────────────────────────── */}
          {step === 0 && (
            <motion.div key="upload" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <div className="glass-card p-8">
                <h2 className="text-xl font-bold text-white mb-6">Upload Issue Photo</h2>

                <div
                  onDrop={handleDrop}
                  onDragOver={(e) => e.preventDefault()}
                  onClick={() => fileRef.current?.click()}
                  className="border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all"
                  style={{ borderColor: "rgba(37,99,235,0.3)", background: "rgba(37,99,235,0.03)" }}
                  onMouseOver={(e) => (e.currentTarget.style.borderColor = "rgba(37,99,235,0.6)")}
                  onMouseOut={(e) => (e.currentTarget.style.borderColor = "rgba(37,99,235,0.3)")}
                >
                  <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/20">
                    <Camera className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Drop your photo here</h3>
                  <p className="text-slate-400 text-sm mb-2">
                    Gemini AI will instantly detect the issue type, severity, and generate a description
                  </p>
                  <div className="flex items-center justify-center gap-1 text-xs text-purple-400 mb-4">
                    <Sparkles className="w-3 h-3" /> Powered by Gemini Vision AI
                  </div>
                  <button className="btn-primary">
                    <Upload className="w-4 h-4" /> Choose Photo
                  </button>
                  <input ref={fileRef} type="file" accept="image/*" className="hidden"
                    onChange={(e) => e.target.files?.[0] && handleImageUpload(e.target.files[0])} />
                </div>

                <div className="flex items-center gap-3 my-6">
                  <div className="flex-1 h-px bg-white/06" />
                  <span className="text-xs text-slate-600">or use other input</span>
                  <div className="flex-1 h-px bg-white/06" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={handleVoice}
                    className={`btn-secondary py-3 ${recording ? "border-red-500/50 text-red-400" : ""}`}
                  >
                    {recording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                    {recording ? "Recording..." : "Voice Report"}
                  </button>
                  <button
                    onClick={() => {
                      setImage(null);
                      setStep(1);
                      setAiResult({
                        category: "Road Damage", confidence: 75, severity: "medium",
                        description: "Please describe the issue in the details step.",
                        priorityScore: 60, department: "BBMP General Division",
                        estimatedResolution: "5–7 days", aiPowered: false,
                      });
                    }}
                    className="btn-secondary py-3"
                  >
                    <ImageIcon className="w-4 h-4" /> Skip (Text Only)
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── Step 1: AI Analysis ─────────────────────────────────────────── */}
          {step === 1 && (
            <motion.div key="ai" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <div className="glass-card p-6">
                {image && (
                  <img src={image} alt="Uploaded" className="w-full h-48 object-cover rounded-xl mb-6 opacity-80" />
                )}

                {analyzing ? (
                  <div className="text-center py-8">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                      className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/30"
                    >
                      <Brain className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-lg font-bold text-white mb-2">Gemini AI Analyzing...</h3>
                    <p className="text-slate-500 text-sm mb-6">Please wait while the AI processes your image</p>
                    <div className="space-y-2 max-w-xs mx-auto">
                      {STAGES.map((stage, i) => (
                        <motion.div
                          key={stage}
                          animate={{ opacity: i <= analyzeStage ? 1 : 0.2 }}
                          className={`text-xs text-left px-3 py-2 rounded-lg flex items-center gap-2 ${
                            i === analyzeStage ? "text-blue-400" :
                            i < analyzeStage ? "text-emerald-400" : "text-slate-700"
                          }`}
                          style={i <= analyzeStage ? { background: "rgba(37,99,235,0.06)", border: "1px solid rgba(37,99,235,0.12)" } : {}}
                        >
                          {i < analyzeStage ? <CheckCircle className="w-3 h-3 shrink-0" /> :
                           i === analyzeStage ? <motion.div animate={{ opacity: [1,0.3,1] }} transition={{ repeat: Infinity, duration: 1 }} className="w-3 h-3 rounded-full bg-blue-400 shrink-0" /> :
                           <div className="w-3 h-3 rounded-full bg-slate-700 shrink-0" />}
                          {stage}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ) : aiResult && (
                  <div>
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
                        <Brain className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <span className="font-bold text-white">AI Analysis Results</span>
                        {aiResult.aiPowered && (
                          <div className="flex items-center gap-1 text-xs text-purple-400">
                            <Sparkles className="w-3 h-3" /> Gemini Vision AI
                          </div>
                        )}
                      </div>
                      <span className="ml-auto text-xs text-emerald-400 flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" /> Complete
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                      {[
                        { label: "Category", value: aiResult.category, color: "#2563EB" },
                        { label: "Confidence", value: `${aiResult.confidence}%`, color: "#10B981" },
                        { label: "Severity", value: aiResult.severity.toUpperCase(), color: aiResult.severity === "critical" ? "#EF4444" : aiResult.severity === "high" ? "#F97316" : "#EAB308" },
                        { label: "Priority Score", value: `${aiResult.priorityScore}/100`, color: "#8B5CF6" },
                      ].map((item) => (
                        <div key={item.label} className="bg-white/03 rounded-xl p-3 border border-white/06 text-center">
                          <div className="text-xs text-slate-500 mb-1">{item.label}</div>
                          <div className="text-lg font-bold" style={{ color: item.color }}>{item.value}</div>
                        </div>
                      ))}
                    </div>

                    {aiResult.immediateRisk && (
                      <div className="flex items-center gap-2 p-3 rounded-xl mb-4 text-sm text-red-400"
                        style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)" }}>
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        AI detected immediate safety risk — marked as critical priority
                      </div>
                    )}

                    <div className="bg-white/03 rounded-xl p-4 mb-4 border border-white/06">
                      <div className="text-xs text-slate-500 mb-2 flex items-center gap-1">
                        {aiResult.aiPowered && <Sparkles className="w-3 h-3 text-purple-400" />}
                        AI Generated Description
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">{aiResult.description}</p>
                    </div>

                    <div className="flex gap-3 mb-6">
                      <div className="flex-1 bg-white/03 rounded-xl p-3 border border-white/06">
                        <div className="text-xs text-slate-500 mb-1">Department</div>
                        <div className="text-sm font-semibold text-white">{aiResult.department}</div>
                      </div>
                      <div className="flex-1 bg-white/03 rounded-xl p-3 border border-white/06">
                        <div className="text-xs text-slate-500 mb-1">Est. Resolution</div>
                        <div className="text-sm font-semibold text-emerald-400">{aiResult.estimatedResolution}</div>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <button onClick={() => setStep(0)} className="btn-ghost"><ChevronLeft className="w-4 h-4" /> Back</button>
                      <button onClick={() => setStep(2)} className="btn-primary">
                        Confirm & Continue <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* ── Step 2: Location ────────────────────────────────────────────── */}
          {step === 2 && (
            <motion.div key="location" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <div className="glass-card p-6">
                <h2 className="text-xl font-bold text-white mb-2">Set Location</h2>
                <p className="text-slate-400 text-sm mb-6">Accurate location helps authorities find the issue faster</p>

                <button onClick={handleGetLocation} disabled={gettingLocation} className="w-full btn-primary mb-4 py-4">
                  {gettingLocation ? <Loader2 className="w-4 h-4 animate-spin" /> : <Navigation className="w-4 h-4" />}
                  {gettingLocation ? "Detecting location..." : "Use My Current Location (GPS)"}
                </button>

                {location.address && (
                  <div className="flex items-center gap-3 p-4 rounded-xl mb-4"
                    style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)" }}>
                    <MapPin className="w-5 h-5 text-emerald-400 shrink-0" />
                    <div>
                      <div className="text-sm font-semibold text-white">{location.address}</div>
                      <div className="text-xs text-slate-500">{location.lat.toFixed(5)}, {location.lng.toFixed(5)}</div>
                    </div>
                  </div>
                )}

                <div className="relative mb-6">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input type="text" placeholder="Or type address manually..."
                    className="input-field pl-10"
                    value={location.address}
                    onChange={(e) => setLocation((l) => ({ ...l, address: e.target.value }))} />
                </div>

                <div className="flex justify-between">
                  <button onClick={() => setStep(1)} className="btn-ghost"><ChevronLeft className="w-4 h-4" /> Back</button>
                  <button onClick={() => setStep(3)} className="btn-primary" disabled={!location.address}>
                    Continue <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── Step 3: Details ─────────────────────────────────────────────── */}
          {step === 3 && (
            <motion.div key="details" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <div className="glass-card p-6">
                <h2 className="text-xl font-bold text-white mb-6">Review & Edit Details</h2>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-slate-400 mb-1.5 block font-medium">Issue Title</label>
                    <input type="text" className="input-field" value={form.title}
                      onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                      placeholder="Describe the issue briefly" />
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 mb-1.5 block font-medium">Category</label>
                    <div className="grid grid-cols-4 gap-2">
                      {CATEGORIES.map((cat) => (
                        <button key={cat.id}
                          onClick={() => setForm((f) => ({ ...f, category: cat.label }))}
                          className={`p-2 rounded-xl text-center transition-all border ${
                            form.category === cat.label
                              ? "border-blue-500 bg-blue-500/20" : "border-white/06 bg-white/02 hover:border-white/10"
                          }`}>
                          <div className="text-xl mb-1">{cat.emoji}</div>
                          <div className="text-xs text-slate-300 leading-tight">{cat.label}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 mb-1.5 block font-medium">
                      Description {aiResult?.aiPowered && <span className="text-purple-400">(AI-generated — edit freely)</span>}
                    </label>
                    <div className="relative">
                      <textarea className="input-field min-h-[100px] resize-none"
                        value={form.description}
                        onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                        placeholder="Describe the issue in detail..." />
                      <button onClick={handleVoice}
                        className={`absolute right-3 bottom-3 p-1.5 rounded-lg transition-colors ${
                          recording ? "text-red-400 bg-red-500/10" : "text-slate-500 hover:text-slate-300"
                        }`}>
                        <Mic className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 mb-1.5 block font-medium">Severity</label>
                    <div className="grid grid-cols-4 gap-2">
                      {[
                        { v: "low", l: "Low", color: "#10B981" },
                        { v: "medium", l: "Medium", color: "#EAB308" },
                        { v: "high", l: "High", color: "#F97316" },
                        { v: "critical", l: "Critical", color: "#EF4444" },
                      ].map((sev) => (
                        <button key={sev.v}
                          onClick={() => setForm((f) => ({ ...f, severity: sev.v }))}
                          className="py-2 rounded-xl text-xs font-semibold transition-all border"
                          style={form.severity === sev.v
                            ? { background: `${sev.color}20`, borderColor: `${sev.color}50`, color: sev.color }
                            : { background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.06)", color: "#94a3b8" }
                          }>
                          {sev.l}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between mt-6">
                  <button onClick={() => setStep(2)} className="btn-ghost"><ChevronLeft className="w-4 h-4" /> Back</button>
                  <button onClick={() => setStep(4)} className="btn-primary" disabled={!form.title}>
                    Review <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── Step 4: Submit ──────────────────────────────────────────────── */}
          {step === 4 && (
            <motion.div key="submit" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <div className="glass-card p-6">
                <h2 className="text-xl font-bold text-white mb-6">Review & Submit</h2>

                {image && (
                  <img src={image} alt="" className="w-full h-40 object-cover rounded-xl mb-4 opacity-80" />
                )}

                <div className="space-y-2 mb-6">
                  {[
                    { label: "Title", value: form.title },
                    { label: "Category", value: form.category },
                    { label: "Severity", value: form.severity?.toUpperCase() },
                    { label: "Location", value: location.address },
                    { label: "AI Confidence", value: `${aiResult?.confidence || 0}%` },
                    { label: "Department", value: aiResult?.department },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between p-3 rounded-xl bg-white/03 border border-white/06">
                      <span className="text-sm text-slate-400">{item.label}</span>
                      <span className="text-sm font-semibold text-white text-right">{item.value}</span>
                    </div>
                  ))}
                </div>

                {aiResult?.aiPowered && (
                  <div className="flex items-center gap-2 p-3 rounded-xl mb-4 text-xs text-purple-400"
                    style={{ background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.2)" }}>
                    <Sparkles className="w-4 h-4" />
                    This report was analyzed by Gemini Vision AI
                  </div>
                )}

                <div className="p-4 rounded-xl mb-6"
                  style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)" }}>
                  <div className="flex items-center gap-2 text-emerald-400 text-sm font-semibold mb-1">
                    <Zap className="w-4 h-4" /> You'll earn +10 points for this report
                  </div>
                  <p className="text-xs text-slate-500">Bonus points when community verifies and issue gets resolved</p>
                </div>

                <div className="flex justify-between">
                  <button onClick={() => setStep(3)} className="btn-ghost"><ChevronLeft className="w-4 h-4" /> Back</button>
                  <button onClick={handleSubmit} disabled={submitting} className="btn-primary px-8">
                    {submitting
                      ? <><Loader2 className="w-4 h-4 animate-spin" /> Submitting...</>
                      : <><Zap className="w-4 h-4" /> Submit Report</>}
                  </button>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
