import QueryBuilder from "@unep/utils/query-builder";
import type { NextApiRequest, NextApiResponse } from 'next';
import OpensearchClient from "@unep/utils/services/op/Client";
import { cacheResults, getCachedValue, hashQuery } from "@unep/utils/caching/qc";

export default async function handler(
  req: NextApiRequest,
  res: any, //NextApiResponse<Data>
) {
  const q = new QueryBuilder(req.body);

  const isCachingEnabled = false; // process.env.NODE_ENV === 'production' || process.env.CACHING_ENABLED

  /**
   * Get keyword
   *
   * Get value
   *
   * Serialize and store in Redis for 30 minutes
   */
  const cacheKey = `search_${hashQuery(req.body)}`;

  console.log(JSON.stringify(q.buildForSearch()))

  // Check if in cache
  // const cachedValue = await getCachedValue(cacheKey);

  // if (isCachingEnabled && cachedValue) {
  //   return JSON.parse(cachedValue);
  // } else {
    const f = {
      index: process.env.OPENSEARCH_SEARCH_INDEX as string,
      body: q.buildForSearch(),
      search_type: "dfs_query_then_fetch"
    }

  const results = await OpensearchClient().msearch(
    {
      // index: process.env.OPENSEARCH_SEARCH_INDEX as string,
      body: [
        { index: process.env.OPENSEARCH_SEARCH_INDEX as string },
        { "query": { "match_all": {} }, "from": 0, "size": 10},
      ],
    }
  );

  console.log(results.body)

  // Cache the results
  if (results && isCachingEnabled) {
    await cacheResults(cacheKey, results)
  }
  //}


  

  res.status(200).json({
    results: results.body
  })
}
