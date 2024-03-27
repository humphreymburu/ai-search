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
            "flex h-8 w-8 shrink-0 select-none items-center justify-center",
            message.role === "user"
              ? "bg-background text-unep-black"
              : "bg-primary text-unep-black"
          )}
        >
          {message.role === "user" ? <IconUser /> : <IconOpenAI />}
        </div>

        <div className="flex-1 px-1 ml-4 space-y-6 overflow-hidden">
          {message.role === "user" ? (
            <p className="font-bold mt-1">You</p>
          ) : (
            <p className="font-bold mt-1">AI</p>
          )}

          <MemoizedReactMarkdown
            className="prose break-words dark:prose-invert prose-p:leading-relaxed prose-pre:p-0"
            remarkPlugins={[remarkGfm, remarkMath]}
            components={{
              p({ children }) {
                return (
                  <p className="mb-2 last:mb-0 font-light text-base">
                    {children}
                  </p>
                );
              },
              ul({ children }) {
                return (
                  <ul className="list-disc list-inside pl-4">{children}</ul>
                );
              },
              li({ children }) {
                let boldFirstWord;
                if (typeof children === "string") {
                  boldFirstWord = children.replace(
                    /^(\w+):/,
                    "<strong>$1</strong>:"
                  );
                } else {
                  boldFirstWord = children;
                }
                return (
                  <li
                    className="mb-2 last:mb-0 text-gray-700 dark:text-gray-300"
                    dangerouslySetInnerHTML={{ __html: boldFirstWord }}
                  />
                );
              },
            }}
          >
            {message.content}
          </MemoizedReactMarkdown>
          {message.role !== "user" && (
            <div className="flex flex-col">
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
