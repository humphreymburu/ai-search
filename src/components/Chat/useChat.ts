import { customAlphabet } from "nanoid";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import useSWR, { type KeyedMutator } from "swr";
import { fetch } from "@unep/components/Chat/helpers/fetch";
import type {
  ChatRequest,
  CreateMessage,
  JSONValue,
  Message,
  UseChatOptions,
  IdGenerator,
} from "@unep/components/Chat/types";

export type { CreateMessage, Message, UseChatOptions };

export const nanoid = customAlphabet(
  "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
  7
);

export interface ChatProps extends React.ComponentProps<"div"> {
  initialMessages?: Message[];
  id?: string | any;
  title?: string;
  placeholder?: string;
}

export default function useChat({
  api = process.env.NEXT_PUBLIC_UNEP_AI_CHAT_URL ||
    "http://127.0.0.1:8000/chat/stream",
  id,
  body,
  generateId = nanoid,
  initialMessages = [],
  initialInput = "",
}: Omit<UseChatOptions, "api"> & { api?: string } = {}) {
  const Id = useId();
  const chatKey = [api, id ?? Id];

  const [initialMessagesFallback] = useState([]);

  const abortControllerRef = useRef<AbortController | null>(null);
  const messageContainerRef = useRef<Message[]>([]);
  const extraMetadataRef = useRef({ headers: {}, body: {} });

  const [input, setInput] = useState(initialInput);

  // Store the chat state in SWR
  const { data: messages, mutate } = useSWR<Message[]>(
    [chatKey, "messages"],
    null,
    { fallbackData: initialMessages ?? initialMessagesFallback }
  );

  const { data: streamData, mutate: mutateStreamData } = useSWR<
    JSONValue[] | undefined
  >([chatKey, "streamData"], null);

  const { data: error = undefined, mutate: setError } = useSWR<
    undefined | Error
  >([chatKey, "error"], null);

  const { data: isLoading = false, mutate: mutateLoading } = useSWR<boolean>(
    [chatKey, "loading"],
    null
  );

  useEffect(() => {
    messageContainerRef.current = messages || [];
  }, [messages]);

  useEffect(() => {
    extraMetadataRef.current = {
      ...extraMetadataRef.current,
      body: body ?? {},
    };
  }, [body]);

  const setMessages = useCallback(
    (newMessages: Message[]) => {
      mutate(newMessages, false);
      messageContainerRef.current = newMessages;
    },
    [mutate]
  );

  const clearMessages = () => {
    mutate([]);
    messageContainerRef.current = [];
  };

  const triggerRequest = useCallback(
    async (chatRequest: ChatRequest) => {
      try {
        mutateLoading(true);
        setError(undefined);
        const abortController = new AbortController();
        abortControllerRef.current = abortController;

        await makeChatRequest(
          api,
          chatRequest,
          mutate,
          mutateStreamData,
          streamData!,
          extraMetadataRef,
          messageContainerRef,
          generateId,
          abortController.signal
        );

        abortControllerRef.current = null;
      } catch (err) {
        if ((err as any).name !== "AbortError") {
          setError(err as Error);
        }
      } finally {
        mutateLoading(false);
      }
    },
    [
      mutate,
      mutateLoading,
      api,
      setError,
      mutateStreamData,
      streamData,
      messageContainerRef,
      abortControllerRef,
      generateId,
    ]
  );

  const append = useCallback(
    async ({ id, ...rest }: Message | CreateMessage) => {
      if (!id) {
        id = generateId();
      }

      const chatRequest: ChatRequest = {
        messages: messageContainerRef.current.concat({
          id,
          ...rest,
        } as Message),
      };

      await triggerRequest(chatRequest);

      // Return a placeholder value or modify as needed
      return "Response placeholder";
      //return triggerRequest(chatRequest);
    },
    [triggerRequest, generateId]
  );

  const reload = useCallback(async () => {
    if (messageContainerRef.current.length === 0) return null;

    // Remove last assistant message and retry last user message.
    const lastMessage =
      messageContainerRef.current[messageContainerRef.current.length - 1];
    if (lastMessage.role === "assistant") {
      const chatRequest: ChatRequest = {
        messages: messageContainerRef.current.slice(0, -1),
      };

      return triggerRequest(chatRequest);
    }

    const chatRequest: ChatRequest = {
      messages: messageContainerRef.current,
    };

    return triggerRequest(chatRequest);
  }, [triggerRequest]);

  const stop = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  }, []);

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>, metadata?: any) => {
      if (metadata) {
        extraMetadataRef.current = { ...extraMetadataRef.current, ...metadata };
      }

      e.preventDefault();
      if (!input) return;

      append({
        content: input,
        role: "user",
        createdAt: new Date(),
        sources: [],
      });
      setInput("");
    },
    [input, append]
  );

  const handleInputChange = useCallback(
    (
      e:
        | React.ChangeEvent<HTMLInputElement>
        | React.ChangeEvent<HTMLTextAreaElement>
    ) => {
      setInput(e.target.value);
    },
    []
  );

  return {
    messages: messages || [],
    error,
    setMessages,
    input,
    setInput,
    handleInputChange,
    handleSubmit,
    isLoading,
    stop,
    append,
    reload,
    clearMessages,
  };
}

const makeChatRequest = async (
  api: string,
  chatRequest: ChatRequest,
  mutate: KeyedMutator<Message[]>,
  mutateStreamData: KeyedMutator<JSONValue[] | undefined>,
  existingData: JSONValue[] | undefined,
  extraMetadataRef: React.MutableRefObject<any>,
  messageContainerRef: React.MutableRefObject<Message[]>,
  generateId: IdGenerator,
  signal?: AbortSignal
) => {
  const previousMessages = messageContainerRef.current;
  mutate(chatRequest.messages, false);

  const constructedMessagesPayload = chatRequest.messages.map(
    ({ role, content }) => ({
      id: customAlphabet(
        "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
        7
      )(),
      role,
      content,
    })
  );

  await fetch({
    api,
    messages: constructedMessagesPayload,
    signal,
    body: {
      data: chatRequest.data,
      ...extraMetadataRef.current.body,
      ...chatRequest.options?.body,
    },
    appendMessage(message) {
      mutate([...chatRequest.messages, message], false);
    },
    restoreMessagesOnFailure() {
      mutate(previousMessages, false);
    },
    generateId,
  });
};
