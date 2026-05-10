import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

interface PageLoaderProps {
  isLoading?: boolean
  className?: string
}

export function PageLoader({ isLoading = true, className }: PageLoaderProps) {
  const { t } = useTranslation()
  const [mounted, setMounted] = useState(isLoading)
  const [fading, setFading] = useState(false)

  const isDark = document.documentElement.classList.contains('dark')
  const bg = isDark ? '#001345' : '#FFFFFF'
  const webm = isDark ? '/loader-dark.webm' : '/loader-light.webm'
  const gif = isDark ? '/loader-dark.gif' : '/loader-light.gif'

  useEffect(() => {
    if (!isLoading) {
      setFading(true)
      const timer = setTimeout(() => setMounted(false), 600)
      return () => clearTimeout(timer)
    }
    return undefined
  }, [isLoading])

  if (!mounted) return null

  return (
    <div
      className={className}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: bg,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.6s ease',
      }}
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          width: 'min(22vw, 22vh)',
          height: 'min(22vw, 22vh)',
          objectFit: 'contain',
        }}
      >
        <source src={webm} type='video/webm' />
        <img
          src={gif}
          alt={t('loading', 'Loading...')}
          style={{
            width: 'min(22vw, 22vh)',
            height: 'min(22vw, 22vh)',
            objectFit: 'contain',
          }}
        />
      </video>
    </div>
  )
}
