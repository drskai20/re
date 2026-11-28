# Development Guide: PropTech OS

This document outlines the architecture and implementation details for the PropTech OS system.

## 🛠 System Architecture

### 1. Data Layer (SQL)
We use a relational database to handle the complex relationships between Agencies, Properties, Leads, and Contacts.
- **Multi-tenancy:** Every query is scoped by `agency_id` to ensure data privacy.
- **Inventory Logic:** Properties and Media are linked to allow for high-resolution floor plans and property galleries.

### 2. The "Glassfluid" Design System
- **Visual Style:** High-transparency (Glassmorphism) combined with smooth-motion (Fluidity).
- **Components:**
  - `GlassCard`: The fundamental wrapper for all dashboard content.
  - `Lucide-Icons`: Standardized iconography for uniform interaction.
  - `Tailwind-Sync`: Real-time UI updates using React state and Server Actions.

### 3. Communication Strategy
- **WhatsApp-First:** Designed for the Indian market, where WhatsApp is the primary communication channel.
- **Templates:** The Communication Hub allows agencies to pre-define a voice for their brand.

## 🚀 Production Roadmap

### Phase 1: Scalable Infrastructure
- **Hosting:** Vercel for Next.js hosting.
- **Auth:** NextAuth.js with Google/Social login for agency owners.
- **Database:** Managed PostgreSQL with connection pooling.

### Phase 2: WhatsApp Business API
- **Media Handling:** Sending high-res images and PDF brochures via WhatsApp.
- **Interactive Buttons:** Using WhatsApp "Buttons" for booking confirmations.

### Phase 3: Real-time Notifications
- **Presence:** Showing when an agent is online.
- **Alerting:** Real-time "Lead" notifications via Pusher.

---
*Maintained by the PropTech Engineering Team.*
