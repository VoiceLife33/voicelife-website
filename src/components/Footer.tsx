import { Mail, Phone, MapPin, Youtube, Twitter, Linkedin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer id="contact" className="py-16 bg-background border-t border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto" id="download">
          <h2 className="text-3xl font-bold mb-4 text-center text-foreground">Get Started</h2>
          <p className="text-center text-muted-foreground mb-8">
            Download our Lite Paper, explore partnership opportunities, or reach out to our team.
          </p>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Button
              variant="outline"
              className="h-auto py-6 border-2 border-border hover:border-primary hover:bg-primary/10 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,191,255,0.4)] transform hover:scale-105 group"
              asChild
            >
              <a href="https://antennae-whitepaper.ambient-energy.ai/" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 text-center">
                <div className="text-2xl group-hover:scale-110 transition-all duration-300">📄</div>
                <div className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">Preview White Paper</div>
                <div className="text-xs text-muted-foreground">Full technical overview</div>
              </a>
            </Button>
            <Button
              variant="outline"
              className="h-auto py-6 border-2 border-border hover:border-primary hover:bg-primary/10 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,191,255,0.4)] transform hover:scale-105 group"
              asChild
            >
              <a href="/partnership" className="flex flex-col items-center gap-2 text-center">
                <div className="text-2xl group-hover:scale-110 transition-all duration-300">🤝</div>
                <div className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">Partner With Us</div>
                <div className="text-xs text-muted-foreground">Engineering & manufacturing</div>
              </a>
            </Button>
            <Button
              variant="outline"
              className="h-auto py-6 border-2 border-border hover:border-primary hover:bg-primary/10 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,191,255,0.4)] transform hover:scale-105 group"
              asChild
            >
              <a href="/contact" className="flex flex-col items-center gap-2 text-center">
                <div className="text-2xl group-hover:scale-110 transition-all duration-300">📧</div>
                <div className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">Contact Us</div>
                <div className="text-xs text-muted-foreground">General inquiries</div>
              </a>
            </Button>
          </div>

          <h3 className="text-2xl font-bold mb-6 text-center text-foreground">Contact</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <Button
              variant="outline"
              className="h-auto py-6 border-2 border-border hover:border-primary hover:bg-primary/10 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,191,255,0.4)] transform hover:scale-105 group"
              asChild
            >
              <a href="mailto:info@ambient-energy.ai?subject=Strategic%20Partnership%20Inquiry" className="flex items-center gap-3">
                <Mail className="w-6 h-6 text-primary group-hover:scale-110 transition-all duration-300" />
                <div className="text-left">
                  <div className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">Strategic Partnerships & Licensing</div>
                  <div className="text-sm text-muted-foreground">info@ambient-energy.ai</div>
                </div>
              </a>
            </Button>
            <Button
              variant="outline"
              className="h-auto py-6 border-2 border-border hover:border-primary hover:bg-primary/10 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,191,255,0.4)] transform hover:scale-105 group"
              asChild
            >
              <a href="mailto:info@ambient-energy.ai?subject=Investor%20Relations%20Inquiry" className="flex items-center gap-3">
                <Mail className="w-6 h-6 text-primary group-hover:scale-110 transition-all duration-300" />
                <div className="text-left">
                  <div className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">Investor Relations & M&A</div>
                  <div className="text-sm text-muted-foreground">info@ambient-energy.ai</div>
                </div>
              </a>
            </Button>
          </div>
          <div className="mt-12 grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-foreground">Contact Information</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Phone className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                  <a href="tel:+18885022338" className="hover:text-primary transition-colors">
                    Toll Free: +1 (888) 502-2338
                  </a>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                  <span>Registered Office (DE): 16192 Coastal Highway, Lewes, DE 19958</span>
                </div>
                <div className="flex items-start gap-2">
                  <Mail className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                  <a href="mailto:cristianoc@ambient-energy.ai" className="hover:text-primary transition-colors">
                    cristianoc@ambient-energy.ai
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-foreground">Connect With Us</h4>
              <div className="flex gap-4">
                <a 
                  href="https://twitter.com/AmbientEnergyAI" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="X (Twitter)"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.instagram.com/ambient-energy.ai" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.linkedin.com/company/ambient-energyai/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.youtube.com/@Ambient-EnergyAI" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
              <div className="flex flex-wrap gap-4 text-sm">
                <a 
                  href="/tech#download" 
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Technical Library
                </a>
                <a 
                  href="/regulatory-status" 
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Regulatory Status
                </a>
                <a 
                  href="/privacy" 
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Privacy Policy
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-border space-y-4 text-center">
            <p className="text-xs text-muted-foreground italic max-w-4xl mx-auto leading-relaxed">
              This email and any attachments thereto may contain private, confidential, and privileged material for the sole use of the intended recipient. Any review, copying, or distribution of this email (or any attachments thereto) by others is strictly prohibited. If you are not the intended recipient, please contact the sender immediately and permanently delete the original and any copies of this email and any attachments thereto.
            </p>
            <p className="text-xs text-muted-foreground italic max-w-3xl mx-auto">
              This site includes forward-looking statements subject to risks and uncertainties; actual results may differ. 
              This content is informational only and not an offer to sell or a solicitation to buy any security.
            </p>
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Ambient Energy AI. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
