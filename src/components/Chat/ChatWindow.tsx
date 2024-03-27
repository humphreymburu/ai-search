import { ChatList } from "@unep/components/Chat/chat-list";
import { ChatPanel } from "@unep/components/Chat/chat-panel";
import { EmptyMessage } from "@unep/components/Chat/EmptyMessage";
import useChat from "@unep/components/Chat/useChat";
import { ChatScrollAnchor } from "./chat-scroll-anchor";
import type { Message } from "../Chat/types";

export interface ChatProps extends React.ComponentProps<"div"> {
  initialMessages?: Message[];
  id?: string | any;
  title?: string;
  placeholder?: string;
  searchMessages?: Message[];
}
export function ChatWindow({ id, searchMessages }: ChatProps) {
  const {
    messages,
    append,
    reload,
    isLoading,
    input,
    stop,
    setInput,
    clearMessages,
  } = useChat({
    initialMessages: searchMessages,
    //id,
  });

  return (
    <>
      <div className="pb-[200px] pt-4 md:pt-24">
        <div className="fade top bg-slate-50"></div>
        {messages.length ? (
          <>
            <ChatList messages={messages} />
            <ChatScrollAnchor trackVisibility={isLoading} />
          </>
        ) : (
          <EmptyMessage />
        )}
      </div>

      <ChatPanel
        id={id}
        isLoading={isLoading}
        stop={stop}
        append={append}
        reload={reload}
        messages={messages}
        input={input}
        setInput={setInput}
        clearMessages={clearMessages}
      />
    </>
  );
}
