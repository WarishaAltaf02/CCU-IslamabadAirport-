"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Bot, Loader2, Send, X } from "lucide-react";
import { AssistantMessageContent } from "@/components/assistant-message-content";

type Message = { id: string; role: "user" | "assistant" | "error"; content: string };

const quickPrompts = [
  "Summarise today's incidents",
  "Give me a live status report",
  "Draft a shift handover brief",
];

export function CopilotWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const conversation = useRef<{ conversationId?: string; sessionId?: string }>({});
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  if (pathname?.startsWith("/dashboard/ai-assistant")) return null;

  async function send(text?: string) {
    const question = (text ?? input).trim();
    if (!question || loading) return;

    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: "user", content: question }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, ...conversation.current }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }

      conversation.current = {
        conversationId: data.conversationId ?? conversation.current.conversationId,
        sessionId: data.sessionId ?? conversation.current.sessionId,
      };
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", content: data.answer },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "error",
          content: error instanceof Error ? error.message : "Copilot request failed.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        aria-label="Open Copilot"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-tactical-green/40 bg-card px-4 py-2.5 font-mono text-[11px] font-bold tracking-wide text-tactical-green shadow-lg transition-colors hover:bg-tactical-green/10"
      >
        <Bot className="h-4 w-4" />
        COPILOT
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex h-[32rem] max-h-[calc(100vh-2.5rem)] w-[24rem] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-lg border border-tactical-green/30 bg-card shadow-2xl">
      <div className="flex shrink-0 items-center justify-between border-b border-border/60 px-3 py-2">
        <div className="flex items-center gap-2">
          <Bot className="h-4 w-4 text-tactical-green" />
          <div>
            <p className="font-mono text-[11px] font-bold tracking-wide text-tactical-green">
              AIRPORT CCU COPILOT
            </p>
            <p className="font-mono text-[9px] text-muted-foreground">Powered by an Alara OS agent</p>
          </div>
        </div>
        <button
          onClick={() => setOpen(false)}
          aria-label="Close Copilot"
          className="rounded p-1 text-muted-foreground transition-colors hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-3 py-3">
        {messages.length === 0 && (
          <div className="space-y-2">
            <p className="font-mono text-[10px] leading-relaxed text-muted-foreground">
              Ask for incident summaries, live status or a handover brief.
            </p>
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => send(prompt)}
                className="block w-full rounded-md border border-border/50 bg-accent/30 px-2.5 py-1.5 text-left font-mono text-[10px] text-muted-foreground transition-colors hover:border-tactical-green/30 hover:text-tactical-green"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {messages.map((msg) =>
          msg.role === "user" ? (
            <div key={msg.id} className="flex justify-end">
              <p className="max-w-[85%] rounded-lg border border-tactical-cyan/20 bg-tactical-cyan/10 px-3 py-2 font-mono text-[11px] leading-relaxed text-foreground">
                {msg.content}
              </p>
            </div>
          ) : msg.role === "error" ? (
            <p
              key={msg.id}
              className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 font-mono text-[11px] leading-relaxed text-red-400"
            >
              {msg.content}
            </p>
          ) : (
            <div key={msg.id} className="rounded-lg border border-border/40 bg-accent/30 px-3 py-2">
              <AssistantMessageContent content={msg.content} />
            </div>
          )
        )}

        {loading && (
          <div className="flex items-center gap-2">
            <Loader2 className="h-3.5 w-3.5 animate-spin text-tactical-green" />
            <span className="font-mono text-[10px] text-tactical-green/70">Asking the agent</span>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="flex shrink-0 items-center gap-2 border-t border-border/40 bg-secondary px-3 py-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Ask the copilot..."
          disabled={loading}
          className="flex-1 border-none bg-transparent font-mono text-[11px] text-foreground outline-none placeholder:text-muted-foreground/40"
        />
        <button
          onClick={() => send()}
          disabled={!input.trim() || loading}
          aria-label="Send"
          className="rounded p-1.5 text-tactical-green transition-colors hover:bg-tactical-green/10 disabled:text-muted-foreground/30"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
