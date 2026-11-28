export type LeadStatus = 'New' | 'Contacted' | 'Site Visit' | 'Negotiating' | 'Closed';

export interface Lead {
  id: string;
  agencyId: string;
  name: string;
  phone: string;
  status: LeadStatus;
  source?: string;
  createdAt: Date;
}

export interface Agency {
  id: string;
  name: string;
  createdAt: Date;
}
