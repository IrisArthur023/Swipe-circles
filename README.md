# Swipe (`susu-circle`)

Swipe is a React web application for managing Ghanaian **susu** savings circles—community savings groups where members contribute fixed amounts in cedis (`GH₵`) on a regular schedule and take turns receiving the pot.

## What the app does

- Manages shared circle state and actions in `GroupsContext` / `GroupsProvider`, accessed via `useGroups()` without prop drilling, and displays total contributions collected in a Header badge.
- Loads starter circles from `public/groups.json` via `useFetch` when nothing is saved in `localStorage` (using `useLocalStorage`), with loading, error (with **Try again**), corrupted-data recovery, **Clear demo data**, and **Reset to sample data** support.
- Validates group creation and contribution recording with standalone plain validation functions, controlled `values` objects, and a reusable `Field` component displaying errors below each input.
- Derives progress counts (for example, `2 of 4 members paid`) and `GH₵` collected / still due totals directly from state during render.
- Provides accessible **Paid** / **Pending** toggle buttons (differentiated by icon shape, text, and color), member addition, and member removal using immutable array and object updates.
- Supports multi-page navigation with React Router and a `NavLink` navbar showing the active route.

## How to run

```bash
npm install
npm run dev
```

Additional scripts:

```bash
npm run build   # Build production bundle into dist/
npm run lint    # Run ESLint across src/
npm run preview # Preview the production build locally
```

## Project structure

```text
susu-circle/
├── index.html
├── package.json
├── eslint.config.js
├── README.md
├── public/
│   └── groups.json
├── screenshots/
│   └── README.md
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── context/
    │   └── GroupsContext.jsx
    ├── hooks/
    │   ├── useFetch.js
    │   └── useLocalStorage.js
    ├── utils/
    │   ├── currency.js
    │   ├── storage.js
    │   └── validation.js
    ├── components/
    │   ├── Header.jsx
    │   ├── Field.jsx
    │   ├── CreateGroupForm.jsx
    │   ├── RecordContributionForm.jsx
    │   ├── GroupList.jsx
    │   ├── GroupCard.jsx
    │   └── MemberRow.jsx
    └── pages/
        ├── HomePage.jsx
        ├── GroupsPage.jsx
        ├── GroupDetailPage.jsx
        └── NotFoundPage.jsx
```

## Routes

| Path | Page | Description |
| --- | --- | --- |
| `/` | `HomePage` | Overview of Swipe, aggregate `GH₵` totals across circles, and quick links to each group. |
| `/groups` | `GroupsPage` | All susu groups with interactive payment toggles, member add/remove forms, and derived totals. |
| `/groups/:id` | `GroupDetailPage` | Detailed view for a single susu circle via URL parameter `:id`, or a friendly message if not found. |
| `*` | `NotFoundPage` | Friendly 404 fallback page with links back to `/` and `/groups`. |

## Screenshots

Place your captured browser screenshots in the `screenshots/` directory using the following filenames:

- `screenshots/groups-page.png` — The `/groups` page showing all three savings circles and their progress/totals.
- `screenshots/group-detail-page.png` — A single circle page at `/groups/:id` (for example `/groups/osu-teachers`).
- `screenshots/member-marked-paid.png` — A member row toggled from **Pending** to **Paid** with updated `GH₵` totals.
