import { FileText } from "lucide-react";
import type { SummaryDocument } from "./summary-types";

function formatDate(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function scorePercent(score: number) {
  return Math.max(0, Math.min(100, Math.round(score * 100)));
}

function deduplicateDocuments(documents: SummaryDocument[]): SummaryDocument[] {
  const seen = new Map<string, SummaryDocument>();
  for (const doc of documents) {
    const key = doc.url || doc.title;
    const existing = seen.get(key);
    if (!existing || doc.relevance_score > existing.relevance_score) {
      seen.set(key, doc);
    }
  }
  return Array.from(seen.values());
}

export default function SummaryResultsList({
  documents,
}: {
  documents: SummaryDocument[];
}) {
  const unique = deduplicateDocuments(documents);

  return (
    <section>
      <div className="mb-4 flex items-center gap-2 border-b border-gray-200 pb-2">
        <FileText className="h-5 w-5 text-unep-blue" aria-hidden="true" />
        <h2 className="text-lg font-bold text-[#005f87]">Search Results</h2>
      </div>

      <div className="space-y-7">
        {unique.map((doc) => {
          const score = scorePercent(doc.relevance_score);
          return (
            <article
              key={`${doc.citation_index}-${doc.title}`}
              className="flex flex-col gap-4 border-b border-gray-200 pb-7 md:flex-row"
            >
              <div className="h-40 w-full shrink-0 overflow-hidden bg-gray-100 md:h-44 md:w-36">
                {doc.thumbnail_url ? (
                  <img
                    src={doc.thumbnail_url}
                    alt={doc.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-gray-400">
                    <FileText className="h-10 w-10" aria-hidden="true" />
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="mb-1 text-lg font-bold leading-snug text-[#007aa3]">
                  {doc.url ? (
                    <a href={doc.url} target="_blank" rel="noreferrer">
                      {doc.title}
                    </a>
                  ) : (
                    doc.title
                  )}
                </h3>
                <div className="mb-2 text-xs font-semibold uppercase text-gray-500">
                  {[doc.source, formatDate(doc.publication_date)]
                    .filter(Boolean)
                    .join(" | ")}
                </div>
                <div className="mb-3 h-1.5 w-full bg-gray-200">
                  <div
                    className="h-1.5 bg-unep-blue"
                    style={{ width: `${score}%` }}
                  />
                </div>
                {doc.topics?.length ? (
                  <div className="mb-3 flex flex-wrap gap-2">
                    {doc.topics.map((topic) => (
                      <span
                        key={topic}
                        className="border border-[#80d5f0] bg-[#e6f7fd] px-2 py-1 text-xs font-semibold text-[#007aa3]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                ) : null}
                <p className="text-sm leading-6 text-gray-700">
                  {doc.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
