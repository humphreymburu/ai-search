import { omit } from "lodash";
import { FileText, MessageSquareText } from "lucide-react";
import { convertFilterObjectToUrl } from "@unep/bundles/search/filters/utils";

const options = [
  { key: "summary", label: "Summarize Results", icon: FileText },
  { key: "chat", label: "Ask AI", icon: MessageSquareText },
];

export default function SearchModeOptions({ filterObject, router }) {
  const currentMode = filterObject.ai ? "chat" : filterObject.mode || "keyword";

  const setMode = (mode: string) => {
    const next =
      currentMode === mode
        ? omit(filterObject, ["mode", "ai"])
        : { ...omit(filterObject, ["ai"]), mode };

    router.push(
      `/resources/filter/${convertFilterObjectToUrl(next).join("/")}`,
      null,
      { shallow: true }
    );
  };

  return (
    <div className="mb-4 flex items-center gap-3 border-b border-gray-100 pb-4">
      <span className="shrink-0 text-xs font-semibold uppercase tracking-wide text-gray-400">
        Mode
      </span>
      <div
        className="flex overflow-hidden rounded-full border border-gray-200 bg-gray-50"
        role="group"
        aria-label="Search mode"
      >
        {options.map(({ key, label, icon: Icon }) => {
          const active = currentMode === key;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={active}
              onClick={() => setMode(key)}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold transition ${
                active
                  ? "bg-unep-blue text-white"
                  : "text-gray-600 hover:bg-[#e6f7fd] hover:text-[#007aa3]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
