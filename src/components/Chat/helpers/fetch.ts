import type { IdGenerator, Message, Source } from "@unep/components/Chat/types";
import { marked, Renderer } from "marked";
import { mutate } from "swr";
import "react-toastify/dist/ReactToastify.css";
import "highlight.js/styles/gradient-dark.css";
import { fetchEventSource } from "@microsoft/fetch-event-source";
import { applyPatch } from "fast-json-patch";

export async function fetch({
  api,
  messages,
  body,
  //credentials,
  //headers,
  //abortController,
  appendMessage,
  restoreMessagesOnFailure,
  //onResponse,
  //onFinish,
  generateId,
  messageContainerRef,
}: {
  api: string;
  messages: Message[];
  body: Record<string, any>;
  //credentials?: RequestCredentials;
  //headers?: HeadersInit;
  //abortController?: () => AbortController | null;
  restoreMessagesOnFailure: () => void;
  appendMessage: (message: Message) => void; // eslint-disable-line no-unused-vars
  //onResponse?: (response: Response) => void | Promise<void>;
  //onFinish?: (message: Message) => void;
  generateId: IdGenerator;
  messageContainerRef: React.MutableRefObject<Message[]>;
}) {
  const createdAt = new Date();
  let accumulatedMessage = "";
  let sources: Source[] | undefined = undefined;
  const renderer = new Renderer();
  renderer.paragraph = (text) => {
    return text + "\n";
  };
  renderer.list = (text) => {
    return `${text}\n\n`;
  };
  renderer.listitem = (text) => {
    return `\n• ${text}`;
  };
  marked.setOptions({ renderer });

  //let streamedResponse = '';
  const replyId = generateId();
  const responseMessage: Message = {
    id: replyId,
    createdAt,
    content: "",
    role: "assistant",
    sources: [],
  };

  const previousMessages = messageContainerRef.current;

  const chatHistory = previousMessages.reduce((result, message) => {
    if (message.role === "user") {
      result.push({ human: message.content });
    } else {
      const lastExchange = result[result.length - 1];
      lastExchange.ai = message.content;
    }
    return result;
  }, [] as { human: string; ai?: string }[]); // Initialize the result as an empty array with specified type

  try {
    const sourceDocs = "FindDocs";
    let streamedResponse: Record<string, any> = {};
    await fetchEventSource(api, {
      method: "POST",
      body: JSON.stringify({
        input: {
          question: messages[messages.length - 1]?.content || "",
          chat_history: chatHistory,
        },
        ...body,
      }),
      headers: {
        "Content-Type": "application/json",
        Accept: "text/event-stream",
        Version: "1",
      },

      async onopen(response) {
        if (response.ok) {
          return; // everything's good
        }
      },

      onmessage(msg) {
        if (msg.event === "end") {
          mutate(false);
          return;
        }
        if (msg.event === "data" && msg.data) {
          const chunk = JSON.parse(msg.data);
          streamedResponse = applyPatch(
            streamedResponse,
            chunk.ops
          ).newDocument;

          if (
            Array.isArray(
              streamedResponse?.logs?.[sourceDocs]?.final_output?.output
            )
          ) {
            sources = streamedResponse.logs[sourceDocs].final_output.output.map(
              (doc: Record<string, any>) => ({
                url: doc.metadata.path,
                title: doc.metadata.title,
              })
            );
          }

          if (Array.isArray(streamedResponse?.streamed_output)) {
            accumulatedMessage = streamedResponse.streamed_output.join("");
          }

          const parsedResult = marked.parse(accumulatedMessage);

          // Append the AI response message using appendMessage
          responseMessage["content"] = parsedResult.toString();
          responseMessage["sources"] = sources;

          appendMessage({ ...responseMessage });
        }
      },

      onclose() {
        //close connection
      },
      onerror() {
        restoreMessagesOnFailure();
      },
    });
  } catch (error) {
    restoreMessagesOnFailure();
  }

  return responseMessage;
}
