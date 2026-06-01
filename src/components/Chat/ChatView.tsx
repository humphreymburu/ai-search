import { ChatList } from "./chat-list";
import ChatInput from "./ChatInput";
import { IconStop } from "./components/ui/icons";
import Loader from "./components/ui/Loader";
import { useScrollToBottom } from "./lib/hooks/use-scroll-to-bottom";
import type { Message } from "./types";

interface ChatViewProps {
  messages: Message[];
  isLoading: boolean;
  input: string;
  setInput: React.Dispatch<React.SetStateAction<string>>;
  onSubmit: React.Dispatch<string>;
  onStop: () => void;
  onReload: () => void;
  onClear: () => void;
}

export default function ChatView({
  messages,
  isLoading,
  onSubmit,
  onStop,
  onReload,
  onClear,
}: ChatViewProps) {
  const { containerRef, endRef, isAtBottom, scrollToBottom, reset } =
    useScrollToBottom();

  const lastMessageId =
    messages.length > 0 ? messages[messages.length - 1].id : null;

  const handleClear = () => {
    reset();
    onClear();
  };

  return (
    <div className="mx-auto flex h-full w-full max-w-3xl flex-col">
      {/* ── Header ─────────────────────────────────────────────────── */}
      <div className="flex shrink-0 items-center justify-between border-b border-gray-100 pb-3 mb-3">
        <div>
          <h2 className="text-sm font-bold text-[#005f87]">Ask AI</h2>
          <p className="text-xs text-gray-400">
            Powered by UNEP knowledge base
          </p>
        </div>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="text-xs text-gray-400 hover:text-[#007aa3] transition-colors"
          >
            New conversation
          </button>
        )}
      </div>

      {/* ── Messages ───────────────────────────────────────────────── */}
      <div className="relative flex-1 min-h-0">
        <div
          ref={containerRef}
          className="absolute inset-0 overflow-y-auto px-1 pb-4"
        >
          {isLoading && messages.length === 0 && <Loader count={4} />}

          {!isLoading && messages.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#e6f7fd]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-6 w-6 text-unep-blue"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M4.848 2.771A49.144 49.144 0 0 1 12 2.25c2.43 0 4.817.178 7.152.52 1.978.292 3.348 2.024 3.348 3.97v6.02c0 1.946-1.37 3.678-3.348 3.97a48.901 48.901 0 0 1-3.476.383.39.39 0 0 0-.297.17l-2.755 4.133a.75.75 0 0 1-1.248 0l-2.755-4.133a.39.39 0 0 0-.297-.17 48.9 48.9 0 0 1-3.476-.384c-1.978-.29-3.348-2.024-3.348-3.97V6.741c0-1.946 1.37-3.68 3.348-3.97Z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <p className="text-sm font-semibold text-gray-700">
                Ask anything about UNEP content
              </p>
              <p className="mt-1 text-xs text-gray-400">
                Your search has been submitted — response will appear here
              </p>
            </div>
          )}

          {messages.length > 0 && (
            <ChatList
              messages={messages}
              isLoading={isLoading}
              streamingMessageId={isLoading ? lastMessageId : null}
            />
          )}

          {/* Scroll anchor — MutationObserver watches this div */}
          <div ref={endRef} className="h-4 w-full shrink-0" />
        </div>

        {/* Gradient fade at bottom of message area */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"
          aria-hidden="true"
        />

        {/* Scroll-to-bottom button — appears when user has scrolled up */}
        {!isAtBottom && (
          <button
            type="button"
            onClick={() => scrollToBottom()}
            aria-label="Scroll to latest message"
            className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-600 shadow-md hover:border-[#007aa3] hover:text-[#007aa3] transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-3.5 w-3.5"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M10 3a.75.75 0 0 1 .75.75v10.638l3.96-4.158a.75.75 0 1 1 1.08 1.04l-5.25 5.5a.75.75 0 0 1-1.08 0l-5.25-5.5a.75.75 0 1 1 1.08-1.04l3.96 4.158V3.75A.75.75 0 0 1 10 3Z"
                clipRule="evenodd"
              />
            </svg>
            Latest
          </button>
        )}
      </div>

      {/* ── Compose area ───────────────────────────────────────────── */}
      {/* Clear visual break between messages and input */}
      <div className="shrink-0 border-t-2 border-gray-100 bg-white pt-4 pb-2">
        {/* Stop / Regenerate — inside the compose area, above the input */}
        {(isLoading || (!isLoading && messages.length >= 2)) && (
          <div className="mb-3 flex justify-center">
            {isLoading ? (
              <button
                type="button"
                onClick={onStop}
                className="inline-flex items-center gap-2 rounded border border-unep-blue px-4 py-1.5 text-xs font-semibold text-unep-blue hover:bg-[#e6f7fd] transition-colors"
              >
                <IconStop className="h-3 w-3" aria-hidden="true" />
                Stop generating
              </button>
            ) : (
              <button
                type="button"
                onClick={onReload}
                className="inline-flex items-center gap-2 rounded border border-gray-200 px-4 py-1.5 text-xs font-semibold text-gray-500 hover:border-[#007aa3] hover:text-[#007aa3] transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-3 w-3"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M15.312 11.424a5.5 5.5 0 0 1-9.201 2.466l-.312-.311h2.433a.75.75 0 0 0 0-1.5H3.989a.75.75 0 0 0-.75.75v4.242a.75.75 0 0 0 1.5 0v-2.43l.31.31a7 7 0 0 0 11.712-3.138.75.75 0 0 0-1.449-.389Zm1.23-3.723a.75.75 0 0 0 .219-.53V2.929a.75.75 0 0 0-1.5 0V5.36l-.31-.31A7 7 0 0 0 3.239 8.188a.75.75 0 1 0 1.448.389A5.5 5.5 0 0 1 13.89 6.11l.311.31h-2.432a.75.75 0 0 0 0 1.5h4.243a.75.75 0 0 0 .53-.219Z"
                    clipRule="evenodd"
                  />
                </svg>
                Regenerate response
              </button>
            )}
          </div>
        )}

        <ChatInput isLoading={isLoading} onSubmit={onSubmit} />

        <p className="mt-2 text-center text-[10px] text-gray-300">
          Enter to send · Shift+Enter for new line
        </p>
      </div>
    </div>
  );
}
