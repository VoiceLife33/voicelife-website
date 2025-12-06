import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const PowerCoinSignup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    device: "",
    location: "",
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Application Submitted!",
      description: "We'll contact you soon with next steps for the AmbientConnect X1 testing program.",
    });
    setFormData({ name: "", email: "", phone: "", device: "", location: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-40 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Zap className="w-16 h-16 text-primary mx-auto mb-4" />
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
                AmbientConnect X1 <span className="text-primary">Testing Program</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Be among the first to experience wireless ambient power technology
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="p-6 bg-card border-2 border-border">
                <h2 className="text-2xl font-bold mb-4 text-foreground">What You'll Get</h2>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">AmbientConnect X1 prototype device</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">Early access to technology</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">Technical support team</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">Direct feedback channel</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-6 bg-card border-2 border-border">
                <h2 className="text-2xl font-bold mb-4 text-foreground">What We Need</h2>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">Regular usage and feedback</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">Performance data sharing</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">Testing commitment (3 months)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">NDA agreement</span>
                  </li>
                </ul>
              </Card>
            </div>

            <Card className="p-8 bg-card border-2 border-primary">
              <h2 className="text-3xl font-bold mb-6 text-center text-foreground">
                Apply for Testing Program
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name" className="text-foreground">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="mt-2 bg-background border-border text-foreground"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-foreground">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="mt-2 bg-background border-border text-foreground"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="phone" className="text-foreground">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="mt-2 bg-background border-border text-foreground"
                    />
                  </div>
                  <div>
                    <Label htmlFor="device" className="text-foreground">Primary Device *</Label>
                    <Input
                      id="device"
                      name="device"
                      type="text"
                      required
                      placeholder="e.g., iPhone 15 Pro"
                      value={formData.device}
                      onChange={handleChange}
                      className="mt-2 bg-background border-border text-foreground"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="location" className="text-foreground">Location (City, Country) *</Label>
                  <Input
                    id="location"
                    name="location"
                    type="text"
                    required
                    placeholder="e.g., Dubai, UAE"
                    value={formData.location}
                    onChange={handleChange}
                    className="mt-2 bg-background border-border text-foreground"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Submit Application
                </Button>

                <p className="text-sm text-muted-foreground text-center">
                  * Applications are reviewed on a rolling basis. We'll contact qualified candidates 
                  within 2-3 weeks.
                </p>
              </form>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PowerCoinSignup;
