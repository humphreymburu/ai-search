// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'
import EsClient from "../../services/es/Client";
import QueryBuilder from "@unep/utils/query-builder";

type Data = {
  name: string
}

export default async function handler(
  req: NextApiRequest,
  res: any, //NextApiResponse<Data>
) {
  const q = new QueryBuilder(req.body);

  console.log(JSON.stringify(q.build()));

  const results = await EsClient().search({
    index: process.env.ELASTIC_SEARCH_INDEX as string,
    body: q.build(),
  });

  console.log(JSON.stringify(q.buildForSearch()))
  const searchResults = await EsClient().search({
    index: process.env.ELASTIC_SEARCH_INDEX as string,
    body: q.buildForSearch(),
  });

  // console.log(JSON.stringify(searchResults.body))
  res.status(200).json({
    aggResults: results.body,
    searchResults: searchResults.body
  })
}
