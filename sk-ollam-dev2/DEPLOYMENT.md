# Deployment Guide - ProTech OS Dashboard

## 🚀 Quick Deploy Options

### Option 1: Vercel (Recommended) ⭐ Easiest

**Steps:**
1. Go to [Vercel](https://vercel.com/new)
2. Connect your GitHub repository
3. Use these build settings:
   - Build Command: `npm run build` (default)
   - Start Command: `npm start` (default)
4. Add environment variables in Vercel dashboard

**Environment Variables to Set:**
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_anon_key
NODE_ENV=production
```

Deploy command: `vercel --prod`

---

### Option 2: Netlify (Drag & Drop)

**Steps:**
1. Go to [Netlify](https://app.netlify.com/teams/deploy)
2. Drag and drop the `./out` or `.next` folder
3. Or use command line:
   ```bash
   netlify deploy --prod
   ```
4. Add environment variables in Netlify dashboard

**Environment Variables:**
```env
NEXT_PUBLIC_SUPABASE_URL=your_url
SUPABASE_ANON_KEY=your_key
```

---

### Option 3: Manual Deployment (Any Host)

#### Step 1: Build the project
```bash
npm install
npm run build
npm start
```

#### Step 2: Deploy to your host
- **Nginx**: Copy `./out` to `/var/www/proptech`
- **Apache**: Copy `./out` to `htdocs/proptech`
- **Cloudflare Pages**: Push to GitHub + settings

---

## 📦 Docker Deployment

### Build Image
```bash
docker build -t proptech-os .
```

### Run Container
```bash
docker run -p 3000:3000 proptech-os
```

### Cloud Deployment
```bash
# Run on AWS EC2/ECS
docker run -d -p 8080:3000 proptech-os

# Deploy to Kubernetes
kubectl apply -f kubernetes/deployment.yaml
```

---

## 🎛️ Environment Variables Required

### For Vercel/Next.js

Add these variables in your hosting platform's dashboard:

| Variable | Description | Example |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | `https://xxyyy...supabase.co` |
| `SUPABASE_ANON_KEY` | Supabase anon key | `eyJhbGc...abc123` |
| `NODE_ENV` | Environment mode | `production` |
| `NEXTAUTH_URL` | Production URL | `https://your-domain.com` |

### For Supabase Integration

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Navigate to Settings → API
3. Copy the Anon Key and Project URL
4. Add them as environment variables in your hosting platform

---

## 🔧 Build Configuration

### Next.js Optimizations

The build configuration is optimized for:

- **Static Generation**: Pre-generate routes at build time
- **Edge Functions**: Serverless functions on Vercel edge network
- **Image Optimization**: Automatic format conversion and delivery
- **Transpile Plugins**: Support for custom Babel plugins

---

## ✅ Verification Checklist

Before deploying:

- [ ] All dependencies installed (`npm install`)
- [ ] Build passes without errors (`npm run build`)
- [ ] Environment variables configured
- [ ] Supabase credentials set up
- [ ] Database connection tested locally
- [ ] Static files generated in `.next/static`
- [ ] CORS headers configured for your domain

---

## 🚨 Common Issues & Solutions

### Issue: Build fails with TypeScript errors
```bash
# Solution: Update tsconfig.json or add missing type definitions
npm install --save-dev typescript @types/react @types/node
npx tsc --noEmit
```

### Issue: Supabase connection fails
```bash
# Ensure NEXT_PUBLIC_SUPABASE_URL is set correctly
# Test locally: curl http://localhost:3000/api/auth/v1/
```

### Issue: Static files not loading
```bash
# Check .next/static directory exists
ls -la ./out/.next/static/
```

---

## 📈 Post-Deployment

After deploying, test these endpoints:

```bash
# Health check
curl http://your-domain.com

# API route
curl http://your-domain.com/api/auth/v1/cache-clear

# Check deployment logs
vercel --preview # Vercel
netlify deploy --list # Netlify (shows latest deployment)
```

---

## 🔄 CI/CD Automation

GitHub Actions workflow included at `.github/workflows/deploy.yml` will:

1. Checkout code
2. Install dependencies
3. Run linting
4. Build the application
5. Deploy to Vercel (auto on merge to main)

To enable:
1. Create `.github/workflows/` directory in your repo
2. Upload this file using GitHub's UI or CLI
