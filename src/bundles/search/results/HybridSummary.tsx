import type { SummaryResponse } from "./summary-types";
import SummaryResultsList from "./SummaryResultsList";
import SummarySections from "./SummarySections";
import SummaryStatsCards from "./SummaryStatsCards";

export default function HybridSummary({
  data,
  error,
  isLoading,
}: {
  data: SummaryResponse | null;
  error: string;
  isLoading: boolean;
}) {
  return (
    <div className="summary-results">
      {!isLoading && !error && !data && (
        <p className="py-4 text-sm text-gray-400">
          Enter a query above and press the search button to generate a summary.
        </p>
      )}

      {isLoading && (
        <div className="space-y-4">
          <div className="h-20 animate-pulse bg-green-50" />
          <div className="h-44 animate-pulse bg-gray-100" />
          <div className="h-32 animate-pulse bg-gray-100" />
        </div>
      )}

      {error && (
        <div className="border border-red-200 bg-red-50 p-5 text-sm text-red-800">
          {error}
        </div>
      )}

      {!isLoading && data && (
        <>
          <SummaryStatsCards stats={data.stats} />
          <SummarySections query={data.query} summary={data.summary} />
          <SummaryResultsList documents={data.documents} />
        </>
      )}
    </div>
  );
}
