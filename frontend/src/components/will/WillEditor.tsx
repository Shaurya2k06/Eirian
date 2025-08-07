import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { SaveIcon, LockIcon, UnlockIcon, DeleteIcon } from '@/components/ui/Icons'
import { RichTextEditor } from '@/components/ui/RichTextEditor'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import { encryption } from '@/lib/encryption'
import { cn } from '@/lib/utils'

const willSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  content: z.string().min(10, 'Content must be at least 10 characters'),
  isEncrypted: z.boolean(),
})

type WillFormData = z.infer<typeof willSchema>

interface Will {
  id: string
  title: string
  content: string
  is_encrypted: boolean
  created_at: string
  updated_at: string
}

interface WillEditorProps {
  willId?: string
  onSave?: (will: Will) => void
  className?: string
}

export function WillEditor({ willId, onSave, className }: WillEditorProps) {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [currentWill, setCurrentWill] = useState<Will | null>(null)

  const form = useForm<WillFormData>({
    resolver: zodResolver(willSchema),
    defaultValues: {
      title: '',
      content: '',
      isEncrypted: true,
    },
  })

  const { register, handleSubmit, formState: { errors }, watch, setValue, reset } = form

  const content = watch('content', '')
  const isEncrypted = watch('isEncrypted', true)

  // Load existing will if willId is provided
  useEffect(() => {
    if (willId && user) {
      loadWill(willId)
    }
  }, [willId, user])

  const loadWill = async (id: string) => {
    if (!user) return

    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('wills')
        .select('*')
        .eq('id', id)
        .eq('user_id', user.id)
        .single()

      if (error) {
        setMessage('Failed to load will')
        return
      }

      if (data) {
        const will: Will = data
        let content = will.content

        // Decrypt content if encrypted
        if (will.is_encrypted) {
          try {
            content = encryption.decrypt(will.content)
          } catch (error) {
            console.error('Failed to decrypt will content:', error)
            setMessage('Failed to decrypt will content. Please check your encryption key.')
            return
          }
        }

        setCurrentWill(will)
        reset({
          title: will.title,
          content,
          isEncrypted: will.is_encrypted,
        })
      }
    } catch (error) {
      console.error('Error loading will:', error)
      setMessage('Failed to load will')
    } finally {
      setLoading(false)
    }
  }

  const onSubmit = async (data: WillFormData) => {
    if (!user) return

    setSaving(true)
    setMessage('')

    try {
      let contentToSave = data.content

      // Encrypt content if encryption is enabled
      if (data.isEncrypted) {
        try {
          contentToSave = encryption.encrypt(data.content)
        } catch (error) {
          console.error('Encryption failed:', error)
          setMessage('Failed to encrypt content')
          setSaving(false)
          return
        }
      }

      const willData = {
        title: data.title,
        content: contentToSave,
        is_encrypted: data.isEncrypted,
        user_id: user.id,
        updated_at: new Date().toISOString(),
      }

      let result
      if (currentWill) {
        // Update existing will
        result = await supabase
          .from('wills')
          .update(willData)
          .eq('id', currentWill.id)
          .eq('user_id', user.id)
          .select()
          .single()
      } else {
        // Create new will
        result = await supabase
          .from('wills')
          .insert({
            ...willData,
            created_at: new Date().toISOString(),
          })
          .select()
          .single()
      }

      if (result.error) {
        setMessage('Failed to save will')
        return
      }

      if (result.data) {
        const savedWill: Will = result.data
        setCurrentWill(savedWill)
        setMessage('Will saved successfully!')
        
        if (onSave) {
          onSave(savedWill)
        }

        // Clear success message after 3 seconds
        setTimeout(() => setMessage(''), 3000)
      }
    } catch (error) {
      console.error('Error saving will:', error)
      setMessage('Failed to save will')
    } finally {
      setSaving(false)
    }
  }

  const deleteWill = async () => {
    if (!currentWill || !user) return

    if (!confirm('Are you sure you want to delete this will? This action cannot be undone.')) {
      return
    }

    setLoading(true)
    try {
      const { error } = await supabase
        .from('wills')
        .delete()
        .eq('id', currentWill.id)
        .eq('user_id', user.id)

      if (error) {
        setMessage('Failed to delete will')
        return
      }

      setMessage('Will deleted successfully')
      setCurrentWill(null)
      reset()
      
      // Redirect or update parent component
      if (onSave) {
        onSave(currentWill) // Signal that will was deleted
      }
    } catch (error) {
      console.error('Error deleting will:', error)
      setMessage('Failed to delete will')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className={cn("flex items-center justify-center p-8", className)}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading will...</p>
        </div>
      </div>
    )
  }

  return (
    <div className={cn("max-w-4xl mx-auto", className)}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-card rounded-lg border p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-foreground">
              {currentWill ? 'Edit Will' : 'Create New Will'}
            </h2>
            {currentWill && (
              <button
                type="button"
                onClick={deleteWill}
                className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 p-2 rounded-md"
                title="Delete Will"
              >
                <DeleteIcon className="h-5 w-5" />
              </button>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-foreground mb-2">
                Will Title
              </label>
              <input
                {...register('title')}
                type="text"
                id="title"
                className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                placeholder="My Last Will and Testament"
              />
              {errors.title && (
                <p className="text-destructive text-sm mt-1">{errors.title.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="content" className="block text-sm font-medium text-foreground mb-2">
                Will Content
              </label>
              <RichTextEditor
                value={content}
                onChange={(value) => setValue('content', value)}
                placeholder="Write your will content here. Include your wishes, asset distribution, and any special instructions..."
              />
              {errors.content && (
                <p className="text-destructive text-sm mt-1">{errors.content.message}</p>
              )}
            </div>

            <div className="flex items-center space-x-3">
              <input
                {...register('isEncrypted')}
                type="checkbox"
                id="isEncrypted"
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="isEncrypted" className="flex items-center text-sm font-medium text-gray-900 dark:text-white">
                {isEncrypted ? (
                  <LockIcon className="h-4 w-4 mr-2 text-blue-600" />
                ) : (
                  <UnlockIcon className="h-4 w-4 mr-2 text-gray-500" />
                )}
                Encrypt this will for security
              </label>
            </div>

            {message && (
              <div className={cn(
                "p-3 rounded-md text-sm",
                message.includes('success') 
                  ? "bg-primary/10 text-primary border border-primary/20"
                  : "bg-destructive/10 text-destructive border border-destructive/20"
              )}>
                {message}
              </div>
            )}

            <div className="flex justify-end space-x-3">
              <button
                type="submit"
                disabled={saving}
                className="flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium py-2 px-4 rounded-md hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/25"
              >
                <SaveIcon className="h-4 w-4 mr-2" />
                {saving ? 'Saving...' : (currentWill ? 'Update Will' : 'Save Will')}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
