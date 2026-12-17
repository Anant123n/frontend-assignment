export const STATUS_LABELS = {
  blocked: "Blocked",
  client_review: "Client review",
  in_progress: "In progress",
  todo: "To do",
  done: "Done",
};

export const STATUS_OPTIONS = [
  "blocked",
  "client_review",
  "in_progress",
  "todo",
  "done",
];

export const PRIORITY_LABELS = {
  urgent: "Urgent",
  high: "High",
  normal: "Normal",
  low: "Low",
};

export const PRIORITY_RANK = {
  urgent: 0,
  high: 1,
  normal: 2,
  low: 3,
};

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export function formatShortDate(iso) {
  if (!iso) return "";
  const [, month, day] = iso.split("-").map(Number);
  return `${MONTHS[month - 1]} ${day}`;
}

export function diffDays(dueIso, todayIso) {
  const due = new Date(`${dueIso}T00:00:00Z`);
  const today = new Date(`${todayIso}T00:00:00Z`);
  return Math.round((due - today) / (1000 * 60 * 60 * 24));
}

export function isOverdue(item, todayIso) {
  return item.status !== "done" && item.due < todayIso;
}

export function isDueToday(item, todayIso) {
  return item.status !== "done" && item.due === todayIso;
}

export function formatRelativeDue(item, todayIso) {
  const delta = diffDays(item.due, todayIso);
  if (item.status === "done") {
    return { label: formatShortDate(item.due), tone: "done", delta };
  }
  if (delta < 0) {
    const days = Math.abs(delta);
    return {
      label: `${days}d overdue`,
      tone: "overdue",
      delta,
    };
  }
  if (delta === 0) {
    return { label: "Due today", tone: "today", delta };
  }
  if (delta === 1) {
    return { label: "Tomorrow", tone: "soon", delta };
  }
  if (delta <= 4) {
    return { label: `In ${delta}d`, tone: "soon", delta };
  }
  return { label: formatShortDate(item.due), tone: "normal", delta };
}

export function classifyTriageGroup(item, todayIso) {
  if (item.status === "done") return "done";
  if (item.status === "blocked" || item.due < todayIso) return "attention";
  if (item.due === todayIso) return "today";
  if (item.status === "client_review") return "review";
  return "upcoming";
}

export function sortItems(items, todayIso, sortBy = "urgency") {
  const copy = [...items];
  copy.sort((a, b) => {
    if (sortBy === "due") {
      if (a.due !== b.due) return a.due.localeCompare(b.due);
      return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
    }
    if (sortBy === "priority") {
      const pDiff = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
      if (pDiff !== 0) return pDiff;
      return a.due.localeCompare(b.due);
    }
    if (sortBy === "client") {
      const cDiff = a.client.localeCompare(b.client);
      if (cDiff !== 0) return cDiff;
      return a.due.localeCompare(b.due);
    }

    // Default: "urgency" (10 am triage order)
    const aDone = a.status === "done" ? 1 : 0;
    const bDone = b.status === "done" ? 1 : 0;
    if (aDone !== bDone) return aDone - bDone;

    const aUrgentFlag = a.status === "blocked" || a.due < todayIso ? 0 : a.due === todayIso ? 1 : 2;
    const bUrgentFlag = b.status === "blocked" || b.due < todayIso ? 0 : b.due === todayIso ? 1 : 2;
    if (aUrgentFlag !== bUrgentFlag) return aUrgentFlag - bUrgentFlag;

    // Within overdue/blocked, most overdue first, then blocked, then priority
    if (a.due !== b.due) return a.due.localeCompare(b.due);
    const pDiff = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
    if (pDiff !== 0) return pDiff;
    return a.id.localeCompare(b.id);
  });
  return copy;
}

function addDaysIso(iso, offset) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + offset);
  return d.toISOString().slice(0, 10);
}

export function generateOverloadedItems(baseItems) {
  const suffixes = ["B", "C", "D", "E"];
  const dateOffsets = [-2, 1, 3, 6];
  const statuses = ["in_progress", "todo", "client_review", "blocked", "done"];
  const priorities = ["urgent", "high", "normal", "low"];

  const result = [...baseItems];
  suffixes.forEach((suffix, sIdx) => {
    baseItems.forEach((item, idx) => {
      const shift = dateOffsets[(idx + sIdx) % dateOffsets.length];
      const nextStatus =
        item.status === "done" && sIdx % 2 === 0
          ? "done"
          : statuses[(idx + sIdx) % statuses.length];
      const nextPriority =
        sIdx === 0 && item.priority === "urgent"
          ? "urgent"
          : priorities[(idx + sIdx * 2) % priorities.length];

      result.push({
        ...item,
        id: `${item.id}-${suffix}`,
        title: `${item.title} (${suffix === "B" ? "Cutdown" : suffix === "C" ? "Localization" : suffix === "D" ? "Alt Aspect" : "Archive"})`,
        status: nextStatus,
        priority: nextPriority,
        due: addDaysIso(item.due, shift),
      });
    });
  });
  return result;
}
