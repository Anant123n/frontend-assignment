import { AlertOctagon, Ban, Clock, MessageSquareMore } from "lucide-react";

export default function TriageSummary({
  stats,
  activeTriage,
  onSelectTriage,
}) {
  const cards = [
    {
      id: "overdue",
      label: "Overdue",
      count: stats.overdue,
      hint: stats.overdue > 0 ? "Needs immediate action" : "Nothing past due",
      icon: AlertOctagon,
      accent:
        "border-red-300 dark:border-red-900/70 bg-red-50/80 dark:bg-red-950/30 text-red-900 dark:text-red-200",
      activeRing: "ring-2 ring-red-600 dark:ring-red-400",
      iconColor: "text-red-600 dark:text-red-400",
    },
    {
      id: "blocked",
      label: "Blocked",
      count: stats.blocked,
      hint: stats.blocked > 0 ? "Waiting on unblocking" : "No blockers",
      icon: Ban,
      accent:
        "border-amber-300 dark:border-amber-900/70 bg-amber-50/80 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200",
      activeRing: "ring-2 ring-amber-600 dark:ring-amber-400",
      iconColor: "text-amber-600 dark:text-amber-400",
    },
    {
      id: "today",
      label: "Due Today",
      count: stats.dueToday,
      hint: "Target for end of day",
      icon: Clock,
      accent:
        "border-sky-300 dark:border-sky-900/70 bg-sky-50/80 dark:bg-sky-950/30 text-sky-900 dark:text-sky-200",
      activeRing: "ring-2 ring-sky-600 dark:ring-sky-400",
      iconColor: "text-sky-600 dark:text-sky-400",
    },
    {
      id: "client_review",
      label: "Client Review",
      count: stats.clientReview,
      hint: "Pending client sign-off",
      icon: MessageSquareMore,
      accent:
        "border-violet-300 dark:border-violet-900/70 bg-violet-50/80 dark:bg-violet-950/30 text-violet-900 dark:text-violet-200",
      activeRing: "ring-2 ring-violet-600 dark:ring-violet-400",
      iconColor: "text-violet-600 dark:text-violet-400",
    },
  ];

  return (
    <section aria-label="10 AM Triage Summary" className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {cards.map((card) => {
        const Icon = card.icon;
        const isActive = activeTriage === card.id;
        return (
          <button
            key={card.id}
            type="button"
            onClick={() => onSelectTriage(isActive ? "all" : card.id)}
            className={`text-left rounded-xl border p-3.5 sm:p-4 transition-all cursor-pointer hover:shadow-sm ${
              card.accent
            } ${isActive ? card.activeRing : "opacity-95 hover:opacity-100"}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] opacity-80">
                {card.label}
              </span>
              <Icon className={`w-4 h-4 ${card.iconColor}`} />
            </div>
            <div className="mt-1.5 flex items-baseline justify-between gap-2">
              <span className="font-serif-editorial text-3xl sm:text-4xl font-normal leading-none">
                {card.count}
              </span>
              {isActive && (
                <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-black/10 dark:bg-white/15">
                  Filtered
                </span>
              )}
            </div>
            <p className="mt-1.5 text-xs opacity-75 truncate">{card.hint}</p>
          </button>
        );
      })}
    </section>
  );
}
