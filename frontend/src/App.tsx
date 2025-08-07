import { useState, useEffect } from 'react'
import { AuthProvider, useAuth } from '@/contexts/AuthContext'
import { AuthForm } from '@/components/auth/AuthForm'
import { Dashboard } from '@/components/dashboard/Dashboard'
import { WillEditor } from '@/components/will/WillEditor'
import { EmergencyContacts } from '@/components/contacts/EmergencyContacts'
import { LandingPage } from '@/components/landing/landing-page'
import { DocumentVault } from '@/components/vault/DocumentVault'
import { AdminDashboard } from '@/components/admin/AdminDashboard'
import { ConsentSystem } from '@/components/consent/ConsentSystem'
import { WillList } from '@/components/will/WillList'
import { UserSettings } from '@/components/settings/UserSettings'
import { Button } from '@/components/ui/button'
import { 
  FileText, 
  Users, 
  Shield, 
  Settings, 
  LogOut, 
  Menu,
  X,
  Home,
  Archive,
  UserCheck
} from 'lucide-react'
import { AnimatedCard, FadeIn } from '@/components/magicui/animated-components'
import './App.css'


type ViewType = 
  | 'landing'
  | 'auth' 
  | 'dashboard' 
  | 'will-editor' 
  | 'will-list'
  | 'emergency-contacts' 
  | 'document-vault'
  | 'consent-system'
  | 'settings'
  | 'admin'

interface NavigationData {
  willId?: string
  readOnly?: boolean
}

function AppContent() {
  const { user, loading, signOut } = useAuth()
  const [currentView, setCurrentView] = useState<ViewType>('landing')
  const [navigationData, setNavigationData] = useState<NavigationData>({})
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    if (user && currentView === 'landing') {
      setCurrentView('dashboard')
    } else if (!user && currentView !== 'landing' && currentView !== 'auth') {
      setCurrentView('landing')
    }
  }, [user])

  const navigate = (view: ViewType, data?: NavigationData) => {
    setCurrentView(view)
    setNavigationData(data || {})
    setSidebarOpen(false)
  }

  const handleSignOut = async () => {
    await signOut()
    setCurrentView('landing')
  }

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'will-list', label: 'My Wills', icon: FileText },
    { id: 'emergency-contacts', label: 'Contacts', icon: Users },
    { id: 'document-vault', label: 'Vault', icon: Archive },
    { id: 'consent-system', label: 'Consent Logs', icon: UserCheck },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    if (currentView === 'auth') {
      return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
          <div className="w-full max-w-md">
            <FadeIn>
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h1 className="text-3xl font-bold text-foreground">Eirian</h1>
                <p className="text-muted-foreground mt-2">Secure Digital Legacy Platform</p>
              </div>
            </FadeIn>
            <AnimatedCard delay={0.2}>
              <AuthForm />
            </AnimatedCard>
            <div className="text-center mt-6">
              <Button
                variant="ghost"
                onClick={() => setCurrentView('landing')}
                className="text-sm"
              >
                ← Back to Homepage
              </Button>
            </div>
          </div>
        </div>
      )
    }

    return (
      <LandingPage onGetStarted={() => setCurrentView('auth')} />
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <div className="lg:hidden bg-card border-b border-border px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Shield className="h-8 w-8 text-primary" />
          <span className="text-xl font-semibold text-foreground">Eirian</span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className={`
          fixed lg:static inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <div className="p-6 border-b border-border hidden lg:block">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-primary" />
              <span className="text-xl font-semibold text-foreground">Eirian</span>
            </div>
          </div>

          <nav className="p-4 space-y-2">
            {sidebarItems.map((item) => (
              <Button
                key={item.id}
                variant={currentView === item.id ? "secondary" : "ghost"}
                className="w-full justify-start"
                onClick={() => navigate(item.id as ViewType)}
              >
                <item.icon className="h-4 w-4 mr-3" />
                {item.label}
              </Button>
            ))}
          </nav>

          <div className="absolute bottom-4 left-4 right-4">
            <div className="p-3 bg-muted rounded-lg mb-3">
              <p className="text-sm font-medium text-foreground">{user.email}</p>
              <p className="text-xs text-muted-foreground">Premium Account</p>
            </div>
            <Button
              variant="outline"
              className="w-full"
              onClick={handleSignOut}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <div className="flex-1 lg:ml-0">
          <main className="p-6">
            {currentView === 'dashboard' && (
              <Dashboard onNavigate={navigate} />
            )}
            
            {currentView === 'will-editor' && (
              <div>
                <div className="mb-6">
                  <Button
                    variant="ghost"
                    onClick={() => navigate('dashboard')}
                    className="mb-4"
                  >
                    ← Back to Dashboard
                  </Button>
                </div>
                <WillEditor 
                  willId={navigationData.willId}
                  onSave={() => navigate('dashboard')}
                />
              </div>
            )}
            
            {currentView === 'will-list' && (
              <WillList onEditWill={(willId: string) => navigate('will-editor', { willId })} />
            )}
            
            {currentView === 'emergency-contacts' && (
              <EmergencyContacts />
            )}
            
            {currentView === 'document-vault' && (
              <DocumentVault />
            )}
            
            {currentView === 'consent-system' && (
              <ConsentSystem />
            )}
            
            {currentView === 'settings' && (
              <UserSettings />
            )}
            
            {currentView === 'admin' && (
              <AdminDashboard />
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
