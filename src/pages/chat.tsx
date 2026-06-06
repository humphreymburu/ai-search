import Head from "next/head";
import { useState, useRef, useEffect, useMemo } from "react";
import type { Message, Source } from "@unep/components/Chat/types";
import useChat from "@unep/components/Chat/useChat";
import KnowledgeNav from "@unep/components/KnowledgeNav";
import "@unep/styles/kb.css";

const SUGGESTIONS = [
  "Which regions face the highest long-term drought risk?",
  "What biodiversity policies have shown measurable results?",
  "How has food security changed under climate stress since 2020?",
  "Summarise the key findings on plastic pollution in oceans.",
];

const SCOPE_CHIPS = [
  { label: "All documents", value: "all" },
  { label: "Publications only", value: "resource" },
  { label: "Last 12 months", value: "recent" },
];

type Conversation = { id: string; title: string; meta: string };

function createConversationId() {
  return `chat-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// Simple inline markdown: **bold** and bullet lines
function renderMarkdown(text: string) {
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];
  let bulletBuffer: string[] = [];

  const flushBullets = (key: string) => {
    if (bulletBuffer.length === 0) return;
    elements.push(
      <ul key={key} className="kb-chat-prose-list">
        {bulletBuffer.map((b, i) => (
          <li key={i}>{inlineBold(b)}</li>
        ))}
      </ul>
    );
    bulletBuffer = [];
  };

  lines.forEach((line, i) => {
    const trimmed = line.trim();
    if (!trimmed) {
      flushBullets(`flush-${i}`);
      return;
    }
    const bulletMatch = trimmed.match(/^[-•*]\s+(.*)/);
    if (bulletMatch) {
      bulletBuffer.push(bulletMatch[1]);
    } else {
      flushBullets(`flush-${i}`);
      elements.push(
        <p key={i} className="kb-chat-prose-p">
          {inlineBold(trimmed)}
        </p>
      );
    }
  });
  flushBullets("final");
  return elements;
}

function inlineBold(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
}

function getSourceLabel(source: Source) {
  if (source.source) return source.source;
  if (!source.url) return "UNEP";
  try {
    return new URL(source.url).hostname.replace(/^www\./, "");
  } catch {
    return "UNEP";
  }
}

function shouldHideSourcesForAnswer(text: string) {
  const normalized = text.toLowerCase().replace(/\s+/g, " ").trim();
  return [
    "provided context does not",
    "provided context doesn't",
    "provided documents do not",
    "provided documents don't",
    "does not explicitly address",
    "do not explicitly address",
    "does not directly discuss",
    "do not directly discuss",
    "neither directly discusses",
    "neither directly discuss",
    "not include specific information",
    "no relevant documents",
    "need access to",
    "would need access to",
    "would need additional context",
  ].some((phrase) => normalized.includes(phrase));
}

export default function ChatPage() {
  const chatUrl =
    process.env.NEXT_PUBLIC_UNEP_AI_CHAT_URL ??
    "http://127.0.0.1:8000/chat/stream";

  const initialConversationIdRef = useRef(createConversationId());
  const [activeScope, setActiveScope] = useState("all");
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: initialConversationIdRef.current,
      title: "New conversation",
      meta: "Today · 0 messages",
    },
  ]);
  const [activeCid, setActiveCid] = useState(initialConversationIdRef.current);
  const chatBody = useMemo(() => ({ thread_id: activeCid }), [activeCid]);
  const { messages, append, isLoading, stop, input, setInput } = useChat({
    api: chatUrl,
    id: activeCid,
    body: chatBody,
  });

  const msgsEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    msgsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (messages.length === 0) return;
    const firstUser = messages.find((m) => m.role === "user");
    if (!firstUser) return;
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeCid
          ? {
              ...c,
              title:
                firstUser.content.length > 36
                  ? firstUser.content.slice(0, 36) + "…"
                  : firstUser.content,
              meta: `Today · ${messages.length} message${
                messages.length !== 1 ? "s" : ""
              }`,
            }
          : c
      )
    );
  }, [messages, activeCid]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || isLoading) return;
    setInput("");
    await append({
      content: text,
      role: "user",
      createdAt: new Date(),
      sources: [],
    });
  };

  const handleNewConversation = () => {
    if (isLoading) {
      stop();
    }

    const id = createConversationId();
    setConversations((prev) => [
      { id, title: "New conversation", meta: "Just now · 0 messages" },
      ...prev,
    ]);
    setActiveCid(id);
    setInput("");
  };

  const handleSelectConversation = (id: string) => {
    if (id === activeCid) return;
    if (isLoading) {
      stop();
    }
    setActiveCid(id);
    setInput("");
  };

  return (
    <>
      <Head>
        <title>Research Chat — UNEP Knowledge</title>
      </Head>

      <div className="kb-root">
        <KnowledgeNav />

        <div className="kb-chat-page">
          <div className="kb-chat-layout">
            {/* ── Sidebar ── */}
            <div className="kb-chat-sidebar">
              <div className="kb-cs-header">
                <span className="kb-cs-title">Conversations</span>
                <button className="kb-cs-new" onClick={handleNewConversation}>
                  + New
                </button>
              </div>
              <div className="kb-cs-list">
                {conversations.map((c) => (
                  <div
                    key={c.id}
                    className={`kb-cs-item${
                      c.id === activeCid ? " active" : ""
                    }`}
                    onClick={() => handleSelectConversation(c.id)}
                  >
                    <div className="kb-cs-item-title">{c.title}</div>
                    <div className="kb-cs-item-meta">{c.meta}</div>
                  </div>
                ))}
              </div>
              <div className="kb-cs-scope">
                <div className="kb-cs-scope-label">Search scope</div>
                {SCOPE_CHIPS.map(({ label, value }) => (
                  <button
                    key={value}
                    className={`kb-cs-chip${
                      activeScope === value ? " on" : ""
                    }`}
                    onClick={() => setActiveScope(value)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* ── Main chat area ── */}
            <div className="kb-chat-main">
              {/* Messages */}
              <div className="kb-chat-msgs">
                {/* Date separator */}
                <div className="kb-chat-date-sep">Today</div>

                {/* Welcome message */}
                {messages.length === 0 && (
                  <div className="kb-chat-ai-msg">
                    <div className="kb-chat-prose">
                      <p className="kb-chat-prose-p">
                        Hello — I have access to{" "}
                        <strong>10,000+ documents</strong> across the full UNEP
                        library. Ask me anything about climate, biodiversity,
                        policy, or any topic covered in our archive.
                      </p>
                    </div>
                  </div>
                )}

                {messages.map((msg, i) => (
                  <ChatMessage
                    key={msg.id ?? i}
                    message={msg}
                    isStreaming={
                      isLoading &&
                      msg.role === "assistant" &&
                      i === messages.length - 1
                    }
                  />
                ))}

                {isLoading &&
                  (messages.length === 0 ||
                    messages[messages.length - 1].role === "user") && (
                    <div className="kb-chat-ai-msg">
                      <div className="kb-typing">
                        <span />
                        <span />
                        <span />
                      </div>
                    </div>
                  )}

                <div ref={msgsEndRef} />
              </div>

              {/* Suggestion chips — shown before first message */}
              {messages.length === 0 && (
                <div className="kb-chat-suggestions">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      className="kb-csugg"
                      onClick={() => {
                        setInput(s);
                        append({
                          content: s,
                          role: "user",
                          createdAt: new Date(),
                          sources: [],
                        });
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {/* Input card */}
              <div className="kb-chat-input-card">
                <textarea
                  ref={inputRef}
                  className="kb-chat-textarea"
                  placeholder="Message UNEP Knowledge…"
                  value={input}
                  rows={1}
                  onChange={(e) => {
                    setInput(e.target.value);
                    e.target.style.height = "auto";
                    e.target.style.height = `${Math.min(
                      e.target.scrollHeight,
                      140
                    )}px`;
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  disabled={isLoading}
                />
                <div className="kb-chat-input-bottom">
                  <button className="kb-chat-input-plus" title="Attach">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M8 3v10M3 8h10"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                  <select
                    className="kb-chat-scope-select"
                    value={activeScope}
                    onChange={(e) => setActiveScope(e.target.value)}
                  >
                    {SCOPE_CHIPS.map(({ label, value }) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                  <div style={{ flex: 1 }} />
                  {isLoading ? (
                    <button
                      className="kb-chat-send"
                      onClick={stop}
                      title="Stop"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                      >
                        <rect
                          x="3"
                          y="3"
                          width="8"
                          height="8"
                          rx="1.5"
                          fill="#fff"
                        />
                      </svg>
                    </button>
                  ) : (
                    <button
                      className="kb-chat-send"
                      onClick={handleSend}
                      title="Send"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                      >
                        <path
                          d="M2 7h10M8 3l4 4-4 4"
                          stroke="#fff"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function ChatMessage({
  message,
  isStreaming,
}: {
  message: Message;
  isStreaming: boolean;
}) {
  const isUser = message.role === "user";
  const sources = message.sources ?? [];
  const showSources =
    !isStreaming &&
    sources.length > 0 &&
    !shouldHideSourcesForAnswer(message.content);
  const visibleSources = sources.slice(0, 4);
  const extraSourceCount = Math.max(0, sources.length - visibleSources.length);

  if (isUser) {
    return (
      <div className="kb-chat-user-row">
        <div className="kb-chat-user-pill">{message.content}</div>
      </div>
    );
  }

  return (
    <div className="kb-chat-ai-msg">
      <div className="kb-chat-prose">
        {renderMarkdown(message.content)}
        {isStreaming && <span className="kb-chat-cursor" />}
      </div>
      {showSources && (
        <div className="kb-source-cards" aria-label="Sources">
          {visibleSources.map((src, i) => (
            <a
              key={i}
              className="kb-source-card"
              href={src.url || "#"}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="kb-source-meta">
                <span className="kb-source-icon">
                  {getSourceLabel(src).slice(0, 1).toUpperCase()}
                </span>
                <span>{getSourceLabel(src)}</span>
              </span>
              <span className="kb-source-title">
                {src.title?.length > 58
                  ? src.title.slice(0, 58) + "…"
                  : src.title}
              </span>
            </a>
          ))}
          {extraSourceCount > 0 && (
            <div
              className="kb-source-card kb-source-more"
              title={`${sources.length} sources`}
            >
              <span className="kb-source-more-icon">{sources.length}</span>
              <span className="kb-source-title">Show all</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
