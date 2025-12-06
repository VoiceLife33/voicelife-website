import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { CheckCircle2, FileText, Scale, Handshake, ShieldCheck } from "lucide-react";

const licensingKitSchema = z.object({
  name: z.string()
    .trim()
    .min(2, { message: "Name must be at least 2 characters" })
    .max(100, { message: "Name must be less than 100 characters" }),
  email: z.string()
    .trim()
    .email({ message: "Invalid email address" })
    .max(255, { message: "Email must be less than 255 characters" }),
  company: z.string()
    .trim()
    .min(2, { message: "Company name must be at least 2 characters" })
    .max(200, { message: "Company name must be less than 200 characters" }),
  phone: z.string()
    .trim()
    .min(10, { message: "Please enter a valid phone number" })
    .max(20, { message: "Phone number is too long" }),
  jobTitle: z.string()
    .trim()
    .max(100, { message: "Job title must be less than 100 characters" })
    .optional(),
  companySize: z.enum(["1-10", "11-50", "51-200", "201-500", "501-1000", "1000+"], {
    required_error: "Please select company size"
  }),
  industry: z.string()
    .trim()
    .min(2, { message: "Please specify your industry" })
    .max(100, { message: "Industry must be less than 100 characters" }),
  interestArea: z.enum(["oem-partnership", "technology-licensing", "distribution-rights", "co-development", "other"], {
    required_error: "Please select an area of interest"
  }),
  message: z.string()
    .trim()
    .max(1000, { message: "Message must be less than 1000 characters" })
    .optional(),
});

type LicensingKitFormData = z.infer<typeof licensingKitSchema>;

const RequestLicensingKitForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const form = useForm<LicensingKitFormData>({
    resolver: zodResolver(licensingKitSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      phone: "",
      jobTitle: "",
      industry: "",
      message: "",
    },
  });

  const onSubmit = async (data: LicensingKitFormData) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase.functions.invoke("request-licensing-kit", {
        body: data,
      });

      if (error) throw error;

      setIsSuccess(true);
      form.reset();
      toast({
        title: "Licensing Kit Request Submitted! 🎉",
        description: "Our partnership team will send you the complete licensing kit within 24 hours.",
      });
    } catch (error: any) {
      console.error("Error submitting licensing kit request:", error);
      toast({
        title: "Submission Failed",
        description: error.message || "Please try again or contact us directly at partnerships@ambient-energy.ai",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-primary to-primary/80 bg-clip-text text-transparent">
          Request Licensing Kit
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Access comprehensive documentation, technical specifications, and partnership opportunities for our wireless power technology.
        </p>
      </div>

      {/* What's Included */}
      <Card className="border-primary/20 bg-gradient-to-br from-card/95 to-card/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <FileText className="w-6 h-6 text-primary" />
            What's Included in the Licensing Kit
          </CardTitle>
          <CardDescription>Comprehensive documentation package for partnership evaluation</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-primary/10 p-2">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Technical Documentation</h3>
                  <p className="text-sm text-muted-foreground">
                    Detailed specifications, integration guides, and performance data for all products
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-primary/10 p-2">
                  <Scale className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Licensing Terms & Pricing</h3>
                  <p className="text-sm text-muted-foreground">
                    Flexible licensing models, pricing structures, and volume discounts
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-primary/10 p-2">
                  <Handshake className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Partnership Models</h3>
                  <p className="text-sm text-muted-foreground">
                    OEM partnerships, distribution rights, and co-development opportunities
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-primary/10 p-2">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Compliance & Certifications</h3>
                  <p className="text-sm text-muted-foreground">
                    FCC, CE, and industry certifications with regulatory compliance documentation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Licensing Kit Request Form */}
      <Card className="border-primary/20 shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Request Your Licensing Kit</CardTitle>
          <CardDescription>Complete the form below to receive the full licensing documentation package</CardDescription>
        </CardHeader>
        <CardContent>
          {isSuccess ? (
            <div className="text-center py-12 space-y-4">
              <CheckCircle2 className="w-16 h-16 text-primary mx-auto" />
              <h3 className="text-2xl font-bold text-foreground">Request Submitted Successfully!</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Thank you for your interest. Our partnerships team will send you the complete licensing kit within 24 hours.
              </p>
              <Button onClick={() => setIsSuccess(false)} variant="outline" className="mt-4">
                Submit Another Request
              </Button>
            </div>
          ) : (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Name */}
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="John Smith" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Email */}
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Work Email *</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john@company.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Company */}
                  <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Company Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="Acme Corporation" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Phone */}
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number *</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="+1 (555) 123-4567" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Job Title */}
                  <FormField
                    control={form.control}
                    name="jobTitle"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Job Title</FormLabel>
                        <FormControl>
                          <Input placeholder="VP of Business Development" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Company Size */}
                  <FormField
                    control={form.control}
                    name="companySize"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Company Size *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select company size" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="1-10">1-10 employees</SelectItem>
                            <SelectItem value="11-50">11-50 employees</SelectItem>
                            <SelectItem value="51-200">51-200 employees</SelectItem>
                            <SelectItem value="201-500">201-500 employees</SelectItem>
                            <SelectItem value="501-1000">501-1,000 employees</SelectItem>
                            <SelectItem value="1000+">1,000+ employees</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Industry */}
                  <FormField
                    control={form.control}
                    name="industry"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Industry *</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Healthcare, Manufacturing, IoT" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Interest Area */}
                  <FormField
                    control={form.control}
                    name="interestArea"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Area of Interest *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select area of interest" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="oem-partnership">OEM Partnership</SelectItem>
                            <SelectItem value="technology-licensing">Technology Licensing</SelectItem>
                            <SelectItem value="distribution-rights">Distribution Rights</SelectItem>
                            <SelectItem value="co-development">Co-Development</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Additional Message */}
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Additional Information (Optional)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us more about your partnership interests or specific requirements..."
                          className="min-h-[100px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full md:w-auto bg-gradient-to-r from-primary to-primary/80 hover:shadow-xl hover:shadow-primary/40"
                >
                  {isSubmitting ? "Submitting..." : "Request Licensing Kit"}
                </Button>
              </form>
            </Form>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default RequestLicensingKitForm;
