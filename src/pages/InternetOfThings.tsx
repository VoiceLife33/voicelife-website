import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Radio, Sun, Thermometer, Zap, Wrench, Maximize2, Leaf, Eye, AlertTriangle, Battery, Clock, Cpu, Wifi, Package, Activity, Building2, Sprout, CheckCircle, XCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import iotHeroBackground from "@/assets/iot-hero-background.jpg";

const InternetOfThings = () => {
  const navigate = useNavigate();

  const sidebarServices = [
    { icon: Zap, title: "Ambient Power Sources" },
    { icon: Battery, title: "Battery-Free Deployment" },
    { icon: Package, title: "Application Categories" },
    { icon: Cpu, title: "Ambient Power Ecosystem" },
  ];

  const powerSources = [
    { 
      icon: Radio, 
      title: "Radio Frequency (RF)", 
      description: "Capturing ambient electromagnetic waves from Wi-Fi, cellular, or Bluetooth signals. This is desirable due to the ubiquity of these signals." 
    },
    { 
      icon: Sun, 
      title: "Photovoltaic/Light", 
      description: "Converting indoor artificial light or outdoor solar energy into power using specialized, high-efficiency solar cells." 
    },
    { 
      icon: Thermometer, 
      title: "Thermal", 
      description: "Harnessing energy from small temperature differences (thermal gradients) between the device and its surrounding air or object (e.g., pipes, machinery)." 
    },
    { 
      icon: Zap, 
      title: "Kinetic/Vibration", 
      description: "Converting mechanical motion or vibration from industrial machinery, human movement, or sound into electrical energy using piezoelectric materials." 
    },
  ];

  const advantages = [
    { 
      icon: Wrench, 
      title: "Maintenance & Labor", 
      description: "Completely eliminates the high cost and labor required for battery replacement or recharging over the device's lifespan." 
    },
    { 
      icon: Maximize2, 
      title: "Scalability & Form Factor", 
      description: "Allows for ultra-small, thin, and inexpensive form factors (like smart tags) that can be embedded or used on non-flat surfaces." 
    },
    { 
      icon: Leaf, 
      title: "Environmental Impact", 
      description: "Significantly reduces e-waste by removing billions of toxic, disposable batteries from the environment." 
    },
    { 
      icon: Eye, 
      title: "Continuous Visibility", 
      description: "Enables continuous, real-time monitoring and data collection, unlike traditional methods that rely on intermittent manual scans." 
    },
  ];

  const challenges = [
    { 
      icon: Battery, 
      title: "Low Energy Yield", 
      description: "Ambient sources often provide only microwatts, limiting the device's processing power and data transmission rate." 
    },
    { 
      icon: Clock, 
      title: "Intermittent Operation", 
      description: "Energy sources are unpredictable (e.g., light goes out), requiring devices to use capacitors for energy buffering and operate in brief bursts." 
    },
    { 
      icon: Cpu, 
      title: "Hardware Complexity", 
      description: "Requires specialized Power Management Integrated Circuits (PMICs) and larger antennas to efficiently track, harvest, and convert the various energy streams." 
    },
    { 
      icon: Wifi, 
      title: "Transmission Range", 
      description: "RF harvesting is often limited by regulatory power limits and low energy density, requiring specialized network infrastructure (bridges/gateways)." 
    },
  ];

  const applicationCategories = [
    { 
      icon: Package, 
      title: "Inventory Intelligence", 
      description: "Real-time, scan-free monitoring of every item's location and movement within a facility or supply chain." 
    },
    { 
      icon: Activity, 
      title: "Condition Monitoring", 
      description: "Sensing of temperature, humidity, and handling conditions, critical for cold chain compliance and food safety." 
    },
    { 
      icon: Building2, 
      title: "Smart Cities & Buildings", 
      description: "Self-powered sensors optimize energy usage in public lighting and smart buildings for efficiency and cost reduction." 
    },
    { 
      icon: Sprout, 
      title: "Environmental & Agriculture", 
      description: "Monitoring soil health, crop conditions, and environmental factors in remote agricultural settings without battery concerns." 
    },
  ];

  const ecosystemTopics = [
    { 
      icon: Cpu, 
      title: "The role of PMICs in harvesting", 
      description: "Learn about the specialized chips (PMICs) that manage the intermittent and low-power energy harvested from the environment." 
    },
    { 
      icon: Wifi, 
      title: "Ambient IoT industry standards", 
      description: "Explore the different energy harvesting standards (Wi-Fi, Bluetooth, 5G) being developed by industry groups like the Ambient IoT Alliance." 
    },
    { 
      icon: Radio, 
      title: "Ambient backscatter communication", 
      description: "Investigate technologies like ambient backscatter, where devices communicate by reflecting existing radio signals, using minimal power." 
    },
  ];

  return (
    <>
      <Helmet>
        <title>Ambient IoT | Battery-Free IoT Solutions | Ambient Energy AI</title>
        <meta name="description" content="Ambient IoT devices use energy harvesting to capture power from the environment—light, heat, or radio waves—allowing them to operate completely without batteries." />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <Header />

        {/* Hero Section - Dark Theme with Hero Image */}
        <section className="relative min-h-[70vh] lg:min-h-[80vh] flex items-center overflow-hidden">
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${iotHeroBackground})` }}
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
                <span className="text-gray-300 font-light">Ambient power:</span>
                <br />
                <span className="text-white font-bold">The foundation of </span>
                <span className="text-cyan-400 font-bold">battery-free IoT</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-400 mb-8 max-w-2xl">
                Ambient IoT (Internet of Things) devices use <strong className="text-white">energy harvesting</strong> to capture small amounts of power from the surrounding environment—such as light, heat, or radio waves—allowing them to operate completely without batteries.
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
              Trusted by Global Leaders for <span className="text-amber-500">Ambient IoT Solutions</span>
            </h2>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
              <img src="/logos/google-cloud.svg" alt="Google Cloud" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
              <img src="/logos/nvidia.svg" alt="NVIDIA" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
              <img src="/logos/starlink.svg" alt="Starlink" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </section>

        {/* Power Sources Section - Dark Theme */}
        <section className="py-20 bg-[#0a1929]">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
                  Power sources for <br /><span className="text-amber-400">self-sustaining devices</span>
                </h2>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-gray-300 text-lg leading-relaxed">
                  Ambient IoT devices are engineered to be highly power-efficient, drawing microwatts of power from various, often intermittent, sources. The choice of harvesting method depends on the environment and the application.
                </p>
              </motion.div>
            </div>

            {/* Two Column Layout - Sidebar + Cards */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Sidebar - Service List */}
              <div className="lg:col-span-1">
                <div className="bg-[#0d2847] rounded-2xl border border-cyan-500/20 p-6">
                  <div className="space-y-1">
                    {sidebarServices.map((service, index) => (
                      <button
                        key={service.title}
                        className="w-full flex items-center gap-4 p-4 rounded-lg hover:bg-cyan-500/10 transition-colors text-left group"
                      >
                        <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                          <service.icon className="w-5 h-5 text-amber-400" />
                        </div>
                        <span className="text-gray-300 font-medium group-hover:text-amber-400 transition-colors">{service.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right - Power Source Cards */}
              <div className="lg:col-span-2">
                <div className="grid sm:grid-cols-2 gap-6">
                  {powerSources.map((source, index) => (
                    <motion.div
                      key={source.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="bg-[#0d2847] rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-3 h-3 rounded-full bg-amber-400 mt-2 flex-shrink-0" />
                        <div>
                          <h4 className="font-bold text-white mb-2">{source.title}</h4>
                          <p className="text-sm text-gray-400 leading-relaxed">{source.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trade-offs Section */}
        <section className="py-20 bg-[#0d2137]">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Trade-offs of <span className="text-amber-400">battery-free deployment</span>
              </h2>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Advantages Column */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-[#0a1929] rounded-2xl p-8 border border-cyan-500/20"
              >
                <div className="flex items-center gap-3 mb-6">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <h3 className="text-xl font-bold text-white">Advantages (Why Adopt)</h3>
                </div>
                <p className="text-gray-400 mb-6">
                  By eliminating the battery, Ambient IoT opens up significant opportunities for global-scale, low-cost automation.
                </p>
                <div className="space-y-6">
                  {advantages.map((item, index) => (
                    <div key={item.title} className="flex gap-4">
                      <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                        <p className="text-sm text-gray-400">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Challenges Column */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-[#0a1929] rounded-2xl p-8 border border-cyan-500/20"
              >
                <div className="flex items-center gap-3 mb-6">
                  <AlertTriangle className="w-6 h-6 text-amber-400" />
                  <h3 className="text-xl font-bold text-white">Challenges (Technical Hurdles)</h3>
                </div>
                <p className="text-gray-400 mb-6">
                  The trade-off for autonomy and sustainability is the reliance on small, often unpredictable energy sources, posing unique design challenges.
                </p>
                <div className="space-y-6">
                  {challenges.map((item, index) => (
                    <div key={item.title} className="flex gap-4">
                      <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-amber-400" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                        <p className="text-sm text-gray-400">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Key Application Categories */}
        <section className="py-20 bg-[#0a1929]">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Key application <span className="text-amber-400">categories</span>
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {applicationCategories.map((category, index) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-[#0d2847] rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-lg bg-amber-500/20 flex items-center justify-center mb-4">
                    <category.icon className="w-7 h-7 text-amber-400" />
                  </div>
                  <h4 className="font-bold text-white mb-3">{category.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{category.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Deep Dive Section */}
        <section className="py-20 bg-[#0d2137]">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Deep dive into the <span className="text-amber-400">ambient power ecosystem</span>
              </h2>
            </div>
            <div className="grid sm:grid-cols-3 gap-6">
              {ecosystemTopics.map((topic, index) => (
                <motion.div
                  key={topic.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-[#0a1929] rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 group cursor-pointer"
                >
                  <h4 className="font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">{topic.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed mb-4">{topic.description}</p>
                  <div className="flex items-center text-cyan-400 text-sm font-medium">
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              ))}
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
                Ready to deploy <span className="text-amber-400">battery-free IoT?</span>
              </h2>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
                This breakthrough technology solves the massive maintenance, cost, and environmental waste problems associated with replacing billions of batteries in traditional IoT deployments.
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

export default InternetOfThings;
