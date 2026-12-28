"use client";

import { useEffect, useRef, useState } from "react";
import { Phone } from "lucide-react";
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
];

const CONTACT_STEPS = 3; // name, email, phone
const TOTAL = questions.length + CONTACT_STEPS;
const BOOKING_URL = "https://api.leadconnectorhq.com/widget/bookings/tintara-price-call";
const TINTARA_PIXEL = "28754151277597469";

function watchBooking(frame: HTMLIFrameElement) {
  const origin = new URL(BOOKING_URL).origin;
  const sent = new Set<string>();
  function onMessage({ source, origin: sender, data }: MessageEvent) {
    if (!source || source !== frame.contentWindow || sender !== origin) return;
    if (!Array.isArray(data) || data[0] !== "msgsndr-booking-complete") return;
    if (typeof window.fbq !== "function") return;

    // Never forward the widget payload or contact details to Meta.
    const booking = data[1];
    const id = booking?.appointmentId ?? booking?.appointmentUuid ?? booking?.id;
    const key = typeof id === "string" && /^[a-zA-Z0-9_-]{6,128}$/.test(id)
      ? "tintara:schedule:" + id : null;
    // Some widgets omit an ID. Count at most one such completion per frame.
    if (sent.has("anonymous") || (key ? sent.has(key) : sent.size > 0)) return;
    try {
      if (key && sessionStorage.getItem(key)) return;
    } catch { /* Storage may be disabled. */ }

    try {
      window.fbq("trackSingle", TINTARA_PIXEL, "Schedule", { content_name: "Smart Film Price Call" });
    } catch { return; }
    sent.add(key ?? "anonymous");
    try {
      if (key) sessionStorage.setItem(key, "1");
    } catch { /* In-memory guard still applies. */ }
  }
  window.addEventListener("message", onMessage);
  return () => window.removeEventListener("message", onMessage);
}

const empty: Answers = { propertyType: "", glass: [], windowCount: "", owner: "", timeline: "", priceOk: "" };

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
  const [cstep, setCstep] = useState(0);
  const [smsOk, setSmsOk] = useState(false);
  const [mktOk, setMktOk] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const calendar = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (status === "success" && calendar.current) return watchBooking(calendar.current);
  }, [status]);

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

  const fieldError = (i: number): string => {
    if (i === 0 && !name.trim()) return "Please enter your name.";
    if (i === 1 && !isValidEmail(email)) return "Enter a valid email.";
    if (i === 2 && !normalizePhone(phone)) return "Enter a 10-digit phone number.";
    return "";
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = fieldError(cstep);
    setErrors(err ? { [cstep]: err } : {});
    if (err) return;
    if (cstep < CONTACT_STEPS - 1) {
      track("FormStep", { step: questions.length + cstep + 1, question: ["name", "email", "phone"][cstep] });
      setCstep((c) => c + 1);
      return;
    }

    setStatus("submitting");
    try {
      const fd = new FormData();
      fd.append("source", "demo");
      fd.append("name", name);
      fd.append("phone", phone);
      fd.append("email", email);
      fd.append("propertyType", a.propertyType === "My business" ? "commercial" : "residential");
      fd.append("glass", a.glass.join(", "));
      fd.append("windowCount", a.windowCount);
      fd.append("owner", a.owner);
      fd.append("timeline", a.timeline);
      fd.append("priceOk", a.priceOk);
      fd.append("smsConsent", smsOk ? "Yes" : "No");
      fd.append("smsMarketingConsent", mktOk ? "Yes" : "No");
      const res = await fetch("/api/quote", { method: "POST", body: fd });
      if (!res.ok) throw new Error("failed");
      setStatus("success");
      try {
        window.fbq?.("track", "Lead", { content_name: "Price call requested" });
      } catch { /* Tracking must never prevent booking. */ }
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
    const parts = name.trim().split(/\s+/);
    const qs = new URLSearchParams({
      first_name: parts[0] ?? "",
      last_name: parts.slice(1).join(" "),
      email,
      phone: `+1${normalizePhone(phone)}`,
    });
    return (
      <div
        role="dialog"
        aria-label="Book your free price call"
        style={{ position: "fixed", inset: 0, zIndex: 50, overflowY: "auto", background: "#f4f7fc", color: navy, textAlign: "center" }}
      >
        <div style={{ maxWidth: 1040, margin: "0 auto", padding: "24px 16px 48px" }}>
          <div style={{ height: 34, borderRadius: 999, background: "#e3e9f4", overflow: "hidden", margin: "0 auto 24px", maxWidth: 900 }}>
            <div
              style={{
                width: "90%",
                height: "100%",
                borderRadius: 999,
                background: `repeating-linear-gradient(45deg, ${blue}, ${blue} 14px, #4f86f7 14px, #4f86f7 28px)`,
                color: "#fff",
                fontSize: 14,
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              Almost done...
            </div>
          </div>
          <h2 style={{ fontSize: "clamp(28px, 4.6vw, 48px)", fontWeight: 800, lineHeight: 1.12, letterSpacing: "-0.03em", margin: "0 0 14px" }}>
            <span style={{ textDecoration: "underline" }}>LAST STEP:</span> Book your free call to get your exact price
          </h2>
          <p style={{ maxWidth: 760, margin: "0 auto 24px", fontSize: "clamp(16px, 1.8vw, 19px)", lineHeight: 1.5, color: "#3a4a6b" }}>
            Pick a day and time below. Our team will call you for about 15 minutes, look at your glass sizes and give you a clear price.
            If smart film isn&apos;t a good fit for your home, we&apos;ll tell you honestly.
          </p>
          <div style={{ background: "#fff", borderRadius: 16, boxShadow: "0 20px 50px rgba(15,35,80,0.12)", overflow: "hidden" }}>
            <iframe
              ref={calendar}
              src={`${BOOKING_URL}?${qs.toString()}`}
              title="Book your free price call"
              style={{ width: "100%", height: 760, border: "none", display: "block" }}
            />
          </div>
          <p style={{ margin: "18px 0 0", fontSize: 15, color: "#3a4a6b" }}>
            Have ready: width and height of each glass, how many windows or doors, and 1 or 2 photos.
          </p>
          <a href={business.phoneHref} style={{ display: "inline-flex", gap: 8, alignItems: "center", marginTop: 12, color: blue, fontWeight: 600, textDecoration: "none" }}>
            <Phone size={16} /> Prefer to call now? {business.phone}
          </a>
        </div>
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

  const shown = (q ? step : questions.length + cstep) + 1;
  const progress = Math.round((shown / TOTAL) * 100);

  return (
    <div style={card}>
      <div style={{ height: 6, background: "#e6ecf5" }}>
        <div style={{ height: 6, width: `${progress}%`, background: blue, transition: "width 0.3s" }} />
      </div>
      <div style={{ padding: "22px 22px 8px" }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#6b7a99", marginBottom: 8 }}>
          Step {shown} of {TOTAL}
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
            {(() => {
              const f = [
                { label: "Your name", value: name, set: setName, type: "text", auto: "name", ph: "Full name" },
                { label: "Email", value: email, set: setEmail, type: "email", auto: "email", ph: "you@email.com" },
                { label: "Phone", value: phone, set: setPhone, type: "tel", auto: "tel", ph: "(708) 555-1234" },
              ][cstep];
              return (
                <label key={cstep} style={{ display: "block" }}>
                  <span style={{ display: "block", fontSize: 21, fontWeight: 800, lineHeight: 1.25, marginBottom: 14 }}>{f.label}</span>
                  <div style={{ position: "relative" }}>
                  {f.type === "tel" && (
                    <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 17, color: navy, fontWeight: 600, pointerEvents: "none" }}>🇺🇸 +1</span>
                  )}
                  <input
                    autoFocus
                    type={f.type}
                    autoComplete={f.auto}
                    value={f.value}
                    placeholder={f.ph}
                    onChange={(e) => f.set(e.target.value)}
                    style={{
                      width: "100%",
                      padding: f.type === "tel" ? "14px 14px 14px 76px" : "14px 14px",
                      borderRadius: 10,
                      border: `2px solid ${errors[cstep] ? "#dc2626" : "#dbe3f0"}`,
                      fontSize: 17,
                      color: navy,
                      background: "#fff",
                    }}
                  />
                  </div>
                  {errors[cstep] && <span style={{ display: "block", color: "#dc2626", fontSize: 13, marginTop: 4 }}>{errors[cstep]}</span>}
                </label>
              );
            })()}
            {cstep === CONTACT_STEPS - 1 && (
            <>
            <label style={{ display: "flex", gap: 10, alignItems: "flex-start", marginTop: 16, fontSize: 12.5, lineHeight: 1.45, color: "#3a4a6b", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={smsOk}
                onChange={(e) => setSmsOk(e.target.checked)}
                style={{ marginTop: 2, width: 18, height: 18, flex: "none", accentColor: blue }}
              />
              <span>
                By checking this box, I consent to receive non-marketing text messages from Tintara Smart LLC about my request, such as appointment confirmations and reminders. Message frequency varies. Msg &amp; data rates may apply. Text HELP for assistance, reply STOP to opt out.
              </span>
            </label>
            <label style={{ display: "flex", gap: 10, alignItems: "flex-start", marginTop: 10, fontSize: 12.5, lineHeight: 1.45, color: "#3a4a6b", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={mktOk}
                onChange={(e) => setMktOk(e.target.checked)}
                style={{ marginTop: 2, width: 18, height: 18, flex: "none", accentColor: blue }}
              />
              <span>
                By checking this box, I consent to receive marketing and promotional text messages from Tintara Smart LLC, such as special offers and install availability, at the phone number provided. Frequency may vary. Msg &amp; data rates may apply. Text HELP for assistance, reply STOP to opt out.
              </span>
            </label>
            <p style={{ marginTop: 8, fontSize: 12, color: "#3a4a6b" }}>
              Consent is not a condition of purchase. See our{" "}
              <a href="/privacy-policy" target="_blank" rel="noopener" style={{ color: blue }}>Privacy Policy</a>{" "}and{" "}
              <a href="/terms" target="_blank" rel="noopener" style={{ color: blue }}>Terms</a>.
            </p>
            </>
            )}
            {status === "error" && (
              <p style={{ color: "#dc2626", fontSize: 14, marginTop: 12 }}>Something went wrong. Please call or text {business.phone}.</p>
            )}
          </form>
        )}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16, background: blue }}>
        <button
          type="button"
          onClick={() => (!q && cstep > 0 ? setCstep((c) => c - 1) : setStep((s) => Math.max(0, s - 1)))}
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
            {cstep < CONTACT_STEPS - 1 ? "NEXT →" : status === "submitting" ? "Sending..." : "SUBMIT →"}
          </button>
        )}
      </div>
    </div>
  );
}
