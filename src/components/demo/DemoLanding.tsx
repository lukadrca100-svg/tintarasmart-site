"use client";

import type { CSSProperties, ReactNode } from "react";
import { business } from "@/lib/constants";
import InlineVideo from "./InlineVideo";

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
  { n: "01", title: "Book a free 10-minute call", text: "Fill out the short form and pick a time. It takes 60 seconds." },
  { n: "02", title: "Measure your glass", text: "We send you a simple guide. Measure just the glass and text us a photo. Rough sizes are fine." },
  { n: "03", title: "Get your price on the call", text: "Luka gives you a clear price on the phone. Like it? We confirm the sizes on site and install. Want to see it first? We bring a test piece." },
];

const included = [
  "Professional installation on your existing glass",
  "Remote control, with phone and Alexa control available",
  "Clean, flat wiring that blends into the frame",
  "2-year film warranty",
  "Free cleaning kit with every install",
  "Install about 2 weeks after you approve",
];

const choices = [
  { title: "Book my free call", sub: "Takes 60 seconds, we call you", href: "#book", dark: false, type: "" },
  { title: `Call ${business.phone}`, sub: "Talk to Luka right now", href: business.phoneHref, dark: false, type: "" },
  { title: "Price calculator", sub: "Know your sizes? See your price now", href: "/#calculator", dark: false, type: "", newTab: true },
  { title: "For my home", sub: "Bathroom, front door, patio, bedroom", href: "#book", dark: true, type: "residential" },
  { title: "For my business", sub: "Offices, conference and exam rooms", href: "#book", dark: true, type: "commercial" },
];

const compare = [
  {
    title: "For your home",
    intro: "Privacy when you want it, daylight when you don't need it.",
    type: "residential",
    dark: false,
    cta: "Book a call for my home",
    rows: [
      ["Popular glass", "Bathroom windows, front doors, patio doors, bedrooms"],
      ["Replaces", "Blinds, curtains and frosted glass"],
      ["Control", "Remote, with phone and Alexa control available"],
      ["Price", "From $43/sq ft, installation included"],
      ["Install", "About 2 weeks after you approve"],
    ],
  },
  {
    title: "For your business",
    intro: "Private meetings without losing the open, bright space.",
    type: "commercial",
    dark: true,
    cta: "Book a call for my business",
    rows: [
      ["Popular glass", "Conference rooms, private offices, exam and treatment rooms"],
      ["Replaces", "Blinds, frosted vinyl and new glass walls"],
      ["Control", "Remote, with phone and Alexa control available"],
      ["Price", "From $43/sq ft, installation included"],
      ["Install", "About 2 weeks after you approve"],
    ],
  },
] as const;

function Arrow() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" style={{ flex: "none" }}>
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function DemoLanding({ form }: { form: ReactNode }) {
  return (
    <div id="top" style={{ fontFamily: "var(--font-inter), Inter, system-ui, sans-serif", color: NAVY, background: "#fff" }}>
      <header style={{ position: "sticky", top: 0, zIndex: 6, background: "#fff", borderBottom: "1px solid #e6ecf5" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "14px 24px", display: "flex", gap: 16, alignItems: "center", justifyContent: "space-between" }}>
          <a href="#top" style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-mark.png" alt="" style={{ height: 38, width: "auto" }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-wordmark.png" alt={business.name} style={{ height: 24, width: "auto", maxWidth: "48vw" }} />
          </a>
          <a href={business.phoneHref} style={{ ...btnBlue, padding: "11px 18px", fontSize: 15 }}>
            <span className="sm:hidden">Call</span>
            <span className="hidden sm:inline">Call {business.phone}</span>
          </a>
        </div>
      </header>

      <main>
        {/* Hero: headline, video, then big choice cards */}
        <section style={{ position: "relative", overflow: "hidden", background: NAVY }}>
          <video autoPlay muted loop playsInline poster="/media/hero-desktop.jpg" aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "blur(30px)", transform: "scale(1.2)", opacity: 0.5 }}>
            <source src="/media/hero-desktop.mp4" type="video/mp4" />
          </video>
          <div style={{ position: "relative", maxWidth: 760, margin: "0 auto", padding: "56px 16px 64px", display: "flex", flexDirection: "column", alignItems: "center", gap: 22, color: "#fff", textAlign: "center" }}>
            <span style={{ ...kicker, color: "#bcd0f7" }}>Free 10-minute call · Chicago &amp; suburbs</span>
            <h1 style={{ ...heading, fontWeight: 800, letterSpacing: "-0.04em", fontSize: "clamp(36px, 6vw, 68px)", lineHeight: 1.02 }}>
              Clear glass. Total privacy. One tap.
            </h1>
            <p style={{ margin: 0, fontSize: 18, lineHeight: 1.55, color: "#e3ebfa", maxWidth: 560 }}>
              Smart film turns the glass you already have into privacy glass. Book a quick call and get a clear price, no home visit needed.
            </p>
            <div style={{ width: "100%", maxWidth: 340, borderRadius: 22, overflow: "hidden", boxShadow: "0 24px 60px rgba(0,0,0,0.35)", background: "#000" }}>
              <InlineVideo src="/media/vsl-howto.mp4" poster="/media/vsl-howto.jpg" autoPlay />
            </div>
            <span style={{ fontSize: 14, color: "#c8d3e6" }}>5.0 on Google · No obligation · 2-year warranty</span>
            <nav aria-label="Choose how to start" style={{ width: "100%", maxWidth: 560, display: "flex", flexDirection: "column", gap: 12, textAlign: "left" }}>
              {choices.map((c) => (
                <a
                  key={c.title}
                  href={c.href}
                  {...("newTab" in c && c.newTab ? { target: "_blank", rel: "noopener" } : {})}
                  onClick={() => {
                    if (c.type) window.dispatchEvent(new CustomEvent("demo:type", { detail: c.type }));
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                    padding: "18px 22px",
                    borderRadius: 18,
                    textDecoration: "none",
                    background: c.dark ? "#0b1733" : "#fff",
                    color: c.dark ? "#fff" : NAVY,
                    border: c.dark ? "1px solid rgba(255,255,255,0.18)" : "1px solid #fff",
                  }}
                >
                  <span style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                    <strong style={{ fontSize: 18 }}>{c.title}</strong>
                    <span style={{ fontSize: 14, opacity: 0.75 }}>{c.sub}</span>
                  </span>
                  <Arrow />
                </a>
              ))}
            </nav>
            <span style={{ fontSize: 15, fontWeight: 600 }}>From $43/sq ft, installation included</span>
          </div>
        </section>

        {/* Home or business? */}
        <section style={{ padding: "80px 16px", background: BLUE }}>
          <div style={{ maxWidth: 1040, margin: "0 auto", display: "flex", flexDirection: "column", gap: 32 }}>
            <div style={{ textAlign: "center", color: "#fff", display: "flex", flexDirection: "column", gap: 10 }}>
              <h2 style={{ ...heading, fontWeight: 800, letterSpacing: "-0.04em", fontSize: "clamp(32px, 4.4vw, 52px)" }}>Home or business?</h2>
              <p style={{ margin: 0, fontSize: 18, color: "#dbe6ff" }}>Same film. Same price. Same 2-year warranty. Only the glass is different.</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
              {compare.map((c) => (
                <article key={c.title} style={{ background: c.dark ? "#0b1733" : "#fff", color: c.dark ? "#fff" : NAVY, borderRadius: 24, padding: "28px clamp(20px, 3vw, 32px)", display: "flex", flexDirection: "column", gap: 14 }}>
                  <h3 style={{ ...heading, fontWeight: 800, letterSpacing: "-0.03em", fontSize: 28 }}>{c.title}</h3>
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.5, opacity: 0.8 }}>{c.intro}</p>
                  <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                    {c.rows.map(([label, value]) => (
                      <li key={label} style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: 16, padding: "14px 0", borderTop: `1px solid ${c.dark ? "rgba(255,255,255,0.14)" : "#e6ecf5"}`, fontSize: 15, lineHeight: 1.45 }}>
                        <span style={{ fontWeight: 600, opacity: 0.7 }}>{label}</span>
                        <span>{value}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#book"
                    onClick={() => window.dispatchEvent(new CustomEvent("demo:type", { detail: c.type }))}
                    style={{ ...btnBlue, textAlign: "center", marginTop: 6, background: c.dark ? "#fff" : NAVY, color: c.dark ? NAVY : "#fff" }}
                  >
                    {c.cta}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How the demo works */}
        <section style={{ padding: "96px 24px", background: LIGHT }}>
          <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", flexDirection: "column", gap: 32 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span style={kicker}>How it works</span>
              <h2 style={{ ...heading, fontSize: "clamp(32px, 4.4vw, 56px)" }}>Your price in one short call.</h2>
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
        <section id="book" style={{ padding: "0 24px 96px" }}>
          <div style={{ maxWidth: 820, margin: "0 auto", background: NAVY, borderRadius: 28, padding: "48px clamp(20px, 4vw, 48px)", display: "flex", flexDirection: "column", gap: 18 }}>
            <span style={{ ...kicker, color: "#93b4f5" }}>Book your free call</span>
            <h2 style={{ ...heading, fontSize: "clamp(32px, 4vw, 52px)", color: "#fff" }}>Pick a time, we call you.</h2>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "#c8d3e6" }}>
              Takes 60 seconds. Pricing starts at $43/sq ft, installation included.
            </p>
            <div className="demo-form-dark">{form}</div>
          </div>
        </section>
      </main>

      <footer style={{ background: NAVY, color: "#fff", padding: "48px 24px" }}>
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

    </div>
  );
}
