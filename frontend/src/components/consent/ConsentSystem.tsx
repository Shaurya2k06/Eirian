import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { HiCheckCircle as CheckCircle, HiClock as Clock, HiMail as Mail, HiUser as User, HiCalendar as Calendar, HiEye as Eye } from 'react-icons/hi'
import { FadeIn } from '@/components/magicui/animated-components'
import { format } from 'date-fns'
import { cn } from '@/lib/utils'

interface ConsentLog {
  id: string
  contact_name: string
  contact_email: string
  action_type: 'will_delivered' | 'document_accessed' | 'message_sent' | 'verification_sent'
  timestamp: string
  status: 'pending' | 'delivered' | 'acknowledged' | 'failed'
  details?: string
}

interface DeliveryRecord {
  id: string
  user_id: string
  contact_id: string
  message: string
  delivery_status: 'pending' | 'sent' | 'failed'
  sent_at?: string
  created_at: string
}

export function ConsentSystem() {
  const { user } = useAuth()
  const [logs, setLogs] = useState<ConsentLog[]>([])
  const [deliveryRecords, setDeliveryRecords] = useState<DeliveryRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'logs' | 'deliveries'>('logs')

  useEffect(() => {
    if (user) {
      loadConsentData()
    }
  }, [user])

  const loadConsentData = async () => {
    if (!user) return

    setLoading(true)
    try {
      // Load delivery records
      const { data: messages, error: messagesError } = await supabase
        .from('messages')
        .select(`
          *,
          emergency_contacts (
            name,
            email
          )
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (messagesError) {
        console.error('Error loading messages:', messagesError)
      }

      setDeliveryRecords(messages || [])

      // Generate mock consent logs for demo
      const mockLogs: ConsentLog[] = [
        {
          id: '1',
          contact_name: 'John Doe',
          contact_email: 'john@example.com',
          action_type: 'verification_sent',
          timestamp: new Date(Date.now() - 86400000).toISOString(),
          status: 'delivered',
          details: 'Email verification sent and confirmed'
        },
        {
          id: '2',
          contact_name: 'Jane Smith',
          contact_email: 'jane@example.com',
          action_type: 'will_delivered',
          timestamp: new Date(Date.now() - 172800000).toISOString(),
          status: 'acknowledged',
          details: 'Digital will successfully delivered and acknowledged'
        },
        {
          id: '3',
          contact_name: 'Mike Johnson',
          contact_email: 'mike@example.com',
          action_type: 'document_accessed',
          timestamp: new Date(Date.now() - 259200000).toISOString(),
          status: 'delivered',
          details: 'Emergency document accessed from vault'
        }
      ]

      setLogs(mockLogs)
    } catch (error) {
      console.error('Error loading consent data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
      case 'acknowledged':
        return 'text-green-600 bg-green-100'
      case 'pending':
        return 'text-yellow-600 bg-yellow-100'
      case 'failed':
        return 'text-red-600 bg-red-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getActionIcon = (actionType: string) => {
    switch (actionType) {
      case 'will_delivered':
        return CheckCircle
      case 'document_accessed':
        return Eye
      case 'message_sent':
        return Mail
      case 'verification_sent':
        return User
      default:
        return Clock
    }
  }

  const getActionLabel = (actionType: string) => {
    switch (actionType) {
      case 'will_delivered':
        return 'Will Delivered'
      case 'document_accessed':
        return 'Document Accessed'
      case 'message_sent':
        return 'Message Sent'
      case 'verification_sent':
        return 'Verification Sent'
      default:
        return 'Unknown Action'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading consent logs...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-card rounded-lg border p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-foreground">Consent & Delivery Logs</h2>
          <p className="text-muted-foreground mt-1">
            Track all interactions and deliveries to your emergency contacts
          </p>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-muted rounded-lg p-1 mb-6">
          <Button
            variant={activeTab === 'logs' ? "default" : "ghost"}
            onClick={() => setActiveTab('logs')}
            className="flex-1"
          >
            Consent Logs
          </Button>
          <Button
            variant={activeTab === 'deliveries' ? "default" : "ghost"}
            onClick={() => setActiveTab('deliveries')}
            className="flex-1"
          >
            Message Deliveries
          </Button>
        </div>

        {/* Consent Logs Tab */}
        {activeTab === 'logs' && (
          <div className="space-y-4">
            {logs.length === 0 ? (
              <FadeIn>
                <div className="text-center py-12">
                  <Clock className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">No consent logs yet</h3>
                  <p className="text-muted-foreground">
                    Consent and delivery logs will appear here as your emergency contacts interact with your content
                  </p>
                </div>
              </FadeIn>
            ) : (
              logs.map((log, index) => {
                const ActionIcon = getActionIcon(log.action_type)
                return (
                  <FadeIn key={log.id} delay={0.1 * index}>
                    <div className="bg-muted/50 rounded-lg border p-6">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <ActionIcon className="h-5 w-5 text-primary" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="text-lg font-medium text-foreground">
                              {getActionLabel(log.action_type)}
                            </h3>
                            <span className={cn(
                              "px-2 py-1 rounded-full text-xs font-medium",
                              getStatusColor(log.status)
                            )}>
                              {log.status.charAt(0).toUpperCase() + log.status.slice(1)}
                            </span>
                          </div>
                          <div className="text-sm text-muted-foreground mb-2">
                            <div className="flex items-center space-x-4">
                              <span>Contact: {log.contact_name}</span>
                              <span>Email: {log.contact_email}</span>
                            </div>
                          </div>
                          {log.details && (
                            <p className="text-sm text-muted-foreground mb-2">
                              {log.details}
                            </p>
                          )}
                          <div className="flex items-center text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3 mr-1" />
                            {format(new Date(log.timestamp), 'PPP p')}
                          </div>
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                )
              })
            )}
          </div>
        )}

        {/* Message Deliveries Tab */}
        {activeTab === 'deliveries' && (
          <div className="space-y-4">
            {deliveryRecords.length === 0 ? (
              <FadeIn>
                <div className="text-center py-12">
                  <Mail className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">No messages sent yet</h3>
                  <p className="text-muted-foreground">
                    Message delivery records will appear here when your emergency protocols are triggered
                  </p>
                </div>
              </FadeIn>
            ) : (
              deliveryRecords.map((record, index) => (
                <FadeIn key={record.id} delay={0.1 * index}>
                  <div className="bg-muted/50 rounded-lg border p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <Mail className="h-5 w-5 text-primary" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="text-lg font-medium text-foreground">
                            Emergency Message
                          </h3>
                          <span className={cn(
                            "px-2 py-1 rounded-full text-xs font-medium",
                            getStatusColor(record.delivery_status)
                          )}>
                            {record.delivery_status.charAt(0).toUpperCase() + record.delivery_status.slice(1)}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2 truncate">
                          {record.message}
                        </p>
                        <div className="flex items-center text-xs text-muted-foreground space-x-4">
                          <div className="flex items-center">
                            <Calendar className="h-3 w-3 mr-1" />
                            Created: {format(new Date(record.created_at), 'PPP')}
                          </div>
                          {record.sent_at && (
                            <div className="flex items-center">
                              <Mail className="h-3 w-3 mr-1" />
                              Sent: {format(new Date(record.sent_at), 'PPP')}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}
