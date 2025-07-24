import React, { useState, useEffect } from 'react'
import { FormField } from './FormField'
import {
  addToast,
  Button,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  Textarea,
  useDisclosure,
  type ToastProps
} from '@heroui/react'
import { useAuth } from '~/contexts/AuthContext'
import { getToken } from '~/services/auth.service'
import { useMutation, gql } from '@apollo/client/index.js'
import type { EditUserInput } from '~/lib/graphql-types'

export const EDIT_USER_PROFILE = gql`
  mutation EditUserProfile($input: EditUserInput!) {
    editUserProfile(input: $input) {
      fullName
      bio
      phoneNumber
      avatarUrl
      username
    }
  }
`

interface ProfileFormState {
  name: string
  username: string
  bio: string
  email: string
  phoneNumber: string
}

export default function EditProfile() {
  const { user } = useAuth()
  const { isOpen, onOpen, onOpenChange } = useDisclosure()

  const [formData, setFormData] = useState<ProfileFormState>({
    name: user?.profile?.fullName || '',
    username: user?.username || '',
    bio: user?.profile?.bio || '',
    email: user?.email || '',
    phoneNumber: user?.profile?.phoneNumber || ''
  })
  const [errors, setErrors] = useState<
    Partial<Record<keyof ProfileFormState, string>>
  >({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [editUserProfile, { loading: editLoading }] =
    useMutation(EDIT_USER_PROFILE, {
      context: { requiresAuth: true },
      onCompleted: (data) => {
        const updatedProfile = data.editUserProfile
        if (updatedProfile) {
          createToast(
            'Successfully!',
            'Update your profile successfully.',
            'success'
          )
        }
      },
      onError: (err) => {
        setErrors(
          err.graphQLErrors.reduce((acc, currentErr) => {
            if (
              currentErr.extensions?.code === 'BAD_USER_INPUT' &&
              currentErr.extensions?.validationErrors
            ) {
              return { ...acc, ...currentErr.extensions.validationErrors }
            }
            return acc
          }, {})
        )
        createToast('Error', err.message, 'danger')
      }
    })

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.profile?.fullName || '',
        username: user.username || '',
        bio: user.profile?.bio || '',
        email: user.email || '',
        phoneNumber: user.profile?.phoneNumber || ''
      })
    }
  }, [user])

  const createToast = (
    title: string,
    description: string,
    type: ToastProps['color']
  ) => {
    addToast({
      title: title,
      description: description,
      timeout: 4000,
      shouldShowTimeoutProgress: true,
      color: type,
      variant: 'flat'
    })
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmitForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrors({})

    try {
      const input: EditUserInput = {
        userId: user?.id ?? '',
        fullName: formData.name,
        username: formData.username,
        bio: formData.bio,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        avatarUrl: ''
      }

      await editUserProfile({ variables: { input } })
    } catch (err) {
      console.error('Submission error:', err)
    } finally {
      setIsSubmitting(false)
    }
  }

  const uploadPhotoApi = async (formData: FormData) => {
    try {
      const token = await getToken()
      const res = await fetch('http://localhost:8000/api/v1/edit_avatar', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formData
      })

      if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.message || 'Failed to upload photo')
      }

      const content = await res.json()
      return content
    } catch (error) {
      console.error('Error during photo upload:', error)
      createToast('Error', 'Failed to upload photo.', 'danger')
      return null
    }
  }

  const handleUploadPhoto = async (
    e: React.ChangeEvent<HTMLInputElement>,
    onClose: () => void
  ) => {
    const file = e.target.files?.[0]
    if (!file) return

    const formData = new FormData()
    formData.append('avatar', file)
    formData.append('userId', user?.id ?? '') 

    const result = await uploadPhotoApi(formData)

    if (result && result.userProfile) {
      createToast('Success', 'Avatar updated successfully.', 'success')
    } else {
      createToast('Error', 'Failed to update avatar.', 'danger')
    }
    onClose()
  }

  const handleRemovePhoto = async (onClose: () => void) => {
    const formData = new FormData()
    formData.append('userId', user?.id ?? '')
    formData.append('removeAvatar', 'true')

    const result = await uploadPhotoApi(formData)

    if (result && result.userProfile) {

      createToast('Successfully!', 'Removed your profile photo.', 'success')
    } else {
      createToast('Error', 'Failed to remove avatar.', 'danger')
    }
    onClose()
  }

  const bioCharCount = formData.bio.length

  return (
    <div className="rounded-lg h-full">
      <form className="p-0" onSubmit={handleSubmitForm}>
        <div className="px-4 pt-4 pb-2">
          {/* Profile Header */}
          <div className="mb-4 flex flex-wrap md:flex-nowrap items-center gap-4">
            <div className="flex-shrink-0">
              {user?.profile?.avatarUrl?.trim() ? (
                <img
                  src={user?.profile?.avatarUrl}
                  alt="Profile"
                  className="ml-[135px] w-[50px] h-[50px] rounded-full object-cover"
                />
              ) : (
                <div className="ml-[135px] bg-gradient-to-tr from-orange-400 via-pink-500 to-purple-600 w-[50px] h-[50px] rounded-full flex items-center justify-center text-white font-bold">
                  {user?.username.at(0)?.toUpperCase()}
                </div>
              )}
            </div>
            <div>
              <h5 className="mb-1 font-normal text-base dark:text-white">
                {user?.username}
              </h5>

              <Button
                as="a"
                className="!p-0 !m-0 !min-h-0 !h-auto !border-0 !bg-transparent !font-inherit
                    text-blue-500 no-underline font-bold text-sm dark:text-blue-400"
                onPress={onOpen}
              >
                Change profile photo
              </Button>
            </div>
          </div>

          {/* Name */}
          <FormField
            className="pt-2"
            label="Name"
            children={
              <>
                <Input
                  className="py-1"
                  value={formData.name}
                  name="name" // Thêm thuộc tính name
                  placeholder="Name"
                  onChange={handleInputChange}
                />
                <div className="text-gray-500 dark:text-gray-400 mt-2 text-xs leading-tight">
                  Help people discover your account by using the name you're
                  known by: either your full name, nickname, or business name.
                </div>
                {errors.name && (
                  <p className="text-red-500 text-sm">{errors.name}</p>
                )}
              </>
            }
          />

          {/* Username */}
          <FormField
            className="pt-2"
            label="Username"
            children={
              <>
                <Input
                  className="py-1"
                  value={formData.username}
                  name="username" // Thêm thuộc tính name
                  placeholder="Username"
                  onChange={handleInputChange}
                />
                <div className="text-gray-500 dark:text-gray-400 mt-2 text-xs leading-tight">
                  In most cases, you'll be able to change your username back to{' '}
                  {user?.username} for another 14 days.
                </div>
                {errors.username && (
                  <p className="text-red-500 text-sm">{errors.username}</p>
                )}
              </>
            }
          />

          {/* Bio */}
          <FormField
            className="pt-2"
            label="Bio"
            children={
              <>
                <Textarea
                  isClearable
                  className="py-1 resize-y"
                  rows={3}
                  placeholder="Bio"
                  id="bioTextarea"
                  value={formData.bio}
                  name="bio" // Thêm thuộc tính name
                  onChange={handleInputChange}
                />
                <div className="flex mt-1">
                  <small
                    className="text-gray-500 dark:text-gray-400 text-xs leading-tight"
                    id="charCount"
                  >
                    {bioCharCount} / 150
                  </small>
                </div>
                {errors.bio && (
                  <p className="text-red-500 text-sm">{errors.bio}</p>
                )}
              </>
            }
          />
        </div>
        <hr className="border-gray-300 dark:border-gray-700" />
        <div className="px-4 pt-4 pb-2">
          {/* Header */}
          <div className="mb-4 flex flex-col md:flex-row">
            <div className="md:w-1/4 pr-2" />
            <div className="flex-1">
              <h6 className="text-gray-600 dark:text-white font-semibold mb-2">
                Personal information
              </h6>
              <p className="text-gray-500 dark:text-gray-400 mb-4">
                Provide your personal information. This won't be part of your
                public profile.
              </p>
            </div>
          </div>

          {/* Email */}
          <FormField
            className="mt-2"
            label="Email"
            children={
              <>
                <Input
                  type="email"
                  className="py-1 w-full"
                  placeholder="Email"
                  value={formData.email}
                  name="email" // Thêm thuộc tính name
                  onChange={handleInputChange}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </>
            }
          />

          {/* Phone number */}
          <FormField
            className="mt-2"
            label="Phone number"
            children={
              <>
                <Input
                  type="tel"
                  className="py-1 w-full"
                  value={formData.phoneNumber}
                  name="phoneNumber" // Thêm thuộc tính name
                  placeholder="Phone number"
                  onChange={handleInputChange}
                />
                {errors.phoneNumber && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.phoneNumber}
                  </p>
                )}
              </>
            }
          />
        </div>
        <div className="p-4 flex justify-center items-center gap-3">
          <Button
            color="primary"
            type="submit"
            isLoading={editLoading || isSubmitting}
          >
            Submit
          </Button>
          <a
            href="#"
            className="text-blue-500 no-underline text-sm dark:text-blue-400"
          >
            Temporarily deactivate my account
          </a>
        </div>
      </form>

      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent className="text-center">
          {(onClose) => (
            <>
              <ModalHeader
                className="w-full border-b border-gray-200
                          py-3 text-center font-semibold
                          flex justify-center items-center"
              >
                Change your avatar
              </ModalHeader>
              <ModalBody className="p-0 pt-3">
                <Button
                  disableAnimation
                  className="!min-h-0 !h-auto !p-0 !m-0 !border-0 !bg-transparent !font-inherit
                    text-blue-500 no-underline font-bold text-sm dark:text-blue-400"
                  onPress={() => {
                    const input = document.createElement('input')
                    input.type = 'file'
                    input.accept = 'image/*'
                    input.onchange = (e) => {
                      if (e.target instanceof HTMLInputElement) {
                        handleUploadPhoto(
                          {
                            target: e.target
                          } as React.ChangeEvent<HTMLInputElement>,
                          onClose
                        )
                      }
                    }
                    input.click()
                  }}
                >
                  Upload photo
                </Button>
                <hr className="border-gray-200" />
                <Button
                  disableAnimation
                  className="!min-h-0 !h-auto !p-0 !m-0 !border-0 !bg-transparent !font-inherit
                      text-red-500 no-underline font-bold text-sm dark:text-red-500"
                  onPress={() => {
                    handleRemovePhoto(onClose)
                  }}
                >
                  Remove current photo
                </Button>
                <hr className="border-gray-200" />
                <Button
                  as="a"
                  className="!min-h-0 !h-auto pb-3 !bg-transparent !font-inherit
                      no-underline font-bold text-sm dark:text-white"
                  onPress={onClose}
                >
                  Cancel
                </Button>
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  )
}
