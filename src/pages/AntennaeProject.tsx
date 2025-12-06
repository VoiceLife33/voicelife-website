import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CheckCircle, Database, Shield, Thermometer, Satellite, Cpu } from "lucide-react";
import { Card } from "@/components/ui/card";

const AntennaeProject = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-40 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Hero Section */}
            <div className="mb-16">
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                  AmbientConnect X1 — The Off-Grid Uptime Solution
                </h1>
                <p className="text-xl text-muted-foreground mb-6">
                  Professional-Grade Satellite Power Accessory
                </p>
                
                <button 
                  onClick={() => {
                    const audio = document.getElementById('ambientconnect-audio') as HTMLAudioElement;
                    if (audio) {
                      if (audio.paused) {
                        audio.play();
                      } else {
                        audio.pause();
                      }
                    }
                  }}
                  className="inline-flex items-center justify-center gap-3 py-3 px-8 rounded-xl bg-primary/20 hover:bg-primary/30 border-2 border-primary text-foreground font-semibold transition-all duration-300"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                  </svg>
                  Play Audio
                </button>
                <audio id="ambientconnect-audio" src="/ambientconnect-x1-audio.mp3" />
              </div>

              <div className="grid lg:grid-cols-2 gap-8 items-start max-w-6xl mx-auto">
                {/* Feature Cards */}
                <div className="grid gap-4">
                  <Card className="p-6 border-2 border-border hover:border-primary/50 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                        <Satellite className="w-6 h-6 text-blue-500" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold mb-2 text-foreground">Global Satellite Connectivity</h3>
                        <p className="text-sm text-muted-foreground">
                          Always-on connection for SOS, telemetry, and data services
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 border-2 border-border hover:border-primary/50 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                        <Shield className="w-6 h-6 text-cyan-500" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold mb-2 text-foreground">Powered by AmbientSense AI</h3>
                        <p className="text-sm text-muted-foreground">
                          Optimizes signal reception and beam steering
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 border-2 border-border hover:border-primary/50 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                        <Cpu className="w-6 h-6 text-emerald-500" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold mb-2 text-foreground">Smart Power Integration</h3>
                        <p className="text-sm text-muted-foreground">
                          Seamlessly integrates with satellite receiver technology
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 border-2 border-border hover:border-primary/50 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-6 h-6 text-green-500" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold mb-2 text-foreground">Professional Reliability</h3>
                        <p className="text-sm text-muted-foreground">
                          Validated technology for mission-critical operations
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Video */}
                <div>
                  <div className="relative rounded-2xl overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-primary/10 to-transparent p-4 shadow-[0_0_50px_rgba(0,191,255,0.3)]">
                    <video 
                      className="w-full h-auto rounded-lg"
                      controls
                      playsInline
                      autoPlay
                      muted
                      loop
                    >
                      <source src="https://storage.googleapis.com/ambient-energy/Video%20/Grok/v3%20grok-video-17887acf-0612-4ce3-a454-270e1383a3b3.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="max-w-4xl mx-auto mt-12 text-center">
                <p className="text-lg text-muted-foreground mb-4">
                  The <strong>AmbientConnect X1</strong> is a professional-grade accessory case for the iPhone that serves as an integrated, intelligent satellite receiver. It is the company's high-value edge device, validating our core IP in the <strong>$2–5 Billion</strong> premium off-grid market.
                </p>
                <p className="text-sm text-muted-foreground">
                  <strong>Note: Commercial operation is contingent upon securing Starlink Authorized Reseller status and API access.</strong> This device demonstrates the <strong>AmbientSense AI</strong> engine's ability to provide <strong>critical connectivity assurance</strong> for professional users in off-grid environments.
                </p>
              </div>
            </div>

            {/* Value Proposition Table */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold mb-8 text-center text-foreground">AmbientConnect X1 Value Proposition for Partners</h2>
              
              {/* Value Proposition Video */}
              <div className="max-w-2xl mx-auto mb-8">
                <div className="relative rounded-2xl overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-primary/10 to-transparent p-4 shadow-[0_0_50px_rgba(0,191,255,0.3)]">
                  <video 
                    className="w-full h-auto rounded-lg"
                    controls
                    playsInline
                    autoPlay
                    muted
                    loop
                  >
                    <source src="https://storage.googleapis.com/ambient-energy/Video%20/Grok/grok-video-e3587a22-e983-4862-b847-a49d14a1a97b.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-2 border-border rounded-xl overflow-hidden">
                  <thead className="bg-primary/10">
                    <tr>
                      <th className="text-left p-4 font-bold text-foreground border-b border-border">Value Proposition</th>
                      <th className="text-left p-4 font-bold text-foreground border-b border-border">Detail</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="p-4 font-semibold text-foreground">Immediate Revenue Stream</td>
                      <td className="p-4 text-muted-foreground">Targets the professional segment with a <strong>premium price point</strong> (<strong>$899–$1,299</strong>) and provides the fastest path to market validation.</td>
                    </tr>
                    <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="p-4 font-semibold text-foreground">Validated Performance</td>
                      <td className="p-4 text-muted-foreground">Access field data (post-validation) proving robust satellite connectivity with <strong>98.4% beam steering accuracy</strong> and reliable off-grid communication capabilities.</td>
                    </tr>
                    <tr className="hover:bg-muted/50 transition-colors">
                      <td className="p-4 font-semibold text-foreground">AI De-Risked Integration</td>
                      <td className="p-4 text-muted-foreground">Utilize a pre-validated, fully functional hardware and software stack to accelerate your R&D cycle and time-to-market.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Core Technical Specifications */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold mb-4 text-center text-foreground">⚙️ AmbientConnect X1 Technical Specifications: Proving Critical Performance</h2>
              <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
                The X1 validates our platform's ability to maintain reliable satellite connectivity in critical, off-grid scenarios.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full border-2 border-border rounded-xl overflow-hidden">
                  <thead className="bg-primary/10">
                    <tr>
                      <th className="text-left p-4 font-bold text-foreground border-b border-border">Specification Area</th>
                      <th className="text-left p-4 font-bold text-foreground border-b border-border">Detail</th>
                      <th className="text-left p-4 font-bold text-foreground border-b border-border">Key Value & Performance Metrics</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="p-4 font-semibold text-foreground">Connectivity</td>
                      <td className="p-4 text-muted-foreground"><strong>Starlink Enterprise API Integration:</strong> High-gain antenna system designed for <strong>Ku-band</strong> and <strong>Ka-band</strong> operation. <strong>This requires secured API access (via our Google Apigee gateway) for device telemetry and service provisioning.</strong></td>
                      <td className="p-4 text-muted-foreground">Enables robust messaging, SOS, and data services where traditional cellular networks fail.</td>
                    </tr>
                    <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="p-4 font-semibold text-foreground">AI Optimization</td>
                      <td className="p-4 text-muted-foreground"><strong>RL Beam Steering:</strong> Sophisticated <strong>Policy-Gradient Reinforcement Learning (RL) engine</strong> automatically steers the beam (±70° dynamic steering) with <strong>98.4%</strong> accuracy.</td>
                      <td className="p-4 text-muted-foreground">Guarantees connection stability and optimal signal reception during dynamic user movement and environmental changes.</td>
                    </tr>
                    <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="p-4 font-semibold text-foreground">Data Integrity</td>
                      <td className="p-4 text-muted-foreground"><strong>Cryptographically Secured Session Logging:</strong> On-device ledger logs every data transmission and connectivity session.</td>
                      <td className="p-4 text-muted-foreground">Enables <strong>auditable compliance</strong> and precise connectivity monitoring essential for regulated industries.</td>
                    </tr>
                    <tr className="hover:bg-muted/50 transition-colors">
                      <td className="p-4 font-semibold text-foreground">Validation Status</td>
                      <td className="p-4 text-muted-foreground"><strong>TRL 4-5 (Simulated Results Only)</strong>. Independent field validation is <strong>pending</strong> (Target Q1-Q2 2026).</td>
                      <td className="p-4 text-muted-foreground"><strong className="text-destructive">HIGH RISK DISCLOSURE:</strong> Performance claims are based on theoretical modeling and are subject to change.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* VIDEO 2: Technical Mechanism */}
              <div className="max-w-4xl mx-auto mt-12">
                <div className="relative rounded-2xl overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-primary/10 to-transparent p-4 shadow-[0_0_50px_rgba(0,191,255,0.3)]">
                  <video 
                    className="w-full h-auto rounded-lg"
                    controls
                    playsInline
                  >
                    <source src="/ambientcharge-x1-technical.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            </section>

            {/* X1 Developer Hooks and API Access */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold mb-4 text-center text-foreground">🔑 RDP Integration Interface & API Access</h2>
              <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
                The X1 RDP provides clear, documented access points for partners to integrate the AmbientSense AI connectivity layer directly into their device OS. <strong>Our service runs through our Google Apigee gateway, which is designed to wrap the secure, reseller-only Starlink Enterprise API.</strong>
              </p>
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                <Card className="p-6 border-2 border-border">
                  <h3 className="text-lg font-bold mb-3 text-foreground">Connectivity Management API</h3>
                  <p className="text-sm text-muted-foreground">
                    Direct software hooks to monitor and optimize satellite connectivity based on real-time signal conditions. <strong>This includes receiving and executing Starlink service/telemetry commands via the Apigee gateway.</strong>
                  </p>
                </Card>
                <Card className="p-6 border-2 border-border">
                  <h3 className="text-lg font-bold mb-3 text-foreground">Signal Quality Stream</h3>
                  <p className="text-sm text-muted-foreground">
                    Access to real-time logs on RF signal strength, beam steering performance, and connectivity status in the device's immediate environment.
                  </p>
                </Card>
                <Card className="p-6 border-2 border-border">
                  <h3 className="text-lg font-bold mb-3 text-foreground">Integration Schematics</h3>
                  <p className="text-sm text-muted-foreground">
                    Full documentation and schematics for the high-gain antenna system and beamforming IP for <strong>component replication and custom integration.</strong>
                  </p>
                </Card>
              </div>

              {/* VIDEO: Integration Demo */}
              <div className="max-w-4xl mx-auto">
                <div className="relative rounded-2xl overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-primary/10 to-transparent p-4 shadow-[0_0_50px_rgba(0,191,255,0.3)]">
                  <video 
                    className="w-full h-auto rounded-lg"
                    controls
                    playsInline
                  >
                    <source src="/ambientcharge-x1-integration.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            </section>

            {/* Video Demo */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold mb-4 text-center text-foreground">🖥️ Live Demonstration: Verified Performance in Action</h2>
              <p className="text-center text-muted-foreground mb-8 max-w-3xl mx-auto">
                See the AmbientSense AI engine and AmbientConnect X1 operating in real-time. This visual validates continuous satellite connectivity and the cryptographic logging of communication sessions—<strong>the core proof point for our regulated B2B model.</strong>
              </p>
              
              <div className="max-w-4xl mx-auto">
                <div className="relative rounded-2xl overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-primary/10 to-transparent p-4 shadow-[0_0_50px_rgba(0,191,255,0.3)]">
                  <video 
                    className="w-full h-auto rounded-lg"
                    controls
                    playsInline
                  >
                    <source src="https://storage.googleapis.com/ambient-energy/Video%20/Grok/v3%20grok-video-17887acf-0612-4ce3-a454-270e1383a3b3.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-r from-primary/20 to-accent/20 p-8 rounded-xl border-2 border-primary text-center">
              <h2 className="text-3xl font-bold mb-4 text-foreground">🤝 License the AmbientSense AI Platform Today</h2>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                The X1 RDP provides the blueprint. Contact our dedicated licensing and partnership team to discuss how to integrate this validated technology into your product line via a recurring royalty agreement.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <a 
                  href="https://antennae-whitepaper.ambient-energy.ai/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold rounded-lg border-2 border-primary bg-background text-foreground hover:bg-primary/10 transition-all duration-300"
                >
                  📄 Download Technical White Paper
                </a>
                <a 
                  href="mailto:info@ambient-energy.ai?subject=X1%20RDP%20Partnership%20Inquiry"
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,191,255,0.5)] transform hover:scale-105"
                >
                  Contact Partnership Team
                </a>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AntennaeProject;
