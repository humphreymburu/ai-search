import { fetchEventSource } from "@microsoft/fetch-event-source";
import type { IdGenerator, Message, Source } from "@unep/components/Chat/types";

type ChatHistoryEntry = { human: string; ai?: string };

function buildChatHistory(messages: Message[]): ChatHistoryEntry[] {
  return messages.reduce((result, message) => {
    if (message.role === "user") {
      result.push({ human: message.content });
    } else if (message.role === "assistant" && result.length > 0) {
      result[result.length - 1].ai = message.content;
    }
    return result;
  }, [] as ChatHistoryEntry[]);
}

export async function fetch({
  api,
  messages,
  body,
  signal,
  appendMessage,
  restoreMessagesOnFailure,
  generateId,
}: {
  api: string;
  messages: Message[];
  body: Record<string, any>;
  signal?: AbortSignal;
  restoreMessagesOnFailure: () => void;
  appendMessage: (message: Message) => void; // eslint-disable-line no-unused-vars
  generateId: IdGenerator;
}) {
  const createdAt = new Date();
  let accumulatedMessage = "";
  let sources: Source[] = [];

  const replyId = generateId();
  const responseMessage: Message = {
    id: replyId,
    createdAt,
    content: "",
    role: "assistant",
    sources: [],
  };

  const latestUserMessageIndex = messages
    .map((message) => message.role)
    .lastIndexOf("user");
  const latestUserMessage = messages[latestUserMessageIndex];
  const chatHistory =
    latestUserMessageIndex > 0
      ? buildChatHistory(messages.slice(0, latestUserMessageIndex))
      : [];
  const requestBody = body ?? {};
  const { mode, filters, thread_id } = requestBody;
  const payload = {
    question: latestUserMessage?.content ?? "",
    chat_history: chatHistory,
    mode: typeof mode === "string" ? mode : "search",
    filters: filters && typeof filters === "object" ? filters : undefined,
    thread_id: typeof thread_id === "string" ? thread_id : undefined,
  };

  try {
    await fetchEventSource(api, {
      method: "POST",
      signal,
      body: JSON.stringify(payload),
      headers: {
        "Content-Type": "application/json",
        Accept: "text/event-stream",
      },

      async onopen(response) {
        if (!response.ok) {
          const detail = await response.text();
          throw new Error(
            `Server error: ${response.status}${detail ? ` - ${detail}` : ""}`
          );
        }
      },

      onmessage(msg) {
        if (msg.event === "done") {
          responseMessage.sources = sources;
          appendMessage({ ...responseMessage });
          return;
        }
        if (msg.event === "sources" && msg.data) {
          const data = JSON.parse(msg.data) as { sources?: Source[] };
          sources = data.sources ?? [];
          responseMessage.sources = sources;
          appendMessage({ ...responseMessage });
          return;
        }
        if (msg.event === "token" && msg.data) {
          const { token } = JSON.parse(msg.data) as { token: string };
          accumulatedMessage += token;
          responseMessage.content = accumulatedMessage;
          responseMessage.sources = sources;
          appendMessage({ ...responseMessage });
        }
      },

      onclose() {
        // stream closed normally
      },

      onerror(err) {
        if ((err as any)?.name === "AbortError") throw err;
        restoreMessagesOnFailure();
        throw err;
      },
    });
  } catch (error) {
    if ((error as any)?.name !== "AbortError") {
      restoreMessagesOnFailure();
    }
  }

  return responseMessage;
}
