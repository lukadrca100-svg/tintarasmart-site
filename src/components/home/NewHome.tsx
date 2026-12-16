"use client";

import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import { business } from "@/lib/constants";
import { DemoForm } from "@/components/demo/DemoForm";
import { estimate, isValidEmail, PRICING } from "@/lib/validate";

const NAVY = "#0f2147";
const BLUE = "#1d4ed8";
const MUTED = "#3a4a6b";
const LIGHT = "#f3f6fb";
const LINE = "#c8d3e6";

const heading: CSSProperties = {
  fontWeight: 600,
  letterSpacing: "-0.055em",
  lineHeight: 1,
  margin: 0,
};

type Row = { id: number; w: string; h: string; q: string };
type Tier = "pro" | "diy";

/** Keeps only digits, max 10, and shows them as (312) 555-1234 while typing. */
function formatUsPhone(raw: string) {
  const d = raw.replace(/\D/g, "").slice(0, 10);
  if (d.length <= 3) return d;
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

function useVideoProps() {
  return {
    autoPlay: true,
    muted: true,
    loop: true,
    playsInline: true,
    preload: "auto" as const,
  };
}

export function SwitchImage({
  priv,
  clear,
  alt,
  frosted,
  onToggle,
}: {
  priv: string;
  clear: string;
  alt: string;
  frosted: boolean;
  onToggle: () => void;
}) {
  return (
    <div style={{ flex: "1 1 520px", position: "relative", minHeight: 560, overflow: "hidden", background: "#e6ecf5" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={priv} alt={`${alt}, private`} style={imgFill} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={clear}
        alt={`${alt}, clear`}
        style={{ ...imgFill, opacity: frosted ? 0 : 1, transition: "opacity 0.9s ease" }}
      />
      <button type="button" onClick={onToggle} style={chip}>
        {frosted ? "Private" : "Clear"} · tap to switch
      </button>
    </div>
  );
}

const imgFill: CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" };

const chip: CSSProperties = {
  position: "absolute",
  left: 20,
  bottom: 20,
  minHeight: 44,
  padding: "0 18px",
  border: "1px solid rgba(255,255,255,0.25)",
  borderRadius: 999,
  background: "rgba(12,26,58,0.7)",
  backdropFilter: "blur(10px)",
  WebkitBackdropFilter: "blur(10px)",
  color: "#fff",
  fontFamily: "inherit",
  fontSize: 12,
  letterSpacing: 3,
  textTransform: "uppercase",
  fontWeight: 600,
  cursor: "pointer",
};

function Panel({
  n,
  title,
  text,
  media,
  flip,
  bg,
}: {
  n: string;
  title: string;
  text: string;
  media: React.ReactNode;
  flip?: boolean;
  bg: string;
}) {
  const copy = (
    <div style={{ flex: "1 1 520px", display: "flex", alignItems: "center", padding: "72px clamp(24px, 6vw, 96px)" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 560 }}>
        <span style={{ fontSize: 14, letterSpacing: 3, color: BLUE, fontWeight: 600 }}>{n}</span>
        <h2 style={{ ...heading, fontSize: "clamp(38px, 4.6vw, 64px)" }}>{title}</h2>
        <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: MUTED }}>{text}</p>
        <div>
          <a href="#calculator" style={btnBlue}>
            Book a free call
          </a>
        </div>
      </div>
    </div>
  );
  return (
    <div style={{ display: "flex", flexWrap: flip ? "wrap-reverse" : "wrap", background: bg }}>
      {flip ? (
        <>
          {media}
          {copy}
        </>
      ) : (
        <>
          {copy}
          {media}
        </>
      )}
    </div>
  );
}

const btnBlue: CSSProperties = {
  display: "inline-block",
  background: BLUE,
  color: "#fff",
  textDecoration: "none",
  fontWeight: 600,
  padding: "15px 26px",
  borderRadius: 999,
};

const input: CSSProperties = {
  height: 44,
  border: `1px solid ${LINE}`,
  borderRadius: 10,
  padding: "0 10px",
  fontSize: 16,
  color: NAVY,
  fontFamily: "inherit",
  width: "100%",
  boxSizing: "border-box",
};

const label: CSSProperties = { display: "flex", flexDirection: "column", gap: 4, fontSize: 13, color: MUTED };

export function NewHome() {
  const [frosted, setFrosted] = useState(true);
  const [tier, setTier] = useState<Tier>("pro");
  const [rows, setRows] = useState<Row[]>([{ id: 1, w: "60", h: "72", q: "1" }]);
  const [nextId, setNextId] = useState(2);
  const [zones, setZones] = useState("1");
  const [form, setForm] = useState({ name: "", phone: "", email: "", city: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const video = useVideoProps();

  // The gate starts frosted and clears as soon as the visitor starts scrolling.
  useEffect(() => {
    const clear = () => setFrosted(false);
    const opts = { passive: true, once: true } as const;
    window.addEventListener("scroll", clear, opts);
    window.addEventListener("wheel", clear, opts);
    window.addEventListener("touchmove", clear, opts);
    return () => {
      window.removeEventListener("scroll", clear);
      window.removeEventListener("wheel", clear);
      window.removeEventListener("touchmove", clear);
    };
  }, []);

  const toggle = () => setFrosted((f) => !f);

  const sized = rows.map((r) => {
    const w = Number(r.w) || 0;
    const h = Number(r.h) || 0;
    const q = Number(r.q) || 0;
    return { ...r, area: (w * h * q) / 144 };
  });
  const sqft = sized.reduce((s, r) => s + r.area, 0);
  const zoneCount = Math.max(1, Math.floor(Number(zones) || 1));
  const pro = estimate(sqft, zoneCount);
  const total = tier === "pro" ? pro.total : Math.round(sqft * 30) + zoneCount * PRICING.perZone;
  const rateText = tier === "pro" ? `$${pro.rate}/sq ft installed` : "$30/sq ft, film only";

  const setRow = (id: number, key: "w" | "h" | "q", v: string) =>
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, [key]: v } : r)));

  async function submit(e: FormEvent) {
    e.preventDefault();
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length !== 10) {
      setStatus("error");
      setError("Please enter a 10-digit US phone number, for example (312) 555-1234.");
      return;
    }
    if (!isValidEmail(form.email)) {
      setStatus("error");
      setError("Please enter a valid email, for example name@gmail.com.");
      return;
    }
    setStatus("sending");
    setError("");
    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("phone", form.phone);
    fd.append("email", form.email);
    fd.append("city", form.city);
    fd.append(
      "windows",
      JSON.stringify(
        rows.map((r, i) => ({ label: `Window ${i + 1}`, width: Number(r.w) || 0, height: Number(r.h) || 0, qty: Number(r.q) || 1 }))
      )
    );
    fd.append("zones", String(zoneCount));
    fd.append(
      "message",
      `Option: ${tier === "pro" ? "Pro Install" : "DIY (film only)"} · Estimate shown: ${money(total)} · Deposit: ${money(total / 2)}`
    );
    try {
      const res = await fetch("/api/quote", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please call us.");
      setStatus("sent");
      // Tell Meta a lead came in from the website.
      (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.("track", "Lead");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please call us.");
    }
  }

  return (
    <div style={{ fontFamily: "var(--font-inter), Inter, system-ui, sans-serif", color: NAVY, background: "#fff" }}>
      {/* Gate: logo over frosted video, clears on scroll */}
      <section style={{ position: "relative", height: "100vh", minHeight: 560, overflow: "hidden", background: NAVY, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <video className="v-desk" {...video} poster="/media/hero-desktop.jpg" aria-hidden="true" style={imgFill}>
          <source src="/media/hero-desktop.mp4" type="video/mp4" />
        </video>
        <video className="v-mob" {...video} poster="/media/hero-mobile.jpg" aria-hidden="true" style={imgFill}>
          <source src="/media/hero-mobile.mp4" type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            backdropFilter: "blur(26px)",
            WebkitBackdropFilter: "blur(26px)",
            background: "rgba(255,255,255,0.45)",
            opacity: frosted ? 1 : 0,
            transition: "opacity 0.9s ease",
          }}
        />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 28, padding: 24 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-full.png" alt={business.name} style={{ width: 300, maxWidth: "70vw", height: "auto" }} />
          <span style={{ fontSize: 14, letterSpacing: 6, textTransform: "uppercase", fontWeight: 600, background: "rgba(255,255,255,0.9)", padding: "10px 20px", borderRadius: 999 }}>
            {frosted ? "Private" : "Clear"}
          </span>
        </div>
      </section>

      <header id="site" style={{ position: "sticky", top: 0, zIndex: 6, background: "#fff", borderBottom: "1px solid #e6ecf5" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "16px 24px", display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", justifyContent: "space-between" }}>
          <a href="#site" style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-mark.png" alt="" style={{ height: 40, width: "auto" }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-wordmark.png" alt={business.name} style={{ height: 30, width: "auto" }} />
          </a>
          <nav style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center", fontSize: 15, fontWeight: 500 }}>
            <a href="#what" style={{ color: NAVY, textDecoration: "none" }}>Smart film</a>
            <a href="#calculator" style={{ color: NAVY, textDecoration: "none" }}>Get a price</a>
            <a href={business.phoneHref} style={{ ...btnBlue, padding: "11px 18px" }}>Schedule now</a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section style={{ position: "relative", overflow: "hidden", background: NAVY }}>
          <video {...video} poster="/media/hero-desktop.jpg" aria-hidden="true" style={{ ...imgFill, filter: "blur(30px)", transform: "scale(1.2)", opacity: 0.55 }}>
            <source src="/media/hero-desktop.mp4" type="video/mp4" />
          </video>
          <div style={{ position: "relative", maxWidth: 1240, margin: "0 auto", padding: "88px 24px", color: "#fff", display: "flex", flexDirection: "column", gap: 22 }}>
            <span style={{ fontSize: 13, letterSpacing: 3, textTransform: "uppercase", fontWeight: 600, color: "#bcd0f7" }}>Chicago &amp; suburbs</span>
            <h1 style={{ ...heading, fontSize: "clamp(42px, 5.6vw, 80px)", lineHeight: 0.98, maxWidth: 900 }}>
              Chicago&apos;s smart window film installers.
            </h1>
            <p style={{ margin: 0, fontSize: 19, lineHeight: 1.55, color: "#e3ebfa", maxWidth: 520 }}>
              Privacy at the touch of a button, on the glass you already have.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a href="#calculator" style={{ ...btnBlue, background: "#fff", color: NAVY }}>Book a free call</a>
              <a href="#what" style={{ border: "1px solid #bcd0f7", color: "#fff", textDecoration: "none", fontWeight: 600, padding: "15px 26px", borderRadius: 999 }}>Learn more</a>
            </div>
          </div>
        </section>

        {/* Three split panels */}
        <section id="what">
          <Panel
            n="01"
            title="Privacy at the touch of a button."
            text="Frosted to clear in a second, from a wall switch, remote, or Alexa, Google Home and Apple HomeKit. And if the power goes out, the glass stays private."
            bg="#fff"
            media={<SwitchImage priv="/media/great-room-frosted.jpg" clear="/media/great-room-clear.jpg" alt="Great room with smart film" frosted={frosted} onToggle={toggle} />}
          />
          <Panel
            n="02"
            title="UV protection and a cooler home."
            text="Smart film blocks UV rays, helping protect your floors, furniture and skin. Less sun heat through the glass means your AC does not have to work as hard."
            bg={LIGHT}
            flip
            media={<SwitchImage priv="/media/bathroom-frosted.jpg" clear="/media/bathroom-clear.jpg" alt="Primary bathroom with smart film" frosted={frosted} onToggle={toggle} />}
          />
          <Panel
            n="03"
            title="Installed on the glass you already have."
            text="We measure, cut and install the film on your existing windows and doors. No replacement, no construction, just a clean finish."
            bg="#fff"
            media={<SwitchImage priv="/media/exterior-private.jpg" clear="/media/exterior-clear.jpg" alt="Home with smart film windows" frosted={frosted} onToggle={toggle} />}
          />
        </section>

        {/* Book a free call (replaces the price calculator) */}
        <section id="calculator" style={{ padding: "96px 24px 120px", background: LIGHT }}>
          <div style={{ maxWidth: 820, margin: "0 auto", background: NAVY, borderRadius: 28, padding: "48px clamp(20px, 4vw, 48px)", display: "flex", flexDirection: "column", gap: 18 }}>
            <span style={{ fontSize: 14, letterSpacing: 3, textTransform: "uppercase", color: "#93b4f5", fontWeight: 600 }}>Book your free call</span>
            <h2 style={{ ...heading, fontSize: "clamp(32px, 4vw, 52px)", color: "#fff" }}>Your price in one short call.</h2>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "#c8d3e6" }}>
              Pick a time and we call you. No home visit needed. Pricing starts at $43/sq ft, installation included.
            </p>
            <div className="demo-form-dark">
              <DemoForm />
            </div>
          </div>
        </section>

      </main>

      <footer style={{ background: NAVY, color: "#fff", padding: "64px 24px 140px" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: 40, justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: "1 1 260px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-footer.png" alt={business.name} style={{ width: 180, height: "auto" }} />
            <span style={{ fontSize: 15, color: LINE }}>Smart privacy, instantly. Serving Chicago and the suburbs.</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 15 }}>
            <span style={{ fontSize: 12, letterSpacing: 2, color: "#93b4f5", fontWeight: 600 }}>GET STARTED</span>
            <a href="#calculator" style={{ color: "#fff", textDecoration: "none" }}>Get a price</a>
            <a href={business.phoneHref} style={{ color: "#fff", textDecoration: "none" }}>{business.phone}</a>
            <a href={`mailto:${business.email}`} style={{ color: "#fff", textDecoration: "none" }}>{business.email}</a>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 15 }}>
            <span style={{ fontSize: 12, letterSpacing: 2, color: "#93b4f5", fontWeight: 600 }}>FOLLOW</span>
            <a href={business.social.instagram} style={{ color: "#fff", textDecoration: "none" }}>Instagram</a>
            <a href={business.social.tiktok} style={{ color: "#fff", textDecoration: "none" }}>TikTok</a>
            <a href={business.social.youtube} style={{ color: "#fff", textDecoration: "none" }}>YouTube</a>
            <a href="/privacy-policy" style={{ color: LINE, textDecoration: "none" }}>Privacy policy</a>
          </div>
        </div>
      </footer>

      <FloatingSwitch frosted={frosted} onToggle={toggle} />
    </div>
  );
}

/** Floating Private / Clear switch at the bottom of the screen. */
export function FloatingSwitch({ frosted, onToggle }: { frosted: boolean; onToggle: () => void }) {
  return (
  <div style={{ position: "fixed", left: 0, right: 0, bottom: 22, zIndex: 10, display: "flex", justifyContent: "center", padding: "0 16px", pointerEvents: "none" }}>
    <div style={{ pointerEvents: "auto", display: "flex", flexWrap: "wrap", alignItems: "center", gap: 18, background: "rgba(12,26,58,0.72)", backdropFilter: "blur(18px) saturate(140%)", WebkitBackdropFilter: "blur(18px) saturate(140%)", border: "1px solid rgba(255,255,255,0.16)", borderRadius: 999, padding: "12px 26px", boxShadow: "0 18px 40px rgba(8,18,40,0.35)" }}>
      <span style={{ fontSize: 11, letterSpacing: 4, textTransform: "uppercase", fontWeight: 600, color: frosted ? "#fff" : "rgba(255,255,255,0.4)", transition: "color 0.4s" }}>Private</span>
      <button
        type="button"
        onClick={onToggle}
        aria-label="Switch glass between private and clear"
        aria-pressed={!frosted}
        style={{ position: "relative", width: 66, height: 34, borderRadius: 999, border: "1px solid rgba(255,255,255,0.22)", cursor: "pointer", padding: 0, background: frosted ? "rgba(255,255,255,0.12)" : "#2f6bff", boxShadow: frosted ? "none" : "0 0 18px rgba(47,107,255,0.65)", transition: "background 0.45s, box-shadow 0.45s" }}
      >
        <span style={{ position: "absolute", top: 3, left: 3, width: 26, height: 26, borderRadius: "50%", background: "linear-gradient(145deg, #ffffff, #dfe6f2)", boxShadow: "0 2px 6px rgba(0,0,0,0.3)", transform: `translateX(${frosted ? 0 : 32}px)`, transition: "transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)" }} />
      </button>
      <span style={{ fontSize: 11, letterSpacing: 4, textTransform: "uppercase", fontWeight: 600, color: frosted ? "rgba(255,255,255,0.4)" : "#fff", transition: "color 0.4s" }}>Clear</span>
    </div>
  </div>
  );
}
