import { Radio, Zap, Database, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const Technology = () => {

  return (
    <section id="tech" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              <span className="text-primary">AmbientSense AI:</span> The Foundational Intelligence
            </h2>
            <p className="text-lg text-muted-foreground mb-6 max-w-3xl mx-auto">
              <strong>AmbientSense AI</strong> is our foundational, trade-secret operating system that converts chaotic ambient energies (RF signals, day-and-night solar) into stable, verifiable, secure power—eliminating failures that disrupt operations and transforming OpEx into high-margin ARR through licensed performance guarantees.
            </p>
          </div>
          
          {/* Core Technology Features */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div className="bg-card/50 backdrop-blur-sm p-6 rounded-xl border-2 border-border hover:border-primary/50 transition-all duration-300">
              <Radio className="w-10 h-10 text-primary mx-auto mb-3" />
              <h3 className="font-bold text-foreground mb-2">Multi-Spectrum Harvesting</h3>
              <p className="text-sm text-muted-foreground">Captures energy from RF signals (Wi-Fi, 5G, Satellite) and Day-and-Night Solar (radiative cooling), maximizing capture from chaotic ambient environments. Our innovative panels generate power 24/7, even at night, through radiative cooling that leverages temperature differentials.</p>
            </div>
            <div className="bg-card/50 backdrop-blur-sm p-6 rounded-xl border-2 border-border hover:border-primary/50 transition-all duration-300">
              <Zap className="w-10 h-10 text-primary mx-auto mb-3" />
              <h3 className="font-bold text-foreground mb-2">AI Orchestration</h3>
              <p className="text-sm text-muted-foreground">Intelligent software that blends multiple energy sources in real-time, using ML algorithms for 10-20% efficiency gains, fault recovery, and predictive analytics (e.g., weather/mobility optimization).</p>
            </div>
            <div className="bg-card/50 backdrop-blur-sm p-6 rounded-xl border-2 border-border hover:border-primary/50 transition-all duration-300">
              <Database className="w-10 h-10 text-primary mx-auto mb-3" />
              <h3 className="font-bold text-foreground mb-2">Verifiable Delivery</h3>
              <p className="text-sm text-muted-foreground">Cryptographically secured power logs with tamper-proof uptime records, ensuring compliance and trust for enterprise-scale deployments. Performance metrics, including the <strong>3.33 - 4.48W power input</strong> and <strong>71.3% harvest efficiency</strong>, are verifiable in our public <a href="/live-demo" className="text-primary hover:underline">Live Technology Showcase</a>.</p>
            </div>
            <div className="bg-card/50 backdrop-blur-sm p-6 rounded-xl border-2 border-primary hover:border-primary transition-all duration-300 bg-gradient-to-br from-primary/10 to-emerald-500/10">
              <Shield className="w-10 h-10 text-primary mx-auto mb-3" />
              <h3 className="font-bold text-foreground mb-2">Advanced Security</h3>
              <p className="text-sm text-muted-foreground">Future-proof protection with Post-Quantum Cryptography (NIST standards), quantum key distribution for eavesdropping detection, and space-based networks for global secure communications.</p>
            </div>
          </div>

          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
            asChild
          >
            <a href="/tech">
              Explore Full IP Architecture & Patents →
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Technology;
