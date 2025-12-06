import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Globe, Smartphone, Cloud, Database, Cpu, Layers, Cog, Monitor, Zap, Shield, Bot, BrainCircuit, BarChart3, Workflow } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import heroBackground from "@/assets/custom-software-hero-v2.jpg";

const CustomSoftwareDevelopment = () => {
  const navigate = useNavigate();

  const mainServices = [
    { icon: BrainCircuit, title: "AI-Powered Applications", description: "Intelligent applications with embedded machine learning and automation" },
    { icon: Bot, title: "AI Chatbots & Assistants", description: "Conversational AI solutions for customer service and internal support" },
    { icon: Cpu, title: "Predictive Analytics", description: "ML models that forecast trends and optimize business decisions" },
    { icon: Workflow, title: "AI Process Automation", description: "Intelligent workflow automation that learns and adapts" },
    { icon: Globe, title: "AI-Enhanced Web Apps", description: "Web applications with integrated AI capabilities and personalization" },
    { icon: Cloud, title: "AI Cloud Infrastructure", description: "Scalable cloud architecture optimized for AI/ML workloads" },
    { icon: Database, title: "AI Data Platforms", description: "Data pipelines and platforms built for machine learning" },
    { icon: Shield, title: "AI Security Solutions", description: "Intelligent threat detection and automated security responses" },
  ];

  const detailedServices = [
    {
      category: "AI-Powered Application Development",
      services: [
        { icon: BrainCircuit, title: "Intelligent Applications", description: "Build applications with embedded AI that learn from user behavior, automate decisions, and continuously improve. Our AI-first approach transforms static software into dynamic systems that evolve with your business needs." },
        { icon: Code, title: "AI API Development", description: "Create robust AI-powered APIs that integrate machine learning models seamlessly into your existing systems. Enable real-time predictions, intelligent routing, and automated processing across your entire software ecosystem." },
        { icon: Database, title: "AI Data Platforms", description: "Build intelligent data platforms that automatically clean, organize, and extract insights from your information. Our AI-driven databases predict trends and surface actionable intelligence automatically." },
      ]
    },
    {
      category: "Conversational AI & Automation",
      services: [
        { icon: Bot, title: "AI Chatbots & Virtual Assistants", description: "Deploy intelligent conversational agents that understand context, handle complex queries, and learn from every interaction. Reduce support costs while improving customer satisfaction 24/7." },
        { icon: Workflow, title: "AI Process Automation", description: "Transform manual workflows into intelligent automated systems that adapt to exceptions, learn from patterns, and optimize themselves over time for maximum efficiency." },
        { icon: Zap, title: "Intelligent Document Processing", description: "Automate document analysis with AI that extracts data, classifies content, and routes information accurately—handling invoices, contracts, and forms at scale." },
      ]
    },
    {
      category: "Predictive & Analytical AI",
      services: [
        { icon: Cpu, title: "Predictive Analytics", description: "Leverage machine learning models that forecast demand, predict customer behavior, and identify opportunities before your competitors. Turn historical data into competitive advantage." },
        { icon: BarChart3, title: "AI Business Intelligence", description: "Get AI-powered dashboards that don't just show data—they explain it. Automatic anomaly detection, trend identification, and natural language insights for every stakeholder." },
        { icon: Shield, title: "AI Risk & Fraud Detection", description: "Deploy intelligent systems that identify suspicious patterns, assess risks in real-time, and protect your business from fraud before it impacts your bottom line." },
      ]
    },
  ];

  return (
    <>
      <Helmet>
        <title>AI-Driven Software Development Services | Ambient Energy AI</title>
        <meta name="description" content="AI-powered software solutions that learn, adapt, and evolve with your business. Machine learning, predictive analytics, intelligent automation, and conversational AI." />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <Header />

        {/* Hero Section */}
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
                <span className="text-muted-foreground font-light">AI-Driven</span>
                <br />
                <span className="text-primary">Software Development</span> Services
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl">
                Intelligent software solutions that learn, adapt, and evolve with your business needs.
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
        <section className="py-16 border-y border-primary/10 bg-card/30">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-lg font-semibold text-muted-foreground mb-8">
              Trusted by Global Leaders in <span className="text-primary">Technology & Innovation</span>
            </h2>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
              <img src="/logos/google-cloud.svg" alt="Google Cloud" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
              <img src="/logos/nvidia.svg" alt="NVIDIA" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
              <img src="/logos/starlink.svg" alt="Starlink" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </section>

        {/* Our Services Overview - Light Theme */}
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
                  Our AI-Driven Software <br /><span className="text-amber-500">Development Services</span>
                </h2>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-gray-600 text-lg leading-relaxed">
                  We build intelligent software that thinks, learns, and adapts. Our AI-first development approach integrates machine learning, natural language processing, and predictive analytics directly into your applications—transforming static tools into dynamic systems that evolve with your business. Every solution we create is designed to automate decisions, surface insights, and deliver exponential value through intelligent automation.
                </p>
              </motion.div>
            </div>

            {/* Two Column Layout - Sidebar + Cards */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Sidebar - Service List */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                  <div className="space-y-1">
                    {mainServices.map((service, index) => (
                      <button
                        key={service.title}
                        onClick={() => navigate("/contact")}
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
                <h3 className="text-2xl font-bold text-gray-900 mb-8">AI-Powered Application Development</h3>
                <div className="grid sm:grid-cols-3 gap-6">
                  {detailedServices[0].services.map((service, index) => (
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

        {/* Custom Software Solutions Section - Light Theme */}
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
                  Custom Software Solutions That Fit Your Business <span className="text-amber-500">Like a Glove</span>
                </h2>
                <p className="text-gray-600 text-lg mb-6">
                  Every day you are probably thinking "there has to be a better way to do this." There is—and it starts with software built specifically for how your business actually works, not how some developer thinks it should work.
                </p>
                <p className="text-gray-600 mb-8">
                  We create custom applications that feel like extensions of your team. Enterprise systems that do not require a manual. AI solutions that actually solve problems instead of creating new ones. Software so intuitive, your team will wonder how they ever worked without it. Our comprehensive custom software development services transform complex business challenges into streamlined digital solutions.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">Tailored applications that match your exact business processes</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">Enterprise-grade solutions with scalability built in</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">Complete modernization of legacy systems and workflows</span>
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
                <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 rounded-2xl p-8 border border-amber-200">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                      <div className="text-3xl font-bold text-amber-600 mb-1">100+</div>
                      <div className="text-sm text-gray-600">Projects Delivered</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                      <div className="text-3xl font-bold text-amber-600 mb-1">98%</div>
                      <div className="text-sm text-gray-600">Client Satisfaction</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                      <div className="text-3xl font-bold text-amber-600 mb-1">50+</div>
                      <div className="text-sm text-gray-600">Expert Engineers</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                      <div className="text-3xl font-bold text-amber-600 mb-1">24/7</div>
                      <div className="text-sm text-gray-600">Support Available</div>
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
                Your Success Partner, <span className="text-amber-500">Not Just Your Vendor</span>
              </h2>
              <p className="text-gray-600 text-lg">
                Quality you can trust. Results you can measure. Partnership you can count on. That is what happens when ISO-certified excellence meets genuine care for your success. Choose the team that industry leaders trust when everything is on the line.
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
                <p className="text-sm text-gray-600">Your project gets a clear roadmap from day one. You will know exactly what is happening, when it is happening, and why.</p>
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
                <p className="text-sm text-gray-600">What works for your competitor might not work for you. We study your business before proposing any solutions.</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Affordable For Any Business Sizes</h3>
                <p className="text-sm text-gray-600">We understand budgets are tight when you are building something great. Our flexible approach works with your financial reality.</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">On-Time Delivery</h3>
                <p className="text-sm text-gray-600">When we agree on a delivery date, that is exactly when you will get your project. No last-minute surprises or delays.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Detailed Services Sections - Light Theme */}
        {detailedServices.slice(1).map((category, categoryIndex) => (
          <section
            key={category.category}
            className={`py-20 ${categoryIndex % 2 === 0 ? "bg-white" : "bg-[#f5f7fa]"}`}
          >
            <div className="container mx-auto px-4">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-2xl sm:text-3xl font-bold mb-12 text-center text-gray-900"
              >
                {category.category.split(" Services")[0]} <span className="text-amber-500">Services</span>
              </motion.h2>

              <div className="grid md:grid-cols-3 gap-8">
                {category.services.map((service, index) => (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
                  >
                    <div className="w-14 h-14 rounded-lg bg-amber-100 flex items-center justify-center mb-5">
                      <service.icon className="w-7 h-7 text-amber-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{service.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        ))}

        {/* CTA Section - Light Theme */}
        <section className="py-20 bg-gradient-to-r from-amber-50 via-amber-100/50 to-amber-50">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-900">
                Ready to Build Your <span className="text-amber-500">Custom Solution</span>?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Let us help you transform your business with tailored software solutions that drive efficiency, innovation, and growth.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button
                  size="lg"
                  className="bg-amber-500 hover:bg-amber-600 text-white group"
                  onClick={() => navigate("/contact")}
                >
                  Get Started Today
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-amber-500 text-amber-600 hover:bg-amber-50"
                  onClick={() => navigate("/request-licensing-kit")}
                >
                  Request Information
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

export default CustomSoftwareDevelopment;
