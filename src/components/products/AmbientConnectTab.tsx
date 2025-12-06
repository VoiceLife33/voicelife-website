import React, { useMemo, useState, useEffect } from "react";
import { fetchProductByHandle, ShopifyProduct } from '@/lib/shopify';
import { useCartStore } from '@/stores/cartStore';
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

// Badge component
function Badge({ children }: { children: React.ReactNode }) {
  return <span className="inline-block rounded-full bg-blue-500/10 px-3 py-1 text-xs ring-1 ring-blue-500/20">{children}</span>;
}

// Executive Track
function ExecutiveTrack() {
  return (
    <div className="mt-8 grid md:grid-cols-2 gap-6">
      <div className="rounded-2xl p-6 bg-white/5 ring-1 ring-white/10">
        <h4 className="text-lg font-semibold mb-2 text-blue-300">Why invest-cost avoidance & risk mitigation</h4>
        <p className="text-white/70 text-sm leading-relaxed">
          An off-grid device can still run emergency or restricted mode with AmbientConnect X1 resilience, slashing outages by repurposing connectivity and generating passive DC power when wiring fails. This slashes three major vectors: <strong>(1) Regulatory compliance fines</strong> (HIPAA, SOC2, GDPR),  <strong>(2) Brand-reputation erosion</strong>, and <strong>(3) SLA penalties</strong>.
        </p>
        <p className="text-white/60 text-xs mt-4">Recommended use: Mid-tier to large enterprises facing industry-level compliance pressures.</p>
        <div className="mt-4 space-y-2 text-sm text-white/80">
          <div>Boost net power: 5-15 mW (dual-source harvesting)</div>
          <div>Hard cost: $60k–$80k/outage avoided</div>
        </div>
        <h5 className="mt-5 text-sm font-semibold text-blue-300">Open-Sim Calculator • Request Pricing & RA • Vizio DataRoom</h5>
      </div>
      <div className="rounded-2xl p-6 bg-white/5 ring-1 ring-white/10">
        <h4 className="text-lg font-semibold mb-2 text-blue-300">Buying group alignment</h4>
        <p className="text-white/70 text-sm">
          Your business continuity officer sees <span className="text-white">SLA protection</span>, the CTO sees <span className="text-white">a safe-to-deploy edge solution</span> compatible with your existing stacks. The CFO sees <span className="text-white">big downtime avoidance, not capital sink</span>.
        </p>
        <h5 className="mt-4 text-sm font-semibold text-blue-300">B2B track (by segment)</h5>
        <ul className="mt-3 space-y-2 text-sm text-white/70 list-disc list-inside">
          <li>POC kit (50–200 devices)</li>
          <li>Pre-prod phase-in (500–5,000 devices)</li>
          <li>Fleet-wide roll-out (5,000+ devices)</li>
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
        <h4 className="text-lg font-semibold mb-2 text-emerald-300">Ambient RF + Org-Hybrid-Side — Continuous Power</h4>
        <p className="text-white/70 text-sm mb-3">
          Harvesting dual-source energy (ambient RF & LEO satellite beaming). Combined with Quantum-Reconfigurable meta-materials (real-time frequency match), we capture 40–60% RF-to-DC conversion.
        </p>
        <ul className="text-sm text-white/70 list-disc list-inside space-y-2">
          <li>µW-grade solar "piggyback" or on-phone micro-panels</li>
          <li>Meta-layer for <strong>adaptive rectification</strong></li>
          <li>40–60% average direct-beam-assist harvesting</li>
        </ul>
        <p className="text-white/60 text-xs mt-3">Real-time AI orchestration balances storage & QKD overhead.</p>
      </div>
      <div className="rounded-2xl p-6 bg-white/5 ring-1 ring-white/10">
        <h4 className="text-lg font-semibold mb-2 text-emerald-300">Satellite Connectivity — Network extension</h4>
        <p className="text-white/70 text-sm mb-3">
          When the last tower fails, our satellite-assist (LEO) kicks in for short-burst messaging or restricted-band ops. Starlink or similar constellations share capacity with small-device antennas.
        </p>
        <ul className="text-sm text-white/70 list-disc list-inside space-y-2">
          <li>High-gain antennas (phased arrays with 500-1,000 elements) to beam-steer Ku/Ka</li>
          <li>40-60% uplink efficiency</li>
          <li>Suitable for emergency SOS, quick data-sync, last-mile connectivity</li>
        </ul>
        <p className="text-white/60 text-xs mt-3">No cable is required—satellite link is your fallback network.</p>
      </div>
    </div>
  );
}

// Consumer Track
function ConsumerTrack() {
  return (
    <div className="mt-8">
      <div className="rounded-2xl p-8 bg-gradient-to-br from-purple-500/10 to-pink-500/10 ring-1 ring-purple-500/20 text-center">
        <h4 className="text-2xl font-semibold mb-3 text-purple-300">Consumer Track Coming Soon</h4>
        <p className="text-white/70 max-w-2xl mx-auto">
          We're developing a direct-to-consumer experience for AmbientConnect X1. This will include simplified purchasing options for personal use, home emergency backup systems, and outdoor adventure applications. Stay tuned for updates on consumer availability and pricing.
        </p>
      </div>
    </div>
  );
}

const AmbientConnectTab = () => {
  const [track, setTrack] = useState<"Executive" | "Technical" | "Consumer">("Executive");
  const [roiInputs, setRoiInputs] = useState({
    size: "large",
    annualDowntimeMin: 240,
    avoidedPercent: 35,
  });
  const [product, setProduct] = useState<{ node: ShopifyProduct['node'] } | null>(null);
  const [isLoadingProduct, setIsLoadingProduct] = useState(true);
  const addItem = useCartStore(state => state.addItem);

  useEffect(() => {
    async function loadProduct() {
      try {
        const productData = await fetchProductByHandle('ambientconnect-x1-founders-edition-the-cable-free-survival-battery');
        if (productData) {
          setProduct({ node: productData });
        }
      } catch (error) {
        console.error('Error loading product:', error);
      } finally {
        setIsLoadingProduct(false);
      }
    }
    loadProduct();
  }, []);

  const handlePreOrder = () => {
    if (!product || !product.node.variants.edges[0]) {
      toast.error("Product not available");
      return;
    }

    const variant = product.node.variants.edges[0].node;
    const cartItem = {
      product: product as ShopifyProduct,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions
    };
    
    addItem(cartItem);
    toast.success("Added to cart!", {
      description: "AmbientConnect X1 Founder's Edition added to your cart"
    });
  };

  const costPerMinute = useMemo(() => (roiInputs.size === "small" ? 427 : 9000), [roiInputs.size]);
  const avoidedMinutes = useMemo(
    () => Math.max(0, (roiInputs.annualDowntimeMin * roiInputs.avoidedPercent) / 100),
    [roiInputs.annualDowntimeMin, roiInputs.avoidedPercent]
  );
  const estimatedSavings = useMemo(() => avoidedMinutes * costPerMinute, [avoidedMinutes, costPerMinute]);

  return (
    <div className="text-slate-100">
      {/* Hero */}
      <section className="relative isolate overflow-hidden py-16">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background opacity-100" />
        <div className="absolute -top-32 left-1/2 size-[48rem] -translate-x-1/2 rounded-full blur-3xl bg-blue-400/10" />
        <div className="container mx-auto max-w-7xl px-6 relative">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="uppercase tracking-widest text-blue-300/80 text-xs mb-3">Enterprise Resilience</p>
              <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
                AmbientConnect X1 <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-cyan-200 to-blue-300">Accessory Case Works With Mobile Devices</span>
              </h1>
              <p className="mt-5 text-slate-300 max-w-2xl">
                Enterprise-grade communication and continuous power delivery for mission-critical devices. When grids fail and towers go dark, X1 keeps your edge online with
                satellite-assist comms, multi-spectrum energy harvesting, and AI-optimized power orchestration.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                <Badge>≥ 99.9% uptime (target)</Badge>
                <Badge>Secure DC output</Badge>
                <Badge>LEO‑assist capable</Badge>
                <Badge>+40% AI efficiency vs. passive (target)</Badge>
                <Badge>Quantum‑resistant (PQC + optional QKD)</Badge>
                <Badge>Q‑SEL proof‑of‑power</Badge>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <button 
                  onClick={handlePreOrder} 
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-xl hover:scale-105 transition-all shadow-lg hover:shadow-blue-500/50"
                  disabled={isLoadingProduct}
                >
                  {isLoadingProduct ? (
                    <>
                      <Loader2 className="inline w-4 h-4 mr-2 animate-spin" />
                      Loading...
                    </>
                  ) : (
                    `🔥 Pre‑Order Founder's Edition — $${product?.node.priceRange.minVariantPrice.amount || "250"}`
                  )}
                </button>
                <a href="/request-demo" className="px-6 py-3 bg-slate-800 text-white font-semibold rounded-xl hover:bg-slate-700 transition-all">Request a Demo</a>
                <a href="#tracks" className="px-6 py-3 text-slate-300 font-semibold hover:text-blue-400 transition-all">Learn More ↓</a>
              </div>
              <p className="mt-4 text-slate-400 text-sm">Unreliable power makes unreliable systems—full stop.</p>
            </div>
            <div className="relative overflow-hidden">
              <div className="aspect-video rounded-2xl overflow-hidden bg-black relative transition-all duration-300 hover:shadow-[0_0_40px_rgba(59,130,246,0.3)]">
                <video 
                  className="w-full max-w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="AmbientConnect X1 product demonstration"
                >
                  <source src="https://storage.googleapis.com/ambient-energy/Product/AmbientConnect%20X1/Video%20/AmbientConnect%20Good%20.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Summary */}
      <section className="py-12 bg-gradient-to-b from-blue-500/10 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-4">Executive Summary</h2>
            <p className="text-slate-300 leading-relaxed">
              AmbientConnect X1 delivers enterprise-grade resilience through integrated satellite connectivity and continuous power harvesting. Engineered for mission-critical environments, it maintains ≥99.9% uptime by seamlessly transitioning to LEO satellite-assist when terrestrial infrastructure fails. The system combines multi-spectrum energy harvesting (5-15mW DC output), AI-optimized power orchestration with +40% efficiency gains, and quantum-resistant security protocols. Targeting enterprises facing regulatory compliance pressures (HIPAA, SOC2, GDPR), X1 eliminates three critical risk vectors: compliance fines, brand erosion, and SLA penalties—delivering $60k-$80k per outage avoided across Industrial IoT, Medical Devices, Automotive, and Critical Infrastructure sectors.
            </p>
          </div>
        </div>
      </section>

      {/* Quick audience links */}
      <section id="tracks" className="container mx-auto max-w-7xl px-6 py-8">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="text-xl md:text-2xl font-semibold">Choose your track</h2>
          <div className="inline-flex rounded-2xl bg-slate-800/50 p-1 ring-1 ring-slate-700">
            {(["Executive", "Technical", "Consumer"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTrack(t)}
                className={`px-4 py-2 rounded-xl text-sm transition-all duration-300 ${
                  t === track 
                    ? t === "Consumer" 
                      ? "bg-purple-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]" 
                      : "bg-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.4)]" 
                    : "text-slate-300 hover:bg-slate-700"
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
      </section>

      {/* Specs + Features */}
      <section id="specs" className="container mx-auto max-w-7xl px-6 py-12">
        <h3 className="text-2xl font-semibold mb-8 text-center">Key Features & Technical Specifications</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl p-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 ring-1 ring-blue-500/20">
            <h4 className="text-lg font-semibold mb-2 text-blue-300">Satellite Connectivity — Network</h4>
            <ul className="text-sm text-slate-300 space-y-2 list-disc list-inside">
              <li>High-gain antennas (phased arrays with 500-1,000 patch elements) to steer Ku/Ka-band beams from LEO constellations like Starlink</li>
              <li>Backup link with 40-60% uplink efficiency</li>
              <li>~500-700 mW of radiated RF, Ku/Ka-band, delivers usable DC power (5-15 mW) + data connectivity</li>
            </ul>
          </div>

          <div className="rounded-2xl p-6 bg-gradient-to-br from-purple-500/10 to-fuchsia-500/10 ring-1 ring-purple-500/20">
            <h4 className="text-lg font-semibold mb-2 text-purple-300">Ambient RF + Org-Beamed-Side — Continuous Power</h4>
            <ul className="text-sm text-slate-300 space-y-2 list-disc list-inside">
              <li>~60dBm (1 W) typical beam from multi-channel rectennas</li>
              <li>Output: 5-15 mW supplemental DC from continuous satellite "piggyback" power beaming, extending runtime 20-30% (multi-hour)</li>
              <li>40-60% average active conversion efficiency for reliable messaging and data connectivity off-grid</li>
            </ul>
          </div>

          <div className="rounded-2xl p-6 bg-gradient-to-br from-emerald-500/10 to-green-500/10 ring-1 ring-emerald-500/20">
            <h4 className="text-lg font-semibold mb-2 text-emerald-300">AmbientSense™ AI — Real-Time Optimization</h4>
            <ul className="text-sm text-slate-300 space-y-2 list-disc list-inside">
              <li>Predictive orchestration: load shapes & threat signals + local data feeds</li>
              <li>Frequency-agile antenna layer: tune with Q-sen, selective-harvest best-chance band</li>
              <li>Q-SEN (20-300 GHz): blockchain-logged usage metrics → insurance + trust transparency</li>
            </ul>
          </div>
        </div>

        {/* Hardware Specs */}
        <div className="mt-8 rounded-2xl bg-slate-800/30 p-8 ring-1 ring-slate-700">
          <h4 className="text-xl font-semibold mb-6">Hardware Specs</h4>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h5 className="text-sm font-semibold text-blue-300 mb-2">Satellite Module</h5>
              <ul className="text-sm text-slate-300 space-y-1 list-disc list-inside">
                <li>Ku/Ka-band compatibility (10-30 GHz with Starlink compatibility)</li>
                <li>Adaptive patch arrays (500+ array elements)</li>
                <li>Multi-mode link: data + power harvesting</li>
              </ul>
            </div>
            <div>
              <h5 className="text-sm font-semibold text-purple-300 mb-2">Power Stack</h5>
              <ul className="text-sm text-slate-300 space-y-1 list-disc list-inside">
                <li>Dual-source rectenna array</li>
                <li>Output: 5-15 mW supplemental DC + backup charging</li>
                <li>Adaptive meta-layer (real-time matching frequency, 40-60% efficiency in power-draw mode)</li>
              </ul>
            </div>
            <div>
              <h5 className="text-sm font-semibold text-emerald-300 mb-2">Q-Business Insight</h5>
              <ul className="text-sm text-slate-300 space-y-1 list-disc list-inside">
                <li>On-device ML pod for load forecasting</li>
                <li>ChampIoness™ AI for threat detection & attestation logging</li>
              </ul>
            </div>
            <div>
              <h5 className="text-sm font-semibold text-orange-300 mb-2">Quantum Assurance</h5>
              <ul className="text-sm text-slate-300 space-y-1 list-disc list-inside">
                <li>Q-SEN: Proof-of-Cycle-of-Power (PQC) standard NLM-Kyber</li>
                <li>Optional: QKD chip for end-to-end quantum-resistant security primitive RNG-quantum data path</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Product Demo Videos */}
      <section id="product-demo" className="container mx-auto max-w-7xl px-6 py-12">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-semibold">AmbientConnect X1 in Action</h3>
          <p className="text-slate-400 mt-2 max-w-3xl mx-auto">
            See the X1 resilience sleeve and global satellite network in real-world scenarios.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-lg font-semibold mb-3">Product Demo</h4>
            <AspectRatio ratio={16 / 9}>
              <div className="rounded-2xl overflow-hidden bg-black relative transition-all duration-300 hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] ring-1 ring-slate-700 h-full">
                <video 
                  className="w-full max-w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="AmbientConnect X1 demonstration video"
                >
                  <source src="/ambientconnect-x1-demo.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </AspectRatio>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-3">Technical Deep Dive</h4>
            <AspectRatio ratio={16 / 9}>
              <div className="rounded-2xl overflow-hidden bg-black relative transition-all duration-300 hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] ring-1 ring-slate-700 h-full">
                <video 
                  className="w-full max-w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Technical overview video"
                >
                  <source src="/ambientconnect-x1-technical.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </AspectRatio>
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <section id="roi" className="container mx-auto max-w-7xl px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h3 className="text-2xl font-semibold">Downtime Avoidance ROI Calculator</h3>
            <p className="text-slate-400 mt-2 max-w-2xl">
              Estimate annual value from resilience. Benchmarks: <span className="text-white">$9,000/min</span> (large/medium enterprise) and <span className="text-white">$427/min</span> (small). Enter your baseline downtime and the expected % reduction with AmbientConnect X1.
            </p>
            <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
              <label className="grid gap-2 text-sm">
                <span className="text-slate-400">Company size</span>
                <select
                  value={roiInputs.size}
                  onChange={(e) => setRoiInputs((s) => ({ ...s, size: e.target.value }))}
                  className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:border-blue-500 focus:outline-none"
                >
                  <option value="large">Large/Medium — $9,000/min</option>
                  <option value="small">Small — $427/min</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm">
                <span className="text-slate-400">Annual downtime (min)</span>
                <input
                  type="number"
                  min={0}
                  value={roiInputs.annualDowntimeMin}
                  onChange={(e) => setRoiInputs((s) => ({ ...s, annualDowntimeMin: Number(e.target.value) }))}
                  className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:border-blue-500 focus:outline-none"
                />
              </label>
              <label className="grid gap-2 text-sm sm:col-span-2">
                <span className="text-slate-400">Expected downtime reduction (%)</span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={roiInputs.avoidedPercent}
                  onChange={(e) => setRoiInputs((s) => ({ ...s, avoidedPercent: Number(e.target.value) }))}
                  className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:border-blue-500 focus:outline-none"
                />
              </label>
            </form>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-8 ring-1 ring-blue-500/30 lg:sticky lg:top-24">
            <h4 className="text-lg font-semibold mb-2">Estimated avoided downtime</h4>
            <p className="text-3xl font-bold text-blue-300">{avoidedMinutes.toFixed(0)} minutes/year</p>
            <div className="mt-6 pt-6 border-t border-slate-700">
              <h5 className="text-sm uppercase tracking-wide text-slate-400 mb-2">Estimated Annual Savings</h5>
              <p className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                ${estimatedSavings.toLocaleString()}
              </p>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Based on industry downtime-cost benchmarks. Actual savings may vary.
            </p>
          </div>
        </div>
      </section>

      {/* Target Applications & Value */}
      <section className="container mx-auto max-w-7xl px-6 py-12">
        <h3 className="text-2xl font-semibold mb-8 text-center">Target Applications & Value</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl p-6 bg-slate-800/30 ring-1 ring-slate-700">
            <h4 className="text-lg font-semibold mb-3 text-blue-300">Disaster & Emergency Services</h4>
            <p className="text-sm text-slate-300 mb-3">
              Resilient 24/7 access for first-resp (off-grid) devices in an emergency scenario.
            </p>
            <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
              <li>Critical comms in adverse conditions when infrastructure isn't up</li>
              <li>No cable-enabled network, satellite-side power gen</li>
            </ul>
          </div>

          <div className="rounded-2xl p-6 bg-slate-800/30 ring-1 ring-slate-700">
            <h4 className="text-lg font-semibold mb-3 text-purple-300">Industrial IoT & Remote Operations</h4>
            <p className="text-sm text-slate-300 mb-3">
              Ideal for offshore platforms, mining operations, and remote sensor networks where power infrastructure is challenging or cost-prohibitive.
            </p>
            <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
              <li>Pipeline monitoring and offshore sensor arrays</li>
              <li>Mining environments where cable installation poses safety or cost concerns</li>
              <li>Remote IoT devices requiring 24/7 connectivity</li>
            </ul>
          </div>

          <div className="rounded-2xl p-6 bg-slate-800/30 ring-1 ring-slate-700">
            <h4 className="text-lg font-semibold mb-3 text-emerald-300">Mission-Critical B2B</h4>
            <p className="text-sm text-slate-300 mb-3">
              Finance: $100k+ per outage cost of downtime in high-frequency scenarios.
            </p>
            <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
              <li>Healthcare networks: outage = HIPAA sanction + client safety</li>
              <li>Defense/industrial: outage = lethal liability or massive SLA breach</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Credibility & Assurance */}
      <section className="container mx-auto max-w-7xl px-6 py-12">
        <h3 className="text-2xl font-semibold mb-6">Credibility & Assurance</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-slate-800/30 p-6 ring-1 ring-slate-700">
            <ul className="space-y-3 text-sm text-slate-300 list-disc list-inside">
              <li>Hardware AmbientConnect supply-chain assure & local-distribute tracking</li>
              <li>Founders-tier: 1st-wave advantage on a disruptive new category</li>
              <li>Quantum-resistant, QSEN-recorded device-trace power logs for trust</li>
              <li>Q-SEN: RD-0000+ adaptive metadata power layer for audit</li>
              <li>Security: NIST PQC-compliant or hybrid-QKD (enterprise+) for quantum-resistance threat awareness</li>
              <li>Google deployment partnership has us scale from (3rd-party) cross-check data</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 p-6 ring-1 ring-blue-500/20">
            <h4 className="font-semibold mb-3 text-blue-300">Timeline & Resources</h4>
            <p className="text-sm text-slate-300">
              White Paper • Technical Stack Guide • System Builders Documentation
            </p>
            <p className="text-sm text-slate-300 mt-3">
              Expected general availability: Q2 2026. Founder's Edition ships: Q1 2026.
            </p>
          </div>
        </div>
      </section>

      {/* Schedule & Contact */}
      <section id="demo" className="container mx-auto max-w-7xl px-6 py-12 mb-8">
        <div className="rounded-2xl bg-gradient-to-r from-blue-500/20 to-cyan-500/20 p-8 ring-1 ring-blue-500/30 text-center">
          <h3 className="text-2xl font-semibold mb-4">Schedule B2B Contact • Request Pricing & RA • Review</h3>
          <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
            Ready to protect your infrastructure? Contact us for enterprise pricing, ROI analysis, and deployment planning.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a 
              href="/request-demo" 
              className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-500/50"
            >
              Request a Demo
            </a>
            <a 
              href="/contact" 
              className="px-6 py-3 bg-slate-800 text-white font-semibold rounded-xl hover:bg-slate-700 transition-all"
            >
              Contact Sales
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AmbientConnectTab;
