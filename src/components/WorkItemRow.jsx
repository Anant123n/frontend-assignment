import { ChevronRight } from "lucide-react";
import {
  formatRelativeDue,
  PRIORITY_LABELS,
  STATUS_LABELS,
} from "../utils/workData";

const STATUS_STYLES = {
  blocked:
    "bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70",
  client_review:
    "bg-violet-100 text-violet-900 border-violet-300 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800/70",
  in_progress:
    "bg-sky-100 text-sky-900 border-sky-300 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/70",
  todo: "bg-[#ebe7d9] text-[#57534a] border-[#d4ceb9] dark:bg-[#2a2721] dark:text-[#b8b1a3] dark:border-[#3d382f]",
  done: "bg-emerald-100/70 text-emerald-900 border-emerald-300/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/50",
};

const PRIORITY_STYLES = {
  urgent:
    "text-red-700 bg-red-100 dark:text-red-300 dark:bg-red-950/70 font-semibold",
  high: "text-amber-800 bg-amber-100/80 dark:text-amber-300 dark:bg-amber-950/50 font-medium",
  normal: "text-[#57534a] dark:text-[#9c9587]",
  low: "text-[#8f8a7d] dark:text-[#736d62]",
};

export default function WorkItemRow({ item, today, peopleMap, onSelect }) {
  const due = formatRelativeDue(item, today);
  const done = item.status === "done";

  const leftBar =
    due.tone === "overdue"
      ? "border-l-4 border-l-red-500 dark:border-l-red-400"
      : item.status === "blocked"
      ? "border-l-4 border-l-amber-500 dark:border-l-amber-400"
      : due.tone === "today"
      ? "border-l-4 border-l-sky-500 dark:border-l-sky-400"
      : "border-l-4 border-l-transparent";

  const dueColor =
    due.tone === "overdue"
      ? "text-red-700 dark:text-red-400 font-semibold"
      : due.tone === "today"
      ? "text-sky-700 dark:text-sky-400 font-semibold"
      : due.tone === "soon"
      ? "text-amber-700 dark:text-amber-400 font-medium"
      : "text-[#57534a] dark:text-[#9c9587]";

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className={`w-full text-left group rounded-lg border border-[#ddd8c8] dark:border-[#2c2923] bg-[#faf8f2] dark:bg-[#1c1a16] hover:bg-[#f1ede0] dark:hover:bg-[#24211b] transition-colors px-3.5 py-3 ${leftBar} ${
        done ? "opacity-65 hover:opacity-90" : ""
      }`}
    >
      {/* Desktop & Tablet Layout */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 md:gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2 md:block">
            <h3
              className={`text-sm font-medium leading-snug text-[#23211c] dark:text-[#f0ece1] ${
                done ? "line-through text-[#8f8a7d] dark:text-[#736d62]" : ""
              }`}
            >
              {item.title}
            </h3>
            <span className={`md:hidden shrink-0 text-xs font-mono-code ${dueColor}`}>
              {due.label}
            </span>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#57534a] dark:text-[#9c9587]">
            <span className="font-medium text-[#23211c]/80 dark:text-[#dcd6c8]">
              {item.client}
            </span>
            <span className="text-[#b3ae9f] dark:text-[#5c574d]">·</span>
            <span>{item.brand}</span>
            <span className="hidden sm:inline text-[#b3ae9f] dark:text-[#5c574d]">·</span>
            <span className="hidden sm:inline text-[#8f8a7d] dark:text-[#7d7669]">
              {item.type}
            </span>
          </div>
        </div>

        {/* Right-side triage metadata */}
        <div className="flex flex-wrap items-center justify-between md:justify-end gap-2 sm:gap-3 shrink-0">
          <div className="flex items-center gap-1.5">
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-medium ${
                STATUS_STYLES[item.status]
              }`}
            >
              {STATUS_LABELS[item.status]}
            </span>

            {(item.priority === "urgent" || item.priority === "high") && (
              <span
                className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider ${
                  PRIORITY_STYLES[item.priority]
                }`}
              >
                {PRIORITY_LABELS[item.priority]}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex -space-x-1">
              {item.owners.map((initials) => {
                const person = peopleMap[initials];
                return (
                  <span
                    key={initials}
                    title={person ? `${person.name} · ${person.role}` : initials}
                    className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#e4decb] dark:bg-[#2f2b24] border border-[#faf8f2] dark:border-[#1c1a16] font-mono-code text-[10px] font-medium text-[#23211c] dark:text-[#f0ece1]"
                  >
                    {initials}
                  </span>
                );
              })}
            </div>

            <span
              className={`hidden md:inline-block w-24 text-right text-xs font-mono-code ${dueColor}`}
            >
              {due.label}
            </span>

            <ChevronRight className="w-4 h-4 text-[#b3ae9f] dark:text-[#5c574d] group-hover:text-[#23211c] dark:group-hover:text-[#f0ece1] transition-colors hidden sm:block" />
          </div>
        </div>
      </div>
    </button>
  );
}
