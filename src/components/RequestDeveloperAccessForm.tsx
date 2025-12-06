import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { supabase } from "@/integrations/supabase/client";

const developerAccessSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  company: z.string().trim().min(1, "Company name is required").max(100),
  phone: z.string().trim().min(1, "Phone number is required").max(20),
  apiTier: z.string().min(1, "Please select an API tier"),
  useCase: z.string().trim().min(1, "Please describe your use case").max(1000),
  expectedVolume: z.string().min(1, "Please select expected volume"),
});

type DeveloperAccessFormData = z.infer<typeof developerAccessSchema>;

const RequestDeveloperAccessForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<DeveloperAccessFormData>({
    resolver: zodResolver(developerAccessSchema),
    defaultValues: {
      fullName: "",
      email: "",
      company: "",
      phone: "",
      apiTier: "",
      useCase: "",
      expectedVolume: "",
    },
  });

  const onSubmit = async (data: DeveloperAccessFormData) => {
    setIsSubmitting(true);
    try {
      const { data: functionData, error: functionError } = await supabase.functions.invoke(
        'request-developer-access',
        {
          body: {
            fullName: data.fullName,
            email: data.email,
            company: data.company,
            phone: data.phone,
            apiTier: data.apiTier,
            expectedVolume: data.expectedVolume,
            useCase: data.useCase,
          }
        }
      );

      if (functionError) throw functionError;
      
      toast.success("API access request submitted! Check your email for confirmation.");
      setIsSuccess(true);
      form.reset();
    } catch (error) {
      console.error('Error submitting request:', error);
      toast.error("Failed to submit request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <Card className="p-8 text-center bg-emerald-400/5 border-emerald-400/40">
        <h3 className="text-xl font-semibold text-emerald-300 mb-2">
          Request Received!
        </h3>
        <p className="text-muted-foreground mb-4">
          Our developer relations team will review your request and contact you within 24 hours with API credentials and onboarding details.
        </p>
        <Button 
          onClick={() => setIsSuccess(false)} 
          variant="outline" 
          className="mt-4"
        >
          Submit Another Request
        </Button>
      </Card>
    );
  }

  return (
    <Card className="p-8 bg-card/60 border-border">
      <h2 className="text-2xl font-semibold mb-6">Request API Access</h2>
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
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="apiTier"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>API Tier Interest *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select tier" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="sandbox">Sandbox (Free - 1K calls/mo)</SelectItem>
                      <SelectItem value="pro">Pro ($499/mo - 10M calls/mo)</SelectItem>
                      <SelectItem value="enterprise">Enterprise (Custom - 500M+ calls/yr)</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="expectedVolume"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Expected API Volume *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select volume" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="1k-10k">1K - 10K calls/month</SelectItem>
                      <SelectItem value="10k-100k">10K - 100K calls/month</SelectItem>
                      <SelectItem value="100k-1m">100K - 1M calls/month</SelectItem>
                      <SelectItem value="1m-10m">1M - 10M calls/month</SelectItem>
                      <SelectItem value="10m+">10M+ calls/month</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="useCase"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Use Case Description *</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Describe how you plan to use the AmbientSense API (e.g., IoT fleet management, spectrum analysis, ESG reporting)..."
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
            {isSubmitting ? "Submitting..." : "Request API Access"}
          </Button>
        </form>
      </Form>

      <p className="text-xs text-muted-foreground text-center mt-6">
        * Enterprise customers receive dedicated support, custom SLAs, and integration assistance.
      </p>
    </Card>
  );
};

export default RequestDeveloperAccessForm;
