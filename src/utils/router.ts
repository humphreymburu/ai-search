/**
 * This is a utility for updating the browser parameters.
 *
 * We take the value in the current state and apply a few filters of our own and
 * some url encoding.
 *
 * The browser parameters match exaxtly what we have on redux and in a way we can do way with
 * redux in the app. Just to avoid rerendering for now.
 *
 * @todo really think about how to keep the browser parameters and redux matched.
 */
import { SearchSliceState } from "@unep/store/slices/Search/search-slice";

/**
 * Takes in state values and returns a url encoded json object.
 *
 * {
 *     keywords: "",
 *     offset: 2,
 *
 * }
 */
function paramUpdater(
  state: Pick<SearchSliceState, "keywords" | "filter" | "langcode" | "offset">
): string {
  return JSON.stringify(state);
}

function splitFacets(originalObject, facet) {
  const facetValue = originalObject[facet];

  const splitFacetValue = facetValue.split(":");

  return splitFacetValue.length > 1 ? splitFacetValue : null;
}

const urlToSearchTerms = (asPath) => {
  const updatedParams = {
    keywords: "",
    langcode: "en",
  };

  // Decode
  const decodedUrl = decodeURIComponent(asPath);

  // Check if decoded url has ?
  if (decodedUrl.includes("?")) {
    // Parse the querystring
    const splitStr = decodedUrl.split("?");

    const queries = splitStr[1];

    const queriesToArray = queries.split("&");

    const obj = {};

    queriesToArray.forEach((q) => {
      const splitItem = q.split("=");

      obj[splitItem[0]] = splitItem[1];
    });

    for (const prop in obj) {
      switch (prop) {
        case "title":
          updatedParams["keywords"] = obj["title"];
          break;
        case "tag":
          updatedParams["tag"] = [parseInt(obj["tag"], 10)];
          break;
        case "keywords":
          // obj['keywords'].includes("+") ? updatedParams['keywords'] = obj['keywords'].split("+").join(" ") : obj['keywords']
          updatedParams["keywords"] = obj["keywords"].includes("+")
            ? obj["keywords"].split("+").join(" ")
            : obj["keywords"];
          break;
        // case 'type':
        //       updatedParams['resource_type'] = [parseInt(obj['type'], 10)],
        //       updatedParams['story_type'] = [parseInt(obj['type'], 10)]
        //   break;
        case "topic":
          if (obj["topic"] !== "All") {
            updatedParams["topic"] = [parseInt(obj["topic"], 10)];
          }
          break;
        case "f[0]":
          const f0 = splitFacets(obj, "f[0]");

          if (f0) {
            if (f0[0] === "topic") {
              if (f0[1] !== "All") {
                const parsedTopic = f0[1].split(",");

                const reformattedTopics = parsedTopic.map((topic) =>
                  parseInt(topic.trim(), 10)
                );

                updatedParams["topic"] = reformattedTopics;
              }
            }

            if (f0[0] === "region") {
              updatedParams["region"] = [parseInt(f0[1], 10)];
            }

            if (f0[0] === "type") {
              updatedParams["resource_type"] = [parseInt(f0[1], 10)];
            }

            if (f0[0] === "category" && "f[1]" in obj) {
              const f1 = splitFacets(obj, "f[1]");

              if (f1[0] === "type") {
                if (parseInt(f1[1], 10) === 52) {
                  // Hack for press releases
                  updatedParams["type"] = "press_release";
                } else {
                  updatedParams["story_type"] = [parseInt(f1[1], 10)];
                }
              }
            }
          }

          // updatedParams['topic'] = [parseInt(obj['topic'], 10)]
          break;
        case "region":
          if (obj["region"] !== "All" && !("f[0]" in obj)) {
            updatedParams["region"] = [parseInt(obj["region"], 10)];
          }
          break;
      }
    }
  }

  if ("tag" in updatedParams && "resource_type" in updatedParams) {
    // @ts-ignore
    delete updatedParams.tag;
  }

  return updatedParams;
};

const isLegacyUrl = (params) => {
  if ("q" in params) {
    const parsedURL = () => {
      try {
        JSON.parse(params.q);

        // @todo Humphrey to write regex
        //return params.q.includes("{","}");
        return false;
      } catch (e) {
        return true;
      }
    };

    return parsedURL();
  }

  return true;
};

export { paramUpdater, urlToSearchTerms, isLegacyUrl };
