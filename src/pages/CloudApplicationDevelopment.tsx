import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Cloud, Server, Database, Shield, Zap, RefreshCw, Link2, Settings, Lock, Users, Clock, Target, CheckCircle2, Award, Layers, Code, Upload, FileSearch, Cpu, Globe, LayoutGrid, Workflow, GitBranch, Container, Network, HardDrive, Activity, TrendingUp, Palette, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import heroBackground from "@/assets/cloud-application-hero.jpg";

const CloudApplicationDevelopment = () => {
  const navigate = useNavigate();

  const sidebarServices = [
    { icon: Cloud, title: "Cloud-Native Development" },
    { icon: Server, title: "Serverless Deployment" },
    { icon: Upload, title: "Cloud Migration" },
    { icon: Link2, title: "Cloud Integration" },
    { icon: Settings, title: "Cloud Consultation" },
    { icon: RefreshCw, title: "Application Modernization" },
  ];

  const cloudNativeServices = [
    {
      icon: GitBranch,
      title: "Microservices Architecture",
      description: "We decompose complex applications into independent microservices. This modular approach simplifies development, enables independent deployment, and enhances the agility of your enterprise architecture."
    },
    {
      icon: Container,
      title: "Containerization with Docker & Kubernetes",
      description: "We package applications using Docker containers and orchestrate them with Kubernetes. This ensures consistent, portable performance across any cloud environment."
    },
    {
      icon: Activity,
      title: "Scalability & Resilience",
      description: "Build cloud-native applications that automatically scale based on demand while maintaining high availability during traffic spikes. Our resilient architectures handle failures gracefully."
    },
  ];

  const serverlessServices = [
    {
      icon: TrendingUp,
      title: "Reduced Operational Costs",
      description: "Eliminate server management overhead with serverless architectures that charge only for actual usage. Reduce infrastructure costs by up to 70% while automatically handling scaling."
    },
    {
      icon: Zap,
      title: "Event-Driven Architecture",
      description: "We design efficient, event-driven architectures where your functions are triggered by specific events. This streamlines workflows and makes your application highly responsive."
    },
    {
      icon: Activity,
      title: "Auto-Scaling & High Availability",
      description: "Achieve automatic scaling and high availability without manual intervention through serverless functions that respond instantly to demand changes."
    },
  ];

  const migrationServices = [
    {
      icon: FileSearch,
      title: "Strategic Assessment & Planning",
      description: "We begin with a detailed assessment of your existing infrastructure to define a clear, custom cloud migration strategy. This ensures a tailored and secure transition."
    },
    {
      icon: RefreshCw,
      title: "Re-platforming & Re-architecting",
      description: "Transform legacy applications into cloud-optimized solutions through strategic re-platforming and re-architecting approaches for enhanced performance."
    },
    {
      icon: Clock,
      title: "Minimal Downtime Deployment",
      description: "Execute seamless cloud migrations with minimal business disruption using blue-green deployments, canary releases, and gradual traffic shifting strategies."
    },
  ];

  const integrationServices = [
    {
      icon: Code,
      title: "API & Service Integration",
      description: "We build robust APIs and integrate services to enable seamless communication between your applications, internal systems, and third-party tools."
    },
    {
      icon: Network,
      title: "Hybrid & Multi-Cloud Connectivity",
      description: "Design flexible hybrid and multi-cloud architectures that leverage multiple cloud providers while maintaining consistent management and security policies."
    },
    {
      icon: Workflow,
      title: "Data Synchronization & Workflow Automation",
      description: "Automate business processes and ensure data consistency across cloud and on-premises systems through real-time synchronization and intelligent workflow orchestration."
    },
  ];

  const consultationServices = [
    {
      icon: Target,
      title: "Cloud Strategy & Roadmap",
      description: "Develop comprehensive cloud strategies aligned with business objectives through expert consultation. We provide strategic guidance and implementation roadmaps."
    },
    {
      icon: TrendingUp,
      title: "Cost Optimization & Governance",
      description: "Implement cloud governance frameworks and cost optimization strategies that reduce expenses while maintaining performance and security standards."
    },
    {
      icon: ShieldCheck,
      title: "Security & Compliance",
      description: "Ensure a robust security posture and regulatory compliance through comprehensive cloud security frameworks. We implement defense-in-depth strategies."
    },
  ];

  const modernizationServices = [
    {
      icon: Code,
      title: "Legacy Code Transformation",
      description: "Modernize legacy applications using cloud-native technologies, microservices patterns, and containerization strategies for modern performance."
    },
    {
      icon: Zap,
      title: "Performance Enhancement",
      description: "Optimize application performance through cloud-native optimizations, caching strategies, and database tuning. Improve response times by up to 60%."
    },
    {
      icon: Palette,
      title: "Cloud-based UI/UX Revitalization",
      description: "We revamp your application's user interface and experience for the cloud, creating intuitive and modern designs that increase user engagement."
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
        <title>Cloud Application Development Services | Ambient Energy AI</title>
        <meta name="description" content="Cloud-first development that reduces costs while maximizing operational efficiency. Google Cloud expertise for auto-scaling applications." />
      </Helmet>

      <div className="min-h-screen bg-white text-gray-900">
        <Header />

        {/* Hero Section - Dark Teal Blue */}
        <section className="relative min-h-[70vh] lg:min-h-[80vh] flex items-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img 
              src={heroBackground} 
              alt="Cloud Application Development" 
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
                <span className="text-muted-foreground font-light">Cloud</span>
                <br />
                <span className="text-primary">Application Development</span> Services
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl">
                Cloud-first development that reduces costs while maximizing operational efficiency.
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
              <img src="/logos/google-cloud.svg" alt="AWS" className="h-10 opacity-60 hover:opacity-100 transition-opacity" />
              <img src="/logos/nvidia.svg" alt="Azure" className="h-10 opacity-60 hover:opacity-100 transition-opacity" />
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
                  Our Cloud Application <br /><span className="text-amber-500">Development Services</span>
                </h2>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-gray-600 text-lg leading-relaxed">
                  Google Cloud expertise delivering auto-scaling applications through our cloud application development services. Serverless functions, containerized microservices, and managed databases reduce costs while ensuring your application handles traffic spikes effortlessly without manual intervention. Scale up, costs down, performance guaranteed.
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
                <h3 className="text-2xl font-bold text-gray-900 mb-8">Cloud-Native Development Services</h3>
                <div className="grid sm:grid-cols-3 gap-6">
                  {cloudNativeServices.map((service, index) => (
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

        {/* Serverless Deployment Services */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Serverless Deployment <span className="text-amber-500">Services</span>
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {serverlessServices.map((service, index) => (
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

        {/* Cloud Migration Services */}
        <section className="py-20 bg-[#f5f7fa]">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Cloud Migration <span className="text-amber-500">Services</span>
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {migrationServices.map((service, index) => (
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

        {/* Cloud Integration Services */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Cloud Integration <span className="text-amber-500">Services</span>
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

        {/* Cloud Consultation Services */}
        <section className="py-20 bg-[#f5f7fa]">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Cloud Consultation <span className="text-amber-500">Services</span>
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {consultationServices.map((service, index) => (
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

        {/* Application Modernization Services */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Application Modernization <span className="text-amber-500">Services</span>
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {modernizationServices.map((service, index) => (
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

        {/* Transform Your Business Section */}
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
                  Transform Your Business with <span className="text-amber-500">Scalable Cloud Solutions</span>
                </h2>
                <p className="text-gray-600 text-lg mb-6">
                  We help businesses embrace the cloud with agile, secure, and cost-effective applications built on AWS, Azure, and Google Cloud. We modernize legacy systems and drive efficiency with tailored, cloud-native architectures.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">Build with microservices, serverless tech, Docker, and Kubernetes for flexibility and speed</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">From cloud migration to secure integration, we deliver solutions aligned with your growth</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">Trusted by enterprises worldwide, we deliver highly available apps that cut costs</span>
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
                      <div className="text-4xl font-bold text-amber-400 mb-2">70%</div>
                      <div className="text-sm text-white/80">Cost Reduction</div>
                    </div>
                    <div className="text-center p-4">
                      <div className="text-4xl font-bold text-amber-400 mb-2">99.9%</div>
                      <div className="text-sm text-white/80">Uptime Guarantee</div>
                    </div>
                    <div className="text-center p-4">
                      <div className="text-4xl font-bold text-amber-400 mb-2">10x</div>
                      <div className="text-sm text-white/80">Faster Scaling</div>
                    </div>
                    <div className="text-center p-4">
                      <div className="text-4xl font-bold text-amber-400 mb-2">24/7</div>
                      <div className="text-sm text-white/80">Expert Support</div>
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
                    <span className="text-sm font-medium text-gray-700">SOC 2</span>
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
                Let's discuss your cloud project and build scalable solutions that transform your business.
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

export default CloudApplicationDevelopment;
