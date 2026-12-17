import { Inbox, RotateCcw } from "lucide-react";

export default function EmptyState({
  isDatasetEmpty,
  onRestoreNormal,
  onResetFilters,
}) {
  return (
    <div className="rounded-xl border border-dashed border-[#d4ceb9] dark:border-[#332f28] bg-[#faf8f2]/70 dark:bg-[#1c1a16]/60 py-14 px-6 text-center">
      <div className="mx-auto w-11 h-11 rounded-full bg-[#ebe7d9] dark:bg-[#2a2721] flex items-center justify-center text-[#57534a] dark:text-[#b8b1a3]">
        <Inbox className="w-5 h-5" />
      </div>
      <h3 className="mt-4 font-serif-editorial text-2xl text-[#23211c] dark:text-[#f0ece1]">
        {isDatasetEmpty ? "No work items in the studio" : "No matching jobs"}
      </h3>
      <p className="mt-1.5 max-w-md mx-auto text-sm text-[#57534a] dark:text-[#9c9587]">
        {isDatasetEmpty
          ? "This is the empty state (0 items). Everything is cleared out—nothing is overdue, blocked, or scheduled."
          : "None of the current jobs match your active search or filters."}
      </p>
      <div className="mt-5">
        {isDatasetEmpty ? (
          <button
            type="button"
            onClick={onRestoreNormal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#23211c] text-[#f4f1e6] dark:bg-[#f0ece1] dark:text-[#141310] text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Load Normal Data (50)</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#b8742f] text-white text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Clear all filters</span>
          </button>
        )}
      </div>
    </div>
  );
}
