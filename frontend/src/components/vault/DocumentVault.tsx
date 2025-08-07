import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { HiUpload, HiDownload, HiDocument, HiTrash, HiEye, HiLockClosed, HiShieldCheck } from 'react-icons/hi'
import { FadeIn, SlideIn, GlowCard, BorderBeam, Shimmer } from '@/components/magicui/animated-components'
import { format } from 'date-fns'
import { cn } from '@/lib/utils'

interface Document {
  id: string
  filename: string
  file_url: string
  file_size: number
  mime_type: string
  is_encrypted: boolean
  uploaded_at: string
}

export function DocumentVault() {
  const { user } = useAuth()
  const [documents, setDocuments] = useState<Document[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (user) {
      loadDocuments()
    }
  }, [user])

  const loadDocuments = async () => {
    if (!user) return

    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('documents')
        .select('*')
        .eq('user_id', user.id)
        .order('uploaded_at', { ascending: false })

      if (error) {
        setMessage('Failed to load documents')
        return
      }

      setDocuments(data || [])
    } catch (error) {
      console.error('Error loading documents:', error)
      setMessage('Failed to load documents')
    } finally {
      setLoading(false)
    }
  }

  const uploadDocument = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file || !user) return

    setUploading(true)
    setMessage('')

    try {
      // Upload to Supabase Storage
      const fileExt = file.name.split('.').pop()
      const fileName = `${user.id}/${Date.now()}.${fileExt}`
      
      const { error: uploadError } = await supabase.storage
        .from('documents')
        .upload(fileName, file)

      if (uploadError) {
        setMessage('Failed to upload file')
        return
      }

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('documents')
        .getPublicUrl(fileName)

      // Save document record
      const { error: insertError } = await supabase
        .from('documents')
        .insert({
          user_id: user.id,
          filename: file.name,
          file_url: publicUrl,
          file_size: file.size,
          mime_type: file.type,
          is_encrypted: false, // For demo purposes, implement encryption later
        })

      if (insertError) {
        setMessage('Failed to save document record')
        return
      }

      setMessage('Document uploaded successfully!')
      await loadDocuments()
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      console.error('Error uploading document:', error)
      setMessage('Failed to upload document')
    } finally {
      setUploading(false)
    }
  }

  const deleteDocument = async (documentId: string, fileName: string) => {
    if (!user || !confirm('Are you sure you want to delete this document?')) return

    try {
      // Delete from storage
      await supabase.storage
        .from('documents')
        .remove([fileName])

      // Delete record
      const { error: deleteError } = await supabase
        .from('documents')
        .delete()
        .eq('id', documentId)
        .eq('user_id', user.id)

      if (deleteError) {
        setMessage('Failed to delete document')
        return
      }

      setMessage('Document deleted successfully')
      await loadDocuments()
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      console.error('Error deleting document:', error)
      setMessage('Failed to delete document')
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getFileIcon = (mimeType: string) => {
    if (mimeType.startsWith('image/')) return '🖼️'
    if (mimeType.includes('pdf')) return '📄'
    if (mimeType.includes('word')) return '📝'
    if (mimeType.includes('excel') || mimeType.includes('spreadsheet')) return '📊'
    return '📁'
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading documents...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-card rounded-lg border p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Document Vault</h2>
            <p className="text-muted-foreground mt-1">
              Securely store important documents for your loved ones
            </p>
          </div>
          <div className="relative">
            <input
              type="file"
              onChange={uploadDocument}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              disabled={uploading}
            />
            <Button disabled={uploading} className="bg-primary text-primary-foreground">
              <HiUpload className="h-4 w-4 mr-2" />
              {uploading ? 'Uploading...' : 'Upload Document'}
            </Button>
          </div>
        </div>

        {message && (
          <div className={cn(
            "p-3 rounded-md text-sm mb-6",
            message.includes('success') 
              ? "bg-primary/10 text-primary border border-primary/20"
              : "bg-destructive/10 text-destructive border border-destructive/20"
          )}>
            {message}
          </div>
        )}

        {documents.length === 0 ? (
          <FadeIn>
            <div className="text-center py-12">
              <HiDocument className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No documents uploaded</h3>
              <p className="text-muted-foreground mb-6">
                Upload important documents to share with your emergency contacts
              </p>
              <div className="relative inline-block">
                <input
                  type="file"
                  onChange={uploadDocument}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  disabled={uploading}
                />
                <Button disabled={uploading} className="bg-primary text-primary-foreground">
                  <HiUpload className="h-4 w-4 mr-2" />
                  Upload Your First Document
                </Button>
              </div>
            </div>
          </FadeIn>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {documents.map((doc, index) => (
              <FadeIn key={doc.id} delay={0.1 * index}>
                <div className="bg-muted/50 rounded-lg border p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">
                        {getFileIcon(doc.mime_type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-foreground truncate">
                          {doc.filename}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {formatFileSize(doc.file_size)}
                        </p>
                      </div>
                    </div>
                    {doc.is_encrypted && (
                      <HiLockClosed className="h-4 w-4 text-primary" />
                    )}
                  </div>
                  
                  <div className="text-xs text-muted-foreground mb-4">
                    Uploaded {format(new Date(doc.uploaded_at), 'MMM d, yyyy')}
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(doc.file_url, '_blank')}
                    >
                      <HiEye className="h-3 w-3 mr-1" />
                      View
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const link = document.createElement('a')
                        link.href = doc.file_url
                        link.download = doc.filename
                        link.click()
                      }}
                    >
                      <HiDownload className="h-3 w-3 mr-1" />
                      Download
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteDocument(doc.id, doc.file_url.split('/').pop() || '')}
                      className="text-destructive hover:text-destructive"
                    >
                      <HiTrash className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
