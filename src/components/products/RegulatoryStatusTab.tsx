import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, Clock, AlertCircle, FileCheck, Shield, Globe } from "lucide-react";

const RegulatoryStatusTab = () => {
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
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <Badge className="mb-4 bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
          Compliance Tracker
        </Badge>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
          Regulatory Status
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Real-time certification progress for our product line. We maintain full transparency on compliance milestones.
        </p>
      </div>

      {/* Status Notice */}
      <Card className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-amber-500/30 p-6">
        <div className="flex items-start gap-4">
          <Clock className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-amber-200 mb-2">Certification Timeline</h3>
            <p className="text-muted-foreground text-sm">
              <strong>AmbientConnect X1:</strong> FCC Part 15 and CE certification estimated Q2-Q3 2026. Consumer shipments will begin post-certification.
            </p>
            <p className="text-muted-foreground text-sm mt-2">
              <strong>AmbientCharge X1:</strong> ISO 20022 certified and ready for enterprise deployment. No consumer certification required.
            </p>
          </div>
        </div>
      </Card>

      {/* Certifications Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((cert, index) => {
          const IconComponent = cert.icon;
          return (
            <Card key={index} className="bg-slate-900/50 border-slate-700/50 p-6 hover:border-slate-600/50 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <IconComponent className="w-6 h-6 text-primary" />
                </div>
                {getStatusBadge(cert.status)}
              </div>
              
              <h3 className="font-semibold text-lg mb-1">{cert.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{cert.region} • {cert.product}</p>
              
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{cert.progress}%</span>
                </div>
                <Progress value={cert.progress} className="h-2" />
              </div>
              
              <div className="text-sm">
                <p className="text-muted-foreground mb-2">Current: <span className="text-foreground">{cert.currentPhase}</span></p>
                <p className="text-muted-foreground">Est. Completion: <span className="text-foreground font-medium">{cert.estimatedCompletion}</span></p>
              </div>
              
              <div className="mt-4 pt-4 border-t border-slate-700/50 space-y-2">
                {cert.milestones.map((milestone, mIndex) => (
                  <div key={mIndex} className="flex items-center gap-2 text-sm">
                    {getStatusIcon(milestone.status)}
                    <span className={milestone.status === 'completed' ? 'text-foreground' : 'text-muted-foreground'}>
                      {milestone.name}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default RegulatoryStatusTab;
