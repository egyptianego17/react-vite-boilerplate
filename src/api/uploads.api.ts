import { httpClient } from '@/config/api/httpClient'

const uploadImage = async (file: File): Promise<{ url: string }> => {
  const formData = new FormData()
  formData.append('image', file)

  const response = await httpClient.post<{ url: string }>(
    '/uploads/image',
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
  )
  return response.data
}

export const uploadsApi = {
  uploadImage,
}
