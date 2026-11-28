# PropTech OS - Project Master Plan & Procedures

This document serves as the living manual for the PropTech OS system. All skills, architectural decisions, and implementation procedures are documented here.

## 🏗 Architecture Overview
- **Frontend:** Next.js (App Router)
- **Styling:** Tailwind CSS (Glassfluid Design System)
- **Backend:** Next.js Server Actions & API Routes
- **Database:** PostgreSQL (Supabase/Neon)
- **Authentication:** NextAuth.js (Multi-tenant)
- **Communication:** WhatsApp Business API

## 🗺 Implementation Roadmap

### Phase 1: Foundation (Current Phase)
- [ ] **Database Schema Setup:** Define tables for Agencies, Properties, Leads, and Messages.
- [ ] **Authentication:** Implement login/signup with Agency ownership.
- [ ] **Multi-tenancy:** Ensure all queries are scoped by `agency_id`.
- [ ] **Data Migration:** Move mock data from `app/dashboard/page.tsx` to the Database.

### Phase 2: Communication & Interaction
- [ ] **WhatsApp Integration:** Connect `lib/whatsapp.ts` to a real provider.
- [ ] **Template Management:** Enable CRUD for WhatsApp templates.
- [ ] **Lead Notifications:** Real-time alerts for new inquiries.

### Phase 3: Assets & Media
- [ ] **Image Uploads:** Integration with UploadThing or Cloudinary (Free tiers).
- [ ] **Property Gallery:** Build the UI for viewing high-res images and floor plans.

### Phase 4: Deployment & Polish
- [ ] **Production Deployment:** Configure Vercel production environment.
- [ ] **Verification:** Final end-to-end testing of the Lead-to-WhatsApp flow.

## 🛠 Skills & Procedures

### Database Setup Procedure
1. Create a project on Supabase/Neon.
2. Run the schema migrations in the SQL editor.
3. Add `DATABASE_URL` to `.env.local`.
4. Initialize Prisma/Drizzle client in `lib/db.ts`.

### Multi-tenancy Implementation
Every database query must include a filter:
`WHERE agency_id = current_user_agency_id`

### WhatsApp Integration Procedure
1. Obtain API keys from Meta for Developers.
2. Configure `lib/whatsapp.ts` to use `fetch` to the Meta Graph API.
3. Create a webhook to handle incoming messages.

## 📝 Change Log
- 2026-11-28: Initial Project Plan Created.
