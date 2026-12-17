import { Search, X, RotateCcw } from "lucide-react";
import { PRIORITY_LABELS, STATUS_LABELS, STATUS_OPTIONS } from "../utils/workData";

export default function FilterBar({
  search,
  onSearchChange,
  selectedOwner,
  onOwnerChange,
  selectedClient,
  onClientChange,
  selectedStatus,
  onStatusChange,
  selectedPriority,
  onPriorityChange,
  selectedType,
  onTypeChange,
  sortBy,
  onSortChange,
  people,
  clientStats,
  ownerStats,
  typeOptions,
  hasActiveFilters,
  onResetFilters,
}) {
  return (
    <section
      aria-label="Filters"
      className="rounded-xl border border-[#ddd8c8] dark:border-[#2c2923] bg-[#faf8f2] dark:bg-[#1c1a16] p-3.5 sm:p-4 space-y-3"
    >
      {/* Row 1: Search + Dropdowns */}
      <div className="flex flex-col lg:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#8f8a7d] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search job, client, brand, ID (e.g. WRD-104), or owner..."
            className="w-full pl-9 pr-8 py-2 rounded-lg border border-[#d4ceb9] dark:border-[#332f28] bg-[#f4f1e6] dark:bg-[#141310] text-sm text-[#23211c] dark:text-[#f0ece1] placeholder-[#8f8a7d] focus:outline-none focus:ring-2 focus:ring-[#b8742f]/50"
          />
          {search && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8f8a7d] hover:text-[#23211c] dark:hover:text-[#f0ece1]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <select
            aria-label="Filter by status"
            value={selectedStatus}
            onChange={(e) => onStatusChange(e.target.value)}
            className="px-2.5 py-2 rounded-lg border border-[#d4ceb9] dark:border-[#332f28] bg-[#f4f1e6] dark:bg-[#141310] text-xs font-medium text-[#23211c] dark:text-[#f0ece1] focus:outline-none focus:ring-2 focus:ring-[#b8742f]/50"
          >
            <option value="all">All statuses</option>
            {STATUS_OPTIONS.map((st) => (
              <option key={st} value={st}>
                {STATUS_LABELS[st]}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by priority"
            value={selectedPriority}
            onChange={(e) => onPriorityChange(e.target.value)}
            className="px-2.5 py-2 rounded-lg border border-[#d4ceb9] dark:border-[#332f28] bg-[#f4f1e6] dark:bg-[#141310] text-xs font-medium text-[#23211c] dark:text-[#f0ece1] focus:outline-none focus:ring-2 focus:ring-[#b8742f]/50"
          >
            <option value="all">All priorities</option>
            {Object.entries(PRIORITY_LABELS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by deliverable type"
            value={selectedType}
            onChange={(e) => onTypeChange(e.target.value)}
            className="px-2.5 py-2 rounded-lg border border-[#d4ceb9] dark:border-[#332f28] bg-[#f4f1e6] dark:bg-[#141310] text-xs font-medium text-[#23211c] dark:text-[#f0ece1] focus:outline-none focus:ring-2 focus:ring-[#b8742f]/50"
          >
            <option value="all">All types</option>
            {typeOptions.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <select
            aria-label="Sort jobs"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="px-2.5 py-2 rounded-lg border border-[#d4ceb9] dark:border-[#332f28] bg-[#f4f1e6] dark:bg-[#141310] text-xs font-medium text-[#23211c] dark:text-[#f0ece1] focus:outline-none focus:ring-2 focus:ring-[#b8742f]/50"
          >
            <option value="urgency">Sort: 10 AM Triage</option>
            <option value="due">Sort: Due date</option>
            <option value="priority">Sort: Priority</option>
            <option value="client">Sort: Client</option>
          </select>
        </div>
      </div>

      {/* Row 2: Quick Owner Filter (Who's doing what?) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8f8a7d] shrink-0">
          Owner
        </span>
        <button
          type="button"
          onClick={() => onOwnerChange("all")}
          className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
            selectedOwner === "all"
              ? "bg-[#23211c] text-[#f4f1e6] dark:bg-[#f0ece1] dark:text-[#141310]"
              : "bg-[#ebe7d9] dark:bg-[#26231d] text-[#57534a] dark:text-[#b8b1a3] hover:bg-[#dfd9c6] dark:hover:bg-[#312d25]"
          }`}
        >
          Everyone
        </button>
        {people.map((person) => {
          const active = selectedOwner === person.initials;
          const count = ownerStats[person.initials] || 0;
          const firstName = person.name.split(" ")[0];
          return (
            <button
              key={person.initials}
              type="button"
              onClick={() => onOwnerChange(active ? "all" : person.initials)}
              title={`${person.name} (${person.role})`}
              className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                active
                  ? "bg-[#b8742f] text-white"
                  : "bg-[#ebe7d9] dark:bg-[#26231d] text-[#57534a] dark:text-[#b8b1a3] hover:bg-[#dfd9c6] dark:hover:bg-[#312d25]"
              }`}
            >
              <span className="font-mono-code text-[10px] opacity-80">
                {person.initials}
              </span>
              <span>{firstName}</span>
              <span className="text-[10px] opacity-70">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Row 3: Quick Client Filter + Reset */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#ebe7d9] dark:border-[#26231d]">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8f8a7d] shrink-0">
            Client
          </span>
          <button
            type="button"
            onClick={() => onClientChange("all")}
            className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
              selectedClient === "all"
                ? "bg-[#23211c] text-[#f4f1e6] dark:bg-[#f0ece1] dark:text-[#141310]"
                : "bg-[#ebe7d9] dark:bg-[#26231d] text-[#57534a] dark:text-[#b8b1a3] hover:bg-[#dfd9c6] dark:hover:bg-[#312d25]"
            }`}
          >
            All clients
          </button>
          {clientStats.map((c) => {
            const active = selectedClient === c.name;
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => onClientChange(active ? "all" : c.name)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#23211c] text-[#f4f1e6] dark:bg-[#f0ece1] dark:text-[#141310]"
                    : "bg-[#ebe7d9] dark:bg-[#26231d] text-[#57534a] dark:text-[#b8b1a3] hover:bg-[#dfd9c6] dark:hover:bg-[#312d25]"
                }`}
              >
                {c.hasAttention && (
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-red-500"
                    title="Has overdue or blocked items"
                  />
                )}
                <span>{c.name}</span>
                <span className="text-[10px] opacity-70">({c.activeCount})</span>
              </button>
            );
          })}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium text-[#b8742f] hover:bg-[#b8742f]/10 transition-colors shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset filters</span>
          </button>
        )}
      </div>
    </section>
  );
}
