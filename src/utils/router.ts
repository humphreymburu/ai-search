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
import {SearchSliceState} from "@unep/store/slices/Search/search-slice";



/**
 * Takes in state values and returns a url encoded json object.
 */
function paramUpdater(state: Pick<SearchSliceState, "keywords" | "filter" | "langcode" | "offset">): string{
  return JSON.stringify(state);
}

const urlToSearchTerms = (asPath) => {
  const updatedParams = {
    keywords: ""
  }

  // Decode
  const decodedUrl = decodeURIComponent(asPath)

  // Check if decoded url has ?
  if (decodedUrl.includes('?')) {
    // Parse the querystring
    const splitStr = decodedUrl.split('?')

    const queries = splitStr[1]

    const queriesToArray = queries.split('&')

    const obj  = {}

    queriesToArray.forEach((q) => {
      const splitItem = q.split('=');

      obj[splitItem[0]] = splitItem[1]
    })

    for (const prop in obj) {
      switch (prop) {
        case 'title':
            updatedParams['keywords'] = obj['title']
          break;
        case 'tag':
            updatedParams['tag'] = [parseInt(obj['tag'], 10)]
          break;
        case 'keywords':
            updatedParams['keywords'] = obj['keywords']
          break;
        case 'type':
              updatedParams['resource_type'] = [parseInt(obj['type'], 10)],
              updatedParams['story_type'] = [parseInt(obj['type'], 10)]
          break;
        case 'topic':
            updatedParams['topic'] = [parseInt(obj['topic'], 10)]
          break;
        case 'f[0]':
          const facetValue = obj['f[0]']

            const splitFacetValue = facetValue.split(":");

            if (splitFacetValue.length > 1) {
              if (splitFacetValue[0] === 'topic') {
                updatedParams['topic'] = [parseInt(splitFacetValue[1], 10)]
              }

              if (splitFacetValue[0] === 'region') {
                updatedParams['region'] = [parseInt(splitFacetValue[1], 10)]
              }
            }
          // updatedParams['topic'] = [parseInt(obj['topic'], 10)]
          break;
        case 'region':
            if (obj['region'] !== 'All') {
              updatedParams['region'] = [parseInt(obj['region'], 10)]
            }
          break;
      }
    }
  }

  console.log(updatedParams)

  return updatedParams;
}

export {paramUpdater,urlToSearchTerms}
