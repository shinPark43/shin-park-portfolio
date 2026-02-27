"use client";

import { useState, useEffect, useRef } from "react";
import { chatMessages, type ChatMessage } from "@/data/chatMessages";

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-4 py-3">
      <div className="flex items-center gap-1.5 rounded-2xl bg-white/10 px-4 py-2.5">
        <span className="typing-dot h-2 w-2 rounded-full bg-white/60" />
        <span className="typing-dot h-2 w-2 rounded-full bg-white/60" />
        <span className="typing-dot h-2 w-2 rounded-full bg-white/60" />
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} gap-2 px-3`}>
      {!isUser && (
        <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/80">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill="white" />
          </svg>
        </div>
      )}
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed ${
          isUser
            ? "bg-white/15 text-white/90"
            : "bg-white/10 text-white/85"
        }`}
      >
        {message.content}
      </div>
      {isUser && (
        <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/20">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" fill="white" />
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill="white" />
          </svg>
        </div>
      )}
    </div>
  );
}

export default function ChatWindow() {
  const [visibleMessages, setVisibleMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;

    let cancelled = false;

    async function playMessages() {
      for (let i = 0; i < chatMessages.length; i++) {
        if (cancelled) return;
        setIsTyping(true);
        await new Promise((r) => setTimeout(r, chatMessages[i].delay));
        if (cancelled) return;
        setIsTyping(false);
        setVisibleMessages((prev) => [...prev, chatMessages[i]]);
      }
    }

    const timeout = setTimeout(playMessages, 800);
    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [visibleMessages, isTyping]);

  return (
    <div className="relative w-full max-w-md">
      <div className="overflow-hidden rounded-2xl bg-chat-bg shadow-2xl">
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
          <span className="h-3 w-3 rounded-full bg-[#FEBD2E]" />
          <span className="h-3 w-3 rounded-full bg-[#28C840]" />
        </div>

        {/* Messages area */}
        <div
          ref={scrollRef}
          className="flex flex-col gap-3 overflow-y-auto px-1 pb-2"
          style={{ height: "280px" }}
        >
          {visibleMessages.map((msg, i) => (
            <MessageBubble key={i} message={msg} />
          ))}
          {isTyping && <TypingIndicator />}
        </div>

        {/* Input bar */}
        <div className="border-t border-white/10 px-3 py-3">
          <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5">
            <span className="flex-1 text-[13px] text-white/40">
              Ask about cybersecurity threats...
            </span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              className="text-white/30"
            >
              <path
                d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"
                fill="currentColor"
              />
              <path
                d="M19 10v2a7 7 0 0 1-14 0v-2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="12"
                y1="19"
                x2="12"
                y2="23"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12h14M12 5l7 7-7 7"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Knowledge Engine overlay card */}
      <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-lg">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-500/10">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="8" height="8" rx="2" fill="#14B8A6" />
            <rect x="13" y="3" width="8" height="8" rx="2" fill="#14B8A6" opacity="0.6" />
            <rect x="3" y="13" width="8" height="8" rx="2" fill="#14B8A6" opacity="0.6" />
            <rect x="13" y="13" width="8" height="8" rx="2" fill="#14B8A6" opacity="0.3" />
          </svg>
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">Knowledge Engine</p>
          <p className="text-xs text-muted">Active Nodes: 1.2M</p>
        </div>
      </div>
    </div>
  );
}
