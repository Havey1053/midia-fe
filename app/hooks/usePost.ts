import { gql, useMutation, useQuery } from '@apollo/client/index.js'
import {
  Sort,
  type Connection,
  type CreatePostInput,
  type Post
} from '~/lib/graphql-types'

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

export const DELETE_POST = gql`
  mutation DeletePost($id: ID!) {
    deletePost(id: $id) {
      success
      message
    }
  }
`

export const GET_POSTS_BY_AUTHOR = gql`
  query GetPostsByAuthor(
    $userId: ID!
    $first: Int
    $after: String
    $sort: Sort
  ) {
    postsByUser(userId: $userId, first: $first, after: $after, sort: $sort) {
      edges {
        node {
          id
          caption
          visibility
          createdAt
          updatedAt
          totalLikes
          totalComments
          createdAt
          author {
            id
            username
          }
          attachments {
            id
            originalLink
          }
        }
        cursor
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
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

export const useDeletePost = () => {
  const [deletePostMutation, { loading, error }] = useMutation(DELETE_POST, {
    context: { requiresAuth: true }
  });

  const deletePost = async (id: string) => {
    try {
      const response = await deletePostMutation({
        variables: { id }
      });
      return response.data?.deletePost;
    } catch (err) {
      console.error('Error deleting post:', err);
      throw err;
    }
  };

  return { deletePost, isLoading: loading, error };
};

export const usePostsByAuthorId = (
  authorId: string,
  first: number = 10,
  after?: string,
  sort: Sort = Sort.DESC
) => {
  // Nếu authorId rỗng thì không gọi query, trả về mảng rỗng
  const skip = !authorId
  const { data, loading, error, fetchMore } = useQuery(GET_POSTS_BY_AUTHOR, {
    variables: { userId: authorId, first, after, sort },
    context: { requiresAuth: true },
    errorPolicy: 'all',
    skip
  })

  const postsConnection = data?.postsByUser as Connection<Post>

  const loadMore = async () => {
    if (
      !postsConnection?.pageInfo.hasNextPage ||
      !postsConnection?.pageInfo.endCursor
    ) {
      return
    }

    return await fetchMore({
      variables: {
        userId: authorId,
        first,
        after: postsConnection.pageInfo.endCursor,
        sort
      },
      updateQuery: (prev: any, { fetchMoreResult }: any) => {
        if (!fetchMoreResult) return prev
        return {
          postsByUser: {
            __typename: prev.postsByUser.__typename,
            edges: [
              ...prev.postsByUser.edges,
              ...fetchMoreResult.postsByUser.edges
            ],
            pageInfo: fetchMoreResult.postsByUser.pageInfo
          }
        }
      }
    })
  }

  return {
    edges: postsConnection?.edges || [],
    pageInfo: postsConnection?.pageInfo,
    isLoading: skip ? false : loading,
    error,
    loadMore,
    fetchMore
  }
}
