import React, { useState, useEffect } from 'react';
import { ChevronDown, Globe, DollarSign, TrendingUp, Zap } from 'lucide-react';

const FinancialDashboard = () => {
  const [language, setLanguage] = useState('en');
  const [activeStatement, setActiveStatement] = useState('balance');
  const [expandedRows, setExpandedRows] = useState({});
  const [sheetData, setSheetData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const translations = {
    en: {
      company: 'TW SOLUTIONS CORP',
      language: 'Language',
      chinese: '中文',
      english: 'English',
      balanceSheet: 'Balance Sheet',
      profitLoss: 'Profit & Loss',
      cashFlow: 'Cash Flow',
      assets: 'Assets',
      liabilities: 'Liabilities',
      equity: 'Equity',
      revenue: 'Revenue',
      expenses: 'Expenses',
      netIncome: 'Net Income',
      operatingActivities: 'Operating Activities',
      investingActivities: 'Investing Activities',
      financingActivities: 'Financing Activities',
      details: 'Transaction Details',
      total: 'Total',
      loading: 'Loading financial data...',
      error: 'Error loading data. Please check your Google Sheet URL.',
      noData: 'No data available',
      amount: 'Amount',
      date: 'Date',
      description: 'Description',
    },
    zh: {
      company: '天睿解决方案公司',
      language: '语言',
      chinese: '中文',
      english: 'English',
      balanceSheet: '资产负债表',
      profitLoss: '损益表',
      cashFlow: '现金流量表',
      assets: '资产',
      liabilities: '负债',
      equity: '股东权益',
      revenue: '收入',
      expenses: '费用',
      netIncome: '净收入',
      operatingActivities: '经营活动',
      investingActivities: '投资活动',
      financingActivities: '融资活动',
      details: '交易明细',
      total: '总计',
      loading: '加载财务数据中...',
      error: '加载数据出错。请检查您的谷歌表单链接。',
      noData: '无可用数据',
      amount: '金额',
      date: '日期',
      description: '描述',
    },
  };

  const t = translations[language];

  // Mock data structure - replace with actual Google Sheets API call
  const mockFinancialData = {
    balanceSheet: {
      assets: [
        {
          id: 'cash',
          name: { en: 'Cash and Cash Equivalents', zh: '现金及现金等价物' },
          amount: 150000,
          transactions: [
            { date: '2024-01-15', description: { en: 'Bank Deposit', zh: '银行存款' }, amount: 150000 },
          ],
        },
        {
          id: 'receivables',
          name: { en: 'Accounts Receivable', zh: '应收账款' },
          amount: 85000,
          transactions: [
            { date: '2024-01-20', description: { en: 'Invoice A001', zh: '发票A001' }, amount: 50000 },
            { date: '2024-01-22', description: { en: 'Invoice A002', zh: '发票A002' }, amount: 35000 },
          ],
        },
        {
          id: 'inventory',
          name: { en: 'Inventory', zh: '库存' },
          amount: 120000,
          transactions: [
            { date: '2024-01-10', description: { en: 'Goods Purchase', zh: '货物采购' }, amount: 120000 },
          ],
        },
        {
          id: 'equipment',
          name: { en: 'Equipment', zh: '设备' },
          amount: 250000,
          transactions: [
            { date: '2023-12-01', description: { en: 'Equipment Purchase', zh: '设备购置' }, amount: 250000 },
          ],
        },
      ],
      liabilities: [
        {
          id: 'payables',
          name: { en: 'Accounts Payable', zh: '应付账款' },
          amount: 45000,
          transactions: [
            { date: '2024-01-15', description: { en: 'Vendor Invoice V001', zh: '供应商发票V001' }, amount: 45000 },
          ],
        },
        {
          id: 'debt',
          name: { en: 'Short-term Debt', zh: '短期债务' },
          amount: 100000,
          transactions: [
            { date: '2024-01-01', description: { en: 'Bank Loan', zh: '银行贷款' }, amount: 100000 },
          ],
        },
      ],
      equity: [
        {
          id: 'capital',
          name: { en: 'Share Capital', zh: '股本' },
          amount: 300000,
          transactions: [
            { date: '2023-01-01', description: { en: 'Initial Investment', zh: '初始投资' }, amount: 300000 },
          ],
        },
        {
          id: 'retained',
          name: { en: 'Retained Earnings', zh: '留存收益' },
          amount: 160000,
          transactions: [
            { date: '2023-12-31', description: { en: 'Prior Year Profit', zh: '上年利润' }, amount: 160000 },
          ],
        },
      ],
    },
    profitLoss: {
      revenue: [
        {
          id: 'sales',
          name: { en: 'Product Sales', zh: '产品销售' },
          amount: 850000,
          transactions: [
            { date: '2024-01-15', description: { en: 'Sales Transaction 1', zh: '销售交易1' }, amount: 250000 },
            { date: '2024-01-18', description: { en: 'Sales Transaction 2', zh: '销售交易2' }, amount: 300000 },
            { date: '2024-01-25', description: { en: 'Sales Transaction 3', zh: '销售交易3' }, amount: 300000 },
          ],
        },
        {
          id: 'services',
          name: { en: 'Service Revenue', zh: '服务收入' },
          amount: 120000,
          transactions: [
            { date: '2024-01-20', description: { en: 'Consulting Services', zh: '咨询服务' }, amount: 120000 },
          ],
        },
      ],
      expenses: [
        {
          id: 'cogs',
          name: { en: 'Cost of Goods Sold', zh: '销售成本' },
          amount: 425000,
          transactions: [
            { date: '2024-01-15', description: { en: 'Material Cost', zh: '材料成本' }, amount: 250000 },
            { date: '2024-01-25', description: { en: 'Labor Cost', zh: '劳动成本' }, amount: 175000 },
          ],
        },
        {
          id: 'operating',
          name: { en: 'Operating Expenses', zh: '运营费用' },
          amount: 180000,
          transactions: [
            { date: '2024-01-05', description: { en: 'Rent Expense', zh: '租赁费用' }, amount: 50000 },
            { date: '2024-01-10', description: { en: 'Salary Expense', zh: '薪资费用' }, amount: 100000 },
            { date: '2024-01-15', description: { en: 'Utilities', zh: '公用事业' }, amount: 30000 },
          ],
        },
        {
          id: 'admin',
          name: { en: 'Admin & General', zh: '管理费用' },
          amount: 85000,
          transactions: [
            { date: '2024-01-12', description: { en: 'Office Supplies', zh: '办公用品' }, amount: 25000 },
            { date: '2024-01-20', description: { en: 'Professional Fees', zh: '专业费用' }, amount: 60000 },
          ],
        },
      ],
    },
    cashFlow: {
      operating: [
        {
          id: 'netIncome',
          name: { en: 'Net Income', zh: '净收入' },
          amount: 280000,
          transactions: [
            { date: '2024-01-31', description: { en: 'Period Profit', zh: '期间利润' }, amount: 280000 },
          ],
        },
        {
          id: 'depreciationAmortization',
          name: { en: 'Depreciation & Amortization', zh: '折旧摊销' },
          amount: 25000,
          transactions: [
            { date: '2024-01-31', description: { en: 'Equipment Depreciation', zh: '设备折旧' }, amount: 25000 },
          ],
        },
      ],
      investing: [
        {
          id: 'assetPurchase',
          name: { en: 'Asset Purchase', zh: '资产购置' },
          amount: -75000,
          transactions: [
            { date: '2024-01-20', description: { en: 'Equipment Purchase', zh: '设备购置' }, amount: -75000 },
          ],
        },
      ],
      financing: [
        {
          id: 'dividends',
          name: { en: 'Dividend Payment', zh: '股息支付' },
          amount: -50000,
          transactions: [
            { date: '2024-01-31', description: { en: 'Dividend Paid', zh: '支付股息' }, amount: -50000 },
          ],
        },
      ],
    },
  };

  useEffect(() => {
    // Simulated loading - in production, fetch from Google Sheets API
    const timer = setTimeout(() => {
      setSheetData(mockFinancialData);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const toggleRow = (id) => {
    setExpandedRows((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const renderAccountRow = (item, level = 0) => {
    const isExpanded = expandedRows[item.id];
    return (
      <div key={item.id} className="border-b border-slate-200">
        <div
          onClick={() => toggleRow(item.id)}
          className={`px-4 py-3 cursor-pointer hover:bg-blue-50 transition flex items-center justify-between ${
            level > 0 ? 'ml-6 bg-slate-50' : 'bg-white font-medium'
          }`}
        >
          <div className="flex items-center gap-2">
            {item.transactions && item.transactions.length > 0 && (
              <ChevronDown
                size={18}
                className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}
              />
            )}
            {!item.transactions && <div className="w-6" />}
            <span className="text-slate-700">
              {item.name[language] || item.name.en}
            </span>
          </div>
          <span className={`font-semibold ${item.amount < 0 ? 'text-red-600' : 'text-slate-900'}`}>
            {formatCurrency(item.amount)}
          </span>
        </div>
        {isExpanded && item.transactions && (
          <div className="bg-blue-50 px-6 py-3 space-y-2">
            <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">
              {t.details}
            </p>
            {item.transactions.map((txn, idx) => (
              <div key={idx} className="flex justify-between text-sm text-slate-700 border-t border-blue-100 pt-2">
                <div>
                  <p className="font-medium">{txn.description[language] || txn.description.en}</p>
                  <p className="text-xs text-slate-500">{txn.date}</p>
                </div>
                <p className="font-semibold text-slate-900">{formatCurrency(txn.amount)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderStatement = () => {
    if (!sheetData) return null;

    if (activeStatement === 'balance') {
      return (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border border-blue-100">
            <h3 className="font-bold text-lg text-blue-900 mb-4">{t.assets}</h3>
            <div className="space-y-0">
              {sheetData.balanceSheet.assets.map((asset) => renderAccountRow(asset))}
            </div>
            <div className="px-4 py-3 bg-blue-100 font-bold flex justify-between border-t-2 border-blue-300">
              <span>{t.assets} {t.total}</span>
              <span>
                {formatCurrency(
                  sheetData.balanceSheet.assets.reduce((sum, a) => sum + a.amount, 0)
                )}
              </span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-red-50 to-pink-50 p-4 rounded-lg border border-red-100">
            <h3 className="font-bold text-lg text-red-900 mb-4">{t.liabilities}</h3>
            <div className="space-y-0">
              {sheetData.balanceSheet.liabilities.map((liability) => renderAccountRow(liability))}
            </div>
            <div className="px-4 py-3 bg-red-100 font-bold flex justify-between border-t-2 border-red-300">
              <span>{t.liabilities} {t.total}</span>
              <span>
                {formatCurrency(
                  sheetData.balanceSheet.liabilities.reduce((sum, l) => sum + l.amount, 0)
                )}
              </span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-100">
            <h3 className="font-bold text-lg text-green-900 mb-4">{t.equity}</h3>
            <div className="space-y-0">
              {sheetData.balanceSheet.equity.map((eq) => renderAccountRow(eq))}
            </div>
            <div className="px-4 py-3 bg-green-100 font-bold flex justify-between border-t-2 border-green-300">
              <span>{t.equity} {t.total}</span>
              <span>
                {formatCurrency(sheetData.balanceSheet.equity.reduce((sum, e) => sum + e.amount, 0))}
              </span>
            </div>
          </div>
        </div>
      );
    }

    if (activeStatement === 'profitLoss') {
      const totalRevenue = sheetData.profitLoss.revenue.reduce((sum, r) => sum + r.amount, 0);
      const totalExpenses = sheetData.profitLoss.expenses.reduce((sum, e) => sum + e.amount, 0);
      const netIncome = totalRevenue - totalExpenses;

      return (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-100">
            <h3 className="font-bold text-lg text-green-900 mb-4">{t.revenue}</h3>
            <div className="space-y-0">
              {sheetData.profitLoss.revenue.map((rev) => renderAccountRow(rev))}
            </div>
            <div className="px-4 py-3 bg-green-100 font-bold flex justify-between border-t-2 border-green-300">
              <span>{t.revenue} {t.total}</span>
              <span>{formatCurrency(totalRevenue)}</span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-red-50 to-pink-50 p-4 rounded-lg border border-red-100">
            <h3 className="font-bold text-lg text-red-900 mb-4">{t.expenses}</h3>
            <div className="space-y-0">
              {sheetData.profitLoss.expenses.map((exp) => renderAccountRow(exp))}
            </div>
            <div className="px-4 py-3 bg-red-100 font-bold flex justify-between border-t-2 border-red-300">
              <span>{t.expenses} {t.total}</span>
              <span>{formatCurrency(totalExpenses)}</span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border border-blue-100">
            <div className="px-4 py-4 bg-blue-100 font-bold text-lg flex justify-between border-t-2 border-blue-300 rounded">
              <span>{t.netIncome}</span>
              <span className={netIncome >= 0 ? 'text-green-600' : 'text-red-600'}>
                {formatCurrency(netIncome)}
              </span>
            </div>
          </div>
        </div>
      );
    }

    if (activeStatement === 'cashFlow') {
      const operatingCash = sheetData.cashFlow.operating.reduce((sum, o) => sum + o.amount, 0);
      const investingCash = sheetData.cashFlow.investing.reduce((sum, i) => sum + i.amount, 0);
      const financingCash = sheetData.cashFlow.financing.reduce((sum, f) => sum + f.amount, 0);
      const netChange = operatingCash + investingCash + financingCash;

      return (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-100">
            <h3 className="font-bold text-lg text-green-900 mb-4">{t.operatingActivities}</h3>
            <div className="space-y-0">
              {sheetData.cashFlow.operating.map((op) => renderAccountRow(op))}
            </div>
            <div className="px-4 py-3 bg-green-100 font-bold flex justify-between border-t-2 border-green-300">
              <span>{t.operatingActivities} {t.total}</span>
              <span>{formatCurrency(operatingCash)}</span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg border border-yellow-100">
            <h3 className="font-bold text-lg text-yellow-900 mb-4">{t.investingActivities}</h3>
            <div className="space-y-0">
              {sheetData.cashFlow.investing.map((inv) => renderAccountRow(inv))}
            </div>
            <div className="px-4 py-3 bg-yellow-100 font-bold flex justify-between border-t-2 border-yellow-300">
              <span>{t.investingActivities} {t.total}</span>
              <span>{formatCurrency(investingCash)}</span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border border-blue-100">
            <h3 className="font-bold text-lg text-blue-900 mb-4">{t.financingActivities}</h3>
            <div className="space-y-0">
              {sheetData.cashFlow.financing.map((fin) => renderAccountRow(fin))}
            </div>
            <div className="px-4 py-3 bg-blue-100 font-bold flex justify-between border-t-2 border-blue-300">
              <span>{t.financingActivities} {t.total}</span>
              <span>{formatCurrency(financingCash)}</span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-100">
            <div className="px-4 py-4 bg-purple-100 font-bold text-lg flex justify-between border-t-2 border-purple-300 rounded">
              <span>Net Change in Cash</span>
              <span className={netChange >= 0 ? 'text-green-600' : 'text-red-600'}>
                {formatCurrency(netChange)}
              </span>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-black text-white tracking-tight">
                {t.company}
              </h1>
              <p className="text-blue-100 text-sm mt-1">Financial Statements Dashboard</p>
            </div>
            <button
              onClick={() => setLanguage(language === 'en' ? 'zh' : 'en')}
              className="flex items-center gap-2 px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white rounded-lg transition font-medium"
            >
              <Globe size={18} />
              {language === 'en' ? t.chinese : t.english}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-slate-800 border-b border-slate-700 sticky top-16 z-40">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex gap-8">
            {[
              { id: 'balance', label: t.balanceSheet, icon: DollarSign },
              { id: 'profitLoss', label: t.profitLoss, icon: TrendingUp },
              { id: 'cashFlow', label: t.cashFlow, icon: Zap },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveStatement(id)}
                className={`py-4 px-2 flex items-center gap-2 border-b-2 transition font-semibold ${
                  activeStatement === id
                    ? 'border-cyan-400 text-cyan-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon size={20} />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-slate-300">{t.loading}</p>
            </div>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">
            {t.error}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-xl p-6">{renderStatement()}</div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-slate-700 mt-12 py-6 text-center text-slate-400 text-sm">
        <p>© 2024 TW SOLUTIONS CORP | Financial Dashboard v1.0</p>
      </div>
    </div>
  );
};

export default FinancialDashboard;
