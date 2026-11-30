"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { business } from "@/lib/constants";
import { FloatingSwitch, SwitchImage } from "@/components/home/NewHome";

const NAVY = "#0f2147";
const BLUE = "#1d4ed8";
const MUTED = "#3a4a6b";
const LIGHT = "#f3f6fb";

const heading: CSSProperties = { fontWeight: 600, letterSpacing: "-0.055em", lineHeight: 1, margin: 0 };
const kicker: CSSProperties = { fontSize: 13, letterSpacing: 3, textTransform: "uppercase", fontWeight: 600, color: BLUE };
const btnBlue: CSSProperties = {
  display: "inline-block",
  background: BLUE,
  color: "#fff",
  textDecoration: "none",
  fontWeight: 600,
  padding: "16px 28px",
  borderRadius: 999,
};

const steps = [
  { n: "01", title: "Book in 60 seconds", text: "Fill out the short form. We call or text you within 24 hours to pick a time." },
  { n: "02", title: "Try it on your own glass", text: "We put a test piece right on your window or door. You switch it clear and private yourself." },
  { n: "03", title: "Exact price on the spot", text: "We measure everything and give you a clear price. No pressure, no obligation." },
];

const included = [
  "Professional installation on your existing glass",
  "Remote control, with phone and Alexa control available",
  "Clean, flat wiring that blends into the frame",
  "2-year film warranty",
  "Free cleaning kit with every install",
  "Install about 2 weeks after you approve",
];

function Split({ n, title, text, media, flip, bg }: { n: string; title: string; text: string; media: ReactNode; flip?: boolean; bg: string }) {
  const copy = (
    <div style={{ flex: "1 1 520px", display: "flex", alignItems: "center", padding: "72px clamp(24px, 6vw, 96px)" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 560 }}>
        <span style={{ ...kicker, letterSpacing: 3 }}>{n}</span>
        <h2 style={{ ...heading, fontSize: "clamp(36px, 4.4vw, 60px)" }}>{title}</h2>
        <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: MUTED }}>{text}</p>
        <div>
          <a href="#book" style={btnBlue}>Book my free demo</a>
        </div>
      </div>
    </div>
  );
  return (
    <div style={{ display: "flex", flexWrap: flip ? "wrap-reverse" : "wrap", background: bg }}>
      {flip ? <>{media}{copy}</> : <>{copy}{media}</>}
    </div>
  );
}

export function DemoLanding({ form }: { form: ReactNode }) {
  const [frosted, setFrosted] = useState(true);
  const toggle = () => setFrosted((f) => !f);

  return (
    <div style={{ fontFamily: "var(--font-inter), Inter, system-ui, sans-serif", color: NAVY, background: "#fff" }}>
      <header style={{ position: "sticky", top: 0, zIndex: 6, background: "#fff", borderBottom: "1px solid #e6ecf5" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "14px 24px", display: "flex", gap: 16, alignItems: "center", justifyContent: "space-between" }}>
          <a href="/" style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-mark.png" alt="" style={{ height: 38, width: "auto" }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-wordmark.png" alt={business.name} style={{ height: 28, width: "auto" }} />
          </a>
          <a href={business.phoneHref} style={{ ...btnBlue, padding: "11px 18px", fontSize: 15 }}>
            Call {business.phone}
          </a>
        </div>
      </header>

      <main>
        {/* Hero with VSL */}
        <section style={{ position: "relative", overflow: "hidden", background: NAVY }}>
          <video autoPlay muted loop playsInline poster="/media/hero-desktop.jpg" aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "blur(30px)", transform: "scale(1.2)", opacity: 0.55 }}>
            <source src="/media/hero-desktop.mp4" type="video/mp4" />
          </video>
          <div style={{ position: "relative", maxWidth: 1240, margin: "0 auto", padding: "72px 24px", display: "flex", flexWrap: "wrap", gap: 48, alignItems: "center" }}>
            <div style={{ flex: "999 1 480px", minWidth: 0, display: "flex", flexDirection: "column", gap: 22, color: "#fff" }}>
              <span style={{ ...kicker, color: "#bcd0f7" }}>Free in-home demo · Chicago &amp; suburbs</span>
              <h1 style={{ ...heading, fontSize: "clamp(44px, 6vw, 84px)", lineHeight: 0.98 }}>
                Clear glass. Total privacy. One tap.
              </h1>
              <p style={{ margin: 0, fontSize: 19, lineHeight: 1.55, color: "#e3ebfa", maxWidth: 540 }}>
                Smart film turns the glass you already have into privacy glass. Watch it switch, then see it on your own windows with a free demo.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <a href="#book" style={{ ...btnBlue, background: "#fff", color: NAVY }}>Book my free demo</a>
                <a href={business.phoneHref} style={{ border: "1px solid #bcd0f7", color: "#fff", textDecoration: "none", fontWeight: 600, padding: "16px 28px", borderRadius: 999 }}>
                  Call {business.phone}
                </a>
              </div>
              <span style={{ fontSize: 14, color: "#c8d3e6" }}>5.0 on Google · No obligation · We come to you</span>
            </div>
            <div style={{ flex: "1 1 300px", display: "flex", justifyContent: "center" }}>
              <div style={{ width: "100%", maxWidth: 340, borderRadius: 26, overflow: "hidden", boxShadow: "0 24px 60px rgba(0,0,0,0.35)", background: "#000" }}>
                <video src="/media/vsl.mp4" poster="/media/vsl-poster.jpg" controls playsInline preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "9 / 16", objectFit: "cover" }} />
              </div>
            </div>
          </div>
        </section>

        {/* How the demo works */}
        <section style={{ padding: "96px 24px", background: LIGHT }}>
          <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", flexDirection: "column", gap: 32 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span style={kicker}>How the free demo works</span>
              <h2 style={{ ...heading, fontSize: "clamp(32px, 4.4vw, 56px)" }}>See it on your own glass first.</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
              {steps.map((s) => (
                <div key={s.n} style={{ background: "#fff", borderRadius: 22, padding: 28, display: "flex", flexDirection: "column", gap: 10 }}>
                  <span style={{ ...heading, fontSize: 36, color: BLUE }}>{s.n}</span>
                  <strong style={{ fontSize: 19 }}>{s.title}</strong>
                  <span style={{ fontSize: 15, lineHeight: 1.55, color: MUTED }}>{s.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Homes and businesses */}
        <Split
          n="FOR HOMES"
          title="Bathrooms, bedrooms and glass doors."
          text="Daylight without the neighbors looking in. No blinds or curtains to block the light or collect dust."
          bg="#fff"
          media={<SwitchImage priv="/media/bathroom-frosted.jpg" clear="/media/bathroom-clear.jpg" alt="Primary bathroom with smart film" frosted={frosted} onToggle={toggle} />}
        />
        <Split
          n="FOR BUSINESSES"
          title="Conference rooms, clinics and glass offices."
          text="Open and bright by default, private when the door closes. Patient privacy for dental offices, med spas and clinics."
          bg={LIGHT}
          flip
          media={<SwitchImage priv="/media/great-room-frosted.jpg" clear="/media/great-room-clear.jpg" alt="Large glass wall with smart film" frosted={frosted} onToggle={toggle} />}
        />

        {/* What's included */}
        <section style={{ padding: "96px 24px" }}>
          <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: 40, alignItems: "flex-start" }}>
            <div style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: 12 }}>
              <span style={kicker}>What&apos;s included</span>
              <h2 style={{ ...heading, fontSize: "clamp(32px, 4.4vw, 56px)" }}>Everything, done for you.</h2>
            </div>
            <ul style={{ flex: "1 1 480px", listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
              {included.map((item) => (
                <li key={item} style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 16, lineHeight: 1.5, padding: "16px 18px", background: LIGHT, borderRadius: 16 }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" style={{ flex: "none", marginTop: 2 }}>
                    <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke={BLUE} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Booking form */}
        <section id="book" style={{ padding: "0 24px 140px" }}>
          <div style={{ maxWidth: 820, margin: "0 auto", background: NAVY, borderRadius: 28, padding: "48px clamp(20px, 4vw, 48px)", display: "flex", flexDirection: "column", gap: 18 }}>
            <span style={{ ...kicker, color: "#93b4f5" }}>Book your free demo</span>
            <h2 style={{ ...heading, fontSize: "clamp(32px, 4vw, 52px)", color: "#fff" }}>Pick a time, we come to you.</h2>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "#c8d3e6" }}>
              Takes 60 seconds. We call or text you within 24 hours.
            </p>
            <div className="demo-form-dark">{form}</div>
          </div>
        </section>
      </main>

      <footer style={{ background: NAVY, color: "#fff", padding: "48px 24px 140px" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "space-between", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-footer.png" alt={business.name} style={{ width: 150, height: "auto" }} />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 20, fontSize: 15 }}>
            <a href={business.phoneHref} style={{ color: "#fff", textDecoration: "none" }}>{business.phone}</a>
            <a href={`mailto:${business.email}`} style={{ color: "#fff", textDecoration: "none" }}>{business.email}</a>
            <a href="/privacy-policy" style={{ color: "#c8d3e6", textDecoration: "none" }}>Privacy policy</a>
          </div>
        </div>
      </footer>

      <FloatingSwitch frosted={frosted} onToggle={toggle} />
    </div>
  );
}
