import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuth } from '@/contexts/AuthContext'
import { cn } from '@/lib/utils'
import { FadeIn, } from '@/components/magicui/animated-components'
import { Button } from '@/components/ui/button'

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
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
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
    <div className={cn("min-h-screen bg-gradient-to-br from-zinc-950 via-black to-zinc-950 text-foreground overflow-hidden flex items-center justify-center p-4", className)} style={{background: '#0a0a0a'}}>

      <div className="absolute inset-0" style={{background: '#0a0a0a'}}>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }} />
        </div>
        

        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse-subtle"></div>
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-white/3 rounded-full blur-3xl animate-pulse-subtle" style={{animationDelay: '3s'}}></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        <FadeIn>
          <div className="p-8 bg-white/5 rounded-lg backdrop-blur-xl shadow-2xl relative overflow-hidden">

            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>
            
            <div className="space-y-6 relative z-10">

              <div className="text-center space-y-3">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 mb-3 backdrop-blur-sm">
                  {isSignUp ? (
                    <span className="h-6 w-6 text-white text-lg">◇</span>
                  ) : (
                    <span className="h-6 w-6 text-white text-lg">◈</span>
                  )}
                </div>
                <h2 className="text-2xl font-bold text-white" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                  {isSignUp ? 'Create Account' : 'Welcome Back'}
                </h2>
                <p className="text-white/60 text-sm" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                  {isSignUp 
                    ? 'Secure your digital legacy today'
                    : 'Access your digital will platform'
                  }
                </p>
              </div>

              {message && (
                <FadeIn delay={0.1}>
                  <div className={cn(
                    "p-3 rounded-lg text-center text-xs font-medium backdrop-blur-sm",
                    message.includes('error') || message.includes('Invalid') 
                      ? "bg-red-500/10 text-red-400"
                      : "bg-green-500/10 text-green-400"
                  )} style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                    {message}
                  </div>
                </FadeIn>
              )}

              <form onSubmit={isSignUp ? signUpForm.handleSubmit(onSubmit) : signInForm.handleSubmit(onSubmit)} className="space-y-4">

                <FadeIn delay={0.2}>
                  <div className="space-y-1">
                    <label htmlFor="email" className="block text-xs font-medium text-white/90" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                      Email Address
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40">@</span>
                      <input
                        {...(isSignUp ? signUpForm.register('email') : signInForm.register('email'))}
                        type="email"
                        id="email"
                        className="w-full pl-10 pr-4 py-2.5 bg-white/5 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all duration-300 backdrop-blur-sm"
                        placeholder="your@email.com"
                        style={{fontFamily: 'Space Grotesk, sans-serif'}}
                      />
                    </div>
                    {((isSignUp ? signUpForm.formState.errors.email : signInForm.formState.errors.email)) && (
                      <p className="text-red-400 text-xs" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                        {(isSignUp ? signUpForm.formState.errors.email?.message : signInForm.formState.errors.email?.message)}
                      </p>
                    )}
                  </div>
                </FadeIn>


                <FadeIn delay={0.3}>
                  <div className="space-y-1">
                    <label htmlFor="password" className="block text-xs font-medium text-white/90" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                      Password
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40">◉</span>
                      <input
                        {...(isSignUp ? signUpForm.register('password') : signInForm.register('password'))}
                        type={showPassword ? "text" : "password"}
                        id="password"
                        className="w-full pl-10 pr-12 py-2.5 bg-white/5 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all duration-300 backdrop-blur-sm"
                        placeholder="Enter your password"
                        style={{fontFamily: 'Space Grotesk, sans-serif'}}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-white/60 transition-colors duration-200"
                      >
                        {showPassword ? <span className="text-white/60">◎</span> : <span className="text-white/60">◉</span>}
                      </button>
                    </div>
                    {((isSignUp ? signUpForm.formState.errors.password : signInForm.formState.errors.password)) && (
                      <p className="text-red-400 text-xs" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                        {(isSignUp ? signUpForm.formState.errors.password?.message : signInForm.formState.errors.password?.message)}
                      </p>
                    )}
                  </div>
                </FadeIn>


                {isSignUp && (
                  <FadeIn delay={0.4}>
                    <div className="space-y-1">
                      <label htmlFor="confirmPassword" className="block text-xs font-medium text-white/90" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                        Confirm Password
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40">◉</span>
                        <input
                          {...signUpForm.register('confirmPassword')}
                          type={showConfirmPassword ? "text" : "password"}
                          id="confirmPassword"
                          className="w-full pl-10 pr-12 py-2.5 bg-white/5 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all duration-300 backdrop-blur-sm"
                          placeholder="Confirm your password"
                          style={{fontFamily: 'Space Grotesk, sans-serif'}}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-white/60 transition-colors duration-200"
                        >
                          {showConfirmPassword ? <span className="text-white/60">◎</span> : <span className="text-white/60">◉</span>}
                        </button>
                      </div>
                      {signUpForm.formState.errors.confirmPassword && (
                        <p className="text-red-400 text-xs" style={{fontFamily: 'Space Grotesk, sans-serif'}}>{signUpForm.formState.errors.confirmPassword.message}</p>
                      )}
                    </div>
                  </FadeIn>
                )}

                <FadeIn delay={0.5}>
                  <Button
                    type="submit"
                    disabled={loading}
                    variant="outline"
                    className="w-full !bg-gradient-to-r !from-zinc-800/90 !to-zinc-700/90 !text-white hover:!bg-gradient-to-r hover:!from-zinc-700/95 hover:!to-zinc-600/95 !backdrop-blur-xl hover:!scale-105 !transition-all !duration-500 relative overflow-hidden group !shadow-2xl hover:!shadow-white/20 font-bold py-2.5 px-6 rounded-lg !border-0"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-blue-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100"></div>
                    <span className="relative z-10" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                      {loading ? (
                        <div className="flex items-center justify-center">
                          <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin mr-2"></div>
                          Processing...
                        </div>
                      ) : (
                        isSignUp ? 'Create Account' : 'Sign In'
                      )}
                    </span>
                  </Button>
                </FadeIn>
              </form>

      
              <FadeIn delay={0.6}>
                <div className="text-center">
                  <button
                    type="button"
                    onClick={toggleMode}
                    className="text-white/60 hover:text-white transition-colors  duration-300 text-xs hover:scale-105 transform"
                    style={{fontFamily: 'Space Grotesk, sans-serif'}}
                  >
                    {isSignUp 
                      ? 'Already have an account? Sign in' 
                      : "Don't have an account? Sign up"
                    }
                  </button>
                </div>
              </FadeIn>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  )
}
