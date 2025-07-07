import { Button, Input } from '@heroui/react'
import { useNavigate, Link } from 'react-router'
import { useState, useEffect } from 'react'
import { sendPasswordResetEmail, checkSupabaseConnection } from '../../services/supabase-client'

const ForgotPassword = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isEmailSent, setIsEmailSent] = useState(false)
  const [error, setError] = useState('')
  const [connectionStatus, setConnectionStatus] = useState<'checking' | 'connected' | 'failed'>('checking')

  // Check Supabase connection on component mount
  useEffect(() => {
    const checkConnection = async () => {
      try {
        const isConnected = await checkSupabaseConnection()
        setConnectionStatus(isConnected ? 'connected' : 'failed')
      } catch (error) {
        console.error('Connection check failed:', error)
        setConnectionStatus('failed')
      }
    }
    checkConnection()
  }, [])

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    
    // Validate email format
    if (!validateEmail(email)) {
      setError('Please enter a valid email address')
      setIsLoading(false)
      return
    }
    
    console.log('Submitting forgot password for email:', email)
    
    try {
      if (connectionStatus === 'failed') {
        throw new Error('Unable to connect to authentication service. Please try again later.')
      }
      
      // Gửi email reset password
      await sendPasswordResetEmail(email)
      setIsEmailSent(true)
    } catch (error: any) {
      console.error('Error sending reset email:', error)
      let errorMessage = 'An error occurred while sending the reset email.'
      if (error.message.includes('Invalid email format')) {
        errorMessage = 'Please enter a valid email address.'
      } else if (error.message.includes('Email address not found')) {
        errorMessage = 'This email address is not registered. Please check your email or create a new account.'
      } else if (error.message.includes('Rate limit')) {
        errorMessage = 'Too many attempts. Please wait a few minutes before trying again.'
      } else if (error.message.includes('Unable to send reset email')) {
        errorMessage = 'Unable to send reset email at this time. Please try again later or contact support.'
      } else if (error.message.includes('connect to authentication service')) {
        errorMessage = 'Authentication service is currently unavailable. Please try again later.'
      } else {
        errorMessage = error.message || 'An unexpected error occurred.'
      }
      
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  if (isEmailSent) {
    return (
      <>
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-2 text-center text-neutral-600 dark:text-neutral-300">
            Check your email
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center mb-4 max-w-sm">
            We've sent a password reset link to:
          </p>
          <p className="text-sm font-medium text-gray-800 dark:text-gray-200 text-center mb-6 max-w-sm">
            <strong>{email}</strong>
          </p>
        </div>

        <div className="text-center space-y-3">

        <div className="text-center">
          <Button
            variant="light"
            size="sm"
              onPress={() => navigate('/signin')}
            className="text-sm"
          >
              Back to login
          </Button>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <div className="flex flex-col items-center">
        <h2 className="text-xl font-semibold mb-2 text-center text-neutral-600 dark:text-neutral-300">
          Reset Password
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 text-center mb-6 max-w-sm">
          Enter your email address and we'll send you a link to reset your password.
        </p>
      </div>

      {connectionStatus === 'failed' && (
        <div className="mb-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-md">
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            ⚠️ Authentication service connection issue. Some features may not work properly.
          </p>
        </div>
      )}

      <form className="w-full max-w-lg space-y-4" onSubmit={handleSubmit}>
        <Input
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          isRequired
          radius="sm"
          isDisabled={connectionStatus === 'failed'}
        />
        {error && (
          <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
            <p className="text-sm text-red-800 dark:text-red-200 text-center">{error}</p>
          </div>
        )}
        <Button
          type="submit"
          color="danger"
          fullWidth
          radius="sm"
          isLoading={isLoading}
          isDisabled={connectionStatus === 'failed'}
          startContent={
            !isLoading && (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            )
          }
        >
          {isLoading ? 'Sending...' : 'Send Reset Link'}
        </Button>
      </form>

      <div className="relative flex items-center my-6 w-full">
        <div className="flex-grow border-t border-foreground-300"></div>
        <span className="flex-shrink mx-4 text-foreground-500 text-sm">OR</span>
        <div className="flex-grow border-t border-foreground-300"></div>
      </div>

      <div className="text-center">
        <Link
          to="/signup"
          className="text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:underline"
        >
          Create new account
        </Link>
      </div>

      <div className="mt-6 text-center">
        <Button
          variant="light"
          size="sm"
          onPress={() => navigate('/signin')}
          className="text-sm"
        >
          Back to login
        </Button>
      </div>
    </>
  )
}

export default ForgotPassword
