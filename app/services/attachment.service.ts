import axios from 'axios'
import { getToken } from './auth.service'

const API_BASE_URL = 'http://localhost:8000'
export interface UploadResult {
  attachmentId: string;
  file: File;
}

export const uploadFile = async (
  files: File | File[],
  token: string
): Promise<UploadResult[]> => {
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

    const attachmentId = response.data.attachmentId
    return {
      attachmentId,
      file
    }
  })

  return await Promise.all(uploadPromises)
}

export const getAttachmentUrls = async (ids: string[], token?: string): Promise<Record<string, string>> => {
  const accessToken = token || await getToken();
  const response = await axios.post(
    `${API_BASE_URL}/api/v1/attachments/urls`,
    ids,
    {
      headers: {
        'Content-Type': 'application/json',
        ...(accessToken ? { 'Authorization': `Bearer ${accessToken}` } : {})
      }
    }
  );
  return response.data;
}; 