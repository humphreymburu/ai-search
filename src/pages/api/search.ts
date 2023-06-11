import QueryBuilder from "@unep/utils/query-builder";
import type { NextApiRequest, NextApiResponse } from 'next';
import OpensearchClient from "@unep/utils/services/op/Client";
import { cacheResults, getCachedValue, hashQuery } from "@unep/utils/caching/qc";
import { OpensearchQueryBuilder } from "@unep/bundles/search/builder";

export default async function handler(
  req: NextApiRequest,
  res: any, //NextApiResponse<Data>
) {
  console.log(req.body)
  const isCachingEnabled = false; // process.env.NODE_ENV === 'production' || process.env.CACHING_ENABLED

  /**
   * Get keyword
   *
   * Get value
   *
   * Serialize and store in Redis for 30 minutes
   */
  const cacheKey = `search_${hashQuery(req.body)}`;

  // Check if in cache
  // const cachedValue = await getCachedValue(cacheKey);

  // if (isCachingEnabled && cachedValue) {
  //   return JSON.parse(cachedValue);
  // } else {
    // const f = {
    //   index: process.env.OPENSEARCH_SEARCH_INDEX as string,
    //   body: q.buildForSearch(),
    //   search_type: "dfs_query_then_fetch"
    // }

  // @todo would be nice to have a build
  const results = await OpensearchClient().msearch(req.body);

  const re = await OpensearchClient().search() 

  console.log("body", results.body)

  // Cache the results
  if (results && isCachingEnabled) {
    await cacheResults(cacheKey, results)
  }
  //}

  try {
    res.status(200).json({
      results: results.body.responses
    })
  } catch (error) {
    res.status(500).json({
      error: error
    })
  }

  
}
