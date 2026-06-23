"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, User, Sparkles } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
}

const QUICK_QUESTIONS = [
  "How do I report an issue?",
  "How do I earn points?",
  "How long does resolution take?",
  "What issues can I report?",
];

function formatMessage(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\n/g, "<br/>");
}

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Hi! 👋 I'm **CivicBot**, powered by Gemini AI. Ask me anything about reporting civic issues, earning points, or tracking complaints!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isGemini, setIsGemini] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text?: string) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;

    setInput("");
    const userMsg: Message = { id: Date.now().toString(), role: "user", text: msg };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      // Build history for multi-turn context (exclude welcome message)
      const history = messages
        .filter((m) => m.id !== "welcome")
        .map((m) => ({ role: m.role, text: m.text }));

      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg, history }),
      });

      if (!res.ok) throw new Error("Chat API error");

      const data = await res.json();
      setIsGemini(data.aiPowered);
      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString() + "r", role: "assistant", text: data.response },
      ]);
    } catch {
      // Offline fallback
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString() + "r",
          role: "assistant",
          text: "I'm having trouble connecting right now. Please try again in a moment! 🔄",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: open
            ? undefined
            : [
                "0 0 0px rgba(37,99,235,0)",
                "0 0 24px rgba(37,99,235,0.55)",
                "0 0 0px rgba(37,99,235,0)",
              ],
        }}
        transition={{ repeat: open ? 0 : Infinity, duration: 2.8 }}
        onClick={() => setOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center shadow-xl shadow-blue-500/30 ${open ? "hidden" : "flex"}`}
        aria-label="Open CivicBot chat"
      >
        <MessageSquare className="w-6 h-6 text-white" />
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="fixed bottom-6 right-6 z-50 w-80 sm:w-96 glass-card overflow-hidden flex flex-col"
            style={{
              height: "500px",
              boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center gap-3 p-4 border-b border-white/06 shrink-0"
              style={{
                background:
                  "linear-gradient(135deg, rgba(37,99,235,0.2), rgba(139,92,246,0.1))",
              }}
            >
              <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-lg shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">CivicBot</div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {isGemini ? (
                    <span className="flex items-center gap-1 text-purple-400">
                      <Sparkles className="w-3 h-3" /> Gemini AI
                    </span>
                  ) : (
                    "AI Civic Assistant"
                  )}
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="ml-auto text-slate-500 hover:text-white transition-colors"
                aria-label="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div
                    className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
                      msg.role === "assistant" ? "gradient-primary" : "bg-white/10"
                    }`}
                  >
                    {msg.role === "assistant" ? (
                      <Bot className="w-4 h-4 text-white" />
                    ) : (
                      <User className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <div
                    className={`max-w-[80%] px-3 py-2.5 rounded-xl text-xs leading-relaxed ${
                      msg.role === "user"
                        ? "gradient-primary text-white"
                        : "text-slate-300 border border-white/06"
                    }`}
                    style={
                      msg.role === "assistant"
                        ? { background: "rgba(22,23,35,0.9)" }
                        : {}
                    }
                    dangerouslySetInnerHTML={{ __html: formatMessage(msg.text) }}
                  />
                </motion.div>
              ))}

              {/* Typing indicator */}
              {loading && (
                <div className="flex gap-2">
                  <div className="w-7 h-7 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div
                    className="px-3 py-2.5 rounded-xl border border-white/06 flex items-center gap-1.5"
                    style={{ background: "rgba(22,23,35,0.9)" }}
                  >
                    {[0, 150, 300].map((delay) => (
                      <div
                        key={delay}
                        className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce"
                        style={{ animationDelay: `${delay}ms` }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick questions — only shown at start */}
            {messages.length <= 1 && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                {QUICK_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="text-xs px-2.5 py-1 rounded-full text-blue-400 hover:bg-blue-500/20 transition-colors border border-blue-500/20"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-white/06 shrink-0">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ask me anything..."
                  className="input-field flex-1 text-xs py-2"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
                  disabled={loading}
                  aria-label="Chat input"
                />
                <button
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || loading}
                  className="btn-primary px-3 py-2 disabled:opacity-40 disabled:cursor-not-allowed"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              {isGemini && (
                <p className="text-center text-xs text-slate-700 mt-2 flex items-center justify-center gap-1">
                  <Sparkles className="w-3 h-3 text-purple-600" /> Powered by Gemini AI
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
