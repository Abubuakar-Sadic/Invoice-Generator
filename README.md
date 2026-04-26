# Invoice Management App

A fully responsive, accessible Invoice Management Application built with **React + Vite**, matching the Figma design system exactly.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Install & Run
```bash
# 1. Unzip the project
unzip invoice-app-v2.zip
cd invoice-app-v2

# 2. Install dependencies
npm install

# 3. Start dev server (opens http://localhost:5173)
npm run dev

# 4. Build for production
npm run build

# 5. Preview production build
npm run preview
```

---

## 📁 File Structure

```
invoice-app-v2/
├── index.html                        ← Vite HTML entry
├── vite.config.js                    ← Vite + React plugin config
├── package.json
│
└── src/
    ├── main.jsx                      ← App entry: mounts providers + App
    ├── App.jsx                       ← Root: Sidebar + page routing state
    ├── index.css                     ← Global CSS design tokens + all styles
    │
    ├── components/
    │   ├── InvoiceCard.jsx           ← Single invoice row in the list
    │   ├── StatusBadge.jsx           ← Paid / Pending / Draft pill badge
    │   ├── FilterBar.jsx             ← Checkbox dropdown for status filter
    │   ├── Modal.jsx                 ← Delete confirmation dialog (focus trap)
    │   └── ThemeToggle.jsx           ← Sun/Moon button (uses ThemeContext)
    │
    ├── pages/
    │   ├── InvoiceList.jsx           ← List page: topbar, filter, cards, empty state
    │   └── InvoiceDetail.jsx         ← Detail page: status bar, meta, items table
    │
    ├── features/
    │   └── InvoiceForm.jsx           ← Slide-in drawer: create + edit form
    │
    ├── context/
    │   ├── ThemeContext.jsx          ← dark/light state + localStorage persist
    │   └── InvoiceContext.jsx        ← invoices CRUD state + localStorage persist
    │
    └── utils/
        ├── validators.js             ← validateForm, buildInvoice, formatters, helpers
        └── storage.js                ← loadInvoices / saveInvoices + sample data
```

---

## ✅ Feature Checklist

### CRUD
- [x] **Create** — New Invoice drawer with full form
- [x] **Read** — Invoice list + full detail view
- [x] **Update** — Edit drawer pre-filled from existing invoice
- [x] **Delete** — Confirmation modal before permanent removal

### Status & Payment Flow
- [x] Save as **Draft** (skips validation)
- [x] Save & Send → sets status to **Pending**
- [x] Mark Pending invoice as **Paid**
- [x] Paid invoices cannot be reverted
- [x] Status reflected in list, detail, and badge

### Form Validation
- [x] All required fields validated on submit
- [x] Valid email format enforced
- [x] At least one item required
- [x] Item quantity must be > 0
- [x] Item price must be ≥ 0
- [x] Red border + inline error message per field
- [x] Error summary shown at bottom
- [x] Live re-validation after first submit attempt

### Filtering
- [x] Checkbox dropdown (Draft / Pending / Paid)
- [x] Multiple statuses can be selected simultaneously
- [x] List updates immediately on toggle
- [x] Empty state message when no matches

### Theme
- [x] Light / Dark toggle in sidebar
- [x] All components adapt via CSS custom properties
- [x] Preference persisted to `localStorage`
- [x] Applied on page reload via `data-theme` attribute

### Responsiveness
- [x] Mobile 320px+ — sidebar becomes top nav bar
- [x] Tablet 768px+ — adjusted grid and padding
- [x] Desktop 1024px+ — full sidebar + two-column layouts
- [x] No horizontal overflow at any breakpoint

### Hover & Interactive States
- [x] Invoice cards — purple border on hover
- [x] All buttons — colour shift on hover
- [x] Filter options — label turns purple on hover
- [x] Form inputs — purple border on hover/focus
- [x] Trash button — turns red on hover

### Accessibility (WCAG AA)
- [x] Semantic HTML: `<nav>`, `<main>`, `<ul>`, `<li>`, `<address>`, `<header>`, `<h1>`–`<h3>`
- [x] All form fields linked via `<label htmlFor>`
- [x] All interactive elements are `<button>` elements
- [x] Delete Modal: `role="dialog"`, `aria-modal`, focus trapped, ESC closes
- [x] Filter dropdown: `role="listbox"`, `aria-multiselectable`, ESC closes
- [x] `focus-visible` ring on all interactive elements
- [x] `aria-label` on all icon-only buttons
- [x] `aria-live` regions for form errors and empty state
- [x] `aria-pressed` on theme toggle button
- [x] Keyboard navigable throughout (Tab, Enter, Space, Escape)

### Data Persistence
- [x] All invoices saved to `localStorage` via `InvoiceContext`
- [x] Theme preference saved to `localStorage` via `ThemeContext`
- [x] Sample data (7 invoices) pre-loaded on first visit

---

## 🎨 Design System

### Colour Tokens

| Token | Light | Dark |
|-------|-------|------|
| `--clr-purple` | `#7C5DFA` | `#7C5DFA` |
| `--clr-purple-light` | `#9277FF` | `#9277FF` |
| `--clr-bg` | `#F8F8FB` | `#141625` |
| `--clr-card` | `#FFFFFF` | `#1E2139` |
| `--clr-card-alt` | `#F9FAFE` | `#252945` |
| `--clr-sidebar` | `#373B53` | `#1E2139` |
| `--clr-text` | `#0C0E16` | `#FFFFFF` |
| `--clr-text-muted` | `#888EB0` | `#DFE3FA` |
| `--clr-border` | `#DFE3FA` | `#252945` |
| `--clr-paid` | `#33D69F` | `#33D69F` |
| `--clr-pending` | `#FF8F00` | `#FF8F00` |
| `--clr-danger` | `#EC5757` | `#EC5757` |

### Typography
- Font: **League Spartan** (loaded via Google Fonts in `index.html`)
- Weights used: 400, 500, 700

---

## 🏗 Architecture Notes

### State Management
- **No external library** — pure React Context + `useState`
- `ThemeContext` — single source of truth for dark/light mode
- `InvoiceContext` — single source of truth for invoice data
- Both contexts persist to `localStorage` automatically

### Routing
- **No router library** — simple view state in `App.jsx`
- `view` state: `'list'` | `'detail'`
- `formMode` state: `null` | `'new'` | `invoiceId`
- Clean, easy to swap for React Router if needed

### CSS Approach
- Single `index.css` with BEM-style class naming
- CSS custom properties for all design tokens
- `[data-theme="dark"]` attribute on `<html>` for dark mode
- No CSS-in-JS, no Tailwind — pure vanilla CSS
