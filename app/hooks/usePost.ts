import { gql } from '@apollo/client/index.js'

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
  query GetPostsByAuthor($authorId: String!) {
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