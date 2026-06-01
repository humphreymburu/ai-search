import { ChatMessage } from "@unep/components/Chat/chat-message";
import type { Message } from "../Chat/types";

export interface ChatListProps {
  messages: Message[];
  isLoading?: boolean;
  streamingMessageId?: string | null;
}

export function ChatList({
  messages,
  isLoading = false,
  streamingMessageId = null,
}: ChatListProps) {
  if (!messages.length) {
    return null;
  }

  return (
    <div className="space-y-6 px-1">
      {messages.map((message, index) => (
        <ChatMessage
          key={message.id ?? index}
          message={message}
          isStreaming={
            isLoading &&
            message.role === "assistant" &&
            message.id === streamingMessageId
          }
        />
      ))}
    </div>
  );
}
