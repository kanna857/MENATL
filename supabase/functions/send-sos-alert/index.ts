// @ts-nocheck
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
    if (req.method === "OPTIONS") {
        return new Response("ok", { headers: corsHeaders });
    }

    try {
        const { to, message, accountSid, authToken, fromNumber } = await req.json();

        if (!to || !message || !accountSid || !authToken || !fromNumber) {
            return new Response(
                JSON.stringify({ error: "Missing required fields: to, message, accountSid, authToken, fromNumber" }),
                { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
            );
        }

        // Call Twilio REST API
        const twilioUrl = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
        const credentials = btoa(`${accountSid}:${authToken}`);

        const formData = new URLSearchParams();
        formData.append("To", to);
        formData.append("From", fromNumber);
        formData.append("Body", message);

        const response = await fetch(twilioUrl, {
            method: "POST",
            headers: {
                Authorization: `Basic ${credentials}`,
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: formData.toString(),
        });

        const result = await response.json();

        if (!response.ok) {
            console.error("Twilio error:", result);
            return new Response(
                JSON.stringify({ error: result.message || "Twilio error", twilioCode: result.code }),
                { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
            );
        }

        return new Response(
            JSON.stringify({ success: true, messageSid: result.sid }),
            { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );

    } catch (err) {
        console.error("Unexpected error:", err);
        return new Response(
            JSON.stringify({ error: String(err) }),
            { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
    }
});
