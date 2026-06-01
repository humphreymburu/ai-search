import { useRef, useState } from "react";

interface ChatInputProps {
  onSubmit: React.Dispatch<string>;
  isLoading: boolean;
}

export default function ChatInput({ onSubmit, isLoading }: ChatInputProps) {
  const [value, setValue] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      formRef.current?.requestSubmit();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || isLoading) return;
    onSubmit(trimmed);
    setValue("");
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit}>
      <div
        className={`flex items-end gap-2 rounded border bg-white transition-colors ${
          isLoading
            ? "border-gray-200"
            : "border-gray-200 focus-within:border-unep-blue focus-within:ring-1 focus-within:ring-[#b3e5f7]"
        }`}
      >
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value.slice(0, 1000))}
          onKeyDown={handleKeyDown}
          placeholder={
            isLoading
              ? "Waiting for response..."
              : "Ask a follow-up question… (Enter to send, Shift+Enter for new line)"
          }
          rows={1}
          disabled={isLoading}
          className="min-h-[44px] flex-1 resize-none overflow-y-auto bg-transparent px-4 py-3 text-sm outline-none placeholder:text-gray-400 disabled:opacity-50"
          style={{ maxHeight: "160px" }}
        />
        <div className="flex shrink-0 flex-col items-end px-2 py-2">
          <button
            type="submit"
            disabled={isLoading || !value.trim()}
            aria-label="Send message"
            className="flex h-8 w-8 items-center justify-center rounded bg-unep-blue text-white transition-colors hover:bg-[#0099d6] disabled:cursor-not-allowed disabled:bg-gray-200"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M3.478 2.405a.75.75 0 0 0-.926.94l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.405Z" />
            </svg>
          </button>
          <span className="mt-1 text-[10px] text-gray-300">
            {value.length}/1000
          </span>
        </div>
      </div>
    </form>
  );
}
