import { APP_CONSTANTS } from '@/config/constants'
import i18next from 'i18next'
import type { Area } from 'react-easy-crop'

export interface ImageValidationResult {
  valid: boolean
  error?: string
}

function createImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.addEventListener('load', () => resolve(image))
    image.addEventListener('error', (error) => reject(error))
    image.setAttribute('crossOrigin', 'anonymous')
    image.src = url
  })
}

export async function getCroppedImg(
  imageSrc: string,
  pixelCrop: Area
): Promise<Blob> {
  const image = await createImage(imageSrc)
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')

  if (!ctx) {
    throw new Error('Failed to get canvas context')
  }

  canvas.width = pixelCrop.width
  canvas.height = pixelCrop.height

  ctx.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    pixelCrop.width,
    pixelCrop.height
  )

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Canvas is empty'))
        return
      }
      resolve(blob)
    }, 'image/jpeg')
  })
}

export function blobToFile(blob: Blob, fileName: string): File {
  return new File([blob], fileName, { type: blob.type })
}

export function validateImageFile(file: File): ImageValidationResult {
  const allowedTypes = APP_CONSTANTS.ALLOWED_IMAGE_TYPES as readonly string[]
  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: i18next.t(
        'pleaseUploadPngJpgOrWebpImagesOnly',
        'Please upload PNG, JPG, or WebP images only'
      ),
    }
  }

  if (file.size > APP_CONSTANTS.MAX_IMAGE_SIZE) {
    return {
      valid: false,
      error: i18next.t(
        'imageMustBeLessThanVal',
        'Image must be less than {{val}}',
        { val: formatFileSize(APP_CONSTANTS.MAX_IMAGE_SIZE) }
      ),
    }
  }

  return { valid: true }
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'

  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return i18next.t('valVal2', '{{val}} {{val2}}', {
    val: parseFloat((bytes / Math.pow(k, i)).toFixed(2)),
    val2: sizes[i],
  })
}

export function getImageDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.addEventListener('load', () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result)
      } else {
        reject(new Error('Failed to read file'))
      }
    })
    reader.addEventListener('error', reject)
    reader.readAsDataURL(file)
  })
}

export const IMAGE_CONSTANTS = {
  MAX_FILE_SIZE: APP_CONSTANTS.MAX_IMAGE_SIZE,
  ACCEPTED_IMAGE_TYPES: APP_CONSTANTS.ALLOWED_IMAGE_TYPES,
  ACCEPTED_EXTENSIONS: APP_CONSTANTS.ALLOWED_IMAGE_EXTENSIONS,
} as const
