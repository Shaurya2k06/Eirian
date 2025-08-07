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
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden">
      <DotGrid />
      
      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-6">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn delay={0.2}>
            <div className="mb-12">
              <img 
                src="/eirian.png" 
                alt="Eirian" 
                className="h-24 w-24 mx-auto mb-8 logo-glow logo-hover" 
              />
            </div>
          </FadeIn>
          
          <FadeIn delay={0.4}>
            <h1 className="text-7xl md:text-9xl font-extralight mb-8 tracking-wider">
              <span className="animate-text-shimmer">EIRIAN</span>
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.6}>
            <p className="text-xl md:text-2xl text-secondary mb-16 font-light max-w-3xl mx-auto leading-relaxed">
              Enterprise-grade digital legacy platform with zero-knowledge encryption
            </p>
          </FadeIn>
          
          <FadeIn delay={0.8}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                onClick={onGetStarted}
                size="lg"
                className="text-lg font-medium"
              >
                Get Started
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="text-lg font-medium"
              >
                Learn More
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn delay={0.2}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              {stats.map((stat, index) => (
                <SlideIn key={index} direction={index % 2 === 0 ? "left" : "right"} delay={index * 0.1}>
                  <div className="text-center glass-border p-6 rounded-lg card-hover">
                    <div className="text-4xl md:text-5xl font-light mb-3 text-primary">
                      {stat.value}
                    </div>
                    <div className="text-secondary text-sm uppercase tracking-widest font-medium">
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
      <section className="relative z-10 py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn delay={0.2}>
            <div className="text-center mb-20">
              <h2 className="text-5xl md:text-6xl font-extralight mb-6 tracking-wide text-primary">
                Enterprise Security
              </h2>
              <p className="text-secondary text-xl font-light max-w-3xl mx-auto leading-relaxed">
                Production-grade digital legacy management with military-grade encryption
              </p>
            </div>
          </FadeIn>
          
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <FadeIn key={index} delay={0.4 + (index * 0.1)}>
                <GlowCard className="p-10 h-full">
                  <div className="space-y-6">
                    <h3 className="text-2xl font-light text-primary">
                      {feature.title}
                    </h3>
                    <p className="text-secondary leading-relaxed text-lg">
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
      <section className="relative z-10 py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn delay={0.2}>
            <BorderBeam className="p-16" duration={8}>
              <div className="space-y-8">
                <h2 className="text-4xl md:text-5xl font-extralight text-primary">
                  Secure Your Digital Legacy
                </h2>
                <p className="text-secondary text-xl font-light max-w-2xl mx-auto leading-relaxed">
                  Join thousands who trust Eirian with their most important digital assets
                </p>
                <div className="pt-6">
                  <Button 
                    onClick={onGetStarted}
                    size="lg"
                    className="text-lg font-medium"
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
      <footer className="relative z-10 py-16 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <FadeIn delay={0.2}>
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center space-x-4 mb-6 md:mb-0">
                <img src="/eirian.png" alt="Eirian" className="h-10 w-10 logo-glow" />
                <span className="text-xl font-light text-primary">Eirian</span>
              </div>
              <div className="text-muted text-sm font-light">
                © 2025 Eirian. Zero-knowledge digital legacy platform.
              </div>
            </div>
          </FadeIn>
        </div>
      </footer>
    </div>
  )
}