import { Button, Input } from '@heroui/react'
import { useNavigate, useLocation } from 'react-router'
import { useState } from 'react'
import { restApiClient } from '~/lib/rest-client'

const UpdatePassword = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [isSuccess, setIsSuccess] = useState(false)

  // Lấy userId và resetToken từ URL
  const urlParams = new URLSearchParams(location.search)
  const userId = urlParams.get('userId') || ''
  const resetToken = urlParams.get('resetToken') || ''

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match')
      setIsLoading(false)
      return
    }

    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters')
      setIsLoading(false)
      return
    }

    if (!userId || !resetToken) {
      setError('Invalid or expired reset link')
      setIsLoading(false)
      return
    }

    try {
      const mutation = `
        mutation UpdatePassword($input: UpdatePasswordInput!) {
          updatePassword(input: $input) {
            success
            message
          }
        }
      `;
      const variables = { 
        input: {
          userId, resetToken, newPassword
        }
      };
      const res = await restApiClient.post('/graphql', {
        query: mutation,
        variables,
      });
      if (res?.data?.data?.updatePassword?.success) {
        setIsSuccess(true);
      } else {
        setError(res?.data?.data?.updatePassword?.message || 'Error updating password');
      }
    } catch (error: any) {
      setError('Error updating password: ' + error.message)
    } finally {
      setIsLoading(false)
    }
  }

  if (isSuccess) {
    return (
      <>
        <div className="flex flex-col items-center mb-8">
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
            onPress={() => navigate('/signin')}
            className="text-sm"
          >
            Go to Login
          </Button>
        </div>
      </>
    )
  }

  return (
    <>
      <div className="flex flex-col items-center mb-8 mt-2">
        <h2 className="text-xl font-semibold mb-4 text-center text-neutral-600 dark:text-neutral-300">
          Update Your Password
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 text-center mb-1 max-w-sm">
          Enter your new password below. Make sure it's secure and easy to remember.
        </p>
      </div>
      <form className="w-full max-w-lg space-y-6 mb-4" onSubmit={handleSubmit}>
        <Input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          isRequired
          radius="sm"
          minLength={8}
        />
        <Input
          type="password"
          placeholder="Confirm New Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          isRequired
          radius="sm"
          minLength={8}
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
        >
          Update Password
        </Button>
      </form>
      <div className="text-center">
        <Button
          variant="light"
          size="sm"
          onPress={() => navigate('/signin')}
          className="text-sm"
        >
          Back to Login
        </Button>
      </div>
    </>
  )
}

export default UpdatePassword