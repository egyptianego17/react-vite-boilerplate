import { useCallback, useState } from 'react'
import { ImageLightbox } from '@/shared-components/image-lightbox'
import { Button } from '@/shared-components/ui/button'
import { cn } from '@/utils'
import { Eye, Upload, X, Image as ImageIcon } from 'lucide-react'
import { useDropzone, type FileRejection } from 'react-dropzone'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import {
  validateImageFile,
  formatFileSize,
  IMAGE_CONSTANTS,
} from '@/utils/image'

export interface ImageDropzoneProps {
  onImageSelect: (file: File) => void
  currentImageUrl?: string
  maxSize?: number
  disabled?: boolean
  error?: string
  onClear?: () => void
  previewClassName?: string
  previewContainerClassName?: string
}

export function ImageDropzone({
  onImageSelect,
  currentImageUrl,
  maxSize = IMAGE_CONSTANTS.MAX_FILE_SIZE,
  disabled = false,
  error,
  onClear,
  previewClassName = 'h-32 w-32 object-cover',
  previewContainerClassName = 'border-input bg-background flex items-center justify-center overflow-hidden rounded-lg border',
}: ImageDropzoneProps) {
  const { t } = useTranslation()
  const [validationError, setValidationError] = useState<string>()
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      setValidationError(undefined)

      if (acceptedFiles.length === 0) {
        return
      }

      const file = acceptedFiles[0]
      const validation = validateImageFile(file)

      if (!validation.valid) {
        setValidationError(validation.error)
        toast.error(validation.error)
        return
      }

      onImageSelect(file)
    },
    [onImageSelect]
  )

  const onDropRejected = useCallback(
    (fileRejections: FileRejection[]) => {
      if (fileRejections.length === 0) return

      const rejection = fileRejections[0]
      const errors = rejection.errors || []

      let errorMessage = t('invalidFile', 'Invalid file')

      if (errors.length > 0) {
        const errorCode = errors[0].code

        if (errorCode === 'file-too-large') {
          errorMessage = t(
            'imageMustBeLessThanVal',
            'Image must be less than {{val}}',
            { val: formatFileSize(maxSize) }
          )
        } else if (errorCode === 'file-invalid-type') {
          errorMessage = t(
            'pleaseUploadPngJpgOrWebpImagesOnly',
            'Please upload PNG, JPG, or WebP images only'
          )
        } else {
          errorMessage = errors[0].message || 'Invalid file'
        }
      }

      setValidationError(errorMessage)
      toast.error(errorMessage)
    },
    [maxSize, t]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    onDropRejected,
    accept: {
      'image/*': IMAGE_CONSTANTS.ACCEPTED_EXTENSIONS,
    },
    maxSize,
    multiple: false,
    disabled,
  })

  const displayError = error || validationError

  return (
    <div className='space-y-2'>
      {currentImageUrl ? (
        <div className='relative'>
          <div className={previewContainerClassName}>
            <img
              src={currentImageUrl}
              alt={t('preview', 'Preview')}
              className={previewClassName}
            />
          </div>
          <Button
            type='button'
            variant='ghost'
            size='sm'
            className='absolute top-2 left-2'
            onClick={() => setLightboxOpen(true)}
          >
            <Eye className='size-4' />
          </Button>
          {onClear && !disabled && (
            <Button
              type='button'
              variant='ghost'
              size='sm'
              className='absolute top-2 right-2'
              onClick={onClear}
            >
              <X className='size-4' />
            </Button>
          )}
          <ImageLightbox
            src={currentImageUrl}
            open={lightboxOpen}
            onOpenChange={setLightboxOpen}
          />
        </div>
      ) : (
        <div
          {...getRootProps()}
          className={cn(
            'border-input bg-background flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-colors',
            isDragActive && 'border-primary bg-accent',
            disabled && 'cursor-not-allowed opacity-50',
            displayError && 'border-destructive'
          )}
        >
          <input {...getInputProps()} />
          <div className='flex flex-col items-center justify-center gap-2 text-center'>
            {isDragActive ? (
              <>
                <Upload className='text-primary size-8' />
                <p className='text-sm font-medium'>
                  {t('dropImageHere', 'Drop image here')}
                </p>
              </>
            ) : (
              <>
                <ImageIcon className='text-muted-foreground size-8' />
                <div className='space-y-1'>
                  <p className='text-sm font-medium'>
                    {t(
                      'dragAndDropOrClickToUpload',
                      'Drag and drop or click to upload'
                    )}
                  </p>
                  <p className='text-muted-foreground text-xs'>
                    {t('pngJpgWebpMax', 'PNG, JPG, WebP (max')}{' '}
                    {formatFileSize(maxSize)})
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {displayError && (
        <p className='text-destructive text-sm'>{displayError}</p>
      )}
    </div>
  )
}
