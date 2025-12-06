import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ExternalLink, FileText } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { fetchProductByHandle } from "@/lib/shopify";
import { toast } from "sonner";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const RevenueTab = () => {
  const { addItem, createCheckout, isLoading } = useCartStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [showPdfPreview, setShowPdfPreview] = useState(false);
  const navigate = useNavigate();
  
  const pdfUrl = 'https://storage.googleapis.com/ambient-energy/Ambient-Energy-Ai-IO/AI%20Explorer%20Kit/AmbieSense_Explorer_Kit_Overview.pdf';

  const handlePurchaseKit = async () => {
    setIsProcessing(true);
    try {
      // Fetch the product from Shopify
      const product = await fetchProductByHandle('ambiesense-explorer-kit');
      
      if (!product) {
        toast.error("Product not found", {
          description: "Unable to load the AmbieSense Explorer Kit. Please try again."
        });
        return;
      }

      // Get the first variant
      const variant = product.variants.edges[0].node;

      // Add to cart
      addItem({
        product: { node: product },
        variantId: variant.id,
        variantTitle: variant.title,
        price: variant.price,
        quantity: 1,
        selectedOptions: variant.selectedOptions
      });

      // Create checkout
      await createCheckout();
      
      // Get checkout URL and open it
      const checkoutUrl = useCartStore.getState().checkoutUrl;
      if (checkoutUrl) {
        window.open(checkoutUrl, '_blank');
        toast.success("Redirecting to checkout", {
          description: "Opening Shopify checkout in a new tab..."
        });
      }
    } catch (error) {
      console.error('Purchase error:', error);
      toast.error("Checkout failed", {
        description: "Unable to process your order. Please try again."
      });
    } finally {
      setIsProcessing(false);
    }
  };
  
  return (
    <>
      <Dialog open={showPdfPreview} onOpenChange={setShowPdfPreview}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>AmbieSense Explorer Kit - What's In It</DialogTitle>
            <DialogDescription>
              Complete overview of the AmbieSense Explorer Kit contents and specifications
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="bg-muted/50 rounded-lg p-6 text-center space-y-4">
              <FileText className="w-16 h-16 mx-auto text-emerald-400" />
              <div>
                <h3 className="font-semibold text-lg mb-2">Kit Documentation Ready</h3>
                <p className="text-sm text-muted-foreground">
                  View the complete AmbieSense Explorer Kit overview including hardware specs, 
                  receiver designs, and dashboard features.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Button
                size="lg"
                className="w-full bg-emerald-400 hover:bg-emerald-300 text-slate-950"
                onClick={() => {
                  window.open(pdfUrl, '_blank');
                  setShowPdfPreview(false);
                }}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                View Documentation
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                className="w-full"
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = pdfUrl;
                  link.download = 'AmbieSense_Explorer_Kit_Overview.pdf';
                  link.click();
                }}
              >
                Download PDF
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <Badge variant="outline" className="border-emerald-400/40 bg-emerald-400/10 text-emerald-300 px-4 py-2">
          Revenue Architecture • Ambient Energy AI
        </Badge>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight">
          Turn Ambient Energy into{" "}
          <span className="bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
            Recurring Revenue
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-sm sm:text-base text-muted-foreground">
          Ambient Energy AI monetizes AmbieSense AI and wireless power networks as a full revenue stack —
          from high-margin dev kits today to global SaaS and licensing tomorrow.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            variant="outline"
            className="border-emerald-400/40 hover:border-emerald-300"
            onClick={() => setShowPdfPreview(true)}
          >
            <FileText className="w-4 h-4 mr-2" />
            AmbieSense Explorer Kit - What's In It
          </Button>
          <Button 
            size="lg" 
            className="bg-emerald-400 hover:bg-emerald-300 text-slate-950 shadow-lg shadow-emerald-500/40"
            onClick={handlePurchaseKit}
            disabled={isProcessing || isLoading}
          >
            {isProcessing || isLoading ? "Processing..." : "Get the AmbieSense Explorer Kit – $999"}
          </Button>
          <Button size="lg" variant="outline" className="border-border hover:border-emerald-300" onClick={() => navigate('/request-demo')}>
            Book a Paid Pilot ($25k–$50k)
          </Button>
        </div>

        <a href="#download-brief" className="text-xs text-muted-foreground hover:text-foreground underline-offset-4 hover:underline inline-block">
          Download Revenue Strategy Brief (PDF)
        </a>
      </div>

      {/* Revenue Engine Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-semibold">
            A Revenue Engine, Not Just a Technology Stack
          </h2>
          <p className="max-w-xl text-xs sm:text-sm text-muted-foreground">
            Wireless power is our medium. <span className="font-semibold text-emerald-300">AmbieSense AI is the business.</span>
            {" "}Ambient Energy is built as a revenue-first architecture: quick cash from dev kits and pilots, growing into
            high-margin SaaS and licensing.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="p-5 bg-card/60 border-border">
            <h3 className="text-sm font-semibold mb-2">Revenue Now – Hardware Access</h3>
            <p className="text-xs text-muted-foreground mb-3">
              AmbieSense Explorer Kits at <span className="font-semibold text-emerald-300">$999</span> deliver high-margin,
              credit-card-accessible revenue from engineers and R&amp;D teams worldwide.
            </p>
            <ul className="space-y-1.5 text-xs text-foreground/80">
              <li>• Direct and distributor sales</li>
              <li>• Premium "experience" kit with live AI dashboard</li>
              <li>• Immediate cash flow and lead generation</li>
            </ul>
          </Card>

          <Card className="p-5 bg-card/60 border-border">
            <h3 className="text-sm font-semibold mb-2">Recurring Revenue – EnergyOps SaaS</h3>
            <p className="text-xs text-muted-foreground mb-3">
              Per-device/month subscriptions turn power events into ARR — optimizing uptime, compliance, and ESG reporting
              through AmbieSense Cloud.
            </p>
            <ul className="space-y-1.5 text-xs text-foreground/80">
              <li>• Predictive optimization &amp; fault recovery</li>
              <li>• ISO 20022-ready energy logs</li>
              <li>• Post-quantum-aware security options</li>
            </ul>
          </Card>

          <Card className="p-5 bg-card/60 border-border">
            <h3 className="text-sm font-semibold mb-2">Scale Revenue – Licensing &amp; Certification</h3>
            <p className="text-xs text-muted-foreground mb-3">
              Once validated, we shift from shipping hardware to shipping IP — reference designs, royalties, and
              "AmbieSense Ready" certifications.
            </p>
            <ul className="space-y-1.5 text-xs text-foreground/80">
              <li>• Per-unit royalties on receivers and hubs</li>
              <li>• OEM &amp; semiconductor reference design licensing</li>
              <li>• Certification fees for compatible devices</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* Phase 1 Section */}
      <section id="explorer-kit" className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-semibold">
            Phase 1 (Months 0–12): Turn R&amp;D into Cash
          </h2>
          <p className="max-w-xl text-xs sm:text-sm text-muted-foreground">
            The fastest path to revenue is selling the tools that let engineers touch the future. We productize our R&amp;D
            into kits and paid pilots that generate cash from day one.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[2fr_1.15fr]">
          <div className="space-y-5">
            <Card className="p-5 bg-card/60 border-border">
              <h3 className="text-sm font-semibold mb-2">
                AmbieSense Explorer Kit – <span className="text-emerald-300">$999</span>
              </h3>
              <p className="text-xs text-muted-foreground mb-3">
                Our high-margin "Trojan Horse" into Fortune 500 and advanced startups — a premium dev kit that showcases
                the intelligence of AmbieSense AI.
              </p>
              <ul className="space-y-1.5 text-xs text-foreground/80 mb-4">
                <li>• Sub-6 GHz RF "Power Hub" transmitter</li>
                <li>• Multiple receiver reference designs (coin-cell, sticker, high-capacity)</li>
                <li>• Live web dashboard visualizing invisible power flows and AI decisions</li>
              </ul>
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  variant="outline"
                  className="border-emerald-400/40 hover:border-emerald-300"
                  onClick={() => setShowPdfPreview(true)}
                >
                  <FileText className="w-3 h-3 mr-1" />
                  What's In It
                </Button>
                <Button 
                  size="sm" 
                  className="bg-emerald-400 hover:bg-emerald-300 text-slate-950 shadow-md shadow-emerald-500/40"
                  onClick={handlePurchaseKit}
                  disabled={isProcessing || isLoading}
                >
                  {isProcessing || isLoading ? "Processing..." : "Order Explorer Kit"}
                </Button>
              </div>
            </Card>

            <Card id="paid-pilots" className="p-5 bg-card/60 border-border">
              <h3 className="text-sm font-semibold mb-2">
                Paid Pilot Programs – <span className="text-emerald-300">$25k–$50k</span>
              </h3>
              <p className="text-xs text-muted-foreground mb-3">
                3–6 month paid pilots retrofit a defined area — a warehouse aisle, smart building floor, or rooftop — with
                AmbieSense-powered wireless energy infrastructure.
              </p>
              <ul className="space-y-1.5 text-xs text-foreground/80">
                <li>• Includes hardware, configuration, and Non-Recurring Engineering (NRE)</li>
                <li>• Targets high "battery pain" and high cost-of-failure environments</li>
                <li>• Delivers a quantified <span className="font-semibold text-emerald-300">Power Audit Report</span>:
                  uptime, harvested energy, and 5-year OpEx savings</li>
              </ul>
            </Card>
          </div>

          <Card className="p-5 border-emerald-500/40 bg-emerald-400/5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300 mb-3">
              Revenue Focus – Ignition Quarter
            </h3>
            <p className="text-xs text-foreground/90 mb-4">
              Phase 1 is about velocity of deployment and proof of willingness to pay.
            </p>
            <dl className="space-y-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted-foreground">Target Explorer Kits (Year 1)</dt>
                <dd className="font-semibold text-emerald-300">500+</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted-foreground">Hardware Revenue Potential</dt>
                <dd className="font-semibold text-emerald-300">$500k+</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted-foreground">Paid Pilots (Year 1)</dt>
                <dd className="font-semibold text-emerald-300">3–5 pilots</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted-foreground">Pilot Revenue Range</dt>
                <dd className="font-semibold text-emerald-300">$75k–$250k</dd>
              </div>
            </dl>
            <p className="text-xs text-foreground/80 mt-4">
              Every deployment feeds real-world telemetry into AmbieSense AI, compounding the value of the platform and
              unlocking the next phase: SaaS.
            </p>
          </Card>
        </div>
      </section>

      {/* Phase 2 Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-semibold">
            Phase 2 (Months 7–24): Turn Power Events into ARR
          </h2>
          <p className="max-w-xl text-xs sm:text-sm text-muted-foreground">
            Every watt and every decision becomes a billable event. We monetize not the electrons themselves, but the
            intelligence that manages them.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-5 bg-card/60 border-border">
            <h3 className="text-sm font-semibold mb-2">Energy Orchestration as a Service – Predictive Power Analytics</h3>
            <p className="text-xs text-muted-foreground mb-3">
              A per-device/month SaaS subscription that predicts device failures and optimizes power across large-scale IoT fleets.
            </p>
            <ul className="space-y-1.5 text-xs text-foreground/80 mb-3">
              <li>• <span className="font-semibold text-emerald-300">Base Tier</span> — Real-time power monitoring and local AI orchestration</li>
              <li>• <span className="font-semibold text-emerald-300">Pro Tier ($0.50/device/month)</span> — Predictive analytics dashboard showing exactly when devices will fail based on energy harvesting trends</li>
              <li>• <span className="font-semibold text-emerald-300">Enterprise Tier</span> — ISO 20022 energy logs, ESG carbon credit certification, post-quantum security, and SLAs</li>
            </ul>
            <p className="text-xs text-muted-foreground">
              Target: Companies with 10,000+ IoT sensors in agriculture, smart cities, or industrial monitoring.
            </p>
          </Card>

          <Card className="p-5 border-emerald-500/40 bg-emerald-400/5">
            <h3 className="text-sm font-semibold mb-2">Monetization Examples &amp; Upsells</h3>
            <p className="text-xs text-foreground/90 mb-3">
              We align pricing with uptime and efficiency — the metrics our customers care about most.
            </p>
            <ul className="space-y-1.5 text-xs text-foreground/80 mb-3">
              <li>• 50,000 devices @ $0.10–$0.50/month = <span className="font-semibold text-emerald-300">$60k–$300k ARR</span> from a single client.</li>
              <li>• Add-on <span className="font-semibold">Predictive Maintenance</span> dashboards based on power signatures of critical machines.</li>
              <li>• "Green Twin" API feeds real-time harvesting and usage into BMS, ERP, and ESG systems.</li>
            </ul>
            <p className="text-xs italic text-emerald-200">
              We don't just power devices — we sell uptime, auditability, and compliance.
            </p>
          </Card>
        </div>
      </section>

      {/* Phase 3 Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-semibold">
            Phase 3 (Months 12–36): AI Software Licensing &amp; Data Monetization
          </h2>
          <p className="max-w-xl text-xs sm:text-sm text-muted-foreground">
            Pivot from selling hardware to licensing the AI "brain" as software. AmbieSense becomes the operating system
            for wireless power—scalable, software-margin revenue streams.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-5 bg-card/60 border-border">
            <h3 className="text-sm font-semibold mb-2">AI Software Licensing to Competitors</h3>
            <p className="text-xs text-muted-foreground mb-3">
              Decouple the AI from our hardware. License AmbientSense algorithms to other energy harvesting companies
              who lack smart software to manage their devices.
            </p>
            <ul className="space-y-1.5 text-xs text-foreground/80">
              <li>• Value Prop: <span className="font-semibold text-emerald-300">"Make your dumb battery smart"</span> — extract 20% more power</li>
              <li>• Per-unit royalty for every third-party chip that installs our AI firmware</li>
              <li>• Target: Solar panel, RF harvester, and battery management companies</li>
            </ul>
          </Card>

          <Card className="p-5 bg-card/60 border-border">
            <h3 className="text-sm font-semibold mb-2">High-Fidelity Spectrum Data Sales (DaaS)</h3>
            <p className="text-xs text-muted-foreground mb-3">
              Our devices continuously scan RF, 5G, and Satellite signals—creating a global network of signal scanners.
            </p>
            <ul className="space-y-1.5 text-xs text-foreground/80 mb-3">
              <li>• Sell aggregated signal strength and coverage maps via API</li>
              <li>• Target: Telecom companies (5G dead zones), Satellite providers (Starlink/OneWeb coverage)</li>
              <li>• Revenue: API subscription at <span className="font-semibold text-emerald-300">$10k–$50k/month</span> per enterprise client</li>
            </ul>
          </Card>

          <Card className="p-5 bg-card/60 border-border">
            <h3 className="text-sm font-semibold mb-2">ESG & Carbon Audit Certification (Premium Tier)</h3>
            <p className="text-xs text-muted-foreground mb-3">
              AI tracks exactly how much "green" ambient energy is used vs. grid power—automatically generates carbon credit proofs.
            </p>
            <ul className="space-y-1.5 text-xs text-foreground/80">
              <li>• Premium "Audit Tier" subscription for strict ESG reporting</li>
              <li>• Target: Government, Logistics, Enterprise clients with board-level sustainability mandates</li>
              <li>• Certified energy reports downloadable for carbon offset programs</li>
            </ul>
          </Card>

          <Card className="p-5 bg-card/60 border-border">
            <h3 className="text-sm font-semibold mb-2">Developer API Platform</h3>
            <p className="text-xs text-muted-foreground mb-3">
              Launch a Developer API for the AmbientSense platform—allowing third-party apps to subscribe to energy data feeds.
            </p>
            <ul className="space-y-1.5 text-xs text-foreground/80 mb-3">
              <li>• Creates software revenue stream that scales faster than manufacturing</li>
              <li>• Freemium model: Free tier for hobbyists, paid tiers for commercial use</li>
              <li>• Developer ecosystem: App marketplace for energy management tools</li>
            </ul>
            <p className="text-xs text-muted-foreground">
              Result: Software-like margins, ecosystem pull, and scale without shipping physical hardware.
            </p>
          </Card>
        </div>
      </section>

      {/* Customer Value Section */}
      <section className="space-y-6">
        <h2 className="text-xl sm:text-2xl font-semibold">Built Around the Customer's P&amp;L</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="p-5 bg-card/60 border-border">
            <h3 className="text-sm font-semibold mb-2">Battery OpEx Arbitrage</h3>
            <p className="text-xs text-muted-foreground mb-2">
              Each industrial battery change can cost <span className="font-semibold text-emerald-300">$250–$500</span> in labor
              and downtime. At 10,000 sensors and 2-year batteries, that's 5,000+ events every year.
            </p>
            <p className="text-xs text-foreground/80">
              AmbieSense extends battery life or removes batteries entirely, capturing a share of that avoided OpEx.
            </p>
          </Card>

          <Card className="p-5 bg-card/60 border-border">
            <h3 className="text-sm font-semibold mb-2">Downtime Avoidance</h3>
            <p className="text-xs text-muted-foreground mb-2">
              Unplanned downtime can cost <span className="font-semibold text-emerald-300">$260k–$2M per hour</span> in critical
              sectors. Battery failure in a key sensor can take the "eyes" of the factory offline.
            </p>
            <p className="text-xs text-foreground/80">
              Always-on, wirelessly powered sensors act as an insurance policy — priced at a fraction of the potential loss.
            </p>
          </Card>

          <Card className="p-5 bg-card/60 border-border">
            <h3 className="text-sm font-semibold mb-2">ESG &amp; Compliance Premium</h3>
            <p className="text-xs text-muted-foreground mb-2">
              Scope 3 emissions, battery waste, and sustainability reporting are now board-level concerns.
            </p>
            <p className="text-xs text-foreground/80">
              AmbieSense produces verifiable, ISO 20022-structured energy logs that double as ESG and audit evidence. Our
              data becomes a compliance product, not just telemetry.
            </p>
          </Card>
        </div>
      </section>

      {/* Ideal Customers Section */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-semibold">Ideal Customers for AmbieSense</h2>
        <p className="max-w-2xl text-xs sm:text-sm text-muted-foreground">
          If changing batteries annoys them or downtime terrifies them, they're our customer.
        </p>
        <ul className="grid gap-2 text-xs text-foreground/80 sm:grid-cols-2">
          <li>• Industrial manufacturing – motors, pumps, and critical assets</li>
          <li>• Logistics &amp; warehousing – asset trackers and environmental sensing</li>
          <li>• Retail &amp; smart buildings – ESLs, occupancy, HVAC optimization</li>
          <li>• High-regulation sectors – healthcare, defense, aerospace, utilities</li>
        </ul>
      </section>

      {/* Final CTA */}
      <section id="cta" className="text-center space-y-6 py-8">
        <h2 className="text-2xl sm:text-3xl font-semibold">
          Ready to Turn Ambient Power into Revenue?
        </h2>
        <p className="max-w-2xl mx-auto text-xs sm:text-sm text-muted-foreground">
          The revenue model is already designed. We're now onboarding partners, pilots, and early adopters who want wireless
          power to show up as a real line item in their P&amp;L.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            variant="outline"
            className="border-emerald-400/40 hover:border-emerald-300"
            onClick={() => setShowPdfPreview(true)}
          >
            <FileText className="w-4 h-4 mr-2" />
            AmbieSense Explorer Kit - What's In It
          </Button>
          <Button 
            size="lg" 
            className="bg-emerald-400 hover:bg-emerald-300 text-slate-950 shadow-lg shadow-emerald-500/40"
            onClick={handlePurchaseKit}
            disabled={isProcessing || isLoading}
          >
            {isProcessing || isLoading ? "Processing..." : "Order AmbieSense Explorer Kit – $999"}
          </Button>
          <Button size="lg" variant="outline" className="border-border hover:border-emerald-300" onClick={() => navigate('/request-demo')}>
            Book a Paid Pilot ($25k–$50k)
          </Button>
        </div>
        <div id="download-brief">
          <a href="#" className="text-xs text-muted-foreground hover:text-foreground underline-offset-4 hover:underline inline-flex items-center gap-2">
            Download Full Strategic Revenue Brief (PDF)
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </section>
      </div>
    </>
  );
};

export default RevenueTab;
