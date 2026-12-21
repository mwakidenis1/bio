# My Portfolio - Deployment Guide

## Quick Fix for Local Build Issues

If you're getting "'next' is not recognized" error, you need to reinstall dependencies:

### Step 1: Close all terminals and VSCode

### Step 2: Delete node_modules and lock file
```
bash
# In PowerShell (as Administrator)
cd "C:\Users\user\Desktop\portfolio"
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
```

### Step 3: Clean npm cache
```
bash
npm cache clean --force
```

### Step 4: Install fresh dependencies
```
bash
npm install
```

### Step 5: Build and deploy
```
bash
npm run build
```

## GitHub Actions Deployment (No Local Build Needed)

The workflow is configured to build and deploy automatically when you push to `main`.

### Required GitHub Secrets

Add these in your repo Settings → Secrets and variables → Actions:

| Secret | Value |
|--------|-------|
| `ADMIN_PASSWORD` | |
| `JWT_SECRET` | |
| `NEXT_PUBLIC_SITE_URL` | https://your-domain.com |
