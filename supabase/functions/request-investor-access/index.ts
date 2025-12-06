import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface InvestorAccessRequest {
  name: string;
  email: string;
  company: string;
  investor_type: string;
  accreditation_status: string;
  message?: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, company, investor_type, accreditation_status, message }: InvestorAccessRequest = await req.json();

    if (!name || !email || !company || !investor_type || !accreditation_status) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: "Invalid email format" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    if (name.length > 100 || email.length > 255 || company.length > 100 || 
        investor_type.length > 100 || accreditation_status.length > 100 || 
        (message && message.length > 1000)) {
      return new Response(
        JSON.stringify({ error: "Field length exceeded" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

    if (RESEND_API_KEY) {
      try {
        // Send to roberts@ambient-energy.ai
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${RESEND_API_KEY}` },
          body: JSON.stringify({
            from: "Ambient Energy AI <noreply@ambient-energy.ai>",
            to: "roberts@ambient-energy.ai",
            subject: "New Investor Access Request",
            html: `<h2>New Investor Access Request</h2><p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Company:</strong> ${company}</p><p><strong>Investor Type:</strong> ${investor_type}</p><p><strong>Accreditation:</strong> ${accreditation_status}</p>${message ? `<p><strong>Message:</strong><br>${message}</p>` : ""}`
          }),
        });

        // Send to cristianoc@ambient-energy.ai
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${RESEND_API_KEY}` },
          body: JSON.stringify({
            from: "Ambient Energy AI <noreply@ambient-energy.ai>",
            to: "cristianoc@ambient-energy.ai",
            subject: "New Investor Access Request",
            html: `<h2>New Investor Access Request</h2><p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Company:</strong> ${company}</p><p><strong>Investor Type:</strong> ${investor_type}</p><p><strong>Accreditation:</strong> ${accreditation_status}</p>${message ? `<p><strong>Message:</strong><br>${message}</p>` : ""}`
          }),
        });

        // Send confirmation to requester
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${RESEND_API_KEY}` },
          body: JSON.stringify({
            from: "Ambient Energy AI <noreply@ambient-energy.ai>",
            to: email,
            subject: "Investor Access Request Received",
            html: `<h2>Thank you, ${name}!</h2><p>We received your investor access request and will contact you shortly.</p>`
          }),
        });
      } catch (e) {
        console.error("Email error:", e);
      }
    }

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (error: any) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
};

serve(handler);
