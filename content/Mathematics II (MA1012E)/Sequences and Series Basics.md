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

# Sequences and Series Basics

Core definitions, geometric series proof, and foundational properties from Lectures 1–2 (Dr. M. S. Sunitha), tightened to match the prescribed textbooks (Anton / Apostol).

## 1. Sequences vs. Infinite Series

Keep the two limits strictly distinct (class notes use $u_n$ or $a_n$ for the $n$-th term):

- **Sequence $\{u_n\}$:** Converges to $L$ if $\lim_{n \to \infty} u_n = L$ (finite).
- **Infinite series $\sum_{n=1}^{\infty} u_n$:** Defined via its **$n$-th partial sum** (a function of $n$)
  $$S_n = \sum_{i=1}^{n} u_i = u_1 + u_2 + \dots + u_n.$$
  The series **converges** to $L$ if $\lim_{n \to \infty} S_n = L$ (finite and unique).

## 2. Convergence, Divergence, and Oscillation

As $n \to \infty$, exactly one of three possibilities holds for the partial sums $\{S_n\}$:

<svg viewBox="0 0 720 195" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three behaviors of partial sums: convergent, divergent, and oscillatory">
  <defs>
    <marker id="ssb-ps-arr" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 1 1 L 7 4 L 1 7 z" fill="currentColor"/>
    </marker>
  </defs>
  <g transform="translate(10,12)">
    <text x="110" y="14" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700">1. Convergent</text>
    <text x="110" y="29" text-anchor="middle" fill="currentColor" font-size="10.5" opacity="0.85">1 + 1/5 + 1/5<tspan dy="-3" font-size="8">2</tspan><tspan dy="3"> + … → 5/4</tspan></text>
    <line x1="28" y1="145" x2="205" y2="145" stroke="currentColor" stroke-width="1.2" marker-end="url(#ssb-ps-arr)"/>
    <line x1="28" y1="145" x2="28" y2="44" stroke="currentColor" stroke-width="1.2" marker-end="url(#ssb-ps-arr)"/>
    <text x="206" y="158" fill="currentColor" font-size="10">n</text>
    <text x="12" y="50" fill="currentColor" font-size="10">S<tspan dy="3" font-size="8">n</tspan><tspan dy="-3"/></text>
    <line x1="28" y1="62" x2="198" y2="62" stroke="#10b981" stroke-width="1.2" stroke-dasharray="4 3"/>
    <text x="198" y="56" text-anchor="end" fill="#10b981" font-size="10" font-weight="600">L = 5/4</text>
    <polyline points="52,79 84,65 116,62.7 148,62.2 180,62.0" fill="none" stroke="#10b981" stroke-width="1.5" opacity="0.55"/>
    <circle cx="52" cy="79" r="3.2" fill="#10b981"/>
    <circle cx="84" cy="65" r="3.2" fill="#10b981"/>
    <circle cx="116" cy="62.7" r="3.2" fill="#10b981"/>
    <circle cx="148" cy="62.2" r="3.2" fill="#10b981"/>
    <circle cx="180" cy="62.0" r="3.2" fill="#10b981"/>
    <text x="112" y="170" text-anchor="middle" fill="currentColor" font-size="10" opacity="0.8">S<tspan dy="3" font-size="8">n</tspan><tspan dy="-3"> settles to a unique finite L</tspan></text>
  </g>
  <g transform="translate(248,12)">
    <text x="110" y="14" text-anchor="middle" fill="#ef4444" font-size="12" font-weight="700">2. Divergent</text>
    <text x="110" y="29" text-anchor="middle" fill="currentColor" font-size="10.5" opacity="0.85">1 + 3 + 5 + … (S<tspan dy="3" font-size="8">n</tspan><tspan dy="-3"> = n</tspan><tspan dy="-3" font-size="8">2</tspan><tspan dy="3"> → +∞)</tspan></text>
    <line x1="28" y1="145" x2="205" y2="145" stroke="currentColor" stroke-width="1.2" marker-end="url(#ssb-ps-arr)"/>
    <line x1="28" y1="145" x2="28" y2="44" stroke="currentColor" stroke-width="1.2" marker-end="url(#ssb-ps-arr)"/>
    <text x="206" y="158" fill="currentColor" font-size="10">n</text>
    <text x="12" y="50" fill="currentColor" font-size="10">S<tspan dy="3" font-size="8">n</tspan><tspan dy="-3"/></text>
    <polyline points="52,141 84,129 116,109 148,81 180,47" fill="none" stroke="#ef4444" stroke-width="1.5" opacity="0.6"/>
    <circle cx="52" cy="141" r="3.2" fill="#ef4444"/>
    <circle cx="84" cy="129" r="3.2" fill="#ef4444"/>
    <circle cx="116" cy="109" r="3.2" fill="#ef4444"/>
    <circle cx="148" cy="81" r="3.2" fill="#ef4444"/>
    <circle cx="180" cy="47" r="3.2" fill="#ef4444"/>
    <text x="193" y="51" fill="#ef4444" font-size="10" font-weight="600">+∞</text>
    <text x="112" y="170" text-anchor="middle" fill="currentColor" font-size="10" opacity="0.8">S<tspan dy="3" font-size="8">n</tspan><tspan dy="-3"> grows without bound (±∞)</tspan></text>
  </g>
  <g transform="translate(486,12)">
    <text x="110" y="14" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="700">3. Oscillatory</text>
    <text x="110" y="29" text-anchor="middle" fill="currentColor" font-size="10.5" opacity="0.85">5 − 4 − 1 + 5 − 4 − 1 + …</text>
    <line x1="28" y1="145" x2="205" y2="145" stroke="currentColor" stroke-width="1.2" marker-end="url(#ssb-ps-arr)"/>
    <line x1="28" y1="145" x2="28" y2="44" stroke="currentColor" stroke-width="1.2" marker-end="url(#ssb-ps-arr)"/>
    <text x="206" y="158" fill="currentColor" font-size="10">n</text>
    <text x="12" y="50" fill="currentColor" font-size="10">S<tspan dy="3" font-size="8">n</tspan><tspan dy="-3"/></text>
    <text x="22" y="64" text-anchor="end" fill="currentColor" font-size="9">5</text>
    <text x="22" y="131" text-anchor="end" fill="currentColor" font-size="9">1</text>
    <text x="22" y="148" text-anchor="end" fill="currentColor" font-size="9">0</text>
    <polyline points="48,60 76,128 104,145 132,60 160,128 188,145" fill="none" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.7"/>
    <circle cx="48" cy="60" r="3.2" fill="#f59e0b"/>
    <circle cx="76" cy="128" r="3.2" fill="#f59e0b"/>
    <circle cx="104" cy="145" r="3.2" fill="#f59e0b"/>
    <circle cx="132" cy="60" r="3.2" fill="#f59e0b"/>
    <circle cx="160" cy="128" r="3.2" fill="#f59e0b"/>
    <circle cx="188" cy="145" r="3.2" fill="#f59e0b"/>
    <text x="112" y="170" text-anchor="middle" fill="currentColor" font-size="10" opacity="0.8">Cycles {5, 1, 0} — no unique limit</text>
  </g>
</svg>

1. **Convergent:** $\lim_{n \to \infty} S_n = L$ (a unique finite real number).
   - *Worked Example (Lecture 2):* $1 + \frac{1}{5} + \frac{1}{5^2} + \frac{1}{5^3} + \dots$ (geometric series with $a = 1, r = \frac{1}{5}$).
     $$S_n = \frac{1 - (1/5)^n}{1 - 1/5} = \frac{5}{4}\left(1 - \frac{1}{5^n}\right) \xrightarrow{n \to \infty} \frac{5}{4}.$$
2. **Divergent:** $S_n \to +\infty$ or $S_n \to -\infty$.
   - *Lecture 1:* $u_n = n \implies S_n = \frac{n(n+1)}{2} \to +\infty$; $u_n = -n \implies S_n = -\frac{n(n+1)}{2} \to -\infty$.
   - *Worked Example (Lecture 2):* $1 + 3 + 5 + 7 + \dots$ (arithmetic progression with $a = 1, d = 2$).
     $$S_n = \frac{n}{2}\bigl[2(1) + (n-1)2\bigr] = n^2 \xrightarrow{n \to \infty} +\infty.$$
3. **Oscillatory:** $\lim_{n \to \infty} S_n$ is not unique (jumps finitely between multiple values, or infinitely between $+\infty$ and $-\infty$).
   - *Lecture 1:* $1 + 4 - 5 + 1 + 4 - 5 + \dots \implies S_n$ cycles through $1, 5, 0, \dots$
   - *Worked Example (Lecture 2):* $5 - 4 - 1 + 5 - 4 - 1 + \dots$ gives
     $$S_n = \begin{cases} 5 & n = 3m+1, \\ 1 & n = 3m+2, \\ 0 & n = 3m \end{cases} \quad (m \ge 0).$$
     Since $S_n$ cycles among $\{5, 1, 0\}$, there is no unique limit — the series **oscillates finitely**.

> [!note] Terminology Note (Class vs. Anton / Apostol)
> In class, Dr. Sunitha splits non-convergent series into **divergent** ($S_n \to \pm\infty$) and **oscillatory** (no limit). In Anton and Apostol, **every** non-convergent series — including oscillatory ones — is called **divergent**. Match the 3-way split in class notes and exams when asked to classify behavior, while keeping in mind that textbook theorems saying "diverges" simply mean "does not converge".

## 3. Cauchy Sequences

A sequence $\{a_n\}$ is a **Cauchy sequence** if for every $\varepsilon > 0$, there exists an integer $M$ such that
$$|a_n - a_m| < \varepsilon \quad \text{for all } n, m > M.$$

In $\mathbb{R}$ (complete metric space), **a sequence converges if and only if it is Cauchy**.

> [!warning] Rigor Catch from Lecture 1
> In class, the condition was stated informally using consecutive terms: $|a_n - a_{n-1}| < \varepsilon$ for all $n > M$. That condition is **necessary** but **not sufficient** for convergence.
>
> **Counterexample:** The harmonic partial sums $S_n = \sum_{k=1}^{n} \frac{1}{k}$ satisfy $|S_n - S_{n-1}| = \frac{1}{n} \to 0$, yet $S_n \to \infty$. Always use $|a_n - a_m| < \varepsilon$ for **all** $n, m > M$ in proofs and exams.

## 4. Classification of Infinite Series

Convergence tests are chosen based on which of the three types a series belongs to:

1. **Positive-term series:** $a_n > 0$ for all $n$ (Comparison, Ratio, Root, Integral, Cauchy Condensation tests).
2. **Alternating series:** Signs alternate $+, -, +, -, \dots$, i.e. $\sum (-1)^{n-1} b_n$ with $b_n > 0$ (Leibniz / Alternating Series Test).
3. **Arbitrary-term series:** Positive and negative terms appear in any order (tested via absolute convergence $\sum |a_n|$).

## 5. The Geometric Series (Theorem & Proof)

For any real common ratio $r$ and nonzero first term **$a \neq 0$**, consider
$$\sum_{k=0}^{\infty} a r^k = a + ar + ar^2 + ar^3 + \dots$$

<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Behavior of geometric series along the real number line of r">
  <defs>
    <marker id="ssb-rline-arr" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 1 1 L 7 4 L 1 7 z" fill="currentColor"/>
    </marker>
  </defs>
  <line x1="25" y1="62" x2="655" y2="62" stroke="currentColor" stroke-width="1.4" opacity="0.35" marker-start="url(#ssb-rline-arr)" marker-end="url(#ssb-rline-arr)"/>
  <line x1="35" y1="62" x2="220" y2="62" stroke="#f59e0b" stroke-width="4"/>
  <line x1="226" y1="62" x2="454" y2="62" stroke="#10b981" stroke-width="4"/>
  <line x1="460" y1="62" x2="645" y2="62" stroke="#ef4444" stroke-width="4"/>
  <circle cx="220" cy="62" r="5.5" fill="#f59e0b" stroke="currentColor" stroke-width="1.2"/>
  <circle cx="460" cy="62" r="5.5" fill="#ef4444" stroke="currentColor" stroke-width="1.2"/>
  <line x1="340" y1="56" x2="340" y2="68" stroke="currentColor" stroke-width="1.2"/>
  <text x="220" y="84" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">r = −1</text>
  <text x="340" y="84" text-anchor="middle" fill="currentColor" font-size="11" opacity="0.8">0</text>
  <text x="460" y="84" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">r = 1</text>
  <text x="125" y="34" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="700">Oscillatory (r ≤ −1)</text>
  <text x="125" y="49" text-anchor="middle" fill="currentColor" font-size="10.5" opacity="0.85">r &lt; −1: ±∞ · r = −1: {a, 0}</text>
  <text x="340" y="34" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700">Convergent (|r| &lt; 1)</text>
  <text x="340" y="49" text-anchor="middle" fill="currentColor" font-size="10.5" opacity="0.85">Sum = a / (1 − r)</text>
  <text x="555" y="34" text-anchor="middle" fill="#ef4444" font-size="12" font-weight="700">Divergent (r ≥ 1)</text>
  <text x="555" y="49" text-anchor="middle" fill="currentColor" font-size="10.5" opacity="0.85">S<tspan dy="3" font-size="8">n</tspan><tspan dy="-3"> → +∞ (a &gt; 0) or −∞ (a &lt; 0)</tspan></text>
  <text x="340" y="106" text-anchor="middle" fill="currentColor" font-size="10" opacity="0.75">Closed dots at r = −1 (oscillates) and r = 1 (diverges); convergence holds only on the open interval (−1, 1).</text>
</svg>

**Theorem (for $a \neq 0$):**
1. **Convergent** if and only if $|r| < 1$, with sum $\frac{a}{1 - r}$.
2. **Divergent** if $r \ge 1$.
3. **Oscillatory** if $r \le -1$.

### Proof by Cases (Exam-Expected)

For $r \neq 1$, the $n$-th partial sum is
$$S_n = a + ar + \dots + ar^{n-1} = a\,\frac{1 - r^n}{1 - r} = \frac{a}{1 - r} - \frac{a r^n}{1 - r}.$$

- **Case 1: $|r| < 1$.**
  As $n \to \infty$, $r^n \to 0$. Hence
  $$\lim_{n \to \infty} S_n = \frac{a}{1 - r} - 0 = \frac{a}{1 - r},$$
  which is finite and unique $\implies$ **convergent to $\frac{a}{1 - r}$**.

- **Case 2: $r \ge 1$.**
  - *Subcase $r > 1$:* Rewrite $S_n = a\,\frac{r^n - 1}{r - 1}$ (so the denominator $r - 1 > 0$). Since $r^n \to +\infty$, we get $S_n \to +\infty$ if $a > 0$ (and $-\infty$ if $a < 0$) $\implies$ **divergent**.
  - *Subcase $r = 1$:* The series is $a + a + \dots$, so $S_n = n a \to +\infty$ if $a > 0$ (and $-\infty$ if $a < 0$) $\implies$ **divergent**.

- **Case 3: $r \le -1$.**
  - *Subcase $r < -1$:* Write $r^n = (-1)^n |r|^n$. As $n \to \infty$, $|r|^n \to +\infty$ while $(-1)^n$ flips sign, so $r^n$ alternates between $+\infty$ (even $n$) and $-\infty$ (odd $n$). Thus $S_n$ **oscillates infinitely**.
  - *Subcase $r = -1$:* The series is $a - a + a - a + \dots$, so
    $$S_n = \begin{cases} a & \text{if } n \text{ is odd}, \\ 0 & \text{if } n \text{ is even}. \end{cases}$$
    Since $a \neq 0$, $S_n$ alternates between $a$ and $0$ with no unique limit $\implies$ **oscillates finitely**.

> [!warning] Rigor Catch from Lecture 2
> In class, the condition **$a \neq 0$** was not stated explicitly, and $r \ge 1$ was described as diverging to $+\infty$ (implicitly assuming $a > 0$).
> - If $a = 0$, every term is $0$, so the series trivially converges to $0$ for **all** $r \in \mathbb{R}$. Always state $a \neq 0$.
> - If $a < 0$ and $r \ge 1$, the series diverges to **$-\infty$**, not $+\infty$. Using $S_n = a\,\frac{r^n - 1}{r - 1}$ for $r > 1$ also avoids sign slips from the negative denominator $1 - r$.

---

## 6. Four Basic Results Valid for Any Infinite Series

Because finding a closed form for $S_n$ is rarely possible, convergence is normally checked via specialized tests (starting with positive-term series next lecture). Before those, Dr. Sunitha emphasized **four universal results** that apply to **every** infinite series $\sum_{n=1}^{\infty} u_n$ — positive-term, alternating, or arbitrary-term.

### 6.1 Necessary Condition for Convergence ($n$-th Term / Divergence Test)

$$\sum_{n=1}^{\infty} u_n \text{ converges} \implies \lim_{n \to \infty} u_n = 0.$$

**Proof:** Suppose $\sum_{n=1}^{\infty} u_n$ converges to a finite limit $L$. Then $\lim_{n \to \infty} S_n = L$ and $\lim_{n \to \infty} S_{n-1} = L$. Since $u_n = S_n - S_{n-1}$ for all $n \ge 2$,
$$\lim_{n \to \infty} u_n = \lim_{n \to \infty} (S_n - S_{n-1}) = L - L = 0.$$

**Two Critical Consequences:**

1. **Converse is FALSE (necessary, NOT sufficient):** $\lim_{n \to \infty} u_n = 0$ does **not** guarantee convergence.
   - *Counterexample (Lecture 2):* Consider $\sum_{n=1}^{\infty} \frac{1}{\sqrt{n}} = 1 + \frac{1}{\sqrt{2}} + \frac{1}{\sqrt{3}} + \dots$
     - Here $\lim_{n \to \infty} u_n = \lim_{n \to \infty} \frac{1}{\sqrt{n}} = 0$.
     - Yet for every $k \in \{1, 2, \dots, n\}$, we have $k \le n \implies \sqrt{k} \le \sqrt{n} \implies \frac{1}{\sqrt{k}} \ge \frac{1}{\sqrt{n}}$ (with strict inequality for $k < n$). Summing from $k = 1$ to $n$:
       $$S_n = 1 + \frac{1}{\sqrt{2}} + \dots + \frac{1}{\sqrt{n}} \ge \underbrace{\frac{1}{\sqrt{n}} + \frac{1}{\sqrt{n}} + \dots + \frac{1}{\sqrt{n}}}_{n \text{ terms}} = \frac{n}{\sqrt{n}} = \sqrt{n}$$
       *(strictly $S_n > \sqrt{n}$ for all $n \ge 2$).*
     - Since $\lim_{n \to \infty} \sqrt{n} = +\infty$, it follows that $\lim_{n \to \infty} S_n = +\infty$ — the series **diverges**, even though $u_n \to 0$.

2. **Contrapositive = Divergence Test** *(since $(A \implies B) \iff (\neg B \implies \neg A)$)*:
   $$\lim_{n \to \infty} u_n \neq 0 \;\text{(or does not exist)} \implies \sum_{n=1}^{\infty} u_n \text{ is NOT convergent (diverges or oscillates)}.$$
   - Always run this as your **first quick check** on any series. Note that the contrapositive alone tells you "not convergent" — to distinguish divergence to $\pm\infty$ from oscillation, check the sign/structure of $u_n$.
   - *Worked Example (Lecture 2):* $\sum_{n=1}^{\infty} \frac{n}{n+1} = \frac{1}{2} + \frac{2}{3} + \frac{3}{4} + \dots$
     $$\lim_{n \to \infty} u_n = \lim_{n \to \infty} \frac{n}{n+1} = \lim_{n \to \infty} \frac{1}{1 + \frac{1}{n}} = 1 \neq 0.$$
     By the contrapositive, the series **cannot be convergent** (and since every term is positive, it diverges to $+\infty$).

### 6.2 Adding or Removing Finitely Many Terms

Adding or deleting **finitely many terms** does **not** change whether a series converges, diverges, or oscillates.
- *Watch out:* If the series converges, the **value of its sum** *does* change by the sum of the added/removed terms — only the convergence/divergence nature is invariant.

### 6.3 Multiplying Every Term by a Nonzero Finite Constant

Multiplying every term of $\sum u_n$ by a **nonzero** finite constant $c \neq 0$ does **not** change whether the series converges, diverges, or oscillates (and if $\sum u_n = L$, then $\sum c u_n = c L$).

> [!warning] Rigor Catch from Lecture 2
> In class, Result 3 was stated for multiplication "by a finite number" without specifying **$c \neq 0$**. That exception is mandatory: if $c = 0$, multiplying a divergent series (e.g. $\sum_{n=1}^{\infty} 1$) by $0$ turns it into $0 + 0 + 0 + \dots$, which **converges to $0$**. Always write $c \neq 0$.

### 6.4 Sum (and Linear Combination) of Two Convergent Series

If $\sum_{n=1}^{\infty} u_n$ converges to $L_1$ and $\sum_{n=1}^{\infty} v_n$ converges to $L_2$, then $\sum_{n=1}^{\infty} (u_n + v_n)$ converges to $L_1 + L_2$. Combined with Result 6.3, any linear combination $\sum (a u_n + b v_n)$ converges to $a L_1 + b L_2$.

- *Exam traps to remember:*
  - **Convergent + Divergent = Divergent** (otherwise subtracting the convergent series would force the divergent one to converge).
  - **Divergent + Divergent = Inconclusive** — e.g., $u_n = 1$ and $v_n = -1$ both diverge, yet $\sum (u_n + v_n) = \sum 0 = 0$ converges!

---

## 7. Standard Series Expansions to Memorize

Dr. Sunitha explicitly asked the class to revise all standard expansions before Lecture 2:

| Function | Maclaurin Series | Region of Convergence |
| :--- | :--- | :--- |
| $e^x$ | $1 + \frac{x}{1!} + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots = \sum_{n=0}^{\infty} \frac{x^n}{n!}$ | $x \in \mathbb{R}$ |
| $\sin x$ | $x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{(2n+1)!}$ | $x \in \mathbb{R}$ |
| $\cos x$ | $1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \dots = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n}}{(2n)!}$ | $x \in \mathbb{R}$ |
| $\frac{1}{1-x}$ | $1 + x + x^2 + x^3 + \dots = \sum_{n=0}^{\infty} x^n$ | $|x| < 1$ |
| $\frac{1}{1+x}$ | $1 - x + x^2 - x^3 + \dots = \sum_{n=0}^{\infty} (-1)^n x^n$ | $|x| < 1$ |
| $\ln(1+x)$ | $x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \dots = \sum_{n=1}^{\infty} \frac{(-1)^{n-1} x^n}{n}$ | $-1 < x \le 1$ |
| $\ln(1-x)$ | $-\left(x + \frac{x^2}{2} + \frac{x^3}{3} + \frac{x^4}{4} + \dots\right) = -\sum_{n=1}^{\infty} \frac{x^n}{n}$ | $-1 \le x < 1$ |
| $\tan x$ | $x + \frac{x^3}{3} + \frac{2x^5}{15} + \dots$ | $|x| < \frac{\pi}{2}$ |

## Related

- [[00 Mathematics II|Mathematics II]]
- [[Positive-Term Series Tests]]
- [[Mathematics II Terminology and Notation]]
- [[PYQ & Tutorial Exam Audit]]
