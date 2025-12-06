import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface TechnicalReviewRequest {
  name: string;
  email: string;
  company: string;
  phone: string;
  message?: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, company, phone, message }: TechnicalReviewRequest = await req.json();

    console.log("Processing technical review booking for:", email, "from", company);

    // Validate required fields
    if (!name || !email || !company || !phone) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    if (!email.includes("@")) {
      return new Response(
        JSON.stringify({ error: "Invalid email address" }),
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

    // Store in database - using dedicated technical_reviews table
    const { data: bookingData, error: insertError } = await supabase
      .from("technical_reviews")
      .insert([{ 
        name,
        email,
        company,
        phone,
        message: message || null,
        status: 'pending'
      }])
      .select()
      .single();

    if (insertError) {
      console.error("Error inserting technical review booking:", insertError);
      throw insertError;
    }

    console.log("Successfully added technical review booking:", bookingData);

    // Send emails using Resend
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    
    if (RESEND_API_KEY) {
      // Send notification emails to both recipients separately
      try {
        const notificationHtml = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8fafc;">
            <div style="background: linear-gradient(135deg, #0EA5E9 0%, #3B82F6 100%); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 28px;">New Technical Review Request</h1>
            </div>
            <div style="background-color: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
              <h2 style="color: #1e293b; margin-top: 0; font-size: 22px; border-bottom: 2px solid #0EA5E9; padding-bottom: 10px;">Contact Information</h2>
              
              <div style="margin: 20px 0;">
                <p style="margin: 10px 0;"><strong style="color: #475569; display: inline-block; width: 120px;">Name:</strong> <span style="color: #1e293b;">${name}</span></p>
                <p style="margin: 10px 0;"><strong style="color: #475569; display: inline-block; width: 120px;">Email:</strong> <a href="mailto:${email}" style="color: #0EA5E9; text-decoration: none;">${email}</a></p>
                <p style="margin: 10px 0;"><strong style="color: #475569; display: inline-block; width: 120px;">Company:</strong> <span style="color: #1e293b;">${company}</span></p>
                <p style="margin: 10px 0;"><strong style="color: #475569; display: inline-block; width: 120px;">Phone:</strong> <a href="tel:${phone}" style="color: #0EA5E9; text-decoration: none;">${phone}</a></p>
                <p style="margin: 10px 0;"><strong style="color: #475569; display: inline-block; width: 120px;">Submitted:</strong> <span style="color: #1e293b;">${new Date().toLocaleString()}</span></p>
              </div>

              ${message ? `
                <h2 style="color: #1e293b; font-size: 22px; margin-top: 30px; border-bottom: 2px solid #0EA5E9; padding-bottom: 10px;">Additional Information</h2>
                <div style="background-color: #f1f5f9; padding: 15px; border-radius: 8px; margin: 15px 0;">
                  <p style="color: #334155; line-height: 1.6; margin: 0;">${message}</p>
                </div>
              ` : ''}

              <div style="margin-top: 30px; padding: 20px; background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); border-left: 4px solid #0EA5E9; border-radius: 8px;">
                <p style="color: #0c4a6e; margin: 0; font-size: 14px;"><strong>⏰ Action Required:</strong> Please respond within 24-48 hours to schedule the technical review session.</p>
              </div>
            </div>
            <div style="text-align: center; margin-top: 20px; padding: 20px;">
              <p style="color: #64748b; font-size: 12px; margin: 0;">© ${new Date().getFullYear()} Ambient Energy AI Inc. All rights reserved.</p>
            </div>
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
            subject: "🚨 New Technical Review Request - Ambient Energy AI",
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
            subject: "🚨 New Technical Review Request - Ambient Energy AI",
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

      // Send confirmation email to the user
      try {
        const confirmationResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: "Ambient Energy AI <noreply@ambient-energy.ai>",
            to: [email],
            subject: "Your Technical Review Request - Ambient Energy AI",
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background: linear-gradient(135deg, #0EA5E9 0%, #3B82F6 100%); padding: 40px 20px; text-align: center;">
                  <h1 style="color: white; margin: 0;">Technical Review Request Received</h1>
                </div>
                <div style="padding: 40px 20px; background-color: #ffffff;">
                  <p style="color: #1e293b; font-size: 16px;">Hi ${name},</p>
                  
                  <p style="color: #475569; line-height: 1.6;">
                    Thank you for requesting a technical review with Ambient Energy AI! We're excited to discuss how our wireless power technology can transform your operations at <strong>${company}</strong>.
                  </p>

                  <div style="background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); padding: 25px; border-radius: 10px; margin: 25px 0; border-left: 4px solid #0EA5E9;">
                    <h2 style="color: #0c4a6e; margin-top: 0; font-size: 20px;">What Happens Next?</h2>
                    <ul style="color: #334155; line-height: 1.8; margin: 10px 0; padding-left: 20px;">
                      <li>Our technical team will review your request</li>
                      <li>You'll receive a call or email within 24-48 hours</li>
                      <li>We'll schedule a 1-hour deep dive session at your convenience</li>
                      <li>Our engineers will prepare a custom implementation plan for your use case</li>
                    </ul>
                  </div>

                  <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 25px 0;">
                    <h3 style="color: #1e293b; margin-top: 0; font-size: 18px;">Your Request Summary:</h3>
                    <p style="margin: 8px 0; color: #475569;"><strong>Company:</strong> ${company}</p>
                    <p style="margin: 8px 0; color: #475569;"><strong>Email:</strong> ${email}</p>
                    <p style="margin: 8px 0; color: #475569;"><strong>Phone:</strong> ${phone}</p>
                    ${message ? `<p style="margin: 8px 0; color: #475569;"><strong>Notes:</strong> ${message}</p>` : ''}
                  </div>

                  <p style="color: #475569; line-height: 1.6;">
                    In the meantime, feel free to explore our <a href="https://ambient-energy.ai" style="color: #0EA5E9; text-decoration: none;">website</a> to learn more about our technology and solutions.
                  </p>

                  <p style="margin-top: 30px; color: #475569;">
                    Best regards,<br>
                    <strong style="color: #1e293b;">The Ambient Energy AI Technical Team</strong>
                  </p>
                </div>
                <div style="background-color: #f1f5f9; padding: 20px; text-align: center;">
                  <p style="color: #64748b; font-size: 12px; margin: 0;">© ${new Date().getFullYear()} Ambient Energy AI Inc. All rights reserved.</p>
                  <p style="color: #94a3b8; font-size: 11px; margin: 10px 0 0 0;">
                    If you didn't request this technical review, please disregard this email.
                  </p>
                </div>
              </div>
            `,
          }),
        });

        if (!confirmationResponse.ok) {
          const errorText = await confirmationResponse.text();
          console.error("Failed to send confirmation email:", errorText);
        } else {
          console.log("Confirmation email sent successfully to", email);
        }
      } catch (emailError) {
        console.error("Error sending confirmation email:", emailError);
      }
    } else {
      console.warn("RESEND_API_KEY not configured - skipping email notifications");
    }

    return new Response(
      JSON.stringify({ 
        success: true,
        message: "Technical review request submitted successfully!",
        data: bookingData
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
    console.error("Error in book-technical-review function:", error);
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
