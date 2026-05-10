import { cn } from '@/utils'

interface RichTextViewerProps {
  content: string
  className?: string
}

export function RichTextViewer({ content, className }: RichTextViewerProps) {
  if (!content) {
    return null
  }

  return (
    <div
      className={cn(
        'prose prose-sm dark:prose-invert max-w-none',
        '[&_h1]:mt-3 [&_h1]:mb-1 [&_h2]:mt-3 [&_h2]:mb-1 [&_h3]:mt-2 [&_h3]:mb-1 [&_p]:my-1',
        '[&_blockquote]:my-2 [&_ol]:my-1 [&_pre]:my-2 [&_ul]:my-1',
        '[&_img]:max-w-full [&_img]:rounded',
        className
      )}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  )
}
