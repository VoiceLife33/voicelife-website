import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Zap, Users, CheckCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const signupSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Invalid email address").max(255, "Email must be less than 255 characters"),
});

type SignupFormData = z.infer<typeof signupSchema>;

const JoinTestingGroup = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const form = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  const onSubmit = async (data: SignupFormData) => {
    setIsSubmitting(true);

    try {
      const response = await supabase.functions.invoke('join-waitlist', {
        body: data
      });

      const responseData = response.data;
      const error = response.error;

      // Check for network/invocation errors
      if (error) {
        console.error("Function invocation error:", error);
        toast({
          title: "Connection Error",
          description: "Unable to reach the server. Please check your connection and try again.",
          variant: "destructive",
        });
        return;
      }

      // Check if response contains an error message
      if (responseData && typeof responseData === 'object' && 'error' in responseData) {
        const errorMessage = String(responseData.error);
        toast({
          title: "Unable to Join",
          description: errorMessage,
          variant: "destructive",
        });
        return;
      }

      // Check if this email was already registered
      if (responseData?.alreadyRegistered) {
        toast({
          title: "Already Registered",
          description: "This email is already on the waitlist. Check your inbox for our confirmation email.",
        });
        form.reset();
        return;
      }

      // Success case
      toast({
        title: "Welcome to the Waitlist!",
        description: "Check your email for confirmation. We'll keep you updated on our progress!",
      });

      setIsSuccess(true);
      form.reset();
    } catch (error: any) {
      console.error("Unexpected error in onSubmit:", error);
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="join-testing" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4 border border-primary/30">
              <Zap className="w-5 h-5 text-primary" />
              <span className="text-sm font-semibold text-primary">Join the Waitlist</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Join the <span className="text-primary">Waitlist</span>
            </h2>
            
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Be among the first to experience the future of wireless power. Join our exclusive waitlist for early access to new products and updates.
            </p>
            
            {/* Info Notice */}
            <div className="bg-blue-950/30 border border-blue-500/30 rounded-xl p-5 mt-6 max-w-3xl mx-auto backdrop-blur-sm">
              <div className="flex gap-3 items-start">
                <div className="flex-shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-blue-300 mb-1">Get Notified First</p>
                  <p className="text-xs text-blue-200/90 leading-relaxed">
                    Join our waitlist to receive exclusive updates about new products, technology advances, and early access opportunities. Be part of the wireless power revolution.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Benefits Card */}
            <Card className="border-2 hover:border-primary transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  Why Join the Waitlist?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                  <p className="text-sm"><strong>Early Access:</strong> Be first to know about new product launches and features.</p>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                  <p className="text-sm"><strong>Exclusive Updates:</strong> Get insider information about our wireless power technology.</p>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                  <p className="text-sm"><strong>Priority Access:</strong> Join the waitlist to secure your spot for future releases.</p>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                  <p className="text-sm"><strong>Stay Informed:</strong> Receive updates on partnerships, technology advances, and more.</p>
                </div>
              </CardContent>
            </Card>

            {/* Form Card */}
            <Card className="border-2 hover:border-primary transition-all duration-300">
              <CardHeader>
                <CardTitle>Join the Waitlist</CardTitle>
                <CardDescription>
                  Enter your information below to join our exclusive waitlist.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isSuccess ? (
                  <div className="text-center py-8 space-y-4">
                    <CheckCircle className="w-16 h-16 text-primary mx-auto" />
                    <h3 className="text-xl font-semibold">You're on the list!</h3>
                    <p className="text-muted-foreground">
                      Check your email for confirmation. We'll keep you updated with the latest news and early access opportunities!
                    </p>
                    <Button onClick={() => setIsSuccess(false)} variant="outline">
                      Add Another Email
                    </Button>
                  </div>
                ) : (
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="name"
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
                            <FormLabel>Email Address *</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="john@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button type="submit" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? "Joining..." : "Join Waitlist"}
                      </Button>
                    </form>
                  </Form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Disclaimer */}
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground text-center">
                By joining our waitlist, you agree to receive updates from Ambient Energy AI about new products and features.
                Your information will be kept confidential and used in accordance with our Privacy Policy.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default JoinTestingGroup;
