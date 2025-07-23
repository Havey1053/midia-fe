import { gql, useLazyQuery, useMutation } from '@apollo/client/index.js'
import { createContext, use, useEffect, useState } from 'react'
import { useFetcher, useNavigate } from 'react-router'
import type { User } from '~/lib/graphql-types'

interface AuthContextInterface {
  user: User | null
  isAuthenticated: boolean
  signOut: () => void
}

const ME = gql`
  query me {
    me {
      id
      username
      email
      role
      profile {
        fullName
        avatarUrl
        birthDate
        phoneNumber
        bio
      }
      stats {
        totalPosts
        totalFollowers
        totalFollowings
      }
    }
  }
`

const SIGN_OUT = gql`
  mutation SignOut {
    logout
  }
`

export const AuthContext = createContext<AuthContextInterface | undefined>(
  undefined
)

interface AuthProviderProps {
  children: React.ReactNode
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null)
  const isAuthenticated = !!user
  const navigate = useNavigate()
  const fetcher = useFetcher()

  const [getMe] = useLazyQuery(ME, {
    context: {
      requiresAuth: true
    },

    onCompleted: (data) => {
      setUser(data.me)
    },

    onError: () => {
      setUser(null)
    }
  })

  const [signOutMutation, { client }] = useMutation(SIGN_OUT, {
    context: {
      requiresAuth: true
    },
    onCompleted: () => {
      client.resetStore()
      setUser(null)
      navigate('/signin')
    }
  })

  const signOut = async () => {
    await fetcher.submit(null, { method: 'POST', action: '/api/auth/logout' })
    signOutMutation()
  }

  useEffect(() => {
    getMe()
  }, [])

  return (
    <AuthContext value={{ user, isAuthenticated, signOut }}>
      {children}
    </AuthContext>
  )
}

export const useAuth = () => {
  const context = use(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
