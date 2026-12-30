---
type: exam-paper
course: PH1112E
semester: S2
tags:
  - nitc/sem2
  - course/ph1112e
  - pyq
  - midsem
status: complete
---

# PH1112E Analog Electronics — Mid-Sem Examination (Winter 2025–26)

**Department of Physics, NIT Calicut** · **Paper Code:** `NITC/PHY/BM/20-02-2026` · **Course:** `PH1112E / PH2003D` · **Date:** Friday, 20 February 2026 · **Time:** 10:30 AM – 12:30 PM (2 Hours) · **Max Marks:** 30  
**Instructions:** Question nos. 2, 3, & 4 have alternative questions — attempt any one, not both. · **Source PDF:** [Midsem_2025-26.pdf](file:///Users/devangagarwal/Downloads/Important%20Documents/NITC%20EP/EP%20COURSEWORK%20REFERENCES/01%20Courses/Analog%20Electronics%20(PH1112E)/Midsem_2025-26.pdf)

---

## Multiple Choice Questions *(5 × 1 = 5 Marks)*

### Q1
- **(a)** A circuit contains a resistor, a capacitor, and semiconductor diodes. The circuit will be known as:  
  `(i)` linear circuit &nbsp; `(ii)` non-linear circuit &nbsp; `(iii)` bilateral circuit &nbsp; `(iv)` reversible circuit **[1]**
- **(b)** Application of Norton's theorem to a circuit yields:  
  `(i)` Equivalent current source and resistance in series &nbsp; `(ii)` Equivalent voltage source and resistance in series &nbsp; `(iii)` Equivalent current source and resistance in parallel &nbsp; `(iv)` Equivalent voltage source and resistance in parallel **[1]**
- **(c)** The voltage applied between the two input terminals of the op-amp to balance the output voltage is known as:  
  `(i)` Removing voltage &nbsp; `(ii)` output offset voltage &nbsp; `(iii)` input drift voltage &nbsp; `(iv)` input offset voltage **[1]**
- **(d)** The following circuit represents:  
  `(i)` unity gain buffer &nbsp; `(ii)` differentiator &nbsp; `(iii)` precision rectifier &nbsp; `(iv)` adder **[1]**

<svg viewBox="0 0 280 100" width="280" height="100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Op-amp with Vin at non-inverting input, diode at output, feedback from diode cathode to inverting input">
  <polygon points="85,22 85,78 140,50" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <text x="91" y="42" font-size="13" fill="currentColor" font-weight="700">−</text>
  <text x="91" y="66" font-size="13" fill="currentColor" font-weight="700">+</text>
  <line x1="35" y1="62" x2="85" y2="62" stroke="currentColor" stroke-width="1.5"/>
  <text x="10" y="66" font-size="12" fill="currentColor" font-weight="600">V<tspan dy="3" font-size="9">in</tspan></text>
  <line x1="140" y1="50" x2="170" y2="50" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="170,40 170,60 190,50" fill="none" stroke="#ef4444" stroke-width="1.7"/>
  <line x1="190" y1="40" x2="190" y2="60" stroke="#ef4444" stroke-width="1.7"/>
  <line x1="190" y1="50" x2="238" y2="50" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="240" cy="50" r="2.5" fill="currentColor"/>
  <text x="247" y="54" font-size="12" fill="currentColor" font-weight="600">V<tspan dy="3" font-size="9">o</tspan></text>
  <polyline points="212,50 212,12 62,12 62,38 85,38" fill="none" stroke="#3b82f6" stroke-width="1.5"/>
  <circle cx="212" cy="50" r="2.8" fill="#3b82f6"/>
</svg>

- **(e)** If the quality factor ($Q$) value is more than $0.707$, then the filter type is:  
  `(i)` Chebyshev &nbsp; `(ii)` Butterworth &nbsp; `(iii)` Bessel &nbsp; `(iv)` none of these **[1]**

---

## Long Type Questions

### Q2 *(5 Marks)*
Design a 2nd-order Butterworth-type high-pass filter with a cut-off frequency of $8\text{ kHz}$. **[5]**

**OR**

Design a wide-band pass filter with quality factor ($Q$) of $0.101$ and centre frequency ($f_c$) of $100\text{ kHz}$. **[5]**

---

### Q3 *(5 + 5 = 10 Marks)*
- **(a)** Determine the Thevenin equivalent circuit shown in **Figure 1**, looking from the open section.
  - *Figure 1:* Left branch has a $4\text{ V}$ independent DC source (`+` top, `-` bottom) connected via a top $2\text{ k}\Omega$ resistor to a central node. A dependent current source pointing upward from the bottom rail into the central node has value $\frac{v_x}{4000}$. A $3\text{ k}\Omega$ resistor runs from the central node to the top-right open terminal (`+`); the open-circuit voltage across the right terminals (`+` top, `-` bottom) is labeled $v_x$.
- **(b)** For the linear network shown in **Figure 2**, the $I$–$V$ characteristic is also given. Determine the value of Norton equivalent current and resistance of the linear network.
  - *Figure 2:* A `Linear Network` box feeds a `Load` resistor with current $I$ entering the `+` top terminal of the load and voltage $V$ across it. The $I(\text{amp})$ vs. $V(\text{volt})$ plot is a straight line with positive slope crossing the $I$-axis at $-6\text{ A}$ and the $V$-axis at $+3\text{ V}$.

**OR**

- **(a)** Explain the superposition theorem. Find the current through the $10\ \Omega$ resistor in the circuit shown in **Figure 3** using superposition theorem.
  - *Figure 3:* Four vertical branches on a shared bottom rail: (1) $2\text{ V}$ source (`+` top) in series with $1\ \Omega$ resistor; (2) $10\ \Omega$ resistor connected directly to the top node of branch 1; a horizontal $5\ \Omega$ resistor bridges the top of the $10\ \Omega$ branch to the top of branch 3; (3) $15\ \Omega$ resistor; (4) upward $4\text{ A}$ current source in parallel with the $15\ \Omega$ resistor.
- **(b)** Find the maximum power that can be delivered to the resistance $R$ in the circuit given in **Figure 4**.
  - *Figure 4:* $9\text{ V}$ source (`+` top) $\to$ $150\ \Omega$ $\to$ middle node (with variable load resistor $R$ down to bottom rail) $\to$ $100\ \Omega$ $\to$ $3\text{ V}$ source (`+` top).

---

### Q4 *(6 + 4 = 10 Marks)*
- **(a)** In the circuit shown in **Figure 5**, if $V_a = 16\text{ V}$ and $V_b = 4\text{ V}$, determine the value of $V_o$ and $I_o$.
  - *Figure 5:* Op-amp with three parallel DC inputs feeding the inverting (`-`) node: $V_a$ via $16\text{ k}\Omega$, $2\text{ V}$ via $8\text{ k}\Omega$, and $5\text{ V}$ via $12\text{ k}\Omega$; feedback resistor $24\text{ k}\Omega$ from `-` to output; non-inverting (`+`) input tied to $V_b$; load resistor $12\text{ k}\Omega$ from output node ($V_o$) to ground; $I_o$ is the total current leaving the op-amp output terminal.
- **(b)** **Figure 6** shows a practical integrator and its input waveform ($V_{\text{in}}$). Find the output voltage waveform ($V_{\text{out}}$). Additionally, find the value of resistance that can be added in the non-inverting input terminal to minimise the output offset voltage due to input bias currents.
  - *Figure 6:* Practical integrator with $R_1 = 15\text{ k}\Omega$ at the inverting input, grounded non-inverting input, and $C = 20\text{ nF}$ in parallel with $R_f = 400\text{ k}\Omega$ in feedback. Input waveform $V_{\text{in}}(t)$: $+0.6\text{ V}$ for $0 \le t \le 1\text{ ms}$, $0\text{ V}$ for $1 < t < 4\text{ ms}$, $-0.6\text{ V}$ for $4 \le t \le 5\text{ ms}$, and $0\text{ V}$ for $t > 5\text{ ms}$.

**OR**

- **(a)** Design an instrumentation amplifier to have a gain of $100$. **[5]**
- **(b)** Explain the operation of a practical half-wave active rectifier with a proper circuit diagram. **[5]**

---

### Course Outcomes (Printed on Paper)
- **CO1:** Apply circuit theorems and solve physics problems in terms of equivalent circuits.
- **CO2:** Explore the fundamentals of operational amplifiers and design wave-shaping circuits, oscillators, mathematical operations, voltage regulators, current sources, and instrumentation amplifiers.
- **CO3:** Apply the fundamentals of the 555 timers and realize various timing and clock circuits.
- **CO4:** Realize various active filters through transfer function formalism and design band-pass, band-reject (Notch) filters.
- **CO5:** Employ the concepts of special purpose diodes and FET, MOSFET transistors in physical measurement systems.

> [!tip] Continue Reading (PH1112E Analog Electronics)
> **Next Up →** [[00 Analog Electronics|Back to Analog Electronics Index →]] · [[Semester 2 QP Audit & Practice Bank|QP Audit & Practice Bank]]

## Related

- [[00 Analog Electronics]]
- [[Semester 2 QP Audit & Practice Bank]]
