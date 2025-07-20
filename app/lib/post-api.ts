import { useMutation, useQuery } from '@apollo/client/index.js'
import { CREATE_POST, GET_POSTS_BY_AUTHOR } from '~/hooks/usePost'
import type { CreatePostData, Post } from '~/lib/graphql-types'

export const useCreatePost = () => {
  const [createPostMutation, { loading, error }] = useMutation(CREATE_POST, {
    context: { requiresAuth: true },
  })

  const createPost = async (postData: CreatePostData) => {
    const variables = {
      input: {
        caption: postData.caption || '',
        visibility: postData.visibility || 'PUBLIC',
        attachmentIds: postData.attachmentIds || [],
        // taggedUsers: postData.taggedUsers || []
      }
    }
    const response = await createPostMutation({ variables })
    return response.data?.createPost
  }

  return { createPost, isLoading: loading, error }
}

export const usePostsByAuthorId = (authorId: string) => {
  const { data, loading, error, refetch } = useQuery<{ posts: Post[] }>(GET_POSTS_BY_AUTHOR, {
    variables: { authorId },
    context: { requiresAuth: true },
    fetchPolicy: 'cache-and-network',
    errorPolicy: 'all',
  })

  return {
    posts: data?.posts ?? [],
    isLoading: loading,
    error,
    refetch,
  }
} 