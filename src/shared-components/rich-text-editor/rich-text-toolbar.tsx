import { useMemo, useRef, useState } from 'react'
import { z } from 'zod'
import { PromptDialog } from '@/shared-components/prompt-dialog'
import { Button } from '@/shared-components/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/shared-components/ui/tooltip'
import { cn } from '@/utils'
import type { Editor } from '@tiptap/react'
import {
  Bold,
  Code,
  Heading1,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link,
  List,
  ListOrdered,
  Minus,
  Quote,
  Strikethrough,
  Underline,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface ToolbarButtonProps {
  icon: React.ReactNode
  label: string
  isActive?: boolean
  onClick: () => void
  disabled?: boolean
}

function ToolbarButton({
  icon,
  label,
  isActive,
  onClick,
  disabled,
}: ToolbarButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          type='button'
          variant='ghost'
          size='sm'
          className={cn('h-8 w-8 p-0', isActive && 'bg-accent')}
          onMouseDown={(e) => e.preventDefault()}
          onClick={onClick}
          disabled={disabled}
        >
          {icon}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

interface RichTextToolbarProps {
  editor: Editor
  onImageUpload?: (file: File) => Promise<string>
}

const linkUrlSchema = z.object({
  value: z.string().url('Please enter a valid URL'),
})

export function RichTextToolbar({
  editor,
  onImageUpload,
}: RichTextToolbarProps) {
  const { t } = useTranslation()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [linkDialogOpen, setLinkDialogOpen] = useState(false)

  const currentLinkUrl = useMemo(() => {
    if (!editor.isActive('link')) return ''
    return (editor.getAttributes('link').href as string) ?? ''
  }, [editor.isActive('link')]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]

    if (!file || !onImageUpload) {
      return
    }

    try {
      const url = await onImageUpload(file)
      editor.chain().focus().setImage({ src: url }).run()
    } catch {
      // Upload failed - error handling is done in the hook
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleLinkToggle = () => {
    if (editor.isActive('link')) {
      editor.chain().focus().unsetLink().run()
      return
    }

    setLinkDialogOpen(true)
  }

  return (
    <div className='flex flex-wrap gap-0.5 border-b p-1'>
      <ToolbarButton
        icon={<Bold size={16} />}
        label={t('bold', 'Bold')}
        isActive={editor.isActive('bold')}
        onClick={() => editor.chain().focus().toggleBold().run()}
      />
      <ToolbarButton
        icon={<Italic size={16} />}
        label={t('italic', 'Italic')}
        isActive={editor.isActive('italic')}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      />
      <ToolbarButton
        icon={<Underline size={16} />}
        label={t('underline', 'Underline')}
        isActive={editor.isActive('underline')}
        onClick={() => editor.chain().focus().toggleUnderline().run()}
      />
      <ToolbarButton
        icon={<Strikethrough size={16} />}
        label={t('strikethrough', 'Strikethrough')}
        isActive={editor.isActive('strike')}
        onClick={() => editor.chain().focus().toggleStrike().run()}
      />

      <div className='bg-border mx-1 w-px self-stretch' />

      <ToolbarButton
        icon={<Heading1 size={16} />}
        label={t('heading1', 'Heading 1')}
        isActive={editor.isActive('heading', { level: 1 })}
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
      />
      <ToolbarButton
        icon={<Heading2 size={16} />}
        label={t('heading2', 'Heading 2')}
        isActive={editor.isActive('heading', { level: 2 })}
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
      />
      <ToolbarButton
        icon={<Heading3 size={16} />}
        label={t('heading3', 'Heading 3')}
        isActive={editor.isActive('heading', { level: 3 })}
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
      />

      <div className='bg-border mx-1 w-px self-stretch' />

      <ToolbarButton
        icon={<List size={16} />}
        label={t('bulletList', 'Bullet List')}
        isActive={editor.isActive('bulletList')}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      />
      <ToolbarButton
        icon={<ListOrdered size={16} />}
        label={t('orderedList', 'Ordered List')}
        isActive={editor.isActive('orderedList')}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      />

      <div className='bg-border mx-1 w-px self-stretch' />

      <ToolbarButton
        icon={<Quote size={16} />}
        label={t('blockquote', 'Blockquote')}
        isActive={editor.isActive('blockquote')}
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
      />
      <ToolbarButton
        icon={<Code size={16} />}
        label={t('codeBlock', 'Code Block')}
        isActive={editor.isActive('codeBlock')}
        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
      />
      <ToolbarButton
        icon={<Link size={16} />}
        label={t('link', 'Link')}
        isActive={editor.isActive('link')}
        onClick={handleLinkToggle}
      />
      <ToolbarButton
        icon={<Minus size={16} />}
        label={t('horizontalRule', 'Horizontal Rule')}
        onClick={() => editor.chain().focus().setHorizontalRule().run()}
      />

      {onImageUpload && (
        <>
          <div className='bg-border mx-1 w-px self-stretch' />
          <ToolbarButton
            icon={<ImagePlus size={16} />}
            label={t('insertImage', 'Insert Image')}
            onClick={() => fileInputRef.current?.click()}
          />
          <input
            ref={fileInputRef}
            type='file'
            accept='image/png,image/jpeg,image/webp'
            className='hidden'
            onChange={handleImageSelect}
          />
        </>
      )}

      <PromptDialog
        open={linkDialogOpen}
        onOpenChange={setLinkDialogOpen}
        title={t('insertLink', 'Insert Link')}
        description={t('enterTheUrlForTheLink', 'Enter the URL for the link.')}
        label={t('url', 'URL')}
        placeholder={t('urlPlaceholder', 'https://example.com')}
        defaultValue={currentLinkUrl}
        confirmText={t('insert', 'Insert')}
        schema={linkUrlSchema}
        onConfirm={(url) => editor.chain().focus().setLink({ href: url }).run()}
      />
    </div>
  )
}
