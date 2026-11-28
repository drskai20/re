// This will be added to the existing schema
CREATE TABLE properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agency_id UUID REFERENCES agencies(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  property_type TEXT CHECK (property_type IN ('Flat', 'Plot', 'Villa', 'Commercial')),
  price DECIMAL(12, 2) NOT NULL,
  status TEXT CHECK (status IN ('Available', 'Sold', 'Reserved', 'Under Maintenance')) DEFAULT 'Available',
  amenities JSONB,
  location TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE property_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
  media_url TEXT NOT NULL,
  media_type TEXT CHECK (media_type IN ('Image', 'Video', 'Floorplan')),
  order_index INTEGER DEFAULT 0
);

CREATE INDEX idx_properties_agency ON properties(agency_id);
