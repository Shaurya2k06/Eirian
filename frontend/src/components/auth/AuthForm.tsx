import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuth } from '@/contexts/AuthContext'
import { cn } from '@/lib/utils'
import { FadeIn, SlideIn, GlowCard, BorderBeam, Shimmer } from '@/components/magicui/animated-components'
import { HiMail, HiLockClosed, HiEye, HiEyeOff, HiShieldCheck, HiUserAdd } from 'react-icons/hi'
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
    <div className={cn("min-h-screen bg-black flex items-center justify-center p-4", className)}>
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black opacity-90" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <FadeIn>
          <BorderBeam className="p-8" size={250} duration={5}>
            <div className="space-y-8">
              {/* Header */}
              <div className="text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 mb-4">
                  {isSignUp ? (
                    <HiUserAdd className="h-8 w-8 text-white" />
                  ) : (
                    <HiShieldCheck className="h-8 w-8 text-white" />
                  )}
                </div>
                <h2 className="text-2xl font-bold text-white">
                  {isSignUp ? 'Create Account' : 'Welcome Back'}
                </h2>
                <p className="text-white/60 text-sm">
                  {isSignUp 
                    ? 'Secure your digital legacy today'
                    : 'Access your digital will platform'
                  }
                </p>
              </div>

              {/* Status Messages */}
              {message && (
                <FadeIn delay={0.1}>
                  <div className={cn(
                    "p-4 rounded-lg border text-center text-sm font-medium",
                    message.includes('error') || message.includes('Invalid') 
                      ? "bg-red-500/10 text-red-400 border-red-500/20"
                      : "bg-green-500/10 text-green-400 border-green-500/20"
                  )}>
                    {message}
                  </div>
                </FadeIn>
              )}

              {/* Form */}
              <form onSubmit={isSignUp ? signUpForm.handleSubmit(onSubmit) : signInForm.handleSubmit(onSubmit)} className="space-y-6">
                {/* Email Field */}
                <FadeIn delay={0.2}>
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-sm font-medium text-white/90">
                      Email Address
                    </label>
                    <div className="relative">
                      <HiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/40" />
                      <input
                        {...(isSignUp ? signUpForm.register('email') : signInForm.register('email'))}
                        type="email"
                        id="email"
                        className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all duration-200"
                        placeholder="your@email.com"
                      />
                    </div>
                    {((isSignUp ? signUpForm.formState.errors.email : signInForm.formState.errors.email)) && (
                      <p className="text-red-400 text-sm">
                        {(isSignUp ? signUpForm.formState.errors.email?.message : signInForm.formState.errors.email?.message)}
                      </p>
                    )}
                  </div>
                </FadeIn>

                {/* Password Field */}
                <FadeIn delay={0.3}>
                  <div className="space-y-2">
                    <label htmlFor="password" className="block text-sm font-medium text-white/90">
                      Password
                    </label>
                    <div className="relative">
                      <HiLockClosed className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/40" />
                      <input
                        {...(isSignUp ? signUpForm.register('password') : signInForm.register('password'))}
                        type={showPassword ? "text" : "password"}
                        id="password"
                        className="w-full pl-10 pr-12 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all duration-200"
                        placeholder="Enter your password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-white/60"
                      >
                        {showPassword ? <HiEyeOff className="h-5 w-5" /> : <HiEye className="h-5 w-5" />}
                      </button>
                    </div>
                    {((isSignUp ? signUpForm.formState.errors.password : signInForm.formState.errors.password)) && (
                      <p className="text-red-400 text-sm">
                        {(isSignUp ? signUpForm.formState.errors.password?.message : signInForm.formState.errors.password?.message)}
                      </p>
                    )}
                  </div>
                </FadeIn>

                {/* Confirm Password Field (Sign Up Only) */}
                {isSignUp && (
                  <FadeIn delay={0.4}>
                    <div className="space-y-2">
                      <label htmlFor="confirmPassword" className="block text-sm font-medium text-white/90">
                        Confirm Password
                      </label>
                      <div className="relative">
                        <HiLockClosed className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/40" />
                        <input
                          {...signUpForm.register('confirmPassword')}
                          type={showConfirmPassword ? "text" : "password"}
                          id="confirmPassword"
                          className="w-full pl-10 pr-12 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all duration-200"
                          placeholder="Confirm your password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-white/60"
                        >
                          {showConfirmPassword ? <HiEyeOff className="h-5 w-5" /> : <HiEye className="h-5 w-5" />}
                        </button>
                      </div>
                      {signUpForm.formState.errors.confirmPassword && (
                        <p className="text-red-400 text-sm">{signUpForm.formState.errors.confirmPassword.message}</p>
                      )}
                    </div>
                  </FadeIn>
                )}

                {/* Submit Button */}
                <FadeIn delay={0.5}>
                  <Shimmer>
                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-white text-black hover:bg-white/90 font-semibold py-3 px-6 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <div className="flex items-center justify-center">
                          <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin mr-2"></div>
                          Processing...
                        </div>
                      ) : (
                        isSignUp ? 'Create Account' : 'Sign In'
                      )}
                    </Button>
                  </Shimmer>
                </FadeIn>
              </form>

              {/* Toggle Mode */}
              <FadeIn delay={0.6}>
                <div className="text-center">
                  <button
                    type="button"
                    onClick={toggleMode}
                    className="text-white/60 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {isSignUp 
                      ? 'Already have an account? Sign in' 
                      : "Don't have an account? Sign up"
                    }
                  </button>
                </div>
              </FadeIn>
            </div>
          </BorderBeam>
        </FadeIn>
      </div>
    </div>
  )
}
