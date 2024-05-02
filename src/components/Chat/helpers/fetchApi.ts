import type { IdGenerator, Message, Source } from "@unep/components/Chat/types";
import "react-toastify/dist/ReactToastify.css";
import "highlight.js/styles/gradient-dark.css";
import { applyPatch } from "fast-json-patch";
import { RemoteRunnable } from "@langchain/core/runnables/remote";

export async function fetchApi({
  api,
  messages,
  //body,
  //credentials,
  //headers,
  appendMessage,
  restoreMessagesOnFailure,
  onFinish,
  generateId,
  //onUpdate,
  messageContainerRef,
  abortController,
}: {
  api: string;
  messages: Message[];
  body: Record<string, any>;
  //credentials?: RequestCredentials;
  //headers?: HeadersInit;
  abortController?: () => AbortController | null;
  restoreMessagesOnFailure: () => void;
  appendMessage: (message: Message) => void; // eslint-disable-line no-unused-vars
  generateId: IdGenerator; // eslint-disable-line no-unused-vars
  //onUpdate: (merged: Message[], data: JSONValue[] | undefined) => void; // eslint-disable-line no-unused-vars
  onFinish?: (message: Message) => void; // eslint-disable-line no-unused-vars
  messageContainerRef: React.MutableRefObject<Message[]>; // eslint-disable-line no-unused-vars
}) {
  const createdAt = new Date();
  let accumulatedMessage = "";
  let sources: Source[] | undefined = undefined;

  const replyId = generateId();
  const responseMessage: Message = {
    id: replyId,
    createdAt,
    content: "",
    role: "assistant",
    sources: [],
  };

  const signal = abortController?.()?.signal;

  const previousMessages = messageContainerRef.current;

  const chatHistory = previousMessages.reduce((result, message) => {
    if (message.role === "user") {
      result.push({ human: message.content });
    } else {
      const lastExchange = result[result.length - 1];
      lastExchange.ai = message.content;
    }
    return result;
  }, [] as { human: string; ai?: string }[]);

  try {
    const sourceDocs = "FindDocs";
    let streamedResponse: Record<string, any> = {};
    const remoteChain = new RemoteRunnable({
      url: api,
      options: {
        timeout: 60000,
        headers: {
          //'Version': '1'
        },
      },
    });
    const llmDisplayName = "Azure";
    const streamLog = await remoteChain.streamLog(
      {
        question: messages[messages.length - 1]?.content || "",
        chat_history: chatHistory,
      },
      {
        configurable: {
          llm: llmDisplayName,
        },
        tags: ["model:" + llmDisplayName],
        metadata: {
          conversation_id: "1234",
          llm: llmDisplayName,
        },
      },
      {
        includeNames: [sourceDocs],
      }
    );

    for await (const chunk of streamLog) {
      if (signal?.aborted) {
        // The stream has been canceled, break out of the loop
        break;
      }
      streamedResponse = applyPatch(streamedResponse, chunk.ops).newDocument;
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
      //if (streamedResponse.id !== undefined) {
      //runId = streamedResponse.id;
      // }
      if (Array.isArray(streamedResponse?.streamed_output)) {
        accumulatedMessage = streamedResponse.streamed_output.join("");
      }
      //const parsedResult = marked.parse(accumulatedMessage);

      // Append the AI response message using appendMessage
      responseMessage["content"] = accumulatedMessage.toString();
      responseMessage["sources"] = sources;

      appendMessage({ ...responseMessage });
    }
  } catch (e) {
    restoreMessagesOnFailure();
    throw e;
  }

  if (onFinish) {
    onFinish(responseMessage);
  }

  return responseMessage;
}
