"use client";

import { useState } from "react";
import { business } from "@/lib/constants";
import { isValidEmail, normalizePhone } from "@/lib/validate";

const navy = "#1c2a4a";
const blue = "#2563eb";

/** One-screen price request form: name, email, phone and the two optional SMS consent boxes, all visible at once. */
export function QuickForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [smsOk, setSmsOk] = useState(false);
  const [mktOk, setMktOk] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError("Please enter your name.");
    if (!isValidEmail(email)) return setError("Enter a valid email.");
    if (!normalizePhone(phone)) return setError("Enter a 10-digit phone number.");
    setError("");
    setStatus("submitting");
    try {
      const fd = new FormData();
      fd.append("source", "demo");
      fd.append("name", name);
      fd.append("phone", phone);
      fd.append("email", email);
      fd.append("smsConsent", smsOk ? "Yes" : "No");
      fd.append("smsMarketingConsent", mktOk ? "Yes" : "No");
      const res = await fetch("/api/quote", { method: "POST", body: fd });
      if (!res.ok) throw new Error("failed");
      setStatus("success");
      try {
        window.fbq?.("track", "Lead", { content_name: "Price call requested" });
      } catch { /* Tracking must never block the form. */ }
    } catch {
      setStatus("error");
    }
  };

  const input: React.CSSProperties = {
    width: "100%",
    padding: "14px",
    borderRadius: 10,
    border: "2px solid #dbe3f0",
    fontSize: 17,
    color: navy,
    background: "#fff",
  };
  const label: React.CSSProperties = { display: "block", fontSize: 15, fontWeight: 700, color: navy, marginBottom: 6 };
  const box: React.CSSProperties = { display: "flex", gap: 10, alignItems: "flex-start", marginTop: 12, fontSize: 12.5, lineHeight: 1.45, color: "#3a4a6b", cursor: "pointer" };
  const check: React.CSSProperties = { marginTop: 2, width: 18, height: 18, flex: "none", accentColor: blue };

  if (status === "success") {
    return (
      <div style={{ background: "#fff", borderRadius: 16, padding: 28, color: navy, textAlign: "center" }}>
        <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>Thanks, {name.split(" ")[0]}!</h3>
        <p style={{ fontSize: 16 }}>We got your request and will reach out shortly to set up your free price call.</p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} style={{ background: "#fff", borderRadius: 16, padding: 24, color: navy, width: "100%", textAlign: "left" }}>
      <h3 style={{ fontSize: 21, fontWeight: 800, marginBottom: 16 }}>Get your smart film price</h3>
      <label style={{ display: "block", marginBottom: 12 }}>
        <span style={label}>Your name</span>
        <input style={input} autoComplete="name" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label style={{ display: "block", marginBottom: 12 }}>
        <span style={label}>Email</span>
        <input style={input} type="email" autoComplete="email" placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label style={{ display: "block" }}>
        <span style={label}>Phone</span>
        <div style={{ position: "relative" }}>
          <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 17, fontWeight: 600, pointerEvents: "none" }}>🇺🇸 +1</span>
          <input style={{ ...input, paddingLeft: 76 }} type="tel" autoComplete="tel" placeholder="(708) 555-1234" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
      </label>

      <label style={box}>
        <input type="checkbox" checked={smsOk} onChange={(e) => setSmsOk(e.target.checked)} style={check} />
        <span>
          By checking this box, I consent to receive non-marketing text messages from Tintara Smart LLC about my request, such as appointment confirmations and reminders. Message frequency varies. Msg &amp; data rates may apply. Text HELP for assistance, reply STOP to opt out.
        </span>
      </label>
      <label style={{ ...box, marginTop: 10 }}>
        <input type="checkbox" checked={mktOk} onChange={(e) => setMktOk(e.target.checked)} style={check} />
        <span>
          By checking this box, I consent to receive marketing and promotional text messages from Tintara Smart LLC, such as special offers and install availability, at the phone number provided. Frequency may vary. Msg &amp; data rates may apply. Text HELP for assistance, reply STOP to opt out.
        </span>
      </label>
      <p style={{ marginTop: 8, fontSize: 12, color: "#3a4a6b" }}>
        Consent is not a condition of purchase. See our{" "}
        <a href="/privacy-policy" target="_blank" rel="noopener" style={{ color: blue }}>Privacy Policy</a>{" "}and{" "}
        <a href="/terms" target="_blank" rel="noopener" style={{ color: blue }}>Terms</a>.
      </p>

      {error && <p style={{ color: "#dc2626", fontSize: 14, marginTop: 10 }}>{error}</p>}
      {status === "error" && <p style={{ color: "#dc2626", fontSize: 14, marginTop: 10 }}>Something went wrong. Please call or text {business.phone}.</p>}

      <button type="submit" disabled={status === "submitting"} style={{ marginTop: 16, width: "100%", background: blue, color: "#fff", border: "none", borderRadius: 10, padding: "16px", fontSize: 17, fontWeight: 800, cursor: "pointer" }}>
        {status === "submitting" ? "Sending..." : "Get my price"}
      </button>
    </form>
  );
}
