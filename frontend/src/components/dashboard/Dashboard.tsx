import { useState, useEffect } from 'react'
import { HiDocumentText, HiUsers, HiShieldCheck, HiClock, HiPlus, HiPencil, HiEye } from 'react-icons/hi'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import { cn } from '@/lib/utils'
import { format } from 'date-fns'

interface DashboardStats {
  totalWills: number
  totalContacts: number
  lastActive: string | null
  inactivityDays: number
}

interface Will {
  id: string
  title: string
  content: string
  is_encrypted: boolean
  created_at: string
  updated_at: string
}

interface DashboardProps {
  onNavigate: (view: 'will-editor' | 'emergency-contacts' | 'will-list', data?: any) => void
  className?: string
}

export function Dashboard({ onNavigate, className }: DashboardProps) {
  const { user } = useAuth()
  const [stats, setStats] = useState<DashboardStats>({
    totalWills: 0,
    totalContacts: 0,
    lastActive: null,
    inactivityDays: 0,
  })
  const [recentWills, setRecentWills] = useState<Will[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      loadDashboardData()
    }
  }, [user])

  const loadDashboardData = async () => {
    if (!user) return

    setLoading(true)
    try {
      // Load wills count and recent wills
      const { data: wills, error: willsError } = await supabase
        .from('wills')
        .select('*')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false })
        .limit(3)

      // Load contacts count
      const { data: contacts, error: contactsError } = await supabase
        .from('emergency_contacts')
        .select('id')
        .eq('user_id', user.id)

      // Load inactivity log
      const { data: inactivityLog, error: inactivityError } = await supabase
        .from('inactivity_logs')
        .select('*')
        .eq('user_id', user.id)
        .single()

      if (willsError || contactsError || inactivityError) {
        console.error('Error loading dashboard data:', { willsError, contactsError, inactivityError })
      }

      // Calculate inactivity days
      let inactivityDays = 0
      if (inactivityLog?.last_active) {
        const lastActiveDate = new Date(inactivityLog.last_active)
        const now = new Date()
        const diffTime = Math.abs(now.getTime() - lastActiveDate.getTime())
        inactivityDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      }

      setStats({
        totalWills: wills?.length || 0,
        totalContacts: contacts?.length || 0,
        lastActive: inactivityLog?.last_active || null,
        inactivityDays,
      })

      setRecentWills(wills || [])
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const truncateContent = (content: string, maxLength: number = 100) => {
    // Remove HTML tags for preview
    const textContent = content.replace(/<[^>]*>/g, '')
    return textContent.length > maxLength 
      ? textContent.substring(0, maxLength) + '...'
      : textContent
  }

  if (loading) {
    return (
      <div className={cn("flex items-center justify-center p-8", className)}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className={cn("max-w-6xl mx-auto", className)}>
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Welcome back!</h1>
        <p className="text-muted-foreground mt-2">
          Manage your digital will and emergency contacts securely.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-card rounded-lg border p-6 shadow-sm">
          <div className="flex items-center">
            <div className="p-2 bg-primary/10 rounded-lg">
              <HiDocumentText className="h-6 w-6 text-primary" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-muted-foreground">Total Wills</p>
              <p className="text-2xl font-semibold text-foreground">{stats.totalWills}</p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-lg border p-6 shadow-sm">
          <div className="flex items-center">
            <div className="p-2 bg-primary/10 rounded-lg">
              <HiUsers className="h-6 w-6 text-primary" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-muted-foreground">Emergency Contacts</p>
              <p className="text-2xl font-semibold text-foreground">{stats.totalContacts}</p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-lg border p-6 shadow-sm">
          <div className="flex items-center">
            <div className="p-2 bg-primary/10 rounded-lg">
              <HiShieldCheck className="h-6 w-6 text-primary" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-muted-foreground">Security Status</p>
              <p className="text-2xl font-semibold text-foreground">Protected</p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-lg border p-6 shadow-sm">
          <div className="flex items-center">
            <div className={cn(
              "p-2 rounded-lg",
              stats.inactivityDays > 25 ? "bg-destructive/10" : "bg-primary/10"
            )}>
              <HiClock className={cn(
                "h-6 w-6",
                stats.inactivityDays > 25 ? "text-destructive" : "text-primary"
              )} />
            </div>
            <div className="ml-4">
              <p className="text-sm text-muted-foreground">Days Inactive</p>
              <p className={cn(
                "text-2xl font-semibold",
                stats.inactivityDays > 25 ? "text-destructive" : "text-foreground"
              )}>
                {stats.inactivityDays}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-card rounded-lg border p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <button
              onClick={() => onNavigate('will-editor')}
              className="w-full flex items-center justify-between p-4 bg-primary/5 border border-primary/20 rounded-lg hover:bg-primary/10 transition-colors"
            >
              <div className="flex items-center">
                <HiPlus className="h-5 w-5 text-primary mr-3" />
                <span className="font-medium text-foreground">Create New Will</span>
              </div>
              <span className="text-sm text-muted-foreground">Start writing</span>
            </button>

            <button
              onClick={() => onNavigate('emergency-contacts')}
              className="w-full flex items-center justify-between p-4 bg-secondary/50 border border-border rounded-lg hover:bg-secondary/70 transition-colors"
            >
              <div className="flex items-center">
                <HiUsers className="h-5 w-5 text-foreground mr-3" />
                <span className="font-medium text-foreground">Manage Contacts</span>
              </div>
              <span className="text-sm text-muted-foreground">Add or edit</span>
            </button>

            <button
              onClick={() => onNavigate('will-list')}
              className="w-full flex items-center justify-between p-4 bg-secondary/50 border border-border rounded-lg hover:bg-secondary/70 transition-colors"
            >
              <div className="flex items-center">
                <HiDocumentText className="h-5 w-5 text-foreground mr-3" />
                <span className="font-medium text-foreground">View All Wills</span>
              </div>
              <span className="text-sm text-muted-foreground">Browse library</span>
            </button>
          </div>
        </div>

        <div className="bg-card rounded-lg border p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-foreground">Recent Wills</h2>
            <button
              onClick={() => onNavigate('will-list')}
              className="text-sm text-primary hover:text-primary/80"
            >
              View all
            </button>
          </div>

          {recentWills.length === 0 ? (
            <div className="text-center py-8">
              <HiDocumentText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No wills created yet</p>
              <button
                onClick={() => onNavigate('will-editor')}
                className="text-sm text-primary hover:text-primary/80 mt-2"
              >
                Create your first will
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {recentWills.map((will) => (
                <div
                  key={will.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-foreground truncate">{will.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      {truncateContent(will.content)}
                    </p>
                    <div className="flex items-center space-x-3 mt-2">
                      <span className="text-xs text-muted-foreground">
                        Updated {format(new Date(will.updated_at), 'MMM d, yyyy')}
                      </span>
                      {will.is_encrypted && (
                        <div className="flex items-center text-xs text-primary">
                          <HiShieldCheck className="h-3 w-3 mr-1" />
                          Encrypted
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      onClick={() => onNavigate('will-editor', { willId: will.id, readOnly: true })}
                      className="text-muted-foreground hover:text-foreground p-1"
                      title="View Will"
                    >
                      <HiEye className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onNavigate('will-editor', { willId: will.id })}
                      className="text-muted-foreground hover:text-foreground p-1"
                      title="HiPencil Will"
                    >
                      <HiPencil className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Activity Status */}
      <div className="bg-card rounded-lg border p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-foreground mb-4">Activity Status</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-muted-foreground">
              Last active: {stats.lastActive 
                ? format(new Date(stats.lastActive), 'PPP')
                : 'Never'
              }
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Your account will trigger emergency protocols after 30 days of inactivity
            </p>
          </div>
          <div className="flex items-center">
            <div className={cn(
              "h-3 w-3 rounded-full mr-2",
              stats.inactivityDays > 25 ? "bg-destructive" : 
              stats.inactivityDays > 20 ? "bg-yellow-500" : "bg-primary"
            )} />
            <span className={cn(
              "text-sm font-medium",
              stats.inactivityDays > 25 ? "text-destructive" : 
              stats.inactivityDays > 20 ? "text-yellow-600" : "text-primary"
            )}>
              {stats.inactivityDays > 25 ? 'Warning' : 
               stats.inactivityDays > 20 ? 'Caution' : 'Active'}
            </span>
          </div>
        </div>
        {stats.inactivityDays > 25 && (
          <div className="mt-4 p-3 bg-destructive/10 border border-destructive/20 rounded-md">
            <p className="text-destructive text-sm">
              Your account has been inactive for {stats.inactivityDays} days. 
              Emergency protocols may be triggered soon.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
