// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import QueryBuilder from "@unep/utils/query-builder";
import type { NextApiRequest, NextApiResponse } from 'next';
import EsClient from 'src/services/es/Client';
import OpensearchClient from "../../services/op/Client";
import {cacheResults, getCachedValue, hashQuery} from "@unep/utils/caching/qc";

export default async function handler(
  req: NextApiRequest,
  res: any, //NextApiResponse<Data>
) {
  const q = new QueryBuilder(req.body);

  // @todo hook this up with redis

  /**
   * Get keyword
   *
   * Get value
   *
   * Serialize and store in Redis for 30 minutes
   *
   * Inger in Kenya
   */

  const searchResults = async () => {
    const cacheKey = `$search_${hashQuery(req.body)}`;

    // Check if in cache
    const cachedValue = await getCachedValue(cacheKey);

    if (cachedValue) {
      return JSON.parse(cachedValue);
    } else {
      const results = await OpensearchClient().search({
        index: process.env.OPENSEARCH_SEARCH_INDEX as string,
        body: q.buildForSearch(),
        search_type: "dfs_query_then_fetch"
      });

      // Cache the results
      if (results) {
        console.log('attempt')
        await cacheResults(cacheKey, results)
        // console.log(results)
      }

      return results;
    }
  }

  const searchResources = await OpensearchClient().search({
    index: process.env.OPENSEARCH_SEARCH_INDEX_RESOURCES as string,
    body: q.searchReports(),
    search_type: "dfs_query_then_fetch"
  });

  const searchForPeople = await OpensearchClient().search({
    index: 'persons',
    body: q.searchForPeople(),
    search_type: "dfs_query_then_fetch"
  });


  const searchSpeeches = await OpensearchClient().search({
    index: process.env.OPENSEARCH_SEARCH_INDEX as string,
    body: q.searchSpeeches()
  });

  const r = await searchResults();

  res.status(200).json({
    searchResults: r.body,
    searchResources: searchResources.body,
    people: searchForPeople.body,
    speeches: searchSpeeches.body
  })
}
