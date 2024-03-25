import { ChatMessage } from "@unep/components/Chat/chat-message";
import type { Message } from "../Chat/types";

export interface ChatList {
  messages: Message[];
}

export function ChatList({ messages }: ChatList) {
  if (!messages.length) {
    return null;
  }

  return (
    <div className="relative sm:mx-auto lg:mx-0 max-w-6xl px-4 lg:pl-14 chat-list">
      {messages.map((message, index) => (
        <div key={index}>
          <ChatMessage message={message} />
          {index < messages.length - 1 && <div className="my-4 md:my-8"></div>}
        </div>
      ))}
    </div>
  );
}
