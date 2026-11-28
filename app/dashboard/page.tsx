import * as React from 'react'
import { useState, useEffect } from 'react'
import { AddLeadForm } from '@/components/forms/AddLeadForm'
import { GlassCard } from '@/components/ui/GlassCard'
import { Send, Phone, MessageSquare, CheckCircle } from 'lucide-react'

// Local state for the demo until DB is connected
const [leads, setLeads] = useState([
  { id: '1', name: 'Rahul Sharma', phone: '+91 98765 43210', status: 'New', lastContact: '2 mins ago' },
  { id: '2', name: 'Priya Patel', phone: '+91 99887 76655', status: 'Site Visit', lastContact: '1 hour ago' },
])

export default function LeadPipeline() {
  const handleAddLead = (newLead: any) => {
    setLeads(prev => [newLead, ...prev])
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-blue-900 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Lead Management</h1>
            <p className="text-indigo-200">Manage your active conversations and site visits.</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-white/10 p-3 rounded-xl backdrop-blur-md">
              <p className="text-white text-xs">Total Leads</p>
              <p className="text-white text-xl font-bold">{leads.length}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-6">
            <GlassCard className="bg-white/5 border-white/10 p-6">
              <h3 className="text-white font-bold mb-4">Quick Add Lead</h3>
              <AddLeadForm onAddLead={handleAddLead} />
            </GlassCard>
          </div>

          <div className="lg:col-span-2">
            <div className="space-y-4">
              {leads.map((lead) => (
                <GlassCard key={lead.id} className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white/10 rounded-full">
                      <User className="text-white w-5 h-5" />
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
                      <p className="text-xs text-indigo-200 uppercase">Last Seen</p>
                      <p className="text-white font-medium">{lead.lastContact}</p>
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
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
```
