# Finance Dashboard UI
Demo link: https://finance-dashboard-anil.netlify.app/

A clean, interactive personal finance dashboard built with **React + Vite + Tailwind CSS + Recharts**.

## Features

- **Dashboard Overview** — Total Balance, Income & Expenses summary cards
- **Charts** — Monthly balance trend (Bar chart) + Category spending breakdown (Pie chart)
- **Transactions** — Searchable, filterable, sortable table with date/amount/category/type
- **Role-Based UI** — Switch between `Viewer` (read-only) and `Admin` (add/edit/delete transactions)
- **Insights** — Highest spending category, savings rate, monthly comparison, smart tips
- **Responsive** — Works on mobile and desktop

## Folder Structure

```
src/
├── components/
│   ├── common/
│   │   ├── Badge.jsx
│   │   └── CustomTooltip.jsx
│   ├── dashboard/
│   │   ├── ChartsSection.jsx
│   │   ├── InsightsSection.jsx
│   │   └── SummaryCard.jsx
│   ├── layout/
│   │   └── Header.jsx
│   └── transactions/
│       ├── TransactionModal.jsx
│       └── TransactionTable.jsx
├── data/
│   └── transactions.js
├── hooks/
│   ├── useFilteredTransactions.js
│   └── useFinanceStats.js
├── pages/
│   └── FinanceDashboard.jsx
├── utils/
│   ├── constants.js
│   └── formatters.js
├── App.jsx
├── main.jsx
└── index.css
```

## Setup

```bash
npm install
npm run dev
```

## Tech Stack

- React 18 (hooks-based state management)
- Vite
- Tailwind CSS
- Recharts

## RBAC Simulation

Use the role toggle in the header:
- **Viewer** — Read-only access, no add/edit/delete buttons
- **Admin** — Full access, can add, edit, and delete transactions via modal

## State Management

State is handled with React `useState` and `useMemo` via custom hooks:
- `useFinanceStats` — computes totals, chart data, insights
- `useFilteredTransactions` — manages search, filter, sort state
