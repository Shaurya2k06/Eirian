"use client"

import { Button } from "@/components/ui/button"
import { FadeIn, SlideIn, DotGrid, Shimmer, FloatingElements, MagneticButton, OrbitingElements, SparkleEffect, WaveEffect, Typewriter, GradientBorder, AnimatedCard, PulseRing } from "@/components/magicui/animated-components"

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
    <div className="relative min-h-screen bg-gradient-to-br from-zinc-950 via-black to-zinc-950 text-foreground overflow-hidden" style={{background: '#0a0a0a'}}>
      {/* INSANE Animated Background */}
      <div className="absolute inset-0" style={{background: '#0a0a0a'}}>
        <DotGrid className="opacity-20" dotSpacing={60} dotSize={1} />
        <FloatingElements count={15} />
        <SparkleEffect count={12} />
        <WaveEffect />
        
        {/* Multiple animated orbs with different effects */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse-subtle">
          <SparkleEffect count={6} />
        </div>
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-white/3 rounded-full blur-3xl animate-pulse-subtle" style={{animationDelay: '3s'}}>
          <OrbitingElements radius={40} duration={8} />
        </div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-white/4 rounded-full blur-2xl animate-pulse-subtle" style={{animationDelay: '6s'}}>
          
        </div>
      </div>
      
      {/* Hero Section with CRAZY MagicUI */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-6">
        <div className="max-w-5xl mx-auto text-center relative">
          <SparkleEffect count={20} className="opacity-60" />
          
          <FadeIn delay={0.2}>
            <div className="mb-16 relative">
              <OrbitingElements radius={80} duration={12}>
                <img 
                  src="/eirian.png" 
                  alt="Eirian" 
                  className="h-20 w-20 mx-auto mb-8 logo-glow logo-hover relative z-10" 
                />
              </OrbitingElements>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.4}>
            <div className="relative">
             
              <h1 className="text-8xl md:text-[10rem] font-extralight mb-12 tracking-wider relative z-10 logo-font">
                <Shimmer>
                  <span className="logo-font">
                    EIRIAN
                  </span>
                </Shimmer>
              </h1>
            </div>
          </FadeIn>
          
          <SlideIn direction="left" delay={0.6}>
            <AnimatedCard delay={0.2} className="mb-16">
              <p className="text-xl md:text-2xl text-gray-300 font-light max-w-4xl mx-auto leading-relaxed" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                <Typewriter 
                  text="Zero-knowledge digital legacy platform for the modern world"
                  delay={1.5}
                  speed={30}
                />
              </p>
            </AnimatedCard>
          </SlideIn>
          
          <FadeIn delay={0.8}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center relative">
              <SparkleEffect count={8} />
              <MagneticButton strength={15}>
                <Button 
                  variant="outline"
                  onClick={onGetStarted}
                  size="lg"
                  className="text-lg font-medium px-12 py-6 bg-gradient-to-r from-zinc-800/90 to-zinc-700/90 text-white border-2 border-white/30 hover:border-white/60 hover:bg-gradient-to-r hover:from-zinc-700/95 hover:to-zinc-600/95 backdrop-blur-xl hover:scale-110 transition-all duration-500 relative overflow-hidden group shadow-2xl hover:shadow-white/20"
                >
                  <SparkleEffect count={4} />
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-blue-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100"></div>
                  <span className="relative z-10 font-bold tracking-wide" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Get Started</span>
                </Button>
              </MagneticButton>
              <MagneticButton strength={15}>
                <Button 
                  variant="outline"
                  size="lg"
                  className="text-lg font-medium px-12 py-6 bg-gradient-to-r from-zinc-800/90 to-zinc-700/90 text-white border-2 border-white/30 hover:border-white/60 hover:bg-gradient-to-r hover:from-zinc-700/95 hover:to-zinc-600/95 backdrop-blur-xl hover:scale-110 transition-all duration-500 relative overflow-hidden group shadow-2xl hover:shadow-white/20"
                >
                  <SparkleEffect count={4} />
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-blue-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100"></div>
                  <span className="relative z-10 font-bold tracking-wide" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Learn More</span>
                </Button>
              </MagneticButton>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Stats Section with INSANE MagicUI */}
      <section className="relative z-10 py-32 px-6">
        <div className="max-w-6xl mx-auto relative">
         
          <SparkleEffect count={16} />
          
          <FadeIn delay={0.2}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              {stats.map((stat, index) => (
                <SlideIn key={index} direction={index % 2 === 0 ? "left" : "right"} delay={index * 0.1}>
                  <MagneticButton strength={10}>
                    <div className="text-center p-8 rounded-lg hover:bg-white/5 transition-all duration-300 group relative overflow-hidden">
                      <SparkleEffect count={4} />
                      <AnimatedCard delay={index * 0.1}>
                        <div className="text-6xl md:text-7xl font-light mb-4 text-white group-hover:scale-110 transition-transform duration-300 relative z-10">
                          <Shimmer>
                            <span>{stat.value}</span>
                          </Shimmer>
                        </div>
                        <div className="text-gray-400 text-sm uppercase tracking-widest font-medium relative z-10" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                          <Typewriter 
                            text={stat.label}
                            delay={2 + index * 0.2}
                            speed={100}
                          />
                        </div>
                      </AnimatedCard>
                      <OrbitingElements radius={30} duration={6 + index} />
                    </div>
                  </MagneticButton>
                </SlideIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Features Section with MAXIMUM MagicUI */}
      <section className="relative z-10 py-32 px-6">
        <div className="max-w-6xl mx-auto relative">
          <FloatingElements count={10} />
          
          
          <FadeIn delay={0.2}>
            <div className="text-center mb-20 relative">
              <SparkleEffect count={12} />
              <h2 className="text-6xl md:text-7xl font-extralight mb-8 tracking-wide text-white relative z-10" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                <Shimmer>
                  <span>Enterprise Security</span>
                </Shimmer>
              </h2>
              <SlideIn direction="right" delay={0.3}>
                <AnimatedCard delay={0.2}>
                  <p className="text-gray-400 text-xl font-light max-w-3xl mx-auto leading-relaxed" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                    <Typewriter 
                      text="Military-grade encryption for your digital legacy"
                      delay={2.5}
                      speed={40}
                    />
                  </p>
                </AnimatedCard>
              </SlideIn>
            </div>
          </FadeIn>
          
          <div className="grid md:grid-cols-2 gap-12">
            {features.map((feature, index) => (
              <FadeIn key={index} delay={0.4 + (index * 0.1)}>
                <MagneticButton strength={8}>
                  <div className="p-12 h-full hover:bg-white/5 rounded-lg transition-all duration-300 group relative overflow-hidden backdrop-blur-sm">
                    <SparkleEffect count={6} />
                    
                    <OrbitingElements radius={25} duration={8 + index} />
                    <div className="space-y-6 relative z-10">
                      <h3 className="text-2xl font-light text-white group-hover:text-gray-200 transition-colors duration-300" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                        <Shimmer>
                          <span>{feature.title}</span>
                        </Shimmer>
                      </h3>
                      <p className="text-gray-400 leading-relaxed text-lg group-hover:text-gray-300 transition-colors duration-300" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                        <Typewriter 
                          text={feature.description}
                          delay={3 + index * 0.5}
                          speed={25}
                        />
                      </p>
                    </div>
                  </div>
                </MagneticButton>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

     
      <section className="relative z-10 py-32 px-6">
        <div className="max-w-4xl mx-auto text-center relative">
          <SparkleEffect count={25} className="opacity-80" />
          <FloatingElements count={8} />
          
          
          <FadeIn delay={0.2}>
           
              <SparkleEffect count={15} />
              <WaveEffect className="opacity-25" />
              <div className="space-y-12 relative z-10">
                <SlideIn direction="left" delay={0.3}>
                  <h2 className="text-6xl md:text-7xl font-extralight text-white mb-8 relative" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                    <OrbitingElements radius={60} duration={15} />
                    <Shimmer>
                      <span>Secure Your Digital </span>
                      <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        <Typewriter 
                          text="Legacy"
                          delay={1}
                          speed={150}
                        />
                      </span>
                    </Shimmer>
                  </h2>
                </SlideIn>
                <SlideIn direction="right" delay={0.4}>
                  <AnimatedCard delay={0.3}>
                    <p className="text-gray-400 text-xl font-light max-w-2xl mx-auto leading-relaxed mb-12" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                      <Typewriter 
                        text="Join thousands who trust Eirian with their most important digital assets"
                        delay={2}
                        speed={30}
                      />
                    </p>
                  </AnimatedCard>
                </SlideIn>
                <FadeIn delay={0.6}>
                  <div className="relative">
                    <SparkleEffect count={8} />
                    <MagneticButton strength={25}>
                      <Button 
                        onClick={onGetStarted}
                        size="lg"
                        variant= 'outline'
                        className="text-xl font-medium px-16 py-8 bg-gradient-to-r from-zinc-800/90 to-zinc-700/90 text-white border-2 border-white/30 hover:border-white/60 hover:bg-gradient-to-r hover:from-zinc-700/95 hover:to-zinc-600/95 backdrop-blur-xl hover:scale-110 transition-all duration-500 relative overflow-hidden group shadow-2xl hover:shadow-white/20"
                      >
                        <SparkleEffect count={4} />
                        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-blue-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100"></div>
                        <span className="relative z-10 font-bold tracking-wide" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                          <Typewriter 
                            text="Start Now"
                            delay={4}
                            speed={100}
                          />
                        </span>
                      </Button>
                    </MagneticButton>
                  </div>
                </FadeIn>
              </div>
           
          </FadeIn>
        </div>
      </section>

      {/* Footer with MagicUI */}
      <footer className="relative z-10 py-16 px-6">
        <div className="max-w-6xl mx-auto relative">
          <SparkleEffect count={8} />
          <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8"></div>
          <FadeIn delay={0.2}>
            <div className="flex flex-col md:flex-row justify-between items-center">
              <SlideIn direction="left" delay={0.3}>
                <div className="flex items-center space-x-4 mb-6 md:mb-0 relative">
                  <OrbitingElements radius={30} duration={10}>
                    <img src="/eirian.png" alt="Eirian" className="h-10 w-10 logo-glow" />
                  </OrbitingElements>
                  <span className="text-xl font-light text-white" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                    <Shimmer>
                      <span>Eirian</span>
                    </Shimmer>
                  </span>
                </div>
              </SlideIn>
              <SlideIn direction="right" delay={0.4}>
                <div className="text-gray-500 text-sm font-light" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                  <Typewriter 
                    text="© 2025 Eirian. Zero-knowledge digital legacy platform."
                    delay={1}
                    speed={40}
                  />
                </div>
              </SlideIn>
            </div>
          </FadeIn>
        </div>
      </footer>
    </div>
  )
}