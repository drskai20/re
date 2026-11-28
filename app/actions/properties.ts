import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth' // Assuming this is the standard location for NextAuth config

// Initialize Supabase Client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
const supabase = createClient(supabaseUrl, supabaseKey)

/**
 * Creates a new property listing with automatic multi-tenancy enforcement.
 * @param data - The property details from the form
 */
export async function createProperty(data: any) {
  // Securely retrieve the session
  const session = await getServerSession(authOptions)

  if (!session || !session.user) {
    throw new Error('Unauthorized: You must be logged in to list properties.')
  }

  // The agency_id is retrieved from the user's profile in the database
  // In this design, the user belongs to a specific Agency
  const userId = (session.user as { id?: string }).id

  // Query the agency association (this would be an internal call to your DB)
  // For this implementation, we assume a 1:1 mapping for the initial MVP
  const { data: agencyData, error: agencyError } = await supabase
    .from('users')
    .select('agency_id')
    .eq('id', userId)
    .single()

  if (agencyError || !agencyData) {
    throw new Error('Configuration Error: User is not associated with an active agency.')
  }

  const agencyId = agencyData.agency_id

  const { data: result, error } = await supabase
    .from('properties')
    .insert({
      title: data.title,
      description: data.description,
      property_type: data.propertyType,
      configuration: data.configuration,
      ownership_type: data.ownershipType,
      possession_status: data.possessionStatus,
      price: data.price,
      amenities: data.amenities,
      rera_id: data.reraId,
      address: data.address,
      agency_id: agencyId, // Enforced by the session
      is_active: true
    })
    .select()
    .single()

  if (error) {
    console.error('Database Error:', error)
    throw new Error(error.message)
  }

  return result
}
