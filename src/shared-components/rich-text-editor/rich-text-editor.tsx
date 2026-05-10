import { useCallback, useEffect } from 'react'
import { cn } from '@/utils'
import ImageExtension from '@tiptap/extension-image'
import LinkExtension from '@tiptap/extension-link'
import Placeholder from '@tiptap/extension-placeholder'
import UnderlineExtension from '@tiptap/extension-underline'
import { EditorContent, useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { RichTextToolbar } from './rich-text-toolbar'

interface RichTextEditorProps {
  value: string
  onChange: (html: string) => void
  placeholder?: string
  onImageUpload?: (file: File) => Promise<string>
  className?: string
  disabled?: boolean
}

export function RichTextEditor({
  value,
  onChange,
  placeholder,
  onImageUpload,
  className,
  disabled,
}: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      UnderlineExtension,
      ImageExtension.configure({
        HTMLAttributes: {
          class: 'max-w-full rounded',
        },
      }),
      LinkExtension.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-primary underline cursor-pointer',
        },
      }),
      Placeholder.configure({
        placeholder,
      }),
    ],
    content: value,
    editable: !disabled,
    onUpdate: ({ editor: e }) => {
      const html = e.getHTML()
      onChange(html === '<p></p>' ? '' : html)
    },
    editorProps: {
      attributes: {
        class: cn(
          'prose prose-sm dark:prose-invert max-w-none p-3 min-h-[120px] focus:outline-none',
          '[&_p]:my-1 [&_h1]:mt-3 [&_h1]:mb-1 [&_h2]:mt-3 [&_h2]:mb-1 [&_h3]:mt-2 [&_h3]:mb-1',
          '[&_ul]:my-1 [&_ol]:my-1 [&_blockquote]:my-2 [&_pre]:my-2',
          '[&_.is-editor-empty:first-child::before]:text-muted-foreground [&_.is-editor-empty:first-child::before]:content-[attr(data-placeholder)] [&_.is-editor-empty:first-child::before]:float-left [&_.is-editor-empty:first-child::before]:pointer-events-none [&_.is-editor-empty:first-child::before]:h-0'
        ),
      },
      handleDrop: (view, event, _slice, moved) => {
        if (moved || !onImageUpload) {
          return false
        }

        const files = event.dataTransfer?.files

        if (!files || !files.length) {
          return false
        }

        const file = files[0]

        if (!file.type.startsWith('image/')) {
          return false
        }

        event.preventDefault()

        void onImageUpload(file).then((url) => {
          const { schema } = view.state
          const node = schema.nodes.image.create({ src: url })
          const pos = view.posAtCoords({
            left: event.clientX,
            top: event.clientY,
          })

          if (pos) {
            const transaction = view.state.tr.insert(pos.pos, node)
            view.dispatch(transaction)
          }
        })

        return true
      },
      handlePaste: (_view, event) => {
        if (!onImageUpload) {
          return false
        }

        const items = event.clipboardData?.items

        if (!items) {
          return false
        }

        for (const item of items) {
          if (item.type.startsWith('image/')) {
            event.preventDefault()
            const file = item.getAsFile()

            if (file) {
              void onImageUpload(file).then((url) => {
                editor?.chain().focus().setImage({ src: url }).run()
              })
            }

            return true
          }
        }

        return false
      },
    },
  })

  const syncContent = useCallback(() => {
    if (!editor) {
      return
    }

    const currentHtml = editor.getHTML()
    const normalizedCurrent = currentHtml === '<p></p>' ? '' : currentHtml

    if (normalizedCurrent !== value) {
      editor.commands.setContent(value || '', { emitUpdate: false })
    }
  }, [editor, value])

  useEffect(() => {
    syncContent()
  }, [syncContent])

  if (!editor) {
    return null
  }

  return (
    <div
      className={cn(
        'border-input bg-background rounded-md border',
        disabled && 'opacity-50',
        className
      )}
    >
      {!disabled && (
        <RichTextToolbar editor={editor} onImageUpload={onImageUpload} />
      )}
      <EditorContent editor={editor} />
    </div>
  )
}
