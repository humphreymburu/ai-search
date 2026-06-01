import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { MemoizedReactMarkdown } from "@unep/components/Chat/components/markdown";
import {
  IconOpenAI,
  IconUser,
} from "@unep/components/Chat/components/ui/icons";
import { cn } from "@unep/components/Chat/utils/utils";
import type { Message } from "../Chat/types";

export interface ChatMessageProps {
  message: Message;
  isStreaming?: boolean;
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

export function ChatMessage({
  message,
  isStreaming = false,
}: ChatMessageProps) {
  const allSources = message.sources ?? [];
  const { filtered: filteredSources } = filterSources(allSources);
  const isAssistant = message.role === "assistant";
  const hasContent = message.content.length > 1;

  return (
    <div className="flex flex-row gap-3">
      {/* Avatar */}
      <div
        className={cn(
          "mt-1 flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-full",
          isAssistant
            ? "bg-[#e6f7fd] text-unep-blue"
            : "bg-gray-100 text-gray-600"
        )}
      >
        {isAssistant ? hasContent && <IconOpenAI /> : <IconUser />}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {/* Role label */}
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
          {isAssistant ? "AI" : "You"}
        </p>

        {/* Message body */}
        <div className="relative">
          <MemoizedReactMarkdown
            className="prose prose-sm max-w-none text-gray-800"
            remarkPlugins={[remarkGfm, remarkMath]}
            rehypePlugins={[rehypeRaw]}
            components={{
              h1: ({ children }) => (
                <h1 className="mb-3 mt-5 text-lg font-bold text-[#005f87] first:mt-0">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="mb-2 mt-4 text-base font-bold text-[#005f87] first:mt-0">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="mb-2 mt-3 text-sm font-bold text-[#007aa3] first:mt-0">
                  {children}
                </h3>
              ),
              h4: ({ children }) => (
                <h4 className="mb-1 mt-2 text-sm font-semibold text-[#007aa3]">
                  {children}
                </h4>
              ),
              p: ({ children }) => (
                <p className="mb-3 text-sm leading-relaxed last:mb-0">
                  {children}
                </p>
              ),
              ul: ({ children }) => (
                <ul className="mb-3 ml-5 list-disc space-y-1">{children}</ul>
              ),
              ol: ({ children }) => (
                <ol className="mb-3 ml-5 list-decimal space-y-1">{children}</ol>
              ),
              li: ({ children }) => (
                <li className="text-sm leading-relaxed">{children}</li>
              ),
              strong: ({ children }) => (
                <strong className="font-semibold text-gray-900">
                  {children}
                </strong>
              ),
              em: ({ children }) => (
                <em className="italic text-gray-600">{children}</em>
              ),
              hr: () => <hr className="my-4 border-gray-200" />,
              blockquote: ({ children }) => (
                <blockquote className="my-3 border-l-4 border-[#b3e5f7] pl-4 italic text-gray-600">
                  {children}
                </blockquote>
              ),
              code: ({ className, children, ...props }: any) => {
                const isBlock = Boolean(className?.includes("language-"));
                return isBlock ? (
                  <code
                    className="block overflow-x-auto rounded bg-gray-100 p-3 text-xs font-mono text-gray-800"
                    {...props}
                  >
                    {children}
                  </code>
                ) : (
                  <code
                    className="rounded bg-gray-100 px-1.5 py-0.5 text-xs font-mono text-[#005f87]"
                    {...props}
                  >
                    {children}
                  </code>
                );
              },
              a: ({ href, children }: any) => (
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-unep-blue underline underline-offset-2 hover:text-[#0099d6]"
                >
                  {children}
                </a>
              ),
            }}
          >
            {message.content}
          </MemoizedReactMarkdown>

          {/* Streaming cursor */}
          {isStreaming && (
            <span
              className="ml-0.5 inline-block h-4 w-1.5 translate-y-0.5 rounded-sm bg-unep-blue align-middle animate-pulse"
              aria-hidden="true"
            />
          )}
        </div>

        {/* Sources as numbered citation chips */}
        {isAssistant && !isStreaming && filteredSources.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-gray-400">
              Sources:
            </span>
            {filteredSources.map((source, index) => (
              <a
                key={index}
                href={source.url}
                target="_blank"
                rel="noreferrer"
                title={source.title}
                className="inline-flex items-center gap-1 rounded border border-[#b3e5f7] bg-[#e6f7fd] px-2 py-0.5 text-xs font-semibold text-[#007aa3] transition-colors hover:bg-[#cceffa]"
              >
                [{index + 1}]{" "}
                {source.title.length > 45
                  ? source.title.slice(0, 45) + "…"
                  : source.title}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
