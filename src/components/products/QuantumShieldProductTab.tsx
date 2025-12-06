import { Shield, Lock, Database, Brain, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const QuantumShieldProductTab = () => {
  const navigate = useNavigate();

  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Hero */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-10 h-10 text-emerald-400" />
              <span className="text-sm font-semibold uppercase tracking-wide text-emerald-400">Product 3</span>
            </div>
            <h1 className="text-4xl font-bold mb-4 text-foreground">
              QuantumShield Network
            </h1>
            <p className="text-xl text-muted-foreground mb-2">
              Secure Energy & Data Fabric
            </p>
            <p className="text-muted-foreground mb-6">
              Patent-backed, AI-orchestrated network protecting every watt, packet, and IP asset across our wireless power ecosystem
            </p>
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => navigate("/tech?tab=quantumshield")}>
                Learn More <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" onClick={() => navigate("/ambientsense-quantum-assurance")}>
                Quantum Assurance
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card/50 p-8">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-400 mb-4">
              Three-Layer Architecture
            </h3>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <Database className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span><strong>Layer 1:</strong> Terahertz + solar energy nodes with embedded sensing and compute</span>
              </li>
              <li className="flex items-start gap-3">
                <Lock className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span><strong>Layer 2:</strong> Immutable blockchain ledger for power/data/IP events</span>
              </li>
              <li className="flex items-start gap-3">
                <Brain className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span><strong>Layer 3:</strong> Atlas AI threat detection monitoring global patents 24/7</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Value Proposition */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="rounded-xl border border-border bg-card/30 p-6">
            <h3 className="font-semibold mb-2 text-foreground">Deployment</h3>
            <p className="text-sm text-muted-foreground">
              Integrated security framework for institutional-grade deployment
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card/30 p-6">
            <h3 className="font-semibold mb-2 text-foreground">Pricing</h3>
            <p className="text-sm text-muted-foreground">
              Included with AmbientCharge™ licensing
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card/30 p-6">
            <h3 className="font-semibold mb-2 text-foreground">Security</h3>
            <p className="text-sm text-muted-foreground">
              Quantum-era ready with post-quantum cryptography
            </p>
          </div>
        </div>

        {/* Core Capabilities */}
        <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/5 p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6 text-foreground">Core Capabilities</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <Shield className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">Immutable Energy & IP Ledger</h3>
                <p className="text-sm text-muted-foreground">
                  Every energy transfer, device handshake, and IP-relevant event is cryptographically recorded, creating a permanent audit trail
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Brain className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">Automated IP Protection</h3>
                <p className="text-sm text-muted-foreground">
                  AI-driven watermarking, specification fingerprinting, and global publication monitoring detect copied designs and derivative works
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Lock className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">Smart-Contract Enforcement</h3>
                <p className="text-sm text-muted-foreground">
                  Licensing terms, SLAs, revenue-share, and access controls encoded as smart contracts for consistent enforcement
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Database className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">Node Trust & Attestation</h3>
                <p className="text-sm text-muted-foreground">
                  Each power node is cryptographically identified and scored, enabling the network to quarantine untrusted hardware
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Use Cases */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Real-World Deployment Scenarios</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/5 p-6">
              <h3 className="font-semibold text-emerald-400 mb-2">Rooftop & Smart-City Grids</h3>
              <p className="text-sm text-muted-foreground">
                Securely orchestrate energy delivery across rooftops, street furniture, and EV infrastructure with provable records
              </p>
            </div>
            <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/5 p-6">
              <h3 className="font-semibold text-emerald-400 mb-2">Satellite-Enhanced Coverage</h3>
              <p className="text-sm text-muted-foreground">
                Extend the network through satellite-linked terahertz gateways, all tracked on the QuantumShield ledger
              </p>
            </div>
            <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/5 p-6">
              <h3 className="font-semibold text-emerald-400 mb-2">High-Value IP Protection</h3>
              <p className="text-sm text-muted-foreground">
                Protect critical designs and data at defense, telecom, and industrial sites with AI-driven monitoring
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuantumShieldProductTab;
