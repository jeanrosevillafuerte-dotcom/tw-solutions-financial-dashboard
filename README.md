# 🏢 TW Solutions Corp - Financial Dashboard

A professional, bilingual financial dashboard application that displays **Balance Sheet**, **Profit & Loss Statement**, and **Cash Flow Analysis** with real-time data from Google Sheets.

**Language:** English & 中文 (Chinese)  
**Status:** ✅ Production Ready

---

## 📊 Features

### Core Financial Statements
- **Balance Sheet** - Assets, Liabilities, & Equity
- **Profit & Loss** - Revenue, Expenses, Net Income
- **Cash Flow** - Operating, Investing, & Financing Activities

### User Experience
- ✨ **Bilingual Interface** - Toggle between English and Chinese
- 🖱️ **Interactive Details** - Click any line item to see transaction details
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🎨 **Professional Styling** - Color-coded sections with smooth animations
- 🔄 **Real-time Updates** - Data syncs directly from Google Sheets
- ♿ **Accessible** - WCAG compliant, keyboard navigable

### Technical Features
- ⚡ **Fast Performance** - Optimized React with Vite
- 🌍 **Global CDN** - Deployed on Cloudflare Pages
- 🔐 **Secure** - Environment variables for API keys
- 📦 **Modern Stack** - React 18, Tailwind CSS, Lucide Icons
- 🚀 **Easy Deployment** - One-click GitHub integration

---

## 🎯 Quick Start (5 minutes)

### 1. Create Google Sheet
```
1. Go to https://sheets.google.com
2. Create new sheet: "TW Solutions Financial Data"
3. Create these tabs:
   - Journal_Entries
   - Account_Mapping
```

### 2. Format Journal Entries
**In the "Journal_Entries" tab:**
```
Date           | Account              | Debit   | Credit  | Description
2024-01-15     | Cash                 | 150000  |         | Bank Deposit
2024-01-15     | Revenue              |         | 85000   | Sales Invoice
2024-01-20     | Accounts Receivable  | 85000   |         | Invoice A001
```

### 3. Set Up Account Mapping
**In the "Account_Mapping" tab:**
```
Account Name              | Category
Cash                      | assets
Accounts Receivable       | assets
Inventory                 | assets
Equipment                 | assets
Accounts Payable          | liabilities
Short-term Debt           | liabilities
Share Capital             | equity
Retained Earnings         | equity
Product Sales             | revenue
Service Revenue           | revenue
Cost of Goods Sold        | expenses
Operating Expenses        | expenses
```

### 4. Get Google API Key
1. Go to https://console.cloud.google.com/
2. Create new project
3. Enable "Google Sheets API"
4. Create API Key (Credentials)
5. Copy the key

### 5. Clone & Deploy
```bash
# Clone repository
git clone https://github.com/your-username/tw-solutions-financial-dashboard.git
cd tw-solutions-financial-dashboard

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Edit .env and add:
# VITE_GOOGLE_SHEET_ID=your_sheet_id_here
# VITE_GOOGLE_API_KEY=your_api_key_here

# Test locally
npm run dev

# Push to GitHub
git add .
git commit -m "Initial commit"
git push origin main
```

### 6. Deploy to Cloudflare
1. Go to https://dash.cloudflare.com/
2. Click **Workers & Pages** → **Pages**
3. Click **Create application** → **Connect to Git**
4. Select your GitHub repository
5. Build settings:
   - **Framework:** Vite
   - **Build command:** `npm run build`
   - **Build output:** `dist`
6. Add environment variables in Cloudflare dashboard:
   - `VITE_GOOGLE_SHEET_ID`
   - `VITE_GOOGLE_API_KEY`
7. Click **Deploy**

Done! 🎉 Your dashboard is live!

---

## 📁 Project Structure

```
tw-solutions-financial-dashboard/
├── src/
│   ├── components/
│   │   └── FinancialDashboard.jsx    # Main dashboard component
│   ├── utils/
│   │   └── googleSheetsAPI.js        # Google Sheets integration
│   ├── App.jsx                        # App wrapper
│   ├── App.css                        # Global styles
│   └── main.jsx                       # React entry point
├── public/
│   └── index.html                     # HTML entry point
├── .env.example                       # Environment template
├── .gitignore                         # Git ignore rules
├── package.json                       # Dependencies
├── vite.config.js                     # Vite configuration
├── tailwind.config.js                 # Tailwind CSS config
├── postcss.config.js                  # PostCSS config
├── wrangler.toml                      # Cloudflare config
└── README.md                          # This file
```

---

## 🔧 Configuration

### Environment Variables
Create `.env` in project root:
```bash
VITE_GOOGLE_SHEET_ID=1a2b3c4d5e6f7g8h9i0j
VITE_GOOGLE_API_KEY=AIzaSyD-example-key-here
```

### Google Sheets Setup

**Make Your Sheet Public:**
1. Open your Google Sheet
2. Click **Share**
3. Change to **"Anyone with the link"**
4. Copy the Sheet ID from URL: `https://docs.google.com/spreadsheets/d/{SHEET_ID}/edit`

**Expected Tab Names:**
- `Journal_Entries` - Source transaction data
- `Account_Mapping` - Account names to categories
- `Balance_Sheet` - (Optional) Pre-calculated balances
- `Income_Statement` - (Optional) Pre-calculated P&L
- `Cash_Flow` - (Optional) Pre-calculated cash flow

---

## 🎨 Customization

### Change Company Name
Edit `FinancialDashboard.jsx`:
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
Extend the data structure in `FinancialDashboard.jsx`:
```javascript
const mockFinancialData = {
  balanceSheet: {
    assets: [
      {
        id: 'new_account',
        name: { en: 'Account Name', zh: '账户名称' },
        amount: 100000,
        transactions: [
          { date: '2024-01-15', description: { en: 'Desc', zh: '描述' }, amount: 100000 }
        ]
      }
    ],
    // ...
  }
}
```

### Change Color Theme
Update Tailwind classes in components:
```javascript
// Blue theme (default)
className="bg-gradient-to-r from-blue-50 to-cyan-50"

// Purple theme
className="bg-gradient-to-r from-purple-50 to-pink-50"

// Green theme
className="bg-gradient-to-r from-green-50 to-emerald-50"
```

---

## 📊 How It Works

### Data Flow
```
Google Sheets (Journal Entries)
         ↓
  Parse & Categorize
         ↓
  Calculate Balances
         ↓
  Build Statements
         ↓
  Render in React
         ↓
  Deploy on Cloudflare
```

### API Integration
The app fetches data from Google Sheets API:
```javascript
GET https://sheets.googleapis.com/v4/spreadsheets/{SHEET_ID}/values/Journal_Entries?key={API_KEY}
```

Parsed journal entries are transformed into financial statements:
- **Assets** = All accounts tagged as "assets"
- **Liabilities** = All accounts tagged as "liabilities"
- **Equity** = All accounts tagged as "equity"
- **Revenue** = All accounts tagged as "revenue"
- **Expenses** = All accounts tagged as "expenses"

---

## 🚀 Deployment Options

### Option 1: Cloudflare Pages (Recommended)
Automatic deployment from GitHub, free HTTPS, global CDN.

**Steps:**
1. Push code to GitHub
2. Connect repo in Cloudflare Pages
3. Set environment variables
4. Deploy

### Option 2: Vercel
Alternative to Cloudflare Pages, similar setup.

```bash
npm install -g vercel
vercel
```

### Option 3: Manual Deploy
```bash
npm run build
wrangler pages deploy dist/
```

---

## 🔐 Security

### API Key Protection
- ✅ Keys stored in `.env` (never in repo)
- ✅ `.env` added to `.gitignore`
- ✅ Environment variables set in Cloudflare dashboard
- ✅ API key has restricted permissions (Sheets API only)

### Google Sheets Security
1. Keep sheet public (read-only for API)
2. Use API keys instead of OAuth for simpler setup
3. Optionally restrict API key to specific referrers
4. For sensitive data, use service account authentication

---

## 📱 Browser Support
- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🐛 Troubleshooting

### "API Key not found"
```bash
# Check .env file exists
ls -la .env

# Verify key is set
echo $VITE_GOOGLE_SHEET_ID
echo $VITE_GOOGLE_API_KEY
```

### "Sheet not found"
- Verify sheet tab names match exactly (case-sensitive)
- Check sheet is shared publicly
- Verify SHEET_ID is correct

### "CORS errors"
Cloudflare handles CORS automatically. If still having issues:
- Check Google Sheets API is enabled
- Verify API key is valid
- Try in incognito mode (clears cache)

### "Build fails on Cloudflare"
```bash
# Test build locally first
npm run build

# Check dist/ was created
ls -la dist/

# Verify all env vars set in Cloudflare dashboard
```

---

## 📚 Resources

- **[Google Sheets API Docs](https://developers.google.com/sheets/api)**
- **[Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)**
- **[React Documentation](https://react.dev)**
- **[Vite Documentation](https://vitejs.dev)**
- **[Tailwind CSS](https://tailwindcss.com)**

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

## 📄 License

This project is proprietary to TW SOLUTIONS CORP.

---

## 📞 Support

For issues or questions:
1. Check the Troubleshooting section
2. Review setup guide: `SETUP_GUIDE.md`
3. Check Google Sheets API documentation
4. Review Cloudflare Pages documentation

---

## 🎓 Learning Resources

This project uses:
- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Google Sheets API** - Data source
- **Cloudflare Pages** - Hosting

Great for learning full-stack web development!

---

**Created with ❤️ for TW Solutions Corp**

Last Updated: January 2024 | Version: 1.0
