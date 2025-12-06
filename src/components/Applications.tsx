import { Wrench, Heart, Car, Wifi, CheckCircle, TrendingDown, Layers } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const coreBenefits = [
  {
    icon: CheckCircle,
    title: "Verifiable Uptime (Auditable Power)",
    description: "Utilizing cryptographic logging, every milliwatt delivered is recorded. This is essential for regulatory compliance and operational trust in high-stakes environments.",
  },
  {
    icon: TrendingDown,
    title: "Reduced OpEx (Battery-Free)",
    description: "Eliminate the need for routine battery swaps, charging infrastructure maintenance, and complex cable routing, drastically lowering long-term maintenance costs.",
  },
  {
    icon: Layers,
    title: "Design Freedom",
    description: "Enables slimmer devices, sealed electronics, and entirely new form factors (e.g., disposable sensors or implants) where batteries were previously a constraint.",
  },
];

const enterpriseApplications = [
  {
    icon: Wrench,
    title: "Industrial & Logistics",
    focus: "Enabling reliable operation in hazardous, remote, or high-volume environments.",
    solution: "Autonomous Sensor Networks",
    description: "License the IP for deployment of zero-maintenance IoT sensors that require no external power routing or battery swaps.",
    impact: "Drastic OpEx Reduction: Reduces sensor maintenance labor costs by up to 85% while maximizing operational integrity in remote or hazardous areas.",
  },
  {
    icon: Heart,
    title: "Medical & Healthcare",
    focus: "Guaranteeing power integrity and compliance for critical patient-facing devices.",
    solution: "Compliance-Grade Power",
    description: "Deploy verifiable, sealed power solutions for patient-monitoring and life-critical devices, enabling auditable power-trail compliance (essential for FDA-regulated systems).",
    impact: "Mitigate Compliance Risk & Downtime: Guarantees secure, continuous operation for critical devices, simplifies sterilization, and eliminates human-error charging failures.",
  },
  {
    icon: Car,
    title: "Automotive & Mobility",
    focus: "Solving the growing complexity of in-cabin electronics and enhancing user experience.",
    solution: "In-Cabin Cable Elimination",
    description: "License the IP to replace complex wiring harnesses by powering all in-cabin electronics, sensors, and diagnostics wirelessly and invisibly.",
    impact: "Lower Manufacturing Costs & Simplify Build: Reduces cost and weight associated with complex wiring, while standardizing the premium, cable-free power experience for consumers and autonomous sensors.",
  },
  {
    icon: Wifi,
    title: "IoT & Smart Cities",
    focus: "Deploying massive, scalable, self-sustaining sensor infrastructure.",
    solution: "Install-and-Forget Infrastructure",
    description: "The self-sustaining power standard for massive-scale sensor deployments, enabling cost-effective data collection where traditional power is impossible.",
    impact: "Scalable, Permanent Data: Enables dense, permanent sensor networks for traffic, safety, and air quality without the recurring operational cost of battery replacement.",
  },
];

const Applications = () => {
  return (
    <section id="applications" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              🏭 Enterprise Applications: <span className="text-primary">Scaling the AmbientSense AI Platform</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-4">
              <strong>The Royalty Engine: Unlocking New Revenue and Reducing OpEx.</strong> Our platform provides the verified, license-ready IP required to eliminate costly power constraints, driving new product categories and enabling digital transformation across high-value enterprise sectors.
            </p>
          </div>

          {/* Core Value Proposition */}
          <div className="mb-16 bg-card p-8 rounded-xl border-2 border-border">
            <h3 className="text-3xl font-bold mb-4 text-center text-foreground">Autonomy as a Service</h3>
            <p className="text-lg text-center text-muted-foreground mb-8 max-w-3xl mx-auto">
              Our technology provides a verified, persistent power layer that keeps critical devices online and reduces operational expenditure. We eliminate the hidden costs associated with battery maintenance, cable management, and downtime across vast enterprise ecosystems.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {coreBenefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div key={index} className="bg-secondary/30 p-6 rounded-lg">
                    <Icon className="w-10 h-10 text-primary mb-4" />
                    <h4 className="text-lg font-bold mb-2 text-foreground">{benefit.title}</h4>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sector-Specific Solutions */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold mb-8 text-center text-foreground">Sector-Specific Solutions (The Licensing Targets)</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {enterpriseApplications.map((app, index) => {
                const Icon = app.icon;
                return (
                  <Card
                    key={index}
                    className="p-8 bg-card border-2 border-border hover:border-primary transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,191,255,0.5)] group"
                  >
                    <div className="mb-6">
                      <Icon className="w-14 h-14 text-primary group-hover:scale-110 transition-all duration-300" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                      {app.title}
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-semibold text-muted-foreground uppercase mb-2">Focus</h4>
                        <p className="text-sm text-foreground leading-relaxed italic">{app.focus}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-primary uppercase mb-2">Solution: {app.solution}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{app.description}</p>
                      </div>
                      <div className="bg-primary/10 p-4 rounded-lg">
                        <h4 className="text-xs font-bold text-primary uppercase mb-2">Impact</h4>
                        <p className="text-sm text-foreground leading-relaxed">{app.impact}</p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-primary/20 to-accent/20 p-8 rounded-xl border-2 border-primary text-center">
            <h3 className="text-3xl font-bold mb-4 text-foreground">🤝 Begin Your Enterprise Integration</h3>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              Ready to eliminate battery constraints and achieve verified power autonomy in your product line?
            </p>
            <p className="text-base text-muted-foreground mb-6 max-w-2xl mx-auto">
              Contact our Strategic Licensing team to discuss a custom integration and royalty agreement.
            </p>
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              asChild
            >
              <a href="/partnership">
                Submit Strategic Partnership Inquiry
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Applications;
