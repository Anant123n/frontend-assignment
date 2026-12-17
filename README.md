# Studio Triage — "All work" Redesign

A React + Tailwind CSS redesign of the production studio's **All work** tracker (`50` jobs across `5` clients), built so a producer or team member opening the screen at **10:00 AM** can answer the three most important questions in **under 5 seconds**.

## The 3 Questions at 10:00 AM

1. **What is on fire right now — what's overdue or blocked?**
   - Answered immediately by the **10 AM Triage Summary** strip at the top (`Overdue`, `Blocked`, `Due Today`, `Client Review`) and the **Needs Attention Now** section pinned at the top, sorted by most overdue and highest priority with relative due badges (`3d overdue`, `Due today`) and left-border urgency accents.
2. **What am I (or my team) responsible for today?**
   - Answered in one click via the **Owner** filter bar (`Everyone`, `RM · Riya`, `PS · Pranav`, etc., with active job counts), plus owner avatar badges on every row and full names/roles in the detail drawer.
3. **Where does active client work stand, and what's waiting on clients vs. us?**
   - Answered via **Client** filter pills (with a red indicator dot on clients that have overdue or blocked jobs), a dedicated **Waiting on Client** section, and **Completed** items collapsed by default so finished work never buries open deliverables.

---

## What Was Removed, Grouped, and Moved (and Why)

- **Removed:**
  - **Static, non-functional left sidebar** (`Shoots`, `Post`, `Deliveries`, `Admin`, `Hiring` and dead client links): It consumed `218px` of horizontal space on laptops, broke on phones, and offered no working navigation. Removing it gives 100% of the viewport width to triage on both laptop and phone.
  - **Flat, equal-weight 9-column table**: Replaced with scannable triage rows on desktop and compact cards on mobile.
- **Grouped:**
  - **Triage Sections**: Work is grouped into *Needs Attention Now* (overdue + blocked), *Due Today*, *Waiting on Client*, *Upcoming & Active*, and *Completed* (collapsed by default).
  - **Top KPI Summary Strip**: *Overdue*, *Blocked*, *Due Today*, and *Client Review* counts are grouped into clickable filter cards at the top.
- **Moved (hidden behind a click, zero data dropped):**
  - **Secondary metadata (`ID`, full `YYYY-MM-DD` date, full owner names & roles, `Deliverable Type` details)**: Moved into a slide-over **Detail Drawer** when clicking any item, keeping the main list fast to scan while preserving every field from `data/work-items.json` and `data/people-and-clients.json`.

---

## Features & States

- **Responsive**: Works cleanly on laptop and phone viewports.
- **Light & Dark Themes**: Warm editorial paper theme (`#f4f1e6`) and matching dark charcoal theme (`#141310`) with a manual toggle persisted in `localStorage`.
- **Real Data & Working Filters**: Reads `data/work-items.json` and `data/people-and-clients.json`. Supports search, KPI triage filters, Owner, Client, Status, Priority, Type, and multiple sort orders.
- **Three Data States** (switchable in the top bar):
  - **Normal (50)**: The 50 studio jobs from `data/work-items.json`.
  - **Empty (0)**: Clean empty state with a one-click restore button.
  - **5× Overload (250)**: Deterministic 5× expansion of the real dataset, handled with collapsible sections and progressive "Show more" pagination so 250 items stay fast and scannable.

---

## How AI Tools Were Used

An AI coding assistant was used to accelerate scaffolding the Vite + React + Tailwind CSS setup, implementing the responsive components, generating the deterministic 5× overload dataset helper, and verifying the production build and Vercel deployment. All design decisions (the 3 10 AM questions, triage hierarchy, and metadata placement) were structured around the studio workflow.

---

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
