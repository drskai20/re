"use client"

import * as React from "react"
import { MessageSquare, Sparkles } from "lucide-react"

interface AIAssistantProps {
  leads: any[]
}

export function AIAssistant({ leads }: AIAssistantProps) {
  const [messages, setMessages] = React.useState<{ role: 'user' | 'ai'; content: string; timestamp: Date }[]>([])
  const [inputValue, setInputValue] = React.useState("")

  // Context-aware AI responses based on lead status
  const getContextResponse = (status: string) => {
    switch (status) {
      case 'New':
        return "I can help you engage this new lead. Would you like me to suggest a personalized outreach message or schedule a follow-up?";

      case 'Site Visit':
        return "High-intency lead detected! I recommend initiating site visit coordination and scheduling a property consultation within 2 hours.";

      case 'Negotiation':
        return "Critical engagement phase! Consider sending a competitive analysis document highlighting your differentiators.";

      default:
        return "I can help streamline this lead's journey. Would you like AI suggestions for next actions?";
    }
  }

  const handleSendMessage = () => {
    // Add user message
    setMessages(prev => [...prev, { role: 'user', content: inputValue, timestamp: new Date() }])

    // Simulate AI delay (replace with real API call in production)
    setTimeout(() => {
      const response = getContextResponse(leads[0]?.status || 'New')
      setMessages(prev => [...prev, { role: 'ai', content: response, timestamp: new Date() }])
    }, 1000)
  }

  // Priority alert messages based on lead count
  const highPriorityCount = leads.filter(l => l.status === 'Site Visit').length
  const negotiationCount = leads.filter(l => l.status === 'Negotiation').length

  return (
    <div className="space-y-4">
      {/* Lead Insights */}
      {leads.length > 0 && (
        <div className="bg-gradient-to-r from-indigo-900/30 to-purple-900/30 border border-white/10 p-4 rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-yellow-400" />
            <h3 className="text-white font-bold">AI Lead Analysis</h3>
          </div>
          <p className="text-indigo-200 text-sm">I've analyzed {leads.length} leads in your pipeline. High-priority attention needed.</p>
        </div>
      )}

      {/* Priority Alerts */}
      {leads.length > 0 && (
        <>
          {highPriorityCount > 0 && (
            <div className="flex gap-3 p-3 bg-gradient-to-r from-indigo-900/20 to-purple-900/20 border border-white/10 rounded-lg">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <div>
                <p className="text-white font-bold text-sm mb-1">Priority Alert</p>
                <p className="text-indigo-200 text-xs">{highPriorityCount} high-intent lead(s) need immediate follow-up!</p>
              </div>
            </div>
          )}
          {negotiationCount > 0 && (
            <div className="flex gap-3 p-3 bg-gradient-to-r from-indigo-900/20 to-purple-900/20 border border-white/10 rounded-lg">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <div>
                <p className="text-white font-bold text-sm mb-1">Negotiation Stage</p>
                <p className="text-indigo-200 text-xs">{negotiationCount} lead(s) in active negotiation - prioritize today!</p>
              </div>
            </div>
          )}
        </>
      )}

      {/* Chat Interface */}
      <div className="bg-gradient-to-r from-gray-900/50 to-purple-900/30 border border-white/10 p-4 rounded-xl">
        <div className="flex items-center gap-2 mb-3">
          <MessageSquare className="w-5 h-5 text-indigo-400" />
          <h4 className="text-white font-bold">AI Assistant Chat</h4>
        </div>

        {/* Messages */}
        <div className="space-y-2 max-h-64 overflow-y-auto mb-3">
          {messages.length === 0 && (
            <p className="text-indigo-200 text-center py-4 text-sm">
              Ask me anything about leads or request AI suggestions!
            </p>
          )}

          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-xl text-white ${
                msg.role === 'user'
                  ? 'bg-indigo-500'
                  : 'bg-black/40 border border-white/10'
              }`}>
                <p>{msg.content}</p>
                <p className="text-xs mt-1 text-gray-400">
                  {msg.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={`Ask about leads...`}
            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
          <button
            onClick={() => handleSendMessage()}
            className="p-3 bg-indigo-600 rounded-lg hover:bg-indigo-500 transition-colors">
            <MessageSquare className="text-white w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
