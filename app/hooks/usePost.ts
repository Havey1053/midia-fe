import { useState, useCallback } from 'react'
import axios from 'axios'
import { getToken } from '~/services/auth.service'

const API_BASE_URL = 'http://localhost:8000'
const GRAPHQL_URL = `${API_BASE_URL}/graphql`

export interface CreatePostData {
  caption?: string
  visibility?: string
  attachmentIds?: string[]
  taggedUsers?: Array<{ username: string; x: number; y: number }>
}

export interface Post {
  id: string
  caption: string
  visibility: string
  createdAt: string
  updatedAt: string
  author: {
    id: string
    username: string
  }
  attachments: Array<{
    id: string
    originalLink: string
  }>
}

export const usePost = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Tạo post mới
  const createPost = useCallback(async (postData: CreatePostData): Promise<any> => {
    setIsLoading(true)
    setError(null)
    try {
      const mutation = `
        mutation CreatePost($input: CreatePostInput!) {
          createPost(input: $input) {
            post {
              id
              caption
              visibility
              createdAt
              updatedAt
            }
            message
          }
        }
      `
      const variables = {
        input: {
          caption: postData.caption || '',
          visibility: postData.visibility || 'PUBLIC',
          attachmentIds: postData.attachmentIds || [],
          // taggedUsers: postData.taggedUsers || []
        }
      }
      const token = await getToken()
      const response = await axios.post(GRAPHQL_URL, {
        query: mutation,
        variables
      }, {
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        withCredentials: true
      })
      return response.data.data.createPost
    } catch (err: any) {
      const errorMessage = err.response?.data?.message
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Lấy post theo authorId
  const getPostsByAuthorId = useCallback(async (authorId: string): Promise<Post[]> => {
    setIsLoading(true)
    setError(null)
    try {
      const query = `
        query($authorId: String!) {
          posts(authorId: $authorId) {
            id
            caption
            visibility
            createdAt
            updatedAt
            author {
              id
              username
            }
            attachments {
              id
              originalLink
            }
          }
        }
      `
      const response = await axios.post(GRAPHQL_URL, {
        query,
        variables: { authorId }
      }, {
        headers: {
          'Content-Type': 'application/json',
        },
        withCredentials: true
      })
      return response.data.data.posts
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to fetch posts'
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Xóa lỗi
  const clearError = useCallback(() => {
    setError(null)
  }, [])

  return {
    createPost,
    getPostsByAuthorId,
    isLoading,
    error,
    clearError
  }
} 