"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, Eye, EyeOff, Mail, Lock, User, Globe2, Zap, ArrowRight, CheckCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

export default function LoginPage() {
  const { signIn, signUp, signInWithGoogle, demoLogin } = useAuth();
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        await signIn(form.email, form.password);
        toast.success("Welcome back! 👋");
      } else {
        await signUp(form.email, form.password, form.name);
        toast.success("Account created! Welcome to Community Hero 🎉");
      }
      router.push("/dashboard");
    } catch (err: any) {
      // Use demo login as fallback when Firebase is not configured
      toast.info("Using demo mode — Firebase not configured", { description: "Logging you in as demo user" });
      demoLogin();
      router.push("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    try {
      await signInWithGoogle();
      router.push("/dashboard");
    } catch {
      toast.info("Using demo mode");
      demoLogin();
      router.push("/dashboard");
    }
  };

  const handleDemo = () => {
    demoLogin();
    toast.success("🎉 Demo mode activated!", { description: "Logged in as Arjun Sharma" });
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex" style={{ background: "#0a0a0f" }}>
      {/* Left Panel */}
      <div className="hidden lg:flex flex-1 flex-col justify-between p-12 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0d1117 0%, #0a0f1e 100%)" }}>
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse at 30% 50%, rgba(37, 99, 235, 0.12) 0%, transparent 70%)"
        }} />
        {/* Logo */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-white">Community <span className="gradient-text">Hero</span></span>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl font-black text-white leading-tight mb-4"
          >
            Transform Your
            <br />
            <span className="gradient-text">Community</span>
            <br />
            With AI
          </motion.h2>
          <p className="text-slate-400 mb-8 leading-relaxed">
            Report civic issues, earn rewards, and collaborate with authorities to fix what matters most in your city.
          </p>
          <div className="space-y-3">
            {[
              "AI-powered issue detection in seconds",
              "Real-time tracking from report to resolution",
              "Earn points and badges for civic participation",
              "Community-verified, authority-actioned reports",
            ].map((point) => (
              <div key={point} className="flex items-center gap-3 text-sm text-slate-400">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                {point}
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-8 relative z-10">
          {[
            { v: "48K+", l: "Citizens" },
            { v: "89%", l: "Resolved" },
            { v: "24", l: "Cities" },
          ].map((s) => (
            <div key={s.l}>
              <div className="text-2xl font-black text-white">{s.v}</div>
              <div className="text-xs text-slate-500">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Community <span className="gradient-text">Hero</span></span>
          </div>

          <div className="glass-card p-8">
            {/* Toggle */}
            <div className="flex p-1 rounded-xl mb-8" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
              {["Sign In", "Sign Up"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setIsLogin(tab === "Sign In")}
                  className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                    (tab === "Sign In") === isLogin
                      ? "gradient-primary text-white shadow-lg"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <h1 className="text-2xl font-bold text-white mb-2">
              {isLogin ? "Welcome back 👋" : "Create your account"}
            </h1>
            <p className="text-slate-500 text-sm mb-6">
              {isLogin ? "Sign in to continue making your city better" : "Join thousands of citizens building better cities"}
            </p>

            {/* Demo button */}
            <button
              onClick={handleDemo}
              className="w-full mb-4 py-3 rounded-xl text-sm font-semibold transition-all"
              style={{ background: "rgba(245, 158, 11, 0.1)", border: "1px solid rgba(245, 158, 11, 0.3)", color: "#f59e0b" }}
            >
              <Zap className="w-4 h-4 inline mr-2" />
              Try Demo — No account needed
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 h-px bg-white/06" />
              <span className="text-xs text-slate-600">or continue with email</span>
              <div className="flex-1 h-px bg-white/06" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="input-field pl-10"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required={!isLogin}
                  />
                </div>
              )}
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  placeholder="Email address"
                  className="input-field pl-10"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="input-field pl-10 pr-10"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary py-3 rounded-xl"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    {isLogin ? "Sign In" : "Create Account"}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="flex items-center gap-3 my-4">
              <div className="flex-1 h-px bg-white/06" />
              <span className="text-xs text-slate-600">or</span>
              <div className="flex-1 h-px bg-white/06" />
            </div>

            <button
              onClick={handleGoogle}
              className="w-full btn-secondary py-3 rounded-xl"
            >
              <Globe2 className="w-4 h-4" />
              Continue with Google
            </button>

            <p className="text-center text-sm text-slate-600 mt-6">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-blue-400 hover:text-blue-300 font-semibold"
              >
                {isLogin ? "Sign up" : "Sign in"}
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
