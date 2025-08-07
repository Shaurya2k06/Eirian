import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import { cn } from '@/lib/utils'
import { FadeIn, SlideIn, Shimmer, SparkleEffect, WaveEffect, OrbitingElements, MagneticButton, AnimatedCard, Typewriter } from '@/components/magicui/animated-components'

const contactSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  relationship: z.string().min(1, 'Relationship is required'),
})

type ContactFormData = z.infer<typeof contactSchema>

interface EmergencyContact {
  id: string
  name: string
  email: string
  phone?: string
  relationship: string
  is_verified: boolean
  created_at: string
}

interface EmergencyContactsProps {
  className?: string
}

export function EmergencyContacts({ className }: EmergencyContactsProps) {
  const { user } = useAuth()
  const [contacts, setContacts] = useState<EmergencyContact[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingContact, setEditingContact] = useState<EmergencyContact | null>(null)

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      relationship: '',
    },
  })

  const { register, handleSubmit, formState: { errors }, reset } = form

  useEffect(() => {
    if (user) {
      loadContacts()
    }
  }, [user])

  const loadContacts = async () => {
    if (!user) return

    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('emergency_contacts')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) {
        setMessage('Failed to load contacts')
        return
      }

      setContacts(data || [])
    } catch (error) {
      console.error('Error loading contacts:', error)
      setMessage('Failed to load contacts')
    } finally {
      setLoading(false)
    }
  }

  const onSubmit = async (data: ContactFormData) => {
    if (!user) return

    setSaving(true)
    setMessage('')

    try {
      const contactData = {
        ...data,
        user_id: user.id,
        is_verified: false,
      }

      let result
      if (editingContact) {
        // Update existing contact
        result = await supabase
          .from('emergency_contacts')
          .update(contactData)
          .eq('id', editingContact.id)
          .eq('user_id', user.id)
          .select()
          .single()
      } else {
        // Create new contact
        result = await supabase
          .from('emergency_contacts')
          .insert(contactData)
          .select()
          .single()
      }

      if (result.error) {
        setMessage('Failed to save contact')
        return
      }

      if (result.data) {
        setMessage(editingContact ? 'Contact updated successfully!' : 'Contact added successfully!')
        await loadContacts()
        resetForm()
        
        // Send verification email (placeholder for now)
        // In a real app, you'd implement email verification
        setTimeout(() => setMessage(''), 3000)
      }
    } catch (error) {
      console.error('Error saving contact:', error)
      setMessage('Failed to save contact')
    } finally {
      setSaving(false)
    }
  }

  const deleteContact = async (contactId: string) => {
    if (!user) return

    if (!confirm('Are you sure you want to delete this contact?')) {
      return
    }

    try {
      const { error } = await supabase
        .from('emergency_contacts')
        .delete()
        .eq('id', contactId)
        .eq('user_id', user.id)

      if (error) {
        setMessage('Failed to delete contact')
        return
      }

      setMessage('Contact deleted successfully')
      await loadContacts()
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      console.error('Error deleting contact:', error)
      setMessage('Failed to delete contact')
    }
  }

  const editContact = (contact: EmergencyContact) => {
    setEditingContact(contact)
    reset({
      name: contact.name,
      email: contact.email,
      phone: contact.phone || '',
      relationship: contact.relationship,
    })
    setShowForm(true)
  }

  const resetForm = () => {
    setShowForm(false)
    setEditingContact(null)
    reset()
  }

  const sendVerificationEmail = async (_contactId: string) => {
    // Placeholder for email verification
    // In a real app, you'd send an actual verification email
    setMessage('Verification email would be sent in a real implementation')
    setTimeout(() => setMessage(''), 3000)
  }

  if (loading) {
    return (
      <FadeIn className={cn("flex items-center justify-center p-12", className)}>
        <div className="text-center">
          <div className="relative">
            <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-6"></div>
            <div className="absolute inset-0 w-12 h-12 border-4 border-transparent border-t-purple-500 rounded-full animate-spin mx-auto"></div>
          </div>
          <p className="text-white/70 text-sm">Syncing your trusted contacts...</p>
        </div>
      </FadeIn>
    )
  }

  return (
    <div className={cn("min-h-screen bg-gradient-to-br from-zinc-950 via-black to-zinc-950 text-foreground overflow-hidden relative", className)} style={{background: '#0a0a0a'}}>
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

      <div className="max-w-6xl mx-auto space-y-8 relative z-10 p-6">
        {/* Header Section */}
        <FadeIn>
          <div className="text-center space-y-6 mb-20 relative">
            <SparkleEffect count={15} />
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 mb-6 backdrop-blur-sm">
              <OrbitingElements radius={30} duration={10}>
                <span className="h-10 w-10 text-white text-3xl">◇</span>
              </OrbitingElements>
            </div>
            <h1 className="text-6xl md:text-7xl font-extralight mb-8 tracking-wide text-white relative z-10" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
              <Shimmer>
                <span>Emergency </span>
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  <Typewriter 
                    text="Contacts"
                    delay={1}
                    speed={150}
                  />
                </span>
              </Shimmer>
            </h1>
            <AnimatedCard delay={0.2}>
              <p className="text-white/60 max-w-3xl mx-auto leading-relaxed text-xl" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                <Typewriter 
                  text="Your digital legacy guardians. These trusted contacts will receive your final messages and important documents when the time comes."
                  delay={2}
                  speed={30}
                />
              </p>
            </AnimatedCard>
          </div>
        </FadeIn>

      {/* Action Button */}
      <AnimatedCard delay={0.3}>
        <div className="flex justify-center">
          <MagneticButton>
            <button
              onClick={() => setShowForm(!showForm)}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-zinc-800 to-black text-white rounded-xl hover:from-zinc-700 hover:to-zinc-900 transition-all duration-300 backdrop-blur-sm border border-white/10 shadow-lg hover:shadow-white/10 text-lg transform hover:scale-105"
              style={{fontFamily: 'Space Grotesk, sans-serif'}}
            >
              <Shimmer>
                <span className="text-xl">{showForm ? '✕' : '+'}</span>
                {showForm ? 'Cancel' : 'Add Guardian'}
              </Shimmer>
            </button>
          </MagneticButton>
        </div>
      </AnimatedCard>

      {/* Status Messages */}
      {message && (
        <FadeIn delay={0.1}>
          <div className={cn(
            "p-4 rounded-lg border text-center font-medium",
            message.includes('success') 
              ? "bg-green-500/10 text-green-400 border-green-500/20"
              : "bg-red-500/10 text-red-400 border-red-500/20"
          )}>
            {message}
          </div>
        </FadeIn>
      )}

      {/* Add/Edit Form */}
      {showForm && (
        <SlideIn direction="right" delay={0.3}>
          <div className="p-8 bg-white/5 backdrop-blur-lg rounded-2xl relative overflow-hidden">
            <WaveEffect />
            <div className="space-y-6 relative z-10">
              <div className="text-center">
                <h3 className="text-2xl font-light text-white mb-2" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                  <Shimmer>
                    {editingContact ? 'Update Guardian' : 'Add New Guardian'}
                  </Shimmer>
                </h3>
                <p className="text-white/60 text-lg" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                  <Typewriter 
                    text={editingContact ? 'Modify guardian details' : 'Someone you trust with your digital legacy'}
                    delay={0.5}
                    speed={30}
                  />
                </p>
              </div>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <AnimatedCard delay={0.1}>
                    <div className="space-y-3">
                      <label htmlFor="name" className="block text-sm font-medium text-white/90" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                        Full Name *
                      </label>
                      <input
                        {...register('name')}
                        type="text"
                        id="name"
                        className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/30 transition-all duration-300"
                        placeholder="John Doe"
                        style={{fontFamily: 'Space Grotesk, sans-serif'}}
                      />
                      {errors.name && (
                        <p className="text-red-400 text-sm" style={{fontFamily: 'Space Grotesk, sans-serif'}}>{errors.name.message}</p>
                      )}
                    </div>
                  </AnimatedCard>

                  <AnimatedCard delay={0.2}>
                    <div className="space-y-3">
                      <label htmlFor="relationship" className="block text-sm font-medium text-white/90" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                        Relationship *
                      </label>
                      <input
                        {...register('relationship')}
                        type="text"
                        id="relationship"
                        className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/30 transition-all duration-300"
                        placeholder="Spouse, Child, Friend, etc."
                        style={{fontFamily: 'Space Grotesk, sans-serif'}}
                      />
                      {errors.relationship && (
                        <p className="text-red-400 text-sm" style={{fontFamily: 'Space Grotesk, sans-serif'}}>{errors.relationship.message}</p>
                      )}
                    </div>
                  </AnimatedCard>

                  <AnimatedCard delay={0.3}>
                    <div className="space-y-3">
                      <label htmlFor="email" className="block text-sm font-medium text-white/90" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                        Email Address *
                      </label>
                      <input
                        {...register('email')}
                        type="email"
                        id="email"
                        className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/30 transition-all duration-300"
                        placeholder="john@example.com"
                        style={{fontFamily: 'Space Grotesk, sans-serif'}}
                      />
                      {errors.email && (
                        <p className="text-red-400 text-sm" style={{fontFamily: 'Space Grotesk, sans-serif'}}>{errors.email.message}</p>
                      )}
                    </div>
                  </AnimatedCard>

                  <AnimatedCard delay={0.4}>
                    <div className="space-y-3">
                      <label htmlFor="phone" className="block text-sm font-medium text-white/90" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                        Phone Number
                      </label>
                      <input
                        {...register('phone')}
                        type="tel"
                        id="phone"
                        className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/30 transition-all duration-300"
                        placeholder="+1 (555) 123-4567"
                        style={{fontFamily: 'Space Grotesk, sans-serif'}}
                      />
                      {errors.phone && (
                        <p className="text-red-400 text-sm" style={{fontFamily: 'Space Grotesk, sans-serif'}}>{errors.phone.message}</p>
                      )}
                    </div>
                  </AnimatedCard>
                </div>

                <AnimatedCard delay={0.5}>
                  <div className="flex justify-end space-x-4 pt-6">
                    <MagneticButton>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="px-6 py-3 bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl text-white/70 hover:bg-white/10 hover:text-white transition-all duration-300"
                        style={{fontFamily: 'Space Grotesk, sans-serif'}}
                      >
                        Cancel
                      </button>
                    </MagneticButton>
                    <MagneticButton>
                      <button
                        type="submit"
                        disabled={saving}
                        className="px-8 py-3 bg-gradient-to-r from-zinc-800 to-black text-white rounded-xl hover:from-zinc-700 hover:to-zinc-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 backdrop-blur-sm border border-white/10 shadow-lg hover:shadow-white/10"
                        style={{fontFamily: 'Space Grotesk, sans-serif'}}
                      >
                        <Shimmer>
                          {saving ? 'Saving...' : (editingContact ? 'Update Guardian' : 'Add Guardian')}
                        </Shimmer>
                      </button>
                    </MagneticButton>
                  </div>
                </AnimatedCard>
              </form>
            </div>
          </div>
        </SlideIn>
      )}

      {/* Contacts Grid */}
      <div className="space-y-6">
        {contacts.length === 0 ? (
          <FadeIn delay={0.4}>
            <div className="p-12 text-center bg-white/5 backdrop-blur-lg rounded-2xl relative overflow-hidden">
              <SparkleEffect count={8} />
              <div className="space-y-6 relative z-10">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/5 mb-4 backdrop-blur-sm">
                  <OrbitingElements radius={30} duration={12}>
                    <span className="h-10 w-10 text-white/60 text-4xl flex items-center justify-center">◇</span>
                  </OrbitingElements>
                </div>
                <div>
                  <h3 className="text-2xl font-light text-white mb-2" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                    <Shimmer>No Guardians Yet</Shimmer>
                  </h3>
                  <p className="text-white/60 max-w-md mx-auto leading-relaxed text-lg" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                    <Typewriter 
                      text="Start building your circle of trust. Add the people who matter most to handle your digital legacy."
                      delay={1}
                      speed={20}
                    />
                  </p>
                </div>
                <MagneticButton>
                  <button
                    onClick={() => setShowForm(true)}
                    className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-zinc-800 to-black text-white rounded-xl hover:from-zinc-700 hover:to-zinc-900 transition-all duration-300 backdrop-blur-sm border border-white/10 shadow-lg hover:shadow-white/10 text-lg"
                    style={{fontFamily: 'Space Grotesk, sans-serif'}}
                  >
                    <span className="text-lg">+</span>
                    Add Your First Guardian
                  </button>
                </MagneticButton>
              </div>
            </div>
          </FadeIn>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contacts.map((contact, index) => (
              <FadeIn key={contact.id} delay={0.1 * index}>
                <div className="p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-white/20 hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
                  <WaveEffect />
                  <div className="space-y-4 relative z-10">
                    {/* Contact Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                          <OrbitingElements radius={20} duration={8}>
                            <span className="h-6 w-6 text-white text-2xl flex items-center justify-center">◇</span>
                          </OrbitingElements>
                        </div>
                        <div>
                          <h4 className="font-light text-white text-xl" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                            <Shimmer>{contact.name}</Shimmer>
                          </h4>
                          <p className="text-white/60 text-sm" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                            {contact.relationship}
                          </p>
                        </div>
                      </div>
                      
                      {/* Verification Status */}
                      <div className="flex items-center">
                        {contact.is_verified ? (
                          <div className="flex items-center text-green-400 bg-green-400/10 px-3 py-1 rounded-full backdrop-blur-sm">
                            <span className="mr-1">✓</span>
                            <span className="text-xs font-medium" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Verified</span>
                          </div>
                        ) : (
                          <div className="flex items-center text-yellow-400 bg-yellow-400/10 px-3 py-1 rounded-full backdrop-blur-sm">
                            <span className="mr-1">◉</span>
                            <span className="text-xs font-medium" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Pending</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Contact Details */}
                    <div className="space-y-3">
                      <div className="flex items-center text-white/70 text-sm" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                        <span className="mr-3 text-white/50">@</span>
                        <span className="truncate">{contact.email}</span>
                      </div>
                      {contact.phone && (
                        <div className="flex items-center text-white/70 text-sm" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                          <span className="mr-3 text-white/50">◈</span>
                          <span>{contact.phone}</span>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <div className="flex space-x-3">
                        {!contact.is_verified && (
                          <MagneticButton>
                            <button
                              onClick={() => sendVerificationEmail(contact.id)}
                              className="px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/20 rounded-lg text-white/70 hover:bg-white/10 hover:text-white text-xs transition-all duration-300"
                              style={{fontFamily: 'Space Grotesk, sans-serif'}}
                            >
                              Send Invite
                            </button>
                          </MagneticButton>
                        )}
                        <MagneticButton>
                          <button
                            onClick={() => editContact(contact)}
                            className="px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/20 rounded-lg text-white/70 hover:bg-white/10 hover:text-white text-xs transition-all duration-300"
                            style={{fontFamily: 'Space Grotesk, sans-serif'}}
                          >
                            Edit
                          </button>
                        </MagneticButton>
                      </div>
                      <MagneticButton>
                        <button
                          onClick={() => deleteContact(contact.id)}
                          className="px-3 py-2 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-lg transition-all duration-300 text-xs"
                          style={{fontFamily: 'Space Grotesk, sans-serif'}}
                        >
                          Delete
                        </button>
                      </MagneticButton>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </div>
    </div>
  )
}
