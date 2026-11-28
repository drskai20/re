"use client"

import * as React from 'react'
import { useState, useEffect } from 'react'
import { GlassCard } from '@/components/ui/GlassCard'
import { AddLeadForm } from '@/components/forms/AddLeadForm'
import { AIAssistant } from '@/components/ui/AIAssistant'
import { CheckCircle, Users, Search, Filter, Zap, Bell, Sparkles } from 'lucide-react'

/**
 * LeadManagement Dashboard
 * Managed by the PropTech OS Core
 */
export default function LeadManagement() {
  const [leads, setLeads] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  // Real-time WebSocket-like polling for live updates
  useEffect(() => {
    // Simulate Data Fetch
    setTimeout(() => {
      setLeads([...MOCK_LEADS])
      setLoading(false)
    }, 600)

    // In production: This would poll your real API for new leads
    return () => {}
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
          <Sparkles />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-blue-900 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Lead Management</h1>
            <p className="text-indigo-200">Manage your active conversations and property inquiries.</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-gradient-to-br from-purple-500/20 to-indigo-500/20 p-3 rounded-xl backdrop-blur-md border border-white/20">
              <Zap className="text-yellow-400 w-5 h-5" />
              <p className="text-white text-xs ml-1 mt-1 font-bold">{leads.length}</p>
            </div>
            <Bell className="text-indigo-300 w-6 h-6 cursor-pointer hover:text-white transition-colors" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* AI Assistant Panel */}
          <div className="lg:col-span-2">
            {loading ? (
              <div className="h-96 flex items-center justify-center">
                <div className="animate-pulse text-white/40">Loading leads...</div>
              </div>
            ) : (
              <>
                <AIAssistant leads={filteredLeads} />

                {/* Quick Stats */}
                <GlassCard className="bg-gradient-to-r from-purple-900/30 to-indigo-900/30 border border-white/10 p-4 rounded-xl">
                  <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-yellow-400" />
                    Pipeline Overview
                  </h4>
                  <div className="flex gap-4">
                    {['New', 'Site Visit', 'Negotiation'].map(status => (
                      <div key={status} className="text-center flex-1">
                        <p className="text-indigo-200 text-xs mb-1">{status}</p>
                        <p className="text-white font-bold text-xl">
                          {leads.filter(l => l.status === status).length || 0}
                        </p>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </>
            )}
          </div>

          {/* Main Lead Table */}
          <div className="lg:col-span-1">}
                      onMouseLeave={() => setSelectedLeadId(null)}>
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-full ${
                          lead.status === 'Site Visit' ? 'bg-green-500/20' :
                          lead.status === 'Negotiation' ? 'bg-blue-500/20' : 'bg-indigo-500/20'
                        }`}>
                          <Users className="text-white w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-white font-semibold">{lead.name}</p>
                          <p className="text-indigo-200 text-sm">{lead.phone}</p>
                        </div>
                      </div>

                      <div className="hidden md:flex items-center gap-8">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-1 rounded-full bg-white/5 text-xs font-medium">
                            {lead.status}
                          </span>
                          <span className="text-xs text-indigo-200">{lead.source}</span>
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

          {/* AI Notifications Panel */}
          <div className="lg:col-span-1">
            {loading ? (
              <div className="h-96 flex items-center justify-center">
                <div className="animate-pulse text-white/40">Loading...</div>
              </div>
            ) : (
              <GlassCard className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-white/10 p-4 rounded-xl">
                <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                  <Bell className="w-5 h-5 text-indigo-400" />
                  Real-Time Updates
                </h4>
                <div className="space-y-3">
                  {leads.filter(l => l.status === 'Site Visit').length > 0 && (
                    <div className="flex gap-3 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                      <Clock className="w-5 h-5 text-green-400" />
                      <p className="text-white text-sm">
                        {leads.filter(l => l.status === 'Site Visit').length} high-intent leads require immediate attention!
                      </p>
                    </div>
                  )}
                  {leads.filter(l => l.status === 'Negotiation').length > 0 && (
                    <div className="flex gap-3 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                      <Zap className="w-5 h-5 text-yellow-400" />
                      <p className="text-white text-sm">
                        {leads.filter(l => l.status === 'Negotiation').length} in active negotiation - prioritize follow-up!
                      </p>
                    </div>
                  )}
                  <p className="text-indigo-200 text-xs">
                    AI assistant is monitoring for new notifications. In production, this will receive real-time WebSocket updates.
                  </p>
                </div>
              </GlassCard>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
