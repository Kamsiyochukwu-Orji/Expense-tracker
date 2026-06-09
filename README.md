# 💰 Expense Tracker

A **production-grade expense tracking application** built with React, TypeScript, and Tailwind CSS. Manage your finances with ease using a modern, responsive interface.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![React](https://img.shields.io/badge/React-18.2+-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2+-3178c6)

## ✨ Features

### 💳 Transaction Management
- **Add Transactions**: Record income and expenses with descriptions, amounts, categories, and dates
- **Edit Transactions**: Modify any transaction details on the fly
- **Delete Transactions**: Remove transactions with confirmation dialog
- **Transaction History**: Clean, organized view of all transactions with sorting and details

### 📊 Dashboard Summary
- **Total Income**: Sum of all income transactions for the current month
- **Total Expenses**: Sum of all expense transactions for the current month
- **Balance Calculation**: Quick overview of your net income/expenses
- **Visual Cards**: Color-coded summary cards (green for income, red for expenses, blue for balance)

### 🏷️ Categories
**8 Expense Categories:**
- Food & Dining
- Transportation
- Shopping
- Entertainment
- Utilities
- Healthcare
- Education
- Other

**4 Income Categories:**
- Salary
- Freelance
- Investment
- Other

### 💵 Budget Management
- **Set Monthly Budget Limits**: Define spending limits for each expense category
- **Budget Alerts**: Visual progress bars showing spending vs. budget
- **Color-Coded Warnings**:
  - 🟢 Green: 0-80% of budget (healthy spending)
  - 🟡 Amber: 80-100% of budget (approaching limit)
  - 🔴 Red: Over 100% of budget (exceeded limit)
- **Real-time Tracking**: Budget status updates instantly as you add transactions

### 🔍 Advanced Filtering
- **Filter by Type**: Show all, income only, or expenses only
- **Filter by Category**: Isolate transactions from specific categories
- **Filter by Date Range**: View transactions within a specific time period
- **Reset Filters**: Quick button to clear all filters at once

### 📥 Data Export
- **Export as JSON**: Complete backup of all transactions and budget limits
- **Export as CSV**: Transaction data in spreadsheet format for Excel/Sheets
- **Timestamped Files**: Auto-dated exports (e.g., `expense-tracker-2024-06-08.json`)

### 💾 Data Persistence
- **Local Storage**: All data saved automatically to browser's local storage
- **No Server Required**: Works completely offline
- **Data Retention**: Persists across browser sessions and page refreshes
- **Automatic Saves**: Changes saved instantly

### 🌓 Dark Mode
- **System Detection**: Automatically detects your OS dark mode preference
- **Manual Toggle**: Can be overridden if needed
- **Full Support**: All components styled for both light and dark modes
- **Smooth Transitions**: Professional dark mode implementation

### 📱 Responsive Design
- **Mobile Optimized**: Perfect experience on phones, tablets, and desktops
- **Touch Friendly**: Large touch targets for mobile devices
- **Adaptive Layout**: Grid system adapts to all screen sizes
- **Fast Load Times**: Optimized for slow connections

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation (5 minutes)

```bash
# 1. Clone or download the project
git clone <repository-url>
cd expense-tracker

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📦 Dependencies

### Core Dependencies
- **react** (^18.2.0) - UI library
- **react-dom** (^18.2.0) - DOM rendering
- **typescript** (^5.2.2) - Type safety
- **lucide-react** (^0.294.0) - Icon library

### Development Dependencies
- **vite** (^5.0.8) - Build tool
- **@vitejs/plugin-react** - React plugin for Vite
- **@types/react** - React TypeScript definitions
- **@types/react-dom** - React DOM TypeScript definitions
- **tailwindcss** (^3.3.6) - Styling framework
- **postcss** (^8.4.32) - CSS processor
- **autoprefixer** (^10.4.16) - CSS vendor prefixes

### Total Bundle Size
- **~100-150KB** gzipped
- **~300-400KB** uncompressed
- Fast load times on all connections

## 💻 Project Structure

```
expense-tracker/
├── src/
│   ├── ExpenseTracker.tsx      # Main component (all features)
│   ├── App.tsx                 # App wrapper
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles + Tailwind
├── public/                     # Static assets
├── index.html                  # HTML entry point
├── package.json                # Dependencies & scripts
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
├── vite.config.ts              # Vite configuration
├── tsconfig.json               # TypeScript configuration
├── tsconfig.node.json          # TS config for Node files
├── .gitignore                  # Git ignore patterns
└── README.md                   # This file
```

## 🎯 How to Use

### Adding a Transaction

1. Fill the **"Add Transaction"** form:
   - **Description**: What did you spend on? (e.g., "Groceries")
   - **Amount**: How much? (e.g., "45.99")
   - **Type**: Income or Expense
   - **Category**: Choose from predefined categories
   - **Date**: When did this transaction occur?

2. Click **"Add Transaction"** button
3. Transaction appears immediately in history and dashboard updates

### Setting a Budget Limit

1. Go to **"Set Budget Limit"** section
2. Select:
   - **Category**: Which expense category?
   - **Monthly Limit**: What's your maximum? (e.g., "$200.00")
   - **Month**: Which month? (defaults to current)
3. Click **"Set Budget Limit"**
4. Budget progress bars appear in dashboard

### Viewing Dashboard

1. Click **"Dashboard"** tab
2. See summary cards:
   - Total income for the month
   - Total expenses for the month
   - Your balance (income - expenses)
3. Scroll down to see budget alerts with progress bars

### Filtering Transactions

1. Click **"Transactions"** tab
2. Use filter panel on the left:
   - Select transaction **Type** (All/Income/Expense)
   - Select **Category**
   - Set **Date Range** (optional)
3. Results update instantly
4. Click **"Reset Filters"** to clear all

### Editing a Transaction

1. Click the **edit icon** (pencil) on any transaction
2. Form populates with transaction details
3. Modify any field
4. Click **"Update"** button
5. Changes saved immediately

### Deleting a Transaction

1. Click the **delete icon** (trash) on any transaction
2. Confirm deletion in dialog
3. Transaction removed from history and totals update

### Exporting Data

**As JSON (for backup):**
1. Click **"Export JSON"** at the top
2. File downloads: `expense-tracker-YYYY-MM-DD.json`
3. Contains all transactions and budget limits

**As CSV (for spreadsheet):**
1. Click **"Export CSV"** at the top
2. File downloads: `expense-tracker-YYYY-MM-DD.csv`
3. Open in Excel, Google Sheets, etc.

## 🔧 Development

### Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Type check without emitting
npx tsc --noEmit
```

### Customizing Categories

Edit `ExpenseTracker.tsx` and find these arrays:

```typescript
const EXPENSE_CATEGORIES = [
  'Food & Dining',
  'Transportation',
  // Add your categories here
];

const INCOME_CATEGORIES = [
  'Salary',
  'Freelance',
  // Add your categories here
];
```

### Changing Colors

Search for Tailwind color classes and modify:

```typescript
// Example: Change blue theme to red
className="bg-blue-600"  // Change to "bg-red-600"
```

Common color options:
- `bg-red-600` - Red
- `bg-green-600` - Green
- `bg-blue-600` - Blue
- `bg-purple-600` - Purple
- `bg-yellow-600` - Yellow
- `bg-pink-600` - Pink

### Adjusting Budget Alert Thresholds

In `DashboardSummary` component, find:

```typescript
alert!.percentage > 100
  ? 'bg-red-500'
  : alert!.percentage > 80  // ← Change 80 to your threshold
  ? 'bg-amber-500'
  : 'bg-green-500'
```

Change `80` to your desired percentage (e.g., `75`, `90`).

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Drag and drop the 'dist' folder to Netlify
```

### Deploy to GitHub Pages

```bash
npm install -D gh-pages
# Add to package.json:
# "deploy": "npm run build && gh-pages -d dist"
npm run deploy
```

## 🔐 Data Privacy & Security

✅ **All data stays on your device**
- No server-side storage
- No cloud sync
- No tracking or analytics
- No account required

⚠️ **Important Notes:**
- Data stored in browser's localStorage
- Clearing browser cache deletes data
- Incognito/Private mode doesn't persist data
- Export JSON regularly for backup

## 🐛 Troubleshooting

### Issue: Styles not applying
**Solution:** Verify Tailwind CSS is installed:
```bash
npm list tailwindcss
```

### Issue: Icons not showing
**Solution:** Reinstall lucide-react:
```bash
npm install lucide-react
```

### Issue: Data disappears after refresh
**Solution:** Normal in Incognito mode. Use regular browsing mode for persistence.

### Issue: "Cannot find module" errors
**Solution:** Clear node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Port 5173 already in use
**Solution:** Use different port:
```bash
npm run dev -- --port 3000
```

## 📈 Future Enhancement Ideas

- 📊 **Charts & Analytics**: Visualize spending with charts
- 🔄 **Recurring Transactions**: Auto-generate monthly bills
- 💱 **Multi-Currency**: Convert between currencies
- 👥 **Multi-User**: Shared budgets and family tracking
- 📱 **Mobile App**: Native iOS/Android apps
- ☁️ **Cloud Sync**: Cross-device synchronization
- 🔔 **Notifications**: Push notifications for budget alerts
- 💾 **Database**: Backend for data persistence

## 📚 Technologies Used

- **React 18** - Latest React version with hooks
- **TypeScript** - Full type safety
- **Tailwind CSS** - Utility-first styling
- **Lucide Icons** - Beautiful, lightweight icons
- **Vite** - Next-generation build tool
- **LocalStorage API** - Browser-based persistence

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev)
- [Vite Guide](https://vitejs.dev/guide)

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 💡 Tips & Tricks

1. **Keyboard Shortcuts:**
   - `Tab` - Navigate between form fields
   - `Enter` - Submit form
   - `Escape` - Cancel editing

2. **Data Backup:**
   - Export JSON monthly for safe backup
   - Keep multiple export files

3. **Budget Planning:**
   - Set conservative limits initially
   - Adjust based on actual spending
   - Review monthly to optimize

4. **Organization:**
   - Use consistent description names
   - Assign correct categories
   - Update budget limits regularly

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review console errors (F12 → Console)
3. Verify all dependencies are installed
4. Check for typos in file names (case-sensitive)

## ⭐ Acknowledgments

Built with ❤️ using modern web technologies.

---

**Happy tracking, dawg!** 💰📊

Made with React ⚛️ | Styled with Tailwind 🎨 | Powered by Vite ⚡
