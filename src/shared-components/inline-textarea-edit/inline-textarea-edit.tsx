import { useCallback, useEffect, useRef, useState } from 'react'
import { Button } from '@/shared-components/ui/button'
import { Textarea } from '@/shared-components/ui/textarea'
import { cn } from '@/utils'
import i18next from 'i18next'
import { Check, Pencil, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export interface InlineTextareaEditProps {
  value: string
  onSave: (value: string) => void
  placeholder?: string
  className?: string
  textareaClassName?: string
  disabled?: boolean
  minRows?: number
  maxRows?: number
}

export function InlineTextareaEdit({
  value,
  onSave,
  placeholder = i18next.t('addADescription', 'Add a description...'),
  className,
  textareaClassName,
  disabled = false,
  minRows = 3,
  maxRows = 10,
}: InlineTextareaEditProps) {
  const { t } = useTranslation()
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(value)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    setEditValue(value)
  }, [value])

  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus()
      textareaRef.current.setSelectionRange(
        textareaRef.current.value.length,
        textareaRef.current.value.length
      )
    }
  }, [isEditing])

  const handleSave = useCallback(() => {
    const trimmedValue = editValue.trim()
    if (trimmedValue !== value) {
      onSave(trimmedValue)
    }
    setIsEditing(false)
  }, [editValue, value, onSave])

  const handleCancel = useCallback(() => {
    setEditValue(value)
    setIsEditing(false)
  }, [value])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        handleCancel()
      }
      // Ctrl/Cmd + Enter to save
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        handleSave()
      }
    },
    [handleSave, handleCancel]
  )

  if (disabled) {
    return (
      <div className={cn('text-sm', className)}>
        {value ? (
          <p className='whitespace-pre-wrap'>{value}</p>
        ) : (
          <p className='text-muted-foreground italic'>{placeholder}</p>
        )}
      </div>
    )
  }

  if (isEditing) {
    return (
      <div className='space-y-2'>
        <Textarea
          ref={textareaRef}
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className={cn('resize-y', textareaClassName)}
          placeholder={placeholder}
          rows={minRows}
          style={{ maxHeight: `${maxRows * 1.5}rem` }}
        />
        <div className='flex items-center gap-2'>
          <Button type='button' size='sm' onClick={handleSave}>
            <Check className='mr-1 h-4 w-4' />
            {t('save', 'Save')}
          </Button>
          <Button
            type='button'
            variant='ghost'
            size='sm'
            onClick={handleCancel}
          >
            <X className='mr-1 h-4 w-4' />
            {t('cancel', 'Cancel')}
          </Button>
          <span className='text-muted-foreground text-xs'>
            {t(
              'pressCtrlenterToSaveEscToCancel',
              'Press Ctrl+Enter to save, Esc to cancel'
            )}
          </span>
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'group/edit hover:bg-muted active:bg-muted -m-2 cursor-pointer rounded p-2 transition-colors',
        className
      )}
      onClick={() => setIsEditing(true)}
    >
      {value ? (
        <p className='text-sm whitespace-pre-wrap'>{value}</p>
      ) : (
        <p className='text-muted-foreground text-sm italic'>{placeholder}</p>
      )}
      <div className='text-muted-foreground mt-1 flex items-center gap-1 text-xs opacity-50 transition-opacity sm:opacity-0 sm:group-hover/edit:opacity-100'>
        <Pencil className='h-3 w-3' />
        <span>{t('tapToEdit', 'Tap to edit')}</span>
      </div>
    </div>
  )
}
