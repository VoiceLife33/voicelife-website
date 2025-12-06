import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import Header from '@/components/Header';

const AmbientChargeX1 = () => {
  const [showModal, setShowModal] = useState(false);
  const [track, setTrack] = useState<"Executive" | "Technical" | "Consumer">("Executive");

  return (
    <div className="min-h-screen relative">
      {/* Background gradient */}
      <div className="fixed inset-0 -z-10" style={{background: 'linear-gradient(to bottom, #0A1A2F 0%, #0F2442 50%, #D4EAFE 100%)'}}></div>
      {/* Grid overlay */}
      <div className="fixed inset-0 -z-[9]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
        backgroundSize: '48px 48px'
      }}></div>
      
      <div className="relative text-gray-50 antialiased">
        <Header />

        {/* Hero Section */}
        <section className="relative overflow-hidden">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-6 text-white">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold ring-1 ring-white/20">New · Wireless Charging Innovation</span>
              <h1 className="mt-4 text-4xl md:text-5xl font-extrabold leading-tight">AmbientCharge X1</h1>
              <p className="mt-4 text-lg/7 text-white/90">Ultra-thin wireless charging technology with precision engineering. Features 54mm × 107mm dimensions, 6.99mm profile, and <span className="font-semibold">multi-source intelligence</span> for optimized power delivery.</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button 
                  onClick={() => setShowModal(true)}
                  className="bg-white text-[#1a2332] hover:bg-gray-100 font-semibold shadow-lg"
                >
                  Preview Technical Specs
                </Button>
                <Button 
                  asChild
                  className="bg-[#f97316] text-white hover:bg-[#ea580c] font-semibold shadow-lg"
                >
                  <a href="/live-demo">go to Technology Showcase ⚡</a>
                </Button>
              </div>
              <ul className="mt-6 flex flex-wrap gap-4 text-sm text-white/80">
                <li className="inline-flex items-center gap-2"><span className="text-white">⚡</span> Ultra-thin 6.99mm</li>
                <li className="inline-flex items-center gap-2"><span className="text-white">🔋</span> Precision coils</li>
                <li className="inline-flex items-center gap-2"><span className="text-white">🧠</span> AI optimization</li>
                <li className="inline-flex items-center gap-2"><span className="text-white">📱</span> Universal compatibility</li>
              </ul>
            </div>
            <div className="md:col-span-6">
              <div className="rounded-2xl bg-white/5 ring-1 ring-white/20 p-2 backdrop-blur overflow-hidden">
                <video 
                  src="https://storage.googleapis.com/ambient-energy/Product/AmbientCharge%20X1/Ambient-Charge%20grok-video-260fdbde-8da6-489b-8592-1439ebc33fe1.mp4"
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full max-w-full rounded-xl shadow-lg object-contain"
                  style={{ maxHeight: '500px' }}
                >
                  Your browser does not support the video tag.
                </video>
              </div>
              <p className="mt-3 text-xs text-white/70">Product demonstration video showing AmbientCharge X1 technology</p>
            </div>
          </div>
        </div>
      </section>

      {/* Track Selector Section */}
      <section id="tracks" className="py-8 md:py-12 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <h2 className="text-xl md:text-2xl font-semibold text-white">Choose your track</h2>
            <div className="inline-flex rounded-2xl bg-white/5 p-1 ring-1 ring-white/10">
              {(["Executive", "Technical", "Consumer"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTrack(t)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    track === t
                      ? 'bg-[#f97316] text-white shadow-lg'
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {track === "Executive" && <ExecutiveTrack />}
          {track === "Technical" && <TechnicalTrack />}
          {track === "Consumer" && <ConsumerTrack />}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Core Technology Features</h2>
            <p className="mt-4 text-lg text-gray-300">Advanced wireless charging with precision engineering and intelligent power management.</p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-white/20 bg-[#2a3f5f]/50 p-7 shadow-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(249,115,22,0.3)] hover:border-orange-500/50 hover:scale-[1.02]">
              <div className="text-4xl">📐</div>
              <h3 className="mt-3 text-xl font-semibold text-white">Ultra-Thin Design</h3>
              <p className="mt-2 text-gray-300">Precision-engineered 6.99mm profile with 54mm × 107mm dimensions for seamless integration and maximum efficiency.</p>
            </div>
            <div className="rounded-xl border border-white/20 bg-[#2a3f5f]/50 p-7 shadow-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(249,115,22,0.3)] hover:border-orange-500/50 hover:scale-[1.02]">
              <div className="text-4xl">⚡️</div>
              <h3 className="mt-3 text-xl font-semibold text-white">Advanced Charging Coils</h3>
              <p className="mt-2 text-gray-300">High-efficiency wireless charging coils optimized for fast, reliable power transfer with universal device compatibility.</p>
            </div>
            <div className="rounded-xl border border-white/20 bg-[#2a3f5f]/50 p-7 shadow-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(249,115,22,0.3)] hover:border-orange-500/50 hover:scale-[1.02]">
              <div className="text-4xl">🧠</div>
              <h3 className="mt-3 text-xl font-semibold text-white">Smart Power Management</h3>
              <p className="mt-2 text-gray-300">Intelligent multi-source power optimization for maximum efficiency and device protection.</p>
            </div>
          </div>

          {/* Product Showcase Video */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-center mb-8 text-white">Device Specifications</h3>
            <div className="flex justify-center overflow-hidden px-4">
              <video 
                src="https://storage.googleapis.com/ambient-energy/Product/AmbientCharge%20X1/Video%20/grok-video-3649880f-4e2c-40d0-96d7-6a4292437292.mp4"
                controls
                autoPlay
                loop
                muted
                playsInline
                className="w-full max-w-4xl rounded-xl border border-gray-200 shadow-lg object-contain"
                style={{ maxHeight: '600px' }}
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          {/* Quick badges */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="rounded-lg border border-white/20 bg-[#2a3f5f]/50 p-4"><div className="text-sm text-gray-400">Dimensions</div><div className="mt-1 font-semibold text-white">54mm × 107mm</div></div>
            <div className="rounded-lg border border-white/20 bg-[#2a3f5f]/50 p-4"><div className="text-sm text-gray-400">Profile</div><div className="mt-1 font-semibold text-white">6.99mm thin</div></div>
            <div className="rounded-lg border border-white/20 bg-[#2a3f5f]/50 p-4"><div className="text-sm text-gray-400">Technology</div><div className="mt-1 font-semibold text-white">Wireless Qi</div></div>
            <div className="rounded-lg border border-white/20 bg-[#2a3f5f]/50 p-4"><div className="text-sm text-gray-400">Efficiency</div><div className="mt-1 font-semibold text-white">High Performance</div></div>
          </div>
        </div>
      </section>

      {/* Product Integration Video */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white">AmbientSense AI, AmbientCharge and AmbientConnect X1</h2>
            <p className="mt-4 text-lg text-gray-300">Complete ecosystem integration for intelligent power management</p>
          </div>
          <div className="flex justify-center overflow-hidden px-4">
            <video 
              src="https://storage.googleapis.com/ambient-energy/Product/AmbientCharge%20X1/Video%20/splash-main-video.mp4"
              controls
              autoPlay
              loop
              muted
              playsInline
              className="w-full max-w-5xl rounded-xl border border-gray-200 shadow-lg object-contain"
              style={{ maxHeight: '700px' }}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-white/10 bg-[#0A1A2F]/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            <div>
              <h3 className="font-bold text-white">Ambient Energy AI</h3>
              <p className="mt-2 text-sm text-gray-400">Advanced wireless charging technology with AI optimization.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white">Get in touch</h4>
              <p className="mt-2 text-sm text-gray-300">Interested in AmbientCharge X1? Contact us for detailed specifications and partnership opportunities.</p>
              <a href="mailto:info@ambient-energy.ai" className="mt-3 inline-block text-[#f97316] hover:text-[#ea580c] font-semibold">info@ambient-energy.ai</a>
            </div>
            <div>
              <h4 className="font-semibold text-white">Resources</h4>
              <ul className="mt-2 space-y-1 text-sm">
                <li><button onClick={() => setShowModal(true)} className="text-gray-300 hover:text-[#f97316] underline underline-offset-2">Technical Specifications</button></li>
                <li><a className="text-gray-300 hover:text-[#f97316]" href="#">Product Documentation</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-white/10 pt-4 text-center text-sm text-gray-400">© 2025 Ambient Energy AI Inc. All rights reserved.</div>
        </div>
      </footer>

      {/* Technical Specs Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/70 backdrop-blur">
          <div role="dialog" aria-modal="true" className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-5 border-b">
              <h2 className="text-xl md:text-2xl font-bold">AmbientCharge X1 — Technical Specifications</h2>
              <button 
                onClick={() => setShowModal(false)}
                className="p-2 rounded-md text-gray-500 hover:bg-gray-100"
                aria-label="Close specs"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="p-6 md:p-8 overflow-y-auto space-y-6">
              <div className="flex justify-center mb-6 overflow-hidden">
                <video 
                  src="https://storage.googleapis.com/ambient-energy/Video%20/Grok/Ambient-Charge%20grok-video-260fdbde-8da6-489b-8592-1439ebc33fe1.mp4"
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="max-w-full w-full rounded-lg object-contain"
                  style={{ maxHeight: '400px' }}
                >
                  Your browser does not support the video tag.
                </video>
              </div>

              <section>
                <h3 className="text-lg font-semibold text-[#f97316]">Overview</h3>
                <p className="mt-2 text-gray-700">The AmbientCharge X1 represents the next generation of wireless charging technology. With its ultra-thin 6.99mm profile and precision-engineered 54mm × 107mm dimensions, it delivers exceptional charging performance in a compact form factor.</p>
              </section>

              <section>
                <h3 className="text-lg font-semibold text-[#f97316]">Technical Specifications</h3>
                <div className="mt-4">
                  <iframe
                    src="https://docs.google.com/viewer?url=https://storage.googleapis.com/ambient-energy/Product/AmbientCharge%20X1/Technical%20Specifications_%20AmbientCharge%20X1%20Multi-Source%20Intelligence%20Module.pdf&embedded=true"
                    className="w-full rounded-lg border border-gray-200"
                    style={{ height: '600px' }}
                    title="AmbientCharge Technical Specifications"
                  />
                </div>
              </section>

              <div className="pt-2 flex gap-3">
                <a 
                  href="https://storage.googleapis.com/ambient-energy/Product/AmbientCharge%20X1/Technical%20Specifications_%20AmbientCharge%20X1%20Multi-Source%20Intelligence%20Module.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-gray-50"
                >
                  Download PDF Spec Sheet
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
};

// Executive Track Component
function ExecutiveTrack() {
  return (
    <div className="mt-8 grid md:grid-cols-2 gap-6">
      <div className="rounded-2xl p-6 bg-white/5 ring-1 ring-white/10">
        <h4 className="text-lg font-semibold mb-2 text-[#f97316]">Enterprise Value & ROI</h4>
        <p className="text-white/70 text-sm leading-relaxed">
          AmbientCharge X1 delivers measurable business impact through <strong>universal device compatibility</strong>, 
          <strong> 40-60% efficiency gains</strong>, and <strong>reduced infrastructure costs</strong>. 
          Integrates seamlessly with existing AmbientSense AI and AmbientConnect X1 for complete power ecosystem management.
        </p>
        <p className="text-white/60 text-xs mt-4">Target: Enterprise IoT deployments, industrial manufacturing, and smart building infrastructure</p>
        <div className="mt-4 space-y-2 text-sm text-white/80">
          <div>• Scalable licensing model: $4-12 per device/year</div>
          <div>• Reduced maintenance and battery replacement costs</div>
          <div>• Enhanced operational efficiency and uptime</div>
        </div>
        <h5 className="mt-5 text-sm font-semibold text-[#f97316]">Request ROI Calculator • Pricing Details • Case Studies</h5>
      </div>
      <div className="rounded-2xl p-6 bg-white/5 ring-1 ring-white/10">
        <h4 className="text-lg font-semibold mb-2 text-[#f97316]">Market Positioning</h4>
        <p className="text-white/70 text-sm">
          Position your organization at the forefront of wireless power innovation. AmbientCharge X1 addresses 
          <span className="text-white"> critical infrastructure needs</span> while delivering 
          <span className="text-white"> competitive advantages</span> in automation, efficiency, and sustainability.
        </p>
        <h5 className="mt-4 text-sm font-semibold text-[#f97316]">Deployment Tiers</h5>
        <ul className="mt-3 space-y-2 text-sm text-white/70 list-disc list-inside">
          <li>Pilot Program (100-500 devices)</li>
          <li>Production Phase (500-5,000 devices)</li>
          <li>Enterprise Scale (5,000+ devices)</li>
        </ul>
      </div>
    </div>
  );
}

// Technical Track Component
function TechnicalTrack() {
  return (
    <div className="mt-8 grid md:grid-cols-2 gap-6">
      <div className="rounded-2xl p-6 bg-white/5 ring-1 ring-white/10">
        <h4 className="text-lg font-semibold mb-2 text-emerald-300">Multi-Source Power Optimization</h4>
        <p className="text-white/70 text-sm mb-3">
          Advanced wireless charging with <strong>adaptive charging algorithms</strong> and <strong>precision-engineered coils</strong> 
          for maximum efficiency across diverse device types. Integrates RF harvesting, solar inputs, and traditional wireless charging.
        </p>
        <ul className="text-sm text-white/70 list-disc list-inside space-y-2">
          <li>Ultra-thin 6.99mm profile with 54mm × 107mm dimensions</li>
          <li>Multi-coil array for optimal power transfer</li>
          <li>Real-time power source switching and optimization</li>
          <li>40-60% efficiency improvement via AI orchestration</li>
        </ul>
        <p className="text-white/60 text-xs mt-3">Compatible with Qi standard and proprietary high-efficiency protocols</p>
      </div>
      <div className="rounded-2xl p-6 bg-white/5 ring-1 ring-white/10">
        <h4 className="text-lg font-semibold mb-2 text-emerald-300">Integration & Specifications</h4>
        <p className="text-white/70 text-sm mb-3">
          Designed for seamless integration with AmbientSense AI platform and AmbientConnect X1 connectivity layer. 
          Supports both standalone and ecosystem deployments with comprehensive API access.
        </p>
        <ul className="text-sm text-white/70 list-disc list-inside space-y-2">
          <li>Universal device compatibility (Qi-enabled devices)</li>
          <li>Thermal management and safety certifications</li>
          <li>REST API for power monitoring and analytics</li>
          <li>Edge AI processing for predictive power management</li>
        </ul>
        <div className="mt-5 flex flex-wrap gap-3">
          <button className="text-xs px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-500/20 hover:bg-emerald-500/20">
            Technical Datasheet
          </button>
          <button className="text-xs px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-500/20 hover:bg-emerald-500/20">
            Integration Guide
          </button>
        </div>
      </div>
    </div>
  );
}

// Consumer Track Component
function ConsumerTrack() {
  return (
    <div className="mt-8">
      <div className="rounded-2xl p-8 bg-gradient-to-br from-purple-500/10 to-pink-500/10 ring-1 ring-purple-500/20 text-center">
        <h4 className="text-2xl font-semibold mb-3 text-purple-300">Consumer Track Coming Soon</h4>
        <p className="text-white/70 max-w-2xl mx-auto">
          We're developing a direct-to-consumer experience for AmbientCharge X1. This will include simplified purchasing, 
          residential use cases, and consumer-friendly pricing. Stay tuned for updates.
        </p>
      </div>
    </div>
  );
}

export default AmbientChargeX1;
