import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { 
  HiUsers as Users, 
  HiDocumentText as FileText, 
  HiExclamationCircle as AlertTriangle, 
  HiLightningBolt as Activity,
  HiSearch as Search,
  HiFilter as Filter,
  HiDotsHorizontal as MoreHorizontal,
  HiBan as Ban,
  HiCheckCircle as CheckCircle,
  HiClock as Clock,
  HiShieldCheck as Shield
} from 'react-icons/hi'
import { 
  FadeIn, 
  Shimmer, 
  SparkleEffect, 
  WaveEffect, 
  OrbitingElements, 
  MagneticButton, 
  AnimatedCard, 
  Typewriter 
} from '@/components/magicui/animated-components'
import { format } from 'date-fns'
import { cn } from '@/lib/utils'

interface AdminStats {
  totalUsers: number
  totalWills: number
  activeAlerts: number
  inactiveUsers: number
}

interface UserAccount {
  id: string
  email: string
  created_at: string
  last_sign_in_at?: string
  status: 'active' | 'inactive' | 'suspended'
  will_count: number
  contact_count: number
}

interface SystemAlert {
  id: string
  type: 'inactivity_trigger' | 'suspicious_activity' | 'system_error'
  user_email: string
  message: string
  created_at: string
  status: 'pending' | 'resolved'
}

export function AdminDashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    totalWills: 0,
    activeAlerts: 0,
    inactiveUsers: 0,
  })
  const [users, setUsers] = useState<UserAccount[]>([])
  const [alerts, setAlerts] = useState<SystemAlert[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'alerts'>('overview')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    if (user) {
      loadAdminData()
    }
  }, [user])

  const loadAdminData = async () => {
    if (!user) return

    setLoading(true)
    try {
      // For demo purposes, generate mock admin data
      const mockStats: AdminStats = {
        totalUsers: 1247,
        totalWills: 892,
        activeAlerts: 5,
        inactiveUsers: 23,
      }

      const mockUsers: UserAccount[] = [
        {
          id: '1',
          email: 'john.doe@example.com',
          created_at: new Date(Date.now() - 86400000 * 30).toISOString(),
          last_sign_in_at: new Date(Date.now() - 86400000).toISOString(),
          status: 'active',
          will_count: 2,
          contact_count: 3,
        },
        {
          id: '2',
          email: 'jane.smith@example.com',
          created_at: new Date(Date.now() - 86400000 * 60).toISOString(),
          last_sign_in_at: new Date(Date.now() - 86400000 * 35).toISOString(),
          status: 'inactive',
          will_count: 1,
          contact_count: 2,
        },
        {
          id: '3',
          email: 'suspicious.user@example.com',
          created_at: new Date(Date.now() - 86400000 * 10).toISOString(),
          last_sign_in_at: new Date(Date.now() - 86400000 * 2).toISOString(),
          status: 'suspended',
          will_count: 0,
          contact_count: 0,
        },
      ]

      const mockAlerts: SystemAlert[] = [
        {
          id: '1',
          type: 'inactivity_trigger',
          user_email: 'jane.smith@example.com',
          message: 'User inactive for 35 days - emergency protocol triggered',
          created_at: new Date(Date.now() - 3600000).toISOString(),
          status: 'pending',
        },
        {
          id: '2',
          type: 'suspicious_activity',
          user_email: 'suspicious.user@example.com',
          message: 'Multiple failed login attempts detected',
          created_at: new Date(Date.now() - 7200000).toISOString(),
          status: 'pending',
        },
        {
          id: '3',
          type: 'system_error',
          user_email: 'system@eirian.com',
          message: 'Email delivery service experiencing delays',
          created_at: new Date(Date.now() - 10800000).toISOString(),
          status: 'resolved',
        },
      ]

      setStats(mockStats)
      setUsers(mockUsers)
      setAlerts(mockAlerts)
    } catch (error) {
      console.error('Error loading admin data:', error)
    } finally {
      setLoading(false)
    }
  }

  const suspendUser = async (userId: string) => {
    // Mock suspend user action
    setUsers(prev => prev.map(u => 
      u.id === userId ? { ...u, status: 'suspended' as const } : u
    ))
  }

  const resolveAlert = async (alertId: string) => {
    setAlerts(prev => prev.map(a => 
      a.id === alertId ? { ...a, status: 'resolved' as const } : a
    ))
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'inactivity_trigger':
        return Clock
      case 'suspicious_activity':
        return AlertTriangle
      case 'system_error':
        return Shield
      default:
        return AlertTriangle
    }
  }

  const filteredUsers = users.filter(user =>
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const filteredAlerts = alerts.filter(alert =>
    alert.user_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    alert.message.toLowerCase().includes(searchTerm.toLowerCase())
  )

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
            <p className="text-white/70 text-lg" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Loading admin dashboard...</p>
          </div>
        </div>
      </div>
    )
  }

  // Check if user is admin (in real app, this would be a proper permission check)
  const isAdmin = user?.email?.includes('admin') || false

  if (!isAdmin) {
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
          <AnimatedCard delay={0.1}>
            <div className="p-12 bg-white/5 backdrop-blur-lg rounded-2xl text-center relative overflow-hidden max-w-md mx-auto">
              <SparkleEffect count={8} />
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 mb-6 backdrop-blur-sm">
                  <OrbitingElements radius={30} duration={10}>
                    <Shield className="h-10 w-10 text-white" />
                  </OrbitingElements>
                </div>
                <h2 className="text-3xl font-light text-white mb-4" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                  <Shimmer>Access Denied</Shimmer>
                </h2>
                <p className="text-white/60 text-lg" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                  <Typewriter 
                    text="You don't have permission to access the admin dashboard."
                    delay={1}
                    speed={30}
                  />
                </p>
              </div>
            </div>
          </AnimatedCard>
        </div>
      </div>
    )
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'alerts', label: 'Alerts', icon: AlertTriangle },
  ]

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
        <AnimatedCard delay={0.1}>
          <div className="p-8 bg-white/5 backdrop-blur-lg rounded-2xl relative overflow-hidden">
            <WaveEffect />
            <div className="relative z-10">
              {/* Header */}
              <div className="mb-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm">
                    <OrbitingElements radius={25} duration={8}>
                      <Shield className="h-8 w-8 text-white" />
                    </OrbitingElements>
                  </div>
                  <div>
                    <h2 className="text-4xl font-light text-white" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                      <Shimmer>Admin Dashboard</Shimmer>
                    </h2>
                    <p className="text-white/60 text-lg mt-2" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                      <Typewriter 
                        text="Monitor system health and manage user accounts"
                        delay={1}
                        speed={40}
                      />
                    </p>
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-2 mb-8">
                {tabs.map((tab) => (
                  <MagneticButton key={tab.id}>
                    <button
                      onClick={() => setActiveTab(tab.id as typeof activeTab)}
                      className={cn(
                        "flex items-center space-x-3 px-6 py-3 rounded-xl transition-all duration-300 backdrop-blur-sm border",
                        activeTab === tab.id
                          ? "bg-white/10 border-white/20 text-white"
                          : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:text-white hover:border-white/20"
                      )}
                      style={{fontFamily: 'Space Grotesk, sans-serif'}}
                    >
                      <tab.icon className="h-5 w-5" />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  </MagneticButton>
                ))}
              </div>
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <FadeIn>
                  <div className="space-y-8">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      <AnimatedCard delay={0.1}>
                        <div className="p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 relative overflow-hidden">
                          <SparkleEffect count={3} />
                          <div className="flex items-center relative z-10">
                            <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                              <OrbitingElements radius={15} duration={6}>
                                <Users className="h-6 w-6 text-white" />
                              </OrbitingElements>
                            </div>
                            <div className="ml-4">
                              <p className="text-sm text-white/60" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Total Users</p>
                              <p className="text-3xl font-light text-white" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                                <Shimmer>{stats.totalUsers}</Shimmer>
                              </p>
                            </div>
                          </div>
                        </div>
                      </AnimatedCard>

                      <AnimatedCard delay={0.2}>
                        <div className="p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 relative overflow-hidden">
                          <SparkleEffect count={3} />
                          <div className="flex items-center relative z-10">
                            <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                              <OrbitingElements radius={15} duration={8}>
                                <FileText className="h-6 w-6 text-white" />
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
                            <div className="p-3 bg-red-500/20 rounded-xl backdrop-blur-sm">
                              <OrbitingElements radius={15} duration={10}>
                                <AlertTriangle className="h-6 w-6 text-red-400" />
                              </OrbitingElements>
                            </div>
                            <div className="ml-4">
                              <p className="text-sm text-white/60" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Active Alerts</p>
                              <p className="text-3xl font-light text-red-400" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                                <Shimmer>{stats.activeAlerts}</Shimmer>
                              </p>
                            </div>
                          </div>
                        </div>
                      </AnimatedCard>

                      <AnimatedCard delay={0.4}>
                        <div className="p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 relative overflow-hidden">
                          <SparkleEffect count={3} />
                          <div className="flex items-center relative z-10">
                            <div className="p-3 bg-yellow-500/20 rounded-xl backdrop-blur-sm">
                              <OrbitingElements radius={15} duration={12}>
                                <Clock className="h-6 w-6 text-yellow-400" />
                              </OrbitingElements>
                            </div>
                            <div className="ml-4">
                              <p className="text-sm text-white/60" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Inactive Users</p>
                              <p className="text-3xl font-light text-yellow-400" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                                <Shimmer>{stats.inactiveUsers}</Shimmer>
                              </p>
                            </div>
                          </div>
                        </div>
                      </AnimatedCard>
                    </div>

                    {/* Recent Alerts */}
                    <div>
                      <h3 className="text-2xl font-light text-white mb-6" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                        <Shimmer>Recent Alerts</Shimmer>
                      </h3>
                      <div className="space-y-4">
                        {alerts.slice(0, 3).map((alert, index) => {
                          const AlertIcon = getAlertIcon(alert.type)
                          return (
                            <AnimatedCard key={alert.id} delay={0.1 * index}>
                              <div className="p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
                                <div className="flex items-start space-x-4">
                                  <div className="p-2 bg-red-500/20 rounded-lg backdrop-blur-sm">
                                    <AlertIcon className="h-5 w-5 text-red-400" />
                                  </div>
                                  <div className="flex-1">
                                    <p className="text-sm font-medium text-white mb-2" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                                      {alert.message}
                                    </p>
                                    <div className="flex items-center space-x-4 text-xs text-white/60">
                                      <span style={{fontFamily: 'Space Grotesk, sans-serif'}}>{alert.user_email}</span>
                                      <span style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                                        {format(new Date(alert.created_at), 'PPp')}
                                      </span>
                                    </div>
                                  </div>
                                  <span className={cn(
                                    "px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm",
                                    alert.status === 'resolved' 
                                      ? "bg-green-500/20 text-green-400 border border-green-500/30"
                                      : "bg-orange-500/20 text-orange-400 border border-orange-500/30"
                                  )} style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                                    {alert.status}
                                  </span>
                                </div>
                              </div>
                            </AnimatedCard>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </FadeIn>
              )}

              {/* Users Tab */}
              {activeTab === 'users' && (
                <FadeIn>
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/40" />
                        <input
                          placeholder="Search users..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/30 transition-all duration-300"
                          style={{fontFamily: 'Space Grotesk, sans-serif'}}
                        />
                      </div>
                      <MagneticButton>
                        <button className="flex items-center gap-2 px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white/70 hover:bg-white/10 hover:text-white transition-all duration-300" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                          <Filter className="h-4 w-4" />
                          Filter
                        </button>
                      </MagneticButton>
                    </div>

                    <div className="space-y-4">
                      {filteredUsers.map((user, index) => (
                        <AnimatedCard key={user.id} delay={0.1 * index}>
                          <div className="p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
                            <div className="flex items-center justify-between">
                              <div className="flex-1">
                                <div className="flex items-center space-x-3 mb-2">
                                  <p className="font-medium text-white text-lg" style={{fontFamily: 'Space Grotesk, sans-serif'}}>{user.email}</p>
                                  <span className={cn(
                                    "px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm border",
                                    user.status === 'active' 
                                      ? "bg-green-500/20 text-green-400 border-green-500/30"
                                      : user.status === 'inactive'
                                      ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                                      : "bg-red-500/20 text-red-400 border-red-500/30"
                                  )} style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                                    {user.status}
                                  </span>
                                </div>
                                <div className="flex items-center space-x-6 text-sm text-white/60">
                                  <span style={{fontFamily: 'Space Grotesk, sans-serif'}}>Joined: {format(new Date(user.created_at), 'MMM d, yyyy')}</span>
                                  {user.last_sign_in_at && (
                                    <span style={{fontFamily: 'Space Grotesk, sans-serif'}}>Last seen: {format(new Date(user.last_sign_in_at), 'MMM d, yyyy')}</span>
                                  )}
                                  <span style={{fontFamily: 'Space Grotesk, sans-serif'}}>{user.will_count} wills</span>
                                  <span style={{fontFamily: 'Space Grotesk, sans-serif'}}>{user.contact_count} contacts</span>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3">
                                {user.status !== 'suspended' && (
                                  <MagneticButton>
                                    <button
                                      onClick={() => suspendUser(user.id)}
                                      className="flex items-center gap-2 px-4 py-2 bg-red-500/20 backdrop-blur-sm border border-red-500/30 rounded-lg text-red-400 hover:bg-red-500/30 transition-all duration-300 text-sm"
                                      style={{fontFamily: 'Space Grotesk, sans-serif'}}
                                    >
                                      <Ban className="h-3 w-3" />
                                      Suspend
                                    </button>
                                  </MagneticButton>
                                )}
                                <MagneticButton>
                                  <button className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300">
                                    <MoreHorizontal className="h-4 w-4" />
                                  </button>
                                </MagneticButton>
                              </div>
                            </div>
                          </div>
                        </AnimatedCard>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              )}

              {/* Alerts Tab */}
              {activeTab === 'alerts' && (
                <FadeIn>
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/40" />
                        <input
                          placeholder="Search alerts..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/30 transition-all duration-300"
                          style={{fontFamily: 'Space Grotesk, sans-serif'}}
                        />
                      </div>
                      <MagneticButton>
                        <button className="flex items-center gap-2 px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white/70 hover:bg-white/10 hover:text-white transition-all duration-300" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                          <Filter className="h-4 w-4" />
                          Filter
                        </button>
                      </MagneticButton>
                    </div>

                    <div className="space-y-4">
                      {filteredAlerts.map((alert, index) => {
                        const AlertIcon = getAlertIcon(alert.type)
                        return (
                          <AnimatedCard key={alert.id} delay={0.1 * index}>
                            <div className="p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
                              <div className="flex items-start space-x-4">
                                <div className="p-2 bg-red-500/20 rounded-lg backdrop-blur-sm">
                                  <AlertIcon className="h-5 w-5 text-red-400" />
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center space-x-3 mb-3">
                                    <p className="font-medium text-white capitalize text-lg" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                                      {alert.type.replace('_', ' ')}
                                    </p>
                                    <span className={cn(
                                      "px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm border",
                                      alert.status === 'resolved' 
                                        ? "bg-green-500/20 text-green-400 border-green-500/30"
                                        : "bg-orange-500/20 text-orange-400 border-orange-500/30"
                                    )} style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                                      {alert.status}
                                    </span>
                                  </div>
                                  <p className="text-sm text-white/80 mb-3" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                                    {alert.message}
                                  </p>
                                  <div className="flex items-center space-x-6 text-xs text-white/60">
                                    <span style={{fontFamily: 'Space Grotesk, sans-serif'}}>User: {alert.user_email}</span>
                                    <span style={{fontFamily: 'Space Grotesk, sans-serif'}}>Created: {format(new Date(alert.created_at), 'PPp')}</span>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                  {alert.status === 'pending' && (
                                    <MagneticButton>
                                      <button
                                        onClick={() => resolveAlert(alert.id)}
                                        className="flex items-center gap-2 px-4 py-2 bg-green-500/20 backdrop-blur-sm border border-green-500/30 rounded-lg text-green-400 hover:bg-green-500/30 transition-all duration-300 text-sm"
                                        style={{fontFamily: 'Space Grotesk, sans-serif'}}
                                      >
                                        <CheckCircle className="h-3 w-3" />
                                        Resolve
                                      </button>
                                    </MagneticButton>
                                  )}
                                  <MagneticButton>
                                    <button className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300">
                                      <MoreHorizontal className="h-4 w-4" />
                                    </button>
                                  </MagneticButton>
                                </div>
                              </div>
                            </div>
                          </AnimatedCard>
                        )
                      })}
                    </div>
                  </div>
                </FadeIn>
              )}
            </div>
          </div>
        </AnimatedCard>
      </div>
    </div>
  )
}
