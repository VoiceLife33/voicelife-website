import { TrendingUp, Users, FileText, Zap } from "lucide-react";

const TractionMetrics = () => {
  const metrics = [
    {
      icon: FileText,
      value: "3",
      label: "Core IP Portfolio Confirmed",
      description: "USPTO-verified ownership of foundational patents (U.S. Patents 12,348,048, 12,199,445, and Allowed CIP Application 19/227,267)"
    },
    {
      icon: TrendingUp,
      value: "Active",
      label: "Enterprise Pipeline",
      description: "Strategic partnerships under development across multiple verticals"
    },
    {
      icon: Zap,
      value: "Strategic",
      label: "Partner Capital Programs",
      description: "Under discussion with technology partners, subject to final terms and execution"
    },
    {
      icon: Users,
      value: "Multi-Billion",
      label: "Addressable Market",
      description: "Professional Communications & Industrial IoT segments represent significant licensing opportunity"
    }
  ];

  return (
    <section 
      id="traction"
      className="py-16 bg-gradient-to-r from-primary/10 to-accent/10 border-y-2 border-primary/20"
      aria-labelledby="traction-heading"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block px-6 py-2 mb-6 rounded-full border-2 border-primary/50 bg-primary/10">
              <span className="text-primary font-semibold">Proven Traction</span>
            </div>
            <h2 id="traction-heading" className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Development Progress & <span className="text-primary">Strategic Foundation</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Verified IP ownership, active pilot initiatives, and market validation supporting technology commercialization path
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6" role="list">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <article
                  key={index}
                  role="listitem"
                  className="text-center p-8 bg-card/50 backdrop-blur-sm rounded-xl border-2 border-border hover:border-primary transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] group cursor-pointer transform hover:scale-105"
                  tabIndex={0}
                  aria-label={`${metric.label}: ${metric.value}. ${metric.description}`}
                >
                  <Icon className="w-12 h-12 text-primary mx-auto mb-4 group-hover:scale-110 transition-all duration-300" aria-hidden="true" />
                  <div className="text-5xl font-bold text-primary mb-2 group-hover:scale-110 transition-all duration-300">
                    {metric.value}
                  </div>
                  <div className="text-xl font-semibold text-foreground mb-2">
                    {metric.label}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {metric.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TractionMetrics;
