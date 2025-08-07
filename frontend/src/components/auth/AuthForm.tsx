import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuth } from '@/contexts/AuthContext'
import { cn } from '@/lib/utils'

const signInSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

const signUpSchema = signInSchema.extend({
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

type SignInData = z.infer<typeof signInSchema>
type SignUpData = z.infer<typeof signUpSchema>

interface AuthFormProps {
  className?: string
}

export function AuthForm({ className }: AuthFormProps) {
  const [isSignUp, setIsSignUp] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const { signIn, signUp } = useAuth()

  const signInForm = useForm<SignInData>({
    resolver: zodResolver(signInSchema),
  })

  const signUpForm = useForm<SignUpData>({
    resolver: zodResolver(signUpSchema),
  })

  const onSubmit = async (data: SignInData | SignUpData) => {
    setLoading(true)
    setMessage('')

    try {
      if (isSignUp && 'confirmPassword' in data) {
        const { error } = await signUp(data.email, data.password)
        if (error) {
          setMessage(error.message)
        } else {
          setMessage('Check your email for the confirmation link!')
        }
      } else {
        const { error } = await signIn(data.email, data.password)
        if (error) {
          setMessage(error.message)
        }
      }
    } catch (error) {
      setMessage('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  const toggleMode = () => {
    setIsSignUp(!isSignUp)
    setMessage('')
    signInForm.reset()
    signUpForm.reset()
  }

  return (
    <div className={cn("w-full max-w-md mx-auto", className)}>
      <div className="bg-card rounded-lg border p-6 shadow-sm">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-semibold text-foreground">
            {isSignUp ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="text-muted-foreground mt-2">
            {isSignUp 
              ? 'Create your digital will account' 
              : 'Sign in to your account'
            }
          </p>
        </div>

        <form onSubmit={isSignUp ? signUpForm.handleSubmit(onSubmit) : signInForm.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">
              Email
            </label>
            <input
              {...(isSignUp ? signUpForm.register('email') : signInForm.register('email'))}
              type="email"
              id="email"
              className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              placeholder="your@email.com"
            />
            {(isSignUp ? signUpForm.formState.errors.email : signInForm.formState.errors.email) && (
              <p className="text-destructive text-sm mt-1">
                {(isSignUp ? signUpForm.formState.errors.email?.message : signInForm.formState.errors.email?.message)}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-foreground mb-1">
              Password
            </label>
            <input
              {...(isSignUp ? signUpForm.register('password') : signInForm.register('password'))}
              type="password"
              id="password"
              className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              placeholder="••••••••"
            />
            {(isSignUp ? signUpForm.formState.errors.password : signInForm.formState.errors.password) && (
              <p className="text-destructive text-sm mt-1">
                {(isSignUp ? signUpForm.formState.errors.password?.message : signInForm.formState.errors.password?.message)}
              </p>
            )}
          </div>

          {isSignUp && (
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-foreground mb-1">
                Confirm Password
              </label>
              <input
                {...signUpForm.register('confirmPassword')}
                type="password"
                id="confirmPassword"
                className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                placeholder="••••••••"
              />
              {signUpForm.formState.errors.confirmPassword && (
                <p className="text-destructive text-sm mt-1">{signUpForm.formState.errors.confirmPassword.message}</p>
              )}
            </div>
          )}

          {message && (
            <div className={cn(
              "p-3 rounded-md text-sm",
              message.includes('error') || message.includes('Invalid') 
                ? "bg-destructive/10 text-destructive border border-destructive/20"
                : "bg-primary/10 text-primary border border-primary/20"
            )}>
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-primary-foreground font-medium py-2 px-4 rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Loading...' : (isSignUp ? 'Sign Up' : 'Sign In')}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={toggleMode}
            className="text-primary hover:text-primary/80 text-sm"
          >
            {isSignUp 
              ? 'Already have an account? Sign in' 
              : "Don't have an account? Sign up"
            }
          </button>
        </div>
      </div>
    </div>
  )
}
