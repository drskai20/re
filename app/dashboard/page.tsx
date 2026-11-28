import * as React from 'react'
import { useState, useEffect } from 'react'
import { GlassCard } from '@/components/ui/GlassCard'
import { AddLeadForm } from '@/components/forms/AddLeadForm'
import { Send, Phone, MessageSquare, CheckCircle, Users, Search, Filter } from 'lucide-react'

/**
 * LeadManagement Dashboard
 * Managed by the PropTech OS Core
 */
export default function LeadManagement() {
  const [leads, setLeads] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  // Mock Data - To be replaced with real DB connection
  const MOCK_LEADS = [
    {
      id: '1',
      name: 'Rahul Sharma',
      phone: '+91 98765 43210',
      status: 'New',
      lastContact: '2 mins ago',
      source: 'Website'
    },
    {
      id: '2',
      name: 'Priya Patel',
      phone: '+91 99887 76655',
      status: 'Site Visit',
      lastContact: '1 hour ago',
      source: 'WhatsApp'
    },
    {
      id: '3',
      name: 'Amit Verma',
      phone: '+91 98234 11223',
      status: 'Negotiation',
      lastContact: 'Yesterday',
      source: 'Ad'
    }
  ]

  useEffect(() => {
    // Simulate Data Fetch
    setTimeout(() => {
      setLeads(MOCK_LEADS)
      setLoading(false)
    }, 600)
  }, [])

  const filteredLeads = leads.filter(lead =>
    lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lead.phone.includes(searchQuery)
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-blue-900 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Lead Management</h1>
            <p className="text-indigo-200">Manage your active conversations and property inquiries.</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-white/10 p-3 rounded-xl backdrop-blur-md">
              <p className="text-white text-xs">Total Leads</p>
              <p className="text-white text-xl font-bold">{leads.length}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Add Sidebar */}
          <div className="space-y-6">
            <GlassCard className="bg-white/5 border-white/10 p-6">
              <h3 className="text-white font-bold mb-4">Quick Add Lead</h3>
              <AddLeadForm onAddLead={(newLead) => setLeads([newLead, ...leads])} />
            </GlassCard>

            <div className="p-4 bg-indigo-900/30 border border-white/10 rounded-xl">
              <h4 className="text-white font-bold text-sm mb-1">Pro Tip</h4>
              <p className="text-indigo-200 text-xs">Use the 'Site Visit' status to flag high-intent leads for immediate follow-up.</p>
            </div>
          </div>

          {/* Main Lead Table */}
          <div className="lg:col-span-2">
            {loading ? (
              <div className="h-96 flex items-center justify-center">
                <div className="animate-pulse text-white/40">Loading leads...</div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                  <input
                    type="text"
                    placeholder="Search by name or phone..."
                    className="w-full bg-white/10 border-white/10 text-white pl-10 pr-4 py-2 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <div className="space-y-4">
                  {filteredLeads.length > 0 ? filteredLeads.map((lead) => (
                    <GlassCard key={lead.id} className="flex items-center justify-between p-4 hover:bg-white/10 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-white/10 rounded-full">
                          <Users className="text-white w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-white font-semibold">{lead.name}</p>
                          <p className="text-indigo-200 text-sm">{lead.phone}</p>
                        </div>
                      </div>

                      <div className="hidden md:flex items-center gap-8">
                        <div className="text-right">
                          <p className="text-xs text-indigo-200 uppercase">Status</p>
                          <p className="text-white font-medium">{lead.status}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-indigo-200 uppercase">Source</p>
                          <p className="text-white font-medium">{lead.source}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <button className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-all">
                          <Phone className="text-white w-4 h-4" />
                        </button>
                        <button className="p-2 bg-indigo-600 hover:bg-indigo-500 rounded-full transition-all">
                          <Send className="text-white w-4 h-4" />
                        </button>
                      </div>
                    </GlassCard>
                  )) : (
                    <div className="py-10 text-center">
                      <p className="text-white/40">No leads found.</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
```
