import * as React from 'react'
import { useState, useEffect } from 'react'
import { GlassCard } from '@/components/ui/GlassCard'
import { Search, Filter, Home, MapPin, LayoutGrid, List, ChevronRight } from 'lucide-react'

/**
 * PropertyDashboard - A high-end gallery view for real estate listings
 * Integrated with the PropTech OS Multi-tenancy system.
 */
export default function PropertyDashboard() {
  const [listings, setListings] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState('All')
  const [loading, setLoading] = useState(true)

  // Mock Data - In next step, we will replace this with a real DB call
  const MOCK_DATA = [
    {
      id: '1',
      title: 'Ultra-Modern 3BHK with Private Garden',
      type: 'Flat',
      price: '4.5Cr',
      location: 'Jubilee Hills',
      description: 'A stunning penthouse offering 360-degree views of the city skyline...',
      image_url: 'https://images.unsplash.com/photo-160059-581104704410?q=80&w=1000&auto=format&fit=crop&bg=white'
    },
    {
      id: '2',
      title: 'Exclusive Plot for Luxury Villa',
      type: 'Plot',
      price: '12Cr',
      location: 'Gachibowli',
      description: 'Prime corner plot in a high-growth corridor...',
      image_url: 'https://images.unsplash.com/photo-160059-581104704410?q=80&w=1000&auto=format&fit=crop&bg=white'
    },
    {
      id: '3',
      title: 'Garden-facing 2BHK Apartment',
      type: 'Flat',
      price: '1.8Cr',
      location: 'Banjara Hills',
      description: 'Perfect for small families seeking peace and greenery...',
      image_url: 'https://images.unsplash.com/photo-160059-581104704410?q=80&w=1000&auto=format&fit=crop&bg=white'
    }
  ]

  useEffect(() => {
    // Simulate API Fetch
    setTimeout(() => {
      setListings(MOCK_DATA)
      setLoading(false)
    }, 800)
  }, [])

  const filteredListings = listings.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.location.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = filterType === 'All' || item.type.toLowerCase() === filterType.toLowerCase()
    return matchesSearch && matchesType
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-blue-900 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Inventory Manager</h1>
            <p className="text-indigo-200">Manage and showcase your premium real estate listings.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} />
              <input
                type="text"
                placeholder="Search by location, title..."
                className="bg-white/10 border-white/10 text-white pl-10 pr-4 py-2 rounded-full w-full sm:w-64 focus:ring-2 focus:ring-indigo-500 outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <select
              className="bg-white/10 border-white/10 text-white p-2 rounded-full px-4"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="All">All Types</option>
              <option value="Flat">Flats</option>
              <option value="Villa">Villas</option>
              <option value="Plot">Plots</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="h-96 flex items-center justify-center">
            <div className="animate-pulse text-white/40">Loading inventory...</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredListings.length > 0 ? filteredListings.map((item) => (
              <GlassCard key={item.id} className="group hover:bg-white/10 transition-all duration-300">
                <div className="relative h-64 overflow-hidden rounded-t-lg">
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="bg-indigo-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                      {item.type}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-white font-bold text-xl line-clamp-1">{item.title}</h3>
                    <p className="text-indigo-400 font-bold text-lg">₹ {item.price}</p>
                  </div>
                  <p className="text-white/60 text-sm mb-4 line-clamp-2">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-white/40 text-sm">
                      <MapPin size={14} />
                      <span>{item.location}</span>
                    </div>
                    <button className="text-white hover:bg-white/10 py-2 px-4 rounded-lg transition-colors">
                      View Details <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </GlassCard>
            )) : (
              <div className="col-span-full py-20 text-center">
                <p className="text-white/40">No properties match your search criteria.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
