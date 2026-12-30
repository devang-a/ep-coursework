---
type: concept
course: MA1012E
semester: S2
tags:
  - nitc/sem2
  - course/ma1012e
  - topic/terminology
  - topic/notation
status: active
---

# Terminology and Notation Primer

> [!info] Read This Before Watching Videos
> A plain-English decoder for every symbol, quantifier, and piece of math jargon used across the [MA1012E YouTube Playlist](https://www.youtube.com/playlist?list=PLN7lwrxi_8zQ) ([[Semester 2 YouTube Playlists]]) and the 4 NITC syllabus units (**Sequences & Series → ODEs → Vector Spaces → Eigenvalues & Systems**).

---

## 1. Universal Math Shorthand & Symbols

Videos and textbooks flash these constantly without stopping to explain them:

| Symbol | Spoken As | Plain-English Meaning |
| :--- | :--- | :--- |
| $\forall$ | "for all" / "for every" | Statement must hold for every value in the set (no exceptions). |
| $\exists$, $\exists!$ | "there exists" / "exists a unique" | At least one value works; with `!`, **exactly one** value works. |
| $\in, \notin$ | "in" / "not in" | Element membership, e.g. $x \in \mathbb{R}$ means "$x$ is a real number". |
| $\implies, \iff$ | "implies" / "if and only if (iff)" | $\implies$ is one-way; $\iff$ means both sides are logically equivalent (two-way). |
| $:=$ or $\equiv$ | "is defined as" | Introducing a new name/symbol, not solving an equation. |
| $\mathbb{N}, \mathbb{Z}, \mathbb{Q}, \mathbb{R}, \mathbb{C}$ | Number sets | Natural $\{1,2,\dots\}$, Integers, Rationals, Reals, Complex numbers. |
| $\mathbb{R}^n$ | "$n$-dimensional real space" | All column vectors of $n$ real numbers $(x_1, x_2, \dots, x_n)^T$. |
| $\varepsilon, \delta$ | "epsilon, delta" | Arbitrarily small positive tolerances ($\varepsilon > 0$) used in rigorous limit/convergence definitions. |
| **w.r.t. / s.t. / i.e.** | Abbreviations | "with respect to" / "such that" / "that is". |
| $A^T, A^{-1}, \det(A)$ | Matrix ops | Transpose (flip rows & cols), Inverse ($AA^{-1}=I$), Determinant (scalar test for invertibility: invertible $\iff \det A \ne 0$). |

---

## 2. Unit 1 — Sequences, Series & Fourier Series

| Term / Symbol | Plain-English Meaning |
| :--- | :--- |
| **Sequence $\{a_n\}$ or $(a_n)_{n=1}^\infty$** | An ordered infinite list of numbers $a_1, a_2, a_3, \dots$ indexed by $n$. |
| **Convergent vs. Divergent Sequence** | **Convergent:** terms get arbitrarily close to a single finite number $L$ ($\lim_{n\to\infty} a_n = L$). **Divergent:** blows up to $\pm\infty$ or **oscillates** without settling (e.g., $(-1)^n$). |
| **Monotonic & Bounded** | **Monotonic:** only ever goes up ($a_{n+1} \ge a_n$) or only goes down. **Bounded:** trapped between two finite walls $m \le a_n \le M$. Key theorem: *every bounded monotonic sequence converges*. |
| **Cauchy Sequence** | Terms get arbitrarily close **to each other** ($\lvert a_m - a_n\rvert < \varepsilon$ for large $m,n$). In $\mathbb{R}$, *Cauchy $\iff$ Convergent* (lets you prove convergence without knowing the limit $L$). |
| **Infinite Series $\sum_{n=1}^\infty a_n$** | The **running sum** of a sequence. Its convergence is defined as the limit of its **partial sums** $S_N = \sum_{n=1}^N a_n$. *(Trap: $a_n \to 0$ is necessary, NOT sufficient — e.g. $\sum 1/n$ diverges!)* |
| **Absolute vs. Conditional Convergence** | **Absolutely convergent:** $\sum \lvert a_n \rvert$ converges (strongest kind — you can rearrange terms safely). **Conditionally convergent:** $\sum a_n$ converges, but $\sum \lvert a_n \rvert$ diverges (e.g. $\sum (-1)^{n+1}/n$). |
| **Power Series & Radius of Convergence ($R$)** | Infinite polynomial $\sum c_n (x - x_0)^n$. Converges for $\lvert x - x_0\rvert < R$, diverges for $\lvert x - x_0\rvert > R$; endpoints $x_0 \pm R$ must be checked separately. |
| **Taylor / Maclaurin Series & Remainder $R_n(x)$** | Approximating $f(x)$ by a power series around $x_0$ (**Maclaurin** = special case $x_0 = 0$). **Lagrange remainder** $R_n(x)$ is the exact truncation error after $n$ terms. |
| **Periodic Function ($f(x+T) = f(x)$)** | Repeats every period $T$. **Even:** $f(-x)=f(x)$ (cosine terms only). **Odd:** $f(-x)=-f(x)$ (sine terms only). |
| **Fourier Series & Dirichlet Conditions** | Decomposing a periodic function into $\frac{a_0}{2} + \sum (a_n \cos + b_n \sin)$. **Dirichlet conditions** guarantee convergence: at a jump discontinuity $x_0$, the series converges to the **midpoint** $\frac{1}{2}[f(x_0^+) + f(x_0^-)]$. |
| **Half-Range Expansion** | Given $f(x)$ only on $[0, L]$, you artificially mirror it as an even function (**cosine series**) or odd function (**sine series**) on $[-L, L]$. |

---

## 3. Unit 2 — Ordinary Differential Equations (ODEs)

| Term / Symbol | Plain-English Meaning |
| :--- | :--- |
| **Order vs. Degree** | **Order:** highest derivative present ($y'' \implies$ 2nd order). **Degree:** power of that highest derivative after clearing radicals/fractions. |
| **Linear vs. Non-linear ODE** | **Linear:** $y, y', y''$ appear only to the 1st power and never multiplied together (coefficients may depend on $x$). **Non-linear:** anything like $y^2$, $y y'$, or $\sin y$. |
| **Homogeneous vs. Non-homogeneous** | For a linear ODE $a_2 y'' + a_1 y' + a_0 y = r(x)$: **homogeneous** means $r(x) = 0$; **non-homogeneous** means $r(x) \ne 0$ (a "forcing" term). |
| **IVP (Initial Value Problem)** | An ODE plus values of $y, y', \dots$ at a single starting point $x_0$ (pins down the arbitrary constants $c_1, c_2$). |
| **Integrating Factor ($\mu(x)$)** | A multiplier $\mu(x) = e^{\int P(x)\,dx}$ that turns a messy 1st-order linear ODE $y' + P(x)y = Q(x)$ into an exact product-rule derivative $(\mu y)' = \mu Q$. |
| **Exact ODE ($M\,dx + N\,dy = 0$)** | Left side is the total differential $df$ of some function $f(x,y)$; test is $\dfrac{\partial M}{\partial y} = \dfrac{\partial N}{\partial x}$. |
| **Picard–Lindelöf (Existence & Uniqueness)** | Guarantees an IVP $y' = f(x,y)$ has a **unique** local solution if both $f$ and $\partial f/\partial y$ are continuous near $(x_0, y_0)$. |
| **Characteristic / Auxiliary Equation** | Plugging $y = e^{rx}$ into a constant-coefficient homogeneous ODE turns derivatives into powers of $r$ (e.g. $r^2 + br + c = 0$). |
| **Cauchy–Euler (Equidimensional) ODE** | Form $a x^2 y'' + b x y' + c y = r(x)$ where the power of $x$ matches the derivative order. Solved with $y = x^m$ (or $x = e^t$). |
| **Fundamental System & Wronskian $W(y_1, y_2)$** | Two **linearly independent** solutions $\{y_1, y_2\}$ whose combinations give every homogeneous solution. **Wronskian** $W = \det\begin{pmatrix}y_1 & y_2\\ y_1' & y_2'\end{pmatrix} \ne 0$ certifies independence. |
| **$y_h$ (or $y_c$) vs. $y_p$** | General solution of a non-homogeneous linear ODE is $y = y_h + y_p$: **$y_h$** = homogeneous (complementary) solution, **$y_p$** = any one particular solution matching $r(x)$. |
| **Undetermined Coefficients vs. Variation of Parameters** | Two methods to find $y_p$. **Undetermined coeff:** educated guess (works only for constant coeff + simple $r(x)$ like polynomials, $e^{ax}, \sin/\cos$). **Variation of parameters:** general formula using $W(y_1, y_2)$ (works for *any* $r(x)$). |

---

## 4. Unit 3 — Linear Systems & Vector Spaces

| Term / Symbol | Plain-English Meaning |
| :--- | :--- |
| **Consistent vs. Inconsistent System** | $A\mathbf{x} = \mathbf{b}$ is **consistent** if at least one solution exists (unique or infinitely many); **inconsistent** if zero solutions exist. |
| **REF / RREF & Pivots** | **Row Echelon Form (REF)** / **Reduced REF:** staircase form after Gaussian elimination. **Pivots** are the first nonzero entries in each row; columns without pivots give **free variables**. |
| **Rank & Nullity** | **Rank** $\text{rank}(A)$ = number of pivots = dimension of row/column space. **Nullity** $\text{nullity}(A)$ = number of free variables = dimension of solution space of $A\mathbf{x} = \mathbf{0}$. |
| **Rank–Nullity Theorem** | For an $m \times n$ matrix (or linear map $T: V \to W$): $\text{rank} + \text{nullity} = n$ (the number of columns / $\dim V$). |
| **Vector Space & Subspace** | **Vector space:** any set where you can add elements and scale by scalars following 8 standard axioms (not just arrows — polynomials and functions count too!). **Subspace:** a subset containing $\mathbf{0}$ that stays closed under addition and scalar multiplication. |
| **Linear Combination & Span** | **Linear combination:** $c_1 \mathbf{v}_1 + \dots + c_k \mathbf{v}_k$. **Span:** the entire set of all possible linear combinations of those vectors. |
| **Linearly Independent (LI)** | No vector in the set is redundant: $c_1\mathbf{v}_1 + \dots + c_k\mathbf{v}_k = \mathbf{0} \implies$ all $c_i = 0$. |
| **Basis & Dimension ($\dim V$)** | **Basis:** a minimal spanning set (both LI and spans $V$) — every vector has **unique** coordinates in it. **Dimension:** the number of vectors in any basis of $V$. |
| **Linear Transformation $T: V \to W$** | A map preserving addition and scaling: $T(a\mathbf{u} + b\mathbf{v}) = aT(\mathbf{u}) + bT(\mathbf{v})$. |
| **Kernel ($\ker T$) & Range ($\text{im } T$)** | **Kernel (null space):** inputs sent to $\mathbf{0}$ ($\{\mathbf{v}: T(\mathbf{v})=\mathbf{0}\}$). **Range (image):** all reachable outputs in $W$. |
| **Matrix Representation $[T]_B^C$** | The matrix whose columns are the $C$-coordinates of $T(\mathbf{b}_1), T(\mathbf{b}_2), \dots$ where $B$ is the input basis and $C$ is the output basis. |

---

## 5. Unit 4 — Eigenvalues, Diagonalisation & ODE Systems

| Term / Symbol | Plain-English Meaning |
| :--- | :--- |
| **Eigenvalue ($\lambda$) & Eigenvector ($\mathbf{v} \ne \mathbf{0}$)** | A nonzero direction $\mathbf{v}$ that matrix $A$ only **stretches/flips** without rotating: $A\mathbf{v} = \lambda \mathbf{v}$. Found via $\det(A - \lambda I) = 0$ (**characteristic polynomial**). |
| **Eigenspace ($E_\lambda$)** | The subspace of all eigenvectors for a given $\lambda$ (plus $\mathbf{0}$), i.e. $\ker(A - \lambda I)$. |
| **Algebraic vs. Geometric Multiplicity (AM vs. GM)** | **AM:** how many times $\lambda$ repeats as a root of $\det(A - \lambda I) = 0$. **GM:** $\dim E_\lambda$ (number of LI eigenvectors for $\lambda$). Always $1 \le \text{GM} \le \text{AM}$. |
| **Diagonalisable Matrix** | $A = P D P^{-1}$ where $D$ is diagonal (eigenvalues) and columns of $P$ are eigenvectors. Possible **iff** $\text{GM} = \text{AM}$ for every eigenvalue (i.e., $n$ LI eigenvectors exist). |
| **Cayley–Hamilton Theorem** | Every square matrix satisfies its own characteristic polynomial $p(A) = 0$ (used to compute $A^{-1}$ and high powers $A^k$ fast). |
| **Symmetric / Skew-Symmetric / Orthogonal** | **Symmetric:** $A^T = A$ (always has real eigenvalues and an **orthogonal** eigenbasis!). **Skew-symmetric:** $A^T = -A$. **Orthogonal:** $Q^T Q = I$ (i.e. $Q^{-1} = Q^T$; columns are orthonormal). |
| **Quadratic Form ($\mathbf{x}^T A \mathbf{x}$)** | Pure degree-2 homogeneous polynomial (e.g. $3x^2 + 4xy + 5y^2$) written with a symmetric matrix $A$. **Principal axes transformation** rotates coordinates ($\mathbf{x} = Q\mathbf{y}$) to kill all cross-terms ($xy$). |
| **System of 1st-Order ODEs ($\mathbf{y}' = A\mathbf{y}$)** | Coupled ODEs solved in one shot by finding eigenpairs $(\lambda_i, \mathbf{v}_i)$ of $A$: $\mathbf{y}(t) = \sum c_i e^{\lambda_i t} \mathbf{v}_i$. |

## Related

- [[00 Mathematics II|Mathematics II (MA1012E)]]
- [[Sequences and Series Basics]]
- [[PYQ & Tutorial Exam Audit]]
