import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Cpu, Gauge, BatteryCharging, Radio, Shield, Sparkles, Waves, Brain, Zap, Eye, ArrowRight, Volume2, Pause, Bot } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import TechStackDiagram from "./TechStackDiagram";

// Simple card component
const SimpleCard = ({ title, icon: Icon, children }: { title: string; icon?: React.ElementType; children: React.ReactNode }) => (
  <div className="rounded-2xl p-6 bg-gradient-to-br from-slate-900/90 to-slate-800/90 border border-slate-700/50 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] hover:border-blue-400/50">
    <div className="flex items-center gap-3 mb-3">
      {Icon && <Icon className="w-5 h-5 text-blue-400" aria-hidden="true" />}
      <h3 className="text-lg font-semibold leading-tight text-slate-100">{title}</h3>
    </div>
    <div className="text-sm text-slate-300">{children}</div>
  </div>
);

const AmbientSenseAITab = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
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
    <div className="space-y-16">
      {/* Hidden audio element */}
      <audio ref={audioRef} src="/ambientsense-ai-overview.mp3" />
      
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-start gap-6 mb-12">
          <Badge className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 border border-blue-400/20 text-blue-400">
            <Waves className="w-3.5 h-3.5 mr-1.5" /> Continuous Wireless Power • Sub‑6 GHz RF • Edge AI
          </Badge>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] text-slate-100">
            Next‑Generation <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">AI Power Management</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            AmbientSense AI orchestrates power across devices—managing safety, physics, and adaptive power distribution while learning from real‑world conditions to optimize for demand, environment, and usage patterns for maximum efficiency and seamless, cable‑free charging.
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
              variant="outline"
              className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 bg-white/10 text-slate-200 border-white/20 hover:bg-white/20 transition-colors"
            >
              <Eye className="w-5 h-5" />
              {showPreview ? 'Hide Technical Specs' : 'Technical Specs'}
            </Button>
            <Button 
              size="lg"
              variant="outline"
              asChild
              className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 bg-white/10 text-slate-200 border-white/20 hover:bg-white/20 transition-colors"
            >
              <Link to="/partnership">
                Partner with Us
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Technical Specifications Preview */}
      {showPreview && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 rounded-2xl p-8 border border-slate-700/50 backdrop-blur-sm">
            <h2 className="text-2xl font-semibold mb-4 text-center text-slate-100">AmbientSense AI Technical Specifications</h2>
            <p className="text-slate-300 text-lg mb-6 text-center">
              Comprehensive technical documentation for the next-generation AI power management platform
            </p>
            
            {/* PDF Preview */}
            <div className="mt-8 mb-6">
              <iframe
                src="https://docs.google.com/viewer?url=https://storage.googleapis.com/ambient-energy/Product/AmbientSense%20AI/Technical%20Specifications_%20AmbientSense%20AI%20Platform%20and%20Logic.pdf&embedded=true"
                className="w-full rounded-lg border border-slate-700/50"
                style={{ height: '600px' }}
                title="AmbientSense AI Technical Specifications"
              />
            </div>
          </div>
        </div>
      )}

      {/* Tech Stack Diagram */}
      <TechStackDiagram />

      {/* Foundational Platform Section */}
      <section className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100">AmbientSense AI: The Foundational Platform</h2>
          <p className="text-lg text-slate-300 max-w-3xl">
            The AmbientSense AI Platform is the IP moat and orchestration layer that manages <strong>Safety, Physics, and intelligent power distribution</strong> from chaotic ambient environments. It functions as the <span className="italic">brain</span> of a global wireless power network, ensuring regulatory compliance and optimal energy delivery.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left: Feature Cards */}
          <div className="space-y-4">
            <SimpleCard title="Multi-Spectrum Harvesting" icon={Radio}>
              RF, 5G, Satellite, and Day-&-Night Solar blended in real time for maximum capture.
            </SimpleCard>
            <SimpleCard title="AI Orchestration" icon={Cpu}>
              Predictive load balancing, fault recovery, and +10-20% efficiency over non-AI systems.
            </SimpleCard>
            <SimpleCard title="Verifiable Delivery" icon={CheckCircle2}>
              ISO 20022-aligned, immutable power logs for auditable uptime.
            </SimpleCard>
            <SimpleCard title="Advanced Security" icon={Shield}>
              Post-quantum cryptography (NIST PQC) and QKD for real-time eavesdrop detection.
            </SimpleCard>
          </div>
          
          {/* Right: Video Diagram */}
          <div className="rounded-2xl overflow-hidden border border-slate-700/50 bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-md">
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
                <span className="text-xs text-slate-400 bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm">
                  Image 4 — Core capabilities of the platform
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Video Section */}
      <section className="space-y-8">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl bg-black/40 ring-1 ring-slate-700/50">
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
                className="w-full h-auto rounded-2xl border border-slate-700/50 shadow-[0_0_120px_rgba(34,211,238,0.35)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How AmbientSense AI Works */}
      <section className="space-y-8">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 text-slate-100">How AmbientSense AI Works</h2>
            <p className="text-slate-300 mb-4">
              An evolutionary ML core continuously learns from billions of telemetry points—conditions, location, device state—then orchestrates harvesting and distribution to sustain charge without cables or pads.
            </p>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex gap-3">
                <Sparkles className="w-4 h-4 mt-0.5 text-blue-400 flex-shrink-0" /> 
                Predictive analytics anticipate power needs before they arise.
              </li>
              <li className="flex gap-3">
                <Sparkles className="w-4 h-4 mt-0.5 text-blue-400 flex-shrink-0" /> 
                Adaptive harvesting shifts strategies in real time to maintain continuity.
              </li>
              <li className="flex gap-3">
                <Sparkles className="w-4 h-4 mt-0.5 text-blue-400 flex-shrink-0" /> 
                Edge inference keeps decisions local for privacy and ultra‑low latency.
              </li>
            </ul>
          </div>
          
          {/* How It Works Video */}
          <div className="rounded-xl overflow-hidden border border-slate-700/50 bg-gradient-to-br from-slate-900/90 to-slate-800/90">
            <video 
              className="w-full"
              controls
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="https://storage.googleapis.com/ambient-energy/Product/AmbientSense%20AI/Video%20/grok-video-180bc729-87d8-4933-85ba-85f5a9f320a8%20(1).mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>


      {/* Core Features */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100">AI-Powered Capabilities</h2>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto">
            Advanced machine learning and intelligent orchestration for next-generation wireless power
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-slate-700/50 backdrop-blur-xl hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-300">
            <CardHeader>
              <Brain className="w-12 h-12 text-blue-400 mb-2" />
              <CardTitle className="text-slate-100">Adaptive Learning</CardTitle>
              <CardDescription className="text-slate-300">
                Real-time pattern recognition and optimization across device networks
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-slate-700/50 backdrop-blur-xl hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-300">
            <CardHeader>
              <Zap className="w-12 h-12 text-cyan-400 mb-2" />
              <CardTitle className="text-slate-100">Dynamic Orchestration</CardTitle>
              <CardDescription className="text-slate-300">
                Intelligent power distribution based on demand, environment, and usage patterns
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-slate-700/50 backdrop-blur-xl hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-300">
            <CardHeader>
              <Gauge className="w-12 h-12 text-emerald-400 mb-2" />
              <CardTitle className="text-slate-100">Predictive Analytics</CardTitle>
              <CardDescription className="text-slate-300">
                Forecasts energy needs and optimizes charging schedules automatically
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-slate-700/50 backdrop-blur-xl hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-300">
            <CardHeader>
              <Radio className="w-12 h-12 text-purple-400 mb-2" />
              <CardTitle className="text-slate-100">Multi-Device Coordination</CardTitle>
              <CardDescription className="text-slate-300">
                Seamlessly manages power across multiple devices simultaneously
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-slate-700/50 backdrop-blur-xl hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-300">
            <CardHeader>
              <Shield className="w-12 h-12 text-amber-400 mb-2" />
              <CardTitle className="text-slate-100">Safety Optimization</CardTitle>
              <CardDescription className="text-slate-300">
                Continuous monitoring ensures safe power levels and thermal management
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-slate-700/50 backdrop-blur-xl hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-300">
            <CardHeader>
              <Sparkles className="w-12 h-12 text-pink-400 mb-2" />
              <CardTitle className="text-slate-100">Edge Intelligence</CardTitle>
              <CardDescription className="text-slate-300">
                On-device AI processing for instant response and enhanced privacy
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Technical Highlights */}
      <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-slate-700/50 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-2xl text-slate-100">Technical Highlights</CardTitle>
          <CardDescription className="text-slate-300">
            Key capabilities powering intelligent wireless energy
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-100 mb-1">Real-Time Learning</h4>
                  <p className="text-sm text-slate-300">Continuously adapts to device behavior and environmental conditions</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-100 mb-1">Sub-6 GHz Optimization</h4>
                  <p className="text-sm text-slate-300">Maximizes efficiency within FCC-regulated spectrum</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-100 mb-1">Neural Network Architecture</h4>
                  <p className="text-sm text-slate-300">Advanced ML models trained on millions of power transfer scenarios</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-100 mb-1">Energy Efficiency</h4>
                  <p className="text-sm text-slate-300">Up to 40% improvement in power delivery compared to static systems</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-100 mb-1">Privacy-First Design</h4>
                  <p className="text-sm text-slate-300">All processing occurs on-device with encrypted data transmission</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-100 mb-1">Seamless Integration</h4>
                  <p className="text-sm text-slate-300">Works with existing IoT ecosystems and smart home platforms</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Enterprise Ecosystem */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100">Enterprise Ecosystem: Beyond Hardware</h2>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto">
            AmbientSense AI powers a platform business model—delivering scalable software revenue through XI ATLAS Nexus and Google Cloud/Apigee integration, transforming hardware sales into enterprise-grade services
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-emerald-900/30 to-slate-800/90 border-emerald-700/50 backdrop-blur-xl hover:shadow-[0_0_30px_rgba(16,185,129,0.3)] transition-all duration-300">
            <CardHeader>
              <Bot className="w-12 h-12 text-emerald-400 mb-2" />
              <CardTitle className="text-slate-100">Energy Orchestration SaaS</CardTitle>
              <CardDescription className="text-slate-300">
                $0.50/device/month subscription via XI ATLAS Nexus for predictive analytics that forecasts device failures based on real-time energy harvesting trends
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-gradient-to-br from-blue-900/30 to-slate-800/90 border-blue-700/50 backdrop-blur-xl hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-300">
            <CardHeader>
              <Cpu className="w-12 h-12 text-blue-400 mb-2" />
              <CardTitle className="text-slate-100">AI Software Licensing</CardTitle>
              <CardDescription className="text-slate-300">
                License AmbientSense AI algorithms to OEMs making solar panels or RF harvesters—"Make your dumb battery smart" with per-unit royalties
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-gradient-to-br from-purple-900/30 to-slate-800/90 border-purple-700/50 backdrop-blur-xl hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] transition-all duration-300">
            <CardHeader>
              <Radio className="w-12 h-12 text-purple-400 mb-2" />
              <CardTitle className="text-slate-100">Spectrum Data API</CardTitle>
              <CardDescription className="text-slate-300">
                Google Cloud-hosted aggregated RF/5G/Satellite coverage maps delivered via Apigee to telecom operators at $10k–$50k/month per enterprise
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-gradient-to-br from-cyan-900/30 to-slate-800/90 border-cyan-700/50 backdrop-blur-xl hover:shadow-[0_0_30px_rgba(34,211,238,0.3)] transition-all duration-300">
            <CardHeader>
              <Shield className="w-12 h-12 text-cyan-400 mb-2" />
              <CardTitle className="text-slate-100">ESG Audit Certification</CardTitle>
              <CardDescription className="text-slate-300">
                Premium tier for carbon credit proofs—AI tracks green energy vs. grid power, generates certified reports for compliance via XI ATLAS Nexus
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-gradient-to-br from-pink-900/30 to-slate-800/90 border-pink-700/50 backdrop-blur-xl hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] transition-all duration-300">
            <CardHeader>
              <Sparkles className="w-12 h-12 text-pink-400 mb-2" />
              <CardTitle className="text-slate-100">Developer API Platform</CardTitle>
              <CardDescription className="text-slate-300">
                Freemium developer API via Google Cloud/Apigee allowing third parties to build apps on our platform—software revenue that scales faster than hardware
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-gradient-to-br from-amber-900/30 to-slate-800/90 border-amber-700/50 backdrop-blur-xl hover:shadow-[0_0_30px_rgba(251,191,36,0.3)] transition-all duration-300">
            <CardHeader>
              <Zap className="w-12 h-12 text-amber-400 mb-2" />
              <CardTitle className="text-slate-100">Immediate Action</CardTitle>
              <CardDescription className="text-slate-300">
                Launch Developer API on Google Cloud for AmbientSense platform—enables developers to subscribe to energy data feeds and creates software-first revenue streams
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Use Cases */}
      <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-slate-700/50 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-2xl text-slate-100">Key Applications</CardTitle>
          <CardDescription className="text-slate-300">
            Transforming power management across industries
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-400/20">
              <Cpu className="w-8 h-8 text-blue-400 mb-3" />
              <h4 className="font-semibold text-slate-100 mb-2">Smart Homes</h4>
              <p className="text-sm text-slate-300">Intelligent charging for IoT devices, wearables, and smart home ecosystems</p>
            </div>
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-400/20">
              <BatteryCharging className="w-8 h-8 text-emerald-400 mb-3" />
              <h4 className="font-semibold text-slate-100 mb-2">Enterprise</h4>
              <p className="text-sm text-slate-300">Optimize power for warehouses, retail, and commercial IoT deployments</p>
            </div>
            <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-400/20">
              <Radio className="w-8 h-8 text-purple-400 mb-3" />
              <h4 className="font-semibold text-slate-100 mb-2">Industrial</h4>
              <p className="text-sm text-slate-300">Maintain uptime for sensors, monitors, and mission-critical devices</p>
            </div>
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-400/20">
              <Bot className="w-8 h-8 text-amber-400 mb-3" />
              <h4 className="font-semibold text-slate-100 mb-2">Robots</h4>
              <p className="text-sm text-slate-300">Autonomous power for mobile robots, drones, and automated systems</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AmbientSenseAITab;
