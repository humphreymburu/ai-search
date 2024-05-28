import { sortBy } from "lodash";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  parseContentType,
  parseImageURL,
} from "@unep/bundles/search/results/utils";
import UnepImage from "@unep/components/Images/UnepImage";
import type { RootState } from "@unep/store/Store";
import type { QueryFilter } from "@unep/utils/types/query-parameter.type";
import type { Result } from "@unep/utils/types/search-result.type";

type PreviewItemsProps = {
  scope: QueryFilter[];
};

/**
 * Display preview items for search results (reports,people,news,etc.)
 *
 * We trigger a search query to the API on demand based on the context the user is in.
 *
 * Dont care so much about a facet that this component is not required.
 *
 * @todo scope has to be an enum
 */
export const PreviewItems = ({ scope }: PreviewItemsProps) => {
  const [canRunPreview, setCanRunPreview] = useState(false);
  const [contextData, setContextData] = useState<Result[]>([]);

  const {
    search_results: { resources, people, speeches },
  } = useSelector((state: RootState) => state);

  const decipherTitleOrName = (node) => {
    if ("name" in node) {
      return node.name;
    }

    return node.title;
  };

  const decipherSynopsisOrBiography = (node) => {
    if ("functional_title" in node) {
      return node.functional_title;
    }

    return node.synopsis;
  };

  const mergeAndSortResults = () => {
    let sortedItems: Result[] = [];

    const mergedResults: Result[] = [...people, ...speeches, ...resources];

    // if the people array is populated: people -> speeches -> resources
    if (people.length > 0) {
      // pick the people item out first
      const ppl = mergedResults.filter((r) => {
        return r._source.type === "people";
      });

      sortedItems = sortBy(
        mergedResults.filter((r) => {
          return r._source.type !== "people";
        }),
        [
          function (o) {
            return o._source.type;
          },
        ]
      );

      setContextData([...ppl, ...sortedItems]);
    } else {
      setContextData([...resources, ...speeches, ...people]);
    }
  };

  useEffect(() => {
    if (scope.length > 0 && scope[0].name === "All") {
      setCanRunPreview(true);
    } else {
      setCanRunPreview(false);
    }
  }, [scope]);

  useEffect(() => {
    mergeAndSortResults();
  }, [resources, people, speeches]);

  return (
    <>
      {canRunPreview && contextData.length > 0 && (
        <div className={"flex flex-row flex-wrap mb-6"}>
          {contextData.map((node: any, key) => (
            <>
              {key < 3 && (
                <div
                  key={node._id}
                  className={"flex md:flex-col mb-4 pb-0 md:w-1/3"}
                >
                  <div
                    className={
                      "py-4 pr-6 md:w-100 sm:mb-0 mb-6 text-sm text-grey-200 pb-3"
                    }
                  >
                    <div className={"w-full pb-3 md:py-0 h-40 overflow-hidden"}>
                      <UnepImage
                        imageUrl={`${parseImageURL(node)}`}
                        nodeType={node._source.type}
                        alt={node._source.title}
                        height={"160px"}
                        width={"100%"}
                      />
                    </div>

                    <div className="my-3 uppercase flex md:flex-row">
                      <div className={"mr-2"}>
                        {new Date(
                          node._source.publication_date
                        ).toLocaleDateString("en-GB", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </div>
                      {parseContentType(node) !== undefined && (
                        <>
                          <span className={"mr-2"}>|</span>
                          <div>{parseContentType(node)}</div>
                        </>
                      )}
                    </div>

                    <div className={"flex md:flex-row"}>
                      <div className={"w-100 md:w-full"}>
                        <div
                          className={
                            "text-sm md:text-base font-bold leading-snug md:leading-normal pr-0 pb-3 md:pb-0 text-blue-100 hover:text-opacity-75"
                          }
                        >
                          <a href={`https://www.unep.org${node._source.path}`}>
                            {decipherTitleOrName(node._source)}
                          </a>
                        </div>
                        <div
                          dangerouslySetInnerHTML={{
                            __html: decipherSynopsisOrBiography(node._source),
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          ))}
        </div>
      )}
      {/* {'keywords' in filterObject && filterObject.keywords !== "" && (
            <>
            <div className="flex flex-row flex-wrap mb-6">
                {search_results.people.length > 0 ? (
                <div
                    style={{
                    display:
                        search?.filter?.name !== "All" ||
                        search_results.people.length < 0
                        ? "none"
                        : "block",
                    }}
                    className="flex w-full"
                    dir={locale === "ar" ? "rtl" : "ltr"}
                >
                    <h1 className="font-semibold uppercase text-sm">
                    People and Speeches
                    </h1>
                </div>
                ) : (
                ""
                )}

                {search_results.people.length > 0
                ? search_results.people.map((node: Result) => {
                    if (node._source.include_profile) {
                        return (
                        <>
                            <div
                            key={node._id}
                            style={{
                                display:
                                search?.filter?.name !== "All" ? "none" : "block",
                            }}
                            className={"flex md:flex-col mb-4 pb-0 md:w-1/3"}
                            dir={locale === "ar" ? "rtl" : "ltr"}
                            >
                            <div
                                className={
                                "py-4 pr-6 md:w-100 sm:mb-0 mb-6 text-sm text-grey-200 pb-3"
                                }
                            >
                                <div
                                className="w-full  md:h-40 overflow-hidden"
                                dir={locale === "ar" ? "rtl" : "ltr"}
                                >
                                <UnepImage
                                    imageUrl={`${parseImageURL(node)}`}
                                    nodeType={node._source.type}
                                    alt={node._source.title}
                                    style={{
                                    height:
                                        search_results.people.length > 0
                                        ? "205px"
                                        : "",
                                    }}
                                />
                                </div>
                                <div className="my-3 uppercase flex md:flex-row">
                                <div className={"mr-2"}>
                                    {" "}
                                    {new Date(
                                    node._source.type === "people"
                                        ? node._source.publication_date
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

                                <div className={"flex md:flex-row"}>
                                <div className={"w-100 md:w-full"}>
                                    <div
                                    className={
                                        "text-sm md:text-base font-bold leading-snug md:leading-normal pr-0 pb-3 md:pb-0 text-blue-100 hover:text-opacity-75"
                                    }
                                    >
                                    <a
                                        href={`https://www.unep.org${node._source.path}`}
                                    >
                                        {node._source.name}
                                    </a>
                                    </div>
                                    <div
                                    className="hidden"
                                    dangerouslySetInnerHTML={{
                                        __html: node._source.biography,
                                    }}
                                    />
                                </div>
                                </div>
                            </div>
                            </div>
                        </>
                        );
                    }
                    })
                : ""}
                {search_results.people.length > 0
                ? search_results.speeches.slice(0, 2).map((node: Result) => {
                    <div
                        style={{
                        display:
                            search?.filter?.name !== "All" ? "none" : "block",
                        }}
                        className="flex w-full"
                    >
                        <h1
                        className="font-semibold uppercase text-sm"
                        dir={locale === "ar" ? "rtl" : "ltr"}
                        >
                        Publications
                        </h1>
                    </div>;

                    return (
                        <>
                        <div
                            key={node._id!}
                            style={{
                            display:
                                search?.filter?.name !== "All" ? "none" : "block",
                            }}
                            className={"flex md:flex-col mb-4 pb-0 md:w-1/3"}
                            dir={locale === "ar" ? "rtl" : "ltr"}
                        >
                            <div
                            className={
                                "py-4 pr-6 md:w-100 sm:mb-0 mb-6 text-sm text-grey-200 pb-3"
                            }
                            >
                            <div className="w-full  md:h-40 overflow-hidden">
                                <UnepImage
                                imageUrl={`${parseImageURL(node)}`}
                                nodeType={node._source.type}
                                alt={node._source.title}
                                style={{
                                    height:
                                    search_results.speeches.length > 0
                                        ? "205px"
                                        : "",
                                }}
                                />
                            </div>
                            <div className="my-3 uppercase flex md:flex-row">
                                <div className={"mr-2"}>
                                {new Date(
                                    node._source.publication_date
                                ).toLocaleDateString("en-GB", options)}
                                </div>
                                {parseContentType(node) !== undefined && (
                                <>
                                    <span className={"mr-2"}>|</span>
                                    <div>{parseContentType(node)}</div>
                                </>
                                )}
                            </div>

                            <div className={"flex md:flex-row"}>
                                <div className={"w-100 md:w-full"}>
                                <div
                                    className={
                                    "text-sm md:text-base font-bold leading-snug md:leading-normal pr-0 pb-3 md:pb-0 text-blue-100 hover:text-opacity-75"
                                    }
                                >
                                    <a
                                    href={`https://www.unep.org${node._source.path}`}
                                    >
                                    {node._source.title}
                                    </a>
                                </div>
                                <div
                                    className="hidden"
                                    dangerouslySetInnerHTML={{
                                    __html: node._source.body,
                                    }}
                                />
                                </div>
                            </div>
                            </div>
                        </div>
                        </>
                    );
                    })
                : ""}
                {search_results.people.length > 0 ? (
                <div
                    className="flex w-full"
                    style={{
                    display:
                        search?.filter?.name !== "All" ||
                        search_results.people.length < 0
                        ? "none"
                        : "block",
                    }}
                    dir={locale === "ar" ? "rtl" : "ltr"}
                >
                    <button
                    type="button"
                    onClick={findSpeeches}
                    className="mb-6 py-4 text-blue-100 bg-transparent hover:bg-transparent font-medium rounded-lg text-sm pr-5 text-left inline-flex items-start dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                    >
                    {t("More Speeches")}
                    <svg
                        className="w-5 h-5 ml-2 -mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                        fillRule="evenodd"
                        d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                        ></path>
                    </svg>
                    </button>
                </div>
                ) : (
                ""
                )}
            </div>
            <div className="flex flex-row flex-wrap mb-6">
                {search_results.resources.length > 0 &&
                search.keywords.length > 0 ? (
                <div
                    style={{
                    display:
                        search?.filter?.name !== "All" ||
                        search_results.people.length > 0
                        ? "none"
                        : "block",
                    }}
                    className="flex w-full"
                >
                    <h1 className="font-semibold uppercase text-sm">
                    {t("Publications")}
                    </h1>
                </div>
                ) : (
                ""
                )}

                {search_results.resources.length > 0 && search.keywords.length > 0
                ? search_results.resources.slice(0, 3).map((node: Result) => {
                    return (
                        <>
                        <div
                            key={node._id}
                            style={{
                            display:
                                search?.filter?.name !== "All" ||
                                search_results.people.length > 0
                                ? "none"
                                : "block",
                            }}
                            className={"flex md:flex-col mb-4 pb-0 md:w-1/3"}
                            dir={locale === "ar" ? "rtl" : "ltr"}
                        >
                            <div
                            className={
                                "py-4 pr-6 md:w-100 sm:mb-0 mb-6 text-sm text-grey-200 pb-3"
                            }
                            >
                            <UnepImage
                                imageUrl={`${parseImageURL(node)}`}
                                nodeType={node._source.type}
                                alt={node._source.title}
                                style={{
                                height:
                                    search_results.resources.length > 0
                                    ? "205px"
                                    : "",
                                }}
                            />
                            <div className="my-3 uppercase flex md:flex-row">
                                <div className={"mr-2"}>
                                {new Date(
                                    node._source.publication_date
                                ).toLocaleDateString("en-GB", options)}
                                </div>
                                {parseContentType(node) !== undefined && (
                                <>
                                    <span className={"mr-2"}>|</span>
                                    <div>{parseContentType(node)}</div>
                                </>
                                )}
                            </div>

                            <div className={"flex md:flex-row"}>
                                <div className={"w-100 md:w-full"}>
                                <div
                                    className={
                                    "text-sm md:text-base font-bold leading-snug md:leading-normal pr-0 pb-3 md:pb-0 text-blue-100 hover:text-opacity-75"
                                    }
                                >
                                    <a
                                    href={`https://www.unep.org${node._source.path}`}
                                    >
                                    {node._source.title}
                                    </a>
                                </div>
                                <div
                                    dangerouslySetInnerHTML={{
                                    __html: node._source.synopsis,
                                    }}
                                />
                                </div>
                            </div>
                            </div>
                        </div>
                        </>
                    );
                    })
                : ""}

                {search_results.resources.length > 0 &&
                search.keywords.length > 0 ? (
                <div
                    className="flex w-full"
                    style={{
                    display:
                        search?.filter?.name !== "All" ||
                        search_results.people.length > 0
                        ? "none"
                        : "block",
                    }}
                    dir={locale === "ar" ? "rtl" : "ltr"}
                >
                    <button
                    type="button"
                    onClick={findReports}
                    className="mb-6 py-4 text-blue-100 bg-transparent hover:bg-transparent font-medium rounded-lg text-sm pr-5 text-left inline-flex items-start dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                    >
                    {t("More Reports")}
                    <svg
                        className="w-5 h-5 ml-2 -mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                        fillRule="evenodd"
                        d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                        ></path>
                    </svg>
                    </button>
                </div>
                ) : (
                ""
                )}
            </div>
            </>
        )} */}
    </>
  );
};
