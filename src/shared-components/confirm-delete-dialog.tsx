import { useState, useMemo, useEffect } from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/shared-components/ui/alert-dialog'
import { Input } from '@/shared-components/ui/input'
import { Label } from '@/shared-components/ui/label'
import { cn } from '@/utils'
import i18next from 'i18next'
import { AlertTriangle } from 'lucide-react'
import { useTranslation } from 'react-i18next'

type ConfirmationMode = 'direct' | 'typeText' | 'typeValue'

interface ConfirmDeleteDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void | Promise<void>
  isDeleting: boolean
  title?: string
  itemName?: string
  description?: React.ReactNode
  warningText?: string
  confirmationMode?: ConfirmationMode
  confirmationText?: string
  confirmationValue?: string
  confirmationPlaceholder?: string
  confirmButtonText?: string
  cancelButtonText?: string
  items?: { name: string }[]
  itemLabel?: string
  maxItemsShown?: number
}

export function ConfirmDeleteDialog({
  open,
  onOpenChange,
  onConfirm,
  isDeleting,
  title,
  itemName,
  description,
  warningText = i18next.t(
    'thisActionCannotBeUndone',
    'This action cannot be undone.'
  ),
  confirmationMode = 'direct',
  confirmationText = 'delete',
  confirmationValue,
  confirmationPlaceholder,
  confirmButtonText,
  cancelButtonText = i18next.t('cancel', 'Cancel'),
  items,
  itemLabel = 'item',
  maxItemsShown = 5,
}: ConfirmDeleteDialogProps) {
  const { t } = useTranslation()
  const [inputValue, setInputValue] = useState('')

  const isBulkDelete = items && items.length > 0
  const pluralLabel =
    isBulkDelete && items.length !== 1
      ? t('itemlabels', '{{itemLabel}}s', { itemLabel })
      : itemLabel

  const dialogTitle = useMemo(() => {
    if (title) return title
    if (isBulkDelete)
      return t(
        'deleteLengthPlurallabel',
        'Delete {{length}} {{pluralLabel}}?',
        { length: items.length, pluralLabel }
      )
    if (itemName)
      return t('deleteItemname', 'Delete "{{itemName}}"?', { itemName })
    return t('confirmDelete', 'Confirm Delete')
  }, [title, isBulkDelete, items?.length, pluralLabel, itemName, t])

  const confirmText = useMemo(() => {
    if (confirmButtonText) return confirmButtonText
    if (isBulkDelete)
      return t(
        'deleteLengthPlurallabel2',
        'Delete {{length}} {{pluralLabel}}',
        { length: items.length, pluralLabel }
      )
    return t('delete', 'Delete')
  }, [confirmButtonText, isBulkDelete, items?.length, pluralLabel, t])

  const isConfirmDisabled = useMemo(() => {
    if (confirmationMode === 'direct') return false
    if (confirmationMode === 'typeText') {
      return inputValue.trim().toLowerCase() !== confirmationText.toLowerCase()
    }
    if (confirmationMode === 'typeValue') {
      return inputValue !== confirmationValue
    }
    return false
  }, [confirmationMode, inputValue, confirmationText, confirmationValue])

  useEffect(() => {
    if (!open) setInputValue('')
  }, [open])

  const handleConfirm = () => {
    if (isConfirmDisabled || isDeleting) return
    onConfirm()
  }

  const displayedItems = isBulkDelete ? items.slice(0, maxItemsShown) : []
  const remainingCount = isBulkDelete ? items.length - maxItemsShown : 0

  const placeholder =
    confirmationPlaceholder ??
    (confirmationMode === 'typeText'
      ? t(
          'typeConfirmationtextToConfirm',
          'Type "{{confirmationText}}" to confirm',
          { confirmationText }
        )
      : confirmationMode === 'typeValue'
        ? t('typeToConfirm', 'Type to confirm')
        : undefined)

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className='text-destructive flex items-center gap-2'>
            <AlertTriangle className='h-5 w-5' />
            {dialogTitle}
          </AlertDialogTitle>
          <AlertDialogDescription asChild>
            <div className='space-y-3'>
              {description ? (
                <div>{description}</div>
              ) : isBulkDelete ? (
                <>
                  <p>
                    {t(
                      'thisWillPermanentlyDeleteTheFollowingPlurallabel',
                      'This will permanently delete the following {{pluralLabel}}.',
                      { pluralLabel }
                    )}{' '}
                    {warningText}
                  </p>
                  <ul className='list-disc space-y-1 pl-4'>
                    {displayedItems.map((item, index) => (
                      <li key={index} className='text-sm'>
                        {item.name}
                      </li>
                    ))}
                    {remainingCount > 0 && (
                      <li className='text-muted-foreground text-sm'>
                        {t(
                          'andRemainingcountMore',
                          '...and {{remainingCount}} more',
                          { remainingCount }
                        )}
                      </li>
                    )}
                  </ul>
                </>
              ) : (
                <p>
                  {itemName
                    ? t(
                        'areYouSureYouWantToDeleteItemname',
                        'Are you sure you want to delete "{{itemName}}"?',
                        { itemName }
                      )
                    : t(
                        'areYouSureYouWantToDeleteThisItem',
                        'Are you sure you want to delete this item?'
                      )}{' '}
                  {warningText}
                </p>
              )}

              {confirmationMode !== 'direct' && (
                <Label className='block'>
                  <span className='text-sm'>
                    {confirmationMode === 'typeText'
                      ? t(
                          'typeConfirmationtextToConfirm2',
                          'Type "{{confirmationText}}" to confirm:',
                          { confirmationText }
                        )
                      : t(
                          'typeTheItemlabelNameToConfirm',
                          'Type the {{itemLabel}} name to confirm:',
                          { itemLabel }
                        )}
                  </span>
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={placeholder}
                    className='mt-1'
                    autoComplete='off'
                  />
                </Label>
              )}
            </div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>
            {cancelButtonText}
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirm}
            disabled={isConfirmDisabled || isDeleting}
            className={cn(
              'bg-destructive text-destructive-foreground hover:bg-destructive/90'
            )}
          >
            {isDeleting ? t('deleting', 'Deleting...') : confirmText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
