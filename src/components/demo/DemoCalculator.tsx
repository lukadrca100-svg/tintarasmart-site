"use client";

import { useState, type CSSProperties } from "react";
import { estimate, PRICING } from "@/lib/validate";

const NAVY = "#0f2147";
const BLUE = "#1d4ed8";
const LIGHT = "#f3f6fb";
const LINE = "#dbe3ef";
const MUTED = "#5b6b85";

const label: CSSProperties = { display: "flex", flexDirection: "column", gap: 6, fontSize: 13, fontWeight: 600, color: MUTED };
const input: CSSProperties = {
  height: 46,
  padding: "0 12px",
  borderRadius: 10,
  border: `1px solid ${LINE}`,
  fontSize: 16,
  fontFamily: "inherit",
  color: NAVY,
  background: "#fff",
  width: "100%",
};

type Row = { id: number; w: string; h: string; q: string };

const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

export default function DemoCalculator() {
  const [rows, setRows] = useState<Row[]>([{ id: 1, w: "36", h: "48", q: "1" }]);
  const [nextId, setNextId] = useState(2);
  const [zones, setZones] = useState("1");

  const setRow = (id: number, key: "w" | "h" | "q", v: string) =>
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, [key]: v } : r)));

  const sized = rows.map((r) => {
    const w = Math.max(0, parseFloat(r.w) || 0);
    const h = Math.max(0, parseFloat(r.h) || 0);
    const q = Math.max(0, parseInt(r.q) || 0);
    return { ...r, area: (w * h * q) / 144 };
  });
  const sqft = sized.reduce((s, r) => s + r.area, 0);
  const zoneCount = Math.max(1, parseInt(zones) || 1);
  const { total } = estimate(sqft, zoneCount);

  return (
    <div style={{ maxWidth: 1040, margin: "0 auto", display: "flex", flexDirection: "column", gap: 28 }}>
      <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: 10 }}>
        <span style={{ fontSize: 13, letterSpacing: 3, textTransform: "uppercase", color: BLUE, fontWeight: 600 }}>Price calculator</span>
        <h2 style={{ fontWeight: 600, letterSpacing: "-0.055em", lineHeight: 1, margin: 0, fontSize: "clamp(30px, 4vw, 48px)", color: NAVY }}>See your price in 30 seconds.</h2>
        <p style={{ margin: 0, fontSize: 16, color: MUTED }}>Enter your glass sizes in inches. We confirm the exact price on your free call.</p>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "flex-start" }}>
        <div style={{ flex: "999 1 520px", minWidth: 0, background: LIGHT, borderRadius: 24, padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
          <span style={{ fontWeight: 600, fontSize: 15, color: NAVY }}>Your windows or glass doors</span>
          {sized.map((r) => (
            <div key={r.id} style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "flex-end", background: "#fff", borderRadius: 14, padding: 14 }}>
              <label style={{ ...label, flex: "1 1 90px" }}>
                Width (in)
                <input type="number" min={1} inputMode="decimal" value={r.w} onChange={(e) => setRow(r.id, "w", e.target.value)} style={input} />
              </label>
              <label style={{ ...label, flex: "1 1 90px" }}>
                Height (in)
                <input type="number" min={1} inputMode="decimal" value={r.h} onChange={(e) => setRow(r.id, "h", e.target.value)} style={input} />
              </label>
              <label style={{ ...label, flex: "1 1 70px" }}>
                Qty
                <input type="number" min={1} inputMode="numeric" value={r.q} onChange={(e) => setRow(r.id, "q", e.target.value)} style={input} />
              </label>
              <span style={{ fontSize: 14, color: MUTED, paddingBottom: 13, minWidth: 64 }}>{r.area.toFixed(1)} sq ft</span>
              {rows.length > 1 && (
                <button type="button" aria-label="Remove this window" onClick={() => setRows((rs) => rs.filter((x) => x.id !== r.id))} style={{ height: 46, width: 46, border: `1px solid ${LINE}`, background: "#fff", borderRadius: 10, cursor: "pointer", fontSize: 18, color: MUTED }}>
                  ×
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={() => {
              setRows((rs) => [...rs, { id: nextId, w: "36", h: "48", q: "1" }]);
              setNextId((n) => n + 1);
            }}
            style={{ alignSelf: "flex-start", height: 44, padding: "0 18px", border: `1px dashed ${BLUE}`, background: "transparent", borderRadius: 999, fontWeight: 600, color: BLUE, cursor: "pointer", fontFamily: "inherit" }}
          >
            + Add another window
          </button>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "flex-end", marginTop: 6 }}>
            <label style={{ ...label, width: 160 }}>
              Zones
              <input type="number" min={1} inputMode="numeric" value={zones} onChange={(e) => setZones(e.target.value)} style={input} />
            </label>
            <span style={{ fontSize: 14, color: MUTED, paddingBottom: 13, maxWidth: 360 }}>
              One zone = one group of glass that switches together (${PRICING.perZone} each).
            </span>
          </div>
        </div>

        <div style={{ flex: "1 1 300px", background: NAVY, color: "#fff", borderRadius: 24, padding: 28, display: "flex", flexDirection: "column", gap: 14 }}>
          <span style={{ fontSize: 13, letterSpacing: 2, textTransform: "uppercase", color: "#93b4f5", fontWeight: 600 }}>Your estimate</span>
          <span style={{ fontWeight: 600, lineHeight: 1, fontSize: 52, letterSpacing: "-0.05em" }}>{money(total)}</span>
          <span style={{ fontSize: 14, color: LINE, lineHeight: 1.5 }}>
            {sqft.toFixed(1)} sq ft · ${PRICING.base}/sq ft installed · {zoneCount} {zoneCount === 1 ? "zone" : "zones"}
          </span>
          <span style={{ fontSize: 13, color: "#a9b8d3" }}>Projects start at $1,500. Sales tax not included.</span>
          <a href="#start" style={{ display: "block", textAlign: "center", background: "#fff", color: NAVY, textDecoration: "none", fontWeight: 700, padding: "16px 20px", borderRadius: 999, marginTop: 6 }}>
            Book my free price call
          </a>
        </div>
      </div>
    </div>
  );
}
