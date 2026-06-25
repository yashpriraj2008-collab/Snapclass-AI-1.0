"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Send, MessageSquare, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Msg = { role: "user" | "ai"; text: string };

const suggestions = [
  "What's my attendance this month?",
  "Show low-attendance students",
  "Generate a parent update",
  "Plan today's revision",
];

const aiResponses: Record<string, string> = {
  "what's my attendance this month?": "Your overall attendance for June 2026 is **92.4%** — that's +2.1pp from May. Mathematics is your strongest subject at 96%, while Chemistry is at 88% (slightly below your target of 90%). Want me to suggest ways to improve Chemistry attendance?",
  "show low-attendance students": "There are **3 students** below the 75% threshold in your institute:\n\n• Vivaan Gupta (12-A) — 71%\n• Ishita Nair (12-B) — 78%\n• Myra Iyer (10-B) — 68%\n\nAll three have been auto-flagged for intervention. Shall I draft a parent notification?",
  "generate a parent update": "Here's a draft parent update for Class 12-A Mathematics:\n\n*\"Dear Parents, This week we completed Integration (Chapter 7). Test scores averaged 87%, up 4% from last week. Homework due Friday: Practice Set 7. Please ensure your child attends the revision class on Saturday 10 AM. — Dr. Anil Sharma\"*\n\nWant me to send this via WhatsApp to all 42 parents?",
  "plan today's revision": "Based on tomorrow's Unit Test 3 schedule, here's a 90-min revision plan for Class 12-A Mathematics:\n\n• **15 min** — Quick recap of Integration formulas\n• **30 min** — Solve 5 most-asked problems from past 3 years\n• **15 min** — Common mistakes walkthrough (signs, limits)\n• **20 min** — Speed drill: 10 problems in 20 min\n• **10 min** — Q&A and stress-busting tips\n\nThis plan has historically boosted scores by 6-8%.",
};

const fallback = "I can help with attendance, performance, reports, homework, and student insights. Try asking about your metrics, or click one of the suggestions below.";

export function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { role: "ai", text: "Hi! I'm SnapBot — your AI teaching assistant. Ask me anything about attendance, performance, or student insights." },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Msg = { role: "user", text };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const key = text.toLowerCase().trim();
      const reply = aiResponses[key] ?? fallback;
      setMessages((m) => [...m, { role: "ai", text: reply }]);
      setTyping(false);
    }, 900 + Math.random() * 600);
  };

  return (
    <>
      {/* Floating launcher */}
      <AnimatePresence>
        {!open && (
          <motion.button
            key="launcher"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 20 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-glow hover:scale-105 transition-transform"
            aria-label="Open SnapBot AI assistant"
          >
            <Sparkles className="h-6 w-6" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-5 right-5 z-50 flex h-[560px] w-[calc(100vw-2.5rem)] max-w-[400px] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-lift"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border bg-gradient-to-br from-emerald-500 to-emerald-700 px-4 py-3 text-white">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 backdrop-blur">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold">SnapBot AI</div>
                  <div className="text-[10px] text-white/70">Your AI teaching assistant</div>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="rounded-lg p-1.5 transition-colors hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-thin p-4">
              <div className="space-y-3">
                {messages.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={cn(
                      "flex gap-2",
                      m.role === "user" && "flex-row-reverse"
                    )}
                  >
                    <div className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold",
                      m.role === "ai"
                        ? "bg-gradient-to-br from-emerald-500 to-emerald-700 text-white"
                        : "bg-muted text-muted-foreground"
                    )}>
                      {m.role === "ai" ? <Sparkles className="h-3.5 w-3.5" /> : "You"}
                    </div>
                    <div className={cn(
                      "max-w-[78%] rounded-2xl px-3 py-2 text-sm",
                      m.role === "ai"
                        ? "rounded-tl-sm bg-muted text-foreground"
                        : "rounded-tr-sm bg-primary text-primary-foreground"
                    )}>
                      <p className="whitespace-pre-wrap leading-relaxed">{m.text}</p>
                    </div>
                  </motion.div>
                ))}

                {typing && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex gap-2"
                  >
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 text-white">
                      <Sparkles className="h-3.5 w-3.5" />
                    </div>
                    <div className="rounded-2xl rounded-tl-sm bg-muted px-4 py-3">
                      <div className="flex gap-1">
                        {[0, 1, 2].map((i) => (
                          <motion.span
                            key={i}
                            className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60"
                            animate={{ y: [0, -3, 0] }}
                            transition={{
                              duration: 0.8,
                              repeat: Infinity,
                              delay: i * 0.15,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Suggestions */}
            {messages.length <= 1 && (
              <div className="border-t border-border bg-background/60 px-4 py-3">
                <div className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Suggested</div>
                <div className="grid grid-cols-1 gap-1.5">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="group flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2 text-left text-xs transition-colors hover:border-primary hover:bg-primary/5"
                    >
                      <span className="flex items-center gap-2">
                        <MessageSquare className="h-3 w-3 text-muted-foreground" />
                        {s}
                      </span>
                      <ArrowRight className="h-3 w-3 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={(e) => { e.preventDefault(); send(input); }}
              className="flex items-center gap-2 border-t border-border bg-card p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask SnapBot anything..."
                className="h-10 flex-1 rounded-lg border border-border bg-background px-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
