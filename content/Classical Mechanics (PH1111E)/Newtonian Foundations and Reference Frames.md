---
type: concept
course: PH1111E
semester: S2
tags:
  - nitc/sem2
  - course/ph1111e
  - topic/newtonian-mechanics
  - topic/reference-frames
  - topic/course-overview
status: active
---

# Newtonian Foundations and Reference Frames

> [!info] Lecture Alignment
> Captures **Lecture 1** (course introduction & foundations): the 4-module PH1111E roadmap, historical roots of Newtonian mechanics, inertial vs. non-inertial frames (with quantitative Earth estimates), the energy vs. force shift, and the relativistic limits of Newtonian mechanics.

---

## 1. Course Roadmap (35-Lecture Plan)

The official PH1111E syllabus lists 39 lecture hours, organized in class into **35 lectures** across four connected pillars. Classical mechanics does **not** overturn Newton's laws in their valid regime — it reformulates them into scalar, coordinate-free tools that scale to complex constrained systems, many-body vibrations, and modern physics:

| Pillar | Core Mathematical Tool | Key Physical Payoff & Downstream Link |
| :--- | :--- | :--- |
| **1. Lagrangian Mechanics** | Scalar $L = T - V$, generalized coordinates $q_i$, Hamilton's principle $\delta S = 0$ | Eliminates unknown constraint forces; solves central-force (Kepler) and scattering (Rutherford) problems cleanly |
| **2. Hamiltonian Mechanics & Symmetries** | Phase space $(q_i, p_i)$, Hamilton's equations, Noether's theorem, Liouville's theorem, canonical transformations, Poisson brackets | Connects symmetries directly to conservation laws; Poisson brackets $\to$ quantum commutators; Liouville's theorem $\to$ statistical mechanics |
| **3. Coupled Oscillations & Normal Modes** | Coupled equations of motion, normal coordinates & eigenfrequencies, damping & resonance | Scales from 1 pendulum to $N$ coupled oscillators, RLC networks, bridges, and crystal lattice vibrations |
| **4. Special Theory of Relativity** | Spacetime $(x, ct)$, Lorentz factor $\gamma$, 4-vectors & tensors, $E = \gamma m c^2$ | Removes the low-speed ($v \ll c$) limit; explains length contraction, time dilation, GPS drift, accelerators, and PET scans |

> [!tip] Recommended Reference (Mentioned in Class)
> **Arnold Sommerfeld**, *Lectures on Theoretical Physics, Vol. 1: Mechanics* (used in class for the formal statement of Newton's laws), alongside the *Feynman Lectures on Physics*.

---

## 2. Historical Roots & Newton's Laws

Newton's *Principia* (1687) unified earlier discoveries much like Maxwell later unified Gauss's, Faraday's, and Ampère's laws into Maxwell's equations:

- **Oxford Calculators (14th century):** Early mathematical analysis of uniform acceleration (Mean Speed Theorem), later extended into quantitative kinematics by **Galileo** (1638).
- **Law of Inertia:** Recognized before Newton by **Galileo** and **Descartes**, then codified as Newton's First Law.
- **Planetary Motion & Calculus:** **Kepler's** empirical laws of planetary orbits motivated Newton's dynamics ($\vec{F} = d\vec{p}/dt$). Newton's fluxion (dot) notation — $\dot{x} = dx/dt$, $\ddot{x} = d^2x/dt^2$ — remains standard in classical mechanics today (rather than Leibniz's $d/dt$ everywhere).

### Newton's Three Laws (Sommerfeld Statement)

1. **First Law (Inertia):** Every material body remains in its state of rest or of uniform rectilinear motion unless compelled by forces acting on it to change that state. *(Intuition via Feynman's father: a rolling ball does not stop "on its own" — it stops only because friction acts on it.)*
2. **Second Law (Dynamics):** The change in motion (momentum $\vec{p} = m\vec{v}$) is proportional to the applied force and takes place along the straight line in which the force acts:
   $$\vec{F} = \frac{d\vec{p}}{dt}$$
3. **Third Law (Action–Reaction):** Action always equals reaction; mutual forces between two bodies are equal in magnitude and opposite in direction.

---

## 3. Inertial vs. Non-Inertial Reference Frames

An **inertial frame** is a reference frame in which Newton's laws hold without introducing fictitious (pseudo) forces. In an accelerating frame (e.g., a suddenly braking bus), objects appear to accelerate without a physical interaction, requiring fictitious forces to rescue $\vec{F} = m\vec{a}$.

### Is Earth an Inertial Frame?

Strictly speaking, **no** — Earth undergoes multiple centripetal accelerations ($a = v^2/r$), each introducing tiny fictitious accelerations:

| Motion of Earth | Centripetal Acceleration ($a = v^2/r$) | Scale Relative to $g$ |
| :--- | :--- | :--- |
| **Spin about its own axis** (equator) | $\omega^2 R_E \approx 3.4 \times 10^{-2}\text{ m/s}^2$ | $\approx g / 300$ *(exact: $g/289$)* |
| **Orbit around the Sun** | $v_{\text{orb}}^2 / R_{\text{AU}} \approx 5.9 \times 10^{-3}\text{ m/s}^2$ | $\sim 10^{-4}\,g$ *(exact: $6 \times 10^{-4}\,g$)* |
| **Sun's orbit around Milky Way** | $v_{\text{gal}}^2 / R_{\text{gal}} \approx 2 \times 10^{-10}\text{ m/s}^2$ | $\sim 10^{-11}\,g$ |

- **Practical criterion (Einstein):** We may treat the Earth / solar-system frame as inertial to a high degree of approximation whenever these small accelerations are negligible compared to the scale of the experiment. For high-precision or long-range terrestrial problems (e.g., Foucault pendulum, weather systems, long-range ballistics), Earth's rotation ($g/300$) must be explicitly accounted for via Coriolis and centrifugal terms.

---

## 4. Force Method vs. Energy Method (Constraint Forces)

For a bead sliding frictionlessly on an arbitrary curved wire, Newton's law demands tracking the **normal force** $\vec{N}$, whose direction and magnitude change at every point along the curve.

Because $\vec{N}$ is always perpendicular to the instantaneous displacement $d\vec{r}$ along a fixed wire, it does **zero work** ($\vec{N} \cdot d\vec{r} = 0$). Switching from force vectors to scalar mechanical energy $E = T + V$ bypasses $\vec{N}$ completely:

<svg viewBox="0 0 680 220" width="680" height="220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side by side comparison of a bead on a curved wire using vector force decomposition versus scalar energy conservation">
  <defs>
    <marker id="nf-w-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="nf-w-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444"/>
    </marker>
    <marker id="nf-w-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
    <marker id="nf-w-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="322" height="204" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="169" y="29" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Newtonian Force Method</text>
  <path d="M 48 64 C 102 64, 134 156, 206 156 C 254 156, 272 118, 298 112" fill="none" stroke="currentColor" stroke-width="2.4" opacity="0.75"/>
  <circle cx="136" cy="118" r="7" fill="#3b82f6"/>
  <line x1="136" y1="118" x2="178" y2="86" stroke="#ef4444" stroke-width="2.2" marker-end="url(#nf-w-red)"/>
  <text x="184" y="86" font-size="12" font-weight="700" fill="#ef4444">N</text>
  <text x="197" y="86" font-size="10" fill="#ef4444">(changes along wire)</text>
  <line x1="136" y1="118" x2="136" y2="172" stroke="#3b82f6" stroke-width="2.2" marker-end="url(#nf-w-blue)"/>
  <text x="144" y="168" font-size="11.5" font-weight="700" fill="#3b82f6">mg</text>
  <line x1="136" y1="118" x2="164" y2="154" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4 2" marker-end="url(#nf-w-green)"/>
  <text x="168" y="156" font-size="10.5" font-weight="700" fill="#10b981">dr</text>
  <path d="M 146 110 L 154 119 L 145 127" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.7"/>
  <text x="169" y="196" text-anchor="middle" font-size="10.8" fill="currentColor" opacity="0.85">Must resolve varying N and mg at every point</text>
  <rect x="350" y="8" width="322" height="204" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="511" y="29" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Scalar Energy Method (N · dr = 0)</text>
  <path d="M 390 64 C 444 64, 476 156, 548 156 C 596 156, 614 118, 640 112" fill="none" stroke="currentColor" stroke-width="2.4" opacity="0.75"/>
  <circle cx="394" cy="64" r="6.5" fill="#10b981"/>
  <text x="406" y="59" font-size="10.5" fill="currentColor">v<tspan dy="3" font-size="8.5">0</tspan><tspan dy="-3"> = 0</tspan></text>
  <circle cx="548" cy="156" r="6.5" fill="#10b981"/>
  <text x="562" y="160" font-size="11" font-weight="700" fill="#10b981">v = √(2gh)</text>
  <line x1="394" y1="64" x2="462" y2="64" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
  <line x1="452" y1="156" x2="548" y2="156" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
  <line x1="456" y1="68" x2="456" y2="152" stroke="#f59e0b" stroke-width="1.8" marker-start="url(#nf-w-arr)" marker-end="url(#nf-w-arr)"/>
  <text x="444" y="114" text-anchor="end" font-size="12" font-weight="700" fill="#f59e0b">h</text>
  <rect x="374" y="170" width="274" height="28" rx="6" fill="#10b981" fill-opacity="0.1" stroke="#10b981" stroke-width="1.1"/>
  <text x="511" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">0 + mgh = ½mv² + 0   (zero constraint forces)</text>
</svg>

- To get the full time evolution (not just speed $v$), we generalize this scalar idea into the **Lagrangian** $L = T - V$ and **Hamilton's principle** $\delta \int L\,dt = 0$ — the mechanical counterpart to **Fermat's principle** of extremal travel time in optics (see [[Introduction to Lagrangian Mechanics]]).

---

## 5. Symmetries and Conservation Laws (Preview of Noether's Theorem)

In introductory mechanics, conservation of linear momentum, angular momentum, and energy are derived separately from Newton's laws. In analytical mechanics, **Noether's theorem** explains *why* they exist: every continuous symmetry that leaves the physical setup unchanged produces a conserved quantity.

| Symmetry (Invariance Under) | Conserved Quantity |
| :--- | :--- |
| **Spatial translation** (shift in position) | Linear momentum $\vec{p}$ |
| **Spatial rotation** (change in orientation) | Angular momentum $\vec{L}$ |
| **Time translation** (shift in time) | Total energy $E$ |

---

## 6. Domain of Validity: When Does Newtonian Mechanics Break Down?

Newtonian mechanics assumes **absolute space**, **absolute time**, and **low speeds** ($v \ll c$). As speed approaches $c$, relativistic effects scale with the Lorentz factor:
$$\gamma = \frac{1}{\sqrt{1 - v^2/c^2}}, \qquad \gamma - 1 \approx \frac{1}{2}\frac{v^2}{c^2} \quad (v \ll c)$$

| Regime / System | Typical Speed $v$ | Deviation $\gamma - 1$ | Practical Impact |
| :--- | :--- | :--- | :--- |
| **Everyday car** | $30\text{ m/s}$ | $\approx 5 \times 10^{-15}$ | Newtonian mechanics is accurate to $\sim 14$ decimal places |
| **GPS satellites** | $\approx 3.9\text{ km/s}$ | $\approx 8.4 \times 10^{-11}$ | Uncorrected relativistic clock drift causes **$\sim 11\text{ km/day}$** position error |
| **Particle accelerator ($e^-$)** | $0.99c$ – $0.999c$ | $6.09$ – $21.37$ | Newtonian formulas fail completely; full SR ($E = \gamma mc^2$, 4-vectors) is mandatory |

> [!warning] Rigor Catch — GPS 11 km/day Drift Is Combined SR + GR
> Class cited the $11\text{ km/day}$ GPS error while motivating Special Relativity. For exam/conceptual precision: **Special Relativity** alone (satellite motion at $3.9\text{ km/s}$) slows satellite clocks by $\sim 7\ \mu\text{s/day}$ ($\approx 2.1\text{ km/day}$), while **General Relativity** (weaker gravitational potential at $20{,}200\text{ km}$ altitude) speeds them up by $\sim 45\ \mu\text{s/day}$ ($\approx 13.5\text{ km/day}$). The **net** $+38\ \mu\text{s/day}$ drift is what produces the $\sim 11\text{ km/day}$ positioning error.

- Other real-world relativistic applications noted in class: **particle accelerators**, **medical PET scans** (positron–electron annihilation, $E = mc^2$), and **nuclear energy**.

---

## Related

- [[00 Classical Mechanics|Classical Mechanics]]
- [[Conservation Theorems and Systems of Particles]]
- [[Introduction to Lagrangian Mechanics]]
- [[PYQ - Mid-Sem 2025-26|Mid-Sem 2025-26 PYQ]]
- [[PYQ - End-Sem 2025-26|End-Sem 2025-26 PYQ]]
