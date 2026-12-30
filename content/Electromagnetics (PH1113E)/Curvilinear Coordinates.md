---
type: concept
course: PH1113E
semester: S2
tags:
  - nitc/sem2
  - course/ph1113e
  - topic/vector-calculus
  - topic/curvilinear-coordinates
status: active
---

# Curvilinear Coordinates

> [!info] Griffiths Ch. 1.4 & Exam Alignment
> Covers **Griffiths §1.4** (4th ed., pp. 38–44): spherical $(r,\theta,\phi)$ and cylindrical $(s,\phi,z)$ coordinates, infinitesimal elements ($d\mathbf{l}, d\mathbf{a}, d\tau$), and all four vector derivative formulas ($\nabla T$, $\nabla\cdot\mathbf{v}$, $\nabla\times\mathbf{v}$, $\nabla^2 T$). Directly used in [[Problem Sheet 1 (2025)]] (Q1, Q2, Q4, Q5).

---

## 1. Geometry of Spherical & Cylindrical Coordinates

Electrodynamics problems almost always have spherical or cylindrical symmetry. Choosing the matching coordinates collapses 3D vector integrals into 1D scalar integrals.

<svg viewBox="0 0 680 250" width="680" height="250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side by side diagram of spherical coordinates r theta phi on the left and cylindrical coordinates s phi z on the right">
  <defs>
    <marker id="cc-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="cc-s1-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
    <marker id="cc-s1-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
    </marker>
    <marker id="cc-s1-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
    <marker id="cc-s1-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="322" height="234" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="169" y="29" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Spherical: (r, θ, φ)</text>
  <line x1="126" y1="168" x2="126" y2="46" stroke="currentColor" stroke-width="1.3" marker-end="url(#cc-s1-arr)"/>
  <line x1="126" y1="168" x2="292" y2="168" stroke="currentColor" stroke-width="1.3" marker-end="url(#cc-s1-arr)"/>
  <line x1="126" y1="168" x2="54" y2="216" stroke="currentColor" stroke-width="1.3" marker-end="url(#cc-s1-arr)"/>
  <text x="122" y="42" font-size="11" fill="currentColor">z</text>
  <text x="296" y="172" font-size="11" fill="currentColor">y</text>
  <text x="44" y="220" font-size="11" fill="currentColor">x</text>
  <line x1="126" y1="168" x2="226" y2="86" stroke="#3b82f6" stroke-width="2.2"/>
  <circle cx="226" cy="86" r="4.5" fill="#3b82f6"/>
  <line x1="226" y1="86" x2="226" y2="196" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="126" y1="168" x2="226" y2="196" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.3" stroke-dasharray="4 3"/>
  <path d="M 126 126 A 42 42 0 0 1 158 142" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <text x="142" y="122" font-size="11.5" font-weight="700" fill="#10b981">θ</text>
  <path d="M 96 188 A 40 24 0 0 0 162 178" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="120" y="202" font-size="11.5" font-weight="700" fill="#f59e0b">φ</text>
  <text x="172" y="118" font-size="12" font-weight="700" fill="#3b82f6">r</text>
  <text x="180" y="198" font-size="10" fill="currentColor" opacity="0.75">r sin θ</text>
  <line x1="226" y1="86" x2="256" y2="62" stroke="#3b82f6" stroke-width="2" marker-end="url(#cc-s1-blue)"/>
  <line x1="226" y1="86" x2="250" y2="112" stroke="#10b981" stroke-width="2" marker-end="url(#cc-s1-green)"/>
  <line x1="226" y1="86" x2="262" y2="90" stroke="#f59e0b" stroke-width="2" marker-end="url(#cc-s1-amber)"/>
  <text x="262" y="64" font-size="11" font-weight="700" fill="#3b82f6">r</text>
  <polyline points="262,53 265,50 268,53" fill="none" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="252" y="122" font-size="11" font-weight="700" fill="#10b981">θ</text>
  <polyline points="252,111 255,108 258,111" fill="none" stroke="#10b981" stroke-width="1.2"/>
  <text x="267" y="94" font-size="11" font-weight="700" fill="#f59e0b">φ</text>
  <polyline points="267,83 270,80 273,83" fill="none" stroke="#f59e0b" stroke-width="1.2"/>
  <text x="169" y="232" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.85">r ∈ [0, ∞),  θ ∈ [0, π],  φ ∈ [0, 2π)</text>
  <rect x="350" y="8" width="322" height="234" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="511" y="29" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Cylindrical: (s, φ, z)  [Griffiths uses s!]</text>
  <line x1="468" y1="168" x2="468" y2="46" stroke="currentColor" stroke-width="1.3" marker-end="url(#cc-s1-arr)"/>
  <line x1="468" y1="168" x2="634" y2="168" stroke="currentColor" stroke-width="1.3" marker-end="url(#cc-s1-arr)"/>
  <line x1="468" y1="168" x2="396" y2="216" stroke="currentColor" stroke-width="1.3" marker-end="url(#cc-s1-arr)"/>
  <text x="464" y="42" font-size="11" fill="currentColor">z</text>
  <text x="638" y="172" font-size="11" fill="currentColor">y</text>
  <text x="386" y="220" font-size="11" fill="currentColor">x</text>
  <line x1="468" y1="168" x2="568" y2="196" stroke="#ef4444" stroke-width="2"/>
  <line x1="568" y1="196" x2="568" y2="96" stroke="#3b82f6" stroke-width="2"/>
  <line x1="468" y1="96" x2="568" y2="96" stroke="#ef4444" stroke-width="1.3" stroke-dasharray="4 3"/>
  <circle cx="568" cy="96" r="4.5" fill="#ef4444"/>
  <path d="M 438 188 A 40 24 0 0 0 504 178" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="462" y="202" font-size="11.5" font-weight="700" fill="#f59e0b">φ</text>
  <text x="520" y="196" font-size="12" font-weight="700" fill="#ef4444">s</text>
  <text x="576" y="150" font-size="12" font-weight="700" fill="#3b82f6">z</text>
  <line x1="568" y1="96" x2="604" y2="106" stroke="#ef4444" stroke-width="2" marker-end="url(#cc-s1-red)"/>
  <line x1="568" y1="96" x2="568" y2="62" stroke="#3b82f6" stroke-width="2" marker-end="url(#cc-s1-blue)"/>
  <line x1="568" y1="96" x2="600" y2="82" stroke="#f59e0b" stroke-width="2" marker-end="url(#cc-s1-amber)"/>
  <text x="610" y="112" font-size="11" font-weight="700" fill="#ef4444">s</text>
  <polyline points="610,101 613,98 616,101" fill="none" stroke="#ef4444" stroke-width="1.2"/>
  <text x="574" y="64" font-size="11" font-weight="700" fill="#3b82f6">z</text>
  <polyline points="574,53 577,50 580,53" fill="none" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="606" y="84" font-size="11" font-weight="700" fill="#f59e0b">φ</text>
  <polyline points="606,73 609,70 612,73" fill="none" stroke="#f59e0b" stroke-width="1.2"/>
  <text x="511" y="232" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.85">s ∈ [0, ∞),  φ ∈ [0, 2π),  z ∈ (−∞, ∞)</text>
</svg>

> [!important] Why Griffiths Uses $s$ Instead of $\rho$
> Many math books write cylindrical radius as $\rho$. Griffiths reserves $\rho$ strictly for **volume charge density** and $r$ strictly for **spherical distance from the origin**, using **$s$** for perpendicular distance from the $z$-axis.

---

## 2. Conversions, Unit Vectors & Infinitesimal Elements

| Quantity | Spherical $(r, \theta, \phi)$ | Cylindrical $(s, \phi, z)$ |
| :--- | :--- | :--- |
| **Cartesian $(x,y,z)$** | $x = r\sin\theta\cos\phi$<br>$y = r\sin\theta\sin\phi$<br>$z = r\cos\theta$ | $x = s\cos\phi$<br>$y = s\sin\phi$<br>$z = z$ |
| **Unit Vectors** | $\hat{\mathbf{r}} = \sin\theta\cos\phi\,\hat{\mathbf{x}} + \sin\theta\sin\phi\,\hat{\mathbf{y}} + \cos\theta\,\hat{\mathbf{z}}$<br>$\hat{\boldsymbol{\theta}} = \cos\theta\cos\phi\,\hat{\mathbf{x}} + \cos\theta\sin\phi\,\hat{\mathbf{y}} - \sin\theta\,\hat{\mathbf{z}}$<br>$\hat{\boldsymbol{\phi}} = -\sin\phi\,\hat{\mathbf{x}} + \cos\phi\,\hat{\mathbf{y}}$ | $\hat{\mathbf{s}} = \cos\phi\,\hat{\mathbf{x}} + \sin\phi\,\hat{\mathbf{y}}$<br>$\hat{\boldsymbol{\phi}} = -\sin\phi\,\hat{\mathbf{x}} + \cos\phi\,\hat{\mathbf{y}}$<br>$\hat{\mathbf{z}} = \hat{\mathbf{z}}$ |
| **Line Element $d\mathbf{l}$** | $dr\,\hat{\mathbf{r}} + r\,d\theta\,\hat{\boldsymbol{\theta}} + r\sin\theta\,d\phi\,\hat{\boldsymbol{\phi}}$ | $ds\,\hat{\mathbf{s}} + s\,d\phi\,\hat{\boldsymbol{\phi}} + dz\,\hat{\mathbf{z}}$ |
| **Volume Element $d\tau$** | $r^2\sin\theta\,dr\,d\theta\,d\phi$ | $s\,ds\,d\phi\,dz$ |
| **Common Surface Elements $d\mathbf{a}$** | Sphere ($r=\text{const}$): $r^2\sin\theta\,d\theta\,d\phi\,\hat{\mathbf{r}}$<br>$xy$-plane ($\theta=\pi/2$): $r\,dr\,d\phi\,\hat{\boldsymbol{\theta}}$ | Cylinder wall ($s=\text{const}$): $s\,d\phi\,dz\,\hat{\mathbf{s}}$<br>Flat cap ($z=\text{const}$): $s\,ds\,d\phi\,\hat{\mathbf{z}}$ |

<svg viewBox="0 0 680 185" width="680" height="185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side by side infinitesimal volume element boxes for spherical d tau equals r squared sin theta dr d theta d phi and cylindrical d tau equals s ds d phi dz">
  <rect x="8" y="8" width="322" height="169" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="169" y="29" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Spherical Volume Element dτ</text>
  <polygon points="102,84 182,64 234,88 154,108" fill="#3b82f6" fill-opacity="0.16" stroke="#3b82f6" stroke-width="1.6"/>
  <polygon points="102,84 154,108 154,148 102,124" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.6"/>
  <polygon points="154,108 234,88 234,128 154,148" fill="#f59e0b" fill-opacity="0.14" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="132" y="68" font-size="11" font-weight="700" fill="#3b82f6">dr</text>
  <text x="72" y="114" font-size="11" font-weight="700" fill="#10b981">r dθ</text>
  <text x="200" y="146" font-size="11" font-weight="700" fill="#f59e0b">r sin θ dφ</text>
  <text x="169" y="166" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">dτ = (dr)(r dθ)(r sin θ dφ) = r² sin θ dr dθ dφ</text>
  <rect x="350" y="8" width="322" height="169" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="511" y="29" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Cylindrical Volume Element dτ</text>
  <polygon points="444,84 524,64 576,88 496,108" fill="#ef4444" fill-opacity="0.15" stroke="#ef4444" stroke-width="1.6"/>
  <polygon points="444,84 496,108 496,148 444,124" fill="#3b82f6" fill-opacity="0.14" stroke="#3b82f6" stroke-width="1.6"/>
  <polygon points="496,108 576,88 576,128 496,148" fill="#f59e0b" fill-opacity="0.14" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="474" y="68" font-size="11" font-weight="700" fill="#ef4444">ds</text>
  <text x="424" y="114" font-size="11" font-weight="700" fill="#3b82f6">dz</text>
  <text x="546" y="146" font-size="11" font-weight="700" fill="#f59e0b">s dφ</text>
  <text x="511" y="166" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">dτ = (ds)(s dφ)(dz) = s ds dφ dz</text>
</svg>

### Quick Worked Check — Sphere Volume (Griffiths Example 1.13)
$$V = \int_0^R r^2\,dr \int_0^\pi \sin\theta\,d\theta \int_0^{2\pi} d\phi = \left(\frac{R^3}{3}\right)(2)(2\pi) = \frac{4}{3}\pi R^3$$
*(Remember: $\theta$ only runs $0 \to \pi$ so points are not double-counted and $\sin\theta \ge 0$.)*

---

## 3. Vector Derivative Operators (Cheat-Sheet)

### Spherical Coordinates $(r, \theta, \phi)$
- **Gradient:**
  $$\nabla T = \frac{\partial T}{\partial r}\hat{\mathbf{r}} + \frac{1}{r}\frac{\partial T}{\partial\theta}\hat{\boldsymbol{\theta}} + \frac{1}{r\sin\theta}\frac{\partial T}{\partial\phi}\hat{\boldsymbol{\phi}}$$
- **Divergence:**
  $$\nabla\cdot\mathbf{v} = \frac{1}{r^2}\frac{\partial}{\partial r}\!\left(r^2 v_r\right) + \frac{1}{r\sin\theta}\frac{\partial}{\partial\theta}\!\left(\sin\theta\,v_\theta\right) + \frac{1}{r\sin\theta}\frac{\partial v_\phi}{\partial\phi}$$
- **Curl:**
  $$\nabla\times\mathbf{v} = \frac{1}{r\sin\theta}\!\left[\frac{\partial}{\partial\theta}(\sin\theta\,v_\phi) - \frac{\partial v_\theta}{\partial\phi}\right]\hat{\mathbf{r}} + \frac{1}{r}\!\left[\frac{1}{\sin\theta}\frac{\partial v_r}{\partial\phi} - \frac{\partial}{\partial r}(r v_\phi)\right]\hat{\boldsymbol{\theta}} + \frac{1}{r}\!\left[\frac{\partial}{\partial r}(r v_\theta) - \frac{\partial v_r}{\partial\theta}\right]\hat{\boldsymbol{\phi}}$$
- **Laplacian:**
  $$\nabla^2 T = \frac{1}{r^2}\frac{\partial}{\partial r}\!\left(r^2\frac{\partial T}{\partial r}\right) + \frac{1}{r^2\sin\theta}\frac{\partial}{\partial\theta}\!\left(\sin\theta\frac{\partial T}{\partial\theta}\right) + \frac{1}{r^2\sin^2\theta}\frac{\partial^2 T}{\partial\phi^2}$$

### Cylindrical Coordinates $(s, \phi, z)$
- **Gradient:**
  $$\nabla T = \frac{\partial T}{\partial s}\hat{\mathbf{s}} + \frac{1}{s}\frac{\partial T}{\partial\phi}\hat{\boldsymbol{\phi}} + \frac{\partial T}{\partial z}\hat{\mathbf{z}}$$
- **Divergence:**
  $$\nabla\cdot\mathbf{v} = \frac{1}{s}\frac{\partial}{\partial s}\!\left(s v_s\right) + \frac{1}{s}\frac{\partial v_\phi}{\partial\phi} + \frac{\partial v_z}{\partial z}$$
- **Curl:**
  $$\nabla\times\mathbf{v} = \left(\frac{1}{s}\frac{\partial v_z}{\partial\phi} - \frac{\partial v_\phi}{\partial z}\right)\hat{\mathbf{s}} + \left(\frac{\partial v_s}{\partial z} - \frac{\partial v_z}{\partial s}\right)\hat{\boldsymbol{\phi}} + \frac{1}{s}\!\left[\frac{\partial}{\partial s}(s v_\phi) - \frac{\partial v_s}{\partial\phi}\right]\hat{\mathbf{z}}$$
- **Laplacian:**
  $$\nabla^2 T = \frac{1}{s}\frac{\partial}{\partial s}\!\left(s\frac{\partial T}{\partial s}\right) + \frac{1}{s^2}\frac{\partial^2 T}{\partial\phi^2} + \frac{\partial^2 T}{\partial z^2}$$

---

## 4. Three Curvilinear Pitfalls to Never Fall Into

> [!warning] Position-Dependent Unit Vectors
> Unlike $\hat{\mathbf{x}}, \hat{\mathbf{y}}, \hat{\mathbf{z}}$, the vectors $\hat{\mathbf{r}}, \hat{\boldsymbol{\theta}}, \hat{\boldsymbol{\phi}}, \hat{\mathbf{s}}$ **point in different directions at different points in space**:
> 1. **Never pull them out of an integral:** $\int \hat{\mathbf{r}}\,d\tau \neq \hat{\mathbf{r}}\int d\tau$. Express $\hat{\mathbf{r}}$ in terms of constant $(\hat{\mathbf{x}}, \hat{\mathbf{y}}, \hat{\mathbf{z}})$ first!
> 2. **Never blindly add/dot vectors at different locations:** $+\hat{\mathbf{y}}$ at $(0,1,0)$ and $-\hat{\mathbf{y}}$ at $(0,-1,0)$ are *both* written as $\hat{\mathbf{r}}$, yet their sum is $\mathbf{0}$ (not $2\hat{\mathbf{r}}$) and their dot product is $-1$ (not $+1$).
> 3. **Derivatives act on unit vectors too:** e.g., $\frac{\partial \hat{\mathbf{r}}}{\partial \theta} = \hat{\boldsymbol{\theta}}$ — which is why the extra factors of $r^2$, $\sin\theta$, and $s$ appear inside the divergence, curl, and Laplacian formulas above.

---

> [!tip] Continue Reading (Griffiths Ch. 1 — Part 3 of 4)
> [[Vector Integral Calculus|← 2. Vector Integral Calculus]] · **Next Note →** [[Dirac Delta Function and Vector Field Theory|4. Dirac Delta Function & Vector Field Theory →]]

## Related

- [[00 Electromagnetics]]
- [[Vector Algebra and Differential Calculus]]
- [[Vector Integral Calculus]]
- [[Dirac Delta Function and Vector Field Theory]]
- [[Problem Sheet 1 (2025)]]
