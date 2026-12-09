"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";

const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/icecostguide-chat";

const STORAGE_VISITOR_KEY = "icg_chat_visitor_v1";
const STORAGE_SESSION_KEY = "icg_chat_session_v1";
const STORAGE_MESSAGES_KEY = "icg_chat_messages_v1";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  suggestedOptions?: string[];
  createdAt: string;
}

const DEFAULT_WELCOME =
  "Hi! Ask me how to calculate your bagged ice vs. commercial ice machine cost per pound, estimate peak-day demand, or choose the right ice maker for your cafe, beverage stand, or catering business.";

const INITIAL_OPTIONS = [
  "How many months to pay off a $2,200 commercial ice machine?",
  "How do I estimate peak-day ice demand for a coffee shop?",
  "Undercounter vs. modular ice machine for a beverage stand",
];

export default function IceCostChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isEnabled, setIsEnabled] = useState(true);
  const [welcome, setWelcome] = useState(DEFAULT_WELCOME);
  const [visitorId, setVisitorId] = useState("");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem(STORAGE_VISITOR_KEY);
      if (!vid) {
        vid = "icg-" + Math.random().toString(36).slice(2, 10) + "-" + Date.now().toString(36);
        localStorage.setItem(STORAGE_VISITOR_KEY, vid);
      }
      setVisitorId(vid);

      const savedSession = localStorage.getItem(STORAGE_SESSION_KEY);
      if (savedSession) setSessionId(savedSession);

      const savedMsgs = localStorage.getItem(STORAGE_MESSAGES_KEY);
      if (savedMsgs) {
        const parsed = JSON.parse(savedMsgs);
        if (Array.isArray(parsed)) setMessages(parsed);
      }
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT, { method: "GET" })
      .then((r) => r.json())
      .then((data) => {
        const cfg = data?.config;
        if (cfg && typeof cfg.is_enabled === "boolean") {
          setIsEnabled(cfg.is_enabled);
        }
        if (cfg?.welcome_message) {
          setWelcome(cfg.welcome_message);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: "u-" + Date.now(),
      role: "user",
      content: trimmed,
      createdAt: new Date().toISOString(),
    };

    const nextMsgs = [...messages, userMsg];
    setMessages(nextMsgs);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          visitor_id: visitorId || "anon",
          session_id: sessionId,
          page_url: typeof window !== "undefined" ? window.location.href : "https://icecostguide.com",
          message: trimmed,
        }),
      });
      const data = await res.json();
      if (data?.session_id) {
        setSessionId(data.session_id);
        try {
          localStorage.setItem(STORAGE_SESSION_KEY, data.session_id);
        } catch {}
      }

      const botMsg: ChatMessage = {
        id: "a-" + Date.now(),
        role: "assistant",
        content:
          data?.reply ||
          "Try our Bagged Ice vs. Commercial Ice Machine Calculator at /calculator/ to see your exact cost per pound and payback months.",
        suggestedOptions: Array.isArray(data?.suggested_options) ? data.suggested_options : [],
        createdAt: new Date().toISOString(),
      };
      const updated = [...nextMsgs, botMsg];
      setMessages(updated);
      try {
        localStorage.setItem(STORAGE_MESSAGES_KEY, JSON.stringify(updated.slice(-20)));
      } catch {}
    } catch {
      setMessages([
        ...nextMsgs,
        {
          id: "err-" + Date.now(),
          role: "assistant",
          content: "Connection issue — please try again in a moment or use our ROI calculator.",
          createdAt: new Date().toISOString(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  if (!isEnabled) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {isOpen && (
        <div className="mb-3 flex h-[480px] w-[min(370px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#0b192c] px-4 py-3 text-white">
            <div>
              <div className="text-sm font-bold">IceCostGuide.com AI Advisor</div>
              <div className="text-[11px] text-sky-300">Commercial Ice ROI &amp; Sizing Help</div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg px-2 py-1 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white"
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-3.5 text-sm">
            <div className="rounded-xl border border-sky-100 bg-white p-3 text-slate-700 shadow-xs">
              {welcome}
            </div>

            {messages.length === 0 && (
              <div className="flex flex-col gap-1.5">
                {INITIAL_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => sendMessage(opt)}
                    className="rounded-xl border border-sky-200 bg-sky-50/70 px-3 py-2 text-left text-xs font-medium text-sky-900 transition hover:bg-sky-100"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${
                  m.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                    m.role === "user"
                      ? "bg-sky-600 text-white"
                      : "border border-slate-200 bg-white text-slate-800 shadow-xs"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="text-xs text-slate-500">Calculating ice economics...</div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about lbs/day, payback, or brands..."
              className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="rounded-xl bg-sky-600 px-3.5 py-2 text-sm font-bold text-white transition hover:bg-sky-700 disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full bg-[#0b192c] px-4 py-3 text-sm font-bold text-white shadow-xl ring-2 ring-sky-400/50 transition hover:bg-sky-900"
        aria-label="Open IceCostGuide AI Chat"
      >
        <span>🧊</span>
        <span>{isOpen ? "Hide Ice Advisor" : "Ask Ice Cost AI"}</span>
      </button>
    </div>
  );
}
