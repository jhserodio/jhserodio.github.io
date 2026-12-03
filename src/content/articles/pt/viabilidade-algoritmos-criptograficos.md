---
title: "A viabilidade dos algoritmos criptográficos na era da inteligência artificial e da computação quântica"
description: "Uma análise matemática e arquitetural das descobertas da Anthropic, da exposição da Web e dos desafios da transição para criptografia pós-quântica."
lang: pt
translationKey: cryptographic-algorithms-viability-ai-quantum
publishedAt: 2026-12-03
tags: [mathematics, cryptography, post-quantum-cryptography, quantum-computing, algorithms, artificial-intelligence, security, software-architecture]
cover: "/article-images/web-security-state.png"
publish: true
---

## Introdução

Estamos vivendo um momento de transformação e cautela no mundo da tecnologia. Alguns dos fundamentos matemáticos sobre os quais construímos nossos sistemas computacionais estão sendo reavaliados, em parte pela capacidade de análise e produtividade proporcionada pela inteligência artificial e, em parte, pela maneira como pesquisadores altamente capacitados estão utilizando essas ferramentas para investigar problemas matemáticos que permaneciam em aberto há décadas.

Como consequência, podemos esperar avanços na teoria da computação, novas abordagens algorítmicas e, eventualmente, maior eficiência no processamento de informações. Entretanto, muitas das propriedades matemáticas que sustentam a segurança dos nossos sistemas também poderão ser exploradas por essas descobertas.

Nos últimos anos, venho estudando intensivamente Matemática Aplicada Computacional, área na qual curso minha segunda graduação, enquanto me preparo para ingressar em um programa de mestrado em 2027.

Ao acompanhar as recentes descobertas relacionadas à criptografia, percebo dois extremos igualmente preocupantes. De um lado, o alarmismo daqueles que acreditam na iminência de um *cryptocalypse*, um colapso generalizado da segurança digital. Do outro, a falsa sensação de segurança daqueles que consideram os riscos quânticos distantes demais para justificar qualquer mudança em suas aplicações.

Segundo o relatório [2026 State of PQC on the Web, da F5 Labs](https://www.f5.com/labs/articles/2026-state-of-pqc-on-the-web), publicado em 22 de setembro de 2026, aproximadamente **46% dos sites entre o milhão de domínios analisados ainda não suportavam estabelecimento de chaves pós-quântico**.

Um dado ainda mais interessante aparece quando removemos os domínios hospedados pela Cloudflare desse levantamento: a adoção de criptografia pós-quântica cai de 54% para apenas 22%.

Em 8 de setembro de 2026, a própria [Cloudflare publicou uma análise](https://blog.cloudflare.com/automatic-key-exchange-for-origins/) indicando que apenas 12,8% dos servidores de origem observados suportavam estabelecimento de chaves pós-quântico. Isso significa que aproximadamente **87,2% dos servidores de origem daquela amostra ainda não ofereciam essa proteção**.

Esses números não significam que tais sistemas estejam atualmente comprometidos. Significam que uma parcela significativa da infraestrutura digital continua dependendo de mecanismos criptográficos vulneráveis a computadores quânticos suficientemente avançados.

Entre esses mecanismos estão o RSA e os algoritmos baseados em curvas elípticas, como ECDH e ECDSA. A vulnerabilidade dessas construções à computação quântica é conhecida desde 1994, quando o matemático Peter Shor apresentou um algoritmo quântico capaz de resolver, em tempo polinomial, problemas de fatoração de inteiros e logaritmo discreto.

Considerando esse cenário, resolvi aprofundar minha análise sob duas perspectivas: a matemática, que venho estudando academicamente, e a arquitetural, que faz parte da minha trajetória profissional.

Programo desde os 15 anos e possuo mais de uma década de experiência profissional em engenharia de software, tendo atuado em desenvolvimento full-stack, liderança técnica e arquitetura de sistemas, incluindo aplicações financeiras, sistemas distribuídos, integrações e infraestrutura em nuvem.

Essa experiência me leva a considerar que uma descoberta matemática, por mais importante que seja, precisa ser avaliada dentro do contexto computacional e operacional em que será aplicada.

Neste artigo, abordarei as recentes descobertas da Anthropic, seus fundamentos matemáticos, os impactos sobre a criptografia, os principais riscos para aplicações modernas e quais algoritmos permanecem viáveis.

Também discutirei a exposição das tecnologias utilizadas no desenvolvimento web e possíveis estratégias de migração, deixando para trabalhos futuros a implementação experimental dos componentes matemáticos, simulações controladas e estudos de casos arquiteturais.

## 1. Os últimos acontecimentos

As discussões sobre segurança criptográfica ganharam uma nova dimensão no segundo semestre de 2026.

Não estamos diante de um único acontecimento, mas de uma sequência de avanços matemáticos, incidentes de segurança e iniciativas governamentais que demonstram a necessidade de reavaliar nossas estratégias de proteção.

### 1.1. Julho de 2026 — A descoberta envolvendo HAWK

Em 28 de julho de 2026, a Anthropic publicou o trabalho [Discovering Cryptographic Weaknesses with Claude](https://www.anthropic.com/research/discovering-cryptographic-weaknesses).

Entre os resultados apresentados estava um avanço na criptoanálise do HAWK, um candidato a algoritmo de assinatura digital pós-quântica baseado em reticulados.

A descoberta demonstrou que a inteligência artificial pode contribuir diretamente para a identificação de fragilidades matemáticas em construções criptográficas modernas.

O caso é particularmente relevante porque não depende simplesmente da existência de computadores quânticos de grande escala. Ele demonstra como novas técnicas de análise matemática podem modificar as estimativas de segurança de um algoritmo.

O mesmo trabalho apresentou avanços na criptoanálise de versões do AES com número reduzido de rodadas. Esse resultado não representa uma quebra das versões completas do AES utilizadas em produção.

Essas descobertas evidenciam a importância de submeter continuamente os algoritmos criptográficos a novas investigações, sem confundir avanços experimentais com comprometimentos de sistemas reais.

### 1.2. Setembro de 2026 — Novos questionamentos sobre Classic McEliece

Independentemente das pesquisas da Anthropic, outros avanços criptoanalíticos passaram a questionar as margens de segurança do Classic McEliece.

Diferentemente dos algoritmos baseados em reticulados, Classic McEliece fundamenta sua segurança em problemas relacionados a códigos corretores de erro, especificamente códigos de Goppa binários.

Em setembro de 2026, o órgão alemão de segurança da informação, BSI, recomendou cautela diante dos novos resultados e desaconselhou sua utilização em novos desenvolvimentos.

Isso não equivale a uma demonstração de quebra prática dos parâmetros criptográficos anteriormente recomendados, tampouco representa uma consequência das descobertas da Anthropic.

O caso demonstra que diferentes famílias matemáticas precisam ser avaliadas individualmente e que um histórico prolongado de resistência criptoanalítica não constitui uma garantia permanente.

### 1.3. Outubro de 2026 — O comprometimento de autoridades certificadoras

Em outubro de 2026, foram identificadas fragilidades nas chaves privadas associadas a oito certificados de autoridades certificadoras intermediárias da eMudhra.

Esses certificados utilizavam criptografia de curvas elípticas, especificamente ECDSA com a curva P-384.

Apesar de utilizar uma construção matematicamente robusta contra os ataques clássicos conhecidos, uma falha no processo de geração das chaves comprometeu a segurança das autoridades certificadoras afetadas.

O incidente exigiu revogação dos certificados e medidas emergenciais por parte dos responsáveis pelas cadeias de confiança.

Esse caso apresenta uma distinção fundamental: **não houve uma quebra matemática generalizada da curva P-384, mas uma falha no processo de implementação e geração das chaves**.

Mesmo que essas autoridades certificadoras estivessem utilizando algoritmos pós-quânticos, falhas equivalentes poderiam comprometer suas garantias de segurança.

O [comunicado oficial da eMudhra](https://emudhra.com/en/post/certificate-security-incident/) descreve o incidente.

### 1.4. Novembro de 2026 — As descobertas da Anthropic

Em 30 de novembro de 2026, a Anthropic disponibilizou quatro artigos científicos relacionados à matemática dos reticulados, acompanhados de formalizações em Lean 4.

O principal trabalho, *Galactic quasi-polynomial quantum algorithms for integral and module lattices*, apresenta algoritmos quânticos capazes de resolver determinadas classes de problemas matemáticos com complexidade quase-polinomial.

Esses problemas possuem relação direta com alguns dos principais mecanismos criptográficos pós-quânticos atualmente padronizados.

A publicação provocou especulações sobre uma possível quebra dos padrões ML-KEM e ML-DSA.

Entretanto, a avaliação inicial do [Cryptography Incident Review Group — CIRG](https://cirg.org/statements/1/) indica que os algoritmos apresentados estão muito distantes de comprometer os parâmetros criptográficos utilizados atualmente.

A descoberta é significativa do ponto de vista assintótico, mas não representa uma quebra prática imediata.

### 1.5. Dezembro de 2026 — A aceleração da transição pós-quântica

Em 2 de dezembro de 2026, a [National Security Agency — NSA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) publicou um comunicado recomendando a aceleração da transição dos sistemas de segurança nacional norte-americanos para algoritmos pós-quânticos.

A recomendação inclui a identificação de dependências criptográficas vulneráveis, a modernização de sistemas e a adoção dos algoritmos estabelecidos pela suíte CNSA 2.0.

É importante compreender que essas orientações possuem um escopo específico e não constituem uma obrigação universal para todas as aplicações comerciais.

Até a data desta análise, 3 de dezembro de 2026, não identifiquei evidências de sistemas em produção comprometidos diretamente pela execução dos novos algoritmos quânticos publicados pela Anthropic em novembro.

Isso não torna a descoberta irrelevante. Pelo contrário, demonstra que temos a oportunidade de investigar seus impactos e modernizar nossos sistemas antes que eventuais aprimoramentos se tornem operacionalmente viáveis.

## 2. A descoberta: o que realmente mudou?

Para compreender a relevância do trabalho da Anthropic, precisamos entender por que determinados problemas matemáticos são utilizados na criptografia.

Grande parte da criptografia assimétrica depende da existência de operações relativamente eficientes em uma direção, mas computacionalmente difíceis de inverter.

Um exemplo clássico é a multiplicação de dois números primos:

$$
N=p\cdot q.
$$

Calcular $N$ conhecendo $p$ e $q$ é uma operação eficiente. Entretanto, recuperar os fatores primos de um inteiro suficientemente grande constitui um problema computacionalmente difícil para os algoritmos clássicos conhecidos.

Essa dificuldade está entre os fundamentos da segurança do RSA.

Os algoritmos criptográficos pós-quânticos exploram outros problemas matemáticos, entre eles problemas envolvendo reticulados.

### 2.1. O que são reticulados?

Um reticulado é um conjunto discreto de pontos obtidos por combinações lineares inteiras de vetores linearmente independentes.

Matematicamente, considerando uma base

$$
B=(b_1,b_2,\ldots,b_d),
$$

definimos o reticulado:

$$
\Lambda(B)=
\left\{
\sum_{i=1}^{d}z_i b_i
\mid z_i\in\mathbb{Z}
\right\}.
$$

Podemos imaginar um reticulado bidimensional como uma grade de pontos distribuídos sobre um plano.

Encontrar o ponto mais próximo de uma determinada posição nessa grade parece uma tarefa relativamente simples. Entretanto, quando trabalhamos com centenas ou milhares de dimensões e bases não ortogonais, alguns desses problemas se tornam extremamente difíceis.

É justamente essa dificuldade que diversas construções criptográficas exploram.

### 2.2. Os problemas matemáticos investigados

O trabalho da Anthropic apresenta avanços sobre diferentes classes de problemas.

| Problema | Definição simplificada |
|---|---|
| SVP — Shortest Vector Problem | Encontrar o menor vetor não nulo de um reticulado. |
| SIVP — Shortest Independent Vectors Problem | Encontrar um conjunto de vetores curtos e linearmente independentes. |
| CVP — Closest Vector Problem | Encontrar o vetor do reticulado mais próximo de um ponto arbitrário. |
| Module-LWE — Module Learning With Errors | Recuperar informações desconhecidas em sistemas de equações modulares perturbados por erros. |
| Module-SIS — Module Short Integer Solution | Encontrar uma solução inteira curta e não nula para um sistema modular homogêneo. |
| LIP — Lattice Isomorphism Problem | Determinar isometrias entre reticulados. |

O artigo apresenta algoritmos para resolver ou aproximar esses problemas sob hipóteses específicas.

No caso dos problemas SVP, SIVP e CVP sobre os reticulados de módulos considerados, são obtidos fatores de aproximação da ordem de $O(kn)$, onde $k$ representa o posto do módulo e $n$ representa o grau do anel.

Isso significa que o algoritmo não necessariamente encontra a solução ótima exata, mas uma solução cuja qualidade está limitada matematicamente em relação ao ótimo.

Os resultados não abrangem indistintamente todas as instâncias desses problemas.

### 2.3. Os quatro artigos científicos

Os trabalhos estão disponíveis no [repositório formal-math da Anthropic](https://github.com/anthropics/formal-math/tree/main/lattices).

| Artigo | Principal contribuição |
|---|---|
| Galactic quasi-polynomial quantum algorithms for integral and module lattices | Novos algoritmos quânticos para classes de problemas envolvendo reticulados integrais e estruturados. |
| Approximate search SVP reduces to SIS and SIVP and, quantumly, to LWE and GapSVP | Novas relações e reduções computacionais entre problemas fundamentais de reticulados. |
| A converse of the dual attack, and a quantum equivalence of SIVP and LWE at small noise rates | Relações entre SIVP e LWE em determinados regimes de ruído. |
| Public-key encryption from GapSVP within Õ(n), classically | Avanços nas reduções clássicas que fundamentam construções criptográficas de chave pública. |

Enquanto o primeiro artigo apresenta uma nova abordagem algorítmica capaz de modificar nossa compreensão da dificuldade de determinados problemas estruturados, os trabalhos complementares investigam relações matemáticas importantes para a fundamentação da criptografia baseada em reticulados.

Uma redução matemática estabelece uma relação entre dois problemas computacionais. Sob hipóteses específicas, permite demonstrar que a capacidade de resolver determinado problema implica a capacidade de resolver outro.

Essa relação é particularmente importante na criptografia, pois possibilita fundamentar a segurança de uma construção em problemas matemáticos amplamente estudados.

A descoberta possui, portanto, duas implicações aparentemente contraditórias: identifica novas possibilidades de criptoanálise em determinadas estruturas e, simultaneamente, contribui para fortalecer a fundamentação teórica de outras construções.

### 2.4. Demonstrações formalizadas em Lean 4

Um aspecto particularmente interessante desses trabalhos é a disponibilização das demonstrações em Lean 4.

Lean é um assistente de provas matemáticas que permite representar definições, teoremas e demonstrações em uma linguagem formal verificável computacionalmente.

Isso possibilita verificar a validade lógica das deduções, considerando as definições, hipóteses e axiomas formalizados.

Entretanto, verificar uma demonstração formal não equivale a demonstrar a viabilidade operacional do algoritmo correspondente.

Uma prova pode estabelecer corretamente que:

$$
T(n)\leq 2^{C\log^2 n},
$$

sem que a constante $C$ seja suficientemente pequena para permitir uma implementação prática.

A formalização também não garante, por si só, que o modelo matemático represente integralmente um sistema criptográfico real.

A própria Anthropic documenta as [diferenças entre os artigos e suas formalizações](https://github.com/anthropics/formal-math/blob/main/lattices/docs/departures.md), incluindo aspectos relacionados à representação dos dados, ao modelo computacional, às operações contabilizadas e aos limites de complexidade.

Portanto, a verificação formal aumenta a confiança na validade lógica dos resultados, mas não elimina a necessidade de análise matemática, computacional e experimental.

## 3. Detalhamento matemático e algorítmico

O principal algoritmo apresentado pela Anthropic explora propriedades de reticulados estruturados sobre determinados anéis ciclotômicos.

Considerando $n$ uma potência de dois, temos o anel:

$$
R=\mathbb{Z}[x]/(x^n+1).
$$

Um reticulado de posto $k$ sobre esse anel possui dimensão integral:

$$
D=kn.
$$

Para compreender essa representação, podemos considerar que cada elemento do anel é representado por um polinômio com coeficientes inteiros e grau inferior a $n$:

$$
f(x)=a_0+a_1x+\cdots+a_{n-1}x^{n-1}.
$$

As operações são realizadas considerando a relação:

$$
x^n=-1.
$$

Essa construção acrescenta relações algébricas à geometria do reticulado.

Em um reticulado de módulos conforme a definição 9.3 do artigo, a multiplicação por $x$ atua como uma isometria, isto é, preserva as distâncias e os produtos internos.

Se representarmos essa transformação por $\zeta$, temos:

$$
\langle\zeta u,\zeta v\rangle
=
\langle u,v\rangle,
$$

com

$$
\zeta^n=-I.
$$

Essa propriedade permite investigar o reticulado explorando simultaneamente suas características geométricas e algébricas.

### 3.1. Amostragem gaussiana discreta e computação quântica

Um dos fundamentos do artigo consiste na amostragem de vetores segundo uma distribuição gaussiana discreta sobre o reticulado dual.

Dado um reticulado $\Lambda$, seu dual é definido por:

$$
\Lambda^\sharp=
\left\{
y\in\operatorname{span}_{\mathbb{R}}(\Lambda)
\mid
\langle y,x\rangle\in\mathbb{Z},
\ \forall x\in\Lambda
\right\}.
$$

Considerando uma largura $s>0$ e um centro $c$, a distribuição gaussiana discreta pode ser representada por:

$$
P(Y=y)=
\frac{
e^{-\pi\|y-c\|^2/s^2}
}{
\displaystyle\sum_{z\in\Lambda^\sharp}
e^{-\pi\|z-c\|^2/s^2}
}.
$$

De maneira simplificada, estamos atribuindo probabilidades aos pontos do reticulado dual conforme suas distâncias em relação a uma determinada posição.

O desafio não está simplesmente em calcular essas probabilidades, mas em produzir amostras seguindo a distribuição desejada em reticulados de grandes dimensões.

É nesse componente que a computação quântica desempenha um papel fundamental.

Nas Partes 1 e 5, o artigo utiliza estados quânticos denominados *class states*, que representam superposições de bases de reticulados por meio de suas matrizes de Gram e classes modulares.

Esses estados contêm informações sobre simetrias que não estão explicitamente disponíveis na representação original do reticulado.

A pesquisa combina técnicas de conversão de estados de subgrupo com o algoritmo de Simon, aplicadas à investigação dessas simetrias dentro de determinados grupos finitos de ordem potência de dois.

Os resultados permitem construir um decodificador para reticulados integrais sob condições específicas. Esse decodificador é associado ao passo quântico da redução de Regev, substituindo a necessidade do oráculo LWE utilizado na formulação original dessa redução.

Conceitualmente, o avanço está em utilizar propriedades geométricas e simetrias algébricas para realizar operações de amostragem que seriam difíceis de obter por métodos convencionais.

É importante destacar que estamos tratando de um resultado teórico sobre algoritmos quânticos, e não de uma implementação experimental executada em computadores quânticos de escala suficiente.

### 3.2. Filtração canônica e exploração da estrutura algébrica

Outro conceito fundamental do artigo é a filtração canônica.

A ideia consiste em decompor um reticulado em uma sequência ordenada de sub-reticulados, considerando suas propriedades geométricas e determinantes normalizados.

Para um reticulado não nulo $W$, de posto integral $r$, com base $(w_1,\ldots,w_r)$, definimos sua matriz de Gram por:

$$
G_W=
\left(
\langle w_i,w_j\rangle
\right)_{i,j=1}^{r}.
$$

Seu determinante normalizado é definido por:

$$
\operatorname{nd}(W)
=
(\det G_W)^{1/(2r)}.
$$

Esse valor representa uma medida de escala geométrica do reticulado, normalizada pela sua dimensão.

Definimos também:

$$
\operatorname{nd}_{\min}(\Lambda)
=
\min_{0\neq W\subseteq\Lambda}
\operatorname{nd}(W).
$$

Um reticulado $\Lambda$ é denominado semiestável quando:

$$
\operatorname{nd}_{\min}(\Lambda)
=
\operatorname{nd}(\Lambda).
$$

Isso significa que nenhum de seus sub-reticulados não nulos possui determinante normalizado estritamente menor que o do reticulado completo.

O sub-reticulado desestabilizador é o maior sub-reticulado que atinge o determinante normalizado mínimo.

A filtração canônica é uma sequência de sub-reticulados primitivos:

$$
0=\Lambda_0
\subsetneq\Lambda_1
\subsetneq\cdots
\subsetneq\Lambda_s=\Lambda.
$$

Segundo o Teorema 10.1 do artigo, fundamentado nos trabalhos de Stuhler, Grayson e Chen, essa sequência é única quando seus quocientes sucessivos são semiestáveis e seus determinantes normalizados são estritamente crescentes:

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

Essa condição é precisamente o que distingue uma filtração canônica de uma decomposição arbitrária.

Além disso, as isometrias do reticulado preservam os termos dessa filtração.

No caso dos reticulados de módulos, esses termos são submódulos saturados.

**A exploração da estrutura ciclotômica**

A estrutura do anel também desempenha um papel essencial no cálculo da filtração.

Para $n\geq 2$, o artigo considera o anel de inteiros do subcorpo real máximo do corpo ciclotômico correspondente:

$$
\mathcal{O}_N
=
\mathbb{Z}[x+x^{-1}],
\qquad
N=\frac{n}{2}.
$$

A relação entre os corpos ciclotômicos permite organizar esses anéis em uma torre algébrica.

O algoritmo explora recursivamente essa torre por restrição de escalares:

$$
\mathcal{O}_N
\supseteq
\mathcal{O}_{N/2}
\supseteq
\cdots
\supseteq
\mathcal{O}_1=\mathbb{Z}.
$$

Durante esse processo, o grau do corpo diminui e o posto da representação pode aumentar.

O caso fundamental sobre os inteiros utiliza técnicas clássicas, incluindo redução de Gauss para reticulados de posto dois.

Os módulos de Weyl são empregados na construção de formas integrais que fornecem certificados matemáticos para limites do polígono canônico do reticulado.

O cálculo da filtração é realizado por um algoritmo clássico denominado `Find`, que utiliza o algoritmo `Approx` e um oráculo de amostragem gaussiana.

Outro algoritmo, denominado `Verify`, permite verificar deterministicamente os certificados produzidos.

A existência dessa estrutura algébrica é um dos motivos pelos quais os resultados não podem ser diretamente generalizados a reticulados arbitrários.

### 3.3. O ganho de complexidade computacional

O resultado mais importante, do ponto de vista algorítmico, está na complexidade assintótica.

Na Tabela 2 do artigo, os autores estabelecem limites da forma:

$$
T\leq 2^{C\log^2 m_{\ast}}\beta^C,
$$

onde:

$$
m_{\ast}
=
\left\lceil
(2n)^{Ck_{\ast}^{2}}
2^{Ck_{\ast}^{4}}
\right\rceil.
$$

Nessa expressão:

- $n$ representa o grau do anel ciclotômico;
- $k_{\ast}$ representa o posto relevante dos reticulados auxiliares;
- $\beta$ representa o tamanho da entrada em bits;
- $C$ representa uma constante positiva absoluta, que pode variar entre os limites.

Aplicando o logaritmo de base dois:

$$
\log m_{\ast}
=
O(k_{\ast}^{2}\log n+k_{\ast}^{4}).
$$

Substituindo essa expressão no limite original, obtemos:

$$
\boxed{
T(n,k_{\ast},\beta)
\leq
2^{O((k_{\ast}^{4}+k_{\ast}^{2}\log n)^2)}
\beta^{O(1)}
}
$$

Considerando $k_{\ast}$ constante, obtemos:

$$
T(n)
\leq
2^{O(\log^2 n)}
\beta^{O(1)}.
$$

Isolando a dependência do grau $n$:

$$
2^{O(\log^2 n)}
=
n^{O(\log n)}.
$$

Essa é uma complexidade quase-polinomial.

Mais geralmente, os limites continuam sendo quase-polinomiais em $n$ quando o posto auxiliar cresce no máximo de maneira polilogarítmica em $n$.

Para compreender a importância desse resultado, podemos comparar diferentes classes de crescimento.

| Classe | Função ilustrativa |
|---|---|
| Linear | $n$ |
| Polinomial | $n^2$ |
| Quase-polinomial | $n^{\log_2 n}$ |
| Subexponencial | $2^{\sqrt n}$ |
| Exponencial | $2^n$ |

Para valores suficientemente grandes de $n$, temos:

$$
n^2
<
n^{\log_2 n}
<
2^{\sqrt n}
<
2^n.
$$

Essa diferença representa um importante avanço na teoria da computação.

Entretanto, o comportamento assintótico de um algoritmo não determina, isoladamente, sua eficiência para entradas de tamanho realista.

Um algoritmo assintoticamente superior pode ser completamente inviável para todas as entradas que conseguimos processar atualmente.

### 3.4. Por que a criptografia pós-quântica não foi quebrada?

Para compreender a inviabilidade prática do novo algoritmo, precisamos analisar separadamente a dependência de seus dois principais parâmetros: o grau do anel e o posto do módulo.

Os padrões ML-KEM e ML-DSA utilizam um grau de anel fixo:

$$
n=256.
$$

Seus diferentes níveis de segurança são obtidos modificando as dimensões dos módulos e outros parâmetros criptográficos.

| Algoritmo | Grau do anel | Dimensão da matriz | Categoria NIST |
|---|---:|---:|---:|
| ML-KEM-512 | 256 | 2 × 2 | 1 |
| ML-KEM-768 | 256 | 3 × 3 | 3 |
| ML-KEM-1024 | 256 | 4 × 4 | 5 |
| ML-DSA-44 | 256 | 4 × 4 | 2 |
| ML-DSA-65 | 256 | 6 × 5 | 3 |
| ML-DSA-87 | 256 | 8 × 7 | 5 |

Enquanto o novo algoritmo apresenta uma melhoria assintótica especialmente relevante quando $n$ cresce e o posto permanece pequeno, os padrões atuais aumentam principalmente as dimensões dos módulos sem alterar o grau do anel.

Retomando a expressão de complexidade e expandindo seu expoente:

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

Quando $n$ é constante, essa expressão se reduz assintoticamente a:

$$
\boxed{
T(k_{\ast},\beta)
\leq
2^{O(k_{\ast}^{8})}\beta^{O(1)}
}
$$

Portanto, a dependência do posto auxiliar na cota de complexidade permanece extremamente elevada.

É importante não confundir o posto utilizado pelo esquema criptográfico com o posto dos reticulados auxiliares construídos pelo algoritmo.

Também não devemos interpretar essa expressão como uma demonstração de que a segurança do ML-KEM ou do ML-DSA cresce necessariamente com a oitava potência do posto.

Ela representa um limite superior para o tempo de execução de um método específico, e não um limite inferior de segurança contra todos os ataques possíveis.

**A dimensão concreta do problema**

A avaliação do CIRG indica que mesmo uma quantidade hipotética de

$$
2^{1000}
$$

operações quânticas estaria muito abaixo da escala computacional necessária para aplicar o novo método aos parâmetros padronizados.

Contudo, o próprio artigo apresenta uma informação ainda mais interessante.

Na seção 9.6, fazendo referência à observação 23.9, os autores consideram o ML-KEM-512, onde:

$$
n=256,\qquad d=m=2.
$$

Nesse exemplo, o cálculo da filtração canônica envolve um reticulado auxiliar de posto:

$$
k=d+m+1=5.
$$

Segundo o artigo, algumas das instâncias de amostragem resultantes possuem dimensão integral superior a:

$$
n^{52k^2}.
$$

Substituindo os valores:

$$
\begin{aligned}
256^{52\cdot5^2}
&=256^{1300}\\
&=(2^8)^{1300}\\
&=\boxed{2^{10400}}.
\end{aligned}
$$

Estamos diante de um número com aproximadamente 3.131 algarismos decimais.

Para contextualizar essa ordem de grandeza, estima-se que o universo observável contenha aproximadamente $10^{80}$ bárions.

Entretanto, é fundamental esclarecer que $2^{10400}$ representa a dimensão de determinadas instâncias auxiliares utilizadas na amostragem, e não diretamente a quantidade de operações quânticas ou de qubits exigidos.

Esse resultado fornece uma evidência concreta da distância entre a construção matemática apresentada e sua viabilidade computacional.

**Outras limitações dos resultados**

Os teoremas relacionados ao Module-LWE dependem de condições específicas sobre seus parâmetros, distribuições de erros e probabilidades de sucesso.

Para as amostras arredondadas dos conjuntos de parâmetros do ML-DSA, por exemplo, o artigo apresenta limites superiores de probabilidade maiores que um.

Como qualquer probabilidade satisfaz:

$$
0\leq P(A)\leq1,
$$

um limite superior maior que um não fornece uma garantia probabilística útil para essas instâncias.

Além disso, os parâmetros de Module-SIS utilizados pelo ML-DSA não são tratados pelo artigo.

As chaves do Falcon também estão explicitamente fora dos resultados específicos apresentados sobre NTRU.

É por essas razões que os próprios autores descrevem seus algoritmos como *galácticos*: matematicamente relevantes e assintoticamente superiores em determinados cenários, mas computacionalmente impraticáveis para os parâmetros criptográficos atuais.

### 3.5. Por que reticulados não estruturados apresentam um cenário diferente?

Outra limitação particularmente importante está descrita na seção 9.6.

Quando consideramos $n=1$, desaparece a estrutura ciclotômica não trivial utilizada pelo algoritmo.

Além disso, os autores observam que, quando:

$$
k>n^{1/7},
$$

a cota de tempo apresentada para os algoritmos quânticos ultrapassa:

$$
2^{kn}.
$$

Isso decorre, entre outros fatores, da dependência do expoente em $k^8$. De fato:

$$
k>n^{1/7}
\implies
k^7>n
\implies
k^8>kn.
$$

Para reticulados sem a estrutura adicional de módulos, correspondentes ao caso $n=1$, essa cota não oferece um resultado subexponencial para LWE ou SIS gerais.

Isso não demonstra que tais problemas sejam imunes a todos os ataques futuros. Demonstra apenas que a melhoria assintótica apresentada não se estende automaticamente a essas classes de problemas.

Essa distinção é especialmente relevante para o FrodoKEM, que utiliza LWE não estruturado e, portanto, não depende da estrutura adicional de anéis ciclotômicos explorada pelos novos métodos.

A avaliação do CIRG considera ainda que os trabalhos complementares da Anthropic oferecem evidências favoráveis à fundamentação teórica da criptografia baseada em reticulados não estruturados.

### 3.6. Quais são as implicações para a criptoanálise?

A importância da descoberta está na possibilidade de que futuros aprimoramentos matemáticos reduzam os custos desses algoritmos.

Caso determinadas classes de Module-LWE ou Module-SIS se tornem computacionalmente tratáveis com os parâmetros empregados em sistemas reais, algumas das garantias criptográficas relacionadas à confidencialidade e à autenticidade poderão ser afetadas.

As possíveis consequências incluem comprometimento do estabelecimento de chaves, falsificação de assinaturas digitais e perda de confidencialidade de informações protegidas por construções vulneráveis.

Entretanto, essas são consequências condicionais, não capacidades demonstradas para os padrões atuais.

Precisamos distinguir a existência de uma nova técnica de criptoanálise da existência de um ataque operacionalmente executável.

## 4. Os algoritmos que precisam ser substituídos

Apesar da atenção recente sobre os reticulados, os algoritmos que apresentam a necessidade mais clara de migração continuam sendo aqueles vulneráveis ao algoritmo de Shor.

Essa conclusão independe dos novos trabalhos da Anthropic.

### 4.1. RSA e curvas elípticas

| Algoritmo | Finalidade | Fundamento matemático | Situação |
|---|---|---|---|
| RSA | Cifração e assinatura | Fatoração de inteiros | Planejar substituição |
| DH | Estabelecimento de chaves | Logaritmo discreto | Planejar substituição |
| ECDH / X25519 | Estabelecimento de chaves | Logaritmo discreto em curvas elípticas | Planejar substituição ou utilização híbrida |
| DSA | Assinatura digital | Logaritmo discreto | Planejar substituição |
| ECDSA / EdDSA | Assinatura digital | Logaritmo discreto em curvas elípticas | Planejar substituição |

A complexidade clássica heurística do algoritmo GNFS, utilizado como referência para fatoração de inteiros grandes, pode ser expressa por:

$$
L_N\left[
\frac{1}{3},
\left(\frac{64}{9}\right)^{1/3}
\right].
$$

A notação subexponencial $L$ é definida por:

$$
L_N[\alpha,c]
=
\exp\left(
(c+o(1))
(\ln N)^\alpha
(\ln\ln N)^{1-\alpha}
\right).
$$

No caso das curvas elípticas, considerando grupos apropriados com ordem aproximada de $2^b$, o algoritmo Pollard rho apresenta complexidade esperada:

$$
O(2^{b/2}).
$$

O algoritmo de Shor resolve os problemas matemáticos associados a essas construções em tempo polinomial no tamanho da entrada, utilizando um computador quântico adequado.

Essa diferença representa uma mudança fundamental na hipótese de dificuldade computacional.

### 4.2. Nem todos os sistemas precisam migrar simultaneamente

Identificar um algoritmo vulnerável à computação quântica não significa que sua substituição deva ocorrer imediatamente em todos os sistemas de uma organização.

Uma API pública que transmite informações financeiras ou médicas de longa duração possui um perfil de risco diferente de um serviço interno que processa informações temporárias e descartáveis.

Entretanto, a localização de um serviço em uma rede privada não garante sua segurança.

Redes privadas podem sofrer comprometimento de credenciais, movimentação lateral, interceptação de tráfego e outras falhas operacionais.

Em determinados casos, conexões internas podem transportar informações mais sensíveis do que aquelas disponíveis na borda pública da aplicação.

Em vez de classificar sistemas exclusivamente pela sua localização, devemos considerar a exposição, a sensibilidade dos dados, a duração das garantias criptográficas e a dificuldade de substituição das tecnologias utilizadas.

## 5. Os diferentes tipos de risco criptográfico

Para estabelecer prioridades de migração, precisamos compreender quais propriedades de segurança estão sendo ameaçadas.

### 5.1. Harvest Now, Decrypt Later

O risco conhecido como HNDL, *Harvest Now, Decrypt Later*, consiste na possibilidade de informações cifradas serem coletadas atualmente e armazenadas para decifração futura.

Um dado pode precisar permanecer confidencial por décadas, mesmo que sua transmissão tenha ocorrido em poucos segundos.

Esse cenário é especialmente relevante para:

- Informações governamentais e militares.
- Prontuários médicos e dados genéticos.
- Informações financeiras e estratégicas.
- Propriedade intelectual.
- Segredos industriais e comerciais.
- Comunicações privadas de longa duração.

Não precisamos esperar que computadores quânticos sejam capazes de comprometer RSA ou ECDH para que esse risco exista.

A coleta pode acontecer hoje, enquanto a eventual decifração aconteceria futuramente.

Uma referência conceitual importante para avaliar essa urgência é a desigualdade de Mosca:

$$
X+Y>Z,
$$

onde:

- $X$ representa o período durante o qual a informação precisa permanecer segura;
- $Y$ representa o tempo necessário para realizar a migração;
- $Z$ representa o tempo estimado até que a ameaça quântica se torne operacionalmente relevante.

Quando essa desigualdade é satisfeita, existe o risco de que a organização não consiga preservar suas garantias de segurança durante todo o período necessário.

Como não conhecemos precisamente o valor de $Z$, devemos trabalhar com diferentes cenários de risco, e não com uma data determinística para a chegada de um computador quântico criptograficamente relevante.

### 5.2. Autenticidade e falsificação de assinaturas

Outro tipo de risco está relacionado à autenticidade das informações.

Certificados digitais, tokens de autenticação, assinaturas de software e documentos eletrônicos dependem da capacidade de verificar que determinada informação foi produzida ou autorizada por uma entidade legítima.

Nesse contexto, precisamos distinguir credenciais efêmeras de assinaturas com validade prolongada.

Um token JWT que expira em quinze minutos não possui necessariamente o mesmo risco retroativo que uma assinatura de firmware que precisa continuar sendo considerada legítima durante quinze anos.

Entretanto, a validade do token e a validade da chave utilizada para assiná-lo são propriedades diferentes.

Mesmo tokens de curta duração poderão ser falsificados futuramente caso o sistema continue confiando em uma chave assimétrica comprometida.

Por essa razão, a migração das assinaturas digitais também precisa ser planejada antes que a ameaça quântica se torne operacionalmente viável.

### 5.3. Falhas de implementação

O incidente da eMudhra demonstra que um algoritmo matematicamente robusto pode ser comprometido por falhas de implementação.

Problemas de geração de números aleatórios, armazenamento inadequado de chaves, gerenciamento incorreto de certificados e canais laterais podem comprometer construções que seriam seguras sob suas hipóteses matemáticas.

Migrar para criptografia pós-quântica sem corrigir essas fragilidades não resolve o problema.

### 5.4. Falhas que a criptografia não resolve

Em abril de 2026, a Vercel comunicou um [incidente de segurança relacionado ao comprometimento de uma integração OAuth de terceiros](https://vercel.com/kb/bulletin/vercel-april-2026-security-incident).

Esse é um exemplo de como a autorização concedida a aplicações e integrações externas pode comprometer informações mesmo quando os algoritmos criptográficos utilizados continuam seguros.

Problemas de autorização, execução remota de código, injeção SQL, exposição de credenciais e permissões excessivas não são solucionados pela simples adoção de criptografia pós-quântica.

Uma requisição maliciosa pode ser transmitida por um canal perfeitamente protegido.

**A segurança do canal não implica a segurança da aplicação.**

### 5.5. Matriz de prioridade

| Cenário | Principal risco | Prioridade sugerida |
|---|---|---|
| APIs públicas com dados de longa duração | HNDL | Crítica |
| Conexões entre serviços com informações sensíveis | HNDL e autenticação | Alta |
| Autoridades certificadoras e raízes de confiança | Falsificação e validade prolongada | Alta |
| Assinatura de firmware e artefatos | Falsificação futura | Alta |
| Tokens de curta duração | Falsificação futura | Planejada antes da ameaça quântica prática |
| Serviços internos com dados efêmeros | Dependente do contexto | Avaliação individual |
| Falhas de autorização, RCE ou injeção | Segurança da aplicação | Tratamento imediato e independente da PQC |

Essas prioridades são referências iniciais para avaliação, não substitutos de uma análise de risco específica.

## 6. Os algoritmos que permanecem viáveis

Nem toda criptografia depende dos problemas matemáticos explorados pelo algoritmo de Shor ou pelas novas pesquisas envolvendo reticulados.

Diversas construções continuam oferecendo margens de segurança relevantes.

### 6.1. Criptografia simétrica

Algoritmos como AES-256 e ChaCha20 não dependem da fatoração de inteiros nem do logaritmo discreto.

Para uma busca genérica em um espaço de chaves de $s$ bits, temos complexidade clássica:

$$
T_C(s)=O(2^s).
$$

O algoritmo quântico de Grover oferece uma aceleração quadrática idealizada:

$$
T_Q(s)=O(2^{s/2}).
$$

Para uma chave de 256 bits:

$$
T_Q(256)=O(2^{128}).
$$

Esse resultado representa uma complexidade de consultas em um modelo idealizado, não o custo integral de um ataque em hardware quântico real.

Outro aspecto relevante é que a busca de Grover não apresenta a mesma escalabilidade linear da busca clássica quando dividimos o espaço de pesquisa entre múltiplas máquinas.

Considerando $P$ máquinas quânticas independentes e uma divisão uniforme do espaço de busca:

$$
T_Q(s,P)
=
O\left(
\sqrt{\frac{2^s}{P}}
\right).
$$

Portanto:

$$
T_Q(s,P)
=
O\left(
\frac{2^{s/2}}{\sqrt P}
\right).
$$

Para AES-256, temos:

$$
T_Q(256,P)
=
O\left(
\frac{2^{128}}{\sqrt P}
\right).
$$

Enquanto uma busca clássica idealmente paralelizada pode reduzir seu tempo por um fator proporcional a $P$, essa estratégia de paralelização de Grover reduz o tempo por um fator proporcional a $\sqrt P$.

| Máquinas independentes | Aceleração clássica ideal | Aceleração quântica de Grover |
|---:|---:|---:|
| 4 | 4 vezes | 2 vezes |
| 16 | 16 vezes | 4 vezes |
| 256 | 256 vezes | 16 vezes |
| 1.024 | 1.024 vezes | 32 vezes |

Somando a isso os custos de implementação dos circuitos quânticos e da correção de erros, temos razões relevantes para considerar cifras simétricas de 256 bits resistentes aos ataques genéricos conhecidos.

AES-256 e ChaCha20, utilizados em construções autenticadas apropriadas, continuam sendo opções viáveis.

### 6.2. Funções hash

As funções hash também apresentam um comportamento diferente da criptografia assimétrica.

Para uma função hash ideal com saída de $b$ bits:

| Problema | Complexidade clássica | Complexidade quântica idealizada |
|---|---|---|
| Pré-imagem | $O(2^b)$ | $O(2^{b/2})$ |
| Colisão | $O(2^{b/2})$ | $O(2^{b/3})$ |

No caso das colisões quânticas, é necessário considerar também as hipóteses sobre memória e recursos computacionais do modelo utilizado.

Considerando diferentes tamanhos de saída:

| Função hash | Pré-imagem quântica | Colisão quântica |
|---|---:|---:|
| SHA-256 | $2^{128}$ | $2^{85,33}$ |
| SHA-384 | $2^{192}$ | $2^{128}$ |
| SHA-512 | $2^{256}$ | $2^{170,67}$ |

SHA-384, SHA-512 e variantes adequadas da família SHA-3 permanecem opções relevantes, respeitando as propriedades exigidas por cada aplicação.

Isso não significa que SHA-256 precise ser indiscriminadamente substituído. A propriedade criptográfica necessária depende da finalidade para a qual a função hash está sendo utilizada.

### 6.3. Criptografia pós-quântica

O NIST disponibiliza três padrões principais de criptografia pós-quântica:

| Algoritmo | Fundamento | Finalidade | Situação |
|---|---|---|---|
| ML-KEM — FIPS 203 | Module-LWE | Encapsulamento de chaves | Viável e padronizado |
| ML-DSA — FIPS 204 | Module-LWE e problemas relacionados a Module-SIS | Assinatura digital | Viável e padronizado |
| SLH-DSA — FIPS 205 | Funções hash | Assinatura digital | Viável e padronizado |

Os resultados da Anthropic não demonstram uma quebra prática desses padrões.

Entretanto, existe uma diferença importante entre ML-DSA e SLH-DSA.

Enquanto o primeiro depende de problemas envolvendo reticulados estruturados, o segundo fundamenta suas garantias em propriedades de funções hash.

Essa diversidade oferece alternativas caso uma determinada família matemática venha a apresentar novas fragilidades.

### 6.4. Outras alternativas criptográficas

| Algoritmo | Fundamento matemático | Considerações |
|---|---|---|
| FrodoKEM | LWE não estruturado | Alternativa conservadora quanto à estrutura algébrica, com maiores custos de comunicação. |
| LMS / XMSS | Funções hash | Exigem gerenciamento rigoroso de estado. |
| FN-DSA — Falcon | Reticulados NTRU | Assinaturas compactas, implementação complexa e padronização em andamento. Suas chaves não são tratadas pelo novo resultado da Anthropic. |
| HQC | Códigos corretores de erro | Alternativa para diversificação, em processo de padronização pelo NIST. |
| Classic McEliece | Códigos de Goppa binários | Não afetado pelos artigos da Anthropic. Chaves públicas muito grandes, não selecionado pelo NIST e sujeito a avaliações criptoanalíticas independentes. |

**FrodoKEM e a ausência de estrutura ciclotômica**

Conforme discutido anteriormente, o FrodoKEM não utiliza a estrutura adicional de anéis ciclotômicos explorada pelos novos algoritmos da Anthropic.

Isso o torna uma alternativa particularmente interessante quando desejamos reduzir a dependência dessas estruturas matemáticas.

Entretanto, essa escolha possui custos.

Reticulados estruturados permitem representações mais compactas e operações polinomiais eficientes. Ao prescindir dessa estrutura, o FrodoKEM apresenta chaves e textos cifrados consideravelmente maiores.

Existe, portanto, um equilíbrio entre eficiência operacional e conservadorismo na escolha das hipóteses matemáticas.

**Classic McEliece e a criptografia baseada em códigos**

Classic McEliece pertence a uma família matemática diferente daquela investigada nos artigos sobre reticulados.

Suas chaves públicas apresentam tamanhos que variam, conforme o conjunto de parâmetros, entre aproximadamente 261 KB e 1,36 MB.

Embora essa construção possua um histórico relevante de investigação criptográfica, o NIST selecionou HQC como alternativa baseada em códigos para complementar ML-KEM.

Além das limitações operacionais, os avanços independentes na criptoanálise de códigos de Goppa discutidos anteriormente exigem cautela em novas adoções.

Nenhuma dessas questões representa uma consequência direta dos algoritmos da Anthropic.

A escolha de uma construção criptográfica não deve considerar exclusivamente sua resistência matemática.

Também precisamos avaliar maturidade das implementações, interoperabilidade, consumo de memória, tamanho das chaves, desempenho e requisitos normativos.

## 7. Quais são as soluções algorítmicas mais eficientes?

Considerando os algoritmos que precisam ser substituídos e aqueles que continuam viáveis, podemos identificar estratégias que reduzam o impacto da transição.

A intenção desta seção não é apresentar uma arquitetura universal, mas estabelecer referências algorítmicas para uma análise arquitetural posterior.

### 7.1. Estabelecimento híbrido de chaves

Uma estratégia relevante para a transição é a combinação de mecanismos tradicionais com mecanismos pós-quânticos.

Um exemplo é:

$$
\text{X25519}+\text{ML-KEM-768}.
$$

Essa combinação permite preservar as garantias oferecidas pela criptografia tradicional contra adversários clássicos enquanto acrescenta uma camada de resistência pós-quântica.

A [RFC 10024 — Post-Quantum Traditional (PQ/T) Hybrid Key Agreement Mechanisms for TLS 1.3](https://www.rfc-editor.org/rfc/rfc10024.html) define três grupos híbridos:

- X25519MLKEM768.
- SecP256r1MLKEM768.
- SecP384r1MLKEM1024.

Essa abordagem pode ser particularmente eficiente porque, em muitas arquiteturas, a negociação TLS ocorre fora da aplicação, em CDNs, proxies ou balanceadores de carga.

Consequentemente, a modernização pode ser realizada com alterações limitadas na lógica de negócio.

Contudo, o mecanismo híbrido não oferece duas bases independentes de resistência quântica: caso Shor se torne operacionalmente viável, a proteção quântica dependerá do componente pós-quântico.

As garantias também dependem da utilização de um combinador criptográfico e de um protocolo corretamente projetados.

### 7.2. Comparação dos parâmetros de ML-KEM

| Variante | Categoria NIST | Chave de encapsulamento | Texto cifrado |
|---|---:|---:|---:|
| ML-KEM-512 | 1 | 800 bytes | 768 bytes |
| ML-KEM-768 | 3 | 1.184 bytes | 1.088 bytes |
| ML-KEM-1024 | 5 | 1.568 bytes | 1.568 bytes |

A escolha do conjunto de parâmetros envolve um equilíbrio entre margem de segurança, consumo de recursos e requisitos de compatibilidade.

Em aplicações públicas de propósito geral, ML-KEM-768 representa uma opção importante, especialmente por sua integração com mecanismos híbridos de TLS.

Para aplicações com requisitos mais conservadores, ML-KEM-1024 pode ser considerado, respeitando as restrições do protocolo utilizado.

O impacto não se resume ao tempo de execução dos algoritmos.

Uma chave pública X25519 possui 32 bytes. Já o compartilhamento de chave inicial do grupo X25519MLKEM768 possui 1.216 bytes.

$$
\frac{1216}{32}=38.
$$

Estamos transmitindo 38 vezes mais bytes nesse componente específico da negociação.

Isso não significa que o handshake completo se tornará 38 vezes mais lento, mas demonstra que os custos de comunicação precisam ser considerados em conjunto com os custos computacionais.

### 7.3. Assinaturas digitais e os limites da infraestrutura HTTP

A migração das assinaturas digitais possui características diferentes da migração do estabelecimento de chaves.

| Variante | Categoria NIST | Chave pública | Assinatura |
|---|---:|---:|---:|
| ML-DSA-44 | 2 | 1.312 bytes | 2.420 bytes |
| ML-DSA-65 | 3 | 1.952 bytes | 3.309 bytes |
| ML-DSA-87 | 5 | 2.592 bytes | 4.627 bytes |

Essas dimensões podem representar mudanças significativas para sistemas que utilizam assinaturas compactas.

Vamos considerar um exemplo extremamente comum no desenvolvimento web: tokens JWT assinados utilizando JWS Compact Serialization.

Nesse formato, o token é composto por três segmentos:

```text
BASE64URL(header).BASE64URL(payload).BASE64URL(signature)
```

A representação Base64URL sem preenchimento produz, para uma entrada de $b$ bytes, uma quantidade de caracteres dada por:

$$
L(b)=\left\lceil\frac{4b}{3}\right\rceil.
$$

Considerando apenas os segmentos de assinatura:

| Algoritmo | Assinatura binária | Assinatura em Base64URL |
|---|---:|---:|
| ES256 | 64 bytes | 86 caracteres |
| RS256 com RSA-2048 | 256 bytes | 342 caracteres |
| ML-DSA-44 | 2.420 bytes | 3.227 caracteres |
| ML-DSA-65 | 3.309 bytes | 4.412 caracteres |
| ML-DSA-87 | 4.627 bytes | 6.170 caracteres |

Para ML-DSA-65:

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

Somente a assinatura já ultrapassa a referência de 4.096 bytes por cookie, estabelecida como capacidade mínima recomendada pela RFC 6265 e adotada como limite prático por diversas implementações de navegadores.

Consideremos um token hipotético com cabeçalho de 24 bytes e payload de 128 bytes:

$$
\begin{aligned}
L_{\text{JWT}}
&=L(24)+L(128)+L(3309)+2\\
&=32+171+4412+2\\
&=\boxed{4617\text{ bytes}}.
\end{aligned}
$$

Temos um token relativamente simples com aproximadamente 4,6 KB, antes de considerar o nome do cookie, seus atributos ou outros elementos do protocolo HTTP.

Esse problema possui consequências arquiteturais reais.

Uma aplicação que atualmente armazena JWTs em cookies pode encontrar limitações de armazenamento. APIs que utilizam tokens Bearer podem encontrar limites de cabeçalhos HTTP em proxies reversos, gateways ou balanceadores de carga.

No Nginx, por exemplo, a configuração `large_client_header_buffers` possui como referência padrão quatro buffers de 8 KiB, e um campo individual do cabeçalho precisa caber em um único buffer.

Um JWT de 4,6 KB não ultrapassa necessariamente esse limite padrão, mas tokens com mais atributos, assinaturas maiores ou configurações mais restritivas podem exigir mudanças na infraestrutura.

Aumentar os limites indiscriminadamente também pode elevar o consumo de memória e a exposição a problemas de disponibilidade.

Precisamos avaliar a arquitetura completa antes de concluir que uma simples substituição de ES256 por ML-DSA seja suficiente.

Para determinadas aplicações, será necessário considerar modelos de sessão diferentes, identificadores opacos ou mecanismos de autenticação que evitem transmitir grandes estruturas assinadas em todas as requisições.

A [RFC 9964 — ML-DSA for JSON Object Signing and Encryption (JOSE) and CBOR Object Signing and Encryption (COSE)](https://www.rfc-editor.org/rfc/rfc9964.html) estabelece as representações necessárias para a utilização de ML-DSA nesses ecossistemas.

Entretanto, padronizar o formato não elimina os custos operacionais associados ao seu tamanho.

### 7.4. Referências para substituição

| Finalidade | Construção tradicional | Alternativa a considerar |
|---|---|---|
| Estabelecimento de chaves TLS | ECDHE | ECDHE + ML-KEM |
| Encapsulamento assimétrico | RSA | ML-KEM |
| Assinaturas digitais | RSA, ECDSA ou EdDSA | ML-DSA |
| Assinaturas de longa duração | RSA ou ECDSA | ML-DSA ou SLH-DSA |
| Cifração autenticada | AES-GCM | AES-256-GCM |
| Cifração de fluxo autenticada | ChaCha20-Poly1305 | Manter quando apropriado |
| Funções hash | SHA-2 | Manter parâmetros adequados ou considerar SHA-3 |
| Assinatura de firmware | RSA ou ECDSA | ML-DSA, SLH-DSA, LMS ou XMSS |

Essas substituições não são necessariamente operações equivalentes no código da aplicação.

Um mecanismo de encapsulamento de chaves, por exemplo, não deve ser utilizado como se fosse uma substituição direta de qualquer operação de cifração RSA.

A identificação da alternativa mais eficiente também exige compreender qual métrica de desempenho estamos priorizando: tempo de geração de chaves, custo de assinatura, custo de verificação, consumo de memória ou comunicação pela rede.

### 7.5. Agilidade criptográfica

Talvez a solução arquitetural mais importante não seja a escolha de um algoritmo específico, mas a capacidade de substituir algoritmos sem reconstruir toda a aplicação.

Esse conceito é conhecido como *crypto-agility*.

Uma arquitetura criptograficamente ágil deve permitir identificar dependências criptográficas, administrar diferentes versões de algoritmos, rotacionar chaves e certificados, modificar políticas de segurança e acompanhar quais mecanismos foram efetivamente negociados.

Ao invés de espalhar decisões criptográficas por diferentes partes da aplicação, devemos procurar mecanismos que permitam governá-las de maneira organizada.

Isso não significa permitir indiscriminadamente qualquer algoritmo ou aceitar mecanismos inseguros por questões de compatibilidade.

A agilidade também exige políticas explícitas sobre quais construções podem ser utilizadas e em quais circunstâncias.

## Conclusão — A exposição real da arquitetura Web

Um dos aspectos mais preocupantes do cenário atual é que a adoção da criptografia pós-quântica não ocorre uniformemente entre as diferentes camadas de uma arquitetura web.

Uma aplicação pode possuir proteção pós-quântica na sua CDN e continuar utilizando mecanismos tradicionais na comunicação com os servidores de origem, na autenticação dos usuários, nos certificados internos e nas assinaturas de artefatos.

Essa assimetria é parcialmente explicada pela própria arquitetura da Web moderna.

Grandes provedores de infraestrutura conseguem atualizar suas bibliotecas e configurações criptográficas centralmente, fazendo com que milhares ou milhões de aplicações recebam melhorias no estabelecimento de chaves sem modificar seu código.

A modernização dos sistemas subjacentes, entretanto, depende de decisões individuais das organizações, de suas dependências e de seus respectivos ciclos de atualização.

### A exposição por camada

| Camada | Principal desafio |
|---|---|
| CDN e borda pública | Garantir que mecanismos pós-quânticos sejam efetivamente negociados. |
| Servidores de origem | Atualizar runtimes, bibliotecas TLS e configurações de transporte. |
| Comunicação interna | Modernizar conexões entre serviços, service meshes e mTLS. |
| Certificados X.509 | Adaptar cadeias de confiança, formatos de certificados e políticas dos navegadores. |
| APIs e JWT | Adaptar assinaturas, bibliotecas de autenticação e limites HTTP. |
| Provedores de identidade | Garantir interoperabilidade entre emissores e consumidores de credenciais. |
| Assinatura de software | Modernizar raízes de confiança e processos de validação de artefatos. |

Uma organização não deve considerar toda sua arquitetura protegida simplesmente porque sua CDN suporta X25519MLKEM768.

A segurança pós-quântica precisa ser avaliada ao longo de toda a cadeia de comunicação e confiança.

### O gargalo dos certificados X.509 e da WebPKI

A migração dos mecanismos de estabelecimento de chaves tem avançado mais rapidamente do que a migração da autenticação baseada em certificados digitais.

Um dos motivos é o tamanho das chaves públicas e assinaturas pós-quânticas.

Uma negociação TLS típica pode transportar:

- O certificado do servidor.
- Certificados intermediários.
- Chaves públicas e assinaturas associadas a esses certificados.
- Evidências relacionadas a Certificate Transparency.
- A assinatura utilizada para autenticar a negociação TLS.

Segundo a [análise da Cloudflare sobre Merkle Tree Certificates](https://blog.cloudflare.com/pq-ca-with-mtcs/), uma negociação típica pode envolver cinco assinaturas digitais e duas chaves públicas.

Considerando, hipoteticamente, que todos esses componentes utilizem ML-DSA-65:

$$
\begin{aligned}
S_{\text{assinaturas}}
&=5\cdot3309\\
&=16545\text{ bytes}.
\end{aligned}
$$

Para as chaves públicas:

$$
\begin{aligned}
S_{\text{chaves}}
&=2\cdot1952\\
&=3904\text{ bytes}.
\end{aligned}
$$

O tamanho total desses componentes seria:

$$
\begin{aligned}
S_{\text{total}}
&=16545+3904\\
&=\boxed{20449\text{ bytes}}.
\end{aligned}
$$

Para ML-DSA-87, utilizando a mesma hipótese:

$$
\begin{aligned}
S_{\text{total}}
&=5\cdot4627+2\cdot2592\\
&=\boxed{28319\text{ bytes}}.
\end{aligned}
$$

A comparação com ECDSA P-256 ilustra a dimensão desse impacto.

| Algoritmo | Cinco assinaturas | Duas chaves públicas | Total ilustrativo |
|---|---:|---:|---:|
| ECDSA P-256 | ~350 bytes | ~130 bytes | ~480 bytes |
| ML-DSA-44 | 12.100 bytes | 2.624 bytes | 14.724 bytes |
| ML-DSA-65 | 16.545 bytes | 3.904 bytes | 20.449 bytes |
| ML-DSA-87 | 23.135 bytes | 5.184 bytes | 28.319 bytes |

Os valores representam apenas os componentes criptográficos considerados, sem incluir integralmente a codificação ASN.1, os metadados dos certificados e outros elementos do protocolo.

Também não representam uma configuração universal de cadeia de confiança.

Entretanto, demonstram que uma substituição direta das assinaturas tradicionais pode acrescentar dezenas de quilobytes ao handshake.

Esse aumento possui consequências especialmente importantes em redes móveis, conexões com latência elevada, dispositivos embarcados e arquiteturas que estabelecem uma grande quantidade de conexões TLS.

O volume adicional pode exigir mais segmentos TCP e, dependendo da janela inicial de congestionamento e das condições da rede, rodadas adicionais de comunicação.

Nesse cenário, não estamos apenas substituindo um algoritmo por outro. Estamos modificando as características operacionais de um protocolo fundamental da internet.

**Merkle Tree Certificates**

Uma das alternativas investigadas para solucionar esse problema é a utilização de *Merkle Tree Certificates* (MTCs).

Essa proposta utiliza árvores de Merkle para associar grandes conjuntos de certificados a compromissos criptográficos compartilhados.

Em uma representação conceitual, dois elementos podem ser combinados por uma função hash:

$$
h_{i,j}=H(h_i\parallel h_j).
$$

Repetindo esse processo, obtemos uma raiz que representa criptograficamente o conjunto de elementos da árvore.

Para uma árvore balanceada com $N$ elementos, uma prova de inclusão pode ser representada por uma quantidade de hashes da ordem de:

$$
O(\log N).
$$

A ideia dos MTCs é aproveitar essa propriedade para amortizar o custo das assinaturas pós-quânticas entre diversos certificados e negociações TLS.

Em vez de transmitir várias assinaturas de grandes dimensões em cada conexão, determinadas modalidades dessa arquitetura permitem utilizar provas compactas de inclusão associadas a compromissos previamente autenticados.

A proposta integra a transparência dos certificados à própria estrutura de emissão e verificação.

A Cloudflare e o Google estão entre as organizações que investigam essa abordagem, com iniciativas de implantação inicial previstas para 2027.

É um exemplo interessante de como uma mudança criptográfica pode exigir uma solução que combine matemática, algoritmos, protocolos e arquitetura distribuída.

### O impacto nos frameworks web

Quando analisamos os principais ecossistemas de desenvolvimento, percebemos que parte importante dessa dependência está relacionada às bibliotecas criptográficas, aos runtimes e aos provedores de identidade.

| Ecossistema | Frameworks e tecnologias | Principal ponto de avaliação |
|---|---|---|
| JavaScript / TypeScript | Express, NestJS, Fastify, Next.js | Versão do Node.js, OpenSSL, bibliotecas JWT e integrações OIDC. |
| Java | Spring Boot, Quarkus, Micronaut | Versão do JDK, JSSE, provedores criptográficos e bibliotecas JOSE. |
| .NET | ASP.NET Core | Versão do runtime, suporte do sistema operacional e IdentityModel. |
| Python | Django, FastAPI, Flask | OpenSSL utilizado, módulo SSL, bibliotecas criptográficas e JWT. |
| PHP | Laravel, Symfony, WordPress | Servidores HTTP, bibliotecas de autenticação e dependências do sistema. |
| Go | Gin, Fiber | Versão do Go, configuração de crypto/tls e bibliotecas de autenticação. |
| Rust | Axum, Actix | Versão do rustls, provedor criptográfico e dependências de autenticação. |
| Infraestrutura | Nginx, Apache, Envoy, HAProxy | Biblioteca TLS, configuração dos grupos criptográficos e certificados. |
| Identidade | Keycloak, Auth0, Okta | Suporte a novos algoritmos de assinatura e compatibilidade entre emissores e consumidores. |

É interessante observar que alguns desses ecossistemas já possuem mecanismos de suporte pós-quântico.

O OpenSSL 3.5 oferece suporte a grupos híbridos de estabelecimento de chaves. O Go 1.24 introduziu X25519MLKEM768 na configuração TLS padrão. Versões modernas do Node.js possuem APIs para ML-KEM e ML-DSA, enquanto o .NET 10 disponibiliza suporte às principais primitivas pós-quânticas.

No ecossistema Rust, configurações recentes do rustls com o provedor aws-lc-rs também permitem priorizar mecanismos híbridos pós-quânticos.

Entretanto, precisamos distinguir quatro estágios de adoção:

1. A primitiva criptográfica está implementada em uma biblioteca.
2. O runtime disponibiliza essa primitiva para utilização.
3. O framework ou protocolo integra a primitiva.
4. A aplicação utiliza efetivamente essa construção em produção.

A existência de suporte no primeiro estágio não garante a adoção nos demais.

Uma organização pode atualizar sua versão do Node.js ou do JDK e continuar utilizando assinaturas RSA em seus tokens, assim como pode modernizar a infraestrutura TLS sem modificar suas bibliotecas de autenticação.

O problema torna-se particularmente importante em sistemas legados, nos quais atualizar um componente pode exigir alterações em dependências, imagens de contêineres, dispositivos, integrações externas e protocolos.

### Não precisamos migrar tudo indiscriminadamente

Apesar dos recentes avanços, este não é um momento para substituições generalizadas e desorganizadas de algoritmos criptográficos.

Também não é um momento para ignorar os riscos.

Precisamos identificar quais informações exigem confidencialidade prolongada, quais componentes sustentam nossas cadeias de confiança, quais serviços estão efetivamente expostos e quais dependências podem ser modernizadas com menor impacto operacional.

Uma migração mal planejada pode introduzir vulnerabilidades mais imediatas do que aquelas que pretende solucionar.

Devemos iniciar pelo inventário criptográfico, pela avaliação das exposições e pela identificação das aplicações críticas, estabelecendo estratégias de modernização adequadas a cada arquitetura.

A eficiência algorítmica precisa ser considerada, mas não pode ser analisada isoladamente dos custos de comunicação, compatibilidade, manutenção e segurança operacional.

### O impacto dessas descobertas na pesquisa matemática

Embora as discussões estejam concentradas nos riscos criptográficos, considero que um dos resultados mais transformadores desses trabalhos está na combinação entre inteligência artificial e assistentes de demonstração formal, como Lean 4. Essa abordagem oferece novas possibilidades para investigar conjecturas, desenvolver algoritmos e verificar deduções matemáticas complexas. O impacto metodológico dessas ferramentas pode alcançar diversas áreas da matemática computacional, independentemente da viabilidade prática imediata dos algoritmos apresentados.

### Próximos estudos

Pretendo continuar explorando esses trabalhos em futuras publicações, desenvolvendo implementações em Rust de componentes matemáticos dos algoritmos apresentados, experimentos com reticulados de pequenas dimensões e simulações controladas dos fundamentos da criptoanálise clássica e quântica.

Também pretendo investigar casos de migração pós-quântica em arquiteturas modernas, especialmente na comunicação entre microsserviços, no estabelecimento de chaves TLS e nas assinaturas de tokens e artefatos.

As descobertas recentes não representam o fim da criptografia.

Representam uma evolução da nossa compreensão sobre os problemas matemáticos dos quais ela depende.

E, para nós que trabalhamos com matemática e engenharia de software, representam tanto um desafio de segurança quanto uma oportunidade de aprendizado e desenvolvimento tecnológico.

## Referências

### Artigos científicos e fundamentação matemática

1. Anthropic. [Galactic quasi-polynomial quantum algorithms for integral and module lattices](https://github.com/anthropics/formal-math/blob/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf). Novembro de 2026.
2. Anthropic. [Approximate search SVP reduces to SIS and SIVP and, quantumly, to LWE and GapSVP](https://github.com/anthropics/formal-math/blob/main/lattices/papers/02-search-svp-to-sis-and-lwe.pdf).
3. Anthropic. [A converse of the dual attack, and a quantum equivalence of SIVP and LWE at small noise rates](https://github.com/anthropics/formal-math/blob/main/lattices/papers/03-converse-of-the-dual-attack.pdf).
4. Anthropic. [Public-key encryption from GapSVP within Õ(n), classically](https://github.com/anthropics/formal-math/blob/main/lattices/papers/04-pke-from-gapsvp-classical.pdf).
5. Anthropic. [Formalização matemática em Lean 4](https://github.com/anthropics/formal-math/tree/main/lattices).
6. Anthropic. [Diferenças entre as formalizações e os artigos científicos](https://github.com/anthropics/formal-math/blob/main/lattices/docs/departures.md).
7. Anthropic. [Discovering Cryptographic Weaknesses with Claude](https://www.anthropic.com/research/discovering-cryptographic-weaknesses). Julho de 2026.
8. Shor, P. W. [Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer](https://arxiv.org/abs/quant-ph/9508027).
9. Grover, L. K. [A Fast Quantum Mechanical Algorithm for Database Search](https://arxiv.org/abs/quant-ph/9605043).
10. [Structural cryptanalysis of Classic McEliece: Assessment of claims, costs and evidence](https://arxiv.org/abs/2610.31196).
11. Classic McEliece. [Implementation and parameter sizes](https://classic.mceliece.org/impl.html).

### Avaliações de segurança e padrões criptográficos

12. CIRG. [Initial Assessment of Anthropic's Findings on Lattice Cryptography](https://cirg.org/statements/1/). 30 de novembro de 2026.
13. NIST. [Post-Quantum Cryptography](https://csrc.nist.gov/Projects/Post-Quantum-Cryptography).
14. NIST. [FIPS 203 — Module-Lattice-Based Key-Encapsulation Mechanism Standard](https://csrc.nist.gov/pubs/fips/203/final).
15. NIST. [FIPS 204 — Module-Lattice-Based Digital Signature Standard](https://csrc.nist.gov/pubs/fips/204/final).
16. NIST. [FIPS 205 — Stateless Hash-Based Digital Signature Standard](https://csrc.nist.gov/pubs/fips/205/final).
17. NIST. [IR 8547 — Transition to Post-Quantum Cryptography Standards](https://csrc.nist.gov/pubs/ir/8547/final).
18. NSA. [Immediate Transition to Post-Quantum Cryptography](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/).
19. SQuaD. [BSI publishes guidance on recent developments concerning Classic McEliece](https://www.squad-germany.de/en/bsi-publishes-guidance-on-recent-developments-concerning-classic-mceliece/).

### Protocolos e infraestrutura Web

20. IETF. [RFC 10024 — Post-Quantum Traditional (PQ/T) Hybrid Key Agreement Mechanisms for TLS 1.3](https://www.rfc-editor.org/rfc/rfc10024.html).
21. IETF. [RFC 9964 — ML-DSA for JOSE and COSE](https://www.rfc-editor.org/rfc/rfc9964.html).
22. IETF. [RFC 6265 — HTTP State Management Mechanism](https://www.rfc-editor.org/rfc/rfc6265.html).
23. IETF. [RFC 7515 — JSON Web Signature](https://www.rfc-editor.org/rfc/rfc7515.html).
24. Cloudflare. [Building a Post-Quantum Certificate Authority with Merkle Tree Certificates](https://blog.cloudflare.com/pq-ca-with-mtcs/). Setembro de 2026.
25. Cloudflare. [Post-Quantum Authentication to Origins Is Now Supported](https://blog.cloudflare.com/post-quantum-authentication-to-origins/).
26. F5 Labs. [2026 State of PQC on the Web](https://www.f5.com/labs/articles/2026-state-of-pqc-on-the-web).
27. Cloudflare. [Post-Quantum Encryption Worldwide](https://radar.cloudflare.com/post-quantum).
28. Cloudflare. [Automatic Key Exchange for Origins](https://blog.cloudflare.com/automatic-key-exchange-for-origins/).
29. eMudhra. [Statement on Recent Certificate Security Incident](https://emudhra.com/en/post/certificate-security-incident/).
30. Vercel. [April 2026 Security Incident](https://vercel.com/kb/bulletin/vercel-april-2026-security-incident).

### Bibliotecas e runtimes

31. Nginx. [HTTP Core Module — Header Buffers](https://nginx.org/en/docs/http/ngx_http_core_module.html#large_client_header_buffers).
32. OpenSSL. [Documentação OpenSSL 3.5](https://docs.openssl.org/3.5/man3/SSL_CONF_cmd/).
33. Go. [Go 1.24 Release Notes](https://go.dev/doc/go1.24).
34. Rust. [Rustls Documentation](https://docs.rs/rustls/latest/rustls/).
35. Node.js. [Web Crypto API](https://nodejs.org/api/webcrypto.html).
36. Microsoft. [.NET 10 Libraries](https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-10/libraries).
