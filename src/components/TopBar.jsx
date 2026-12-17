import { Moon, Sun, Layers, AlertTriangle, Inbox } from "lucide-react";

const DATASET_MODES = [
  { id: "normal", label: "Normal", count: "50", icon: Layers },
  { id: "empty", label: "Empty", count: "0", icon: Inbox },
  { id: "overloaded", label: "5× Overload", count: "250", icon: AlertTriangle },
];

export default function TopBar({
  today,
  datasetMode,
  onDatasetModeChange,
  theme,
  onToggleTheme,
  totalCount,
  filteredCount,
}) {
  return (
    <header className="border-b border-[#ddd8c8] dark:border-[#2c2923] bg-[#ebe7d9]/70 dark:bg-[#1a1814]/90 backdrop-blur-sm sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-serif-editorial italic text-xl tracking-tight text-[#23211c] dark:text-[#f0ece1]">
                Workspace
              </span>
              <span className="text-[#b3ae9f] dark:text-[#5c574d]">/</span>
              <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#57534a] dark:text-[#b8b1a3]">
                10:00 AM Triage
              </span>
            </div>
            <div className="flex items-center gap-2 mt-0.5 text-xs text-[#57534a] dark:text-[#9c9587]">
              <span className="font-mono-code">Today: {today}</span>
              <span>·</span>
              <span>
                Showing{" "}
                <strong className="font-medium text-[#23211c] dark:text-[#f0ece1]">
                  {filteredCount}
                </strong>{" "}
                of {totalCount} jobs
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#d4ceb9] dark:border-[#332f28] bg-[#f4f1e6] dark:bg-[#23201b] text-[#23211c] dark:text-[#f0ece1] hover:bg-[#e8e3d2] dark:hover:bg-[#2d2922] transition-colors"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2.5 flex-wrap">
          <div
            role="group"
            aria-label="Dataset state"
            className="inline-flex items-center p-1 rounded-lg bg-[#e2ddc9] dark:bg-[#23201b] border border-[#d4ceb9] dark:border-[#332f28]"
          >
            {DATASET_MODES.map((m) => {
              const Icon = m.icon;
              const active = datasetMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onDatasetModeChange(m.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                    active
                      ? "bg-[#f4f1e6] dark:bg-[#353028] text-[#23211c] dark:text-[#f5f2ea] shadow-xs"
                      : "text-[#57534a] dark:text-[#9c9587] hover:text-[#23211c] dark:hover:text-[#f0ece1]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{m.label}</span>
                  <span className="font-mono-code text-[10px] opacity-75">
                    ({m.count})
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#d4ceb9] dark:border-[#332f28] bg-[#f4f1e6] dark:bg-[#23201b] text-xs font-medium text-[#23211c] dark:text-[#f0ece1] hover:bg-[#e8e3d2] dark:hover:bg-[#2d2922] transition-colors"
          >
            {theme === "dark" ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#57534a]" />
                <span>Dark</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
