# ProTech OS - Lead Management Dashboard

A modern lead management dashboard with AI-powered assistance for real estate professionals.

## 🚀 Quick Deploy Options

### Option 1: Vercel (Recommended) ⭐ Easiest

```bash
npm install
npm run build
vercel --prod
```

Or upload via web interface: https://vercel.com/new

**Steps:**
1. Push your code to GitHub
2. Connect your repo on [Vercel](https://vercel.com/new)
3. Build command: `npm run build` (default)
4. Start command: `npm start` (default)

### Option 2: Netlify

```bash
npm install
npm run build
netlify deploy --prod
```

Or use the drag-and-drop interface at [Netlify](https://app.netlify.com)

### Option 3: Docker Deployment

```bash
docker build -t proptech-os .
docker run -p 3000:3000 proptech-os
```

## 📦 Setup Instructions

### Prerequisites
- Node.js 18+ (required for Next.js 14)
- npm or yarn package manager

### Development Mode

```bash
npm install
npm run dev
```

Then open: `http://localhost:3000`

### Production Build

```bash
npm install
npm run build
npm start
```

## 🏠 Dashboard Features

- **AI Assistant Integration**: Real-time chat with contextual lead suggestions
- **Pipeline Management**: Track leads through different stages
- **Priority Alerts**: Automated notifications for high-intent and negotiation leads
- **Lead Scoring**: AI-powered lead prioritization
- **Real-time Updates**: WebSocket integration for live data sync

## 🎨 Technologies Used

- **Next.js 14** (App Router)
- **React 18**
- **Tailwind CSS**
- **Lucide Icons**
- **Supabase** (for database & auth - optional)

## 📝 Environment Variables

Copy `.env.local.example` to `.env.local` and set your credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_url
SUPABASE_ANON_KEY=your_key
```

## 🔧 Common Issues

### Build fails with TypeScript errors
- Ensure all type definitions are correct
- Run `npx tsc --noEmit` before committing

### Missing dependencies
- Run `npm install` in project root directory
- Check that all packages are installed

## 🚀 Next Steps

1. Deploy to your preferred hosting platform
2. Set up environment variables
3. Configure Supabase or other backend services
4. Test the AI assistant integration
5. Enable production monitoring
