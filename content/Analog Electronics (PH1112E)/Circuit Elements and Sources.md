---
type: concept
course: Analog Electronics (PH1112E)
tags:
  - nitc/sem2
  - course/ph1112e
  - topic/circuit-elements
  - topic/sources
status: active
---

# Circuit Elements and Sources

## Overview

Foundational circuit classification for Analog Electronics: how biasing sets operating polarity, how unilateral/bilateral and active/passive elements differ, and how ideal, practical, and controlled voltage/current sources behave under load.

## Biasing and element directionality

- **Biasing:** Applying an external DC voltage across a device to set its operating condition. Polarity is strictly relative—what matters is the potential difference between terminals (for example, $0\ \text{V}$ on one terminal and $-5\ \text{V}$ on the other still forward-biases a diode if the $0\ \text{V}$ side is at the anode).
- **Unilateral vs. bilateral elements:**
  - **Unilateral:** Conducts or operates properly in one direction only and blocks current in the reverse direction (e.g., diodes).
  - **Bilateral:** Exhibits identical $V$–$I$ behavior regardless of which direction voltage or current is applied (e.g., resistors).

## Active vs. passive components

- **Passive components:** Only modulate, dissipate, or store energy supplied to them; they cannot inject net power into a signal on their own (e.g., resistors, capacitors, inductors, diodes).
- **Active components:** Can inject power into a signal by drawing energy from a separate DC supply rail.
  - **Single-transistor amplifiers:** Magnify an input signal (e.g., $100\times$ voltage gain), but amplify any **noise** present on the input by the same factor.
  - **Operational amplifiers (Op-Amps):** Integrated circuits containing multiple transistors that can amplify, filter noise, and perform linear/nonlinear signal processing.

## Voltage and current sources

### Power limits and ideal vs. practical sources

Since $P = V \times I$, a voltage source attempts to hold $V$ constant while the connected load determines $I$.

- **Ideal source:** Maintains its exact rated voltage or current regardless of load demand ($R_{\text{int}} = 0$ for an ideal voltage source; $R_{\text{int}} = \infty$ for an ideal current source).
- **Practical voltage source:** Modeled as an ideal open-circuit EMF $V_{\text{oc}}$ in series with an internal resistance $R_{\text{int}}$ (often very small for stiff lab supplies, down to $10^{-4}$–$10^{-5}\ \Omega$, larger for small cells). Under load current $I$, terminal voltage drops linearly:
  $$V_{\text{terminal}} = V_{\text{oc}} - I R_{\text{int}}$$
  - **Open circuit ($I = 0$):** $V_{\text{terminal}} = V_{\text{oc}}$.
  - **Short circuit ($V_{\text{terminal}} = 0$):** Maximum current is capped at $I_{\text{sc}} = \dfrac{V_{\text{oc}}}{R_{\text{int}}}$ (a $1.5\ \text{V}$ AA cell cannot deliver $1000\ \text{A}$ / $1500\ \text{W}$).
- **Battery capacity:** A $5000\ \text{mAh}$ phone battery can theoretically supply $5\ \text{A}$ for $1\ \text{hour}$, or a smaller current such as $0.2\ \text{A}$ for $25\ \text{hours}$.

<svg viewBox="0 0 640 175" width="640" height="175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side-by-side practical voltage source model: left panel shows Voc in series with internal resistance Rint; right panel shows terminal voltage V versus load current I sloping linearly from Voc down to Isc compared with the flat ideal source line">
  <defs>
    <marker id="ae-prac-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="ae-prac-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
  </defs>
  <rect x="6" y="6" width="280" height="163" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="146" y="25" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Practical Voltage Source Model</text>
  <rect x="26" y="40" width="186" height="106" rx="8" fill="none" stroke="#3b82f6" stroke-dasharray="4 3" stroke-width="1.2"/>
  <line x1="66" y1="68" x2="106" y2="68" stroke="currentColor" stroke-width="1.6"/>
  <polyline points="106,68 110,62 116,74 122,62 128,74 134,62 138,68" fill="none" stroke="#ef4444" stroke-width="1.7"/>
  <text x="122" y="55" text-anchor="middle" font-size="10" font-weight="700" fill="#ef4444">R<tspan dy="2.5" font-size="8">int</tspan><tspan dy="-2.5"></tspan></text>
  <line x1="138" y1="68" x2="232" y2="68" stroke="currentColor" stroke-width="1.6"/>
  <line x1="170" y1="58" x2="196" y2="58" stroke="#f59e0b" stroke-width="1.5" marker-end="url(#ae-prac-amber)"/>
  <text x="183" y="53" text-anchor="middle" font-size="9.5" font-weight="700" fill="#f59e0b">I</text>
  <line x1="66" y1="68" x2="66" y2="80" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="66" cy="96" r="16" fill="none" stroke="#3b82f6" stroke-width="1.7"/>
  <text x="66" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">+</text>
  <text x="66" y="107" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">−</text>
  <text x="66" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#3b82f6">V<tspan dy="2.5" font-size="8">oc</tspan><tspan dy="-2.5"></tspan></text>
  <line x1="66" y1="112" x2="66" y2="124" stroke="currentColor" stroke-width="1.6"/>
  <line x1="66" y1="124" x2="232" y2="124" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="235" cy="68" r="3.2" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="235" cy="124" r="3.2" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <text x="252" y="100" font-size="10.5" font-weight="700" fill="currentColor">V</text>
  <text x="247" y="72" font-size="10" fill="currentColor">+</text>
  <text x="247" y="128" font-size="10" fill="currentColor">−</text>
  <rect x="300" y="6" width="334" height="163" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="467" y="25" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Terminal V–I Load Characteristic</text>
  <line x1="348" y1="142" x2="608" y2="142" stroke="currentColor" stroke-width="1.4" marker-end="url(#ae-prac-arr)"/>
  <line x1="348" y1="142" x2="348" y2="40" stroke="currentColor" stroke-width="1.4" marker-end="url(#ae-prac-arr)"/>
  <text x="610" y="146" font-size="10.5" font-weight="700" fill="currentColor">I</text>
  <text x="336" y="45" font-size="10.5" font-weight="700" fill="currentColor">V</text>
  <line x1="348" y1="64" x2="582" y2="64" stroke="#3b82f6" stroke-width="1.6" stroke-dasharray="5 3"/>
  <text x="580" y="57" text-anchor="end" font-size="9.5" font-weight="600" fill="#3b82f6">Ideal (R<tspan dy="2.5" font-size="7.5">int</tspan><tspan dy="-2.5"> = 0)</tspan></text>
  <line x1="348" y1="64" x2="554" y2="142" stroke="#10b981" stroke-width="2.4"/>
  <circle cx="348" cy="64" r="3.5" fill="#10b981"/>
  <circle cx="554" cy="142" r="3.5" fill="#ef4444"/>
  <text x="342" y="68" text-anchor="end" font-size="10" font-weight="700" fill="#10b981">V<tspan dy="2.5" font-size="8">oc</tspan><tspan dy="-2.5"></tspan></text>
  <text x="554" y="158" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ef4444">I<tspan dy="2.5" font-size="8">sc</tspan><tspan dy="-2.5"> = V</tspan><tspan dy="2.5" font-size="8">oc</tspan><tspan dy="-2.5">/R</tspan><tspan dy="2.5" font-size="8">int</tspan><tspan dy="-2.5"></tspan></text>
  <text x="488" y="96" font-size="9.5" font-weight="700" fill="#10b981">Practical: V = V<tspan dy="2.5" font-size="7.5">oc</tspan><tspan dy="-2.5"> − I R</tspan><tspan dy="2.5" font-size="7.5">int</tspan><tspan dy="-2.5"></tspan></text>
  <text x="456" y="128" font-size="9" fill="currentColor" opacity="0.8">slope = −R<tspan dy="2.5" font-size="7.5">int</tspan><tspan dy="-2.5"></tspan></text>
</svg>

### Independent vs. dependent (controlled) sources

- **Independent source:** Output is fixed and unaffected by other voltages or currents in the circuit.
- **Dependent (controlled) source:** Output is governed by a voltage or current elsewhere in the circuit, giving four standard types:

| Abbreviation | Full name | Controlled by | Output |
| --- | --- | --- | --- |
| **VCVS** | Voltage-Controlled Voltage Source | Voltage | Voltage |
| **VCCS** | Voltage-Controlled Current Source | Voltage | Current |
| **CCVS** | Current-Controlled Voltage Source | Current | Voltage |
| **CCCS** | Current-Controlled Current Source | Current | Current |

### Real-world example: USB-PD negotiation

Modern USB-PD fast chargers (e.g., $100\ \text{W}$ rated) negotiate with the phone's charging IC to adjust output voltage and current dynamically (such as $20\ \text{V} \times 5\ \text{A}$ vs. $12\ \text{V} \times 6.6\ \text{A}$), allowing an older phone rated for $22\ \text{W}$ to charge safely without over-voltage or over-current damage.

## Related

- [[00 Analog Electronics|Analog Electronics (PH1112E)]]
- [[Circuit Theorems]]
- [[Analog Electronics Terminology and Notation]]
- [[PYQ - Mid-Sem 2025-26]]
