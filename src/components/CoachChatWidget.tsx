import React, { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  X,
  Send,
  RotateCcw,
  Loader2,
  ShieldCheck,
  AlertCircle,
  Sparkles,
} from 'lucide-react';

export interface CoachChatContext {
  athleteName?: string;
  activeProgram?: string;
  fitnessTier?: string;
  readinessScore?: number;
  readinessZone?: string;
  pftWeakness?: string;
  equipment?: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}

interface CoachChatWidgetProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  context: CoachChatContext;
  hideFloatingTrigger?: boolean;
}

const QUICK_PROMPTS = [
  'How should I adjust volume & RPE after a rough night shift?',
  'Explain how to pick my working weight and warm-up ramp.',
  'My 1.5-mile run is my PFT weak spot — how should I attack it?',
  'Give me a joint-friendly swap for barbell squats or bench.',
];

const STORAGE_KEY = 'patrol_ready_coach_chat_history_v1';

function loadSavedMessages(): ChatMessage[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (m) =>
          m &&
          typeof m.id === 'string' &&
          (m.role === 'user' || m.role === 'model') &&
          typeof m.content === 'string'
      )
      .slice(-24);
  } catch {
    return [];
  }
}

export const CoachChatWidget: React.FC<CoachChatWidgetProps> = ({
  isOpen,
  onOpen,
  onClose,
  context,
  hideFloatingTrigger = false,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadSavedMessages());
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-24)));
    } catch {
      // Ignore storage quota errors
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        if (scrollRef.current) {
          scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
        inputRef.current?.focus();
      }, 60);
    }
  }, [isOpen, messages.length, isLoading]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const sendMessage = async (textOverride?: string) => {
    const text = (textOverride ?? input).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    if (!textOverride) setInput('');
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/coach-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.slice(-14).map((m) => ({
            role: m.role,
            content: m.content,
          })),
          context,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data?.reply) {
        throw new Error(data?.error || 'Could not get a coaching response right now.');
      }

      const coachMsg: ChatMessage = {
        id: `coach-${Date.now()}`,
        role: 'model',
        content: String(data.reply),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, coachMsg]);
    } catch (err: any) {
      setError(err?.message || 'Unable to reach your coach right now. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setMessages([]);
    setError(null);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Render simple readable paragraphs & bullet lines safely without raw HTML injection
  const renderMessageContent = (content: string) => {
    const lines = content.split('\n');
    return (
      <div className="space-y-1.5 text-[13.5px] leading-relaxed">
        {lines.map((rawLine, idx) => {
          const line = rawLine.trim();
          if (!line) return <div key={idx} className="h-1" />;

          const isBullet = /^[-*•]\s+/.test(line);
          const cleaned = isBullet ? line.replace(/^[-*•]\s+/, '') : line;

          // Bold segments wrapped in **...**
          const parts = cleaned.split(/(\*\*[^*]+\*\*)/g).map((segment, sIdx) => {
            if (segment.startsWith('**') && segment.endsWith('**')) {
              return (
                <strong key={sIdx} className="font-semibold text-white">
                  {segment.slice(2, -2)}
                </strong>
              );
            }
            return <React.Fragment key={sIdx}>{segment}</React.Fragment>;
          });

          if (isBullet) {
            return (
              <div key={idx} className="flex items-start gap-2 pl-1">
                <span className="text-blue-400 mt-1 text-xs leading-none">•</span>
                <span className="flex-1">{parts}</span>
              </div>
            );
          }
          return <p key={idx}>{parts}</p>;
        })}
      </div>
    );
  };

  return (
    <>
      {/* Unobtrusive Floating Trigger Button (when drawer is closed) */}
      {!isOpen && !hideFloatingTrigger && (
        <button
          type="button"
          onClick={onOpen}
          aria-label="Open Tactical Coach Chat"
          className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 flex items-center gap-2 px-4 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-lg shadow-blue-950/50 border border-blue-400/40 transition-all cursor-pointer active:scale-95"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Ask Coach</span>
        </button>
      )}

      {/* Slide-Over Coaching Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs">
          {/* Clickable backdrop to dismiss */}
          <div className="flex-1" onClick={onClose} aria-hidden="true" />

          <aside
            role="dialog"
            aria-label="Patrol Ready Tactical Coaching Chat"
            className="w-full max-w-md h-full bg-slate-950 border-l border-slate-800 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between gap-3 bg-slate-900/60">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-blue-600/15 border border-blue-500/30 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-blue-400" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-bold text-white truncate">
                    Patrol Ready Coach
                  </h2>
                  <p className="text-xs text-slate-400 truncate">
                    Programs · Volume · RPE · Exercise Swaps
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClear}
                    title="Clear conversation"
                    className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Coach Chat"
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quiet Active Context Strip (single clean metadata line, no pill bloat) */}
            {(context.activeProgram || context.readinessScore !== undefined) && (
              <div className="px-5 py-2 border-b border-slate-800/80 bg-slate-900/30 text-[11px] text-slate-400 flex items-center gap-2 truncate">
                <Sparkles className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span className="truncate">
                  {[
                    context.activeProgram ? context.activeProgram : null,
                    context.readinessScore !== undefined ? `Readiness ${context.readinessScore}/100` : null,
                    context.pftWeakness ? `Focus: ${context.pftWeakness}` : null,
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </span>
              </div>
            )}

            {/* Message Thread */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {messages.length === 0 ? (
                <div className="space-y-5 pt-2">
                  <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5">
                    <p className="text-sm font-semibold text-white">
                      Need quick coaching between sets or shifts?
                    </p>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Ask about program selection, adjusting volume or intensity on a rough shift, RPE targets, warm-up ramps, PFT weaknesses, or joint-friendly exercise swaps.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Quick Coaching Prompts
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {QUICK_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => sendMessage(prompt)}
                          className="text-left px-3.5 py-2.5 rounded-lg bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700 text-xs text-slate-200 transition-colors cursor-pointer"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.role === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[88%] rounded-xl px-3.5 py-2.5 ${
                        msg.role === 'user'
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-900 border border-slate-800 text-slate-200'
                      }`}
                    >
                      {renderMessageContent(msg.content)}
                    </div>
                    <span className="mt-1 text-[10px] text-slate-500 px-1 tabular-nums">
                      {msg.role === 'user' ? 'You' : 'Coach'} · {msg.timestamp}
                    </span>
                  </div>
                ))
              )}

              {isLoading && (
                <div className="flex items-start">
                  <div className="px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-400" />
                    <span>Reviewing your training context...</span>
                  </div>
                </div>
              )}

              {error && (
                <div className="p-3 rounded-lg bg-red-950/40 border border-red-800/60 text-red-200 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}
            </div>

            {/* Composer */}
            <div className="p-4 border-t border-slate-800 bg-slate-900/50">
              <div className="flex items-end gap-2">
                <textarea
                  ref={inputRef}
                  rows={2}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about volume, RPE, swaps, PFT prep..."
                  maxLength={1200}
                  className="flex-1 resize-none rounded-lg bg-slate-950 border border-slate-700 focus:border-blue-500 focus:outline-none px-3 py-2 text-sm text-white placeholder-slate-500"
                />
                <button
                  type="button"
                  onClick={() => sendMessage()}
                  disabled={isLoading || !input.trim()}
                  aria-label="Send message"
                  className="h-10 px-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <p className="mt-1.5 text-[10px] text-slate-500">
                Press Enter to send · Shift+Enter for a new line
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
