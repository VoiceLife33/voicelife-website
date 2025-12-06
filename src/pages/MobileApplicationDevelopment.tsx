import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Smartphone, TabletSmartphone, Shield, Zap, RefreshCw, Link2, Settings, Lock, Users, Clock, Target, CheckCircle2, Award, Layers, Code, Rocket, LayoutGrid, TrendingUp, Palette, ShieldCheck, Database, BarChart3, Globe, Cpu, MonitorSmartphone, Fingerprint, BatteryCharging } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import heroBackground from "@/assets/mobile-application-hero.jpg";

const MobileApplicationDevelopment = () => {
  const navigate = useNavigate();

  const sidebarServices = [
    { icon: Smartphone, title: "iOS App Development" },
    { icon: TabletSmartphone, title: "Android App Development" },
    { icon: LayoutGrid, title: "Hybrid App Development" },
    { icon: Layers, title: "Cross-platform Development" },
    { icon: Link2, title: "Business Integration" },
    { icon: Rocket, title: "Mobile Marketing" },
  ];

  const iosServices = [
    {
      icon: Zap,
      title: "Native Performance & UI",
      description: "We engineer native iOS applications using Swift and Objective-C to deliver unparalleled performance and a fluid, responsive user interface."
    },
    {
      icon: Shield,
      title: "Security & Ecosystem Integration",
      description: "We implement enterprise-grade security with Apple's robust framework including secure data encryption, biometric authentication, and iCloud integration."
    },
    {
      icon: RefreshCw,
      title: "Scalability & Maintenance",
      description: "Our architects design your app with scalability in mind, using clean, modular code that allows for future enhancements and simplifies long-term maintenance."
    },
  ];

  const androidServices = [
    {
      icon: MonitorSmartphone,
      title: "Broad Device Compatibility",
      description: "We create flexible, high-quality Android applications that perform flawlessly on a vast range of devices and screen sizes from smartphones to tablets."
    },
    {
      icon: Code,
      title: "Modern Kotlin-first Development",
      description: "Our developers prioritize Kotlin's concise syntax and null safety features to build modern, efficient, and crash-resistant apps with superior code quality."
    },
    {
      icon: Palette,
      title: "Custom UI/UX & Ecosystem",
      description: "We design custom interfaces that align with Android's Material Design guidelines while providing a unique brand identity and Google ecosystem integration."
    },
  ];

  const hybridServices = [
    {
      icon: Code,
      title: "Single Codebase Efficiency",
      description: "We use a single, shared codebase for both iOS and Android. This eliminates the need for separate teams and streamlines development and maintenance."
    },
    {
      icon: TrendingUp,
      title: "Cost-Effective & Rapid Development",
      description: "Accelerate your mobile strategy with cost-efficient hybrid solutions. Hybrid development significantly reduces both development time and cost."
    },
    {
      icon: Globe,
      title: "Multi-Platform Deployment",
      description: "Deploy your application across Apple App Store and Google Play Store simultaneously with consistent user experiences across all platforms."
    },
  ];

  const crossPlatformServices = [
    {
      icon: Zap,
      title: "Native-like Performance",
      description: "Achieve native app performance while sharing up to 90% of code across platforms with smooth animations, fast load times, and responsive interfaces."
    },
    {
      icon: Layers,
      title: "React Native & Flutter Expertise",
      description: "Our team of certified React Native and Flutter experts builds powerful, scalable, and visually compelling apps that align with your business objectives."
    },
    {
      icon: Rocket,
      title: "Accelerated Time-to-Market",
      description: "Launch your product faster than ever with our streamlined cross-platform development process, helping you capitalize on opportunities."
    },
  ];

  const integrationServices = [
    {
      icon: Link2,
      title: "Seamless API Integration",
      description: "Connect your mobile applications with existing business systems through robust API integration for unified business operations."
    },
    {
      icon: Database,
      title: "Data Synchronization & Security",
      description: "Maintain data consistency across all business platforms with secure synchronization protocols ensuring data integrity and real-time updates."
    },
    {
      icon: Cpu,
      title: "Legacy System Connectivity",
      description: "We specialize in connecting modern mobile apps to your existing infrastructure including mainframe systems and legacy databases."
    },
  ];

  const marketingServices = [
    {
      icon: TrendingUp,
      title: "App Store Optimization (ASO)",
      description: "Maximize your app's visibility with comprehensive ASO strategies that improve keyword rankings and increase download rates."
    },
    {
      icon: Users,
      title: "User Acquisition & Engagement",
      description: "Drive sustainable app growth through targeted user acquisition campaigns and engagement strategies that convert downloads into loyal users."
    },
    {
      icon: BarChart3,
      title: "Analytics & Performance Tracking",
      description: "Optimize app performance through comprehensive analytics using Firebase and Google Analytics for deep insights into user behavior."
    },
  ];

  const whyChooseFeatures = [
    {
      icon: Target,
      title: "Disciplined Approach",
      description: "Your project gets a clear roadmap from day one. You'll know exactly what's happening, when it's happening, and why."
    },
    {
      icon: CheckCircle2,
      title: "Exact Match Solutions",
      description: "What works for your competitor might not work for you. We study your business before proposing any solutions."
    },
    {
      icon: Users,
      title: "Affordable For Any Business",
      description: "We understand budgets are tight when you're building something great. Our flexible approach works with your financial reality."
    },
    {
      icon: Clock,
      title: "On-Time Delivery",
      description: "When we agree on a delivery date, that's exactly when you'll get your project. No last-minute surprises or delays."
    },
  ];

  return (
    <>
      <Helmet>
        <title>Mobile Application Development Services | Ambient Energy AI</title>
        <meta name="description" content="Native and cross-platform mobile apps that connect with your audience. iOS, Android, React Native, and Flutter development services." />
      </Helmet>

      <div className="min-h-screen bg-white text-gray-900">
        <Header />

        {/* Hero Section - Dark Teal Blue */}
        <section className="relative min-h-[70vh] lg:min-h-[80vh] flex items-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img 
              src={heroBackground} 
              alt="Mobile Application Development" 
              className="w-full h-full object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
          </div>

          <div className="container mx-auto px-4 relative z-10 py-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6">
                <span className="text-muted-foreground font-light">Mobile</span>
                <br />
                <span className="text-primary">Application Development</span> Services
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl">
                Native and cross-platform mobile apps that connect with your audience.
              </p>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground group px-8 py-6 text-base"
                onClick={() => navigate("/contact")}
              >
                Consult Our Experts
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Trusted By Section */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-lg font-semibold text-gray-700 mb-8">
              Trusted by Global Leaders for <span className="text-amber-500">Over Two Decades</span>
            </h2>
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
              <img src="/logos/google-cloud.svg" alt="Google Cloud" className="h-10 opacity-60 hover:opacity-100 transition-opacity" />
              <img src="/logos/nvidia.svg" alt="NVIDIA" className="h-10 opacity-60 hover:opacity-100 transition-opacity" />
              <img src="/logos/starlink.svg" alt="Starlink" className="h-10 opacity-60 hover:opacity-100 transition-opacity" />
              <img src="/logos/google-cloud.svg" alt="Apple" className="h-10 opacity-60 hover:opacity-100 transition-opacity" />
              <img src="/logos/nvidia.svg" alt="Google" className="h-10 opacity-60 hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </section>

        {/* Our Services Overview */}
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
                  Our Mobile Application <br /><span className="text-amber-500">Development Services</span>
                </h2>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-gray-600 text-lg leading-relaxed">
                  Our mobile application development services include native iOS and Android development using Swift, Kotlin, and platform-specific UI frameworks. Deep integration with device features like cameras, GPS, biometrics, and push notifications creates truly native experiences users love. Your app becomes an extension of their daily life.
                </p>
              </motion.div>
            </div>

            {/* Two Column Layout - Sidebar + Cards */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Sidebar */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
                  <div className="space-y-1">
                    {sidebarServices.map((service, index) => (
                      <button
                        key={service.title}
                        onClick={() => navigate("/contact")}
                        className="w-full flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors text-left group"
                      >
                        <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
                          <service.icon className="w-5 h-5 text-amber-600" />
                        </div>
                        <span className="text-gray-700 font-medium group-hover:text-amber-600 transition-colors text-sm">{service.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right - Service Cards */}
              <div className="lg:col-span-2">
                <h3 className="text-2xl font-bold text-gray-900 mb-8">iOS App Development Services</h3>
                <div className="grid sm:grid-cols-3 gap-6">
                  {iosServices.map((service, index) => (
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
                      <h4 className="font-bold text-gray-900 mb-3 text-sm">{service.title}</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">{service.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Android App Development Services */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Android App Development <span className="text-amber-500">Services</span>
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {androidServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-[#f5f7fa] rounded-xl p-6 hover:shadow-lg transition-all duration-300 border border-gray-100"
                >
                  <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-amber-600" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-3">{service.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Hybrid App Development Services */}
        <section className="py-20 bg-[#f5f7fa]">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Hybrid App Development <span className="text-amber-500">Services</span>
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {hybridServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 hover:shadow-lg transition-all duration-300 border border-gray-100"
                >
                  <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-amber-600" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-3">{service.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Cross-platform Development Services */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Cross-platform App Development <span className="text-amber-500">Services</span>
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {crossPlatformServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-[#f5f7fa] rounded-xl p-6 hover:shadow-lg transition-all duration-300 border border-gray-100"
                >
                  <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-amber-600" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-3">{service.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Business Integration Services */}
        <section className="py-20 bg-[#f5f7fa]">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Business Integration <span className="text-amber-500">Services</span>
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {integrationServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 hover:shadow-lg transition-all duration-300 border border-gray-100"
                >
                  <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-amber-600" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-3">{service.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Mobile Marketing Services */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Mobile Marketing <span className="text-amber-500">Services</span>
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {marketingServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-[#f5f7fa] rounded-xl p-6 hover:shadow-lg transition-all duration-300 border border-gray-100"
                >
                  <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-amber-600" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-3">{service.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Transform Ideas Section */}
        <section className="py-20 bg-[#f5f7fa]">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-900">
                  Transform Ideas into <span className="text-amber-500">Scalable Digital Solutions</span>
                </h2>
                <p className="text-gray-600 text-lg mb-6">
                  We turn business visions into high-performance mobile apps using next-gen technologies. From intuitive consumer apps to enterprise-grade systems, our mobile application development services ensure speed, security, and scalability.
                </p>
                <p className="text-gray-600 mb-6">
                  Whether you need native, hybrid, or cross-platform solutions, we combine innovation with reliability. We specialize in building solutions that scale with your business.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">Tailored development strategies aligned with your industry-specific needs</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">Continuous performance monitoring and optimization for long-term value</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">Dedicated post-launch support to keep your applications secure and updated</span>
                  </li>
                </ul>
                <Button
                  size="lg"
                  className="bg-amber-500 hover:bg-amber-600 text-white group px-8 py-6 text-base"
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
                <div className="bg-gradient-to-br from-[#0a2540] to-[#0d3a5c] rounded-2xl p-8 text-white">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center p-4">
                      <div className="text-4xl font-bold text-amber-400 mb-2">500+</div>
                      <div className="text-sm text-white/80">Apps Delivered</div>
                    </div>
                    <div className="text-center p-4">
                      <div className="text-4xl font-bold text-amber-400 mb-2">35%</div>
                      <div className="text-sm text-white/80">Efficiency Boost</div>
                    </div>
                    <div className="text-center p-4">
                      <div className="text-4xl font-bold text-amber-400 mb-2">4.8★</div>
                      <div className="text-sm text-white/80">App Store Rating</div>
                    </div>
                    <div className="text-center p-4">
                      <div className="text-4xl font-bold text-amber-400 mb-2">24/7</div>
                      <div className="text-sm text-white/80">Enterprise Support</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Your Success Partner Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-br from-amber-100 to-amber-50 rounded-2xl p-8"
              >
                <div className="flex items-center gap-4 mb-6">
                  <Award className="w-12 h-12 text-amber-600" />
                  <div>
                    <h4 className="font-bold text-gray-900">ISO Certified</h4>
                    <p className="text-sm text-gray-600">Quality Excellence</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4">
                  <div className="bg-white rounded-lg px-4 py-2 shadow-sm">
                    <span className="text-sm font-medium text-gray-700">ISO 9001</span>
                  </div>
                  <div className="bg-white rounded-lg px-4 py-2 shadow-sm">
                    <span className="text-sm font-medium text-gray-700">ISO 27001</span>
                  </div>
                  <div className="bg-white rounded-lg px-4 py-2 shadow-sm">
                    <span className="text-sm font-medium text-gray-700">CMMI Level 3</span>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-900">
                  Your Success Partner, <span className="text-amber-500">Not Just Your Vendor</span>
                </h2>
                <p className="text-gray-600 text-lg mb-6">
                  Quality you can trust. Results you can measure. Partnership you can count on. That's what happens when ISO-certified excellence meets genuine care for your success.
                </p>
                <p className="text-gray-600 mb-8">
                  We know you need solutions that actually work for your business. That's why we focus on practical results that make a real difference in your daily operations and long-term success.
                </p>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-amber-500 text-amber-600 hover:bg-amber-50 group px-8 py-6 text-base"
                  onClick={() => navigate("/contact")}
                >
                  Contact Us
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-[#f5f7fa]">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {whyChooseFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="text-center p-6 bg-white rounded-xl shadow-sm"
                >
                  <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-amber-600" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">{feature.title}</h4>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-[#0a2540] via-[#0d3a5c] to-[#0a2540]">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">
                Your Next Million-Dollar Idea Needs <span className="text-amber-400">Million-Dollar Execution</span>
              </h2>
              <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
                Let's discuss your mobile app project and build solutions that connect with your audience.
              </p>
              <Button
                size="lg"
                className="bg-amber-500 hover:bg-amber-600 text-white group px-8 py-6 text-base font-semibold"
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

export default MobileApplicationDevelopment;
