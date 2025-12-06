import { Cloud, Shield, Globe, Zap } from "lucide-react";
import { Button } from "./ui/button";

const GooglePartnership = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-background via-primary/5 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header Badge */}
          <div className="text-center mb-8">
            <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4 border border-primary/20">
              Latest Partnership Announcement
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Powered by <span className="gradient-text">Google Cloud</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Strategic partnership with Google Cloud's Apigee API Management to build the central nervous system for our global wireless energy network
            </p>
          </div>

          {/* Partnership Card */}
          <div className="bg-card border-2 border-primary/30 rounded-2xl p-8 md:p-12 mb-8 hover:border-primary transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,191,255,0.3)]">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  Enterprise-Grade Infrastructure at Planetary Scale
                </h3>
                <p className="text-muted-foreground mb-6">
                  Google Cloud's Apigee platform provides the secure, scalable foundation to manage billions of real-time transactions across our satellite-to-ground wireless power grid.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground">Enterprise-Grade Security</p>
                      <p className="text-sm text-muted-foreground">Multi-layered protection from satellites to end devices</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Globe className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground">99.99% Uptime Guarantee</p>
                      <p className="text-sm text-muted-foreground">Global scale managing billions of transactions</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Zap className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground">90-Day OEM Integration</p>
                      <p className="text-sm text-muted-foreground">Full-featured developer portal for partners</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative rounded-xl overflow-hidden border-2 border-primary/30 shadow-[0_0_60px_rgba(59,130,246,0.4)] transition-all duration-500 hover:border-primary/50 hover:shadow-[0_0_80px_rgba(59,130,246,0.6)]">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src="https://storage.googleapis.com/ambient-energy/Product/APIGEE/grok-video-92e2c286-3419-4b71-abd1-2340cd5fecd5.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="bg-card p-6 rounded-xl border border-border hover:border-primary transition-all">
              <Shield className="w-10 h-10 text-primary mb-3" />
              <h4 className="font-bold text-foreground mb-2">Secure Infrastructure</h4>
              <p className="text-sm text-muted-foreground">Multi-layered security across the entire network</p>
            </div>
            <div className="bg-card p-6 rounded-xl border border-border hover:border-primary transition-all">
              <Globe className="w-10 h-10 text-primary mb-3" />
              <h4 className="font-bold text-foreground mb-2">Global Scale</h4>
              <p className="text-sm text-muted-foreground">Seamless management of billions of devices</p>
            </div>
            <div className="bg-card p-6 rounded-xl border border-border hover:border-primary transition-all">
              <Cloud className="w-10 h-10 text-primary mb-3" />
              <h4 className="font-bold text-foreground mb-2">Partner Ecosystem</h4>
              <p className="text-sm text-muted-foreground">Secure developer portal for OEM integration</p>
            </div>
            <div className="bg-card p-6 rounded-xl border border-border hover:border-primary transition-all">
              <Zap className="w-10 h-10 text-primary mb-3" />
              <h4 className="font-bold text-foreground mb-2">Core Innovation</h4>
              <p className="text-sm text-muted-foreground">Focus on AI algorithms while Apigee manages infrastructure</p>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={() => window.location.href = '/news'}
            >
              Read Full Press Release
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GooglePartnership;
