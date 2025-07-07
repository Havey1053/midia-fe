import { type LoaderFunction } from 'react-router'
import { createServerSupabaseClient } from '~/lib/supabase'
import type { EmailOtpType } from '@supabase/supabase-js'

export const loader: LoaderFunction = async ({ request }) => {
  const url = new URL(request.url)
  const token_hash = url.searchParams.get('token_hash')
  const type = url.searchParams.get('type') as EmailOtpType | null
  const next = url.searchParams.get('next') ?? '/'

  if (token_hash && type) {
    const supabase = createServerSupabaseClient()
    
    try {
      const { error } = await supabase.auth.verifyOtp({
        type,
        token_hash,
      })
      
      if (!error) {
        // Redirect to the next page (update password page)
        return new Response(null, {
          status: 302,
          headers: {
            Location: next
          }
        })
      }
    } catch (error) {
      console.error('Error verifying OTP:', error)
    }
  }

} 