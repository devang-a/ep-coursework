---
type: concept
course: Analog Electronics (PH1112E)
tags:
  - nitc/sem2
  - course/ph1112e
  - topic/ac-circuits
  - topic/phasors
  - topic/impedance
status: active
---

# AC Phasors and Complex Impedance

## Overview

How sinusoidal AC voltages, currents, and frequency-dependent elements ($L$ and $C$) are represented using **phasors** and **complex impedance $Z$**, allowing DC laws (Ohm's law, KCL, KVL, Superposition, Thevenin) to work identically in AC circuits.

---

## 1. Sinusoidal Signals, RMS, and Phasors

- **Why $j$ instead of $i$?** In electronics, we write $j = \sqrt{-1}$ so the imaginary unit never collides with time-varying current $i(t)$.
- **Time-domain sinusoid:**
  $$v(t) = V_m \cos(\omega t + \phi)$$
  where $V_m$ (also written $V_p$) is the **peak amplitude**, $\omega = 2\pi f$ is angular frequency ($\text{rad/s}$), and $\phi$ is phase angle. *(Using $\sin$ instead of $\cos$ works identically as long as all signals in a problem share the same reference.)*
- **Root-Mean-Square (RMS) value** (the equivalent DC value that delivers the same average power to a resistor):
  $$V_{\text{rms}} = \frac{V_m}{\sqrt{2}} \approx 0.707\,V_m$$
- **Compact phasor notation:** Drops the common $e^{j\omega t}$ time factor and keeps only magnitude and phase:
  $$\mathbf{V} = V_{\text{rms}} \angle \phi = V_{\text{rms}}(\cos\phi + j\sin\phi) = V_{\text{rms}} e^{j\phi}$$
  The exact same notation applies to current: $\mathbf{I} = I_{\text{rms}} \angle \phi_i$. *(Some textbooks define phasors using peak magnitude $V_m \angle \phi$ instead of $V_{\text{rms}} \angle \phi$ — both are valid as long as you stay consistent; RMS phasors keep average power clean as $P = V_{\text{rms}} I_{\text{rms}} \cos\theta$.)*

> [!warning] Rigor Catch — Peak ($V_m$) vs. Peak-to-Peak ($V_{\text{p-p}}$)
> In lecture, $V_m$ in $v(t) = V_m \cos(\omega t + \phi)$ was casually referred to as "peak-to-peak voltage ($V_{\text{p-p}}$)". **Do not mix these up on exams:**
> - **$V_m = V_p$** is the **zero-to-peak** amplitude (centerline to positive crest).
> - **$V_{\text{p-p}} = 2 V_m = 2 V_p$** is the **trough-to-crest** swing.
> - Therefore: $V_{\text{rms}} = \dfrac{V_m}{\sqrt{2}} = \dfrac{V_{\text{p-p}}}{2\sqrt{2}}$.
>
> *Quick check:* A $10\ \text{V}_{\text{p-p}}$ sine wave has $V_m = 5\ \text{V}$ and $V_{\text{rms}} = 5/\sqrt{2} \approx 3.54\ \text{V}$ — plugging $10\ \text{V}$ into $V_m/\sqrt{2}$ would overestimate voltage by $2\times$ and power by $4\times$.

<svg viewBox="0 0 680 215" width="680" height="215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side-by-side diagram: left panel shows a sine wave clearly marking Vm zero-to-peak, Vpp trough-to-crest, and Vrms; right panel shows the complex impedance plane with R on the horizontal axis, +jXL upward, -jXC downward, and resultant vector Z at angle theta">
  <defs>
    <marker id="ae-ac-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="ae-ac-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
    <marker id="ae-ac-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
    <marker id="ae-ac-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
    </marker>
  </defs>
  <rect x="6" y="6" width="332" height="203" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="172" y="25" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Peak (V<tspan dy="2.5" font-size="8.5">m</tspan><tspan dy="-2.5">) vs. Peak-to-Peak (V</tspan><tspan dy="2.5" font-size="8.5">p-p</tspan><tspan dy="-2.5">) vs. RMS</tspan></text>
  <line x1="36" y1="114" x2="322" y2="114" stroke="currentColor" stroke-width="1.3" marker-end="url(#ae-ac-arr)"/>
  <line x1="48" y1="186" x2="48" y2="42" stroke="currentColor" stroke-width="1.3" marker-end="url(#ae-ac-arr)"/>
  <text x="316" y="128" font-size="10" fill="currentColor">t</text>
  <text x="36" y="48" font-size="10" fill="currentColor">v(t)</text>
  <path d="M 48 114 C 74 34, 118 34, 144 114 C 170 194, 214 194, 240 114 C 260 54, 286 44, 304 68" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
  <line x1="48" y1="54" x2="306" y2="54" stroke="#3b82f6" stroke-width="1" stroke-dasharray="3 3" opacity="0.55"/>
  <line x1="48" y1="174" x2="306" y2="174" stroke="#ef4444" stroke-width="1" stroke-dasharray="3 3" opacity="0.55"/>
  <line x1="48" y1="72" x2="306" y2="72" stroke="#10b981" stroke-width="1.1" stroke-dasharray="4 3" opacity="0.8"/>
  <text x="53" y="68" font-size="9" font-weight="700" fill="#10b981">V<tspan dy="2.5" font-size="7.5">rms</tspan><tspan dy="-2.5"> = 0.707 V</tspan><tspan dy="2.5" font-size="7.5">m</tspan><tspan dy="-2.5"></tspan></text>
  <line x1="96" y1="112" x2="96" y2="57" stroke="#f59e0b" stroke-width="1.8" marker-start="url(#ae-ac-amber)" marker-end="url(#ae-ac-amber)"/>
  <text x="102" y="92" font-size="10" font-weight="700" fill="#f59e0b">V<tspan dy="2.5" font-size="8">m</tspan><tspan dy="-2.5"> = V</tspan><tspan dy="2.5" font-size="8">p</tspan><tspan dy="-2.5"></tspan></text>
  <line x1="252" y1="171" x2="252" y2="57" stroke="#ef4444" stroke-width="1.8"/>
  <line x1="246" y1="54" x2="258" y2="54" stroke="#ef4444" stroke-width="1.6"/>
  <line x1="246" y1="174" x2="258" y2="174" stroke="#ef4444" stroke-width="1.6"/>
  <text x="258" y="138" font-size="10" font-weight="700" fill="#ef4444">V<tspan dy="2.5" font-size="8">p-p</tspan><tspan dy="-2.5"> = 2V</tspan><tspan dy="2.5" font-size="8">m</tspan><tspan dy="-2.5"></tspan></text>
  <rect x="350" y="6" width="324" height="203" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="512" y="25" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Complex Impedance Plane (Z = R + jX)</text>
  <line x1="398" y1="120" x2="646" y2="120" stroke="currentColor" stroke-width="1.3" marker-end="url(#ae-ac-arr)"/>
  <line x1="418" y1="194" x2="418" y2="42" stroke="currentColor" stroke-width="1.3" marker-end="url(#ae-ac-arr)"/>
  <text x="646" y="134" text-anchor="end" font-size="10" font-weight="700" fill="currentColor">Real (R)</text>
  <text x="425" y="50" font-size="10" font-weight="700" fill="#3b82f6">+jX<tspan dy="2.5" font-size="8">L</tspan><tspan dy="-2.5"> (inductive)</tspan></text>
  <text x="425" y="191" font-size="10" font-weight="700" fill="#ef4444">−jX<tspan dy="2.5" font-size="8">C</tspan><tspan dy="-2.5"> (capacitive)</tspan></text>
  <line x1="418" y1="120" x2="554" y2="120" stroke="#10b981" stroke-width="2.4" marker-end="url(#ae-ac-green)"/>
  <text x="486" y="134" text-anchor="middle" font-size="10.5" font-weight="700" fill="#10b981">R</text>
  <line x1="556" y1="120" x2="556" y2="66" stroke="#3b82f6" stroke-width="2" stroke-dasharray="4 2" marker-end="url(#ae-ac-blue)"/>
  <text x="564" y="96" font-size="10" font-weight="700" fill="#3b82f6">X = X<tspan dy="2.5" font-size="8">L</tspan><tspan dy="-2.5"> − X</tspan><tspan dy="2.5" font-size="8">C</tspan><tspan dy="-2.5"></tspan></text>
  <line x1="418" y1="120" x2="552" y2="66" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#ae-ac-amber)"/>
  <text x="480" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#f59e0b">|Z| = √(R²+X²)</text>
  <path d="M 452 120 A 34 34 0 0 0 449 107" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <text x="462" y="114" font-size="10" font-weight="700" fill="currentColor">θ</text>
  <line x1="418" y1="120" x2="418" y2="176" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="3 2"/>
</svg>

---

## 2. Complex Impedance ($Z$) & Reactance ($X_L, X_C$)

In AC circuits, **impedance** generalizes resistance by combining resistive dissipation ($R$) and frequency-dependent reactive opposition ($X$):

$$Z = R + jX, \qquad |Z| = \sqrt{R^2 + X^2}, \qquad \theta = \tan^{-1}\!\left(\frac{X}{R}\right)$$

Ohm's law holds in phasor form:

$$\mathbf{V} = \mathbf{I} Z$$

| Element | Complex Impedance $Z$ | Reactance Magnitude | Frequency Behavior & Physical Intuition |
| :--- | :--- | :--- | :--- |
| **Resistor ($R$)** | $Z_R = R$ | $0$ | Frequency-independent; $v(t)$ and $i(t)$ stay **in phase** ($\theta = 0^\circ$). |
| **Inductor ($L$)** | $Z_L = +j\omega L$ | $X_L = \omega L$ | **Increases with $\omega$:** an inductor opposes fast changes in current (Faraday/Lenz law) — short circuit at DC ($\omega = 0$), open at $\omega \to \infty$. |
| **Capacitor ($C$)** | $Z_C = \dfrac{1}{j\omega C} = -j\dfrac{1}{\omega C}$ | $X_C = \dfrac{1}{\omega C}$ | **Decreases with $\omega$:** rapid AC polarity flips keep charging/discharging the plates so AC current passes easily; slow AC / DC lets the plates saturate and blocks steady current (open at DC, short at $\omega \to \infty$). |

For a series $R$-$L$-$C$ combination, the net reactance is $X = X_L - X_C = \omega L - \dfrac{1}{\omega C}$, so $Z = R + j(X_L - X_C)$.

---

## 3. Phase Lead / Lag & AC Thevenin Equivalence

> [!warning] Rigor Catch — Which Quantity Lags in a Capacitor?
> In lecture, it was noted that a capacitor takes time to charge and discharge, causing a lag. Be crystal clear on **what lags what**:
> - In a **pure capacitor**, **voltage lags current** by $90^\circ$ (equivalently, **current leads voltage** by $90^\circ$, since $i = C\,\frac{dv}{dt}$ — current must flow *before* charge accumulates to raise voltage).
> - In a **pure inductor**, **current lags voltage** by $90^\circ$ (**voltage leads current** by $90^\circ$, since $v = L\,\frac{di}{dt}$).
> - **Mnemonic (`CIVIL`):** In **C**, **I** leads **V**; in **L**, **V** leads **I**.

### Thevenin's Theorem in AC Circuits

Every step of Thevenin's theorem from [[Circuit Theorems]] transfers directly to steady-state sinusoidal AC circuits at a single frequency $\omega$:

1. Replace every $R, L, C$ with its complex impedance $R$, $j\omega L$, $\frac{1}{j\omega C}$.
2. Find the open-circuit phasor voltage $\mathbf{V}_{\text{th}} = \mathbf{V}_{\text{oc}}$.
3. Deactivate independent AC sources (short voltage sources, open current sources; keep dependent sources active) and find the complex **Thevenin impedance $Z_{\text{th}}$** across terminals $A$–$B$.
4. For any connected load impedance $Z_L$, the load phasor current is simply $\mathbf{I}_L = \dfrac{\mathbf{V}_{\text{th}}}{Z_{\text{th}} + Z_L}$.

---

## Related

- [[00 Analog Electronics|Analog Electronics (PH1112E)]]
- [[Circuit Theorems]]
- [[Analog Electronics Terminology and Notation]]
