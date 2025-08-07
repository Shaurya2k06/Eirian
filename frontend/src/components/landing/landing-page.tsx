"use client"

import { motion } from "framer-motion"
import { Shield, FileText, Users, Clock, Lock, Mail, Eye, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FadeIn, SlideIn } from "@/components/magicui/animated-components"
import { GlowCard } from "@/components/magicui/magic-card"
import { BorderBeam, Shimmer } from "@/components/magicui/border-beam"

interface LandingPageProps {
  onGetStarted: () => void
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const features = [
    {
      icon: Shield,
      title: "Military-Grade Security",
      description: "Zero-knowledge encryption ensures only you can access your data. Even we can't see it.",
    },
    {
      icon: FileText,
      title: "Digital Will Creation",
      description: "Write, edit, and manage your digital will with our intuitive rich text editor.",
    },
    {
      icon: Users,
      title: "Emergency Contacts",
      description: "Designate trusted contacts who will receive your final messages when needed.",
    },
    {
      icon: Clock,
      title: "Inactivity Monitoring",
      description: "Automatic triggers based on your activity patterns ensure your wishes are fulfilled.",
    },
    {
      icon: Lock,
      title: "Document Vault",
      description: "Securely store important documents, photos, and files for your loved ones.",
    },
    {
      icon: Mail,
      title: "Automated Delivery",
      description: "Your messages and documents are delivered automatically to designated contacts.",
    },
  ]

  const stats = [
    { value: "256-bit", label: "Encryption" },
    { value: "24/7", label: "Monitoring" },
    { value: "100%", label: "Private" },
    { value: "Instant", label: "Delivery" },
  ]

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black opacity-90" />
        
        {/* Animated background grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <FadeIn delay={0.2}>
            <motion.div
              className="inline-block mb-6"
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.02, 1]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            >
              <div className="p-4 rounded-full bg-white/5 border border-white/10">
                <Shield className="h-16 w-16 text-white" />
              </div>
            </motion.div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-gray-300 to-white bg-clip-text text-transparent">
              Eirian
            </h1>
          </FadeIn>

          <FadeIn delay={0.6}>
            <p className="text-2xl md:text-3xl font-light mb-4 text-gray-300">
              Digital Will & Emergency Contact Platform
            </p>
          </FadeIn>

          <FadeIn delay={0.8}>
            <p className="text-lg md:text-xl mb-12 text-gray-400 max-w-3xl mx-auto">
              Secure your digital legacy with encrypted wills, emergency protocols, 
              and automated delivery to your loved ones when it matters most.
            </p>
          </FadeIn>

          <FadeIn delay={1.0}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Shimmer className="group">
                <Button
                  onClick={onGetStarted}
                  size="lg"
                  className="bg-white text-black hover:bg-gray-100 px-8 py-4 text-lg font-medium group-hover:scale-105 transition-transform"
                >
                  <Zap className="h-5 w-5 mr-2" />
                  Start Building Your Legacy
                </Button>
              </Shimmer>
              
              <Button
                variant="outline"
                size="lg"
                className="border-white/20 text-white hover:bg-white/10 px-8 py-4 text-lg"
              >
                <Eye className="h-5 w-5 mr-2" />
                Watch Demo
              </Button>
            </div>
          </FadeIn>
        </div>

        {/* Floating elements */}
        <motion.div
          className="absolute top-20 left-10 h-2 w-2 bg-white rounded-full opacity-60"
          animate={{
            y: [-10, 10, -10],
            opacity: [0.6, 1, 0.6]
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-40 right-20 h-1 w-1 bg-white rounded-full opacity-40"
          animate={{
            y: [10, -10, 10],
            opacity: [0.4, 0.8, 0.4]
          }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
        />
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <FadeIn key={stat.label} delay={0.2 * index}>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 text-sm md:text-base">
                    {stat.label}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                Built for Your Peace of Mind
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                Every feature designed with security, privacy, and reliability at its core
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <SlideIn
                key={feature.title}
                direction={index % 2 === 0 ? "left" : "right"}
                delay={0.2 * index}
              >
                <GlowCard className="group relative overflow-hidden">
                  <div className="relative p-8 h-full">
                    <BorderBeam
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      size={200}
                      duration={12}
                      delay={index * 2}
                    />
                    
                    <div className="mb-6">
                      <div className="h-12 w-12 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                        <feature.icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-semibold text-white mb-4">
                      {feature.title}
                    </h3>
                    
                    <p className="text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </GlowCard>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Your Legacy Awaits
            </h2>
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Join thousands who trust Eirian to protect their digital legacy. 
              Start your journey today with military-grade security.
            </p>
            
            <Shimmer className="inline-block group">
              <Button
                onClick={onGetStarted}
                size="lg"
                className="bg-white text-black hover:bg-gray-100 px-12 py-6 text-xl font-medium group-hover:scale-105 transition-transform"
              >
                Begin Your Digital Will
              </Button>
            </Shimmer>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
