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
import { AnimatedCard, FadeIn, GlowCard, BorderBeam, DotGrid } from '@/components/magicui/animated-components'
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
    { id: 'dashboard', label: 'Dashboard', symbol: '◈' },
    { id: 'will-list', label: 'My Wills', symbol: '◐' },
    { id: 'emergency-contacts', label: 'Contacts', symbol: '◇' },
    { id: 'document-vault', label: 'Vault', symbol: '◉' },
    { id: 'consent-system', label: 'Consent Logs', symbol: '◎' },
    { id: 'settings', label: 'Settings', symbol: '◌' },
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
    <div className="min-h-screen bg-background relative">
      <DotGrid />
      
      {/* Mobile Header */}
      <div className="lg:hidden glass-border px-6 py-4 flex items-center justify-between relative z-10">
        <div className="flex items-center space-x-3">
          <img src="/eirian_text.png" alt="Eirian" className="h-8 logo-glow" />
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="hover:bg-accent/50 transition-all duration-200"
        >
          {sidebarOpen ? <span className="text-xl">×</span> : <span className="text-xl">≡</span>}
        </Button>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className={`
          fixed lg:static inset-y-0 left-0 z-50 w-72 glass-border backdrop-blur-xl transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <div className="p-8 border-b border-border hidden lg:block">
            <div className="flex items-center space-x-4">
              <img src="/eirian_text.png" alt="Eirian" className="h-10 logo-glow logo-hover" />
            </div>
          </div>

          <nav className="p-6 space-y-2">
            {sidebarItems.map((item, index) => (
              <FadeIn key={item.id} delay={index * 0.1}>
                <Button
                  variant={currentView === item.id ? "secondary" : "ghost"}
                  className="w-full justify-start group hover:bg-accent/50 transition-all duration-300 font-light text-base h-14"
                  onClick={() => navigate(item.id as ViewType)}
                >
                  <span className="text-2xl mr-4 group-hover:scale-110 transition-transform font-normal">{item.symbol}</span>
                  {item.label}
                </Button>
              </FadeIn>
            ))}
          </nav>

          <div className="absolute bottom-6 left-6 right-6">
            <FadeIn delay={0.5}>
              <GlowCard className="p-6 mb-4">
                <p className="text-sm font-light text-primary font-mono">{user.email}</p>
                <p className="text-xs text-muted uppercase tracking-wider mt-1">Enterprise</p>
              </GlowCard>
            </FadeIn>
            <FadeIn delay={0.6}>
              <Button
                variant="outline"
                className="w-full group hover:bg-destructive hover:border-destructive transition-all duration-300 font-light h-12"
                onClick={handleSignOut}
              >
                <span className="text-xl mr-3 group-hover:scale-110 transition-transform">→</span>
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
        <div className="flex-1 lg:ml-0 relative z-10">
          <main className="p-6 content-fade-in min-h-screen">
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
                      className="mb-4 hover:scale-105 transition-transform font-light"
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
