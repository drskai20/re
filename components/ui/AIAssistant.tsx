"use client"

import * as React from "react"
import { MessageSquare, Sparkles, TrendingUp, Target } from "lucide-react"

interface AIAssistantProps {
  leads: any[]
}

const STATUS_INSIGHTS = {
  'New': {
    title: 'New Lead Opportunity',
    icon: <Target className="w-4 h-4 text-yellow-400" />,
    message: "I can help you engage this new lead. Would you like me to suggest a personalized outreach message or schedule a follow-up?"
  },
  'Site Visit': {
    title: 'High-Intent Prospect',
    icon: <TrendingUp className="w-4 h-4 text-emerald-400" />,
    message: "This prospect has shown serious interest. Recommend immediate site visit coordination within 2 hours."
  },
  'Negotiation': {
    title: 'Critical Engagement Phase',
    icon: <Sparkles className="w-4 h-4 text-purple-400" />,
    message: "Client actively negotiating. Send competitive analysis highlighting key differentiators."
  },
  default: {
    title: 'Lead Journey Optimization',
    icon: <MessageSquare className="w-4 h-4 text-indigo-400" />,
    message: "I can help streamline this lead's journey. Would you like AI suggestions for next actions?"
  }
}

export function AIAssistant({ leads }: AIAssistantProps) {
  const [messages, setMessages] = React.useState<{ role: 'user' | 'ai'; content: string; timestamp: Date }[]>([])
  const [inputValue, setInputValue] = React.useState("")

  const getContextResponse = (status: string) => {
    switch (status) {
      case 'New': return STATUS_INSIGHTS['New'].message
      case 'Site Visit': return STATUS_INSIGHTS['Site Visit'].message
      case 'Negotiation': return STATUS_INSIGHTS['Negotiation'].message
      default: return STATUS_INSIGHTS.default.message
    }
  }

  const handleSendMessage = () => {
    setMessages(prev => [...prev, { role: 'user', content: inputValue, timestamp: new Date() }])
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', content: getContextResponse(leads[0]?.status || 'New'), timestamp: new Date() }])
    }, 1000)
  }

  const highPriorityCount = leads.filter(l => l.status === 'Site Visit').length
  const negotiationCount = leads.filter(l => l.status === 'Negotiation').length
  const pipelineScore = Math.round((highPriorityCount + negotiationCount) / (leads.length || 1) * 100)

  return (
    <div className="space-y-6">
      {/* Premium AI Insights Card */}
      <div className="bg-gradient-to-r from-indigo-950/40 to-purple-950/40 backdrop-blur-xl border border-white/15 p-8 rounded-3xl shadow-2xl animate-fade-in-up">
        <div className="flex items-start gap-4 mb-4">
          <div className="p-4 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-2xl backdrop-blur-sm">
            <Sparkles className="w-8 h-8 text-yellow-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-white font-bold text-xl mb-2 flex items-center gap-3">
              AI Pipeline Intelligence
              <span className="text-sm font-normal text-indigo-200 px-2 py-1 rounded-full bg-white/5 backdrop-blur-sm">
                {pipelineScore}% Conversion Confidence
              </span>
            </h3>
            <p className="text-indigo-200/80 leading-relaxed max-w-xl">
              Based on analysis of {leads.length} leads in your pipeline, we've identified high-priority opportunities requiring immediate attention.
            </p>
          </div>
        </div>
      </div>

      {/* Priority Alert Cards */}
      <div className="grid grid-cols-2 gap-4">
        {highPriorityCount > 0 && (
          <div className="bg-gradient-to-r from-emerald-950/30 to-green-950/30 backdrop-blur-xl border border-white/15 p-6 rounded-2xl shadow-lg animate-float">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-gradient-to-br from-emerald-500/20 to-green-500/20 rounded-lg backdrop-blur-sm">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="text-white font-bold">High-Priority Alert</span>
            </div>
            <p className="text-white/90 text-sm mb-1">{highPriorityCount} high-intent lead(s)</p>
            <p className="text-emerald-200/70 text-xs">Immediate follow-up required</p>
          </div>
        )}

        {negotiationCount > 0 && (
          <div className="bg-gradient-to-r from-purple-950/30 to-indigo-950/30 backdrop-blur-xl border border-white/15 p-6 rounded-2xl shadow-lg animate-pulse">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-lg backdrop-blur-sm">
                <Sparkles className="w-5 h-5 text-purple-400" />
              </div>
              <span className="text-white font-bold">Critical Engagement</span>
            </div>
            <p className="text-white/90 text-sm mb-1">{negotiationCount} lead(s) in negotiation</p>
            <p className="text-purple-200/70 text-xs">Strategic positioning crucial</p>
          </div>
        )}
      </div>

      {/* Chat Interface */}
      <div className="bg-gradient-to-r from-gray-950/40 to-purple-950/40 backdrop-blur-2xl border border-white/15 p-8 rounded-3xl shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-lg backdrop-blur-sm">
            <MessageSquare className="w-6 h-6 text-indigo-400" />
          </div>
          <h4 className="text-white font-bold text-xl">AI Assistant Chat</h4>
        </div>

        {/* Messages */}
        <div className="space-y-3 mb-6 max-h-64 overflow-y-auto p-2 bg-gradient-to-b from-transparent to-black/5 rounded-xl backdrop-blur-sm border border-white/5">
          {messages.length === 0 && (
            <div className="text-center py-10">
              <p className="text-indigo-200/70 text-lg font-light italic mb-4">
                "Ask me anything about leads or request AI suggestions."
              </p>
              <p className="text-indigo-200/50 text-sm">Your intelligent lead management assistant</p>
            </div>
          )}

          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}>
              <div
                className={`max-w-[85%] p-4 rounded-2xl text-white shadow-lg backdrop-blur-sm ${
                  msg.role === 'user'
                    ? 'bg-gradient-to-br from-indigo-500 to-purple-500 shadow-lg shadow-indigo-500/20'
                    : 'bg-white/5 border border-white/10'
                }`}
              >
                <p>{msg.content}</p>
                <p className="text-xs mt-2 text-indigo-300/70">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="flex items-center gap-3 pt-4 border-t border-white/10">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={`Ask about ${leads[0]?.name || 'leads'}`}
            className="flex-1 bg-gradient-to-r from-indigo-500/10 to-transparent border border-white/20 rounded-xl px-5 py-3 text-white backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 font-semibold"
          />
          <button
            onClick={handleSendMessage}
            className="p-3 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-300">
            <MessageSquare className="text-white w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Quick Suggestions */}
      {leads.length > 0 && !messages.some(m => m.role === 'ai') && (
        <div className="bg-gradient-to-r from-purple-950/30 to-indigo-950/30 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-lg">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-lg backdrop-blur-sm">
              <Sparkles className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <h4 className="text-white font-bold mb-1">AI Strategy Recommendations</h4>
              <p className="text-indigo-200/80 text-sm">
                Focus on {negotiationCount} negotiation-stage lead(s) while coordinating immediate follow-ups for high-intent prospects.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
