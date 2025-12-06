import { useState, useRef } from "react";
import { CheckCircle2, Cpu, Gauge, BatteryCharging, Radio, Shield, Sparkles, ArrowRight, Waves, Eye, Volume2, Pause } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

// Simple badge component
const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/10 border border-white/20 backdrop-blur">
    {children}
  </span>
);

// Simple card
const Card = ({ title, icon: Icon, children }: { title: string; icon?: React.ElementType; children: React.ReactNode }) => (
  <div className="rounded-2xl p-6 bg-white/5 shadow-sm border border-white/10 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] hover:border-blue-400/50">
    <div className="flex items-center gap-3 mb-3">
      {Icon && <Icon className="w-5 h-5 text-blue-400" aria-hidden />}
      <h3 className="text-lg font-semibold leading-tight text-zinc-100">{title}</h3>
    </div>
    <div className="text-sm text-zinc-300">{children}</div>
  </div>
);

export default function AmbientSenseAI() {
  const [showPreview, setShowPreview] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Background gradient */}
      <div className="fixed inset-0 -z-10" style={{background: 'linear-gradient(to bottom, #0A1A2F 0%, #1E3A5F 50%, #E0F2FE 100%)'}}></div>
      {/* Grid overlay */}
      <div className="fixed inset-0 -z-[9]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
        backgroundSize: '48px 48px'
      }}></div>
      
      <div className="relative text-zinc-50">
        <Header />
        
        {/* HERO */}
        <header className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-12 sm:pt-28">
          <div className="flex flex-col items-start gap-6">
            <Badge>
              <Waves className="w-3.5 h-3.5 mr-1.5" /> Continuous Wireless Power • Sub‑6 GHz RF • Edge AI
            </Badge>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05]">
              Next‑Generation <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">AI Power Management</span>
            </h1>
            <p className="max-w-2xl text-lg sm:text-xl text-zinc-300">
              AmbientSense AI learns from real‑world conditions to orchestrate power across devices—adapting to demand, environment, and usage patterns for maximum efficiency and seamless, cable‑free charging.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button 
                size="lg"
                onClick={toggleAudio}
                className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 bg-blue-500 text-white shadow-sm hover:bg-blue-600 hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] transition-all duration-300"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                {isPlaying ? "Pause" : "Play"} 90 Second Overview
              </Button>
              <Button 
                size="lg"
                onClick={() => setShowPreview(!showPreview)}
                className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 bg-white text-zinc-900 shadow-sm hover:bg-zinc-100 transition-colors"
              >
                <Eye className="w-5 h-5" />
                {showPreview ? 'Hide Technical Specs' : 'Technical Specs'}
              </Button>
              <a href="#demo" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 bg-white/10 border border-white/20 hover:bg-white/20 transition-colors">
                See Interactive Demo <ArrowRight className="w-4 w-4" />
              </a>
              <a href="/partnership" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 bg-white/10 border border-white/20 hover:bg-white/20 transition-colors">
                Partner with Us
              </a>
            </div>
            <audio 
              ref={audioRef} 
              src="/ambientsense-ai-overview.mp3"
              onEnded={() => setIsPlaying(false)}
            />
            <div className="flex items-center gap-4 pt-2">
              <Badge>Space42</Badge>
              <Badge>Yahsat</Badge>
              <Badge>Starlink</Badge>
              <Badge>Sub‑6 GHz RF</Badge>
            </div>
          </div>
        </div>

        {/* Technical Specifications Preview */}
        {showPreview && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="mt-12 max-w-6xl mx-auto overflow-hidden px-6"
          >
            <div className="bg-white/5 rounded-2xl p-8 border border-white/10 backdrop-blur-sm">
              <h2 className="text-2xl font-semibold mb-4 text-center">AmbientSense AI Technical Specifications</h2>
              <p className="text-zinc-300 text-lg mb-6 text-center">
                Comprehensive technical documentation for the next-generation AI power management platform
              </p>
              
              {/* How It Works */}
              <div className="mb-8 max-w-4xl mx-auto">
                <h3 className="text-xl font-bold mb-4">How AmbientSense AI Works</h3>
                <div className="space-y-4 text-zinc-300">
                  <p>
                    AmbientSense AI represents the next generation of intelligent power management systems, utilizing evolutionary machine learning algorithms to continuously optimize energy distribution across devices and applications.
                  </p>
                  <p>
                    The system learns from billions of data points, adapting in real-time to user behavior, environmental conditions, and device requirements to deliver unprecedented efficiency gains while maintaining optimal performance.
                  </p>
                  <p>
                    Through predictive analytics and adaptive harvesting techniques, AmbientSense AI can anticipate power needs before they arise, ensuring seamless operation even in challenging conditions.
                  </p>
                </div>
              </div>
              
              {/* PDF Preview */}
              <div className="mt-8 mb-6">
                <iframe
                  src="https://docs.google.com/viewer?url=https://storage.googleapis.com/ambient-energy/Product/AmbientSense%20AI/Technical%20Specifications_%20AmbientSense%20AI%20Platform%20and%20Logic.pdf&embedded=true"
                  className="w-full rounded-lg border border-white/10"
                  style={{ height: '600px' }}
                  title="AmbientSense AI Technical Specifications"
                />
              </div>
            </div>
          </motion.div>
        )}
      </header>

      {/* FOUNDATIONAL PLATFORM */}
      <section className="relative mx-auto max-w-7xl px-6 py-16">
        {/* Subtle gradient overlay for blend */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20 pointer-events-none" />
        
        <div className="relative mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-zinc-100">AmbientSense AI: The Foundational Platform</h2>
          <p className="text-lg text-zinc-300 max-w-3xl">
            The AmbientSense AI Platform is the IP moat and orchestration layer that extracts efficiency and verifiability from chaotic environments. It functions as the <span className="italic">brain</span> of a global wireless power network.
          </p>
        </div>
        
        <div className="relative grid lg:grid-cols-2 gap-8 items-start">
          {/* Left: Feature Cards */}
          <div className="space-y-4">
            <Card title="Multi-Spectrum Harvesting" icon={Radio}>
              RF, 5G, Satellite, and Day-&-Night Solar blended in real time for maximum capture.
            </Card>
            <Card title="AI Orchestration" icon={Cpu}>
              Predictive load balancing, fault recovery, and +10-20% efficiency over non-AI systems.
            </Card>
            <Card title="Verifiable Delivery" icon={CheckCircle2}>
              ISO 20022-aligned, immutable power logs for auditable uptime.
            </Card>
            <Card title="Advanced Security" icon={Shield}>
              Post-quantum cryptography (NIST PQC) and QKD for real-time eavesdrop detection.
            </Card>
          </div>
          
          {/* Right: Video Diagram */}
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md">
            <div className="relative aspect-[4/3] w-full">
              <video
                src="https://storage.googleapis.com/ambient-energy/AI%20Orchestration/grok-video-3bf745ed-daac-4fd4-960e-b07bf3f39719.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-contain"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-center">
                <span className="text-xs text-zinc-400 bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm">
                  Image 4 — Core capabilities of the platform
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEMO VIDEO */}
      <section id="demo" className="mx-auto max-w-7xl px-6 py-10">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl bg-black/40 ring-1 ring-white/10">
          {/* Background Effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/40 via-slate-900 to-blue-900/40" />
          <div 
            className="pointer-events-none absolute inset-0" 
            style={{ 
              backgroundImage: "radial-gradient(ellipse at 30% 20%, rgba(56,189,248,0.25), transparent 40%), radial-gradient(ellipse at 70% 80%, rgba(59,130,246,0.25), transparent 40%)" 
            }} 
          />

          {/* Centered Video */}
          <div className="absolute inset-0 flex items-center justify-center p-8">
            <div className="relative w-full max-w-5xl">
              <video 
                src="https://storage.googleapis.com/ambient-energy/Product/AmbientSense%20AI/Video%20/grok-video-b6fbf3dd-e3fd-466f-bca8-a103e9647bba.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-auto rounded-2xl border border-white/10 shadow-[0_0_120px_rgba(34,211,238,0.35)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* VALUE PROPS */}
      <section className="mx-auto max-w-7xl px-6 py-6 sm:py-10">
        <div className="grid md:grid-cols-3 gap-6">
          <Card title="AI Smart Optimization" icon={Cpu}>
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5" /> Real‑time power allocation across workloads & environments</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5" /> Adaptive learning from usage patterns</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5" /> Self‑optimizing efficiency algorithms</li>
              <li className="mt-3 text-xs text-zinc-500">Milestone target: Q3 2025</li>
            </ul>
          </Card>
          <Card title="Predictive Charging" icon={Gauge}>
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5" /> Learns behavior to anticipate demand & top‑up proactively</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5" /> Demand forecasting & low‑battery prevention</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5" /> Priority‑based charging logic</li>
              <li className="mt-3 text-xs text-zinc-500">Milestone target: Q3 2025</li>
            </ul>
          </Card>
          <Card title="Adaptive Harvesting" icon={Radio}>
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5" /> RF condition monitoring & dynamic frequency selection</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5" /> Weather‑aware adjustments for maximum capture</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5" /> Multi‑device distribution & load balancing</li>
              <li className="mt-3 text-xs text-zinc-500">Milestone target: Q3 2025</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid lg:grid-cols-2 gap-10 items-start mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 text-zinc-100">How AmbientSense AI Works</h2>
            <p className="text-zinc-300 mb-4">
              An evolutionary ML core continuously learns from billions of telemetry points—conditions, location, device state—then orchestrates harvesting and distribution to sustain charge without cables or pads.
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3"><Sparkles className="w-4 h-4 mt-0.5" /> Predictive analytics anticipate power needs before they arise.</li>
              <li className="flex gap-3"><Sparkles className="w-4 h-4 mt-0.5" /> Adaptive harvesting shifts strategies in real time to maintain continuity.</li>
              <li className="flex gap-3"><Sparkles className="w-4 h-4 mt-0.5" /> Edge inference keeps decisions local for privacy and ultra‑low latency.</li>
            </ul>
          </div>
          
          {/* How It Works Video */}
          <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-900/60">
            <video 
              className="w-full"
              controls
              autoPlay
              loop
              muted
            >
              <source src="https://storage.googleapis.com/ambient-energy/Product/AmbientSense%20AI/Video%20/grok-video-180bc729-87d8-4933-85ba-85f5a9f320a8%20(1).mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
        
          <div className="rounded-2xl border border-dashed border-zinc-700/70 p-6 bg-white/5 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] hover:border-blue-400/50">
          <div className="flex items-center gap-3 mb-4">
            <BatteryCharging className="w-5 h-5 text-blue-400" />
            <h3 className="font-semibold text-zinc-100">Continuous Wireless Charging</h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-4 text-sm">
            <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-1">Bands</div>
              <div className="font-medium text-zinc-200">Sub‑6 GHz RF</div>
            </div>
            <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-1">Networks</div>
              <div className="font-medium text-zinc-200">Space42 • Yahsat</div>
            </div>
            <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-1">Mode</div>
              <div className="font-medium text-zinc-200">Cable‑free • Pad‑free</div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE TECH */}
      <section id="tech" className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-zinc-100">Core AI Technologies</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card title="AI Power Management" icon={Cpu}>
            <ul className="space-y-2">
              <li>Neural network–driven allocation</li>
              <li>Adaptive learning from usage patterns</li>
              <li>Predictive battery optimization</li>
              <li>Self‑optimizing efficiency</li>
            </ul>
          </Card>
          <Card title="Smart Optimization" icon={Gauge}>
            <ul className="space-y-2">
              <li>Dynamic multi‑device distribution</li>
              <li>Load balancing across endpoints</li>
              <li>Priority‑based charging logic</li>
              <li>Energy efficiency maximization</li>
            </ul>
          </Card>
          <Card title="Predictive Charging" icon={BatteryCharging}>
            <ul className="space-y-2">
              <li>Behavioral pattern recognition</li>
              <li>Demand forecasting</li>
              <li>Proactive power allocation</li>
              <li>Low‑battery prevention</li>
            </ul>
          </Card>
          <Card title="Adaptive Harvesting" icon={Radio}>
            <ul className="space-y-2">
              <li>RF condition monitoring</li>
              <li>Dynamic frequency selection</li>
              <li>Weather‑aware adjustments</li>
              <li>Maximum energy capture</li>
            </ul>
          </Card>
          <Card title="Edge Computing" icon={Cpu}>
            <ul className="space-y-2">
              <li>On‑device inference for privacy</li>
              <li>Ultra‑low latency optimization</li>
              <li>Distributed power management</li>
              <li>Efficient model execution</li>
            </ul>
          </Card>
          <Card title="Safety & Compliance" icon={Shield}>
            <ul className="space-y-2">
              <li>Temperature monitoring</li>
              <li>Automatic safety protocols</li>
              <li>SAR‑aware RF exposure limits</li>
              <li>Designed for FCC/CE pathways*</li>
            </ul>
            <p className="text-xs text-zinc-500 mt-2">*Use truthful, current certifications. Replace with issued IDs when available.</p>
          </Card>
        </div>
      </section>

      {/* ROADMAP */}
      <section id="roadmap" className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-zinc-100">Milestones & Roadmap</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl p-5 border border-white/10 bg-white/5 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] hover:border-blue-400/50">
            <h3 className="font-semibold mb-1 text-zinc-100">Q1 2026</h3>
            <p className="text-sm text-zinc-300">AI Smart Optimization • Predictive Charging • Adaptive Harvesting</p>
          </div>
          <div className="rounded-2xl p-5 border border-white/10 bg-white/5 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] hover:border-blue-400/50">
            <h3 className="font-semibold mb-1 text-zinc-100">Q2 2026</h3>
            <p className="text-sm text-zinc-300">Edge inference v2 • Multi‑endpoint orchestration • Pilot scaling</p>
          </div>
          <div className="rounded-2xl p-5 border border-white/10 bg-white/5 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] hover:border-blue-400/50">
            <h3 className="font-semibold mb-1 text-zinc-100">Q3 2026</h3>
            <p className="text-sm text-zinc-300">TRL‑6 targets • Certification testing • Early integrations</p>
          </div>
        </div>
      </section>

      {/* SPECS */}
      <section id="specs" className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded-2xl p-6 bg-white/5 border border-white/10 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] hover:border-blue-400/50">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-zinc-100">AmbientSense AI Technical Specifications</h2>
          <p className="text-sm text-zinc-300 mb-4">Comprehensive technical documentation for the next‑generation AI power management platform.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-1">Bands</div>
              <div className="font-medium text-zinc-200">Sub‑6 GHz (configurable)</div>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-1">Compute</div>
              <div className="font-medium text-zinc-200">Edge AI inference (on‑device)</div>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-1">Optimization</div>
              <div className="font-medium text-zinc-200">Evolutionary ML + predictive control</div>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-1">Distribution</div>
              <div className="font-medium text-zinc-200">Multi‑device, priority‑aware</div>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-1">Harvesting</div>
              <div className="font-medium text-zinc-200">RF‑aware + weather‑adaptive</div>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-1">Safety</div>
              <div className="font-medium text-zinc-200">Thermal, SAR‑aware, auto‑shutdown</div>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-1">Compliance</div>
              <div className="font-medium text-zinc-200">Designed for FCC/CE pathways*</div>
            </div>
          </div>
          <p className="text-xs text-zinc-500 mt-3">Replace placeholders with measured data (e.g., efficiency %, gain, beam‑steer range, mW captured) when ready.</p>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="mx-auto max-w-7xl px-6 py-14">
        <div className="rounded-2xl p-8 bg-zinc-900 text-zinc-100 border border-white/10 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] hover:border-blue-400/50">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-semibold">Ready to explore AmbientSense AI?</h3>
              <p className="mt-1 text-sm text-zinc-300">Request a pilot, integration brief, or technical deep dive. We'll respond with next steps and a secure data‑room link.</p>
            </div>
            <a href="https://ambient-sense-ai.ambient-energy.ai/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 bg-white text-zinc-900 hover:bg-zinc-100 transition-colors whitespace-nowrap">
              Request Private Showing <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
      </div>
    </div>
  );
}
