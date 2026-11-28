import * as React from 'react'
import { useState } from 'react'
import { createLead } from '@/lib/db'
import { Plus, Loader2 } from 'lucide-react'

export default function AddLeadForm({ onAddLead }: { onAddLead: (lead: any) => void }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [status, setStatus] = useState<'New' | 'Contacted' | 'Site Visit' | 'Negotiating' | 'Closed'>('New')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // This calls our backend-ready DB function
      const newLead = await createLead({
        name,
        phone,
        status,
        agencyId: 'demo-agency-123', // Placeholder for the current agency context
      })

      onAddLead(newLead)
      setName('')
      setPhone('')
    } catch (err) {
      console.error("Failed to save lead:", err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs text-indigo-200 uppercase ml-1">Client Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            disabled={isSubmitting}
            className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-2 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="e.g. Rahul S."
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs text-indigo-200 uppercase ml-1">Phone Number</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            disabled={isSubmitting}
            className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-2 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="+91 00000-00000"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs text-indigo-200 uppercase ml-1">Current Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as any)}
          disabled={isSubmitting}
          className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-2 text-white focus:outline-none"
        >
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Site Visit">Site Visit</option>
          <option value="Negotiating">Negotiating</option>
          <option value="Closed">Closed</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white p-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
      >
        {isSubmitting ? (
          <Loader2 className="animate-spin" />
        ) : (
          <>
            <Plus size={18} /> Add Lead
          </>
        )}
      </button>
    </form>
  )
}
