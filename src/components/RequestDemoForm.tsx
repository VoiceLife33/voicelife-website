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
import { CheckCircle2, Building2, Users, Zap, Target } from "lucide-react";

const demoRequestSchema = z.object({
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
  useCase: z.string()
    .trim()
    .min(10, { message: "Please describe your use case (at least 10 characters)" })
    .max(1000, { message: "Use case description must be less than 1000 characters" }),
  timeline: z.enum(["immediate", "1-3-months", "3-6-months", "6-12-months", "exploring"], {
    required_error: "Please select a timeline"
  }),
});

type DemoRequestFormData = z.infer<typeof demoRequestSchema>;

const RequestDemoForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const form = useForm<DemoRequestFormData>({
    resolver: zodResolver(demoRequestSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      phone: "",
      jobTitle: "",
      industry: "",
      useCase: "",
    },
  });

  const onSubmit = async (data: DemoRequestFormData) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase.functions.invoke("request-demo", {
        body: data,
      });

      if (error) throw error;

      setIsSuccess(true);
      form.reset();
      toast({
        title: "Demo Request Submitted! 🎉",
        description: "Our team will contact you within 24 hours to schedule your personalized demo.",
      });
    } catch (error: any) {
      console.error("Error submitting demo request:", error);
      toast({
        title: "Submission Failed",
        description: error.message || "Please try again or contact us directly at roberts@ambient-energy.ai",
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
          Request a Live Demo
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Experience our wireless power technology firsthand. Schedule a personalized demonstration with our engineering team.
        </p>
      </div>

      {/* What to Expect */}
      <Card className="border-primary/20 bg-gradient-to-br from-card/95 to-card/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Zap className="w-6 h-6 text-primary" />
            What to Expect in Your Demo
          </CardTitle>
          <CardDescription>45-60 minute personalized session with our technical team</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-primary/10 p-2">
                  <Target className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Live Technology Showcase</h3>
                  <p className="text-sm text-muted-foreground">
                    See our AmbientCharge X1 and AmbientConnect X1 in action with real-time performance metrics
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-primary/10 p-2">
                  <Building2 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Custom Use Case Discussion</h3>
                  <p className="text-sm text-muted-foreground">
                    Detailed analysis of how our technology fits your specific requirements
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-primary/10 p-2">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Q&A with Engineers</h3>
                  <p className="text-sm text-muted-foreground">
                    Direct access to our technical team for in-depth technical discussions
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-primary/10 p-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Integration Roadmap</h3>
                  <p className="text-sm text-muted-foreground">
                    Clear next steps for pilot programs and production integration
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Demo Request Form */}
      <Card className="border-primary/20 shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Schedule Your Demo</CardTitle>
          <CardDescription>Fill out the form below and we'll contact you within 24 hours</CardDescription>
        </CardHeader>
        <CardContent>
          {isSuccess ? (
            <div className="text-center py-12 space-y-4">
              <CheckCircle2 className="w-16 h-16 text-primary mx-auto" />
              <h3 className="text-2xl font-bold text-foreground">Request Submitted Successfully!</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Thank you for your interest. Our team will reach out within 24 hours to schedule your personalized demo.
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
                          <Input placeholder="Chief Technology Officer" {...field} />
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

                  {/* Timeline */}
                  <FormField
                    control={form.control}
                    name="timeline"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Implementation Timeline *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select timeline" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="immediate">Immediate (within 1 month)</SelectItem>
                            <SelectItem value="1-3-months">1-3 months</SelectItem>
                            <SelectItem value="3-6-months">3-6 months</SelectItem>
                            <SelectItem value="6-12-months">6-12 months</SelectItem>
                            <SelectItem value="exploring">Just exploring</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Use Case */}
                <FormField
                  control={form.control}
                  name="useCase"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Describe Your Use Case *</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us about your specific application, power requirements, environment, and any technical constraints..."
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
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full md:w-auto bg-gradient-to-r from-primary to-primary/80 hover:shadow-xl hover:shadow-primary/40"
                >
                  {isSubmitting ? "Submitting..." : "Request Demo"}
                </Button>
              </form>
            </Form>
          )}
        </CardContent>
      </Card>

      {/* Who Should Request */}
      <Card className="border-primary/10 bg-muted/30">
        <CardHeader>
          <CardTitle className="text-xl">Who Should Request a Demo?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <h4 className="font-semibold text-primary">Enterprise Decision Makers</h4>
              <p className="text-sm text-muted-foreground">
                CTOs, VPs of Engineering, and Product Managers evaluating wireless power solutions
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-primary">Product Development Teams</h4>
              <p className="text-sm text-muted-foreground">
                Teams designing IoT devices, wearables, or infrastructure requiring continuous power
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-primary">Strategic Partners</h4>
              <p className="text-sm text-muted-foreground">
                Companies interested in licensing, OEM partnerships, or co-development opportunities
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RequestDemoForm;
