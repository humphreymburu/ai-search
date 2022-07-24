// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import QueryBuilder from "@unep/utils/query-builder";
import type { NextApiRequest, NextApiResponse } from 'next';
import EsClient from 'src/services/es/Client';
import OpensearchClient from "../../services/op/Client";

export default async function handler(
  req: NextApiRequest,
  res: any, //NextApiResponse<Data>
) {
  const q = new QueryBuilder(req.body);

  /**
   * Get keyword
   *
   * Get value
   *
   * Serialize and store in Redis for 30 minutes
   *
   * Inger in Kenya
   */

  const searchResults = await OpensearchClient().search({
    index: process.env.OPENSEARCH_SEARCH_INDEX as string,
    body: q.buildForSearch(),
  });

  const searchResources = await OpensearchClient().search({
    index: process.env.OPENSEARCH_SEARCH_INDEX_RESOURCES as string,
    body: q.buildForSearch(),
  });

  const searchForPeople = await OpensearchClient().search({
    index: 'persons',
    body: q.searchForPeople(),
    search_type: "dfs_query_then_fetch"
  });

  res.status(200).json({
    searchResults: searchResults.body,
    searchResources: searchResources.body,
    people: searchForPeople.body
  })
}
