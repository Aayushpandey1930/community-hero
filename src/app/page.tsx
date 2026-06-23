"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Shield, Zap, MapPin, Users, BarChart3, Award, ArrowRight,
  CheckCircle, Star, TrendingUp, Eye, MessageSquare, Bell,
  ChevronRight, Play, Sparkles, Brain, Globe, Lock
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

function AnimatedCounter({ end, duration = 2000, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const features = [
  {
    icon: Brain,
    title: "AI-Powered Analysis",
    description: "Automatically categorizes issues, detects severity, and generates descriptions from photos using Gemini AI.",
    color: "from-blue-500 to-indigo-600",
    glow: "rgba(99, 102, 241, 0.2)",
  },
  {
    icon: MapPin,
    title: "Interactive Heatmaps",
    description: "Visualize civic problems geographically with real-time heatmaps, clustering, and zone-based risk predictions.",
    color: "from-emerald-500 to-teal-600",
    glow: "rgba(16, 185, 129, 0.2)",
  },
  {
    icon: Users,
    title: "Community Verification",
    description: "Citizens upvote and verify reports, building trust through collective intelligence and peer validation.",
    color: "from-orange-500 to-red-600",
    glow: "rgba(249, 115, 22, 0.2)",
  },
  {
    icon: BarChart3,
    title: "Predictive Analytics",
    description: "AI forecasts future problem zones using historical data, weather patterns, and infrastructure aging.",
    color: "from-purple-500 to-pink-600",
    glow: "rgba(168, 85, 247, 0.2)",
  },
  {
    icon: Award,
    title: "Gamified Participation",
    description: "Earn points, unlock achievements, and climb leaderboards for active civic engagement.",
    color: "from-amber-500 to-orange-600",
    glow: "rgba(245, 158, 11, 0.2)",
  },
  {
    icon: Bell,
    title: "Real-Time Tracking",
    description: "Track complaint status from submission to resolution with live WebSocket updates and notifications.",
    color: "from-cyan-500 to-blue-600",
    glow: "rgba(6, 182, 212, 0.2)",
  },
];

const steps = [
  { step: "01", title: "Report an Issue", desc: "Upload a photo, add location, and let AI handle the categorization automatically.", icon: Zap },
  { step: "02", title: "Community Verifies", desc: "Neighbors upvote and validate reports, boosting credibility and priority scores.", icon: Users },
  { step: "03", title: "Authorities Act", desc: "Government departments receive prioritized, AI-ranked issue lists and update status.", icon: Shield },
  { step: "04", title: "Issue Resolved", desc: "Track real-time progress and earn reward points when issues get fixed.", icon: CheckCircle },
];

const stats = [
  { label: "Issues Reported", value: 12478, suffix: "+", color: "#2563EB" },
  { label: "Issues Resolved", value: 8923, suffix: "+", color: "#10B981" },
  { label: "Active Citizens", value: 48293, suffix: "+", color: "#F97316" },
  { label: "Cities Covered", value: 24, suffix: "", color: "#8B5CF6" },
];

const testimonials = [
  { name: "Priya Nair", location: "Mumbai", text: "Our street was flooded for weeks. I reported on Community Hero and it was fixed within 3 days!", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=priya", role: "Top Contributor" },
  { name: "Rajesh Kumar", location: "Bengaluru", text: "As a municipal officer, this platform gives me clear, prioritized reports instead of random complaints.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=rajesh", role: "Government Official" },
  { name: "Sneha Patel", location: "Ahmedabad", text: "I love the gamification! Earned the 'Community Hero' badge last week. Makes civic duty fun.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sneha", role: "Community Hero" },
];

export default function LandingPage() {
  const { user, demoLogin } = useAuth();
  const router = useRouter();
  const heroRef = useRef(null);

  const handleGetStarted = () => {
    if (user) {
      router.push("/dashboard");
    } else {
      demoLogin();
      toast.success("🎉 Welcome! You're now in demo mode", { description: "Explore all features as Arjun Sharma" });
      router.push("/dashboard");
    }
  };

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0f" }}>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0" style={{
            background: "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(37, 99, 235, 0.15) 0%, transparent 60%)"
          }} />
          <div className="absolute inset-0" style={{
            background: "radial-gradient(ellipse 60% 40% at 80% 80%, rgba(16, 185, 129, 0.08) 0%, transparent 60%)"
          }} />
          {/* Grid overlay */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px"
          }} />
        </div>

        {/* Floating elements */}
        <div className="absolute top-1/4 left-10 w-2 h-2 rounded-full bg-blue-500 animate-float opacity-60" style={{ animationDelay: "0s" }} />
        <div className="absolute top-1/3 right-20 w-3 h-3 rounded-full bg-emerald-500 animate-float opacity-40" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-1/3 left-1/4 w-2 h-2 rounded-full bg-orange-500 animate-float opacity-50" style={{ animationDelay: "2s" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 text-sm font-medium"
            style={{ background: "rgba(37, 99, 235, 0.1)", border: "1px solid rgba(37, 99, 235, 0.3)", color: "#60a5fa" }}
          >
            <Sparkles className="w-4 h-4" />
            AI-Powered Civic Engagement Platform
            <ChevronRight className="w-3 h-3" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6"
          >
            Your City.
            <br />
            <span className="gradient-text">Your Voice.</span>
            <br />
            Your Hero.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Report civic issues with AI-powered analysis. Community verification. Real-time tracking. 
            <span className="text-white font-medium"> Turn problems into solutions — together.</span>
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button onClick={handleGetStarted} className="btn-primary text-base px-8 py-3.5 rounded-xl glow-blue">
              <Zap className="w-5 h-5" />
              Start for Free
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link href="/map">
              <button className="btn-secondary text-base px-8 py-3.5 rounded-xl">
                <MapPin className="w-5 h-5" />
                View Live Map
              </button>
            </Link>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex items-center justify-center gap-6 mt-12 text-sm text-slate-500"
          >
            <div className="flex -space-x-2">
              {["arjun", "priya", "rahul", "sanjay", "kavitha"].map((seed) => (
                <img key={seed} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`}
                  className="w-8 h-8 rounded-full border-2 border-slate-900" alt={seed} />
              ))}
            </div>
            <span>Join <span className="text-white font-semibold">48,000+</span> active citizens</span>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}
              <span className="ml-1">4.9/5</span>
            </div>
          </motion.div>

          {/* Hero preview mockup */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-20 relative max-w-4xl mx-auto"
          >
            <div className="glass-card p-1 overflow-hidden" style={{ boxShadow: "0 40px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)" }}>
              <div className="bg-[#10111a] rounded-2xl overflow-hidden">
                {/* Mock browser chrome */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/05">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                  </div>
                  <div className="flex-1 mx-4 h-6 rounded-md bg-white/04 flex items-center px-3">
                    <span className="text-xs text-slate-600">communityhero.app/dashboard</span>
                  </div>
                </div>
                {/* Dashboard preview content */}
                <div className="p-6 grid grid-cols-3 gap-4">
                  {[
                    { label: "Issues Reported", value: "1,247", change: "+12%", color: "#2563EB" },
                    { label: "Resolved Today", value: "34", change: "+8%", color: "#10B981" },
                    { label: "Your Points", value: "1,240", change: "+50", color: "#F97316" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white/03 rounded-xl p-4 border border-white/05 text-left">
                      <div className="text-xs text-slate-600 mb-1">{stat.label}</div>
                      <div className="text-2xl font-bold text-white mb-1" style={{ color: stat.color }}>{stat.value}</div>
                      <div className="text-xs text-emerald-400">{stat.change}</div>
                    </div>
                  ))}
                  <div className="col-span-3 bg-white/03 rounded-xl p-4 border border-white/05 text-left">
                    <div className="text-xs text-slate-500 mb-3">Recent Issues</div>
                    {[
                      { title: "Large pothole on MG Road", status: "In Progress", severity: "critical", emoji: "🕳️" },
                      { title: "Water leakage - Indiranagar", status: "Assigned", severity: "high", emoji: "💧" },
                      { title: "Broken streetlight - Rajajinagar", status: "Resolved", severity: "medium", emoji: "💡" },
                    ].map((issue) => (
                      <div key={issue.title} className="flex items-center justify-between py-2 border-b border-white/04 last:border-0">
                        <div className="flex items-center gap-3">
                          <span className="text-lg">{issue.emoji}</span>
                          <span className="text-sm text-slate-300">{issue.title}</span>
                        </div>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          issue.status === "Resolved" ? "bg-green-500/20 text-green-400" :
                          issue.status === "In Progress" ? "bg-orange-500/20 text-orange-400" :
                          "bg-blue-500/20 text-blue-400"
                        }`}>{issue.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* Glow effect */}
            <div className="absolute -inset-4 bg-blue-600/10 rounded-3xl blur-2xl -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-white/04">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl sm:text-5xl font-black mb-2" style={{ color: stat.color }}>
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-sm text-blue-400"
              style={{ background: "rgba(37, 99, 235, 0.1)", border: "1px solid rgba(37, 99, 235, 0.2)" }}>
              <Sparkles className="w-3.5 h-3.5" /> Powerful Features
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              Everything You Need to
              <span className="gradient-text"> Fix Your City</span>
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto text-lg">
              From AI-powered issue detection to gamified civic engagement — all in one platform.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
                className="glass-card p-6 group cursor-pointer"
                style={{ "--glow": feature.glow } as React.CSSProperties}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 border-t border-white/04">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black text-white mb-4">How It <span className="gradient-text">Works</span></h2>
            <p className="text-slate-400 max-w-lg mx-auto">Four simple steps to transform a problem into a resolved civic issue.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.12 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="glass-card p-6 text-center h-full">
                  <div className="text-5xl font-black mb-4 opacity-10 text-blue-400">{step.step}</div>
                  <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/20">
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-3 z-10 w-6 h-6 items-center justify-center">
                    <ChevronRight className="w-5 h-5 text-slate-600" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 border-t border-white/04">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black text-white mb-4">Loved by <span className="gradient-text">Communities</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-6"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-5">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} className="w-10 h-10 rounded-full border-2 border-white/10" alt={t.name} />
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.role} • {t.location}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 border-t border-white/04">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass-card p-12 relative overflow-hidden">
              <div className="absolute inset-0 opacity-20" style={{
                background: "radial-gradient(ellipse at center, rgba(37, 99, 235, 0.3) 0%, transparent 70%)"
              }} />
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-6 glow-blue">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-4xl font-black text-white mb-4">
                  Become a <span className="gradient-text">Community Hero</span>
                </h2>
                <p className="text-slate-400 mb-8 text-lg max-w-xl mx-auto">
                  Join thousands of citizens making their cities better — one report at a time.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button onClick={handleGetStarted} className="btn-primary text-base px-8 py-3.5 rounded-xl glow-blue">
                    <Zap className="w-5 h-5" />
                    Get Started Free
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center justify-center gap-6 mt-8 text-sm text-slate-600">
                  <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-500" /> No credit card</span>
                  <span className="flex items-center gap-1.5"><Lock className="w-4 h-4 text-emerald-500" /> Privacy first</span>
                  <span className="flex items-center gap-1.5"><Globe className="w-4 h-4 text-emerald-500" /> Open data</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/04 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-white">Community Hero</span>
            </div>
            <p className="text-sm text-slate-600 text-center">
              © 2024 Community Hero. Empowering citizens to build better cities.
            </p>
            <div className="flex gap-4 text-sm text-slate-600">
              <a href="#" className="hover:text-slate-400 transition-colors">Privacy</a>
              <a href="#" className="hover:text-slate-400 transition-colors">Terms</a>
              <a href="#" className="hover:text-slate-400 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
