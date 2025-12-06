import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface AuditorProofPackRequest {
  name: string;
  email: string;
  company: string;
  role: string;
  message?: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const requestData: AuditorProofPackRequest = await req.json();

    console.log("Processing Auditor Proof Pack request from:", requestData.email);

    // Validate required fields
    if (!requestData.name || !requestData.email || !requestData.company || !requestData.role) {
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
        requestData.company.length > 200 || requestData.role.length > 100 ||
        (requestData.message && requestData.message.length > 1000)) {
      return new Response(
        JSON.stringify({ error: "Input exceeds maximum length" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    
    if (!RESEND_API_KEY) {
      console.error("RESEND_API_KEY not configured");
      return new Response(
        JSON.stringify({ error: "Email service not configured" }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Send notification email to roberts@ambient-energy.ai
    const notificationHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #0EA5E9;">New Auditor Proof Pack Request</h2>
        
        <h3>Contact Information</h3>
        <p><strong>Name:</strong> ${requestData.name}</p>
        <p><strong>Email:</strong> ${requestData.email}</p>
        <p><strong>Company:</strong> ${requestData.company}</p>
        <p><strong>Role:</strong> ${requestData.role}</p>
        
        ${requestData.message ? `
          <h3>Additional Information</h3>
          <p style="background: #f5f5f5; padding: 15px; border-radius: 5px; white-space: pre-wrap;">${requestData.message}</p>
        ` : ''}
        
        <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
        
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
        <p style="color: #666; font-size: 12px;">This request was submitted through the QSEN page.</p>
      </div>
    `;

    // Send to roberts@ambient-energy.ai
    const notificationResponse1 = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "QSEN Auditor Requests <noreply@ambient-energy.ai>",
        to: "roberts@ambient-energy.ai",
        subject: `🔒 New Auditor Proof Pack Request from ${requestData.name}`,
        html: notificationHtml,
      }),
    });

    if (!notificationResponse1.ok) {
      const errorText = await notificationResponse1.text();
      console.error("Failed to send notification email to roberts:", errorText);
    }

    // Send to cristianoc@ambient-energy.ai
    const notificationResponse2 = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "QSEN Auditor Requests <noreply@ambient-energy.ai>",
        to: "cristianoc@ambient-energy.ai",
        subject: `🔒 New Auditor Proof Pack Request from ${requestData.name}`,
        html: notificationHtml,
      }),
    });

    if (!notificationResponse2.ok) {
      const errorText = await notificationResponse2.text();
      console.error("Failed to send notification email to cristianoc:", errorText);
    }

    console.log("Notification emails sent successfully to roberts@ambient-energy.ai and cristianoc@ambient-energy.ai");

    // Send confirmation email to the requester
    const confirmationHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #0EA5E9;">Thank You for Your Interest in QSEN!</h1>
        
        <p>Hi ${requestData.name},</p>
        
        <p>We have received your request for the <strong>QuantumShield Energy Network (QSEN) Auditor Proof Pack</strong>. Our team will review your request and send you the comprehensive documentation shortly.</p>
        
        <h3 style="color: #0EA5E9;">What's Included in the Proof Pack</h3>
        <ul style="line-height: 1.8;">
          <li>QSEN: Auditor Verification Guide (PQC Proof Pack)</li>
          <li>PQC Technical Specification & API Reference</li>
          <li>AmbientCharge X1 Platform Datasheet</li>
          <li>Independent verification CLI tools and documentation</li>
        </ul>
        
        <h3 style="color: #0EA5E9;">Your Request Details</h3>
        <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Company:</strong> ${requestData.company}</p>
          <p><strong>Role:</strong> ${requestData.role}</p>
        </div>
        
        <p>Our team typically responds within <strong>24 hours</strong>. If you have any immediate questions, please contact <a href="mailto:roberts@ambient-energy.ai">roberts@ambient-energy.ai</a>.</p>
        
        <p style="margin-top: 30px;">Best regards,<br><strong>The QuantumShield Team</strong><br>Ambient Energy AI</p>
        
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
        <p style="color: #666; font-size: 12px;">© ${new Date().getFullYear()} Ambient Energy AI Inc. All rights reserved.</p>
      </div>
    `;

    const confirmationResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "QuantumShield Energy Network <noreply@ambient-energy.ai>",
        to: [requestData.email],
        subject: "Your Auditor Proof Pack Request - QSEN",
        html: confirmationHtml,
      }),
    });

    if (!confirmationResponse.ok) {
      const errorText = await confirmationResponse.text();
      console.error("Failed to send confirmation email:", errorText);
      // Don't throw here, notification was sent successfully
    } else {
      console.log("Confirmation email sent successfully");
    }

    return new Response(
      JSON.stringify({ 
        success: true,
        message: "Proof pack request submitted successfully!"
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
    console.error("Error in request-auditor-proof-pack function:", error);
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
