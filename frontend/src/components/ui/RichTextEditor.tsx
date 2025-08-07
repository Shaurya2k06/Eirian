import { useCallback, useEffect, useState } from 'react'
import ReactQuill from 'react-quill'
import 'quill/dist/quill.snow.css'
import { cn } from '@/lib/utils'

interface RichTextEditorProps {
  value: string
  onChange: (content: string) => void
  placeholder?: string
  className?: string
  readOnly?: boolean
}

const modules = {
  toolbar: [
    [{ 'header': [1, 2, 3, false] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ 'list': 'ordered'}, { 'list': 'bullet' }],
    [{ 'indent': '-1'}, { 'indent': '+1' }],
    [{ 'align': [] }],
    ['link'],
    ['clean']
  ],
}

const formats = [
  'header',
  'bold', 'italic', 'underline', 'strike',
  'list', 'bullet', 'indent',
  'align',
  'link'
]

export function RichTextEditor({ 
  value, 
  onChange, 
  placeholder = 'Write your will content here...', 
  className,
  readOnly = false 
}: RichTextEditorProps) {
  const [editorHtml, setEditorHtml] = useState(value)

  useEffect(() => {
    setEditorHtml(value)
  }, [value])

  const handleChange = useCallback((content: string) => {
    setEditorHtml(content)
    onChange(content)
  }, [onChange])

  return (
    <div className={cn("rich-text-editor [&_.ql-container]:min-h-[200px] [&_.ql-editor]:min-h-[200px] [&_.ql-toolbar]:border-border [&_.ql-container]:border-border [&_.ql-editor.ql-blank::before]:text-muted-foreground", className)}>
      <ReactQuill
        theme="snow"
        value={editorHtml}
        onChange={handleChange}
        placeholder={placeholder}
        modules={readOnly ? { toolbar: false } : modules}
        formats={formats}
        readOnly={readOnly}
      />
    </div>
  )
}
