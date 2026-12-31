---
type: concept
course: MA1012E
semester: S2
tags:
  - nitc/sem2
  - course/ma1012e
  - topic/sequences-and-series
status: active
---

# Positive-Term Series Tests

Convergence tests for **Type 1 (positive-term) infinite series** from Lecture 3 (Dr. M. S. Sunitha), tightened to match Anton / Apostol. Tests are labeled **P1, P2, ...** in class to emphasize that they apply **only to positive-term series**.

## 1. Definition & The No-Oscillation Property

An infinite series $\sum_{n=1}^{\infty} u_n$ is a **positive-term series** if
$$u_n > 0 \quad \text{for all } n \ge 1.$$

**Fundamental Dichotomy:** A positive-term series **either converges or diverges to $+\infty$** — it **cannot oscillate** (and cannot diverge to $-\infty$).

- **Why:** Because every term is positive, the partial sums $S_n = \sum_{k=1}^{n} u_k$ are strictly increasing ($S_{n+1} = S_n + u_{n+1} > S_n$). By the Monotone Convergence Theorem, an increasing sequence either is bounded above (converging to a finite limit $L$) or grows without bound ($S_n \to +\infty$). It can never bounce back down.
- **Why we need tests in terms of $u_n$:** Finding a closed-form formula for $S_n$ is rarely possible. All tests below bypass $S_n$ and work directly on the $n$-th term $u_n$.

---

## 2. Test P1 — Direct Comparison Test

Let $\sum_{n=1}^{\infty} u_n$ and $\sum_{n=1}^{\infty} v_n$ be two **positive-term** series:

- **P1(a) (Convergence):** If $u_n \le v_n$ for all $n$ and $\sum v_n$ **converges**, then $\sum u_n$ **converges**.
- **P1(b) (Divergence):** If $u_n \ge v_n$ for all $n$ and $\sum v_n$ **diverges**, then $\sum u_n$ **diverges**.

**Intuition:** Smaller than a convergent series must converge; larger than a divergent series must diverge. The reverse inequalities (*smaller than divergent*, or *larger than convergent*) are **inconclusive**.

> [!tip] Useful Relaxation for Exams
> Because adding or removing finitely many terms never changes convergence ([[Sequences and Series Basics#6.2 Adding or Removing Finitely Many Terms]]), the inequality $u_n \le v_n$ (or $u_n \ge v_n$) only needs to hold **eventually** — i.e. for all $n \ge N$ for some integer $N$ — and may include a positive constant factor ($u_n \le c\,v_n$ with $c > 0$).

---

## 3. Test P2 — Limit Comparison Test (Limit Form)

Direct inequalities can be tedious to prove when terms contain extra constants or lower-order terms. The limit form avoids inequalities altogether.

Let $\sum_{n=1}^{\infty} u_n$ and $\sum_{n=1}^{\infty} v_n$ be two **positive-term** series, and compute
$$k = \lim_{n \to \infty} \frac{u_n}{v_n}.$$

- **Main Case ($0 < k < \infty$, finite and nonzero):** Both $\sum u_n$ and $\sum v_n$ **behave alike** — either **both converge** or **both diverge**.
- **Boundary Cases (standard textbook extensions):**
  - If $k = 0$ and $\sum v_n$ **converges** $\implies \sum u_n$ **converges** (since eventually $u_n < v_n$).
  - If $k = +\infty$ and $\sum v_n$ **diverges** $\implies \sum u_n$ **diverges** (since eventually $u_n > v_n$).

### Practical Rule for Choosing $v_n$ (Rational / Algebraic $u_n$)

When $u_n = \frac{f(n)}{g(n)}$ is a ratio of polynomials or algebraic expressions in $n$:

1. Let $q$ = highest power of $n$ in the numerator $f(n)$.
2. Let $r$ = highest power of $n$ in the denominator $g(n)$.
3. Choose the benchmark $p$-series
   $$v_n = \frac{1}{n^{r - q}}.$$

*(Equivalently, strip everything except the leading power of $n$ in numerator and denominator, ignoring constants.)*

- **Sanity check:** If $r - q \le 0$ (i.e. $q \ge r$), then $u_n \not\to 0$, so skip Limit Comparison — the $n$-th term divergence test already proves divergence immediately.
- **Scope limit:** This degree-matching shortcut works for polynomial/radical ratios (including fractional powers like $\sqrt{n^3 + 1}$ with highest power $3/2$), not for factorials, exponentials, or logarithms.

---

## 4. Cauchy's Integral Test

To use Comparison or Limit Comparison, we need a reliable library of benchmark series whose convergence is already proved — above all the **$p$-series**. Cauchy's Integral Test establishes the $p$-series test in one stroke.

### Statement

Let $f(x)$ be a **positive, continuous, and decreasing** function on $[1, \infty)$ (or $[N, \infty)$), and set $u_n = f(n)$. Then the infinite series $\sum_{n=1}^{\infty} f(n)$ and the improper integral $\int_{1}^{\infty} f(x)\,dx$ **either both converge or both diverge**:
$$\sum_{n=1}^{\infty} f(n) \text{ converges} \iff \int_{1}^{\infty} f(x)\,dx = \lim_{b \to \infty} \int_{1}^{b} f(x)\,dx \text{ is finite.}$$

<svg viewBox="0 0 700 210" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Geometric proof of Cauchy's Integral Test comparing upper and lower rectangles against the integral of a decreasing function">
  <defs>
    <marker id="ptst-it-arr" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 1 1 L 7 4 L 1 7 z" fill="currentColor"/>
    </marker>
  </defs>
  <g transform="translate(10,10)">
    <text x="165" y="15" text-anchor="middle" fill="#ef4444" font-size="12" font-weight="700">Upper Rectangles (Divergence Bound)</text>
    <text x="165" y="30" text-anchor="middle" fill="currentColor" font-size="10.5" opacity="0.85">Sum ≥ Integral: ∫<tspan dy="3" font-size="8">1</tspan><tspan dy="-3">∞ f(x) dx = ∞ ⇒ Σ f(n) = ∞</tspan></text>
    <rect x="65" y="56" width="52" height="104" fill="#ef4444" fill-opacity="0.16" stroke="#ef4444" stroke-width="1.2"/>
    <rect x="117" y="96" width="52" height="64" fill="#ef4444" fill-opacity="0.16" stroke="#ef4444" stroke-width="1.2"/>
    <rect x="169" y="116" width="52" height="44" fill="#ef4444" fill-opacity="0.16" stroke="#ef4444" stroke-width="1.2"/>
    <rect x="221" y="128" width="52" height="32" fill="#ef4444" fill-opacity="0.16" stroke="#ef4444" stroke-width="1.2"/>
    <path d="M 65 56 C 85 78, 100 88, 117 96 C 138 106, 152 111, 169 116 C 190 122, 204 125, 221 128 C 245 132, 265 134, 295 137" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
    <line x1="32" y1="160" x2="315" y2="160" stroke="currentColor" stroke-width="1.3" marker-end="url(#ptst-it-arr)"/>
    <line x1="38" y1="166" x2="38" y2="42" stroke="currentColor" stroke-width="1.3" marker-end="url(#ptst-it-arr)"/>
    <text x="316" y="173" fill="currentColor" font-size="10">x</text>
    <text x="20" y="48" fill="currentColor" font-size="10">y</text>
    <text x="65" y="174" text-anchor="middle" fill="currentColor" font-size="10">1</text>
    <text x="117" y="174" text-anchor="middle" fill="currentColor" font-size="10">2</text>
    <text x="169" y="174" text-anchor="middle" fill="currentColor" font-size="10">3</text>
    <text x="221" y="174" text-anchor="middle" fill="currentColor" font-size="10">4</text>
    <text x="273" y="174" text-anchor="middle" fill="currentColor" font-size="10">5</text>
    <text x="91" y="51" text-anchor="middle" fill="#ef4444" font-size="9.5" font-weight="600">f(1)</text>
    <text x="143" y="91" text-anchor="middle" fill="#ef4444" font-size="9.5" font-weight="600">f(2)</text>
    <text x="195" y="111" text-anchor="middle" fill="#ef4444" font-size="9.5" font-weight="600">f(3)</text>
    <text x="247" y="123" text-anchor="middle" fill="#ef4444" font-size="9.5" font-weight="600">f(4)</text>
    <text x="290" y="150" text-anchor="end" fill="#3b82f6" font-size="10" font-weight="600">y = f(x)</text>
    <text x="165" y="191" text-anchor="middle" fill="currentColor" font-size="10" opacity="0.8">Width = 1: area f(1) + f(2) + … covers curve</text>
  </g>
  <g transform="translate(360,10)">
    <text x="165" y="15" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700">Lower Rectangles (Convergence Bound)</text>
    <text x="165" y="30" text-anchor="middle" fill="currentColor" font-size="10.5" opacity="0.85">Tail ≤ Integral: Σ<tspan dy="3" font-size="8">n=2</tspan><tspan dy="-3">∞ f(n) ≤ ∫</tspan><tspan dy="3" font-size="8">1</tspan><tspan dy="-3">∞ f(x) dx</tspan></text>
    <rect x="65" y="96" width="52" height="64" fill="#10b981" fill-opacity="0.18" stroke="#10b981" stroke-width="1.2"/>
    <rect x="117" y="116" width="52" height="44" fill="#10b981" fill-opacity="0.18" stroke="#10b981" stroke-width="1.2"/>
    <rect x="169" y="128" width="52" height="32" fill="#10b981" fill-opacity="0.18" stroke="#10b981" stroke-width="1.2"/>
    <rect x="221" y="135" width="52" height="25" fill="#10b981" fill-opacity="0.18" stroke="#10b981" stroke-width="1.2"/>
    <path d="M 65 56 C 85 78, 100 88, 117 96 C 138 106, 152 111, 169 116 C 190 122, 204 125, 221 128 C 245 132, 265 134, 295 137" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
    <line x1="32" y1="160" x2="315" y2="160" stroke="currentColor" stroke-width="1.3" marker-end="url(#ptst-it-arr)"/>
    <line x1="38" y1="166" x2="38" y2="42" stroke="currentColor" stroke-width="1.3" marker-end="url(#ptst-it-arr)"/>
    <text x="316" y="173" fill="currentColor" font-size="10">x</text>
    <text x="20" y="48" fill="currentColor" font-size="10">y</text>
    <text x="65" y="174" text-anchor="middle" fill="currentColor" font-size="10">1</text>
    <text x="117" y="174" text-anchor="middle" fill="currentColor" font-size="10">2</text>
    <text x="169" y="174" text-anchor="middle" fill="currentColor" font-size="10">3</text>
    <text x="221" y="174" text-anchor="middle" fill="currentColor" font-size="10">4</text>
    <text x="273" y="174" text-anchor="middle" fill="currentColor" font-size="10">5</text>
    <text x="91" y="112" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="600">f(2)</text>
    <text x="143" y="131" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="600">f(3)</text>
    <text x="195" y="143" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="600">f(4)</text>
    <text x="247" y="149" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="600">f(5)</text>
    <text x="290" y="128" text-anchor="end" fill="#3b82f6" font-size="10" font-weight="600">y = f(x)</text>
    <text x="165" y="191" text-anchor="middle" fill="currentColor" font-size="10" opacity="0.8">Rectangles sit under curve ⇒ sum ≤ f(1) + integral</text>
  </g>
</svg>

> [!warning] Rigor Catches & Exam Traps (Lecture 3)
> 1. **All three hypotheses on $f(x)$:** In class, the statement wrote only $f(n) > 0$ and "$f(n)$ decreases as $n$ increases". In Anton/Apostol, explicitly state and verify that the real-variable function $f(x)$ is **positive, continuous, and decreasing** on $[1, \infty)$ (usually checking $f'(x) < 0$ for decreasing).
> 2. **Integral $\neq$ Sum of the series:** The diagram above shows $\int_1^\infty f(x)\,dx \le \sum_{n=1}^\infty f(n) \le f(1) + \int_1^\infty f(x)\,dx$. For instance, $\int_1^\infty \frac{1}{x^2}\,dx = 1$, whereas $\sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6} \approx 1.645$. Never claim the series converges *to* the integral value!
> 3. **Improper integral limits:** In class, $\infty$ was substituted directly into the antiderivative bracket. On exams, write $\int_1^\infty f(x)\,dx = \lim_{b \to \infty} \int_1^b f(x)\,dx$ cleanly. Also note that $\log x$ in class/Kreyszig denotes the natural logarithm $\ln x$.

---

## 5. The $p$-Series (Theorem & Proof)

The **$p$-series** is the positive-term series
$$\sum_{n=1}^{\infty} \frac{1}{n^p} = 1 + \frac{1}{2^p} + \frac{1}{3^p} + \dots \quad (p \in \mathbb{R}).$$
*(Since $n^p > 0$ for all $n \ge 1$ and every real $p$, every term is strictly positive.)*

<svg viewBox="0 0 680 122" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Convergence and divergence regions of the p-series along the real p-axis">
  <defs>
    <marker id="ptst-pline-arr" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 1 1 L 7 4 L 1 7 z" fill="currentColor"/>
    </marker>
  </defs>
  <line x1="25" y1="62" x2="655" y2="62" stroke="currentColor" stroke-width="1.4" opacity="0.35" marker-start="url(#ptst-pline-arr)" marker-end="url(#ptst-pline-arr)"/>
  <line x1="35" y1="62" x2="215" y2="62" stroke="#ef4444" stroke-width="4"/>
  <line x1="215" y1="62" x2="400" y2="62" stroke="#ef4444" stroke-width="4"/>
  <line x1="406" y1="62" x2="645" y2="62" stroke="#10b981" stroke-width="4"/>
  <line x1="215" y1="54" x2="215" y2="70" stroke="currentColor" stroke-width="1.3"/>
  <circle cx="400" cy="62" r="5.5" fill="#ef4444" stroke="currentColor" stroke-width="1.2"/>
  <text x="215" y="84" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600">p = 0</text>
  <text x="400" y="84" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">p = 1</text>
  <text x="125" y="34" text-anchor="middle" fill="#ef4444" font-size="11.5" font-weight="700">Divergent (p ≤ 0)</text>
  <text x="125" y="49" text-anchor="middle" fill="currentColor" font-size="10" opacity="0.85">u<tspan dy="3" font-size="8">n</tspan><tspan dy="-3"> = n</tspan><tspan dy="-3" font-size="8">|p|</tspan><tspan dy="3"> ↛ 0 (nth-term test)</tspan></text>
  <text x="308" y="34" text-anchor="middle" fill="#ef4444" font-size="11.5" font-weight="700">Divergent (0 &lt; p ≤ 1)</text>
  <text x="308" y="49" text-anchor="middle" fill="currentColor" font-size="10" opacity="0.85">∫ x<tspan dy="-3" font-size="8">−p</tspan><tspan dy="3"> dx = +∞ (incl. harmonic p = 1)</tspan></text>
  <text x="528" y="34" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700">Convergent (p &gt; 1)</text>
  <text x="528" y="49" text-anchor="middle" fill="currentColor" font-size="10" opacity="0.85">∫<tspan dy="3" font-size="8">1</tspan><tspan dy="-3">∞ x</tspan><tspan dy="-3" font-size="8">−p</tspan><tspan dy="3"> dx = 1 / (p − 1) &lt; ∞</tspan></text>
  <text x="340" y="108" text-anchor="middle" fill="currentColor" font-size="10" opacity="0.75">Closed dot at p = 1 (harmonic series Σ 1/n diverges); convergence holds strictly for p &gt; 1.</text>
</svg>

**Theorem ($p$-Series Test):**
$$\sum_{n=1}^{\infty} \frac{1}{n^p} \quad \begin{cases} \text{converges} & \text{if } p > 1, \\ \text{diverges} & \text{if } p \le 1. \end{cases}$$

### Complete Proof (Exam-Expected)

- **Case 0: $p \le 0$.**
  Write $p = -q$ with $q \ge 0$. Then $u_n = \frac{1}{n^p} = n^q \ge 1$ for every $n \ge 1$, so $\lim_{n \to \infty} u_n \neq 0$ (the limit is $1$ if $p = 0$ and $+\infty$ if $p < 0$). By the $n$-th term divergence test, the series **diverges**.
  *(Note: Cauchy's Integral Test does **not** apply for $p \le 0$ because $f(x) = x^{-p}$ is not decreasing.)*

- **Now assume $p > 0$:** Let $f(x) = \frac{1}{x^p} = x^{-p}$ on $[1, \infty)$.
  - $f(x) > 0$ and $f$ is continuous on $[1, \infty)$.
  - $f'(x) = -p x^{-p-1} = -\frac{p}{x^{p+1}} < 0$ for all $x \ge 1$ (since $p > 0$), so $f$ is strictly decreasing.
  - Hence Cauchy's Integral Test applies to $\int_{1}^{\infty} \frac{1}{x^p}\,dx$:

- **Case 1: $p > 1$.** Set $m = p - 1 > 0$.
  $$\int_{1}^{\infty} x^{-p}\,dx = \lim_{b \to \infty} \left[\frac{x^{-p+1}}{-p+1}\right]_{1}^{b} = \lim_{b \to \infty} \left[-\frac{1}{m\,x^{m}}\right]_{1}^{b} = \lim_{b \to \infty}\left(-\frac{1}{m\,b^m} + \frac{1}{m}\right) = \frac{1}{m} = \frac{1}{p - 1}.$$
  Since $m > 0$, $b^m \to \infty$, making the integral **finite**. By Cauchy's Integral Test, $\sum \frac{1}{n^p}$ **converges** for $p > 1$.

- **Case 2: $0 < p < 1$.** Set $r = 1 - p > 0$.
  $$\int_{1}^{\infty} x^{-p}\,dx = \lim_{b \to \infty} \left[\frac{x^{1-p}}{1-p}\right]_{1}^{b} = \lim_{b \to \infty} \left[\frac{x^{r}}{r}\right]_{1}^{b} = \lim_{b \to \infty}\frac{b^r - 1}{r} = +\infty.$$
  Since $r > 0$, $b^r \to +\infty$, making the integral **infinite**. By Cauchy's Integral Test, $\sum \frac{1}{n^p}$ **diverges** for $0 < p < 1$.

- **Case 3: $p = 1$ (Harmonic Series $\sum_{n=1}^{\infty} \frac{1}{n}$).**
  $$\int_{1}^{\infty} \frac{1}{x}\,dx = \lim_{b \to \infty} \bigl[\ln x\bigr]_{1}^{b} = \lim_{b \to \infty}(\ln b - \ln 1) = +\infty.$$
  By Cauchy's Integral Test, the **harmonic series $\sum \frac{1}{n}$ diverges**.

Combining all four cases: $\sum \frac{1}{n^p}$ converges **if and only if** $p > 1$, and diverges for all $p \le 1$.

> [!warning] Rigor Catch from Lecture 3
> In class, the $p < 0$ case was noted before taking $p > 0$, while $p = 0$ was mentioned verbally earlier ($\sum 1 = 1 + 1 + \dots$) rather than grouped inside the proof's case split. Combine them cleanly as **$p \le 0$** (by the $n$-th term test) so no value of $p \in \mathbb{R}$ is left unproved.

---

## 6. Worked Examples (Lecture 3)

### Quick $p$-Series Checks

| Series | Rewrite as $1/n^p$ | Value of $p$ | Conclusion |
| :--- | :--- | :---: | :--- |
| $\sum_{n=1}^{\infty} \frac{1}{\sqrt{n}}$ | $\sum \frac{1}{n^{1/2}}$ | $p = \frac{1}{2} \le 1$ | **Diverges** *(confirms Lecture 2)* |
| $\sum_{n=1}^{\infty} \frac{1}{n\sqrt{n}}$ | $\sum \frac{1}{n^{3/2}}$ | $p = \frac{3}{2} > 1$ | **Converges** |
| $\sum_{n=1}^{\infty} \frac{1}{n^2}$ | $\sum \frac{1}{n^2}$ | $p = 2 > 1$ | **Converges** |

### Class Exercise — Limit Comparison Test

**Problem:** Test the convergence of
$$\frac{1}{1 \cdot 2} + \frac{1}{3 \cdot 4} + \frac{1}{5 \cdot 6} + \dots$$

> [!note] Notation Trap Flagged by Dr. Sunitha
> In series notation, the dot in $1 \cdot 2$, $3 \cdot 4$, $5 \cdot 6$ means **multiplication**, not decimal points (`1.2`, `3.4`).

**Solution:**

1. **Identify the $n$-th term $u_n$:**
   - First factors: $1, 3, 5, \dots = 2n - 1$.
   - Second factors: $2, 4, 6, \dots = 2n$.
   - Therefore,
     $$u_n = \frac{1}{(2n - 1)(2n)} = \frac{1}{4n^2 - 2n} > 0.$$
   *(Watch out: a student in class guessed $\frac{1}{n(n+1)}$ — that generates $\frac{1}{1\cdot 2} + \frac{1}{2\cdot 3} + \frac{1}{3\cdot 4} + \dots$, which is a different series! Always check $n = 1, 2, 3$ against your formula.)*

2. **Choose the comparison series $v_n$ using the degree rule:**
   - Numerator highest power: $q = 0$.
   - Denominator highest power: $r = 2$.
   - Take $v_n = \frac{1}{n^{r - q}} = \frac{1}{n^2}$.

3. **Apply Test P2 (Limit Comparison Test):**
   $$\lim_{n \to \infty} \frac{u_n}{v_n} = \lim_{n \to \infty} \frac{\frac{1}{4n^2 - 2n}}{\frac{1}{n^2}} = \lim_{n \to \infty} \frac{n^2}{4n^2 - 2n} = \lim_{n \to \infty} \frac{1}{4 - \frac{2}{n}} = \frac{1}{4}.$$

4. **Conclude:**
   - Since $k = \frac{1}{4}$ is finite and nonzero, $\sum u_n$ and $\sum v_n$ behave alike.
   - $\sum v_n = \sum \frac{1}{n^2}$ is a $p$-series with $p = 2 > 1$, so it **converges**.
   - Hence $\sum_{n=1}^{\infty} \frac{1}{(2n - 1)(2n)}$ **converges**.

*(Quick cross-check via Direct Comparison P1: for all $n \ge 1$, $4n^2 - 2n - n^2 = n(3n - 2) \ge 1 > 0 \implies u_n < \frac{1}{n^2}$, which also gives convergence directly.)*

## Related

- [[00 Mathematics II|Mathematics II]]
- [[Sequences and Series Basics]]
- [[Mathematics II Terminology and Notation]]
- [[PYQ & Tutorial Exam Audit]]
