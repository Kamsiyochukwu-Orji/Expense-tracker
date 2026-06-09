# Expense Tracker - Setup Guide

## 📋 Project Overview

This is a **full-featured expense tracker** built with React + TypeScript featuring:
- ✅ Add income and expenses
- ✅ Multiple categories (8 expense categories, 4 income categories)
- ✅ Transaction history with edit/delete functionality
- ✅ Dashboard with summary cards
- ✅ Advanced filtering (by type, category, date range)
- ✅ Monthly budget limits with visual progress bars
- ✅ Budget alerts (warns when spending exceeds 80%, alerts when exceeded)
- ✅ Export data as JSON or CSV
- ✅ Dark mode support (auto-detects system preference)
- ✅ Local storage persistence
- ✅ Responsive design (mobile, tablet, desktop)

---

## 🚀 Quick Start

### Step 1: Create a New React + Vite + TypeScript Project

```bash
npm create vite@latest expense-tracker -- --template react-ts
cd expense-tracker
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs:
- `react` - UI library
- `react-dom` - React rendering
- `typescript` - Type safety

### Step 3: Install Additional Dependencies

```bash
npm install lucide-react
```

**lucide-react** - Beautiful icon library for React (no external dependencies, ship as JSX)

### Step 4: Update Tailwind CSS Setup

Vite template may or may not include Tailwind. If not:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

**Configure tailwind.config.js:**
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
  darkMode: 'class',
}
```

**Add to src/index.css:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## 📦 Complete Dependencies List

### Core Dependencies (Already in Vite template)
```bash
npm install react@^18.0.0 react-dom@^18.0.0
```

### UI & Styling
```bash
npm install tailwindcss lucide-react
```

### Dev Dependencies
```bash
npm install -D typescript @types/react @types/react-dom vite
npm install -D tailwindcss postcss autoprefixer
```

### Optional (for enhanced features)
```bash
# If you want to add date utilities
npm install date-fns

# If you want UUID generation instead of Math.random()
npm install uuid
npm install -D @types/uuid
```

---

## 📝 Installation Steps Summary

```bash
# 1. Create project
npm create vite@latest expense-tracker -- --template react-ts
cd expense-tracker

# 2. Install dependencies
npm install lucide-react

# 3. Setup Tailwind
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# 4. (Optional) Add date utilities
npm install date-fns uuid

# 5. Verify installation
npm run dev
```

---

## 📂 Project Structure

```
expense-tracker/
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   └── ExpenseTracker.tsx (the component file)
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🔧 Setup Instructions

### 1. Replace the App Component

Replace your `src/App.tsx` with:

```tsx
import ExpenseTracker from './ExpenseTracker'

function App() {
  return <ExpenseTracker />
}

export default App
```

Or copy the entire `ExpenseTracker.tsx` content into your `src/App.tsx`.

### 2. Ensure Tailwind CSS is Imported

In `src/main.tsx`, make sure:
```tsx
import './index.css'
```

### 3. Update index.css

Make sure your `src/index.css` contains:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Optional: customize base styles */
html {
  @apply scroll-smooth;
}
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🎯 Features Overview

### 1. **Add Transactions**
- Add income or expenses
- Select from predefined categories
- Set custom descriptions and amounts
- Date picker for when the transaction occurred

### 2. **Transaction History**
- View all transactions in a clean table format
- Each transaction shows: description, category, date, amount
- Quick edit and delete buttons

### 3. **Dashboard Summary**
- **Total Income**: Sum of all income transactions in current month
- **Total Expense**: Sum of all expense transactions in current month
- **Balance**: Income minus expenses
- **Budget Alerts**: Visual progress bars for each category's budget

### 4. **Categories**

**Expense Categories:**
- Food & Dining
- Transportation
- Shopping
- Entertainment
- Utilities
- Healthcare
- Education
- Other

**Income Categories:**
- Salary
- Freelance
- Investment
- Other

### 5. **Edit & Delete**
- Click the edit icon to modify any transaction
- Delete transactions with confirmation
- Changes reflect immediately

### 6. **Filters**
- Filter by transaction type (All, Income, Expense)
- Filter by category
- Filter by date range (start and end date)
- Reset filters button

### 7. **Budget Limits**
- Set monthly budget limits for any expense category
- Visual progress bars show spending vs limit
- Color coding:
  - 🟢 Green: Under 80% of budget
  - 🟡 Amber: 80-99% of budget
  - 🔴 Red: Over 100% of budget

### 8. **Export Data**
- **Export as JSON**: Full backup of all data (transactions + budget limits)
- **Export as CSV**: Transaction data in spreadsheet format
- Downloads are timestamped (e.g., `expense-tracker-2024-06-08.json`)

### 9. **Data Persistence**
- All data saved to browser's local storage automatically
- Data persists across browser sessions
- No server required

### 10. **Dark Mode**
- Automatically detects system preference
- Apply dark mode via `prefers-color-scheme`
- Manual toggle possible with Tailwind `dark:` classes

---

## 🖥️ Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking (if using tsc)
npx tsc --noEmit
```

---

## 🎨 Customization Guide

### Change Colors
Edit the gradient backgrounds in components. For example, in `TransactionForm`:

```tsx
// Change from blue-600 to your color
className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800"
```

### Modify Categories
In the component, find the category arrays:

```tsx
const EXPENSE_CATEGORIES = [
  'Food & Dining',
  'Transportation',
  // ... add your own
];

const INCOME_CATEGORIES = [
  'Salary',
  // ... add your own
];
```

### Adjust Budget Alert Thresholds
Find the budget alerts section in `DashboardSummary`:

```tsx
// Current: 80% = amber, 100% = red
alert!.percentage > 100 ? 'bg-red-500' : alert!.percentage > 80 ? 'bg-amber-500' : 'bg-green-500'
```

---

## 📱 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🔐 Data Privacy

- **All data stays on your device** - stored in browser's localStorage
- **No server or cloud** - no data leaves your machine
- **Local backup** - export JSON for manual backups
- **Clear data** - open DevTools → Application → Local Storage → Clear

---

## 🐛 Troubleshooting

### Issue: Styles not applying
**Solution:** Make sure Tailwind CSS is installed and `@tailwind` directives are in `index.css`

### Issue: Icons not showing
**Solution:** Make sure `lucide-react` is installed: `npm install lucide-react`

### Issue: Data disappears after refresh
**Solution:** Check browser's localStorage settings. Incognito mode doesn't persist localStorage.

### Issue: TypeScript errors
**Solution:** Run `npx tsc --noEmit` to check for type issues. Make sure you have `@types/react` and `@types/react-dom` installed.

---

## 📊 Example Usage

1. **Add an expense:**
   - Click "Add Transaction" form
   - Fill: Description = "Groceries", Amount = "50.00", Type = "Expense", Category = "Food & Dining"
   - Click "Add Transaction"

2. **Set a budget limit:**
   - In "Set Budget Limit" form
   - Select: Category = "Food & Dining", Limit = "200.00", Month = "June 2024"
   - Click "Set Budget Limit"

3. **Filter transactions:**
   - Go to Transactions tab
   - Use the filter panel to filter by type, category, or date range

4. **Export data:**
   - Click "Export JSON" or "Export CSV" at the top
   - File downloads to your computer

---

## 🚀 Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag dist/ folder to Netlify
```

---

## 📝 Notes

- This is a client-side only application - no backend required
- Data is stored in the browser's localStorage (max ~5-10MB)
- For large datasets or multi-device sync, consider adding a backend
- The component is self-contained and can be integrated into larger projects

---

## 📞 Support

If you encounter any issues:
1. Check the console for error messages (F12 → Console)
2. Verify all dependencies are installed: `npm list`
3. Clear node_modules and reinstall: `rm -rf node_modules && npm install`
4. Try clearing browser cache and localStorage

Happy tracking! 💰📊
