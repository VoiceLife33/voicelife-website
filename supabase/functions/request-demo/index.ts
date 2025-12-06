import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface DemoRequest {
  name: string;
  email: string;
  company: string;
  phone: string;
  jobTitle?: string;
  companySize: string;
  industry: string;
  useCase: string;
  timeline: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const requestData: DemoRequest = await req.json();

    console.log("Processing demo request for:", requestData.email);

    // Validate required fields
    if (!requestData.name || !requestData.email || !requestData.company || 
        !requestData.phone || !requestData.companySize || !requestData.industry || 
        !requestData.useCase || !requestData.timeline) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(requestData.email)) {
      return new Response(
        JSON.stringify({ error: "Invalid email format" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Validate input lengths
    if (requestData.name.length > 100 || requestData.email.length > 255 ||
        requestData.company.length > 200 || requestData.phone.length > 20 ||
        (requestData.jobTitle && requestData.jobTitle.length > 100) ||
        requestData.industry.length > 100 || requestData.useCase.length > 1000) {
      return new Response(
        JSON.stringify({ error: "Input exceeds maximum length" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Insert into demo_requests table
    const { data: demoData, error: insertError } = await supabase
      .from("demo_requests")
      .insert([{
        name: requestData.name,
        email: requestData.email,
        company: requestData.company,
        phone: requestData.phone,
        job_title: requestData.jobTitle,
        company_size: requestData.companySize,
        industry: requestData.industry,
        use_case: requestData.useCase,
        timeline: requestData.timeline,
      }])
      .select()
      .single();

    if (insertError) {
      console.error("Error inserting demo request:", insertError);
      throw insertError;
    }

    console.log("Successfully recorded demo request:", demoData);

    // Send notification emails using Resend
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    
    if (RESEND_API_KEY) {
      // Send notification emails to both recipients separately
      try {
        const notificationHtml = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #0EA5E9;">New Demo Request Received</h2>
            
            <h3>Contact Information</h3>
            <p><strong>Name:</strong> ${requestData.name}</p>
            <p><strong>Email:</strong> ${requestData.email}</p>
            <p><strong>Phone:</strong> ${requestData.phone}</p>
            ${requestData.jobTitle ? `<p><strong>Job Title:</strong> ${requestData.jobTitle}</p>` : ""}
            
            <h3>Company Details</h3>
            <p><strong>Company:</strong> ${requestData.company}</p>
            <p><strong>Company Size:</strong> ${requestData.companySize}</p>
            <p><strong>Industry:</strong> ${requestData.industry}</p>
            
            <h3>Project Details</h3>
            <p><strong>Timeline:</strong> ${requestData.timeline}</p>
            <p><strong>Use Case:</strong></p>
            <p style="background: #f5f5f5; padding: 15px; border-radius: 5px; white-space: pre-wrap;">${requestData.useCase}</p>
            
            <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
            
            <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
            <p style="color: #666; font-size: 12px;">This demo request was submitted through the Ambient Energy AI website.</p>
          </div>
        `;

        // Send to roberts@ambient-energy.ai
        const response1 = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: "Ambient Energy AI <noreply@ambient-energy.ai>",
            to: "roberts@ambient-energy.ai",
            subject: "🎯 New Demo Request - Ambient Energy AI",
            html: notificationHtml,
          }),
        });

        // Send to cristianoc@ambient-energy.ai
        const response2 = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: "Ambient Energy AI <noreply@ambient-energy.ai>",
            to: "cristianoc@ambient-energy.ai",
            subject: "🎯 New Demo Request - Ambient Energy AI",
            html: notificationHtml,
          }),
        });

        const result1 = await response1.json();
        const result2 = await response2.json();

        if (!response1.ok) {
          console.error("Failed to send notification to roberts@ambient-energy.ai:", result1);
        } else {
          console.log("Notification sent successfully to roberts@ambient-energy.ai");
        }

        if (!response2.ok) {
          console.error("Failed to send notification to cristianoc@ambient-energy.ai:", result2);
        } else {
          console.log("Notification sent successfully to cristianoc@ambient-energy.ai");
        }
      } catch (emailError) {
        console.error("Error sending notification emails:", emailError);
      }

      // Send confirmation email to requester
      try {
        const confirmationResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: "Ambient Energy AI <noreply@ambient-energy.ai>",
            to: [requestData.email],
            subject: "Your Demo Request - Ambient Energy AI",
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h1 style="color: #0EA5E9;">Thank You for Your Demo Request!</h1>
                
                <p>Hi ${requestData.name},</p>
                
                <p>Thank you for your interest in Ambient Energy AI's wireless power technology. We've received your demo request and our team is excited to showcase our solutions to you.</p>
                
                <h3 style="color: #0EA5E9;">What Happens Next?</h3>
                <ul style="line-height: 1.8;">
                  <li>Our team will review your use case and requirements</li>
                  <li>We'll reach out within <strong>24 hours</strong> to schedule your personalized demo</li>
                  <li>You'll receive a calendar invite with demo details and preparation materials</li>
                  <li>During the demo, you'll see our technology in action and discuss your specific needs</li>
                </ul>
                
                <h3 style="color: #0EA5E9;">Your Request Details</h3>
                <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
                  <p><strong>Company:</strong> ${requestData.company}</p>
                  <p><strong>Industry:</strong> ${requestData.industry}</p>
                  <p><strong>Timeline:</strong> ${requestData.timeline}</p>
                </div>
                
                <p>If you have any immediate questions, please don't hesitate to reach out directly to <a href="mailto:roberts@ambient-energy.ai">roberts@ambient-energy.ai</a>.</p>
                
                <p style="margin-top: 30px;">Best regards,<br><strong>The Ambient Energy AI Team</strong></p>
                
                <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
                <p style="color: #666; font-size: 12px;">© ${new Date().getFullYear()} Ambient Energy AI Inc. All rights reserved.</p>
              </div>
            `,
          }),
        });

        if (!confirmationResponse.ok) {
          const errorText = await confirmationResponse.text();
          console.error("Failed to send confirmation email:", errorText);
        } else {
          console.log("Confirmation email sent successfully");
        }
      } catch (emailError) {
        console.error("Error sending confirmation email:", emailError);
      }
    } else {
      console.log("RESEND_API_KEY not configured, skipping email notifications");
    }

    return new Response(
      JSON.stringify({ 
        success: true,
        message: "Demo request submitted successfully!",
        data: demoData
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error in request-demo function:", error);
    return new Response(
      JSON.stringify({ error: error.message || "An error occurred" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
