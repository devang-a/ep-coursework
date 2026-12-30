---
type: concept
course: PH1113E
semester: S2
tags:
  - nitc/sem2
  - course/ph1113e
  - topic/vector-calculus
  - topic/dirac-delta
  - topic/vector-fields
status: active
---

# Dirac Delta Function and Vector Field Theory

> [!info] Griffiths Ch. 1.5–1.6 & Electrodynamics Bridge
> Covers **Griffiths §1.5–1.6** (4th ed., pp. 45–58): the $\nabla\cdot(\hat{\mathbf{r}}/r^2)$ paradox, 1D and 3D Dirac delta functions, the Helmholtz Theorem, and scalar/vector potentials. This is the exact mathematical launchpad into **Chapter 2 (Electrostatics)** and **Maxwell's Equations**.

---

## 1. The $\nabla\cdot(\hat{\mathbf{r}}/r^2)$ Paradox (§1.5.1)

Consider the inverse-square radial field $\mathbf{v} = \frac{\hat{\mathbf{r}}}{r^2}$ (the exact shape of a point charge's electric field!). Computing its divergence with the spherical formula gives:
$$\nabla\cdot\mathbf{v} = \frac{1}{r^2}\frac{\partial}{\partial r}\!\left(r^2\cdot\frac{1}{r^2}\right) = \frac{1}{r^2}\frac{\partial}{\partial r}(1) = 0 \qquad (r \neq 0)$$
Yet computing the outward flux through a sphere of **any** radius $R$ centered at the origin gives:
$$\oint_{\mathcal{S}} \mathbf{v}\cdot d\mathbf{a} = \int_0^\pi\int_0^{2\pi} \frac{1}{R^2}\left(R^2\sin\theta\,d\theta\,d\phi\right) = 4\pi \neq 0$$

**Why the apparent contradiction with the Divergence Theorem?** Because $\mathbf{v} = \hat{\mathbf{r}}/r^2$ **blows up at $r = 0$**! The divergence vanishes everywhere *except* the origin, where it has an infinitely tall, infinitely narrow spike whose 3D integral equals $4\pi$ — just like the mass density of a point particle.

<svg viewBox="0 0 680 215" width="680" height="215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side by side diagram of the radial inverse square field with flux 4 pi through any sphere on the left and the 1D Dirac delta function as the limit of shrinking unit area rectangles on the right">
  <defs>
    <marker id="ddv-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="ddv-s1-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="322" height="199" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="169" y="29" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">1. Paradox: v = r-hat / r² at the Origin</text>
  <circle cx="169" cy="112" r="56" fill="#3b82f6" fill-opacity="0.07" stroke="#3b82f6" stroke-width="1.8" stroke-dasharray="5 3"/>
  <circle cx="169" cy="112" r="4.5" fill="#ef4444"/>
  <line x1="169" y1="102" x2="169" y2="48" stroke="#ef4444" stroke-width="1.8" marker-end="url(#ddv-s1-red)"/>
  <line x1="169" y1="122" x2="169" y2="176" stroke="#ef4444" stroke-width="1.8" marker-end="url(#ddv-s1-red)"/>
  <line x1="179" y1="112" x2="233" y2="112" stroke="#ef4444" stroke-width="1.8" marker-end="url(#ddv-s1-red)"/>
  <line x1="159" y1="112" x2="105" y2="112" stroke="#ef4444" stroke-width="1.8" marker-end="url(#ddv-s1-red)"/>
  <line x1="176" y1="105" x2="214" y2="67" stroke="#ef4444" stroke-width="1.6" marker-end="url(#ddv-s1-red)"/>
  <line x1="162" y1="105" x2="124" y2="67" stroke="#ef4444" stroke-width="1.6" marker-end="url(#ddv-s1-red)"/>
  <line x1="176" y1="119" x2="214" y2="157" stroke="#ef4444" stroke-width="1.6" marker-end="url(#ddv-s1-red)"/>
  <line x1="162" y1="119" x2="124" y2="157" stroke="#ef4444" stroke-width="1.6" marker-end="url(#ddv-s1-red)"/>
  <text x="234" y="72" font-size="10.5" font-weight="700" fill="#3b82f6">Sphere R</text>
  <text x="169" y="196" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.85">∇·v = 0 for r ≠ 0, yet ∮ v·da = 4π (all at r = 0!)</text>
  <rect x="350" y="8" width="322" height="199" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="511" y="29" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">2. 1D Dirac Delta: Limit of Unit-Area Spikes</text>
  <line x1="386" y1="168" x2="640" y2="168" stroke="currentColor" stroke-width="1.3" marker-end="url(#ddv-s1-arr)"/>
  <line x1="511" y1="176" x2="511" y2="48" stroke="currentColor" stroke-width="1.2" opacity="0.45"/>
  <text x="646" y="172" font-size="11" fill="currentColor">x</text>
  <rect x="466" y="138" width="90" height="30" fill="#3b82f6" fill-opacity="0.14" stroke="#3b82f6" stroke-width="1.4"/>
  <rect x="491" y="108" width="40" height="60" fill="#10b981" fill-opacity="0.18" stroke="#10b981" stroke-width="1.5"/>
  <rect x="504" y="62" width="14" height="106" fill="#ef4444" fill-opacity="0.22" stroke="#ef4444" stroke-width="1.8"/>
  <line x1="511" y1="168" x2="511" y2="46" stroke="#ef4444" stroke-width="2.4" marker-end="url(#ddv-s1-red)"/>
  <text x="524" y="58" font-size="11" font-weight="700" fill="#ef4444">δ(x)</text>
  <text x="562" y="148" font-size="9.5" fill="#3b82f6">width 1/n, height n</text>
  <text x="562" y="162" font-size="9.5" font-weight="700" fill="currentColor">Area = 1 always</text>
  <text x="511" y="196" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.85">∫ f(x) δ(x − a) dx = f(a)  (sifting property)</text>
</svg>

---

## 2. 1D & 3D Dirac Delta Functions (§1.5.2–1.5.3)

### One-Dimensional $\delta(x)$
Strictly a **distribution** (meaningful inside integrals):
$$\delta(x) = \begin{cases} 0, & x \neq 0 \\ \infty, & x = 0 \end{cases}, \qquad \int_{-\infty}^{\infty}\delta(x)\,dx = 1$$

- **Sifting property** (picks out the function's value at the spike):
  $$f(x)\delta(x - a) = f(a)\delta(x - a), \qquad \int_{x_1}^{x_2} f(x)\delta(x - a)\,dx = \begin{cases} f(a), & a \in (x_1, x_2) \\ 0, & a \notin [x_1, x_2] \end{cases}$$
- **Scaling & parity** ($k \neq 0$):
  $$\delta(kx) = \frac{1}{|k|}\delta(x), \qquad \delta(-x) = \delta(x)$$
- **Step function & derivative** (via integration by parts):
  $$\frac{d\theta(x)}{dx} = \delta(x), \qquad x\,\delta'(x) = -\delta(x)$$
  where $\theta(x) = 1$ for $x > 0$ and $0$ for $x \le 0$.
- **Quick check (Griffiths Example 1.14):** $\int_0^3 x^3\delta(x - 2)\,dx = 2^3 = 8$, whereas $\int_0^1 x^3\delta(x - 2)\,dx = 0$ (spike at $x=2$ lies outside $[0,1]$).

### Three-Dimensional $\delta^3(\mathbf{r})$ & The Three Electrostatics Powerhouses
$$\delta^3(\mathbf{r}) \equiv \delta(x)\delta(y)\delta(z), \qquad \int_{\text{all space}} f(\mathbf{r})\delta^3(\mathbf{r} - \mathbf{a})\,d\tau = f(\mathbf{a})$$

$$\boxed{\nabla\cdot\!\left(\frac{\hat{\mathbf{r}}}{r^2}\right) = 4\pi\delta^3(\mathbf{r})} \qquad \boxed{\nabla\cdot\!\left(\frac{\hat{\boldsymbol{\mathscr{r}}}}{\mathscr{r}^2}\right) = 4\pi\delta^3(\boldsymbol{\mathscr{r}})} \qquad \boxed{\nabla^2\!\left(\frac{1}{\mathscr{r}}\right) = -4\pi\delta^3(\boldsymbol{\mathscr{r}})}$$
*(Here $\boldsymbol{\mathscr{r}} = \mathbf{r} - \mathbf{r}'$ and $\nabla$ differentiates with respect to the field point $\mathbf{r}$.)*

> [!tip] Worked Check (Griffiths Example 1.16)
> Evaluate $J = \int_{\mathcal{V}} (r^2 + 2)\,\nabla\cdot(\hat{\mathbf{r}}/r^2)\,d\tau$ over a sphere of radius $R$ centered at the origin:
> - **Delta shortcut:** $J = \int_{\mathcal{V}} (r^2 + 2)\,4\pi\delta^3(\mathbf{r})\,d\tau = 4\pi(0^2 + 2) = 8\pi$.
> - **Integration by parts check:** $-\int_{\mathcal{V}} \frac{\hat{\mathbf{r}}}{r^2}\cdot(2r\hat{\mathbf{r}})\,d\tau + \oint_{\mathcal{S}}(r^2+2)\frac{\hat{\mathbf{r}}}{r^2}\cdot d\mathbf{a} = -4\pi R^2 + 4\pi(R^2 + 2) = 8\pi \;\checkmark$

---

## 3. Theory of Vector Fields & Potentials (§1.6)

### The Helmholtz Theorem (§1.6.1)
- **Statement:** If a vector field $\mathbf{F}(\mathbf{r})$ goes to $\mathbf{0}$ sufficiently fast at infinity, then **$\mathbf{F}$ is uniquely determined by its divergence ($\nabla\cdot\mathbf{F} = D$) and its curl ($\nabla\times\mathbf{F} = \mathbf{C}$)**.
- **Why this explains Maxwell's Equations:** The entire theory of electrodynamics is just specifying the divergence and curl of $\mathbf{E}$ and $\mathbf{B}$ — by Helmholtz's theorem, once you know $\nabla\cdot\mathbf{E}$, $\nabla\times\mathbf{E}$, $\nabla\cdot\mathbf{B}$, and $\nabla\times\mathbf{B}$ (plus boundary conditions at $\infty$), the fields are completely fixed!
- **General Decomposition:** Any vector field splits into a curl-free (gradient) part plus a divergence-free (curl) part:
  $$\mathbf{F} = -\nabla V + \nabla\times\mathbf{A}$$

<svg viewBox="0 0 680 230" width="680" height="230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side by side summary of Theorem 1 curl-free irrotational fields giving scalar potential minus grad V and Theorem 2 divergence-free solenoidal fields giving vector potential curl A">
  <rect x="8" y="8" width="322" height="214" rx="10" fill="none" stroke="#3b82f6" stroke-opacity="0.45" stroke-width="1.5"/>
  <text x="169" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="#3b82f6">Theorem 1: Curl-Free (Irrotational)</text>
  <rect x="28" y="46" width="282" height="28" rx="6" fill="#3b82f6" fill-opacity="0.12" stroke="#3b82f6" stroke-width="1"/>
  <text x="169" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">∇ × F = 0 everywhere</text>
  <text x="169" y="88" text-anchor="middle" font-size="11" fill="currentColor">⇕</text>
  <text x="169" y="106" text-anchor="middle" font-size="11" fill="currentColor">∫ F · dl is path-independent (fixed a, b)</text>
  <text x="169" y="124" text-anchor="middle" font-size="11" fill="currentColor">⇕</text>
  <text x="169" y="142" text-anchor="middle" font-size="11" fill="currentColor">∮ F · dl = 0 for every closed loop</text>
  <text x="169" y="160" text-anchor="middle" font-size="11" fill="currentColor">⇕</text>
  <rect x="28" y="168" width="282" height="28" rx="6" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.2"/>
  <text x="169" y="186" text-anchor="middle" font-size="12" font-weight="700" fill="#10b981">F = −∇V   (Scalar Potential)</text>
  <text x="169" y="212" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">Gauge freedom: V → V + C   (Electrostatics: E = −∇V)</text>
  <rect x="350" y="8" width="322" height="214" rx="10" fill="none" stroke="#f59e0b" stroke-opacity="0.45" stroke-width="1.5"/>
  <text x="511" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="#f59e0b">Theorem 2: Divergence-Free (Solenoidal)</text>
  <rect x="370" y="46" width="282" height="28" rx="6" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1"/>
  <text x="511" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">∇ · F = 0 everywhere</text>
  <text x="511" y="88" text-anchor="middle" font-size="11" fill="currentColor">⇕</text>
  <text x="511" y="106" text-anchor="middle" font-size="11" fill="currentColor">∫ F · da is surface-independent (fixed rim)</text>
  <text x="511" y="124" text-anchor="middle" font-size="11" fill="currentColor">⇕</text>
  <text x="511" y="142" text-anchor="middle" font-size="11" fill="currentColor">∮ F · da = 0 for every closed surface</text>
  <text x="511" y="160" text-anchor="middle" font-size="11" fill="currentColor">⇕</text>
  <rect x="370" y="168" width="282" height="28" rx="6" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.2"/>
  <text x="511" y="186" text-anchor="middle" font-size="12" font-weight="700" fill="#10b981">F = ∇ × A   (Vector Potential)</text>
  <text x="511" y="212" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">Gauge freedom: A → A + ∇λ   (Magnetostatics: B = ∇×A)</text>
</svg>

---

> [!tip] Continue Reading (Griffiths Ch. 1 — Part 4 of 4 · Complete!)
> [[Curvilinear Coordinates|← 3. Curvilinear Coordinates]] · **Next Up →** [[Problem Sheet 1 (2025)|Try Problem Sheet 1 (2025) →]] · [[00 Electromagnetics|Electromagnetics Index]]

## Related

- [[00 Electromagnetics]]
- [[Vector Algebra and Differential Calculus]]
- [[Vector Integral Calculus]]
- [[Curvilinear Coordinates]]
