"use client"

import { Button } from "@/components/ui/button"
import { FadeIn, SlideIn, BorderBeam, DotGrid, GlowCard } from "@/components/magicui/animated-components"

interface LandingPageProps {
  onGetStarted: () => void
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const features = [
    {
      title: "Zero-Knowledge Encryption",
      description: "Military-grade security ensuring complete privacy",
    },
    {
      title: "Digital Legacy Management", 
      description: "Secure will creation and document storage",
    },
    {
      title: "Automated Distribution",
      description: "Intelligent delivery to designated contacts",
    },
    {
      title: "Activity Monitoring",
      description: "Sophisticated inactivity detection system",
    },
  ]

  const stats = [
    { value: "256-bit", label: "Encryption" },
    { value: "24/7", label: "Monitoring" },
    { value: "100%", label: "Private" },
    { value: "0", label: "Data Access" },
  ]

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      <DotGrid />
      
      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-6">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn delay={0.2}>
            <div className="mb-8">
              <img 
                src="/eirian.png" 
                alt="Eirian" 
                className="h-20 w-20 mx-auto mb-6 logo-glow logo-hover" 
              />
            </div>
          </FadeIn>
          
          <FadeIn delay={0.4}>
            <h1 className="text-6xl md:text-8xl font-light mb-6 tracking-tight">
              <span className="animate-text-shimmer">EIRIAN</span>
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.6}>
            <p className="text-xl md:text-2xl text-white/60 mb-12 font-light max-w-2xl mx-auto leading-relaxed">
              Secure digital legacy platform with zero-knowledge encryption
            </p>
          </FadeIn>
          
          <FadeIn delay={0.8}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={onGetStarted}
                size="lg"
                className="text-lg"
              >
                Get Started
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="text-lg"
              >
                Learn More
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn delay={0.2}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <SlideIn key={index} direction={index % 2 === 0 ? "left" : "right"} delay={index * 0.1}>
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-light mb-2 text-white">
                      {stat.value}
                    </div>
                    <div className="text-white/60 text-sm uppercase tracking-widest">
                      {stat.label}
                    </div>
                  </div>
                </SlideIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn delay={0.2}>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-light mb-4 tracking-tight">
                Production-Grade Security
              </h2>
              <p className="text-white/60 text-lg font-light max-w-2xl mx-auto">
                Enterprise-level digital legacy management
              </p>
            </div>
          </FadeIn>
          
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <FadeIn key={index} delay={0.4 + (index * 0.1)}>
                <GlowCard className="p-8 h-full">
                  <div className="space-y-4">
                    <h3 className="text-xl font-medium text-white">
                      {feature.title}
                    </h3>
                    <p className="text-white/60 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </GlowCard>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn delay={0.2}>
            <BorderBeam className="p-12" duration={6}>
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-light">
                  Secure Your Digital Legacy
                </h2>
                <p className="text-white/60 text-lg font-light max-w-xl mx-auto">
                  Join thousands who trust Eirian with their most important digital assets
                </p>
                <div className="pt-4">
                  <Button 
                    onClick={onGetStarted}
                    size="lg"
                    className="text-lg"
                  >
                    Start Now
                  </Button>
                </div>
              </div>
            </BorderBeam>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <FadeIn delay={0.2}>
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center space-x-3 mb-4 md:mb-0">
                <img src="/eirian.png" alt="Eirian" className="h-8 w-8 logo-glow" />
                <span className="text-lg font-light">Eirian</span>
              </div>
              <div className="text-white/40 text-sm">
                © 2025 Eirian. Zero-knowledge digital legacy platform.
              </div>
            </div>
          </FadeIn>
        </div>
      </footer>
    </div>
  )
}