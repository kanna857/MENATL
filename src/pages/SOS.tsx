
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Phone, Shield, Bell, Settings, Send, CheckCircle, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const LOCAL_KEYS = {
    contact: "sos_contact",
    phone: "sos_phone",
    enabled: "sos_enabled",
    accountSid: "twilio_account_sid",
    authToken: "twilio_auth_token",
    fromNumber: "twilio_from_number",
    lastAlert: "sos_last_alert",
    lastReason: "sos_last_reason",
};

export default function SOS() {
    const { toast } = useToast();

    // Contact state
    const [contactName, setContactName] = useState("");
    const [contactPhone, setContactPhone] = useState("");
    const [sosEnabled, setSosEnabled] = useState(false);

    // Twilio config
    const [accountSid, setAccountSid] = useState("");
    const [authToken, setAuthToken] = useState("");
    const [fromNumber, setFromNumber] = useState("");
    const [showTwilio, setShowTwilio] = useState(false);

    // Status
    const [lastAlert, setLastAlert] = useState<string | null>(null);
    const [lastReason, setLastReason] = useState<string | null>(null);
    const [sending, setSending] = useState(false);
    const [contactSaved, setContactSaved] = useState(false);
    const [smsSent, setSmsSent] = useState(false);

    // Load saved values on mount
    // NOTE: Twilio credentials are entered by the user on this page and stored in localStorage only.
    // They are never hardcoded in source code.
    useEffect(() => {
        setContactName(localStorage.getItem(LOCAL_KEYS.contact) || "");
        setContactPhone(localStorage.getItem(LOCAL_KEYS.phone) || "");
        setSosEnabled(localStorage.getItem(LOCAL_KEYS.enabled) === "true");
        setAccountSid(localStorage.getItem(LOCAL_KEYS.accountSid) || "");
        setAuthToken(localStorage.getItem(LOCAL_KEYS.authToken) || "");
        setFromNumber(localStorage.getItem(LOCAL_KEYS.fromNumber) || "");
        setLastAlert(localStorage.getItem(LOCAL_KEYS.lastAlert));
        setLastReason(localStorage.getItem(LOCAL_KEYS.lastReason));
    }, []);

    const saveContact = () => {
        if (!contactPhone.trim()) {
            toast({ title: "Error", description: "Please enter a phone number", variant: "destructive" });
            return;
        }
        localStorage.setItem(LOCAL_KEYS.contact, contactName);
        localStorage.setItem(LOCAL_KEYS.phone, contactPhone);
        setContactSaved(true);
        toast({ title: "✅ Saved", description: `Emergency contact saved: ${contactName || contactPhone}` });
    };

    const saveTwilio = () => {
        if (!accountSid || !authToken || !fromNumber) {
            toast({ title: "Error", description: "Please fill all Twilio fields", variant: "destructive" });
            return;
        }
        localStorage.setItem(LOCAL_KEYS.accountSid, accountSid);
        localStorage.setItem(LOCAL_KEYS.authToken, authToken);
        localStorage.setItem(LOCAL_KEYS.fromNumber, fromNumber);
        toast({ title: "✅ Saved", description: "Twilio settings saved securely" });
        setShowTwilio(false);
    };

    const handleToggle = (val: boolean) => {
        setSosEnabled(val);
        localStorage.setItem(LOCAL_KEYS.enabled, String(val));
        toast({
            title: val ? "🔔 SOS Alerts Enabled" : "🔕 SOS Alerts Disabled",
            description: val
                ? "You will receive an SMS alert when high stress is detected"
                : "Automatic alerts are now off",
        });
    };

    const callTwilioApi = async (to: string, message: string, sid: string, token: string, from: string) => {
        const twilioUrl = `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`;
        const credentials = btoa(`${sid}:${token}`);

        const body = new URLSearchParams();
        body.append("To", to);
        body.append("From", from);
        body.append("Body", message);

        // corsproxy.io properly forwards POST requests with custom headers
        const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(twilioUrl)}`;

        const response = await fetch(proxyUrl, {
            method: "POST",
            headers: {
                Authorization: `Basic ${credentials}`,
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: body.toString(),
        });

        const text = await response.text();
        let result;
        try { result = JSON.parse(text); } catch { result = { raw: text }; }

        if (!response.ok || result.status === 400 || result.code) {
            throw new Error(result.message || result.raw || "Twilio error");
        }
        return result;
    };

    const sendTestSms = async () => {
        const phone = localStorage.getItem(LOCAL_KEYS.phone);
        const sid = localStorage.getItem(LOCAL_KEYS.accountSid);
        const token = localStorage.getItem(LOCAL_KEYS.authToken);
        const from = localStorage.getItem(LOCAL_KEYS.fromNumber);

        if (!phone) {
            toast({ title: "Error", description: "No emergency contact saved", variant: "destructive" });
            return;
        }
        if (!sid || !token || !from) {
            toast({ title: "Error", description: "Twilio settings not configured. Click 'Configure' first.", variant: "destructive" });
            return;
        }

        setSending(true);
        try {
            await callTwilioApi(
                phone,
                `🧪 AURA TEST ALERT: This is a test message from the Aura AI Doctor app. Your emergency alerts are configured correctly.`,
                sid, token, from
            );
            const now = new Date().toLocaleString();
            localStorage.setItem(LOCAL_KEYS.lastAlert, now);
            localStorage.setItem(LOCAL_KEYS.lastReason, "Test SMS");
            setLastAlert(now);
            setLastReason("Test SMS");
            setSmsSent(true);
            toast({ title: "✅ Test SMS Sent!", description: `Message delivered to ${phone}` });
        } catch (err) {
            console.error("SOS SMS error:", err);
            toast({ title: "SMS Failed", description: String(err), variant: "destructive" });
        } finally {
            setSending(false);
        }
    };

    const isConfigured = contactPhone && accountSid && authToken && fromNumber;

    return (
        <div className="min-h-screen bg-gradient-to-br from-red-950 via-slate-900 to-slate-950 p-4 md:p-8">
            <div className="max-w-2xl mx-auto space-y-6">

                {/* Header */}
                <div className="text-center space-y-2">
                    <div className="flex justify-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-700 rounded-full flex items-center justify-center shadow-lg shadow-red-900/40">
                            <Shield className="w-8 h-8 text-white" />
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold text-white">SOS Emergency Alerts</h1>
                    <p className="text-red-300 text-sm">
                        Automatically notifies your emergency contact via SMS when high stress or danger is detected
                    </p>
                </div>

                {/* Status Banner */}
                <Alert className={`border-2 ${sosEnabled && isConfigured ? "border-green-500 bg-green-950" : "border-yellow-500 bg-yellow-950"}`}>
                    <AlertDescription className="flex items-center gap-3">
                        {sosEnabled && isConfigured ? (
                            <>
                                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                                <div>
                                    <div className="font-semibold text-green-300">🟢 SOS Protection Active</div>
                                    <div className="text-xs text-green-400">Monitoring Voice Stress · Face Emotion · Neural Chat</div>
                                </div>
                            </>
                        ) : (
                            <>
                                <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                                <div>
                                    <div className="font-semibold text-yellow-300">⚠️ SOS Not Fully Configured</div>
                                    <div className="text-xs text-yellow-400">Set up contact + Twilio to activate protection</div>
                                </div>
                            </>
                        )}
                    </AlertDescription>
                </Alert>

                {/* Emergency Contact Card */}
                <Card className="bg-slate-900 border-slate-700">
                    <CardHeader>
                        <CardTitle className="text-white flex items-center gap-2">
                            <Phone className="w-5 h-5 text-red-400" />
                            Emergency Contact
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid gap-2">
                            <Label className="text-slate-300">Contact Name</Label>
                            <Input
                                value={contactName}
                                onChange={(e) => setContactName(e.target.value)}
                                placeholder="e.g. Mom, Doctor, Friend"
                                className="bg-slate-800 border-slate-600 text-white placeholder:text-slate-500"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label className="text-slate-300">Phone Number <span className="text-red-400">*</span></Label>
                            <Input
                                value={contactPhone}
                                onChange={(e) => setContactPhone(e.target.value)}
                                placeholder="+91 9876543210 (with country code)"
                                className="bg-slate-800 border-slate-600 text-white placeholder:text-slate-500"
                                type="tel"
                            />
                        </div>
                        <Button onClick={saveContact} className="w-full bg-red-600 hover:bg-red-700 text-white">
                            Save Emergency Contact
                        </Button>
                        {contactSaved && (
                            <div className="flex items-center gap-2 text-green-400 text-sm font-medium">
                                <CheckCircle className="w-4 h-4" />
                                Number saved!
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Auto-Alert Toggle */}
                <Card className="bg-slate-900 border-slate-700">
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <Bell className="w-5 h-5 text-red-400" />
                                    <span className="font-semibold text-white">Auto-Alert on High Stress</span>
                                </div>
                                <p className="text-sm text-slate-400">
                                    Send SMS when stress score ≥ 70 or dangerous emotion detected
                                </p>
                            </div>
                            <Switch checked={sosEnabled} onCheckedChange={handleToggle} />
                        </div>

                        {sosEnabled && (
                            <div className="mt-4 rounded-md bg-slate-800 p-3 text-xs text-slate-400 space-y-1">
                                <div>🎤 <strong className="text-slate-300">Voice Stress</strong> → triggers at stress score ≥ 70</div>
                                <div>😮 <strong className="text-slate-300">Face Detection</strong> → triggers on anger/fear/disgust</div>
                                <div>💬 <strong className="text-slate-300">Neural Chat</strong> → triggers on red-severity emotion tags</div>
                                <div>⏱️ 5-minute cooldown between alerts</div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Twilio Settings */}
                <Card className="bg-slate-900 border-slate-700">
                    <CardHeader>
                        <CardTitle className="text-white flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Settings className="w-5 h-5 text-slate-400" />
                                Twilio SMS Settings
                            </div>
                            <button
                                onClick={() => setShowTwilio(!showTwilio)}
                                className="text-xs text-blue-400 hover:underline"
                            >
                                {showTwilio ? "Hide" : "Configure"}
                            </button>
                        </CardTitle>
                    </CardHeader>
                    {showTwilio && (
                        <CardContent className="space-y-4">
                            <Alert className="border-yellow-600 bg-yellow-950">
                                <AlertDescription className="text-yellow-300 text-xs">
                                    Get these from your <a href="https://console.twilio.com" target="_blank" rel="noopener noreferrer" className="underline">Twilio Console</a>. These are stored only in your browser's local storage.
                                </AlertDescription>
                            </Alert>
                            <div className="grid gap-2">
                                <Label className="text-slate-300">Account SID</Label>
                                <Input value={accountSid} onChange={(e) => setAccountSid(e.target.value)} placeholder="ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" className="bg-slate-800 border-slate-600 text-white placeholder:text-slate-500 font-mono text-sm" />
                            </div>
                            <div className="grid gap-2">
                                <Label className="text-slate-300">Auth Token</Label>
                                <Input value={authToken} onChange={(e) => setAuthToken(e.target.value)} placeholder="Your Auth Token" type="password" className="bg-slate-800 border-slate-600 text-white placeholder:text-slate-500" />
                            </div>
                            <div className="grid gap-2">
                                <Label className="text-slate-300">Twilio From Number</Label>
                                <Input value={fromNumber} onChange={(e) => setFromNumber(e.target.value)} placeholder="+1xxxxxxxxxx" className="bg-slate-800 border-slate-600 text-white placeholder:text-slate-500" />
                            </div>
                            <Button onClick={saveTwilio} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                                Save Twilio Settings
                            </Button>
                        </CardContent>
                    )}
                </Card>

                {/* Test + Last Alert */}
                <Card className="bg-slate-900 border-slate-700">
                    <CardContent className="pt-6 space-y-4">
                        <Button
                            onClick={sendTestSms}
                            disabled={sending || !contactPhone}
                            variant="outline"
                            className="w-full border-slate-600 text-slate-300 hover:text-white hover:bg-slate-800"
                        >
                            <Send className="w-4 h-4 mr-2" />
                            {sending ? "Sending..." : "Send Test SMS"}
                        </Button>
                        {smsSent && (
                            <div className="flex items-center gap-2 text-green-400 text-sm font-medium">
                                <CheckCircle className="w-4 h-4" />
                                SMS Sent successfully!
                            </div>
                        )}

                        {lastAlert && (
                            <div className="rounded-md bg-slate-800 p-3 text-sm">
                                <div className="text-slate-400 text-xs mb-1">Last Alert Sent</div>
                                <div className="text-white font-medium">{lastAlert}</div>
                                {lastReason && (
                                    <Badge variant="outline" className="mt-1 text-xs border-red-500 text-red-400">
                                        {lastReason}
                                    </Badge>
                                )}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
