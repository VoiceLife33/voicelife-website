import React, { useState } from "react";
import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import { Shield, Lock, FileCheck, CheckCircle2 } from "lucide-react";
import qsenImage from "@/assets/qsen-quantum-shield.jpg";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import RequestAuditorProofPackForm from "@/components/RequestAuditorProofPackForm";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const docs = [
  {
    title: "Executive Brief: The Quantum Migration Imperative",
    audience: "Investors, Executive Leadership, Sales",
    href: "#exec-brief",
  },
  {
    title: "QSEN: Auditor Verification Guide (PQC Proof Pack)",
    audience: "Compliance, Security Engineering, Audit Teams",
    href: "#",
    badge: "High-Value Asset",
    onClick: true,
  },
  {
    title: "PQC Technical Specification & API Reference",
    audience: "OEM Engineering, Developers",
    href: "#pqc-spec",
  },
  {
    title: "AmbientCharge X1 Platform Datasheet",
    audience: "Engineering, Procurement",
    href: "#x1-datasheet",
  },
];

const sectors = [
  {
    icon: "🛰️",
    title: "Satellite Communications",
    body: "Secure command & control with quantum‑safe session keys and auditable downlink integrity.",
  },
  {
    icon: "⚡",
    title: "Wireless Power & Utilities",
    body: "Auditable charging events with ISO 20022‑aligned logs and uptime guarantees.",
  },
  {
    icon: "🤖",
    title: "Autonomous Fleets",
    body: "Verifiable continuous power for AMR/AGV robots and edge devices (AmbientCharge X1).",
  },
  {
    icon: "🏙️",
    title: "Smart Infrastructure",
    body: "Tamper‑evident receipts for sensors, cameras, and critical city systems.",
  },
];

const proofs = [
  {
    title: "Quantum‑Secured Ledger Entries",
    desc: "Every send/receive/internal movement carries a quantum‑secure signature and Merkle proof.",
    imageAlt: "Quantum‑Secured badge overlay on ledger entries",
    image: qsenImage,
  },
  {
    title: "Post‑Quantum Identity Attestation",
    desc: "External wallets (e.g., Verge) provide off‑chain ML‑DSA challenges to prove ownership.",
    imageAlt: "External wallet with green Verified badge and post‑quantum‑verified tag",
    image: qsenImage,
  },
  {
    title: "Auditor‑Run Verification",
    desc: "Independent CLI reenactment: verify signature, Merkle inclusion, finality, and timestamp anchors.",
    imageAlt: "CLI verification screenshot",
    image: qsenImage,
  },
];

function Section({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-7xl px-6 py-16 md:px-8">
      {children}
    </section>
  );
}

function GlowingDivider() {
  return (
    <div className="mx-auto max-w-7xl px-6 md:px-8">
      <div className="relative h-px w-full bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-80">
        <div className="absolute inset-0 blur-md bg-gradient-to-r from-transparent via-blue-300 to-transparent"></div>
        <div className="absolute inset-0 blur-lg bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-60"></div>
      </div>
    </div>
  );
}

function Stat({ label, value, sub, icon: Icon, tooltip }: { label: string; value: string; sub?: string; icon: React.ElementType; tooltip?: string }) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="group rounded-2xl border border-border/30 bg-card/40 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-primary/50 hover:bg-card/60 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] cursor-pointer">
            <div className="flex items-center justify-between mb-3">
              <Icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground mb-2 break-words">{value}</div>
            <div className="text-xs md:text-sm font-medium text-foreground/90 mb-1 break-words">{label}</div>
            {sub && <div className="text-[10px] md:text-xs text-muted-foreground break-words leading-tight">{sub}</div>}
          </div>
        </TooltipTrigger>
        {tooltip && (
          <TooltipContent className="max-w-xs p-4 bg-card border-border/50">
            <p className="text-sm text-foreground/90">{tooltip}</p>
          </TooltipContent>
        )}
      </Tooltip>
    </TooltipProvider>
  );
}

export default function AmbientSenseQuantumAssurance() {
  const [isProofPackDialogOpen, setIsProofPackDialogOpen] = useState(false);

  return (
    <>
      <Helmet>
        <title>QuantumShield Energy Network (QSEN) | Ambient Energy AI</title>
        <meta name="description" content="QSEN: Verifiable, Post‑Quantum Security for Energy and Data. Future‑proof your assets with quantum‑resistant transactions for satellite communications and wireless power." />
      </Helmet>
      
      <Header />
      
      <main className="min-h-screen relative">
        {/* Background gradient */}
        <div 
          className="fixed inset-0 -z-10" 
          style={{
            background: 'linear-gradient(to bottom, #0A1A2F 0%, #0F2442 50%, #0F2442 100%)'
          }}
        />
        
        {/* Grid overlay */}
        <div 
          className="fixed inset-0 -z-[9]" 
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '48px 48px'
          }}
        />

        {/* Content */}
        <div className="relative text-white">
          {/* HERO */}
          <Section id="hero">
            <div className="grid items-center gap-10 md:grid-cols-2 mb-10">
              <div>
                <h1 className="text-3xl font-semibold leading-tight md:text-5xl bg-gradient-to-r from-blue-400 via-teal-300 to-blue-500 bg-clip-text text-transparent animate-fade-in">
                  QuantumShield <span className="text-teal-300">Energy Network (QSEN)</span>
                </h1>
                <p className="mt-4 max-w-2xl text-base text-gray-300 md:text-lg">
                  <span className="font-medium">QSEN: Verifiable, Post‑Quantum Security for Energy and Data.</span>
                  &nbsp;Future‑proof your assets with quantum‑resistant transactions for satellite communications and wireless power.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="https://quantum-power.ambient-energy.ai/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl bg-teal-300 px-5 py-3 text-sm font-medium text-[#0B1226] shadow hover:opacity-90 transition-opacity"
                  >
                    See How It Works
                  </a>
                  <button
                    onClick={() => setIsProofPackDialogOpen(true)}
                    className="rounded-2xl border border-white/20 px-5 py-3 text-sm font-medium text-white/90 hover:bg-white/5"
                  >
                    Request Auditor Proof Pack
                  </button>
                </div>
              </div>
              <div className="relative max-w-[350px] mx-auto lg:mx-0">
                <video
                  src="https://storage.googleapis.com/ambient-energy/QRS%20/grok-video-d311e8a6-597a-4a0c-9720-da4d080e3c53.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-auto rounded-xl"
                  aria-label="QuantumShield Energy Network - QSEN quantum-secured energy infrastructure demonstration"
                />
              </div>
            </div>

            {/* Stat Cards - Full Width Below Hero */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
              <Stat 
                icon={Shield} 
                label="Crypto Standard" 
                value="NIST PQC" 
                sub="ML‑DSA‑65 / ML‑KEM‑768" 
                tooltip="NIST Post-Quantum Cryptography standards using ML-DSA-65 for digital signatures and ML-KEM-768 for key exchange. These algorithms are designed to resist attacks from quantum computers, protecting against 'harvest-now, decrypt-later' threats."
              />
              <Stat 
                icon={FileCheck} 
                label="Audit Format" 
                value="ISO 20022" 
                sub="Supplementary Data mapped" 
                tooltip="ISO 20022 is the international standard for financial messaging. All energy events are logged in this structured format with Supplementary Data fields, enabling automated reconciliation, compliance reporting, and seamless integration with enterprise systems."
              />
              <Stat 
                icon={CheckCircle2} 
                label="Verification" 
                value="Basel 3" 
                sub="Compliant Coming Soon" 
                tooltip="Basel 3 compliant verification framework ensuring regulatory compliance for financial institutions and energy infrastructure."
              />
            </div>
          </Section>

          <GlowingDivider />

      {/* QSEN Overview Section */}
      <Section id="qsen-overview">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-semibold md:text-3xl mb-3 bg-gradient-to-r from-blue-400 via-teal-300 to-blue-500 bg-clip-text text-transparent animate-fade-in hover:scale-105 transition-transform duration-300 cursor-default">
            QuantumShield Energy Network (QSEN)
          </h2>
          <p className="text-base text-gray-300 max-w-4xl mx-auto leading-relaxed">
            <span className="text-teal-300 font-medium">Layered, quantum‑resistant security</span> protecting data, control signals, and verifiable power delivery—aligned with <span className="text-blue-400 font-medium">NSA CNSA 2.0</span> guidance.
          </p>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-6 text-teal-300">60-second Overview</h3>
          <div className="overflow-x-auto">
            <div className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="px-6 py-4 text-left font-semibold text-white/90">Component</th>
                    <th className="px-6 py-4 text-left font-semibold text-white/90">Function</th>
                    <th className="px-6 py-4 text-left font-semibold text-white/90">Enterprise Value</th>
                  </tr>
                </thead>
                <tbody className="text-gray-300">
                  <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-medium text-white/90">AmbientSense AI Ledger</td>
                    <td className="px-6 py-4">Cryptographically secured power logs</td>
                    <td className="px-6 py-4">Auditability & SLA proof (non‑repudiation)</td>
                  </tr>
                  <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-medium text-white/90">ISO 20022 Schema</td>
                    <td className="px-6 py-4">Structured financial messaging for energy events</td>
                    <td className="px-6 py-4">Automated reconciliation & compliance</td>
                  </tr>
                  <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-medium text-white/90">PQC (ML‑KEM / ML‑DSA)</td>
                    <td className="px-6 py-4">Quantum‑resistant encryption at scale</td>
                    <td className="px-6 py-4">Prevents "harvest‑now, decrypt‑later" risks</td>
                  </tr>
                  <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-medium text-white/90">QKD‑Ready (Optional)</td>
                    <td className="px-6 py-4">Tamper‑evident key exchange for critical links</td>
                    <td className="px-6 py-4">Defense/medical‑grade assurance</td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-medium text-white/90">Apigee Gateway</td>
                    <td className="px-6 py-4">Partner APIs, policy, quota & threat control</td>
                    <td className="px-6 py-4">Secure, scalable ecosystem integration</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-base font-semibold text-white/90 mb-3">Regulatory Transparency</h3>
          <p className="text-sm text-gray-300 leading-relaxed">
            Far‑field WPT must respect spectrum & safety envelopes. Dynamic beam steering and EIRP management are engineered to align with public exposure limits while maintaining usable power at the load.
          </p>
        </div>
      </Section>

      <GlowingDivider />

      {/* SECTION 1: Applications & Scaling - MOVED UP */}
          <Section id="applications">
            <h2 className="text-2xl font-semibold md:text-3xl bg-gradient-to-r from-blue-400 via-teal-300 to-blue-500 bg-clip-text text-transparent animate-fade-in hover:scale-105 transition-transform duration-300 cursor-default">
              Securing the 5–8W Enterprise: From Satellites to Robotics
            </h2>
            <p className="mt-3 max-w-3xl text-sm text-gray-300">
              Designed for real‑world operations: space‑to‑ground links, city‑scale wireless power, and mission‑critical edge systems.
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-4">
              {sectors.map((s, i) => (
                <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <div className="text-2xl">{s.icon}</div>
                  <h3 className="mt-3 text-base font-semibold text-white/90">{s.title}</h3>
                  <p className="mt-2 text-sm text-gray-300">{s.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-base font-semibold">Google Cloud & Apigee</h3>
                <p className="mt-2 text-sm text-gray-300">Secure global scaling with managed APIs, observability, and policy controls.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-base font-semibold">Licensing & OEM Integration</h3>
                <p className="mt-2 text-sm text-gray-300">Bring quantum‑assured verification into your platform with SDKs and REST APIs.</p>
              </div>
            </div>
          </Section>

          <GlowingDivider />

      {/* SECTION 2: The Quantum Imperative */}
      <Section id="imperative">
            <div className="grid items-start gap-8 md:grid-cols-5">
              <div className="md:col-span-3">
                <h2 className="text-2xl font-semibold md:text-3xl bg-gradient-to-r from-blue-400 via-teal-300 to-blue-500 bg-clip-text text-transparent animate-fade-in hover:scale-105 transition-transform duration-300 cursor-default">
                  Future‑Proof Your Assets
                </h2>
                <p className="mt-3 text-gray-300">
                  Quantum computing threatens today's public‑key cryptography. QSEN bridges current operational needs and tomorrow's cryptographic landscape with
                  verifiable, quantum‑resistant receipts for every energy or data event.
                </p>
                <blockquote className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/90">
                  "Think of this as a tamper‑evident seal on every handoff—from a satellite downlink to a wireless charging event. Anyone can check the seal and know it's authentic."
                  <footer className="mt-2 text-white/60">— Robert Smith, President/CEO</footer>
                </blockquote>
              </div>
              <div className="md:col-span-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <h3 className="text-sm font-medium text-white/80">Why now</h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-300">
                    <li>Mitigate "Harvest‑Now, Decrypt‑Later" risk with NIST‑standard PQC.</li>
                    <li>Replace screenshots with independently verifiable receipts.</li>
                    <li>Map logs to ISO 20022 for clean compliance and audit.</li>
                  </ul>
                </div>
              </div>
            </div>
          </Section>

          <GlowingDivider />

          {/* SECTION 3: Architecture */}
          <Section id="architecture">
            <h2 className="text-2xl font-semibold md:text-3xl bg-gradient-to-r from-blue-400 via-teal-300 to-blue-500 bg-clip-text text-transparent animate-fade-in hover:scale-105 transition-transform duration-300 cursor-default">
              The QuantumShield Advantage: Lattice‑Based Verification Layer
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-base font-semibold">Real‑Time Energy Ledger (QSEN)</h3>
                <p className="mt-2 text-sm text-gray-300">
                  Transactions are immutably recorded; each entry carries a Quantum‑Secured proof (signature + Merkle root).
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-base font-semibold">NIST‑Standardized Cryptography</h3>
                <p className="mt-2 text-sm text-gray-300">
                  ML‑DSA‑65 for signatures and ML‑KEM‑768 for key exchange, with SHA‑3/SHAKE‑256 hashing. Crypto‑agile for future updates.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-base font-semibold">Integrated with AmbientSense AI</h3>
                <p className="mt-2 text-sm text-gray-300">
                  PQ verification tightly couples with AmbientSense Insights, enabling secure orchestration under real‑world conditions.
                </p>
              </div>
            </div>

            {/* Visual proof cards */}
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {proofs.map((p, idx) => (
                <div key={idx} className="rounded-2xl border border-white/10 bg-white/5">
                  <div className="aspect-video w-full rounded-t-2xl bg-white/5">
                    <img src={p.image} alt={p.imageAlt} className="h-full w-full rounded-t-2xl object-cover" />
                  </div>
                  <div className="p-5">
                    <h4 className="text-sm font-semibold text-white/90">{p.title}</h4>
                    <p className="mt-2 text-sm text-gray-300">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <GlowingDivider />

          {/* SECTION 5: Docs & Resources */}
          <Section id="docs">
            <h2 className="text-2xl font-semibold md:text-3xl bg-gradient-to-r from-blue-400 via-teal-300 to-blue-500 bg-clip-text text-transparent animate-fade-in hover:scale-105 transition-transform duration-300 cursor-default">
              Documentation & Resources
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {docs.map((d, idx) => (
                d.onClick ? (
                  <button 
                    key={idx} 
                    onClick={() => setIsProofPackDialogOpen(true)}
                    className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10 text-left w-full"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-white/90">{d.title}</p>
                        <p className="mt-1 text-xs text-gray-300">Audience: {d.audience}</p>
                      </div>
                      {d.badge && (
                        <span className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1 text-xs text-emerald-200">{d.badge}</span>
                      )}
                    </div>
                  </button>
                ) : (
                  <a key={idx} href={d.href} className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-white/90">{d.title}</p>
                        <p className="mt-1 text-xs text-gray-300">Audience: {d.audience}</p>
                      </div>
                      {d.badge && (
                        <span className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1 text-xs text-emerald-200">{d.badge}</span>
                      )}
                    </div>
                  </a>
                )
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="rounded-xl bg-teal-300 px-5 py-3 text-sm font-medium text-[#0B1226] hover:opacity-90">Talk to Security</a>
              <a href="#press" className="rounded-xl border border-white/20 px-5 py-3 text-sm font-medium hover:bg-white/5">Press Release</a>
            </div>
          </Section>

          {/* FOOTER */}
          <footer id="contact" className="border-t border-white/10">
            <div className="mx-auto max-w-7xl px-6 py-10 md:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div>
              <p className="text-sm font-semibold text-white/90">QuantumShield Energy Network (QSEN)</p>
              <p className="mt-2 text-xs text-gray-300">Public, verifiable proof that energy and data events can resist quantum attacks.</p>
            </div>
                <div>
                  <p className="text-sm font-semibold text-white/90">Contacts</p>
                  <ul className="mt-2 space-y-1 text-xs text-gray-300">
                    <li>Security & Compliance: compliance@ambient-energy.ai</li>
                    <li>Press: press@ambient-energy.ai</li>
                    <li>Investors: ir@ambient-energy.ai</li>
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white/90">Quick Links</p>
                  <ul className="mt-2 space-y-1 text-xs text-gray-300">
                    <li><a href="#proof-pack" className="hover:underline">Auditor Proof Pack</a></li>
                    <li><a href="#pqc-spec" className="hover:underline">PQC Spec & API</a></li>
                    <li><a href="#x1-datasheet" className="hover:underline">AmbientCharge X1 Datasheet</a></li>
                  </ul>
                </div>
              </div>
              <div className="mt-8 text-xs text-white/50">© {new Date().getFullYear()} Ambient Energy AI. All rights reserved.</div>
            </div>
          </footer>
        </div>
      </main>

      {/* Auditor Proof Pack Dialog */}
      <Dialog open={isProofPackDialogOpen} onOpenChange={setIsProofPackDialogOpen}>
        <DialogContent className="sm:max-w-[500px] bg-[#0A1A2F] border-white/10 text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-semibold text-teal-300">
              Request Auditor Proof Pack
            </DialogTitle>
            <DialogDescription className="text-gray-300">
              Fill out the form below to receive comprehensive documentation for QSEN verification.
            </DialogDescription>
          </DialogHeader>
          <RequestAuditorProofPackForm onSuccess={() => setIsProofPackDialogOpen(false)} />
        </DialogContent>
      </Dialog>
    </>
  );
}
