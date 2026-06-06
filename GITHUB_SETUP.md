# 📚 GitHub Repository Setup Guide

## Step 1: Create GitHub Repository

### Option A: Using GitHub Web Interface

1. Go to https://github.com/new
2. Fill in:
   - **Repository name:** `tw-solutions-financial-dashboard`
   - **Description:** `Bilingual financial dashboard for TW Solutions Corp - Balance Sheet, P&L, Cash Flow`
   - **Visibility:** Public (for Cloudflare Pages integration)
   - **Initialize with:** None (we'll push existing files)

3. Click **Create repository**

### Option B: Using GitHub CLI

```bash
gh repo create tw-solutions-financial-dashboard \
  --public \
  --description "Bilingual financial dashboard for TW Solutions Corp" \
  --source=. \
  --remote=origin \
  --push
```

---

## Step 2: Initialize Local Repository

```bash
# Navigate to your project folder
cd tw-solutions-financial-dashboard

# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Create bilingual financial dashboard"

# Add GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/tw-solutions-financial-dashboard.git

# Push to GitHub (rename branch if needed)
git branch -M main
git push -u origin main
```

---

## Step 3: GitHub Project Structure

```
tw-solutions-financial-dashboard/
├── .github/
│   ├── workflows/
│   │   ├── deploy.yml          # Auto-deploy on push
│   │   └── test.yml            # Run tests on PR
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   └── PULL_REQUEST_TEMPLATE.md
├── src/
│   ├── components/
│   │   ├── FinancialDashboard.jsx
│   │   ├── SearchFilter.jsx     # Advanced feature
│   │   └── Charts.jsx           # Advanced feature
│   ├── utils/
│   │   ├── googleSheetsAPI.js
│   │   ├── exportFunctions.js   # Advanced feature
│   │   └── analytics.js         # Advanced feature
│   ├── __tests__/               # Test files
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── public/
│   └── index.html
├── .github/
│   ├── workflows/
│   │   ├── deploy.yml
│   │   └── test.yml
├── docs/
│   ├── SETUP_GUIDE.md
│   ├── API_DOCUMENTATION.md
│   └── TROUBLESHOOTING.md
├── .env.example
├── .gitignore
├── README.md
├── package.json
├── vite.config.js
├── vitest.config.js             # Test configuration
├── tailwind.config.js
├── postcss.config.js
├── wrangler.toml
├── SETUP_GUIDE.md
├── ADVANCED_FEATURES.md
└── LICENSE
```

---

## Step 4: GitHub Workflows (CI/CD)

### Deploy Workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Cloudflare Pages

on:
  push:
    branches:
      - main
  pull_request:
    branches:
      - main

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build
        env:
          VITE_GOOGLE_SHEET_ID: ${{ secrets.VITE_GOOGLE_SHEET_ID }}
          VITE_GOOGLE_API_KEY: ${{ secrets.VITE_GOOGLE_API_KEY }}
        run: npm run build

      - name: Deploy to Cloudflare Pages
        uses: cloudflare/pages-action@v1
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          projectName: tw-solutions-financial-dashboard
          directory: dist
          gitHubToken: ${{ secrets.GITHUB_TOKEN }}
```

### Test Workflow

Create `.github/workflows/test.yml`:

```yaml
name: Run Tests

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run linter
        run: npm run lint --if-present

      - name: Run tests
        run: npm run test --if-present

      - name: Upload coverage
        uses: codecov/codecov-action@v3
        with:
          files: ./coverage/coverage-final.json
```

---

## Step 5: GitHub Secrets Setup

1. Go to your GitHub repository
2. Click **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret**

Add these secrets:

| Secret Name | Value |
|---|---|
| `VITE_GOOGLE_SHEET_ID` | Your Google Sheet ID |
| `VITE_GOOGLE_API_KEY` | Your Google Sheets API Key |
| `CLOUDFLARE_API_TOKEN` | Get from Cloudflare dashboard |
| `CLOUDFLARE_ACCOUNT_ID` | Get from Cloudflare dashboard |

**To get Cloudflare credentials:**
1. Go to https://dash.cloudflare.com/
2. Account → API Tokens
3. Create Token with "Pages - All Accounts" permission
4. Copy token and Account ID

---

## Step 6: Issue Templates

### Bug Report Template

Create `.github/ISSUE_TEMPLATE/bug_report.md`:

```markdown
---
name: Bug report
about: Create a report to help us improve
title: "[BUG] "
labels: bug
assignees: ''

---

## Describe the bug
A clear and concise description of what the bug is.

## Steps to Reproduce
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

## Expected behavior
A clear and concise description of what you expected to happen.

## Screenshots
If applicable, add screenshots to help explain your problem.

## Environment
- Browser: [e.g. Chrome, Firefox]
- OS: [e.g. Windows, macOS]
- Node version: [output of `node --version`]

## Additional context
Add any other context about the problem here.
```

### Feature Request Template

Create `.github/ISSUE_TEMPLATE/feature_request.md`:

```markdown
---
name: Feature request
about: Suggest an idea for this project
title: "[FEATURE] "
labels: enhancement
assignees: ''

---

## Is your feature request related to a problem?
A clear and concise description of what the problem is.

## Describe the solution you'd like
A clear and concise description of what you want to happen.

## Describe alternatives you've considered
A clear and concise description of any alternative solutions or features you've considered.

## Additional context
Add any other context or screenshots about the feature request here.
```

---

## Step 7: Pull Request Template

Create `.github/PULL_REQUEST_TEMPLATE.md`:

```markdown
## Description
Please include a summary of the change and which issue is fixed. Include relevant motivation and context.

## Type of change
- [ ] Bug fix (non-breaking change which fixes an issue)
- [ ] New feature (non-breaking change which adds functionality)
- [ ] Breaking change (fix or feature that would cause existing functionality to change)
- [ ] Documentation update

## Related Issues
Closes #(issue number)

## Testing
Please describe the tests that you ran to verify your changes.

- [ ] Test A
- [ ] Test B

## Checklist
- [ ] My code follows the style guidelines of this project
- [ ] I have performed a self-review of my own code
- [ ] I have commented my code, particularly in hard-to-understand areas
- [ ] I have made corresponding changes to the documentation
- [ ] My changes generate no new warnings
- [ ] I have added tests that prove my fix is effective or that my feature works
- [ ] New and existing unit tests passed locally with my changes
```

---

## Step 8: GitHub Actions - Manual Deployment

If auto-deploy doesn't work, deploy manually:

```bash
# Build locally
npm run build

# Deploy using Wrangler
npx wrangler pages deploy dist/
```

---

## Step 9: GitHub Pages (Alternative Hosting)

If using GitHub Pages instead of Cloudflare:

### Add GitHub Pages Workflow

Create `.github/workflows/pages.yml`:

```yaml
name: Build and Deploy to GitHub Pages

on:
  push:
    branches: ["main"]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install
        run: npm ci

      - name: Build
        env:
          VITE_GOOGLE_SHEET_ID: ${{ secrets.VITE_GOOGLE_SHEET_ID }}
          VITE_GOOGLE_API_KEY: ${{ secrets.VITE_GOOGLE_API_KEY }}
        run: npm run build

      - name: Setup Pages
        uses: actions/configure-pages@v3

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v2
        with:
          path: 'dist'

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v2
```

Then enable GitHub Pages:
1. Go to **Settings** → **Pages**
2. Set source to **GitHub Actions**

---

## Step 10: Code Quality Tools

### ESLint Setup

```bash
npm install -D eslint eslint-plugin-react eslint-config-airbnb
```

Create `.eslintrc.json`:

```json
{
  "env": {
    "browser": true,
    "es2021": true,
    "node": true
  },
  "extends": [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended"
  ],
  "parserOptions": {
    "ecmaVersion": "latest",
    "sourceType": "module"
  },
  "rules": {
    "react/react-in-jsx-scope": "off",
    "react/prop-types": "off"
  }
}
```

### Prettier Setup

```bash
npm install -D prettier
```

Create `.prettierrc.json`:

```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2
}
```

Add to `package.json`:

```json
{
  "scripts": {
    "lint": "eslint src/",
    "lint:fix": "eslint src/ --fix",
    "format": "prettier --write \"src/**/*.{js,jsx,css}\""
  }
}
```

---

## Step 11: Release Management

Create `.github/workflows/release.yml`:

```yaml
name: Create Release

on:
  push:
    tags:
      - 'v*'

jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Create Release
        uses: actions/create-release@v1
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        with:
          tag_name: ${{ github.ref }}
          release_name: Release ${{ github.ref }}
          draft: false
          prerelease: false
```

To create a release:

```bash
# Tag your version
git tag -a v1.0.0 -m "Version 1.0.0"

# Push tags to GitHub
git push origin v1.0.0
```

---

## Step 12: Branching Strategy

Recommended branch structure:

```
main (production - auto-deploys)
  ↑
develop (staging)
  ↑
feature/* (feature branches)
  ↑
bugfix/* (bug fix branches)
```

### Create and work on a feature

```bash
# From develop branch
git checkout develop
git pull origin develop

# Create feature branch
git checkout -b feature/new-charts
git add .
git commit -m "feat: add chart visualization"
git push origin feature/new-charts

# Create Pull Request on GitHub
# After review and merge, feature is auto-deployed to staging
```

---

## Step 13: GitHub Marketplace Apps

Recommended apps to add to your repository:

1. **CodeQL** - Security scanning
2. **Dependabot** - Auto-dependency updates
3. **Codecov** - Code coverage tracking
4. **LGTM** - Code quality analysis
5. **DeepSource** - Static analysis

---

## Step 14: README Badges

Add status badges to your README:

```markdown
# TW Solutions Financial Dashboard

![Build Status](https://github.com/YOUR_USERNAME/tw-solutions-financial-dashboard/workflows/Deploy%20to%20Cloudflare%20Pages/badge.svg)
![Tests](https://github.com/YOUR_USERNAME/tw-solutions-financial-dashboard/workflows/Run%20Tests/badge.svg)
[![codecov](https://codecov.io/gh/YOUR_USERNAME/tw-solutions-financial-dashboard/branch/main/graph/badge.svg)](https://codecov.io/gh/YOUR_USERNAME/tw-solutions-financial-dashboard)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

[Your full README here...]
```

---

## Common Git Commands

```bash
# Create and switch to branch
git checkout -b feature/my-feature

# Stage changes
git add .

# Commit with message
git commit -m "type(scope): description"
# Types: feat, fix, docs, style, refactor, perf, test, chore

# Push to GitHub
git push origin feature/my-feature

# Pull latest changes
git pull origin main

# View status
git status

# View log
git log --oneline

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1
```

---

## Troubleshooting Git Issues

### "Permission denied (publickey)"
```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "your-email@example.com"

# Add to GitHub: Settings → SSH and GPG keys
# Copy public key
cat ~/.ssh/id_ed25519.pub

# Test connection
ssh -T git@github.com
```

### "Updates were rejected because the tip of your branch is behind"
```bash
# Pull before pushing
git pull origin main

# If conflicts, resolve and commit
git add .
git commit -m "Merge branch 'main'"
git push origin main
```

---

## 🎉 Your GitHub repo is ready!

Next steps:
1. Push all files to GitHub
2. Set up GitHub Secrets
3. Verify Cloudflare Pages deployment
4. Share the repo link with your team

Your dashboard will auto-deploy every time you push to main! 🚀
