import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import SearchBox from "@unep/bundles/search/filters/SearchBox";
import { getActiveFilter } from "@unep/bundles/search/filters/utils";
import { PreviewItems } from "@unep/bundles/search/results/preview-items";
import DefaultSortBox from "@unep/bundles/search/sort";
import Chat from "@unep/components/Chat";
import UnepImage from "@unep/components/Images/UnepImage";
import Pagination from "@unep/components/pagination";
import type { RootState } from "@unep/store/Store";
import type {
  AggregationBucket,
  Result,
} from "@unep/utils/types/search-result.type";
import { DefaultResults } from "./default-results";
import HybridSummary from "./HybridSummary";
import Searching from "./searching-results";
import SearchModeOptions from "./SearchModeOptions";
import type { SummaryResponse } from "./summary-types";
import { parseContentType, parseImageURL } from "./utils";
import withSearchParameters from "../withSearchParameters";

function SearchResults({ filterObject, router }) {
  const { search_results } = useSelector((state: RootState) => state);
  const [summaryData, setSummaryData] = useState<SummaryResponse | null>(null);
  const [summaryError, setSummaryError] = useState("");
  const [summaryLoading, setSummaryLoading] = useState(false);
  /**
   * @todo base categories should not be hardcoded
   */
  const buildResourceTypesCollection = (): AggregationBucket[] => {
    return [];
  };

  const cleanHTML = (html) => {
    const withoutImages = html.replace(/<img[^>]*>/g, "");
    const withoutStrong = withoutImages
      .replace(/<strong[^>]*>/g, "")
      .replace(/<\/strong>/g, "");

    return withoutStrong;
  };

  const nodebody = (node: Result) => {
    const supportedContentWithBody = [
      "resource",
      "report_flagship",
      "landing_page",
      "feature_portal",
      "stub_content",
      "our_work",
      "regional_program_activity_work",
      "technical_highlight",
      "page",
      "news_articles",
      "resources_publications",
    ];

    if (
      node._source.body !== null &&
      supportedContentWithBody.includes(node._source.type) &&
      typeof node._source.body === "string"
    ) {
      return cleanHTML(
        node._source.body?.substring(0, 350).split(".").join(" ") + "..."
      );
    }

    return node._source.synopsis;
  };

  useEffect(() => {
    buildResourceTypesCollection();
  }, [search_results]);

  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
  };

  const { locale } = router;
  const activeMode = filterObject.ai ? "chat" : filterObject.mode || "keyword";
  const showKeywordResults = activeMode === "keyword";

  const generateSummary = async (query: string) => {
    const cleanQuery = query.trim();
    if (!cleanQuery || summaryLoading) return;

    setSummaryLoading(true);
    setSummaryError("");

    try {
      const response = await fetch("/api/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: cleanQuery, cited_only: false }),
      });
      const body = await response.json();
      if (!response.ok) {
        throw new Error(body?.error || "Summary request failed");
      }
      setSummaryData(body);
    } catch (err) {
      setSummaryError(
        err instanceof Error ? err.message : "Summary request failed"
      );
      setSummaryData(null);
    } finally {
      setSummaryLoading(false);
    }
  };

  const isChat = activeMode === "chat";

  return (
    <div
      className={
        isChat
          ? "mx-auto w-full flex-grow py-6 px-4 md:px-12"
          : "mx-auto w-11/12 md:w-full flex-grow py-6 px-0 md:pr-8 md:pl-12"
      }
    >
      {/* SearchBox and pre-results — hidden in chat mode */}
      {!isChat && (
        <>
          <SearchBox mode={activeMode} onSummarySubmit={generateSummary} />
          {filterObject.keywords &&
            filterObject.keywords !== "" &&
            activeMode !== "summary" && (
              <PreviewItems scope={getActiveFilter(filterObject)} />
            )}
        </>
      )}

      <SearchModeOptions filterObject={filterObject} router={router} />

      {/* Chat — always mounted so messages survive mode switches.
          Fixed height gives the inner overflow-y-auto a definite boundary so the
          scroll works. 200px accounts for nav + banner + mode toggle, leaving
          the compose area near the bottom of the viewport. */}
      <div
        style={{
          display: isChat ? "flex" : "none",
          height: "calc(100vh - 200px)",
        }}
      >
        <Chat />
      </div>

      {!isChat && showKeywordResults && <DefaultSortBox />}

      {!isChat && activeMode === "summary" && (
        <HybridSummary
          data={summaryData}
          error={summaryError}
          isLoading={summaryLoading}
        />
      )}

      {showKeywordResults &&
        (search_results.data.length === 0 &&
        filterObject.keywords == undefined ? (
          <Searching />
        ) : search_results.data.length > 0 ? (
          search_results.data.map((node: Result) => {
            if (node._source.nid > 0) {
              return (
                <div
                  key={node._id}
                  className={"flex flex-col border-b mb-6 pb-6"}
                >
                  <div
                    className={"flex uppercase text-sm text-grey-200 pb-3"}
                    dir={locale === "ar" ? "rtl" : "ltr"}
                  >
                    <div className={"mr-2"}>
                      {new Date(
                        node._source.type === "event_item"
                          ? node._source.event_start_date
                          : node._source.publication_date
                      ).toLocaleDateString("en-GB", options)}
                    </div>
                    {parseContentType(node) !== undefined && (
                      <>
                        {node._source.type === "events" ||
                        node._source.type === "resources_publications" ||
                        node._source.type === "news_articles" ? (
                          <>
                            <span className={"mx-2"}>|</span>
                            <div>{node._source.site_name}</div>
                          </>
                        ) : (
                          ""
                        )}
                        <span className={"mx-2"}>|</span>
                        <div>{parseContentType(node)}</div>
                      </>
                    )}
                  </div>

                  <div className={"flex flex-col-reverse md:flex-row"}>
                    <div
                      className={"w-full md:w-9/12 pr-6"}
                      dir={locale === "ar" ? "rtl" : "ltr"}
                    >
                      <div
                        className={
                          "text-lg md:text-2xl font-bold leading-snug md:leading-8 pr-0 md:pr-6 pb-3 md:pb-0 text-blue-100 hover:text-opacity-75"
                        }
                      >
                        <a
                          href={
                            node._source.path
                              ? node._source.site_name === "Ozonaction"
                                ? `https://www.unep.org/ozonaction${node._source.path}`
                                : `https://www.unep.org${node._source.path}`
                              : `https://www.unep.org/node/${node._source.nid}`
                          }
                          target={
                            node._source.site_name === "Ozonaction"
                              ? "_blank"
                              : ""
                          }
                        >
                          {node._source.title}
                        </a>
                      </div>

                      <div
                        dangerouslySetInnerHTML={{
                          __html: nodebody(node),
                        }}
                      />
                    </div>

                    <div
                      className={
                        "w-full md:w-3/12 pb-3 md:py-0 md:ml-6 h-40 md:h-32 overflow-hidden"
                      }
                      dir={locale === "ar" ? "rtl" : "ltr"}
                    >
                      <UnepImage
                        imageUrl={`${parseImageURL(node)}`}
                        nodeType={node._source.type}
                        alt={node._source.title}
                      />
                    </div>
                  </div>
                </div>
              );
            }
          })
        ) : (
          search_results.data.length === 0 &&
          filterObject.keywords !== " " && <DefaultResults />
        ))}
      {showKeywordResults && search_results.data.length > 0 && <Pagination />}
    </div>
  );
}

export default withSearchParameters(SearchResults);
