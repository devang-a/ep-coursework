---
type: concept
course: Analog Electronics (PH1112E)
tags:
  - nitc/sem2
  - course/ph1112e
  - topic/circuit-theorems
  - topic/superposition
  - topic/thevenin
status: active
---

# Circuit Theorems

## Overview

Foundational network laws (KCL, KVL, dividers) and linear circuit reduction theorems (**Superposition** and **Thevenin's Theorem**) that turn multi-source or multi-mesh circuits into simple single-step calculations. Directly tested in [[PYQ - Mid-Sem 2025-26]] (Q3).

---

## 1. Kirchhoff's Laws & Voltage / Current Dividers

- **Kirchhoff's Current Law (KCL):** At any node, the algebraic sum of currents is zero ($\sum I = 0$, i.e., $\sum I_{\text{in}} = \sum I_{\text{out}}$). Physically expresses **conservation of charge** — charge cannot pile up at a wire junction.
- **Kirchhoff's Voltage Law (KVL):** Around any closed loop, the algebraic sum of voltage rises and drops is zero ($\sum V = 0$). Physically expresses **conservation of energy** — a unit charge returning to its starting node has zero net potential change.
- **Voltage divider (two series resistors $R_1, R_2$ across $V_0$):**
  $$V_1 = V_0 \frac{R_1}{R_1 + R_2}, \qquad V_2 = V_0 \frac{R_2}{R_1 + R_2}$$
  *(Larger resistor takes the larger share of voltage.)*
- **Current divider (two parallel resistors $R_1, R_2$ fed by total current $I_s$):**
  $$I_1 = I_s \frac{R_2}{R_1 + R_2}, \qquad I_2 = I_s \frac{R_1}{R_1 + R_2}$$
  *(Notice the opposite resistor in the numerator — smaller resistor takes the larger share of current.)*

---

## 2. Linearity & Superposition Theorem

Model a circuit as an operator $L$ that maps an excitation (source voltage or current $x$) to a response (branch voltage or current $y = L(x)$). A circuit is **linear** if and only if $L$ satisfies two properties:

1. **Additivity (Superposition):** $L(x_a + x_b) = L(x_a) + L(x_b) = y_a + y_b$.
2. **Homogeneity (Scaling):** $L(k x) = k L(x)$ for any scalar constant $k$.

Resistors, capacitors, inductors, and linear dependent sources are linear elements (analogous to electric fields $\mathbf{E}$ from multiple point charges in electrostatics). Diodes and transistors are **non-linear** — superposition does not apply to them directly.

### Superposition Procedure

In any linear circuit containing multiple **independent** sources, the voltage across (or current through) any element equals the algebraic sum of the responses caused by each independent source acting **alone**, with all other independent sources **deactivated ("killed")**:

| Source type | How to deactivate (set to zero) | Why |
| :--- | :--- | :--- |
| **Independent voltage source** | Replace with a **short circuit** ($0\ \text{V}$) | Forces voltage across its terminals to $0\ \text{V}$ while letting current pass |
| **Independent current source** | Replace with an **open circuit** ($0\ \text{A}$) | Forces branch current to $0\ \text{A}$ while allowing terminal voltage to float |
| **Dependent (controlled) source** | **Leave active — NEVER kill it** | Its value depends on a circuit variable, not an external input |

> [!warning] Classic Exam Trap: Power Does NOT Obey Superposition
> Because $P = I^2 R$ is **quadratic** in current, adding individual powers drops the cross term:
> $$P = (I_1 + I_2)^2 R = I_1^2 R + I_2^2 R + \underbrace{2 I_1 I_2 R}_{\text{missed if you add } P_1 + P_2} \neq P_1 + P_2$$
> **Always** superpose currents (or voltages) first to get total $I$ (or $V$), then compute $P = I^2 R$ (or $V^2/R$) once at the very end.

### Worked Example 1 — Superposition & Power in a Dual-Source Circuit

**Problem:** Find the current $I_2$ flowing downward through $R_2 = 3\ \Omega$ and the total power dissipated in $R_2$, given $V_s = 18\ \text{V}$, $I_s = 3\ \text{A}$, $R_1 = 6\ \Omega$, and $R_2 = 3\ \Omega$.

<svg viewBox="0 0 680 185" width="680" height="185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three-panel superposition example: original circuit with 18 V source, 6 ohm and 3 ohm resistors, and 3 A current source; panel 2 with 3 A source opened giving 2 A; panel 3 with 18 V source shorted giving 2 A">
  <defs>
    <marker id="ae-sup-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
    <marker id="ae-sup-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
    </marker>
    <marker id="ae-sup-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
  </defs>
  <rect x="6" y="6" width="214" height="173" rx="9" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="113" y="24" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">(a) Original Circuit</text>
  <line x1="36" y1="54" x2="54" y2="54" stroke="currentColor" stroke-width="1.5"/>
  <polyline points="54,54 58,48 64,60 70,48 76,60 82,48 86,54" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="70" y="42" text-anchor="middle" font-size="9.5" fill="currentColor">R<tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5"> = 6 Ω</tspan></text>
  <line x1="86" y1="54" x2="188" y2="54" stroke="currentColor" stroke-width="1.5"/>
  <line x1="36" y1="54" x2="36" y2="82" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="36" cy="98" r="16" fill="none" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="36" y="95" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">+</text>
  <text x="36" y="109" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">−</text>
  <text x="18" y="132" text-anchor="start" font-size="9.5" font-weight="600" fill="#3b82f6">18 V</text>
  <line x1="36" y1="114" x2="36" y2="144" stroke="currentColor" stroke-width="1.5"/>
  <line x1="36" y1="144" x2="188" y2="144" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="118" cy="54" r="2.5" fill="currentColor"/>
  <circle cx="118" cy="144" r="2.5" fill="currentColor"/>
  <line x1="118" y1="54" x2="118" y2="76" stroke="currentColor" stroke-width="1.5"/>
  <polyline points="118,76 112,80 124,86 112,92 124,98 112,104 118,108" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="118" y1="108" x2="118" y2="144" stroke="currentColor" stroke-width="1.5"/>
  <text x="131" y="96" font-size="9.5" fill="currentColor">R<tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5"> = 3 Ω</tspan></text>
  <line x1="105" y1="74" x2="105" y2="112" stroke="#f59e0b" stroke-width="1.5" marker-end="url(#ae-sup-amber)"/>
  <text x="95" y="96" text-anchor="end" font-size="9.5" font-weight="700" fill="#f59e0b">I<tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5"></tspan></text>
  <line x1="188" y1="54" x2="188" y2="82" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="188" cy="98" r="16" fill="none" stroke="#10b981" stroke-width="1.6"/>
  <line x1="188" y1="108" x2="188" y2="88" stroke="#10b981" stroke-width="1.6" marker-end="url(#ae-sup-green)"/>
  <line x1="188" y1="114" x2="188" y2="144" stroke="currentColor" stroke-width="1.5"/>
  <text x="188" y="132" text-anchor="middle" font-size="9.5" font-weight="600" fill="#10b981">3 A</text>
  <text x="113" y="167" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.8">Goal: find I<tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5"> and P</tspan><tspan dy="2.5" font-size="8">R2</tspan><tspan dy="-2.5"></tspan></text>
  <rect x="233" y="6" width="214" height="173" rx="9" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="340" y="24" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3b82f6">(b) 18 V Only (3 A Opened)</text>
  <line x1="263" y1="54" x2="281" y2="54" stroke="currentColor" stroke-width="1.5"/>
  <polyline points="281,54 285,48 291,60 297,48 303,60 309,48 313,54" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="297" y="42" text-anchor="middle" font-size="9.5" fill="currentColor">6 Ω</text>
  <line x1="313" y1="54" x2="415" y2="54" stroke="currentColor" stroke-width="1.5"/>
  <line x1="263" y1="54" x2="263" y2="82" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="263" cy="98" r="16" fill="none" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="263" y="95" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">+</text>
  <text x="263" y="109" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">−</text>
  <text x="245" y="132" font-size="9.5" font-weight="600" fill="#3b82f6">18 V</text>
  <line x1="263" y1="114" x2="263" y2="144" stroke="currentColor" stroke-width="1.5"/>
  <line x1="263" y1="144" x2="415" y2="144" stroke="currentColor" stroke-width="1.5"/>
  <line x1="345" y1="54" x2="345" y2="76" stroke="currentColor" stroke-width="1.5"/>
  <polyline points="345,76 339,80 351,86 339,92 351,98 339,104 345,108" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="345" y1="108" x2="345" y2="144" stroke="currentColor" stroke-width="1.5"/>
  <text x="357" y="96" font-size="9.5" fill="currentColor">3 Ω</text>
  <line x1="332" y1="74" x2="332" y2="112" stroke="#3b82f6" stroke-width="1.5" marker-end="url(#ae-sup-blue)"/>
  <text x="323" y="96" text-anchor="end" font-size="9.5" font-weight="700" fill="#3b82f6">I<tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5">′</tspan></text>
  <line x1="415" y1="54" x2="415" y2="82" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 2"/>
  <circle cx="415" cy="84" r="3" fill="none" stroke="#ef4444" stroke-width="1.5"/>
  <circle cx="415" cy="112" r="3" fill="none" stroke="#ef4444" stroke-width="1.5"/>
  <line x1="415" y1="114" x2="415" y2="144" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 2"/>
  <text x="415" y="102" text-anchor="middle" font-size="9" font-weight="700" fill="#ef4444">OPEN</text>
  <text x="340" y="167" text-anchor="middle" font-size="9.5" font-weight="600" fill="#3b82f6">I<tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5">′ = 18 / (6 + 3) = 2 A</tspan></text>
  <rect x="460" y="6" width="214" height="173" rx="9" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="567" y="24" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10b981">(c) 3 A Only (18 V Shorted)</text>
  <line x1="490" y1="54" x2="508" y2="54" stroke="currentColor" stroke-width="1.5"/>
  <polyline points="508,54 512,48 518,60 524,48 530,60 536,48 540,54" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="524" y="42" text-anchor="middle" font-size="9.5" fill="currentColor">6 Ω</text>
  <line x1="540" y1="54" x2="642" y2="54" stroke="currentColor" stroke-width="1.5"/>
  <line x1="490" y1="54" x2="490" y2="144" stroke="#ef4444" stroke-width="2.2"/>
  <text x="485" y="102" text-anchor="end" font-size="8.5" font-weight="700" fill="#ef4444">SHORT</text>
  <line x1="490" y1="144" x2="642" y2="144" stroke="currentColor" stroke-width="1.5"/>
  <line x1="572" y1="54" x2="572" y2="76" stroke="currentColor" stroke-width="1.5"/>
  <polyline points="572,76 566,80 578,86 566,92 578,98 566,104 572,108" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="572" y1="108" x2="572" y2="144" stroke="currentColor" stroke-width="1.5"/>
  <text x="584" y="96" font-size="9.5" fill="currentColor">3 Ω</text>
  <line x1="559" y1="74" x2="559" y2="112" stroke="#10b981" stroke-width="1.5" marker-end="url(#ae-sup-green)"/>
  <text x="550" y="96" text-anchor="end" font-size="9.5" font-weight="700" fill="#10b981">I<tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5">″</tspan></text>
  <line x1="642" y1="54" x2="642" y2="82" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="642" cy="98" r="16" fill="none" stroke="#10b981" stroke-width="1.6"/>
  <line x1="642" y1="108" x2="642" y2="88" stroke="#10b981" stroke-width="1.6" marker-end="url(#ae-sup-green)"/>
  <line x1="642" y1="114" x2="642" y2="144" stroke="currentColor" stroke-width="1.5"/>
  <text x="642" y="132" text-anchor="middle" font-size="9.5" font-weight="600" fill="#10b981">3 A</text>
  <text x="567" y="167" text-anchor="middle" font-size="9.5" font-weight="600" fill="#10b981">I<tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5">″ = 3 × 6/(6+3) = 2 A</tspan></text>
</svg>

1. **$18\ \text{V}$ source active ($3\ \text{A}$ current source opened):** $R_1$ and $R_2$ are purely in series:
   $$I_2' = \frac{18\ \text{V}}{6\ \Omega + 3\ \Omega} = 2.0\ \text{A} \quad (\text{downward})$$
2. **$3\ \text{A}$ source active ($18\ \text{V}$ voltage source shorted):** $R_1$ and $R_2$ are now in parallel across the $3\ \text{A}$ source. By the current divider rule:
   $$I_2'' = 3\ \text{A} \times \frac{R_1}{R_1 + R_2} = 3 \times \frac{6}{6 + 3} = 2.0\ \text{A} \quad (\text{downward})$$
3. **Total current in $R_2$ (same direction, so add):**
   $$I_2 = I_2' + I_2'' = 2.0 + 2.0 = 4.0\ \text{A}$$
4. **Total power dissipated in $R_2$:**
   $$P_{R_2} = I_2^2 R_2 = (4.0\ \text{A})^2 \times 3\ \Omega = 48\ \text{W}$$
   *(Check the power trap: wrongly adding $P' + P'' = 2^2(3) + 2^2(3) = 24\ \text{W}$ misses half the actual dissipation because $2 I_2' I_2'' R_2 = 24\ \text{W}$!)*

---

## 3. Thevenin's Theorem

### Statement & Black-Box Intuition

Any arbitrarily complex **linear two-terminal network** (containing resistors, independent sources, and linear dependent sources) viewed across terminals $A$ and $B$ can be replaced by a single **equivalent voltage source $V_{\text{th}}$** in series with a single **equivalent resistance $R_{\text{th}}$**:

<svg viewBox="0 0 640 155" width="640" height="155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Thevenin black-box equivalence showing a complex linear network feeding a load resistor across terminals A and B reduced to a single voltage source Vth in series with Rth">
  <defs>
    <marker id="ae-thv-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
  </defs>
  <rect x="24" y="28" width="150" height="98" rx="10" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <text x="99" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Linear Network</text>
  <text x="99" y="83" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.8">(indep. + dep. sources,</text>
  <text x="99" y="98" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.8">resistors, etc.)</text>
  <line x1="174" y1="50" x2="218" y2="50" stroke="currentColor" stroke-width="1.6"/>
  <line x1="174" y1="104" x2="218" y2="104" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="220" cy="50" r="3" fill="#3b82f6"/>
  <circle cx="220" cy="104" r="3" fill="#3b82f6"/>
  <text x="220" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">A</text>
  <text x="220" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">B</text>
  <line x1="223" y1="50" x2="258" y2="50" stroke="currentColor" stroke-width="1.5"/>
  <line x1="223" y1="104" x2="258" y2="104" stroke="currentColor" stroke-width="1.5"/>
  <line x1="258" y1="50" x2="258" y2="62" stroke="currentColor" stroke-width="1.5"/>
  <polyline points="258,62 252,66 264,72 252,78 264,84 252,90 258,94" fill="none" stroke="#f59e0b" stroke-width="1.7"/>
  <line x1="258" y1="94" x2="258" y2="104" stroke="currentColor" stroke-width="1.5"/>
  <text x="272" y="81" font-size="11" font-weight="700" fill="#f59e0b">R<tspan dy="3" font-size="8.5">L</tspan><tspan dy="-3"></tspan></text>
  <line x1="305" y1="77" x2="352" y2="77" stroke="#3b82f6" stroke-width="2.2" marker-end="url(#ae-thv-arr)"/>
  <text x="328" y="66" text-anchor="middle" font-size="10" font-weight="700" fill="#3b82f6">Thevenin</text>
  <rect x="374" y="20" width="166" height="114" rx="10" fill="none" stroke="#10b981" stroke-dasharray="5 3" stroke-width="1.3"/>
  <line x1="408" y1="50" x2="444" y2="50" stroke="currentColor" stroke-width="1.6"/>
  <polyline points="444,50 448,44 454,56 460,44 466,56 472,44 476,50" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <text x="460" y="37" text-anchor="middle" font-size="10.5" font-weight="700" fill="#10b981">R<tspan dy="2.5" font-size="8.5">th</tspan><tspan dy="-2.5"></tspan></text>
  <line x1="476" y1="50" x2="538" y2="50" stroke="currentColor" stroke-width="1.6"/>
  <line x1="408" y1="50" x2="408" y2="62" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="408" cy="78" r="16" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <text x="408" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">+</text>
  <text x="408" y="89" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">−</text>
  <text x="408" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="#10b981">V<tspan dy="2.5" font-size="8.5">th</tspan><tspan dy="-2.5"> = V</tspan><tspan dy="2.5" font-size="8.5">oc</tspan><tspan dy="-2.5"></tspan></text>
  <line x1="408" y1="94" x2="408" y2="104" stroke="currentColor" stroke-width="1.6"/>
  <line x1="408" y1="104" x2="538" y2="104" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="540" cy="50" r="3" fill="#3b82f6"/>
  <circle cx="540" cy="104" r="3" fill="#3b82f6"/>
  <text x="540" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">A</text>
  <text x="540" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">B</text>
  <line x1="543" y1="50" x2="582" y2="50" stroke="currentColor" stroke-width="1.5"/>
  <line x1="543" y1="104" x2="582" y2="104" stroke="currentColor" stroke-width="1.5"/>
  <line x1="582" y1="50" x2="582" y2="62" stroke="currentColor" stroke-width="1.5"/>
  <polyline points="582,62 576,66 588,72 576,78 588,84 576,90 582,94" fill="none" stroke="#f59e0b" stroke-width="1.7"/>
  <line x1="582" y1="94" x2="582" y2="104" stroke="currentColor" stroke-width="1.5"/>
  <text x="596" y="81" font-size="11" font-weight="700" fill="#f59e0b">R<tspan dy="3" font-size="8.5">L</tspan><tspan dy="-3"></tspan></text>
</svg>

- **Why this matters in practice (electronics repair & testing):** A technician troubleshooting a PCB or appliance doesn't need to analyze every internal component — measuring the expected open-circuit voltage ($V_{\text{th}}$) and source resistance ($R_{\text{th}}$) at test nodes $A$ and $B$ fully characterizes how that port drives any connected stage.
- **How to find $V_{\text{th}}$ and $R_{\text{th}}$:**
  1. **$V_{\text{th}}$:** Remove the load $R_L$ (leave $A$–$B$ open) and calculate the open-circuit terminal voltage $V_{\text{th}} = V_{AB,\text{oc}}$.
  2. **$R_{\text{th}}$ (no dependent sources):** Deactivate all independent sources (short voltage sources, open current sources) and combine the resulting passive resistance network looking into $A$–$B$.
  3. **$R_{\text{th}}$ (when dependent sources are present):** Deactivate all **independent** sources, **keep dependent sources active**, attach a known external test voltage $V_{\text{test}}$ (or test current $I_{\text{test}}$) across $A$–$B$, find the resulting current $I_{\text{test}}$ entering terminal $A$, and compute:
     $$R_{\text{th}} = \frac{V_{\text{test}}}{I_{\text{test}}}$$
     *(Alternatively, $R_{\text{th}} = V_{\text{oc}} / I_{\text{sc}}$ whenever $V_{\text{oc}} \neq 0$.)*

### Proof Sketch via Superposition *(Malvino approach)*

Attach a load $R_L$ across terminals $A$–$B$ that draws load current $I_L$ out of terminal $A$ (entering $R_L$). By the substitution principle, $R_L$ has the exact same effect on the network as an external current source pulling $I_L$ out of $A$ into $B$. Now apply **superposition** to the terminal voltage $V_{AB}$:

1. **Internal independent sources ON, external load current OFF ($I_L = 0$, open circuit):**
   $$V_{AB}' = V_{\text{oc}} = V_{\text{th}}$$
2. **Internal independent sources OFF (killed), external current $I_L$ drawn out of $A$ (equivalently $-I_L$ pushed into $A$):** With only the passive/controlled linear network remaining, Ohm's law across $A$–$B$ gives:
   $$V_{AB}'' = -I_L R_{\text{th}}$$
   *(Negative sign because $I_L$ leaves terminal $A$, opposite to the test-current direction into the dead network.)*
3. **Superpose both contributions:**
   $$V_L = V_{AB}' + V_{AB}'' = V_{\text{th}} - I_L R_{\text{th}}$$

This terminal $V$–$I$ relation is **identical** to that of a single voltage source $V_{\text{th}}$ in series with a single resistor $R_{\text{th}}$ driving $R_L$. Hence no measurement outside $A$–$B$ can distinguish the original linear network from its Thevenin equivalent.

---

### Worked Example 2 — Thevenin Equivalent of a Wheatstone Bridge

**Problem:** In the Wheatstone bridge below ($V_s = 12\ \text{V}$, $R_1 = 2\ \text{k}\Omega$, $R_2 = 4\ \text{k}\Omega$, $R_3 = 6\ \text{k}\Omega$, $R_4 = 3\ \text{k}\Omega$), find the Thevenin equivalent across bridge nodes $A$ and $B$ so that the current $I_G$ through any galvanometer/load resistance $R_G$ can be found in one step (instead of solving three coupled KCL/KVL equations).

<svg viewBox="0 0 680 220" width="680" height="220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side-by-side Wheatstone bridge Thevenin reduction: left panel shows 12 V bridge with R1 2k, R2 4k, R3 6k, R4 3k and removed load RG between A and B; right panel shows 12 V source shorted to ground revealing R1 parallel R2 in series with R3 parallel R4">
  <rect x="6" y="6" width="326" height="208" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="169" y="25" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">(a) Open-Circuit Bridge (Find V<tspan dy="2.5" font-size="8.5">th</tspan><tspan dy="-2.5">)</tspan></text>
  <line x1="48" y1="44" x2="270" y2="44" stroke="currentColor" stroke-width="1.5"/>
  <line x1="48" y1="186" x2="270" y2="186" stroke="currentColor" stroke-width="1.5"/>
  <line x1="48" y1="44" x2="48" y2="96" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="48" cy="114" r="18" fill="none" stroke="#3b82f6" stroke-width="1.7"/>
  <text x="48" y="110" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3b82f6">+</text>
  <text x="48" y="125" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3b82f6">−</text>
  <line x1="48" y1="132" x2="48" y2="186" stroke="currentColor" stroke-width="1.5"/>
  <text x="48" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#3b82f6" dx="-26">12 V</text>
  <line x1="146" y1="44" x2="146" y2="62" stroke="currentColor" stroke-width="1.5"/>
  <polyline points="146,62 140,66 152,72 140,78 152,84 140,90 146,94" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="146" y1="94" x2="146" y2="132" stroke="currentColor" stroke-width="1.5"/>
  <polyline points="146,132 140,136 152,142 140,148 152,154 140,160 146,164" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="146" y1="164" x2="146" y2="186" stroke="currentColor" stroke-width="1.5"/>
  <text x="134" y="81" text-anchor="end" font-size="9.5" fill="currentColor">R<tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5"> = 2 kΩ</tspan></text>
  <text x="134" y="152" text-anchor="end" font-size="9.5" fill="currentColor">R<tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5"> = 4 kΩ</tspan></text>
  <line x1="270" y1="44" x2="270" y2="62" stroke="currentColor" stroke-width="1.5"/>
  <polyline points="270,62 264,66 276,72 264,78 276,84 264,90 270,94" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="270" y1="94" x2="270" y2="132" stroke="currentColor" stroke-width="1.5"/>
  <polyline points="270,132 264,136 276,142 264,148 276,154 264,160 270,164" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="270" y1="164" x2="270" y2="186" stroke="currentColor" stroke-width="1.5"/>
  <text x="282" y="81" text-anchor="start" font-size="9.5" fill="currentColor">R<tspan dy="2.5" font-size="8">3</tspan><tspan dy="-2.5"> = 6 kΩ</tspan></text>
  <text x="282" y="152" text-anchor="start" font-size="9.5" fill="currentColor">R<tspan dy="2.5" font-size="8">4</tspan><tspan dy="-2.5"> = 3 kΩ</tspan></text>
  <circle cx="146" cy="114" r="3.5" fill="#f59e0b"/>
  <circle cx="270" cy="114" r="3.5" fill="#f59e0b"/>
  <line x1="149" y1="114" x2="182" y2="114" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="234" y1="114" x2="267" y2="114" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="160" y="106" font-size="10.5" font-weight="700" fill="#f59e0b">A (8 V)</text>
  <text x="258" y="106" text-anchor="end" font-size="10.5" font-weight="700" fill="#f59e0b">B (4 V)</text>
  <text x="208" y="128" text-anchor="middle" font-size="9" fill="#ef4444" font-weight="600">R<tspan dy="2.5" font-size="7.5">G</tspan><tspan dy="-2.5"> removed</tspan></text>
  <text x="169" y="204" text-anchor="middle" font-size="9.5" font-weight="600" fill="#3b82f6">V<tspan dy="2.5" font-size="8">th</tspan><tspan dy="-2.5"> = V</tspan><tspan dy="2.5" font-size="8">A</tspan><tspan dy="-2.5"> − V</tspan><tspan dy="2.5" font-size="8">B</tspan><tspan dy="-2.5"> = 8 − 4 = 4 V</tspan></text>
  <rect x="348" y="6" width="326" height="208" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="511" y="25" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10b981">(b) 12 V Shorted → Redrawn for R<tspan dy="2.5" font-size="8.5">th</tspan><tspan dy="-2.5"></tspan></text>
  <circle cx="380" cy="112" r="3.5" fill="#f59e0b"/>
  <text x="372" y="106" text-anchor="end" font-size="11" font-weight="700" fill="#f59e0b">A</text>
  <line x1="383" y1="112" x2="404" y2="112" stroke="currentColor" stroke-width="1.5"/>
  <line x1="404" y1="74" x2="404" y2="150" stroke="currentColor" stroke-width="1.5"/>
  <line x1="404" y1="74" x2="424" y2="74" stroke="currentColor" stroke-width="1.5"/>
  <polyline points="424,74 428,68 434,80 440,68 446,80 452,68 456,74" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="456" y1="74" x2="478" y2="74" stroke="currentColor" stroke-width="1.5"/>
  <text x="440" y="61" text-anchor="middle" font-size="9.5" fill="currentColor">R<tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5"> = 2 kΩ</tspan></text>
  <line x1="404" y1="150" x2="424" y2="150" stroke="currentColor" stroke-width="1.5"/>
  <polyline points="424,150 428,144 434,156 440,144 446,156 452,144 456,150" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="456" y1="150" x2="478" y2="150" stroke="currentColor" stroke-width="1.5"/>
  <text x="440" y="170" text-anchor="middle" font-size="9.5" fill="currentColor">R<tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5"> = 4 kΩ</tspan></text>
  <line x1="478" y1="74" x2="478" y2="150" stroke="currentColor" stroke-width="1.5"/>
  <line x1="478" y1="112" x2="544" y2="112" stroke="#ef4444" stroke-width="2.2"/>
  <circle cx="511" cy="112" r="3" fill="#ef4444"/>
  <text x="511" y="99" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ef4444">Shorted</text>
  <text x="511" y="128" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ef4444">top+bottom</text>
  <line x1="544" y1="74" x2="544" y2="150" stroke="currentColor" stroke-width="1.5"/>
  <line x1="544" y1="74" x2="564" y2="74" stroke="currentColor" stroke-width="1.5"/>
  <polyline points="564,74 568,68 574,80 580,68 586,80 592,68 596,74" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="596" y1="74" x2="618" y2="74" stroke="currentColor" stroke-width="1.5"/>
  <text x="580" y="61" text-anchor="middle" font-size="9.5" fill="currentColor">R<tspan dy="2.5" font-size="8">3</tspan><tspan dy="-2.5"> = 6 kΩ</tspan></text>
  <line x1="544" y1="150" x2="564" y2="150" stroke="currentColor" stroke-width="1.5"/>
  <polyline points="564,150 568,144 574,156 580,144 586,156 592,144 596,150" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="596" y1="150" x2="618" y2="150" stroke="currentColor" stroke-width="1.5"/>
  <text x="580" y="170" text-anchor="middle" font-size="9.5" fill="currentColor">R<tspan dy="2.5" font-size="8">4</tspan><tspan dy="-2.5"> = 3 kΩ</tspan></text>
  <line x1="618" y1="74" x2="618" y2="150" stroke="currentColor" stroke-width="1.5"/>
  <line x1="618" y1="112" x2="640" y2="112" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="643" cy="112" r="3.5" fill="#f59e0b"/>
  <text x="652" y="106" text-anchor="start" font-size="11" font-weight="700" fill="#f59e0b">B</text>
  <text x="511" y="204" text-anchor="middle" font-size="9.5" font-weight="600" fill="#10b981">R<tspan dy="2.5" font-size="8">th</tspan><tspan dy="-2.5"> = (2‖4) + (6‖3) = 1.33 + 2 = 3.33 kΩ</tspan></text>
</svg>

1. **Find $V_{\text{th}}$ (remove $R_G$, leaving two independent voltage dividers across $12\ \text{V}$):**
   $$V_A = 12 \times \frac{R_2}{R_1 + R_2} = 12 \times \frac{4}{2 + 4} = 8\ \text{V}$$
   $$V_B = 12 \times \frac{R_4}{R_3 + R_4} = 12 \times \frac{3}{6 + 3} = 4\ \text{V}$$
   $$V_{\text{th}} = V_A - V_B = 8 - 4 = 4\ \text{V} \quad (\text{node } A \text{ positive w.r.t. } B)$$
2. **Find $R_{\text{th}}$ (short the $12\ \text{V}$ source):** Shorting the top rail directly to the bottom rail merges them into a single common node, putting $R_1 \parallel R_2$ in series with $R_3 \parallel R_4$ between $A$ and $B$:
   $$R_{\text{th}} = (R_1 \parallel R_2) + (R_3 \parallel R_4) = \frac{2 \times 4}{2 + 4} + \frac{6 \times 3}{6 + 3} = \frac{4}{3} + 2 = \frac{10}{3}\ \text{k}\Omega \approx 3.33\ \text{k}\Omega$$
3. **Reconnect any galvanometer / load $R_G$ across $A$–$B$:**
   $$I_G = \frac{V_{\text{th}}}{R_{\text{th}} + R_G} = \frac{4\ \text{V}}{3.33\ \text{k}\Omega + R_G}$$

> [!tip] Extension to AC Circuits
> Thevenin's theorem carries over directly to sinusoidal AC networks: replace $V_{\text{th}}$ with the open-circuit phasor $\mathbf{V}_{\text{th}}$ and $R_{\text{th}}$ with the complex **Thevenin impedance** $Z_{\text{th}}$. See [[AC Phasors and Complex Impedance]].

---

## Related

- [[00 Analog Electronics|Analog Electronics (PH1112E)]]
- [[Circuit Elements and Sources]]
- [[AC Phasors and Complex Impedance]]
- [[PYQ - Mid-Sem 2025-26]]
