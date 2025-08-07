import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { HiDocumentText, HiEye, HiPencil, HiTrash, HiPlus, HiCalendar } from 'react-icons/hi'
import { FadeIn } from '@/components/magicui/animated-components'
import { format } from 'date-fns'
import { cn } from '@/lib/utils'

interface Will {
  id: string
  title: string
  content: string
  is_encrypted: boolean
  created_at: string
  updated_at: string
}

interface WillListProps {
  onEditWill: (willId: string) => void
}

export function WillList({ onEditWill }: WillListProps) {
  const { user } = useAuth()
  const [wills, setWills] = useState<Will[]>([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (user) {
      loadWills()
    }
  }, [user])

  const loadWills = async () => {
    if (!user) return

    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('wills')
        .select('*')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false })

      if (error) {
        setMessage('Failed to load wills')
        return
      }

      setWills(data || [])
    } catch (error) {
      console.error('Error loading wills:', error)
      setMessage('Failed to load wills')
    } finally {
      setLoading(false)
    }
  }

  const deleteWill = async (willId: string) => {
    if (!user || !confirm('Are you sure you want to delete this will?')) return

    try {
      const { error } = await supabase
        .from('wills')
        .delete()
        .eq('id', willId)
        .eq('user_id', user.id)

      if (error) {
        setMessage('Failed to delete will')
        return
      }

      setMessage('Will deleted successfully')
      await loadWills()
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      console.error('Error deleting will:', error)
      setMessage('Failed to delete will')
    }
  }

  const truncateContent = (content: string, maxLength: number = 150) => {
    const textContent = content.replace(/<[^>]*>/g, '')
    return textContent.length > maxLength 
      ? textContent.substring(0, maxLength) + '...'
      : textContent
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading wills...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-card rounded-lg border p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">My Wills</h2>
            <p className="text-muted-foreground mt-1">
              Manage your digital wills and legacy documents
            </p>
          </div>
          <Button
            onClick={() => onEditWill('')}
            className="bg-primary text-primary-foreground"
          >
            <HiPlus className="h-4 w-4 mr-2" />
            Create New Will
          </Button>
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

        {wills.length === 0 ? (
          <FadeIn>
            <div className="text-center py-12">
              <HiDocumentText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No wills created yet</h3>
              <p className="text-muted-foreground mb-6">
                Start building your digital legacy by creating your first will
              </p>
              <Button
                onClick={() => onEditWill('')}
                className="bg-primary text-primary-foreground"
              >
                <HiPlus className="h-4 w-4 mr-2" />
                Create Your First Will
              </Button>
            </div>
          </FadeIn>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {wills.map((will, index) => (
              <FadeIn key={will.id} delay={0.1 * index}>
                <div className="bg-muted/50 rounded-lg border p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-medium text-foreground truncate">
                        {will.title}
                      </h3>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <HiCalendar className="h-3 w-3 mr-1" />
                          {format(new Date(will.updated_at), 'MMM d, yyyy')}
                        </div>
                        {will.is_encrypted && (
                          <div className="flex items-center text-primary">
                            <HiDocumentText className="h-3 w-3 mr-1" />
                            Encrypted
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 ml-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEditWill(will.id)}
                      >
                        <HiEye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEditWill(will.id)}
                      >
                        <HiPencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteWill(will.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <HiTrash className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {truncateContent(will.content)}
                  </p>
                  
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        Created {format(new Date(will.created_at), 'MMM d, yyyy')}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onEditWill(will.id)}
                      >
                        Open
                      </Button>
                    </div>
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
