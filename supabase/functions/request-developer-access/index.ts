import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface DeveloperAccessRequest {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  apiTier: string;
  expectedVolume: string;
  useCase: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const requestData: DeveloperAccessRequest = await req.json();
    console.log("Received developer access request:", { email: requestData.email, company: requestData.company });

    // Validate required fields
    if (!requestData.fullName || !requestData.email || !requestData.company || 
        !requestData.phone || !requestData.apiTier || !requestData.expectedVolume || !requestData.useCase) {
      return new Response(
        JSON.stringify({ error: "All fields are required" }),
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

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Store in database
    const { error: dbError } = await supabase
      .from("developer_access_requests")
      .insert({
        full_name: requestData.fullName,
        email: requestData.email,
        company: requestData.company,
        phone: requestData.phone,
        api_tier: requestData.apiTier,
        expected_volume: requestData.expectedVolume,
        use_case: requestData.useCase,
      });

    if (dbError) {
      console.error("Database error:", dbError);
      throw new Error(`Database error: ${dbError.message}`);
    }

    console.log("Developer access request saved to database");

    // Send emails using Resend API
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    
    if (resendApiKey) {
      try {
        // Send notification email to roberts@ambient-energy.ai
        const notificationHtml1 = `
          <h2>New Developer API Access Request</h2>
          <p>A new developer has requested API access:</p>
          <table style="border-collapse: collapse; margin: 20px 0;">
            <tr>
              <td style="padding: 8px; font-weight: bold; border: 1px solid #ddd;">Name:</td>
              <td style="padding: 8px; border: 1px solid #ddd;">${requestData.fullName}</td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold; border: 1px solid #ddd;">Email:</td>
              <td style="padding: 8px; border: 1px solid #ddd;">${requestData.email}</td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold; border: 1px solid #ddd;">Company:</td>
              <td style="padding: 8px; border: 1px solid #ddd;">${requestData.company}</td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold; border: 1px solid #ddd;">Phone:</td>
              <td style="padding: 8px; border: 1px solid #ddd;">${requestData.phone}</td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold; border: 1px solid #ddd;">API Tier:</td>
              <td style="padding: 8px; border: 1px solid #ddd;">${requestData.apiTier}</td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold; border: 1px solid #ddd;">Expected Volume:</td>
              <td style="padding: 8px; border: 1px solid #ddd;">${requestData.expectedVolume}</td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold; border: 1px solid #ddd;">Use Case:</td>
              <td style="padding: 8px; border: 1px solid #ddd;">${requestData.useCase}</td>
            </tr>
          </table>
          <p style="margin-top: 20px; color: #666;">Please review and provision API access within 24 hours.</p>
        `;

        const notificationResponse1 = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: "AmbientSense API <api@ambient-energy.ai>",
            to: ["roberts@ambient-energy.ai", "robertsmith0204@gmail.com"],
            subject: "New API Access Request",
            html: notificationHtml1,
          }),
        });

        if (!notificationResponse1.ok) {
          const errorText = await notificationResponse1.text();
          console.error("Failed to send notification email to roberts:", errorText);
        } else {
          try {
            const result1 = await notificationResponse1.json();
            console.log("Notification email 1 response:", result1);
          } catch (parseError) {
            console.log("Notification email 1 sent (unable to parse JSON response)");
          }
        }

        // Delay to avoid rate limits (max 2 req/sec)
        await new Promise(resolve => setTimeout(resolve, 600));

        // Send notification email to cristianoc@ambient-energy.ai
        const notificationResponse2 = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: "AmbientSense API <api@ambient-energy.ai>",
            to: ["cristianoc@ambient-energy.ai"],
            subject: "New API Access Request",
            html: notificationHtml1,
          }),
        });

        if (!notificationResponse2.ok) {
          const errorText = await notificationResponse2.text();
          console.error("Failed to send notification email to cristianoc:", errorText);
        } else {
          try {
            const result2 = await notificationResponse2.json();
            console.log("Notification email 2 response:", result2);
          } catch (parseError) {
            console.log("Notification email 2 sent (unable to parse JSON response)");
          }
        }

        console.log("Notification emails sent successfully");

        // Delay to avoid rate limits (max 2 req/sec)
        await new Promise(resolve => setTimeout(resolve, 600));

        // Send confirmation email to the user
        const confirmationHtml = `
          <h1>Thank you for your API access request!</h1>
          <p>Dear ${requestData.fullName},</p>
          <p>We have received your request for AmbientSense AI API access. Our team will review your application and provision your API key within 24 hours.</p>
          
          <h2>Your Request Details:</h2>
          <table style="border-collapse: collapse; margin: 20px 0;">
            <tr>
              <td style="padding: 8px; font-weight: bold; border: 1px solid #ddd;">Company:</td>
              <td style="padding: 8px; border: 1px solid #ddd;">${requestData.company}</td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold; border: 1px solid #ddd;">API Tier:</td>
              <td style="padding: 8px; border: 1px solid #ddd;">${requestData.apiTier}</td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold; border: 1px solid #ddd;">Expected Volume:</td>
              <td style="padding: 8px; border: 1px solid #ddd;">${requestData.expectedVolume}</td>
            </tr>
          </table>

          <p><strong>What's Next?</strong></p>
          <ul>
            <li>Our team will review your application</li>
            <li>You'll receive your API key and documentation within 24 hours</li>
            <li>Enterprise customers receive dedicated support and custom SLAs</li>
          </ul>

          <p>If you have any questions, please don't hesitate to reach out.</p>
          
          <p>Best regards,<br>The AmbientSense Team</p>
        `;

        const confirmationResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: "AmbientSense API <api@ambient-energy.ai>",
            to: [requestData.email],
            subject: "API Access Request Received - AmbientSense",
            html: confirmationHtml,
          }),
        });

        if (!confirmationResponse.ok) {
          const errorText = await confirmationResponse.text();
          console.error("Failed to send confirmation email:", errorText);
        } else {
          try {
            const confirmationResult = await confirmationResponse.json();
            console.log("Confirmation email response:", confirmationResult);
          } catch (parseError) {
            console.log("Confirmation email sent successfully to:", requestData.email);
          }
        }

      } catch (emailError) {
        console.error("Error sending emails:", emailError);
        // Don't fail the request if emails fail
      }
    } else {
      console.warn("RESEND_API_KEY not configured - skipping email notifications");
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Request submitted successfully" 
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
    console.error("Error in request-developer-access function:", error);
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
