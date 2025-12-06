import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Check, Code, Database, Zap, Shield, TrendingUp, ExternalLink, FileText } from "lucide-react";
import { Helmet } from "react-helmet";

const DeveloperPortal = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const pricingTiers = [
    {
      name: "Sandbox",
      price: "Free",
      description: "Perfect for testing and development",
      features: [
        "1,000 API calls/month",
        "Real-time device status",
        "Basic energy metrics",
        "Community support",
        "7-day data retention"
      ],
      cta: "Get Started Free",
      highlighted: false,
      apiCalls: "1K calls/mo"
    },
    {
      name: "Pro",
      price: "$499",
      period: "/month",
      description: "For production applications",
      features: [
        "10M API calls/month",
        "Real-time energy streams",
        "Advanced analytics",
        "Predictive insights",
        "Priority support",
        "30-day data retention",
        "Webhook notifications"
      ],
      cta: "Start Pro Trial",
      highlighted: true,
      apiCalls: "10M calls/mo"
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "High-volume & compliance-grade",
      features: [
        "500M+ API calls/year",
        "ISO 20022 audit logs",
        "ESG compliance reports",
        "Dedicated support",
        "Custom SLAs",
        "Unlimited data retention",
        "White-label options"
      ],
      cta: "Contact Sales",
      highlighted: false,
      apiCalls: "500M+ calls/yr"
    }
  ];

  const apiEndpoints = [
    {
      method: "GET",
      endpoint: "/v1/device-status",
      description: "Real-time device power status",
      response: "Voltage, current, harvest rate"
    },
    {
      method: "GET",
      endpoint: "/v1/harvest-metrics",
      description: "Energy harvesting analytics",
      response: "Efficiency scores, source breakdown"
    },
    {
      method: "GET",
      endpoint: "/v1/spectrum-data",
      description: "RF/5G/Satellite signal maps",
      response: "Signal strength, coverage data"
    },
    {
      method: "GET",
      endpoint: "/v1/audit-logs",
      description: "ISO 20022 compliance logs",
      response: "Immutable power records"
    }
  ];

  return (
    <div className="min-h-screen relative">
      <Helmet>
        <title>AI Developer Portal - AmbientSense AI API</title>
        <meta name="description" content="Access AmbientSense AI APIs for wireless power data, energy harvesting analytics, and spectrum intelligence. Enterprise-grade API platform for IoT developers." />
      </Helmet>

      {/* Background */}
      <div className="fixed inset-0 -z-10" style={{background: 'linear-gradient(to bottom, #0A1A2F 0%, #0F2442 50%, #D4EAFE 100%)'}}></div>
      <div className="fixed inset-0 -z-[9]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
        backgroundSize: '48px 48px'
      }}></div>

      <Header />

      <main className="pt-40 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* Hero Section */}
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
                Developer API Platform
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
                AmbientSense <span className="text-primary">AI Developer Portal</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                The Operating System for Wireless Power. Access real-time energy data, 
                predictive analytics, and spectrum intelligence through our enterprise-grade API.
              </p>
              <div className="flex gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="gap-2"
                  onClick={() => window.location.href = '/request-developer-access'}
                >
                  <Code className="w-5 h-5" />
                  Get API Key
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="gap-2"
                  onClick={() => window.location.href = '/api-docs'}
                >
                  View Documentation
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Stats Bar */}
            <div className="grid md:grid-cols-4 gap-6 mb-16">
              {[
                { icon: Zap, label: "99.9% Uptime", value: "SLA Guaranteed" },
                { icon: Shield, label: "ISO 20022", value: "Compliant" },
                { icon: Database, label: "500M", value: "API Calls/Year" },
                { icon: TrendingUp, label: "20% Efficiency", value: "Boost Average" }
              ].map((stat, idx) => (
                <Card key={idx} className="p-6 bg-card/60 border-border text-center">
                  <stat.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </Card>
              ))}
            </div>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 mb-12">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="pricing">Pricing</TabsTrigger>
                <TabsTrigger value="docs">API Docs</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-12">
                {/* SDK Downloads Section */}
                <Card className="p-8 bg-primary/5 border-primary/20">
                  <h3 className="text-2xl font-semibold mb-6">SDK Downloads & Integration Guides</h3>
                  <p className="text-muted-foreground mb-6">
                    Accelerate your OEM integration with our ready-to-use SDKs and comprehensive onboarding materials.
                    90-day onboarding timeline from pilot to production.
                  </p>
                  
                  <div className="grid md:grid-cols-3 gap-6 mb-6">
                    <div className="p-6 bg-card rounded-lg border border-border">
                      <h4 className="font-semibold mb-3">Python SDK</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Full REST, MQTT, and GraphQL support. Perfect for backend services and data pipelines.
                      </p>
                      <Button variant="outline" size="sm" className="w-full mb-2">
                        Download v1.2.0
                      </Button>
                      <Button variant="ghost" size="sm" className="w-full text-xs">
                        View Documentation
                      </Button>
                    </div>

                    <div className="p-6 bg-card rounded-lg border border-border">
                      <h4 className="font-semibold mb-3">JavaScript/TypeScript SDK</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Works in Node.js and browsers. Includes React hooks and Vue composables.
                      </p>
                      <Button variant="outline" size="sm" className="w-full mb-2">
                        npm install @ambient/sdk
                      </Button>
                      <Button variant="ghost" size="sm" className="w-full text-xs">
                        View Documentation
                      </Button>
                    </div>

                    <div className="p-6 bg-card rounded-lg border border-border">
                      <h4 className="font-semibold mb-3">Embedded C/C++ SDK</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Lightweight SDK for ESP32, STM32, and other microcontrollers.
                      </p>
                      <Button variant="outline" size="sm" className="w-full mb-2">
                        Download v1.0.2
                      </Button>
                      <Button variant="ghost" size="sm" className="w-full text-xs">
                        View Documentation
                      </Button>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="p-6 bg-card rounded-lg border border-border">
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-primary" />
                        OEM Onboarding Kit
                      </h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Complete integration guide with architecture diagrams, API reference, 
                        and deployment checklists for Tier-1 manufacturers.
                      </p>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => window.location.href = '/request-licensing-kit'}
                      >
                        Request OEM Kit
                      </Button>
                    </div>

                    <div className="p-6 bg-card rounded-lg border border-border">
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Code className="w-5 h-5 text-primary" />
                        Quickstart Templates
                      </h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Pre-built dashboard templates, sample applications, and integration examples 
                        to get you started in minutes.
                      </p>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => window.location.href = '/api-docs'}
                      >
                        Browse Templates
                      </Button>
                    </div>
                  </div>
                </Card>

                <div className="grid md:grid-cols-2 gap-8">
                  <Card className="p-8 bg-card/60 border-border">
                    <h3 className="text-2xl font-semibold mb-4">Energy Orchestration SaaS</h3>
                    <p className="text-muted-foreground mb-6">
                      Predictive analytics for IoT fleet management. Know exactly when devices 
                      will fail based on energy harvesting trends. Reduce maintenance costs by 40%.
                    </p>
                    <ul className="space-y-2">
                      {["Real-time power monitoring", "Predictive failure alerts", "Fleet dashboard", "Custom integrations"].map(f => (
                        <li key={f} className="flex items-center gap-2 text-sm">
                          <Check className="w-4 h-4 text-primary" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </Card>

                  <Card className="p-8 bg-card/60 border-border">
                    <h3 className="text-2xl font-semibold mb-4">Spectrum Data API</h3>
                    <p className="text-muted-foreground mb-6">
                      High-fidelity RF, 5G, and Satellite signal maps. Perfect for telecom 
                      operators and satellite providers optimizing coverage.
                    </p>
                    <ul className="space-y-2">
                      {["Real-time signal strength", "Coverage heat maps", "Network optimization", "API access subscriptions"].map(f => (
                        <li key={f} className="flex items-center gap-2 text-sm">
                          <Check className="w-4 h-4 text-primary" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </Card>

                  <Card className="p-8 bg-card/60 border-border">
                    <h3 className="text-2xl font-semibold mb-4">AI Software Licensing</h3>
                    <p className="text-muted-foreground mb-6">
                      License our proprietary algorithms to make your energy products 20% more 
                      efficient—decoupled from our hardware.
                    </p>
                    <ul className="space-y-2">
                      {["Per-unit royalty model", "Hardware-agnostic", "Integration support", "White-label options"].map(f => (
                        <li key={f} className="flex items-center gap-2 text-sm">
                          <Check className="w-4 h-4 text-primary" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </Card>

                  <Card className="p-8 bg-card/60 border-border">
                    <h3 className="text-2xl font-semibold mb-4">ESG Audit Certification</h3>
                    <p className="text-muted-foreground mb-6">
                      Automatically generate carbon credit proofs with ISO 20022 compliant logs. 
                      Enterprise-grade ESG reporting.
                    </p>
                    <ul className="space-y-2">
                      {["Carbon savings tracking", "Automated reporting", "Compliance-ready", "Premium audit tier"].map(f => (
                        <li key={f} className="flex items-center gap-2 text-sm">
                          <Check className="w-4 h-4 text-primary" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="pricing">
                <div className="grid md:grid-cols-3 gap-8 mb-12">
                  {pricingTiers.map((tier, idx) => (
                    <Card 
                      key={idx} 
                      className={`p-8 ${tier.highlighted ? 'border-primary border-2 shadow-lg shadow-primary/20' : 'bg-card/60 border-border'}`}
                    >
                      {tier.highlighted && (
                        <Badge className="mb-4 bg-primary text-primary-foreground">Most Popular</Badge>
                      )}
                      <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                      <div className="mb-4">
                        <span className="text-4xl font-bold">{tier.price}</span>
                        {tier.period && <span className="text-muted-foreground">{tier.period}</span>}
                      </div>
                      <p className="text-sm text-muted-foreground mb-6">{tier.description}</p>
                      <Badge variant="outline" className="mb-6">{tier.apiCalls}</Badge>
                      <ul className="space-y-3 mb-8">
                        {tier.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button 
                        className="w-full" 
                        variant={tier.highlighted ? "default" : "outline"}
                        onClick={() => {
                          if (tier.name === "Enterprise") {
                            window.location.href = '/contact';
                          } else {
                            window.location.href = '/request-developer-access';
                          }
                        }}
                      >
                        {tier.cta}
                      </Button>
                    </Card>
                  ))}
                </div>

                <Card className="p-8 bg-primary/5 border-primary/20">
                  <h3 className="text-xl font-semibold mb-4">Volume Discounts Available</h3>
                  <p className="text-muted-foreground">
                    Need more than 500M calls/year? Contact our enterprise team for custom pricing 
                    and dedicated infrastructure. We support billions of API calls annually.
                  </p>
                </Card>
              </TabsContent>

              <TabsContent value="docs">
                <Card className="p-8 bg-card/60 border-border">
                  <h3 className="text-2xl font-semibold mb-6">API Endpoints</h3>
                  <div className="space-y-4">
                    {apiEndpoints.map((endpoint, idx) => (
                      <div key={idx} className="p-4 bg-background/50 rounded-lg border border-border">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge variant="outline" className="font-mono">{endpoint.method}</Badge>
                          <code className="text-sm text-primary">{endpoint.endpoint}</code>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">{endpoint.description}</p>
                        <p className="text-xs text-muted-foreground">Returns: {endpoint.response}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 p-6 bg-background/30 rounded-lg border border-border">
                    <h4 className="font-semibold mb-3">Authentication</h4>
                    <code className="text-sm bg-background p-3 rounded block">
                      Authorization: Bearer YOUR_API_KEY
                    </code>
                    <p className="text-sm text-muted-foreground mt-3">
                      All API requests require authentication via Bearer token. Get your API key from the dashboard.
                    </p>
                  </div>

                  <div className="mt-8">
                    <Button 
                      variant="outline" 
                      className="gap-2"
                      onClick={() => window.location.href = '/api-docs'}
                    >
                      <ExternalLink className="w-4 h-4" />
                      View Full Documentation
                    </Button>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DeveloperPortal;
