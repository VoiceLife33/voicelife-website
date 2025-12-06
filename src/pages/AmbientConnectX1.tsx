import React, { useMemo, useState, useEffect } from "react";
import Header from '@/components/Header';
import { fetchProductByHandle, ShopifyProduct } from '@/lib/shopify';
import { useCartStore } from '@/stores/cartStore';
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

// AmbientConnect X1 — Enterprise Resilience Page
// Single-file React component with TailwindCSS + Blue Theme

export default function AmbientConnectX1Page() {
  const [track, setTrack] = useState<"Executive" | "Technical" | "Consumer">("Executive");
  const [roiInputs, setRoiInputs] = useState({
    size: "large", // large/medium vs small
    annualDowntimeMin: 240, // minutes/year
    avoidedPercent: 35, // % downtime reduced by deploying X1 (user-estimate)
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
    <div className="min-h-screen bg-[#0B1226] text-white">
      <Header />
      
      {/* Pre-Order Banner */}
      <div className="bg-gradient-to-r from-red-600 via-orange-600 to-red-600 py-3 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
        <div className="relative z-10 flex items-center justify-center gap-4 flex-wrap">
          <span className="text-white font-bold text-sm md:text-base">
            🔥 LIMITED FOUNDER'S EDITION: Pre-Order Now for ${product?.node.priceRange.minVariantPrice.amount || "250"} • Only 160 Units Left
          </span>
          <button 
            onClick={handlePreOrder} 
            className="btn-primary"
            disabled={isLoadingProduct}
          >
            {isLoadingProduct ? (
              <>
                <Loader2 className="inline w-4 h-4 mr-2 animate-spin" />
                Loading...
              </>
            ) : (
              "Pre-Order Now →"
            )}
          </button>
        </div>
      </div>

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1226] via-[#101935] to-[#0B1226] opacity-100" />
        <div className="absolute -top-32 left-1/2 size-[48rem] -translate-x-1/2 rounded-full blur-3xl bg-blue-400/10" />
        <div className="container mx-auto max-w-7xl px-6 pt-16 pb-10 relative">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="uppercase tracking-widest text-blue-300/80 text-xs mb-3">Enterprise Resilience</p>
              <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
                AmbientConnect X1 <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-cyan-200 to-blue-300">Accessory Case Works With Smartphones</span>
              </h1>
              <p className="mt-5 text-white/80 max-w-2xl">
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
                  className="btn-primary"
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
                <a href="#demo" className="btn-secondary">Request a Demo</a>
                <a href="#tracks" className="btn-ghost">Explore Page ↓</a>
              </div>
              <p className="mt-4 text-white/60 text-sm">Unreliable power makes unreliable systems—full stop.</p>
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

      {/* Quick audience links */}
      <section id="tracks" className="container mx-auto max-w-7xl px-6 py-8">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="text-xl md:text-2xl font-semibold">Choose your track</h2>
          <div className="inline-flex rounded-2xl bg-white/5 p-1 ring-1 ring-white/10">
            {(["Executive", "Technical", "Consumer"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTrack(t)}
                className={`px-4 py-2 rounded-xl text-sm transition-all duration-300 ${
                  t === track ? "bg-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.4)]" : "text-white hover:bg-white/10"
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
      <section id="specs" className="container mx-auto max-w-7xl px-6 py-10">
        <h3 className="text-2xl font-semibold">Key Features & Technical Specifications</h3>
        <p className="text-white/70 mt-2 max-w-3xl">
          Validated capabilities for network resilience, continuous power delivery, and AI‑optimized performance. Metrics labeled as "target" are under active validation during pilots and certification.
        </p>

        <div className="grid lg:grid-cols-3 gap-6 mt-8">
          <SpecCard
            title="Satellite Connectivity — Network Resilience"
            bullets={[
              "Core: LEO‑assist connectivity when terrestrial networks fail",
              "Bands: Ku 10.7–14.5 GHz; Ka 17.7–42.5 GHz",
              "Use: Maintains data links in remote/disaster contexts",
            ]}
          />
          <SpecCard
            title="Ambient RF + Day‑&‑Night Solar — Continuous Power"
            bullets={[
              "Inputs: Wi‑Fi, 5G NR (sub‑6/mmWave), day‑&‑night solar",
              "Output: Stable, secure DC; mitigates battery failure points",
              "Goal: Near‑100% device uptime for mission‑critical ops",
            ]}
          />
          <SpecCard
            title="AmbientSense™ AI — Real‑Time Optimization"
            bullets={[
              "+40% efficiency vs. passive harvesting (target)",
              "Predictive orchestration, fault recovery, input switching",
              "Q‑SEL cryptographic metering for auditable SLAs",
            ]}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <KeyValue label="Satellite Bands" value="Ku 10.7–14.5 GHz; Ka 17.7–42.5 GHz (LEO‑assist capable)" />
          <KeyValue label="Energy Inputs" value="Wi‑Fi • 5G NR sub‑6/mmWave • Day‑&‑Night Solar" />
          <KeyValue label="Power Output" value="Secure DC output; battery‑failure mitigation" />
          <KeyValue label="AI Controller" value="AmbientSense™ AI (real‑time optimization & allocation)" />
          <KeyValue label="Efficiency Gain (target)" value="+40% vs. passive systems" />
          <KeyValue label="Assurance" value="Q‑SEL Proof‑of‑Power • PQC + optional QKD" />
        </div>
      </section>

      {/* Applications */}
      <section id="applications" className="bg-white/5 border-y border-white/10">
        <div className="container mx-auto max-w-7xl px-6 py-12">
          <h3 className="text-2xl font-semibold">Target Applications & Value</h3>
          <p className="text-white/70 mt-2 max-w-3xl">Built for high‑stakes environments where downtime is unacceptable.</p>

          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <AppCard
              title="Disaster & Emergency Services"
              problem="Avg. ~72 hours of downtime post‑failure"
              value="Resilient comms + off‑grid power when infrastructure fails"
            />
            <AppCard
              title="Industrial IoT / Remote Ops"
              problem="~47% of IoT devices fail due to battery depletion"
              value="Supplemental energy + verifiable power delivery for reliability"
            />
            <AppCard
              title="Mission‑Critical B2B"
              problem="$150B+ annual cost of downtime & maintenance"
              value="Cryptographically metered delivery supports enterprise SLAs"
            />
          </div>
        </div>
      </section>

      {/* Product Demo Videos */}
      <section id="product-demo" className="container mx-auto max-w-7xl px-6 py-12">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-semibold">AmbientConnect X1 in Action</h3>
          <p className="text-white/70 mt-2 max-w-3xl mx-auto">
            See the X1 resilience sleeve and global satellite network in real-world scenarios.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-lg font-semibold mb-3">Product Demo</h4>
            <AspectRatio ratio={16 / 9}>
              <div className="rounded-2xl overflow-hidden bg-black relative transition-all duration-300 hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] ring-1 ring-white/10 h-full">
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
            <h4 className="text-lg font-semibold mb-3">Global Satellite Network</h4>
            <AspectRatio ratio={16 / 9}>
              <div className="rounded-2xl overflow-hidden bg-black relative transition-all duration-300 hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] ring-1 ring-white/10 h-full">
                <video 
                  className="w-full max-w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Satellite connectivity visualization"
                >
                  <source src="https://storage.googleapis.com/ambient-energy/Satellite/grok-video-b4682b8e-97ba-4bdb-adbf-1ea4cc9c11c2.mp4" type="video/mp4" />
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
            <p className="text-white/70 mt-2 max-w-2xl">
              Estimate annual value from resilience. Benchmarks: <span className="text-white">$9,000/min</span> (large/medium enterprise) and <span className="text-white">$427/min</span> (small). Enter your baseline downtime and the expected % reduction with AmbientConnect X1.
            </p>
            <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
              <label className="grid gap-2 text-sm">
                <span className="text-white/70">Company size</span>
                <select
                  value={roiInputs.size}
                  onChange={(e) => setRoiInputs((s) => ({ ...s, size: e.target.value }))}
                  className="field"
                >
                  <option value="large">Large/Medium — $9,000/min</option>
                  <option value="small">Small — $427/min</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm">
                <span className="text-white/70">Annual downtime (min)</span>
                <input
                  type="number"
                  min={0}
                  value={roiInputs.annualDowntimeMin}
                  onChange={(e) => setRoiInputs((s) => ({ ...s, annualDowntimeMin: Number(e.target.value) }))}
                  className="field"
                />
              </label>
              <label className="grid gap-2 text-sm sm:col-span-2">
                <span className="text-white/70">Expected downtime reduction (%)</span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={roiInputs.avoidedPercent}
                  onChange={(e) => setRoiInputs((s) => ({ ...s, avoidedPercent: Number(e.target.value) }))}
                  className="field"
                />
              </label>
            </form>
            <div className="mt-4 p-4 rounded-2xl bg-white/5 ring-1 ring-white/10 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:ring-blue-400/30">
              <p className="text-sm text-white/70">Estimated avoided downtime</p>
              <p className="text-2xl font-semibold">{avoidedMinutes.toLocaleString()} minutes/year</p>
              <p className="text-sm text-white/70 mt-2">Estimated annual value</p>
              <p className="text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">${estimatedSavings.toLocaleString()}</p>
              <p className="text-xs text-white/50 mt-2">For a customized PDF with line‑item assumptions (labor idle cost, recovery cost, OEE impact), request an executive ROI consult.</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#consult" className="btn-primary">Schedule ROI Consult</a>
              <a href="#pricing" className="btn-secondary">Request Pricing & SLA Review</a>
            </div>
          </div>

          <div className="rounded-3xl bg-white/5 ring-1 ring-white/10 p-6 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:ring-blue-400/30">
            <h4 className="text-lg font-semibold">Credibility & Assurance</h4>
            <ul className="mt-4 space-y-3 text-white/80 text-sm list-disc list-inside">
              <li>Hardware Assurance Protocol: supply‑chain integrity & non‑destructive inspection</li>
              <li>Independent Verification & Validation (IV&V) methodology alignment</li>
              <li>Q‑SEL: ISO 20022‑aligned, immutable power ledger for audit</li>
              <li>Security: NIST PQC algorithms; optional QKD for eavesdrop detection</li>
              <li>Google Cloud Apigee enterprise host; role‑based access controls</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <a className="btn-ghost" href="#whitepaper">Preview White Paper</a>
              <a className="btn-ghost" href="#specsheet">Preview Technical Specs</a>
              <a className="btn-ghost" href="#architecture">View System Architecture</a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section id="demo" className="bg-gradient-to-r from-blue-400/10 via-cyan-400/10 to-blue-500/10 border-y border-white/10">
        <div className="container mx-auto max-w-7xl px-6 py-10">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="text-2xl font-semibold">Ready to field‑test AmbientConnect X1?</h3>
              <p className="text-white/70 mt-2">Request a demo or ask for the one‑pager with lab metrics and certification roadmap.</p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <a className="btn-primary" href="#demo-form">Request Demo</a>
              <a className="btn-secondary" href="#onepager">Preview One‑Pager</a>
              <a className="btn-ghost" href="#audio">Play Audio Overview</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer disclaimers */}
      <footer className="container mx-auto max-w-7xl px-6 py-8 text-xs text-white/50">
        <p>
          All metrics marked as "target" are subject to validation during pilot deployments and certification. AmbientConnect™, AmbientSense™, and Q‑SEL™ are trademarks of Ambient Energy AI Inc.
        </p>
      </footer>

      {/* Hidden anchors for placeholder links */}
      <div id="preorder" />
      <div id="whitepaper" />
      <div id="specsheet" />
      <div id="architecture" />
      <div id="demo-form" />
      <div id="onepager" />
      <div id="audio" />
      <div id="consult" />
      <div id="pricing" />
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-3 py-1 ring-1 ring-white/10 transition-all duration-300 hover:ring-blue-400/50 hover:bg-blue-500/10 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] cursor-pointer">
      <span className="size-1.5 rounded-full bg-blue-400" />
      <span className="text-xs">{children}</span>
    </span>
  );
}

function ExecutiveTrack() {
  return (
    <div className="mt-6 grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 p-6 rounded-3xl bg-white/5 ring-1 ring-white/10 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:ring-blue-400/30">
        <h3 className="text-lg font-semibold">Why invest: cost avoidance & risk mitigation</h3>
        <p className="text-white/80 mt-2">
          Downtime can cost up to <span className="text-white font-semibold">$9,000 per minute</span> for large enterprises. AmbientConnect X1 reduces outage impact by maintaining connectivity and supplying secure DC power when everything else fails.
          The result: more uptime, fewer truck rolls, and verifiable SLAs via Q‑SEL.
        </p>
        <ul className="mt-4 grid sm:grid-cols-2 gap-3 text-sm text-white/80">
          <li className="li">Reduced maintenance & battery‑related failures</li>
          <li className="li">Faster recovery during disasters (LEO‑assist)</li>
          <li className="li">Proof‑of‑power for audit & compliance (ISO 20022‑aligned)</li>
          <li className="li">Quantum‑resistant security posture (PQC + optional QKD)</li>
        </ul>
        <div className="mt-5 flex flex-wrap gap-3">
          <a className="btn-primary" href="#roi">Open ROI Calculator</a>
          <a className="btn-secondary" href="#pricing">Request Pricing & SLA</a>
          <a className="btn-ghost" href="#case-studies">View Executive Case Studies</a>
        </div>
      </div>
      <div className="p-6 rounded-3xl bg-white/5 ring-1 ring-white/10 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:ring-blue-400/30">
        <h4 className="text-lg font-semibold">Buying group alignment</h4>
        <p className="text-white/70 mt-2 text-sm">We support consensus building with segmented assets for executives, technical evaluators, and operators.</p>
        <div className="mt-4 space-y-2 text-sm">
          <a className="link" href="#roi">ROI model & TCO worksheet</a>
          <a className="link" href="#whitepaper">Executive brief (PDF)</a>
          <a className="link" href="#onepager">One‑pager with metrics</a>
        </div>
      </div>
    </div>
  );
}

function TechnicalTrack() {
  return (
    <div className="mt-6 grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 p-6 rounded-3xl bg-white/5 ring-1 ring-white/10 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:ring-blue-400/30">
        <h3 className="text-lg font-semibold">How it works: architecture & assurance</h3>
        <ul className="mt-3 space-y-3 text-sm text-white/80">
          <li className="li">Inputs: Wi‑Fi, 5G NR sub‑6/mmWave, day‑&‑night solar; Satellite LEO‑assist for comms resilience</li>
          <li className="li">AmbientSense™ AI: predictive orchestration, input switching, fault recovery; +40% efficiency vs. passive (target)</li>
          <li className="li">Output: secure DC rail; battery‑failure mitigation at the edge</li>
          <li className="li">Q‑SEL: cryptographic proof‑of‑power for SLA verification; ISO 20022‑aligned power logs</li>
          <li className="li">Security: PQC default; optional QKD channel for eavesdrop detection in fiber/line‑of‑sight links</li>
        </ul>
        <div className="mt-5 flex flex-wrap gap-3">
          <a className="btn-primary" href="#specsheet">Technical Specs (PDF)</a>
          <a className="btn-secondary" href="#architecture">System Architecture Diagram</a>
          <a className="btn-ghost" href="#assurance">Hardware Assurance Protocol</a>
        </div>
      </div>
      <div className="p-6 rounded-3xl bg-white/5 ring-1 ring-white/10 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:ring-blue-400/30">
        <h4 className="text-lg font-semibold">Operator resources</h4>
        <div className="mt-3 space-y-2 text-sm">
          <a className="link" href="#install">Installation checklist</a>
          <a className="link" href="#user-guide">User guide & training</a>
          <a className="link" href="#sla">Service Level Agreement details</a>
        </div>
      </div>
    </div>
  );
}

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

function SpecCard({ title, bullets }: { title: string; bullets: string[] }) {
  return (
    <div className="p-6 rounded-3xl bg-white/5 ring-1 ring-white/10 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:ring-blue-400/30 hover:scale-[1.02] cursor-pointer">
      <h4 className="text-lg font-semibold">{title}</h4>
      <ul className="mt-3 space-y-2 text-sm text-white/80">
        {bullets.map((b, i) => (
          <li key={i} className="li">{b}</li>
        ))}
      </ul>
    </div>
  );
}

function KeyValue({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-4 rounded-2xl bg-white/5 ring-1 ring-white/10 transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:ring-blue-400/30 hover:scale-[1.01] cursor-pointer">
      <p className="text-xs text-white/60">{label}</p>
      <p className="text-sm mt-1">{value}</p>
    </div>
  );
}

function AppCard({ title, problem, value }: { title: string; problem: string; value: string }) {
  return (
    <div className="p-6 rounded-3xl bg-white/5 ring-1 ring-white/10 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:ring-blue-400/30 hover:scale-[1.02] cursor-pointer">
      <h4 className="text-lg font-semibold">{title}</h4>
      <p className="text-white/70 text-sm mt-2"><span className="text-white/60">Problem:</span> {problem}</p>
      <p className="text-white/90 text-sm mt-2"><span className="text-white/60">Value:</span> {value}</p>
    </div>
  );
}

function DiagramCard() {
  return (
    <div className="h-full w-full grid grid-rows-6 grid-cols-6 gap-2">
      {/* Inputs */}
      <div className="row-span-2 col-span-2 rounded-xl bg-white/5 ring-1 ring-white/10 p-3 transition-all duration-300 hover:ring-blue-400/30 hover:bg-white/10">
        <p className="text-xs text-white/60">Inputs</p>
        <ul className="mt-1 text-xs text-white/80 space-y-1 list-disc list-inside">
          <li>Wi‑Fi</li>
          <li>5G NR (sub‑6/mmWave)</li>
          <li>Day‑&‑Night Solar</li>
        </ul>
      </div>
      <div className="row-span-2 col-span-2 rounded-xl bg-white/5 ring-1 ring-white/10 p-3 transition-all duration-300 hover:ring-blue-400/30 hover:bg-white/10">
        <p className="text-xs text-white/60">Resilient Comms</p>
        <ul className="mt-1 text-xs text-white/80 space-y-1 list-disc list-inside">
          <li>LEO‑assist</li>
          <li>Ku/Ka support</li>
        </ul>
      </div>
      <div className="row-span-3 col-span-2 rounded-xl bg-white/5 ring-1 ring-white/10 p-3 transition-all duration-300 hover:ring-blue-400/30 hover:bg-white/10">
        <p className="text-xs text-white/60">Security</p>
        <ul className="mt-1 text-xs text-white/80 space-y-1 list-disc list-inside">
          <li>PQC default</li>
          <li>Optional QKD</li>
          <li>Q‑SEL metering</li>
        </ul>
      </div>

      {/* AI Core */}
      <div className="row-span-4 col-span-2 rounded-2xl bg-blue-400/10 ring-1 ring-blue-400/30 p-3 transition-all duration-300 hover:bg-blue-400/20 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]">
        <p className="text-xs text-blue-200">AmbientSense™ AI Core</p>
        <ul className="mt-1 text-xs text-white/90 space-y-1 list-disc list-inside">
          <li>Predictive orchestration</li>
          <li>Fault recovery</li>
          <li>+40% efficiency (target)</li>
        </ul>
      </div>

      {/* Output */}
      <div className="row-span-2 col-span-4 rounded-xl bg-white/5 ring-1 ring-white/10 p-3 transition-all duration-300 hover:ring-blue-400/30 hover:bg-white/10">
        <p className="text-xs text-white/60">Output</p>
        <ul className="mt-1 text-xs text-white/90 space-y-1 list-disc list-inside">
          <li>Secure DC rail</li>
          <li>Uptime ≥ 99.9% (target)</li>
        </ul>
      </div>
    </div>
  );
}

// Utility classes
const baseBtn =
  "inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium transition-all duration-300 ring-1 ring-white/10 hover:translate-y-[-1px]";

const styles = `
.btn-primary { @apply ${baseBtn} bg-blue-500 text-white hover:bg-blue-400 hover:shadow-[0_0_25px_rgba(59,130,246,0.5)]; }
.btn-secondary { @apply ${baseBtn} bg-white/5 text-white hover:bg-white/10 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:ring-blue-400/50; }
.btn-ghost { @apply ${baseBtn} bg-transparent text-white hover:bg-white/10 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:ring-blue-400/50; }
.field { @apply w-full rounded-xl bg-white/5 px-3 py-2 ring-1 ring-white/10 focus:outline-none focus:ring-blue-400/60 focus:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all duration-300; }
.link { @apply underline decoration-white/20 hover:decoration-blue-400 hover:text-blue-300 transition-colors duration-300; }
.li { @apply list-disc list-inside; }
` as unknown as string;

// Inject utility style overrides
if (typeof document !== "undefined" && !document.getElementById("x1-styles")) {
  const s = document.createElement("style");
  s.id = "x1-styles";
  s.innerHTML = styles;
  document.head.appendChild(s);
}
