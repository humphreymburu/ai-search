import { Clock3, Database, Network, SearchCheck } from "lucide-react";
import type { SummaryStats } from "./summary-types";

function StatCard({ icon: Icon, value, label }) {
  return (
    <div className="flex min-h-[88px] flex-col items-center justify-center border border-[#b3e5f7] bg-[#e6f7fd] px-3 py-4 text-center">
      <Icon className="mb-2 h-5 w-5 text-unep-blue" aria-hidden="true" />
      <div className="text-xl font-bold text-[#005f87]">{value}</div>
      <div className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-gray-600">
        {label}
      </div>
    </div>
  );
}

export default function SummaryStatsCards({ stats }: { stats: SummaryStats }) {
  return (
    <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">
      <StatCard
        icon={SearchCheck}
        value={stats.results_found}
        label="Results found"
      />
      <StatCard
        icon={Database}
        value={stats.resources_scanned.toLocaleString()}
        label="Resources scanned"
      />
      <StatCard
        icon={Network}
        value={stats.relevant_knowledge_hubs}
        label="Knowledge hubs"
      />
      <StatCard
        icon={Clock3}
        value={stats.search_time_seconds}
        label="Search time"
      />
    </div>
  );
}
