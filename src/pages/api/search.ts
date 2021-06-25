// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'
import EsClient from "../../services/es/Client";

type Data = {
  name: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  console.log(EsClient);

  let body = {
    size: 0,
    aggs: {
      language: {
        "terms": {
          "field": "langcode.keyword",
        }
      },
    }
  }

  const results = await EsClient().search({
    index: process.env.ELASTIC_SEARCH_INDEX as string,
    body
  });

  console.log(JSON.stringify(results))

  res.status(200).json({ name: 'John Doe' })
}
