# Deployment Guide

## 📤 GitHub Deployment

### 1. Create GitHub Repository
1. Go to [GitHub.com](https://github.com) and sign in
2. Click "+" → "New repository"
3. **Repository name**: `shadcn-angular-tokens-boilerplate`
4. **Description**: `Complete shadcn/ui boilerplate with Angular design tokens integration`
5. **Public repository** (recommended for boilerplate)
6. **Don't initialize** with README/gitignore (we have them)
7. Click "Create repository"

### 2. Push to GitHub
```bash
# Replace YOUR_USERNAME with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/shadcn-angular-tokens-boilerplate.git
git branch -M main
git push -u origin main
```

**Or with SSH:**
```bash
git remote add origin git@github.com:YOUR_USERNAME/shadcn-angular-tokens-boilerplate.git
git branch -M main
git push -u origin main
```

## 🚀 Vercel Deployment

### Option A: Web Interface (Recommended)

1. **Go to [vercel.com](https://vercel.com)**
2. **Sign in with GitHub**
3. **Click "New Project"**
4. **Import your repository**
5. **Vercel auto-detects Next.js** ✅
6. **Click "Deploy"**

**Features you get:**
- ✅ Automatic builds on every push
- ✅ Preview deployments for PRs  
- ✅ Custom domains
- ✅ Analytics
- ✅ Edge functions
- ✅ Zero configuration

### Option B: Vercel CLI

```bash
# Install Vercel CLI (already done)
npm install -g vercel

# Login and deploy
vercel login
vercel --prod
```

### Option C: Deploy Button

Add this to your GitHub README:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/shadcn-angular-tokens-boilerplate)

## 🌐 Other Deployment Options

### Netlify
1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `.next`

### Railway
```bash
npm install -g @railway/cli
railway login
railway deploy
```

### Docker
```dockerfile
# Dockerfile (create if needed)
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## ⚙️ Environment Variables

For production deployments, you might need:

```env
# .env.local (create if needed)
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

## 📊 Performance

Your deployed boilerplate will have:
- ⚡ **Fast loading** (Next.js optimization)
- 📱 **Mobile responsive** (all components)
- ♿ **Accessible** (WCAG compliant)
- 🎨 **Consistent design** (Angular tokens)
- 🔍 **SEO friendly** (proper metadata)

## 🔄 Automatic Deployments

Once connected to Vercel:
- **Main branch** → Production deployment
- **Other branches** → Preview deployments
- **Pull requests** → Preview deployments with comments

## 📈 Analytics & Monitoring

Enable in Vercel dashboard:
- **Web Analytics** - Page views, performance
- **Speed Insights** - Core Web Vitals
- **Function logs** - Debug information

---

**Your boilerplate will be live and ready for the world! 🌍✨**
