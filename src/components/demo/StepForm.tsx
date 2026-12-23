"use client";

import { useState } from "react";
import { CheckCircle2, Phone } from "lucide-react";
import { business } from "@/lib/constants";
import { isValidEmail, normalizePhone } from "@/lib/validate";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

type Answers = {
  propertyType: string;
  glass: string[];
  windowCount: string;
  owner: string;
  timeline: string;
  priceOk: string;
  bestTime: string;
};

type Question = {
  key: keyof Answers;
  title: string;
  options: string[];
  multi?: boolean;
  note?: string;
};

const questions: Question[] = [
  { key: "propertyType", title: "What is this for?", options: ["My home", "My business"] },
  {
    key: "glass",
    title: "Which glass do you want private?",
    note: "Pick all that apply.",
    multi: true,
    options: ["Bathroom window", "Front door", "Patio or sliding door", "Living room or bedroom windows", "Office or conference room", "Something else"],
  },
  { key: "windowCount", title: "How many windows or doors?", options: ["1", "2 to 4", "5 to 10", "More than 10"] },
  { key: "owner", title: "Do you own the property?", options: ["Yes, I own it", "No, I rent"] },
  { key: "timeline", title: "When do you want it done?", options: ["As soon as possible", "In 1 to 3 months", "Just looking for now"] },
  {
    key: "priceOk",
    title: "Smart film starts at $43/sq ft, installed. Does that work for you?",
    options: ["Yes, that works", "I need to think about it", "No, that is too much"],
  },
  { key: "bestTime", title: "Best time for a quick call?", options: ["Morning", "Afternoon", "Evening", "Saturday"] },
];

const TOTAL = questions.length + 1;

const empty: Answers = { propertyType: "", glass: [], windowCount: "", owner: "", timeline: "", priceOk: "", bestTime: "" };

/** Sends one event to Meta and Clarity, so we can see where people drop off. */
function track(name: string, data: Record<string, string | number> = {}) {
  try {
    window.fbq?.("trackCustom", name, data);
    window.clarity?.("event", name);
  } catch {}
}

const navy = "#0f2147";
const blue = "#1d4ed8";

export function StepForm({ startAtContact = false }: { startAtContact?: boolean }) {
  const [step, setStep] = useState(startAtContact ? questions.length : 0);
  const [a, setA] = useState<Answers>(empty);
  const [stop, setStop] = useState<"" | "rent" | "price" | "looking">("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [smsOk, setSmsOk] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const q = questions[step];
  const answered = q ? (q.multi ? a.glass.length > 0 : Boolean(a[q.key])) : true;

  const disqualify = (reason: "rent" | "looking" | "price") => {
    track("FormDisqualified", { reason });
    setStop(reason);
  };

  const next = (current: Answers = a) => {
    if (q?.key === "owner" && current.owner === "No, I rent") return disqualify("rent");
    if (q?.key === "timeline" && current.timeline === "Just looking for now") return disqualify("looking");
    if (q?.key === "priceOk" && current.priceOk === "No, that is too much") return disqualify("price");
    if (q) track("FormStep", { step: step + 1, question: q.key, answer: q.multi ? current.glass.join(", ") : String(current[q.key]) });
    setStep((s) => Math.min(s + 1, questions.length));
  };

  const pick = (option: string) => {
    if (!q) return;
    if (q.multi) {
      setA((prev) => ({
        ...prev,
        glass: prev.glass.includes(option) ? prev.glass.filter((g) => g !== option) : [...prev.glass, option],
      }));
      return;
    }
    const updated = { ...a, [q.key]: option };
    setA(updated);
    setTimeout(() => next(updated), 180);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Please enter your name.";
    if (!normalizePhone(phone)) errs.phone = "Enter a 10-digit phone number.";
    if (!isValidEmail(email)) errs.email = "Enter a valid email.";
    if (!city.trim()) errs.city = "Please enter your city.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("submitting");
    try {
      const fd = new FormData();
      fd.append("source", "demo");
      fd.append("name", name);
      fd.append("phone", phone);
      fd.append("email", email);
      fd.append("city", city);
      fd.append("propertyType", a.propertyType === "My business" ? "commercial" : "residential");
      fd.append("glass", a.glass.join(", "));
      fd.append("windowCount", a.windowCount);
      fd.append("owner", a.owner);
      fd.append("timeline", a.timeline);
      fd.append("priceOk", a.priceOk);
      fd.append("bestTime", a.bestTime);
      fd.append("smsConsent", smsOk ? "Yes" : "No");
      const res = await fetch("/api/quote", { method: "POST", body: fd });
      if (!res.ok) throw new Error("failed");
      window.fbq?.("track", "Lead", { content_name: "Call booked" });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const card: React.CSSProperties = {
    width: "100%",
    maxWidth: 520,
    background: "#fff",
    color: navy,
    borderRadius: 20,
    overflow: "hidden",
    textAlign: "left",
    boxShadow: "0 24px 60px rgba(0,0,0,0.3)",
  };

  if (status === "success") {
    return (
      <div style={{ ...card, padding: "32px 24px", textAlign: "center" }}>
        <CheckCircle2 size={40} color={blue} style={{ margin: "0 auto" }} />
        <h3 style={{ fontSize: 26, fontWeight: 800, margin: "16px 0 8px" }}>Your call is booked.</h3>
        <p style={{ margin: "0 0 16px", fontSize: 15, lineHeight: 1.5, color: "#3a4a6b" }}>
          Luka will call you within 24 hours{a.bestTime ? ` (${a.bestTime.toLowerCase()})` : ""}. To get your exact price on the call, have this ready:
        </p>
        <ol style={{ margin: "0 auto", padding: 0, listStyle: "none", maxWidth: 360, textAlign: "left", fontSize: 15, lineHeight: 1.6 }}>
          <li><strong>1. Measure just the glass</strong>, width × height in inches.</li>
          <li><strong>2. Count</strong> how many windows or doors.</li>
          <li><strong>3. Text 1 or 2 photos</strong> to {business.phone}.</li>
        </ol>
        <a href={business.phoneHref} style={{ display: "inline-flex", gap: 8, alignItems: "center", marginTop: 20, color: blue, fontWeight: 600, textDecoration: "none" }}>
          <Phone size={16} /> {business.phone}
        </a>
      </div>
    );
  }

  if (stop) {
    return (
      <div style={{ ...card, padding: "32px 24px", textAlign: "center" }}>
        <h3 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 10px" }}>
          {stop === "rent" ? "The owner needs to approve it" : stop === "looking" ? "No problem, take your time" : "Thanks for being honest"}
        </h3>
        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: "#3a4a6b" }}>
          {stop === "rent"
            ? "Smart film goes on the glass itself, so the property owner has to say yes. Send this page to your landlord, and if they're interested we'll take it from there."
            : stop === "looking"
            ? "Save this page and come back when you're ready. When you are, it takes 1 minute to book your free price call."
            : "Smart film is a premium product and the price includes professional installation and a 2-year warranty. If your budget changes, we'd love to help."}
        </p>
        <button
          type="button"
          onClick={() => { setStop(""); setA((p) => ({ ...p, [stop === "rent" ? "owner" : stop === "looking" ? "timeline" : "priceOk"]: "" })); }}
          style={{ marginTop: 18, background: "none", border: "none", color: blue, fontWeight: 600, fontSize: 15, cursor: "pointer" }}
        >
          ← Change my answer
        </button>
      </div>
    );
  }

  const progress = Math.round(((step + 1) / TOTAL) * 100);

  return (
    <div style={card}>
      <div style={{ height: 6, background: "#e6ecf5" }}>
        <div style={{ height: 6, width: `${progress}%`, background: blue, transition: "width 0.3s" }} />
      </div>
      <div style={{ padding: "22px 22px 8px" }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#6b7a99", marginBottom: 8 }}>
          Step {step + 1} of {TOTAL}
        </div>

        {q ? (
          <>
            <h3 style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.25, margin: 0 }}>{q.title}</h3>
            {q.note && <p style={{ margin: "6px 0 0", fontSize: 14, color: "#6b7a99" }}>{q.note}</p>}
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 16 }}>
              {q.options.map((o) => {
                const active = q.multi ? a.glass.includes(o) : a[q.key] === o;
                return (
                  <button
                    key={o}
                    type="button"
                    onClick={() => pick(o)}
                    aria-pressed={active}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "15px 16px",
                      borderRadius: 12,
                      border: `2px solid ${active ? blue : "#dbe3f0"}`,
                      background: active ? "#eef3ff" : "#fff",
                      color: navy,
                      fontSize: 16,
                      fontWeight: 600,
                      textAlign: "left",
                      cursor: "pointer",
                    }}
                  >
                    <span
                      style={{
                        flex: "none",
                        width: 20,
                        height: 20,
                        borderRadius: q.multi ? 5 : 999,
                        border: `2px solid ${active ? blue : "#b6c2d9"}`,
                        background: active ? blue : "#fff",
                        boxShadow: active ? "inset 0 0 0 3px #fff" : "none",
                      }}
                    />
                    {o}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <form id="step-contact" noValidate onSubmit={submit}>
            <h3 style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.25, margin: 0 }}>Where should we send your price?</h3>
            <p style={{ margin: "6px 0 0", fontSize: 14, color: "#6b7a99" }}>Luka will call you for a free 10 minute price call.</p>
            {[
              { id: "name", label: "Name", value: name, set: setName, type: "text", auto: "name", ph: "Jane Smith" },
              { id: "phone", label: "Phone", value: phone, set: setPhone, type: "tel", auto: "tel", ph: "(708) 555-1234" },
              { id: "email", label: "Email", value: email, set: setEmail, type: "email", auto: "email", ph: "jane@gmail.com" },
              { id: "city", label: "City", value: city, set: setCity, type: "text", auto: "address-level2", ph: "Your city" },
            ].map((f) => (
              <label key={f.id} style={{ display: "block", marginTop: 14 }}>
                <span style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>{f.label}</span>
                <input
                  type={f.type}
                  autoComplete={f.auto}
                  value={f.value}
                  placeholder={f.ph}
                  onChange={(e) => f.set(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "13px 14px",
                    borderRadius: 10,
                    border: `2px solid ${errors[f.id] ? "#dc2626" : "#dbe3f0"}`,
                    fontSize: 16,
                    color: navy,
                    background: "#fff",
                  }}
                />
                {errors[f.id] && <span style={{ display: "block", color: "#dc2626", fontSize: 13, marginTop: 4 }}>{errors[f.id]}</span>}
              </label>
            ))}
            <label style={{ display: "flex", gap: 10, alignItems: "flex-start", marginTop: 16, fontSize: 12.5, lineHeight: 1.45, color: "#3a4a6b", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={smsOk}
                onChange={(e) => setSmsOk(e.target.checked)}
                style={{ marginTop: 2, width: 18, height: 18, flex: "none", accentColor: blue }}
              />
              <span>
                I agree to receive text messages from Tintara Smart LLC, including transactional messages about my request (booking links, appointment reminders, project updates) and occasional promotional offers. Message frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out, HELP for help. Consent is not required to buy. See our{" "}
                <a href="/privacy-policy" target="_blank" rel="noopener" style={{ color: blue }}>Privacy Policy</a>.
              </span>
            </label>
            {status === "error" && (
              <p style={{ color: "#dc2626", fontSize: 14, marginTop: 12 }}>Something went wrong. Please call or text {business.phone}.</p>
            )}
          </form>
        )}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16, background: blue }}>
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          style={{ background: "none", border: "none", color: "#fff", opacity: step === 0 ? 0.4 : 1, fontWeight: 700, fontSize: 15, padding: "16px 20px", cursor: step === 0 ? "default" : "pointer" }}
        >
          ← PREV
        </button>
        {q ? (
          <button
            type="button"
            onClick={() => answered && next()}
            disabled={!answered}
            style={{ background: "none", border: "none", color: "#fff", opacity: answered ? 1 : 0.4, fontWeight: 700, fontSize: 15, padding: "16px 20px", cursor: answered ? "pointer" : "default" }}
          >
            NEXT →
          </button>
        ) : (
          <button
            type="submit"
            form="step-contact"
            style={{ background: "#fff", border: "none", color: navy, fontWeight: 800, fontSize: 15, padding: "11px 18px", margin: "6px 10px", borderRadius: 999, cursor: "pointer" }}
          >
            {status === "submitting" ? "Sending..." : "Book my free call →"}
          </button>
        )}
      </div>
    </div>
  );
}
