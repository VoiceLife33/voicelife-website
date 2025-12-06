import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

// Badge component
function Badge({ children }: { children: React.ReactNode }) {
  return <span className="inline-block rounded-full bg-blue-500/10 px-3 py-1 text-xs ring-1 ring-blue-500/20">{children}</span>;
}

// Executive Track
function ExecutiveTrack() {
  return (
    <div className="mt-8 grid md:grid-cols-2 gap-6">
      <div className="rounded-2xl p-6 bg-white/5 ring-1 ring-white/10">
        <h4 className="text-lg font-semibold mb-2 text-blue-300">Why invest — cost efficiency & deployment flexibility</h4>
        <p className="text-white/70 text-sm leading-relaxed">
          AmbientCharge X1's ultra-thin wireless charging platform (6.99mm profile) eliminates cable infrastructure costs while delivering enterprise-grade reliability. By combining precision coils with AI-optimized power delivery, it reduces installation complexity by 70% and maintenance overhead by 50%. This delivers immediate ROI through <strong>(1) Infrastructure cost reduction</strong>, <strong>(2) Faster deployment cycles</strong>, and <strong>(3) Lower maintenance burden</strong>.
        </p>
        <p className="text-white/60 text-xs mt-4">Recommended use: Enterprises deploying IoT devices, medical equipment, or automotive systems at scale.</p>
        <div className="mt-4 space-y-2 text-sm text-white/80">
          <div>Power delivery: 5-15W optimized charging</div>
          <div>Cost savings: $200-400 per device over 3 years</div>
        </div>
        <h5 className="mt-5 text-sm font-semibold text-blue-300">Request Demo • Enterprise Pricing • Technical Documentation</h5>
      </div>
      <div className="rounded-2xl p-6 bg-white/5 ring-1 ring-white/10">
        <h4 className="text-lg font-semibold mb-2 text-blue-300">Buying group alignment</h4>
        <p className="text-white/70 text-sm">
          Your operations team sees <span className="text-white">simplified deployment</span>, the CTO sees <span className="text-white">scalable wireless infrastructure</span> compatible with existing systems. The CFO sees <span className="text-white">measurable ROI through reduced cabling and maintenance costs</span>.
        </p>
        <h5 className="mt-4 text-sm font-semibold text-blue-300">B2B licensing tracks</h5>
        <ul className="mt-3 space-y-2 text-sm text-white/70 list-disc list-inside">
          <li>Pilot program ($4-6/device/year, 100-500 units)</li>
          <li>Mid-scale deployment ($6-9/device/year, 500-5,000 units)</li>
          <li>Enterprise fleet ($9-12/device/year, 5,000+ units)</li>
        </ul>
      </div>
    </div>
  );
}

// Technical Track
function TechnicalTrack() {
  return (
    <div className="mt-8 grid md:grid-cols-2 gap-6">
      <div className="rounded-2xl p-6 bg-white/5 ring-1 ring-white/10">
        <h4 className="text-lg font-semibold mb-2 text-emerald-300">Precision Coil Technology — Ultra-thin Design</h4>
        <p className="text-white/70 text-sm mb-3">
          Our 6.99mm profile integrates multi-layer precision coils with adaptive impedance matching. Combined with AI-optimized frequency control, we achieve 85-92% power transfer efficiency across varying load conditions.
        </p>
        <ul className="text-sm text-white/70 list-disc list-inside space-y-2">
          <li>54mm × 107mm compact footprint</li>
          <li>Adaptive coil tuning for optimal coupling</li>
          <li>Real-time thermal management system</li>
        </ul>
        <p className="text-white/60 text-xs mt-3">AI orchestration optimizes charging curves based on device type and battery condition.</p>
      </div>
      <div className="rounded-2xl p-6 bg-white/5 ring-1 ring-white/10">
        <h4 className="text-lg font-semibold mb-2 text-emerald-300">Multi-Source Intelligence — Power Ecosystem</h4>
        <p className="text-white/70 text-sm mb-3">
          Integrates with AmbientSense AI for predictive power management and AmbientConnect X1 for backup power scenarios. The system dynamically routes power from multiple sources while maintaining charging efficiency.
        </p>
        <ul className="text-sm text-white/70 list-disc list-inside space-y-2">
          <li>Universal device compatibility (Qi-standard)</li>
          <li>Foreign object detection and safety protocols</li>
          <li>Integration with renewable energy sources</li>
        </ul>
        <p className="text-white/60 text-xs mt-3">Supports enterprise fleet management through centralized monitoring.</p>
      </div>
      <div className="rounded-2xl p-6 bg-white/5 ring-1 ring-white/10 md:col-span-2">
        <h4 className="text-lg font-semibold mb-2 text-emerald-300">Technical Specifications</h4>
        <div className="grid md:grid-cols-3 gap-4 text-sm text-white/70">
          <div>
            <p className="font-semibold text-white mb-1">Physical</p>
            <ul className="space-y-1">
              <li>Dimensions: 54×107×6.99mm</li>
              <li>Weight: 45g</li>
              <li>Operating temp: -20°C to 60°C</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white mb-1">Electrical</p>
            <ul className="space-y-1">
              <li>Output: 5-15W</li>
              <li>Efficiency: 85-92%</li>
              <li>Frequency: 110-205 kHz</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white mb-1">Compliance</p>
            <ul className="space-y-1">
              <li>Qi-certified</li>
              <li>FCC/CE compliant</li>
              <li>RoHS certified</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// Consumer Track (placeholder for future)
function ConsumerTrack() {
  return (
    <div className="mt-8">
      <div className="rounded-2xl p-8 bg-gradient-to-br from-purple-500/10 to-pink-500/10 ring-1 ring-purple-500/20 text-center">
        <h4 className="text-2xl font-semibold mb-3 text-purple-300">Consumer Track Coming Soon</h4>
        <p className="text-white/70 max-w-2xl mx-auto">
          We're developing a direct-to-consumer experience for AmbientCharge X1. This will include simplified purchasing, residential use cases, and consumer-friendly pricing. Stay tuned for updates.
        </p>
      </div>
    </div>
  );
}

const AmbientChargeTab = () => {
  const [showModal, setShowModal] = useState(false);
  const [activeTrack, setActiveTrack] = useState<'executive' | 'technical' | 'consumer'>('executive');

  return (
    <div className="text-slate-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold ring-1 ring-white/20">New · Wireless Charging Innovation</span>
              <h1 className="mt-4 text-4xl md:text-5xl font-extrabold leading-tight">AmbientCharge X1</h1>
              <p className="mt-4 text-lg/7 text-slate-300">Ultra-thin wireless charging technology with precision engineering. Features 54mm × 107mm dimensions, 6.99mm profile, and <span className="font-semibold">multi-source intelligence</span> for optimized power delivery.</p>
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

      {/* Executive Summary with Track Selector */}
      <section className="py-12 bg-gradient-to-b from-blue-500/10 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-4">Executive Summary</h2>
            <p className="text-slate-300 leading-relaxed">
              AmbientCharge X1 represents a breakthrough in wireless charging technology, combining ultra-thin design (6.99mm profile) with intelligent multi-source power optimization. Engineered with precision coils and adaptive charging algorithms, it delivers universal device compatibility while maintaining high efficiency. The system integrates seamlessly with AmbientSense AI and AmbientConnect X1 for complete power ecosystem management, targeting enterprise applications in Industrial IoT, Medical Devices, Automotive, and Robotics sectors with a scalable licensing model ($4-12 per device/year).
            </p>
            
            {/* Track Selector */}
            <div className="mt-8 flex justify-end gap-3">
              <h3 className="mr-auto text-lg font-semibold text-white">Choose your track</h3>
              <button
                onClick={() => setActiveTrack('executive')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTrack === 'executive'
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'bg-white/5 text-white/70 hover:bg-white/10 ring-1 ring-white/10'
                }`}
              >
                Executive
              </button>
              <button
                onClick={() => setActiveTrack('technical')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTrack === 'technical'
                    ? 'bg-emerald-500 text-white shadow-lg'
                    : 'bg-white/5 text-white/70 hover:bg-white/10 ring-1 ring-white/10'
                }`}
              >
                Technical
              </button>
              <button
                onClick={() => setActiveTrack('consumer')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTrack === 'consumer'
                    ? 'bg-purple-500 text-white shadow-lg'
                    : 'bg-white/5 text-white/70 hover:bg-white/10 ring-1 ring-white/10'
                }`}
              >
                Consumer
              </button>
            </div>

            {/* Track Content */}
            {activeTrack === 'executive' && <ExecutiveTrack />}
            {activeTrack === 'technical' && <TechnicalTrack />}
            {activeTrack === 'consumer' && <ConsumerTrack />}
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
              style={{ maxHeight: '650px' }}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>



      {/* Live Tech Showcase */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-purple-500/20 to-orange-500/20 p-8 ring-1 ring-purple-500/30 text-center">
            <h3 className="text-2xl font-semibold mb-4">Live Tech Showcase</h3>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Experience our technology live and see the demonstrations in action
            </p>
            <Button 
              asChild
              className="bg-[#f97316] text-white hover:bg-[#ea580c] font-semibold shadow-lg"
            >
              <a href="/live-demo">View Live Demonstration →</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Request Licensing Kit CTA */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 p-8 ring-1 ring-blue-500/30 text-center">
            <h3 className="text-2xl font-semibold mb-4">Enterprise Licensing</h3>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Request a licensing kit for enterprise integration and deployment
            </p>
            <Button 
              asChild
              className="bg-blue-500 text-white hover:bg-blue-600 font-semibold shadow-lg"
            >
              <a href="/request-licensing-kit">Request Licensing Kit</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Technical Specs Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative bg-[#1a2332] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-auto ring-1 ring-white/20">
            <div className="sticky top-0 z-10 flex items-center justify-between p-6 bg-[#1a2332]/95 backdrop-blur border-b border-white/10">
              <h2 className="text-2xl font-bold text-white">Technical Specifications</h2>
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 hover:bg-white/10 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
            <div className="p-6">
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">Technical specifications document is being prepared.</p>
                <Button onClick={() => setShowModal(false)}>Close</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AmbientChargeTab;
