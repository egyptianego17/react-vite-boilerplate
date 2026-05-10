import { useCallback, useEffect, useRef, useState } from 'react'
import { Button } from '@/shared-components/ui/button'
import { Input } from '@/shared-components/ui/input'
import { cn } from '@/utils'
import i18next from 'i18next'
import { Check, Pencil, X } from 'lucide-react'

export interface InlineTextEditProps {
  value: string
  onSave: (value: string) => void
  placeholder?: string
  className?: string
  inputClassName?: string
  disabled?: boolean
  required?: boolean
  as?: 'h1' | 'h2' | 'h3' | 'span' | 'p'
}

export function InlineTextEdit({
  value,
  onSave,
  placeholder = i18next.t('clickToEdit', 'Click to edit...'),
  className,
  inputClassName,
  disabled = false,
  required = false,
  as: Component = 'span',
}: InlineTextEditProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(value)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setEditValue(value)
  }, [value])

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  const handleSave = useCallback(() => {
    const trimmedValue = editValue.trim()
    if (required && !trimmedValue) {
      setEditValue(value)
      setIsEditing(false)
      return
    }
    if (trimmedValue !== value) {
      onSave(trimmedValue)
    }
    setIsEditing(false)
  }, [editValue, value, onSave, required])

  const handleCancel = useCallback(() => {
    setEditValue(value)
    setIsEditing(false)
  }, [value])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        handleSave()
      } else if (e.key === 'Escape') {
        e.preventDefault()
        handleCancel()
      }
    },
    [handleSave, handleCancel]
  )

  if (disabled) {
    return (
      <Component className={cn('text-foreground', className)}>
        {value || <span className='text-muted-foreground'>{placeholder}</span>}
      </Component>
    )
  }

  if (isEditing) {
    return (
      <div className='flex items-center gap-1'>
        <Input
          ref={inputRef}
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleSave}
          className={cn('h-auto py-1', inputClassName)}
          placeholder={placeholder}
        />
        <Button
          type='button'
          variant='ghost'
          size='icon'
          className='h-7 w-7 shrink-0'
          onMouseDown={(e) => e.preventDefault()}
          onClick={handleSave}
        >
          <Check className='h-4 w-4' />
        </Button>
        <Button
          type='button'
          variant='ghost'
          size='icon'
          className='h-7 w-7 shrink-0'
          onMouseDown={(e) => e.preventDefault()}
          onClick={handleCancel}
        >
          <X className='h-4 w-4' />
        </Button>
      </div>
    )
  }

  return (
    <Component
      className={cn(
        'group/edit hover:bg-muted active:bg-muted -mx-1 inline-flex cursor-pointer items-center gap-1 rounded px-1 transition-colors',
        className
      )}
      onClick={() => setIsEditing(true)}
    >
      {value || <span className='text-muted-foreground'>{placeholder}</span>}
      <Pencil className='text-muted-foreground h-3 w-3 opacity-50 transition-opacity sm:opacity-0 sm:group-hover/edit:opacity-100' />
    </Component>
  )
}
