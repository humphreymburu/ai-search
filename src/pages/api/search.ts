// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import QueryBuilder from "@unep/utils/query-builder";
import type { NextApiRequest, NextApiResponse } from 'next';
import OpensearchClient from "../../services/op/Client";
import {cacheResults, getCachedValue, hashQuery} from "@unep/utils/caching/qc";

export default async function handler(
  req: NextApiRequest,
  res: any, //NextApiResponse<Data>
) {
  const q = new QueryBuilder(req.body);

  const isCachingEnabled = false; // process.env.NODE_ENV === 'production' || process.env.CACHING_ENABLED

  console.log(process.env.OPENSEARCH_SERVICE_URL)
  console.log(process.env.OPENSEARCH_PASSWORD)

  /**
   * Get keyword
   *
   * Get value
   *
   * Serialize and store in Redis for 30 minutes
   */

  const searchResults = async () => {
    const cacheKey = `search_${hashQuery(req.body)}`;

    // Check if in cache
    // const cachedValue = await getCachedValue(cacheKey);

    // if (isCachingEnabled && cachedValue) {
    //   return JSON.parse(cachedValue);
    // } else {
      const results = await OpensearchClient().search({
        index: process.env.OPENSEARCH_SEARCH_INDEX as string,
        body: q.buildForSearch(),
        search_type: "dfs_query_then_fetch"
      });

      // Cache the results
      if (results && isCachingEnabled) {
        await cacheResults(cacheKey, results)
      }
      
      console.log(results.body);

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
        index: process.env.OPENSEARCH_SEARCH_INDEX_RESOURCES as string,
        body: q.searchReports(),
        search_type: "dfs_query_then_fetch"
      });

      if (results && isCachingEnabled) {
        await cacheResults(cacheKey, results)
      }

      return results;
    //}
  }

  const searchForPeople = async () => {
    const cacheKey = `people_${hashQuery(req.body)}`;

    // const cachedValue = await getCachedValue(cacheKey);

    // if (isCachingEnabled && cachedValue) {
    //   return JSON.parse(cachedValue);
    // } else{
      const results = await OpensearchClient().search({
        index: 'persons',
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
        index: process.env.OPENSEARCH_SEARCH_INDEX as string,
        body: q.searchSpeeches()
      });

      if (results && isCachingEnabled) {
        await cacheResults(cacheKey, results)
      }

      return results;
    //}
  }


  const search = await searchResults();
  const resources = await searchResources();
  const people = await searchForPeople();
  const speeches = await searchSpeeches();

  res.status(200).json({
    searchResults: search.body,
    searchResources: resources.body,
    people: people.body,
    speeches: speeches.body,
  })

  console.log(res);
}
