// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'
import OpensearchClient from "../../services/op/Client";
import QueryBuilder from "@unep/utils/query-builder";
import EsClient from 'src/services/es/Client';

type Data = {
  name: string
}

type Resources = {
  name: string
}

export default async function handler(
  req: NextApiRequest,
  res: any, //NextApiResponse<Data>
) {
  const q = new QueryBuilder(req.body);


  console.log(process.env.OPENSEARCH_SEARCH_INDEX)

  const results = await OpensearchClient().search({    
    index: process.env.OPENSEARCH_SEARCH_INDEX as string,
    body: q.build(),
  });

  const searchResults = await OpensearchClient().search({
    index: process.env.OPENSEARCH_SEARCH_INDEX as string,
    body: q.buildForSearch(),
  });

  const resultsResources = await OpensearchClient().search({
    index: process.env.OPENSEARCH_SEARCH_INDEX_RESOURCES as string,
    body: q.build(),
  });

  const searchResources = await OpensearchClient().search({
    index: process.env.OPENSEARCH_SEARCH_INDEX_RESOURCES as string,
    body: q.buildForSearch(),
  });

  // console.log(JSON.stringify(searchResults.body))
  res.status(200).json({
    aggResults: results.body,
    searchResults: searchResults.body,
    aggResources: resultsResources.body,
    searchResources: searchResources.body
  })
}
