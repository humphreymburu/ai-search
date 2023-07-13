import { useEffect } from "react";
import { useSelector } from "react-redux";
import SearchBox from "@unep/bundles/search/filters/SearchBox";
import DefaultSortBox from "@unep/bundles/search/sort";
import UnepImage from "@unep/components/Images/UnepImage";
import Pagination from "@unep/components/pagination";
import type { RootState } from "@unep/store/Store";
import type {
  AggregationBucket,
  Result,
} from "@unep/utils/types/search-result.type";
import { DefaultResults } from "./default-results";
import { PreviewItems } from "./preview-items";
import { parseContentType, parseImageURL } from "./utils";
import { getActiveFilter } from "../filters/utils";
import withSearchParameters from "../withSearchParameters";

function SearchResults({ filterObject, router }) {
  const { search_results } = useSelector((state: RootState) => state);

  /**
   * @todo base categories should not be hardcoded
   */
  const buildResourceTypesCollection = (): AggregationBucket[] => {
    return [];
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

      <DefaultSortBox />

      {"keywords" in filterObject && filterObject.keywords !== "" && (
        <PreviewItems
          scope={getActiveFilter(filterObject)}
          keywords={filterObject.keywords}
        />
      )}

      {search_results.data.length > 0 &&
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
                      <span className={"mr-2"}>|</span>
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
                            ? `https://www.unep.org${node._source.path}`
                            : `https://www.unep.org/node/${node._source.nid}`
                        }
                      >
                        {node._source.title}
                      </a>
                    </div>
                    <div
                      dangerouslySetInnerHTML={{
                        __html:
                          node._source.body !== null &&
                          [
                            "resource",
                            "report_flagship",
                            "technical_highlight",
                          ].includes(node._source.type)
                            ? node._source.body
                                ?.substring(0, 350)
                                .split(".")
                                .join(" ") + "..."
                            : node._source.synopsis,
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
        })}

      {search_results.data.length === 0 && <DefaultResults />}

      {search_results.data.length > 0 && <Pagination />}
    </div>
  );
}

export default withSearchParameters(SearchResults);
