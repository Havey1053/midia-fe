import React from 'react'
import { Button } from '@heroui/react'

interface DeletePostModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  loading?: boolean
}

const DeletePostModal: React.FC<DeletePostModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  loading
}) => {
  if (!isOpen) return null
  return (
    <div className="p-6 text-center bg-white dark:bg-black rounded-lg shadow-xl w-full max-w-md mx-auto">
      <h2 className="text-lg font-semibold mb-4">Post Delete Confirmation</h2>
      <p className="mb-6">Are you sure want to delete this postt? This action cannot be undo.</p>
      <div className="flex justify-center gap-4">
        <Button onPress={onClose} variant="light" disabled={loading}>
          Hủy
        </Button>
        <Button onPress={onConfirm} color="danger" isLoading={loading}>
          Xóa
        </Button>
      </div>
    </div>
  )
}

export default DeletePostModal
