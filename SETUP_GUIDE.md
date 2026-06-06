# TW SOLUTIONS CORP - Financial Dashboard Setup Guide

## 📋 Overview
This is a bilingual (English/Chinese) financial dashboard that displays:
- Balance Sheet
- Profit & Loss Statement
- Cash Flow Statement

All data is pulled from a Google Sheet and deployed globally via Cloudflare.

---

## 🚀 Quick Start

### Step 1: Set Up Google Sheets
1. Create a new Google Sheet or use your existing one: https://sheets.google.com
2. Name it: `TW Solutions Financial Data`

**Sheet Tabs to Create:**
- `Journal_Entries` (source data)
- `Balance_Sheet`
- `Income_Statement`
- `Cash_Flow`

**Journal Entries Format:**
```
Date | Account | Debit | Credit | Description
2024-01-15 | Cash | 150000 | | Bank Deposit
2024-01-15 | Revenue | | 85000 | Sales Invoice
```

3. **Make the Sheet Public:**
   - Click "Share" → "Change to anyone with the link"
   - Copy the Sheet ID from the URL:
     ```
     https://docs.google.com/spreadsheets/d/{SHEET_ID}/edit
     ```

### Step 2: Connect Google Sheets to Your App

In the React component, update the `fetchGoogleSheet()` function with your Sheet ID:

```javascript
const GOOGLE_SHEET_ID = "YOUR_SHEET_ID_HERE";
const GOOGLE_API_KEY = "YOUR_GOOGLE_API_KEY";

async function fetchGoogleSheet() {
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${GOOGLE_SHEET_ID}/values/Journal_Entries?key=${GOOGLE_API_KEY}`;
  const response = await fetch(url);
  const data = await response.json();
  return parseJournalEntries(data.values);
}
```

**To Get a Google API Key:**
1. Go to: https://console.cloud.google.com/
2. Create a new project
3. Enable "Google Sheets API"
4. Create credentials (API Key) for web applications
5. Copy the API key into your environment variable

### Step 3: Set Up GitHub Repository

```bash
# Clone or initialize your repo
git clone https://github.com/your-username/tw-solutions-financial-dashboard.git
cd tw-solutions-financial-dashboard

# Install dependencies
npm install

# Project structure
tw-solutions-financial-dashboard/
├── src/
│   ├── components/
│   │   └── FinancialDashboard.jsx
│   ├── utils/
│   │   └── googleSheetsAPI.js
│   ├── App.jsx
│   └── index.css
├── public/
│   └── index.html
├── .env.example
├── package.json
├── vite.config.js
└── README.md
```

### Step 4: Create Environment Variables

Create `.env` file in root:
```
VITE_GOOGLE_SHEET_ID=YOUR_SHEET_ID_HERE
VITE_GOOGLE_API_KEY=YOUR_API_KEY_HERE
```

Create `.env.example`:
```
VITE_GOOGLE_SHEET_ID=
VITE_GOOGLE_API_KEY=
```

Add to `.gitignore`:
```
.env
.env.local
node_modules/
dist/
```

### Step 5: Deploy to Cloudflare Pages

**Option A: Using GitHub Integration (Recommended)**

1. Push your code to GitHub:
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. Go to Cloudflare Dashboard: https://dash.cloudflare.com/
3. Select "Workers & Pages" → "Pages"
4. Click "Create application" → "Connect to Git"
5. Select your GitHub repository
6. Build settings:
   - Framework: `Vite`
   - Build command: `npm run build`
   - Build output directory: `dist`
7. Set environment variables in Cloudflare:
   - `VITE_GOOGLE_SHEET_ID`
   - `VITE_GOOGLE_API_KEY`
8. Deploy!

**Option B: Using Wrangler CLI**

```bash
# Install Wrangler
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Build the project
npm run build

# Deploy
wrangler pages deploy dist/
```

---

## 📊 Google Sheets Integration Details

### A. Using Apps Script for Real-time Updates

Create an Apps Script to automatically calculate totals:

```javascript
function updateFinancialStatements() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const journalSheet = ss.getSheetByName("Journal_Entries");
  const balanceSheet = ss.getSheetByName("Balance_Sheet");
  
  // Get all journal entries
  const data = journalSheet.getDataRange().getValues();
  
  // Calculate account balances
  const accountTotals = {};
  for (let i = 1; i < data.length; i++) {
    const account = data[i][1];
    const debit = data[i][2] || 0;
    const credit = data[i][3] || 0;
    
    if (!accountTotals[account]) {
      accountTotals[account] = { debit: 0, credit: 0 };
    }
    accountTotals[account].debit += debit;
    accountTotals[account].credit += credit;
  }
  
  // Update Balance Sheet
  updateAccountTotals(balanceSheet, accountTotals);
}

function doGet() {
  return HtmlService.createHtmlOutput('Financial data updated');
}
```

To set this up:
1. Open your Google Sheet
2. Click "Extensions" → "Apps Script"
3. Paste the code above
4. Click "Deploy" → "New deployment"
5. Set trigger to run on form submission or schedule

### B. API Endpoint Structure

Your component will query data like this:

```javascript
// Get Balance Sheet
https://sheets.googleapis.com/v4/spreadsheets/{SHEET_ID}/values/Balance_Sheet

// Get Income Statement
https://sheets.googleapis.com/v4/spreadsheets/{SHEET_ID}/values/Income_Statement

// Get Cash Flow
https://sheets.googleapis.com/v4/spreadsheets/{SHEET_ID}/values/Cash_Flow
```

---

## 🔧 Key Features

### 1. Bilingual Support (English/Chinese)
- Click the language toggle button in the top-right
- All account names and labels auto-switch
- Add more languages in the `translations` object

### 2. Clickable Line Items
- Click any account to expand and see transactions
- Shows date, description, and amount for each entry
- Color-coded by section (Assets=Blue, Liabilities=Red, etc.)

### 3. Real-time Calculation
- Totals are automatically calculated from transactions
- Net Income = Revenue - Expenses
- Cash Flow updates based on operating/investing/financing activities

### 4. Professional Design
- Gradient backgrounds (slate/blue theme)
- Responsive layout (mobile-friendly)
- Sticky header and navigation
- Loading states and error handling

---

## 📱 Customization Guide

### Change Company Name
In the component, update:
```javascript
translations: {
  en: {
    company: 'YOUR COMPANY NAME',
    // ...
  },
  zh: {
    company: '你的公司名称',
    // ...
  }
}
```

### Add More Accounts
Extend the `mockFinancialData` structure:
```javascript
assets: [
  {
    id: 'new_asset',
    name: { en: 'Account Name', zh: '账户名称' },
    amount: 100000,
    transactions: [
      { date: '2024-01-15', description: { en: 'Desc', zh: '描述' }, amount: 100000 }
    ]
  }
]
```

### Change Colors
Update the Tailwind classes:
```javascript
// For Assets section (currently blue)
className="bg-gradient-to-r from-blue-50 to-cyan-50"

// Change to purple:
className="bg-gradient-to-r from-purple-50 to-pink-50"
```

---

## 🔐 Security Best Practices

1. **Never commit `.env` file** - Add to `.gitignore`
2. **Restrict API Key** - In Google Cloud Console:
   - Restrict to "Sheets API" only
   - Add HTTP referrer restrictions to your Cloudflare domain
3. **Use service accounts for production** instead of API keys
4. **Rotate credentials** periodically

---

## 📡 Cloudflare Configuration

### DNS Setup
If you have a custom domain:
1. Point nameservers to Cloudflare
2. Go to "Pages" → your project → "Custom domain"
3. Add your domain (e.g., dashboard.twsolutions.com)

### Caching & Performance
In your `wrangler.toml`:
```toml
[env.production]
routes = [
  { pattern = "example.com", zone_name = "example.com" }
]

[build.upload]
format = "service-worker"

[cache]
default_ttl = 300
```

### Environment-specific Variables
```bash
# Production
wrangler pages deploy dist/ --project-name tw-solutions-dashboard

# Staging
wrangler pages deploy dist/ --env staging --project-name tw-solutions-dashboard-staging
```

---

## 🐛 Troubleshooting

### "Google Sheets API not found"
- Check API key is valid
- Verify "Google Sheets API" is enabled in Google Cloud Console
- Check sheet is shared publicly

### "CORS Error"
- Cloudflare handles CORS automatically
- If still having issues, check Sheets API is using public access

### Numbers not showing
- Verify journal entries format matches expected structure
- Check sheet tabs are named exactly as referenced in code
- Open browser DevTools (F12) → Network tab to see API response

### Deployment fails on Cloudflare
- Check `npm run build` works locally first
- Verify all environment variables are set in Cloudflare dashboard
- Check build output directory is set to `dist/`

---

## 📚 Useful Resources

- **Google Sheets API Docs:** https://developers.google.com/sheets/api
- **Cloudflare Pages Docs:** https://developers.cloudflare.com/pages/
- **React Documentation:** https://react.dev
- **Tailwind CSS:** https://tailwindcss.com

---

## 🤝 Support

For issues:
1. Check the troubleshooting section above
2. Review Google Sheets API documentation
3. Check Cloudflare Pages deployment logs
4. Verify environment variables are correctly set

---

## 📄 License

This dashboard is proprietary to TW SOLUTIONS CORP.

---

**Last Updated:** January 2024
**Version:** 1.0
