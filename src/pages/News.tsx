import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Cloud, Shield, Globe, Zap, ExternalLink, Calendar } from "lucide-react";
import { PartnerValidationDisclaimer, ForwardLookingStatementDisclaimer } from "@/components/ComplianceDisclaimers";

const News = () => {
  return (
    <div className="min-h-screen relative">
      {/* Background gradient */}
      <div className="fixed inset-0 -z-10" style={{background: 'linear-gradient(to bottom, #0A1A2F 0%, #0F2442 50%, #D4EAFE 100%)'}}></div>
      {/* Grid overlay */}
      <div className="fixed inset-0 -z-[9]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
        backgroundSize: '48px 48px'
      }}></div>
      
      <div className="relative">
        <Header />
      <main className="pt-40 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            {/* Page Header */}
            <div className="text-center mb-12">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                News & <span className="gradient-text">Press Releases</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Latest announcements, partnerships, and milestones from Ambient Energy AI
              </p>
            </div>

            {/* Featured Press Release */}
            <article className="bg-card border-2 border-border rounded-2xl p-8 md:p-12 mb-12 hover:border-primary/60 hover:shadow-xl hover:shadow-primary/20 transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <span className="bg-primary/20 text-primary px-4 py-1 rounded-full text-sm font-semibold border border-primary/30">
                  Featured Announcement
                </span>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>October 19, 2025</span>
                </div>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                Ambient Energy AI Partners with Google Cloud to Power Global Wireless Energy Revolution via Apigee APIs
              </h2>

              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                <strong>HUNTINGTON BEACH, CA</strong> – Ambient Energy AI, pioneering a space-to-ground wireless power grid, today announced Google Cloud as its strategic partner to build the Ambient Energy AI Platform on Apigee API Management, creating the central nervous system for a new global energy network.
              </p>

              <div className="bg-secondary/30 p-8 rounded-xl border-2 border-border mb-8">
                <h3 className="text-xl font-bold mb-4 text-foreground">Key Highlights</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex items-start gap-3">
                    <Shield className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground mb-1">Enterprise-Grade Security</p>
                      <p className="text-sm text-muted-foreground">Multi-layered security across the entire wireless power grid network</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Globe className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground mb-1">Global Scale Operations</p>
                      <p className="text-sm text-muted-foreground">99.99% uptime managing billions of real-time transactions</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Cloud className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground mb-1">Partner Ecosystem</p>
                      <p className="text-sm text-muted-foreground">Developer portal for 90-day OEM integration</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Zap className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground mb-1">Core Innovation Focus</p>
                      <p className="text-sm text-muted-foreground">Apigee manages infrastructure while we focus on AI algorithms</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="prose prose-invert max-w-none mb-8">
                <h3 className="text-2xl font-bold mb-4 text-foreground">Revolutionary Wireless Power Technology</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Ambient Energy AI is pioneering wireless power delivery without cords, harvesting energy from satellite beams and ambient radio waves. This revolutionary technology enables electric vehicles to charge while driving, factory robots to operate without interruption, and billions of IoT devices to run without battery replacement. The intelligent network—from satellites in orbit to ground devices—is managed by the company's proprietary artificial intelligence core.
                </p>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  The Google Cloud partnership accelerates deployment through Apigee's secure, scalable API layer managing real-time interactions across the wireless power grid network. This enables Ambient Energy AI's go-to-market strategy focused on providing manufacturing partners with robust API integration capabilities.
                </p>

                <div className="bg-secondary/30 p-6 rounded-xl border-l-4 border-primary my-8">
                  <blockquote className="text-lg italic text-foreground mb-4">
                    "We're engineering the future of wireless power grid technology with unparalleled security and planetary-scale reliability. This Google Cloud partnership provides our world-class foundation to scale globally and empower automotive, robotics, and consumer electronics partners to create next-generation wireless power solutions."
                  </blockquote>
                  <p className="font-semibold text-primary">— Robert Smith, Founder and CEO, Ambient Energy AI</p>
                </div>

                <h3 className="text-2xl font-bold mb-4 text-foreground">Strategic Value for Partners</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  The integration with Google Cloud's Apigee platform is a key step in building out Ambient Energy AI's technology infrastructure. The enterprise-grade security and scalability provided by Apigee are essential for the company's global wireless power network, which manages data between satellites, ground stations, and end-user devices.
                </p>

                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Critically, this API backbone is a foundational component of the company's technology licensing strategy. The Apigee platform will enable Ambient Energy AI to provide future partners and Original Equipment Manufacturers (OEMs) with secure, documented, and scalable access to its wireless power technology, allowing for seamless integration into their own products and ecosystems.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90"
                  onClick={() => window.open('https://world.einnews.com/pr_news/839476890/ambient-energy-ai-partners-with-google-cloud-to-power-global-wireless-energy-revolution-via-apigee-apis', '_blank')}
                >
                  Read Full Press Release <ExternalLink className="ml-2 w-4 h-4" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => window.location.href = '/contact'}
                >
                  Media Inquiries
                </Button>
              </div>
            </article>

            {/* Second Featured Press Release - NVIDIA */}
            <article className="bg-card border-2 border-border rounded-2xl p-8 md:p-12 mb-12 hover:border-primary/60 hover:shadow-xl hover:shadow-primary/20 transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <span className="bg-primary/20 text-primary px-4 py-1 rounded-full text-sm font-semibold border border-primary/30">
                  Featured Announcement
                </span>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>October 28, 2025</span>
                </div>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                Ambient Energy AI Integrates Google & NVIDIA to Power Intelligent Energy Network
              </h2>

              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                <strong>HUNTINGTON BEACH, CA</strong> – Ambient Energy AI today announced a strategic collaboration with Google Cloud and NVIDIA to advance what the company believes may become one of the first global-scale intelligent wireless energy networks.
              </p>

              <div className="bg-secondary/30 p-8 rounded-xl border-2 border-border mb-8">
                <h3 className="text-xl font-bold mb-4 text-foreground">Key Highlights</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex items-start gap-3">
                    <Zap className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground mb-1">AI & Quantum Computing</p>
                      <p className="text-sm text-muted-foreground">NVIDIA's advanced AI and quantum-accelerated computing capabilities</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Globe className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground mb-1">Real-Time Adaptation</p>
                      <p className="text-sm text-muted-foreground">Network that can sense, learn and adapt to global demand</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Shield className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground mb-1">System-Level Control</p>
                      <p className="text-sm text-muted-foreground">AI-guided optimization for dynamic energy routing</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Cloud className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground mb-1">Integrated Infrastructure</p>
                      <p className="text-sm text-muted-foreground">Google Cloud managing real-time data flows via Apigee</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="prose prose-invert max-w-none mb-8">
                <h3 className="text-2xl font-bold mb-4 text-foreground">Smart Energy Meets AI-Quantum Optimization</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  The integration combines Google Cloud's secure, worldwide infrastructure and Apigee API platform with NVIDIA's advanced AI and quantum-accelerated computing capabilities. Together, they will support AEA's platform to monitor, model and optimize ambient-wave energy transmissions from satellites, towers and connected edge devices.
                </p>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Google Cloud will manage real-time data flows, analytics and integrations via Apigee. NVIDIA will enable simulation, modelling and optimization of how ambient-wave energy is captured, routed and delivered across a connected network of devices — from smartphones and electric vehicles to smart homes and IoT infrastructure.
                </p>

                <div className="bg-secondary/30 p-6 rounded-xl border-l-4 border-primary my-8">
                  <blockquote className="text-lg italic text-foreground mb-4">
                    "We are developing an energy network that can sense, learn and adapt in real time to global demand. By linking Google's machine learning infrastructure with NVIDIA's compute acceleration, our goal is to deliver wireless power with higher efficiency and broader reach than traditional infrastructure allows."
                  </blockquote>
                  <p className="font-semibold text-primary">— Robert Smith, Founder and CEO, Ambient Energy AI</p>
                </div>

                <h3 className="text-2xl font-bold mb-4 text-foreground">CTO Perspective: Antenna Systems + AI Control</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  AEA's platform is designed to reduce energy loss associated with physical charging infrastructure by dynamically routing ambient energy where and when it's needed. The company's patent portfolio and algorithms aim to make energy delivery as agile as data networks.
                </p>

                <div className="bg-secondary/30 p-6 rounded-xl border-l-4 border-accent my-8">
                  <blockquote className="text-lg italic text-foreground mb-4">
                    "The breakthrough isn't any single antenna geometry—it's the system-level control that orchestrates how energy is captured, steered, and verified across devices and environments. By pairing robust antenna systems with AI-guided optimization, we can dynamically route ambient energy where it's needed—safely and efficiently."
                  </blockquote>
                  <p className="font-semibold text-accent">— Dr. Mohamed Sanad, Chief Technology Officer, Ambient Energy AI</p>
                </div>

                <h3 className="text-2xl font-bold mb-4 text-foreground">Powering the Future</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  With enterprise-grade partners like Google and NVIDIA, AEA is laying the foundation for a world where ambient-wave power moves as seamlessly as digital signals — enabling new mobility, connectivity and infrastructure models for smart cities, homes and edge devices.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90"
                  onClick={() => window.open('https://www.einpresswire.com/article/861193332/ambient-energy-ai-integrates-google-nvidia-to-power-intelligent-energy-network', '_blank')}
                >
                  Read Full Press Release <ExternalLink className="ml-2 w-4 h-4" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => window.location.href = '/contact'}
                >
                  Media Inquiries
                </Button>
              </div>
            </article>

            {/* About Section */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-card p-8 rounded-xl border-2 border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300">
                <h3 className="text-xl font-bold mb-4 text-foreground">About Ambient Energy AI</h3>
                <p className="text-muted-foreground mb-4">
                  Ambient Energy AI is a technology company engineering a revolutionary wireless power transmission system. Its flagship platform utilizes proprietary coherent waveforms, advanced antenna systems, advanced metamaterials, and artificial intelligence to achieve unprecedented efficiency, safety, and range.
                </p>
                <p className="text-muted-foreground">
                  Building on its portfolio of granted and pending patents covering its core technology, Ambient Energy AI's mission is revolutionizing energy delivery through advanced waveform optimization to power devices wirelessly anywhere—freeing the world from cords.
                </p>
              </div>

              <div className="bg-card p-8 rounded-xl border-2 border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300">
                <h3 className="text-xl font-bold mb-4 text-foreground">Media Contact</h3>
                <div className="space-y-3 text-muted-foreground">
                  <p><strong className="text-foreground">Investor Relations</strong></p>
                  <p>Ambient Energy AI</p>
                  <p>
                    <a href="mailto:roberts@ambient-energy.ai" className="text-primary hover:underline">
                      roberts@ambient-energy.ai
                    </a>
                  </p>
                  <p>
                    <a href="tel:+18885022338" className="text-primary hover:underline">
                      +1.888.502.2338
                    </a>
                  </p>
                  <div className="pt-4">
                    <Button 
                      variant="outline"
                      onClick={() => window.location.href = '/contact'}
                    >
                      Contact Us
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Compliance Disclaimers */}
        <div className="container mx-auto px-4 mt-12">
          <div className="max-w-5xl mx-auto space-y-4">
            <h2 className="text-2xl font-semibold text-white mb-4">Legal & Regulatory Disclosures</h2>
            <PartnerValidationDisclaimer />
            <ForwardLookingStatementDisclaimer />
          </div>
        </div>
      </main>
        <Footer />
      </div>
    </div>
  );
};

export default News;
