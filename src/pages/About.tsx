import React from "react";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import { ArrowRight, Target, ShieldCheck, Globe2, Factory, Rocket, Users2, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import robertSmithImg from "@/assets/robert-smith.png";
import mohamedSanadImg from "@/assets/mohamed-sanad-headshot.png";
import tracyLokImg from "@/assets/tracy-lok.jpg";
import nohaHassanImg from "@/assets/noha-hassan.jpg";
import usamaHassanImg from "@/assets/usama-hassan.jpg";
import aymanRashidImg from "@/assets/ayman-rashid.jpg";
import cristianoCarioniImg from "@/assets/cristiano-carioni.jpg";
import rickBeanImg from "@/assets/rick-bean.jpg";
import geraldNewmanImg from "@/assets/gerald-newman.jpg";
import partnersBannerImg from "@/assets/partners-banner-compact.png";
import robertiAvatar from "@/assets/roberti-avatar.jpg";
import shankerAvatar from "@/assets/shanker-avatar.jpg";
import markAvatar from "@/assets/mark-avatar.jpg";
import ridhaAvatar from "@/assets/ridha-avatar.jpg";
import { CorporateTransparencyNotice, ForwardLookingStatementDisclaimer } from "@/components/ComplianceDisclaimers";

/**
 * About Us — Investor‑grade narrative
 *
 * Sections
 * 1) Vision & Leadership
 * 2) Milestones & Momentum (De‑Risking Timeline)
 * 3) Governance & Scale (Advisory Board & Global Strategy)
 * 4) CTA
 *
 * Notes
 * - TailwindCSS utility classes
 * - shadcn/ui for Cards & Button
 * - Framer Motion micro‑animations
 */

const container = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { staggerChildren: 0.06, duration: 0.4 } },
};

const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };

export default function AboutUsPage() {
  // Structured Data for SEO (Schema.org JSON-LD)
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Ambient Energy AI Inc.",
    "legalName": "Ambient Energy AI Inc.",
    "alternateName": "TeraNova Energy, Inc.",
    "description": "Delaware corporation specializing in wireless power transfer and ambient energy harvesting technology. Building the energy intelligence layer for a trillion-sensor world, turning ambient signals into useful power and resilient connectivity through RF energy harvesting and AI optimization. Distinct from Ambient.ai security company.",
    "url": "https://ambient-energy.ai",
    "logo": "https://ambient-energy.ai/logo.png",
    "foundingDate": "2024-04-03",
    "foundingLocation": {
      "@type": "Place",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "DE",
        "addressCountry": "US"
      }
    },
    "founders": [
      {
        "@type": "Person",
        "name": "Robert Smith",
        "jobTitle": "Founder & CEO",
        "description": "Leading the $2M-$50M ARR vision by 2028; enterprise go-to-market and capital strategy"
      }
    ],
    "employee": [
      {
        "@type": "Person",
        "name": "Dr. Mohamed Sanad",
        "jobTitle": "Chief Technology Officer",
        "description": "30+ years antenna engineering; 12 commercial antenna products licensed"
      },
      {
        "@type": "Person",
        "name": "Tracy Lok",
        "jobTitle": "Acting CFO",
        "description": "Led $45M Series C & IPO preparation; SEC reporting & S-1 expert"
      },
      {
        "@type": "Person",
        "name": "Dr. Noha Hassan",
        "jobTitle": "Director of Biomedical Research",
        "description": "PhD Biomedical Engineering, Stanford; Led $15M FDA-approved program"
      },
      {
        "@type": "Person",
        "name": "Eng. Usama Hassan",
        "jobTitle": "Chief Strategy Officer",
        "description": "MBA Wharton School; Former VP Strategy, Samsung; $200M+ revenue strategies"
      },
      {
        "@type": "Person",
        "name": "Dr. Ayman Rashid",
        "jobTitle": "Chief Operating Officer",
        "description": "Former Tesla operations leadership; production ramps to 100K+ units at Foxconn"
      },
      {
        "@type": "Person",
        "name": "Cristiano Carioni",
        "jobTitle": "Global Sales & Operations",
        "description": "15+ successful product launches; enterprise alliances with leading technology brands"
      }
    ],
    "partner": [
      {
        "@type": "Organization",
        "name": "Google Cloud",
        "description": "Collaboration to deploy platform on Apigee API Management"
      },
      {
        "@type": "Organization",
        "name": "NVIDIA",
        "description": "Integration with NVIDIA accelerated computing for AI optimization"
      },
      {
        "@type": "Organization",
        "name": "Starlink",
        "description": "LEO satcom pilot initiative for network resilience"
      }
    ],
    "keywords": "Ambient Energy AI Inc, wireless power transfer, ambient energy harvesting, RF energy, antenna technology, AI optimization, AmbientSense AI, wireless charging, IoT power, trillion-sensor network, renewable energy, clean energy technology, sustainable power, wireless power transmission, far-field wireless charging, ambient RF harvesting, TeraNova Energy, Delaware corporation, energy solutions",
    "knowsAbout": "Wireless Power Transfer, RF Energy Harvesting, Ambient Energy, Antenna Engineering, AI Optimization, IoT Power Solutions",
    "slogan": "Building the energy intelligence layer for a trillion-sensor world",
    "sameAs": [
      "https://www.linkedin.com/company/ambient-energy-ai",
      "https://twitter.com/ambientenergyai"
    ],
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "US"
    }
  };

  return (
    <div className="min-h-screen text-slate-100 relative">
      {/* SEO Meta Tags */}
      <Helmet>
        <title>About Ambient Energy AI Inc. | Delaware Wireless Power & Energy Harvesting Company</title>
        <meta name="description" content="Ambient Energy AI Inc. (formerly TeraNova Energy) - Delaware corporation specializing in wireless power transfer and ambient RF energy harvesting. Not affiliated with Ambient.ai. Led by Robert Smith (CEO), Dr. Mohamed Sanad (CTO) with Google Cloud, NVIDIA & Starlink partnerships." />
        <meta name="keywords" content="Ambient Energy AI Inc, ambient-energy.ai, wireless power transfer, RF energy harvesting, Delaware corporation, TeraNova Energy, antenna technology, AI optimization, AmbientSense AI, wireless charging innovation, IoT power solutions, trillion-sensor network, clean energy technology, sustainable wireless power, ambient RF harvesting, far-field wireless charging, renewable energy, wireless power transmission, energy intelligence, Robert Smith CEO, Mohamed Sanad CTO, Google Cloud partnership, NVIDIA partnership, Starlink integration, wireless power startup, energy tech innovation, not Ambient.ai" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="About Ambient Energy AI | Leadership & Strategic Partnerships" />
        <meta property="og:description" content="Building the energy intelligence layer for a trillion-sensor world with cutting-edge wireless power transfer and AI optimization technology. Partnerships with Google Cloud, NVIDIA, and Starlink." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ambientenergyai.com/about" />
        <meta property="og:image" content="https://ambientenergyai.com/og-about-image.jpg" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Ambient Energy AI | Leadership & Vision" />
        <meta name="twitter:description" content="Meet the team building wireless power transfer and AI optimization for the trillion-sensor future. Strategic partnerships with Google Cloud, NVIDIA, and Starlink." />
        <meta name="twitter:image" content="https://ambientenergyai.com/twitter-about-image.jpg" />
        
        {/* Additional SEO Tags */}
        <meta name="author" content="Ambient Energy AI" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <link rel="canonical" href="https://ambientenergyai.com/about" />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
      </Helmet>

      {/* Background gradient - Blue gradient without white */}
      <div className="fixed inset-0 -z-10" style={{background: 'linear-gradient(to bottom, #0A1A2F 0%, #1E3A5F 30%, #2B5A8E 60%, #1E3A5F 100%)'}}></div>
      {/* Grid overlay */}
      <div className="fixed inset-0 -z-[9]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
        backgroundSize: '48px 48px'
      }}></div>

      <Header />
      
      {/* Hero / Vision */}
      <section className="relative overflow-hidden pt-20 pb-12">
        {/* Animated gradient background */}
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-blue-600/20 to-purple-600/20 animate-pulse"></div>
          <div className="absolute inset-0 [background:radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.15),transparent_50%),radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.15),transparent_50%),radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.15),transparent_50%)]"></div>
        </div>

        {/* Floating orbs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div 
            className="absolute top-20 left-[10%] w-72 h-72 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-full blur-3xl"
            animate={{ 
              y: [0, 30, 0],
              x: [0, 20, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="absolute top-40 right-[15%] w-96 h-96 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl"
            animate={{ 
              y: [0, -40, 0],
              x: [0, -30, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }} 
            className="max-w-4xl"
          >
            <motion.h1 
              className="text-5xl font-bold leading-tight sm:text-6xl md:text-7xl bg-gradient-to-r from-white via-emerald-200 to-cyan-200 bg-clip-text text-transparent"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ 
                duration: 0.7,
                ease: "easeOut",
                delay: 0.1
              }}
            >
              Power from the air, not the outlet.
            </motion.h1>
            
            <motion.p 
              className="mt-6 text-xl text-slate-200 leading-relaxed max-w-3xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Ambient Energy AI is building an AI-orchestrated wireless power network that harvests energy from satellites, cell towers, and ambient waves to keep critical devices powered—without cords, pads, or plug-in charging.
            </motion.p>
            
            <motion.div 
              className="mt-10 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button 
                  size="lg" 
                  className="relative overflow-hidden bg-gradient-to-r from-emerald-500 via-emerald-600 to-cyan-600 hover:from-emerald-600 hover:via-emerald-700 hover:to-cyan-700 text-white font-bold text-lg px-8 py-6 shadow-[0_0_40px_rgba(16,185,129,0.4)] hover:shadow-[0_0_60px_rgba(16,185,129,0.6)] transition-all duration-300"
                  onClick={() => window.open("/request-demo", "_self")}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <Rocket className="h-5 w-5" />
                    Book a live demo
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-cyan-400 opacity-0"
                    whileHover={{ opacity: 0.3 }}
                  />
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Wireless Power OS */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <div className="mb-8">
            <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider uppercase text-emerald-400 border border-emerald-500/30 bg-emerald-500/10 rounded-full mb-4">
              Wireless Power OS
            </span>
          </div>
          
          <p className="text-lg text-slate-300 leading-relaxed mb-8">
            We treat power like data: intelligently routed, observable, and resilient. Our platform learns where energy is needed and delivers it—continuously.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="bg-slate-900/60 border-slate-700/50 hover:border-sky-500/60 hover:shadow-[0_0_20px_rgba(14,165,233,0.4)] transition-all duration-300">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-white mb-2">Core focus</h3>
                <p className="text-slate-300">AI-orchestrated ambient energy and connectivity</p>
              </CardContent>
            </Card>
            
            <Card className="bg-slate-900/60 border-slate-700/50 hover:border-sky-500/60 hover:shadow-[0_0_20px_rgba(14,165,233,0.4)] transition-all duration-300">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-white mb-2">Use cases</h3>
                <p className="text-slate-300">Telecom, resilience, IoT, sensors, critical infrastructure</p>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </section>

      {/* Our Mission */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Our mission</h2>
          <p className="text-lg text-slate-300 leading-relaxed mb-8">
            Our mission is simple and ambitious: to free the world from cords by turning ambient electromagnetic energy into a dependable, intelligent power layer for the devices that run our lives and our infrastructure.
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="rounded-full bg-emerald-500/20 p-2 mt-1">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-slate-200 leading-relaxed">
                  <span className="font-semibold text-white">Invisible</span> – delivered through space, not bound by cables and wall outlets.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="rounded-full bg-emerald-500/20 p-2 mt-1">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-slate-200 leading-relaxed">
                  <span className="font-semibold text-white">Intelligent</span> – routed by AI to where and when power is needed most.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="rounded-full bg-emerald-500/20 p-2 mt-1">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-slate-200 leading-relaxed">
                  <span className="font-semibold text-white">Resilient</span> – designed to keep devices and infrastructure online even when the traditional grid is stressed.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* What Ambient Energy AI does */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:py-20 bg-slate-950/40">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">What Ambient Energy AI does</h2>
            <p className="text-lg text-slate-300 leading-relaxed">
              Ambient Energy AI is not a single device. It's a full-stack platform for wireless power and always-on connectivity.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* AmbientCharge X1 */}
            <Card className="bg-slate-900/60 border-slate-700/50 hover:border-emerald-500/60 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all duration-300">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-emerald-400 mb-3">AmbientCharge™ X1</h3>
                <p className="text-slate-300 mb-4 leading-relaxed">
                  Ultra-thin receivers and modules that harvest energy from Wi-Fi, RF, satellite-assist and other ambient waveforms to keep devices continuously topped up.
                </p>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-1">•</span>
                    <span>Designed for phones, sensors, meters, and edge devices</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-1">•</span>
                    <span>Works alongside existing batteries and power systems</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* AmbientConnect X1 */}
            <Card className="bg-slate-900/60 border-slate-700/50 hover:border-sky-500/60 hover:shadow-[0_0_20px_rgba(14,165,233,0.4)] transition-all duration-300">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-sky-400 mb-3">AmbientConnect™ X1</h3>
                <p className="text-slate-300 mb-4 leading-relaxed">
                  Rooftop and infrastructure nodes that blend solar, RF, and satellite-assist into a resilient power and data backbone for buildings, campuses, and remote sites.
                </p>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="text-sky-400 mt-1">•</span>
                    <span>Adds resilience to telecom, security, and industrial sites</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sky-400 mt-1">•</span>
                    <span>Designed for high-uptime, mission-critical environments</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* AmbientSense IP Platform */}
            <Card className="bg-slate-900/60 border-slate-700/50 hover:border-purple-500/60 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all duration-300">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-purple-400 mb-3">AmbientSense™ IP Platform</h3>
                <p className="text-slate-300 mb-4 leading-relaxed">
                  The AI operating system that learns demand patterns, orchestrates energy routing, and exposes everything through secure APIs for OEMs, integrators, and developers.
                </p>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 mt-1">•</span>
                    <span>API-first platform for partners and developers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 mt-1">•</span>
                    <span>Built for observability, policy control, and security</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </section>

      {/* Why it matters now */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Why it matters now</h2>
          <p className="text-lg text-slate-300 leading-relaxed mb-8">
            Every year, we add billions of new devices to the grid—phones, sensors, cameras, vehicles, robots. Batteries and wall chargers can't scale fast enough, and outages are now a board-level risk. Ambient Energy AI addresses this by turning ambient electromagnetic fields into a managed, intelligent power layer.
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="rounded-full bg-emerald-500/20 p-2 mt-1">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-slate-200 leading-relaxed">
                  <span className="font-semibold text-white">Reducing dependence</span> on plug-in charging, truck rolls, and manual battery swaps.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="rounded-full bg-emerald-500/20 p-2 mt-1">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-slate-200 leading-relaxed">
                  <span className="font-semibold text-white">Extending uptime</span> for critical infrastructure in telecom, logistics, public safety, healthcare, and more.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="rounded-full bg-emerald-500/20 p-2 mt-1">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-slate-200 leading-relaxed">
                  <span className="font-semibold text-white">Unlocking new models</span> where devices can be deployed once and powered wirelessly for years.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Strategic Partners */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:py-20 bg-slate-950/40">
        <div className="mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Strategic Partners</h2>
          <p className="text-lg text-slate-300 leading-relaxed">
            Select partner highlights that support our API‑first, licensing‑led strategy. Full technical and commercial details live in the Technology and Strategic Licensing sections.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Google Cloud */}
          <Card className="border-2 border-border bg-card hover:border-blue-500/80 hover:shadow-[0_0_25px_rgba(59,130,246,0.6)] transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="flex flex-col items-center justify-center mb-6 p-6 bg-slate-900/50 rounded-lg gap-3">
                <img src="/logos/google-cloud.svg" alt="Google Cloud" className="h-24 w-auto brightness-110 group-hover:brightness-125 group-hover:scale-110 transition-all duration-300 drop-shadow-[0_0_20px_rgba(14,165,233,0.6)]" />
                <span className="text-sm font-medium text-slate-300">Google Cloud</span>
              </div>
              <p className="text-sm text-slate-300 mb-4">
                Collaboration to deploy our platform on <span className="font-semibold text-slate-100">Apigee API Management</span>, creating a secure, scalable integration layer for the ambient energy network and OEM partners. (Announced Oct 20, 2025)
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-300 mb-4">
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0"/> Secure, audited API gateway for real‑time energy data & control</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0"/> Accelerates OEM onboarding and global scalability</li>
              </ul>
              <div className="mt-4">
                <a href="https://www.einpresswire.com/article/839476890/ambient-energy-ai-partners-with-google-cloud-to-power-global-wireless-energy-revolution-via-apigee-apis" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-slate-700 px-3 py-1.5 text-sm text-slate-200 hover:bg-slate-800 transition-colors">
                  Read announcement
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </CardContent>
          </Card>

          {/* NVIDIA */}
          <Card className="border-2 border-border bg-card hover:border-blue-500/80 hover:shadow-[0_0_25px_rgba(59,130,246,0.6)] transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="flex flex-col items-center justify-center mb-6 p-6 bg-slate-900/50 rounded-lg gap-3">
                <img src="/logos/nvidia.svg" alt="NVIDIA" className="h-24 w-auto brightness-110 group-hover:brightness-125 group-hover:scale-110 transition-all duration-300 drop-shadow-[0_0_20px_rgba(118,185,0,0.6)]" />
                <span className="text-sm font-medium text-slate-300">NVIDIA</span>
              </div>
              <p className="text-sm text-slate-300 mb-4">
                Integration with <span className="font-semibold text-slate-100">NVIDIA accelerated computing</span> to power the AmbientSense AI optimization loop—enabling real‑time inference across heterogeneous energy inputs. (Announced Oct 28, 2025)
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-300 mb-4">
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0"/> GPU‑accelerated optimization & orchestration</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0"/> Scales from edge devices to cloud workloads</li>
              </ul>
              <div className="mt-4">
                <a href="https://www.einpresswire.com/article/861193332/ambient-energy-ai-integrates-google-nvidia-to-power-intelligent-energy-network" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-slate-700 px-3 py-1.5 text-sm text-slate-200 hover:bg-slate-800 transition-colors">
                  Read announcement
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </CardContent>
          </Card>

          {/* Starlink */}
          <Card className="border-2 border-border bg-card hover:border-blue-500/80 hover:shadow-[0_0_25px_rgba(59,130,246,0.6)] transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="flex flex-col items-center justify-center mb-6 p-6 bg-slate-900/50 rounded-lg gap-3">
                <img src="/logos/starlink.svg" alt="Starlink" className="h-24 w-auto brightness-110 group-hover:brightness-125 group-hover:scale-110 transition-all duration-300 drop-shadow-[0_0_20px_rgba(14,165,233,0.6)]" />
                <span className="text-sm font-medium text-slate-300">Starlink</span>
              </div>
              <p className="text-sm text-slate-300 mb-4">
                LEO satcom <span className="font-semibold text-slate-100">pilot initiative</span> to enhance network resilience for critical sites by providing satellite backhaul when terrestrial networks degrade.
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-300 mb-4">
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0"/> Redundant connectivity for disaster response & remote ops</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0"/> Complements AmbientConnect X1 reference platform</li>
              </ul>
              <div className="mt-4 text-xs text-slate-400">Pilot briefing available on request.</div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Key milestones */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Key milestones</h2>

          <div className="space-y-8">
            {/* 2023 */}
            <div className="relative pl-8 border-l-2 border-emerald-500/30">
              <div className="absolute left-[-9px] top-1 h-4 w-4 rounded-full bg-emerald-500 border-2 border-slate-950"></div>
              <div className="text-sm font-semibold text-emerald-400 mb-2">2023</div>
              <h3 className="text-xl font-bold text-white mb-3">Core patents granted</h3>
              <p className="text-slate-300">
                Foundational IP for ambient wireless power and AI orchestration is secured.
              </p>
            </div>

            {/* 2024 */}
            <div className="relative pl-8 border-l-2 border-sky-500/30">
              <div className="absolute left-[-9px] top-1 h-4 w-4 rounded-full bg-sky-500 border-2 border-slate-950"></div>
              <div className="text-sm font-semibold text-sky-400 mb-2">2024</div>
              <h3 className="text-xl font-bold text-white mb-3">First rooftop deployments</h3>
              <p className="text-slate-300">
                AmbientConnect nodes demonstrate resilient power and connectivity in live environments.
              </p>
            </div>

            {/* 2025 - Q1 */}
            <div className="relative pl-8 border-l-2 border-purple-500/30">
              <div className="absolute left-[-9px] top-1 h-4 w-4 rounded-full bg-purple-500 border-2 border-slate-950"></div>
              <div className="text-sm font-semibold text-purple-400 mb-2">2025</div>
              <h3 className="text-xl font-bold text-white mb-3">AmbientSense developer portal</h3>
              <p className="text-slate-300">
                The platform opens to OEMs and integrators through secure APIs and documentation.
              </p>
            </div>

            {/* 2025 - Q2 */}
            <div className="relative pl-8 border-l-2 border-blue-500/30">
              <div className="absolute left-[-9px] top-1 h-4 w-4 rounded-full bg-blue-500 border-2 border-slate-950"></div>
              <div className="text-sm font-semibold text-blue-400 mb-2">2025</div>
              <h3 className="text-xl font-bold text-white mb-3">Outdoor & indoor live demos</h3>
              <p className="text-slate-300">
                Full-stack showcases for institutional investors highlight real-world readiness.
              </p>
            </div>
          </div>
        </motion.div>
      </section>


      {/* 3) Governance & Scale */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Advisory Board */}
          <Card className="bg-slate-900/60 border-slate-800 lg:col-span-2 hover:border-blue-500/60 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-white">Advisory Board & Oversight</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-3">
              <AdvisoryColumn
                title="Industry Expertise"
                items={[
                  "Antenna & RF systems",
                  "Edge AI & optimization",
                  "High‑reliability hardware",
                ]}
              />
              <AdvisoryColumn
                title="Financial & Strategic"
                items={[
                  "Capital markets & IPO readiness",
                  "M&A and strategic partnerships",
                  "Revenue operations & pricing",
                ]}
              />
              <AdvisoryColumn
                title="Regulatory Guidance"
                items={[
                  "FCC • CE • ITU compliance",
                  "Cybersecurity & data governance",
                  "Export controls & certifications",
                ]}
              />
            </CardContent>
          </Card>

          {/* Global Strategy */}
          <Card className="bg-slate-900/60 border-slate-800 hover:border-blue-500/60 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-white">Global Strategy</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-300">
                Our go‑to‑market prioritizes licensing with strategic pilots in telecom, aerospace, and critical infrastructure.
                Regional leaders are chartered to activate OEMs and integrators across North America, EMEA, and APAC.
              </p>
              <div className="mt-4 grid gap-3">
                {[
                  { region: "North America", focus: "Telecom OEMs • Defense • Utilities" },
                  { region: "EMEA", focus: "Smart cities • Energy networks • Satcom" },
                  { region: "APAC", focus: "High‑volume manufacturing • Consumer IoT" },
                ].map((r) => (
                  <div key={r.region} className="rounded-xl border border-slate-800 bg-slate-950/40 p-3">
                    <div className="text-sm font-semibold text-slate-200">{r.region}</div>
                    <div className="text-sm text-slate-400">{r.focus}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Executive Management */}
      <section className="mx-auto max-w-7xl px-6 py-10 lg:py-14">
        <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-8">
          <motion.div variants={item} className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400">
              Executive Management
            </h2>
            <p className="mt-4 max-w-3xl mx-auto text-slate-300 text-lg">
              World-class leadership team with proven track records at Microsoft, Nokia, Tesla, Stanford, MIT, and more. Combined decades of experience in technology commercialization, operations at scale, and enterprise partnerships.
            </p>
          </motion.div>

          <motion.div 
            variants={item}
            className="text-center"
          >
            <p className="text-sm text-slate-400">
              <span className="font-semibold text-blue-400">Experience across:</span> Microsoft • Tesla • Samsung • Nokia • Medtronic • MIT • Stanford • Wharton • UCLA • USC
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <LeaderCard
              name="Robert Smith"
              title="Founder & CEO"
              blurb="Robert leads Ambient's $2M–$50M ARR vision and enterprise go-to-market strategy, drawing on 30+ years in technology and energy, prior work as a Senior Advisor at Microsoft, and his experience founding Voice Life (2015–2024). Based in California, Robert splits his time between technology architecture, investor engagement, and on-site demonstrations of the AmbientConnect X1 platform."
              bullets={[]}
              headshotUrl={robertSmithImg}
            />
            <LeaderCard
              name="Dr. Mohamed Sanad"
              title="Chief Technology Officer"
              blurb="Driving antenna and RF system innovation and productization."
              bullets={[
                "30+ years antenna engineering",
                "Former Nokia/Motorola scientist",
                "12 commercial products licensed"
              ]}
              headshotUrl={mohamedSanadImg}
            />
            <LeaderCard
              name="Tracy Lok"
              title="Acting CFO"
              blurb="Overseeing financial strategy, reporting, and IPO readiness."
              bullets={[
                "Led $45M Series C & IPO prep",
                "SEC reporting & S-1 expertise",
                "Public company finance experience"
              ]}
              headshotUrl={tracyLokImg}
            />
            <LeaderCard
              name="Dr. Noha Hassan"
              title="Dir. Biomedical Research"
              blurb="Leading biomedical applications and medical regulatory strategy."
              bullets={[
                "PhD Biomedical Eng., Stanford",
                "Former Senior Scientist, Medtronic",
                "Led $15M FDA-approved program"
              ]}
              headshotUrl={nohaHassanImg}
            />
            <LeaderCard
              name="Eng. Usama Hassan"
              title="Chief Strategy Officer"
              blurb="Shaping corporate strategy, partnerships, and global expansion."
              bullets={[
                "MBA, Wharton School",
                "Former VP Strategy, Samsung",
                "$200M+ revenue strategies"
              ]}
              headshotUrl={usamaHassanImg}
            />
            <LeaderCard
              name="Dr. Ayman Rashid"
              title="Chief Operations Officer"
              blurb="Scaling production and supply chain for high-volume deployment."
              bullets={[
                "PhD Operations Mgmt., MIT Sloan",
                "Former Operations Director, Tesla",
                "Led 100K+ unit production ramps"
              ]}
              headshotUrl={aymanRashidImg}
            />
            <LeaderCard
              name="Cristiano Carioni"
              title="Global Sales & Operations"
              blurb="Driving go-to-market, alliances, and field execution."
              bullets={[
                "15+ successful product launches",
                "Strategic brand partnerships",
                "Global market expansion"
              ]}
              headshotUrl={cristianoCarioniImg}
            />
          </div>
        </motion.div>
      </section>

      {/* International Team Members */}
      <section className="mx-auto max-w-7xl px-6 py-10 lg:py-14">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400">
              International Team Members
            </h2>
            <p className="mt-4 text-slate-300 max-w-2xl mx-auto">
              Our global market leaders driving regional expansion and partnerships.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {/* Brazil Market Head */}
            <div className="group overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 via-blue-400 to-cyan-400 transition-all hover:shadow-2xl hover:shadow-blue-500/20">
              <div className="aspect-[4/3] flex items-center justify-center bg-gradient-to-br from-blue-400/80 to-cyan-500/80 overflow-hidden">
                 <img src={robertiAvatar} alt="Roberto Imai" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="bg-slate-950 p-6 space-y-3">
                <div>
                  <span className="text-2xl mr-2">🇧🇷</span>
                  <h3 className="text-xl font-bold text-white inline">Roberto Imai</h3>
                  <p className="text-cyan-400 font-medium mt-1">Head of Brazilian Market</p>
                </div>
                <a href="mailto:roberti@ambient-energy.ai" className="text-slate-300 hover:text-cyan-400 text-sm block transition-colors">
                  roberti@ambient-energy.ai
                </a>
              </div>
            </div>

            {/* India Market Head */}
            <div className="group overflow-hidden rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-purple-400 transition-all hover:shadow-2xl hover:shadow-purple-500/20">
              <div className="aspect-[4/3] flex items-center justify-center bg-gradient-to-br from-purple-400/80 to-pink-500/80 overflow-hidden">
                <img src={shankerAvatar} alt="Shanker Damodaran" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="bg-slate-950 p-6 space-y-3">
                <div>
                  <span className="text-2xl mr-2">🇮🇳</span>
                  <h3 className="text-xl font-bold text-white inline">Shanker Damodaran</h3>
                  <p className="text-cyan-400 font-medium mt-1">Head of Indian Market</p>
                </div>
                <a href="mailto:shankerd@ambient-energy.ai" className="text-slate-300 hover:text-cyan-400 text-sm block transition-colors">
                  shankerd@ambient-energy.ai
                </a>
              </div>
            </div>

            {/* US Defense Market Head */}
            <div className="group overflow-hidden rounded-2xl bg-gradient-to-br from-orange-500 via-red-500 to-orange-400 transition-all hover:shadow-2xl hover:shadow-orange-500/20">
              <div className="aspect-[4/3] flex items-center justify-center bg-gradient-to-br from-orange-400/80 to-red-500/80 overflow-hidden">
                <img src={markAvatar} alt="Mark Kauchak" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="bg-slate-950 p-6 space-y-3">
                <div>
                  <span className="text-2xl mr-2">🇺🇸</span>
                  <h3 className="text-xl font-bold text-white inline">Mark Kauchak</h3>
                  <p className="text-cyan-400 font-medium mt-1">Head of US Defense Market</p>
                </div>
                <a href="mailto:markk@ambient-energy.ai" className="text-slate-300 hover:text-cyan-400 text-sm block transition-colors">
                  markk@ambient-energy.ai
                </a>
              </div>
            </div>

            {/* Africa Market Head */}
            <div className="group overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 via-green-500 to-teal-400 transition-all hover:shadow-2xl hover:shadow-emerald-500/20">
              <div className="aspect-[4/3] flex items-center justify-center bg-gradient-to-br from-emerald-400/80 to-green-500/80 overflow-hidden">
                <img src={ridhaAvatar} alt="Ridha Mahjoub" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="bg-slate-950 p-6 space-y-3">
                <div>
                  <span className="text-2xl mr-2">🌍</span>
                  <h3 className="text-xl font-bold text-white inline">Ridha Mahjoub</h3>
                  <p className="text-cyan-400 font-medium mt-1">Head of Africa Market</p>
                </div>
                <a href="mailto:ridham@ambient-energy.ai" className="text-slate-300 hover:text-cyan-400 text-sm block transition-colors">
                  ridham@ambient-energy.ai
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Key Advisors */}
      <section className="mx-auto max-w-7xl px-6 py-10 lg:py-14 bg-slate-950/40">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400">
              Key Advisors
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            <LeaderCard
              name="Rick Bean, PhD"
              title="Electrical Engineering Advisor"
              blurb="Strategic advisor providing deep expertise in electrical engineering and enterprise technology partnerships."
              bullets={[
                "Former Partner, Accenture",
                "PhD Electrical Engineering",
                "Owner of GYGB Storage"
              ]}
              headshotUrl={rickBeanImg}
            />
            <LeaderCard
              name="Gerald Newman"
              title="IPO Advisor"
              blurb="Providing strategic guidance on public market readiness, SEC compliance, and IPO preparation."
              bullets={[
                "IPO strategy & execution",
                "Public market expertise",
                "SEC compliance advisory"
              ]}
              headshotUrl={geraldNewmanImg}
            />
          </div>
        </motion.div>
      </section>

      {/* Corporate Information */}
      <section className="mx-auto max-w-7xl px-6 py-10 lg:py-14 border-t border-slate-800/50">
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-white mb-3">Corporate Information</h2>
              <p className="text-slate-300 leading-relaxed">
                <strong className="text-white">Ambient Energy AI Inc.</strong> is a Delaware corporation focused on wireless power transfer 
                and ambient energy harvesting technology. We develop energy solutions through innovative software, hardware, and AI optimization.
              </p>
            </div>
            
            <div className="grid gap-4 sm:grid-cols-2 text-sm">
              <div className="space-y-2">
                <div className="text-slate-400">Legal Name</div>
                <div className="text-white font-semibold">Ambient Energy AI Inc.</div>
              </div>
              <div className="space-y-2">
                <div className="text-slate-400">Incorporation</div>
                <div className="text-white font-semibold">Delaware (File #3378793)</div>
              </div>
              <div className="space-y-2">
                <div className="text-slate-400">Founded</div>
                <div className="text-white font-semibold">April 3, 2024</div>
              </div>
              <div className="space-y-2">
                <div className="text-slate-400">Former Name</div>
                <div className="text-white font-semibold">TeraNova Energy, Inc.</div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800">
              <p className="text-xs text-slate-400 leading-relaxed">
                <strong className="text-slate-300">Note:</strong> We are <strong className="text-slate-300">not affiliated</strong> with Ambient.ai (security AI); our focus is exclusively on energy, wireless power, and ambient RF harvesting.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="border-t border-slate-800/60 bg-slate-950/60">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-6 md:flex-row md:items-center">
            <div>
              <h3 className="text-xl font-semibold text-white">Explore Strategic Investment & Acquisition Opportunities</h3>
              <p className="mt-1 text-slate-300">
                Engage with our team on licensing, pilots, and long‑term partnerships across telecom, aerospace, and energy.
              </p>
            </div>
            <Button className="group" onClick={() => window.open("/investor", "_self")}>Continue to Investors <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" /></Button>
          </div>
          <p className="mt-4 text-xs text-slate-500">
            * Partner references reflect active initiatives and/or contingent agreements as summarized here. Detailed commercial terms are maintained in our diligence materials and strategic licensing documentation.
          </p>
        </div>
      </section>
      
      {/* -- COMPLIANCE DISCLAIMERS -- */}
      <section className="border-t border-slate-800/50 bg-slate-950/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <h3 className="text-lg font-semibold text-slate-300 mb-4">Legal & Regulatory Disclosures</h3>
          <div className="space-y-3 text-sm">
            <CorporateTransparencyNotice />
            <ForwardLookingStatementDisclaimer />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function LeaderCard({ name, title, blurb, bullets, headshotUrl, avatarColor }: { name: string; title: string; blurb: string; bullets: string[]; headshotUrl?: string; avatarColor?: string }) {
  // Get initials from name
  const getInitials = (fullName: string) => {
    const names = fullName.split(' ');
    if (names.length >= 2) {
      return names[0][0] + names[names.length - 1][0];
    }
    return fullName.substring(0, 2);
  };

  const initials = getInitials(name);
  const bgColor = avatarColor || 'bg-gradient-to-br from-slate-700 to-slate-800';

  return (
    <motion.div variants={item} className="">
      <Card className="h-full overflow-hidden border-2 border-border bg-card hover:border-blue-500/80 hover:shadow-[0_0_25px_rgba(59,130,246,0.6)] transition-all duration-300 group">
        <CardContent className="p-0">
          <div className="flex flex-col gap-0">
            {/* Profile Image Section */}
            <div className="relative h-48 w-full bg-gradient-to-br from-slate-800/50 to-slate-900/50 overflow-hidden">
              {headshotUrl ? (
                <img 
                  src={headshotUrl}
                  alt={name}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                  style={{ 
                    imageRendering: 'crisp-edges',
                    filter: 'brightness(1.1) contrast(1.05)'
                  }} 
                  loading="eager"
                />
              ) : (
                <div className={`absolute inset-0 flex items-center justify-center ${bgColor}`}>
                  <span className="text-5xl font-bold text-white">{initials}</span>
                </div>
              )}
            </div>

            {/* Content Section */}
            <div className="flex-1 p-6">
              <h3 className="text-lg font-bold text-white mb-1">
                {name} <span className="text-slate-400 font-normal">—</span> <span className="text-sky-400">{title}</span>
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">{blurb}</p>
              
              {/* Experience Highlights */}
              {bullets.length > 0 && (
                <div className="mt-4 space-y-1.5">
                  {bullets.map((b, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-sky-400 text-sm">•</span>
                      <span className="text-sm text-slate-400">{b}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function AdvisoryColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <div className="text-sm font-semibold text-slate-200">{title}</div>
      <ul className="mt-2 space-y-2 text-sm text-slate-300">
        {items.map((it) => (
          <li key={it} className="flex items-start gap-2"><Users2 className="mt-0.5 h-4 w-4" />{it}</li>
        ))}
      </ul>
    </div>
  );
}
