import * as React from 'react'
import { useState } from 'react'
import { GlassCard } from '@/components/ui/GlassCard'
import { Send, Trash2, Copy, CheckCircle, CircleAlert, Loader2, Plus } from 'lucide-react'
import { sendTemplateMessage } from '@/lib/whatsapp'

/**
 * WhatsAppTemplateManager - Professional Communication Hub
 * Allows agencies to manage their brand voice and quick-responses.
 */
export default function WhatsAppTemplateManager() {
  const [isSending, setIsSending] = useState(false)
  const [lastSent, setLastSent] = useState<string | null>(null)

  // Mock Data - To be replaced with real DB connection
  const [templates] = useState([
    {
      id: '1',
      title: 'Welcome/Introduction',
      content: 'Hello! Thank you for inquiring about our new luxury 3BHK at Jubilee Hills. Would you like to see the brochure?',
      category: 'New Lead',
      isActive: true
    },
    {
      id: '2',
      title: 'Site Visit Confirmation',
      content: 'Hi! Your visit for today at 2 PM is confirmed. Our representative will meet, you at the gate.',
      category: 'Scheduled',
      isActive: true
    },
    {
      id: '3',
      title: 'Payment Update',
      content: 'Dear client, we have received your booking payment. A receipt is attached.',
      category: 'Payments',
      isActive: false
    }
  ])

  const handleSendSimulated = async (templateId: string) => {
    setIsSending(true)
    setLastSent(null)
    try {
      const response = await sendTemplateMessage(templateId, '+91 00000-00000')
      setLastSent(response.id)
    } catch (err) {
      console.error(err)
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-blue-900 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Communication Hub</h1>
            <p className="text-indigo-200">Manage your WhatsApp quick-reply templates.</p>
          </div>
          <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-full flex items-center gap-2 transition-all">
            <Plus size={20} /> Create Template
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {templates.map((template) => (
            <GlassCard key={template.id} className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-xs text-indigo-200 uppercase mb-1">{template.category}</p>
                  <h3 className="text-lg font-bold text-white">{template.title}</h3>
                </div>
                <div className="flex gap-2">
                  <button className="p-1.5 hover:bg-white/10 rounded-full text-white/50"><Copy size={16} /></button>
                  <button className="p-1.5 hover:bg-white/10 rounded-full text-red-400/50"><Trash2 size={16} /></button>
                </div>
              </div>

              <div className="bg-black/20 p-4 rounded-xl border border-white/5 mb-4">
                <p className="text-sm text-white/80 line-clamp-3">{template.content}</p>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`h-2 w-2 rounded-full ${template.isActive ? 'bg-green-400' : 'bg-red-400'}`} />
                  <span className={`text-xs ${template.isActive ? 'text-green-300' : 'text-red-300'}`}>
                    {template.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <button
                  disabled={isSending}
                  onClick={() => handleSendSimulated(template.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 transition-all ${
                    isSending ? 'bg-white/10 text-white/40' : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                  }`}
                >
                  {isSending ? <Loader2 className="animate-spin" /> : <><Send size={14} /> Send Test</>}
                </button>
              </div>
            </GlassCard>
          ))}
        </div>

        {lastSent && (
          <div className="mt-8 p-4 bg-green-500/20 border border-green-500/50 rounded-xl flex items-center gap-3 text-green-300 animate-in fade-in slide-in-from-top-2">
            <CheckCircle size={20} />
            <p className="text-sm font-medium">Message sent successfully! (Ref: {lastSent})</p>
          </div>
        )}

        <div className="mt-12 p-6 bg-indigo-900/30 border border-white/10 rounded-3xl">
          <h3 className="text-white font-bold mb-2">Quick Integration Tip</h3>
          <p className="text-indigo-200 text-sm">
            Each template can be assigned to a "Quick Action" button on your Lead Dashboard.
            This allows your agents to send a full brochure and confirmation in under 2 seconds.
          </p>
        </div>
      </div>
    </div>
  )
}
