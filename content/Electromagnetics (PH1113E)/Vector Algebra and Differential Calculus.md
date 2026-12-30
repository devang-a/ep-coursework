---
type: concept
course: PH1113E
semester: S2
tags:
  - nitc/sem2
  - course/ph1113e
  - topic/vector-calculus
  - topic/differential-calculus
status: active
---

# Vector Algebra and Differential Calculus

> [!info] Griffiths Preface, Advertisement & Ch. 1.1–1.2
> Covers **Griffiths Advertisement + §1.1–1.2** (4th ed., pp. xiv–24): Griffiths's notation conventions (especially the separation vector $\boldsymbol{\mathscr{r}}$), vector algebra & transformations, gradient, del ($\nabla$), divergence, curl, all 6 product rules, and all 5 second derivatives.

---

## 1. Griffiths Notation & Electrodynamics Setup

Griffiths uses **SI (mks) units** exclusively and a strict notation system throughout the entire book — learning these symbols once prevents almost all sign and coordinate mistakes later:

| Quantity | Griffiths Symbol | Rule / Meaning |
| :--- | :--- | :--- |
| **Vector / Unit Vector** | $\mathbf{A}$, $\hat{\mathbf{n}}$ | Magnitude + direction (free to slide parallel). Unit vector has $\lvert\hat{\mathbf{n}}\rvert = 1$. |
| **Cartesian Basis** | $\hat{\mathbf{x}}, \hat{\mathbf{y}}, \hat{\mathbf{z}}$ | Used instead of $\hat{\mathbf{i}}, \hat{\mathbf{j}}, \hat{\mathbf{k}}$; **right-handed** systems only. |
| **Field Point (Position)** | $\mathbf{r} = x\hat{\mathbf{x}} + y\hat{\mathbf{y}} + z\hat{\mathbf{z}}$ | Where you measure the field ($\mathbf{E}$ or $\mathbf{B}$); $r = \lvert\mathbf{r}\rvert$, $\hat{\mathbf{r}} = \mathbf{r}/r$. |
| **Source Point** | $\mathbf{r}' = x'\hat{\mathbf{x}} + y'\hat{\mathbf{y}} + z'\hat{\mathbf{z}}$ | Prime **always** marks the location of the source charge/current. |
| **Separation Vector** | $\boldsymbol{\mathscr{r}} \equiv \mathbf{r} - \mathbf{r}'$ | Script-r points **from source $\mathbf{r}'$ to field point $\mathbf{r}$**; $\mathscr{r} = \lvert\mathbf{r}-\mathbf{r}'\rvert$, $\hat{\boldsymbol{\mathscr{r}}} = \boldsymbol{\mathscr{r}}/\mathscr{r}$. |
| **Infinitesimal Displacement** | $d\mathbf{l} = dx\,\hat{\mathbf{x}} + dy\,\hat{\mathbf{y}} + dz\,\hat{\mathbf{z}}$ | Used instead of $d\mathbf{r}$ along curves. |
| **Rotated Frame** | $\bar{x}, \bar{y}, \bar{z}$ and $\bar{A}_i$ | Bars mark transformed coordinates (since primes are reserved for sources). |

<svg viewBox="0 0 680 225" width="680" height="225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side by side diagram of dot and cross product geometry on the left and the Griffiths separation vector triangle from source r prime to field point r on the right">
  <defs>
    <marker id="vadc-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="vadc-s1-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
    <marker id="vadc-s1-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
    <marker id="vadc-s1-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444"/>
    </marker>
    <marker id="vadc-s1-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="322" height="209" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="169" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Dot vs. Cross Product Geometry</text>
  <polygon points="56,158 214,158 272,88 114,88" fill="#10b981" fill-opacity="0.1" stroke="#10b981" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="114" y1="88" x2="114" y2="158" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="3 3"/>
  <line x1="56" y1="158" x2="114" y2="158" stroke="#f59e0b" stroke-width="3.2"/>
  <line x1="56" y1="158" x2="212" y2="158" stroke="#3b82f6" stroke-width="2.2" marker-end="url(#vadc-s1-blue)"/>
  <line x1="56" y1="158" x2="113" y2="90" stroke="#ef4444" stroke-width="2.2" marker-end="url(#vadc-s1-red)"/>
  <path d="M 92 158 A 36 36 0 0 0 79 130" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <text x="95" y="144" font-size="11.5" font-weight="700" fill="currentColor">θ</text>
  <text x="72" y="116" font-size="12" font-weight="700" fill="#ef4444">A</text>
  <text x="170" y="174" font-size="12" font-weight="700" fill="#3b82f6">B</text>
  <text x="85" y="174" text-anchor="middle" font-size="10" font-weight="700" fill="#f59e0b">A cos θ</text>
  <text x="192" y="125" text-anchor="middle" font-size="10.5" font-weight="700" fill="#10b981">Area = |A × B|</text>
  <text x="192" y="140" text-anchor="middle" font-size="10" fill="#10b981">= AB sin θ</text>
  <text x="169" y="202" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.85">A·B = projection × B  |  A×B ⊥ plane (right-hand rule)</text>
  <rect x="350" y="8" width="322" height="209" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="511" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Griffiths Separation Vector (r − r′)</text>
  <line x1="408" y1="168" x2="646" y2="168" stroke="currentColor" stroke-width="1.2" marker-end="url(#vadc-s1-arr)" opacity="0.5"/>
  <line x1="408" y1="168" x2="408" y2="52" stroke="currentColor" stroke-width="1.2" marker-end="url(#vadc-s1-arr)" opacity="0.5"/>
  <line x1="408" y1="168" x2="372" y2="196" stroke="currentColor" stroke-width="1.2" marker-end="url(#vadc-s1-arr)" opacity="0.5"/>
  <text x="650" y="172" font-size="10.5" fill="currentColor" opacity="0.65">y</text>
  <text x="403" y="48" font-size="10.5" fill="currentColor" opacity="0.65">z</text>
  <text x="364" y="202" font-size="10.5" fill="currentColor" opacity="0.65">x</text>
  <circle cx="408" cy="168" r="3.5" fill="currentColor"/>
  <text x="394" y="164" font-size="10.5" font-weight="700" fill="currentColor">O</text>
  <line x1="408" y1="168" x2="496" y2="132" stroke="#f59e0b" stroke-width="2.2" marker-end="url(#vadc-s1-amber)"/>
  <circle cx="500" cy="130" r="5" fill="#f59e0b"/>
  <text x="454" y="162" font-size="11.5" font-weight="700" fill="#f59e0b">r′</text>
  <text x="510" y="142" font-size="10" font-weight="700" fill="#f59e0b">Source (charge)</text>
  <line x1="408" y1="168" x2="582" y2="72" stroke="#3b82f6" stroke-width="2.2" marker-end="url(#vadc-s1-blue)"/>
  <circle cx="586" cy="70" r="5" fill="#3b82f6"/>
  <text x="480" y="108" font-size="11.5" font-weight="700" fill="#3b82f6">r</text>
  <text x="596" y="74" font-size="10" font-weight="700" fill="#3b82f6">Field pt P</text>
  <line x1="504" y1="127" x2="581" y2="74" stroke="#ef4444" stroke-width="2.6" marker-end="url(#vadc-s1-red)"/>
  <text x="556" y="114" font-size="12" font-weight="700" fill="#ef4444">script-r = r − r′</text>
  <text x="511" y="202" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.85">Always points FROM source r′ TO field point r</text>
</svg>

---

## 2. Vector Algebra, Triple Products & Transformations (§1.1)

### Core Products
- **Dot (Scalar) Product:** $\mathbf{A}\cdot\mathbf{B} = AB\cos\theta = A_x B_x + A_y B_y + A_z B_z$. Commutative & distributive; $\mathbf{A}\cdot\mathbf{A} = A^2$.
- **Cross (Vector) Product:** $\mathbf{A}\times\mathbf{B} = AB\sin\theta\,\hat{\mathbf{n}}$ (anticommutative: $\mathbf{B}\times\mathbf{A} = -\mathbf{A}\times\mathbf{B}$; non-associative):
  $$\mathbf{A}\times\mathbf{B} = \begin{vmatrix} \hat{\mathbf{x}} & \hat{\mathbf{y}} & \hat{\mathbf{z}} \\ A_x & A_y & A_z \\ B_x & B_y & B_z \end{vmatrix} = (A_y B_z - A_z B_y)\hat{\mathbf{x}} + (A_z B_x - A_x B_z)\hat{\mathbf{y}} + (A_x B_y - A_y B_x)\hat{\mathbf{z}}$$

> [!tip] Fast 3D Angle Trick (Griffiths Example 1.2)
> To find the angle between two face diagonals of a unit cube, $\mathbf{A} = \hat{\mathbf{x}} + \hat{\mathbf{z}}$ and $\mathbf{B} = \hat{\mathbf{y}} + \hat{\mathbf{z}}$, equate component and abstract dot products:
> $$\mathbf{A}\cdot\mathbf{B} = 1 = \sqrt{2}\sqrt{2}\cos\theta \implies \cos\theta = \frac{1}{2} \implies \theta = 60^\circ$$

### Triple Products
- **Scalar Triple Product** (signed volume of parallelepiped spanned by $\mathbf{A}, \mathbf{B}, \mathbf{C}$):
  $$\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C}) = \mathbf{B}\cdot(\mathbf{C}\times\mathbf{A}) = \mathbf{C}\cdot(\mathbf{A}\times\mathbf{B}) = \begin{vmatrix} A_x & A_y & A_z \\ B_x & B_y & B_z \\ C_x & C_y & C_z \end{vmatrix}$$
  Cyclic permutations keep the sign; swapping any two flips the sign. Dot and cross can trade places: $\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C}) = (\mathbf{A}\times\mathbf{B})\cdot\mathbf{C}$.
- **Vector Triple Product — BAC-CAB Rule:**
  $$\mathbf{A}\times(\mathbf{B}\times\mathbf{C}) = \mathbf{B}(\mathbf{A}\cdot\mathbf{C}) - \mathbf{C}(\mathbf{A}\cdot\mathbf{B})$$
- **Handy Four-Vector Identity:** $(\mathbf{A}\times\mathbf{B})\cdot(\mathbf{C}\times\mathbf{D}) = (\mathbf{A}\cdot\mathbf{C})(\mathbf{B}\cdot\mathbf{D}) - (\mathbf{A}\cdot\mathbf{D})(\mathbf{B}\cdot\mathbf{C})$.

### How Vectors Transform (§1.1.5)
A list of 3 numbers (like apples, pears, bananas) is **not** a vector. Formally, a **vector** is any 3-component object whose components transform like displacement under a coordinate rotation $\bar{A}_i = \sum_{j=1}^3 R_{ij} A_j$. For a rotation by angle $\phi$ about the $x = \bar{x}$ axis:
$$\begin{pmatrix} \bar{A}_y \\ \bar{A}_z \end{pmatrix} = \begin{pmatrix} \cos\phi & \sin\phi \\ -\sin\phi & \cos\phi \end{pmatrix}\begin{pmatrix} A_y \\ A_z \end{pmatrix}$$
- **Tensor rank:** Scalar = rank $0$ ($3^0=1$ component, $0$ factors of $R$); Vector = rank $1$ ($3^1=3$); Second-rank tensor = rank $2$ ($3^2=9$, $\bar{T}_{ij} = \sum_{k,l} R_{ik}R_{jl}T_{kl}$).
- **Under spatial inversion** $(\bar{x},\bar{y},\bar{z}) = (-x,-y,-z)$:
  - **True (polar) vector** flips sign: $\bar{\mathbf{A}} = -\mathbf{A}$ (e.g., $\mathbf{r}, \mathbf{v}, \mathbf{E}$).
  - **Pseudovector (axial vector)** does **not** flip sign: $\mathbf{A}\times\mathbf{B}$ stays unchanged (e.g., torque, angular momentum, magnetic field $\mathbf{B}$).
  - **Pseudoscalar** flips sign: $\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C})$.
    The standard convention is to look **from the positive tip of the axis back toward the origin**—meaning $-x$ **goes into the paper** (and $+x$ points straight out at your face)

---

## 3. Gradient ($\nabla T$) & the Del Operator ($\nabla$) (§1.2.1–1.2.3)

For a scalar field $T(x,y,z)$ (like temperature or electric potential), its total change across an infinitesimal step $d\mathbf{l}$ is:
$$dT = \frac{\partial T}{\partial x}dx + \frac{\partial T}{\partial y}dy + \frac{\partial T}{\partial z}dz = (\nabla T)\cdot d\mathbf{l} = |\nabla T|\,|d\mathbf{l}|\cos\theta$$
where the **gradient** is the vector field:
$$\nabla T \equiv \frac{\partial T}{\partial x}\hat{\mathbf{x}} + \frac{\partial T}{\partial y}\hat{\mathbf{y}} + \frac{\partial T}{\partial z}\hat{\mathbf{z}}$$

<svg viewBox="0 0 640 205" width="640" height="205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Topographic contour rings showing gradient vectors perpendicular to level curves, longer where contours are tightly packed, and zero change along a tangent step">
  <defs>
    <marker id="vadc-s2-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444"/>
    </marker>
    <marker id="vadc-s2-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
  </defs>
  <ellipse cx="188" cy="108" rx="145" ry="78" fill="none" stroke="currentColor" stroke-opacity="0.3" stroke-width="1.3"/>
  <ellipse cx="204" cy="106" rx="102" ry="56" fill="none" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.3"/>
  <ellipse cx="218" cy="104" rx="60" ry="34" fill="none" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.3"/>
  <ellipse cx="228" cy="103" rx="24" ry="14" fill="#ef4444" fill-opacity="0.12" stroke="#ef4444" stroke-width="1.4"/>
  <text x="228" y="107" text-anchor="middle" font-size="10" font-weight="700" fill="#ef4444">Peak</text>
  <line x1="278" y1="104" x2="236" y2="104" stroke="#ef4444" stroke-width="2.4" marker-end="url(#vadc-s2-red)"/>
  <text x="285" y="100" font-size="10.5" font-weight="700" fill="#ef4444">large |∇T|</text>
  <text x="285" y="114" font-size="9.5" fill="#ef4444">(steep)</text>
  <line x1="76" y1="108" x2="102" y2="108" stroke="#ef4444" stroke-width="2" marker-end="url(#vadc-s2-red)"/>
  <text x="58" y="96" font-size="10" font-weight="700" fill="#ef4444">small |∇T|</text>
  <line x1="164" y1="160" x2="180" y2="134" stroke="#ef4444" stroke-width="2.2" marker-end="url(#vadc-s2-red)"/>
  <line x1="164" y1="160" x2="206" y2="176" stroke="#3b82f6" stroke-width="2" marker-end="url(#vadc-s2-blue)"/>
  <text x="190" y="142" font-size="10.5" font-weight="700" fill="#ef4444">∇T</text>
  <text x="212" y="182" font-size="10.5" font-weight="700" fill="#3b82f6">dl (θ = 90° ⇒ dT = 0)</text>
  <rect x="372" y="26" width="256" height="154" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="500" y="50" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">3 Geometric Facts of ∇T</text>
  <text x="388" y="78" font-size="11" fill="currentColor">1. Direction = steepest ascent (θ = 0)</text>
  <text x="388" y="104" font-size="11" fill="currentColor">2. Magnitude |∇T| = max slope</text>
  <text x="388" y="130" font-size="11" fill="currentColor">3. Always ⊥ to level curves (dT = 0)</text>
  <text x="388" y="158" font-size="11" font-weight="700" fill="#ef4444">∇T = 0 ⇒ summit, valley, or saddle</text>
</svg>

### The Del Operator ($\nabla$)
$$\nabla \equiv \hat{\mathbf{x}}\frac{\partial}{\partial x} + \hat{\mathbf{y}}\frac{\partial}{\partial y} + \hat{\mathbf{z}}\frac{\partial}{\partial z}$$
$\nabla$ is a **vector differential operator** (not a regular vector — it *acts on* whatever sits to its right). It operates in three ways:
1. **Gradient:** $\nabla T$ (scalar $\to$ vector)
2. **Divergence:** $\nabla\cdot\mathbf{v}$ (vector $\to$ scalar)
3. **Curl:** $\nabla\times\mathbf{v}$ (vector $\to$ vector)

### Essential Radial Gradients (Griffiths Example 1.3 & Prob. 1.13)
$$\nabla r = \hat{\mathbf{r}}, \qquad \nabla(\mathscr{r}^n) = n\,\mathscr{r}^{n-1}\hat{\boldsymbol{\mathscr{r}}}, \qquad \boxed{\nabla\!\left(\frac{1}{\mathscr{r}}\right) = -\frac{\hat{\boldsymbol{\mathscr{r}}}}{\mathscr{r}^2}}$$
*(Used constantly to get $\mathbf{E} = -\nabla V$ from Coulomb's potential $V \propto 1/\mathscr{r}$.)*

---

## 4. Divergence ($\nabla\cdot\mathbf{v}$) & Curl ($\nabla\times\mathbf{v}$) (§1.2.4–1.2.5)

### Divergence — "How Much Does $\mathbf{v}$ Spread Out?"
$$\nabla\cdot\mathbf{v} = \frac{\partial v_x}{\partial x} + \frac{\partial v_y}{\partial y} + \frac{\partial v_z}{\partial z}$$
- **Pond / sawdust test:** Sprinkle sawdust on a pond with flow velocity $\mathbf{v}$. If the sawdust spreads apart, $\nabla\cdot\mathbf{v} > 0$ (**source / faucet**); if it gathers together, $\nabla\cdot\mathbf{v} < 0$ (**sink / drain**).
- **Key trap (Panel c below):** Arrows do **not** have to fan out to have positive divergence — straight parallel arrows that grow longer downstream still have $\nabla\cdot\mathbf{v} > 0$!

<svg viewBox="0 0 680 215" width="680" height="215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three panel Griffiths divergence comparison: radial expanding field with divergence 3, uniform parallel field with divergence 0, and parallel accelerating field with divergence 1">
  <defs>
    <marker id="vadc-s3-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444"/>
    </marker>
    <marker id="vadc-s3-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
    <marker id="vadc-s3-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="210" height="199" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="113" y="29" text-anchor="middle" font-size="12" font-weight="700" fill="#ef4444">(a) v = r  ⇒  ∇·v = 3</text>
  <circle cx="113" cy="108" r="3" fill="#ef4444"/>
  <line x1="113" y1="96" x2="113" y2="76" stroke="#ef4444" stroke-width="1.6" marker-end="url(#vadc-s3-red)"/>
  <line x1="113" y1="68" x2="113" y2="42" stroke="#ef4444" stroke-width="2" marker-end="url(#vadc-s3-red)"/>
  <line x1="113" y1="120" x2="113" y2="140" stroke="#ef4444" stroke-width="1.6" marker-end="url(#vadc-s3-red)"/>
  <line x1="113" y1="148" x2="113" y2="174" stroke="#ef4444" stroke-width="2" marker-end="url(#vadc-s3-red)"/>
  <line x1="125" y1="108" x2="145" y2="108" stroke="#ef4444" stroke-width="1.6" marker-end="url(#vadc-s3-red)"/>
  <line x1="153" y1="108" x2="180" y2="108" stroke="#ef4444" stroke-width="2" marker-end="url(#vadc-s3-red)"/>
  <line x1="101" y1="108" x2="81" y2="108" stroke="#ef4444" stroke-width="1.6" marker-end="url(#vadc-s3-red)"/>
  <line x1="73" y1="108" x2="46" y2="108" stroke="#ef4444" stroke-width="2" marker-end="url(#vadc-s3-red)"/>
  <line x1="122" y1="99" x2="144" y2="77" stroke="#ef4444" stroke-width="1.7" marker-end="url(#vadc-s3-red)"/>
  <line x1="104" y1="99" x2="82" y2="77" stroke="#ef4444" stroke-width="1.7" marker-end="url(#vadc-s3-red)"/>
  <line x1="122" y1="117" x2="144" y2="139" stroke="#ef4444" stroke-width="1.7" marker-end="url(#vadc-s3-red)"/>
  <line x1="104" y1="117" x2="82" y2="139" stroke="#ef4444" stroke-width="1.7" marker-end="url(#vadc-s3-red)"/>
  <text x="113" y="196" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.85">Spreads out radially (+ source)</text>
  <rect x="235" y="8" width="210" height="199" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="340" y="29" text-anchor="middle" font-size="12" font-weight="700" fill="#3b82f6">(b) v = z-hat  ⇒  ∇·v = 0</text>
  <line x1="280" y1="168" x2="280" y2="134" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#vadc-s3-blue)"/>
  <line x1="340" y1="168" x2="340" y2="134" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#vadc-s3-blue)"/>
  <line x1="400" y1="168" x2="400" y2="134" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#vadc-s3-blue)"/>
  <line x1="280" y1="122" x2="280" y2="88" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#vadc-s3-blue)"/>
  <line x1="340" y1="122" x2="340" y2="88" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#vadc-s3-blue)"/>
  <line x1="400" y1="122" x2="400" y2="88" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#vadc-s3-blue)"/>
  <line x1="280" y1="76" x2="280" y2="42" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#vadc-s3-blue)"/>
  <line x1="340" y1="76" x2="340" y2="42" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#vadc-s3-blue)"/>
  <line x1="400" y1="76" x2="400" y2="42" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#vadc-s3-blue)"/>
  <text x="340" y="196" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.85">Uniform flow: in = out (zero)</text>
  <rect x="462" y="8" width="210" height="199" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="567" y="29" text-anchor="middle" font-size="12" font-weight="700" fill="#f59e0b">(c) v = z (z-hat)  ⇒  ∇·v = 1</text>
  <line x1="507" y1="170" x2="507" y2="154" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#vadc-s3-amber)"/>
  <line x1="567" y1="170" x2="567" y2="154" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#vadc-s3-amber)"/>
  <line x1="627" y1="170" x2="627" y2="154" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#vadc-s3-amber)"/>
  <line x1="507" y1="142" x2="507" y2="112" stroke="#f59e0b" stroke-width="1.8" marker-end="url(#vadc-s3-amber)"/>
  <line x1="567" y1="142" x2="567" y2="112" stroke="#f59e0b" stroke-width="1.8" marker-end="url(#vadc-s3-amber)"/>
  <line x1="627" y1="142" x2="627" y2="112" stroke="#f59e0b" stroke-width="1.8" marker-end="url(#vadc-s3-amber)"/>
  <line x1="507" y1="98" x2="507" y2="44" stroke="#f59e0b" stroke-width="2.2" marker-end="url(#vadc-s3-amber)"/>
  <line x1="567" y1="98" x2="567" y2="44" stroke="#f59e0b" stroke-width="2.2" marker-end="url(#vadc-s3-amber)"/>
  <line x1="627" y1="98" x2="627" y2="44" stroke="#f59e0b" stroke-width="2.2" marker-end="url(#vadc-s3-amber)"/>
  <text x="567" y="196" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.85">Parallel, yet speeds up ⇒ + div!</text>
</svg>

### Curl — "How Much Does $\mathbf{v}$ Swirl?"
$$\nabla\times\mathbf{v} = \begin{vmatrix} \hat{\mathbf{x}} & \hat{\mathbf{y}} & \hat{\mathbf{z}} \\ \partial/\partial x & \partial/\partial y & \partial/\partial z \\ v_x & v_y & v_z \end{vmatrix} = \hat{\mathbf{x}}\!\left(\frac{\partial v_z}{\partial y} - \frac{\partial v_y}{\partial z}\right) + \hat{\mathbf{y}}\!\left(\frac{\partial v_x}{\partial z} - \frac{\partial v_z}{\partial x}\right) + \hat{\mathbf{z}}\!\left(\frac{\partial v_y}{\partial x} - \frac{\partial v_x}{\partial y}\right)$$
- **Paddlewheel test:** Drop a tiny floating paddlewheel into the flow. If it spins, $\nabla\times\mathbf{v} \neq \mathbf{0}$, and the right-hand rule on the spin gives the direction of $\nabla\times\mathbf{v}$.
- **Key trap (Panel b below):** Straight field lines with zero curvature can still have **nonzero curl** if the flow is stronger on one side than the other (shear flow)!

<svg viewBox="0 0 680 215" width="680" height="215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two panel Griffiths curl comparison: rotating vortex field with curl 2 z-hat on the left and straight shear flow with curl z-hat on the right">
  <defs>
    <marker id="vadc-s4-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
    </marker>
    <marker id="vadc-s4-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="322" height="199" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="169" y="29" text-anchor="middle" font-size="12" font-weight="700" fill="#10b981">(a) Vortex: (−y, x, 0)  ⇒  ∇×v = 2 z-hat</text>
  <circle cx="169" cy="112" r="24" fill="none" stroke="#10b981" stroke-opacity="0.35" stroke-width="1.2" stroke-dasharray="3 3"/>
  <circle cx="169" cy="112" r="52" fill="none" stroke="#10b981" stroke-opacity="0.35" stroke-width="1.2" stroke-dasharray="3 3"/>
  <line x1="193" y1="112" x2="193" y2="90" stroke="#10b981" stroke-width="1.8" marker-end="url(#vadc-s4-green)"/>
  <line x1="145" y1="112" x2="145" y2="134" stroke="#10b981" stroke-width="1.8" marker-end="url(#vadc-s4-green)"/>
  <line x1="169" y1="88" x2="147" y2="88" stroke="#10b981" stroke-width="1.8" marker-end="url(#vadc-s4-green)"/>
  <line x1="169" y1="136" x2="191" y2="136" stroke="#10b981" stroke-width="1.8" marker-end="url(#vadc-s4-green)"/>
  <line x1="221" y1="112" x2="221" y2="74" stroke="#10b981" stroke-width="2.2" marker-end="url(#vadc-s4-green)"/>
  <line x1="117" y1="112" x2="117" y2="150" stroke="#10b981" stroke-width="2.2" marker-end="url(#vadc-s4-green)"/>
  <line x1="169" y1="60" x2="131" y2="60" stroke="#10b981" stroke-width="2.2" marker-end="url(#vadc-s4-green)"/>
  <line x1="169" y1="164" x2="207" y2="164" stroke="#10b981" stroke-width="2.2" marker-end="url(#vadc-s4-green)"/>
  <circle cx="169" cy="112" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="169" cy="112" r="2.2" fill="currentColor"/>
  <text x="169" y="196" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.85">CCW swirl ⇒ curl points out of page (+z); ∇·v = 0</text>
  <rect x="350" y="8" width="322" height="199" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="511" y="29" text-anchor="middle" font-size="12" font-weight="700" fill="#3b82f6">(b) Shear: (0, x, 0)  ⇒  ∇×v = z-hat</text>
  <line x1="511" y1="46" x2="511" y2="176" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="548" y1="150" x2="548" y2="116" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#vadc-s4-blue)"/>
  <line x1="548" y1="100" x2="548" y2="66" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#vadc-s4-blue)"/>
  <line x1="596" y1="166" x2="596" y2="116" stroke="#3b82f6" stroke-width="2.2" marker-end="url(#vadc-s4-blue)"/>
  <line x1="596" y1="104" x2="596" y2="54" stroke="#3b82f6" stroke-width="2.2" marker-end="url(#vadc-s4-blue)"/>
  <line x1="474" y1="66" x2="474" y2="100" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#vadc-s4-blue)"/>
  <line x1="474" y1="116" x2="474" y2="150" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#vadc-s4-blue)"/>
  <line x1="426" y1="54" x2="426" y2="104" stroke="#3b82f6" stroke-width="2.2" marker-end="url(#vadc-s4-blue)"/>
  <line x1="426" y1="116" x2="426" y2="166" stroke="#3b82f6" stroke-width="2.2" marker-end="url(#vadc-s4-blue)"/>
  <circle cx="572" cy="112" r="10" fill="#f59e0b" fill-opacity="0.2" stroke="#f59e0b" stroke-width="1.6"/>
  <line x1="562" y1="112" x2="582" y2="112" stroke="#f59e0b" stroke-width="1.4"/>
  <line x1="572" y1="102" x2="572" y2="122" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="511" y="196" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.85">Faster on right pushes paddlewheel CCW ⇒ +z curl!</text>
</svg>

---

## 5. Product Rules, Quotient Rules & Second Derivatives (§1.2.6–1.2.7)

### All 6 Product Rules (Keep Handy — Memorize the Pattern, Not Blindly)

| # | Formula |
| :--- | :--- |
| **(i)** | $\nabla(fg) = f\nabla g + g\nabla f$ |
| **(ii)** | $\nabla(\mathbf{A}\cdot\mathbf{B}) = \mathbf{A}\times(\nabla\times\mathbf{B}) + \mathbf{B}\times(\nabla\times\mathbf{A}) + (\mathbf{A}\cdot\nabla)\mathbf{B} + (\mathbf{B}\cdot\nabla)\mathbf{A}$ |
| **(iii)** | $\nabla\cdot(f\mathbf{A}) = f(\nabla\cdot\mathbf{A}) + \mathbf{A}\cdot(\nabla f)$ |
| **(iv)** | $\nabla\cdot(\mathbf{A}\times\mathbf{B}) = \mathbf{B}\cdot(\nabla\times\mathbf{A}) - \mathbf{A}\cdot(\nabla\times\mathbf{B})$ |
| **(v)** | $\nabla\times(f\mathbf{A}) = f(\nabla\times\mathbf{A}) - \mathbf{A}\times(\nabla f)$ |
| **(vi)** | $\nabla\times(\mathbf{A}\times\mathbf{B}) = (\mathbf{B}\cdot\nabla)\mathbf{A} - (\mathbf{A}\cdot\nabla)\mathbf{B} + \mathbf{A}(\nabla\cdot\mathbf{B}) - \mathbf{B}(\nabla\cdot\mathbf{A})$ |

*Quotient rules* (watch the **$+$** sign in the curl rule!):
$$\nabla\!\left(\frac{f}{g}\right) = \frac{g\nabla f - f\nabla g}{g^2}, \qquad \nabla\cdot\!\left(\frac{\mathbf{A}}{g}\right) = \frac{g(\nabla\cdot\mathbf{A}) - \mathbf{A}\cdot(\nabla g)}{g^2}, \qquad \nabla\times\!\left(\frac{\mathbf{A}}{g}\right) = \frac{g(\nabla\times\mathbf{A}) + \mathbf{A}\times(\nabla g)}{g^2}$$

### All 5 Second Derivatives

| # | Expression | Result / Identity | Role in Electrodynamics |
| :--- | :--- | :--- | :--- |
| **1** | $\nabla\cdot(\nabla T)$ | $\nabla^2 T = \frac{\partial^2 T}{\partial x^2} + \frac{\partial^2 T}{\partial y^2} + \frac{\partial^2 T}{\partial z^2}$ | **Laplacian** — Poisson & Laplace equations ($\nabla^2 V = -\rho/\epsilon_0$) |
| **2** | $\nabla\times(\nabla T)$ | **$\mathbf{0}$ (always)** | Curl of a gradient vanishes $\Rightarrow \nabla\times\mathbf{E} = \mathbf{0}$ for $\mathbf{E}=-\nabla V$ |
| **3** | $\nabla(\nabla\cdot\mathbf{v})$ | Gradient of divergence | Distinct from $\nabla^2\mathbf{v}$; rarely appears alone |
| **4** | $\nabla\cdot(\nabla\times\mathbf{v})$ | **$0$ (always)** | Divergence of a curl vanishes $\Rightarrow \nabla\cdot\mathbf{B} = 0$ for $\mathbf{B}=\nabla\times\mathbf{A}$ |
| **5** | $\nabla\times(\nabla\times\mathbf{v})$ | $\nabla(\nabla\cdot\mathbf{v}) - \nabla^2\mathbf{v}$ | Derives the electromagnetic wave equation; defines vector $\nabla^2\mathbf{v}$ in any coordinates |

> [!important] Why $\nabla\times(\nabla T) = \mathbf{0}$ and $\nabla\cdot(\nabla\times\mathbf{v}) = 0$
> Griffiths warns against "fake vector proofs" like $\mathbf{A}\times\mathbf{A} = \mathbf{0}$. Both zero identities actually hold because **mixed partial derivatives commute** ($\frac{\partial^2 T}{\partial x\,\partial y} = \frac{\partial^2 T}{\partial y\,\partial x}$).

---

> [!tip] Continue Reading (Griffiths Ch. 1 — Part 1 of 4)
> **Next Note →** [[Vector Integral Calculus|2. Vector Integral Calculus →]]

## Related

- [[00 Electromagnetics]]
- [[Vector Integral Calculus]]
- [[Curvilinear Coordinates]]
- [[Dirac Delta Function and Vector Field Theory]]
