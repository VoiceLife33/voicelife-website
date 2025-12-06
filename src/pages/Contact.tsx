import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Mail, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-40 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-center text-foreground">
              Get in <span className="text-primary">Touch</span>
            </h1>
            <p className="text-xl text-center text-muted-foreground mb-12">
              We'd love to hear from you
            </p>

            {/* US HQ Corporate */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-foreground">US HQ Corporate</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 bg-card border-2 border-border hover:border-primary transition-all">
                  <h3 className="text-xl font-bold mb-2 text-foreground">CEO</h3>
                  <Button
                    variant="outline"
                    className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground w-full"
                    asChild
                  >
                    <a href="mailto:roberts@ambient-energy.ai">
                      roberts@ambient-energy.ai
                    </a>
                  </Button>
                </Card>


                <Card className="p-6 bg-card border-2 border-border hover:border-primary transition-all">
                  <h3 className="text-xl font-bold mb-2 text-foreground">Head of Global Sales & Operations</h3>
                  <Button
                    variant="outline"
                    className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground w-full"
                    asChild
                  >
                    <a href="mailto:cristianoc@ambient-energy.ai">
                      cristianoc@ambient-energy.ai
                    </a>
                  </Button>
                </Card>

                <Card className="p-6 bg-card border-2 border-border hover:border-primary transition-all">
                  <h3 className="text-xl font-bold mb-2 text-foreground">Investor Relations</h3>
                  <Button
                    variant="outline"
                    className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground w-full"
                    asChild
                  >
                    <a href="mailto:ir@ambient-energy.ai">
                      ir@ambient-energy.ai
                    </a>
                  </Button>
                </Card>
              </div>
            </div>

            {/* Global Contacts */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-foreground">Global</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 bg-card border-2 border-border hover:border-primary transition-all">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">🇧🇷</span>
                    <h3 className="text-xl font-bold text-foreground">Head of Brazilian Market</h3>
                  </div>
                  <Button
                    variant="outline"
                    className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground w-full"
                    asChild
                  >
                    <a href="mailto:roberti@ambient-energy.ai">
                      roberti@ambient-energy.ai
                    </a>
                  </Button>
                </Card>

                <Card className="p-6 bg-card border-2 border-border hover:border-primary transition-all">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">🇮🇳</span>
                    <h3 className="text-xl font-bold text-foreground">Head of Indian Market</h3>
                  </div>
                  <Button
                    variant="outline"
                    className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground w-full"
                    asChild
                  >
                    <a href="mailto:shankerd@ambient-energy.ai">
                      shankerd@ambient-energy.ai
                    </a>
                  </Button>
                </Card>

                <Card className="p-6 bg-card border-2 border-border hover:border-primary transition-all">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">🇺🇸</span>
                    <h3 className="text-xl font-bold text-foreground">Head of US Defense Market</h3>
                  </div>
                  <Button
                    variant="outline"
                    className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground w-full"
                    asChild
                  >
                    <a href="mailto:markk@ambient-energy.ai">
                      markk@ambient-energy.ai
                    </a>
                  </Button>
                </Card>

                <Card className="p-6 bg-card border-2 border-border hover:border-primary transition-all">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">🌍</span>
                    <h3 className="text-xl font-bold text-foreground">Head of Africa Market</h3>
                  </div>
                  <Button
                    variant="outline"
                    className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground w-full"
                    asChild
                  >
                    <a href="mailto:ridham@ambient-energy.ai">
                      ridham@ambient-energy.ai
                    </a>
                  </Button>
                </Card>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Button
                variant="outline"
                className="h-auto py-6 border-2 border-border hover:border-primary hover:bg-primary/10"
                asChild
              >
                <a href="/partnership" className="flex flex-col items-center gap-2 text-center">
                  <div className="text-2xl">🤝</div>
                  <div className="font-semibold text-foreground">Partnerships</div>
                  <div className="text-xs text-muted-foreground">Collaborate with us</div>
                </a>
              </Button>

              <Button
                variant="outline"
                className="h-auto py-6 border-2 border-border hover:border-primary hover:bg-primary/10"
                asChild
              >
                <a href="/powercoin-signup" className="flex flex-col items-center gap-2 text-center">
                  <div className="text-2xl">🧪</div>
                  <div className="font-semibold text-foreground">Testing Program</div>
                  <div className="text-xs text-muted-foreground">Join AmbientConnect X1 trials</div>
                </a>
              </Button>

              <Button
                variant="outline"
                className="h-auto py-6 border-2 border-border hover:border-primary hover:bg-primary/10"
                asChild
              >
                <a href="/investor" className="flex flex-col items-center gap-2 text-center">
                  <div className="text-2xl">💼</div>
                  <div className="font-semibold text-foreground">Investment</div>
                  <div className="text-xs text-muted-foreground">Explore opportunities</div>
                </a>
              </Button>
            </div>

            <div className="mt-12 bg-card p-8 rounded-xl border-2 border-border text-center">
              <h3 className="text-2xl font-bold mb-4 text-foreground">Office Location</h3>
              <p className="text-muted-foreground">
                Ambient Energy AI<br />
                Dubai, United Arab Emirates
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
