import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Link2, Shield, FileCheck, Wallet, Building2, Key, Package, Users, FileText, Scale, Lock, Server, CreditCard, Search, ShieldCheck, AlertTriangle, Layers, Clock, DollarSign, Radio, Cpu } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import blockchainHero from "@/assets/blockchain-hero.jpg";

const Blockchain = () => {
  const navigate = useNavigate();

  const sidebarServices = [
    { icon: Link2, title: "Blockchain Development & Implementation" },
    { icon: Building2, title: "Enterprise Blockchain Solutions" },
    { icon: FileCheck, title: "Blockchain Integration & Consulting" },
    { icon: Wallet, title: "Cryptocurrency & Digital Assets" },
    { icon: Shield, title: "Blockchain Security & Auditing" },
  ];

  const developmentServices = [
    { 
      icon: Link2, 
      title: "Custom Blockchain Solutions", 
      description: "Build blockchain applications that solve your specific business challenges. We create custom networks and applications tailored to your industry needs, whether you want transparency, security, or cost reduction through eliminating intermediaries and manual processes." 
    },
    { 
      icon: FileText, 
      title: "Smart Contract Development", 
      description: "Automate agreements that execute themselves when conditions are met. Our smart contracts eliminate manual processing, reduce disputes, and ensure all parties follow agreed terms automatically. Let the blockchain handle enforcement and execution reliably." 
    },
    { 
      icon: DollarSign, 
      title: "DeFi Application Development", 
      description: "Build financial applications that work without traditional banks or intermediaries. Our decentralized finance solutions for lending, trading, and asset management give users direct control over their financial activities while reducing costs." 
    },
  ];

  const enterpriseServices = [
    { 
      icon: Package, 
      title: "Supply Chain Transparency", 
      description: "Track every step of your products' journey from source to customer with unalterable records. Verify authenticity, prove compliance, and build customer trust through complete transparency. No more dealing with counterfeit goods entering your supply chain." 
    },
    { 
      icon: Key, 
      title: "Digital Identity Management", 
      description: "Give users control over their personal information while maintaining security and compliance. Our identity solutions eliminate password hassles, reduce fraud, and ensure privacy while streamlining user verification processes." 
    },
    { 
      icon: Users, 
      title: "Asset Tokenization", 
      description: "Convert physical or digital assets into blockchain tokens that can be traded, divided, or used as collateral. Make illiquid assets more accessible, enable fractional ownership, and create new revenue streams through innovative business models." 
    },
  ];

  const integrationServices = [
    { 
      icon: Server, 
      title: "Legacy System Integration", 
      description: "Connect blockchain benefits to your existing business systems without complete overhauls. We bridge old and new technologies, allowing you to gain blockchain advantages while maintaining current operations." 
    },
    { 
      icon: Search, 
      title: "Blockchain Feasibility Assessment", 
      description: "Determine if blockchain actually solves your business problem before investing time and money. We analyze your use case honestly, recommend alternatives when appropriate, and design implementation strategies that deliver real value." 
    },
    { 
      icon: Scale, 
      title: "Regulatory Compliance Solutions", 
      description: "Navigate complex blockchain regulations while maintaining innovation momentum. We design solutions that meet current compliance requirements and adapt to changing regulatory landscapes." 
    },
  ];

  const cryptoServices = [
    { 
      icon: Wallet, 
      title: "Wallet Development", 
      description: "Create secure digital wallets that users actually want to use. Our wallet solutions balance security with usability, protecting assets while providing intuitive interfaces. Support multiple cryptocurrencies and enable easy transactions." 
    },
    { 
      icon: CreditCard, 
      title: "Exchange Platform Development", 
      description: "Build trading platforms that handle high volumes securely while providing excellent user experiences. Our exchanges feature robust security, fast execution, and intuitive interfaces for both novice and professional traders." 
    },
    { 
      icon: Link2, 
      title: "Payment Gateway Integration", 
      description: "Accept cryptocurrency payments as easily as credit cards. Our gateway solutions integrate blockchain payments into existing e-commerce and business systems, handling conversions, security, and compliance automatically." 
    },
  ];

  const securityServices = [
    { 
      icon: FileCheck, 
      title: "Smart Contract Auditing", 
      description: "Identify vulnerabilities before they cost you money. Our security experts review smart contract code thoroughly, finding potential exploits and recommending fixes. Protect your applications from attacks while ensuring contracts perform exactly as intended." 
    },
    { 
      icon: ShieldCheck, 
      title: "Blockchain Network Security", 
      description: "Secure your blockchain infrastructure against sophisticated attacks and ensure reliable operations. We implement comprehensive security measures that protect against network attacks, data breaches, and operational disruptions." 
    },
    { 
      icon: AlertTriangle, 
      title: "Compliance & Risk Management", 
      description: "Navigate blockchain's regulatory complexity while minimizing business risks. We develop comprehensive compliance strategies that address current regulations and prepare for future changes through proactive risk management." 
    },
  ];

  return (
    <>
      <Helmet>
        <title>Blockchain Software Development Services | SuperAGI | Ambient Energy AI</title>
        <meta name="description" content="Secure blockchain solutions enhancing transparency, trust, and operational efficiency. Smart contracts, DeFi, supply chain, and enterprise blockchain development." />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <Header />

        {/* Hero Section - Dark Theme */}
        <section className="relative min-h-[70vh] lg:min-h-[80vh] flex items-center overflow-hidden bg-[#0a1929]">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, rgba(14, 165, 233, 0.3) 0%, transparent 50%),
                               radial-gradient(circle at 75% 75%, rgba(168, 85, 247, 0.3) 0%, transparent 50%)`
            }} />
          </div>
          {/* Grid overlay */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />

          <div className="container mx-auto px-4 relative z-10 py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-4xl sm:text-5xl lg:text-7xl mb-6">
                  <span className="text-gray-300 font-light">Blockchain</span>
                  <br />
                  <span className="text-white font-bold">Quantum Resistance Wireless </span>
                  <span className="text-cyan-400 font-bold">Power Network</span>
                </h1>
                <p className="text-lg sm:text-xl text-gray-400 mb-8 max-w-2xl">
                  Secure blockchain solutions enhancing transparency, trust, and operational efficiency.
                </p>
                <Button
                  size="lg"
                  className="bg-amber-500 hover:bg-amber-600 text-black font-semibold group px-8 py-6 text-base rounded-md"
                  onClick={() => navigate("/contact")}
                >
                  Consult Our Experts
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-cyan-500/20">
                  <video 
                    src="/blockchain-hero-video.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1929]/60 to-transparent" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Trusted By Section */}
        <section className="py-16 border-y border-primary/10 bg-card/30">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-lg font-semibold text-muted-foreground mb-8">
              Trusted by Global Leaders for <span className="text-amber-500">Blockchain Innovation</span>
            </h2>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
              <img src="/logos/google-cloud.svg" alt="Google Cloud" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
              <img src="/logos/nvidia.svg" alt="NVIDIA" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
              <img src="/logos/starlink.svg" alt="Starlink" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </section>

        {/* QuantumShield Network Section */}
        <section className="py-20 bg-[#f5f7fa]">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-900">
                QuantumShield <span className="text-amber-500">Network</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-4xl mx-auto">
                QuantumShield is Ambient Energy AI's secure energy and data fabric — a patent-backed, AI-orchestrated network that protects every watt, packet, and IP asset moving across our wireless power ecosystem.
              </p>
            </motion.div>

            {/* At a Glance */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-16">
              {[
                { icon: Radio, text: "Terahertz + solar energy nodes with embedded sensing and compute" },
                { icon: Link2, text: "Immutable blockchain ledger for power, data, and IP events" },
                { icon: ShieldCheck, text: "AI threat detection monitoring global patents & publications 24/7" },
                { icon: FileText, text: "Smart contracts that automate access control, billing, and licensing" },
                { icon: Lock, text: "Designed for quantum-era security and regulatory-grade auditability" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm"
                >
                  <item.icon className="w-8 h-8 text-amber-500 mb-3" />
                  <p className="text-gray-700 text-sm">{item.text}</p>
                </motion.div>
              ))}
            </div>

            {/* How It Works - 3 Layers */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-10">How the QuantumShield Network Works</h3>
              <p className="text-gray-600 text-center max-w-3xl mx-auto mb-10">
                QuantumShield spans from physical energy nodes all the way to AI and smart-contract enforcement in the cloud. It is implemented as three tightly-integrated layers.
              </p>
              
              <div className="grid lg:grid-cols-3 gap-8">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0 }}
                  className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm"
                >
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mb-4">
                    <span className="text-amber-600 font-bold text-xl">1</span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">Layer 1 – Energy & Sensing</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Rooftop and infrastructure nodes combine terahertz antennas, wave-conversion elements, and photovoltaic surfaces to harvest ambient RF and solar energy, while embedded sensors and local compute measure power flows, device identity, and environmental context.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm"
                >
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mb-4">
                    <span className="text-amber-600 font-bold text-xl">2</span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">Layer 2 – QuantumShield Ledger</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    All energy transactions, device events, and IP-relevant actions are written to a permissioned blockchain — creating immutable, time-stamped records of ownership, usage, and policy enforcement. Smart contracts automatically govern who can draw power, under what tariff, and with which rights.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm"
                >
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mb-4">
                    <span className="text-amber-600 font-bold text-xl">3</span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">Layer 3 – Atlas AI Defense</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Our Atlas AI engine continuously monitors global patent databases, network telemetry, and contract activity to detect anomalies, potential IP theft, and abusive behavior. When threats are detected, Atlas auto-generates evidence packages and triggers contract-based responses in real time.
                  </p>
                </motion.div>
              </div>
            </div>

            {/* Core Capabilities */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-10">Core Capabilities</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: "Immutable Energy & IP Ledger", description: "Every energy transfer, device handshake, and IP-relevant event is cryptographically recorded, creating a permanent audit trail for regulators, partners, and courts." },
                  { title: "Automated IP Protection", description: "AI-driven watermarking, specification fingerprinting, and global publication monitoring detect copied designs or derivative works — even when subtly modified." },
                  { title: "Smart-Contract Enforcement", description: "Licensing terms, SLAs, revenue-share, and access controls are encoded as smart contracts, ensuring consistent enforcement without manual intervention." },
                  { title: "Node Trust & Attestation", description: "Each power node is cryptographically identified and scored based on behavior, enabling the network to quarantine untrusted hardware or spoofed devices." },
                  { title: "Quantum-Era Ready", description: "The architecture integrates post-quantum cryptography and satellite-based key distribution, ensuring defense against next-generation attacks." },
                  { title: "Regulatory-Grade Auditability", description: "Complete transparency for compliance requirements with immutable records that satisfy institutional and government audit standards." },
                ].map((capability, index) => (
                  <motion.div
                    key={capability.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <h4 className="font-bold text-gray-900 mb-2">{capability.title}</h4>
                    <p className="text-gray-600 text-sm">{capability.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Real-World Deployment */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-4">Designed for Real-World Deployment</h3>
              <p className="text-gray-600 text-center max-w-3xl mx-auto mb-10">
                QuantumShield is not a lab concept. It is engineered to sit on top of the same hardware stack that powers our AmbientConnect™ and AmbientCharge™ platforms.
              </p>
              
              <div className="grid lg:grid-cols-3 gap-6">
                {[
                  { title: "Rooftop & Smart-City Grids", description: "Securely orchestrate terahertz and solar energy delivery across rooftops, street furniture, logistics yards, and EV infrastructure, with provable records of who used what energy, where, and when." },
                  { title: "Satellite-Enhanced Coverage", description: "Extend the network through satellite-linked terahertz gateways that deliver both data and wireless power to remote receivers, all tracked and enforced on the QuantumShield ledger." },
                  { title: "High-Value IP & Strategic Sites", description: "Protect critical antenna designs, network topologies, and operating data at defense, telecom, and industrial sites with AI-driven monitoring and automated legal enforcement hooks." },
                ].map((deployment, index) => (
                  <motion.div
                    key={deployment.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm"
                  >
                    <h4 className="font-bold text-amber-600 mb-2">{deployment.title}</h4>
                    <p className="text-gray-600 text-sm">{deployment.description}</p>
                  </motion.div>
                ))}
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-center text-lg text-gray-700 mt-12 italic"
              >
                A secure nervous system for ambient power. As Ambient Energy AI scales from single rooftops to city-scale deployments, the QuantumShield Network ensures that every watt of energy and every line of IP is protected, auditable, and ready for institutional-grade partnerships.
              </motion.p>
            </div>
          </div>
        </section>

        {/* Our Blockchain Services Overview - Light Theme */}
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
                  Our Blockchain Software <br /><span className="text-amber-500">Development Services</span>
                </h2>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-gray-600 text-lg leading-relaxed">
                  Our blockchain software development solutions provide secure, transparent, and tamper-proof systems for transactions and data storage. We help businesses implement distributed ledger technology to improve trust, reduce fraud, and streamline processes that require verification and audit trails for enhanced security.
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
                <h3 className="text-2xl font-bold text-gray-900 mb-8">Blockchain Development & Implementation Services</h3>
                <div className="grid sm:grid-cols-3 gap-6">
                  {developmentServices.map((service, index) => (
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

        {/* Enterprise Blockchain Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Enterprise Blockchain Solutions Services</h3>
            <div className="grid sm:grid-cols-3 gap-6">
              {enterpriseServices.map((service, index) => (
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

        {/* Integration & Consulting Section */}
        <section className="py-20 bg-[#f5f7fa]">
          <div className="container mx-auto px-4">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Blockchain Integration & Consulting Services</h3>
            <div className="grid sm:grid-cols-3 gap-6">
              {integrationServices.map((service, index) => (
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
        </section>

        {/* Cryptocurrency & Digital Assets Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Cryptocurrency & Digital Assets Services</h3>
            <div className="grid sm:grid-cols-3 gap-6">
              {cryptoServices.map((service, index) => (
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

        {/* Security & Auditing Section */}
        <section className="py-20 bg-[#f5f7fa]">
          <div className="container mx-auto px-4">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Blockchain Security & Auditing Services</h3>
            <div className="grid sm:grid-cols-3 gap-6">
              {securityServices.map((service, index) => (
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
        </section>

        {/* Trust Problem CTA Section */}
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
                  Your Industry Has A Trust Problem. <span className="text-amber-500">Blockchain Solves It.</span>
                </h2>
                <p className="text-gray-600 text-lg mb-6">
                  While you're dealing with fraud, counterfeiting, payment disputes, and supply chain scandals, blockchain-powered businesses are operating with mathematical certainty. Every transaction is verified, every record is permanent, and every claim is provable.
                </p>
                <p className="text-gray-600 mb-8">
                  We implement blockchain solutions that eliminate trust issues across your entire business. From verifying product authenticity to processing payments without chargebacks, we create systems where disputes disappear.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">Immutable records that provide undeniable proof of every transaction</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">Transparent supply chains that verify authenticity from source to customer</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">Direct transactions that eliminate disputes and reduce processing costs</span>
                  </li>
                </ul>
                <Button
                  size="lg"
                  className="bg-amber-500 hover:bg-amber-600 text-black font-semibold group"
                  onClick={() => navigate("/contact")}
                >
                  Book A Call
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
                      <div className="text-3xl font-bold text-amber-600 mb-1">100%</div>
                      <div className="text-sm text-gray-600">Immutable Records</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                      <div className="text-3xl font-bold text-amber-600 mb-1">0</div>
                      <div className="text-sm text-gray-600">Chargebacks</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                      <div className="text-3xl font-bold text-amber-600 mb-1">Real-time</div>
                      <div className="text-sm text-gray-600">Verification</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                      <div className="text-3xl font-bold text-amber-600 mb-1">24/7</div>
                      <div className="text-sm text-gray-600">Transparency</div>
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
                Advanced Tech That Actually <span className="text-amber-500">Advances Your Business</span>
              </h2>
              <p className="text-gray-600 text-lg">
                While others talk about the future, we build it. Every day, we create blockchain solutions that provide transparency, security, and trust. Our advanced technology isn't just cutting-edge—it's the edge that cuts through your toughest business challenges.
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
                  <Layers className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Disciplined Approach</h3>
                <p className="text-sm text-gray-600">Your project gets a clear roadmap from day one. You'll know exactly what's happening, when, and why.</p>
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
                <h3 className="font-bold text-lg text-gray-900 mb-2">Exact Match Solutions</h3>
                <p className="text-sm text-gray-600">What works for your competitor might not work for you. We study your business before proposing solutions.</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Affordable For Any Size</h3>
                <p className="text-sm text-gray-600">We understand budgets are tight when you're building something great. Our flexible approach works with your reality.</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">On-Time Delivery</h3>
                <p className="text-sm text-gray-600">When we agree on a delivery date, that's exactly when you'll get your project. No surprises or delays.</p>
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
                Your Next Million-Dollar Idea Needs <span className="text-amber-500">Million-Dollar Execution.</span>
              </h2>
              <Button
                size="lg"
                className="bg-amber-500 hover:bg-amber-600 text-black font-semibold group px-8 py-6 text-base"
                onClick={() => navigate("/contact")}
              >
                Let's Discuss Your Project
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

export default Blockchain;
