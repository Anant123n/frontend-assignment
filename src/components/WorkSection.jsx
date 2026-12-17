import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import WorkItemRow from "./WorkItemRow";

const INITIAL_VISIBLE = 15;
const LOAD_STEP = 25;

export default function WorkSection({
  title,
  subtitle,
  items,
  today,
  peopleMap,
  onSelectItem,
  defaultOpen = true,
  badgeTone = "neutral",
}) {
  const [open, setOpen] = useState(defaultOpen);
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  if (items.length === 0) return null;

  const badgeClasses = {
    danger: "bg-red-100 text-red-800 dark:bg-red-950/70 dark:text-red-300",
    info: "bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300",
    violet: "bg-violet-100 text-violet-800 dark:bg-violet-950/70 dark:text-violet-300",
    neutral: "bg-[#e4decb] text-[#57534a] dark:bg-[#2a2721] dark:text-[#b8b1a3]",
    done: "bg-emerald-100/70 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300",
  }[badgeTone];

  const displayed = items.slice(0, visibleCount);
  const remaining = items.length - displayed.length;

  return (
    <section className="space-y-2">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-3 py-1.5 text-left group"
      >
        <div className="flex items-center gap-2.5">
          {open ? (
            <ChevronDown className="w-4 h-4 text-[#8f8a7d] group-hover:text-[#23211c] dark:group-hover:text-[#f0ece1]" />
          ) : (
            <ChevronRight className="w-4 h-4 text-[#8f8a7d] group-hover:text-[#23211c] dark:group-hover:text-[#f0ece1]" />
          )}
          <h2 className="font-serif-editorial text-xl sm:text-2xl font-normal text-[#23211c] dark:text-[#f0ece1]">
            {title}
          </h2>
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full font-mono-code text-xs font-medium ${badgeClasses}`}
          >
            {items.length}
          </span>
        </div>
        {subtitle && (
          <span className="hidden sm:inline text-xs text-[#8f8a7d] dark:text-[#8e8779]">
            {subtitle}
          </span>
        )}
      </button>

      {open && (
        <div className="space-y-2">
          {displayed.map((item) => (
            <WorkItemRow
              key={item.id}
              item={item}
              today={today}
              peopleMap={peopleMap}
              onSelect={onSelectItem}
            />
          ))}

          {remaining > 0 && (
            <div className="flex items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + LOAD_STEP)}
                className="px-3.5 py-1.5 rounded-lg border border-[#d4ceb9] dark:border-[#332f28] bg-[#faf8f2] dark:bg-[#1c1a16] text-xs font-medium text-[#23211c] dark:text-[#f0ece1] hover:bg-[#ebe7d9] dark:hover:bg-[#2a2721] transition-colors"
              >
                Show {Math.min(LOAD_STEP, remaining)} more ({remaining} remaining)
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(items.length)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#b8742f] hover:underline"
              >
                Show all {items.length}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
