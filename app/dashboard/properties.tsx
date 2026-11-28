import * as React from 'react'
import { Plus, LayoutGrid, MapPin, DollarSign, Check } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'

// Mock Data for Property Management
const MOCK_PROPERTIES = [
  {
    id: '1',
    title: 'Luxury 3BHK - Jubilee Hills',
    type: 'Flat',
    status: 'Available',
    price: '2.5 Cr',
    location: 'Hyderabad',
    description: 'Spacious 3000 sqft apartment with premium-finish interiors.'
  },
  {
    id: '2',
    title: 'Modern Villa - Whitefield',
    type: 'Villa',
    status: 'Sold',
    price: '4.2 Cr',
    location: 'Bangalore',
    description: 'Gated community villa with private garden and private pool.'
  },
  {
    id: '3',
    title: 'Commercial Plot - Cyberabad',
    type: 'Plot',
    status: 'Available',
    price: '1.8 Cr',
    location: 'Hyderabad',
    description: 'Prime commercial plot near IT hub.'
  }
]

export default function PropertyInventory() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-blue-900 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Property Inventory</h1>
            <p className="text-indigo-200">Manage your listings and real-time availability.</p>
          </div>
          <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-full flex items-center gap-2 transition-all">
            <Plus size={20} /> Add Property
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_PROPERTIES.map((property) => (
            <GlassCard key={property.id} className="flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  property.status === 'Available' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'
                }`}>
                  {property.status}
                </span>
                <button className="text-white/50 hover:text-white transition-colors">
                  <Check size={20} />
                </button>
              </div>

              <h3 className="text-xl font-bold text-white mb-2">{property.title}</h3>
              <p className="text-indigo-200 text-sm mb-4 line-clamp-2">{property.description}</p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-white/80 text-sm">
                  <MapPin size={16} className="text-indigo-400" />
                  {property.location}
                </div>
                <div className="flex items-center gap-2 text-white/80 text-sm">
                  <DollarSign size={16} className="text-indigo-400" />
                  {property.price}
                </div>
              </div>

              <div className="mt--auto pt-4 border-t border-white/10 flex justify-between items-center">
                <span className="text-xs text-indigo-200">{property.type}</span>
                <button className="text-indigo-300 hover:text-white text-sm font-bold">
                  View Details
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  )
}
```
