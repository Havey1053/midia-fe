import { PhotoIcon, PlusIcon } from '@heroicons/react/24/outline'
import { useRef, useState } from 'react'
import type { Attachment } from './CreatePostModal'

interface ImageUploadModalProps {
  onFilesSelect: (attachments: Attachment[]) => void
}

const ImageUploadModal = ({ onFilesSelect }: ImageUploadModalProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [attachments, setAttachments] = useState<Attachment[]>([])

  // Upload 1 file, trả về id
  const uploadFile = async (file: File, index: number) => {
    const formData = new FormData()
    formData.append('file', file)
    const res = await fetch('http://localhost:8000/api/v1/upload', {
      method: 'POST',
      body: formData,
    })
    if (res.ok) {
      const data = await res.json()
      setAttachments(prev =>
        prev.map((att, i) =>
          i === index ? { ...att, id: data.id, uploading: false } : att
        )
      )
    } else {
      setAttachments(prev =>
        prev.map((att, i) =>
          i === index ? { ...att, uploading: false } : att
        )
      )
    }
  }

  // Khi chọn file từ input
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    if (files.length > 0) {
      const newAttachments = files.map(file => ({
        file,
        uploading: true,
      }))
      setAttachments(prev => {
        const startIdx = prev.length
        // Upload từng file và cập nhật id khi xong
        newAttachments.forEach((att, i) => {
          uploadFile(att.file, startIdx + i)
        })
        return [...prev, ...newAttachments]
      })
    }
  }

  // Drag & drop
  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault()
  }
  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault()
    const files = Array.from(event.dataTransfer.files || [])
    if (files.length > 0) {
      const newAttachments = files.map(file => ({
        file,
        uploading: true,
      }))
      setAttachments(prev => {
        const startIdx = prev.length
        newAttachments.forEach((att, i) => {
          uploadFile(att.file, startIdx + i)
        })
        return [...prev, ...newAttachments]
      })
    }
  }

  // Khi bấm Next
  const handleNext = () => {
    // Chỉ gửi những ảnh đã upload xong (có id)
    onFilesSelect(attachments.filter(att => att.id) as Attachment[])
  }

  // Khi bấm nút +
  const handleAddMore = () => {
    fileInputRef.current?.click()
  }

  return (
    <div
      className="relative flex flex-col items-center justify-center p-8 min-h-[400px]"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {/* Nút Next */}
      {attachments.length > 0 && (
        <button
          className="absolute top-4 right-6 bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors z-10"
          onClick={handleNext}
          type="button"
          disabled={attachments.some(att => !att.id)}
        >
          Next
        </button>
      )}

      {/* Nếu chưa có ảnh nào */}
      {attachments.length === 0 && (
        <div className="text-center">
          <PhotoIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold mb-2">
            Drag photos and videos here
          </h3>
          <p className="text-gray-500 mb-4">
            You can select multiple files at once
          </p>
          <button
            onClick={handleAddMore}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
            type="button"
          >
            Select from computer
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,video/*"
            multiple
            className="hidden"
            onChange={handleFileSelect}
          />
        </div>
      )}

      {/* Nếu đã có ảnh, hiển thị thumbnail và nút + */}
      {attachments.length > 0 && (
        <div className="flex flex-col items-center w-full">
          <div className="flex gap-4 mb-6">
            {attachments.map((att, idx) => (
              <div key={idx} className="relative w-24 h-24 rounded overflow-hidden border border-gray-200 flex items-center justify-center">
                <img
                  src={URL.createObjectURL(att.file)}
                  alt={`Attachment ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                  <div className="absolute inset-0 bg-white bg-opacity-60 flex items-center justify-center">
                    <span className="text-xs text-gray-500">Uploading...</span>
                  </div>
              </div>
            ))}
            {/* Nút + */}
            <button
              onClick={handleAddMore}
              className="w-24 h-24 flex items-center justify-center border-2 border-dashed border-gray-300 rounded hover:bg-gray-100 transition-colors"
              type="button"
            >
              <PlusIcon className="w-10 h-10 text-gray-400" />
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,video/*"
            multiple
            className="hidden"
            onChange={handleFileSelect}
          />
        </div>
      )}
    </div>
  )
}

export default ImageUploadModal
