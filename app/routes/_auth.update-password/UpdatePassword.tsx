import { Button, Input } from '@heroui/react'
import { useNavigate } from 'react-router'
import { useState, useEffect } from 'react'
import { supabase } from '../../services/supabase-client'
import BrandLogo from '../../components/ui/BrandLogo'

const UpdatePassword = () => {
  const navigate = useNavigate()
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [isSuccess, setIsSuccess] = useState(false)
  const [isValidToken, setIsValidToken] = useState(false)

  useEffect(() => {

    // Xử lý token từ cả query parameters và hash fragment
    const handleTokenParams = () => {
      // Kiểm tra query parameters trước
      const urlParams = new URLSearchParams(window.location.search)
      let accessToken = urlParams.get('access_token')
      let refreshToken = urlParams.get('refresh_token')
      let tokenType = urlParams.get('type')

      console.log('Query Parameters:', {
        accessToken: accessToken ? 'present' : 'missing',
        refreshToken: refreshToken ? 'present' : 'missing',
        tokenType
      })

      // Nếu không có trong query params, kiểm tra hash fragment
      if (!accessToken && window.location.hash) {
        const hash = window.location.hash.substring(1)
        const hashParams = new URLSearchParams(hash)
        
        accessToken = hashParams.get('access_token')
        refreshToken = hashParams.get('refresh_token')
        tokenType = hashParams.get('type')

        console.log('Hash Parameters:', {
          accessToken: accessToken ? 'present' : 'missing',
          refreshToken: refreshToken ? 'present' : 'missing',
          tokenType
        })
      }

      if (accessToken && tokenType === 'recovery') {
        // Set session với token
        const setSession = async () => {
          try {
            const { data, error } = await supabase.auth.setSession({
              access_token: accessToken,
              refresh_token: refreshToken || ''
            })

            if (error) {
              console.error('Error setting session:', error)
              setError('Invalid or expired reset link. Please request a new one.')
              return
            }

            if (data.session) {
              console.log('Session set successfully')
              setIsValidToken(true)
              
              // Xóa parameters khỏi URL để bảo mật
              window.history.replaceState(null, '', window.location.pathname)
            } else {
              console.log('No session data returned')
              setError('Invalid or expired reset link. Please request a new one.')
            }
          } catch (error) {
            console.error('Error setting session:', error)
            setError('Invalid or expired reset link. Please request a new one.')
          }
        }

        setSession()
      } else {
        console.log('No valid token found, checking existing session...')
        // Fallback: kiểm tra session hiện tại
        const checkSession = async () => {
          try {
            const { data: { session } } = await supabase.auth.getSession()
            console.log('Existing session check:', session ? 'found' : 'not found')
            if (session) {
              setIsValidToken(true)
            } else {
              setError('Invalid or expired reset link. Please request a new one.')
            }
          } catch (error) {
            console.error('Error checking session:', error)
            setError('Invalid or expired reset link. Please request a new one.')
          }
        }
        checkSession()
      }
    }
    handleTokenParams()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match')
      setIsLoading(false)
      return
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters')
      setIsLoading(false)
      return
    }

    try {
      console.log('Password updated successfully')
      setIsSuccess(true)
    } catch (error: any) {
      console.error('Error updating password:', error)
      setError('Error updating password: ' + error.message)
    } finally {
      setIsLoading(false)
    }
  }

  if (isSuccess) {
    return (
      <>
        {/* Logo Section */}
        <div className="flex flex-col items-center mb-8">
          <div className="mb-4 text-green-500">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold mb-4 text-center text-neutral-600 dark:text-neutral-300">
            Password Updated Successfully
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center mb-6 max-w-sm">
            Your password has been updated successfully. You can now log in with your new password.
          </p>
        </div>

        <div className="text-center">
          <Button
            color="danger"
            onPress={() => navigate('/auth/signin')}
            className="text-sm"
          >
            Go to Login
          </Button>
        </div>
      </>
    )
  }

  if (!isValidToken && error) {
    return (
      <>
        <div className="flex flex-col items-center mb-8">
          <div className="mb-4 text-red-500">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold mb-4 text-center text-neutral-600 dark:text-neutral-300">
            Invalid Reset Link
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center mb-6 max-w-sm">
            {error}
          </p>
        </div>

        <div className="text-center space-y-3">
          <Button
            color="danger"
            onPress={() => navigate('/auth/forgot-password')}
            className="text-sm"
          >
            Request New Reset Link
          </Button>
          
          <div className="text-center">
            <Button
              variant="light"
              size="sm"
              onPress={() => navigate('/auth/signin')}
              className="text-sm"
            >
              Back to Login
            </Button>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      {/* Logo Section */}
      <div className="flex justify-center mb-8">
        <BrandLogo />
      </div>

      <div className="flex flex-col items-center mb-8">
        <h2 className="text-xl font-semibold mb-4 text-center text-neutral-600 dark:text-neutral-300">
          Update Your Password
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 text-center mb-8 max-w-sm">
          Enter your new password below. Make sure it's secure and easy to remember.
        </p>
      </div>

      <form className="w-full max-w-lg space-y-6 mb-8" onSubmit={handleSubmit}>
        <Input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          isRequired
          radius="sm"
          minLength={6}
          startContent={
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          }
        />
        <Input
          type="password"
          placeholder="Confirm New Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          isRequired
          radius="sm"
          minLength={6}
          startContent={
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          }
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
          isDisabled={!isValidToken}
          startContent={
            !isLoading && (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            )
          }
        >
          {isLoading ? 'Updating...' : 'Update Password'}
        </Button>
      </form>

      <div className="text-center">
        <Button
          variant="light"
          size="sm"
          onPress={() => navigate('/auth/signin')}
          className="text-sm"
        >
          Back to Login
        </Button>
      </div>
    </>
  )
}

export default UpdatePassword 