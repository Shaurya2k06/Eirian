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
  HiDocumentText, 
  HiUsers, 
  HiCog, 
  HiLogout, 
  HiMenu,
  HiX,
  HiHome,
  HiArchive
} from 'react-icons/hi'
import { BiUserCheck } from 'react-icons/bi'
import { AnimatedCard, FadeIn, GlowCard, BorderBeam } from '@/components/magicui/animated-components'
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
    { id: 'dashboard', label: 'Dashboard', icon: HiHome },
    { id: 'will-list', label: 'My Wills', icon: HiDocumentText },
    { id: 'emergency-contacts', label: 'Contacts', icon: HiUsers },
    { id: 'document-vault', label: 'Vault', icon: HiArchive },
    { id: 'consent-system', label: 'Consent Logs', icon: BiUserCheck },
    { id: 'settings', label: 'Settings', icon: HiCog },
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
              <BorderBeam className="mb-8" size={150} duration={4}>
                <div className="text-center p-8">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/5 mb-6 logo-glow">
                    <img src="/eirian.png" alt="Eirian Logo" className="h-16 w-16 logo-hover" />
                  </div>
                  <h1 className="text-4xl font-bold text-foreground mb-2 text-shimmer">Eirian</h1>
                  <p className="text-muted-foreground">Secure Digital Legacy Platform</p>
                </div>
              </BorderBeam>
            </FadeIn>
            <GlowCard className="p-6">
              <AnimatedCard delay={0.3}>
                <AuthForm />
              </AnimatedCard>
            </GlowCard>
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
          <img src="/eirian_text.png" alt="Eirian" className="h-8 logo-glow" />
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="hover:bg-accent/50 transition-all duration-200"
        >
          {sidebarOpen ? <HiX className="h-5 w-5" /> : <HiMenu className="h-5 w-5" />}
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
              <img src="/eirian_text.png" alt="Eirian" className="h-8 logo-glow logo-hover" />
            </div>
          </div>

          <nav className="p-4 space-y-2">
            {sidebarItems.map((item, index) => (
              <FadeIn key={item.id} delay={index * 0.1}>
                <Button
                  variant={currentView === item.id ? "secondary" : "ghost"}
                  className="w-full justify-start group hover:bg-accent/50 transition-all duration-200"
                  onClick={() => navigate(item.id as ViewType)}
                >
                  <item.icon className="h-4 w-4 mr-3 group-hover:scale-110 transition-transform" />
                  {item.label}
                </Button>
              </FadeIn>
            ))}
          </nav>

          <div className="absolute bottom-4 left-4 right-4">
            <FadeIn delay={0.5}>
              <GlowCard className="p-3 mb-3">
                <p className="text-sm font-medium text-foreground">{user.email}</p>
                <p className="text-xs text-muted-foreground">Premium Account</p>
              </GlowCard>
            </FadeIn>
            <FadeIn delay={0.6}>
              <Button
                variant="outline"
                className="w-full group hover:bg-destructive hover:border-destructive transition-all duration-200"
                onClick={handleSignOut}
              >
                <HiLogout className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </FadeIn>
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
          <main className="p-6 content-fade-in">
            <FadeIn>
              {currentView === 'dashboard' && (
                <Dashboard onNavigate={navigate} />
              )}
              
              {currentView === 'will-editor' && (
                <div>
                  <div className="mb-6">
                    <Button
                      variant="ghost"
                      onClick={() => navigate('dashboard')}
                      className="mb-4 hover:scale-105 transition-transform"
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
            </FadeIn>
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
