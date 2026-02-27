
import { useCallback, useRef } from "react";

const COOLDOWN_MS = 5 * 60 * 1000; // 5 minutes

export function useSosAlert() {
    const lastSentRef = useRef<number>(0);

    const triggerSos = useCallback(async (reason: string, detail?: string) => {
        const enabled = localStorage.getItem("sos_enabled") === "true";
        if (!enabled) return;

        const phone = localStorage.getItem("sos_phone");
        const contactName = localStorage.getItem("sos_contact") || "Someone";
        const accountSid = localStorage.getItem("twilio_account_sid");
        const authToken = localStorage.getItem("twilio_auth_token");
        const fromNumber = localStorage.getItem("twilio_from_number");

        if (!phone) { console.warn("[SOS] No emergency contact configured."); return; }
        if (!accountSid || !authToken || !fromNumber) { console.warn("[SOS] Twilio not configured."); return; }

        // Enforce cooldown
        const now = Date.now();
        if (now - lastSentRef.current < COOLDOWN_MS) { console.log("[SOS] Cooldown active."); return; }
        lastSentRef.current = now;

        const time = new Date().toLocaleString();
        const messageBody = `🚨 AURA HEALTH ALERT\n\n${contactName} may need your help.\n\nReason: ${reason}${detail ? `\nDetails: ${detail}` : ""}\n\nTime: ${time}\n\nSent by Aura AI Doctor app.`;

        try {
            const twilioUrl = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
            const credentials = btoa(`${accountSid}:${authToken}`);
            const body = new URLSearchParams();
            body.append("To", phone);
            body.append("From", fromNumber);
            body.append("Body", messageBody);

            // Direct Twilio call via CORS proxy (Supabase edge functions not required)
            const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(twilioUrl)}`;
            const response = await fetch(proxyUrl, {
                method: "POST",
                headers: { Authorization: `Basic ${credentials}`, "Content-Type": "application/x-www-form-urlencoded" },
                body: body.toString(),
            });

            if (response.ok) {
                localStorage.setItem("sos_last_alert", time);
                localStorage.setItem("sos_last_reason", reason);
                console.log("[SOS] Alert sent:", reason);
            } else {
                const t = await response.text();
                console.error("[SOS] Twilio error:", t);
            }
        } catch (err) {
            console.error("[SOS] Unexpected error:", err);
        }
    }, []);

    return { triggerSos };
}
