"use client"

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Search, Home, MapPin, LayoutGrid, List, ChevronRight,
  Users, Phone, Send, Zap, Bell, Sparkles, CheckCircle, Star,
  Bed, Bath, Ruler, Clock, Target, Briefcase, TrendingUp, AlertCircle
} from 'lucide-react'

const MOCK_PROPERTIES = [
  {
    id: '1',
    title: 'Luxury 3BHK Penthouse with City Views',
    type: 'Apartment',
    price: '₹2.4 Cr',
    location: 'Jubilee Hills, Hyderabad',
    area: '2,800 sq.ft.',
    bedrooms: 3,
    bathrooms: 3,
    status: 'Ready to Move',
    image: 'https://images.unsplash.com/photo-1600596542815-7ad4c250294e?w=800&q=80',
    amenities: ['Swimming Pool', 'Gym', '24/7 Security', 'Parking'],
    source: 'Website',
    lastContact: '2 mins ago'
  },
  {
    id: '2',
    title: 'Spacious 4BHK Villa with Private Garden',
    type: 'Villa',
    price: '₹4.8 Cr',
    location: 'Banjarahills, Hyderabad',
    area: '4,500 sq.ft.',
    bedrooms: 4,
    bathrooms: 4,
    status: 'Under Construction',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
    amenities: ['Garden', 'Private Pool', 'Smart Home', 'Gated Community'],
    source: 'WhatsApp',
    lastContact: '1 hour ago'
  },
  {
    id: '3',
    title: 'Modern 2BHK Apartment Near IT Hub',
    type: 'Apartment',
    price: '₹1.2 Cr',
    location: 'Hitech City, Hyderabad',
    area: '1,450 sq.ft.',
    bedrooms: 2,
    bathrooms: 2,
    status: 'Resale',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1efd317ce1?w=800&q=80',
    amenities: ['Gym', 'Power Backup', 'Lift', 'CCTV'],
    source: 'Ad',
    lastContact: 'Yesterday'
  },
  {
    id: '4',
    title: 'Premium Plot for Luxury Home',
    type: 'Plot',
    price: '₹85 Lakhs',
    location: 'Gachibowli, Hyderabad',
    area: '1,200 sq.yds.',
    bedrooms: 0,
    bathrooms: 0,
    status: 'New Launch',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
    amenities: ['Corner Plot', 'East Facing', 'Approved Layout', 'Road Access'],
    source: 'Website',
    lastContact: '3 hours ago'
  },
  {
    id: '5',
    title: 'Elegant 3BHK Duplex House',
    type: 'Independent House',
    price: '₹3.2 Cr',
    location: 'Madhapur, Hyderabad',
    area: '3,200 sq.ft.',
    bedrooms: 3,
    bathrooms: 3,
    status: 'Ready to Move',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a0a6476bb?w=800&q=80',
    amenities: ['Terrace', 'Car Parking', 'Security', 'Club House'],
    source: 'Referral',
    lastContact: '5 hours ago'
  },
  {
    id: '6',
    title: 'Affordable 1BHK Studio Apartment',
    type: 'Studio',
    price: '₹45 Lakhs',
    location: 'Kukatpally, Hyderabad',
    area: '650 sq.ft.',
    bedrooms: 1,
    bathrooms: 1,
    status: 'Resale',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
    amenities: ['Modular Kitchen', 'AC', 'Furnished', 'Near Metro'],
    source: 'Website',
    lastContact: '1 day ago'
  }
]

const propertyTypes = ['All', 'Apartment', 'Villa', 'Independent House', 'Plot', 'Studio']
const priceRanges = ['All', 'Under 50 Lakhs', '50 Lakhs - 1 Cr', '1 Cr - 2 Cr', '2 Cr - 5 Cr', 'Above 5 Cr']
const statuses = ['All', 'Ready to Move', 'Under Construction', 'Resale', 'New Launch']

export default function RealEstateDashboard() {
  const [properties, setProperties] = useState(MOCK_PROPERTIES)
  const [filteredProperties, setFilteredProperties] = useState(MOCK_PROPERTIES)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('All')
  const [selectedPrice, setSelectedPrice] = useState('All')
  const [selectedStatus, setSelectedStatus] = useState('All')
  const [viewMode, setViewMode] = useState('grid')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    let result = MOCK_PROPERTIES

    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q)
      )
    }

    if (selectedType !== 'All') {
      result = result.filter(p => p.type === selectedType)
    }

    if (selectedPrice !== 'All') {
      result = result.filter(p => {
        const priceNum = parseFloat(p.price.replace(/[₹,CrLakhs\s]/g, ''))
        if (selectedPrice === 'Under 50 Lakhs') return priceNum < 50
        if (selectedPrice === '50 Lakhs - 1 Cr') return priceNum >= 50 && priceNum < 100
        if (selectedPrice === '1 Cr - 2 Cr') return priceNum >= 100 && priceNum < 200
        if (selectedPrice === '2 Cr - 5 Cr') return priceNum >= 200 && priceNum < 500
        if (selectedPrice === 'Above 5 Cr') return priceNum >= 500
        return true
      })
    }

    if (selectedStatus !== 'All') {
      result = result.filter(p => p.status === selectedStatus)
    }

    setFilteredProperties(result)
  }, [searchQuery, selectedType, selectedPrice, selectedStatus])

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-green-700 tracking-tight">PropTech<span className="text-gray-900">OS</span></span>
              </Link>
              <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
                <Link href="/" className="text-green-600 font-medium">Buy</Link>
                <Link href="/" className="text-gray-600 hover:text-green-600">Sell</Link>
                <Link href="/" className="text-gray-600 hover:text-green-600">Rent</Link>
                <Link href="/" className="text-gray-600 hover:text-green-600">Projects</Link>
                <Link href="/" className="text-gray-600 hover:text-green-600">Values</Link>
              </div>
            </div>
            <div className="hidden md:flex flex-1 max-w-2xl">
              <div className="relative flex w-full items-center">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search properties in Hyderabad, Mumbai, Delhi..."
                  className="w-full pl-10 pr-4 py-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="absolute right-2 bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition-colors">
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="text-sm font-medium text-gray-600 hover:text-green-600">List Property</button>
              <button className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors shadow-sm">
                Login
              </button>
            </div>
          </div>
        </div>
      </nav>

      <header className="bg-white py-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Find Your Dream Home</h1>
              <p className="text-gray-600 mt-1">Discover properties across India with verified listings and AI-powered insights</p>
            </div>
            <div className="flex gap-3">
              <button className="px-5 py-2.5 bg-green-600 text-white text-sm font-medium rounded-xl shadow-lg hover:bg-green-700 transition-all flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg> Post a Property
              </button>
              <button className="px-5 py-2.5 bg-white text-gray-700 border border-gray-300 text-sm font-medium rounded-xl shadow-sm hover:bg-gray-50 transition-all">
                Saved Searches
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-4 relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="City, locality or project name"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="md:col-span-3">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full pl-4 pr-10 py-3 border border-gray-300 rounded-xl text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-sm bg-white appearance-none cursor-pointer"
              >
                {propertyTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4">
                <ChevronRight className="w-4 h-4 rotate-90" />
              </div>
            </div>
            <div className="md:col-span-3">
              <select
                value={selectedPrice}
                onChange={(e) => setSelectedPrice(e.target.value)}
                className="w-full pl-4 pr-10 py-3 border border-gray-300 rounded-xl text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-sm bg-white appearance-none cursor-pointer"
              >
                {priceRanges.map(range => (
                  <option key={range} value={range}>{range}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4">
                <ChevronRight className="w-4 h-4 rotate-90" />
              </div>
            </div>
            <div className="md:col-span-2">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full pl-4 pr-10 py-3 border border-gray-300 rounded-xl text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-sm bg-white appearance-none cursor-pointer"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4">
                <ChevronRight className="w-4 h-4 rotate-90" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span className="font-medium text-gray-900">{filteredProperties.length}</span>
            <span>properties found</span>
          </div>
          <div className="flex items-center gap-2 border border-gray-200 rounded-xl p-1 bg-white">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-green-600 text-white' : 'text-gray-600 hover:bg-gray-100'} transition-colors`}
              aria-label="Grid view"
            >
              <LayoutGrid className={viewMode === 'grid' ? 'w-5 h-5' : 'w-4 h-4 text-gray-400'} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-green-600 text-white' : 'text-gray-600 hover:bg-gray-100'} transition-colors`}
              aria-label="List view"
            >
              <List className={viewMode === 'list' ? 'w-5 h-5' : 'w-4 h-4 text-gray-400'} />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProperties.map((property) => (
              <PropertyListItem key={property.id} property={property} />
            ))}
          </div>
        )}

        {filteredProperties.length === 0 && (
          <div className="text-center py-20">
            <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">No properties found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your search or filters</p>
            <button onClick={() => {
              setSearchQuery('')
              setSelectedType('All')
              setSelectedPrice('All')
              setSelectedStatus('All')
            }} className="px-6 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors">
              Clear All Filters
            </button>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Explore</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="/" className="hover:text-green-600">Buy Property</Link></li>
                <li><Link href="/" className="hover:text-green-600">Sell Property</Link></li>
                <li><Link href="/" className="hover:text-green-600">Rent Property</Link></li>
                <li><Link href="/" className="hover:text-green-600">New Projects</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="/" className="hover:text-green-600">Property Values</Link></li>
                <li><Link href="/" className="hover:text-green-600">Home Loans</Link></li>
                <li><Link href="/" className="hover:text-green-600">Legal Advice</Link></li>
                <li><Link href="/" className="hover:text-green-600">Market Trends</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Cities</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="/" className="hover:text-green-600">Hyderabad</Link></li>
                <li><Link href="/" className="hover:text-green-600">Mumbai</Link></li>
                <li><Link href="/" className="hover:text-green-600">Delhi NCR</Link></li>
                <li><Link href="/" className="hover:text-green-600">Bangalore</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="/" className="hover:text-green-600">About Us</Link></li>
                <li><Link href="/" className="hover:text-green-600">Contact</Link></li>
                <li><Link href="/" className="hover:text-green-600">Blog</Link></li>
                <li><Link href="/" className="hover:text-green-600">Careers</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-100 pt-8 text-center text-gray-500 text-sm">
            &copy; 2024 PropTech OS. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

function PropertyCard({ property }) {
  const statusColors = {
    'Ready to Move': 'bg-green-100 text-green-700',
    'Under Construction': 'bg-blue-100 text-blue-700',
    'Resale': 'bg-amber-100 text-amber-700',
    'New Launch': 'bg-purple-100 text-purple-700'
  }

  return (
    <article className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
      <div className="relative h-64 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 z-10">
          <span className={`px-2.5 py-1 rounded text-xs font-bold ${statusColors[property.status]}`}>
            {property.status}
          </span>
        </div>
        <button className="absolute top-3 right-3 z-10 bg-white/90 backdrop-blur p-2 rounded-full shadow-md hover:bg-white transition-colors">
          <Star className="w-5 h-5 text-gray-400 group-hover:text-yellow-500 transition-colors" />
        </button>
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-green-600 transition-colors">{property.title}</h3>
        </div>
        <div className="flex items-center gap-1 text-sm text-gray-500 mb-3">
          <MapPin className="w-4 h-4" />
          <span className="line-clamp-1">{property.location}</span>
        </div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1">
            <span className="text-2xl font-bold text-gray-900">{property.price}</span>
            <span className="text-xs font-medium text-gray-500">{property.area}</span>
          </div>
          <div className="flex gap-1 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Bed className="w-3 h-3" />
              {property.bedrooms} BHK
            </span>
            {property.bathrooms > 0 && (
              <span className="flex items-center gap-1 px-2 py-0.5 bg-gray-50 rounded">
                <Bath className="w-3 h-3" />
                {property.bathrooms}
              </span>
            )}
          </div>
        </div>
        <div className="flex gap-2 mb-4">
          {property.amenities.slice(0, 3).map((amenity, i) => (
            <span key={i} className="px-2 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-md border border-green-100">
              {amenity}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <Link
            href={`/property/${property.id}`}
            className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white text-sm font-bold rounded-xl hover:bg-green-700 transition-colors shadow-sm"
          >
            View Details <ChevronRight className="w-4 h-4" />
          </Link>
          <button className="text-sm text-gray-500 hover:text-green-600 font-medium flex items-center gap-1">
            <Phone className="w-4 h-4" />
            Contact
          </button>
        </div>
      </div>
    </article>
  )
}

function PropertyListItem({ property }) {
  return (
    <article className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col md:flex-row">
      <div className="h-48 w-full md:w-80 flex-shrink-0 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-5 flex-1">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-900 leading-tight">{property.title}</h3>
          <span className="px-2 py-1 rounded text-xs font-bold bg-green-100 text-green-700">{property.status}</span>
        </div>
        <div className="flex items-center gap-1 text-sm text-gray-500 mb-3">
          <MapPin className="w-4 h-4" />
          <span>{property.location}</span>
        </div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-gray-900">{property.price}</span>
            <span className="text-sm text-gray-500">{property.area}</span>
          </div>
          <div className="flex gap-2 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Bed className="w-3 h-3" />
              {property.bedrooms} BHK
            </span>
            {property.bathrooms > 0 && (
              <span className="flex items-center gap-1 px-2 py-0.5 bg-gray-50 rounded">
                <Bath className="w-3 h-3" />
                {property.bathrooms}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-sm text-green-600 font-medium">
            <Users className="w-4 h-4" />
            Verified Listing
          </div>
          <button className="px-4 py-2 bg-green-600 text-white text-sm font-bold rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2">
            Schedule Visit <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  )
}
