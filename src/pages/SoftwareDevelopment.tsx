import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Globe, Smartphone, Cloud, Database, Cpu, Layers, Cog, Zap, Shield, Bot, BrainCircuit, BarChart3, Workflow, Settings, RefreshCw, CheckCircle2, Sparkles, Server, Users, Clock, Target, Award, Headphones, PenTool, TestTube, Lock, Rocket, FileCode, LayoutGrid, Monitor, TabletSmartphone, Upload, Link2, FileSearch, ShieldCheck, Wrench, Palette, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import heroBackground from "@/assets/software-development-hero.jpg";

const SoftwareDevelopment = () => {
  const navigate = useNavigate();

  const sidebarServices = [
    { icon: Code, title: "Custom Software Development" },
    { icon: Layers, title: "Enterprise Software Development" },
    { icon: Globe, title: "Web Application Development" },
    { icon: Smartphone, title: "Mobile Application Development" },
    { icon: Cloud, title: "Cloud Application" },
    { icon: RefreshCw, title: "Legacy Modernization" },
    { icon: Link2, title: "Software Integration" },
    { icon: ShieldCheck, title: "Quality Assurance" },
    { icon: Wrench, title: "Software Support & Maintenance" },
  ];

  const customSoftwareServices = [
    {
      icon: FileCode,
      title: "Custom Application Development",
      description: "Transform your unique business vision into a powerful software reality. We craft tailored applications that fit your exact requirements, streamline operations, and drive growth."
    },
    {
      icon: Globe,
      title: "Web Application Development",
      description: "Build web applications that work flawlessly across all devices and browsers. From simple tools to complex enterprise platforms, we create responsive, scalable solutions."
    },
    {
      icon: Layers,
      title: "Enterprise Software Development",
      description: "Scale your enterprise with robust software solutions designed for complex business environments. We build secure, integrated systems that connect departments and streamline processes."
    },
    {
      icon: BrainCircuit,
      title: "Applied AI Solutions",
      description: "Harness artificial intelligence to automate tasks, predict trends, and unlock insights hidden in your data. Our AI solutions integrate seamlessly with your existing systems."
    },
    {
      icon: Cloud,
      title: "SaaS Development",
      description: "Create subscription-based software that customers love and investors value. We build scalable SaaS platforms with seamless user experiences and robust billing systems."
    },
  ];

  const enterpriseServices = [
    {
      icon: Link2,
      title: "Enterprise Application Integration",
      description: "Connect your disparate systems into a unified, efficient ecosystem. Our integration solutions eliminate data silos and reduce manual processes."
    },
    {
      icon: Layers,
      title: "Custom Enterprise Application",
      description: "Build enterprise-grade applications that handle your unique business complexity. From CRM systems to supply chain management solutions."
    },
    {
      icon: Smartphone,
      title: "Enterprise Mobility Solutions",
      description: "Empower your workforce with secure mobile access to critical business applications. Ensure productivity anywhere, anytime."
    },
    {
      icon: Cloud,
      title: "Enterprise Cloud Solutions",
      description: "Migrate and optimize your enterprise applications for cloud environments. Design cloud-native solutions that reduce costs and improve scalability."
    },
  ];

  const webServices = [
    {
      icon: Globe,
      title: "Custom Web Application",
      description: "Create web applications that perfectly match your business processes and user expectations. From concept to deployment."
    },
    {
      icon: RefreshCw,
      title: "Web Application Modernization",
      description: "Transform outdated web applications into modern, efficient platforms. Upgrade legacy systems with contemporary technologies."
    },
    {
      icon: Palette,
      title: "Web Design Services",
      description: "Design web interfaces that captivate users and drive conversions. Combine aesthetic appeal with usability principles."
    },
    {
      icon: Wrench,
      title: "Web Application Support",
      description: "Keep your web applications running smoothly with comprehensive support and maintenance services. Proactive monitoring and rapid issue resolution."
    },
  ];

  const mobileServices = [
    {
      icon: Smartphone,
      title: "iOS App Development",
      description: "Create stunning iOS applications that leverage Apple's ecosystem advantages. Native apps that deliver seamless performance."
    },
    {
      icon: TabletSmartphone,
      title: "Android Development",
      description: "Reach the world's largest mobile audience with powerful Android applications. Native apps that work flawlessly across diverse devices."
    },
    {
      icon: LayoutGrid,
      title: "Cross-Platform Development",
      description: "Build once, deploy everywhere with our cross-platform development approach. Native-like performance on both iOS and Android."
    },
    {
      icon: Rocket,
      title: "Mobile Marketing",
      description: "Maximize your mobile app's visibility and user acquisition through strategic marketing campaigns and app store optimization."
    },
  ];

  const cloudServices = [
    {
      icon: Cloud,
      title: "Cloud Native Development",
      description: "Build applications designed specifically for cloud environments from the ground up. Automatic scaling and fault tolerance."
    },
    {
      icon: Server,
      title: "Serverless Deployment",
      description: "Eliminate server management overhead with serverless architecture. Applications that automatically scale from zero to thousands of users."
    },
    {
      icon: Upload,
      title: "Cloud Migration",
      description: "Seamlessly transition your existing applications to cloud environments with minimal disruption and improved performance."
    },
    {
      icon: Link2,
      title: "Cloud Integration",
      description: "Connect your cloud and on-premises systems into a cohesive, efficient hybrid environment with seamless data flow."
    },
  ];

  const legacyServices = [
    {
      icon: RefreshCw,
      title: "Application Modernization",
      description: "Transform outdated applications into modern, efficient systems without losing critical functionality."
    },
    {
      icon: Cloud,
      title: "Cloud Modernization",
      description: "Optimize your applications for cloud environments to unlock scalability, reduce costs, and improve reliability."
    },
    {
      icon: Palette,
      title: "UI/UX Modernization",
      description: "Refresh outdated user interfaces with modern, intuitive designs that improve user satisfaction and productivity."
    },
  ];

  const integrationServices = [
    {
      icon: Database,
      title: "Data Integration",
      description: "Unify data from multiple sources into coherent, actionable insights. Eliminate silos and ensure data quality."
    },
    {
      icon: Link2,
      title: "Application Integration",
      description: "Connect disparate applications into seamless workflows that eliminate manual data entry and reduce errors."
    },
    {
      icon: Code,
      title: "API Integration",
      description: "Leverage third-party services and create seamless connections between applications through robust API integrations."
    },
    {
      icon: Cloud,
      title: "Cloud Integration",
      description: "Bridge the gap between cloud and on-premises systems with secure, reliable integration solutions."
    },
  ];

  const qaServices = [
    {
      icon: FileSearch,
      title: "Manual Testing",
      description: "Ensure flawless user experiences through comprehensive manual testing processes. Skilled QA professionals simulate real user interactions."
    },
    {
      icon: TestTube,
      title: "Automated Testing",
      description: "Accelerate your development cycle with comprehensive automated testing frameworks. Catch issues early and ensure consistent quality."
    },
    {
      icon: Zap,
      title: "Performance Testing",
      description: "Optimize your application's speed, scalability, and reliability under various load conditions."
    },
    {
      icon: Lock,
      title: "Security Testing",
      description: "Protect your software and users through comprehensive security testing and vulnerability assessments."
    },
  ];

  const supportServices = [
    {
      icon: Cloud,
      title: "Migrate to Cloud-native",
      description: "Transform your existing applications to leverage cloud-native advantages like auto-scaling and reduced operational costs."
    },
    {
      icon: RefreshCw,
      title: "Modernize",
      description: "Update legacy systems with modern technologies, improved user interfaces, and enhanced security measures."
    },
    {
      icon: Code,
      title: "Refactor",
      description: "Improve code quality, performance, and maintainability without changing external functionality."
    },
    {
      icon: Wrench,
      title: "Sustain",
      description: "Maintain optimal performance and security through ongoing support services. Proactive monitoring and regular updates."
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

  const clientLogos = [
    "Google Cloud", "NVIDIA", "Starlink", "Microsoft", "AWS", "Oracle", "IBM", "Salesforce"
  ];

  return (
    <>
      <Helmet>
        <title>Software Development Services | Ambient Energy AI</title>
        <meta name="description" content="Full-cycle software development from concept to deployment and ongoing support. Custom applications, enterprise systems, web and mobile development." />
      </Helmet>

      <div className="min-h-screen bg-white text-gray-900">
        <Header />

        {/* Hero Section - Dark Teal Blue */}
        <section className="relative min-h-[70vh] lg:min-h-[80vh] flex items-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img 
              src={heroBackground} 
              alt="Software Development" 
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
                <span className="text-muted-foreground font-light">Software</span>
                <br />
                <span className="text-primary">Development</span> Services
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl">
                Full-cycle software development from concept to deployment and ongoing support.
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
              <img src="/logos/google-cloud.svg" alt="Microsoft" className="h-10 opacity-60 hover:opacity-100 transition-opacity" />
              <img src="/logos/nvidia.svg" alt="AWS" className="h-10 opacity-60 hover:opacity-100 transition-opacity" />
              <img src="/logos/starlink.svg" alt="Oracle" className="h-10 opacity-60 hover:opacity-100 transition-opacity" />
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
                  Our Software <br /><span className="text-amber-500">Development Services</span>
                </h2>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-gray-600 text-lg leading-relaxed">
                  Our enterprise software development services deliver enterprise-grade applications built with robust frameworks like .NET, Java Spring, and Python Django. Clean code architecture, comprehensive testing suites, and scalable database design ensure your software performs flawlessly under any load condition. Your users deserve reliability. We deliver it consistently.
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
                <h3 className="text-2xl font-bold text-gray-900 mb-8">Custom Software Development Services</h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {customSoftwareServices.map((service, index) => (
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

        {/* Enterprise Services */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Enterprise Software <span className="text-amber-500">Development Services</span>
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {enterpriseServices.map((service, index) => (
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

        {/* Web Application Services */}
        <section className="py-20 bg-[#f5f7fa]">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Web Application <span className="text-amber-500">Development Services</span>
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {webServices.map((service, index) => (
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

        {/* Mobile Application Services */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Mobile Application <span className="text-amber-500">Development Services</span>
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {mobileServices.map((service, index) => (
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

        {/* Cloud Application Services */}
        <section className="py-20 bg-[#f5f7fa]">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Cloud Application <span className="text-amber-500">Services</span>
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {cloudServices.map((service, index) => (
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

        {/* Legacy Modernization */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Legacy Modernization <span className="text-amber-500">Services</span>
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {legacyServices.map((service, index) => (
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

        {/* Software Integration Services */}
        <section className="py-20 bg-[#f5f7fa]">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Software Integration <span className="text-amber-500">Services</span>
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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

        {/* Quality Assurance Services */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Quality Assurance <span className="text-amber-500">Services</span>
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {qaServices.map((service, index) => (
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

        {/* Support & Maintenance Services */}
        <section className="py-20 bg-[#f5f7fa]">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Software Support & <span className="text-amber-500">Maintenance Services</span>
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {supportServices.map((service, index) => (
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

        {/* Build Software Section */}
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
                  Build Software That Actually Works <span className="text-amber-500">For Your Business</span>
                </h2>
                <p className="text-gray-600 text-lg mb-6">
                  Every business needs software that fits perfectly. We build web applications, mobile apps, and custom software solutions that solve your specific challenges and grow with your business.
                </p>
                <p className="text-gray-600 mb-6">
                  Our experienced team handles everything from initial concept to final deployment, ensuring your software works exactly how you need it to. No generic solutions. No unnecessary complexity. Just powerful software that makes your business run better.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">Custom web and mobile applications built for your needs</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">Seamless integration with your existing business systems</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">Ongoing support and maintenance for long-term success</span>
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
                      <div className="text-sm text-white/80">Projects Delivered</div>
                    </div>
                    <div className="text-center p-4">
                      <div className="text-4xl font-bold text-amber-400 mb-2">98%</div>
                      <div className="text-sm text-white/80">Client Satisfaction</div>
                    </div>
                    <div className="text-center p-4">
                      <div className="text-4xl font-bold text-amber-400 mb-2">20+</div>
                      <div className="text-sm text-white/80">Years Experience</div>
                    </div>
                    <div className="text-center p-4">
                      <div className="text-4xl font-bold text-amber-400 mb-2">24/7</div>
                      <div className="text-sm text-white/80">Support Available</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Your Success Partner Section */}
        <section className="py-20 bg-[#f5f7fa]">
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
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {whyChooseFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="text-center p-6"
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
                Let's discuss your project and build software that transforms your business.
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

export default SoftwareDevelopment;
