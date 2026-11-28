import * as React from 'react'
import { GlassCard } from '@/components/ui/GlassCard'
import { TrendingUp, Users, Home, PieChart as PieIcon } from 'lucide-react'

// Mock Data for Analytics
const ANALYTICS_DATA = {
  funnel: [
    { label: 'New Leads', value: 120, color: 'bg-indigo-500' },
    { label: 'Site Visits', value: 45, color: 'bg-purple-500' },
    { label: 'Booked', value: 12, color: 'bg-pink-500' },
  ],
  propertyBreakdown: [
    { label: 'Flat', value: 60, color: 'bg-blue-400' },
    { label: 'Villa', value: 30, color: 'bg-purple-400' },
    { label: 'Plot', value: 10, color: 'bg-indigo-400' },
  ],
  summary: [
    { label: 'Total Active Leads', value: '185', icon: Users, color: 'text-indigo-400' },
    { label: 'Avg. Response Time', value: '4.2m', icon: TrendingUp, color: 'text-green-400' },
    { label: 'Active Listings', value: '42', icon: Home, color: 'text-purple-400' },
  ]
}

export default function AnalyticsDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-blue-900 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Growth Analytics</h1>
          <p className="text-indigo-200">Conversion metrics and distribution for your real estate portfolio.</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {ANALYTICS_DATA.summary.map((stat, i) => (
            <GlassCard key={i} className="bg-white/5 border-white/10 p-6">
              <div className="flex items-center justify-between">
                <div className="p-3 bg-white/10 rounded-full">
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className="text-right">
                  <p className="text-white font-bold text-2xl">{stat.value}</p>
                  <p className="text-indigo-200 text-xs">{stat.label}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Funnel Chart */}
          <GlassCard className="p-8">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-white font-bold flex items-center gap-2">
                <PieIcon size={20} /> Conversion Funnel
              </h3>
            </div>
            <div className="space-y-6">
              {ANALYTICS_DATA.funnel.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/80">{item.label}</span>
                    <span className="text-white font-bold">{item.value}</span>
                  </div>
                  <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} transition-all duration-1000`}
                      style={{ width: `${(item.value / 120) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Property Breakdown */}
          <GlassCard className="p-8">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-white font-bold">Property Breakdown</h3>
            </div>
            <div className="flex items-center justify-center">
              <div className="relative w-48 h-48">
                {/* Simple CSS-based Donut Chart */}
                <svg viewBox="0 0 36 36" className="w-full h-full">
                  <circle cx="18" cy="18" r="15.9" fill="transparent" stroke="white/5" strokeWidth="3" />
                  <circle cx="18" cy="18" r="15.9" fill="transparent" stroke="currentColor" strokeWidth="3"
                    strokeDasharray="100" strokeDashoffset="40"
                    className="text-blue-400"
                    style={{ transform: 'rotate(-90deg)', transformOrigin: '18px 18px' }}
                  />
                  <circle cx="18" cy="18" r="15.9" fill="transparent" stroke="currentColor" strokeWidth="3"
                    strokeDasharray="100" strokeDashoffset="70"
                    className="text-purple-400"
                    style={{ transform: 'rotate(-90deg)', transformOrigin: '18px 18px' }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-bold">~60%</span>
                </div>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              {ANALYTICS_DATA.propertyBreakdown.map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${item.color}`} />
                    <span className="text-white/80">{item.label}</span>
                  </div>
                  <span className="text-white font-bold">{item.value}%</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
```
