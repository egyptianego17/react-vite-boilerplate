import { useState, useCallback } from 'react'
import { Button } from '@/shared-components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared-components/ui/dialog'
import { Label } from '@/shared-components/ui/label'
import { Slider } from '@/shared-components/ui/slider'
import { Loader2 } from 'lucide-react'
import Cropper, { type Area } from 'react-easy-crop'
import { useTranslation } from 'react-i18next'
import { getCroppedImg, blobToFile } from '@/utils/image'

export interface ImageCropDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  imageSrc: string
  onCropComplete: (croppedFile: File) => void
  aspect?: number
  onCancel?: () => void
}

export function ImageCropDialog({
  open,
  onOpenChange,
  imageSrc,
  onCropComplete,
  aspect = 1,
  onCancel,
}: ImageCropDialogProps) {
  const { t } = useTranslation()
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const onCropChange = useCallback((crop: { x: number; y: number }) => {
    setCrop(crop)
  }, [])

  const onZoomChange = useCallback((zoom: number) => {
    setZoom(zoom)
  }, [])

  const onCropCompleteCallback = useCallback(
    (_croppedArea: Area, croppedAreaPixels: Area) => {
      setCroppedAreaPixels(croppedAreaPixels)
    },
    []
  )

  const handleCropConfirm = async () => {
    if (!croppedAreaPixels) {
      return
    }

    setIsProcessing(true)

    try {
      const croppedBlob = await getCroppedImg(imageSrc, croppedAreaPixels)
      const croppedFile = blobToFile(croppedBlob, `logo-${Date.now()}.jpg`)
      onCropComplete(croppedFile)
      onOpenChange(false)
    } catch {
      // Error cropping image
    } finally {
      setIsProcessing(false)
    }
  }

  const handleCancel = () => {
    onCancel?.()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-[600px]'>
        <DialogHeader>
          <DialogTitle>{t('cropImage', 'Crop Image')}</DialogTitle>
          <DialogDescription>
            {t(
              'adjustTheImageToFitASquareUseTheSliderToZoom',
              'Adjust the image to fit a square. Use the slider to zoom.'
            )}
          </DialogDescription>
        </DialogHeader>

        <div className='space-y-4'>
          <div className='bg-muted relative h-[400px] w-full'>
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              aspect={aspect}
              onCropChange={onCropChange}
              onZoomChange={onZoomChange}
              onCropComplete={onCropCompleteCallback}
            />
          </div>

          <div className='space-y-2'>
            <Label htmlFor='zoom'>{t('zoom', 'Zoom')}</Label>
            <Slider
              id='zoom'
              min={1}
              max={3}
              step={0.1}
              value={[zoom]}
              onValueChange={(value) => setZoom(value[0])}
              className='w-full'
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            type='button'
            variant='outline'
            onClick={handleCancel}
            disabled={isProcessing}
          >
            {t('cancel', 'Cancel')}
          </Button>
          <Button
            type='button'
            onClick={handleCropConfirm}
            disabled={isProcessing}
          >
            {isProcessing ? (
              <>
                <Loader2 className='mr-2 size-4 animate-spin' />
                {t('processing', 'Processing...')}
              </>
            ) : (
              'Confirm'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
