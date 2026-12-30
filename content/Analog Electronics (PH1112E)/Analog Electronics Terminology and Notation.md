---
type: concept
course: PH1112E
semester: S2
tags:
  - nitc/sem2
  - course/ph1112e
  - topic/terminology
  - topic/notation
status: active
---

# Terminology and Notation Primer

> [!info] Read This Before Watching Videos
> A plain-English decoder for every symbol, schematic convention, and piece of jargon used across the [PH1112E YouTube Playlist](https://www.youtube.com/playlist?list=PLVatY3DtMrRo) ([[Semester 2 YouTube Playlists]]), ordered to match the exact lecture flow (**Circuit Theorems → Op-Amps → Active Filters → Oscillators/555/PLL → Semiconductor Devices**).

---

## 1. Schematic Symbols & Universal Conventions

Before a single equation makes sense, you have to read what the schematic shapes mean:

<svg viewBox="0 0 680 230" width="680" height="230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Circuit schematic cheat sheet showing independent circle sources, dependent diamond sources, open versus short circuit, ground and supply rail symbols, and an op-amp triangle with inverting and non-inverting pins">
  <defs>
    <marker id="ae-prim-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="ae-prim-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
    <marker id="ae-prim-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="210" height="214" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="113" y="28" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Independent vs. Dependent</text>
  <circle cx="58" cy="76" r="18" fill="none" stroke="#3b82f6" stroke-width="1.8"/>
  <line x1="58" y1="44" x2="58" y2="58" stroke="currentColor" stroke-width="1.5"/>
  <line x1="58" y1="94" x2="58" y2="108" stroke="currentColor" stroke-width="1.5"/>
  <text x="58" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#3b82f6">+</text>
  <text x="58" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#3b82f6">−</text>
  <text x="58" y="122" text-anchor="middle" font-size="10" fill="currentColor">Indep. V</text>
  <circle cx="168" cy="76" r="18" fill="none" stroke="#3b82f6" stroke-width="1.8"/>
  <line x1="168" y1="44" x2="168" y2="58" stroke="currentColor" stroke-width="1.5"/>
  <line x1="168" y1="94" x2="168" y2="108" stroke="currentColor" stroke-width="1.5"/>
  <line x1="168" y1="88" x2="168" y2="66" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#ae-prim-blue)"/>
  <text x="168" y="122" text-anchor="middle" font-size="10" fill="currentColor">Indep. I</text>
  <polygon points="58,136 78,158 58,180 38,158" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
  <line x1="58" y1="128" x2="58" y2="136" stroke="currentColor" stroke-width="1.5"/>
  <line x1="58" y1="180" x2="58" y2="190" stroke="currentColor" stroke-width="1.5"/>
  <text x="58" y="155" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f59e0b">+</text>
  <text x="58" y="170" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f59e0b">−</text>
  <text x="58" y="204" text-anchor="middle" font-size="10" fill="#f59e0b" font-weight="600">VCVS / CCVS</text>
  <polygon points="168,136 188,158 168,180 148,158" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
  <line x1="168" y1="128" x2="168" y2="136" stroke="currentColor" stroke-width="1.5"/>
  <line x1="168" y1="180" x2="168" y2="190" stroke="currentColor" stroke-width="1.5"/>
  <line x1="168" y1="170" x2="168" y2="148" stroke="#f59e0b" stroke-width="1.8" marker-end="url(#ae-prim-amber)"/>
  <text x="168" y="204" text-anchor="middle" font-size="10" fill="#f59e0b" font-weight="600">VCCS / CCCS</text>
  <rect x="230" y="8" width="206" height="214" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="333" y="28" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Open, Short &amp; Ground</text>
  <line x1="252" y1="64" x2="306" y2="64" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="309" cy="64" r="3.5" fill="none" stroke="#ef4444" stroke-width="1.8"/>
  <circle cx="357" cy="64" r="3.5" fill="none" stroke="#ef4444" stroke-width="1.8"/>
  <line x1="360" y1="64" x2="414" y2="64" stroke="currentColor" stroke-width="1.6"/>
  <text x="333" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ef4444">Open Circuit</text>
  <text x="333" y="82" text-anchor="middle" font-size="10" fill="currentColor">I = 0, R = ∞ (V can be ≠ 0)</text>
  <line x1="252" y1="122" x2="414" y2="122" stroke="#10b981" stroke-width="2.4"/>
  <circle cx="309" cy="122" r="3" fill="#10b981"/>
  <circle cx="357" cy="122" r="3" fill="#10b981"/>
  <text x="333" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#10b981">Short Circuit</text>
  <text x="333" y="140" text-anchor="middle" font-size="10" fill="currentColor">V = 0, R = 0 (I can be ≠ 0)</text>
  <line x1="292" y1="162" x2="292" y2="182" stroke="currentColor" stroke-width="1.6"/>
  <line x1="278" y1="182" x2="306" y2="182" stroke="currentColor" stroke-width="1.8"/>
  <line x1="283" y1="188" x2="301" y2="188" stroke="currentColor" stroke-width="1.6"/>
  <line x1="288" y1="194" x2="296" y2="194" stroke="currentColor" stroke-width="1.4"/>
  <text x="292" y="210" text-anchor="middle" font-size="10" fill="currentColor">Ground (0 V)</text>
  <line x1="378" y1="194" x2="378" y2="170" stroke="#3b82f6" stroke-width="1.6"/>
  <circle cx="378" cy="167" r="3" fill="none" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="378" y="159" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3b82f6">+V<tspan dy="3" font-size="8.5">CC</tspan><tspan dy="-3"></tspan></text>
  <text x="378" y="210" text-anchor="middle" font-size="10" fill="currentColor">DC Rail</text>
  <rect x="448" y="8" width="224" height="214" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="560" y="28" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Op-Amp Anatomy</text>
  <polygon points="518,74 518,162 602,118" fill="none" stroke="currentColor" stroke-width="2"/>
  <text x="526" y="102" font-size="14" font-weight="700" fill="#ef4444">−</text>
  <text x="526" y="144" font-size="14" font-weight="700" fill="#10b981">+</text>
  <line x1="470" y1="98" x2="518" y2="98" stroke="#ef4444" stroke-width="1.6"/>
  <text x="466" y="93" font-size="10.5" font-weight="700" fill="#ef4444">V<tspan dy="3" font-size="8.5">−</tspan><tspan dy="-3"> (inv)</tspan></text>
  <line x1="470" y1="138" x2="518" y2="138" stroke="#10b981" stroke-width="1.6"/>
  <text x="464" y="155" font-size="10.5" font-weight="700" fill="#10b981">V<tspan dy="3" font-size="8.5">+</tspan><tspan dy="-3"> (non-inv)</tspan></text>
  <line x1="602" y1="118" x2="650" y2="118" stroke="#3b82f6" stroke-width="1.8"/>
  <circle cx="652" cy="118" r="2.8" fill="#3b82f6"/>
  <text x="646" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">V<tspan dy="3" font-size="8.5">o</tspan><tspan dy="-3"></tspan></text>
  <line x1="556" y1="94" x2="556" y2="62" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 2"/>
  <text x="556" y="55" text-anchor="middle" font-size="10" fill="currentColor">+V<tspan dy="3" font-size="8">sat</tspan><tspan dy="-3"> (+15 V)</tspan></text>
  <line x1="556" y1="142" x2="556" y2="174" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 2"/>
  <text x="556" y="188" text-anchor="middle" font-size="10" fill="currentColor">−V<tspan dy="3" font-size="8">sat</tspan><tspan dy="-3"> (−15 V)</tspan></text>
  <text x="560" y="210" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.85">Neg. feedback: V<tspan dy="2" font-size="8">−</tspan><tspan dy="-2"> = V</tspan><tspan dy="2" font-size="8">+</tspan><tspan dy="-2">, I</tspan><tspan dy="2" font-size="8">in</tspan><tspan dy="-2"> = 0</tspan></text>
</svg>

### Capitalization & Shorthand Rules Used in Every Video

| Symbol / Notation | Meaning | Plain-English Translation |
| :--- | :--- | :--- |
| $V, I$ (uppercase) vs. $v(t), i(t)$ (lowercase) | DC (steady) vs. AC / time-varying | Uppercase = constant DC value; lowercase = signal changing with time. |
| $R_1 \parallel R_2$ | Parallel combination | $\dfrac{R_1 R_2}{R_1 + R_2}$. Always smaller than the smaller resistor. |
| $V_{ab}$ | Voltage of node $a$ relative to node $b$ | $V_a - V_b$. Single subscript $V_a$ always means $V_a - V_{\text{ground}}$. |
| $\text{k}\Omega, \text{M}\Omega, \text{mA}, \mu\text{A}, \text{nF}, \text{pF}$ | SI prefixes | $\text{k}=10^3$, $\text{M}=10^6$, $\text{m}=10^{-3}$, $\mu=10^{-6}$, $\text{n}=10^{-9}$, $\text{p}=10^{-12}$. Handy trick: $\text{V}/\text{k}\Omega = \text{mA}$. |
| **Ground (GND)** | Reference $0\ \text{V}$ node | All single-letter voltages are measured relative to this node. |
| **Rail ($\pm V_{CC}$ / $\pm V_{EE}$)** | DC power supply powering an IC | Sets the hard ceiling/floor ($V_{\text{sat}}$) on how high or low the output voltage can swing. |
| **Load ($R_L$)** | Whatever resistor/device is connected at the output | The thing receiving power or signal from your circuit. |
| **Biasing** | Applying DC voltages to set an operating point | Turns a diode/transistor "on" into its working region before any signal arrives. |

---

## 2. Module 1 — Network & Circuit Theorems *(Videos #1–5)*

| Term / Symbol | Plain-English Meaning |
| :--- | :--- |
| **Node / Branch / Loop / Mesh** | **Node** = junction where $\ge 2$ components meet. **Branch** = single element between two nodes. **Loop** = any closed path. **Mesh** = a smallest window loop with no loops inside it. |
| **KCL / KVL** | **Kirchhoff's Current Law:** total current entering a node = total leaving ($\sum I = 0$). **Kirchhoff's Voltage Law:** sum of voltage rises/drops around any closed loop = $0$. |
| **Linear vs. Non-linear circuit** | **Linear:** follows proportionality & superposition (resistors, capacitors, inductors). **Non-linear:** $I$–$V$ curve is not a straight line (diodes, transistors). |
| **Bilateral vs. Unilateral** | **Bilateral:** works the same in both current directions (resistor). **Unilateral:** conducts/works in one direction only (diode). |
| **Active vs. Passive** | **Passive:** only dissipates or stores energy ($R, L, C$, diode). **Active:** can inject power into a signal from a DC rail (transistor, op-amp, sources). |
| **VCVS, VCCS, CCVS, CCCS** | The 4 **dependent (controlled) sources** (drawn as diamonds): **V/C** first = controlled by Voltage/Current elsewhere; **V/C** third = outputs Voltage/Current. |
| **Deactivating / "Killing" a source** | Turning an *independent* source to zero: **voltage source $\to$ short circuit** ($0\ \text{V}$), **current source $\to$ open circuit** ($0\ \text{A}$). **Never kill a dependent source!** |
| **Superposition** | In a linear circuit with multiple independent sources, find the response to one source at a time (killing the rest) and algebraically add them. *(Does NOT apply directly to power $P = I^2 R$ because $P$ is quadratic!)* |
| **$V_{\text{oc}}$ / $I_{\text{sc}}$** | **Open-circuit voltage** (measured across the output with load removed) and **Short-circuit current** (current flowing when output terminals are wired directly together). |
| **$V_{\text{th}}, R_{\text{th}}$ (Thevenin)** | Any linear two-terminal network collapses to **one voltage source $V_{\text{th}} = V_{\text{oc}}$ in series with $R_{\text{th}}$**. |
| **$I_N, R_N$ (Norton)** | The exact dual of Thevenin: **one current source $I_N = I_{\text{sc}}$ in parallel with $R_N = R_{\text{th}}$**. Conversion: $V_{\text{th}} = I_N R_N$. |
| **Test-source method** | How to find $R_{\text{th}}$ when dependent sources exist: kill independent sources, attach a $1\ \text{V}$ (or $1\ \text{A}$) source at the output, and compute $R_{\text{th}} = V_{\text{test}}/I_{\text{test}}$. |
| **Maximum Power Transfer** | A resistive load $R_L$ extracts maximum power from a source when $R_L = R_{\text{th}}$, giving $P_{\max} = \dfrac{V_{\text{th}}^2}{4 R_{\text{th}}}$ (at $50\%$ efficiency). |

---

## 3. Module 2 & Early Module 3 — Op-Amps & Applications *(Videos #6–11)*

| Term / Symbol | Plain-English Meaning |
| :--- | :--- |
| **Op-Amp (IC 741)** | High-gain differential amplifier with two inputs: **inverting (`−`)** and **non-inverting (`+`)**, and one output $V_o = A_{OL}(V_+ - V_-)$. |
| **Open-Loop Gain ($A_{OL}$)** | The raw internal gain with no feedback wire ($\sim 10^5$–$10^6$, treated as $\infty$ ideally). Without feedback, even microvolts slam the output to $\pm V_{\text{sat}}$. |
| **Closed-Loop Gain ($A_f$ or $A_{CL}$)** | The controlled gain set by external feedback resistors ($R_f, R_1$) once negative feedback is connected. |
| **Negative Feedback** | Wiring the output back to the **inverting (`−`)** input. Forces the op-amp to self-correct so $V_- \approx V_+$. |
| **Virtual Short / Virtual Ground** | Under negative feedback (and unsaturated output), $V_- = V_+$ even though no wire connects them (**virtual short**). If $V_+$ is grounded, $V_- = 0\ \text{V}$ (**virtual ground**). |
| **Two Ideal Op-Amp Golden Rules** | (1) **Zero input current:** $I_+ = I_- = 0$ (infinite input impedance). (2) With negative feedback, **$V_- = V_+$**. |
| **Saturation Voltage ($\pm V_{\text{sat}}$)** | Maximum/minimum output voltage the op-amp can physically produce (typically $\sim 1$–$2\ \text{V}$ shy of the $\pm V_{CC}$ rails). |
| **Input Offset Voltage ($V_{io}$)** | Tiny DC voltage you must apply between the inputs to force the output to $0\ \text{V}$ (caused by slight internal transistor mismatch). |
| **Input Bias Current ($I_B$) & $R_{\text{comp}}$** | Tiny DC currents actually flowing into real op-amp input pins. Adding a **compensation resistor** $R_{\text{comp}} = R_1 \parallel R_f$ on the non-inverting pin cancels the resulting output DC offset. |
| **CMRR (Common-Mode Rejection Ratio)** | How well the op-amp amplifies the *difference* $(V_+ - V_-)$ while rejecting noise common to both pins: $\text{CMRR} = \lvert A_d / A_{cm}\rvert$ (usually in $\text{dB} = 20\log_{10}\lvert A_d/A_{cm}\rvert$). |
| **Slew Rate ($SR$)** | Speed limit on how fast $V_o$ can change: $SR = \left.\dfrac{dV_o}{dt}\right|_{\max}$ in $\text{V}/\mu\text{s}$. Exceeding it turns a sine wave into a triangle wave. |
| **Practical Integrator** | Ideal integrator ($R_1$ + feedback $C$) blows up on DC offset; putting a large $R_f$ in parallel with $C$ caps the DC gain at $-R_f/R_1$. |
| **Instrumentation Amplifier** | 3-op-amp differential amplifier with ultra-high input impedance, high CMRR, and single-resistor gain tuning (used for tiny sensor signals). |
| **Precision (Active) Rectifier** | Putting a diode inside an op-amp's feedback loop eliminates the diode's $0.7\ \text{V}$ threshold drop so even millivolt AC signals rectify cleanly. |

---

## 4. Active Filters *(Videos #12–15 — Pulled Early Before Mid-Sem)*

| Term / Symbol | Plain-English Meaning |
| :--- | :--- |
| **Active vs. Passive Filter** | **Passive:** only $R, L, C$ (no gain, signal weakens under load). **Active:** $R, C$ + op-amp (no bulky inductors, can add gain, buffers the load). |
| **Transfer Function $H(s)$ or $H(j\omega)$** | Ratio of output to input in the frequency domain: $V_{\text{out}}/V_{\text{in}}$. Its **poles** (roots of denominator) govern cutoff and peaking; **zeros** (roots of numerator) govern notches. |
| **Cut-off / Corner Frequency ($f_c$ or $f_{-3\text{dB}}$)** | Frequency where output voltage drops to $1/\sqrt{2} \approx 0.707$ of its passband value (half power = **$-3\ \text{dB}$**). |
| **Passband / Stopband** | Frequencies the filter lets through cleanly (**passband**) vs. frequencies it suppresses (**stopband**). |
| **Filter Order ($n$) & Roll-off** | Number of reactive components ($C$'s) setting the steepness of cutoff: each order adds **$-20\ \text{dB/decade}$** (1st-order $= -20$, 2nd-order $= -40\ \text{dB/dec}$). |
| **Decibel ($\text{dB}$) & Decade** | Voltage gain in $\text{dB} = 20\log_{10}(V_o/V_{\text{in}})$. A **decade** is a $10\times$ jump in frequency (e.g., $1\ \text{kHz} \to 10\ \text{kHz}$). |
| **Quality Factor ($Q$)** | Measures sharpness/peaking of a filter's response. For a 2nd-order filter: **$Q < 0.707$ = Bessel** (flat phase/delay), **$Q = 0.707$ = Butterworth** (maximally flat passband, $A_f = 1.586$), **$Q > 0.707$ = Chebyshev** (sharper cutoff with passband ripple). |
| **Sallen–Key Topology** | Standard single-op-amp 2nd-order active filter circuit using two $R$'s and two $C$'s. |
| **LPF / HPF / BPF / BSF (Notch)** | **Low-Pass** (keeps $f < f_c$), **High-Pass** (keeps $f > f_c$), **Band-Pass** (keeps $f_L < f < f_H$, center $f_c = \sqrt{f_L f_H}$, bandwidth $BW = f_H - f_L = f_c/Q$), **Band-Stop / Notch** (kills a narrow band around $f_c$). |
| **Wide vs. Narrow BPF** | **Wide-band** ($Q < 10$): built by cascading an HPF ($f_L$) and LPF ($f_H$). **Narrow-band** ($Q \ge 10$): single op-amp multiple-feedback circuit. |

---

## 5. Oscillators, 555 Timer, PLL & Regulators *(Videos #16–22 — End-Sem)*

| Term / Symbol | Plain-English Meaning |
| :--- | :--- |
| **Barkhausen Criterion** | Condition for sustained sine-wave oscillation with zero input: loop gain magnitude $\lvert A\beta \rvert = 1$ and total loop phase shift $= 0^\circ$ (or $360^\circ$). |
| **Positive Feedback** | Feeding output back to the **non-inverting (`+`)** input. Used intentionally in oscillators and Schmitt triggers (unlike linear amplifiers). |
| **Comparator & Schmitt Trigger** | **Comparator:** open-loop op-amp comparing $V_{\text{in}}$ to a threshold, outputting $+V_{\text{sat}}$ or $-V_{\text{sat}}$. **Schmitt Trigger:** comparator with positive feedback creating two thresholds (**UTP** & **LTP**); the gap between them is **hysteresis** (prevents noise chatter). |
| **Multivibrator (Monostable vs. Astable)** | **Monostable ("one-shot"):** one stable state; one trigger pulse produces one fixed-width output pulse. **Astable ("free-running"):** no stable state; continuously flips high/low to generate a square-wave clock. |
| **Duty Cycle ($D$)** | Fraction of one clock period the signal stays HIGH: $D = \dfrac{T_{\text{ON}}}{T_{\text{ON}} + T_{\text{OFF}}} \times 100\%$. |
| **555 Timer IC** | Classic 8-pin timing chip built from two comparators (at $\frac{1}{3}V_{CC}$ and $\frac{2}{3}V_{CC}$), an SR flip-flop, and a discharge transistor. |
| **PLL (Phase-Locked Loop)** | Feedback loop (**Phase Detector → LPF → VCO**) that locks a **Voltage-Controlled Oscillator (VCO)** onto the exact frequency and phase of an incoming signal. |
| **Voltage Regulator (78xx / 79xx)** | IC that holds output DC voltage rock-steady despite input ripple or load changes (**78xx** = positive $+xx\ \text{V}$, e.g. `7805` = $+5\ \text{V}$; **79xx** = negative). |

---

## 6. Special Diodes, FET/MOSFET & Power Devices *(Videos #23–29 — End-Sem)*

| Term / Symbol | Plain-English Meaning |
| :--- | :--- |
| **Forward vs. Reverse Bias** | **Forward:** anode higher than cathode $\to$ diode conducts once $V > V_\gamma$ ($\sim 0.7\ \text{V}$ for Si). **Reverse:** blocks current until breakdown. |
| **Depletion Region** | Insulating zone at a $p$–$n$ junction swept free of mobile carriers; widens under reverse bias (acting like a voltage-tunable capacitor). |
| **Schottky / Varactor / Tunnel Diode** | **Schottky:** metal–semiconductor junction, low drop ($\sim 0.2$–$0.3\ \text{V}$), ultra-fast switching. **Varactor:** reverse-biased diode used as a voltage-controlled capacitor. **Tunnel:** heavily doped junction showing **negative differential resistance** ($I$ drops as $V$ rises). |
| **BJT vs. FET / MOSFET** | **BJT** (Base/Collector/Emitter): **current-controlled** device. **FET / MOSFET** (Gate/Drain/Source): **voltage-controlled** device with near-zero gate current (very high input impedance). |
| **SCR (Thyristor)** | 4-layer ($pnpn$) unidirectional **latching** switch: a brief Gate pulse turns it ON, and it stays ON until anode current drops below **holding current ($I_H$)**. |
| **DIAC / TRIAC** | **DIAC:** bidirectional trigger diode (breaks over symmetrically in either polarity, no gate). **TRIAC:** bidirectional SCR (like two back-to-back SCRs) for controlling AC power in both half-cycles. |

## Related

- [[00 Analog Electronics|Analog Electronics (PH1112E)]]
- [[Circuit Elements and Sources]]
- [[PYQ - Mid-Sem 2025-26]]
