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
import { AnimatedCard, FadeIn, GlowCard, BorderBeam, DotGrid, SlideIn, Shimmer, FloatingElements, MagneticButton } from '@/components/magicui/animated-components'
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
  const [isSigningOut, setIsSigningOut] = useState(false)

  useEffect(() => {
    console.log('User state changed:', user ? 'logged in' : 'logged out')
    console.log('Current view:', currentView)
    
    if (user && currentView === 'landing') {
      console.log('User logged in, navigating to dashboard')
      setCurrentView('dashboard')
    } else if (!user && currentView !== 'landing' && currentView !== 'auth') {
      console.log('User logged out, navigating to landing page')
      setCurrentView('landing')
    }
  }, [user, currentView])

  const navigate = (view: ViewType, data?: NavigationData) => {
    setCurrentView(view)
    setNavigationData(data || {})
    setSidebarOpen(false)
  }

  const handleSignOut = async () => {
    try {
      console.log('Signing out...')
      setIsSigningOut(true)
      
      // Try Supabase signOut first
      await signOut()
      console.log('Supabase sign out successful')
      
      // Force navigate to landing page
      console.log('Forcing navigation to landing page')
      setCurrentView('landing')
      
      // Also close sidebar if open
      setSidebarOpen(false)
      
    } catch (error) {
      console.error('Error signing out:', error)
      // Even if Supabase fails, force logout locally
      console.log('Forcing local logout due to error')
      setCurrentView('landing')
      setSidebarOpen(false)
    } finally {
      setIsSigningOut(false)
    }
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
        <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
          <DotGrid className="opacity-30" />
          <div className="w-full max-w-md relative z-10">
            <FadeIn>
              <BorderBeam className="mb-8" size={150} duration={4}>
                <div className="text-center p-8 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent rounded-lg"></div>
                  <SlideIn direction="left" delay={0.2}>
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/5 mb-6 logo-glow relative">
                      <div className="absolute inset-0 animate-pulse-subtle rounded-full bg-white/10"></div>
                      <img src="/eirian.png" alt="Eirian Logo" className="h-16 w-16 logo-hover relative z-10" />
                    </div>
                  </SlideIn>
                  <FadeIn delay={0.3}>
                    <h1 className="text-4xl font-bold text-foreground mb-2 text-shimmer">Eirian</h1>
                  </FadeIn>
                  <FadeIn delay={0.4}>
                    <p className="text-muted-foreground">Secure Digital Legacy Platform</p>
                  </FadeIn>
                </div>
              </BorderBeam>
            </FadeIn>
            <SlideIn direction="right" delay={0.5}>
              <GlowCard className="p-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5"></div>
                <AnimatedCard delay={0.3}>
                  <AuthForm />
                </AnimatedCard>
              </GlowCard>
            </SlideIn>
            <FadeIn delay={0.7}>
              <div className="text-center mt-6">
                <GlowCard className="inline-block p-0">
                  <Button
                    variant="ghost"
                    onClick={() => setCurrentView('landing')}
                    className="text-sm group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="group-hover:translate-x-1 transition-transform duration-200">← Back to Homepage</span>
                  </Button>
                </GlowCard>
              </div>
            </FadeIn>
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
      <FloatingElements count={8} />
      
      {/* Mobile Header */}
      <FadeIn delay={0.1}>
        <div className="lg:hidden glass-border px-6 py-4 flex items-center justify-between relative z-10 backdrop-blur-xl">
          <SlideIn direction="left" delay={0.2}>
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="absolute inset-0 animate-pulse-subtle rounded-full bg-white/5"></div>
                <img src="/eirian.png" alt="Eirian" className="h-8 logo-glow logo-hover relative z-10" />
              </div>
              <span className="text-lg font-bold text-shimmer">Eirian</span>
            </div>
          </SlideIn>
          <SlideIn direction="right" delay={0.3}>
            <GlowCard className="p-0">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="hover:bg-accent/50 transition-all duration-200 h-10 w-10 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="text-xl relative z-10 group-hover:scale-110 transition-transform duration-200">
                  {sidebarOpen ? '×' : '≡'}
                </span>
              </Button>
            </GlowCard>
          </SlideIn>
        </div>
      </FadeIn>

      <div className="flex">
        {/* Sidebar */}
        <div className={`
          fixed lg:static inset-y-0 left-0 z-50 w-72 glass-border backdrop-blur-xl transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <FadeIn delay={0.1}>
            <div className="p-8 border-b border-border hidden lg:block relative overflow-hidden">
              <Shimmer className="absolute inset-0 opacity-30">
                <div></div>
              </Shimmer>
              <div className="flex items-center space-x-4 relative z-10">
                <div className="relative">
                  <div className="absolute inset-0 animate-pulse-subtle rounded-full bg-white/5"></div>
                  <img src="/eirian.png" alt="Eirian" className="h-10 logo-glow logo-hover relative z-10" />
                </div>
                <div className="flex flex-col">
                  <h1 className="text-xl font-bold text-shimmer">Eirian</h1>
                  <p className="text-xs text-muted-foreground font-mono">Digital Legacy</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <nav className="p-6 space-y-2 relative">
            <div className="absolute inset-0 opacity-10">
              <DotGrid dotSpacing={30} dotSize={0.5} />
            </div>
            {sidebarItems.map((item, index) => (
              <FadeIn key={item.id} delay={index * 0.1 + 0.2}>
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                  <MagneticButton strength={15}>
                    <Button
                      variant={currentView === item.id ? "secondary" : "ghost"}
                      className={`w-full justify-start group hover:bg-accent/50 transition-all duration-300 font-light text-base h-14 relative overflow-hidden ${
                        currentView === item.id ? 'bg-accent/30 shadow-lg animate-glow' : ''
                      }`}
                      onClick={() => navigate(item.id as ViewType)}
                    >
                      <div className="flex items-center relative z-10">
                        <span className="text-2xl mr-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 font-normal inline-block">
                          {item.symbol}
                        </span>
                        <span className="group-hover:translate-x-1 transition-transform duration-300">
                          {item.label}
                        </span>
                      </div>
                      {currentView === item.id && (
                        <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-white/50 to-white/20 animate-pulse-subtle"></div>
                      )}
                    </Button>
                  </MagneticButton>
                </div>
              </FadeIn>
            ))}
          </nav>

          <div className="absolute bottom-6 left-6 right-6">
            <FadeIn delay={0.5}>
              <GlowCard className="p-6 mb-4 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <p className="text-sm font-light text-primary font-mono group-hover:text-shimmer transition-all duration-300">{user.email}</p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-xs text-muted uppercase tracking-wider">Enterprise</p>
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-green-500/50 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                      <div className="w-2 h-2 bg-green-500/25 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                    </div>
                  </div>
                </div>
              </GlowCard>
            </FadeIn>
            <FadeIn delay={0.6}>
              <GlowCard className="p-0">
                <Button
                  variant="outline"
                  className="w-full group hover:bg-destructive hover:border-destructive transition-all duration-300 font-light h-12 relative overflow-hidden"
                  onClick={handleSignOut}
                  disabled={isSigningOut}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 via-red-500/20 to-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="flex items-center relative z-10">
                    <span className="text-xl mr-3 group-hover:scale-110 group-hover:translate-x-1 transition-all duration-300">
                      {isSigningOut ? '◊' : '→'}
                    </span>
                    <span className="group-hover:tracking-wider transition-all duration-300">
                      {isSigningOut ? 'Signing Out...' : 'Sign Out'}
                    </span>
                  </div>
                </Button>
              </GlowCard>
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
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-20 right-20 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-pulse-subtle float-animation"></div>
            <div className="absolute bottom-40 left-10 w-24 h-24 bg-white/8 rounded-full blur-2xl animate-pulse-subtle float-animation" style={{animationDelay: '2s'}}></div>
          </div>
          <main className="p-6 content-fade-in min-h-screen relative z-10">
            <FadeIn>
              {currentView === 'dashboard' && (
                <SlideIn direction="right" delay={0.1}>
                  <Dashboard onNavigate={navigate} />
                </SlideIn>
              )}
              
              {currentView === 'will-editor' && (
                <div>
                  <FadeIn delay={0.1}>
                    <div className="mb-6">
                      <GlowCard className="inline-block p-0">
                        <Button
                          variant="ghost"
                          onClick={() => navigate('dashboard')}
                          className="mb-4 hover:scale-105 transition-transform font-light group relative overflow-hidden"
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          <span className="group-hover:translate-x-1 transition-transform duration-200">← Back to Dashboard</span>
                        </Button>
                      </GlowCard>
                    </div>
                  </FadeIn>
                  <SlideIn direction="left" delay={0.2}>
                    <WillEditor 
                      willId={navigationData.willId}
                      onSave={() => navigate('dashboard')}
                    />
                  </SlideIn>
                </div>
              )}
              
              {currentView === 'will-list' && (
                <SlideIn direction="right" delay={0.1}>
                  <WillList onEditWill={(willId: string) => navigate('will-editor', { willId })} />
                </SlideIn>
              )}
              
              {currentView === 'emergency-contacts' && (
                <FadeIn direction="up" delay={0.1}>
                  <EmergencyContacts />
                </FadeIn>
              )}
              
              {currentView === 'document-vault' && (
                <SlideIn direction="left" delay={0.1}>
                  <DocumentVault />
                </SlideIn>
              )}
              
              {currentView === 'consent-system' && (
                <FadeIn direction="down" delay={0.1}>
                  <ConsentSystem />
                </FadeIn>
              )}
              
              {currentView === 'settings' && (
                <SlideIn direction="right" delay={0.1}>
                  <UserSettings />
                </SlideIn>
              )}
              
              {currentView === 'admin' && (
                <FadeIn direction="up" delay={0.1}>
                  <AdminDashboard />
                </FadeIn>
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
