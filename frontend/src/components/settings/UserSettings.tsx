import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
  HiUser, 
  HiShieldCheck, 
  HiClock, 
  HiKey, 
  HiBell, 
  HiTrash,
  HiSave,
  HiExclamationCircle
} from 'react-icons/hi'
import { FadeIn } from '@/components/magicui/animated-components'
import { cn } from '@/lib/utils'

interface UserProfile {
  id: string
  email: string
  full_name?: string
  phone?: string
  emergency_delay_days: number
  notifications_enabled: boolean
  two_factor_enabled: boolean
}

export function UserSettings() {
  const { user, signOut } = useAuth()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'emergency' | 'notifications'>('profile')

  // Form states
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [emergencyDelayDays, setEmergencyDelayDays] = useState(30)
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  useEffect(() => {
    if (user) {
      loadUserProfile()
    }
  }, [user])

  const loadUserProfile = async () => {
    if (!user) return

    setLoading(true)
    try {
      // For demo purposes, create a mock profile
      const mockProfile: UserProfile = {
        id: user.id,
        email: user.email || '',
        full_name: user.user_metadata?.full_name || '',
        phone: user.user_metadata?.phone || '',
        emergency_delay_days: 30,
        notifications_enabled: true,
        two_factor_enabled: false,
      }

      setProfile(mockProfile)
      setFullName(mockProfile.full_name || '')
      setPhone(mockProfile.phone || '')
      setEmergencyDelayDays(mockProfile.emergency_delay_days)
      setNotificationsEnabled(mockProfile.notifications_enabled)
    } catch (error) {
      console.error('Error loading profile:', error)
      setMessage('Failed to load profile')
    } finally {
      setLoading(false)
    }
  }

  const updateProfile = async () => {
    if (!user) return

    setSaving(true)
    setMessage('')

    try {
      const { error } = await supabase.auth.updateUser({
        data: {
          full_name: fullName,
          phone: phone,
        }
      })

      if (error) {
        setMessage('Failed to update profile')
        return
      }

      setMessage('Profile updated successfully!')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      console.error('Error updating profile:', error)
      setMessage('Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  const updatePassword = async () => {
    if (!user || !newPassword || newPassword !== confirmPassword) {
      setMessage('Passwords do not match')
      return
    }

    setSaving(true)
    setMessage('')

    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword
      })

      if (error) {
        setMessage('Failed to update password')
        return
      }

      setMessage('Password updated successfully!')
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      console.error('Error updating password:', error)
      setMessage('Failed to update password')
    } finally {
      setSaving(false)
    }
  }

  const deleteAccount = async () => {
    if (!user) return

    const confirmText = 'DELETE'
    const userInput = prompt(
      `This action cannot be undone. Type "${confirmText}" to confirm account deletion:`
    )

    if (userInput !== confirmText) {
      return
    }

    try {
      // In a real app, you'd have a backend endpoint to handle account deletion
      // For demo purposes, just sign out
      setMessage('Account deletion would be processed by backend. Signing out for demo.')
      setTimeout(async () => {
        await signOut()
      }, 2000)
    } catch (error) {
      console.error('Error deleting account:', error)
      setMessage('Failed to delete account')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading settings...</p>
        </div>
      </div>
    )
  }

  const tabs = [
    { id: 'profile', label: 'Profile', icon: HiUser },
    { id: 'security', label: 'Security', icon: HiShieldCheck },
    { id: 'emergency', label: 'Emergency', icon: HiClock },
    { id: 'notifications', label: 'Notifications', icon: HiBell },
  ]

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-card rounded-lg border shadow-sm">
        <div className="p-6 border-b border-border">
          <h2 className="text-2xl font-semibold text-foreground">Account Settings</h2>
          <p className="text-muted-foreground mt-1">
            Manage your account preferences and security settings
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

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <FadeIn>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-4">Personal Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        value={profile?.email || ''}
                        disabled
                        className="bg-muted"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Email cannot be changed
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Full Name
                      </label>
                      <Input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Phone Number
                      </label>
                      <Input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>
                  <Button
                    onClick={updateProfile}
                    disabled={saving}
                    className="mt-4"
                  >
                    <HiSave className="h-4 w-4 mr-2" />
                    {saving ? 'Saving...' : 'Save Changes'}
                  </Button>
                </div>
              </div>
            </FadeIn>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <FadeIn>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-4">Change Password</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Current Password
                      </label>
                      <Input
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        placeholder="••••••••"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        New Password
                      </label>
                      <Input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="••••••••"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Confirm Password
                      </label>
                      <Input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                      />
                    </div>
                  </div>
                  <Button
                    onClick={updatePassword}
                    disabled={saving || !newPassword || newPassword !== confirmPassword}
                    className="mt-4"
                  >
                    <HiKey className="h-4 w-4 mr-2" />
                    Update Password
                  </Button>
                </div>

                <div className="border-t border-border pt-6">
                  <h3 className="text-lg font-medium text-foreground mb-4">Two-Factor Authentication</h3>
                  <p className="text-muted-foreground mb-4">
                    Add an extra layer of security to your account
                  </p>
                  <Button variant="outline">
                    Enable 2FA
                  </Button>
                </div>
              </div>
            </FadeIn>
          )}

          {/* Emergency Tab */}
          {activeTab === 'emergency' && (
            <FadeIn>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-4">Emergency Protocol Settings</h3>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Inactivity Trigger (Days)
                    </label>
                    <Input
                      type="number"
                      value={emergencyDelayDays}
                      onChange={(e) => setEmergencyDelayDays(parseInt(e.target.value))}
                      min="1"
                      max="365"
                      className="w-32"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Your emergency contacts will be notified after this many days of inactivity
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <FadeIn>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-4">Notification Preferences</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-foreground">Email Notifications</p>
                        <p className="text-sm text-muted-foreground">
                          Receive updates about your account activity
                        </p>
                      </div>
                      <Button
                        variant={notificationsEnabled ? "default" : "outline"}
                        onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                      >
                        {notificationsEnabled ? 'Enabled' : 'Disabled'}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          )}

          {/* Danger Zone */}
          <div className="mt-12 pt-6 border-t border-destructive/20">
            <h3 className="text-lg font-medium text-destructive mb-4 flex items-center">
              <HiExclamationCircle className="h-5 w-5 mr-2" />
              Danger Zone
            </h3>
            <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-4">
                Once you delete your account, there is no going back. Please be certain.
              </p>
              <Button
                variant="destructive"
                onClick={deleteAccount}
              >
                <HiTrash className="h-4 w-4 mr-2" />
                Delete Account
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
