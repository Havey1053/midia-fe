import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000'
const GRAPHQL_URL = `${API_BASE_URL}/graphql`

export const uploadFile = async (files: File | File[]): Promise<{ attachmentId: string; originalLink: string } | { attachmentId: string; originalLink: string }[]> => {
  const fileArray = Array.isArray(files) ? files : [files]
  
  const uploadPromises = fileArray.map(async (file) => {
    const formData = new FormData()
    formData.append('file', file)

    const response = await axios.post(`${API_BASE_URL}/api/v1/upload`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      withCredentials: true
    })

    return {
      attachmentId: response.data.attachmentId,
      originalLink: response.data.originalLink
    }
  })

  const results = await Promise.all(uploadPromises)
  // Return single result for single file, array for multiple files
  return fileArray.length === 1 ? results[0] : results
}

export const createPost = async (postData: {
  caption?: string
  visibility?: string
  attachmentIds?: string[]
  taggedUsers?: Array<{ username: string; x: number; y: number }>
}): Promise<any> => {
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
      taggedUsers: postData.taggedUsers || []
    }
  }

  const response = await axios.post(GRAPHQL_URL, {
    query: mutation,
    variables
  }, {
    headers: {
      'Content-Type': 'application/json',
    },
    withCredentials: true
  })

  return response.data.data.createPost
}

export const getPosts = async (page: number = 1, limit: number = 10): Promise<any> => {
  const query = `
    query GetPosts($page: Int!, $limit: Int!) {
      posts(page: $page, limit: $limit) {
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
    variables: { page, limit }
  }, {
    headers: {
      'Content-Type': 'application/json',
    },
    withCredentials: true
  })

  return response.data.data.posts
}
