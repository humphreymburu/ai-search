// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import QueryBuilder from "@unep/utils/query-builder-beta";
import type { NextApiRequest, NextApiResponse } from 'next';
import OpensearchClient from "../../services/op/Client";
import {cacheResults, getCachedValue, hashQuery} from "@unep/utils/caching/qc";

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

  const searchResultsBeta = async () => {
    const cacheKey = `search_${hashQuery(req.body)}`;

    // Check if in cache
    // const cachedValue = await getCachedValue(cacheKey);

    // if (isCachingEnabled && cachedValue) {
    //   return JSON.parse(cachedValue);
    // } else {
      const resultsBeta = await OpensearchClient().search({
        index: process.env.OPENSEARCH_SEARCH_INDEX_BETA as string,
        body: q.buildForSearch(),
        search_type: "dfs_query_then_fetch"
      });

      // Cache the results
      if (resultsBeta && isCachingEnabled) {
        await cacheResults(cacheKey, resultsBeta)
      }
      
      return resultsBeta;
    //}
  }

  const searchForPeople = async () => {
    const cacheKey = `people_${hashQuery(req.body)}`;

    // const cachedValue = await getCachedValue(cacheKey);

    // if (isCachingEnabled && cachedValue) {
    //   return JSON.parse(cachedValue);
    // } else{
    const results = await OpensearchClient().search({
      index: process.env.OPENSEARCH_SEARCH_INDEX_BETA as string,
      body: q.searchForPeople(),
      search_type: "dfs_query_then_fetch"
    });

    if (results && isCachingEnabled) {
      await cacheResults(cacheKey, results)
    }

    return results;
    //}
  }

  const searchSpeeches = async () => {
    const cacheKey = `speeches_${hashQuery(req.body)}`;

    // const cachedValue = await getCachedValue(cacheKey);

    // if (isCachingEnabled && cachedValue) {
    //   return JSON.parse(cachedValue);
    // } else {
    const results = await OpensearchClient().search({
      index: process.env.OPENSEARCH_SEARCH_INDEX_BETA as string,
      body: q.searchSpeeches()
    });

    if (results && isCachingEnabled) {
      await cacheResults(cacheKey, results)
    }

    return results;
    //}
  }

  const searchResources = async () => {
    const cacheKey = `resources_${hashQuery(req.body)}`;

    // const cachedValue = await getCachedValue(cacheKey);

    // if (isCachingEnabled && cachedValue) {
    //   return JSON.parse(cachedValue);
    // } else {
    const results = await OpensearchClient().search({
      index: process.env.OPENSEARCH_SEARCH_INDEX_BETA as string,
      body: q.searchReports(),
      search_type: "dfs_query_then_fetch"
    });

    if (results && isCachingEnabled) {
      await cacheResults(cacheKey, results)
    }

    return results;
    //}
  }

  const search = await searchResultsBeta();
  const people = await searchForPeople();
  const speeches = await searchSpeeches();
  const resources = await searchResources();


  res.status(200).json({
    searchResults: search.body,
    people: people.body,
    speeches: speeches.body,
    resources: resources.body
  })

}
