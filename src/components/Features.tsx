import { Check, Satellite, Battery, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const SectionTitle = ({ kicker, title, sub }: { kicker: string; title: string; sub: string }) => (
  <header className="text-center mb-12 max-w-3xl mx-auto px-4">
    <p className="text-primary font-semibold mb-2">{kicker}</p>
    <h2 id="features-heading" className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
    <p className="text-muted-foreground">{sub}</p>
  </header>
);

const valueProps = [
  {
    icon: Satellite,
    title: "Persistent Communications Uplink",
    body: "Hardware designed for direct satellite connectivity integration, ensuring reachability far beyond conventional cellular networks."
  },
  {
    icon: Battery,
    title: "Ambient Energy Augmentation",
    body: "Seamless energy harvesting extends device operational life by supplementing the existing battery architecture."
  },
  {
    icon: Shield,
    title: "Professional-Grade Environmental Hardening",
    body: "Engineering designed to withstand extreme conditions and deliver consistent, auditable performance."
  }
];

const technicalSpecs = [
  "Integration Ready: Seamless integration with core satellite communications protocols",
  "Form Factor: Ultra-thin design optimized for minimal integration impact",
  "Power Orchestration: AI-optimized power management system for verifiable, safe energy delivery",
  "Operational Integrity: Real-time monitoring and logging of power sessions and environmental conditions",
  "Durability Rating: Weather-resistant construction (IP67 rated)",
  "Thermal Range: Wide operational thermal range (-20°C to 60°C)"
];

const Features = () => {
  return (
    <section 
      id="features" 
      className="py-20 bg-muted/30"
      aria-labelledby="features-heading"
    >
      <SectionTitle
        kicker="AmbientCharge X1: Guaranteeing Uptime in Critical Environments"
        title="Strategic Reliability for Critical Communications"
        sub="The AmbientConnect X1 Reference Design is engineered to meet the stringent demands of industrial and professional deployments. Its capabilities define the standards for integration success in harsh, off-grid environments."
      />

      {/* Top 3 value props */}
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-6">
        {valueProps.map((v, i) => (
          <Card key={i} className="rounded-2xl hover-lift" tabIndex={0}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <v.icon className="w-5 h-5 text-primary" aria-hidden="true" />
                <CardTitle className="text-lg">{v.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{v.body}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Technical Specifications + Safety */}
      <div className="max-w-5xl mx-auto px-4 mt-12 grid md:grid-cols-2 gap-6 items-start">
        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <h3 className="text-xl font-semibold">X1 Technical Specifications</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {technicalSpecs.map((b, i) => (
              <li key={i} className="flex items-start gap-2">
                <Check className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <h3 className="text-xl font-semibold">Enterprise Trust & Compliance</h3>
          <p className="text-sm text-muted-foreground mt-3 mb-3">
            Consent-first operation with real-time status monitoring and device-level safety limits. Cryptographic session logging provides auditable compliance for regulated industries.
          </p>
          <p className="text-sm text-muted-foreground">
            Data stays on-device by default. Optional enterprise telemetry is available for fleet management deployments.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Features;
