"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield, MapPin, Bell, Menu, X, LayoutDashboard,
  FileText, Map, BarChart3, Trophy, User, LogOut,
  ChevronDown, Zap, Settings
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn, getInitials } from "@/lib/utils";
import { toast } from "sonner";

const navLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/feed", label: "Feed", icon: FileText },
  { href: "/map", label: "Map", icon: Map },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifications] = useState(3);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out successfully");
    router.push("/");
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "glass border-b border-white/5 shadow-xl shadow-black/20"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-lg group-hover:glow-blue transition-all duration-300">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-bold text-white text-lg leading-none">Community</span>
                <span className="font-bold text-lg leading-none gradient-text"> Hero</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            {user && (
              <div className="hidden md:flex items-center gap-1">
                {navLinks.map(({ href, label, icon: Icon }) => (
                  <Link key={href} href={href}>
                    <button
                      className={cn(
                        "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                        pathname === href
                          ? "bg-blue-600/20 text-blue-400 border border-blue-500/20"
                          : "text-slate-400 hover:text-white hover:bg-white/5"
                      )}
                    >
                      <Icon className="w-4 h-4" />
                      {label}
                    </button>
                  </Link>
                ))}
              </div>
            )}

            {/* Right Side */}
            <div className="flex items-center gap-3">
              {user ? (
                <>
                  {/* Report Button */}
                  <Link href="/report">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="hidden sm:flex btn-primary text-sm py-2 px-4"
                    >
                      <Zap className="w-4 h-4" />
                      Report Issue
                    </motion.button>
                  </Link>

                  {/* Notifications */}
                  <button className="relative p-2 rounded-lg hover:bg-white/5 transition-colors">
                    <Bell className="w-5 h-5 text-slate-400" />
                    {notifications > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center font-bold">
                        {notifications}
                      </span>
                    )}
                  </button>

                  {/* Profile Dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => setProfileOpen(!profileOpen)}
                      className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white/5 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-bold">
                        {getInitials(user.name)}
                      </div>
                      <span className="hidden sm:block text-sm text-slate-300 font-medium">{user.name.split(" ")[0]}</span>
                      <ChevronDown className={cn("w-4 h-4 text-slate-500 transition-transform", profileOpen && "rotate-180")} />
                    </button>

                    <AnimatePresence>
                      {profileOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.95 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 top-12 w-56 glass-card border border-white/08 shadow-xl z-50"
                        >
                          <div className="p-3 border-b border-white/06">
                            <p className="text-sm font-semibold text-white">{user.name}</p>
                            <p className="text-xs text-slate-500">{user.email}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-xs text-amber-400 font-semibold">⭐ {user.points} pts</span>
                              <span className="text-xs text-slate-600">•</span>
                              <span className="text-xs text-slate-400">Level {user.level}</span>
                            </div>
                          </div>
                          <div className="p-2">
                            <Link href="/profile" onClick={() => setProfileOpen(false)}>
                              <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-white/05 hover:text-white transition-colors">
                                <User className="w-4 h-4" /> My Profile
                              </button>
                            </Link>
                            {user.role === "authority" && (
                              <Link href="/admin" onClick={() => setProfileOpen(false)}>
                                <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-white/05 hover:text-white transition-colors">
                                  <Settings className="w-4 h-4" /> Admin Panel
                                </button>
                              </Link>
                            )}
                            <button
                              onClick={handleLogout}
                              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                            >
                              <LogOut className="w-4 h-4" /> Sign Out
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-2">
                  <Link href="/login">
                    <button className="btn-ghost text-sm">Sign In</button>
                  </Link>
                  <Link href="/login">
                    <button className="btn-primary text-sm py-2 px-4">Get Started</button>
                  </Link>
                </div>
              )}

              {/* Mobile menu button */}
              {user && (
                <button
                  className="md:hidden p-2 rounded-lg hover:bg-white/05 transition-colors text-slate-400"
                  onClick={() => setMobileOpen(!mobileOpen)}
                >
                  {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              )}
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && user && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <div className="absolute right-0 top-0 bottom-0 w-72 glass border-l border-white/05 p-6 pt-20">
              <div className="space-y-1">
                {navLinks.map(({ href, label, icon: Icon }) => (
                  <Link key={href} href={href} onClick={() => setMobileOpen(false)}>
                    <button className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                      pathname === href
                        ? "bg-blue-600/20 text-blue-400"
                        : "text-slate-400 hover:text-white hover:bg-white/05"
                    )}>
                      <Icon className="w-4 h-4" />
                      {label}
                    </button>
                  </Link>
                ))}
                <Link href="/report" onClick={() => setMobileOpen(false)}>
                  <button className="w-full btn-primary mt-4">
                    <Zap className="w-4 h-4" />
                    Report Issue
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Click outside to close profile */}
      {profileOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
      )}
    </>
  );
}
