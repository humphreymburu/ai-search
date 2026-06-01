import type { NextApiRequest } from "next";
import { cacheResults, hashQuery } from "@unep/utils/caching/qc";
import OpensearchClient from "@unep/utils/services/op/Client";

export default async function handler(req: NextApiRequest, res: any) {
  const isCachingEnabled = false; // process.env.NODE_ENV === 'production' || process.env.CACHING_ENABLED

  /**
   * Get keyword
   *
   * Get value
   *
   * Serialize and store in Redis for 30 minutes
   */
  if (!Array.isArray(req.body?.body) || req.body.body.length === 0) {
    return res.status(400).json({ error: "Invalid or empty search query" });
  }

  const cacheKey = `search_${hashQuery(req.body)}`;

  const results = await OpensearchClient().msearch(req.body);

  // Cache the results
  if (results && isCachingEnabled) {
    await cacheResults(cacheKey, results);
  }

  try {
    res.status(200).json({
      results: results.body.responses,
    });
  } catch (error) {
    res.status(500).json({
      error: error,
    });
  }
}
