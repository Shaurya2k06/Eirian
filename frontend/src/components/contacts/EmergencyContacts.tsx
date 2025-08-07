import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { HiPlus, HiTrash, HiMail, HiPhone, HiUser, HiCheckCircle, HiClock, HiPencil, HiShieldCheck } from 'react-icons/hi'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import { cn } from '@/lib/utils'
import { FadeIn, SlideIn, GlowCard, BorderBeam, Shimmer } from '@/components/magicui/animated-components'
import { Button } from '@/components/ui/button'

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
    <div className={cn("max-w-6xl mx-auto space-y-8", className)}>
      {/* Header Section */}
      <FadeIn>
        <div className="relative">
          <BorderBeam className="p-8" size={300} duration={4}>
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 mb-4">
                <HiShieldCheck className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-white">
                Emergency <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Contacts</span>
              </h1>
              <p className="text-white/60 max-w-2xl mx-auto leading-relaxed">
                Your digital legacy guardians. These trusted contacts will receive your final messages
                and important documents when the time comes.
              </p>
            </div>
          </BorderBeam>
        </div>
      </FadeIn>

      {/* Action Button */}
      <FadeIn delay={0.2}>
        <div className="flex justify-center">
          <Shimmer>
            <Button
              onClick={() => setShowForm(!showForm)}
              className="bg-white text-black hover:bg-white/90 font-semibold py-3 px-8 rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              <HiPlus className="h-5 w-5 mr-2" />
              {showForm ? 'Cancel' : 'Add Guardian'}
            </Button>
          </Shimmer>
        </div>
      </FadeIn>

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
          <GlowCard className="p-8" glowColor="#ffffff">
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {editingContact ? 'Update Guardian' : 'Add New Guardian'}
                </h3>
                <p className="text-white/60 text-sm">
                  {editingContact ? 'Modify guardian details' : 'Someone you trust with your digital legacy'}
                </p>
              </div>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FadeIn delay={0.1}>
                    <div className="space-y-2">
                      <label htmlFor="name" className="block text-sm font-medium text-white/90">
                        Full Name *
                      </label>
                      <input
                        {...register('name')}
                        type="text"
                        id="name"
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all duration-200"
                        placeholder="John Doe"
                      />
                      {errors.name && (
                        <p className="text-red-400 text-sm">{errors.name.message}</p>
                      )}
                    </div>
                  </FadeIn>

                  <FadeIn delay={0.2}>
                    <div className="space-y-2">
                      <label htmlFor="relationship" className="block text-sm font-medium text-white/90">
                        Relationship *
                      </label>
                      <input
                        {...register('relationship')}
                        type="text"
                        id="relationship"
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all duration-200"
                        placeholder="Spouse, Child, Friend, etc."
                      />
                      {errors.relationship && (
                        <p className="text-red-400 text-sm">{errors.relationship.message}</p>
                      )}
                    </div>
                  </FadeIn>

                  <FadeIn delay={0.3}>
                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-sm font-medium text-white/90">
                        Email Address *
                      </label>
                      <input
                        {...register('email')}
                        type="email"
                        id="email"
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all duration-200"
                        placeholder="john@example.com"
                      />
                      {errors.email && (
                        <p className="text-red-400 text-sm">{errors.email.message}</p>
                      )}
                    </div>
                  </FadeIn>

                  <FadeIn delay={0.4}>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="block text-sm font-medium text-white/90">
                        Phone Number
                      </label>
                      <input
                        {...register('phone')}
                        type="tel"
                        id="phone"
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all duration-200"
                        placeholder="+1 (555) 123-4567"
                      />
                      {errors.phone && (
                        <p className="text-red-400 text-sm">{errors.phone.message}</p>
                      )}
                    </div>
                  </FadeIn>
                </div>

                <FadeIn delay={0.5}>
                  <div className="flex justify-end space-x-4 pt-4">
                    <Button
                      type="button"
                      onClick={resetForm}
                      variant="outline"
                      className="border-white/20 text-white/70 hover:bg-white/5 hover:text-white px-6 py-2"
                    >
                      Cancel
                    </Button>
                    <Shimmer>
                      <Button
                        type="submit"
                        disabled={saving}
                        className="bg-white text-black hover:bg-white/90 font-semibold px-8 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {saving ? 'Saving...' : (editingContact ? 'Update Guardian' : 'Add Guardian')}
                      </Button>
                    </Shimmer>
                  </div>
                </FadeIn>
              </form>
            </div>
          </GlowCard>
        </SlideIn>
      )}

      {/* Contacts Grid */}
      <div className="space-y-6">
        {contacts.length === 0 ? (
          <FadeIn delay={0.4}>
            <GlowCard className="p-12 text-center">
              <div className="space-y-6">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/5 mb-4">
                  <HiUser className="h-10 w-10 text-white/60" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">No Guardians Yet</h3>
                  <p className="text-white/60 max-w-md mx-auto leading-relaxed">
                    Start building your circle of trust. Add the people who matter most to handle your digital legacy.
                  </p>
                </div>
                <Shimmer>
                  <Button
                    onClick={() => setShowForm(true)}
                    className="bg-white text-black hover:bg-white/90 font-semibold py-3 px-8 rounded-lg"
                  >
                    <HiPlus className="h-5 w-5 mr-2" />
                    Add Your First Guardian
                  </Button>
                </Shimmer>
              </div>
            </GlowCard>
          </FadeIn>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contacts.map((contact, index) => (
              <FadeIn key={contact.id} delay={0.1 * index}>
                <GlowCard className="p-6 hover:scale-[1.02] transition-transform duration-200">
                  <div className="space-y-4">
                    {/* Contact Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                          <HiUser className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white text-lg">{contact.name}</h4>
                          <p className="text-white/60 text-sm">{contact.relationship}</p>
                        </div>
                      </div>
                      
                      {/* Verification Status */}
                      <div className="flex items-center">
                        {contact.is_verified ? (
                          <div className="flex items-center text-green-400 bg-green-400/10 px-2 py-1 rounded-full">
                            <HiCheckCircle className="h-4 w-4 mr-1" />
                            <span className="text-xs font-medium">Verified</span>
                          </div>
                        ) : (
                          <div className="flex items-center text-yellow-400 bg-yellow-400/10 px-2 py-1 rounded-full">
                            <HiClock className="h-4 w-4 mr-1" />
                            <span className="text-xs font-medium">Pending</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Contact Details */}
                    <div className="space-y-2">
                      <div className="flex items-center text-white/70 text-sm">
                        <HiMail className="h-4 w-4 mr-2 text-white/50" />
                        <span className="truncate">{contact.email}</span>
                      </div>
                      {contact.phone && (
                        <div className="flex items-center text-white/70 text-sm">
                          <HiPhone className="h-4 w-4 mr-2 text-white/50" />
                          <span>{contact.phone}</span>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <div className="flex space-x-2">
                        {!contact.is_verified && (
                          <Button
                            onClick={() => sendVerificationEmail(contact.id)}
                            variant="outline"
                            size="sm"
                            className="border-white/20 text-white/70 hover:bg-white/5 hover:text-white text-xs px-3 py-1"
                          >
                            Send Invite
                          </Button>
                        )}
                        <Button
                          onClick={() => editContact(contact)}
                          variant="outline"
                          size="sm"
                          className="border-white/20 text-white/70 hover:bg-white/5 hover:text-white text-xs px-3 py-1"
                        >
                          Edit
                        </Button>
                      </div>
                      <Button
                        onClick={() => deleteContact(contact.id)}
                        variant="ghost"
                        size="sm"
                        className="text-red-400 hover:text-red-300 hover:bg-red-400/10 p-2"
                      >
                        <HiTrash className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </GlowCard>
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
