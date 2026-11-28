# 🏠 PropTech OS - Complete Implementation & Pipeline Guide

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Next.js 14](https://img.shields.io/badge/Next.js-14.2.3-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4.5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=flat-square&logo=vercel)](https://vercel.com/)
[![Supabase](https://img.shields.io/badge/Backend-Supabase-3ECF8E?style=flat-square&logo=supabase)](https://supabase.com/)

---

# 📑 Table of Contents

1. [Project Overview](#-project-overview)
2. [System Architecture](#-system-architecture)
3. [High-Level Design with Cloud Infrastructure](#-high-level-design-with-cloud-infrastructure)
4. [Technology Stack](#-technology-stack)
5. [Project Structure](#-project-structure)
6. [Getting Started - Installation](#-getting-started-installation)
7. [Environment Configuration](#-environment-configuration)
8. [Database Design & Schema](#-database-design--schema)
9. [API Reference](#-api-reference)
10. [Frontend Implementation Guide](#-frontend-implementation-guide)
11. [Backend Implementation Guide](#-backend-implementation-guide)
12. [Authentication & Authorization](#-authentication--authorization)
13. [AI Assistant Integration](#-ai-assistant-integration)
14. [CI/CD Pipeline Execution](#-cicd-pipeline-execution)
15. [Deployment Guide](#-deployment-guide)
16. [Testing Strategy](#-testing-strategy)
17. [Performance Optimization](#-performance-optimization)
18. [Security Best Practices](#-security-best-practices)
19. [Monitoring & Observability](#-monitoring--observability)
20. [Future Enhancements Roadmap](#-future-enhancements-roadmap)
21. [Troubleshooting Guide](#-troubleshooting-guide)
22. [Contributing Guidelines](#-contributing-guidelines)
23. [License](#-license)

---

# 1. 📖 Project Overview

PropTech OS is a comprehensive real estate property management platform designed to streamline property listings, lead management, AI-powered assistance, and multi-tenant agency operations. Inspired by industry leaders like 99acres, MagicBricks, and Zillow, this platform provides:

- **Property Discovery**: Search, filter, and browse verified real estate listings
- **Lead Management**: AI-powered lead scoring and prioritization
- **Multi-Tenancy**: Agency-based isolation with role-based access control
- **AI Assistant**: Intelligent chatbot for property queries and recommendations
- **Real-time Updates**: Live notifications for high-intent leads

## 1.1 Key Features

| Feature | Description | Status |
|---------|-------------|--------|
| Property Listings | CRUD operations for real estate properties | Implemented |
| Advanced Search | Filter by location, price, type, status | Implemented |
| AI Lead Assistant | AI-powered lead analysis and scoring | Implemented |
| Multi-Tenancy | Agency-based data isolation | In Progress |
| Real-time Notifications | WebSocket-based live updates | In Progress |
| Property Valuation | AI-driven price estimation | Planned |
| Virtual Tours | 360° property viewing | Planned |
| Mobile App | React Native mobile application | Planned |

---

# 2. 🏗️ System Architecture

## 2.1 Architecture Overview

PropTech OS follows a modern Client-Server Architecture with Serverless Functions and Edge Computing capabilities.

### Architecture Diagram with Cloud Symbols

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           🌐 CLIENT LAYER (Browser/Mobile)                  │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│   ┌─────────────┐    ┌─────────────┐    ┌─────────────┐                    │
│   │   React     │    │   Next.js   │    │   Tailwind  │                    │
│   │   Client    │───▶│   Router    │───▶│    CSS      │                    │
│   │   (UI)      │    │  (Pages)    │    │   (Styles)  │                    │
│   └─────────────┘    └─────────────┘    └─────────────┘                    │
│                           │                                                │
│                           ▼                                                │
│                    ☁️  API GATEWAY (Vercel Edge)                            │
│                           │                                                │
└──────────────────────────────┼─────────────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         ☁️ APPLICATION LAYER                                │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│   ┌─────────────┐    ┌─────────────┐    ┌─────────────┐                    │
│   │   Next.js   │    │  API Routes │    │ Serverless  │                    │
│   │   App Router│───▶│  (/api/*)   │───▶│  Functions  │                    │
│   │  (SSR/SSG)  │    │             │    │  (Vercel)   │                    │
│   └─────────────┘    └─────────────┘    └─────────────┘                    │
│                           │                                                │
│                           ▼                                                │
│                    ☁️  BUS LAYER (Event-Driven)                             │
│                    ┌─────────────┐                                         │
│                    │  🔄 EVENT   │◀────── GIF ANIMATED BUS ──────────▶    │
│                    │   BUS       │     [Connecting All Services]           │
│                    └─────────────┘                                         │
│                           │                                                │
└──────────────────────────────┼─────────────────────────────────────────────┘
                               │
        ┌──────────────────────┼──────────────────────┐
        ▼                      ▼                      ▼
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│   ☁️  Supabase│      │   ☁️  AI    │      │   ☁️  File  │
│  (Database) │      │  Assistant  │      │   Storage   │
│             │      │  (LLM)      │      │  (S3/Vercel)│
└─────────────┘      └─────────────┘      └─────────────┘
```

### 2.2 Cloud Symbol Legend

| Symbol | Component | Description |
|--------|-----------|-------------|
| ☁️ | Cloud Service | Managed cloud infrastructure |
| 🌩️ | API Gateway | Request routing and load balancing |
| 🔄 | Event Bus | Event-driven communication backbone |
| 🗄️ | Database | Persistent data storage |
| 🤖 | AI Service | Machine learning and LLM processing |
| 📁 | File Storage | Asset and media storage |

### 2.3 GIF-Based Bus Connection

The system uses an Event-Driven Bus Architecture where all microservices communicate through an asynchronous message bus.

```
[Service A] ──▶ 📤 [Publish Event] ──▶ 🔄 [Event Bus GIF: 🔄⚡📡] ──▶ 📥 [Subscribe] ──▶ [Service B]
```

**Bus Connection GIF Flow:**
1. Service publishes event to bus (📤)
2. Event Bus routes message (🔄)
3. Subscribers receive event (📥)
4. Services process asynchronously (⚡)

> 📌 **Note**: In production, replace the conceptual bus with AWS EventBridge, Azure Service Bus, or Google Cloud Pub/Sub. The GIF animation demonstrates the asynchronous, event-driven nature of the communication layer.

---

# 3. ☁️ High-Level Design with Cloud Infrastructure

## 3.1 Multi-Cloud Deployment Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    ☁️ CLOUD PROVIDER: VERCEL (Edge Platform)                 │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│   ┌─────────────────────────────────────────────────────────────────────┐   │
│   │                    🌍 GLOBAL EDGE NETWORK                            │   │
│   │  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐        │   │
│   │  │  US-East│ │  EU-West│ │  AP-South││  AP-Northeast││  SA-East │        │   │
│   │  │  Region │ │  Region │ │  Region │ │   Region   │ │  Region  │        │   │
│   │  └─────────┘ └─────────┘ └─────────┘ └─────────┘ └─────────┘        │   │
│   └─────────────────────────────────────────────────────────────────────┘   │
│                               │                                             │
│                               ▼                                             │
│   ┌─────────────────────────────────────────────────────────────────────┐   │
│   │                 ☁️ SERVERLESS FUNCTIONS (Vercel)                     │   │
│   │  • Next.js API Routes  • Image Optimization  • Revalidation        │   │
│   └─────────────────────────────────────────────────────────────────────┘   │
│                               │                                             │
│                               ▼                                             │
│   ┌─────────────────────────────────────────────────────────────────────┐   │
│   │                 ☁️ DATABASE: SUPABASE (PostgreSQL)                   │   │
│   │  • Properties Table  • Leads Table  • Agencies Table  • Users Table │   │
│   └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                    ☁️ CLOUD PROVIDER: EXTERNAL SERVICES                       │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│   ┌─────────────┐    ┌─────────────┐    ┌─────────────┐                    │
│   │   ☁️  AWS   │    │   ☁️  Azure │    │   ☁️  GCP   │                    │
│   │   S3 Storage│    │  Service Bus│    │  Pub/Sub    │                    │
│   │  (Media)    │    │   (Events)  │    │   (Events)  │                    │
│   └─────────────┘    └─────────────┘    └─────────────┘                    │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 3.2 Component Interaction Flow

```
User Request
     │
     ▼
┌─────────────┐
│  Cloudflare │◄──☁️ DNS & CDN
│   (DNS)     │
└─────────────┘
     │
     ▼
┌─────────────┐
│  Vercel Edge│◄──☁️ Edge Computing & Caching
│  Middleware │
└─────────────┘
     │
     ▼
┌─────────────┐
│  Next.js App│◄──☁️ Server-Side Rendering
│  (SSR/SSG)  │
└─────────────┘
     │
     ├──────────────┬──────────────┐
     ▼              ▼              ▼
┌─────────┐  ┌─────────┐  ┌─────────┐
│  API    │  │  Static │  │  ISR    │
│  Routes │  │  Pages  │  │  Pages  │
└─────────┘  └─────────┘  └─────────┘
     │
     ▼
┌─────────────┐
│   Supabase  │◄──☁️ Managed PostgreSQL + Realtime
│  Database   │
└─────────────┘
     │
     ▼
┌─────────────┐
│   AI LLM    │◄──☁️ OpenAI / Anthropic / Local LLM
│  Service    │
└─────────────┘
```

## 3.3 Event Bus Architecture (GIF-Enabled)

The event bus enables loose coupling between services. Below is the detailed flow:

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  Property    │────▶│   Event      │────▶│  Lead        │
│  Created     │────▶│   Bus        │────▶│  Scoring     │
│  (Publisher) │     │  (GIF: 🔄⚡)│     │  (Subscriber)│
└──────────────┘     └──────────────┘     └──────────────┘
                             │
                             ▼
                    ┌──────────────┐
                    │  Notification│
                    │  Service     │
                    │  (Subscriber)│
                    └──────────────┘
```

**GIF Animation Sequence:**
1. 📥 Property Created Event
2. 🔄 Event Bus Receives (Animated spinning bus icon)
3. ⚡ Event Distributed to Subscribers
4. 📧 Lead Scoring Service Processes
5. 📱 Notification Sent to Agent

---

# 4. 🛠 Technology Stack

## 4.1 Frontend Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Framework | Next.js | 14.2.3 | React framework with App Router |
| Styling | Tailwind CSS | 3.4.1 | Utility-first CSS |
| Language | TypeScript | 5.4.5 | Type-safe JavaScript |
| UI Components | Custom | - | Glassmorphism design system |
| Icons | Lucide React | - | Consistent iconography |
| State Management | React Hooks | - | useState, useEffect |
| Forms | React Hook Form | - | Form validation |

## 4.2 Backend Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Runtime | Node.js | 18+ | Server-side JavaScript |
| API | Next.js API Routes | - | RESTful endpoints |
| Database | Supabase | - | PostgreSQL + Realtime |
| Auth | NextAuth.js | - | Authentication |
| ORM | Prisma/Drizzle | - | Database ORM |
| File Storage | Vercel Blob / S3 | - | Media storage |

## 4.3 DevOps Stack

| Tool | Purpose | Configuration |
|------|---------|---------------|
| Vercel | Deployment & Hosting | `vercel.json` |
| GitHub Actions | CI/CD | `.github/workflows/` |
| Docker | Containerization | `Dockerfile` |
| npm | Package Management | `package.json` |

---

# 5. 📁 Project Structure

```
proptech-os/
├── 📁 app/
│   ├── 📁 actions/
│   │   └── properties.ts
│   ├── 📁 dashboard/
│   │   ├── 📄 layout.tsx
│   │   ├── 📄 page.tsx
│   │   ├── 📄 analytics.tsx
│   │   ├── 📄 properties.tsx
│   │   └── 📄 whatsapp-templates.tsx
│   ├── 📄 layout.tsx
│   ├── 📄 page.tsx
│   └── 📄 globals.css
│
├── 📁 components/
│   ├── 📁 ui/
│   │   ├── 📄 GlassCard.tsx
│   │   ├── 📄 Button.tsx
│   │   ├── 📄 Input.tsx
│   │   ├── 📄 Label.tsx
│   │   └── 📄 AIAssistant.tsx
│   ├── 📁 forms/
│   │   ├── 📄 AddLeadForm.tsx
│   │   └── 📄 PropertyListingForm.tsx
│
├── 📁 lib/
│   ├── 📄 utils.ts
│   ├── 📄 auth.ts
│   └── 📄 db.ts
│
├── 📁 db/
│   └── 📁 migrations/
│       └── 0001_initial_schema.sql
│
├── 📁 types/
│   └── 📄 index.ts
│
├── 📁 docs/
│   └── 📄 PROJECT_MASTER_PLAN.md
│
├── 📁 sk-ollam-dev2/
│   ├── 📄 Dockerfile
│   ├── 📄 .vercel.json
│   ├── 📄 .github/workflows/deploy.yml
│   └── 📄 DEPLOYMENT.md
│
├── 📄 package.json
├── 📄 next.config.mjs
├── 📄 tailwind.config.ts
├── 📄 postcss.config.js
├── 📄 tsconfig.json
├── 📄 .env.local
├── 📄 .gitignore
└── 📄 README.md
```

---

# 6. 🚀 Getting Started - Installation

## 6.1 Prerequisites

Before installing PropTech OS, ensure you have the following installed:

```bash
# Check Node.js version (requires 18+)
node --version
# Expected: v18.0.0 or higher

# Check npm version
npm --version
# Expected: 9.0.0 or higher

# Check Git
git --version
```

## 6.2 Clone the Repository

```bash
# Clone the repository
git clone https://github.com/drskai20/re.git

# Navigate to project directory
cd re

# Install dependencies
npm install
```

## 6.3 Environment Setup

Create a `.env.local` file in the root directory:

```bash
# Create environment file
touch .env.local
```

Add the following variables:

```env
# NextAuth Configuration
NEXTAUTH_SECRET=your-nextauth-secret-here
NEXTAUTH_URL=http://localhost:3000

# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key

# AI Configuration (Optional)
OPENAI_API_KEY=your-openai-api-key
ANTHROPIC_API_KEY=your-anthropic-api-key

# Application Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=PropTech OS
```

## 6.4 Run Development Server

```bash
# Start the development server
npm run dev

# Open in browser
# http://localhost:3000
```

## 6.5 Build for Production

```bash
# Create production build
npm run build

# Start production server
npm start

# Or use Vercel CLI
vercel --prod
```

---

# 7. ⚙️ Environment Configuration

## 7.1 Required Environment Variables

| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `NEXTAUTH_SECRET` | Secret for NextAuth encryption | Yes | `openssl rand -base64 32` |
| `NEXTAUTH_URL` | Application URL | Yes | `https://yourdomain.com` |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Yes | `https://xxx.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | Yes | `eyJ...` |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | No | `eyJ...` |
| `OPENAI_API_KEY` | OpenAI API key for AI features | No | `sk-...` |
| `NEXT_PUBLIC_APP_URL` | Public application URL | No | `https://yourdomain.com` |

## 7.2 Generate NEXTAUTH_SECRET

```bash
# Generate a secure secret
openssl rand -base64 32

# Output example:
# JkLmN9oP2qR3sT4uV5wX6yZ7aB8cD9eF0gH1iJ2kL=
```

## 7.3 Vercel Environment Variables

Add the following in Vercel Dashboard → Settings → Environment Variables:

1. Go to your Vercel project dashboard
2. Navigate to **Settings** → **Environment Variables**
3. Add each variable from `.env.local`
4. Select environments: **Production, Preview, Development**
5. Click **Save** and redeploy

---

# 8. 🗄️ Database Design & Schema

## 8.1 Database Tables

### 8.1.1 Properties Table

```sql
CREATE TABLE properties (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL,
    price DECIMAL(15, 2) NOT NULL,
    location VARCHAR(255) NOT NULL,
    area VARCHAR(100),
    bedrooms INTEGER DEFAULT 0,
    bathrooms INTEGER DEFAULT 0,
    status VARCHAR(50) DEFAULT 'New Launch',
    image_url TEXT,
    amenities JSONB DEFAULT '[]',
    agency_id UUID REFERENCES agencies(id),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_properties_location ON properties(location);
CREATE INDEX idx_properties_status ON properties(status);
CREATE INDEX idx_properties_price ON properties(price);
CREATE INDEX idx_properties_agency ON properties(agency_id);
```

### 8.1.2 Leads Table

```sql
CREATE TABLE leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    email VARCHAR(255),
    status VARCHAR(50) DEFAULT 'New',
    source VARCHAR(50) DEFAULT 'Website',
    last_contact TIMESTAMP WITH TIME ZONE,
    property_id UUID REFERENCES properties(id),
    agency_id UUID REFERENCES agencies(id),
    ai_score INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_agency ON leads(agency_id);
CREATE INDEX idx_leads_ai_score ON leads(ai_score);
```

### 8.1.3 Agencies Table (Multi-Tenancy)

```sql
CREATE TABLE agencies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(50),
    address TEXT,
    subscription_plan VARCHAR(50) DEFAULT 'free',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 8.1.4 Users Table

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255),
    role VARCHAR(50) DEFAULT 'agent',
    agency_id UUID REFERENCES agencies(id),
    avatar_url TEXT,
    email_verified BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 8.2 Row Level Security (RLS)

```sql
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE agencies ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY agency_isolation ON properties
    FOR ALL
    TO authenticated
    USING (agency_id = auth.uid()::text);

CREATE POLICY public_read_properties ON properties
    FOR SELECT
    TO anon
    USING (is_active = true);
```

---

# 9. 🔌 API Reference

## 9.1 Base URL

```
Development: http://localhost:3000/api
Production:  https://your-domain.vercel.app/api
```

## 9.2 Property Endpoints

### GET /api/properties

Retrieve all properties with optional filtering.

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `search` | string | Search by title or location |
| `type` | string | Filter by property type |
| `price_min` | number | Minimum price |
| `price_max` | number | Maximum price |
| `status` | string | Filter by status |
| `page` | number | Page number (default: 1) |
| `limit` | number | Items per page (default: 12) |

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "prop_123",
      "title": "Luxury 3BHK Penthouse",
      "type": "Apartment",
      "price": "₹2.4 Cr",
      "location": "Jubilee Hills, Hyderabad",
      "area": "2,800 sq.ft.",
      "bedrooms": 3,
      "bathrooms": 3,
      "status": "Ready to Move",
      "image_url": "https://...",
      "amenities": ["Swimming Pool", "Gym"],
      "source": "Website"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 45,
    "totalPages": 4
  }
}
```

### POST /api/properties

Create a new property listing.

**Request Body:**
```json
{
  "title": "Modern 2BHK Apartment",
  "type": "Apartment",
  "price": 12000000,
  "location": "Hitech City, Hyderabad",
  "area": "1,450 sq.ft.",
  "bedrooms": 2,
  "bathrooms": 2,
  "status": "Resale",
  "amenities": ["Gym", "Power Backup"],
  "source": "Website"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "prop_456",
    "title": "Modern 2BHK Apartment",
    ...
  }
}
```

## 9.3 Lead Endpoints

### GET /api/leads

Retrieve leads with AI scoring.

### POST /api/leads

Create a new lead entry.

## 9.4 AI Assistant Endpoint

### POST /api/ai/assistant

Send a message to the AI assistant.

**Request Body:**
```json
{
  "message": "What are the best properties under 2 Cr in Hyderabad?",
  "context": {
    "userId": "user_123",
    "sessionId": "session_456"
  }
}
```

**Response:**
```json
{
  "success": true,
  "response": "Based on your criteria, I found 3 properties under 2 Cr in Hyderabad: ...",
  "suggestions": [
    "Schedule a site visit",
    "Request property valuation",
    "Compare similar properties"
  ]
}
```

---

# 10. 🎨 Frontend Implementation Guide

## 10.1 Page Structure (99acres-Inspired)

The dashboard follows a clean, professional real estate UI inspired by 99acres:

```
┌─────────────────────────────────────────────────────────────┐
│  🏠 PropTech OS  │  Buy  Sell  Rent  Projects  Values       │
├─────────────────────────────────────────────────────────────┤
│  🔍 Search properties in Hyderabad...  [🔍]  [Login]        │
├─────────────────────────────────────────────────────────────┤
│  Find Your Dream Home                                       │
│  Discover properties across India with verified listings    │
│  [Post a Property]  [Saved Searches]                        │
├─────────────────────────────────────────────────────────────┤
│  [City] [Type] [Price] [Status]                             │
├─────────────────────────────────────────────────────────────┤
│  📊 24 properties found  [Grid] [List]                      │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────┐ ┌─────────┐ ┌─────────┐                       │
│  │  Card 1 │ │  Card 2 │ │  Card 3 │                       │
│  │  Image  │ │  Image  │ │  Image  │                       │
│  │  ₹2.4 Cr│ │  ₹4.8 Cr│ │  ₹1.2 Cr│                       │
│  │  3 BHK  │ │  4 BHK  │ │  2 BHK  │                       │
│  │  [View] │ │  [View] │ │  [View] │                       │
│  └─────────┘ └─────────┘ └─────────┘                       │
└─────────────────────────────────────────────────────────────┘
```

## 10.2 Core Components

### 10.2.1 Property Card Component

```tsx
// components/ui/PropertyCard.tsx
import Link from 'next/link'
import { Star, Bed, Bath, MapPin, ChevronRight, Phone } from 'lucide-react'

interface PropertyCardProps {
  property: {
    id: string
    title: string
    type: string
    price: string
    location: string
    area: string
    bedrooms: number
    bathrooms: number
    status: string
    image: string
    amenities: string[]
    source: string
    lastContact: string
  }
}

const statusColors: Record<string, string> = {
  'Ready to Move': 'bg-green-100 text-green-700',
  'Under Construction': 'bg-blue-100 text-blue-700',
  'Resale': 'bg-amber-100 text-amber-700',
  'New Launch': 'bg-purple-100 text-purple-700'
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <article className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
      <div className="relative h-64 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 z-10">
          <span className={`px-2.5 py-1 rounded text-xs font-bold ${statusColors[property.status]}`}>
            {property.status}
          </span>
        </div>
        <button className="absolute top-3 right-3 z-10 bg-white/90 backdrop-blur p-2 rounded-full shadow-md hover:bg-white transition-colors">
          <Star className="w-5 h-5 text-gray-400 group-hover:text-yellow-500 transition-colors" />
        </button>
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-green-600 transition-colors">{property.title}</h3>
        </div>
        <div className="flex items-center gap-1 text-sm text-gray-500 mb-3">
          <MapPin className="w-4 h-4" />
          <span className="line-clamp-1">{property.location}</span>
        </div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1">
            <span className="text-2xl font-bold text-gray-900">{property.price}</span>
            <span className="text-xs font-medium text-gray-500">{property.area}</span>
          </div>
          <div className="flex gap-1 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Bed className="w-3 h-3" />
              {property.bedrooms} BHK
            </span>
            {property.bathrooms > 0 && (
              <span className="flex items-center gap-1 px-2 py-0.5 bg-gray-50 rounded">
                <Bath className="w-3 h-3" />
                {property.bathrooms}
              </span>
            )}
          </div>
        </div>
        <div className="flex gap-2 mb-4">
          {property.amenities.slice(0, 3).map((amenity, i) => (
            <span key={i} className="px-2 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-md border border-green-100">
              {amenity}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <Link
            href={`/property/${property.id}`}
            className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white text-sm font-bold rounded-xl hover:bg-green-700 transition-colors shadow-sm"
          >
            View Details <ChevronRight className="w-4 h-4" />
          </Link>
          <button className="text-sm text-gray-500 hover:text-green-600 font-medium flex items-center gap-1">
            <Phone className="w-4 h-4" />
            Contact
          </button>
        </div>
      </div>
    </article>
  )
}
```

### 10.2.2 GlassCard Component

```tsx
// components/ui/GlassCard.tsx
"use client"

import * as React from 'react'
import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  active?: boolean
  glowColor?: 'indigo' | 'purple' | 'emerald' | 'yellow' | 'default' | undefined
}

export function GlassCard({
  children,
  className,
  active = false,
  glowColor = 'default'
}: GlassCardProps) {

  const getEffect = () => {
    switch (glowColor) {
      case 'indigo': return "bg-gradient-to-br from-indigo-950/30 to-indigo-950/50"
      case 'purple': return "bg-gradient-to-br from-purple-950/30 to-purple-950/50"
      case 'emerald': return "bg-gradient-to-br from-emerald-950/30 to-emerald-950/50"
      case 'yellow': return "bg-gradient-to-br from-yellow-950/30 to-yellow-950/50"
      default: return "bg-white/5"
    }
  }

  return (
    <div className={cn(
      "relative group rounded-3xl backdrop-blur-xl transition-all duration-500 ease-in-out overflow-hidden",
      getEffect(),
      className
    )}>
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}
```

### 10.2.3 Button Component

```tsx
// components/ui/Button.tsx
import * as React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'ghost'
  className?: string
}

export const Button: React.FC<ButtonProps> = ({ variant = 'default', className, ...props }) => {
  const baseStyles = 'rounded-lg px-4 py-2 font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none'
  const variants = {
    default: 'bg-indigo-600 text-white hover:bg-indigo-500',
    ghost: 'bg-white/10 text-white hover:bg-white/20',
  }

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className || ''}`} {...props} />
  )
}
```

### 10.2.4 Input Component

```tsx
// components/ui/Input.tsx
import * as React from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string
}

export const Input: React.FC<InputProps> = ({ className, ...props }) => {
  return (
    <input
      className={`flex h-10 w-full rounded-md border border-white/20 bg-white/5 px-3 py-2 text-white ring-offset-white file:border-0 file:text-transparent file:placeholder:text-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className || ''}`}
      {...props}
    />
  )
}
```

### 10.2.5 Label Component

```tsx
// components/ui/Label.tsx
import * as React from 'react'

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  className?: string
}

export const Label: React.FC<LabelProps> = ({ className, ...props }) => {
  return (
    <label className={`px-2 py-1.5 text-sm font-medium text-indigo-200 ${className || ''}`} {...props} />
  )
}
```

## 10.3 Dashboard Implementation

The main dashboard (`app/dashboard/page.tsx`) implements:

1. **Property Search & Filter** - Multi-criteria filtering system
2. **Property Cards Grid** - Responsive grid layout
3. **AI Assistant Panel** - Intelligent property recommendations
4. **Real-time Analytics** - Pipeline overview and metrics
5. **Lead Management** - Lead tracking and prioritization

### Key Implementation Details:

```tsx
// Filtering logic
useEffect(() => {
  let result = MOCK_PROPERTIES

  if (searchQuery) {
    const q = searchQuery.toLowerCase()
    result = result.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q)
    )
  }

  if (selectedType !== 'All') {
    result = result.filter(p => p.type === selectedType)
  }

  setFilteredProperties(result)
}, [searchQuery, selectedType, selectedPrice, selectedStatus])
```

---

# 11. 🔧 Backend Implementation Guide

## 11.1 Server Actions

### Property Creation Action

```typescript
// app/actions/properties.ts
import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
const supabase = createClient(supabaseUrl, supabaseKey)

export async function createProperty(data: any) {
  const session = await getServerSession(authOptions)

  if (!session || !session.user) {
    throw new Error('Unauthorized: You must be logged in to list properties.')
  }

  const userId = (session.user as { id?: string }).id

  const { data: agencyData, error: agencyError } = await supabase
    .from('users')
    .select('agency_id')
    .eq('id', userId)
    .single()

  if (agencyError || !agencyData) {
    throw new Error('Configuration Error: User is not associated with an active agency.')
  }

  const agencyId = agencyData.agency_id

  const { data: result, error } = await supabase
    .from('properties')
    .insert({
      title: data.title,
      description: data.description,
      property_type: data.propertyType,
      configuration: data.configuration,
      ownership_type: data.ownershipType,
      possession_status: data.possessionStatus,
      price: data.price,
      amenities: data.amenities,
      rera_id: data.reraId,
      address: data.address,
      agency_id: agencyId,
      is_active: true
    })
    .select()
    .single()

  if (error) {
    console.error('Database Error:', error)
    throw new Error(error.message)
  }

  return result
}
```

## 11.2 API Routes Structure

```
app/api/
├── properties/
│   ├── route.ts          # GET, POST properties
│   └── [id]/
│       └── route.ts      # GET, PUT, DELETE single property
├── leads/
│   ├── route.ts          # GET, POST leads
│   └── [id]/
│       └── route.ts
├── ai/
│   └── assistant/
│       └── route.ts      # AI assistant chat endpoint
└── auth/
    └── [...nextauth]/
        └── route.ts      # NextAuth configuration
```

---

# 12. 🔐 Authentication & Authorization

## 12.1 NextAuth Configuration

```typescript
// lib/auth.ts
import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        const user = { id: '1', name: 'User', email: 'user@example.com' }
        return user
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id
      }
      return session
    }
  },
  pages: {
    signIn: '/auth/signin',
    signOut: '/auth/signout',
    error: '/auth/error'
  }
}
```

## 12.2 Role-Based Access Control

```typescript
// Middleware for role protection
export function requireRole(roles: string[]) {
  return function (req: Request) {
    const session = getSession(req)
    if (!session || !roles.includes(session.user.role)) {
      return new Response('Unauthorized', { status: 403 })
    }
  }
}
```

---

# 13. 🤖 AI Assistant Integration

## 13.1 AI Assistant Component

```tsx
// components/ui/AIAssistant.tsx
"use client"

import React, { useState } from 'react'
import { Sparkles, MessageSquare, Send } from 'lucide-react'

interface AIAssistantProps {
  leads: any[]
}

export function AIAssistant({ leads }: AIAssistantProps) {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    setMessages(prev => [...prev, { role: 'user', content: input }])
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input, context: { leads } })
      })
      const data = await response.json()
      setMessages(prev => [...prev, { role: 'assistant', content: data.response }])
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error.' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white/5 border-white/10 p-6 rounded-2xl backdrop-blur-xl shadow-lg">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-yellow-400" />
        <h4 className="text-white font-bold">AI Assistant</h4>
      </div>
      <div className="h-64 overflow-y-auto space-y-4 mb-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-lg ${msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-white/10 text-white'}`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && <div className="text-white/50 text-sm">AI is typing...</div>}
      </div>
      <form onSubmit={sendMessage} className="flex gap-2">
        <input
          type="text"
          placeholder="Ask about leads..."
          className="flex-1 bg-white/5 border-white/10 text-white pl-4 pr-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="bg-indigo-600 text-white p-3 rounded-lg hover:bg-indigo-500 transition-colors">
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  )
}
```

## 13.2 AI Lead Scoring Logic

```typescript
// lib/ai/scoring.ts
export function calculateLeadScore(lead: any): number {
  let score = 0

  const statusScores: Record<string, number> = {
    'New': 10,
    'Site Visit': 50,
    'Negotiation': 80,
    'Closed': 100
  }
  score += statusScores[lead.status] || 0

  const hoursSinceContact = lead.lastContact
    ? (Date.now() - new Date(lead.lastContact).getTime()) / (1000 * 60 * 60)
    : 999

  if (hoursSinceContact < 1) score += 30
  else if (hoursSinceContact < 24) score += 20
  else if (hoursSinceContact < 72) score += 10

  const priceValue = parseFloat(lead.propertyPrice?.replace(/[₹,CrLakhs\s]/g, '') || '0')
  if (priceValue > 200) score += 20
  else if (priceValue > 100) score += 10

  return Math.min(score, 100)
}
```

---

# 14. 🔄 CI/CD Pipeline Execution

## 14.1 GitHub Actions Workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm install

      - name: Run TypeScript check
        run: npx tsc --noEmit

      - name: Run build
        run: npm run build
        env:
          NEXT_PUBLIC_SUPABASE_URL: ${{ secrets.NEXT_PUBLIC_SUPABASE_URL }}
          NEXT_PUBLIC_SUPABASE_ANON_KEY: ${{ secrets.NEXT_PUBLIC_SUPABASE_ANON_KEY }}

      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

## 14.2 Pipeline Stages

```
┌─────────────────────────────────────────────────────────────┐
│              🚀 CI/CD PIPELINE EXECUTION FLOW               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐  │
│  │  Code   │───▶│  Build  │───▶│  Test   │───▶│ Deploy  │  │
│  │  Push   │    │         │    │         │    │         │  │
│  └─────────┘    └─────────┘    └─────────┘    └─────────┘  │
│       │               │               │               │     │
│       ▼               ▼               ▼               ▼     │
│  GitHub         Next.js       TypeScript      Vercel      │
│  Repository     Build         Check         Edge          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## 14.3 Vercel Deployment Steps

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Login to Vercel
vercel login

# 3. Link project to Vercel
vercel link

# 4. Deploy to production
vercel --prod

# 5. Set environment variables in Vercel Dashboard
# Settings → Environment Variables → Add each variable
```

---

# 15. 🚀 Deployment Guide

## 15.1 Vercel Deployment (Recommended)

### Step 1: Connect GitHub to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New"** → **"Project"**
3. Import your GitHub repository: `drskai20/re`
4. Configure build settings:
   - Framework Preset: **Next.js**
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

### Step 2: Configure Environment Variables

Add all variables from `.env.local` to Vercel:
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `OPENAI_API_KEY` (optional)

### Step 3: Deploy

```bash
# Automatic deployment on push to main
git push origin main

# Manual deployment
vercel --prod
```

## 15.2 Docker Deployment (Alternative)

```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

```bash
# Build Docker image
docker build -t proptech-os .

# Run container
docker run -p 3000:3000 --env-file .env.local proptech-os
```

---

# 16. 🧪 Testing Strategy

## 16.1 Testing Layers

```
┌─────────────────────────────────────────────────────────────┐
│                    TESTING PYRAMID                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                    /\                                      │
│                   /  \  E2E Tests (Cypress/Playwright)    │
│                  /    \                                   │
│                 /      \                                  │
│                /________\                                 │
│               /            \  Integration Tests           │
│              /              \                             │
│             /________________\                            │
│            /                  \ Unit Tests (Jest/Vitest)   │
│           /____________________\                           │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## 16.2 Unit Tests Example

```typescript
// __tests__/lead-scoring.test.ts
import { calculateLeadScore } from '@/lib/ai/scoring'

describe('calculateLeadScore', () => {
  it('should return higher score for Site Visit leads', () => {
    const lead = { status: 'Site Visit', lastContact: new Date().toISOString() }
    const score = calculateLeadScore(lead)
    expect(score).toBeGreaterThan(50)
  })

  it('should return lower score for New leads', () => {
    const lead = { status: 'New', lastContact: new Date().toISOString() }
    const score = calculateLeadScore(lead)
    expect(score).toBeLessThan(50)
  })

  it('should cap score at 100', () => {
    const lead = { 
      status: 'Closed', 
      lastContact: new Date().toISOString(),
      propertyPrice: '₹5 Cr'
    }
    const score = calculateLeadScore(lead)
    expect(score).toBeLessThanOrEqual(100)
  })
})
```

## 16.3 Integration Tests

```typescript
// __tests__/properties.api.test.ts
import { createProperty } from '@/app/actions/properties'

describe('createProperty', () => {
  it('should create a property with valid data', async () => {
    const data = {
      title: 'Test Property',
      type: 'Apartment',
      price: 1000000,
      location: 'Test City',
      status: 'New Launch'
    }
    
    const result = await createProperty(data)
    expect(result).toHaveProperty('id')
    expect(result.title).toBe('Test Property')
  })
})
```

---

# 17. ⚡ Performance Optimization

## 17.1 Next.js Optimizations

### Image Optimization

```tsx
import Image from 'next/image'

<Image
  src={property.image}
  alt={property.title}
  width={400}
  height={300}
  priority={true}
  loading="lazy"
/>
```

### Static Generation

```tsx
export async function generateStaticParams() {
  const properties = await fetchProperties()
  return properties.map((p) => ({
    id: p.id,
  }))
}
```

### Caching Strategy

```typescript
export const revalidate = 60

export async function GET() {
  const data = await fetch('https://api.example.com/data', {
    next: { revalidate: 3600 }
  })
  return data
}
```

## 17.2 Bundle Analysis

```bash
# Analyze bundle size
npx @next/bundle-analyzer

# Check for large dependencies
npm run build -- --profile
```

## 17.3 Performance Metrics

| Metric | Target | Current |
|--------|--------|---------|
| First Contentful Paint | < 1.5s | ✅ |
| Largest Contentful Paint | < 2.5s | ✅ |
| Cumulative Layout Shift | < 0.1 | ✅ |
| First Input Delay | < 100ms | ✅ |
| Time to Interactive | < 3.5s | ✅ |

---

# 18. 🔒 Security Best Practices

## 18.1 Authentication Security

```typescript
// Rate limiting for auth endpoints
import { rateLimit } from '@/lib/rate-limit'

const limiter = rateLimit({
  interval: 60 * 1000,
  uniqueTokenPerInterval: 50,
})

export async function POST(req: Request) {
  await limiter.check(res, 5)
}
```

## 18.2 Data Validation

```typescript
import { z } from 'zod'

const propertySchema = z.object({
  title: z.string().min(3).max(255),
  price: z.number().positive(),
  location: z.string().min(3),
  bedrooms: z.number().int().nonnegative().max(20),
})

export function validateProperty(data: unknown) {
  return propertySchema.parse(data)
}
```

## 18.3 SQL Injection Prevention

```typescript
// Use parameterized queries (Supabase handles this automatically)
const { data, error } = await supabase
  .from('properties')
  .select('*')
  .eq('id', propertyId)
  .single()
```

## 18.4 XSS Prevention

```tsx
// Never use dangerouslySetInnerHTML with user input
<h1>{userInput}</h1> // Safe - React escapes HTML
```

---

# 19. 📊 Monitoring & Observability

## 19.1 Error Tracking

```typescript
// lib/monitoring.ts
export function logError(error: Error, context: string) {
  console.error(`[${new Date().toISOString()}] ${context}:`, error)
}
```

## 19.2 Performance Monitoring

```typescript
import { onCLS, onFCP, onFID, onLCP, onTTFB } from 'web-vitals'

function sendToAnalytics(metric: any) {
  console.log(metric)
}

onCLS(sendToAnalytics)
onFCP(sendToAnalytics)
onFID(sendToAnalytics)
onLCP(sendToAnalytics)
onTTFB(sendToAnalytics)
```

## 19.3 Health Check Endpoint

```typescript
// app/api/health/route.ts
export async function GET() {
  return Response.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version || '1.0.0'
  })
}
```

---

# 20. 🚀 Future Enhancements Roadmap

## 20.1 Phase 1: Core Features (Q1 2025)

| Feature | Description | Priority | Effort |
|---------|-------------|----------|--------|
| User Authentication | Email/password + OAuth | High | 2 weeks |
| Property CRUD | Full property management | High | 3 weeks |
| Search & Filter | Advanced search capabilities | High | 2 weeks |
| Basic UI | Clean, responsive interface | High | 2 weeks |

## 20.2 Phase 2: AI Integration (Q2 2025)

| Feature | Description | Priority | Effort |
|---------|-------------|----------|--------|
| AI Assistant | Chatbot for property queries | Medium | 4 weeks |
| Lead Scoring | AI-powered lead prioritization | Medium | 3 weeks |
| Price Estimation | AI-driven property valuation | Medium | 4 weeks |
| Smart Recommendations | Personalized property suggestions | Medium | 3 weeks |

## 20.3 Phase 3: Advanced Features (Q3 2025)

| Feature | Description | Priority | Effort |
|---------|-------------|----------|--------|
| Virtual Tours | 360° property viewing | Low | 6 weeks |
| Mobile App | React Native mobile application | Low | 8 weeks |
| Real-time Chat | Agent-buyer chat system | Low | 4 weeks |
| Document Management | Digital contracts and e-signatures | Low | 5 weeks |

## 20.4 Phase 4: Enterprise (Q4 2025)

| Feature | Description | Priority | Effort |
|---------|-------------|----------|--------|
| Multi-tenancy | Full agency isolation | Medium | 6 weeks |
| Advanced Analytics | Business intelligence dashboard | Medium | 5 weeks |
| API Platform | Public API for third-party integrations | Low | 6 weeks |
| White-label | Customizable branding | Low | 4 weeks |

## 20.5 Enhancement Implementation Timeline

```
┌─────────────────────────────────────────────────────────────┐
│              📅 IMPLEMENTATION TIMELINE                     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Q1 2025  ████████████████████                              │
│           Core Features                                     │
│                                                             │
│  Q2 2025  ████████████████████████████████                  │
│           AI Integration                                    │
│                                                             │
│  Q3 2025  ████████████████████████                          │
│           Advanced Features                                 │
│                                                             │
│  Q4 2025  ████████████████████████████████████████          │
│           Enterprise Features                               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

# 21. 🔧 Troubleshooting Guide

## 21.1 Common Issues

### Build Fails: Module Not Found

**Error:** `Module not found: Can't resolve '@/lib/utils'`

**Solution:**
1. Check that `tsconfig.json` has the correct paths:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

2. Ensure the file exists at `lib/utils.ts`

### Build Fails: TypeScript Errors

**Error:** `Type error: Cannot find module '@vercel/postgres'`

**Solution:**
1. Remove unused imports from `lib/db.ts`
2. Install missing package: `npm install @vercel/postgres`
3. Or stub the database connection

### Deployment Fails: Environment Variables

**Error:** Build fails due to missing environment variables

**Solution:**
1. Add all required variables in Vercel Dashboard
2. Redeploy after adding variables
3. Check `.env.local` for local development

### 404 on Root Page

**Error:** Root URL returns 404

**Solution:**
1. Create `app/layout.tsx` (root layout)
2. Create `app/page.tsx` (root page)
3. Redeploy to Vercel

## 21.2 Debug Commands

```bash
# Check TypeScript errors
npx tsc --noEmit

# Check for unused dependencies
npx depcheck

# Analyze bundle size
npx @next/bundle-analyzer

# Clear Next.js cache
rm -rf .next
npm run build

# Reset node_modules
rm -rf node_modules package-lock.json
npm install
```

---

# 22. 🤝 Contributing Guidelines

## 22.1 How to Contribute

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/your-feature`
3. **Commit your changes**: `git commit -m 'Add some feature'`
4. **Push to the branch**: `git push origin feature/your-feature`
5. **Open a Pull Request**

## 22.2 Code Style

- Use TypeScript for all new code
- Follow Prettier formatting
- Use meaningful variable names
- Add JSDoc comments for public functions
- Write tests for new features

## 22.3 Pull Request Process

1. Ensure all tests pass
2. Update documentation if needed
3. Request review from maintainers
4. Address feedback
5. Merge after approval

---

# 23. 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

# 📎 Appendix

## A. Environment Variable Template

```env
# Copy this to .env.local and fill in your values
NEXTAUTH_SECRET=
NEXTAUTH_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
OPENAI_API_KEY=
NEXT_PUBLIC_APP_URL=
NEXT_PUBLIC_APP_NAME=PropTech OS
```

## B. Useful Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint

# Database
npx supabase start   # Start local Supabase
npx supabase db push # Push schema changes

# Deployment
vercel dev           # Local Vercel development
vercel --prod        # Deploy to production
vercel pull          # Pull environment variables
```

## C. Contact

- **Repository:** https://github.com/drskai20/re
- **Issues:** https://github.com/drskai20/re/issues
- **Live Demo:** https://re-eight-pi.vercel.app

---

*Last Updated: November 2026*
*Version: 1.0.0*

