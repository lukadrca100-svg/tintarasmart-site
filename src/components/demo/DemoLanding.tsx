"use client";

import type { CSSProperties, ReactNode } from "react";
import { business } from "@/lib/constants";
import InlineVideo from "./InlineVideo";

const NAVY = "#0f2147";
const BLUE = "#1d4ed8";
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

const included = [
  "Professional installation on your existing glass",
  "Remote control, with phone and Alexa control available",
  "Clean, flat wiring that blends into the frame",
  "2-year film warranty",
  "Free cleaning kit with every install",
  "Install about 2 weeks after you approve",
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

const faq = [
  ["Do I need new windows?", "No. The film goes on the glass you already have. Nothing gets replaced."],
  ["How does it work?", "With the power on, the glass is clear. Press the button and it turns frosted and private in about a second. You control it with a remote, and phone or Alexa control is available."],
  ["How much does it cost?", "From $43 per square foot, installation included. For example, a 3 ft by 5 ft window is 15 sq ft, about $645 installed. You get your exact price on the free call."],
  ["Is it frosted when it's off?", "Yes. Off means frosted and private, on means clear. So if you forget about it, your privacy is on by default."],
  ["Can I control each window separately?", "Yes. Windows can be set up on separate switches, so the bathroom can be frosted while the living room stays clear."],
  ["Is it perfectly clear when it's on?", "From a normal distance it looks like regular glass. Up close or at a sharp angle you may notice a slight haze. We'll show you real examples so you know exactly what to expect."],
  ["How is it wired?", "Thin, flat wiring runs along the edge of the frame to a small power supply. We plan the cleanest setup for your glass with you before anything is made."],
  ["Does it go on the inside or outside?", "Inside. The film is applied to the inside of the glass, so rain, snow and cold can't damage it."],
  ["Can it go on arched or odd-shaped glass?", "Yes. We cut the film to your shape, including arches and angles, as long as the glass is flat. Curved glass is not a fit."],
  ["Does it use a lot of electricity?", "No. It uses very little power, so it won't make a real difference on your electric bill."],
  ["Is it private at night?", "Yes. In frosted mode nobody can see in, day or night, even with the lights on inside."],
  ["What if the power goes out?", "The film goes back to frosted, so your privacy stays on."],
  ["Can it go in a bathroom or shower?", "Yes, bathroom windows are one of the most popular places for it."],
  ["Does it block UV?", "Yes. It blocks most UV light, which helps protect your floors, furniture and art from fading."],
  ["Does it block heat or sunlight?", "Frosted mode softens bright sun and glare, but it's not a dark tint. The room stays bright, just private."],
  ["Can I use it as a projector screen?", "Yes. In frosted mode the glass works as a projection screen, great for offices and home theaters."],
  ["How do I clean it?", "A soft cloth and a mild cleaner, no ammonia and nothing rough. A free cleaning kit comes with every install."],
  ["How long does it take?", "Install is about 2 weeks after you approve. Most homes are done in one day."],
  ["Is there a warranty?", "Yes, every install comes with a 2-year film warranty."],
  ["What happens on the call?", "Luka asks about your glass, you share rough sizes or a photo, and you get a clear price. No pressure and no obligation."],
] as const;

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
            <span style={{ ...kicker, color: "#bcd0f7" }}>For Chicago homeowners</span>
            <h1 style={{ ...heading, fontWeight: 800, letterSpacing: "-0.04em", fontSize: "clamp(34px, 6vw, 64px)", lineHeight: 1.04 }}>
              Make any window private in one second.
            </h1>
            <p style={{ margin: 0, fontSize: "clamp(20px, 2.6vw, 26px)", lineHeight: 1.3, fontWeight: 600, color: "#e3ebfa", maxWidth: 560 }}>
              Be in control of your own space.
            </p>
            <div id="start" style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 14, scrollMarginTop: 90 }}>
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.45, color: "#fff", fontWeight: 600 }}>
                <span style={{ textDecoration: "underline" }}>Next step</span>: Answer 7 quick questions to get your price.
              </p>
              {form}
            </div>
            <span style={{ fontSize: 14, color: "#c8d3e6" }}>5.0 on Google · No obligation · 2-year warranty</span>
            <div style={{ width: "100%", maxWidth: 340, borderRadius: 22, overflow: "hidden", boxShadow: "0 24px 60px rgba(0,0,0,0.35)", background: "#000" }}>
              <InlineVideo src="/media/vsl-howto.mp4" poster="/media/vsl-howto.jpg" autoPlay />
            </div>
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
                    href="#start"
                                        style={{ ...btnBlue, textAlign: "center", marginTop: 6, background: c.dark ? "#fff" : NAVY, color: c.dark ? NAVY : "#fff" }}
                  >
                    {c.cta}
                  </a>
                </article>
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

        {/* FAQ */}
        <section style={{ padding: "0 24px 80px" }}>
          <div style={{ maxWidth: 820, margin: "0 auto", display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <span style={kicker}>Questions</span>
              <h2 style={{ ...heading, fontSize: "clamp(32px, 4.4vw, 52px)" }}>Common questions.</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {faq.map(([q, a]) => (
                <details key={q} className="demo-faq" style={{ background: LIGHT, borderRadius: 16, padding: "18px 20px" }}>
                  <summary style={{ cursor: "pointer", fontWeight: 700, fontSize: 17, listStyle: "none", display: "flex", justifyContent: "space-between", gap: 16 }}>
                    {q}
                    <span aria-hidden="true" style={{ color: BLUE, fontSize: 22, lineHeight: 1 }}>+</span>
                  </summary>
                  <p style={{ margin: "12px 0 0", fontSize: 16, lineHeight: 1.6, color: "#3a4a6b" }}>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Back to the form */}
        <section style={{ padding: "0 24px 96px" }}>
          <div style={{ maxWidth: 820, margin: "0 auto", background: NAVY, borderRadius: 28, padding: "48px clamp(20px, 4vw, 48px)", display: "flex", flexDirection: "column", alignItems: "center", gap: 18, textAlign: "center" }}>
            <h2 style={{ ...heading, fontSize: "clamp(30px, 4vw, 48px)", color: "#fff" }}>Ready to see your price?</h2>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "#c8d3e6" }}>7 quick questions, then a free 10 minute call. From $43/sq ft, installed.</p>
            <a href="#start" style={{ ...btnBlue, background: "#fff", color: NAVY }}>Answer the questions</a>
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
            {business.address && <span style={{ color: "#c8d3e6" }}>{business.name} · {business.address}</span>}
            <a href="/privacy-policy" style={{ color: "#c8d3e6", textDecoration: "none" }}>Privacy policy</a>
            <a href="/terms" style={{ color: "#c8d3e6", textDecoration: "none" }}>Terms</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
