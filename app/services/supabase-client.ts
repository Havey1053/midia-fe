import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export const sendPasswordResetEmail = async (email: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    throw new Error('Invalid email format')
  }
  
  try {
    // Gửi email reset password
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/update-password`
    })
    
    if (error) {
      console.error('Supabase error:', error)
      if (error.message.includes('User not found')) {
        throw new Error('Email address not found. Please check your email or create a new account.')
      }
      
      if (error.message.includes('Rate limit')) {
        throw new Error('Too many attempts. Please try again later.')
      }
      
      if (error.message.includes('Invalid redirect URL')) {
        throw new Error('Invalid redirect configuration. Please contact support.')
      }
      
      if (error.message.includes('Error sending recovery email')) {
        throw new Error('Unable to send reset email. Please try again later or contact support.')
      }
      
      throw new Error(`Password reset failed: ${error.message}`)
    }
    
    console.log('Password reset email sent successfully')
    return data
  } catch (error) {
    console.error('Final error:', error)
    throw error
  }
}

// Hàm kiểm tra trạng thái kết nối Supabase
export const checkSupabaseConnection = async () => {
  try {
    const { data, error } = await supabase.auth.getSession()
    console.log('Supabase connection test:', { data, error })
    return !error
  } catch (error) {
    console.error('Supabase connection failed:', error)
    return false
  }
} 