import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { CheckCircle2, Calendar, FileText, Users } from "lucide-react";

const bookingSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Invalid email address").max(255, "Email must be less than 255 characters"),
  company: z.string().trim().min(1, "Company name is required").max(200, "Company name must be less than 200 characters"),
  phone: z.string().trim().min(10, "Phone number must be at least 10 characters").max(20, "Phone number must be less than 20 characters"),
  message: z.string().trim().max(1000, "Message must be less than 1000 characters").optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

const BookTechnicalReviewForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    
    try {
      const { error } = await supabase.functions.invoke("book-technical-review", {
        body: {
          name: data.name,
          email: data.email,
          company: data.company,
          phone: data.phone,
          message: data.message,
        },
      });

      if (error) throw error;

      setIsSuccess(true);
      toast({
        title: "Request Submitted!",
        description: "Our technical team will contact you within 24-48 hours.",
      });
      
      form.reset();
    } catch (error: any) {
      console.error("Error submitting technical review request:", error);
      toast({
        title: "Submission Failed",
        description: error.message || "Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Book a Technical Review
          </h1>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto">
            Schedule a comprehensive technical consultation with our engineering team to explore how AmbientEnergy technology can transform your operations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* What to Expect Card */}
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Calendar className="w-5 h-5 text-primary" />
                What to Expect
              </CardTitle>
              <CardDescription>Your technical review session includes:</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">1-Hour Deep Dive Session</p>
                  <p className="text-sm text-slate-400">Comprehensive technical walkthrough with our engineers</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Custom Implementation Plan</p>
                  <p className="text-sm text-slate-400">Tailored integration strategy for your use case</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Performance Projections</p>
                  <p className="text-sm text-slate-400">Detailed efficiency and ROI analysis</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Q&A with Expert Team</p>
                  <p className="text-sm text-slate-400">Direct access to our technical leadership</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Booking Form Card */}
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <FileText className="w-5 h-5 text-primary" />
                Request Your Session
              </CardTitle>
              <CardDescription>Fill out the form below and we'll be in touch shortly</CardDescription>
            </CardHeader>
            <CardContent>
              {isSuccess ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Request Received!</h3>
                  <p className="text-slate-300 mb-6">
                    Our technical team will reach out within 24-48 hours to schedule your session.
                  </p>
                  <Button 
                    onClick={() => setIsSuccess(false)}
                    variant="outline"
                  >
                    Submit Another Request
                  </Button>
                </div>
              ) : (
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      {...form.register("name")}
                      placeholder="John Doe"
                      className="mt-1"
                    />
                    {form.formState.errors.name && (
                      <p className="text-sm text-red-500 mt-1">{form.formState.errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      {...form.register("email")}
                      placeholder="john@company.com"
                      className="mt-1"
                    />
                    {form.formState.errors.email && (
                      <p className="text-sm text-red-500 mt-1">{form.formState.errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="company">Company *</Label>
                    <Input
                      id="company"
                      {...form.register("company")}
                      placeholder="Acme Corporation"
                      className="mt-1"
                    />
                    {form.formState.errors.company && (
                      <p className="text-sm text-red-500 mt-1">{form.formState.errors.company.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      {...form.register("phone")}
                      placeholder="+1 (555) 123-4567"
                      className="mt-1"
                    />
                    {form.formState.errors.phone && (
                      <p className="text-sm text-red-500 mt-1">{form.formState.errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="message">Additional Information (Optional)</Label>
                    <Textarea
                      id="message"
                      {...form.register("message")}
                      placeholder="Tell us about your use case or specific technical questions..."
                      className="mt-1 min-h-[100px]"
                    />
                    {form.formState.errors.message && (
                      <p className="text-sm text-red-500 mt-1">{form.formState.errors.message.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Book Technical Review"}
                  </Button>

                  <p className="text-xs text-slate-400 text-center">
                    By submitting, you agree to be contacted by our technical team regarding your request.
                  </p>
                </form>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Additional Info Section */}
        <div className="mt-12 max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-primary/10 to-blue-500/5 border-primary/20">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <Users className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold mb-2">Who Should Book?</h3>
                  <p className="text-slate-300 mb-3">
                    Technical reviews are ideal for engineering teams, product managers, and decision-makers evaluating wireless power solutions for:
                  </p>
                  <ul className="space-y-1 text-sm text-slate-400">
                    <li>• IoT and edge computing deployments</li>
                    <li>• Mission-critical infrastructure</li>
                    <li>• Remote and hard-to-reach installations</li>
                    <li>• Large-scale device networks</li>
                    <li>• Custom integration requirements</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default BookTechnicalReviewForm;
