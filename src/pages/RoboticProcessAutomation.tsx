import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Clock, Wrench, Shield, Radio, Thermometer, Activity, Target, Battery, Wifi, AlertTriangle, Factory, Warehouse, Plane, Bot } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import rpaHeroBackground from "@/assets/rpa-hero-background.jpg";

const RoboticProcessAutomation = () => {
  const navigate = useNavigate();

  const sidebarServices = [
    { icon: Zap, title: "Wireless Charging Technology" },
    { icon: Activity, title: "Fleet Productivity Solutions" },
    { icon: AlertTriangle, title: "Challenges & Considerations" },
    { icon: Radio, title: "Advanced Charging Concepts" },
    { icon: Factory, title: "Industry Applications" },
  ];

  const technologyServices = [
    { 
      icon: Zap, 
      title: "Inductive Charging", 
      description: "The most common method. Requires the robot to be in close proximity (often millimeters) to the charging pad for high efficiency. Ideal for defined charging stations." 
    },
    { 
      icon: Radio, 
      title: "Resonant Inductive Charging", 
      description: "Uses matched frequencies to extend the distance between coils (up to several centimeters) and offers greater positional tolerance (misalignment flexibility). Crucial for large, fast-moving robots." 
    },
    { 
      icon: Wifi, 
      title: "Electromagnetic Induction", 
      description: "Wireless power transfer relies on electromagnetic induction between two coils—a stationary transmitter coil and a receiver coil embedded in the robot, eliminating manual plug-in connectors." 
    },
  ];

  const productivityAdvantages = [
    { 
      icon: Clock, 
      title: "Increased Uptime", 
      description: "Robots use 'opportunity charging' during natural breaks (e.g., waiting for a lift, loading) for near-continuous operation." 
    },
    { 
      icon: Wrench, 
      title: "Reduced Wear & Tear", 
      description: "Eliminates mechanical stress and failure points associated with physical connectors, prolonging component lifespan." 
    },
    { 
      icon: Shield, 
      title: "Enhanced Safety", 
      description: "Removes tripping and electrical hazards from exposed cables, especially in wet or dirty industrial environments." 
    },
    { 
      icon: Battery, 
      title: "High Efficiency", 
      description: "Systems are typically 90-95% efficient and can deliver high power (up to 300W or more) to various battery chemistries." 
    },
  ];

  const challengeServices = [
    { 
      icon: Target, 
      title: "Alignment Tolerance", 
      description: "Inductive systems require precise alignment; resonant systems improve this but still have a sweet spot for peak efficiency." 
    },
    { 
      icon: Activity, 
      title: "Efficiency Over Distance", 
      description: "Power transfer efficiency drops rapidly as the distance (air gap) between the coils increases." 
    },
    { 
      icon: Thermometer, 
      title: "Heat Management", 
      description: "High-power transfer generates heat, requiring active cooling on the transmitter or receiver to prevent damage and maintain efficiency." 
    },
    { 
      icon: Radio, 
      title: "EMI/Noise", 
      description: "Wireless systems must be carefully designed to minimize Electromagnetic Interference that could affect other sensors or electronics." 
    },
  ];

  const industryServices = [
    { 
      icon: Warehouse, 
      title: "Warehouse & Logistics", 
      description: "AGVs and AMRs benefit from opportunity charging at loading docks and pick stations, enabling 24/7 operations without battery swap stations." 
    },
    { 
      icon: Factory, 
      title: "Manufacturing", 
      description: "Mobile robots on production lines can charge during assembly waits, maintaining continuous workflow and reducing downtime." 
    },
    { 
      icon: Plane, 
      title: "Drone Operations", 
      description: "Autonomous drones can land on charging pads between missions, enabling extended surveillance and delivery operations." 
    },
    { 
      icon: Bot, 
      title: "Service Robotics", 
      description: "Cleaning robots, security bots, and delivery robots maintain constant availability through distributed charging infrastructure." 
    },
  ];

  return (
    <>
      <Helmet>
        <title>Wireless Charging for Robots | Autonomous Fleet Power Solutions | Ambient Energy AI</title>
        <meta name="description" content="Wireless power transfer technology enables robots like AGVs and drones to charge without physical connectors, maximizing uptime and eliminating maintenance from wear and tear." />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <Header />

        {/* Hero Section - Dark Theme with Hero Image */}
        <section className="relative min-h-[70vh] lg:min-h-[80vh] flex items-center overflow-hidden">
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${rpaHeroBackground})` }}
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
              <h1 className="text-4xl sm:text-5xl lg:text-7xl mb-6">
                <span className="text-gray-300 font-light">Wireless Charging:</span>
                <br />
                <span className="text-white font-bold">The Engine of </span>
                <span className="text-cyan-400 font-bold">Autonomous Robot Fleets</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-400 mb-8 max-w-2xl">
                Wireless power transfer (WPT) technology enables robots to charge without physical connectors, maximizing operational uptime and enhancing safety in industrial settings.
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
          </div>
        </section>

        {/* Trusted By Section */}
        <section className="py-16 border-y border-primary/10 bg-card/30">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-lg font-semibold text-muted-foreground mb-8">
              Trusted by Global Leaders for <span className="text-amber-500">Wireless Power Solutions</span>
            </h2>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
              <img src="/logos/google-cloud.svg" alt="Google Cloud" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
              <img src="/logos/nvidia.svg" alt="NVIDIA" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
              <img src="/logos/starlink.svg" alt="Starlink" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </section>

        {/* How the Technology Works Section - Light Theme */}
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
                  How the <br /><span className="text-amber-500">Technology Works</span>
                </h2>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-gray-600 text-lg leading-relaxed">
                  Wireless power transfer typically relies on electromagnetic induction between two coils—a stationary transmitter coil and a receiver coil embedded in the robot. This transfer of energy across a small air gap eliminates the need for manual plug-in or pogo-pin connectors.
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
                <h3 className="text-2xl font-bold text-gray-900 mb-8">Wireless Charging Methods</h3>
                <div className="grid sm:grid-cols-3 gap-6">
                  {technologyServices.map((service, index) => (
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

        {/* Impact on Robot Fleet Productivity Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Impact on Robot <span className="text-amber-500">Fleet Productivity</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                The shift to autonomous charging systems fundamentally changes robot workflow and efficiency, addressing critical pain points of traditional methods.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {productivityAdvantages.map((service, index) => (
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

        {/* Key Challenges Section */}
        <section className="py-20 bg-[#f5f7fa]">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Key Challenges & <span className="text-amber-500">Considerations</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                While the benefits are significant, specific technical and operational challenges must be managed for optimal deployment.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {challengeServices.map((service, index) => (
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

        {/* Industry Applications Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Industry <span className="text-amber-500">Applications</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Wireless charging for robots enables new operational models across industries, from warehouses to manufacturing to autonomous drone fleets.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {industryServices.map((service, index) => (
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

        {/* Opportunity Charging Section */}
        <section className="py-20 bg-[#0a1929]">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                  Opportunity Charging: <br /><span className="text-amber-400">The Future of Robot Operations</span>
                </h2>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  This shift simplifies operations by allowing <strong className="text-white">opportunity charging</strong>—brief, frequent charges during operational breaks. Robots can top up during natural pauses like waiting for lifts, loading operations, or queue times.
                </p>
                <ul className="space-y-4 text-gray-300">
                  <li className="flex items-start gap-3">
                    <Zap className="w-6 h-6 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Near-continuous operation without dedicated charging downtime</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Battery className="w-6 h-6 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Smaller batteries possible due to frequent top-ups</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="w-6 h-6 text-amber-400 mt-1 flex-shrink-0" />
                    <span>Eliminates battery swap stations and manual intervention</span>
                  </li>
                </ul>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="aspect-video bg-gradient-to-br from-cyan-500/20 to-amber-500/20 rounded-2xl flex items-center justify-center border border-cyan-500/30">
                  <div className="text-center">
                    <Zap className="w-20 h-20 text-cyan-400 mx-auto mb-4" />
                    <p className="text-white text-xl font-semibold">90-95% Charging Efficiency</p>
                    <p className="text-gray-400">Up to 300W+ power delivery</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-b from-[#0a1929] to-[#0d2847]">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Ready to Power Your <span className="text-amber-400">Autonomous Fleet?</span>
              </h2>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
                Learn how our wireless power transfer solutions can maximize uptime and eliminate maintenance costs for your robot fleet.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button
                  size="lg"
                  className="bg-amber-500 hover:bg-amber-600 text-black font-semibold group px-8"
                  onClick={() => navigate("/contact")}
                >
                  Schedule a Consultation
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 font-semibold px-8"
                  onClick={() => navigate("/technology")}
                >
                  Explore Our Technology
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default RoboticProcessAutomation;
