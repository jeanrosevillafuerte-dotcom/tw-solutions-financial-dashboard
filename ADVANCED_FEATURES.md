# 🚀 Advanced Features & Extensions Guide

## Table of Contents
1. [Real-time Data Sync](#real-time-data-sync)
2. [Advanced Filtering & Search](#advanced-filtering--search)
3. [Charts & Visualizations](#charts--visualizations)
4. [Export Functionality](#export-functionality)
5. [User Authentication](#user-authentication)
6. [Multi-Company Support](#multi-company-support)
7. [Performance Optimization](#performance-optimization)
8. [Analytics & Tracking](#analytics--tracking)

---

## Real-time Data Sync

### Implement Auto-Refresh

```javascript
// In FinancialDashboard.jsx
const [refreshInterval, setRefreshInterval] = useState(60000); // 60 seconds

useEffect(() => {
  const interval = setInterval(() => {
    loadFinancialData();
  }, refreshInterval);

  return () => clearInterval(interval);
}, [refreshInterval]);

// Add refresh button
<button 
  onClick={() => loadFinancialData()}
  className="px-4 py-2 bg-cyan-500 text-white rounded hover:bg-cyan-600"
>
  🔄 Refresh Data
</button>
```

### Enable Live Notifications

```javascript
// Create a web worker for background sync
// src/workers/dataSync.js
setInterval(() => {
  fetch('/.netlify/functions/check-updates')
    .then(r => r.json())
    .then(data => {
      if (data.hasUpdates) {
        self.postMessage({ type: 'UPDATE', data });
      }
    });
}, 30000);

// In component
useEffect(() => {
  const worker = new Worker(new URL('../workers/dataSync.js', import.meta.url), {
    type: 'module'
  });

  worker.onmessage = (event) => {
    if (event.data.type === 'UPDATE') {
      showNotification('📊 New data available!');
      loadFinancialData();
    }
  };

  return () => worker.terminate();
}, []);
```

---

## Advanced Filtering & Search

### Add Search & Filter Component

```javascript
// src/components/SearchFilter.jsx
import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';

export function SearchFilter({ onFilter }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    minAmount: 0,
    maxAmount: Infinity,
    category: 'all'
  });

  const handleSearch = (value) => {
    setSearchTerm(value);
    onFilter({ ...filters, searchTerm: value });
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    onFilter({ ...filters, ...newFilters });
  };

  return (
    <div className="mb-6 space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-3 text-slate-400" size={20} />
        <input
          type="text"
          placeholder="Search accounts..."
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
        />
      </div>

      {/* Filter Controls */}
      <div className="flex gap-4 flex-wrap">
        <select
          value={filters.category}
          onChange={(e) => handleFilterChange({ ...filters, category: e.target.value })}
          className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
        >
          <option value="all">All Categories</option>
          <option value="assets">Assets</option>
          <option value="liabilities">Liabilities</option>
          <option value="equity">Equity</option>
          <option value="revenue">Revenue</option>
          <option value="expenses">Expenses</option>
        </select>

        <input
          type="number"
          placeholder="Min Amount"
          value={filters.minAmount}
          onChange={(e) => handleFilterChange({ ...filters, minAmount: Number(e.target.value) })}
          className="px-4 py-2 border border-slate-300 rounded-lg w-32"
        />

        <input
          type="number"
          placeholder="Max Amount"
          value={filters.maxAmount}
          onChange={(e) => handleFilterChange({ ...filters, maxAmount: Number(e.target.value) })}
          className="px-4 py-2 border border-slate-300 rounded-lg w-32"
        />
      </div>
    </div>
  );
}
```

### Filter Accounts

```javascript
function filterAccounts(accounts, filters) {
  return accounts.filter(account => {
    const matchesSearch = !filters.searchTerm || 
      account.name.toLowerCase().includes(filters.searchTerm.toLowerCase());
    
    const matchesAmount = 
      account.amount >= filters.minAmount && 
      account.amount <= filters.maxAmount;
    
    const matchesCategory = 
      filters.category === 'all' || 
      account.category === filters.category;
    
    return matchesSearch && matchesAmount && matchesCategory;
  });
}
```

---

## Charts & Visualizations

### Add Chart.js Integration

```bash
npm install chart.js react-chartjs-2
```

```javascript
// src/components/Charts.jsx
import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

export function AssetsChart({ assets }) {
  const data = {
    labels: assets.map(a => a.name.en),
    datasets: [{
      data: assets.map(a => a.amount),
      backgroundColor: [
        'rgba(59, 130, 246, 0.8)',
        'rgba(34, 197, 94, 0.8)',
        'rgba(168, 85, 247, 0.8)',
        'rgba(249, 115, 22, 0.8)',
        'rgba(236, 72, 153, 0.8)',
      ],
      borderColor: [
        'rgb(59, 130, 246)',
        'rgb(34, 197, 94)',
        'rgb(168, 85, 247)',
        'rgb(249, 115, 22)',
        'rgb(236, 72, 153)',
      ],
      borderWidth: 2,
    }]
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-lg font-bold mb-4">Assets Distribution</h3>
      <Pie data={data} options={{ responsive: true, maintainAspectRatio: true }} />
    </div>
  );
}

export function RevenueExpensesChart({ revenue, expenses }) {
  const data = {
    labels: ['Revenue', 'Expenses'],
    datasets: [{
      label: 'Amount ($)',
      data: [revenue, expenses],
      backgroundColor: [
        'rgba(34, 197, 94, 0.8)',
        'rgba(239, 68, 68, 0.8)',
      ],
      borderColor: [
        'rgb(34, 197, 94)',
        'rgb(239, 68, 68)',
      ],
      borderWidth: 2,
    }]
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-lg font-bold mb-4">Revenue vs Expenses</h3>
      <Bar data={data} options={{ responsive: true, indexAxis: 'y' }} />
    </div>
  );
}
```

---

## Export Functionality

### Add Export to PDF, Excel, CSV

```bash
npm install jspdf xlsx papaparse
```

```javascript
// src/utils/exportFunctions.js
import jsPDF from 'jspdf';
import XLSX from 'xlsx';
import Papa from 'papaparse';

// Export to PDF
export function exportToPDF(financialData) {
  const doc = new jsPDF();
  
  doc.setFontSize(20);
  doc.text('TW SOLUTIONS CORP', 14, 22);
  
  doc.setFontSize(14);
  doc.text('Financial Statements', 14, 32);
  
  let yPos = 42;
  
  // Balance Sheet
  doc.setFontSize(12);
  doc.text('Balance Sheet', 14, yPos);
  yPos += 10;
  
  financialData.balanceSheet.assets.forEach(asset => {
    doc.text(`${asset.name.en}: $${asset.amount.toLocaleString()}`, 20, yPos);
    yPos += 7;
  });
  
  // Add more sections...
  
  doc.save('TW_Solutions_Financial_Statements.pdf');
}

// Export to Excel
export function exportToExcel(financialData) {
  const workbook = XLSX.utils.book_new();
  
  // Balance Sheet
  const balanceSheetData = [
    ['BALANCE SHEET'],
    ['ASSETS'],
    ...financialData.balanceSheet.assets.map(a => [a.name.en, a.amount]),
    ['LIABILITIES'],
    ...financialData.balanceSheet.liabilities.map(l => [l.name.en, l.amount]),
    ['EQUITY'],
    ...financialData.balanceSheet.equity.map(e => [e.name.en, e.amount]),
  ];
  
  const balanceSheet = XLSX.utils.aoa_to_sheet(balanceSheetData);
  XLSX.utils.book_append_sheet(workbook, balanceSheet, 'Balance Sheet');
  
  // P&L
  const plData = [
    ['INCOME STATEMENT'],
    ['REVENUE'],
    ...financialData.profitLoss.revenue.map(r => [r.name.en, r.amount]),
    ['EXPENSES'],
    ...financialData.profitLoss.expenses.map(e => [e.name.en, e.amount]),
  ];
  
  const pl = XLSX.utils.aoa_to_sheet(plData);
  XLSX.utils.book_append_sheet(workbook, pl, 'Income Statement');
  
  XLSX.writeFile(workbook, 'TW_Solutions_Financial_Statements.xlsx');
}

// Export to CSV
export function exportToCSV(financialData) {
  const csvData = [
    ['Account', 'Amount', 'Category'],
    ...flattenAccounts(financialData).map(acc => [
      acc.name,
      acc.amount,
      acc.category
    ])
  ];
  
  const csv = Papa.unparse(csvData);
  downloadFile(csv, 'TW_Solutions_Financial_Data.csv', 'text/csv');
}

// Helper to download file
export function downloadFile(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}
```

### Add Export Buttons

```javascript
// In FinancialDashboard.jsx
<div className="flex gap-3 mb-6">
  <button 
    onClick={() => exportToPDF(sheetData)}
    className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 flex items-center gap-2"
  >
    📄 Export PDF
  </button>
  <button 
    onClick={() => exportToExcel(sheetData)}
    className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 flex items-center gap-2"
  >
    📊 Export Excel
  </button>
  <button 
    onClick={() => exportToCSV(sheetData)}
    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center gap-2"
  >
    📋 Export CSV
  </button>
</div>
```

---

## User Authentication

### Add Google OAuth Login

```bash
npm install @react-oauth/google
```

```javascript
// src/components/Login.jsx
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';

export function LoginComponent() {
  const [user, setUser] = useState(null);

  const handleSuccess = (credentialResponse) => {
    // Send token to backend
    const token = credentialResponse.credential;
    
    // Verify token and get user info
    fetch('/api/verify-token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token })
    })
    .then(r => r.json())
    .then(data => {
      setUser(data.user);
      localStorage.setItem('authToken', token);
    });
  };

  return (
    <GoogleOAuthProvider clientId="YOUR_GOOGLE_CLIENT_ID">
      {!user ? (
        <GoogleLogin onSuccess={handleSuccess} />
      ) : (
        <div>Welcome, {user.name}!</div>
      )}
    </GoogleOAuthProvider>
  );
}
```

### Protect Routes

```javascript
// src/components/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';

export function ProtectedRoute({ children }) {
  const token = localStorage.getItem('authToken');
  
  if (!token) {
    return <Navigate to="/login" />;
  }
  
  return children;
}
```

---

## Multi-Company Support

### Add Company Selector

```javascript
// src/components/CompanySelector.jsx
export function CompanySelector({ companies, onSelect }) {
  const [selected, setSelected] = useState(companies[0]);

  const handleSelect = (company) => {
    setSelected(company);
    onSelect(company);
  };

  return (
    <div className="flex gap-2 p-4 bg-white rounded-lg shadow">
      {companies.map(company => (
        <button
          key={company.id}
          onClick={() => handleSelect(company)}
          className={`px-4 py-2 rounded transition ${
            selected.id === company.id
              ? 'bg-cyan-500 text-white'
              : 'bg-slate-100 hover:bg-slate-200'
          }`}
        >
          {company.name}
        </button>
      ))}
    </div>
  );
}
```

### Store Multiple Sheets

```javascript
const companies = [
  { id: 1, name: 'TW Solutions', sheetId: 'SHEET_ID_1' },
  { id: 2, name: 'Tech Innovations', sheetId: 'SHEET_ID_2' },
  { id: 3, name: 'Global Trade', sheetId: 'SHEET_ID_3' },
];

async function loadCompanyData(sheetId) {
  return await fetchSheetData(sheetId);
}
```

---

## Performance Optimization

### Implement Caching

```javascript
// src/utils/cache.js
class FinancialDataCache {
  constructor(ttl = 5 * 60 * 1000) { // 5 minutes
    this.cache = new Map();
    this.ttl = ttl;
  }

  set(key, value) {
    this.cache.set(key, {
      value,
      timestamp: Date.now()
    });
  }

  get(key) {
    const item = this.cache.get(key);
    if (!item) return null;

    if (Date.now() - item.timestamp > this.ttl) {
      this.cache.delete(key);
      return null;
    }

    return item.value;
  }

  clear() {
    this.cache.clear();
  }
}

export const dataCache = new FinancialDataCache();
```

### Code Splitting

```javascript
// In App.jsx
import { lazy, Suspense } from 'react';

const FinancialDashboard = lazy(() => import('./components/FinancialDashboard'));
const Charts = lazy(() => import('./components/Charts'));

export default function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <FinancialDashboard />
    </Suspense>
  );
}
```

---

## Analytics & Tracking

### Add Google Analytics

```bash
npm install react-ga4
```

```javascript
// src/utils/analytics.js
import ReactGA from 'react-ga4';

export function initializeAnalytics() {
  ReactGA.initialize('G-XXXXXXXXXX');
}

export function trackPageView(page) {
  ReactGA.send({ hitType: 'pageview', page });
}

export function trackEvent(category, action, label) {
  ReactGA.event({
    category,
    action,
    label
  });
}
```

### Track User Actions

```javascript
// In FinancialDashboard.jsx
import { trackEvent } from './utils/analytics';

const toggleRow = (id) => {
  trackEvent('Dashboard', 'Expand Account', id);
  setExpandedRows(prev => ({
    ...prev,
    [id]: !prev[id]
  }));
};

const changeLanguage = (lang) => {
  trackEvent('Dashboard', 'Change Language', lang);
  setLanguage(lang);
};
```

---

## Testing

### Unit Tests with Vitest

```bash
npm install -D vitest @testing-library/react
```

```javascript
// src/utils/__tests__/googleSheetsAPI.test.js
import { describe, it, expect } from 'vitest';
import { parseJournalEntries, calculateTotal } from '../googleSheetsAPI';

describe('Financial Data Parsing', () => {
  it('should parse journal entries correctly', () => {
    const entries = [
      ['Date', 'Account', 'Debit', 'Credit'],
      ['2024-01-15', 'Cash', 1000, 0],
      ['2024-01-15', 'Revenue', 0, 1000]
    ];

    const result = parseJournalEntries(entries);
    expect(result).toHaveLength(2);
  });

  it('should calculate total correctly', () => {
    const accounts = [
      { amount: 1000 },
      { amount: 500 },
      { amount: 250 }
    ];

    expect(calculateTotal(accounts)).toBe(1750);
  });
});
```

---

## Deployment Checklist

- [ ] All environment variables configured
- [ ] Google Sheets API enabled
- [ ] API key restricted to Sheets API only
- [ ] `.env` file in `.gitignore`
- [ ] GitHub repository created
- [ ] Cloudflare project created
- [ ] GitHub integration enabled
- [ ] Build settings verified (Vite, `npm run build`)
- [ ] Environment variables set in Cloudflare
- [ ] Custom domain configured (optional)
- [ ] SSL certificate enabled
- [ ] Analytics tracking implemented
- [ ] Error logging configured
- [ ] Performance monitoring enabled

---

## Next Steps

1. **Add Database** - For historical data and audit logs
2. **Mobile App** - React Native for iOS/Android
3. **AI Insights** - Use OpenAI to generate financial analysis
4. **Notifications** - Alert users to anomalies
5. **Collaboration** - Real-time collaborative editing
6. **Webhooks** - Trigger actions on data changes
7. **Backup** - Automated daily backups to cloud storage

---

This completes your financial dashboard setup! 🚀
