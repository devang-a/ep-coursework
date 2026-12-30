---
type: concept
course: PH1111E
semester: S2
tags:
  - nitc/sem2
  - course/ph1111e
  - topic/terminology
  - topic/notation
status: active
---

# Terminology and Notation Primer

> [!info] Read This Before Watching Videos
> A plain-English decoder for every symbol, derivative convention, and piece of Goldstein / Landau–Lifshitz jargon used across the [PH1111E YouTube Playlist](https://www.youtube.com/playlist?list=PLV1HaiUjHoqk) ([[Semester 2 YouTube Playlists]]): **Lagrangian → Central Forces → Hamiltonian & Phase Space → Coupled Oscillations → Special Relativity**.

---

## 1. Universal Derivative & Index Conventions

| Symbol | Spoken As | Plain-English Meaning |
| :--- | :--- | :--- |
| $\dot{q}, \ddot{q}$ | "q-dot, q-double-dot" | Total time derivatives: $\dot{q} = \dfrac{dq}{dt}$ (generalized velocity), $\ddot{q} = \dfrac{d^2 q}{dt^2}$ (generalized acceleration). |
| $\dfrac{\partial L}{\partial q_i}$ vs. $\dfrac{d}{dt}\!\left(\dfrac{\partial L}{\partial \dot{q}_i}\right)$ | Partial vs. total time derivative | **Partial $\partial$:** treat $q_i, \dot{q}_i, t$ as **independent variables** (hold the others fixed). **Total $d/dt$:** differentiate everything that depends on $t$ via the chain rule. |
| $\delta q, \delta S$ | "variation of $q$, variation of $S$" | Virtual/variational change comparing two slightly different paths $q(t)$ and $q(t)+\delta q(t)$ at the **same** time $t$ (with endpoints fixed: $\delta q(t_1)=\delta q(t_2)=0$). |
| $q_i$ ($i = 1,\dots,s$) | Generalized coordinates | Any $s$ independent coordinates (lengths, angles, etc.) describing the system; $s$ is the number of degrees of freedom. |
| $p_i \equiv \dfrac{\partial L}{\partial \dot{q}_i}$ | Generalized (canonical) momentum | Conjugate momentum paired with $q_i$ — not always $mv$ (for an angle $\theta$, $p_\theta$ is angular momentum; in a magnetic field, $p = mv + qA$). |
| $\delta_{ij}$ | Kronecker delta | Equals $1$ if $i = j$, and $0$ if $i \ne j$ (the identity matrix in index notation). |

---

## 2. Lagrangian Formulation & Variational Mechanics *(Goldstein Ch. 1–2)*

| Term / Symbol | Plain-English Meaning |
| :--- | :--- |
| **Configuration Space** | The $s$-dimensional space whose axes are the generalized coordinates $(q_1, \dots, q_s)$; the system's motion is a single curve $q(t)$ through it. |
| **Holonomic vs. Non-holonomic Constraint** | **Holonomic:** expressible as an algebraic equation $f(\mathbf{r}_1,\dots,\mathbf{r}_N, t) = 0$ (reduces DOF). **Non-holonomic:** inequalities (gas in a box) or non-integrable velocity constraints (rolling without slipping in 3D). |
| **Scleronomic vs. Rheonomic** | **Scleronomic:** constraint does *not* depend explicitly on time $t$ (fixed wire). **Rheonomic:** *does* depend on $t$ (moving bead/platform). |
| **Degrees of Freedom (DOF, $s$)** | Minimum independent coordinates needed: $s = 3N - k$ for $N$ particles with $k$ independent holonomic constraints. |
| **Virtual Displacement ($\delta \mathbf{r}_i$)** | Infinitesimal, instantaneous ($\delta t = 0$) shift consistent with the constraints frozen at time $t$. **D'Alembert's Principle** says constraint forces do zero virtual work ($\sum \mathbf{f}_i^{(c)}\cdot\delta\mathbf{r}_i = 0$). |
| **Functional $S[q]$** | A "function of a function": takes an entire path $q(t)$ as input and outputs a single number (e.g., action $S = \int_{t_1}^{t_2} L\,dt$). |
| **Hamilton's Principle (Stationary Action)** | The true physical path makes the action stationary ($\delta S = 0$), which directly yields the **Euler–Lagrange equation**: $\dfrac{d}{dt}\dfrac{\partial L}{\partial \dot{q}_i} - \dfrac{\partial L}{\partial q_i} = 0$. |
| **Lagrange Multiplier ($\lambda$)** | Extra unknown variable added to $L$ to enforce a constraint equation *explicitly* when you actually want to calculate the constraint force (e.g., normal force where a particle leaves a sphere). |
| **Cyclic (Ignorable) Coordinate** | A coordinate $q_k$ that does **not** appear in $L$ (though $\dot{q}_k$ can!). Immediately implies its conjugate momentum $p_k = \partial L/\partial \dot{q}_k$ is **conserved**. |
| **Noether's Theorem** | Every continuous **symmetry** of $L$ produces a **conserved quantity** (time translation $\to$ energy; space translation $\to$ linear momentum; rotation $\to$ angular momentum). |

---

## 3. Central Forces & Scattering *(Goldstein Ch. 3)*

| Term / Symbol | Plain-English Meaning |
| :--- | :--- |
| **Reduced Mass ($\mu$)** | Converts a two-body problem ($m_1, m_2$) into an equivalent one-body problem in the center-of-mass frame: $\mu = \dfrac{m_1 m_2}{m_1 + m_2}$. |
| **Effective Potential ($V_{\text{eff}}(r)$)** | $V_{\text{eff}}(r) = V(r) + \dfrac{\ell^2}{2\mu r^2}$. Bundles the **centrifugal barrier** ($\ell^2/2\mu r^2$) with $V(r)$ so radial motion looks like a 1D ball rolling on a hill. |
| **Apsidal Points / Turning Points** | Minimum and maximum radii ($r_{\min}, r_{\max}$) where radial speed $\dot{r} = 0$, i.e. $E = V_{\text{eff}}(r)$. |
| **Eccentricity ($e$)** | Shape parameter of a Kepler orbit: $e = 0$ (circle), $0 < e < 1$ (ellipse), $e = 1$ (parabola), $e > 1$ (hyperbola). |
| **Impact Parameter ($b$)** | Perpendicular offset between an incoming particle's initial velocity line and the scattering center. |
| **Differential Cross-Section ($\dfrac{d\sigma}{d\Omega}$)** | Effective target area per unit solid angle that deflects particles into angle $\theta$: $\dfrac{d\sigma}{d\Omega} = \dfrac{b}{\sin\theta}\left\lvert\dfrac{db}{d\theta}\right\rvert$. |

---

## 4. Hamiltonian Mechanics, Canonical Transforms & Poisson Brackets *(Goldstein Ch. 8–9)*

| Term / Symbol | Plain-English Meaning |
| :--- | :--- |
| **Legendre Transform & Hamiltonian ($H$)** | Trades velocity variables $\dot{q}_i$ for momentum variables $p_i$: $H(q, p, t) = \sum p_i \dot{q}_i - L$. *(Equals total energy $T + V$ **only** when constraints are scleronomic and $V$ is velocity-independent!)* |
| **Phase Space** | The $2s$-dimensional space of all $(q_1,\dots,q_s, p_1,\dots,p_s)$. Unlike configuration space, phase-space trajectories **never cross** (uniqueness of Hamilton's 1st-order equations). |
| **Hamilton's Equations** | $2s$ first-order ODEs replacing $s$ second-order Euler–Lagrange equations: $\dot{q}_i = \dfrac{\partial H}{\partial p_i}$, $\dot{p}_i = -\dfrac{\partial H}{\partial q_i}$. |
| **Poisson Bracket $\{A, B\}$** | $\{A, B\} = \sum_i \left(\dfrac{\partial A}{\partial q_i}\dfrac{\partial B}{\partial p_i} - \dfrac{\partial A}{\partial p_i}\dfrac{\partial B}{\partial q_i}\right)$. Gives time evolution $\dfrac{dA}{dt} = \{A, H\} + \dfrac{\partial A}{\partial t}$, so $A$ is conserved iff $\{A, H\} = 0$ (for time-independent $A$). |
| **Fundamental Brackets** | $\{q_i, q_j\} = 0$, $\{p_i, p_j\} = 0$, $\{q_i, p_j\} = \delta_{ij}$. (Direct classical ancestor of quantum commutators $[\hat{q}, \hat{p}] = i\hbar$.) |
| **Canonical Transformation (CT)** | Change of phase-space variables $(q, p) \to (Q, P)$ that **preserves the form of Hamilton's equations**. Tested via fundamental Poisson brackets: $\{Q, P\}_{q,p} = 1$ (for 1 DOF). |
| **Generating Function ($F_1, F_2, F_3, F_4$)** | A bridge function mixing one old variable and one new variable (e.g., $F_1(q, Q, t)$ or $F_2(q, P, t)$) whose partial derivatives define a guaranteed canonical transformation. |
| **Liouville's Theorem** | Volume of a cloud of points in phase space stays **constant** as it evolves in time (phase-space flow is incompressible). |

---

## 5. Coupled Oscillations & Normal Modes *(Goldstein Ch. 6)*

| Term / Symbol | Plain-English Meaning |
| :--- | :--- |
| **Small-Oscillation Approximation** | Taylor-expanding $V(q)$ around a stable equilibrium $q_0$ to quadratic order: $T = \frac{1}{2}\dot{\boldsymbol{\eta}}^T \mathbf{T} \dot{\boldsymbol{\eta}}$ and $V = \frac{1}{2}\boldsymbol{\eta}^T \mathbf{V} \boldsymbol{\eta}$ (where $\eta_i = q_i - q_{i0}$). |
| **Secular / Characteristic Equation** | $\det(\mathbf{V} - \omega^2 \mathbf{T}) = 0$. Its roots $\omega_\alpha$ are the **normal frequencies**. |
| **Normal Modes & Normal Coordinates ($Q_\alpha$)** | Collective oscillation patterns where **every** mass oscillates at the *exact same* frequency $\omega_\alpha$ and phase. In normal coordinates, coupled equations decouple into independent simple harmonic oscillators. |

---

## 6. Special Relativity & Four-Vectors *(Goldstein Ch. 7)*

| Term / Symbol | Plain-English Meaning |
| :--- | :--- |
| **Inertial Frame** | Non-accelerating reference frame where Newton's 1st law holds. |
| **$\beta$ and $\gamma$ (Lorentz Factor)** | $\beta = \dfrac{v}{c}$ (speed as a fraction of $c$) and $\gamma = \dfrac{1}{\sqrt{1 - \beta^2}} \ge 1$. |
| **Proper Time ($\tau$) & Proper Length ($L_0$)** | Time measured by a clock **moving with** the object ($d\tau = dt/\gamma$, always the shortest time); length measured in the object's **rest frame** (always the longest length). |
| **Spacetime Interval ($ds^2$)** | Lorentz-invariant separation between two events: $ds^2 = c^2 dt^2 - dx^2 - dy^2 - dz^2$ (using $+,-,-,-$ signature; check if a video uses $-,+,+,+$). **Timelike** ($ds^2>0$: causally connected), **Lightlike/Null** ($ds^2=0$: light ray), **Spacelike** ($ds^2<0$: no causal link). |
| **Four-Vector ($A^\mu$)** | 4-component relativistic vector transforming via Lorentz matrices: position $x^\mu = (ct, \mathbf{r})$, four-velocity $u^\mu = \gamma(c, \mathbf{v})$, four-momentum $p^\mu = (E/c, \mathbf{p})$. |
| **Contravariant ($A^\mu$) vs. Covariant ($A_\mu$)** | Upper index = standard components $(A^0, \mathbf{A})$; lower index = metric-flipped $(A^0, -\mathbf{A})$ so the invariant dot product is $A_\mu A^\mu = (A^0)^2 - \lvert\mathbf{A}\rvert^2$. |
| **Einstein Summation Convention** | Any index repeated once **up** and once **down** (like $A_\mu B^\mu$ or $\Lambda^\mu{}_\nu x^\nu$) is automatically summed over $\mu = 0,1,2,3$ without writing $\sum$. |
| **Minkowski Metric ($\eta_{\mu\nu}$)** | Diagonal matrix $\text{diag}(1,-1,-1,-1)$ (or $\text{diag}(-1,1,1,1)$) that raises/lowers indices and defines spacetime dot products. |

## Related

- [[00 Classical Mechanics|Classical Mechanics (PH1111E)]]
- [[Newtonian Foundations and Reference Frames]]
- [[Introduction to Lagrangian Mechanics]]
