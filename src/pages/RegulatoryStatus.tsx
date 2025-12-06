import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Helmet } from "react-helmet";
import { CheckCircle2, Clock, AlertCircle, FileCheck, Shield, Globe } from "lucide-react";

const RegulatoryStatus = () => {
  const certifications = [
    {
      name: "FCC Part 15 Certification",
      region: "United States",
      product: "AmbientConnect X1",
      status: "in-progress",
      progress: 65,
      estimatedCompletion: "Q2 2026",
      currentPhase: "Testing & Documentation",
      milestones: [
        { name: "Pre-compliance Testing", status: "completed", date: "Completed Nov 2025" },
        { name: "Official Lab Testing", status: "in-progress", date: "Est. Jan 2026" },
        { name: "FCC Filing & Review", status: "pending", date: "Est. Mar 2026" },
        { name: "Certification Issued", status: "pending", date: "Est. May 2026" }
      ],
      icon: Shield
    },
    {
      name: "CE Marking (EU)",
      region: "European Union",
      product: "AmbientConnect X1",
      status: "in-progress",
      progress: 60,
      estimatedCompletion: "Q3 2026",
      currentPhase: "Compliance Documentation",
      milestones: [
        { name: "EMC Directive Compliance", status: "completed", date: "Completed Nov 2025" },
        { name: "RED Directive Assessment", status: "in-progress", date: "Est. Feb 2026" },
        { name: "Technical File Preparation", status: "pending", date: "Est. Apr 2026" },
        { name: "CE Mark Issued", status: "pending", date: "Est. Jul 2026" }
      ],
      icon: Globe
    },
    {
      name: "ISO 20022 Compliance",
      region: "Global",
      product: "AmbientCharge X1",
      status: "completed",
      progress: 100,
      estimatedCompletion: "Certified",
      currentPhase: "Active Compliance",
      milestones: [
        { name: "Data Schema Mapping", status: "completed", date: "Completed Sep 2025" },
        { name: "Security Protocol Audit", status: "completed", date: "Completed Oct 2025" },
        { name: "Third-Party Verification", status: "completed", date: "Completed Nov 2025" },
        { name: "Certification Issued", status: "completed", date: "Completed Nov 2025" }
      ],
      icon: FileCheck
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case "in-progress":
        return <Clock className="w-5 h-5 text-amber-500" />;
      case "pending":
        return <AlertCircle className="w-5 h-5 text-muted-foreground" />;
      default:
        return <Clock className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-500/20 text-green-500 border-green-500/30">Certified</Badge>;
      case "in-progress":
        return <Badge className="bg-amber-500/20 text-amber-500 border-amber-500/30">In Progress</Badge>;
      case "pending":
        return <Badge className="bg-muted text-muted-foreground border-border">Pending</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  return (
    <div className="min-h-screen relative">
      <Helmet>
        <title>Regulatory Status - Ambient Energy AI</title>
        <meta name="description" content="Track FCC Part 15, CE, and ISO 20022 certification progress for AmbientConnect X1 and AmbientCharge X1. Real-time compliance milestone updates." />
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
          <div className="max-w-6xl mx-auto">
            {/* Hero Section */}
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
                Regulatory Transparency
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
                Certification <span className="text-primary">Status Tracker</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Real-time tracking of FCC Part 15, CE, and ISO 20022 certifications. 
                We're committed to full regulatory transparency for investors and customers.
              </p>
            </div>

            {/* Notice */}
            <Card className="p-6 mb-12 bg-primary/5 border-primary/20">
              <div className="flex gap-4">
                <AlertCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold mb-2">Important Notice</h3>
                  <p className="text-sm text-muted-foreground">
                    <strong>AmbientConnect X1</strong> is currently in the certification process. Pre-orders are available, 
                    but shipments will begin after FCC Part 15 and CE certification completion (estimated Q2-Q3 2026). 
                    <strong className="text-primary"> AmbientCharge X1</strong> is our certified enterprise product available for immediate deployment with full ISO 20022 compliance.
                  </p>
                </div>
              </div>
            </Card>

            {/* Certifications */}
            <div className="space-y-8">
              {certifications.map((cert, idx) => (
                <Card key={idx} className="p-8 bg-card/60 border-border">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <cert.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold mb-2">{cert.name}</h2>
                        <div className="flex flex-wrap gap-2 mb-2">
                          <Badge variant="outline">{cert.region}</Badge>
                          <Badge variant="outline">{cert.product}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{cert.currentPhase}</p>
                      </div>
                    </div>
                    {getStatusBadge(cert.status)}
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Overall Progress</span>
                      <span className="text-sm text-muted-foreground">{cert.progress}%</span>
                    </div>
                    <Progress value={cert.progress} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-2">
                      Estimated Completion: <strong>{cert.estimatedCompletion}</strong>
                    </p>
                  </div>

                  {/* Milestones */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Certification Milestones</h3>
                    <div className="space-y-4">
                      {cert.milestones.map((milestone, mIdx) => (
                        <div key={mIdx} className="flex items-start gap-4 p-4 bg-background/50 rounded-lg border border-border">
                          {getStatusIcon(milestone.status)}
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <h4 className="font-medium">{milestone.name}</h4>
                              <span className="text-xs text-muted-foreground">{milestone.date}</span>
                            </div>
                            {milestone.status === "completed" && (
                              <p className="text-xs text-green-500">✓ Milestone achieved</p>
                            )}
                            {milestone.status === "in-progress" && (
                              <p className="text-xs text-amber-500">⏳ Currently in progress</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Strategic Focus */}
            <Card className="p-8 bg-primary/5 border-primary/20 mt-12">
              <h2 className="text-2xl font-bold mb-6">Enterprise-First Strategy</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    AmbientCharge X1 (Enterprise)
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Our certified, high-margin enterprise product is the core royalty engine generating 
                    $4-$12 ARR per device via a 7% royalty model. ISO 20022 compliant and ready for immediate deployment.
                  </p>
                  <Button onClick={() => window.location.href = '/ambientcharge-x1'}>
                    View AmbientCharge X1
                  </Button>
                </div>
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-amber-500" />
                    AmbientConnect X1 (Consumer)
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Consumer-facing product pending FCC/CE certification. Pre-orders available but shipments 
                    deferred until Q2-Q3 2026 certification completion. Market validation vehicle.
                  </p>
                  <Button variant="outline" onClick={() => window.location.href = '/ambientconnect-x1'}>
                    View AmbientConnect X1
                  </Button>
                </div>
              </div>
            </Card>

            {/* Investor Resources */}
            <Card className="p-8 bg-card/60 border-border mt-8">
              <h2 className="text-2xl font-bold mb-6">Investor Resources</h2>
              <p className="text-muted-foreground mb-6">
                Access detailed regulatory documentation, compliance timelines, and risk assessments in our investor portal.
              </p>
              <div className="flex gap-4">
                <Button onClick={() => window.location.href = '/investor'}>
                  View Investor Portal
                </Button>
                <Button variant="outline" onClick={() => window.location.href = '/contact'}>
                  Contact Regulatory Team
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default RegulatoryStatus;
