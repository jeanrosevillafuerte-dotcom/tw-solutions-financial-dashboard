/**
 * Google Sheets API Utility Functions
 * Handles fetching and parsing financial data from Google Sheets
 */

const GOOGLE_SHEET_ID = import.meta.env.VITE_GOOGLE_SHEET_ID;
const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;

/**
 * Fetch raw data from a Google Sheet by tab name
 */
export async function fetchSheetData(sheetName) {
  if (!GOOGLE_SHEET_ID || !GOOGLE_API_KEY) {
    throw new Error('Google Sheets API credentials not configured');
  }

  const url = `https://sheets.googleapis.com/v4/spreadsheets/${GOOGLE_SHEET_ID}/values/${sheetName}?key=${GOOGLE_API_KEY}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Sheet "${sheetName}" not found or API error`);
    }
    const data = await response.json();
    return data.values || [];
  } catch (error) {
    console.error(`Error fetching ${sheetName}:`, error);
    throw error;
  }
}

/**
 * Parse journal entries and calculate account balances
 * Expected format:
 * [Date, Account, Debit, Credit, Description]
 */
export function parseJournalEntries(rows) {
  if (!rows || rows.length < 2) {
    return { assets: [], liabilities: [], equity: [], revenue: [], expenses: [] };
  }

  const accounts = {};
  const transactions = {};

  // Skip header row
  for (let i = 1; i < rows.length; i++) {
    const [date, accountName, debitStr, creditStr, description] = rows[i];
    
    if (!accountName) continue;

    const debit = parseFloat(debitStr) || 0;
    const credit = parseFloat(creditStr) || 0;
    const amount = debit > 0 ? debit : -credit;

    // Initialize account if not exists
    if (!accounts[accountName]) {
      accounts[accountName] = {
        id: accountName.toLowerCase().replace(/\s+/g, '_'),
        name: accountName,
        amount: 0,
      };
      transactions[accountName] = [];
    }

    accounts[accountName].amount += amount;
    transactions[accountName].push({
      date: date || new Date().toISOString().split('T')[0],
      description: description || 'Journal Entry',
      amount: amount,
    });
  }

  // Convert to array and attach transactions
  const accountArray = Object.values(accounts).map(account => ({
    ...account,
    transactions: transactions[account.name] || [],
  }));

  return accountArray;
}

/**
 * Categorize accounts into financial statement sections
 */
export function categorizeAccounts(accounts, categoryMapping) {
  const categorized = {
    assets: [],
    liabilities: [],
    equity: [],
    revenue: [],
    expenses: [],
  };

  accounts.forEach(account => {
    const category = categoryMapping[account.name];
    if (category && categorized[category]) {
      categorized[category].push(account);
    }
  });

  return categorized;
}

/**
 * Load complete financial data from all sheets
 */
export async function loadFinancialData() {
  try {
    // Fetch all data
    const journalData = await fetchSheetData('Journal_Entries');
    const accountMappingData = await fetchSheetData('Account_Mapping');

    // Parse journal entries
    const accounts = parseJournalEntries(journalData);

    // Create category mapping from Account_Mapping sheet
    const categoryMapping = {};
    if (accountMappingData && accountMappingData.length > 1) {
      for (let i = 1; i < accountMappingData.length; i++) {
        const [accountName, category] = accountMappingData[i];
        if (accountName && category) {
          categoryMapping[accountName] = category.toLowerCase();
        }
      }
    }

    // Categorize accounts
    const categorized = categorizeAccounts(accounts, categoryMapping);

    // Build financial statements
    return {
      balanceSheet: buildBalanceSheet(categorized),
      profitLoss: buildProfitLossStatement(categorized),
      cashFlow: buildCashFlowStatement(categorized),
      rawAccounts: accounts,
    };
  } catch (error) {
    console.error('Error loading financial data:', error);
    throw error;
  }
}

/**
 * Build Balance Sheet from account data
 */
function buildBalanceSheet(categorized) {
  return {
    assets: categorized.assets,
    liabilities: categorized.liabilities,
    equity: categorized.equity,
  };
}

/**
 * Build Profit & Loss Statement from account data
 */
function buildProfitLossStatement(categorized) {
  return {
    revenue: categorized.revenue,
    expenses: categorized.expenses,
  };
}

/**
 * Build Cash Flow Statement
 * Note: This requires more detailed categorization (operating, investing, financing)
 */
function buildCashFlowStatement(categorized) {
  // This would need additional categorization from the Account_Mapping sheet
  // For now, return basic structure
  return {
    operating: [],
    investing: [],
    financing: [],
  };
}

/**
 * Format currency for display
 */
export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Calculate balance for a group of accounts
 */
export function calculateTotal(accounts) {
  return accounts.reduce((sum, account) => sum + (account.amount || 0), 0);
}

/**
 * Get account details by ID
 */
export function getAccountDetails(accounts, accountId) {
  return accounts.find(acc => acc.id === accountId);
}

/**
 * Export financial data as JSON
 */
export function exportAsJSON(financialData) {
  return JSON.stringify(financialData, null, 2);
}

/**
 * Export financial data as CSV
 */
export function exportAsCSV(accounts) {
  let csv = 'Account Name,Amount,Transaction Count\n';
  
  accounts.forEach(account => {
    const transactionCount = account.transactions ? account.transactions.length : 0;
    csv += `${account.name},${account.amount},${transactionCount}\n`;
  });

  return csv;
}

/**
 * Download data as file
 */
export function downloadFile(content, filename, type = 'application/json') {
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
