import type { StructuredSummary } from "./summary-types";

const summarySections = [
  ["Executive Summary", "executive_summary"],
  ["Insights for Policymakers", "insights_for_policymakers"],
  ["Insights for Businesses", "insights_for_businesses"],
  [
    "Insights for Financial Institutions",
    "insights_for_financial_institutions",
  ],
  ["Insights for Interested People", "insights_for_interested_people"],
] as const;

export default function SummarySections({
  query,
  summary,
}: {
  query: string;
  summary: StructuredSummary;
}) {
  return (
    <section className="mb-8 border-b border-gray-200 pb-6">
      <h2 className="mb-2 text-center text-lg font-bold text-[#005f87]">
        AI Generated Response from Search Results
      </h2>
      <p className="mx-auto mb-5 max-w-3xl text-center text-sm text-gray-600">
        {query}
      </p>
      <div className="space-y-5">
        {summarySections.map(([label, key]) => (
          <div key={key}>
            <h3 className="mb-2 text-base font-bold text-[#007aa3]">{label}</h3>
            <p className="text-sm leading-6 text-gray-800">{summary[key]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
