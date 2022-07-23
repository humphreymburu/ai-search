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

import {RootState} from "@unep/store/Store";
import {SearchSliceState} from "@unep/store/slices/Search/search-slice";



/**
 * Takes in state values and returns a url encoded json object.
 */
function paramUpdater(state: Pick<SearchSliceState, "keywords" | "pagination" | "filter" | "langcode" | "offset">): string{
  console.log(state);
  return JSON.stringify(state);
}

export {paramUpdater}
