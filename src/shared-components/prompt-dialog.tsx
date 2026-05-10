import { useCallback, useEffect } from 'react'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/shared-components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared-components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared-components/ui/form'
import { Input } from '@/shared-components/ui/input'
import i18next from 'i18next'

const defaultSchema = z.object({
  value: z
    .string()
    .min(1, i18next.t('thisFieldIsRequired', 'This field is required')),
})

type PromptFormData = z.infer<typeof defaultSchema>

interface PromptDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: (value: string) => void
  title: string
  description?: string
  label?: string
  placeholder?: string
  defaultValue?: string
  confirmText?: string
  cancelText?: string
  inputType?: React.HTMLInputTypeAttribute
  schema?: typeof defaultSchema
}

export function PromptDialog({
  open,
  onOpenChange,
  onConfirm,
  title,
  description,
  label,
  placeholder,
  defaultValue = '',
  confirmText = i18next.t('confirm', 'Confirm'),
  cancelText = i18next.t('cancel', 'Cancel'),
  inputType = 'text',
  schema = defaultSchema,
}: PromptDialogProps) {
  const form = useForm<PromptFormData>({
    resolver: zodResolver(schema),
    defaultValues: { value: defaultValue },
  })

  useEffect(() => {
    if (open) {
      form.reset({ value: defaultValue })
    }
  }, [open, form, defaultValue])

  const handleSubmit = useCallback(
    (data: PromptFormData) => {
      onConfirm(data.value)
      onOpenChange(false)
    },
    [onConfirm, onOpenChange]
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-[425px]'>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={(e) => {
              e.stopPropagation()
              form.handleSubmit(handleSubmit)(e)
            }}
            className='space-y-4'
          >
            <FormField
              control={form.control}
              name='value'
              render={({ field }) => (
                <FormItem>
                  {label && <FormLabel>{label}</FormLabel>}
                  <FormControl>
                    <Input
                      type={inputType}
                      placeholder={placeholder}
                      autoFocus
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button
                type='button'
                variant='outline'
                onClick={() => onOpenChange(false)}
              >
                {cancelText}
              </Button>
              <Button type='submit'>{confirmText}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
