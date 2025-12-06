import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface WaitlistRequest {
  email: string;
  name?: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { email, name }: WaitlistRequest = await req.json();

    console.log("Processing waitlist signup for:", email);

    // Validate email
    if (!email || !email.includes("@")) {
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

    // Insert into waitlist table
    const { data: waitlistData, error: insertError } = await supabase
      .from("waitlist")
      .insert([{ email, name }])
      .select()
      .single();

    if (insertError) {
      console.error("Error inserting into waitlist:", insertError);
      
      // Check if it's a duplicate email error
      if (insertError.code === "23505") {
        return new Response(
          JSON.stringify({ 
            success: true,
            message: "This email is already on the waitlist",
            alreadyRegistered: true
          }),
          {
            status: 200,
            headers: { "Content-Type": "application/json", ...corsHeaders },
          }
        );
      }

      throw insertError;
    }

    console.log("Successfully added to waitlist:", waitlistData);

    // Send emails using Resend
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    
    if (RESEND_API_KEY) {
      // Send notification emails to both roberts@ambient-energy.ai and cristianoc@ambient-energy.ai
      try {
        const notificationHtml = `
          <h2>New Waitlist Signup</h2>
          <p><strong>Email:</strong> ${email}</p>
          ${name ? `<p><strong>Name:</strong> ${name}</p>` : ""}
          <p><strong>Signed up at:</strong> ${new Date().toLocaleString()}</p>
          <hr>
          <p style="color: #666; font-size: 12px;">This notification was sent from your Ambient Energy AI website waitlist form.</p>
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
            subject: "New Waitlist Signup - Ambient Energy AI",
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
            subject: "New Waitlist Signup - Ambient Energy AI",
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
            subject: "Welcome to the Ambient Energy AI Waitlist",
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h1 style="color: #0EA5E9;">Welcome to Ambient Energy AI!</h1>
                <p>Thank you for joining our waitlist${name ? `, ${name}` : ""}!</p>
                <p>We're excited to have you on board as we revolutionize wireless power delivery.</p>
                <p>You'll be among the first to know when we launch new products and features.</p>
                <h3>What's Next?</h3>
                <ul>
                  <li>We'll keep you updated on our progress</li>
                  <li>You'll get early access to new products</li>
                  <li>Exclusive updates about our technology</li>
                </ul>
                <p style="margin-top: 30px;">Best regards,<br><strong>The Ambient Energy AI Team</strong></p>
                <hr style="margin-top: 30px; border: none; border-top: 1px solid #eee;">
                <p style="color: #666; font-size: 12px;">© ${new Date().getFullYear()} Ambient Energy AI Inc. All rights reserved.</p>
              </div>
            `,
          }),
        });

        const confirmationResult = await confirmationResponse.json();
        if (!confirmationResponse.ok) {
          console.error("Failed to send confirmation email:", confirmationResult);
        } else {
          console.log("Confirmation email sent successfully to:", email);
          console.log("Resend response:", JSON.stringify(confirmationResult));
        }
      } catch (emailError) {
        console.error("Error sending confirmation email:", emailError);
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true,
        message: "Successfully joined the waitlist!",
        data: waitlistData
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
    console.error("Error in join-waitlist function:", error);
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
