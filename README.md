# PropTech OS: High-End Real Estate Management Platform

PropTech OS is a premium, multi-tenant real estate management system designed for high-growth agencies. It combines a bespoke **"Glassfluid"** design system with a heavy-duty backend architecture to manage high-volume property listings, lead generation, and real-time WhatsApp communication.

## 🗺️ Architecture Overview

PropTech OS is built on a modern, distributed stack designed for scalability and high-performance interactions.

### High-Level System Architecture

```mermaid
graph TD
    subgraph "Client Tier (Frontend)"
        User((User/Agent)) --> WebApp[Next.js Web App]
        WebApp --> State[React State Management]
    end

    subgraph "Application Tier (Backend)"
        WebApp --> API_Gateway[Next.js Server Actions]
        API_Gateway --> Auth_Service[NextAuth.js / Supabase Auth]
        API_Gateway --> Logic_Engine[Business Logic Layer]
    end

    subgraph "Data & Integration Layer"
        Logic_Engine --> DB[(Supabase / PostgreSQL)]
        Logic_Engine --> WhatsApp_API{Meta Graph API}
        Logic_Engine --> Media_Storage[Cloudinary / S3]
    end

    subgraph "External Services"
        WhatsApp_API --> Meta_Platforms[WhatsApp Business API]
        DB --> Analytics[Analytics Dashboard]
    end

    style WebApp fill:#4f46e5,stroke:#fff,color:#fff
    style API_Gateway fill:#4f46e5,stroke:#fff,color:#fff
    style DB fill:#3730a3,stroke:#fff,color:#fff
    style Meta_Platforms fill:#06c1ee,stroke:#fff,color:#fff
    style User fill:#fff,stroke:#333
```

---

## 📖 Development & Production Guide

### 1. Project Overview
PropTech OS addresses the fragmentation in real estate management by providing a unified "Command Center" for listing properties, tracking leads, and communicating via WhatsApp.

### 2. The "Glassfluid" Design System
A bespoke aesthetic combining:
- **Glassmorphism:** High-transparency layers with backdrop blurs.
- **Fluidity:** Smooth-motion transitions and layout shifts.
- **Indigo-Pulse:** A color palette centered on deep indigo and vibrant purple.

### 3. Technology Stack
- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **Database:** Supabase (PostgreSQL)
- **Authentication:** NextAuth.js (Multi-tenant)
- **Communication:** Meta Graph API (WhatsApp Business)
- **Hosting:** Vercel

### 4. Local Installation
To run this project locally, you need Node.js installed.
```bash
# Clone the repository
git clone https://github.com/drskai20/re.git
cd re

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local
```

### 5. Environment Configuration
You must configure the following in `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `DATABASE_URL` (PostgreSQL Connection String)
- `WHATSAPP_ACCESS_TOKEN`
- `WHATSAPP_PHONE_NUMBER_ID`

### 6. Database Schema (Multi-tenant)
The system uses a **Tenant-Isolated Schema**. Every row in the `properties` and `leads` tables is strictly scoped by an `agency_id`.

### 7. Authentication & Security
- **Auth Provider:** NextAuth.js handles session management.
- **Middleware:** Ensures that all requests for `/dashboard/*` are authenticated.
- **RLS (Row Level Security):** Applied at the database level to prevent cross-tenant data leakage.

### 8. Property Listing Flow (99acres-Inspired)
A multi-step wizard designed to capture high-fidelity data:
- **Step 1: Basic Info** (Title, Type, Configuration)
- **Step 2: Specifications** (Possession, RERA, Amenities)
- **Step 3: Review & Publish** (Confirmation & Media)

### 10. Lead Management System
The "Pulse" of the application:
- **Real-time Status:** Tracks "New," "Site Visit," and "Negotiation" statuses.
- **Quick-Add:** A friction-less side-panel for rapid entry.
- **Filtering:** Instant-search across name, phone, and source.

### 11. Communication Hub (WhatsApp)
The bridge to the customer:
- **Template Management:** Create, edit, and organize WhatsApp quick-replies.
- **Simulated Testing:** Built-in testing for rapid prototyping.
- **Production Ready:** Connected to Meta's Graph API.

### 12. Data Flow Logic
1.  **Action:** User submits `PropertyListingForm`.
2.  **Validation:** Server Action validates inputs and checks `agency_id` permissions.
3.  **Transaction:** Data is written to Supabase.
4.  **Notification:** Success/Error is reflected in the UI.

### 13. Production Deployment (Vercel)
- **Project Linking:** Link the GitHub repo to Vercel.
- **Environment Variables:** Ensure all keys are added to the Vercel dashboard.
- **Auto-deploy:** Vercel detects changes to the `main` branch and triggers a production build.

### 14. WhatsApp Implementation Details
The system interacts with Meta's `v17.0` API. It specifically handles:
- `template` payloads
- `recipient_phone_number` routing
- `messaging_product` identification

### 15. Roadmap & Future Enhancements
- [ ] **AI Agents:** Auto-generated listing descriptions based on images.
* [ ] **Predictive Analytics:** Predicting "Hot" leads based on activity score.
* [ ] **Media Hosting:** Integration with Cloudinary for property galleries.
* [ ] **Real-time Notifications:** Integrated Push notifications for new inquiries.

---
*Maintained by the PropTech Engineering Team.*
