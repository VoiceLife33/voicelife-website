import { memo } from "react";
import { Button } from "@/components/ui/button";
import heroWaveBg from "@/assets/hero-wave-bg-v2.jpg";
import LazyVideo from "./LazyVideo";

const Hero = memo(() => {
  return (
    <section
      id="home"
      role="banner"
      aria-label="Hero section introducing Ambient Energy AI platform"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16"
      style={{
        backgroundImage: `url(${heroWaveBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundColor: "#0a1120",
      }}
    >
      {/* Dark overlay to ensure consistent dark background */}
      <div className="absolute inset-0 bg-[#0a1120]/50" />
      
      {/* FCC Compliance Banner - Subtle top banner */}
      <div 
        className="absolute top-0 left-0 right-0 z-20 bg-blue-950/80 backdrop-blur-md border-b border-blue-500/20 py-2"
        role="note"
        aria-label="Regulatory compliance notice"
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-2 text-xs text-blue-200">
            <svg className="w-4 h-4 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-medium">Regulatory Notice:</span>
            <span className="opacity-90">Pending FCC authorization. Not available for sale until authorized.</span>
          </div>
        </div>
      </div>
      
      {/* Brighter visible wave lines overlay */}
      <div className="absolute inset-0 opacity-60">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <defs>
            <linearGradient id="brightWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#1e4d7b', stopOpacity: 0.6 }} />
              <stop offset="50%" style={{ stopColor: '#2a6ba8', stopOpacity: 0.9 }} />
              <stop offset="100%" style={{ stopColor: '#1e4d7b', stopOpacity: 0.6 }} />
            </linearGradient>
          </defs>
          <path
            d="M0,200 Q400,120 800,200 T1600,200 T2400,200"
            stroke="url(#brightWave)"
            strokeWidth="2"
            fill="none"
            opacity="0.8"
          />
          <path
            d="M0,350 Q450,250 900,350 T1800,350 T2700,350"
            stroke="url(#brightWave)"
            strokeWidth="2"
            fill="none"
            opacity="0.7"
          />
          <path
            d="M0,500 Q350,400 700,500 T1400,500 T2100,500"
            stroke="url(#brightWave)"
            strokeWidth="1.5"
            fill="none"
            opacity="0.6"
          />
        </svg>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-[1.2fr,1fr] gap-8 lg:gap-16 items-start">
            {/* Left side - Content */}
            <div className="space-y-5 sm:space-y-6 text-center lg:text-left lg:pt-2">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold animate-fade-in leading-tight">
                <span className="text-primary block">AmbientSense AI:</span>
                <span className="block">The AI Platform for Perpetual Power</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed animate-slide-up text-foreground/90 max-w-3xl mx-auto lg:mx-0">
                Powered by the AmbientSense AI Platform, we deliver continuous, verifiable electricity by harnessing multi-spectrum ambient energy (RF signals, day-and-night solar) and transforming it into stable, secure DC power. This eliminates battery and cable failure points, guaranteeing near-100% device uptime for critical industrial, medical, and autonomous systems.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start animate-slide-up pt-2">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-[var(--glow)] transition-all"
                  asChild
                >
                  <a href="https://investor-presentation-1.ambient-energy.ai" target="_blank" rel="noopener noreferrer">
                    INVESTOR DECK 📄
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                  asChild
                >
                  <a href="#tech">
                    Explore Technology
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                  asChild
                >
                  <a href="/partnership">
                    Partnership Opportunities 🤝
                  </a>
                </Button>
              </div>
            </div>

            {/* Right side - Video */}
            <div className="relative animate-fade-in max-w-md mx-auto lg:mx-0 lg:ml-auto lg:mr-0">
              <div className="relative rounded-2xl overflow-hidden border-2 border-primary/30 hover:border-primary/60 bg-slate-950 shadow-[0_0_60px_rgba(59,130,246,0.4)] hover:shadow-[0_0_100px_rgba(59,130,246,0.8)] transition-all duration-500 hover:scale-[1.02]">
                <LazyVideo
                  className="w-full h-auto object-contain"
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster="/hero-x1-poster.jpg"
                  aria-label="AmbientSense AI powering critical devices"
                  src="https://storage.googleapis.com/ambient-energy/Product/AmbientConnect%20X1/Video%20/AmbientConnect%20Good%20.mp4"
                />
              </div>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

Hero.displayName = "Hero";

export default Hero;
