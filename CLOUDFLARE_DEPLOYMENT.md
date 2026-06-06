# ☁️ Cloudflare Pages Deployment Guide

## Table of Contents
1. [Quick Deploy](#quick-deploy)
2. [Manual Deployment](#manual-deployment)
3. [Custom Domain Setup](#custom-domain-setup)
4. [Environment Configuration](#environment-configuration)
5. [Performance Optimization](#performance-optimization)
6. [Security & SSL](#security--ssl)
7. [Monitoring & Analytics](#monitoring--analytics)
8. [Troubleshooting](#troubleshooting)

---

## Quick Deploy

### 1. Sign Up for Cloudflare

Go to https://dash.cloudflare.com/ and create a free account.

### 2. Navigate to Pages

In the Cloudflare dashboard:
1. Click **Workers & Pages** (left sidebar)
2. Select **Pages**
3. Click **Create application**
4. Select **Connect to Git**

### 3. Connect GitHub Repository

1. Authorize Cloudflare to access GitHub
2. Select your GitHub account
3. Search and select `tw-solutions-financial-dashboard`
4. Click **Begin setup**

### 4. Configure Build Settings

Fill in the deployment settings:

| Setting | Value |
|---------|-------|
| **Framework** | Vite |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |
| **Root directory** | `/` (or leave blank) |

### 5. Set Environment Variables

Click **Environment variables** and add:

```
VITE_GOOGLE_SHEET_ID = your_sheet_id_here
VITE_GOOGLE_API_KEY = your_api_key_here
```

**For Production:**
Add the same variables under the "Production" environment.

### 6. Deploy

Click **Save and Deploy**. Cloudflare will:
1. Clone your GitHub repo
2. Run `npm install`
3. Run `npm run build`
4. Deploy to global CDN

Your app is now live at: `https://yourproject.pages.dev`

---

## Manual Deployment

### Using Wrangler CLI

#### 1. Install Wrangler

```bash
npm install -g wrangler
```

#### 2. Login to Cloudflare

```bash
wrangler login
```

This opens your browser to authenticate with Cloudflare.

#### 3. Build Your Project

```bash
npm run build
```

This creates the `dist/` folder with production build.

#### 4. Deploy to Cloudflare Pages

```bash
wrangler pages deploy dist/
```

#### 5. Follow Prompts

Wrangler will ask:
- **Project name:** `tw-solutions-financial-dashboard`
- **Deploy to production:** `yes`

Your site is live! 🎉

---

## Custom Domain Setup

### Option 1: Using Cloudflare Registrar

#### 1. Buy Domain in Cloudflare

1. Go to **Websites** → **Domain Registration**
2. Search for your domain (e.g., `dashboard.twsolutions.com`)
3. Purchase the domain

#### 2. Connect to Pages

1. Go to **Workers & Pages** → **Pages** → Your project
2. Click **Custom domains**
3. Click **Set up a custom domain**
4. Enter your domain
5. Click **Continue**
6. Cloudflare auto-configures DNS

Done! Your dashboard is accessible at `dashboard.twsolutions.com`.

### Option 2: Using External Domain Registrar

If your domain is registered elsewhere (GoDaddy, NameCheap, etc.):

#### 1. Add Domain to Cloudflare

1. Go to **Websites** → **Sites**
2. Click **Add a domain**
3. Enter your domain
4. Click **Continue**

#### 2. Update Nameservers at Registrar

Cloudflare shows you 2 nameservers:
- `grace.ns.cloudflare.com`
- `jim.ns.cloudflare.com`

At your current registrar:
1. Go to DNS settings
2. Replace existing nameservers with Cloudflare ones
3. Wait 24-48 hours for DNS propagation

#### 3. Connect Domain to Pages Project

1. In Cloudflare, go to **Workers & Pages** → **Pages** → Your project
2. Click **Custom domains**
3. Click **Add a custom domain**
4. Enter your domain
5. Click **Activate domain**

---

## Environment Configuration

### Production vs Staging

#### Set Up Staging Environment

Create a separate Pages deployment for staging:

```bash
# Create staging project
wrangler pages project create tw-solutions-staging

# Deploy to staging
ENVIRONMENT=staging npm run build
wrangler pages deploy dist/ --project-name tw-solutions-staging
```

#### Different Environments in `wrangler.toml`

```toml
# wrangler.toml
name = "tw-solutions-financial-dashboard"
pages_build_output_dir = "dist"

[env.production]
name = "tw-solutions-financial-dashboard-prod"
routes = [
  { pattern = "dashboard.twsolutions.com" }
]

[env.staging]
name = "tw-solutions-financial-dashboard-staging"
routes = [
  { pattern = "staging-dashboard.twsolutions.com" }
]

[env.development]
name = "tw-solutions-financial-dashboard-dev"
routes = [
  { pattern = "dev-dashboard.twsolutions.com" }
]
```

### Environment Variables by Environment

1. Go to **Pages** → Your project → **Settings** → **Environment variables**

2. Add variables for each environment:

**Production:**
```
VITE_GOOGLE_SHEET_ID = prod_sheet_id
VITE_GOOGLE_API_KEY = prod_api_key
VITE_ENVIRONMENT = production
```

**Staging:**
```
VITE_GOOGLE_SHEET_ID = staging_sheet_id
VITE_GOOGLE_API_KEY = staging_api_key
VITE_ENVIRONMENT = staging
```

### Secrets Management

For sensitive data (API keys), use Cloudflare Secrets:

```bash
# Set a secret
wrangler secret put VITE_GOOGLE_API_KEY

# Deploy with secrets
wrangler pages deploy dist/
```

---

## Performance Optimization

### Enable Caching

In `wrangler.toml`:

```toml
[env.production.routes]
pattern = "dashboard.twsolutions.com"

[[env.production.routes.cache]]
default_ttl = 3600  # Cache for 1 hour

[[env.production.routes.cache.rules]]
path = "/api/*"
ttl = 0  # Don't cache API calls
```

### Add Cache Headers

Create `public/_headers`:

```
/
  Cache-Control: max-age=3600

/*.js
  Cache-Control: max-age=31536000

/*.css
  Cache-Control: max-age=31536000

/api/*
  Cache-Control: no-cache
```

### Minify & Compress

Cloudflare automatically:
- Minifies CSS/JS
- Gzips responses
- Optimizes images

### Enable Image Optimization

Add to `wrangler.toml`:

```toml
[build.upload]
format = "modules"

[env.production]
durable_objects = { bindings = [] }

[[env.production.routes]]
pattern = "*.jpg"
custom_domain = true
cache_on_cookie = ["session"]
```

---

## Security & SSL

### Enable HTTPS

Cloudflare automatically provides:
- ✅ Free SSL/TLS certificate
- ✅ HTTPS on all connections
- ✅ HTTP → HTTPS auto-redirect

To verify:
1. Go to **SSL/TLS** in Cloudflare dashboard
2. Set **Encryption mode** to "Full (strict)"

### Content Security Policy (CSP)

Create `public/_headers`:

```
/*
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:;
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), microphone=(), camera=()
```

### Rate Limiting

Prevent abuse:

1. Go to **Security** → **Rate limiting**
2. Create rule:
   - **Path:** `/*`
   - **Rate:** 100 requests per 10 seconds
   - **Action:** Challenge

### Block Bots

1. Go to **Security** → **Bot Management**
2. Enable "Definitely Automated"
3. Set action to "Block"

---

## Monitoring & Analytics

### Real-time Analytics

View in **Analytics**:
- Requests per second
- Bandwidth usage
- Cache hit ratio
- Top paths
- Top countries

### Web Analytics

Enable in **Analytics** → **Web Analytics**:
Provides:
- Page views
- Bounce rate
- Top pages
- Referrers
- Devices

### Error Monitoring

1. Go to **Analytics** → **Errors**
2. View 5xx errors
3. Check error logs

### Performance Monitoring

Check **Analytics** → **Performance**:
- LCP (Largest Contentful Paint)
- FID (First Input Delay)
- CLS (Cumulative Layout Shift)

### Setup Error Alerts

Via Slack, Email, or PagerDuty:

1. Create Notification Rule:
2. Go to **Notifications**
3. Set trigger: "Pages deployment failed"
4. Choose notification method

---

## Deployment Tips

### Deployments from GitHub

Every push to `main` auto-deploys:

```bash
git push origin main
# Cloudflare automatically:
# 1. Pulls latest code
# 2. Installs dependencies
# 3. Builds project
# 4. Deploys to CDN
```

Watch deployment:
1. Go to **Pages** → Your project
2. Click **Deployments**
3. See real-time build logs

### Rollback Previous Version

1. Go to **Deployments**
2. Find previous successful deployment
3. Click **...** → **Rollback to this deployment**

### Manual Rollback via Git

```bash
# Go to previous commit
git revert HEAD

# Push to GitHub
git push origin main

# Cloudflare auto-deploys
```

---

## Advanced: Cloudflare Workers

Use Workers for serverless functions:

### Create Worker Function

Create `functions/api/verify-token.js`:

```javascript
export async function onRequest(context) {
  const { request } = context;

  if (request.method === 'POST') {
    const data = await request.json();
    const token = data.token;

    // Verify token with Google
    const response = await fetch('https://www.googleapis.com/oauth2/v3/tokeninfo', {
      method: 'POST',
      body: new URLSearchParams({ access_token: token })
    });

    const tokenInfo = await response.json();
    
    return new Response(JSON.stringify(tokenInfo), {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  return new Response('Method not allowed', { status: 405 });
}
```

### Call from Frontend

```javascript
const response = await fetch('/api/verify-token', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ token })
});

const data = await response.json();
```

---

## Troubleshooting

### Build Fails: "npm command not found"

**Solution:** Cloudflare needs Node.js:

Add to `wrangler.toml`:

```toml
[env.production]
compatibility_date = "2024-01-15"

[build]
command = "npm run build"
cwd = "."
```

### 404 Errors on Nested Routes

**Problem:** Vite apps with client-side routing need `index.html` fallback.

**Solution:** Create `_redirects`:

```
/* /index.html 200
```

Or update `wrangler.toml`:

```toml
[build.upload]
format = "service-worker"

[[routes]]
pattern = "yoursite.com/*"
custom_domain = true
```

### Slow Initial Load

**Solution:** Enable Cloudflare Cache:

1. Go to **Caching** → **Cache Rules**
2. Create rule matching `/*`
3. Set to "Cache everything"

### Environment Variables Not Loading

**Solution:** 

1. Verify variables in **Environment variables**
2. Check naming matches `.env.example`
3. Redeploy: go to **Deployments** → **Latest** → **Retry deployment**

### Custom Domain Not Working

**Solution:**

1. Wait 24-48 hours for DNS propagation
2. Check nameservers point to Cloudflare
3. Verify domain added in **Sites**
4. Verify domain added to Pages project

---

## Monitoring Checklist

- [ ] Enable Real-time Analytics
- [ ] Set up error alerts
- [ ] Configure CSP headers
- [ ] Enable rate limiting
- [ ] Setup bot management
- [ ] Configure SSL (Full Strict)
- [ ] Monitor performance metrics
- [ ] Review deployment logs regularly

---

## Cost Optimization

Cloudflare Pages is **FREE** with:
- ✅ Unlimited deployments
- ✅ Unlimited bandwidth
- ✅ Global CDN
- ✅ Free SSL certificate
- ✅ DDoS protection

Upgrade only if you need:
- Email routing
- Advanced analytics
- Dedicated nameservers

---

## 🎉 Your dashboard is live on Cloudflare Pages!

**Your URLs:**
- **Production:** `https://yourproject.pages.dev`
- **Custom Domain:** `https://dashboard.twsolutions.com`

**Next Steps:**
1. ✅ Monitor analytics
2. ✅ Setup alerts
3. ✅ Optimize performance
4. ✅ Share with team

Questions? Check Cloudflare docs: https://developers.cloudflare.com/pages/
