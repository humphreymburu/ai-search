import { useEffect, useRef } from "react";
import withSearchParameters from "@unep/bundles/search/withSearchParameters";
import ChatView from "./ChatView";
import useChat from "./useChat";

export function Chat({ filterObject }) {
  const {
    messages,
    append,
    reload,
    isLoading,
    stop,
    input,
    setInput,
    clearMessages,
  } = useChat({});

  const lastKeyword = useRef("");

  useEffect(() => {
    const kw = filterObject?.keywords?.replace(/\+/g, " ") ?? "";
    if (kw && kw !== lastKeyword.current) {
      lastKeyword.current = kw;
      clearMessages();
      append({
        content: kw,
        role: "user",
        createdAt: new Date(),
        sources: [],
      });
    }
  }, [filterObject?.keywords]);

  return (
    <ChatView
      messages={messages}
      isLoading={isLoading}
      input={input}
      setInput={setInput}
      onSubmit={async (value) => {
        await append({
          content: value,
          role: "user",
          createdAt: new Date(),
          sources: [],
        });
      }}
      onStop={stop}
      onReload={reload}
      onClear={() => {
        lastKeyword.current = "";
        clearMessages();
      }}
    />
  );
}

export default withSearchParameters(Chat);
