import { gql, useMutation, useQuery } from '@apollo/client/index.js'
import { Sort, type CreatePostInput, type Post } from '~/lib/graphql-types'

export const CREATE_POST = gql`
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

export const GET_POSTS_BY_AUTHOR = gql`
  query GetPostsByAuthor($userId: String!, $first: Int, $after: String, $sort: Sort) {
    postsByUser(userId: $userId, first: $first, after: $after, sort: $sort) {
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
export const useCreatePost = () => {
  const [createPostMutation, { loading, error }] = useMutation(CREATE_POST, {
    context: { requiresAuth: true }
  })

  const createPost = async (postData: CreatePostInput) => {
    const variables = {
      input: {
        caption: postData.caption || '',
        visibility: postData.visibility || 'PUBLIC',
        attachmentIds: postData.attachmentIds || []
        // taggedUsers: postData.taggedUsers || []
      }
    }
    const response = await createPostMutation({ variables })
    return response.data?.createPost
  }

  return { createPost, isLoading: loading, error }
}

export const usePostsByAuthorId = (
  authorId: string,
  first: number = 10,
  after?: string,
  sort: Sort = Sort.DESC
) => {
  const { data, loading, error, refetch } = useQuery<{ posts: Post[] }>(
    GET_POSTS_BY_AUTHOR,
    {
      variables: { authorId, first, after, sort },
      context: { requiresAuth: true },
      errorPolicy: 'all'
    }
  )

  return {
    posts: data?.posts ?? [],
    isLoading: loading,
    error,
    refetch
  }
}
