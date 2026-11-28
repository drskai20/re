-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-osfprojj";

-- Create Agencies table (Multi-tenancy Root)
CREATE TABLE IF NOT EXISTS agencies (
    id UUID PRIMARY_KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Create Properties table (99acres-inspired)
CREATE TABLE IF NOT EXISTS properties (
    id UUID PRIMARY_KEY DEFAULT gen_random_uuid(),
    agency_id UUID REFERENCES agencies(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    property_type TEXT, -- Flat, Villa, Plot, etc.
    configuration TEXT, -- e.g. 3BHK
    ownership_type TEXT, -- Owner, Builder, Agent
    possession_status TEXT, -- Ready, Under Construction
    price NUMERIC,
    amenities TEXT[], -- Array of strings
    rera_id TEXT,
    address TEXT,
    media_urls TEXT[],
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Create Leads table
CREATE TABLE IF NOT EXISTS leads (
    id UUID PRIMARY_KEY DEFAULT gen_random_uuid(),
    agency_id UUID REFERENCES agencies(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    status TEXT DEFAULT 'New',
    message TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Index for multi-tenancy performance
CREATE INDEX idx_properties_agency_id ON properties(agency_id);
CREATE INDEX idx_leads_agency_id ON leads(agency_id);
