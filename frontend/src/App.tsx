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
import { FadeIn, SlideIn, MagneticButton } from '@/components/magicui/animated-components'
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
        <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-black to-zinc-950 text-foreground overflow-hidden flex items-center justify-center p-4 relative" style={{background: '#0a0a0a'}}>
          {/* Background Effects - Same as Landing */}
          <div className="absolute inset-0" style={{background: '#0a0a0a'}}>
            <div className="absolute inset-0 opacity-20">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                backgroundSize: '60px 60px'
              }} />
            </div>
            
            {/* Animated orbs like landing page */}
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse-subtle"></div>
            <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-white/3 rounded-full blur-3xl animate-pulse-subtle" style={{animationDelay: '3s'}}></div>
          </div>
          
          <div className="w-full max-w-md relative z-10">
            <SlideIn direction="right" delay={0.5}>
              <AuthForm/>
            </SlideIn>

          </div>
        </div>
      )
    }

    return (
      <LandingPage onGetStarted={() => setCurrentView('auth')} />
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-black to-zinc-950 text-foreground overflow-hidden relative" style={{background: '#0a0a0a'}}>
      {/* Background Effects - Same as Landing */}
      <div className="absolute inset-0" style={{background: '#0a0a0a'}}>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }} />
        </div>
        
        {/* Animated orbs like landing page */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse-subtle"></div>
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-white/3 rounded-full blur-3xl animate-pulse-subtle" style={{animationDelay: '3s'}}></div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-white/4 rounded-full blur-2xl animate-pulse-subtle" style={{animationDelay: '6s'}}></div>
      </div>
      
      {/* Mobile Header */}
      <FadeIn delay={0.1}>
        <div className="lg:hidden px-6 py-4 flex items-center justify-between relative z-10 backdrop-blur-xl bg-white/5 rounded-lg mx-4 mt-4">
          <SlideIn direction="left" delay={0.2}>
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="absolute inset-0 animate-pulse-subtle rounded-full bg-white/5"></div>
                <img src="/eirian.png" alt="Eirian" className="h-8 logo-glow logo-hover relative z-10" />
              </div>
              <span className="text-lg font-bold" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Eirian</span>
            </div>
          </SlideIn>
          <SlideIn direction="right" delay={0.3}>
            <div
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all duration-300 h-10 w-10 relative overflow-hidden group cursor-pointer flex items-center justify-center rounded-lg"
            >
              <span className="text-xl relative z-10 group-hover:scale-110 transition-transform duration-200">
                {sidebarOpen ? '×' : '≡'}
              </span>
            </div>
          </SlideIn>
        </div>
      </FadeIn>

      <div className="flex">
        {/* Sidebar */}
        <div className={`
          fixed lg:static inset-y-0 left-0 z-50 w-72 backdrop-blur-xl bg-white/5 rounded-lg m-4 transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <FadeIn delay={0.1}>
            <div className="p-8 hidden lg:block relative overflow-hidden">
              <div className="flex items-center space-x-4 relative z-10">
                <div className="relative">
                  <div className="absolute inset-0 animate-pulse-subtle rounded-full bg-white/5"></div>
                  <img src="/eirian.png" alt="Eirian" className="h-10 logo-glow logo-hover relative z-10" />
                </div>
                <div className="flex flex-col">
                  <h1 className="text-xl font-bold" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Eirian</h1>
                  <p className="text-xs text-white/60 font-mono" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Digital Legacy</p>
                </div>
              </div>
              {/* Subtle separator without border */}
              <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            </div>
          </FadeIn>

          <nav className="p-6 space-y-2 relative">
            {sidebarItems.map((item, index) => (
              <FadeIn key={item.id} delay={index * 0.1 + 0.2}>
                <div className="relative group">
                  <MagneticButton strength={15}>
                    <div
                      className={`w-full justify-start group bg-white/5 hover:bg-white/10 backdrop-blur-sm transition-all duration-300 font-bold text-base h-14 relative overflow-hidden rounded-lg cursor-pointer flex items-center px-4 ${
                        currentView === item.id ? 'bg-white/15 shadow-2xl' : ''
                      }`}
                      onClick={() => navigate(item.id as ViewType)}
                      style={{fontFamily: 'Space Grotesk, sans-serif'}}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-blue-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100"></div>
                      <div className="flex items-center relative z-10">
                        <span className="text-2xl mr-4 group-hover:scale-110 transition-all duration-300 font-normal inline-block">
                          {item.symbol}
                        </span>
                        <span className="group-hover:translate-x-1 transition-transform duration-300">
                          {item.label}
                        </span>
                      </div>
                      {currentView === item.id && (
                        <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-white/50 to-white/20"></div>
                      )}
                    </div>
                  </MagneticButton>
                </div>
              </FadeIn>
            ))}
          </nav>

          <div className="absolute bottom-6 left-6 right-6">
            <FadeIn delay={0.5}>
              <div className="p-6 mb-4 bg-white/5 rounded-lg backdrop-blur-sm relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <p className="text-sm font-medium text-white group-hover:text-white/90 transition-all duration-300" style={{fontFamily: 'Space Grotesk, sans-serif'}}>{user.email}</p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-xs text-white/60 uppercase tracking-wider" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Enterprise</p>
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-green-500/50 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                      <div className="w-2 h-2 bg-green-500/25 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.6}>
              <div
                className="w-full group bg-gradient-to-r from-zinc-800/90 to-zinc-700/90 text-white hover:bg-gradient-to-r hover:from-zinc-700/95 hover:to-zinc-600/95 backdrop-blur-xl hover:scale-105 transition-all duration-500 relative overflow-hidden shadow-2xl hover:shadow-white/20 font-bold h-12 rounded-lg cursor-pointer flex items-center justify-center"
                onClick={handleSignOut}
                style={{fontFamily: 'Space Grotesk, sans-serif'}}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-red-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100"></div>
                <div className="flex items-center relative z-10">
                  <span className="text-xl mr-3 group-hover:scale-110 group-hover:translate-x-1 transition-all duration-300">
                    {isSigningOut ? '◊' : '→'}
                  </span>
                  <span className="group-hover:tracking-wider transition-all duration-300">
                    {isSigningOut ? 'Signing Out...' : 'Sign Out'}
                  </span>
                </div>
              </div>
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
          <main className="p-6 min-h-screen relative z-10">
            <FadeIn>
              {currentView === 'dashboard' && (
                <SlideIn direction="right" delay={0.1}>
                  <Dashboard onNavigate={navigate} />
                </SlideIn>
              )}
              
              {currentView === 'will-editor' && (
                <div>
                  <FadeIn delay={0.1}>
                    <div className="mb-8">
                      <div
                        onClick={() => navigate('dashboard')}
                        className="bg-gradient-to-r from-zinc-800/90 to-zinc-700/90 text-white hover:bg-gradient-to-r hover:from-zinc-700/95 hover:to-zinc-600/95 backdrop-blur-xl hover:scale-105 transition-all duration-500 relative overflow-hidden group shadow-2xl hover:shadow-white/20 font-bold px-6 py-3 rounded-lg cursor-pointer inline-flex items-center"
                        style={{fontFamily: 'Space Grotesk, sans-serif'}}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-blue-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100"></div>
                        <span className="relative z-10">← Back to Dashboard</span>
                      </div>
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
