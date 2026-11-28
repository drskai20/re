import * as React from 'react'
import { useState } from 'react'
import { GlassCard } from '@/components/ui/GlassCard'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { Check, ChevronRight, ChevronLeft, Home, MapPin, Info, Award, Loader2 } from 'lucide-react'
import { createProperty } from '@/app/actions/properties'

/**
 * PropertyListingForm - A multi-step wizard for posting properties
 * Inspired by 99acres professional listing flow.
 */
export default function PropertyListingForm() {
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    propertyType: '',
    configuration: '',
    ownershipType: '',
    possessionStatus: '',
    price: '',
    amenities: [] as string[],
    reraId: '',
    address: '',
  })

  const handleNext = () => {
    setStep(prev => Math.min(prev + 1, 3))
    setMessage(null)
  }

  const handleBack = () => {
    setStep(prev => Math.max(prev - 1, 1))
    setMessage(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setMessage(null)

    try {
      // NOTE: In a real app, you'd get the agencyId from the session/auth context
      // For now, we'll use a placeholder.
      const result = await createProperty(formData, 'REPLACED_BY_REAL_AGENCY_ID')

      setMessage({ type: 'success', text: 'Property published successfully!' })
      setStep(1)

      // Reset form
      setFormData({
        title: '',
        description: '',
        propertyType: '',
        configuration: '',
        ownershipType: '',
        possessionStatus: '',
        price: '',
        amenities: [] as string[],
        reraId: '',
        address: '',
      })
    } catch (err) {
      console.error(err)
      setMessage({ type: 'error', text: 'Failed to publish listing. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Post New Property</h1>
        <p className="text-indigo-200">List your property on PropTech OS to reach premium buyers.</p>
      </div>

      {message && (
        <div className={`mb-6 p-4 rounded-lg border ${
          message.type === 'success' ? 'bg-green-500/20 border-green-500/50 text-green-300' : 'bg-red-500/20 border-red-500/50 text-red-300'
        } flex items-center gap-3 animate-in fade-in slide-in-from-top-2`}>
          {message.type === 'success' ? <Check size={20} /> : <div className="text-red-400">!</div>}
          <p className="text-sm font-medium">{message.text}</p>
        </div>
      )}

      <div className="space-y-8">
        {/* Progress Indicator */}
        <div className="flex justify-between items-center mb-8">
          {[
            { label: 'Basic Details', step: 1 },
            { label: 'Specifications', step: 2 },
            { label: 'Final Review', step: 3 },
          ].map((item) => (
            <div key={item.step} className="flex flex-col items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                step === item.step ? 'bg-white border-white text-indigo-600' : 'bg-white/10 border-white/20 text-white/40'
              }`}>
                {step > item.step ? <Check size={20} /> : item.step}
              </div>
              <span className={`text-xs font-medium ${step === item.step ? 'text-white' : 'text-white/40'}`}>
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <GlassCard className="p-8 border-white/10 bg-white/5 backdrop-blur-md">
          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Home className="text-indigo-400" /> Basic Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Property Title</Label>
                    <Input
                      placeholder="e.g. Luxury 3BHK in Jubilee Hills"
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Property Type</Label>
                    <select
                      className="w-full p-2 rounded-md bg-white/5 border-white/10 text-white"
                      value={formData.propertyType}
                      onChange={(e) => setFormData({...formData, propertyType: e.target.value})}
                    >
                      <option value="">Select Type</option>
                      <option value="Flat">Flat</option>
                      <option value="Villa">Villa</option>
                      <option value="Plot">Plot</option>
                      <option value="Commercial">Commercial</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label>Configuration</Label>
                    <Input
                      placeholder="e.g. 3BHK, 2 Bathrooms"
                      value={formData.configuration}
                      onChange={(e) => setFormData({...formData, configuration: e.target.value})}
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Ownership Type</Label>
                    <select
                      className="w-full p-2 rounded-md bg-white/5 border-white/10 text-white"
                      value={formData.ownershipType}
                      onChange={(e) => setFormData({...formData, ownershipType: e.target.value})}
                    >
                      <option value="">Select Owner Type</option>
                      <option value="Owner">Owner</option>
                      <option value="Builder">Builder</option>
                      <option value="Agent">Agent</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end pt-4">
                  <Button type="button" onClick={handleNext} variant="secondary" className="bg-indigo-600 hover:bg-indigo-500">
                    Next: Specifications <ChevronRight className="ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Award className="text-indigo-400" /> Technical Specifications
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Possession Status</Label>
                    <select
                      className="w-full p-2 rounded-md bg-white/5 border-white/10 text-white"
                      value={formData.possessionStatus}
                      onChange={(e) => setFormData({...formData, possessionStatus: e.target.value})}
                    >
                      <option value="">Select Status</option>
                      <option value="Ready">Ready to Move</option>
                      <option value="Under Construction">Under Construction</option>
                      <option value="Pre-Launch">Pre-Launch</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label>RERA ID</Label>
                    <Input
                      placeholder="Enter Registration Number"
                      value={formData.reraId}
                      onChange={(e) => setFormData({...formData, reraId: e.target.value})}
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Price</Label>
                    <Input
                      placeholder="Enter amount in INR"
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: e.target.value})}
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Amenities</Label>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {['Parking', 'Security', 'Gym', 'Pool', 'Garden'].map((amenity) => (
                        <button
                          key={amenity}
                          type="button"
                          onClick={() => {
                            const current = formData.amenities.includes(amenity)
                              ? formData.amenities.filter(a => a !== amenity)
                              : [...formData.amenities, amenity]
                            setFormData({...formData, amenities: current})
                          }}
                          className={`px-3 py-1 rounded-full border text-sm transition-all ${
                            formData.amenities.includes(amenity)
                              ? 'bg-indigo-600 border-indigo-600 text-white'
                              : 'bg-white/5 border-white/10 text-white/60'
                          }`}
                        >
                          {amenity}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between pt-4">
                  <Button type="button" variant="ghost" onClick={handleBack}>
                    <ChevronLeft className="mr-2" /> Back
                  </Button>
                  <Button type="button" onClick={handleNext} variant="secondary" className="bg-indigo-600 hover:bg-indigo-500">
                    Next: Review <ChevronRight className="ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Info className="text-indigo-400" /> Final Review
                </h2>
                <div className="bg-white/5 p-6 rounded-xl border border-white/10 space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="space-y-1">
                      <p className="text-white/40">Title</p>
                      <p className="text-white font-medium">{formData.title || 'No title provided'}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-white/40">Type</p>
                      <p className="text-white font-medium">{formData.propertyType || 'Not selected'}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-white/40">Possession</p>
                      <p className="text-white font-medium">{formData.possessionStatus || 'Not specified'}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-white/40">Price</p>
                      <p className="text-white font-medium">₹ {formData.price || '0'}</p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-white/10">
                    <p className="text-white/40 mb-2">Description</p>
                    <textarea
                      className="w-full bg-white/5 border-white/10 text-white p-3 rounded-md h-32"
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                    />
                  </div>
                </div>
                <div className="flex justify-between pt-4">
                  <Button type="button" variant="ghost" onClick={handleBack}>
                    <ChevronLeft className="mr-2" /> Back
                  </Button>
                  <Button type="button" onClick={handleSubmit} disabled={isSubmitting} className="bg-indigo-600 hover:bg-indigo-500">
                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isSubmitting ? 'Publishing...' : 'Publish Listing'}
                  </Button>
                </div>
              </div>
            )}
          </form>
        </GlassCard>
      </div>
    </div>
  )
}
```
