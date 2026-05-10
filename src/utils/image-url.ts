type ImageVariant = 'thumbnail' | 'small' | 'medium'

export function getImageVariantUrl(
  url: string | null | undefined,
  variant: ImageVariant
): string | undefined {
  if (!url) {
    return undefined
  }

  const match = url.match(/\/original\.[^.]+$/)

  if (!match) {
    return url
  }

  return url.replace(/\/original\.[^.]+$/, `/${variant}.webp`)
}

export function getAvatarThumbnailUrl(
  url: string | null | undefined
): string | undefined {
  return getImageVariantUrl(url, 'thumbnail')
}
