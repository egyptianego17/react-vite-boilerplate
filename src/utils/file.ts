export type MimeCategory =
  | 'image'
  | 'pdf'
  | 'video'
  | 'audio'
  | 'document'
  | 'other'

export function getMimeCategory(mimeType?: string | null): MimeCategory {
  if (!mimeType) return 'other'
  if (mimeType.startsWith('image/')) return 'image'
  if (mimeType === 'application/pdf') return 'pdf'
  if (mimeType.startsWith('video/')) return 'video'
  if (mimeType.startsWith('audio/')) return 'audio'
  if (
    mimeType.includes('document') ||
    mimeType.includes('word') ||
    mimeType.includes('sheet')
  )
    return 'document'
  return 'other'
}
