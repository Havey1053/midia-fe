import { useState } from 'react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { Modal, ModalContent, ModalHeader, ModalBody, Button } from '@heroui/react'
import ImageUploadModal from '../molecules/ImageUploadModal'
import ImageEditModal from '../molecules/ImageEditModal'

export type TaggedUser = {
  username: string
  x: number
  y: number
}

export type CreatePostData = {
  image: File | null
  description: string
  taggedUsers: TaggedUser[]
}

interface CreatePostModalProps {
  onClose: () => void
}

const CreatePostModal = ({ onClose }: CreatePostModalProps) => {
  const [isOpen, setIsOpen] = useState(true)
  const [step, setStep] = useState<'upload' | 'edit'>('upload')
  const [postData, setPostData] = useState<CreatePostData>({
    image: null,
    description: '',
    taggedUsers: []
  })

  const handleImageSelect = (file: File) => {
    setPostData(prev => ({ ...prev, image: file }))
    setStep('edit')
  }

  const handleClose = () => {
    setIsOpen(false)
    setStep('upload')
    setPostData({
      image: null,
      description: '',
      taggedUsers: []
    })
    onClose()
  }

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={handleClose}
      size="4xl"
      classNames={{
        base: "bg-white dark:bg-neutral-800",
        header: "border-b border-gray-200 dark:border-neutral-700",
        body: "p-0",
        footer: "border-t border-gray-200 dark:border-neutral-700"
      }}
    >
      <ModalContent>
        <ModalHeader className="flex items-center justify-between">
          {/* <h2 className="text-xl font-semibold">Create new post</h2> */}
          {/* {step === 'edit' && (
            <Button
              isIconOnly
              variant="light"
              onClick={handleClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-neutral-700 rounded-full"
            >
              <XMarkIcon className="w-6 h-6" />
            </Button>
          )} */}
        </ModalHeader>
        <ModalBody>
          {step === 'upload' ? (
            <ImageUploadModal onImageSelect={handleImageSelect} />
          ) : (
            <ImageEditModal
              image={postData.image}
              description={postData.description}
              taggedUsers={postData.taggedUsers}
              onDescriptionChange={(value) => 
                setPostData(prev => ({ ...prev, description: value }))
              }
              onTaggedUsersChange={(users) => 
                setPostData(prev => ({ ...prev, taggedUsers: users }))
              }
              onBack={() => setStep('upload')}
              onSubmit={() => {
                // Handle post submission
                console.log('Post data:', postData)
                handleClose()
              }}
            />
          )}
        </ModalBody>
      </ModalContent>
    </Modal>
  )
}

export default CreatePostModal 