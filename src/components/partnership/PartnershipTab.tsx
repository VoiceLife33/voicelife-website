import { Handshake, Factory, Cpu } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useState } from "react";

const partnershipSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Invalid email address").max(255, "Email must be less than 255 characters"),
  phone: z.string().trim().min(1, "Phone number is required").max(20, "Phone number must be less than 20 characters"),
  company: z.string().trim().min(1, "Company name is required").max(100, "Company name must be less than 100 characters"),
  partnershipType: z.string().min(1, "Please select a partnership type"),
  message: z.string().trim().min(1, "Message is required").max(1000, "Message must be less than 1000 characters"),
});

type PartnershipFormData = z.infer<typeof partnershipSchema>;

const PartnershipTab = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<PartnershipFormData>({
    resolver: zodResolver(partnershipSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      company: "",
      partnershipType: "",
      message: "",
    },
  });

  const onSubmit = async (data: PartnershipFormData) => {
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Partnership inquiry:", data);
      toast.success("Partnership inquiry submitted successfully! We'll be in touch soon.");
      setIsSuccess(true);
      form.reset();
    } catch (error) {
      toast.error("Failed to submit partnership inquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const partnerTypes = [
    {
      icon: Cpu,
      title: "AI Software Licensing Partners",
      description: "Energy harvesting companies (solar panels, RF harvesters, battery management) seeking to license AmbientSense AI algorithms to make their products 20% more efficient—decoupled from our hardware.",
    },
    {
      icon: Factory,
      title: "Data & Analytics Partners",
      description: "Telecom operators and satellite providers interested in accessing our high-fidelity spectrum data (RF, 5G, Satellite coverage maps) via API subscription for network optimization.",
    },
    {
      icon: Handshake,
      title: "OEM Integration Partners",
      description: "Device manufacturers (Industrial IoT, Medical Devices, Automotive, Smart Cities) integrating the AmbientSense AI platform into their hardware for continuous wireless power and predictive analytics.",
    },
  ];

  return (
    <div className="space-y-12">
      {/* Partnership Opportunities Section */}
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We collaborate with strategic partners who share our vision for ambient energy infrastructure.
            Our partnerships unlock new markets, accelerate deployment, and drive innovation across the wireless power ecosystem.
          </p>
        </div>

        {/* Partner Types Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {partnerTypes.map((partner, idx) => {
            const Icon = partner.icon;
            return (
              <Card key={idx} className="p-6 bg-card/60 border-border hover:border-primary/50 transition-colors">
                <Icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-3">{partner.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {partner.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Partnership Benefits */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-center">Partnership Benefits</h2>
        <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
          <Card className="p-5 bg-card/60 border-border">
            <h3 className="font-semibold mb-2">Market Access</h3>
            <p className="text-sm text-muted-foreground">
              Joint go-to-market strategies and access to established distribution networks in key industrial and IoT sectors.
            </p>
          </Card>
          <Card className="p-5 bg-card/60 border-border">
            <h3 className="font-semibold mb-2">Technical Support</h3>
            <p className="text-sm text-muted-foreground">
              Dedicated engineering resources, integration assistance, and early access to roadmap developments.
            </p>
          </Card>
          <Card className="p-5 bg-card/60 border-border">
            <h3 className="font-semibold mb-2">AI Licensing Revenue</h3>
            <p className="text-sm text-muted-foreground">
              Per-unit royalties for AI software integration, API access fees for spectrum data, and premium ESG audit tier subscriptions.
            </p>
          </Card>
          <Card className="p-5 bg-card/60 border-border">
            <h3 className="font-semibold mb-2">Developer Ecosystem Access</h3>
            <p className="text-sm text-muted-foreground">
              Early API access to AmbientSense platform, developer tools, and app marketplace opportunities for third-party energy management solutions.
            </p>
          </Card>
        </div>
      </div>

      {/* Contact Form */}
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-semibold text-center mb-8">Express Your Interest</h2>
        
        {isSuccess ? (
          <Card className="p-8 text-center bg-emerald-400/5 border-emerald-400/40">
            <h3 className="text-xl font-semibold text-emerald-300 mb-2">
              Thank You for Your Interest!
            </h3>
            <p className="text-muted-foreground">
              We've received your partnership inquiry and will be in touch within 2 business days.
            </p>
            <Button 
              onClick={() => setIsSuccess(false)} 
              variant="outline" 
              className="mt-6"
            >
              Submit Another Inquiry
            </Button>
          </Card>
        ) : (
          <Card className="p-8 bg-card/60 border-border">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email *</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john@company.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number *</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="+1 (555) 000-0000" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Company *</FormLabel>
                        <FormControl>
                          <Input placeholder="Company Name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="partnershipType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Partnership Interest *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select partnership type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="ai-software">AI Software Licensing (License our algorithms)</SelectItem>
                          <SelectItem value="data-analytics">Data & Analytics Partnership (Spectrum data API subscription)</SelectItem>
                          <SelectItem value="oem-integration">OEM Integration Partner (Hardware integration)</SelectItem>
                          <SelectItem value="developer-api">Developer API Platform Access (Enterprise volume)</SelectItem>
                          <SelectItem value="esg-audit">ESG Audit & Compliance Partnership</SelectItem>
                          <SelectItem value="other">Other Partnership Opportunity</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message *</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell us about your organization and partnership interests..."
                          className="min-h-[120px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Partnership Inquiry"}
                </Button>
              </form>
            </Form>
          </Card>
        )}

        <p className="text-xs text-muted-foreground text-center mt-6">
          * By submitting this form, you acknowledge that your information will be used in accordance with our privacy policy
          and will be shared only with relevant partnership evaluation teams. We do not share partnership inquiries with third parties.
        </p>
      </div>
    </div>
  );
};

export default PartnershipTab;
