---
type: concept
course: PH1111E
semester: S2
tags:
  - nitc/sem2
  - course/ph1111e
  - topic/lagrangian-mechanics
  - topic/calculus-of-variations
status: active
---

# Introduction to Lagrangian Mechanics

> [!info] Playlist & Exam Alignment
> Maps directly to Videos **1–3** and **13–14** of the [PH1111E YouTube Playlist](https://www.youtube.com/playlist?list=PLV1HaiUjHoqk) ([[Semester 2 YouTube Playlists]]) and covers **Mid-Sem Q1–Q4** and **End-Sem Q1–Q2**.

---

## 1. Why Leave Newton? (Vectors vs. Scalars & Constraints)

Newton's second law ($\vec{F} = m\vec{a}$) is a **vector** equation that requires every force acting on a system — including **constraint forces** (normal forces, string tensions, hinge reactions) that we usually do not care about. As soon as a particle is restricted to a curved track, a moving pivot, or a linked pendulum, Newtonian mechanics forces you to decompose vectors along awkward axes and solve for unknown constraint forces just to eliminate them later.

Lagrangian mechanics replaces force vectors with two **scalar** energies — kinetic energy $T$ and potential energy $V$ — combined into a single scalar function, the **Lagrangian**:
$$L(q, \dot{q}, t) = T - V$$

<svg viewBox="0 0 680 230" width="680" height="230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side by side comparison of Newtonian vector forces and Lagrangian scalar generalized coordinate for a simple pendulum">
  <defs>
    <marker id="lm-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="lm-s1-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444"/>
    </marker>
    <marker id="lm-s1-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
    <marker id="lm-s1-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="322" height="214" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="169" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Newtonian Approach (Vectors)</text>
  <line x1="120" y1="50" x2="218" y2="50" stroke="currentColor" stroke-width="2"/>
  <circle cx="169" cy="50" r="3.5" fill="currentColor"/>
  <line x1="169" y1="50" x2="169" y2="165" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" opacity="0.5"/>
  <line x1="169" y1="50" x2="225" y2="132" stroke="currentColor" stroke-width="1.8"/>
  <circle cx="225" cy="132" r="7" fill="#3b82f6"/>
  <line x1="225" y1="132" x2="195" y2="88" stroke="#ef4444" stroke-width="2.2" marker-end="url(#lm-s1-red)"/>
  <text x="208" y="86" font-size="12" font-weight="700" fill="#ef4444">T</text>
  <text x="220" y="86" font-size="10" fill="#ef4444">(unknown)</text>
  <line x1="225" y1="132" x2="225" y2="188" stroke="#3b82f6" stroke-width="2.2" marker-end="url(#lm-s1-blue)"/>
  <text x="233" y="182" font-size="12" font-weight="700" fill="#3b82f6">mg</text>
  <line x1="225" y1="132" x2="183" y2="160" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 2" marker-end="url(#lm-s1-amber)"/>
  <text x="112" y="168" font-size="10.5" fill="#f59e0b">mg sin θ</text>
  <line x1="225" y1="132" x2="255" y2="176" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 2" marker-end="url(#lm-s1-amber)"/>
  <text x="258" y="168" font-size="10.5" fill="#f59e0b">mg cos θ</text>
  <text x="169" y="208" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.85">Must track 2 axes + unknown constraint T</text>
  <rect x="350" y="8" width="322" height="214" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="511" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Lagrangian Approach (Scalars)</text>
  <line x1="462" y1="50" x2="560" y2="50" stroke="currentColor" stroke-width="2"/>
  <circle cx="511" cy="50" r="3.5" fill="currentColor"/>
  <line x1="511" y1="50" x2="511" y2="165" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" opacity="0.5"/>
  <line x1="511" y1="50" x2="567" y2="132" stroke="#10b981" stroke-width="2"/>
  <path d="M 511 94 A 44 44 0 0 0 536 86" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <text x="524" y="108" font-size="12" font-weight="700" fill="#10b981">θ</text>
  <text x="548" y="86" font-size="11" fill="currentColor">l</text>
  <circle cx="567" cy="132" r="7" fill="#10b981"/>
  <text x="580" y="136" font-size="12" font-weight="700" fill="currentColor">m</text>
  <rect x="372" y="150" width="278" height="42" rx="6" fill="#10b981" fill-opacity="0.1" stroke="#10b981" stroke-width="1.2"/>
  <text x="511" y="167" text-anchor="middle" font-size="11.5" fill="currentColor">T = ½ m l² θ̇² ,   V = −m g l cos θ</text>
  <text x="511" y="184" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10b981">L = T − V   (1 coordinate θ, zero tensions)</text>
  <text x="511" y="208" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.85">Constraint baked into θ; pure scalar algebra</text>
</svg>

### Core Vocabulary (Goldstein Ch. 1)

- **Holonomic constraint:** A geometric restriction expressible as an algebraic equation linking coordinates and (possibly) time: $f(\vec{r}_1, \vec{r}_2, \dots, \vec{r}_N, t) = 0$ (e.g., pendulum rod $x^2 + y^2 - l^2 = 0$).
- **Scleronomic vs. Rheonomic:** A constraint is **scleronomic** if time $t$ does *not* appear explicitly (fixed wire/incline), and **rheonomic** if $t$ *does* appear explicitly (moving support, expanding hoop).
- **Degrees of Freedom (DOF):** The minimum number of independent coordinates needed to specify the configuration of $N$ particles subject to $k$ independent holonomic constraints:
  $$s = 3N - k$$
- **Generalized Coordinates ($q_1, q_2, \dots, q_s$):** Any $s$ independent variables (angles, arc lengths, distances, etc.) that uniquely locate the system while automatically satisfying all $k$ constraints.

---

## 2. Function vs. Functional — What Is a Functional?

Before deriving the equations of motion, we need the mathematical object at the heart of variational mechanics: a **functional**.

- A **function** $f(x)$ takes a **number** (a point $x \in \mathbb{R}$) and outputs a **number** $f(x) \in \mathbb{R}$.
- A **functional** $S[q(t)]$ takes an **entire function (a whole path/curve)** $q(t)$ between two fixed endpoints and outputs a **single number** $S \in \mathbb{R}$.

<svg viewBox="0 0 680 225" width="680" height="225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side by side diagram contrasting a function mapping a number to a number versus a functional mapping an entire path to a single number">
  <defs>
    <marker id="lm-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="lm-s2-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
    <marker id="lm-s2-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
    </marker>
    <marker id="lm-s2-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="262" height="209" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="139" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Function: f(x)</text>
  <text x="139" y="48" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.75">Number  →  Number</text>
  <circle cx="62" cy="115" r="24" fill="#3b82f6" fill-opacity="0.14" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="62" y="119" text-anchor="middle" font-size="13" font-weight="700" fill="#3b82f6">x</text>
  <text x="62" y="156" text-anchor="middle" font-size="10.5" fill="currentColor">single point</text>
  <line x1="92" y1="115" x2="178" y2="115" stroke="currentColor" stroke-width="1.8" marker-end="url(#lm-s2-arr)"/>
  <text x="135" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">f</text>
  <circle cx="212" cy="115" r="24" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.6"/>
  <text x="212" y="119" text-anchor="middle" font-size="12" font-weight="700" fill="#10b981">f(x)</text>
  <text x="212" y="156" text-anchor="middle" font-size="10.5" fill="currentColor">scalar output</text>
  <text x="139" y="196" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.8">Example: f(x) = x² − 4x</text>
  <rect x="288" y="8" width="384" height="209" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="480" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Functional: S[q(t)]</text>
  <text x="480" y="48" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.75">Entire Path q(t)  →  Single Number</text>
  <line x1="316" y1="168" x2="486" y2="168" stroke="currentColor" stroke-width="1.2" marker-end="url(#lm-s2-arr)"/>
  <line x1="316" y1="168" x2="316" y2="66" stroke="currentColor" stroke-width="1.2" marker-end="url(#lm-s2-arr)"/>
  <text x="490" y="172" font-size="11" fill="currentColor">t</text>
  <text x="311" y="62" font-size="11" fill="currentColor">q</text>
  <path d="M 336 146 Q 402 68 466 96" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="5 3"/>
  <path d="M 336 146 Q 402 108 466 96" fill="none" stroke="#10b981" stroke-width="2.4"/>
  <path d="M 336 146 Q 408 164 466 96" fill="none" stroke="#3b82f6" stroke-width="1.8" stroke-dasharray="5 3"/>
  <circle cx="336" cy="146" r="4" fill="currentColor"/>
  <circle cx="466" cy="96" r="4" fill="currentColor"/>
  <text x="328" y="160" font-size="10" fill="currentColor">A</text>
  <text x="470" y="92" font-size="10" fill="currentColor">B</text>
  <text x="392" y="83" font-size="10" font-weight="700" fill="#f59e0b">q<tspan dy="3" font-size="8.5">1</tspan><tspan dy="-3">(t)</tspan></text>
  <text x="398" y="114" font-size="10" font-weight="700" fill="#10b981">q*(t)</text>
  <text x="410" y="153" font-size="10" font-weight="700" fill="#3b82f6">q<tspan dy="3" font-size="8.5">2</tspan><tspan dy="-3">(t)</tspan></text>
  <line x1="598" y1="74" x2="598" y2="174" stroke="currentColor" stroke-width="1.6"/>
  <text x="598" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">ℝ (Action S)</text>
  <circle cx="598" cy="90" r="4.5" fill="#f59e0b"/>
  <text x="610" y="94" font-size="10.5" font-weight="700" fill="#f59e0b">S[q<tspan dy="3" font-size="8.5">1</tspan><tspan dy="-3">]</tspan></text>
  <circle cx="598" cy="126" r="4.5" fill="#3b82f6"/>
  <text x="610" y="130" font-size="10.5" font-weight="700" fill="#3b82f6">S[q<tspan dy="3" font-size="8.5">2</tspan><tspan dy="-3">]</tspan></text>
  <circle cx="598" cy="158" r="5" fill="#10b981"/>
  <text x="610" y="162" font-size="10.5" font-weight="700" fill="#10b981">S[q*]</text>
  <path d="M 488 92 C 532 82, 558 84, 588 90" fill="none" stroke="#f59e0b" stroke-width="1.4" marker-end="url(#lm-s2-amber)"/>
  <path d="M 488 124 C 532 124, 558 124, 588 126" fill="none" stroke="#3b82f6" stroke-width="1.4" marker-end="url(#lm-s2-blue)"/>
  <path d="M 488 148 C 532 156, 558 158, 588 158" fill="none" stroke="#10b981" stroke-width="1.8" marker-end="url(#lm-s2-green)"/>
  <text x="480" y="202" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.85">Action functional: S[q] = ∫ L(q, q̇, t) dt</text>
</svg>

### Classic Functionals in Physics

| Functional | Formula | What it scores |
| :--- | :--- | :--- |
| **Arc Length** | $\ell[y] = \int_{x_1}^{x_2}\sqrt{1 + (y')^2}\,dx$ | Length of a curve between two points (geodesic) |
| **Travel Time (Fermat / Brachistochrone)** | $\tau[y] = \int_{A}^{B}\frac{ds}{v(y)}$ | Total time taken by light or a sliding bead |
| **Action (Hamilton)** | $S[q] = \int_{t_1}^{t_2} L(q, \dot{q}, t)\,dt$ | Integrated $T - V$ along a mechanical trajectory |

### What Is the Physical Significance of a Functional?

1. **Global, Coordinate-Free Formulation:** $S[q]$ is a single scalar number attached to a trajectory. Whether you describe a system in Cartesian, polar, spherical, or rotating coordinates, $S[q]$ has the **exact same value** — so the Euler–Lagrange equations keep the **exact same form** in every coordinate system.
2. **Symmetries Become Conservation Laws:** Because the entire dynamics is encoded in one scalar $L$, any symmetry that leaves $S[q]$ unchanged immediately yields a conserved quantity (**Noether's Theorem**): time translation $\to$ energy, space translation $\to$ linear momentum, rotation $\to$ angular momentum.
3. **Bridge to Modern Physics:** General Relativity (Einstein–Hilbert action), Electrodynamics, and Quantum Field Theory (Standard Model Lagrangian) are all built as **action functionals**, not $\vec{F}=m\vec{a}$.

---

## 3. What Is a Stationary Point? (Minimum vs. Stationary Action)

In ordinary calculus, $x^*$ is a **stationary point** of $f(x)$ when its first derivative vanishes:
$$f'(x^*) = 0 \quad \Longleftrightarrow \quad f(x^* + \varepsilon) - f(x^*) = O(\varepsilon^2)$$
To first order, nudging the input by a tiny $\varepsilon$ produces **zero change** in the output. A stationary point can be a **local minimum**, a **local maximum**, or a **saddle/inflection point**.

In the **calculus of variations**, we do the exact same thing — except we nudge an **entire path** $q^*(t)$ by adding a tiny smooth wiggle $\alpha\,\eta(t)$ that vanishes at the fixed endpoints ($\eta(t_1) = \eta(t_2) = 0$):
$$q_\alpha(t) = q^*(t) + \alpha\,\eta(t)$$

The path $q^*(t)$ is a **stationary path** of the action functional $S[q]$ if the first variation $\delta S$ vanishes for **every** valid wiggle $\eta(t)$:
$$\delta S = 0 \quad \Longleftrightarrow \quad \left.\frac{dS[q_\alpha]}{d\alpha}\right|_{\alpha=0} = 0$$

<svg viewBox="0 0 680 230" width="680" height="230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side by side diagram showing path variation q star plus alpha eta on the left and stationary action S of alpha with horizontal tangent at alpha equals zero on the right">
  <defs>
    <marker id="lm-s3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="lm-s3-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="322" height="214" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="169" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">1. Vary the Path (Fixed Endpoints)</text>
  <line x1="42" y1="184" x2="306" y2="184" stroke="currentColor" stroke-width="1.4" marker-end="url(#lm-s3-arr)"/>
  <line x1="42" y1="184" x2="42" y2="48" stroke="currentColor" stroke-width="1.4" marker-end="url(#lm-s3-arr)"/>
  <text x="311" y="188" font-size="11" fill="currentColor">t</text>
  <text x="34" y="45" font-size="11" fill="currentColor">q</text>
  <line x1="72" y1="184" x2="72" y2="148" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
  <line x1="274" y1="184" x2="274" y2="86" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
  <text x="72" y="198" text-anchor="middle" font-size="10.5" fill="currentColor">t<tspan dy="3" font-size="8.5">1</tspan><tspan dy="-3"/></text>
  <text x="274" y="198" text-anchor="middle" font-size="10.5" fill="currentColor">t<tspan dy="3" font-size="8.5">2</tspan><tspan dy="-3"/></text>
  <path d="M 72 148 Q 172 118 274 86" fill="none" stroke="#3b82f6" stroke-width="2.6"/>
  <path d="M 72 148 C 122 80, 212 58, 274 86" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6 3"/>
  <line x1="168" y1="117" x2="168" y2="80" stroke="#f59e0b" stroke-width="1.8" marker-end="url(#lm-s3-amber)"/>
  <text x="176" y="102" font-size="11" font-weight="700" fill="#f59e0b">α η(t)</text>
  <text x="218" y="128" font-size="11.5" font-weight="700" fill="#3b82f6">q*(t) (true)</text>
  <text x="112" y="72" font-size="11" font-weight="700" fill="#f59e0b">q<tspan dy="3" font-size="8.5">α</tspan><tspan dy="-3">(t) = q* + αη</tspan></text>
  <circle cx="72" cy="148" r="4.5" fill="currentColor"/>
  <circle cx="274" cy="86" r="4.5" fill="currentColor"/>
  <text x="72" y="166" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.8">η(t<tspan dy="2" font-size="8">1</tspan><tspan dy="-2">)=0</tspan></text>
  <text x="274" y="74" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.8">η(t<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">)=0</tspan></text>
  <rect x="350" y="8" width="322" height="214" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="511" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">2. Stationary Condition: dS/dα = 0</text>
  <line x1="384" y1="184" x2="648" y2="184" stroke="currentColor" stroke-width="1.4" marker-end="url(#lm-s3-arr)"/>
  <line x1="511" y1="194" x2="511" y2="52" stroke="currentColor" stroke-width="1.4" marker-end="url(#lm-s3-arr)"/>
  <text x="652" y="188" font-size="11" fill="currentColor">α</text>
  <text x="520" y="56" font-size="11" fill="currentColor">S(α)</text>
  <path d="M 402 74 Q 511 214 620 74" fill="none" stroke="#3b82f6" stroke-width="2.4"/>
  <line x1="454" y1="144" x2="568" y2="144" stroke="#10b981" stroke-width="2" stroke-dasharray="5 3"/>
  <circle cx="511" cy="144" r="5" fill="#10b981"/>
  <text x="511" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">α = 0:  dS/dα = 0</text>
  <text x="511" y="206" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.85">Flat tangent ⇒ first-order change δS = 0</text>
</svg>

> [!important] "Least Action" Is a Slight Misnomer — It Is **Stationary Action**
> Historically called the *Principle of Least Action*, Hamilton's principle actually only requires $\delta S = 0$ (stationary), **not** necessarily a global minimum.
> - Over short time intervals, $S$ is usually a local **minimum**.
> - Over long time intervals (e.g., a harmonic oscillator past half a period, or light reflecting off an elliptical mirror), the true physical path can be a **saddle point** of $S$.
> - **Hamilton's Principle:** *Of all possible paths between $(q_1, t_1)$ and $(q_2, t_2)$, the physical trajectory is one for which the action $S = \int_{t_1}^{t_2} L\,dt$ is stationary ($\delta S = 0$).*

---

## 4. Deriving the Euler–Lagrange Equation (From $\delta S = 0$)

Start with the action evaluated along the varied family of paths $q_\alpha(t) = q(t) + \alpha\,\eta(t)$, where $\dot{q}_\alpha(t) = \dot{q}(t) + \alpha\,\dot{\eta}(t)$ and $\eta(t_1) = \eta(t_2) = 0$:

$$S(\alpha) = \int_{t_1}^{t_2} L\big(q_\alpha(t),\, \dot{q}_\alpha(t),\, t\big)\,dt$$

1. **Differentiate with respect to $\alpha$ at $\alpha = 0$** (chain rule):
   $$\left.\frac{dS}{d\alpha}\right|_{\alpha=0} = \int_{t_1}^{t_2} \left( \frac{\partial L}{\partial q}\,\eta(t) + \frac{\partial L}{\partial \dot{q}}\,\dot{\eta}(t) \right) dt = 0$$

2. **Integrate the second term by parts** to shift the time derivative off $\dot{\eta}(t)$:
   $$\int_{t_1}^{t_2} \frac{\partial L}{\partial \dot{q}}\,\dot{\eta}(t)\,dt = \underbrace{\left[\frac{\partial L}{\partial \dot{q}}\,\eta(t)\right]_{t_1}^{t_2}}_{=\,0 \text{ since } \eta(t_1)=\eta(t_2)=0} - \int_{t_1}^{t_2} \frac{d}{dt}\!\left(\frac{\partial L}{\partial \dot{q}}\right)\eta(t)\,dt$$

3. **Combine and factor out $\eta(t)$:**
   $$\int_{t_1}^{t_2} \left[ \frac{\partial L}{\partial q} - \frac{d}{dt}\!\left(\frac{\partial L}{\partial \dot{q}}\right) \right] \eta(t)\,dt = 0$$

4. **Fundamental Lemma of the Calculus of Variations:** Since $\eta(t)$ is completely arbitrary inside $(t_1, t_2)$, the bracketed expression must vanish identically at every $t$. For $s$ independent generalized coordinates $q_1, \dots, q_s$, we get the **Euler–Lagrange Equations**:
   $$\frac{d}{dt}\!\left(\frac{\partial L}{\partial \dot{q}_j}\right) - \frac{\partial L}{\partial q_j} = 0 \qquad (j = 1, 2, \dots, s)$$

### Instant Sanity Check (1D Particle)
For $L = T - V = \frac{1}{2}m\dot{x}^2 - V(x)$:
$$\frac{\partial L}{\partial \dot{x}} = m\dot{x}, \qquad \frac{\partial L}{\partial x} = -\frac{dV}{dx} \implies \frac{d}{dt}(m\dot{x}) - \left(-\frac{dV}{dx}\right) = 0 \implies m\ddot{x} = -\frac{dV}{dx} = F$$

### Parallel Route: D'Alembert's Principle (Mid-Sem Q4 & Video 13)
You do **not** have to assume Hamilton's principle to get Lagrange's equations. For any system with **ideal constraints** (constraint forces do zero virtual work: $\sum \vec{f}_i^{(c)}\cdot\delta\vec{r}_i = 0$), **D'Alembert's Principle** states:
$$\sum_{i=1}^{N} \big(\vec{F}_i^{(a)} - \dot{\vec{p}}_i\big)\cdot\delta\vec{r}_i = 0$$
Expanding $\delta\vec{r}_i = \sum_j \frac{\partial \vec{r}_i}{\partial q_j}\delta q_j$ directly produces the exact same Euler–Lagrange equations for conservative applied forces $\vec{F}_i^{(a)} = -\nabla_i V$.

---

## 5. Why Does Nature Make the Action Stationary? (And Why $T - V$?)

Students often ask: *"How does a ball know in advance which path makes $S$ stationary?"* The honest answer has **two layers**:

### Layer A — Classical Answer: Why $L = T - V$ (and not $T + V$)?
- Total energy $E = T + V$ is conserved, not extremized. If you tried $L = T + V$, Euler–Lagrange would give $m\ddot{x} = +\frac{dV}{dx}$, meaning particles would accelerate **uphill**!
- With $L = T - V$, kinetic and potential energy have opposite signs so that $\frac{d}{dt}\frac{\partial T}{\partial \dot{x}} = -\frac{\partial V}{\partial x}$ gives $m\ddot{x} = -\frac{dV}{dx}$.
- For a ball thrown straight up, a trajectory that climbs too high pays a steep $T$ penalty (high launch speed), while one that stays too low pays a $-V$ penalty (less negative $-mgy$). The true parabola is the exact trade-off where $\int(T-V)\,dt$ is stationary.

### Layer B — Quantum Answer (Feynman's Path Integral): The Real "Why"
Nature does **not** sniff out the best path ahead of time! According to Richard Feynman's path-integral formulation of quantum mechanics:

1. A particle actually takes **every possible path** from $A$ to $B$.
2. Every path contributes a complex probability amplitude (a rotating arrow, or **phasor**) of equal length, whose angle is set by the action in units of $\hbar$:
   $$\psi_{\text{path}} \propto e^{i\,S[q]/\hbar}$$
3. Because $\hbar \approx 1.055 \times 10^{-34}\text{ J}\cdot\text{s}$ is astronomically small for macroscopic objects, $S/\hbar$ is huge:
   - **Far from the stationary path** ($\delta S \neq 0$): neighboring paths have wildly different actions $S$, so their phase arrows spin in all directions and **destructively interfere** (cancel to zero).
   - **Right around the stationary path** ($\delta S = 0$): neighboring paths all have nearly the **exact same action $S^*$**, so their phase arrows line up in the same direction and **constructively interfere**!

<svg viewBox="0 0 680 245" width="680" height="245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side by side Feynman path integral phasor diagram showing constructive interference near the stationary path versus destructive cancellation far from the stationary path">
  <defs>
    <marker id="lm-s4-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
    </marker>
    <marker id="lm-s4-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444"/>
    </marker>
    <marker id="lm-s4-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="322" height="229" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="169" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#10b981">Near Stationary Path (δS = 0)</text>
  <path d="M 48 106 Q 169 54 290 106" fill="none" stroke="#10b981" stroke-width="1.2" opacity="0.5"/>
  <path d="M 48 106 Q 169 62 290 106" fill="none" stroke="#10b981" stroke-width="2.4"/>
  <path d="M 48 106 Q 169 70 290 106" fill="none" stroke="#10b981" stroke-width="1.2" opacity="0.5"/>
  <circle cx="48" cy="106" r="4" fill="currentColor"/>
  <circle cx="290" cy="106" r="4" fill="currentColor"/>
  <text x="38" y="110" font-size="11" fill="currentColor">A</text>
  <text x="298" y="110" font-size="11" fill="currentColor">B</text>
  <text x="169" y="100" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.85">Neighboring paths share S ≈ S* ⇒ same phase</text>
  <line x1="66" y1="168" x2="104" y2="156" stroke="#10b981" stroke-width="2" marker-end="url(#lm-s4-green)"/>
  <line x1="106" y1="156" x2="146" y2="149" stroke="#10b981" stroke-width="2" marker-end="url(#lm-s4-green)"/>
  <line x1="148" y1="149" x2="188" y2="146" stroke="#10b981" stroke-width="2" marker-end="url(#lm-s4-green)"/>
  <line x1="190" y1="146" x2="230" y2="149" stroke="#10b981" stroke-width="2" marker-end="url(#lm-s4-green)"/>
  <line x1="232" y1="149" x2="270" y2="158" stroke="#10b981" stroke-width="2" marker-end="url(#lm-s4-green)"/>
  <line x1="66" y1="176" x2="270" y2="166" stroke="#3b82f6" stroke-width="2.5" stroke-dasharray="5 3" marker-end="url(#lm-s4-blue)"/>
  <text x="169" y="198" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10b981">Constructive Interference (Large |Σ e<tspan dy="-4" font-size="8.5">iS/ℏ</tspan><tspan dy="4">|)</tspan></text>
  <text x="169" y="218" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.8">Classical path survives!</text>
  <rect x="350" y="8" width="322" height="229" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="511" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#ef4444">Far From Stationary Path (δS ≠ 0)</text>
  <path d="M 390 106 C 436 48, 566 112, 632 106" fill="none" stroke="#ef4444" stroke-width="1.3" opacity="0.6"/>
  <path d="M 390 106 C 452 56, 548 122, 632 106" fill="none" stroke="#ef4444" stroke-width="2"/>
  <path d="M 390 106 C 468 64, 530 130, 632 106" fill="none" stroke="#ef4444" stroke-width="1.3" opacity="0.6"/>
  <circle cx="390" cy="106" r="4" fill="currentColor"/>
  <circle cx="632" cy="106" r="4" fill="currentColor"/>
  <text x="380" y="110" font-size="11" fill="currentColor">A</text>
  <text x="640" y="110" font-size="11" fill="currentColor">B</text>
  <text x="511" y="100" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.85">S changes rapidly ⇒ phases spin wildly</text>
  <line x1="496" y1="176" x2="532" y2="176" stroke="#ef4444" stroke-width="2" marker-end="url(#lm-s4-red)"/>
  <line x1="534" y1="176" x2="546" y2="144" stroke="#ef4444" stroke-width="2" marker-end="url(#lm-s4-red)"/>
  <line x1="546" y1="142" x2="516" y2="124" stroke="#ef4444" stroke-width="2" marker-end="url(#lm-s4-red)"/>
  <line x1="514" y1="124" x2="484" y2="144" stroke="#ef4444" stroke-width="2" marker-end="url(#lm-s4-red)"/>
  <line x1="484" y1="146" x2="496" y2="174" stroke="#ef4444" stroke-width="2" marker-end="url(#lm-s4-red)"/>
  <text x="511" y="198" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ef4444">Destructive Interference (Σ e<tspan dy="-4" font-size="8.5">iS/ℏ</tspan><tspan dy="4"> ≈ 0)</tspan></text>
  <text x="511" y="218" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.8">Phasors curl into a loop and cancel out</text>
</svg>

This also explains **why only stationarity ($\delta S = 0$) matters**, not minimization: whether $S$ is a minimum, maximum, or saddle point, $\delta S = 0$ is the exact condition for neighboring quantum phases to agree!

---

## 6. The 5-Step Lagrangian Recipe (Exam Playbook)

1. **Count degrees of freedom** $s = 3N - k$ and write down the constraint equations.
2. **Choose $s$ generalized coordinates** $q_1, \dots, q_s$ that respect the geometry.
3. **Write Cartesian positions** $(x_i, y_i, z_i)$ in terms of $q_j$ (and $t$, if rheonomic), then differentiate with respect to $t$ to get $(\dot{x}_i, \dot{y}_i, \dot{z}_i)$.
4. **Construct $T$, $V$, and $L = T - V$:**
   $$T = \sum_i \frac{1}{2}m_i(\dot{x}_i^2 + \dot{y}_i^2 + \dot{z}_i^2), \qquad L = T - V$$
5. **Apply Euler–Lagrange** to each $q_j$:
   $$\frac{d}{dt}\!\left(\frac{\partial L}{\partial \dot{q}_j}\right) - \frac{\partial L}{\partial q_j} = 0$$
   - **Shortcut — Cyclic (Ignorable) Coordinate:** If $q_j$ does not appear explicitly in $L$ ($\frac{\partial L}{\partial q_j} = 0$), then its generalized momentum $p_j = \frac{\partial L}{\partial \dot{q}_j}$ is **conserved**!

---

## 7. Worked Problems Using the Lagrangian

### Problem 1: Block Sliding on a Smooth Fixed Incline *(Mid-Sem 2025–26 Q2)*

A particle of mass $m$ slides without friction down a fixed incline of angle $\alpha$. Find its acceleration along the incline.

<svg viewBox="0 0 380 180" width="380" height="180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Block of mass m sliding down a smooth fixed incline of angle alpha with generalized coordinate q measured along the slope">
  <defs>
    <marker id="lm-s5-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
  </defs>
  <polygon points="50,152 330,152 50,36" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.8"/>
  <path d="M 282 152 A 48 48 0 0 1 286 134" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <text x="266" y="146" font-size="12" font-weight="700" fill="currentColor">α</text>
  <g transform="translate(154,79) rotate(22.5)">
    <rect x="-18" y="-22" width="36" height="22" rx="2" fill="#3b82f6" fill-opacity="0.22" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="0" y="-7" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">m</text>
  </g>
  <line x1="68" y1="28" x2="156" y2="64" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#lm-s5-arr)"/>
  <text x="118" y="39" font-size="12" font-weight="700" fill="#3b82f6">q</text>
  <line x1="154" y1="79" x2="154" y2="152" stroke="#10b981" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="162" y="122" font-size="11.5" font-weight="700" fill="#10b981">h − q sin α</text>
  <text x="36" y="96" font-size="11" fill="currentColor">h</text>
  <text x="190" y="170" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.8">1 DOF: q measured down the slope from the apex</text>
</svg>

- **Generalized coordinate:** $q$ measured down the slope from the top (1 DOF; constraint is scleronomic).
- **Energies:** Speed along slope is $v = \dot{q}$, height is $y = h - q\sin\alpha$:
  $$T = \frac{1}{2}m\dot{q}^2, \qquad V = mg(h - q\sin\alpha)$$
- **Lagrangian:**
  $$L = T - V = \frac{1}{2}m\dot{q}^2 - mg(h - q\sin\alpha)$$
- **Euler–Lagrange equation:**
  $$\frac{\partial L}{\partial \dot{q}} = m\dot{q} \implies \frac{d}{dt}\!\left(\frac{\partial L}{\partial \dot{q}}\right) = m\ddot{q}, \qquad \frac{\partial L}{\partial q} = mg\sin\alpha$$
  $$m\ddot{q} - mg\sin\alpha = 0 \implies \boxed{\ddot{q} = g\sin\alpha}$$

---

### Problem 2: Atwood Machine *(Constraint Elimination Showcase — Videos 2 & 3)*

Two masses $m_1$ and $m_2$ hang over a massless, frictionless pulley connected by an inextensible string of length $l$. Find the acceleration $\ddot{x}$.

<svg viewBox="0 0 340 205" width="340" height="205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Atwood machine with masses m1 and m2 hanging over a pulley at depths x and l minus x">
  <defs>
    <marker id="lm-s6-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
  </defs>
  <line x1="120" y1="16" x2="220" y2="16" stroke="currentColor" stroke-width="2"/>
  <line x1="170" y1="16" x2="170" y2="48" stroke="currentColor" stroke-width="2"/>
  <circle cx="170" cy="48" r="24" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="2"/>
  <circle cx="170" cy="48" r="3" fill="currentColor"/>
  <line x1="146" y1="48" x2="146" y2="136" stroke="currentColor" stroke-width="1.8"/>
  <line x1="194" y1="48" x2="194" y2="110" stroke="currentColor" stroke-width="1.8"/>
  <rect x="130" y="136" width="32" height="30" rx="3" fill="#3b82f6" fill-opacity="0.2" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="146" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">m<tspan dy="3" font-size="9">1</tspan><tspan dy="-3"/></text>
  <rect x="178" y="110" width="32" height="30" rx="3" fill="#f59e0b" fill-opacity="0.2" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="194" y="129" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">m<tspan dy="3" font-size="9">2</tspan><tspan dy="-3"/></text>
  <line x1="112" y1="48" x2="112" y2="134" stroke="#3b82f6" stroke-width="1.5" marker-end="url(#lm-s6-arr)"/>
  <text x="100" y="96" font-size="12" font-weight="700" fill="#3b82f6">x</text>
  <line x1="228" y1="48" x2="228" y2="108" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4 2"/>
  <text x="236" y="84" font-size="11.5" font-weight="700" fill="#f59e0b">l − x</text>
  <line x1="88" y1="48" x2="275" y2="48" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" opacity="0.45"/>
  <text x="280" y="52" font-size="10" fill="currentColor" opacity="0.7">V = 0</text>
  <text x="170" y="192" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.8">Constraint x<tspan dy="2" font-size="8.5">1</tspan><tspan dy="-2"> + x</tspan><tspan dy="2" font-size="8.5">2</tspan><tspan dy="-2"> = l  ⇒  1 DOF (x)</tspan></text>
</svg>

- **Constraint & DOF:** $x_1 + x_2 = l$ (ignoring constant semicircle on pulley) $\implies x_1 = x,\; x_2 = l - x \implies \dot{x}_2 = -\dot{x}$.
- **Energies** (taking $V = 0$ at the pulley axle):
  $$T = \frac{1}{2}(m_1 + m_2)\dot{x}^2, \qquad V = -m_1 g x - m_2 g(l - x)$$
- **Lagrangian:**
  $$L = \frac{1}{2}(m_1 + m_2)\dot{x}^2 + (m_1 - m_2)gx + m_2 g l$$
- **Euler–Lagrange equation:**
  $$\frac{d}{dt}\!\big[(m_1 + m_2)\dot{x}\big] - (m_1 - m_2)g = 0 \implies \boxed{\ddot{x} = \frac{m_1 - m_2}{m_1 + m_2}\,g}$$
  Notice that the string tension **never appeared once**.

---

### Problem 3: Pendulum with a Horizontally Driven Support *(End-Sem 2025–26 Q2 & Video 14)*

A simple pendulum of mass $m$ and length $l$ hangs from a pivot that moves horizontally along a prescribed path $X(t)$. Derive its equation of motion.

<svg viewBox="0 0 380 195" width="380" height="195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Simple pendulum attached to a horizontally moving pivot at X of t with bob at angle theta from vertical">
  <defs>
    <marker id="lm-s7-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="lm-s7-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
  </defs>
  <line x1="40" y1="48" x2="340" y2="48" stroke="currentColor" stroke-width="2"/>
  <line x1="60" y1="48" x2="60" y2="172" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.45"/>
  <text x="54" y="38" font-size="10.5" fill="currentColor">O</text>
  <line x1="60" y1="30" x2="174" y2="30" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#lm-s7-amber)"/>
  <text x="116" y="23" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f59e0b">X(t)</text>
  <rect x="164" y="40" width="24" height="16" rx="3" fill="#f59e0b" fill-opacity="0.24" stroke="#f59e0b" stroke-width="1.6"/>
  <circle cx="176" cy="48" r="3" fill="currentColor"/>
  <line x1="176" y1="48" x2="176" y2="162" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" opacity="0.5"/>
  <line x1="176" y1="48" x2="238" y2="136" stroke="#3b82f6" stroke-width="2.2"/>
  <path d="M 176 94 A 46 46 0 0 0 202 86" fill="none" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="188" y="108" font-size="12" font-weight="700" fill="#3b82f6">θ</text>
  <text x="215" y="90" font-size="11.5" fill="currentColor">l</text>
  <circle cx="238" cy="136" r="7.5" fill="#3b82f6"/>
  <text x="252" y="140" font-size="12" font-weight="700" fill="currentColor">m</text>
  <text x="252" y="156" font-size="10.5" fill="currentColor" opacity="0.8">(X(t) + l sin θ, −l cos θ)</text>
  <text x="190" y="184" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.8">Holonomic &amp; rheonomic (explicitly time-dependent)</text>
</svg>

- **Constraint & DOF:** $(x - X(t))^2 + y^2 = l^2$ and $z = 0$ $\implies$ **holonomic, rheonomic** constraint, **1 DOF** ($\theta$).
- **Coordinates & velocities:**
  $$x = X(t) + l\sin\theta, \qquad y = -l\cos\theta$$
  $$\dot{x} = \dot{X} + l\dot{\theta}\cos\theta, \qquad \dot{y} = l\dot{\theta}\sin\theta$$
- **Kinetic & potential energy:**
  $$T = \frac{1}{2}m(\dot{x}^2 + \dot{y}^2) = \frac{1}{2}m\Big(\dot{X}^2 + 2l\dot{X}\dot{\theta}\cos\theta + l^2\dot{\theta}^2\Big), \qquad V = -mgl\cos\theta$$
- **Lagrangian:**
  $$L = \frac{1}{2}m\dot{X}^2 + ml\dot{X}\dot{\theta}\cos\theta + \frac{1}{2}ml^2\dot{\theta}^2 + mgl\cos\theta$$
- **Euler–Lagrange for $\theta$:**
  $$\frac{\partial L}{\partial \dot{\theta}} = ml^2\dot{\theta} + ml\dot{X}\cos\theta$$
  $$\frac{d}{dt}\!\left(\frac{\partial L}{\partial \dot{\theta}}\right) = ml^2\ddot{\theta} + ml\ddot{X}\cos\theta - ml\dot{X}\dot{\theta}\sin\theta$$
  $$\frac{\partial L}{\partial \theta} = -ml\dot{X}\dot{\theta}\sin\theta - mgl\sin\theta$$
  Notice the $-ml\dot{X}\dot{\theta}\sin\theta$ terms cancel identically! Dividing by $ml^2$:
  $$\boxed{\ddot{\theta} + \frac{g}{l}\sin\theta = -\frac{\ddot{X}(t)}{l}\cos\theta}$$
  The driving acceleration $\ddot{X}(t)$ shows up automatically as an effective horizontal gravity term!

---

### Problem 4: Planar Double Pendulum *(Mid-Sem 2025–26 Q3 & Video 3)*

Two point masses $m$ hang from two light inextensible rods of length $l$ in a vertical plane. Find the constraints, DOF, and Lagrangian $L(\theta_1, \theta_2, \dot{\theta}_1, \dot{\theta}_2)$.

<svg viewBox="0 0 360 220" width="360" height="220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Planar double pendulum with two equal masses m and two equal rods l at angles theta1 and theta2 from vertical">
  <line x1="120" y1="22" x2="240" y2="22" stroke="currentColor" stroke-width="2"/>
  <circle cx="180" cy="22" r="3.5" fill="currentColor"/>
  <line x1="180" y1="22" x2="180" y2="122" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" opacity="0.5"/>
  <line x1="180" y1="22" x2="226" y2="102" stroke="#3b82f6" stroke-width="2.2"/>
  <path d="M 180 62 A 40 40 0 0 0 200 57" fill="none" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="188" y="76" font-size="11.5" font-weight="700" fill="#3b82f6">θ<tspan dy="3" font-size="8.5">1</tspan><tspan dy="-3"/></text>
  <text x="212" y="60" font-size="11" fill="currentColor">l</text>
  <circle cx="226" cy="102" r="7" fill="#3b82f6"/>
  <text x="240" y="106" font-size="11.5" font-weight="700" fill="currentColor">m<tspan dy="3" font-size="8.5">1</tspan><tspan dy="-3"> = m</tspan></text>
  <line x1="226" y1="102" x2="226" y2="196" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" opacity="0.5"/>
  <line x1="226" y1="102" x2="288" y2="172" stroke="#10b981" stroke-width="2.2"/>
  <path d="M 226 140 A 38 38 0 0 0 251 131" fill="none" stroke="#10b981" stroke-width="1.6"/>
  <text x="236" y="154" font-size="11.5" font-weight="700" fill="#10b981">θ<tspan dy="3" font-size="8.5">2</tspan><tspan dy="-3"/></text>
  <text x="266" y="135" font-size="11" fill="currentColor">l</text>
  <circle cx="288" cy="172" r="7" fill="#10b981"/>
  <text x="301" y="176" font-size="11.5" font-weight="700" fill="currentColor">m<tspan dy="3" font-size="8.5">2</tspan><tspan dy="-3"> = m</tspan></text>
  <text x="180" y="210" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.8">N = 2 particles, k = 4 constraints ⇒ s = 6 − 4 = 2 DOF (θ<tspan dy="2" font-size="8.5">1</tspan><tspan dy="-2">, θ</tspan><tspan dy="2" font-size="8.5">2</tspan><tspan dy="-2">)</tspan></text>
</svg>

- **Constraints ($k = 4$, all holonomic & scleronomic):**
  $$z_1 = 0, \quad z_2 = 0, \quad x_1^2 + y_1^2 = l^2, \quad (x_2 - x_1)^2 + (y_2 - y_1)^2 = l^2$$
- **Degrees of freedom:** $s = 3N - k = 3(2) - 4 = 2$, generalized coordinates $(\theta_1, \theta_2)$.
- **Cartesian coordinates:**
  $$x_1 = l\sin\theta_1, \quad y_1 = -l\cos\theta_1$$
  $$x_2 = l(\sin\theta_1 + \sin\theta_2), \quad y_2 = -l(\cos\theta_1 + \cos\theta_2)$$
- **Velocities squared:**
  $$v_1^2 = l^2\dot{\theta}_1^2, \qquad v_2^2 = l^2\big(\dot{\theta}_1^2 + \dot{\theta}_2^2 + 2\dot{\theta}_1\dot{\theta}_2\cos(\theta_1 - \theta_2)\big)$$
- **Lagrangian ($T - V$):**
  $$L = ml^2\dot{\theta}_1^2 + \frac{1}{2}ml^2\dot{\theta}_2^2 + ml^2\dot{\theta}_1\dot{\theta}_2\cos(\theta_1 - \theta_2) + mgl(2\cos\theta_1 + \cos\theta_2)$$
- **Next step for equations of motion:** Apply $\frac{d}{dt}\frac{\partial L}{\partial \dot{\theta}_1} - \frac{\partial L}{\partial \theta_1} = 0$ and $\frac{d}{dt}\frac{\partial L}{\partial \dot{\theta}_2} - \frac{\partial L}{\partial \theta_2} = 0$ — yielding two coupled 2nd-order ODEs with zero rod tensions to solve for.

> [!tip] Extra PYQ Practice in This Vault
> Once comfortable with Problems 1–4, try **End-Sem Q1** (block $M$ + circular track + sliding mass $m$ — 2 DOF with cyclic coordinate $x$) and **End-Sem Q4** (non-standard Lagrangian $L = \frac{m^2\dot{x}^4}{12} + m\dot{x}^2V(x) - V^2(x)$) in [[PYQ - End-Sem 2025-26]].

---

## 8. Quick-Reference Comparison (Mid-Sem Q1)

| Feature | Newtonian Mechanics | Lagrangian Mechanics |
| :--- | :--- | :--- |
| **Core Quantity** | Force vectors $\vec{F}$ | Scalar energies $L = T - V$ |
| **Fundamental Principle** | $\vec{F} = m\vec{a}$ (local, differential) | $\delta S = \delta\!\int L\,dt = 0$ (global, variational) |
| **Constraint Forces** | Must be included explicitly and eliminated | Eliminated automatically by generalized coordinates |
| **Coordinate Dependence** | Form changes in polar/spherical/curvilinear coords | Identical Euler–Lagrange form in *any* coordinates |
| **Symmetries & Conservation** | Ad-hoc / case-by-case | Direct via cyclic coordinates & Noether's Theorem |
| **When Newton Wins** | Finding an unknown reaction force (normal/tension) directly, or non-conservative friction/drag | Best for constrained conservative/holonomic systems, coupled oscillators, and field theory |

---

> [!tip] Continue Reading (PH1111E Classical Mechanics)
> **Next Note →** [[Classical Mechanics (PH1111E)/PYQ - Mid-Sem 2025-26|PYQ — Mid-Sem 2025-26 →]]

## Related

- [[00 Classical Mechanics]]
- [[PYQ - Mid-Sem 2025-26]]
- [[PYQ - End-Sem 2025-26]]
- [[Semester 2 YouTube Playlists]]
