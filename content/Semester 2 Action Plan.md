---
type: study-plan
tags:
  - nitc/sem2
  - ep/action-plan
status: active
---

# Semester 2 Action Plan & Pre-Study Guide (19 Credits)

Source: [Courseplan EP.pdf](file:///Users/devangagarwal/Downloads/Important%20Documents/NITC%20EP/EP%20COURSEWORK%20REFERENCES/Courseplan%20EP.pdf) (Pages 19–26) · See also [[Semester 2 YouTube Playlists]] and [[B.Tech EP Course Plan & Graduation Roadmap]].

---

## 1. Semester 2 Lineup at a Glance

| Code | Course | Cr | L-T-P-O | Cat | Head-Start Priority | Go-To Primary Resource |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| `PH1113E` | Electromagnetics | 3 | 3-1*-0-6 | PC | **High** | D. J. Griffiths, *Introduction to Electrodynamics* (4th ed.) |
| `PH1111E` | Classical Mechanics | 3 | 3-0-0-6 | PC | **High** | Goldstein / D. A. Wells (*Schaum's Lagrangian Dynamics*) |
| `MA1012E` | Mathematics II | 3 | 3-1*-0-5 | IC | **High** | Gilbert Strang, *Differential Equations & Linear Algebra* / Kreyszig |
| `PH1112E` | Analog Electronics | 3 | 3-0-0-6 | PC | **Medium** | Malvino, *Electronic Principles* / Gayakwad (*Op-Amps*) |
| `MS1001E` | Professional Communication | 3 | 3-1*-0-6 | IC | **Low (GPA boost)** | Bhatnagar & Bhatnagar / HBR Guide to Better Business Writing |
| `PH1192E` | Electronics Lab-I | 2 | 0-0-3-3 | PC | **Lab (pairs w/ PH1112E)** | Gayakwad / [Virtual Labs](https://www.vlab.co.in/broad-area-electronics-and-communications) |
| `PH1193E` | EM Simulations Lab | 2 | 0-0-3-3 | PC | **Lab (pairs w/ PH1113E)** | Rumpf / [MEEP Docs](https://meep.readthedocs.io/en/latest/) / COMSOL |

> [!tip] CGPA Strategy
> Every 3-credit course carries the exact same weight (`3/19 = 15.8%` of Sem 2 SGPA). Locking in an **S/A** in `MS1001E` and both 2-credit labs (`PH1192E`, `PH1193E`) gives you a huge GPA floor while you focus deep study time on `PH1113E`, `PH1111E`, and `MA1012E`. **Extra stakes this semester:** Admission to an optional **Minor Programme** (Ordinances R.3.4) is decided purely on your **Sem 1 + Sem 2 CGPA** (see [[B.Tech EP Course Plan & Graduation Roadmap]]).

---

## 2. Pre-Semester 7-Day Brush-Up Sprint

Complete this before classes start so Week 1–3 lectures make immediate sense:

- [ ] **Days 1–2 — Vector Calculus (`PH1113E` foundation):** Read **Griffiths Ch. 1** — gradient, divergence, curl, cylindrical & spherical coordinates, line/surface/volume integrals, Gauss' Divergence Theorem, and Stokes' Theorem.
- [ ] **Day 3 — Single-Variable Calculus & ODE Warmup (`MA1012E`):** Refresh limits, L'Hôpital's rule, Taylor series, and basic integration techniques + separable/linear 1st-order ODEs.
- [ ] **Day 4 — Partial Derivatives & Mechanics Warmup (`PH1111E`):** Refresh partial derivatives + multivariable chain rule ($\frac{\partial L}{\partial q}$, $\frac{\partial L}{\partial \dot{q}}$), conservative forces/potential energy, and SHM/damped oscillations.
- [ ] **Day 5 — Preview Week 1 of Classical Mechanics (`PH1111E`):** Read the basics of generalized coordinates, constraints, and how to write $L = T - V$ and apply Euler-Lagrange equations to simple systems (pendulum, Atwood machine, bead on a wire).
- [ ] **Day 6 — Circuit Basics (`PH1112E` + `PH1192E`):** Refresh Ohm's law, KVL, KCL, voltage/current dividers, and skim Thevenin's & Norton's theorems + ideal op-amp golden rules.
- [ ] **Day 7 — Linear Algebra & Tools Setup (`MA1012E` + `PH1193E`):** Refresh basic matrix multiplication, determinants, and solving $Ax = b$ by Gaussian elimination; skim [MEEP](https://meep.readthedocs.io/en/latest/) docs to see what FDTD simulation looks like.

---

## 3. Course-by-Course Detailed Syllabus & Pre-Study Guide

### `PH1113E` — Electromagnetics *(3 cr · 3-1*-0-6 · p. 24)*

**Pre-study before Week 1:** Griffiths Ch. 1 (Vector Analysis) + skim Ch. 2.1–2.2 (Coulomb's Law & Gauss's Law).

#### Detailed Syllabus
1. **Electrostatics:** Scalar & vector fields, Coulomb's law, electric flux & Gauss's law, divergence of $\mathbf{E}$, electric potential, line integral & curl of $\mathbf{E}$, Poisson and Laplace equations, electrostatic work & energy, conductors & electric fields, field/potential of dipoles, electric polarization vector, Gauss's law in dielectrics, electrostatic boundary conditions.
2. **Magnetostatics:** Electric current, current density (surface & volume), continuity equation, magnetic field, Biot-Savart law, divergence & curl of $\mathbf{B}$, Ampere's law, magnetic dipole field & dipole in external field, magnetostatic energy, magnetized materials, magnetostatic boundary conditions.
3. **Time-Dependent Fields:** Electromotive force (EMF), Faraday's law, Lenz's law, electromagnetic induction, mutual & self-inductance, Maxwell's equations, Maxwell's correction to Ampere's law (displacement current), EM energy density, Poynting's theorem.
4. **Electromagnetic Waves:** Maxwell's equations in free space, wave equation, plane wave solutions, structure of EM waves, spherical waves, propagation in dielectric media & refractive index.

#### Official References
1. D. J. Griffiths, *Introduction to Electrodynamics* (4th ed.), PHI Learning, 2012. *(Best primary book — start here.)*
2. E. Purcell & D. Morin, *Electricity and Magnetism* (3rd ed.), Cambridge University Press, 2013.
3. M. O. Sadiku, *Elements of Electromagnetics* (4th ed.), Oxford, 2009.
4. D. J. Cheng, *Field and Wave Electromagnetics* (2nd ed.), Pearson, 2014.
5. R. P. Feynman, R. Leighton & M. Sands, *Feynman Lectures on Physics Vol. II*, Pearson, 2012.
6. J. Edminister, *Schaum's Outline: Theory and Problems in Electromagnetics* (2nd ed.), McGraw-Hill, 1979. *(Great for exam problem practice.)*

---

### `PH1111E` — Classical Mechanics *(3 cr · 3-0-0-6 · p. 22 · 35-lecture class plan)*

**Pre-study before Week 1:** Generalized coordinates, constraints, calculus of variations (shortest path / brachistochrone intuition), and deriving Euler-Lagrange equations for 2–3 standard systems.

#### Detailed Syllabus
1. **Lagrangian Method:** Constraints, generalized coordinates, virtual displacements, D'Alembert's principle, calculus of variations & examples, Lagrangian & Euler-Lagrange equations with examples, central force motion, orbits and scattering.
2. **Hamilton's Equations & Canonical Transformations:** Legendre transformations, Hamilton's equations & examples, cyclic coordinates, symmetry, conservation principles & Noether's theorem, canonical transformations, Poisson bracket formulation, **Liouville's theorem** *(added/flagged in Lecture 1)*.
3. **Normal Modes of Oscillation:** System of coupled oscillators, eigenvalue problem & normal modes, damping, forced oscillations & resonance, dynamical stability.
4. **Special Relativity:** Special theory of relativity, Lorentz transformation, consequences of special relativity, relativistic mechanics & dynamics, four-vectors, tensors, metric, space-time diagrams.

#### Official References
1. H. Goldstein, C. P. Poole & J. Safko, *Classical Mechanics* (3rd ed.), Pearson, 2011.
2. Landau & Lifshitz, *Mechanics: Course of Theoretical Physics Vol. I* (3rd ed.), Butterworth-Heinemann, 2010.
3. D. Kleppner & R. J. Kolenkow, *An Introduction to Mechanics* (1st ed.), McGraw-Hill, 2017.
4. M. R. Spiegel, *Theoretical Mechanics* (Schaum's Series), McGraw-Hill, 2017.
5. D. A. Wells, *Lagrangian Dynamics* (Schaum's Outlines), McGraw-Hill, 1967. *(Very friendly for solving Lagrangian problems early.)*
6. **Professor-cited in Lecture 1:** A. Sommerfeld, *Lectures on Theoretical Physics, Vol. 1: Mechanics* & *Feynman Lectures on Physics*.

---

### `MA1012E` — Mathematics II *(3 cr · 3-1*-0-5 · Common to CSE/EP · p. 19)*

**Course Hub:** [[00 Mathematics II]] · [[PYQ & Tutorial Exam Audit]]
**Pre-study before Week 1:** Convergence of sequences/series (ratio, root, comparison tests) + Gaussian elimination on $3 \times 3$ systems.
**PYQs & Tutorials (NITC CSEA Drive):** [Mathematics 2 Drive Folder](https://drive.google.com/drive/u/0/folders/1Kx3HgM69RkcHIt-UyDJX-eGdew411G_A) (downloaded locally to `EP COURSEWORK REFERENCES/01 Courses/Mathematics II (MA1012E)/`) · [YouTube Playlist (30 videos, PYQ-audited)](https://www.youtube.com/playlist?list=PLN7lwrxi_8zQ)
> [!note] PYQ Audit Highlights
> Don't overlook **1st-order ODEs** (exact, linear/IF, Bernoulli), **Picard–Lindelöf** ($\delta=\min(a,b/M)$), **Cauchy–Euler ODEs**, **Taylor Remainder bounds**, **abstract vector spaces / change-of-basis $P_{C\leftarrow B}$**, **matrix representation $[T]_B^C$**, **quadratic forms**, and **formal 2nd-order ODE proofs** (`Important_DE_results.pdf`). Skip Laplace, Beta/Gamma, and Gram–Schmidt in the older 2021–23 (`MA1002D`) papers.

#### Detailed Syllabus
1. **Sequences, Series & Fourier Series:** Numerical sequences, Cauchy sequence, convergence of sequences & series, convergence tests, absolute convergence; sequences of functions, power series, radius of convergence, Taylor series; periodic functions, Fourier series expansions & half-range expansions.
2. **Ordinary Differential Equations (ODEs):** Existence & uniqueness of 1st-order ODEs, methods of solving 1st-order ODEs, linear ODEs; 2nd-order linear homogeneous ODEs with constant coefficients, fundamental system of solutions, Wronskian, linear independence, method of undetermined coefficients, variation of parameters.
3. **Linear Systems & Vector Spaces:** Gaussian elimination, row echelon form, row space & row rank, existence/uniqueness, homogeneous systems, solution space, rank-nullity relation; abstract vector spaces, subspaces, linear independence & span, basis, dimension, linear transformations, kernel, range, rank-nullity theorem.
4. **Eigenvalues, Diagonalisation & ODE Systems:** Coordinates, matrix representation of linear transformations, change of basis, eigenspaces, diagonalisation of linear operators; eigenvalues & eigenvectors, Cayley-Hamilton theorem, diagonalisation of symmetric matrices, quadratic forms, transformation to principal axes, eigenvalue method for systems of 1st-order linear ODEs with constant coefficients.

#### Official References
1. H. Anton, I. Bivens & S. Davis, *Calculus* (10th ed.), John Wiley & Sons, 2015.
2. T. M. Apostol, *Calculus Vol. 1* (1st ed.), Wiley New Delhi, 2014.
3. E. Kreyszig, *Advanced Engineering Mathematics* (10th ed.), Wiley, 2015. *(Best all-in-one for ODEs, Fourier series, and linear algebra exercises.)*
4. Gilbert Strang, *Differential Equations and Linear Algebra*, Cambridge Press, 2014.
5. S. W. Goode & S. Annin, *Differential Equations and Linear Algebra*, Pearson Prentice Hall, 2007.
6. O. Bretscher, *Linear Algebra with Applications*, Prentice Hall, 1997.

---

### `PH1112E` — Analog Electronics *(3 cr · 3-0-0-6 · p. 23)*

**Pre-study before Week 1:** KVL/KCL, voltage & current dividers, Thevenin/Norton equivalent circuits, and ideal op-amp inverting/non-inverting configurations.

#### Detailed Syllabus
1. **Network & Circuit Theorems:** Voltage & current sources, superposition theorem, Thevenin's theorem, Norton's theorem, Thevenin-Norton conversions, maximum power transfer theorem, star-delta transformations, equivalent circuits & physics applications.
2. **Operational Amplifiers (Fundamentals & Non-Idealities):** Open-loop op-amp configurations, feedback configurations (voltage-series & voltage-shunt), 1-op-amp & 2-op-amp differential amplifiers, current-to-voltage converter; input offset voltage, input bias/offset current, total output offset voltage, CMRR, compensating networks, slew rate (causes, equation, effects in applications).
3. **Op-Amp Applications, Oscillators & Timers:** Summing, scaling & averaging amplifiers, subtractor, integrator, differentiator, instrumentation amplifier, voltage-to-current converter; sinusoidal oscillators (phase-shift & Wien bridge), comparators, Schmitt trigger; **555 timer** (monostable & astable multivibrators & applications); Phase-Locked Loop (PLL) operating principles & applications; voltage regulators.
4. **Active Filters & Semiconductor Devices:** Filter theory, transfer functions, poles & zeros, filter responses, design of active low-pass, high-pass, band-pass, and band-stop (notch) filters using op-amps; special diodes (Schottky, LED, varactor, photodiode, tunnel diode), FET, MOSFET, DIAC, TRIAC, SCR.

#### Official References
1. A. Malvino, D. Bates & P. Hoppe, *Electronic Principles* (9th ed.), McGraw-Hill, 2020.
2. T. L. Floyd & D. M. Buchla, *Basic Operational Amplifiers and Linear Integrated Circuits*, Pearson Education Asia, 2003.
3. R. A. Gayakwad, *Op-Amps and Linear Integrated Circuits*, Prentice Hall of India, 2009. *(Standard Indian exam & lab companion.)*
4. W. D. Stanley, *Operational Amplifiers with Linear Integrated Circuits*, Pearson, 2004.
5. R. F. Coughlin & F. F. Driscoll, *Op-Amps and Linear Integrated Circuits* (4th ed.), Prentice Hall of India, 2003.
6. A. S. Sedra & K. C. Smith, *Microelectronic Circuits* (6th ed.), Oxford University Press, 2011.

---

### `MS1001E` — Professional Communication *(3 cr · 3-1*-0-6 · pp. 20–21)*

**Pre-study before Week 1:** None needed — stay consistent with class participation, assignments, and presentations for an easy high grade.

#### Detailed Syllabus
1. **Listening & Reading Comprehension:** Conversation starters, polite enquiries/requests/feedback, describing graphs/tables/charts, commonly confused words, sense groups, academic lecture listening & note-taking, public speaking.
2. **Vocabulary & Speaking:** Professional vocabulary, sentence structures, subject-verb concord, auxiliary verbs & modals, skimming/scanning, main ideas, critical reading, text structures (sequence, compare/contrast, cause/effect, problem/solution), rhetorical/cultural aspects, drawing inferences & judgments.
3. **Effective Writing:** Note-making, summarizing, paraphrasing, multimedia aids, paragraph cohesion & transitions, avoiding ambiguity & cleft sentences, writing technical instructions/descriptions/explanations, official letters & emails, abstract writing.
4. **Communication at Workplace:** Communication theory/modes, verbal & non-verbal tone, formal/informal, passive/assertive/aggressive styles, body language, group discussions, presentations, active listening, persuasion & negotiation, telephone etiquette, digital netiquette, ethical & inclusive communication.

#### Official References
1. N. Bhatnagar & M. Bhatnagar, *Communicative English for Engineers and Professionals*, Dorling Kindersley, 2010.
2. M. Foley & D. Hall, *Longman Advanced Learners' Grammar*, Pearson Education, 2018.
3. B. A. Garner, *HBR Guide to Better Business Writing*, Harvard Business Review Press, 2012.
4. M. Hewings, *Advanced Grammar in Use*, Cambridge University Press, 2013.
5. M. Ibbotson, *Cambridge English for Engineering*, Cambridge University Press, 2015.
6. S. Kumar & P. Lata, *Communication Skills*, Oxford University Press, 2015.
7. N. Sudarshana & C. Savitha, *English for Technical Communication*, Cambridge English, 2016.

---

### `PH1192E` — Electronics Lab - I *(2 cr · 0-0-3-3 · p. 25)*

**Pre-lab habit:** Before each lab, read the circuit diagram & pinout of **IC741** / **555 timer** and try the circuit on [Virtual Labs](https://www.vlab.co.in/broad-area-electronics-and-communications) or a quick simulator so debugging on the breadboard takes half the time.

#### List of Experiments (10)
1. Inverting, non-inverting amplifiers, and voltage follower circuits using IC741
2. Voltage-to-current converting amplifier
3. Differentiator and integrator using IC741
4. Half-wave and full-wave active rectifiers using IC741
5. Instrumentation amplifier using IC741
6. Wien bridge oscillator using IC741 / Waveform generators (sine, square, triangular)
7. First-order low-pass, high-pass Butterworth filters, and Notch filter
8. Astable multivibrator using IC741
9. Astable and monostable multivibrators using 555 timer
10. Voltage comparators and Schmitt Trigger

#### Official References
1. T. L. Floyd & D. M. Buchla, *Basic Operational Amplifiers and Linear Integrated Circuits*, Pearson, 2003.
2. R. A. Gayakwad, *Op-Amps and Linear Integrated Circuits*, PHI, 2009.
3. W. D. Stanley, *Operational Amplifiers with Linear Integrated Circuits*, Pearson, 2004.
4. R. F. Coughlin & F. F. Driscoll, *Op-Amps and Linear Integrated Circuits* (4th ed.), PHI, 2003.
5. A. S. Sedra & K. C. Smith, *Microelectronic Circuits* (6th ed.), Oxford University Press, 2011.
6. Virtual Labs: https://www.vlab.co.in/broad-area-electronics-and-communications

---

### `PH1193E` — Electromagnetics Simulations Lab *(2 cr · 0-0-3-3 · p. 26)*

**Pre-lab habit:** Focus on understanding the **physics + boundary conditions** behind FEM (Finite Element Method — COMSOL) and FDTD (Finite-Difference Time-Domain — MEEP) rather than just clicking buttons; this pairs directly with `PH1113E` Electromagnetics.

#### List of Experiments (12)
1. Solve 2D/3D electrostatic boundary value problems numerically; plot electric potential & field distributions
2. Simulate (i) capacitor fringing fields and (ii) eddy current distributions in metallic plates near a 50 Hz AC conductor
3. Compute and plot the magnetostatic force between an iron rod and a permanent magnet
4. Design an electric dipole antenna and plot its electric field and radiation pattern
5. Design a Helmholtz coil and plot its magnetic field distribution
6. Study Mie scattering of a lossless dielectric sphere and plot differential radar cross-section
7. Find eigenmodes and quality factors ($Q$) of a dielectric ring resonator
8. Simulate Gaussian wave propagation in a nonlinear medium
9. Animate electromagnetic modes of rectangular and slab waveguides
10. Compute Fresnel's coefficients for TE and TM waves incident on a dielectric slab from air and compare with analytical results
11. Design wire-grid polarizers and verify cross-polarization conversion
12. Design a magnetic lens and plot electron beam trajectories in a spatially varying magnetic field

#### Official References & Tools
1. R. C. Rumpf, *Electromagnetic and Photonic Simulation for the Beginner*, Artech Press, 2022.
2. A. Taflove, A. Oskooi & S. G. Johnson, *Advances in FDTD Computational Electrodynamics: Photonics and Nanotechnology*, Artech, 2013.
3. **MEEP** (Open-source FDTD solver): https://meep.readthedocs.io/en/latest/
4. **COMSOL RF Module**: https://www.comsol.com

---

## Related

- [[00 Courses]]
- [[B.Tech EP Course Plan & Graduation Roadmap]]
- [[Home]]
