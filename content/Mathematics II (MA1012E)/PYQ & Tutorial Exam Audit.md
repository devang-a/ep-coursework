---
type: exam-audit
course: MA1012E
semester: S2
tags:
  - nitc/sem2
  - course/ma1012e
  - exam-prep
status: active
---

# PYQ & Tutorial Exam Audit — Mathematics II (`MA1012E`)

Audit of all 12 PDFs downloaded from the NITC CSEA Drive into `EP COURSEWORK REFERENCES/01 Courses/Mathematics II (MA1012E)/` against the official `MA1012E` syllabus and the [30-video YouTube playlist](https://www.youtube.com/playlist?list=PLN7lwrxi_8zQ).

---

## 1. Curriculum Split: What to Use vs. Skip

- **Exact `MA1012E` (2023 Curriculum) — Study Everything Here:**
  - `Midsem_2023-24.pdf` (Feb 2024 scheme of evaluation)
  - `Important_DE_results.pdf` (4 formal 2nd-order ODE theorems & proofs)
  - `Tutorials/Tutorial_1_2023-24.pdf` through `Tutorial_6_2023-24.pdf`
- **Old `MA1002D` (2021–23 Papers) — Filter Carefully:**
  - `Midsem_2021-22.pdf`, `Endsem_2021-22.pdf`, `Midsem_2022-23.pdf`, `Endsem_2022-23.pdf`
  - **Use:** 1st/2nd-order ODEs, Cauchy–Euler, Picard–Lindelöf, Eigenvalues/Diagonalization, Linear Transformations.
  - **Skip:** **Laplace Transforms**, **Beta/Gamma Functions** *(moved to Math I)*, and **Inner Product Spaces / Gram–Schmidt** *(moved to Math III)*.

---

## 2. Tutorial 1–6 High-Yield Topic Map

| Tutorial | Core Scope | Exam-Critical Techniques to Practice by Hand |
| :---: | :--- | :--- |
| **T1** | Sequences & Infinite Series | Squeeze theorem $(a^n+b^n)^{1/n}$, $\epsilon$-$N$ threshold, telescoping partial sums, Integral/Comparison/Ratio/Root tests, alternating series (absolute vs conditional), Cauchy Condensation Test |
| **T2** | Taylor/Power Series & Fourier Series | **Taylor Remainder Estimation Theorem** (Lagrange error bounds), term-by-term diff/int of power series, extracting $f^{(n)}(0)$, Fourier & half-range expansions, **Dirichlet convergence at jump discontinuities** & odd/even periodic extensions |
| **T3** | 1st- & 2nd-Order ODEs | **1st-order:** Separable, homogeneous $u=y/x$, Exact ($M_y=N_x$), Linear (IF), Bernoulli. **Theory:** Picard–Lindelöf maximal interval $\delta=\min(a,b/M)$ & `Important_DE_results.pdf` Thms 1–4. **2nd-order:** Constant coeff, **Cauchy–Euler**, Undetermined Coefficients (incl. resonance), Variation of Parameters |
| **T4** | Linear Systems & Vector Spaces | Gaussian elimination/RREF, rank-nullity, **abstract vector space axiom checks**, subspaces in $M_{m\times n}, P_n$, basis extension, coordinate vectors $[v]_B$ & **change-of-basis matrix $P_{C\leftarrow B}$** |
| **T5** | Linear Transformations | Kernel, range, rank-nullity, injectivity/surjectivity/isomorphism proofs, **matrix representation $[T]_B^C$**, similarity $P^{-1}AP$ |
| **T6** | Eigenvalues, Quadratic Forms & ODE Systems | Characteristic polynomial, defective/non-diagonalizable matrices, Cayley–Hamilton, **orthogonal & skew-symmetric matrix proofs**, **quadratic forms** (principal axes $\mathbf{x}=S\mathbf{y}$, conic classification, definiteness), systems $X'=AX$ (real, complex conjugate, & repeated eigenvalues) |

---

## 3. Recurring NITC Exam Twists Spotted in `Midsem 2023-24`

1. **Alternating-series bracketing:** Using $S_{\text{odd}} \le S \le S_{\text{even}}$ to deduce $a_j = 0$ from partial sums without a formula.
2. **Radius of convergence without $a_n$:** Deducing $R$ purely from one convergent point and one divergent point.
3. **Half-range Fourier evaluation outside $(0, L)$:** Must apply the odd/even $2L$-periodic extension and Dirichlet's $\frac{f(x^+)+f(x^-)}{2}$ rule at jumps.
4. **Quantitative Picard–Lindelöf:** Computing the exact guaranteed existence interval $\delta = \min(a, b/M)$ on a rectangle $R$.
5. **Formal 2nd-Order ODE proofs:** Expect direct proof questions from `Important_DE_results.pdf` (Wronskian dichotomy $W(x_0)=0 \iff W\equiv 0$, existence of a 2-solution basis, no singular solutions).
6. **Abstract Variation of Parameters:** Applying VoP when $y_1, y_2$ are given directly without $p(x), q(x)$.

---

## 4. Playlist Gap-Fill Videos & Professor Leonard Upgrade

The initial 15-video playlist missed 8 exam-critical blocks from Tutorials 2–6 and `Midsem 2023-24`, and the Sequences/Series/Power/Taylor unit was later upgraded to **Professor Leonard's full Calculus 2 Chapter 9 lectures (Lectures 9.1–9.9, Videos #1–#9)** in [NITC S2 — MA1012E Mathematics II](https://www.youtube.com/playlist?list=PLN7lwrxi_8zQ):

- **Sequences, Convergence Tests, Power & Taylor Series + Taylor Remainder Bounds (Videos #1–#9):** Professor Leonard *Calculus 2 Lectures 9.1–9.9* (`FoNLQvf4NUs`, `DGcWMdW-72M`, `8jPpNK4GIVs`, `ei8WKMAHky0`, `BhYPrQHDrjk`, `g4iZJOwMkjU`, `TGD-TP1c7i4`, `3VHol7eosLA`, `RbreIk02B3c`) — *Lecture 9.9 covers Taylor polynomial approximation & Lagrange error bounds*
- **1st-Order Linear ODEs & Integrating Factor (Video #22):** `gd1FYn86P0c` (22:28) — *Organic Chemistry Tutor*
- **Bernoulli's Equation & Substitutions (Video #23):** `BoI_ej-T0V4` (20:03) — *Organic Chemistry Tutor*
- **Picard–Lindelöf Existence & Uniqueness (Video #24):** `_WpncZ3RkTg` (12:22) — *Dr. Trefor Bazett*
- **Cauchy–Euler 2nd-Order ODEs (Video #25):** `1HKn9IvYiEM` (27:28) — *Dr. Gajendra Purohit*
- **Fourier Series Dirichlet Conditions (Video #26):** `blS_OImUJ-c` (13:38) — *Neso Academy*
- **Abstract Vector Spaces (Polynomials, Span, Basis) (Video #27):** `SzZaQnzstfE` (12:50) — *Dr. Trefor Bazett*
- **Matrix Representation $[T]_B^C$ & Change of Basis (Video #28):** `CeqNHmkLn2w` (17:54) — *Dr. Gajendra Purohit*
- **Quadratic Forms, Principal Axes & Definiteness (Video #29):** `tM3TQRRybO0` (23:23) — *Pradeep Giri Academy*
- **Symmetric & Orthogonal Matrices / Real Eigenvalues (Video #30):** `ZTNniGvY5IQ` (15:55) — *MIT OpenCourseWare*

> [!tip] Continue Reading (MA1012E Mathematics II)
> **Next Up →** [[00 Mathematics II|Back to Mathematics II Index →]] · [[Semester 2 YouTube Playlists|YouTube Playlists]]

## Related

- [[00 Mathematics II]]
- [[Semester 2 Action Plan]]
- [[Semester 2 YouTube Playlists]]
