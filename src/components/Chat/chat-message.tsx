import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { MemoizedReactMarkdown } from "@unep/components/Chat/components/markdown";
import {
  IconOpenAI,
  IconUser,
} from "@unep/components/Chat/components/ui/icons";
import { cn } from "@unep/components/Chat/utils/utils";
import SourceListBox from "./components/sourceListBox";
import type { Message } from "../Chat/types";

export interface ChatMessageProps {
  message: Message;
}

export type Source = {
  url: string;
  title: string;
};
export const filterSources = (sources: Source[]) => {
  const filtered: Source[] = [];
  const urlMap = new Map<string, number>();
  const indexMap = new Map<number, number>();
  sources.forEach((source, i) => {
    const { url, title } = source;
    if (title !== undefined) {
      const index = urlMap.get(url);
      if (index === undefined) {
        urlMap.set(url, i);
        indexMap.set(i, filtered.length);
        filtered.push(source);
      } else {
        const resolvedIndex = indexMap.get(index);
        if (resolvedIndex !== undefined) {
          indexMap.set(i, resolvedIndex);
        }
      }
    }
  });
  return { filtered, indexMap };
};
export function ChatMessage({ message, ...props }: ChatMessageProps) {
  //filtered urls sources to prevent duplicates
  const allSources = message.sources ?? [];
  const { filtered: filteredSources } = filterSources(allSources);

  return (
    <>
      <div className="flex flex-row" {...props}>
        <div
          className={cn(
            "flex h-8 w-8 shrink-0 select-none items-center justify-center transition duration-300",
            message.role === "user"
              ? "bg-background text-unep-black"
              : "bg-primary text-unep-black"
          )}
        >
          {message.role === "user" ? (
            <IconUser />
          ) : (
            message.content.length > 1 && <IconOpenAI />
          )}
        </div>

        <div className="flex-1 px-1 ml-4 space-y-6 overflow-hidden">
          {message.role === "user" ? (
            <p className="font-bold mt-1">You</p>
          ) : (
            message.content.length > 1 && (
              <p className="font-bold mt-1 transition">AI</p>
            )
          )}
          <MemoizedReactMarkdown
            className="prose break-words dark:prose-invert prose-p:leading-relaxed prose-pre:p-0"
            remarkPlugins={[remarkGfm, remarkMath]}
            components={{
              p({ children }) {
                const text = children!.toString();
                if (text.trim().startsWith("•")) {
                  // Split by new lines and check for lines starting with '•'
                  const items = text
                    .split("\n")
                    .filter((line) => line.startsWith("•"))
                    .map((line) => {
                      const colonIndex = line.indexOf(":");
                      if (colonIndex !== -1) {
                        const title = line.substring(1, colonIndex).trim(); // Extract title between '•' and ':'
                        const content = line.substring(colonIndex + 1).trim(); // Extract content after ':'
                        return (
                          <li key={line}>
                            <strong>{title}:</strong> {content}
                          </li>
                        );
                      }
                      return <li key={line}>{line.substring(1).trim()}</li>; // Handle case without ':'
                    });
                  return <ul className="list-disc ml-4 mb-4">{items}</ul>;
                } else if (/^\d+\./.test(text.trim())) {
                  // Handle ordered lists similarly if needed
                  const items = text
                    .split("\n")
                    .filter((line) => /^\d+\./.test(line))
                    .map((line) => {
                      const firstSpaceIndex = line.indexOf(" ");
                      return (
                        <li key={line}>
                          {line.substring(firstSpaceIndex).trim()}
                        </li>
                      );
                    });
                  return <ol className="list-decimal ml-8 mb-4">{items}</ol>;
                }
                // Default to paragraph
                return <p className="mb-2 last:mb-0 text-base">{children}</p>;
              },
              // Other components like li remain the same
              li({ children }) {
                return <li>{children}</li>;
              },
            }}
          >
            {message.content}
          </MemoizedReactMarkdown>
          {message.role !== "user" && message.content.length > 10 && (
            <div className="flex flex-col transition duration-300">
              <div className="flex flex-nowrap min-w-max max-w-max mr-2">
                <h6 className="text-base font-bold">Sources: </h6>
              </div>
              {filteredSources.map((source, index) => (
                <div className="flex flex-col w-full" key={index}>
                  <SourceListBox source={source} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
