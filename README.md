# International Student Finance Tracker

A mobile-first daily expense tracker for international students studying abroad (primarily in China). Built with React 18, TypeScript, Tailwind CSS, and localStorage.

## Features

- **Multi-currency support**: CNY, IDR, MYR, USD, SGD with approximate fixed conversion rates
- **12 expense categories**: Food, Meituan, Transport, Groceries, Education, Rent, Entertainment, Health, Travel, Subscriptions, Remittance, Other
- **Dashboard**: Monthly budget progress, today's spending, quick-add buttons, recent transactions, week comparison
- **Analytics**: Pie chart (category breakdown), bar chart (14-day daily), line chart (6-month trend), category table
- **Budget**: Monthly budget with circular progress ring, per-category limits, alerts at 70%/90%/100%, spending forecast
- **History**: Calendar heatmap, filterable list (category, date, payment, search), CSV export
- **Settings**: Currency, theme (light/dark), profile, data export/import/clear

## Bonus Features

- Streak tracker (consecutive days with logged expenses)
- Remittance calculator (CNY to IDR/MYR/USD/SGD with copy)
- Meituan quick-log button
- Spending insights (auto tips when category spending spikes)
- Bill splitter (split total across people, show per-person in all currencies)
- Monthly summary card (shareable PNG export)

## Tech Stack

- React 18 + TypeScript
- Tailwind CSS
- Recharts
- date-fns
- uuid
- html2canvas (for PNG export)

## Run as a Native Mac App (Recommended)

**Option 1: Build and add to Desktop/Dock**
```bash
npm install    # first time only
npm run dist   # creates Finance Tracker.app
```
The app will be in `release/mac-arm64/Finance Tracker.app`. Drag it to your Desktop or Applications folder, then double-click to open. You can also add it to your Dock for one-click access.

**Option 2: Quick shortcut**
Double-click `Create App Shortcut.command` — it builds the app and copies it to your Desktop.

**Option 3: Run without building**
```bash
npm run electron   # builds and opens the app
```

---

## Run in Browser

**Option A: Double-click** `Start Finance Tracker.command` — builds, serves, and opens in browser.

**Option B: Terminal**
```bash
npm run start  # builds, serves, opens browser
```

**Option C: Development** (hot reload)
```bash
npm run dev
```
Then open http://localhost:5173

---

Your expense data is stored locally and persists between sessions. No account or internet required.

**Moving data from browser to Desktop app:** See [MIGRATE_DATA.md](MIGRATE_DATA.md) for instructions. In short: Export JSON from the browser app, then open the Desktop app — it will auto-import from your Downloads or Desktop.

## Build

```bash
npm run build
```
