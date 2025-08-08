import { useState, useEffect } from 'react'
import { HiDocumentText, HiUsers, HiShieldCheck, HiClock, HiPlus, HiPencil, HiEye } from 'react-icons/hi'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import { cn } from '@/lib/utils'
import { format } from 'date-fns'
import { 
  Shimmer, 
  SparkleEffect, 
  WaveEffect, 
  OrbitingElements, 
  MagneticButton, 
  AnimatedCard, 
  Typewriter 
} from '@/components/magicui/animated-components'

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

export function Dashboard({ onNavigate }: { onNavigate: (view: 'will-editor' | 'emergency-contacts' | 'will-list', data?: any) => void }) {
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
      <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-black to-zinc-950 text-foreground overflow-hidden relative" style={{background: '#0a0a0a'}}>
        <div className="absolute inset-0" style={{background: '#0a0a0a'}}>
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
              backgroundSize: '60px 60px'
            }} />
          </div>
        </div>
        
        <div className="flex items-center justify-center min-h-screen relative z-10">
          <div className="text-center">
            <OrbitingElements radius={40} duration={8}>
              <div className="animate-spin rounded-full h-12 w-12 border-2 border-white/20 border-t-white mx-auto mb-6"></div>
            </OrbitingElements>
            <p className="text-white/70 text-lg" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Loading dashboard...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-black to-zinc-950 text-foreground overflow-hidden relative" style={{background: '#0a0a0a'}}>
      {/* Background Effects */}
      <div className="absolute inset-0" style={{background: '#0a0a0a'}}>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }} />
        </div>
        
        {/* Animated orbs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse-subtle"></div>
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-white/3 rounded-full blur-3xl animate-pulse-subtle" style={{animationDelay: '3s'}}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 p-6">
        {/* Welcome Section */}
        <AnimatedCard delay={0.1}>
          <div className="mb-12 text-center">
            <SparkleEffect count={15} />
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 mb-6 backdrop-blur-sm">
              <OrbitingElements radius={30} duration={10}>
                <HiShieldCheck className="h-10 w-10 text-white" />
              </OrbitingElements>
            </div>
            <h1 className="text-6xl md:text-7xl font-extralight mb-8 tracking-wide text-white relative z-10" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
              <Shimmer>
                <span>Welcome </span>
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  <Typewriter 
                    text="Back"
                    delay={1}
                    speed={150}
                  />
                </span>
              </Shimmer>
            </h1>
            <p className="text-white/60 max-w-3xl mx-auto leading-relaxed text-xl" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
              <Typewriter 
                text="Manage your digital will and emergency contacts securely."
                delay={2}
                speed={30}
              />
            </p>
          </div>
        </AnimatedCard>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <AnimatedCard delay={0.2}>
            <div className="p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 relative overflow-hidden">
              <SparkleEffect count={3} />
              <div className="flex items-center relative z-10">
                <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                  <OrbitingElements radius={15} duration={6}>
                    <HiDocumentText className="h-6 w-6 text-white" />
                  </OrbitingElements>
                </div>
                <div className="ml-4">
                  <p className="text-sm text-white/60" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Total Wills</p>
                  <p className="text-3xl font-light text-white" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                    <Shimmer>{stats.totalWills}</Shimmer>
                  </p>
                </div>
              </div>
            </div>
          </AnimatedCard>

          <AnimatedCard delay={0.3}>
            <div className="p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 relative overflow-hidden">
              <SparkleEffect count={3} />
              <div className="flex items-center relative z-10">
                <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                  <OrbitingElements radius={15} duration={8}>
                    <HiUsers className="h-6 w-6 text-white" />
                  </OrbitingElements>
                </div>
                <div className="ml-4">
                  <p className="text-sm text-white/60" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Emergency Contacts</p>
                  <p className="text-3xl font-light text-white" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                    <Shimmer>{stats.totalContacts}</Shimmer>
                  </p>
                </div>
              </div>
            </div>
          </AnimatedCard>

          <AnimatedCard delay={0.4}>
            <div className="p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 relative overflow-hidden">
              <SparkleEffect count={3} />
              <div className="flex items-center relative z-10">
                <div className="p-3 bg-green-500/20 rounded-xl backdrop-blur-sm">
                  <OrbitingElements radius={15} duration={10}>
                    <HiShieldCheck className="h-6 w-6 text-green-400" />
                  </OrbitingElements>
                </div>
                <div className="ml-4">
                  <p className="text-sm text-white/60" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Security Status</p>
                  <p className="text-lg font-light text-green-400" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                    <Shimmer>Protected</Shimmer>
                  </p>
                </div>
              </div>
            </div>
          </AnimatedCard>

          <AnimatedCard delay={0.5}>
            <div className="p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 relative overflow-hidden">
              <SparkleEffect count={3} />
              <div className="flex items-center relative z-10">
                <div className={cn(
                  "p-3 rounded-xl backdrop-blur-sm",
                  stats.inactivityDays > 25 ? "bg-red-500/20" : "bg-blue-500/20"
                )}>
                  <OrbitingElements radius={15} duration={12}>
                    <HiClock className={cn(
                      "h-6 w-6",
                      stats.inactivityDays > 25 ? "text-red-400" : "text-blue-400"
                    )} />
                  </OrbitingElements>
                </div>
                <div className="ml-4">
                  <p className="text-sm text-white/60" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Days Inactive</p>
                  <p className={cn(
                    "text-3xl font-light",
                    stats.inactivityDays > 25 ? "text-red-400" : "text-blue-400"
                  )} style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                    <Shimmer>{stats.inactivityDays}</Shimmer>
                  </p>
                </div>
              </div>
            </div>
          </AnimatedCard>
        </div>

        {/* Quick Actions & Recent Wills */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <AnimatedCard delay={0.6}>
            <div className="p-8 bg-white/5 backdrop-blur-lg rounded-2xl relative overflow-hidden">
              <WaveEffect />
              <div className="relative z-10">
                <h2 className="text-3xl font-light text-white mb-8" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                  <Shimmer>Quick Actions</Shimmer>
                </h2>
                <div className="space-y-4">
                  <MagneticButton>
                    <button
                      onClick={() => onNavigate('will-editor')}
                      className="w-full flex items-center justify-between p-6 bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/15 hover:border-white/20 transition-all duration-300"
                    >
                      <div className="flex items-center">
                        <div className="p-2 bg-blue-500/20 rounded-lg mr-4">
                          <HiPlus className="h-5 w-5 text-blue-400" />
                        </div>
                        <span className="font-medium text-white text-lg" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Create New Will</span>
                      </div>
                      <span className="text-sm text-white/60" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Start writing</span>
                    </button>
                  </MagneticButton>

                  <MagneticButton>
                    <button
                      onClick={() => onNavigate('emergency-contacts')}
                      className="w-full flex items-center justify-between p-6 bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/15 hover:border-white/20 transition-all duration-300"
                    >
                      <div className="flex items-center">
                        <div className="p-2 bg-green-500/20 rounded-lg mr-4">
                          <HiUsers className="h-5 w-5 text-green-400" />
                        </div>
                        <span className="font-medium text-white text-lg" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Manage Contacts</span>
                      </div>
                      <span className="text-sm text-white/60" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Add or edit</span>
                    </button>
                  </MagneticButton>

                  <MagneticButton>
                    <button
                      onClick={() => onNavigate('will-list')}
                      className="w-full flex items-center justify-between p-6 bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/15 hover:border-white/20 transition-all duration-300"
                    >
                      <div className="flex items-center">
                        <div className="p-2 bg-purple-500/20 rounded-lg mr-4">
                          <HiDocumentText className="h-5 w-5 text-purple-400" />
                        </div>
                        <span className="font-medium text-white text-lg" style={{fontFamily: 'Space Grotesk, sans-serif'}}>View All Wills</span>
                      </div>
                      <span className="text-sm text-white/60" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Browse library</span>
                    </button>
                  </MagneticButton>
                </div>
              </div>
            </div>
          </AnimatedCard>

          <AnimatedCard delay={0.7}>
            <div className="p-8 bg-white/5 backdrop-blur-lg rounded-2xl relative overflow-hidden">
              <WaveEffect />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-3xl font-light text-white" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                    <Shimmer>Recent Wills</Shimmer>
                  </h2>
                  <MagneticButton>
                    <button
                      onClick={() => onNavigate('will-list')}
                      className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                      style={{fontFamily: 'Space Grotesk, sans-serif'}}
                    >
                      View all
                    </button>
                  </MagneticButton>
                </div>

                {recentWills.length === 0 ? (
                  <div className="text-center py-12">
                    <OrbitingElements radius={30} duration={10}>
                      <HiDocumentText className="h-12 w-12 text-white/40 mx-auto mb-6" />
                    </OrbitingElements>
                    <p className="text-white/60 text-lg mb-4" style={{fontFamily: 'Space Grotesk, sans-serif'}}>No wills created yet</p>
                    <MagneticButton>
                      <button
                        onClick={() => onNavigate('will-editor')}
                        className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                        style={{fontFamily: 'Space Grotesk, sans-serif'}}
                      >
                        Create your first will
                      </button>
                    </MagneticButton>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {recentWills.map((will, index) => (
                      <AnimatedCard key={will.id} delay={0.1 * index}>
                        <div className="flex items-center justify-between p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-white truncate text-lg mb-2" style={{fontFamily: 'Space Grotesk, sans-serif'}}>{will.title}</h4>
                            <p className="text-sm text-white/60 mb-3" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                              {truncateContent(will.content)}
                            </p>
                            <div className="flex items-center space-x-4">
                              <span className="text-xs text-white/50" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                                Updated {format(new Date(will.updated_at), 'MMM d, yyyy')}
                              </span>
                              {will.is_encrypted && (
                                <span className="inline-flex items-center px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30">
                                  <HiShieldCheck className="h-3 w-3 mr-1" />
                                  Encrypted
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center space-x-3 ml-4">
                            <MagneticButton>
                              <button
                                onClick={() => onNavigate('will-editor', { willId: will.id, readOnly: true })}
                                className="p-3 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300"
                                title="View Will"
                              >
                                <HiEye className="h-4 w-4" />
                              </button>
                            </MagneticButton>
                            <MagneticButton>
                              <button
                                onClick={() => onNavigate('will-editor', { willId: will.id })}
                                className="p-3 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300"
                                title="Edit Will"
                              >
                                <HiPencil className="h-4 w-4" />
                              </button>
                            </MagneticButton>
                          </div>
                        </div>
                      </AnimatedCard>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </AnimatedCard>
        </div>

        {/* Activity Status */}
        <AnimatedCard delay={0.8}>
          <div className="p-8 bg-white/5 backdrop-blur-lg rounded-2xl relative overflow-hidden">
            <WaveEffect />
            <div className="relative z-10">
              <h2 className="text-3xl font-light text-white mb-8" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                <Shimmer>Activity Status</Shimmer>
              </h2>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/70 text-lg mb-2" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                    Last active: {stats.lastActive 
                      ? format(new Date(stats.lastActive), 'PPP')
                      : 'Never'
                    }
                  </p>
                  <p className="text-sm text-white/50" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                    Your account will trigger emergency protocols after 30 days of inactivity
                  </p>
                </div>
                <div className="flex items-center">
                  <div className={cn(
                    "h-4 w-4 rounded-full mr-3 animate-pulse-subtle",
                    stats.inactivityDays > 25 ? "bg-red-400" : 
                    stats.inactivityDays > 20 ? "bg-yellow-400" : "bg-green-400"
                  )} />
                  <span className={cn(
                    "text-lg font-medium",
                    stats.inactivityDays > 25 ? "text-red-400" : 
                    stats.inactivityDays > 20 ? "text-yellow-400" : "text-green-400"
                  )} style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                    {stats.inactivityDays > 25 ? 'Warning' : 
                     stats.inactivityDays > 20 ? 'Caution' : 'Active'}
                  </span>
                </div>
              </div>
              {stats.inactivityDays > 25 && (
                <div className="mt-6 p-4 bg-red-500/20 border border-red-500/30 rounded-xl backdrop-blur-sm">
                  <p className="text-red-400 text-sm" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                    Your account has been inactive for {stats.inactivityDays} days. 
                    Emergency protocols may be triggered soon.
                  </p>
                </div>
              )}
            </div>
          </div>
        </AnimatedCard>
      </div>
    </div>
  )
}
