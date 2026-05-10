import { useCallback } from 'react'
import { Button } from '@/shared-components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/shared-components/ui/dialog'
import { Download } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface ImageLightboxProps {
  src: string | null
  alt?: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ImageLightbox({
  src,
  alt,
  open,
  onOpenChange,
}: ImageLightboxProps) {
  const { t } = useTranslation()
  const handleDownload = useCallback(() => {
    if (src) window.open(src, '_blank')
  }, [src])

  if (!src) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className='flex max-h-[90vh] w-[95vw] max-w-[1400px] flex-col'
        showCloseButton
      >
        <DialogHeader className='pr-10'>
          <div className='flex items-center gap-4'>
            <Button
              variant='outline'
              size='sm'
              onClick={handleDownload}
              className='shrink-0'
            >
              <Download className='mr-2 h-4 w-4' />
              {t('download', 'Download')}
            </Button>
            <DialogTitle className='truncate'>{alt}</DialogTitle>
          </div>
        </DialogHeader>
        <div className='bg-muted/30 flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-md'>
          <img
            src={src}
            alt={alt ?? ''}
            className='max-h-[70vh] max-w-full object-contain'
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}
