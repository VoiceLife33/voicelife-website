import { AlertTriangle, Factory, Car, Globe, CheckCircle2, Shield, Zap, Globe2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

const Solutions = () => {
  const solutions = [
    {
      icon: AlertTriangle,
      title: "Off-Grid Emergency Response",
      products: ["AmbientConnect X1"],
      description: "Satellite connectivity and 20-30% battery extension with secure data transmission for critical communications in remote areas.",
      features: [
        "Secure SOS messaging & location data",
        "Extended battery life in emergency situations",
        "Real-time connectivity monitoring"
      ]
    },
    {
      icon: Factory,
      title: "Industrial IoT Networks",
      products: ["AmbientCharge™ X1"],
      description: "5W continuous power beaming ensuring tamper-proof uptime for critical factory and medical infrastructure.",
      features: [
        "Advanced security for mission-critical systems",
        "Immutable power delivery verification",
        "Zero-downtime continuous operations"
      ]
    },
    {
      icon: Car,
      title: "Autonomous Vehicles & Robotics",
      products: ["AmbientCharge™ X1", "AmbientSense AI"],
      description: "24/7 ambient energy harvesting ensuring secure global power distribution for autonomous systems.",
      features: [
        "Perpetual operation without charging stops",
        "Future-proof V2I communication",
        "Secure autonomous fleet coordination"
      ]
    },
    {
      icon: Globe,
      title: "Sustainable Global Infrastructure",
      products: ["AmbientCharge™ X1"],
      description: "Future-proof energy ecosystems with advanced encryption supporting high-speed, compliant transactions.",
      features: [
        "ISO 20022-compliant energy transactions",
        "Global satellite connectivity",
        "Enterprise-ready regulatory compliance"
      ]
    }
  ];

  return (
    <section id="solutions" className="py-24 relative">
      {/* Background gradient matching site style */}
      <div className="absolute inset-0 -z-10" style={{background: 'linear-gradient(to bottom, #0A1A2F 0%, #0F2442 50%, #D4EAFE 100%)'}}></div>
      {/* Grid overlay */}
      <div className="absolute inset-0 -z-[9]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
        backgroundSize: '48px 48px'
      }}></div>

      <div className="container mx-auto px-4 relative">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div 
            initial={{opacity:0, y:10}} 
            animate={{opacity:1, y:0}} 
            transition={{duration:0.5}}
            className="mb-12"
          >
            <p className="uppercase tracking-widest text-primary/90 text-xs mb-4">Solutions</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Secure Energy for Real-World Challenges
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl">
              Real-world applications powered by our Ambient Energy Ecosystem—each solution integrates our core products to deliver secure, self-sustaining power.
            </p>
          </motion.div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
            <Card className="bg-card/80 backdrop-blur-sm border-border">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">4 Core Solutions</CardTitle>
                <Shield className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">Across critical infrastructure verticals</p>
              </CardContent>
            </Card>

            <Card className="bg-card/80 backdrop-blur-sm border-border">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">24/7 Uptime</CardTitle>
                <Zap className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">Continuous ambient energy harvesting</p>
              </CardContent>
            </Card>

            <Card className="bg-card/80 backdrop-blur-sm border-border">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Global Scale</CardTitle>
                <Globe2 className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">Enterprise-ready deployment worldwide</p>
              </CardContent>
            </Card>
          </div>

          {/* Solutions Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <motion.div
                  key={index}
                  initial={{opacity:0, y:20}}
                  animate={{opacity:1, y:0}}
                  transition={{duration:0.5, delay:index * 0.1}}
                >
                  <Card className="bg-card/80 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] group h-full">
                    <CardHeader className="space-y-4">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border-2 border-primary/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-7 h-7 text-primary" />
                      </div>
                      
                      <CardTitle className="text-2xl">
                        {solution.title}
                      </CardTitle>

                      {/* Products Used */}
                      <div className="flex flex-wrap gap-2">
                        {solution.products.map((product, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/20"
                          >
                            {product}
                          </span>
                        ))}
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground">
                        {solution.description}
                      </p>

                      {/* Features */}
                      <ul className="space-y-2">
                        {solution.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;