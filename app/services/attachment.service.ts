import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000'

export const uploadFile = async (
  files: File | File[],
  token: string
): Promise<{ attachmentId: string; originalLink: string } | { attachmentId: string; originalLink: string }[]> => {
  const fileArray = Array.isArray(files) ? files : [files]
  
  const uploadPromises = fileArray.map(async (file) => {
    const formData = new FormData()
    formData.append('file', file)

    const response = await axios.post(`${API_BASE_URL}/api/v1/attachments`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${token}`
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