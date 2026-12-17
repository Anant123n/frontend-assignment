import { useEffect } from "react";
import { X, Calendar, Tag, Building2, UserCheck, AlertCircle } from "lucide-react";
import {
  formatRelativeDue,
  PRIORITY_LABELS,
  STATUS_LABELS,
} from "../utils/workData";

export default function ItemDetailDrawer({ item, today, peopleMap, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const due = formatRelativeDue(item, today);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Details for ${item.id}`}
    >
      <div
        className="w-full max-w-md h-full bg-[#f4f1e6] dark:bg-[#1a1814] border-l border-[#ddd8c8] dark:border-[#2c2923] shadow-2xl p-5 sm:p-6 overflow-y-auto flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-5">
          <div className="flex items-start justify-between gap-4 border-b border-[#ddd8c8] dark:border-[#2c2923] pb-4">
            <div>
              <span className="font-mono-code text-xs px-2 py-0.5 rounded bg-[#e4decb] dark:bg-[#2a2721] text-[#57534a] dark:text-[#b8b1a3]">
                {item.id}
              </span>
              <h2 className="mt-2 font-serif-editorial text-2xl leading-snug text-[#23211c] dark:text-[#f0ece1]">
                {item.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close detail panel"
              className="p-1.5 rounded-lg text-[#57534a] dark:text-[#9c9587] hover:bg-[#e4decb] dark:hover:bg-[#2a2721]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {(due.tone === "overdue" || item.status === "blocked") && (
            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-xs text-red-900 dark:text-red-200">
              <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">10 AM Attention Required</p>
                <p className="opacity-85 mt-0.5">
                  {due.tone === "overdue"
                    ? `This deliverable is ${due.label}. Check with the owners to unblock or reschedule.`
                    : "This deliverable is currently marked Blocked and needs unblocking."}
                </p>
              </div>
            </div>
          )}

          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div className="p-3 rounded-lg bg-[#faf8f2] dark:bg-[#221f1a] border border-[#ddd8c8] dark:border-[#2c2923]">
              <dt className="text-[10px] uppercase tracking-[0.12em] text-[#8f8a7d]">
                Status
              </dt>
              <dd className="mt-1 font-medium text-[#23211c] dark:text-[#f0ece1]">
                {STATUS_LABELS[item.status]}
              </dd>
            </div>
            <div className="p-3 rounded-lg bg-[#faf8f2] dark:bg-[#221f1a] border border-[#ddd8c8] dark:border-[#2c2923]">
              <dt className="text-[10px] uppercase tracking-[0.12em] text-[#8f8a7d]">
                Priority
              </dt>
              <dd className="mt-1 font-medium text-[#23211c] dark:text-[#f0ece1]">
                {PRIORITY_LABELS[item.priority]}
              </dd>
            </div>
          </dl>

          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-[#8f8a7d] shrink-0" />
              <div>
                <span className="text-[#8f8a7d] text-xs block">Due date</span>
                <span className="font-mono-code text-[#23211c] dark:text-[#f0ece1]">
                  {item.due}
                </span>{" "}
                <span className="text-xs text-[#57534a] dark:text-[#9c9587]">
                  ({due.label})
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Building2 className="w-4 h-4 text-[#8f8a7d] shrink-0" />
              <div>
                <span className="text-[#8f8a7d] text-xs block">Client & Brand</span>
                <span className="text-[#23211c] dark:text-[#f0ece1] font-medium">
                  {item.client}
                </span>{" "}
                <span className="text-[#57534a] dark:text-[#9c9587]">
                  · {item.brand}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Tag className="w-4 h-4 text-[#8f8a7d] shrink-0" />
              <div>
                <span className="text-[#8f8a7d] text-xs block">Deliverable Type</span>
                <span className="text-[#23211c] dark:text-[#f0ece1]">
                  {item.type}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-[#ddd8c8] dark:border-[#2c2923]">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#8f8a7d] mb-2.5">
              <UserCheck className="w-3.5 h-3.5" />
              <span>Assigned Team</span>
            </div>
            <ul className="space-y-2">
              {item.owners.map((initials) => {
                const person = peopleMap[initials];
                return (
                  <li
                    key={initials}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-[#faf8f2] dark:bg-[#221f1a] border border-[#ddd8c8] dark:border-[#2c2923]"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#e4decb] dark:bg-[#2f2b24] font-mono-code text-xs font-medium text-[#23211c] dark:text-[#f0ece1]">
                        {initials}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-[#23211c] dark:text-[#f0ece1]">
                          {person ? person.name : initials}
                        </p>
                        {person && (
                          <p className="text-xs text-[#8f8a7d]">{person.role}</p>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full py-2.5 rounded-lg border border-[#d4ceb9] dark:border-[#332f28] bg-[#ebe7d9] dark:bg-[#26231d] text-sm font-medium text-[#23211c] dark:text-[#f0ece1] hover:bg-[#dfd9c6] dark:hover:bg-[#312d25] transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
}
