import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ResearchAccessRequest {
  name: string;
  email: string;
  company: string;
  research_category: string;
  message?: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, company, research_category, message }: ResearchAccessRequest = await req.json();

    // Validate required fields
    if (!name || !email || !company || !research_category) {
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
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: "Invalid email format" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Validate field lengths
    if (name.length > 100 || email.length > 255 || company.length > 100 || 
        research_category.length > 200 || (message && message.length > 1000)) {
      return new Response(
        JSON.stringify({ error: "Field length exceeded" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

    if (RESEND_API_KEY) {
      try {
        console.log("Sending notification email for research access request...");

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
            subject: `New Research Access Request - ${research_category}`,
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #1e3a8a;">🔬 New Research Paper Access Request</h2>
                
                <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
                  <p><strong>Name:</strong> ${name}</p>
                  <p><strong>Email:</strong> ${email}</p>
                  <p><strong>Company:</strong> ${company}</p>
                  <p><strong>Research Category:</strong> ${research_category}</p>
                  ${message ? `<p><strong>Additional Message:</strong><br>${message}</p>` : ""}
                </div>
                
                <p style="color: #666; font-size: 12px; margin-top: 30px;">
                  This request was submitted via the Investor Portal research section.
                </p>
              </div>
            `,
          }),
        });

        const result1 = await response1.json();

        if (!response1.ok) {
          console.error("Failed to send notification to roberts@ambient-energy.ai:", result1);
        } else {
          console.log("Notification sent successfully to roberts@ambient-energy.ai");
        }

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
            subject: `New Research Access Request - ${research_category}`,
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #1e3a8a;">🔬 New Research Paper Access Request</h2>
                
                <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
                  <p><strong>Name:</strong> ${name}</p>
                  <p><strong>Email:</strong> ${email}</p>
                  <p><strong>Company:</strong> ${company}</p>
                  <p><strong>Research Category:</strong> ${research_category}</p>
                  ${message ? `<p><strong>Additional Message:</strong><br>${message}</p>` : ""}
                </div>
                
                <p style="color: #666; font-size: 12px; margin-top: 30px;">
                  This request was submitted via the Investor Portal research section.
                </p>
              </div>
            `,
          }),
        });

        const result2 = await response2.json();

        if (!response2.ok) {
          console.error("Failed to send notification to cristianoc@ambient-energy.ai:", result2);
        } else {
          console.log("Notification sent successfully to cristianoc@ambient-energy.ai");
        }

        // Send confirmation email to requester
        const response3 = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: "Ambient Energy AI <noreply@ambient-energy.ai>",
            to: email,
            subject: "Research Access Request Received - Ambient Energy AI",
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #1e3a8a;">Thank you for your interest in our research</h2>
                
                <p>Dear ${name},</p>
                
                <p>We have received your request to access our research papers in: <strong>${research_category}</strong></p>
                
                <p>Our team will review your request and provide you with access details shortly.</p>
                
                <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
                  <p style="margin: 0;"><strong>What happens next?</strong></p>
                  <ul style="margin: 10px 0;">
                    <li>We'll verify your information</li>
                    <li>Grant access to the requested research papers</li>
                    <li>Send you download links and access instructions</li>
                  </ul>
                </div>
                
                <p>Best regards,<br><strong>The Ambient Energy AI Team</strong></p>
                
                <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">
                
                <p style="color: #666; font-size: 12px;">
                  If you have any questions, please contact us at <a href="mailto:roberts@ambient-energy.ai">roberts@ambient-energy.ai</a>
                </p>
              </div>
            `,
          }),
        });

        const result3 = await response3.json();

        if (!response3.ok) {
          console.error("Failed to send confirmation email:", result3);
        } else {
          console.log("Confirmation email sent successfully");
        }
      } catch (emailError) {
        console.error("Error sending emails:", emailError);
      }
    } else {
      console.warn("RESEND_API_KEY not configured, skipping email notifications");
    }

    return new Response(
      JSON.stringify({ 
        success: true,
        message: "Research access request submitted successfully" 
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
    console.error("Error in request-research-access function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
