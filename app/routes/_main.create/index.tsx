import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import CreatePostModal from '../../components/featureCreatePost/organisms/CreatePostModal'

export default function CreateIndex() {
  const navigate = useNavigate()

  const handleClose = () => {
    navigate(-1)
  }

  return <CreatePostModal onClose={handleClose} />
} 