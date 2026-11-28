# PropTech OS - Real Estate Management System

A high-end, AI-integrated CRM and Property Management platform built for the Indian real estate market. This system provides real-time lead tracking, property inventory management, and automated WhatsApp-centric communication.

## ✨ Core Features

### 1. Lead Management & CRM
- **Interactive Dashboard:** Manage incoming inquiries with a visual pipeline.
- **Sync-Ready:** Designed to integrate with WhatsApp Business API for instant communication.
- **Automated Alerts:** Real-time notifications for new inquiries and site visit scheduling.

### 2. Property Inventory
- **Dynamic Listing:** Manage multiple properties with unique status tracking (Available, Sold, Reserved).
- **Multi-Type Support:** Specialized views for Flats, Villas, and Plots.

### 3. Communication Hub
- **WhatsApp Templates:** Pre-defined quick-replies for high-frequency inquiries.
- **Fast-Action Buttons:** One-tap message sending for brochures and meeting confirmations.

### 4. Analytics & Growth
- **Conversion Funnel:** Visualize the journey from Lead to Booking.
- **Market Breakdown:** Analyze property types and performance metrics.

## 🛠 Tech Stack
- **Frontend:** Next.js 14 (App Router), Tailwind CSS, Shadcn/UI.
- **Backend:** Node.js, PostgreSQL (managed via Supabase/Neon).
- **Real-time:** Pusher / Supabase Realtime.
- **Communication:** Meta WhatsApp Business API.
- **Design System:** "Glassfluid" - A high-end aesthetic featuring Glassmorphism and fluid animations.

## 🚀 Getting Started

### Installation
```bash
# Clone the repository
git clone <repo-url>

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
```

### Running the Application
```bash
# Start the development server
npm run dev
```

## 🏛 Architecture
- **Multi-tenant Design:** Secure data isolation between different real estate agencies.
- **Context-Aware:** Designed for high-frequency real-time interactions (WhatsApp, Phone, Alerts).
- **Scalable:** Optimized for growth from small boutique agencies to large developers.
