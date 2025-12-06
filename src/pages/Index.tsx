import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Shield, Cpu, Zap, Satellite, BarChart3, CheckCircle2, Lock, KeySquare, ServerCog, Activity, SignalHigh, LineChart } from "lucide-react";
import Header from "@/components/Header";
import { ForwardLookingStatementDisclaimer, FCCRegulatoryNotice, IPODisclaimerBanner } from "@/components/ComplianceDisclaimers";

/**
 * Ambient Energy AI — Investor/Partner Homepage
 * Palette (dark, high-contrast):
 *  - Base: slate-950 / slate-900 / slate-800
 *  - Energy accents: amber-400 / amber-300
 *  - AI/security accents: sky-400 / blue-400
 * Typography & layout: TailwindCSS
 * Components: shadcn/ui
 *
 * Replace the placeholder links (TODO:) with your live URLs when ready.
 */

const Metric = ({ label, value, unit, hint }: { label: string; value: string; unit?: string; hint?: string }) => (
  <div className="group flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-blue-400/30 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)] transition-all duration-300">
    <span className="text-slate-400 text-sm">{label}</span>
    <div className="flex items-baseline gap-1">
      <span className="text-3xl font-semibold text-blue-300 group-hover:text-blue-200 transition-colors">{value}</span>
      {unit && <span className="text-slate-400">{unit}</span>}
    </div>
    {hint && <span className="text-slate-500 text-xs mt-0.5">{hint}</span>}
  </div>
);

const Pill = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-2 rounded-full bg-slate-800/60 ring-1 ring-slate-700 px-3 py-1 text-xs text-slate-300 hover:border-blue-400/50 hover:bg-blue-500/10 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all duration-300">
    {children}
  </span>
);

export default function Index() {
  const navigate = useNavigate();
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  
  return (
    <div className="min-h-screen relative">
      {/* Background gradient - deep blue theme */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-[#0B1226] via-[#0B1226] to-[#101935]"></div>
      {/* Ambient blue glow */}
      <div className="fixed inset-0 -z-[9]">
        <div className="absolute -top-24 left-1/2 h-[640px] w-[1250px] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500/20 via-cyan-400/20 to-blue-300/20 blur-3xl pointer-events-none" />
      </div>
      
      <div className="relative text-slate-100">
        {/* Original Header with all navigation */}
        <Header />
        
        {/* Pre-Order Campaign Banner */}
        <div className="bg-gradient-to-r from-red-600 via-orange-600 to-red-600 py-3 px-4 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
          <div className="relative z-10 flex items-center justify-center gap-4 flex-wrap">
            <span className="text-white font-bold text-sm md:text-base">🔥 AmbientConnect X1 Founder's Edition: $250 Pre-Order • Only 160 Units Left • 53 Days Left</span>
            <Button 
              size="sm"
              className="bg-white text-red-600 hover:bg-slate-100 font-bold"
              onClick={() => navigate("/ambientconnect-x1-preorder")}
            >
              Pre-Order Now →
            </Button>
          </div>
        </div>

      {/* -- INFRASTRUCTURE POWERED BY -- */}
      <section className="border-b border-slate-800 bg-slate-950/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-sm text-slate-400 mb-6 font-medium tracking-wide">INFRASTRUCTURE POWERED BY</p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 md:gap-16">
            <div className="flex flex-col items-center gap-2">
              <img 
                src="/logos/google-cloud.svg" 
                alt="Google Cloud" 
                className="h-8 sm:h-10 w-auto opacity-60 hover:opacity-100 transition-all duration-300 grayscale hover:grayscale-0"
              />
              <span className="text-xs text-slate-400">Google Cloud</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <img 
                src="/logos/nvidia.svg" 
                alt="NVIDIA" 
                className="h-8 sm:h-10 w-auto opacity-60 hover:opacity-100 transition-all duration-300 grayscale hover:grayscale-0"
              />
              <span className="text-xs text-slate-400">NVIDIA</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <img 
                src="/logos/starlink.svg" 
                alt="Starlink" 
                className="h-8 sm:h-10 w-auto opacity-60 hover:opacity-100 transition-all duration-300 grayscale hover:grayscale-0"
              />
              <span className="text-xs text-slate-400">Starlink</span>
            </div>
            <div className="px-4 py-2 rounded-lg border border-slate-700 bg-slate-900/50">
              <span className="text-xs font-semibold text-slate-400 tracking-widest">ISO 20022</span>
            </div>
          </div>
        </div>
      </section>

      {/* -- HERO -- */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_30%_20%,rgba(56,189,248,0.12),transparent_60%),radial-gradient(50%_60%_at_70%_80%,rgba(251,191,36,0.12),transparent_60%)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-4">
                <Pill><Cpu className="h-3.5 w-3.5"/> AmbientSense AI • Core Platform</Pill>
              </div>
              <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
                Perpetual Power. <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-cyan-200 to-blue-300">Verifiable Uptime.</span>
              </h1>
              <p className="mt-4 text-slate-300 text-lg">
                An AI-orchestrated energy platform that transforms chaotic ambient sources into stable, secure DC power—
                delivering <span className="text-blue-300 font-medium">near‑100% device uptime</span> for critical infrastructure.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <audio 
                  controls 
                  preload="auto"
                  className="w-full sm:w-auto h-12 bg-slate-800/80 rounded-lg border-2 border-blue-400/30 px-2"
                  style={{ minWidth: '300px' }}
                  src="https://storage.googleapis.com/ambient-energy/90%20Second%20Overviw/V2%20EvlevenLabs_2025-11-07T21_25_48_Rachel_pre_sp100_s50_sb75_se28_b_m2.mp3"
                >
                  Your browser does not support the audio element.
                </audio>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <Pill><Shield className="h-3.5 w-3.5 text-blue-400"/> PQC + QKD Secured</Pill>
                <Pill><BarChart3 className="h-3.5 w-3.5 text-blue-300"/> ISO 20022 Power Logs</Pill>
                <Pill><CheckCircle2 className="h-3.5 w-3.5 text-cyan-400"/> Auditable Efficiency</Pill>
              </div>
            </div>

            {/* Hero Visual (Image 1) */}
            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden bg-slate-950 relative shadow-[0_0_50px_rgba(59,130,246,0.6)] hover:shadow-[0_0_70px_rgba(59,130,246,0.8)] transition-shadow duration-500 animate-glow-pulse">
                <video 
                  className="w-full h-full object-contain absolute top-0 left-0"
                  style={{ marginTop: '-2%' }}
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="AmbientSense AI powering critical devices"
                >
                  <source src="https://storage.googleapis.com/ambient-energy/Product/AmbientConnect%20X1/Video%20/AmbientConnect%20Good%20.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -- PLATFORM (I) -- */}
      <section id="platform" className="border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-semibold">AmbientSense AI: The Foundational Platform</h2>
              <p className="text-slate-300">
                The <span className="text-blue-300">AmbientSense AI Platform</span> is the IP moat and orchestration layer that extracts efficiency and verifiability from chaotic environments.
                It functions as the <em>brain</em> of a global wireless power network.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <Card className="group bg-white/5 border-white/10 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:border-blue-400/50 hover:bg-white/10 transition-all duration-300">
                  <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><Zap className="h-4 w-4 text-blue-400 group-hover:scale-110 transition-transform"/> Multi‑Spectrum Harvesting</CardTitle></CardHeader>
                  <CardContent className="text-sm text-slate-300">RF, 5G, Satellite, and Day‑&‑Night Solar blended in real time for maximum capture.</CardContent>
                </Card>
                <Card className="group bg-white/5 border-white/10 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:border-blue-400/50 hover:bg-white/10 transition-all duration-300">
                  <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><Cpu className="h-4 w-4 text-blue-400 group-hover:scale-110 transition-transform"/> AI Orchestration</CardTitle></CardHeader>
                  <CardContent className="text-sm text-slate-300">Predictive load balancing, fault recovery, and +10‑20% efficiency over non‑AI systems.</CardContent>
                </Card>
                <Card className="group bg-white/5 border-white/10 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:border-blue-400/50 hover:bg-white/10 transition-all duration-300">
                  <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><BarChart3 className="h-4 w-4 text-blue-400 group-hover:scale-110 transition-transform"/> Verifiable Delivery</CardTitle></CardHeader>
                  <CardContent className="text-sm text-slate-300">ISO 20022‑aligned, immutable power logs for auditable uptime.</CardContent>
                </Card>
                <Card className="group bg-white/5 border-white/10 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:border-blue-400/50 hover:bg-white/10 transition-all duration-300">
                  <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><Lock className="h-4 w-4 text-blue-400 group-hover:scale-110 transition-transform"/> Advanced Security</CardTitle></CardHeader>
                  <CardContent className="text-sm text-slate-300">Post‑quantum cryptography (NIST PQC) and QKD for real‑time eavesdrop detection.</CardContent>
                </Card>
              </div>
            </div>

            {/* Image 4 placeholder */}
            <div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border-2 border-primary/30 bg-slate-950 shadow-[0_0_60px_rgba(59,130,246,0.4)] transition-all duration-500">
                <video 
                  className="w-full h-full object-contain"
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="AI Orchestration Platform Overview"
                >
                  <source src="https://storage.googleapis.com/ambient-energy/AI%20Orchestration/grok-video-3bf745ed-daac-4fd4-960e-b07bf3f39719.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <p className="mt-3 text-xs text-slate-500 text-center">Image 4 — Core capabilities of the platform</p>
            </div>
          </div>
        </div>
      </section>

      {/* -- INFRASTRUCTURE (II) -- */}
      <section id="infrastructure" className="border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-2xl md:text-3xl font-semibold">Enterprise‑Grade Host: Google Cloud Apigee</h2>
              <p className="text-slate-300 mt-3">
                The platform runs on <span className="text-blue-300 font-medium">Google Cloud Apigee</span>, serving as the central nervous system for a secure, global wireless energy network.
              </p>
              <div className="mt-6 grid sm:grid-cols-3 gap-4">
                <Card className="group bg-white/5 border-white/10 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:border-blue-400/50 hover:bg-white/10 transition-all duration-300">
                  <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><ServerCog className="h-4 w-4 text-blue-400 group-hover:scale-110 transition-transform"/> Reliability</CardTitle></CardHeader>
                  <CardContent className="text-sm text-slate-300">99.99% uptime on global infrastructure.</CardContent>
                </Card>
                <Card className="group bg-white/5 border-white/10 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:border-blue-400/50 hover:bg-white/10 transition-all duration-300">
                  <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><Shield className="h-4 w-4 text-blue-400 group-hover:scale-110 transition-transform"/> Security</CardTitle></CardHeader>
                  <CardContent className="text-sm text-slate-300">Multi‑layer enterprise security across devices & transactions.</CardContent>
                </Card>
                <Card className="group bg-white/5 border-white/10 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:border-blue-400/50 hover:bg-white/10 transition-all duration-300">
                  <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><KeySquare className="h-4 w-4 text-blue-400 group-hover:scale-110 transition-transform"/> Integration</CardTitle></CardHeader>
                  <CardContent className="text-sm text-slate-300">90‑day OEM onboarding via full‑featured developer portal.</CardContent>
                </Card>
              </div>
            </div>

            {/* Image 2 placeholder */}
            <div className="order-1 md:order-2">
              <div className="relative rounded-2xl overflow-hidden border-2 border-primary/30 shadow-[0_0_60px_rgba(59,130,246,0.4)] transition-all duration-500 hover:border-primary/50 hover:shadow-[0_0_80px_rgba(59,130,246,0.6)]">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                  aria-label="Google Cloud Apigee as host"
                >
                  <source src="https://storage.googleapis.com/ambient-energy/Product/APIGEE/grok-video-92e2c286-3419-4b71-abd1-2340cd5fecd5.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -- LIVE SHOWCASE -- */}
      <section id="showcase" className="border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h3 className="text-xl md:text-2xl font-semibold flex items-center gap-2"><Activity className="h-5 w-5 text-amber-300"/> Live Technology Showcase</h3>
              <p className="text-slate-300 mt-2">Real‑time simulation with verifiable metrics validating high‑efficiency claims.</p>
              <div className="mt-4 aspect-video rounded-2xl overflow-hidden ring-1 ring-slate-800 bg-slate-900">
                <video 
                  className="w-full h-full object-cover"
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                >
                  <source src="https://storage.googleapis.com/ambient-energy/Technology%20Showcase/grok-video-18d1f298-f316-49fd-a9ca-79ae71451061.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
            <div>
              <Card className="bg-slate-900 border-slate-800">
                <CardHeader className="pb-2"><CardTitle className="text-base">Key Metrics (Current)</CardTitle></CardHeader>
                <CardContent className="space-y-5">
                  <Metric label="Power Input" value="6.48" unit="W" hint="Composite RF/µwave + solar"/>
                  <div>
                    <div className="flex justify-between text-sm text-slate-400 mb-1"><span>Harvest Efficiency</span><span>71.3%</span></div>
                    <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full w-[71.3%] bg-gradient-to-r from-amber-400 to-amber-300" />
                    </div>
                    <span className="block text-xs text-slate-500 mt-1">Enterprise target: 60–80%</span>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm text-slate-400 mb-1"><span>Uptime</span><span>99.99%</span></div>
                    <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full w-[99.99%] bg-gradient-to-r from-sky-400 to-sky-300" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-sm text-slate-300"><span className="text-slate-400">Audit:</span> ISO 20022 Power Logs</div>
                    <div className="text-sm text-slate-300"><span className="text-slate-400">Security:</span> PQC + QKD</div>
                  </div>
                  <Button asChild className="w-full bg-blue-500 text-white hover:bg-blue-600 hover:scale-105 hover:shadow-[0_0_25px_rgba(59,130,246,0.5)] transition-all duration-300">
                    <a href="https://ambient-sense-ai.ambient-energy.ai" target="_blank" rel="noopener noreferrer">
                      Open Full Dashboard
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* -- PRODUCTS (III) -- */}
      <section id="products" className="border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold">Dual‑Product Strategy</h2>
            <p className="text-slate-300 mt-2">Consumer/prosumer validation at volume + high‑margin enterprise licensing. Both orchestrated by AmbientSense AI.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* AmbientConnect X1 */}
            <Card className="group bg-white/5 border-white/10 hover:shadow-[0_0_40px_rgba(59,130,246,0.4)] hover:border-blue-400/50 hover:bg-white/10 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl"><Satellite className="h-5 w-5 text-blue-400 group-hover:scale-110 transition-transform"/> AmbientConnect X1 <span className="text-sm font-normal text-slate-400">— Market Validation</span></CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-slate-300">
                <div className="text-sm">
                  <span className="text-slate-400">Focus:</span> Consumer / Prosumer • Off‑Grid Connectivity & Power
                </div>
                <div className="text-sm">
                  <span className="text-slate-400">Audience:</span> 50M+ professional iPhone users (emergency, maritime, rural)
                </div>
                <div className="text-sm">
                  <span className="text-slate-400">Technology:</span> Hybrid solution leveraging LEO satellite (Ku/Ka) beam steering; supplemental DC power
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <Metric label="Supplemental Power" value="5–15" unit="mW" />
                  <Metric label="Efficiency" value="40–60" unit="%" />
                  <Metric label="Battery Life Gain" value="20–30" unit="%" />
                </div>
                <div className="aspect-video rounded-xl overflow-hidden ring-1 ring-slate-800 bg-slate-800/40">
                  <video 
                    src="https://storage.googleapis.com/ambient-energy/Product/AmbientConnect%20X1/Video%20/2.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    className="border-white/20 text-slate-200 hover:bg-white/10 hover:border-blue-400/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all duration-300"
                    onClick={() => setIsPdfModalOpen(true)}
                  >
                    Preview One-Pager
                  </Button>
                  <Button 
                    onClick={() => navigate("/waitlist")}
                    className="bg-blue-500 text-white hover:bg-blue-600 hover:scale-105 hover:shadow-[0_0_25px_rgba(59,130,246,0.5)] transition-all duration-300"
                  >
                    Join Waitlist
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* AmbientCharge X1 */}
            <Card className="group bg-white/5 border-white/10 hover:shadow-[0_0_40px_rgba(59,130,246,0.4)] hover:border-blue-400/50 hover:bg-white/10 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl"><Zap className="h-5 w-5 text-blue-400 group-hover:scale-110 transition-transform"/> AmbientCharge X1 <span className="text-sm font-normal text-slate-400">— ARR Royalty Engine</span></CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-slate-300">
                <div className="text-sm">
                  <span className="text-slate-400">Focus:</span> Enterprise / ARR Platform • Core IP Licensing Product
                </div>
                <div className="text-sm">
                  <span className="text-slate-400">Audience:</span> Industrial, Medical, Automotive (continuous 5W + low‑latency data)
                </div>
                <div className="text-sm">
                  <span className="text-slate-400">Technology:</span> Metamaterial <em>Coherent Waveform Antenna</em> converting 5.8/10 GHz microwave to 5W DC
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <Metric label="Power Output" value="5" unit="W" />
                  <Metric label="RF‑to‑DC" value="60–80" unit="%" />
                  <Metric label="ARR / Device" value="$4–$12" unit="/yr" />
                </div>
                <div className="aspect-video rounded-xl overflow-hidden ring-1 ring-slate-800 bg-slate-800/40">
                  <video 
                    src="/splash-main-video.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
                <div className="flex gap-3">
                  <Button 
                    onClick={() => navigate("/request-licensing-kit")}
                    variant="outline" 
                    className="border-white/20 text-slate-200 hover:bg-white/10 hover:border-blue-400/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all duration-300"
                  >
                    Request Licensing Kit
                  </Button>
                  <Button 
                    onClick={() => navigate("/book-technical-review")}
                    className="bg-blue-500 text-white hover:bg-blue-600 hover:scale-105 hover:shadow-[0_0_25px_rgba(59,130,246,0.5)] transition-all duration-300"
                  >
                    Book Technical Review
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* -- INVESTOR STRIP -- */}
      <section id="investors" className="border-t border-slate-800 bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex items-center justify-between gap-6">
            <div className="text-xs uppercase tracking-widest text-slate-500">Strategic ecosystem</div>
            <div className="h-px flex-1 bg-slate-800" />
          </div>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="h-16 rounded-xl bg-white/5 ring-1 ring-white/10 grid place-items-center text-slate-400 hover:bg-white/10 hover:ring-blue-400/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all duration-300">Google Cloud</div>
            <div className="h-16 rounded-xl bg-white/5 ring-1 ring-white/10 grid place-items-center text-slate-400 hover:bg-white/10 hover:ring-blue-400/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all duration-300">NVIDIA</div>
            <div className="h-16 rounded-xl bg-white/5 ring-1 ring-white/10 grid place-items-center text-slate-400 hover:bg-white/10 hover:ring-blue-400/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all duration-300">Starlink</div>
            <div className="h-16 rounded-xl bg-white/5 ring-1 ring-white/10 grid place-items-center text-slate-400 hover:bg-white/10 hover:ring-blue-400/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all duration-300">OEM / Tier‑1</div>
          </div>
        </div>
      </section>

      {/* -- COMPLIANCE DISCLAIMERS -- */}
      <section className="border-t border-slate-800 bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-semibold text-white mb-6">Legal & Regulatory Disclosures</h2>
          <div className="space-y-4">
            <ForwardLookingStatementDisclaimer />
            <FCCRegulatoryNotice />
          </div>
        </div>
      </section>

      {/* IPO Disclaimer Banner */}
      <IPODisclaimerBanner />

      {/* -- FOOTER -- */}
      <footer className="border-t border-slate-800 bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid sm:grid-cols-3 gap-6 text-sm max-w-2xl mx-auto">
            <div>
              <div className="text-slate-400 mb-2">Company</div>
              <ul className="space-y-1 text-slate-300">
                <li><a href="/about" className="hover:text-blue-300 transition-colors">About</a></li>
                <li><a href="/careers" className="hover:text-blue-300 transition-colors">Careers</a></li>
                <li><a href="/contact" className="hover:text-blue-300 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <div className="text-slate-400 mb-2">Platform</div>
              <ul className="space-y-1 text-slate-300">
                <li><a href="#platform" className="hover:text-blue-300 transition-colors">AmbientSense AI</a></li>
                <li><a href="#infrastructure" className="hover:text-blue-300 transition-colors">Apigee on Google Cloud</a></li>
                <li><a href="#showcase" className="hover:text-blue-300 transition-colors">Live Showcase</a></li>
              </ul>
            </div>
            <div>
              <div className="text-slate-400 mb-2">Investors</div>
              <ul className="space-y-1 text-slate-300">
                <li><a href="/investors" className="hover:text-blue-300 transition-colors">Data Room</a></li>
                <li><a href="/press" className="hover:text-blue-300 transition-colors">Press</a></li>
                <li><a href="/legal" className="hover:text-blue-300 transition-colors">Legal</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 py-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Ambient Energy AI — All rights reserved. Claims reflect prototype and target performance; see investor docs for test conditions.
        </div>
      </footer>

      {/* PDF Preview Modal */}
      <Dialog open={isPdfModalOpen} onOpenChange={setIsPdfModalOpen}>
        <DialogContent className="max-w-4xl h-[90vh] p-0">
          <DialogHeader className="p-6 pb-0">
            <DialogTitle>AmbientConnect X1 One-Pager</DialogTitle>
          </DialogHeader>
          <div className="flex-1 p-6 pt-4">
            <iframe
              src="https://docs.google.com/viewer?url=https://storage.googleapis.com/ambient-energy/One%20Page%20Documents/ambientconnect_x1_one_pager.pdf&embedded=true"
              className="w-full h-full rounded-lg"
              title="AmbientConnect X1 One-Pager"
            />
          </div>
        </DialogContent>
      </Dialog>
      </div>
    </div>
  );
}
