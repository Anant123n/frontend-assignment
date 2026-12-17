import { useEffect, useMemo, useState } from "react";
import TopBar from "./components/TopBar";
import TriageSummary from "./components/TriageSummary";
import FilterBar from "./components/FilterBar";
import WorkSection from "./components/WorkSection";
import ItemDetailDrawer from "./components/ItemDetailDrawer";
import EmptyState from "./components/EmptyState";
import {
  classifyTriageGroup,
  generateOverloadedItems,
  isDueToday,
  isOverdue,
  sortItems,
} from "./utils/workData";

function getInitialTheme() {
  if (typeof window === "undefined") return "light";
  const saved = window.localStorage.getItem("wyyd-theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [today, setToday] = useState("2026-11-20");
  const [baseItems, setBaseItems] = useState([]);
  const [people, setPeople] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [datasetMode, setDatasetMode] = useState("normal");
  const [activeTriage, setActiveTriage] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedOwner, setSelectedOwner] = useState("all");
  const [selectedClient, setSelectedClient] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedPriority, setSelectedPriority] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [sortBy, setSortBy] = useState("urgency");
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    window.localStorage.setItem("wyyd-theme", theme);
  }, [theme]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const [workRes, metaRes] = await Promise.all([
          fetch("/data/work-items.json"),
          fetch("/data/people-and-clients.json"),
        ]);
        if (!workRes.ok || !metaRes.ok) {
          throw new Error("Failed to load studio data.");
        }
        const workJson = await workRes.json();
        const metaJson = await metaRes.json();
        if (!cancelled) {
          setToday(workJson.today);
          setBaseItems(workJson.items || []);
          setPeople(metaJson.people || []);
          setClients(metaJson.clients || []);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unexpected error loading data.");
          setLoading(false);
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const peopleMap = useMemo(() => {
    const map = {};
    for (const p of people) {
      map[p.initials] = p;
    }
    return map;
  }, [people]);

  const activeDataset = useMemo(() => {
    if (datasetMode === "empty") return [];
    if (datasetMode === "overloaded") return generateOverloadedItems(baseItems);
    return baseItems;
  }, [baseItems, datasetMode]);

  const stats = useMemo(() => {
    let overdue = 0;
    let blocked = 0;
    let dueToday = 0;
    let clientReview = 0;
    for (const item of activeDataset) {
      if (isOverdue(item, today)) overdue++;
      if (item.status === "blocked") blocked++;
      if (isDueToday(item, today)) dueToday++;
      if (item.status === "client_review") clientReview++;
    }
    return { overdue, blocked, dueToday, clientReview };
  }, [activeDataset, today]);

  const ownerStats = useMemo(() => {
    const counts = {};
    for (const item of activeDataset) {
      if (item.status === "done") continue;
      for (const o of item.owners) {
        counts[o] = (counts[o] || 0) + 1;
      }
    }
    return counts;
  }, [activeDataset]);

  const clientStats = useMemo(() => {
    const map = {};
    for (const c of clients) {
      map[c.name] = { name: c.name, activeCount: 0, hasAttention: false };
    }
    for (const item of activeDataset) {
      if (!map[item.client]) {
        map[item.client] = { name: item.client, activeCount: 0, hasAttention: false };
      }
      if (item.status !== "done") {
        map[item.client].activeCount++;
        if (isOverdue(item, today) || item.status === "blocked") {
          map[item.client].hasAttention = true;
        }
      }
    }
    return Object.values(map);
  }, [activeDataset, clients, today]);

  const typeOptions = useMemo(() => {
    return [...new Set(activeDataset.map((i) => i.type))].sort();
  }, [activeDataset]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = activeDataset.filter((item) => {
      if (activeTriage === "overdue" && !isOverdue(item, today)) return false;
      if (activeTriage === "blocked" && item.status !== "blocked") return false;
      if (activeTriage === "today" && !isDueToday(item, today)) return false;
      if (activeTriage === "client_review" && item.status !== "client_review") {
        return false;
      }

      if (selectedOwner !== "all" && !item.owners.includes(selectedOwner)) {
        return false;
      }
      if (selectedClient !== "all" && item.client !== selectedClient) {
        return false;
      }
      if (selectedStatus !== "all" && item.status !== selectedStatus) {
        return false;
      }
      if (selectedPriority !== "all" && item.priority !== selectedPriority) {
        return false;
      }
      if (selectedType !== "all" && item.type !== selectedType) {
        return false;
      }

      if (q) {
        const ownerNames = item.owners
          .map((init) => peopleMap[init]?.name || init)
          .join(" ")
          .toLowerCase();
        const hay = `${item.id} ${item.title} ${item.client} ${item.brand} ${item.type} ${item.owners.join(" ")} ${ownerNames}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    return sortItems(filtered, today, sortBy);
  }, [
    activeDataset,
    activeTriage,
    search,
    selectedOwner,
    selectedClient,
    selectedStatus,
    selectedPriority,
    selectedType,
    sortBy,
    today,
    peopleMap,
  ]);

  const grouped = useMemo(() => {
    const groups = {
      attention: [],
      today: [],
      review: [],
      upcoming: [],
      done: [],
    };
    for (const item of filteredItems) {
      groups[classifyTriageGroup(item, today)].push(item);
    }
    return groups;
  }, [filteredItems, today]);

  const hasActiveFilters =
    activeTriage !== "all" ||
    search.trim() !== "" ||
    selectedOwner !== "all" ||
    selectedClient !== "all" ||
    selectedStatus !== "all" ||
    selectedPriority !== "all" ||
    selectedType !== "all";

  function resetFilters() {
    setActiveTriage("all");
    setSearch("");
    setSelectedOwner("all");
    setSelectedClient("all");
    setSelectedStatus("all");
    setSelectedPriority("all");
    setSelectedType("all");
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f1e6] text-[#23211c] dark:bg-[#141310] dark:text-[#f0ece1]">
      <TopBar
        today={today}
        datasetMode={datasetMode}
        onDatasetModeChange={setDatasetMode}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        totalCount={activeDataset.length}
        filteredCount={filteredItems.length}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#ddd8c8] dark:border-[#2c2923] pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8f8a7d]">
              Production Studio
            </p>
            <h1 className="font-serif-editorial text-3xl sm:text-4xl font-normal tracking-tight mt-0.5">
              All work
            </h1>
          </div>
          <p className="font-serif-editorial italic text-sm sm:text-base text-[#57534a] dark:text-[#9c9587]">
            Overdue and blocked work surfaced first for your 10 AM standup.
          </p>
        </div>

        {loading ? (
          <div className="py-16 text-center text-sm text-[#8f8a7d]">
            Loading studio work items...
          </div>
        ) : error ? (
          <div className="p-4 rounded-xl border border-red-300 bg-red-50 text-red-900 dark:bg-red-950/40 dark:border-red-900 dark:text-red-200 text-sm">
            {error}
          </div>
        ) : (
          <>
            <TriageSummary
              stats={stats}
              activeTriage={activeTriage}
              onSelectTriage={setActiveTriage}
            />

            <FilterBar
              search={search}
              onSearchChange={setSearch}
              selectedOwner={selectedOwner}
              onOwnerChange={setSelectedOwner}
              selectedClient={selectedClient}
              onClientChange={setSelectedClient}
              selectedStatus={selectedStatus}
              onStatusChange={setSelectedStatus}
              selectedPriority={selectedPriority}
              onPriorityChange={setSelectedPriority}
              selectedType={selectedType}
              onTypeChange={setSelectedType}
              sortBy={sortBy}
              onSortChange={setSortBy}
              people={people}
              clientStats={clientStats}
              ownerStats={ownerStats}
              typeOptions={typeOptions}
              hasActiveFilters={hasActiveFilters}
              onResetFilters={resetFilters}
            />

            {filteredItems.length === 0 ? (
              <EmptyState
                isDatasetEmpty={activeDataset.length === 0}
                onRestoreNormal={() => setDatasetMode("normal")}
                onResetFilters={resetFilters}
              />
            ) : (
              <div className="space-y-7 pb-10">
                <WorkSection
                  title="Needs Attention Now"
                  subtitle="Overdue deliverables and blocked jobs"
                  items={grouped.attention}
                  today={today}
                  peopleMap={peopleMap}
                  onSelectItem={setSelectedItem}
                  defaultOpen={true}
                  badgeTone="danger"
                />

                <WorkSection
                  title="Due Today"
                  subtitle={`Target completion: ${today}`}
                  items={grouped.today}
                  today={today}
                  peopleMap={peopleMap}
                  onSelectItem={setSelectedItem}
                  defaultOpen={true}
                  badgeTone="info"
                />

                <WorkSection
                  title="Waiting on Client"
                  subtitle="Upcoming deliverables in client review"
                  items={grouped.review}
                  today={today}
                  peopleMap={peopleMap}
                  onSelectItem={setSelectedItem}
                  defaultOpen={true}
                  badgeTone="violet"
                />

                <WorkSection
                  title="Upcoming & Active"
                  subtitle="Scheduled work in progress or to do"
                  items={grouped.upcoming}
                  today={today}
                  peopleMap={peopleMap}
                  onSelectItem={setSelectedItem}
                  defaultOpen={true}
                  badgeTone="neutral"
                />

                <WorkSection
                  title="Completed"
                  subtitle="Collapsed by default to keep focus on open work"
                  items={grouped.done}
                  today={today}
                  peopleMap={peopleMap}
                  onSelectItem={setSelectedItem}
                  defaultOpen={hasActiveFilters && selectedStatus === "done"}
                  badgeTone="done"
                />
              </div>
            )}
          </>
        )}
      </main>

      <ItemDetailDrawer
        item={selectedItem}
        today={today}
        peopleMap={peopleMap}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}
