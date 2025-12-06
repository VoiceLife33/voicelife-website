import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface LicensingKitRequest {
  name: string;
  email: string;
  company: string;
  phone: string;
  jobTitle?: string;
  companySize: string;
  industry: string;
  interestArea: string;
  message?: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const requestData: LicensingKitRequest = await req.json();
    
    // Validation
    if (!requestData.name || requestData.name.trim().length < 2 || requestData.name.length > 100) {
      throw new Error("Invalid name");
    }
    
    if (!requestData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(requestData.email) || requestData.email.length > 255) {
      throw new Error("Invalid email address");
    }
    
    if (!requestData.company || requestData.company.trim().length < 2 || requestData.company.length > 200) {
      throw new Error("Invalid company name");
    }
    
    if (!requestData.phone || requestData.phone.trim().length < 10 || requestData.phone.length > 20) {
      throw new Error("Invalid phone number");
    }

    if (requestData.jobTitle && requestData.jobTitle.length > 100) {
      throw new Error("Job title too long");
    }

    if (!requestData.companySize) {
      throw new Error("Company size is required");
    }

    if (!requestData.industry || requestData.industry.trim().length < 2 || requestData.industry.length > 100) {
      throw new Error("Invalid industry");
    }

    if (!requestData.interestArea) {
      throw new Error("Interest area is required");
    }

    if (requestData.message && requestData.message.length > 1000) {
      throw new Error("Message too long");
    }

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Store in database
    const { error: dbError } = await supabase
      .from("licensing_kit_requests")
      .insert({
        name: requestData.name.trim(),
        email: requestData.email.trim().toLowerCase(),
        company: requestData.company.trim(),
        phone: requestData.phone.trim(),
        job_title: requestData.jobTitle?.trim() || null,
        company_size: requestData.companySize,
        industry: requestData.industry.trim(),
        interest_area: requestData.interestArea,
        message: requestData.message?.trim() || null,
      });

    if (dbError) {
      console.error("Database error:", dbError);
      throw new Error("Failed to store request");
    }

    // Send email notifications if Resend is configured
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    
    if (resendApiKey) {
      try {
        const notificationHtml = `
          <h2>New Licensing Kit Request</h2>
          <p><strong>Name:</strong> ${requestData.name}</p>
          <p><strong>Email:</strong> ${requestData.email}</p>
          <p><strong>Company:</strong> ${requestData.company}</p>
          <p><strong>Phone:</strong> ${requestData.phone}</p>
          <p><strong>Job Title:</strong> ${requestData.jobTitle || "Not provided"}</p>
          <p><strong>Company Size:</strong> ${requestData.companySize}</p>
          <p><strong>Industry:</strong> ${requestData.industry}</p>
          <p><strong>Interest Area:</strong> ${requestData.interestArea}</p>
          ${requestData.message ? `<p><strong>Message:</strong><br>${requestData.message}</p>` : ""}
          <p><em>Submitted at ${new Date().toISOString()}</em></p>
        `;

        // Send to roberts@ambient-energy.ai
        const response1 = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: "Ambient Energy AI <noreply@ambient-energy.ai>",
            to: "roberts@ambient-energy.ai",
            subject: `New Licensing Kit Request from ${requestData.company}`,
            html: notificationHtml,
          }),
        });

        // Send to cristianoc@ambient-energy.ai
        const response2 = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: "Ambient Energy AI <noreply@ambient-energy.ai>",
            to: "cristianoc@ambient-energy.ai",
            subject: `New Licensing Kit Request from ${requestData.company}`,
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

        // Send confirmation to requester
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: "Ambient Energy AI <noreply@ambient-energy.ai>",
            to: [requestData.email],
            subject: "Your Licensing Kit Request - Ambient Energy AI",
            html: `
              <h2>Thank You for Your Interest!</h2>
              <p>Dear ${requestData.name},</p>
              <p>We've received your request for our licensing kit. Our partnerships team will review your information and send you the complete documentation package within 24 hours.</p>
              <p>The licensing kit includes:</p>
              <ul>
                <li>Technical documentation and specifications</li>
                <li>Licensing terms and pricing structures</li>
                <li>Partnership models and opportunities</li>
                <li>Compliance and certification documentation</li>
              </ul>
              <p>If you have any urgent questions, please don't hesitate to contact us at partnerships@ambient-energy.ai</p>
              <br>
              <p>Best regards,<br>
              The Ambient Energy AI Team</p>
            `,
          }),
        });
      } catch (emailError) {
        console.error("Email error:", emailError);
        // Continue even if email fails
      }
    }

    return new Response(
      JSON.stringify({ success: true, message: "Licensing kit request submitted successfully" }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
    console.error("Error processing licensing kit request:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Failed to process request" }),
      {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
};

serve(handler);
