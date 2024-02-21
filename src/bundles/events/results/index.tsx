import { useEffect } from "react";
import { useSelector } from "react-redux";
import SearchBox from "@unep/bundles/events/filters/SearchBox";
import { getActiveFilter } from "@unep/bundles/events/filters/utils";
import { PreviewItems } from "@unep/bundles/events/results/preview-items";
import DefaultSortBox from "@unep/bundles/events/sort";
import UnepImage from "@unep/components/Images/UnepImage";
import Pagination from "@unep/components/pagination";
import type { RootState } from "@unep/store/Store";
import type {
  AggregationBucket,
  Result,
} from "@unep/utils/types/search-result.type";
import { DefaultResults } from "./default-results";
import Searching from "./searching-results";
import { parseEventType, parseImageURL } from "./utils";
import withSearchParameters from "../withSearchParameters";

function SearchResults({ filterObject, router, stickyEvent }) {
  const { search_results } = useSelector((state: RootState) => state);

  /**
   * @todo base categories should not be hardcoded
   */
  const buildResourceTypesCollection = (): AggregationBucket[] => {
    return [];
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
    ];

    if (
      node._source.body !== null &&
      supportedContentWithBody.includes(node._source.type) &&
      typeof node._source.body === "string"
    ) {
      return node._source.body?.substring(0, 350).split(".").join(" ") + "...";
    }

    return node._source.synopsis;
  };

  useEffect(() => {
    buildResourceTypesCollection();
  }, [search_results]);

  const options: any = {
    year: "numeric",
    month: "short",
    day: "numeric",
  };

  const { locale } = router;

  return (
    <div
      className={
        "mx-auto w-11/12 md:w-full flex-grow py-6 px-0 md:pr-8 md:pl-12"
      }
    >
      <SearchBox />

      {stickyEvent.length > 0 && (
        <div className="border-blue-200 my-6 border rounded-md">
          {stickyEvent.map((e: any) => {
            return (
              <div className="flex flex-col md:flex-row" key={e._source.nid}>
                <div className="w-full md:w-1/2">
                  <UnepImage
                    imageUrl={`${parseImageURL(e)}`}
                    nodeType={e._source.type}
                    alt={e._source.title}
                    height="300"
                  />
                </div>
                <div className="w-full md:w-1/2 p-4 flex flex-col md:items-center justify-start md:justify-center">
                  <div className="text-2xl">{e._source.title}</div>
                  <div className="flex gap-1 mt-4 font-medium">
                    <span>
                      {new Date(e._source.event_start_date).toLocaleDateString(
                        "en-GB",
                        options
                      )}
                    </span>
                    <span>-</span>
                    <span>
                      {new Date(e._source.event_end_date).toLocaleDateString(
                        "en-GB",
                        options
                      )}
                    </span>
                  </div>
                  <div className="mt-4">
                    <a
                      href="https://www.unep.org/environmentassembly/unea6/programme"
                      className="border-2 border-gray-700 rounded-md hover:border-green-600 px-4 h-10 flex w-40 items-center justify-center"
                    >
                      Programme
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {filterObject.keywords && filterObject.keywords !== "" && (
        <PreviewItems scope={getActiveFilter(filterObject)} />
      )}

      <DefaultSortBox />

      {search_results.data.length === 0 &&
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
                    {node._source.type === "event_item" &&
                      node._source.event_end_date &&
                      node._source.event_end_date.length > 0 && (
                        <>
                          {" "}
                          -{" "}
                          {new Date(
                            node._source.event_end_date
                          ).toLocaleDateString("en-GB", options)}
                        </>
                      )}
                  </div>
                  {parseEventType(node) !== undefined && (
                    <>
                      <span className={"mx-2"}>|</span>
                      <div>{parseEventType(node)}</div>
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
                            ? `https://www.unep.org${node._source.path}`
                            : `https://www.unep.org/node/${node._source.nid}`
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
      )}
      {search_results.data.length > 0 && <Pagination />}
    </div>
  );
}

export default withSearchParameters(SearchResults);
