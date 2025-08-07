import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Plus, Trash2, Mail, Phone, User, CheckCircle, Clock } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import { cn } from '@/lib/utils'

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
      <div className={cn("flex items-center justify-center p-8", className)}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading contacts...</p>
        </div>
      </div>
    )
  }

  return (
    <div className={cn("max-w-4xl mx-auto", className)}>
      <div className="bg-card rounded-lg border p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Emergency Contacts</h2>
            <p className="text-muted-foreground mt-1">
              Add trusted contacts who will receive your digital will and messages
            </p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center bg-primary text-primary-foreground font-medium py-2 px-4 rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Contact
          </button>
        </div>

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

        {showForm && (
          <div className="bg-muted/50 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-medium text-foreground mb-4">
              {editingContact ? 'Edit Contact' : 'Add New Contact'}
            </h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1">
                    Full Name
                  </label>
                  <input
                    {...register('name')}
                    type="text"
                    id="name"
                    className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <p className="text-destructive text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="relationship" className="block text-sm font-medium text-foreground mb-1">
                    Relationship
                  </label>
                  <input
                    {...register('relationship')}
                    type="text"
                    id="relationship"
                    className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                    placeholder="Spouse, Child, Friend, etc."
                  />
                  {errors.relationship && (
                    <p className="text-destructive text-sm mt-1">{errors.relationship.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">
                    Email Address
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    id="email"
                    className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <p className="text-destructive text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1">
                    Phone Number (Optional)
                  </label>
                  <input
                    {...register('phone')}
                    type="tel"
                    id="phone"
                    className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                    placeholder="+1 (555) 123-4567"
                  />
                  {errors.phone && (
                    <p className="text-destructive text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 text-muted-foreground border border-border rounded-md hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-primary text-primary-foreground font-medium py-2 px-4 rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {saving ? 'Saving...' : (editingContact ? 'Update Contact' : 'Add Contact')}
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="space-y-4">
          {contacts.length === 0 ? (
            <div className="text-center py-8">
              <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No emergency contacts added yet</p>
              <p className="text-sm text-muted-foreground mt-1">
                Add trusted contacts who should receive your digital will
              </p>
            </div>
          ) : (
            contacts.map((contact) => (
              <div
                key={contact.id}
                className="flex items-center justify-between p-4 border border-border rounded-lg"
              >
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">{contact.name}</h4>
                    <p className="text-sm text-muted-foreground">{contact.relationship}</p>
                    <div className="flex items-center space-x-4 mt-1">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Mail className="h-3 w-3 mr-1" />
                        {contact.email}
                      </div>
                      {contact.phone && (
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Phone className="h-3 w-3 mr-1" />
                          {contact.phone}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex items-center">
                    {contact.is_verified ? (
                      <div className="flex items-center text-sm text-primary">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Verified
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="h-4 w-4 mr-1" />
                          Unverified
                        </div>
                        <button
                          onClick={() => sendVerificationEmail(contact.id)}
                          className="text-xs text-primary hover:text-primary/80"
                        >
                          Verify
                        </button>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => editContact(contact)}
                    className="text-muted-foreground hover:text-foreground p-1"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteContact(contact.id)}
                    className="text-destructive hover:text-destructive/80 p-1"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
