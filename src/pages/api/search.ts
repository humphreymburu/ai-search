import type { NextApiRequest } from 'next';
import OpensearchClient from "@unep/utils/services/op/Client";
import { cacheResults, hashQuery } from "@unep/utils/caching/qc";

export default async function handler(
  req: NextApiRequest,
  res: any,
) {
  const isCachingEnabled = false; // process.env.NODE_ENV === 'production' || process.env.CACHING_ENABLED

  /**
   * Get keyword
   *
   * Get value
   *
   * Serialize and store in Redis for 30 minutes
   */
  const cacheKey = `search_${hashQuery(req.body)}`;

  // @todo would be nice to have a build
  const results = await OpensearchClient().msearch(req.body);

  // Cache the results
  if (results && isCachingEnabled) {
    await cacheResults(cacheKey, results)
  }
  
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
