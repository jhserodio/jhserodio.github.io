---
title: "The Viability of Cryptographic Algorithms in the Age of Artificial Intelligence and Quantum Computing"
description: "A mathematical and architectural analysis of Anthropic's discoveries, the Web's exposure, and the challenges of transitioning to post-quantum cryptography."
lang: en
translationKey: cryptographic-algorithms-viability-ai-quantum
publishedAt: 2026-12-03
tags: [mathematics, cryptography, post-quantum-cryptography, quantum-computing, algorithms, artificial-intelligence, security, software-architecture]
cover: "/article-images/web-security-state.png"
publish: true
---

## Introduction

We are living through a period of transformation and caution in the technology world. Some of the mathematical foundations on which we build our computational systems are being reassessed, partly because of the analytical capabilities and productivity afforded by artificial intelligence, and partly because highly skilled researchers are using these tools to investigate mathematical problems that have remained open for decades.

As a consequence, we can expect advances in computational theory, new algorithmic approaches, and eventually greater efficiency in information processing. However, many of the mathematical properties that underpin the security of our systems may also be exploited by these discoveries.

Over the past few years, I have been studying Applied Computational Mathematics intensively as my second undergraduate degree, while preparing to enter a master's program in 2027.

Following recent discoveries in cryptography, I see two equally concerning extremes. On one side, there is the alarmism of those who believe a *cryptocalypse*, a widespread collapse of digital security, is imminent. On the other, there is the false sense of security of those who consider quantum risks too distant to justify any changes to their applications.

According to the [2026 State of PQC on the Web report by F5 Labs](https://www.f5.com/labs/articles/2026-state-of-pqc-on-the-web), published on September 22, 2026, approximately **46% of the websites among the one million domains surveyed still did not support post-quantum key establishment**.

An even more interesting figure emerges when Cloudflare-hosted domains are excluded from that survey: post-quantum cryptography adoption falls from 54% to just 22%.

On September 8, 2026, [Cloudflare published its own analysis](https://blog.cloudflare.com/automatic-key-exchange-for-origins/) indicating that only 12.8% of the observed origin servers supported post-quantum key establishment. This means that approximately **87.2% of the origin servers in that sample still did not offer such protection**.

These figures do not mean that those systems are currently compromised. They mean that a significant portion of digital infrastructure still relies on cryptographic mechanisms vulnerable to sufficiently advanced quantum computers.

These mechanisms include RSA and elliptic-curve algorithms such as ECDH and ECDSA. Their vulnerability to quantum computing has been known since 1994, when mathematician Peter Shor introduced a quantum algorithm capable of solving integer factorization and discrete logarithm problems in polynomial time.

With this context in mind, I decided to investigate the subject from two perspectives: mathematics, which I have been studying academically, and architecture, which is part of my professional background.

I have been programming since I was 15 and have more than a decade of professional experience in software engineering, having worked in full-stack development, technical leadership, and systems architecture, including financial applications, distributed systems, integrations, and cloud infrastructure.

That experience leads me to consider that a mathematical discovery, however significant, must be evaluated within the computational and operational context in which it will be applied.

In this article, I will discuss Anthropic's recent discoveries, their mathematical foundations, their impact on cryptography, the main risks for modern applications, and which algorithms remain viable.

I will also discuss the exposure of technologies used in web development and possible migration strategies, leaving experimental implementations of the mathematical components, controlled simulations, and architectural case studies for future work.

## 1. Recent developments

Discussions about cryptographic security took on a new dimension in the second half of 2026.

We are not looking at a single event, but a sequence of mathematical advances, security incidents, and government initiatives that demonstrate the need to reassess our protection strategies.

### 1.1. July 2026 — The discovery involving HAWK

On July 28, 2026, Anthropic published [Discovering Cryptographic Weaknesses with Claude](https://www.anthropic.com/research/discovering-cryptographic-weaknesses).

Among the results was an advance in the cryptanalysis of HAWK, a lattice-based post-quantum digital signature candidate.

The discovery demonstrated that artificial intelligence can contribute directly to identifying mathematical weaknesses in modern cryptographic constructions.

The case is particularly relevant because it does not simply depend on the existence of large-scale quantum computers. It demonstrates how new mathematical analysis techniques can change the security estimates of an algorithm.

The same work presented advances in the cryptanalysis of reduced-round variants of AES. This result does not constitute a break of the full AES versions used in production.

These discoveries highlight the importance of continually subjecting cryptographic algorithms to new research, without confusing experimental advances with compromises of real systems.

### 1.2. September 2026 — New questions about Classic McEliece

Independently of Anthropic's research, other cryptanalytic advances began to raise questions about the security margins of Classic McEliece.

Unlike lattice-based algorithms, Classic McEliece bases its security on problems related to error-correcting codes, specifically binary Goppa codes.

In September 2026, Germany's Federal Office for Information Security (BSI) recommended caution in light of the new results and advised against using Classic McEliece in new developments.

This does not amount to a demonstration of a practical break of the previously recommended cryptographic parameters, nor is it a consequence of Anthropic's discoveries.

The case demonstrates that different mathematical families must be assessed individually and that a long history of resistance to cryptanalysis is not a permanent guarantee.

### 1.3. October 2026 — The compromise of certificate authorities

In October 2026, weaknesses were identified in the private keys associated with eight intermediate certificate authority certificates issued by eMudhra.

These certificates used elliptic-curve cryptography, specifically ECDSA with the P-384 curve.

Despite using a mathematically robust construction against known classical attacks, a flaw in the key generation process compromised the security of the affected certificate authorities.

The incident required certificate revocation and emergency measures by those responsible for the chains of trust.

This case illustrates a fundamental distinction: **there was no general mathematical break of the P-384 curve, but rather a failure in the implementation and key generation process**.

Even if these certificate authorities had used post-quantum algorithms, equivalent failures could have compromised their security guarantees.

The [official eMudhra statement](https://emudhra.com/en/post/certificate-security-incident/) describes the incident.

### 1.4. November 2026 — Anthropic's discoveries

On November 30, 2026, Anthropic released four scientific papers on the mathematics of lattices, accompanied by formalizations in Lean 4.

The main paper, *Galactic quasi-polynomial quantum algorithms for integral and module lattices*, presents quantum algorithms capable of solving certain classes of mathematical problems with quasi-polynomial complexity.

These problems are directly related to some of the main post-quantum cryptographic mechanisms currently standardized.

The publication prompted speculation about a possible break of the ML-KEM and ML-DSA standards.

However, the initial assessment by the [Cryptography Incident Review Group — CIRG](https://cirg.org/statements/1/) indicates that the proposed algorithms are still far from compromising the cryptographic parameters currently in use.

The discovery is significant from an asymptotic perspective, but it does not constitute an immediate practical break.

### 1.5. December 2026 — Accelerating the post-quantum transition

On December 2, 2026, the [National Security Agency — NSA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) issued a statement recommending that the transition of US national security systems to post-quantum algorithms be accelerated.

The recommendation includes identifying vulnerable cryptographic dependencies, modernizing systems, and adopting the algorithms specified by the CNSA 2.0 suite.

It is important to understand that these guidelines have a specific scope and do not constitute a universal obligation for all commercial applications.

As of the date of this analysis, December 3, 2026, I have not identified evidence of production systems compromised directly through execution of the new quantum algorithms published by Anthropic in November.

That does not make the discovery irrelevant. On the contrary, it demonstrates that we have an opportunity to investigate its impact and modernize our systems before potential improvements become operationally viable.

## 2. The discovery: what actually changed?

To understand the significance of Anthropic's work, we need to understand why certain mathematical problems are used in cryptography.

Much of asymmetric cryptography relies on operations that are relatively efficient in one direction but computationally difficult to reverse.

A classic example is the multiplication of two prime numbers:

$$
N=p\cdot q.
$$

Computing $N$ given $p$ and $q$ is efficient. However, recovering the prime factors of a sufficiently large integer is a computationally difficult problem for known classical algorithms.

This difficulty is among the foundations of RSA security.

Post-quantum cryptographic algorithms exploit other mathematical problems, including those involving lattices.

### 2.1. What are lattices?

A lattice is a discrete set of points obtained through integer linear combinations of linearly independent vectors.

Mathematically, given a basis

$$
B=(b_1,b_2,\ldots,b_d),
$$

we define the lattice:

$$
\Lambda(B)=
\left\{
\sum_{i=1}^{d}z_i b_i
\mid z_i\in\mathbb{Z}
\right\}.
$$

We can imagine a two-dimensional lattice as a grid of points distributed across a plane.

Finding the closest point to a given position on that grid seems relatively straightforward. However, when working with hundreds or thousands of dimensions and non-orthogonal bases, some of these problems become extremely difficult.

It is precisely this difficulty that several cryptographic constructions exploit.

### 2.2. The mathematical problems investigated

Anthropic's work presents advances across different classes of problems.

| Problem | Simplified definition |
|---|---|
| SVP — Shortest Vector Problem | Find the shortest nonzero vector in a lattice. |
| SIVP — Shortest Independent Vectors Problem | Find a set of short, linearly independent vectors. |
| CVP — Closest Vector Problem | Find the lattice vector closest to an arbitrary point. |
| Module-LWE — Module Learning With Errors | Recover unknown information from modular systems of equations perturbed by errors. |
| Module-SIS — Module Short Integer Solution | Find a short, nonzero integer solution to a homogeneous modular system. |
| LIP — Lattice Isomorphism Problem | Determine isometries between lattices. |

The paper presents algorithms for solving or approximating these problems under specific hypotheses.

For SVP, SIVP, and CVP on the module lattices considered, approximation factors of order $O(kn)$ are obtained, where $k$ denotes the module rank and $n$ the ring degree.

This means that the algorithm does not necessarily find the exact optimal solution, but a solution whose quality is mathematically bounded relative to the optimum.

The results do not cover all instances of these problems indiscriminately.

### 2.3. The four scientific papers

The papers are available in the [Anthropic formal-math repository](https://github.com/anthropics/formal-math/tree/main/lattices).

| Paper | Main contribution |
|---|---|
| Galactic quasi-polynomial quantum algorithms for integral and module lattices | New quantum algorithms for classes of problems involving integral and structured lattices. |
| Approximate search SVP reduces to SIS and SIVP and, quantumly, to LWE and GapSVP | New computational relationships and reductions between fundamental lattice problems. |
| A converse of the dual attack, and a quantum equivalence of SIVP and LWE at small noise rates | Relationships between SIVP and LWE under certain noise regimes. |
| Public-key encryption from GapSVP within Õ(n), classically | Advances in classical reductions underlying public-key cryptographic constructions. |

While the first paper presents a new algorithmic approach capable of changing our understanding of the difficulty of certain structured problems, the companion papers investigate mathematical relationships important to the foundations of lattice-based cryptography.

A mathematical reduction establishes a relationship between two computational problems. Under specific hypotheses, it allows us to demonstrate that the ability to solve one problem implies the ability to solve another.

This relationship is particularly important in cryptography because it makes it possible to base the security of a construction on widely studied mathematical problems.

The discovery therefore has two apparently contradictory implications: it identifies new possibilities for cryptanalysis in certain structures while simultaneously contributing to the theoretical foundations of other constructions.

### 2.4. Proofs formalized in Lean 4

A particularly interesting aspect of these papers is the availability of proofs in Lean 4.

Lean is a mathematical proof assistant that allows definitions, theorems, and proofs to be represented in a formal language that can be computationally verified.

This makes it possible to verify the logical validity of deductions, given the formalized definitions, hypotheses, and axioms.

However, verifying a formal proof is not equivalent to demonstrating the operational feasibility of the corresponding algorithm.

A proof may correctly establish that:

$$
T(n)\leq 2^{C\log^2 n},
$$

without the constant $C$ being small enough to permit a practical implementation.

Formalization also does not, by itself, guarantee that the mathematical model fully represents a real cryptographic system.

Anthropic documents the [differences between the papers and their formalizations](https://github.com/anthropics/formal-math/blob/main/lattices/docs/departures.md), including aspects related to data representation, the computational model, the operations being counted, and complexity bounds.

Formal verification therefore increases confidence in the logical validity of the results, but does not eliminate the need for mathematical, computational, and experimental analysis.

## 3. Mathematical and algorithmic details

The main algorithm presented by Anthropic exploits properties of structured lattices over certain cyclotomic rings.

Letting $n$ be a power of two, we have the ring:

$$
R=\mathbb{Z}[x]/(x^n+1).
$$

A lattice of rank $k$ over this ring has integral dimension:

$$
D=kn.
$$

To understand this representation, we can consider each ring element to be represented by a polynomial with integer coefficients and degree less than $n$:

$$
f(x)=a_0+a_1x+\cdots+a_{n-1}x^{n-1}.
$$

Operations are performed subject to the relation:

$$
x^n=-1.
$$

This construction adds algebraic relationships to the geometry of the lattice.

In a module lattice as specified by Definition 9.3 of the paper, multiplication by $x$ acts as an isometry, meaning that it preserves distances and inner products.

If we represent this transformation by $\zeta$, we have:

$$
\langle\zeta u,\zeta v\rangle
=
\langle u,v\rangle,
$$

with

$$
\zeta^n=-I.
$$

This property allows us to investigate the lattice by exploiting both its geometric and algebraic characteristics.

### 3.1. Discrete Gaussian sampling and quantum computing

One of the foundations of the paper is sampling vectors according to a discrete Gaussian distribution on the dual lattice.

Given a lattice $\Lambda$, its dual is defined by:

$$
\Lambda^\sharp=
\left\{
y\in\operatorname{span}_{\mathbb{R}}(\Lambda)
\mid
\langle y,x\rangle\in\mathbb{Z},
\ \forall x\in\Lambda
\right\}.
$$

For a width $s>0$ and a center $c$, the discrete Gaussian distribution can be represented by:

$$
P(Y=y)=
\frac{
e^{-\pi\|y-c\|^2/s^2}
}{
\displaystyle\sum_{z\in\Lambda^\sharp}
e^{-\pi\|z-c\|^2/s^2}
}.
$$

In simplified terms, we are assigning probabilities to points in the dual lattice according to their distances from a given position.

The challenge is not merely to compute these probabilities, but to produce samples following the desired distribution in high-dimensional lattices.

It is in this component that quantum computing plays a fundamental role.

In Parts 1 and 5, the paper uses quantum states called *class states*, which represent superpositions of lattice bases through their Gram matrices and modular classes.

These states contain information about symmetries that are not explicitly available in the original lattice representation.

The research combines subgroup state conversion techniques with Simon's algorithm to investigate these symmetries within certain finite groups whose orders are powers of two.

The results make it possible to construct a decoder for integral lattices under specific conditions. This decoder is combined with the quantum step of Regev's reduction, replacing the need for the LWE oracle used in the original formulation of that reduction.

Conceptually, the advance lies in using geometric properties and algebraic symmetries to perform sampling operations that would be difficult to obtain through conventional methods.

It is important to emphasize that this is a theoretical result concerning quantum algorithms, not an experimental implementation executed on quantum computers of sufficient scale.

### 3.2. Canonical filtration and exploitation of algebraic structure

Another fundamental concept in the paper is the canonical filtration.

The idea is to decompose a lattice into an ordered sequence of sublattices, taking into account their geometric properties and normalized determinants.

For a nonzero lattice $W$ of integral rank $r$, with basis $(w_1,\ldots,w_r)$, we define its Gram matrix by:

$$
G_W=
\left(
\langle w_i,w_j\rangle
\right)_{i,j=1}^{r}.
$$

Its normalized determinant is defined by:

$$
\operatorname{nd}(W)
=
(\det G_W)^{1/(2r)}.
$$

This value represents a measure of the lattice's geometric scale, normalized by its dimension.

We also define:

$$
\operatorname{nd}_{\min}(\Lambda)
=
\min_{0\neq W\subseteq\Lambda}
\operatorname{nd}(W).
$$

A lattice $\Lambda$ is called semistable when:

$$
\operatorname{nd}_{\min}(\Lambda)
=
\operatorname{nd}(\Lambda).
$$

This means that none of its nonzero sublattices has a normalized determinant strictly smaller than that of the entire lattice.

The destabilizing sublattice is the largest sublattice attaining the minimum normalized determinant.

The canonical filtration is a sequence of primitive sublattices:

$$
0=\Lambda_0
\subsetneq\Lambda_1
\subsetneq\cdots
\subsetneq\Lambda_s=\Lambda.
$$

According to Theorem 10.1 of the paper, based on the work of Stuhler, Grayson, and Chen, this sequence is unique when its successive quotients are semistable and their normalized determinants are strictly increasing:

$$
\begin{aligned}
\operatorname{nd}(\Lambda_1/\Lambda_0)
&<
\operatorname{nd}(\Lambda_2/\Lambda_1)
\\
&<\cdots<
\operatorname{nd}(\Lambda_s/\Lambda_{s-1}).
\end{aligned}
$$

This condition is precisely what distinguishes a canonical filtration from an arbitrary decomposition.

Furthermore, lattice isometries preserve the terms of this filtration.

In the case of module lattices, those terms are saturated submodules.

**Exploiting the cyclotomic structure**

The ring structure also plays an essential role in computing the filtration.

For $n\geq 2$, the paper considers the ring of integers of the maximal real subfield of the corresponding cyclotomic field:

$$
\mathcal{O}_N
=
\mathbb{Z}[x+x^{-1}],
\qquad
N=\frac{n}{2}.
$$

The relationship between cyclotomic fields allows these rings to be organized into an algebraic tower.

The algorithm recursively exploits this tower through restriction of scalars:

$$
\mathcal{O}_N
\supseteq
\mathcal{O}_{N/2}
\supseteq
\cdots
\supseteq
\mathcal{O}_1=\mathbb{Z}.
$$

During this process, the field degree decreases and the rank of the representation may increase.

The base case over the integers uses classical techniques, including Gauss reduction for rank-two lattices.

Weyl modules are used in the construction of integral forms that provide mathematical certificates for bounds on the canonical polygon of the lattice.

The filtration is computed by a classical algorithm called `Find`, which uses the `Approx` algorithm and a Gaussian sampling oracle.

Another algorithm, called `Verify`, deterministically verifies the resulting certificates.

The existence of this algebraic structure is one reason why the results cannot be directly generalized to arbitrary lattices.

### 3.3. The gain in computational complexity

From an algorithmic perspective, the most important result concerns asymptotic complexity.

In Table 2 of the paper, the authors establish bounds of the form:

$$
T\leq 2^{C\log^2 m_{\ast}}\beta^C,
$$

where:

$$
m_{\ast}
=
\left\lceil
(2n)^{Ck_{\ast}^{2}}
2^{Ck_{\ast}^{4}}
\right\rceil.
$$

In this expression:

- $n$ denotes the degree of the cyclotomic ring;
- $k_{\ast}$ denotes the relevant rank of the auxiliary lattices;
- $\beta$ denotes the input size in bits;
- $C$ denotes an absolute positive constant, which may vary between bounds.

Taking the base-two logarithm:

$$
\log m_{\ast}
=
O(k_{\ast}^{2}\log n+k_{\ast}^{4}).
$$

Substituting this expression into the original bound gives:

$$
\boxed{
T(n,k_{\ast},\beta)
\leq
2^{O((k_{\ast}^{4}+k_{\ast}^{2}\log n)^2)}
\beta^{O(1)}
}
$$

Taking $k_{\ast}$ to be constant, we obtain:

$$
T(n)
\leq
2^{O(\log^2 n)}
\beta^{O(1)}.
$$

Isolating the dependence on the degree $n$:

$$
2^{O(\log^2 n)}
=
n^{O(\log n)}.
$$

This is quasi-polynomial complexity.

More generally, the bounds remain quasi-polynomial in $n$ when the auxiliary rank grows at most polylogarithmically in $n$.

To understand the significance of this result, we can compare different growth classes.

| Class | Illustrative function |
|---|---|
| Linear | $n$ |
| Polynomial | $n^2$ |
| Quasi-polynomial | $n^{\log_2 n}$ |
| Subexponential | $2^{\sqrt n}$ |
| Exponential | $2^n$ |

For sufficiently large values of $n$, we have:

$$
n^2
<
n^{\log_2 n}
<
2^{\sqrt n}
<
2^n.
$$

This difference represents an important advance in computational theory.

However, the asymptotic behavior of an algorithm does not, by itself, determine its efficiency for realistically sized inputs.

An asymptotically superior algorithm may be entirely impractical for every input that we can currently process.

### 3.4. Why has post-quantum cryptography not been broken?

To understand the practical infeasibility of the new algorithm, we need to analyze separately the dependence on its two main parameters: the ring degree and the module rank.

The ML-KEM and ML-DSA standards use a fixed ring degree:

$$
n=256.
$$

Their different security levels are obtained by changing module dimensions and other cryptographic parameters.

| Algorithm | Ring degree | Matrix dimensions | NIST category |
|---|---:|---:|---:|
| ML-KEM-512 | 256 | 2 × 2 | 1 |
| ML-KEM-768 | 256 | 3 × 3 | 3 |
| ML-KEM-1024 | 256 | 4 × 4 | 5 |
| ML-DSA-44 | 256 | 4 × 4 | 2 |
| ML-DSA-65 | 256 | 6 × 5 | 3 |
| ML-DSA-87 | 256 | 8 × 7 | 5 |

While the new algorithm offers an asymptotic improvement that is particularly relevant when $n$ grows and the rank remains small, current standards mainly increase module dimensions without changing the ring degree.

Returning to the complexity expression and expanding its exponent:

$$
\begin{aligned}
&(k_{\ast}^{4}+k_{\ast}^{2}\log n)^2\\
&=
k_{\ast}^{8}
+
2k_{\ast}^{6}\log n
+
k_{\ast}^{4}(\log n)^2.
\end{aligned}
$$

When $n$ is constant, this expression reduces asymptotically to:

$$
\boxed{
T(k_{\ast},\beta)
\leq
2^{O(k_{\ast}^{8})}\beta^{O(1)}
}
$$

The dependence of the complexity bound on the auxiliary rank therefore remains extremely high.

It is important not to confuse the rank used by the cryptographic scheme with the rank of the auxiliary lattices constructed by the algorithm.

We must also not interpret this expression as a demonstration that the security of ML-KEM or ML-DSA necessarily grows with the eighth power of the rank.

It represents an upper bound on the running time of a specific method, not a lower bound on security against every possible attack.

**The concrete dimension of the problem**

The CIRG assessment indicates that even a hypothetical amount of

$$
2^{1000}
$$

quantum operations would be far below the computational scale required to apply the new method to standardized parameters.

However, the paper itself provides an even more interesting figure.

In Section 9.6, referring to Remark 23.9, the authors consider ML-KEM-512, where:

$$
n=256,\qquad d=m=2.
$$

In this example, computing the canonical filtration involves an auxiliary lattice of rank:

$$
k=d+m+1=5.
$$

According to the paper, some of the resulting sampling instances have integral dimension greater than:

$$
n^{52k^2}.
$$

Substituting the values:

$$
\begin{aligned}
256^{52\cdot5^2}
&=256^{1300}\\
&=(2^8)^{1300}\\
&=\boxed{2^{10400}}.
\end{aligned}
$$

We are looking at a number with approximately 3,131 decimal digits.

To put that order of magnitude into perspective, the observable universe is estimated to contain approximately $10^{80}$ baryons.

However, it is essential to clarify that $2^{10400}$ represents the dimension of certain auxiliary instances used in sampling, not directly the number of quantum operations or qubits required.

This result provides concrete evidence of the gap between the mathematical construction presented and its computational feasibility.

**Other limitations of the results**

The theorems related to Module-LWE depend on specific conditions regarding their parameters, error distributions, and success probabilities.

For the rounded samples of the ML-DSA parameter sets, for example, the paper presents upper bounds on probabilities greater than one.

Since any probability satisfies:

$$
0\leq P(A)\leq1,
$$

an upper bound greater than one does not provide a useful probabilistic guarantee for those instances.

Furthermore, the Module-SIS parameters used by ML-DSA are not addressed by the paper.

Falcon's keys are also explicitly outside the specific results presented on NTRU.

These are the reasons the authors themselves describe their algorithms as *galactic*: mathematically significant and asymptotically superior in certain scenarios, but computationally impractical for current cryptographic parameters.

### 3.5. Why do unstructured lattices present a different scenario?

Another particularly important limitation is described in Section 9.6.

When we consider $n=1$, the nontrivial cyclotomic structure used by the algorithm disappears.

Moreover, the authors observe that when:

$$
k>n^{1/7},
$$

the time bound presented for the quantum algorithms exceeds:

$$
2^{kn}.
$$

This follows, among other factors, from the exponent's dependence on $k^8$. Indeed:

$$
k>n^{1/7}
\implies
k^7>n
\implies
k^8>kn.
$$

For lattices without the additional module structure, corresponding to the case $n=1$, this bound does not provide a subexponential result for general LWE or SIS.

This does not demonstrate that such problems are immune to all future attacks. It only demonstrates that the asymptotic improvement presented does not automatically extend to these classes of problems.

This distinction is especially relevant to FrodoKEM, which uses unstructured LWE and therefore does not rely on the additional structure of cyclotomic rings exploited by the new methods.

The CIRG assessment also considers Anthropic's companion papers to provide favorable evidence for the theoretical foundations of unstructured lattice-based cryptography.

### 3.6. What are the implications for cryptanalysis?

The significance of the discovery lies in the possibility that future mathematical improvements may reduce the costs of these algorithms.

If certain classes of Module-LWE or Module-SIS become computationally tractable with parameters used in real systems, some cryptographic guarantees relating to confidentiality and authenticity may be affected.

Possible consequences include compromise of key establishment, forgery of digital signatures, and loss of confidentiality of information protected by vulnerable constructions.

However, these are conditional consequences, not demonstrated capabilities against current standards.

We need to distinguish the existence of a new cryptanalytic technique from the existence of an operationally executable attack.

## 4. Algorithms that need to be replaced

Despite recent attention to lattices, the algorithms with the clearest need for migration remain those vulnerable to Shor's algorithm.

This conclusion is independent of Anthropic's new work.

### 4.1. RSA and elliptic curves

| Algorithm | Purpose | Mathematical foundation | Status |
|---|---|---|---|
| RSA | Encryption and signatures | Integer factorization | Plan replacement |
| DH | Key establishment | Discrete logarithms | Plan replacement |
| ECDH / X25519 | Key establishment | Elliptic-curve discrete logarithms | Plan replacement or hybrid use |
| DSA | Digital signatures | Discrete logarithms | Plan replacement |
| ECDSA / EdDSA | Digital signatures | Elliptic-curve discrete logarithms | Plan replacement |

The heuristic classical complexity of GNFS, used as a reference algorithm for factoring large integers, can be expressed as:

$$
L_N\left[
\frac{1}{3},
\left(\frac{64}{9}\right)^{1/3}
\right].
$$

The subexponential notation $L$ is defined by:

$$
L_N[\alpha,c]
=
\exp\left(
(c+o(1))
(\ln N)^\alpha
(\ln\ln N)^{1-\alpha}
\right).
$$

For elliptic curves, considering suitable groups of approximate order $2^b$, Pollard's rho algorithm has expected complexity:

$$
O(2^{b/2}).
$$

Shor's algorithm solves the mathematical problems associated with these constructions in polynomial time in the input size, using a suitable quantum computer.

This difference represents a fundamental change in the computational hardness assumption.

### 4.2. Not every system needs to migrate at the same time

Identifying an algorithm vulnerable to quantum computing does not mean that it must immediately be replaced in every system within an organization.

A public API transmitting long-lived financial or medical information has a different risk profile from an internal service processing temporary, disposable information.

However, locating a service within a private network does not guarantee its security.

Private networks may experience credential compromise, lateral movement, traffic interception, and other operational failures.

In certain cases, internal connections may carry information that is more sensitive than the information available at the application's public edge.

Rather than classifying systems exclusively by their location, we should consider exposure, data sensitivity, the duration of cryptographic guarantees, and the difficulty of replacing the technologies involved.

## 5. Different types of cryptographic risk

To establish migration priorities, we need to understand which security properties are being threatened.

### 5.1. Harvest Now, Decrypt Later

The risk known as HNDL, *Harvest Now, Decrypt Later*, consists of the possibility that encrypted information may be collected today and stored for future decryption.

A piece of data may need to remain confidential for decades, even if its transmission took only a few seconds.

This scenario is especially relevant to:

- Government and military information.
- Medical records and genetic data.
- Financial and strategic information.
- Intellectual property.
- Industrial and trade secrets.
- Long-lived private communications.

We do not need to wait until quantum computers are capable of compromising RSA or ECDH for this risk to exist.

Collection may occur today, while eventual decryption would take place in the future.

An important conceptual reference for assessing this urgency is Mosca's inequality:

$$
X+Y>Z,
$$

where:

- $X$ denotes the period for which the information must remain secure;
- $Y$ denotes the time required to complete the migration;
- $Z$ denotes the estimated time until the quantum threat becomes operationally relevant.

When this inequality is satisfied, there is a risk that the organization will not be able to preserve its security guarantees for the entire required period.

Because we do not know the value of $Z$ precisely, we should work with different risk scenarios rather than a deterministic date for the arrival of a cryptographically relevant quantum computer.

### 5.2. Authenticity and signature forgery

Another type of risk concerns the authenticity of information.

Digital certificates, authentication tokens, software signatures, and electronic documents depend on the ability to verify that information was produced or authorized by a legitimate entity.

In this context, we need to distinguish ephemeral credentials from long-lived signatures.

A JWT that expires in fifteen minutes does not necessarily have the same retrospective risk as a firmware signature that needs to remain trustworthy for fifteen years.

However, the token's validity and the validity of the key used to sign it are different properties.

Even short-lived tokens may be forged in the future if the system continues to trust a compromised asymmetric key.

For this reason, digital signature migration must also be planned before the quantum threat becomes operationally viable.

### 5.3. Implementation failures

The eMudhra incident demonstrates that a mathematically robust algorithm may be compromised by implementation failures.

Problems with random number generation, improper key storage, incorrect certificate management, and side channels can compromise constructions that would be secure under their mathematical hypotheses.

Migrating to post-quantum cryptography without addressing these weaknesses does not solve the problem.

### 5.4. Failures that cryptography does not solve

In April 2026, Vercel reported a [security incident involving the compromise of a third-party OAuth integration](https://vercel.com/kb/bulletin/vercel-april-2026-security-incident).

This is an example of how authorization granted to external applications and integrations can compromise information even when the underlying cryptographic algorithms remain secure.

Authorization failures, remote code execution, SQL injection, credential exposure, and excessive permissions are not solved merely by adopting post-quantum cryptography.

A malicious request can be transmitted through a perfectly protected channel.

**The security of the channel does not imply the security of the application.**

### 5.5. Priority matrix

| Scenario | Main risk | Suggested priority |
|---|---|---|
| Public APIs handling long-lived data | HNDL | Critical |
| Connections between services carrying sensitive information | HNDL and authentication | High |
| Certificate authorities and roots of trust | Forgery and long-term validity | High |
| Firmware and artifact signing | Future forgery | High |
| Short-lived tokens | Future forgery | Planned before a practical quantum threat |
| Internal services with ephemeral data | Context-dependent | Individual assessment |
| Authorization failures, RCE, or injection | Application security | Immediate treatment, independent of PQC |

These priorities are initial assessment references, not substitutes for a specific risk analysis.

## 6. Algorithms that remain viable

Not all cryptography relies on the mathematical problems exploited by Shor's algorithm or by recent lattice research.

Several constructions continue to offer significant security margins.

### 6.1. Symmetric cryptography

Algorithms such as AES-256 and ChaCha20 do not rely on integer factorization or discrete logarithms.

For a generic search over a key space of $s$ bits, the classical complexity is:

$$
T_C(s)=O(2^s).
$$

Grover's quantum algorithm offers an idealized quadratic speedup:

$$
T_Q(s)=O(2^{s/2}).
$$

For a 256-bit key:

$$
T_Q(256)=O(2^{128}).
$$

This result represents query complexity in an idealized model, not the full cost of an attack on real quantum hardware.

Another relevant aspect is that Grover's search does not exhibit the same linear scalability as classical search when the search space is divided among multiple machines.

Considering $P$ independent quantum machines and a uniform partition of the search space:

$$
T_Q(s,P)
=
O\left(
\sqrt{\frac{2^s}{P}}
\right).
$$

Therefore:

$$
T_Q(s,P)
=
O\left(
\frac{2^{s/2}}{\sqrt P}
\right).
$$

For AES-256, we have:

$$
T_Q(256,P)
=
O\left(
\frac{2^{128}}{\sqrt P}
\right).
$$

While an ideally parallelized classical search may reduce its running time by a factor proportional to $P$, this parallelization strategy for Grover reduces running time by a factor proportional to $\sqrt P$.

| Independent machines | Ideal classical speedup | Grover quantum speedup |
|---:|---:|---:|
| 4 | 4 times | 2 times |
| 16 | 16 times | 4 times |
| 256 | 256 times | 16 times |
| 1,024 | 1,024 times | 32 times |

Adding the costs of implementing quantum circuits and error correction, there are significant reasons to consider 256-bit symmetric ciphers resistant to known generic attacks.

AES-256 and ChaCha20, used in appropriate authenticated constructions, remain viable options.

### 6.2. Hash functions

Hash functions also behave differently from asymmetric cryptography.

For an ideal hash function with a $b$-bit output:

| Problem | Classical complexity | Idealized quantum complexity |
|---|---|---|
| Preimage | $O(2^b)$ | $O(2^{b/2})$ |
| Collision | $O(2^{b/2})$ | $O(2^{b/3})$ |

For quantum collisions, we also need to consider the assumptions concerning memory and computational resources in the model being used.

Considering different output sizes:

| Hash function | Quantum preimage | Quantum collision |
|---|---:|---:|
| SHA-256 | $2^{128}$ | $2^{85.33}$ |
| SHA-384 | $2^{192}$ | $2^{128}$ |
| SHA-512 | $2^{256}$ | $2^{170.67}$ |

SHA-384, SHA-512, and appropriate variants of the SHA-3 family remain relevant options, respecting the properties required by each application.

This does not mean that SHA-256 must be replaced indiscriminately. The cryptographic property required depends on the purpose for which the hash function is used.

### 6.3. Post-quantum cryptography

NIST provides three main post-quantum cryptography standards:

| Algorithm | Foundation | Purpose | Status |
|---|---|---|---|
| ML-KEM — FIPS 203 | Module-LWE | Key encapsulation | Viable and standardized |
| ML-DSA — FIPS 204 | Module-LWE and problems related to Module-SIS | Digital signatures | Viable and standardized |
| SLH-DSA — FIPS 205 | Hash functions | Digital signatures | Viable and standardized |

Anthropic's results do not demonstrate a practical break of these standards.

However, there is an important difference between ML-DSA and SLH-DSA.

While the former relies on problems involving structured lattices, the latter bases its guarantees on properties of hash functions.

This diversity offers alternatives should a particular mathematical family exhibit new weaknesses.

### 6.4. Other cryptographic alternatives

| Algorithm | Mathematical foundation | Considerations |
|---|---|---|
| FrodoKEM | Unstructured LWE | Conservative alternative with respect to algebraic structure, with higher communication costs. |
| LMS / XMSS | Hash functions | Require rigorous state management. |
| FN-DSA — Falcon | NTRU lattices | Compact signatures, complex implementation, and ongoing standardization. Its keys are not covered by Anthropic's new result. |
| HQC | Error-correcting codes | Alternative for diversification, undergoing NIST standardization. |
| Classic McEliece | Binary Goppa codes | Not affected by Anthropic's papers. Very large public keys, not selected by NIST, and subject to independent cryptanalytic assessments. |

**FrodoKEM and the absence of cyclotomic structure**

As discussed earlier, FrodoKEM does not use the additional structure of cyclotomic rings exploited by Anthropic's new algorithms.

This makes it a particularly interesting alternative when we want to reduce dependence on those mathematical structures.

However, this choice comes at a cost.

Structured lattices allow more compact representations and efficient polynomial operations. By dispensing with that structure, FrodoKEM has considerably larger keys and ciphertexts.

There is therefore a trade-off between operational efficiency and conservatism in the choice of mathematical assumptions.

**Classic McEliece and code-based cryptography**

Classic McEliece belongs to a different mathematical family from the one investigated in the lattice papers.

Its public keys range in size, depending on the parameter set, from approximately 261 KB to 1.36 MB.

Although this construction has a significant history of cryptographic research, NIST selected HQC as the code-based alternative to complement ML-KEM.

In addition to its operational limitations, the independent advances in the cryptanalysis of Goppa codes discussed earlier warrant caution in new deployments.

None of these issues is a direct consequence of Anthropic's algorithms.

The choice of a cryptographic construction should not be based exclusively on its mathematical resistance.

We must also assess implementation maturity, interoperability, memory consumption, key sizes, performance, and regulatory requirements.

## 7. What are the most efficient algorithmic solutions?

Considering the algorithms that need to be replaced and those that remain viable, we can identify strategies that reduce the impact of the transition.

The purpose of this section is not to present a universal architecture, but to establish algorithmic references for a subsequent architectural analysis.

### 7.1. Hybrid key establishment

One relevant transition strategy is to combine traditional mechanisms with post-quantum mechanisms.

An example is:

$$
\text{X25519}+\text{ML-KEM-768}.
$$

This combination preserves the guarantees provided by traditional cryptography against classical adversaries while adding a layer of post-quantum resistance.

[RFC 10024 — Post-Quantum Traditional (PQ/T) Hybrid Key Agreement Mechanisms for TLS 1.3](https://www.rfc-editor.org/rfc/rfc10024.html) defines three hybrid groups:

- X25519MLKEM768.
- SecP256r1MLKEM768.
- SecP384r1MLKEM1024.

This approach may be particularly efficient because, in many architectures, TLS negotiation occurs outside the application, in CDNs, proxies, or load balancers.

Consequently, modernization can be accomplished with limited changes to business logic.

However, the hybrid mechanism does not offer two independent foundations for quantum resistance: if Shor becomes operationally viable, quantum protection will depend on the post-quantum component.

The guarantees also depend on the use of a properly designed cryptographic combiner and protocol.

### 7.2. Comparing ML-KEM parameters

| Variant | NIST category | Encapsulation key | Ciphertext |
|---|---:|---:|---:|
| ML-KEM-512 | 1 | 800 bytes | 768 bytes |
| ML-KEM-768 | 3 | 1,184 bytes | 1,088 bytes |
| ML-KEM-1024 | 5 | 1,568 bytes | 1,568 bytes |

Choosing a parameter set involves balancing the security margin, resource consumption, and compatibility requirements.

For general-purpose public applications, ML-KEM-768 is an important option, especially because of its integration with hybrid TLS mechanisms.

For applications with more conservative requirements, ML-KEM-1024 may be considered, subject to the constraints of the protocol used.

The impact is not limited to algorithm execution time.

An X25519 public key is 32 bytes. The initial key share for the X25519MLKEM768 group is 1,216 bytes.

$$
\frac{1216}{32}=38.
$$

We are transmitting 38 times as many bytes in this specific component of the negotiation.

That does not mean the full handshake becomes 38 times slower, but it demonstrates that communication costs need to be considered alongside computational costs.

### 7.3. Digital signatures and HTTP infrastructure limits

Digital signature migration has different characteristics from key establishment migration.

| Variant | NIST category | Public key | Signature |
|---|---:|---:|---:|
| ML-DSA-44 | 2 | 1,312 bytes | 2,420 bytes |
| ML-DSA-65 | 3 | 1,952 bytes | 3,309 bytes |
| ML-DSA-87 | 5 | 2,592 bytes | 4,627 bytes |

These sizes can represent significant changes for systems that use compact signatures.

Let us consider an extremely common example in web development: JWTs signed using JWS Compact Serialization.

In this format, the token consists of three segments:

```text
BASE64URL(header).BASE64URL(payload).BASE64URL(signature)
```

Unpadded Base64URL encoding produces, for an input of $b$ bytes, a number of characters given by:

$$
L(b)=\left\lceil\frac{4b}{3}\right\rceil.
$$

Considering only the signature segments:

| Algorithm | Binary signature | Base64URL signature |
|---|---:|---:|
| ES256 | 64 bytes | 86 characters |
| RS256 with RSA-2048 | 256 bytes | 342 characters |
| ML-DSA-44 | 2,420 bytes | 3,227 characters |
| ML-DSA-65 | 3,309 bytes | 4,412 characters |
| ML-DSA-87 | 4,627 bytes | 6,170 characters |

For ML-DSA-65:

$$
\begin{aligned}
L(3309)
&=
\left\lceil
\frac{4\cdot3309}{3}
\right\rceil\\
&=\boxed{4412}.
\end{aligned}
$$

The signature alone exceeds the 4,096-byte-per-cookie reference established as a recommended minimum capability by RFC 6265 and adopted as a practical limit by various browser implementations.

Consider a hypothetical token with a 24-byte header and a 128-byte payload:

$$
\begin{aligned}
L_{\text{JWT}}
&=L(24)+L(128)+L(3309)+2\\
&=32+171+4412+2\\
&=\boxed{4617\text{ bytes}}.
\end{aligned}
$$

We have a relatively simple token of approximately 4.6 KB, before accounting for the cookie name, its attributes, or other HTTP protocol elements.

This problem has real architectural consequences.

An application that currently stores JWTs in cookies may encounter storage limitations. APIs using Bearer tokens may encounter HTTP header limits in reverse proxies, gateways, or load balancers.

In Nginx, for example, the `large_client_header_buffers` setting has a default reference of four 8 KiB buffers, and an individual header field must fit within a single buffer.

A 4.6 KB JWT does not necessarily exceed this default limit, but tokens with more attributes, larger signatures, or more restrictive configurations may require infrastructure changes.

Indiscriminately increasing limits can also increase memory consumption and exposure to availability problems.

We need to evaluate the entire architecture before concluding that simply replacing ES256 with ML-DSA is sufficient.

For certain applications, it will be necessary to consider different session models, opaque identifiers, or authentication mechanisms that avoid transmitting large signed structures on every request.

[RFC 9964 — ML-DSA for JSON Object Signing and Encryption (JOSE) and CBOR Object Signing and Encryption (COSE)](https://www.rfc-editor.org/rfc/rfc9964.html) defines the representations needed for ML-DSA in these ecosystems.

However, standardizing the format does not eliminate the operational costs associated with its size.

### 7.4. Replacement references

| Purpose | Traditional construction | Alternative to consider |
|---|---|---|
| TLS key establishment | ECDHE | ECDHE + ML-KEM |
| Asymmetric encapsulation | RSA | ML-KEM |
| Digital signatures | RSA, ECDSA, or EdDSA | ML-DSA |
| Long-lived signatures | RSA or ECDSA | ML-DSA or SLH-DSA |
| Authenticated encryption | AES-GCM | AES-256-GCM |
| Authenticated stream encryption | ChaCha20-Poly1305 | Retain where appropriate |
| Hash functions | SHA-2 | Retain suitable parameters or consider SHA-3 |
| Firmware signing | RSA or ECDSA | ML-DSA, SLH-DSA, LMS, or XMSS |

These substitutions are not necessarily equivalent operations in application code.

A key encapsulation mechanism, for example, should not be used as though it were a direct replacement for any RSA encryption operation.

Identifying the most efficient alternative also requires understanding which performance metric we are prioritizing: key generation time, signing cost, verification cost, memory consumption, or network communication.

### 7.5. Cryptographic agility

Perhaps the most important architectural solution is not the choice of a particular algorithm, but the ability to replace algorithms without rebuilding the entire application.

This concept is known as *crypto-agility*.

A cryptographically agile architecture should make it possible to identify cryptographic dependencies, manage different algorithm versions, rotate keys and certificates, change security policies, and monitor which mechanisms were actually negotiated.

Rather than scattering cryptographic decisions across different parts of the application, we should look for mechanisms that allow us to govern them in an organized manner.

This does not mean allowing arbitrary algorithms or accepting insecure mechanisms for compatibility reasons.

Agility also requires explicit policies regarding which constructions may be used and under what circumstances.

## Conclusion — The real exposure of Web architecture

One of the most concerning aspects of the current landscape is that post-quantum cryptography adoption is not uniform across the different layers of a web architecture.

An application may have post-quantum protection at its CDN while continuing to use traditional mechanisms for communication with origin servers, user authentication, internal certificates, and artifact signatures.

This asymmetry is partly explained by the architecture of the modern Web itself.

Large infrastructure providers can update their cryptographic libraries and configurations centrally, allowing thousands or millions of applications to benefit from key establishment improvements without modifying their code.

Modernizing the underlying systems, however, depends on individual organizations' decisions, their dependencies, and their respective update cycles.

### Exposure by layer

| Layer | Main challenge |
|---|---|
| CDN and public edge | Ensure that post-quantum mechanisms are actually negotiated. |
| Origin servers | Update runtimes, TLS libraries, and transport configurations. |
| Internal communication | Modernize service-to-service connections, service meshes, and mTLS. |
| X.509 certificates | Adapt chains of trust, certificate formats, and browser policies. |
| APIs and JWT | Adapt signatures, authentication libraries, and HTTP limits. |
| Identity providers | Ensure interoperability between credential issuers and consumers. |
| Software signing | Modernize roots of trust and artifact validation processes. |

An organization should not consider its entire architecture protected simply because its CDN supports X25519MLKEM768.

Post-quantum security needs to be assessed across the entire communication and trust chain.

### The X.509 certificate and WebPKI bottleneck

Key establishment migration has progressed faster than migration of digital certificate-based authentication.

One reason is the size of post-quantum public keys and signatures.

A typical TLS handshake may carry:

- The server certificate.
- Intermediate certificates.
- Public keys and signatures associated with those certificates.
- Evidence related to Certificate Transparency.
- The signature used to authenticate the TLS handshake.

According to [Cloudflare's analysis of Merkle Tree Certificates](https://blog.cloudflare.com/pq-ca-with-mtcs/), a typical handshake may involve five digital signatures and two public keys.

Assuming hypothetically that all these components use ML-DSA-65:

$$
\begin{aligned}
S_{\text{signatures}}
&=5\cdot3309\\
&=16545\text{ bytes}.
\end{aligned}
$$

For the public keys:

$$
\begin{aligned}
S_{\text{keys}}
&=2\cdot1952\\
&=3904\text{ bytes}.
\end{aligned}
$$

The total size of these components would be:

$$
\begin{aligned}
S_{\text{total}}
&=16545+3904\\
&=\boxed{20449\text{ bytes}}.
\end{aligned}
$$

For ML-DSA-87, using the same assumption:

$$
\begin{aligned}
S_{\text{total}}
&=5\cdot4627+2\cdot2592\\
&=\boxed{28319\text{ bytes}}.
\end{aligned}
$$

A comparison with ECDSA P-256 illustrates the scale of this impact.

| Algorithm | Five signatures | Two public keys | Illustrative total |
|---|---:|---:|---:|
| ECDSA P-256 | ~350 bytes | ~130 bytes | ~480 bytes |
| ML-DSA-44 | 12,100 bytes | 2,624 bytes | 14,724 bytes |
| ML-DSA-65 | 16,545 bytes | 3,904 bytes | 20,449 bytes |
| ML-DSA-87 | 23,135 bytes | 5,184 bytes | 28,319 bytes |

These figures represent only the cryptographic components under consideration, without fully including ASN.1 encoding, certificate metadata, and other protocol elements.

They also do not represent a universal chain-of-trust configuration.

Nevertheless, they demonstrate that directly replacing traditional signatures may add tens of kilobytes to the handshake.

This increase has particularly important consequences for mobile networks, high-latency connections, embedded devices, and architectures that establish a large number of TLS connections.

The additional volume may require more TCP segments and, depending on the initial congestion window and network conditions, additional rounds of communication.

In this scenario, we are not merely replacing one algorithm with another. We are changing the operational characteristics of a fundamental Internet protocol.

**Merkle Tree Certificates**

One alternative being investigated to solve this problem is the use of *Merkle Tree Certificates* (MTCs).

This proposal uses Merkle trees to associate large sets of certificates with shared cryptographic commitments.

In a conceptual representation, two elements can be combined through a hash function:

$$
h_{i,j}=H(h_i\parallel h_j).
$$

Repeating this process yields a root that cryptographically represents the set of elements in the tree.

For a balanced tree with $N$ elements, an inclusion proof can be represented by a number of hashes of order:

$$
O(\log N).
$$

The idea behind MTCs is to exploit this property to amortize the cost of post-quantum signatures across multiple certificates and TLS handshakes.

Instead of transmitting several large signatures with each connection, certain modes of this architecture allow compact inclusion proofs associated with previously authenticated commitments.

The proposal integrates certificate transparency into the issuance and verification structure itself.

Cloudflare and Google are among the organizations investigating this approach, with initial deployment initiatives planned for 2027.

It is an interesting example of how a cryptographic change may require a solution that combines mathematics, algorithms, protocols, and distributed architecture.

### The impact on web frameworks

When analyzing the main development ecosystems, we see that a significant part of this dependency is related to cryptographic libraries, runtimes, and identity providers.

| Ecosystem | Frameworks and technologies | Main point of assessment |
|---|---|---|
| JavaScript / TypeScript | Express, NestJS, Fastify, Next.js | Node.js version, OpenSSL, JWT libraries, and OIDC integrations. |
| Java | Spring Boot, Quarkus, Micronaut | JDK version, JSSE, cryptographic providers, and JOSE libraries. |
| .NET | ASP.NET Core | Runtime version, operating system support, and IdentityModel. |
| Python | Django, FastAPI, Flask | OpenSSL in use, SSL module, cryptographic libraries, and JWT. |
| PHP | Laravel, Symfony, WordPress | HTTP servers, authentication libraries, and system dependencies. |
| Go | Gin, Fiber | Go version, crypto/tls configuration, and authentication libraries. |
| Rust | Axum, Actix | rustls version, cryptographic provider, and authentication dependencies. |
| Infrastructure | Nginx, Apache, Envoy, HAProxy | TLS library, cryptographic group configuration, and certificates. |
| Identity | Keycloak, Auth0, Okta | Support for new signature algorithms and compatibility between credential issuers and consumers. |

It is interesting to note that some of these ecosystems already provide post-quantum support mechanisms.

OpenSSL 3.5 supports hybrid key establishment groups. Go 1.24 introduced X25519MLKEM768 in its default TLS configuration. Modern Node.js versions provide APIs for ML-KEM and ML-DSA, while .NET 10 supports the main post-quantum primitives.

In the Rust ecosystem, recent rustls configurations with the aws-lc-rs provider also make it possible to prioritize hybrid post-quantum mechanisms.

However, we need to distinguish four adoption stages:

1. The cryptographic primitive is implemented in a library.
2. The runtime exposes the primitive for use.
3. The framework or protocol integrates the primitive.
4. The application actually uses the construction in production.

Support at the first stage does not guarantee adoption at the others.

An organization may update its Node.js or JDK version and continue using RSA signatures in its tokens, just as it may modernize its TLS infrastructure without changing its authentication libraries.

The problem becomes particularly important in legacy systems, where updating one component may require changes to dependencies, container images, devices, external integrations, and protocols.

### We do not need to migrate everything indiscriminately

Despite recent advances, this is not the time for generalized, disorganized replacement of cryptographic algorithms.

Nor is it the time to ignore the risks.

We need to identify which information requires prolonged confidentiality, which components underpin our chains of trust, which services are actually exposed, and which dependencies can be modernized with the least operational impact.

A poorly planned migration may introduce vulnerabilities more immediate than those it aims to address.

We should start with a cryptographic inventory, an assessment of exposure, and identification of critical applications, establishing modernization strategies appropriate to each architecture.

Algorithmic efficiency must be considered, but it cannot be analyzed in isolation from communication costs, compatibility, maintenance, and operational security.

### The impact of these discoveries on mathematical research

Although discussions have focused on cryptographic risks, I consider one of the most transformative outcomes of these papers to be the combination of artificial intelligence and formal proof assistants such as Lean 4. This approach offers new possibilities for investigating conjectures, developing algorithms, and verifying complex mathematical deductions. The methodological impact of these tools may extend across several areas of computational mathematics, independently of the immediate practical feasibility of the algorithms presented.

### Future studies

I intend to continue exploring these papers in future publications, developing Rust implementations of mathematical components of the proposed algorithms, experiments with low-dimensional lattices, and controlled simulations of the foundations of classical and quantum cryptanalysis.

I also intend to investigate post-quantum migration cases in modern architectures, particularly in communication between microservices, TLS key establishment, and token and artifact signatures.

Recent discoveries do not represent the end of cryptography.

They represent an evolution in our understanding of the mathematical problems on which it depends.

And for those of us working in mathematics and software engineering, they represent both a security challenge and an opportunity for learning and technological development.

## References

### Scientific papers and mathematical foundations

1. Anthropic. [Galactic quasi-polynomial quantum algorithms for integral and module lattices](https://github.com/anthropics/formal-math/blob/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf). November 2026.
2. Anthropic. [Approximate search SVP reduces to SIS and SIVP and, quantumly, to LWE and GapSVP](https://github.com/anthropics/formal-math/blob/main/lattices/papers/02-search-svp-to-sis-and-lwe.pdf).
3. Anthropic. [A converse of the dual attack, and a quantum equivalence of SIVP and LWE at small noise rates](https://github.com/anthropics/formal-math/blob/main/lattices/papers/03-converse-of-the-dual-attack.pdf).
4. Anthropic. [Public-key encryption from GapSVP within Õ(n), classically](https://github.com/anthropics/formal-math/blob/main/lattices/papers/04-pke-from-gapsvp-classical.pdf).
5. Anthropic. [Mathematical formalization in Lean 4](https://github.com/anthropics/formal-math/tree/main/lattices).
6. Anthropic. [Differences between the formalizations and the scientific papers](https://github.com/anthropics/formal-math/blob/main/lattices/docs/departures.md).
7. Anthropic. [Discovering Cryptographic Weaknesses with Claude](https://www.anthropic.com/research/discovering-cryptographic-weaknesses). July 2026.
8. Shor, P. W. [Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer](https://arxiv.org/abs/quant-ph/9508027).
9. Grover, L. K. [A Fast Quantum Mechanical Algorithm for Database Search](https://arxiv.org/abs/quant-ph/9605043).
10. [Structural cryptanalysis of Classic McEliece: Assessment of claims, costs and evidence](https://arxiv.org/abs/2610.31196).
11. Classic McEliece. [Implementation and parameter sizes](https://classic.mceliece.org/impl.html).

### Security assessments and cryptographic standards

12. CIRG. [Initial Assessment of Anthropic's Findings on Lattice Cryptography](https://cirg.org/statements/1/). November 30, 2026.
13. NIST. [Post-Quantum Cryptography](https://csrc.nist.gov/Projects/Post-Quantum-Cryptography).
14. NIST. [FIPS 203 — Module-Lattice-Based Key-Encapsulation Mechanism Standard](https://csrc.nist.gov/pubs/fips/203/final).
15. NIST. [FIPS 204 — Module-Lattice-Based Digital Signature Standard](https://csrc.nist.gov/pubs/fips/204/final).
16. NIST. [FIPS 205 — Stateless Hash-Based Digital Signature Standard](https://csrc.nist.gov/pubs/fips/205/final).
17. NIST. [IR 8547 — Transition to Post-Quantum Cryptography Standards](https://csrc.nist.gov/pubs/ir/8547/final).
18. NSA. [Immediate Transition to Post-Quantum Cryptography](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/).
19. SQuaD. [BSI publishes guidance on recent developments concerning Classic McEliece](https://www.squad-germany.de/en/bsi-publishes-guidance-on-recent-developments-concerning-classic-mceliece/).

### Protocols and Web infrastructure

20. IETF. [RFC 10024 — Post-Quantum Traditional (PQ/T) Hybrid Key Agreement Mechanisms for TLS 1.3](https://www.rfc-editor.org/rfc/rfc10024.html).
21. IETF. [RFC 9964 — ML-DSA for JOSE and COSE](https://www.rfc-editor.org/rfc/rfc9964.html).
22. IETF. [RFC 6265 — HTTP State Management Mechanism](https://www.rfc-editor.org/rfc/rfc6265.html).
23. IETF. [RFC 7515 — JSON Web Signature](https://www.rfc-editor.org/rfc/rfc7515.html).
24. Cloudflare. [Building a Post-Quantum Certificate Authority with Merkle Tree Certificates](https://blog.cloudflare.com/pq-ca-with-mtcs/). September 2026.
25. Cloudflare. [Post-Quantum Authentication to Origins Is Now Supported](https://blog.cloudflare.com/post-quantum-authentication-to-origins/).
26. F5 Labs. [2026 State of PQC on the Web](https://www.f5.com/labs/articles/2026-state-of-pqc-on-the-web).
27. Cloudflare. [Post-Quantum Encryption Worldwide](https://radar.cloudflare.com/post-quantum).
28. Cloudflare. [Automatic Key Exchange for Origins](https://blog.cloudflare.com/automatic-key-exchange-for-origins/).
29. eMudhra. [Statement on Recent Certificate Security Incident](https://emudhra.com/en/post/certificate-security-incident/).
30. Vercel. [April 2026 Security Incident](https://vercel.com/kb/bulletin/vercel-april-2026-security-incident).

### Libraries and runtimes

31. Nginx. [HTTP Core Module — Header Buffers](https://nginx.org/en/docs/http/ngx_http_core_module.html#large_client_header_buffers).
32. OpenSSL. [OpenSSL 3.5 Documentation](https://docs.openssl.org/3.5/man3/SSL_CONF_cmd/).
33. Go. [Go 1.24 Release Notes](https://go.dev/doc/go1.24).
34. Rust. [Rustls Documentation](https://docs.rs/rustls/latest/rustls/).
35. Node.js. [Web Crypto API](https://nodejs.org/api/webcrypto.html).
36. Microsoft. [.NET 10 Libraries](https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-10/libraries).
