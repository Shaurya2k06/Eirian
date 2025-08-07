import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { HiCode as Bold, HiCode as Italic, HiViewList as List } from 'react-icons/hi'
import { cn } from '@/lib/utils'

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

export function RichTextEditor({ 
  value, 
  onChange, 
  placeholder = "Start writing...",
  className 
}: RichTextEditorProps) {
  
  const insertText = (before: string, after: string = '') => {
    const textarea = document.querySelector('textarea') as HTMLTextAreaElement
    if (!textarea) return
    
    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = value.substring(start, end)
    const newText = value.substring(0, start) + before + selectedText + after + value.substring(end)
    
    onChange(newText)
    
    // Restore cursor position
    setTimeout(() => {
      textarea.focus()
      textarea.setSelectionRange(
        start + before.length,
        start + before.length + selectedText.length
      )
    }, 0)
  }

  const formatBold = () => insertText('**', '**')
  const formatItalic = () => insertText('*', '*')
  const formatList = () => {
    const textarea = document.querySelector('textarea') as HTMLTextAreaElement
    if (!textarea) return
    
    const start = textarea.selectionStart
    const lineStart = value.lastIndexOf('\n', start - 1) + 1
    const currentLine = value.substring(lineStart, value.indexOf('\n', start) || value.length)
    
    if (currentLine.startsWith('• ')) {
      const newText = value.replace(currentLine, currentLine.substring(2))
      onChange(newText)
    } else {
      const newText = value.substring(0, lineStart) + '• ' + currentLine + value.substring(lineStart + currentLine.length)
      onChange(newText)
    }
  }

  return (
    <div className={cn("relative", className)}>
      <div className="border border-input rounded-md focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
        {/* Toolbar */}
        <div className="flex items-center gap-1 p-2 border-b border-border bg-muted/50">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={formatBold}
            className="h-8 w-8 p-0"
          >
            <Bold className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={formatItalic}
            className="h-8 w-8 p-0"
          >
            <Italic className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={formatList}
            className="h-8 w-8 p-0"
          >
            <List className="h-4 w-4" />
          </Button>
          <div className="ml-auto text-xs text-muted-foreground">
            {value.length} characters
          </div>
        </div>
        
        {/* Editor */}
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="min-h-[200px] border-0 focus-visible:ring-0 focus-visible:ring-offset-0 resize-none"
        />
      </div>
      
      {/* Help text */}
      <div className="mt-2 text-xs text-muted-foreground">
        Use **bold** for bold text, *italic* for italic text. Click the buttons above for formatting.
      </div>
    </div>
  )
}
