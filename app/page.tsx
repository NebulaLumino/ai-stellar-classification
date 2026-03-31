"use client";
import { useState } from "react";
import ReactMarkdown from "react-markdown";

const APP_NAME = "Stellar Classification Engine";
const TAGLINE = "HR diagram mapping, star evolution & future evolutionary stage tracking";
const ACCENT = "hsl(150, 70%, 45%)";
const ACCENT_MID = "hsl(150, 60%, 35%)";

export default function StellarClassificationPage() {
  const [spectralType, setSpectralType] = useState("");
  const [mass, setMass] = useState("");
  const [age, setAge] = useState("");
  const [luminosity, setLuminosity] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!spectralType || !mass) { setOutput("⚠️ Please fill in spectral type and mass."); return; }
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are an expert stellar astrophysicist and astronomer. Classify the following star and track its evolutionary stage and future using the Hertzsprung-Russell diagram framework.

**Star Properties:**
- Spectral Type: ${spectralType} (e.g., G2V, M5III, O5If, K1IV)
- Mass (solar masses): ${mass}
- Estimated Age: ${age || "Unknown"}
- Luminosity (solar luminosities): ${luminosity || "Unknown"}

Please provide:

## ⭐ Stellar Classification
Classify the star fully including:
- Spectral class (O, B, A, F, G, K, M) and why it belongs there (temperature, color)
- Luminosity class (I, II, III, IV, V) and what this means
- Key spectral features and which elements dominate its spectrum
- Estimated surface temperature range

## 📊 HR Diagram Position
Describe where this star sits on the Hertzsprung-Russell diagram:
- Main sequence, giant branch, supergiant branch, or white dwarf region
- Specific zone (e.g., "upper main sequence", "red clump")
- Estimated luminosity and temperature coordinates

## 🧬 Evolutionary Stage
Identify the current evolutionary stage based on mass and spectral type:
- For main sequence stars: nuclear burning phase and remaining lifetime
- For post-main sequence: which burning phase (H-shell, He-core, etc.)
- Age estimate and reliability

## 🔮 Future Evolution
Trace the star's future evolutionary path:
- What will it become when it leaves the main sequence?
- Red giant/supergiant phase details
- Helium flash, horizontal branch, asymptotic giant branch (if applicable)
- Terminal state: white dwarf, neutron star, or black hole?
- Timeline of key future events

## 🔭 Observational Characteristics
List key observable properties: apparent magnitude, distance estimate, known companions, variability, notable features (pulsations, emission lines, etc.).

## 📋 Plain-Language Summary`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "No response received.");
    } catch { setOutput("❌ Error generating classification. Please try again."); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(180deg, #111 0%, #0a0a0a 50%, #111 100%)", color: "#e5e7eb", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <header style={{ borderBottom: `1px solid ${ACCENT}33`, padding: "1.5rem 2rem", background: "rgba(0,0,0,0.4)", backdropFilter: "blur(12px)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: ACCENT, boxShadow: `0 0 12px ${ACCENT}` }} />
            <span style={{ color: ACCENT, fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>AI x Astronomy</span>
          </div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginTop: "0.5rem", color: "#f9fafb", letterSpacing: "-0.02em" }}>{APP_NAME}</h1>
          <p style={{ color: "#9ca3af", fontSize: "0.9rem", marginTop: "0.25rem" }}>{TAGLINE}</p>
        </div>
      </header>
      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "2rem" }}>
        <div style={{ height: 3, borderRadius: 2, background: `linear-gradient(90deg, ${ACCENT_MID}, ${ACCENT}, ${ACCENT_MID})`, marginBottom: "2rem" }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
          <div>
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "1.75rem" }}>
              <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "#f3f4f6", marginBottom: "1.25rem" }}>Stellar Properties</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div>
                  <label style={labelStyle}>Spectral Type *</label>
                  <input type="text" value={spectralType} onChange={(e) => setSpectralType(e.target.value)} placeholder="e.g., G2V (Sun), M5III, O5If, F7IV" style={inputStyle} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                  <div>
                    <label style={labelStyle}>Mass (M☉) *</label>
                    <input type="text" value={mass} onChange={(e) => setMass(e.target.value)} placeholder="e.g., 1.0, 15, 0.3" style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Age (Gyr)</label>
                    <input type="text" value={age} onChange={(e) => setAge(e.target.value)} placeholder="e.g., 4.6, 0.1, 12" style={inputStyle} />
                  </div>
                </div>
                <div>
                  <label style={labelStyle}>Luminosity (L☉)</label>
                  <input type="text" value={luminosity} onChange={(e) => setLuminosity(e.target.value)} placeholder="e.g., 1.0, 10000, 0.01" style={inputStyle} />
                </div>
                <button onClick={handleGenerate} disabled={loading} style={{ ...buttonStyle, background: loading ? "rgba(0,120,80,0.3)" : ACCENT, cursor: loading ? "not-allowed" : "pointer", boxShadow: loading ? "none" : `0 0 20px ${ACCENT}55` }}>
                  {loading ? "⏳ Classifying..." : "⭐ Classify Star"}
                </button>
              </div>
            </div>
            <div style={{ marginTop: "1rem", background: "rgba(0,120,80,0.05)", border: `1px solid ${ACCENT}22`, borderRadius: 12, padding: "1rem 1.25rem" }}>
              <p style={{ fontSize: "0.78rem", color: "#9ca3af", lineHeight: 1.6 }}>
                <span style={{ color: ACCENT, fontWeight: 600 }}>💡 Tip:</span> Spectral types: O (hottest/blue), B, A, F, G, K, M (coolest/red). Luminosity classes: V=main sequence, IV=subgiant, III=giant, II=bright giant, I=supergiant. Our Sun is G2V.
              </p>
            </div>
          </div>
          <div>
            {output ? (
              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "1.75rem", minHeight: 400 }}>
                <h2 style={{ fontSize: "0.9rem", fontWeight: 700, color: "#d1d5db", marginBottom: "1.25rem" }}>Classification Result</h2>
                <div style={{ color: "#d1d5db", fontSize: "0.875rem", lineHeight: 1.75, overflowY: "auto", maxHeight: "calc(100vh - 380px)" }}>
                  <ReactMarkdown>{output}</ReactMarkdown>
                </div>
              </div>
            ) : (
              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: "1.75rem", minHeight: 400, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1rem" }}>
                <div style={{ width: 56, height: 56, borderRadius: "50%", border: `2px solid ${ACCENT}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem" }}>⭐</div>
                <p style={{ color: "#6b7280", fontSize: "0.875rem", textAlign: "center" }}>Enter stellar properties<br /><strong style={{ color: "#9ca3af" }}>to classify &amp; track evolution</strong></p>
              </div>
            )}
          </div>
        </div>
      </main>
      <footer style={{ borderTop: `1px solid ${ACCENT}22`, padding: "1.25rem 2rem", textAlign: "center", color: "#4b5563", fontSize: "0.75rem", marginTop: "2rem" }}>AI x Astronomy · Cycle 67 · Powered by DeepSeek · For educational and research purposes</footer>
    </div>
  );
}

const labelStyle: React.CSSProperties = { display: "block", fontSize: "0.75rem", fontWeight: 600, color: "#9ca3af", marginBottom: "0.35rem", letterSpacing: "0.04em", textTransform: "uppercase" };
const inputStyle: React.CSSProperties = { width: "100%", padding: "0.6rem 0.85rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#f3f4f6", fontSize: "0.875rem", outline: "none", boxSizing: "border-box" };
const buttonStyle: React.CSSProperties = { width: "100%", padding: "0.75rem 1rem", borderRadius: 10, border: "none", color: "#fff", fontSize: "0.875rem", fontWeight: 700, transition: "all 0.2s", marginTop: "0.5rem" };
