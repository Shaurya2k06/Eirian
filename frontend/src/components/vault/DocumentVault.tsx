import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import { HiUpload, HiDownload, HiDocument, HiTrash, HiEye, HiLockClosed,  } from 'react-icons/hi'
import { FadeIn, SlideIn, MagneticButton, SparkleEffect, AnimatedCard, WaveEffect } from '@/components/magicui/animated-components'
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
      <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-black to-zinc-950 text-white overflow-hidden relative" style={{background: '#0a0a0a'}}>
        {/* Background Effects */}
        <div className="absolute inset-0" style={{background: '#0a0a0a'}}>
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
              backgroundSize: '60px 60px'
            }} />
          </div>
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse-subtle"></div>
          <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-white/3 rounded-full blur-3xl animate-pulse-subtle" style={{animationDelay: '3s'}}></div>
        </div>
        
        <div className="flex items-center justify-center min-h-screen relative z-10">
          <div className="text-center">
            <div className="relative">
              <SparkleEffect />
              <div className="animate-spin rounded-full h-12 w-12 bg-gradient-to-r from-white/20 to-white/5 mx-auto mb-4 relative">
                <div className="absolute inset-2 rounded-full bg-black"></div>
              </div>
            </div>
            <p className="text-white/60 font-medium" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Loading your secure vault...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-black to-zinc-950 text-white overflow-hidden relative" style={{background: '#0a0a0a'}}>
      {/* Background Effects */}
      <WaveEffect />
      <div className="absolute inset-0" style={{background: '#0a0a0a'}}>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }} />
        </div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse-subtle"></div>
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-white/3 rounded-full blur-3xl animate-pulse-subtle" style={{animationDelay: '3s'}}></div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-white/4 rounded-full blur-2xl animate-pulse-subtle" style={{animationDelay: '6s'}}></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 p-8">
        <AnimatedCard className="backdrop-blur-xl bg-white/5 rounded-2xl p-8 relative overflow-hidden">
          <SparkleEffect />
          <div className="flex items-center justify-between mb-8">
            <FadeIn delay={0.1}>
              <div>
                <h2 className="text-4xl font-bold text-white mb-2" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                  Document Vault
                </h2>
                <p className="text-white/60 text-lg" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                  Securely store important documents for your loved ones
                </p>
              </div>
            </FadeIn>
              <SlideIn direction="right" delay={0.2}>
                <div className="relative">
                  <input
                    type="file"
                    onChange={uploadDocument}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    disabled={uploading}
                  />
                  <MagneticButton strength={20}>
                    <div className="bg-gradient-to-r from-zinc-800/90 to-zinc-700/90 text-white hover:bg-gradient-to-r hover:from-zinc-700/95 hover:to-zinc-600/95 backdrop-blur-xl hover:scale-105 transition-all duration-500 relative overflow-hidden group shadow-2xl hover:shadow-white/20 font-bold px-6 py-3 rounded-lg cursor-pointer flex items-center">
                      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-blue-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100"></div>
                      <div className="flex items-center relative z-10">
                        <HiUpload className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform duration-300" />
                        <span className="group-hover:tracking-wider transition-all duration-300" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                          {uploading ? 'Uploading...' : 'Upload Document'}
                        </span>
                      </div>
                    </div>
                  </MagneticButton>
                </div>
              </SlideIn>
            </div>

          {message && (
            <FadeIn delay={0.3}>
              <div className={cn(
                "p-4 rounded-lg text-sm mb-6 backdrop-blur-sm relative overflow-hidden",
                message.includes('success') 
                  ? "bg-green-500/10 text-green-400"
                  : "bg-red-500/10 text-red-400"
              )}>
                <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-50"></div>
                <span className="relative z-10 font-medium" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                  {message}
                </span>
              </div>
            </FadeIn>
          )}

          {documents.length === 0 ? (
            <FadeIn delay={0.4}>
              <div className="text-center py-16 relative">
                <SparkleEffect />
                <HiDocument className="h-20 w-20 text-white/30 mx-auto mb-6 relative z-10" />
                <h3 className="text-2xl font-bold text-white mb-3 relative z-10" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                  No documents uploaded
                </h3>
                <p className="text-white/60 mb-8 text-lg relative z-10" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                  Upload important documents to share with your emergency contacts
                </p>
                <div className="relative inline-block">
                  <input
                    type="file"
                    onChange={uploadDocument}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    disabled={uploading}
                  />
                  <MagneticButton strength={25}>
                    <div className="bg-gradient-to-r from-zinc-800/90 to-zinc-700/90 text-white hover:bg-gradient-to-r hover:from-zinc-700/95 hover:to-zinc-600/95 backdrop-blur-xl hover:scale-105 transition-all duration-500 relative overflow-hidden group shadow-2xl hover:shadow-white/20 font-bold px-8 py-4 rounded-lg cursor-pointer">
                      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-blue-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100"></div>
                      <div className="flex items-center relative z-10">
                        <HiUpload className="h-5 w-5 mr-3 group-hover:scale-110 transition-transform duration-300" />
                        <span className="text-lg group-hover:tracking-wider transition-all duration-300" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                          Upload Your First Document
                        </span>
                      </div>
                    </div>
                  </MagneticButton>
                </div>
              </div>
            </FadeIn>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {documents.map((doc, index) => (
                <FadeIn key={doc.id} delay={0.1 * index + 0.5}>
                  <AnimatedCard className="backdrop-blur-sm bg-white/5 rounded-lg p-6 hover:bg-white/10 transition-all duration-500 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    <div className="flex items-start justify-between mb-4 relative z-10">
                      <div className="flex items-center space-x-3">
                        <div className="text-3xl group-hover:scale-110 transition-transform duration-300">
                          {getFileIcon(doc.mime_type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-base font-bold text-white truncate group-hover:text-white/90 transition-colors duration-300" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                            {doc.filename}
                          </h3>
                          <p className="text-sm text-white/50" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                            {formatFileSize(doc.file_size)}
                          </p>
                        </div>
                      </div>
                      {doc.is_encrypted && (
                        <HiLockClosed className="h-5 w-5 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                      )}
                    </div>
                    
                    <div className="text-sm text-white/40 mb-6 relative z-10" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                      Uploaded {format(new Date(doc.uploaded_at), 'MMM d, yyyy')}
                    </div>
                    
                    <div className="flex items-center space-x-2 relative z-10">
                      <MagneticButton strength={10}>
                        <div
                          className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-lg cursor-pointer transition-all duration-300 group/btn font-medium flex items-center"
                          onClick={() => window.open(doc.file_url, '_blank')}
                          style={{fontFamily: 'Space Grotesk, sans-serif'}}
                        >
                          <HiEye className="h-4 w-4 mr-2 group-hover/btn:scale-110 transition-transform duration-200" />
                          View
                        </div>
                      </MagneticButton>
                      <MagneticButton strength={10}>
                        <div
                          className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-lg cursor-pointer transition-all duration-300 group/btn font-medium flex items-center"
                          onClick={() => {
                            const link = document.createElement('a')
                            link.href = doc.file_url
                            link.download = doc.filename
                            link.click()
                          }}
                          style={{fontFamily: 'Space Grotesk, sans-serif'}}
                        >
                          <HiDownload className="h-4 w-4 mr-2 group-hover/btn:scale-110 transition-transform duration-200" />
                          Download
                        </div>
                      </MagneticButton>
                      <MagneticButton strength={10}>
                        <div
                          className="bg-red-500/20 hover:bg-red-500/30 backdrop-blur-sm text-red-400 hover:text-red-300 px-3 py-2 rounded-lg cursor-pointer transition-all duration-300 group/btn flex items-center"
                          onClick={() => deleteDocument(doc.id, doc.file_url.split('/').pop() || '')}
                        >
                          <HiTrash className="h-4 w-4 group-hover/btn:scale-110 transition-transform duration-200" />
                        </div>
                      </MagneticButton>
                    </div>
                  </AnimatedCard>
                </FadeIn>
              ))}
            </div>
          )}
        </AnimatedCard>
      </div>
    </div>
  )
}
