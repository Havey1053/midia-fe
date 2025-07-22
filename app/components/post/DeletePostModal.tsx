import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button } from '@heroui/react'
import { useDeletePost } from '~/hooks/usePost'
import type { Post } from '~/lib/graphql-types'

interface DeletePostModalProps {
  isOpen: boolean
  onClose: () => void
  post: Post
  onPostDeleted?: () => void
}

export default function DeletePostModal({ isOpen, onClose, post, onPostDeleted }: DeletePostModalProps) {
  const { deletePost, isLoading } = useDeletePost()

  const handleDelete = async () => {
    try {
      const result = await deletePost(post.id)
      if (result?.success) {
        onPostDeleted?.()
        onClose()
      }
    } catch (error) {
      console.error('Failed to delete post:', error)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      classNames={{
        base: 'z-[1050] bg-white dark:bg-neutral-800',
        header: 'border-b border-gray-200 dark:border-neutral-700',
        body: 'py-6',
        footer: 'border-t border-gray-200 dark:border-neutral-700'
      }}
    >
      <ModalContent>
        <ModalHeader className="flex items-center justify-between">
          Delete Post
        </ModalHeader>
        <ModalBody>
          <p className="text-center text-gray-600 dark:text-gray-300">
            Are you sure you want to delete this post? This action cannot be undone.
          </p>
        </ModalBody>
        <ModalFooter className="flex justify-end gap-3">
          <Button
            variant="light"
            onClick={onClose}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            color="danger"
            onClick={handleDelete}
            isLoading={isLoading}
          >
            Delete
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
