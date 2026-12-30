---
type: concept
course: PH1113E
semester: S2
tags:
  - nitc/sem2
  - course/ph1113e
  - topic/vector-calculus
  - topic/integral-theorems
status: active
---

# Vector Integral Calculus

> [!info] Griffiths Ch. 1.3 & Course Alignment
> Covers **Griffiths §1.3** (4th ed., pp. 24–38): line, surface, and volume integrals, the three Fundamental Theorems of vector calculus (Gradient, Divergence/Gauss, Curl/Stokes), and 3D integration by parts. Directly underpins **Gauss's Law**, **Ampère's Law**, and [[Problem Sheet 1 (2025)]] (Q1–Q3).

---

## 1. The Three Integrals of Electrodynamics

| Integral | Formula | Element | Physical Meaning |
| :--- | :--- | :--- | :--- |
| **Line (Path)** | $\int_{\mathbf{a}}^{\mathbf{b}} \mathbf{v}\cdot d\mathbf{l}$ | $d\mathbf{l} = dx\,\hat{\mathbf{x}} + dy\,\hat{\mathbf{y}} + dz\,\hat{\mathbf{z}}$ | Work done by a force $\mathbf{F}$ along path $\mathcal{P}$; closed loop written $\oint \mathbf{v}\cdot d\mathbf{l}$ (**circulation**) |
| **Surface (Flux)** | $\int_{\mathcal{S}} \mathbf{v}\cdot d\mathbf{a}$ | $d\mathbf{a} = da\,\hat{\mathbf{n}}$ (normal to patch) | Total flow (flux) of $\mathbf{v}$ crossing surface $\mathcal{S}$; closed surface written $\oint \mathbf{v}\cdot d\mathbf{a}$ |
| **Volume** | $\int_{\mathcal{V}} T\,d\tau$ | $d\tau = dx\,dy\,dz$ (Cartesian) | Total quantity (e.g. mass or charge) inside $\mathcal{V}$ |

### Crucial Conventions & Pitfalls

- **Keep $d\mathbf{l}$ positive; put direction in the limits:** Always write $d\mathbf{l} = dx\,\hat{\mathbf{x}} + dy\,\hat{\mathbf{y}} + dz\,\hat{\mathbf{z}}$ with $+$ signs. Moving backward (say from $x=1$ to $x=0$) is encoded by $\int_1^0 dx$, never by flipping the sign of $dx$.
- **Surface normal ambiguity:** Every surface has two opposite normals.
  - **Closed surface ("balloon"):** Convention fixes $d\mathbf{a}$ pointing **outward**.
  - **Open surface:** Must be specified, or locked to the boundary loop direction by the **right-hand rule** (Stokes' theorem).
- **Vector volume integrals:** Constant Cartesian unit vectors pull right outside the integral:
  $$\int_{\mathcal{V}} \mathbf{v}\,d\tau = \hat{\mathbf{x}}\int v_x\,d\tau + \hat{\mathbf{y}}\int v_y\,d\tau + \hat{\mathbf{z}}\int v_z\,d\tau$$
  *(Warning: curvilinear unit vectors $\hat{\mathbf{r}}, \hat{\boldsymbol{\theta}}, \hat{\boldsymbol{\phi}}, \hat{\mathbf{s}}$ change direction from point to point and can **never** be pulled outside an integral!)*

---

## 2. The Unifying Pattern of All Fundamental Theorems

Ordinary 1D calculus states:
$$\int_a^b \left(\frac{df}{dx}\right)dx = f(b) - f(a)$$
**Core rule:** *Integrating a derivative over a region equals evaluating the original function on the boundary of that region.* Each of the three vector derivatives obeys this exact template:

| Derivative | Region | Boundary | Theorem |
| :--- | :--- | :--- | :--- |
| **Gradient** $\nabla T$ | 1D path $\mathcal{P}$ | 2 endpoints $\mathbf{a}, \mathbf{b}$ | $\int_{\mathbf{a}}^{\mathbf{b}} (\nabla T)\cdot d\mathbf{l} = T(\mathbf{b}) - T(\mathbf{a})$ |
| **Divergence** $\nabla\cdot\mathbf{v}$ | 3D volume $\mathcal{V}$ | Closed surface $\mathcal{S}$ | $\int_{\mathcal{V}} (\nabla\cdot\mathbf{v})\,d\tau = \oint_{\mathcal{S}} \mathbf{v}\cdot d\mathbf{a}$ |
| **Curl** $\nabla\times\mathbf{v}$ | 2D open surface $\mathcal{S}$ | Closed rim $\mathcal{P}$ | $\int_{\mathcal{S}} (\nabla\times\mathbf{v})\cdot d\mathbf{a} = \oint_{\mathcal{P}} \mathbf{v}\cdot d\mathbf{l}$ |

---

## 3. Fundamental Theorem for Gradients

Since a tiny step $d\mathbf{l}$ changes a scalar field $T$ by $dT = (\nabla T)\cdot d\mathbf{l}$, summing steps from $\mathbf{a}$ to $\mathbf{b}$ gives:
$$\int_{\mathbf{a}}^{\mathbf{b}} (\nabla T)\cdot d\mathbf{l} = T(\mathbf{b}) - T(\mathbf{a})$$

<svg viewBox="0 0 680 220" width="680" height="220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side by side diagram showing path independence of gradient line integrals across scalar contour lines and zero circulation around a closed loop">
  <defs>
    <marker id="vic-s1-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
    <marker id="vic-s1-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
    </marker>
    <marker id="vic-s1-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="322" height="204" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="169" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Corollary 1: Path Independence</text>
  <path d="M 42 152 Q 110 120 140 185" fill="none" stroke="currentColor" stroke-opacity="0.28" stroke-width="1.2"/>
  <path d="M 75 74 Q 155 100 205 186" fill="none" stroke="currentColor" stroke-opacity="0.28" stroke-width="1.2"/>
  <path d="M 142 52 Q 210 92 268 175" fill="none" stroke="currentColor" stroke-opacity="0.28" stroke-width="1.2"/>
  <path d="M 216 48 Q 266 78 302 128" fill="none" stroke="currentColor" stroke-opacity="0.28" stroke-width="1.2"/>
  <text x="48" y="176" font-size="9.5" fill="currentColor" opacity="0.6">T=1</text>
  <text x="148" y="182" font-size="9.5" fill="currentColor" opacity="0.6">T=2</text>
  <text x="220" y="176" font-size="9.5" fill="currentColor" opacity="0.6">T=3</text>
  <text x="275" y="128" font-size="9.5" fill="currentColor" opacity="0.6">T=4</text>
  <path d="M 78 156 C 110 82, 186 64, 266 80" fill="none" stroke="#3b82f6" stroke-width="2.2" marker-end="url(#vic-s1-blue)"/>
  <path d="M 78 156 C 148 168, 224 146, 266 80" fill="none" stroke="#10b981" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#vic-s1-green)"/>
  <line x1="158" y1="88" x2="180" y2="70" stroke="#f59e0b" stroke-width="1.8" marker-end="url(#vic-s1-amber)"/>
  <text x="184" y="67" font-size="10.5" font-weight="700" fill="#f59e0b">∇T</text>
  <circle cx="78" cy="156" r="4.5" fill="currentColor"/>
  <circle cx="266" cy="80" r="4.5" fill="currentColor"/>
  <text x="64" y="160" font-size="12" font-weight="700" fill="currentColor">a</text>
  <text x="274" y="84" font-size="12" font-weight="700" fill="currentColor">b</text>
  <text x="122" y="82" font-size="10.5" font-weight="700" fill="#3b82f6">Path 1</text>
  <text x="196" y="154" font-size="10.5" font-weight="700" fill="#10b981">Path 2</text>
  <text x="169" y="200" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.85">Both paths yield the exact same jump T(b) − T(a)</text>
  <rect x="350" y="8" width="322" height="204" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="511" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Corollary 2: Closed Loop = 0</text>
  <path d="M 420 144 C 446 72, 542 62, 602 90" fill="none" stroke="#3b82f6" stroke-width="2.2" marker-end="url(#vic-s1-blue)"/>
  <path d="M 602 90 C 574 156, 488 166, 424 146" fill="none" stroke="#10b981" stroke-width="2.2" marker-end="url(#vic-s1-green)"/>
  <circle cx="420" cy="144" r="4.5" fill="currentColor"/>
  <circle cx="602" cy="90" r="4.5" fill="currentColor"/>
  <text x="406" y="148" font-size="12" font-weight="700" fill="currentColor">a</text>
  <text x="610" y="94" font-size="12" font-weight="700" fill="currentColor">b</text>
  <text x="506" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3b82f6">+[T(b) − T(a)]</text>
  <text x="526" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#10b981">+[T(a) − T(b)]</text>
  <text x="511" y="118" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">∮ ∇T · dl = 0</text>
  <text x="511" y="200" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.85">Return to start ⇒ net elevation change is zero</text>
</svg>

- **Intuition (Eiffel Tower):** Summing the vertical rise of every individual stair step (LHS) equals subtracting the altimeter reading at the bottom from the top (RHS).
- **Corollaries:**
  1. $\int_{\mathbf{a}}^{\mathbf{b}} (\nabla T)\cdot d\mathbf{l}$ is **independent of the path** from $\mathbf{a}$ to $\mathbf{b}$.
  2. $\oint (\nabla T)\cdot d\mathbf{l} = 0$ around **any closed loop**.

---

## 4. Fundamental Theorem for Divergences (Gauss's Theorem)

$$\int_{\mathcal{V}} (\nabla\cdot\mathbf{v})\,d\tau = \oint_{\mathcal{S}} \mathbf{v}\cdot d\mathbf{a}$$
where $\mathcal{S}$ is the closed surface enclosing volume $\mathcal{V}$, with $d\mathbf{a}$ pointing **outward**. (Also called **Gauss's theorem**, **Green's theorem**, or the **divergence theorem**.)

<svg viewBox="0 0 640 215" width="640" height="215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Divergence theorem showing interior sources and sinks inside volume V equaling total outward flux through closed surface S">
  <defs>
    <marker id="vic-s2-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444"/>
    </marker>
    <marker id="vic-s2-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
    <marker id="vic-s2-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
    </marker>
  </defs>
  <path d="M 96 105 C 96 42, 232 34, 272 86 C 304 128, 260 184, 178 182 C 118 180, 96 152, 96 105 Z" fill="#3b82f6" fill-opacity="0.08" stroke="#3b82f6" stroke-width="2"/>
  <text x="114" y="64" font-size="13" font-weight="700" fill="#3b82f6">S</text>
  <text x="184" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" opacity="0.75">Volume V</text>
  <circle cx="158" cy="108" r="5" fill="#ef4444"/>
  <line x1="158" y1="108" x2="158" y2="82" stroke="#ef4444" stroke-width="1.6" marker-end="url(#vic-s2-red)"/>
  <line x1="158" y1="108" x2="182" y2="96" stroke="#ef4444" stroke-width="1.6" marker-end="url(#vic-s2-red)"/>
  <line x1="158" y1="108" x2="178" y2="128" stroke="#ef4444" stroke-width="1.6" marker-end="url(#vic-s2-red)"/>
  <line x1="158" y1="108" x2="132" y2="118" stroke="#ef4444" stroke-width="1.6" marker-end="url(#vic-s2-red)"/>
  <text x="158" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#ef4444">faucet (∇·v &gt; 0)</text>
  <circle cx="232" cy="112" r="4.5" fill="#3b82f6"/>
  <line x1="252" y1="98" x2="238" y2="108" stroke="#3b82f6" stroke-width="1.4" marker-end="url(#vic-s2-blue)"/>
  <line x1="250" y1="128" x2="238" y2="117" stroke="#3b82f6" stroke-width="1.4" marker-end="url(#vic-s2-blue)"/>
  <text x="234" y="142" text-anchor="middle" font-size="9.5" fill="#3b82f6">sink</text>
  <line x1="274" y1="88" x2="318" y2="74" stroke="#10b981" stroke-width="2.2" marker-end="url(#vic-s2-green)"/>
  <text x="322" y="72" font-size="11.5" font-weight="700" fill="#10b981">da (outward)</text>
  <line x1="176" y1="50" x2="176" y2="18" stroke="#10b981" stroke-width="2" marker-end="url(#vic-s2-green)"/>
  <line x1="98" y1="124" x2="62" y2="132" stroke="#10b981" stroke-width="2" marker-end="url(#vic-s2-green)"/>
  <line x1="258" y1="158" x2="294" y2="178" stroke="#10b981" stroke-width="2" marker-end="url(#vic-s2-green)"/>
  <rect x="374" y="42" width="252" height="128" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="500" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Faucet–Pipe Conservation</text>
  <text x="500" y="96" text-anchor="middle" font-size="11.5" fill="#ef4444" font-weight="700">∫ (all faucets inside V)</text>
  <text x="500" y="118" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">=</text>
  <text x="500" y="140" text-anchor="middle" font-size="11.5" fill="#10b981" font-weight="700">∮ (net outflow through S)</text>
  <text x="500" y="160" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75">Incompressible fluid: what pours in must exit</text>
</svg>

### Worked Check — Griffiths Example 1.10 (Unit Cube $[0,1]^3$)
Verify the Divergence Theorem for $\mathbf{v} = y^2\hat{\mathbf{x}} + (2xy + z^2)\hat{\mathbf{y}} + 2yz\,\hat{\mathbf{z}}$ on the unit cube $0 \le x,y,z \le 1$.

- **LHS (Volume integral):** $\nabla\cdot\mathbf{v} = 0 + 2x + 2y = 2(x+y)$:
  $$\int_{\mathcal{V}} (\nabla\cdot\mathbf{v})\,d\tau = 2\int_0^1 dz\int_0^1 dy\int_0^1 (x+y)\,dx = 2(1)\int_0^1 \left(\tfrac{1}{2}+y\right)dy = 2$$
- **RHS (6 faces, outward normals):**
  - $x=1$ ($+\hat{\mathbf{x}}$): $+\frac{1}{3}$ ; $\;x=0$ ($-\hat{\mathbf{x}}$): $-\frac{1}{3}$
  - $y=1$ ($+\hat{\mathbf{y}}$): $\int_0^1\int_0^1(2x+z^2)\,dx\,dz = 1 + \frac{1}{3} = \frac{4}{3}$ ; $\;y=0$ ($-\hat{\mathbf{y}}$): $-\frac{1}{3}$
  - $z=1$ ($+\hat{\mathbf{z}}$): $\int_0^1\int_0^1 2y\,dx\,dy = 1$ ; $\;z=0$ ($-\hat{\mathbf{z}}$): $0$
  $$\oint_{\mathcal{S}} \mathbf{v}\cdot d\mathbf{a} = \frac{1}{3} - \frac{1}{3} + \frac{4}{3} - \frac{1}{3} + 1 + 0 = 2 \quad \checkmark$$

---

## 5. Fundamental Theorem for Curls (Stokes' Theorem)

$$\int_{\mathcal{S}} (\nabla\times\mathbf{v})\cdot d\mathbf{a} = \oint_{\mathcal{P}} \mathbf{v}\cdot d\mathbf{l}$$
where $\mathcal{S}$ is an **open** surface bounded by the closed perimeter loop $\mathcal{P}$.

<svg viewBox="0 0 680 230" width="680" height="230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side by side diagram of Stokes theorem showing interior swirl cancellation on the left and soap film surface independence with right hand rule on the right">
  <defs>
    <marker id="vic-s3-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
    <marker id="vic-s3-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
    <marker id="vic-s3-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="322" height="214" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="169" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">1. Interior Swirls Cancel Out</text>
  <rect x="79" y="54" width="180" height="120" rx="4" fill="#3b82f6" fill-opacity="0.07" stroke="#3b82f6" stroke-width="2.4"/>
  <line x1="169" y1="54" x2="169" y2="174" stroke="currentColor" stroke-opacity="0.3" stroke-width="1" stroke-dasharray="4 3"/>
  <line x1="79" y1="114" x2="259" y2="114" stroke="currentColor" stroke-opacity="0.3" stroke-width="1" stroke-dasharray="4 3"/>
  <path d="M 106 84 A 16 16 0 1 0 124 68" fill="none" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#vic-s3-amber)"/>
  <path d="M 196 84 A 16 16 0 1 0 214 68" fill="none" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#vic-s3-amber)"/>
  <path d="M 106 144 A 16 16 0 1 0 124 128" fill="none" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#vic-s3-amber)"/>
  <path d="M 196 144 A 16 16 0 1 0 214 128" fill="none" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#vic-s3-amber)"/>
  <line x1="138" y1="174" x2="196" y2="174" stroke="#3b82f6" stroke-width="2.6" marker-end="url(#vic-s3-blue)"/>
  <line x1="259" y1="136" x2="259" y2="92" stroke="#3b82f6" stroke-width="2.6" marker-end="url(#vic-s3-blue)"/>
  <line x1="200" y1="54" x2="142" y2="54" stroke="#3b82f6" stroke-width="2.6" marker-end="url(#vic-s3-blue)"/>
  <line x1="79" y1="92" x2="79" y2="136" stroke="#3b82f6" stroke-width="2.6" marker-end="url(#vic-s3-blue)"/>
  <text x="272" y="118" font-size="11.5" font-weight="700" fill="#3b82f6">dl</text>
  <text x="169" y="196" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.85">Adjacent shared edges oppose ⇒ only rim P survives</text>
  <rect x="350" y="8" width="322" height="214" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="511" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">2. Right-Hand Rule &amp; Soap Film</text>
  <path d="M 418 148 C 432 52, 590 52, 604 148" fill="#10b981" fill-opacity="0.1" stroke="#10b981" stroke-width="2"/>
  <ellipse cx="511" cy="148" rx="93" ry="26" fill="#3b82f6" fill-opacity="0.08" stroke="#3b82f6" stroke-width="2.2"/>
  <path d="M 484 173 L 538 173" fill="none" stroke="#3b82f6" stroke-width="2.4" marker-end="url(#vic-s3-blue)"/>
  <text x="511" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">Rim P (curl fingers along dl)</text>
  <line x1="511" y1="86" x2="511" y2="46" stroke="#10b981" stroke-width="2.4" marker-end="url(#vic-s3-green)"/>
  <text x="520" y="56" font-size="11.5" font-weight="700" fill="#10b981">da (thumb)</text>
  <text x="576" y="88" font-size="11" font-weight="700" fill="#10b981">S<tspan dy="3" font-size="8.5">1</tspan><tspan dy="-3"/></text>
  <text x="454" y="152" font-size="11" font-weight="700" fill="#3b82f6">S<tspan dy="3" font-size="8.5">2</tspan><tspan dy="-3"> (flat)</tspan></text>
  <text x="511" y="208" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.85">Any surface spanning P gives the same curl flux</text>
</svg>

- **Right-Hand Rule Orientation:** Curl your right-hand fingers along $d\mathbf{l}$ around $\mathcal{P}$; your thumb sets the positive direction of $d\mathbf{a}$.
- **Corollaries:**
  1. $\int_{\mathcal{S}} (\nabla\times\mathbf{v})\cdot d\mathbf{a}$ depends **only on the boundary loop $\mathcal{P}$**, not on which surface $\mathcal{S}$ spans it (like a blown-out soap film on a wire loop).
  2. $\oint (\nabla\times\mathbf{v})\cdot d\mathbf{a} = 0$ over **any closed surface** (the boundary loop shrinks to a single point, so $\oint_{\mathcal{P}} \mathbf{v}\cdot d\mathbf{l} = 0$).

### Worked Check — Griffiths Example 1.11 (Unit Square in $yz$-Plane)
Verify Stokes' Theorem for $\mathbf{v} = (2xz + 3y^2)\hat{\mathbf{y}} + 4yz^2\,\hat{\mathbf{z}}$ on the square $x=0,\; 0\le y,z \le 1$.

- **LHS (Curl flux):** $\nabla\times\mathbf{v} = (4z^2 - 2x)\hat{\mathbf{x}} + 2z\,\hat{\mathbf{z}}$. Taking $d\mathbf{a} = dy\,dz\,\hat{\mathbf{x}}$ (right-hand rule $\Rightarrow$ CCW in $yz$-plane) at $x=0$:
  $$\int_{\mathcal{S}} (\nabla\times\mathbf{v})\cdot d\mathbf{a} = \int_0^1\int_0^1 4z^2\,dy\,dz = \frac{4}{3}$$
- **RHS (4 boundary segments, $d\mathbf{l} = dx\,\hat{\mathbf{x}} + dy\,\hat{\mathbf{y}} + dz\,\hat{\mathbf{z}}$):**
  - (i) $z=0,\; y: 0\to 1$: $\int_0^1 3y^2\,dy = 1$
  - (ii) $y=1,\; z: 0\to 1$: $\int_0^1 4z^2\,dz = \frac{4}{3}$
  - (iii) $z=1,\; y: 1\to 0$: $\int_1^0 3y^2\,dy = -1$
  - (iv) $y=0,\; z: 1\to 0$: $\int_1^0 0\,dz = 0$
  $$\oint_{\mathcal{P}} \mathbf{v}\cdot d\mathbf{l} = 1 + \frac{4}{3} - 1 + 0 = \frac{4}{3} \quad \checkmark$$

---

## 6. Vector Integration by Parts

In 1D, integrating $\frac{d}{dx}(fg)$ shifts a derivative from one factor to the other at the cost of a minus sign and a boundary term:
$$\int_a^b f\left(\frac{dg}{dx}\right)dx = -\int_a^b g\left(\frac{df}{dx}\right)dx + fg\Big|_a^b$$

Applying the exact same trick to vector product rules + the Divergence or Stokes Theorem gives the three 3D workhorses (used constantly in electrostatic energy and multipole derivations, where boundary terms at $\infty$ often vanish):

1. **Scalar $\times$ Divergence** (from $\nabla\cdot(f\mathbf{A}) = f(\nabla\cdot\mathbf{A}) + \mathbf{A}\cdot(\nabla f)$):
   $$\int_{\mathcal{V}} f(\nabla\cdot\mathbf{A})\,d\tau = -\int_{\mathcal{V}} \mathbf{A}\cdot(\nabla f)\,d\tau + \oint_{\mathcal{S}} f\mathbf{A}\cdot d\mathbf{a}$$
2. **Scalar $\times$ Curl** (from $\nabla\times(f\mathbf{A}) = f(\nabla\times\mathbf{A}) - \mathbf{A}\times(\nabla f)$):
   $$\int_{\mathcal{S}} f(\nabla\times\mathbf{A})\cdot d\mathbf{a} = \int_{\mathcal{S}} [\mathbf{A}\times(\nabla f)]\cdot d\mathbf{a} + \oint_{\mathcal{P}} f\mathbf{A}\cdot d\mathbf{l}$$
3. **Vector $\cdot$ Curl** (from $\nabla\cdot(\mathbf{A}\times\mathbf{B}) = \mathbf{B}\cdot(\nabla\times\mathbf{A}) - \mathbf{A}\cdot(\nabla\times\mathbf{B})$):
   $$\int_{\mathcal{V}} \mathbf{B}\cdot(\nabla\times\mathbf{A})\,d\tau = \int_{\mathcal{V}} \mathbf{A}\cdot(\nabla\times\mathbf{B})\,d\tau + \oint_{\mathcal{S}} (\mathbf{A}\times\mathbf{B})\cdot d\mathbf{a}$$

---

> [!tip] Continue Reading (Griffiths Ch. 1 — Part 2 of 4)
> [[Vector Algebra and Differential Calculus|← 1. Vector Algebra & Differential Calculus]] · **Next Note →** [[Curvilinear Coordinates|3. Curvilinear Coordinates →]]

## Related

- [[00 Electromagnetics]]
- [[Vector Algebra and Differential Calculus]]
- [[Curvilinear Coordinates]]
- [[Dirac Delta Function and Vector Field Theory]]
- [[Problem Sheet 1 (2025)]]
