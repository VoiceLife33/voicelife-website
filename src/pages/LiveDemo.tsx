import { useState, useRef } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Activity, Battery, Zap, TrendingUp } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";

const LiveDemo = () => {
  const [showPasswordDialog, setShowPasswordDialog] = useState(false);
  const [demoType, setDemoType] = useState<'outdoor' | 'indoor' | null>(null);
  const demoTypeRef = useRef<'outdoor' | 'indoor' | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showVideo, setShowVideo] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");

  const handleDemoClick = (type: 'outdoor' | 'indoor') => {
    console.log('handleDemoClick called with type:', type);
    setDemoType(type);
    demoTypeRef.current = type;
    console.log('Demo type set to:', type, 'Ref set to:', demoTypeRef.current);
    setPassword("");
    setError("");
    setShowPasswordDialog(true);
  };

  const handlePasswordSubmit = () => {
    console.log('Password submitted:', password);
    console.log('Demo type at submit - state:', demoType, 'ref:', demoTypeRef.current);
    
    if (password === "3333") {
      setShowPasswordDialog(false);
      const currentDemoType = demoTypeRef.current;
      console.log('Password correct, processing demo type:', currentDemoType);
      
      if (currentDemoType === 'indoor') {
        console.log('Redirecting to indoor demo');
        window.location.href = 'https://ae-showcase.ambient-energy.ai/';
      } else if (currentDemoType === 'outdoor') {
        console.log('Setting up outdoor video player');
        setVideoUrl('https://storage.googleapis.com/ambient-energy/Outdoor%20Video%20Demo/Ambient%20Energy%20AI%20Outdoor%20Demo.mp4');
        setShowVideo(true);
        // Scroll to video after a brief delay to allow it to render
        setTimeout(() => {
          const videoElement = document.getElementById('outdoor-video-player');
          console.log('Video element:', videoElement);
          videoElement?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 500);
      } else {
        console.log('ERROR: Unknown demo type:', currentDemoType);
      }
    } else {
      console.log('Incorrect password');
      setError("Incorrect password");
    }
  };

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
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-center text-foreground">
              <span className="text-primary block">AmbientSense AI</span>
              <span className="block">Live Technology Showcase</span>
            </h1>
            <p className="text-xl text-center text-muted-foreground mb-4">
              Real-Time Performance Validation
            </p>
            <p className="text-lg text-center text-muted-foreground mb-8 max-w-3xl mx-auto">
              Experience the future of power. <strong>AmbientSense AI</strong> demonstrates continuous wireless charging, live battery monitoring, and real-time AI optimization. Our breakthrough system eliminates the need for cables, pads, or battery swaps—proving the core value proposition now.
            </p>

            {/* Video Player - Shows after password verification */}
            {showVideo && videoUrl && (
              <div id="outdoor-video-player" className="mb-12 animate-fade-in">
                <div className="max-w-5xl mx-auto">
                  <div className="bg-gradient-to-br from-slate-900/90 via-slate-800/90 to-slate-900/90 rounded-2xl p-8 border border-primary/20 shadow-2xl shadow-primary/10">
                    <div className="mb-6">
                      <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-primary via-cyan-400 to-primary bg-clip-text text-transparent mb-2">
                        Outdoor Demo - Live Field Test
                      </h2>
                      <p className="text-center text-slate-300 text-lg">
                        Real-world demonstration of AmbientSense AI wireless power harvesting technology
                      </p>
                    </div>
                    <div className="relative rounded-xl overflow-hidden shadow-2xl shadow-black/50">
                      <video 
                        controls 
                        className="w-full aspect-video"
                        poster="/outdoor-video-poster.png"
                      >
                        <source src={videoUrl} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    </div>
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-slate-800/50 rounded-lg p-4 border border-primary/10">
                        <div className="text-primary font-semibold mb-1">Technology</div>
                        <div className="text-slate-300 text-sm">Ambient RF Energy Harvesting</div>
                      </div>
                      <div className="bg-slate-800/50 rounded-lg p-4 border border-primary/10">
                        <div className="text-primary font-semibold mb-1">Environment</div>
                        <div className="text-slate-300 text-sm">Outdoor Field Conditions</div>
                      </div>
                      <div className="bg-slate-800/50 rounded-lg p-4 border border-primary/10">
                        <div className="text-primary font-semibold mb-1">Status</div>
                        <div className="text-slate-300 text-sm">Live Production Demo</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Demo Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleDemoClick('outdoor');
                }}
                data-demo-type="outdoor"
                className="group relative px-8 py-4 bg-gradient-to-r from-primary via-primary to-primary/90 text-primary-foreground rounded-xl font-bold text-lg shadow-lg shadow-primary/40 hover:shadow-xl hover:shadow-primary/60 hover:scale-105 transition-all duration-300 border-2 border-primary/30 pointer-events-auto"
              >
                <span className="relative z-10 flex items-center gap-2 pointer-events-none">
                  <Zap className="w-6 h-6" />
                  Outdoor Demo
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 rounded-xl pointer-events-none"></span>
              </button>
              
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleDemoClick('indoor');
                }}
                data-demo-type="indoor"
                className="group relative px-8 py-4 bg-gradient-to-r from-primary via-primary to-primary/90 text-primary-foreground rounded-xl font-bold text-lg shadow-lg shadow-primary/40 hover:shadow-xl hover:shadow-primary/60 hover:scale-105 transition-all duration-300 border-2 border-primary/30 pointer-events-auto"
              >
                <span className="relative z-10 flex items-center gap-2 pointer-events-none">
                  <Battery className="w-6 h-6" />
                  Indoor Demo
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 rounded-xl pointer-events-none"></span>
              </button>
            </div>

            {/* Password Dialog */}
            <AlertDialog open={showPasswordDialog} onOpenChange={setShowPasswordDialog}>
              <AlertDialogContent className="max-w-md border-2 border-red-500/50 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
                <AlertDialogHeader>
                  {/* CONFIDENTIAL Banner */}
                  <div className="text-center mb-4">
                    <div className="text-5xl font-black text-red-600 tracking-widest drop-shadow-[0_0_10px_rgba(220,38,38,0.5)] mb-2">
                      CONFIDENTIAL
                    </div>
                    <div className="h-1 w-full bg-gradient-to-r from-transparent via-red-500 to-transparent mb-4"></div>
                  </div>
                  
                  <AlertDialogTitle className="text-2xl text-center bg-gradient-to-r from-primary via-cyan-400 to-primary bg-clip-text text-transparent">
                    Secure Demo Access
                  </AlertDialogTitle>
                  <div className="text-center text-lg font-semibold text-amber-400 mt-2 mb-3">
                    Investors Only
                  </div>
                  <AlertDialogDescription className="text-center text-slate-300">
                    Please enter the password to access the {demoType} demo.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <div className="my-6">
                  <Input
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handlePasswordSubmit();
                      }
                    }}
                    className="w-full h-12 text-lg border-2 border-primary/50 focus:border-primary bg-slate-800/50 text-white placeholder:text-slate-400"
                  />
                  {error && <p className="text-sm text-red-400 mt-2 font-semibold">{error}</p>}
                </div>
                <AlertDialogFooter className="gap-3">
                  <AlertDialogCancel 
                    onClick={() => {
                      setPassword("");
                      setError("");
                    }}
                    className="border-2 border-slate-600 hover:bg-slate-700"
                  >
                    Cancel
                  </AlertDialogCancel>
                  <AlertDialogAction 
                    onClick={handlePasswordSubmit}
                    className="bg-gradient-to-r from-primary via-cyan-500 to-primary hover:opacity-90 font-bold"
                  >
                    Submit
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            {/* Key Performance Metrics */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-gradient-to-br from-primary/20 to-primary/5 p-6 rounded-xl border-2 border-primary/30">
                <Zap className="w-10 h-10 text-primary mb-3" />
                <h3 className="text-sm font-semibold text-muted-foreground mb-1">Power Input</h3>
                <p className="text-4xl font-bold text-foreground">3.33 - 4.48W</p>
                <p className="text-xs text-muted-foreground mt-2">Continuous DC Output</p>
              </div>
              <div className="bg-gradient-to-br from-primary/20 to-primary/5 p-6 rounded-xl border-2 border-primary/30">
                <TrendingUp className="w-10 h-10 text-primary mb-3" />
                <h3 className="text-sm font-semibold text-muted-foreground mb-1">Harvest Efficiency</h3>
                <p className="text-4xl font-bold text-foreground">71.3%</p>
                <p className="text-xs text-muted-foreground mt-2">RF-to-DC Conversion</p>
              </div>
              <div className="bg-gradient-to-br from-primary/20 to-primary/5 p-6 rounded-xl border-2 border-primary/30">
                <Activity className="w-10 h-10 text-primary mb-3" />
                <h3 className="text-sm font-semibold text-muted-foreground mb-1">System Status</h3>
                <p className="text-4xl font-bold text-primary">LIVE</p>
                <p className="text-xs text-muted-foreground mt-2">Real-Time Monitoring</p>
              </div>
            </div>

            {/* Main Demo Video */}
            <div className="mb-12">
              <div className="relative rounded-2xl overflow-hidden border-2 border-primary/30 bg-gradient-to-br from-primary/10 to-transparent p-6 shadow-[0_0_50px_rgba(0,191,255,0.3)]">
                <h2 className="text-2xl font-bold mb-4 text-center text-foreground">
                  Live Technology Dashboard
                </h2>
                <p className="text-center text-muted-foreground mb-6 max-w-3xl mx-auto">
                  This real-time showcase displays actual performance data from our AmbientCharge X1 prototype, including battery projection curves, source mix analysis, and AmbientSense AI Predictive Insights—providing transparent, auditable validation of our technology claims.
                </p>
                <video 
                  className="w-full h-auto rounded-lg"
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster="/outdoor-video-poster.png"
                >
                  <source src="https://storage.googleapis.com/ambient-energy/Technology%20Showcase/grok-video-18d1f298-f316-49fd-a9ca-79ae71451061.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>

            {/* What You're Seeing */}
            <section className="bg-card p-8 rounded-xl border-2 border-border mb-12">
              <h2 className="text-3xl font-bold mb-6 text-foreground">What You're Seeing</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Battery className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Real Phone Data</h3>
                      <p className="text-sm text-muted-foreground">Live battery monitoring showing actual charge levels and power delivery to connected devices.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Zap className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Input Power Stream</h3>
                      <p className="text-sm text-muted-foreground">Continuous <strong>3.33 - 4.48W</strong> power input demonstrating sustained wireless energy transfer.</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Battery Projection Curve</h3>
                      <p className="text-sm text-muted-foreground">AI-powered predictive analytics forecasting charge completion and power availability.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Activity className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-foreground mb-1">AmbientSense AI Predictive Insights</h3>
                      <p className="text-sm text-muted-foreground">Real-time AI orchestration optimizing energy source blending and system efficiency.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Technical Validation */}
            <section className="bg-secondary/30 p-8 rounded-xl border-2 border-border mb-12">
              <h2 className="text-3xl font-bold mb-6 text-foreground">Technical Validation</h2>
              <p className="text-muted-foreground mb-6">
                This live showcase serves as transparent, auditable proof of our core technology claims, directly addressing investor concerns about our TRL 4-5 development status.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b-2 border-border">
                      <th className="text-left p-4 font-bold text-foreground">Metric</th>
                      <th className="text-left p-4 font-bold text-foreground">Live Demo Value</th>
                      <th className="text-left p-4 font-bold text-foreground">Significance</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border">
                      <td className="p-4 font-semibold text-foreground">Power Input</td>
                      <td className="p-4 text-muted-foreground"><strong className="text-primary">3.33 - 4.48W</strong> DC continuous</td>
                      <td className="p-4 text-sm text-muted-foreground">Demonstrates real-world power delivery capability, validating our 5–8W target range for enterprise applications.</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="p-4 font-semibold text-foreground">Harvest Efficiency</td>
                      <td className="p-4 text-muted-foreground"><strong className="text-primary">71.3%</strong> RF-to-DC</td>
                      <td className="p-4 text-sm text-muted-foreground">Confirms our AI optimization delivers the promised 10-20% efficiency gains through intelligent source blending.</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="p-4 font-semibold text-foreground">System Uptime</td>
                      <td className="p-4 text-muted-foreground"><strong className="text-primary">Continuous</strong> operation</td>
                      <td className="p-4 text-sm text-muted-foreground">Proves reliability for mission-critical enterprise deployments requiring guaranteed power availability.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-r from-primary/20 to-accent/20 p-8 rounded-xl border-2 border-primary text-center">
              <h2 className="text-3xl font-bold mb-4 text-foreground">Ready to Integrate This Technology?</h2>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                The AmbientCharge X1 platform delivers verifiable, continuous wireless power for enterprise applications. Contact our team to discuss licensing opportunities and custom integration.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/partnership" 
                  className="inline-flex items-center justify-center px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg transition-colors"
                >
                  Strategic Partnership Inquiry
                </a>
                <a 
                  href="/products?tab=ambientcharge" 
                  className="inline-flex items-center justify-center px-8 py-3 bg-background hover:bg-secondary text-foreground font-semibold rounded-lg border-2 border-border transition-colors"
                >
                  Explore AmbientCharge X1 Platform
                </a>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
      </div>
    </div>
  );
};

export default LiveDemo;