import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
// import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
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
import { FadeIn } from '@/components/magicui/animated-components'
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-green-600 bg-green-100'
      case 'inactive':
        return 'text-yellow-600 bg-yellow-100'
      case 'suspended':
        return 'text-red-600 bg-red-100'
      case 'resolved':
        return 'text-green-600 bg-green-100'
      case 'pending':
        return 'text-orange-600 bg-orange-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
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
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  // Check if user is admin (in real app, this would be a proper permission check)
  const isAdmin = user?.email?.includes('admin') || false

  if (!isAdmin) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-card rounded-lg border p-12 text-center">
          <Shield className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-foreground mb-2">Access Denied</h2>
          <p className="text-muted-foreground">
            You don't have permission to access the admin dashboard.
          </p>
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
    <div className="max-w-6xl mx-auto">
      <div className="bg-card rounded-lg border shadow-sm">
        <div className="p-6 border-b border-border">
          <h2 className="text-2xl font-semibold text-foreground">Admin Dashboard</h2>
          <p className="text-muted-foreground mt-1">
            Monitor system health and manage user accounts
          </p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={cn(
                "flex items-center space-x-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors",
                activeTab === tab.id
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="p-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <FadeIn>
              <div className="space-y-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-muted/50 rounded-lg p-6">
                    <div className="flex items-center">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Users className="h-6 w-6 text-primary" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm text-muted-foreground">Total Users</p>
                        <p className="text-2xl font-semibold text-foreground">{stats.totalUsers}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted/50 rounded-lg p-6">
                    <div className="flex items-center">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <FileText className="h-6 w-6 text-primary" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm text-muted-foreground">Total Wills</p>
                        <p className="text-2xl font-semibold text-foreground">{stats.totalWills}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted/50 rounded-lg p-6">
                    <div className="flex items-center">
                      <div className="p-2 bg-destructive/10 rounded-lg">
                        <AlertTriangle className="h-6 w-6 text-destructive" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm text-muted-foreground">Active Alerts</p>
                        <p className="text-2xl font-semibold text-foreground">{stats.activeAlerts}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted/50 rounded-lg p-6">
                    <div className="flex items-center">
                      <div className="p-2 bg-yellow-100 rounded-lg">
                        <Clock className="h-6 w-6 text-yellow-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm text-muted-foreground">Inactive Users</p>
                        <p className="text-2xl font-semibold text-foreground">{stats.inactiveUsers}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Alerts */}
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-4">Recent Alerts</h3>
                  <div className="space-y-3">
                    {alerts.slice(0, 3).map((alert) => {
                      const AlertIcon = getAlertIcon(alert.type)
                      return (
                        <div key={alert.id} className="bg-muted/50 rounded-lg p-4">
                          <div className="flex items-start space-x-3">
                            <AlertIcon className="h-5 w-5 text-destructive mt-0.5" />
                            <div className="flex-1">
                              <p className="text-sm font-medium text-foreground">
                                {alert.message}
                              </p>
                              <div className="flex items-center space-x-2 mt-1">
                                <span className="text-xs text-muted-foreground">
                                  {alert.user_email}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {format(new Date(alert.created_at), 'PPp')}
                                </span>
                              </div>
                            </div>
                            <span className={cn(
                              "px-2 py-1 rounded-full text-xs font-medium",
                              getStatusColor(alert.status)
                            )}>
                              {alert.status}
                            </span>
                          </div>
                        </div>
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
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search users..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                </div>

                <div className="space-y-3">
                  {filteredUsers.map((user) => (
                    <div key={user.id} className="bg-muted/50 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3">
                            <p className="font-medium text-foreground">{user.email}</p>
                            <span className={cn(
                              "px-2 py-1 rounded-full text-xs font-medium",
                              getStatusColor(user.status)
                            )}>
                              {user.status}
                            </span>
                          </div>
                          <div className="flex items-center space-x-4 mt-1 text-sm text-muted-foreground">
                            <span>Joined: {format(new Date(user.created_at), 'MMM d, yyyy')}</span>
                            {user.last_sign_in_at && (
                              <span>Last seen: {format(new Date(user.last_sign_in_at), 'MMM d, yyyy')}</span>
                            )}
                            <span>{user.will_count} wills</span>
                            <span>{user.contact_count} contacts</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {user.status !== 'suspended' && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => suspendUser(user.id)}
                            >
                              <Ban className="h-3 w-3 mr-1" />
                              Suspend
                            </Button>
                          )}
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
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
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search alerts..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                </div>

                <div className="space-y-3">
                  {filteredAlerts.map((alert) => {
                    const AlertIcon = getAlertIcon(alert.type)
                    return (
                      <div key={alert.id} className="bg-muted/50 rounded-lg p-4">
                        <div className="flex items-start space-x-3">
                          <AlertIcon className="h-5 w-5 text-destructive mt-0.5" />
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <p className="font-medium text-foreground capitalize">
                                {alert.type.replace('_', ' ')}
                              </p>
                              <span className={cn(
                                "px-2 py-1 rounded-full text-xs font-medium",
                                getStatusColor(alert.status)
                              )}>
                                {alert.status}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">
                              {alert.message}
                            </p>
                            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                              <span>User: {alert.user_email}</span>
                              <span>Created: {format(new Date(alert.created_at), 'PPp')}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            {alert.status === 'pending' && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => resolveAlert(alert.id)}
                              >
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Resolve
                              </Button>
                            )}
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </FadeIn>
          )}
        </div>
      </div>
    </div>
  )
}
