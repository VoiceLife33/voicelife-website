import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, BrainCircuit, MessageSquare, BarChart3, Server, Sparkles, Bot, FileText, Mic, TrendingUp, ShieldAlert, Gauge, Cpu, Cloud, Scale, Wand2, PenTool, Workflow, Layers, Shield, DollarSign, Clock, Zap, Radio, Wifi, Satellite, Battery, Activity, Network, Lock, Target } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import aiHeroBackground from "@/assets/ai-hero-background.jpg";

const ArtificialIntelligence = () => {
  const navigate = useNavigate();

  const sidebarServices = [
    { icon: Zap, title: "AI-Powered Wireless Energy" },
    { icon: BrainCircuit, title: "Energy Prediction & Forecasting" },
    { icon: Network, title: "Dynamic Power Routing" },
    { icon: Shield, title: "Network Security & Governance" },
    { icon: Sparkles, title: "Real-time Optimization" },
  ];

  const aiCoreServices = [
    { 
      icon: TrendingUp, 
      title: "Energy Prediction & Forecasting", 
      description: "Using machine learning to predict energy demand (load) across millions of devices and ground stations, optimizing the source-to-target path for maximum efficiency and minimal waste." 
    },
    { 
      icon: Activity, 
      title: "Real-time Optimization", 
      description: "Dynamically adjusting power beamforming, frequency, and alignment to maximize Wireless Power Transfer (WPT) efficiency in real-time. This results in efficiency gains of over 20% compared to unoptimized systems." 
    },
    { 
      icon: Network, 
      title: "Dynamic Power Routing", 
      description: "The system intelligently routes harvested power—from satellites, RF towers, or ambient waves—to where it's needed most, ensuring verifiable power delivery and managing the entire ecosystem like a digital central nervous system." 
    },
  ];

  const securityServices = [
    { 
      icon: Lock, 
      title: "Zero-Trust Architecture", 
      description: "Integrating zero-trust architecture and continuous monitoring to secure critical infrastructure, managing APIs for secure partner integration across the entire power network." 
    },
    { 
      icon: Shield, 
      title: "Network Governance", 
      description: "Ensuring planetary-scale reliability with 99.99% uptime for data transactions. Our governance frameworks maintain stakeholder trust and regulatory compliance." 
    },
    { 
      icon: Target, 
      title: "Continuous Monitoring", 
      description: "Real-time security monitoring across all endpoints, detecting and responding to threats before they impact operations. Automated incident response and recovery." 
    },
  ];

  const wirelessPowerSources = [
    { 
      icon: Satellite, 
      title: "Satellite/Microwave WPT", 
      range: "Kilometers (Long-range)",
      application: "EV charging, industrial robotics, utility-scale power",
      aiFunction: "Beamforming optimization, security, path routing",
      efficiencyFocus: "Targeting accuracy and atmospheric loss mitigation",
      description: "Uses highly directional beams (microwave or laser) for long-range power transfer, typically from orbiting assets or dedicated ground emitters. Essential for continuous, high-power applications over large distances."
    },
    { 
      icon: Radio, 
      title: "Ambient RF Harvesting", 
      range: "Meters to tens of meters (Mid-range)",
      application: "IoT sensors, smart building devices, asset tracking",
      aiFunction: "Harvesting signal optimization, low-power state management",
      efficiencyFocus: "Maximizing capture from low-density, scattered RF waves",
      description: "Captures low-power radio waves from sources like cellular towers and Wi-Fi to continuously trickle-charge low-power devices. Enables 'zero-battery' IoT and sensor networks that never require replacement."
    },
    { 
      icon: Wifi, 
      title: "Inductive & Resonant Coupling", 
      range: "Millimeters to a few meters (Short-range)",
      application: "Smartphones (Qi standard), medical implants, static EV charging pads",
      aiFunction: "Coil alignment correction, foreign object detection, predictive maintenance",
      efficiencyFocus: "Minimizing misalignment losses and maximizing coupling coefficient",
      description: "The most common WPT type, using magnetic fields over very short distances. AI enhances this by ensuring optimal coil alignment and predicting maintenance needs."
    },
  ];

  return (
    <>
      <Helmet>
        <title>The Perpetual Power Grid: AI and Wireless Energy | Ambient Energy AI</title>
        <meta name="description" content="The convergence of Artificial Intelligence and Wireless Power Transfer is enabling a new global energy network where power is intelligent, verifiable, and ubiquitous." />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <Header />

        {/* Hero Section - Dark Theme with Hero Image */}
        <section className="relative min-h-[70vh] lg:min-h-[80vh] flex items-center overflow-hidden">
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${aiHeroBackground})` }}
          />
          {/* Gradient Overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1929]/90 via-[#0a1929]/70 to-[#0a1929]/40" />
          {/* Top light beam effect */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200px] h-[200px] bg-cyan-400/20 blur-[100px] rounded-full" />

          <div className="container mx-auto px-4 relative z-10 py-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-6">
                <span className="text-gray-300 font-light">The Perpetual Power Grid:</span>
                <br />
                <span className="text-white font-bold">AI and </span>
                <span className="text-cyan-400 font-bold">Wireless Energy</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-400 mb-8 max-w-2xl">
                The convergence of Artificial Intelligence and Wireless Power Transfer (WPT) is enabling a new global energy network where power is intelligent, verifiable, and ubiquitous.
              </p>
              <Button
                size="lg"
                className="bg-amber-500 hover:bg-amber-600 text-black font-semibold group px-8 py-6 text-base rounded-md"
                onClick={() => navigate("/contact")}
              >
                Explore Our Technology
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Trusted By Section */}
        <section className="py-16 border-y border-primary/10 bg-card/30">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-lg font-semibold text-muted-foreground mb-8">
              Pioneering <span className="text-amber-500">AI-Powered Wireless Energy</span> Infrastructure
            </h2>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
              <img src="/logos/google-cloud.svg" alt="Google Cloud" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
              <img src="/logos/nvidia.svg" alt="NVIDIA" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
              <img src="/logos/starlink.svg" alt="Starlink" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </section>

        {/* AI Core Overview - Light Theme */}
        <section className="py-20 bg-[#f5f7fa]">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-900">
                  The AI Core: <br /><span className="text-amber-500">Enabling Intelligence in Power Transfer</span>
                </h2>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-gray-600 text-lg leading-relaxed">
                  AI moves wireless energy beyond simple charging pads, transforming it into a scalable, real-time infrastructure. The proprietary AI core manages the complexity of harvesting and routing energy across the network, shifting energy delivery from a passive utility to an active, AI-managed service.
                </p>
              </motion.div>
            </div>

            {/* Two Column Layout - Sidebar + Cards */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Sidebar - Service List */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                  <div className="space-y-1">
                    {sidebarServices.map((service, index) => (
                      <button
                        key={service.title}
                        className="w-full flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors text-left group"
                      >
                        <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
                          <service.icon className="w-5 h-5 text-amber-600" />
                        </div>
                        <span className="text-gray-700 font-medium group-hover:text-amber-600 transition-colors">{service.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right - Service Cards */}
              <div className="lg:col-span-2">
                <h3 className="text-2xl font-bold text-gray-900 mb-8">AI-Powered Energy Management</h3>
                <div className="grid sm:grid-cols-3 gap-6">
                  {aiCoreServices.map((service, index) => (
                    <motion.div
                      key={service.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
                    >
                      <div className="w-14 h-14 rounded-lg bg-amber-100 flex items-center justify-center mb-4">
                        <service.icon className="w-7 h-7 text-amber-600" />
                      </div>
                      <h4 className="font-bold text-gray-900 mb-3">{service.title}</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">{service.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Network Security Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Network Security & Governance</h3>
            <div className="grid sm:grid-cols-3 gap-6">
              {securityServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:shadow-md transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-lg bg-amber-100 flex items-center justify-center mb-4">
                    <service.icon className="w-7 h-7 text-amber-600" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-3">{service.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Wireless Power Sources Section */}
        <section className="py-20 bg-[#0a1929]">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
                Wireless Power Sources <span className="text-cyan-400">Managed by AI</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                Our AI infrastructure manages multiple wireless power transfer technologies, each optimized for specific ranges and applications.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-8">
              {wirelessPowerSources.map((source, index) => (
                <motion.div
                  key={source.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-cyan-400/30 transition-all duration-300"
                >
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-400/20 to-cyan-600/20 flex items-center justify-center mb-6">
                    <source.icon className="w-8 h-8 text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{source.title}</h3>
                  <p className="text-gray-400 text-sm mb-6">{source.description}</p>
                  
                  <div className="space-y-4 pt-4 border-t border-white/10">
                    <div>
                      <span className="text-xs text-cyan-400 font-semibold uppercase tracking-wider">Range</span>
                      <p className="text-gray-300 text-sm mt-1">{source.range}</p>
                    </div>
                    <div>
                      <span className="text-xs text-cyan-400 font-semibold uppercase tracking-wider">Application</span>
                      <p className="text-gray-300 text-sm mt-1">{source.application}</p>
                    </div>
                    <div>
                      <span className="text-xs text-cyan-400 font-semibold uppercase tracking-wider">AI Function</span>
                      <p className="text-gray-300 text-sm mt-1">{source.aiFunction}</p>
                    </div>
                    <div>
                      <span className="text-xs text-cyan-400 font-semibold uppercase tracking-wider">Efficiency Focus</span>
                      <p className="text-gray-300 text-sm mt-1">{source.efficiencyFocus}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Performance Metrics Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-900">
                  Transforming Energy Delivery <span className="text-amber-500">From Passive to Intelligent</span>
                </h2>
                <p className="text-gray-600 text-lg mb-6">
                  This transition shifts energy delivery from a passive utility to an active, real-time, AI-managed service. Our systems learn, adapt, and optimize continuously.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">AI-managed power delivery across the entire network</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">Verifiable power transfer with blockchain integration</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">Planetary-scale infrastructure with 99.99% uptime</span>
                  </li>
                </ul>
                <Button
                  size="lg"
                  className="bg-amber-500 hover:bg-amber-600 text-black font-semibold group"
                  onClick={() => navigate("/contact")}
                >
                  Partner With Us
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 rounded-2xl p-8 border border-amber-200">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                      <div className="text-3xl font-bold text-amber-600 mb-1">20%+</div>
                      <div className="text-sm text-gray-600">Efficiency Gains</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                      <div className="text-3xl font-bold text-amber-600 mb-1">99.99%</div>
                      <div className="text-sm text-gray-600">Uptime</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                      <div className="text-3xl font-bold text-amber-600 mb-1">1M+</div>
                      <div className="text-sm text-gray-600">Devices Managed</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                      <div className="text-3xl font-bold text-amber-600 mb-1">24/7</div>
                      <div className="text-sm text-gray-600">AI Optimization</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Success Partner Section - Light Theme */}
        <section className="py-20 bg-[#f5f7fa]">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-900">
                Building the Future of <span className="text-amber-500">Ubiquitous Power</span>
              </h2>
              <p className="text-gray-600 text-lg">
                The Perpetual Power Grid represents a fundamental shift in how energy is delivered, managed, and consumed. Our AI infrastructure creates a world where power is always available, intelligently routed, and verifiably delivered.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0 }}
                className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4">
                  <BrainCircuit className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Intelligent Routing</h3>
                <p className="text-sm text-gray-600">Power flows where it's needed most, managed by AI in real-time.</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Zero-Trust Security</h3>
                <p className="text-sm text-gray-600">Critical infrastructure protected by continuous monitoring and verification.</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4">
                  <Battery className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Zero-Battery Future</h3>
                <p className="text-sm text-gray-600">IoT devices that never need battery replacement through ambient harvesting.</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4">
                  <Satellite className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Planetary Scale</h3>
                <p className="text-sm text-gray-600">Infrastructure designed for global coverage and universal access.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-20 bg-[#0a1929]">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
                Join the <span className="text-cyan-400">Perpetual Power Grid</span> Revolution
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                Partner with us to build the future of intelligent, wireless energy infrastructure.
              </p>
              <Button
                size="lg"
                className="bg-amber-500 hover:bg-amber-600 text-black font-semibold group px-8 py-6 text-base"
                onClick={() => navigate("/contact")}
              >
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default ArtificialIntelligence;
