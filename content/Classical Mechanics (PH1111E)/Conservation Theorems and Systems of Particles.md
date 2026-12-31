---
type: concept
course: PH1111E
semester: S2
tags:
  - nitc/sem2
  - course/ph1111e
  - topic/conservation-laws
  - topic/conservative-forces
  - topic/systems-of-particles
status: active
---

# Conservation Theorems and Systems of Particles

> [!info] Lecture Alignment
> Captures **Lectures 2–3** (*Goldstein §§ 1.1–1.2*, *J. C. Upadhyaya Ch. 2*): how analytical formalisms connect to quantum mechanics, single-particle conservation theorems, conservative forces via Stokes' theorem (with a worked 3D curl test), 1D potential energy curves, and $N$-particle systems (linear momentum, angular momentum under weak vs. strong Newton's third law, and center-of-mass kinetic energy decomposition).

---

## 1. Classical Formalisms & Their Quantum Bridges

Analytical mechanics introduces **no new physics** beyond Newton's laws in the non-relativistic regime — it introduces **new mathematics** (scalar energies, phase space, variational principles) from which $\vec{F} = m\vec{a}$ is recovered, and which directly bridges into modern quantum mechanics:

| Classical Formalism | Core Variables / Idea | Quantum Mechanical Counterpart |
| :--- | :--- | :--- |
| **Newtonian Mechanics** | Force vectors $\vec{F} = d\vec{p}/dt$ (empirical/inductive law, like Kepler's laws from data) | — *(breaks down at microscopic scales)* |
| **Lagrangian Mechanics** | Scalar energy $L = T - V$ and stationary action $\delta S = 0$ (no force components needed) | **Feynman Path Integral** *(Dirac & Feynman's PhD thesis)* |
| **Hamiltonian Mechanics** | Phase space $(q_i, p_i)$ and Poisson brackets $\{A, B\}$ | **Heisenberg Matrix Mechanics** *(operator algebra & commutators)* |
| **Hamilton–Jacobi Theory** | Action $S(q, t)$ as a wave-like generating function | **Schrödinger Wave Equation** |

> [!tip] Exam Link (Mid-Sem PYQ Q1)
> Comparing Newtonian, Lagrangian, and Hamiltonian formulations — their variables, advantages, and links to modern physics — is a recurring 6-mark question (see [[PYQ - Mid-Sem 2025-26]]).

---

## 2. Mechanics of a Single Particle *(Goldstein §1.1)*

Consider a single particle of constant mass $m$ at position $\vec{r}(t)$ with velocity $\vec{v} = \dot{\vec{r}}$ and linear momentum $\vec{p} = m\vec{v}$.

### 2.1 Conservation of Linear Momentum

From Newton's second law,
$$\vec{F} = \frac{d\vec{p}}{dt} = \dot{\vec{p}}$$
- **Theorem:** If the net force $\vec{F} = \vec{0}$, then $\dot{\vec{p}} = \vec{0} \implies \vec{p} = \text{const}$.

> [!warning] Rigor Catch — "Constant Mass" in Newtonian vs. Relativistic Mechanics
> Class noted in passing that mass is constant in Newtonian mechanics and "not constant in Special Relativity." For exam precision: in modern relativity, **rest mass $m$ is a Lorentz invariant constant** — the speed dependence lives in the Lorentz factor inside $\vec{p} = \gamma m\vec{v}$ (not a velocity-dependent "relativistic mass"). Even inside Newtonian mechanics, open systems with changing mass (like a rocket) require careful momentum balance rather than naive $m\vec{a}$.

### 2.2 Conservation of Angular Momentum

Define angular momentum about a fixed origin $O$ as $\vec{L} = \vec{r} \times \vec{p}$ and torque as $\vec{\tau} = \vec{r} \times \vec{F}$ *(Goldstein denotes torque by $\vec{N}$)*. Differentiating with respect to time:
$$\frac{d\vec{L}}{dt} = \frac{d\vec{r}}{dt} \times \vec{p} + \vec{r} \times \frac{d\vec{p}}{dt} = \vec{v} \times (m\vec{v}) + \vec{r} \times \vec{F} = \vec{0} + \vec{\tau}$$
since $\vec{v} \times \vec{v} = \vec{0}$.

- **Theorem:** If the net torque $\vec{\tau} = \vec{0}$, then $\dot{\vec{L}} = \vec{0} \implies \vec{L} = \text{const}$.

### 2.3 Work–Energy Theorem

The work done by a net force $\vec{F}$ moving a particle from point $1$ to point $2$ is:
$$W_{12} = \int_1^2 \vec{F} \cdot d\vec{r}$$
Substituting $\vec{F} = m\dfrac{d\vec{v}}{dt}$ (constant $m$) and $d\vec{r} = \vec{v}\,dt$:
$$W_{12} = m\int_{t_1}^{t_2} \frac{d\vec{v}}{dt} \cdot \vec{v}\,dt = \frac{m}{2}\int_{t_1}^{t_2} \frac{d}{dt}(\vec{v} \cdot \vec{v})\,dt = \frac{1}{2}m\left(v_2^2 - v_1^2\right) = T_2 - T_1$$
- **Key point:** $W_{12} = T_2 - T_1$ holds for **every** force (conservative or non-conservative) as long as mass $m$ is constant.

---

## 3. Conservative Forces, Stokes' Theorem & Mechanical Energy

A force $\vec{F}(\vec{r})$ is **conservative** if the work $W_{12} = \int_1^2 \vec{F}\cdot d\vec{r}$ is **independent of the path** taken between points $1$ and $2$ (i.e., $W_{1\to 2}(C_1) = W_{1\to 2}(C_2)$).

### Equivalent Conditions for a Conservative Force

1. **Zero Closed-Loop Work:** Taking path $C_1$ from $1 \to 2$ and returning along $-C_2$ from $2 \to 1$ forms a closed loop $C$:
   $$\oint_C \vec{F} \cdot d\vec{r} = W_{1\to 2}(C_1) + W_{2\to 1}(-C_2) = W_{1\to 2}(C_1) - W_{1\to 2}(C_2) = 0$$
2. **Zero Curl via Stokes' Theorem:** Partition any surface $S$ bounded by $C$ into infinitesimal counterclockwise tiles. Every interior shared edge is traversed twice in opposite directions and cancels, leaving only the outer boundary $C$:
   $$\oint_C \vec{F} \cdot d\vec{r} = \iint_S (\nabla \times \vec{F}) \cdot d\vec{S} = 0$$
   Because this must hold for **any** surface $S$, the integrand vanishes identically:
   $$\nabla \times \vec{F} = \vec{0}$$
3. **Gradient of a Scalar Potential:** Any curl-free vector field (on a simply connected domain) can be written as the negative gradient of a scalar potential energy $V(\vec{r})$:
   $$\vec{F} = -\nabla V(\vec{r})$$

> [!tip] Exam Playbook (Highlighted in Class)
> If an exam gives an explicit force field $\vec{F}(x,y,z)$ and asks **"Is this force conservative?"**, compute $\nabla \times \vec{F}$. If $\nabla \times \vec{F} = \vec{0}$ (on a simply connected domain, with no explicit $t$ or $\vec{v}$ dependence), it is conservative and you can integrate $\vec{F} = -\nabla V$ to find $V(\vec{r})$.

### Worked Example (Lecture 3): Testing a 3D Force Field

**Problem:** Determine whether the force field
$$\vec{F}(x, y, z) = (2xy + z^2)\hat{i} + x^2\hat{j} + 2xz\hat{k}$$
is conservative.

**Solution:** Compute the curl determinant:
$$\nabla \times \vec{F} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ \frac{\partial}{\partial x} & \frac{\partial}{\partial y} & \frac{\partial}{\partial z} \\ 2xy + z^2 & x^2 & 2xz \end{vmatrix}$$
Expanding component by component:
- $\hat{i}$: $\dfrac{\partial}{\partial y}(2xz) - \dfrac{\partial}{\partial z}(x^2) = 0 - 0 = 0$
- $\hat{j}$: $-\left[\dfrac{\partial}{\partial x}(2xz) - \dfrac{\partial}{\partial z}(2xy + z^2)\right] = -(2z - 2z) = 0$
- $\hat{k}$: $\dfrac{\partial}{\partial x}(x^2) - \dfrac{\partial}{\partial y}(2xy + z^2) = 2x - 2x = 0$

Thus $\nabla \times \vec{F} = \vec{0}$ everywhere on $\mathbb{R}^3$ (simply connected, time- and velocity-independent). By Stokes' theorem, $\oint_C \vec{F}\cdot d\vec{r} = 0$ for every closed loop, so **$\vec{F}$ is conservative**.

- **Associated potential energy (follow-up check):** Integrating $\vec{F} = -\nabla V$ gives
  $$V(x, y, z) = -(x^2 y + x z^2) + C$$
  (differentiate $-\nabla V$ to verify all three components match $\vec{F}$).

### Conservation of Mechanical Energy

For $\vec{F} = -\nabla V(\vec{r})$, the work done is simply the drop in potential energy:
$$W_{12} = \int_1^2 (-\nabla V) \cdot d\vec{r} = -\int_1^2 dV = V_1 - V_2$$
Equating this with the work–energy theorem $W_{12} = T_2 - T_1$:
$$T_2 - T_1 = V_1 - V_2 \implies T_1 + V_1 = T_2 + V_2 \implies E = T + V = \text{const}$$

- **Conservative examples:** Gravity, ideal spring ($V = \frac{1}{2}kx^2$).
- **Non-conservative example:** Friction ($\oint \vec{F}_{\text{fric}}\cdot d\vec{r} < 0$; dissipates mechanical energy into heat).

> [!warning] Rigor Catches — Two Subtle Exam Traps
> 1. **Simply connected domain & time independence:** $\nabla \times \vec{F} = \vec{0}$ implies $\vec{F} = -\nabla V$ globally only on a **simply connected** domain (no holes/singularities enclosed by loops — e.g., $\vec{F} = \frac{-y\hat{i} + x\hat{j}}{x^2+y^2}$ has $\nabla \times \vec{F} = \vec{0}$ for $r > 0$, yet $\oint \vec{F}\cdot d\vec{r} = 2\pi \ne 0$). Also, if $V = V(\vec{r}, t)$ depends explicitly on time, $\nabla \times \vec{F} = \vec{0}$ at fixed $t$, yet $E = T + V$ is **not** conserved because $\frac{dE}{dt} = \frac{\partial V}{\partial t} \ne 0$.
> 2. **Do not prove $\oint \vec{F}\cdot d\vec{r} = 0$ from $(T_2 - T_1) + (T_1 - T_2) = 0$:** That shortcut silently assumes the particle returns to point $1$ with the *same* kinetic energy $T_1$ — which already assumes the force is conservative (for friction, the particle returns with $T_1' < T_1$, so $W_{\text{loop}} = T_1' - T_1 < 0$). Derive $\oint \vec{F}\cdot d\vec{r} = 0$ from **path independence** instead.

---

## 4. Reading 1D Potential Energy Curves $V(x)$

In one dimension, $\vec{F} = -\nabla V$ reduces to:
$$F(x) = -\frac{dV}{dx}$$

<svg viewBox="0 0 640 270" width="640" height="270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="One-dimensional potential energy curve V of x showing total energy E, kinetic energy gap T, force directions from slope, turning points x1 and x2, and classically forbidden regions">
  <defs>
    <marker id="ct-pot-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="ct-pot-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
    <marker id="ct-pot-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
    </marker>
  </defs>
  <rect x="60" y="34" width="85" height="196" fill="#ef4444" fill-opacity="0.09"/>
  <rect x="455" y="34" width="130" height="196" fill="#ef4444" fill-opacity="0.09"/>
  <text x="102" y="218" text-anchor="middle" font-size="9.5" font-weight="600" fill="#ef4444">Forbidden</text>
  <text x="102" y="205" text-anchor="middle" font-size="9" fill="#ef4444">(V &gt; E)</text>
  <text x="520" y="218" text-anchor="middle" font-size="9.5" font-weight="600" fill="#ef4444">Forbidden</text>
  <text x="520" y="205" text-anchor="middle" font-size="9" fill="#ef4444">(V &gt; E)</text>
  <text x="300" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">Classically Allowed Region (T = E − V ≥ 0)</text>
  <line x1="50" y1="230" x2="612" y2="230" stroke="currentColor" stroke-width="1.6" marker-end="url(#ct-pot-arr)"/>
  <text x="618" y="234" font-size="12.5" font-weight="700" fill="currentColor">x</text>
  <line x1="60" y1="236" x2="60" y2="22" stroke="currentColor" stroke-width="1.6" marker-end="url(#ct-pot-arr)"/>
  <text x="52" y="26" text-anchor="end" font-size="12.5" font-weight="700" fill="currentColor">V(x)</text>
  <line x1="60" y1="110" x2="585" y2="110" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="6 4"/>
  <text x="592" y="114" font-size="12.5" font-weight="700" fill="#f59e0b">E</text>
  <path d="M 88 45 C 110 75, 130 95, 145 110 C 175 140, 205 202, 260 202 C 330 202, 405 155, 455 110 C 485 83, 515 60, 552 44" fill="none" stroke="currentColor" stroke-width="2.5"/>
  <text x="556" y="42" font-size="11.5" font-weight="700" fill="currentColor">V(x)</text>
  <line x1="145" y1="110" x2="145" y2="230" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="3 3"/>
  <circle cx="145" cy="110" r="4.5" fill="#f59e0b"/>
  <text x="145" y="248" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">x<tspan dy="3" font-size="9">1</tspan><tspan dy="-3"/></text>
  <line x1="455" y1="110" x2="455" y2="230" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="3 3"/>
  <circle cx="455" cy="110" r="4.5" fill="#f59e0b"/>
  <text x="455" y="248" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">x<tspan dy="3" font-size="9">2</tspan><tspan dy="-3"/></text>
  <text x="300" y="262" text-anchor="middle" font-size="10.2" fill="#f59e0b">Turning points x<tspan dy="2.5" font-size="8.5">1</tspan><tspan dy="-2.5">, x</tspan><tspan dy="2.5" font-size="8.5">2</tspan><tspan dy="-2.5">: V(x) = E, T = 0</tspan></text>
  <line x1="265" y1="115" x2="265" y2="197" stroke="#10b981" stroke-width="1.8" marker-start="url(#ct-pot-green)" marker-end="url(#ct-pot-green)"/>
  <text x="274" y="160" font-size="11" font-weight="700" fill="#10b981">T = E − V(x)</text>
  <line x1="172" y1="142" x2="220" y2="142" stroke="#3b82f6" stroke-width="2" marker-end="url(#ct-pot-blue)"/>
  <text x="196" y="135" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3b82f6">F &gt; 0</text>
  <text x="196" y="156" text-anchor="middle" font-size="9" fill="#3b82f6">(dV/dx &lt; 0)</text>
  <line x1="418" y1="142" x2="370" y2="142" stroke="#3b82f6" stroke-width="2" marker-end="url(#ct-pot-blue)"/>
  <text x="394" y="135" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3b82f6">F &lt; 0</text>
  <text x="394" y="156" text-anchor="middle" font-size="9" fill="#3b82f6">(dV/dx &gt; 0)</text>
</svg>

- **Force from slope:** Where $V(x)$ falls with increasing $x$ ($dV/dx < 0$), $F > 0$ (pushes right / repulsive). Where $V(x)$ rises ($dV/dx > 0$), $F < 0$ (pushes left / attractive).
- **Turning points ($x_1, x_2$):** Points where $V(x) = E$ so $T = 0$ and the particle reverses direction.
- **Classically forbidden vs. quantum tunneling:** Beyond $x_1$ and $x_2$, $V(x) > E \implies T < 0$, which is impossible classically. In **quantum mechanics**, a particle with $E < V$ can still penetrate (tunnel) into the barrier.

---

## 5. Mechanics of a System of $N$ Particles *(Goldstein §1.2)*

Consider $N$ particles of constant masses $m_1, \dots, m_N$ at positions $\vec{r}_1, \dots, \vec{r}_N$ with momenta $\vec{p}_i = m_i \vec{v}_i = m_i \dot{\vec{r}}_i$.

- **Index convention (Goldstein):** $\vec{F}_i^{(e)}$ is the **external force** on particle $i$, and $\vec{F}_{ji}$ is the **internal force exerted *by* particle $j$ *on* particle $i$**.
- **No self-force ($j \ne i$):** We exclude $j = i$ ($\vec{F}_{ii} = \vec{0}$) because a particle does not exert a Newtonian force on itself. *(Side note from Lecture 3: self-forces do show up later in **electrodynamics** via **radiation reaction**, where an accelerating charge recoils against its own emitted electromagnetic field.)*

### 5.1 Center of Mass & Conservation of Linear Momentum

Newton's second law for the $i$-th particle is:
$$\dot{\vec{p}}_i = \vec{F}_i^{(e)} + \sum_{\substack{j = 1 \\ j \ne i}}^{N} \vec{F}_{ji}$$

Summing over all $N$ particles gives the equation of motion for total linear momentum $\vec{P} = \sum_{i=1}^N \vec{p}_i$:
$$\dot{\vec{P}} = \sum_{i=1}^{N} \vec{F}_i^{(e)} + \sum_{\substack{i, j = 1 \\ j \ne i}}^{N} \vec{F}_{ji} = \vec{F}^{(e)} + \sum_{\substack{i, j \\ j \ne i}} \vec{F}_{ji}$$

Every unordered pair $\{i, j\}$ (e.g., particles $2$ and $5$) appears twice in the double sum as $\vec{F}_{25} + \vec{F}_{52}$. By the **weak form of Newton's third law** ($\vec{F}_{ji} = -\vec{F}_{ij}$), every action–reaction pair cancels identically, leaving:
$$\dot{\vec{P}} = \vec{F}^{(e)}$$

Define total mass $M = \sum_{i=1}^N m_i$ and the **Center of Mass (CM)** position:
$$\vec{R} = \frac{\sum_{i=1}^{N} m_i \vec{r}_i}{\sum_{i=1}^{N} m_i} = \frac{1}{M}\sum_{i=1}^{N} m_i \vec{r}_i \implies M\vec{R} = \sum_{i=1}^{N} m_i \vec{r}_i$$
Differentiating with respect to time (constant $m_i$):
$$\vec{P} = \sum_{i=1}^{N} m_i \dot{\vec{r}}_i = M\dot{\vec{R}}, \qquad M\ddot{\vec{R}} = \dot{\vec{P}} = \vec{F}^{(e)}$$

- **Physical picture:** The center of mass moves exactly like a **single point particle of mass $M$** acted upon solely by the net external force $\vec{F}^{(e)}$.
- **Conservation theorem:** If $\vec{F}^{(e)} = \vec{0}$, then $\dot{\vec{P}} = \vec{0} \implies \vec{P} = M\dot{\vec{R}} = \text{const}$ (the CM moves at constant velocity regardless of internal interactions).

### 5.2 Conservation of Total Angular Momentum

For particle $i$, the angular momentum about a fixed origin $O$ is $\vec{L}_i = \vec{r}_i \times \vec{p}_i$. Differentiating with respect to time:
$$\frac{d\vec{L}_i}{dt} = \dot{\vec{r}}_i \times \vec{p}_i + \vec{r}_i \times \dot{\vec{p}}_i = \underbrace{\vec{v}_i \times (m_i \vec{v}_i)}_{\vec{0}} + \vec{r}_i \times \left(\vec{F}_i^{(e)} + \sum_{j \ne i} \vec{F}_{ji}\right)$$

Summing over all $N$ particles gives the rate of change of total angular momentum $\vec{L} = \sum_{i=1}^N \vec{L}_i$:
$$\frac{d\vec{L}}{dt} = \underbrace{\sum_{i=1}^{N} \vec{r}_i \times \vec{F}_i^{(e)}}_{\vec{N}^{(e)} \text{ (net external torque)}} + \sum_{\substack{i, j \\ j \ne i}} \vec{r}_i \times \vec{F}_{ji}$$

**Pairing the internal torque terms:** Each unordered pair $\{i, j\}$ contributes two terms to the double sum:
$$\vec{r}_i \times \vec{F}_{ji} + \vec{r}_j \times \vec{F}_{ij}$$
Substituting the weak third law $\vec{F}_{ij} = -\vec{F}_{ji}$:
$$\vec{r}_i \times \vec{F}_{ji} - \vec{r}_j \times \vec{F}_{ji} = (\vec{r}_i - \vec{r}_j) \times \vec{F}_{ji} = \vec{r}_{ij} \times \vec{F}_{ji}$$
where $\vec{r}_{ij} \equiv \vec{r}_i - \vec{r}_j$ is the displacement vector from particle $j$ to particle $i$. Summing over all unordered pairs (or taking $\frac{1}{2}$ of the ordered double sum to avoid double counting):
$$\frac{d\vec{L}}{dt} = \vec{N}^{(e)} + \frac{1}{2}\sum_{\substack{i, j \\ j \ne i}} (\vec{r}_i - \vec{r}_j) \times \vec{F}_{ji}$$

> [!warning] Rigor Catch — Watch Two Easy Board/Exam Slips
> 1. **Index direction:** Keep $\vec{F}_{ji}$ = force *by* $j$ *on* $i$ consistent throughout the derivation. If you accidentally write $\vec{r}_i \times \vec{F}_{ij}$ inside $\dot{\vec{L}}_i$, you pair particle $i$'s position with the force acting on particle $j$ instead of particle $i$.
> 2. **Factor of $\frac{1}{2}$:** When collapsing $\sum_{i \ne j} \vec{r}_i \times \vec{F}_{ji}$ into paired terms $(\vec{r}_i - \vec{r}_j) \times \vec{F}_{ji}$, write either $\sum_{i < j}$ (unordered pairs) or $\frac{1}{2}\sum_{i \ne j}$ (ordered pairs) so each pair is counted once.

### Weak vs. Strong Form of Newton's Third Law

Whether the internal torque sum vanishes depends on **which form** of Newton's third law *(Goldstein §1.2)* the internal forces satisfy:

<svg viewBox="0 0 680 232" width="680" height="232" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side by side comparison of the weak and strong forms of Newton's third law for two interacting particles i and j">
  <defs>
    <marker id="ct-n3l-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
    <marker id="ct-n3l-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
    </marker>
    <marker id="ct-n3l-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="322" height="216" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="169" y="29" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Weak 3rd Law (Non-Collinear)</text>
  <line x1="108" y1="142" x2="232" y2="92" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.55"/>
  <text x="170" y="132" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor" opacity="0.8">r<tspan dy="3" font-size="8.5">ij</tspan><tspan dy="-3"/></text>
  <line x1="108" y1="142" x2="76" y2="86" stroke="#3b82f6" stroke-width="2.2" marker-end="url(#ct-n3l-blue)"/>
  <text x="68" y="79" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3b82f6">F<tspan dy="3" font-size="8.5">ji</tspan><tspan dy="-3"/></text>
  <line x1="232" y1="92" x2="264" y2="148" stroke="#3b82f6" stroke-width="2.2" marker-end="url(#ct-n3l-blue)"/>
  <text x="276" y="156" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3b82f6">F<tspan dy="3" font-size="8.5">ij</tspan><tspan dy="-3"/></text>
  <circle cx="108" cy="142" r="6" fill="currentColor"/>
  <text x="108" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">i</text>
  <circle cx="232" cy="92" r="6" fill="currentColor"/>
  <text x="232" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">j</text>
  <path d="M 155 98 A 20 20 0 0 1 187 104" fill="none" stroke="#f59e0b" stroke-width="1.8" marker-end="url(#ct-n3l-amber)"/>
  <text x="171" y="82" text-anchor="middle" font-size="10" font-weight="700" fill="#f59e0b">couple τ<tspan dy="2.5" font-size="8">int</tspan><tspan dy="-2.5"> ≠ 0</tspan></text>
  <rect x="24" y="176" width="290" height="36" rx="6" fill="#f59e0b" fill-opacity="0.1" stroke="#f59e0b" stroke-width="1"/>
  <text x="169" y="191" text-anchor="middle" font-size="10.2" font-weight="700" fill="#f59e0b">F<tspan dy="2.5" font-size="8">ji</tspan><tspan dy="-2.5"> + F</tspan><tspan dy="2.5" font-size="8">ij</tspan><tspan dy="-2.5"> = 0  (P conserved)</tspan></text>
  <text x="169" y="206" text-anchor="middle" font-size="9.8" fill="currentColor" opacity="0.88">r<tspan dy="2.5" font-size="8">ij</tspan><tspan dy="-2.5"> × F</tspan><tspan dy="2.5" font-size="8">ji</tspan><tspan dy="-2.5"> ≠ 0  (internal torque survives)</tspan></text>
  <rect x="350" y="8" width="322" height="216" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
  <text x="511" y="29" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Strong 3rd Law (Collinear / Central)</text>
  <line x1="436" y1="145" x2="586" y2="87" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.55"/>
  <line x1="436" y1="145" x2="486" y2="126" stroke="#10b981" stroke-width="2.2" marker-end="url(#ct-n3l-green)"/>
  <text x="478" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10b981">F<tspan dy="3" font-size="8.5">ji</tspan><tspan dy="-3"/></text>
  <line x1="586" y1="87" x2="536" y2="106" stroke="#10b981" stroke-width="2.2" marker-end="url(#ct-n3l-green)"/>
  <text x="546" y="86" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10b981">F<tspan dy="3" font-size="8.5">ij</tspan><tspan dy="-3"/></text>
  <circle cx="436" cy="145" r="6" fill="currentColor"/>
  <text x="436" y="163" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">i</text>
  <circle cx="586" cy="87" r="6" fill="currentColor"/>
  <text x="586" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">j</text>
  <text x="511" y="62" text-anchor="middle" font-size="10.2" font-weight="700" fill="#10b981">Collinear along r<tspan dy="2.5" font-size="8">ij</tspan><tspan dy="-2.5">  ⇒  τ</tspan><tspan dy="2.5" font-size="8">int</tspan><tspan dy="-2.5"> = 0</tspan></text>
  <rect x="366" y="176" width="290" height="36" rx="6" fill="#10b981" fill-opacity="0.1" stroke="#10b981" stroke-width="1"/>
  <text x="511" y="191" text-anchor="middle" font-size="10.2" font-weight="700" fill="#10b981">F<tspan dy="2.5" font-size="8">ji</tspan><tspan dy="-2.5"> + F</tspan><tspan dy="2.5" font-size="8">ij</tspan><tspan dy="-2.5"> = 0  AND  r</tspan><tspan dy="2.5" font-size="8">ij</tspan><tspan dy="-2.5"> × F</tspan><tspan dy="2.5" font-size="8">ji</tspan><tspan dy="-2.5"> = 0</tspan></text>
  <text x="511" y="206" text-anchor="middle" font-size="9.8" fill="currentColor" opacity="0.88">Both total P and total L conserved</text>
</svg>

| Form of 3rd Law | Mathematical Condition | What Cancels | Resulting System Law |
| :--- | :--- | :--- | :--- |
| **Weak Form** | $\vec{F}_{ji} = -\vec{F}_{ij}$ *(equal & opposite, arbitrary line of action)* | Pairwise internal forces: $\sum_{i \ne j} \vec{F}_{ji} = \vec{0}$ | $M\ddot{\vec{R}} = \dot{\vec{P}} = \vec{F}^{(e)}$ $\implies$ **Total $\vec{P}$ conserved** when $\vec{F}^{(e)} = \vec{0}$, but **internal couple survives** ($\dot{\vec{L}} \ne \vec{0}$ even if $\vec{N}^{(e)} = \vec{0}$) |
| **Strong Form** | $\vec{F}_{ji} = -\vec{F}_{ij}$ **and** $\vec{F}_{ji} \parallel \vec{r}_{ij}$ *(collinear / central forces, $\theta = 0$ or $\pi$)* | Pairwise internal forces **and** internal torques ($\vec{r}_{ij} \times \vec{F}_{ji} = \vec{0}$) | $\dot{\vec{L}} = \vec{N}^{(e)} = \sum_i \vec{r}_i \times \vec{F}_i^{(e)}$ $\implies$ **Total $\vec{L}$ conserved** when $\vec{N}^{(e)} = \vec{0}$ |

- **Physical intuition (Lecture 3):** Under only the weak third law, equal-and-opposite off-line internal pushes cancel linearly (zero net force, so the CM does not translate), yet form a net **internal couple** that would spin the isolated system with $\vec{N}^{(e)} = \vec{0}$. Only collinear (central) forces eliminate that self-torque.
- **Electromagnetism caveat (Goldstein §1.2):** Gravity and electrostatic forces obey the **strong** form. Magnetic Lorentz forces between moving charges can violate the strong (and even weak) form for the particles alone — total momentum and angular momentum are restored only when the **electromagnetic field's** momentum and angular momentum are included.

### 5.3 Total Kinetic Energy & Center-of-Mass Decomposition

The total kinetic energy of the $N$-particle system is:
$$T = \frac{1}{2}\sum_{i=1}^{N} m_i v_i^2 = \frac{1}{2}\sum_{i=1}^{N} m_i (\vec{v}_i \cdot \vec{v}_i)$$

To separate bulk motion of the system as a whole from internal motion of particles *inside* the system, write each particle's position relative to the center of mass $\vec{R}$:
$$\vec{r}_i = \vec{R} + \vec{r}_i'$$

<svg viewBox="0 0 560 220" width="560" height="220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vector triangle showing particle i position r_i decomposed into center of mass position R plus relative position r_i prime">
  <defs>
    <marker id="ct-cm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="ct-cm-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
    <marker id="ct-cm-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
    </marker>
    <marker id="ct-cm-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
    </marker>
  </defs>
  <path d="M 278 66 C 318 22, 434 18, 474 56 C 512 92, 496 168, 424 184 C 350 200, 268 176, 256 128 C 248 96, 256 84, 278 66 Z" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.32" stroke-width="1.4" stroke-dasharray="5 4"/>
  <text x="458" y="168" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.72">N-particle system</text>
  <circle cx="294" cy="90" r="3" fill="currentColor" opacity="0.32"/>
  <circle cx="372" cy="154" r="3" fill="currentColor" opacity="0.32"/>
  <circle cx="458" cy="116" r="3" fill="currentColor" opacity="0.32"/>
  <circle cx="352" cy="64" r="3" fill="currentColor" opacity="0.32"/>
  <line x1="64" y1="184" x2="146" y2="184" stroke="currentColor" stroke-width="1.3" opacity="0.55" marker-end="url(#ct-cm-arr)"/>
  <line x1="64" y1="184" x2="64" y2="112" stroke="currentColor" stroke-width="1.3" opacity="0.55" marker-end="url(#ct-cm-arr)"/>
  <circle cx="64" cy="184" r="4" fill="currentColor"/>
  <text x="52" y="198" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">O</text>
  <line x1="64" y1="184" x2="309" y2="124" stroke="#f59e0b" stroke-width="2.2" marker-end="url(#ct-cm-amber)"/>
  <text x="196" y="172" text-anchor="middle" font-size="12.5" font-weight="700" fill="#f59e0b">R</text>
  <text x="196" y="185" text-anchor="middle" font-size="9.5" fill="#f59e0b">(CM position)</text>
  <line x1="324" y1="119" x2="424" y2="70" stroke="#10b981" stroke-width="2.2" marker-end="url(#ct-cm-green)"/>
  <text x="394" y="110" text-anchor="middle" font-size="12.5" font-weight="700" fill="#10b981">r'<tspan dy="3" font-size="9.5">i</tspan><tspan dy="-3"/></text>
  <text x="398" y="124" text-anchor="middle" font-size="9.5" fill="#10b981">(relative to CM)</text>
  <line x1="64" y1="184" x2="423" y2="69" stroke="#3b82f6" stroke-width="2.2" marker-end="url(#ct-cm-blue)"/>
  <text x="218" y="108" text-anchor="middle" font-size="12.5" font-weight="700" fill="#3b82f6">r<tspan dy="3" font-size="9.5">i</tspan><tspan dy="-3"> = R + r'</tspan><tspan dy="3" font-size="9.5">i</tspan><tspan dy="-3"/></text>
  <circle cx="318" cy="122" r="5.5" fill="#f59e0b"/>
  <text x="314" y="141" text-anchor="middle" font-size="11" font-weight="700" fill="#f59e0b">CM</text>
  <circle cx="432" cy="66" r="5.5" fill="#3b82f6"/>
  <text x="444" y="56" text-anchor="start" font-size="11.5" font-weight="700" fill="#3b82f6">i (m<tspan dy="3" font-size="9">i</tspan><tspan dy="-3">)</tspan></text>
</svg>

Differentiating with respect to time gives the velocity decomposition $\vec{v}_i = \dot{\vec{r}}_i = \dot{\vec{R}} + \dot{\vec{r}}_i'$, so:
$$\vec{v}_i \cdot \vec{v}_i = \left(\dot{\vec{R}} + \dot{\vec{r}}_i'\right) \cdot \left(\dot{\vec{R}} + \dot{\vec{r}}_i'\right) = \dot{\vec{R}}^2 + 2\,\dot{\vec{R}} \cdot \dot{\vec{r}}_i' + \dot{\vec{r}}_i'^2$$

*(Lecture 3 ended right here at the bell; completing the final two lines from Goldstein §1.2 gives König's theorem:)*

Substituting into $T = \frac{1}{2}\sum_i m_i (\vec{v}_i \cdot \vec{v}_i)$:
$$T = \frac{1}{2}\left(\sum_{i=1}^{N} m_i\right)\dot{\vec{R}}^2 + \dot{\vec{R}} \cdot \left(\sum_{i=1}^{N} m_i \dot{\vec{r}}_i'\right) + \frac{1}{2}\sum_{i=1}^{N} m_i \dot{\vec{r}}_i'^2$$

By definition of the center of mass, the mass-weighted relative position vanishes identically, so its time derivative vanishes too:
$$\sum_{i=1}^{N} m_i \vec{r}_i' = \sum_{i=1}^{N} m_i (\vec{r}_i - \vec{R}) = M\vec{R} - M\vec{R} = \vec{0} \implies \sum_{i=1}^{N} m_i \dot{\vec{r}}_i' = \vec{0}$$

Hence the cross term drops out completely, leaving **König's theorem**:
$$T = \underbrace{\frac{1}{2}M\dot{\vec{R}}^2}_{T_{\text{CM}} \text{ (translation of CM)}} + \underbrace{\frac{1}{2}\sum_{i=1}^{N} m_i \dot{\vec{r}}_i'^2}_{T_{\text{rel}} \text{ (motion about CM)}}$$

> [!warning] Rigor Catch — Total Energy of a System of Particles
> Unlike linear momentum and angular momentum, **internal forces do NOT cancel in the work–energy theorem** in general: $\vec{F}_{ji} \cdot d\vec{r}_i + \vec{F}_{ij} \cdot d\vec{r}_j = \vec{F}_{ji} \cdot d\vec{r}_{ij} \ne 0$ whenever the separation $r_{ij}$ changes (e.g., two masses connected by a stretching spring). Total mechanical energy is conserved only when **both** external and internal potential energies are included:
> $$E = T + V_{\text{ext}} + V_{\text{int}} = \text{const}$$
> Internal work vanishes identically only for a **rigid body**, where every pairwise distance $r_{ij}$ is fixed ($d\vec{r}_{ij} \perp \vec{r}_{ij}$).

### Up Next (Lecture 4 Preview)

- Finishing the CM kinetic energy & work–energy theorem for $N$-particle systems (and CM decomposition of total angular momentum $\vec{L} = \vec{R} \times M\dot{\vec{R}} + \sum_i \vec{r}_i' \times m_i \dot{\vec{r}}_i'$), followed by **Constraints** (holonomic vs. non-holonomic, scleronomic vs. rheonomic, degrees of freedom, and the two difficulties constraints create in Newtonian mechanics).

---

## Related

- [[00 Classical Mechanics|Classical Mechanics]]
- [[Newtonian Foundations and Reference Frames]]
- [[Introduction to Lagrangian Mechanics]]
- [[Classical Mechanics Terminology and Notation]]
