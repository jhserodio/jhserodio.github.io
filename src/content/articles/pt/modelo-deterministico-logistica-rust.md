---
title: "Modelo Determinístico em Rust de Solução Logística com Limites de Capacidade Máxima"
description: "Da modelagem matemática ao simulador CVRP interativo em Rust/WebAssembly: programação dinâmica exata, capacidade dos veículos, distância máxima por rota e experimentos."
lang: pt
translationKey: deterministic-cvrp-rust-logistics
publishedAt: 2026-12-02
tags: [rust, mathematics, operations-research, algorithms, dynamic-programming, cvrp, webassembly]
cover: "/article-images/cvrp-logistics-watercolor.avif"
publish: true
---

Programo desde a adolescência. Muito antes de trabalhar profissionalmente com desenvolvimento de software, já experimentava ferramentas e comunidades como Overload, MySpace e RPG Maker. Naquela época, programação era uma forma de descobrir como as coisas funcionavam e de construir algo que até então existia apenas na minha imaginação.

Com o tempo, essa curiosidade se transformou em profissão. Passei a desenvolver sistemas reais, lidar com problemas de arquitetura, escalabilidade e integrações, mas o interesse nos fundamentos matemáticos da computação nunca desapareceu. Foi uma das razões para voltar à universidade e cursar minha segunda graduação, agora em **Matemática Aplicada Computacional na Unicentro**, conciliando os estudos com minha carreira de engenharia de software.

Este projeto nasceu desse encontro. Em uma atividade de Modelagem Matemática e Pesquisa Operacional, escolhi estudar o **Capacitated Vehicle Routing Problem (CVRP)**, acrescentando uma restrição de distância máxima por veículo. O desafio era encontrar a melhor distribuição de clientes entre veículos e a melhor ordem de visitas, respeitando capacidade, frota e distância.

O resultado foi além de um programa de terminal: desenvolvi um **resolvedor exato em Rust** e o disponibilizei como um **simulador interativo executado no navegador com WebAssembly**.

**[Experimente o CVRP Solver — Rust + WebAssembly](https://serodio.dev/pt/apps/cvrp-solver/)**

A aplicação permite alterar o número de clientes, a capacidade dos veículos, o limite de rotas e a distância máxima, observar o grafo e executar a otimização. Você pode conferir, visualmente, as rotas selecionadas e seus custos — ou modificar a instância JSON para propor outro cenário. Todo o projeto e a fundamentação matemática estão no [repositório GitHub](https://github.com/jhserodio/logistic_problem_with_max_capacity).

Neste artigo, apresento o problema, mostro como utilizar a aplicação e explico principalmente **como as recorrências matemáticas se transformaram em estruturas e operações reais de Rust**. Ao final, discutirei a complexidade e os resultados dos experimentos.

## 1. Um problema logístico com restrições reais

Imagine uma cozinha central ou um centro de distribuição responsável por entregar produtos em vários endereços. Operações parecidas aparecem em plataformas de delivery e em empresas com centros de distribuição.

Há uma quantidade limitada de veículos, cada um com capacidade máxima. Todos partem do mesmo depósito, atendem alguns clientes e retornam. Precisamos minimizar a distância total sem ultrapassar as restrições de cada rota.

Operações reais também envolvem trânsito, janelas de entrega, pedidos que chegam ao longo do dia e demandas incertas. **Nosso estudo é determinístico**: conhecemos previamente demandas e distâncias. A analogia com aplicativos de delivery é apenas uma motivação, não uma afirmação de que usamos dados reais dessas plataformas.

No exemplo acadêmico temos seis clientes, identificados de `1` a `6`, e um depósito identificado por `0`. Suas demandas são:

$$
(d_1,d_2,d_3,d_4,d_5,d_6)=(2,4,3,4,2,3).
$$

Os parâmetros são capacidade $Q=7$ por veículo, frota máxima $K=3$ e distância máxima $L=18$ por rota completa.

Uma solução possível é:

| Rota | Percurso | Demanda | Distância |
|---|---|---:|---:|
| 1 | 0 → 1 → 2 → 0 | 6 | 13 |
| 2 | 0 → 3 → 5 → 0 | 5 | 17 |
| 3 | 0 → 6 → 4 → 0 | 7 | 14 |

A soma é:

$$
Z=13+17+14=\boxed{44}.
$$

Todos os clientes são atendidos exatamente uma vez. Nenhuma rota viola a capacidade ou a distância permitida e são utilizados três veículos.

O [grafo didático](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/research/ptBr/analise-grafica.md) mostra apenas os nove arcos dessas rotas. Para realizar a otimização exata, porém, precisamos de uma matriz completa. No [JSON de exemplo](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/examples/instance.json), os demais arcos recebem artificialmente distância `100`. **Para essa instância completa específica**, o solver confirma que a distância `44` é ótima. Esses números não representam distâncias geográficas medidas.

## 2. Experimente a solução funcionando: simulador Rust/WASM

Queria que o projeto não ficasse restrito a uma fórmula no relatório ou a uma saída no terminal. Por isso, uma das partes centrais da implementação foi transformar o resolvedor em uma aplicação que qualquer pessoa pudesse experimentar.

**[Abrir o simulador CVRP em português](https://serodio.dev/pt/apps/cvrp-solver/)** — há também uma [versão em inglês](https://serodio.dev/en/apps/cvrp-solver/).

O simulador inicia com **a mesma instância de seis clientes** do estudo. Ele apresenta controles para quantidade de clientes, capacidade $Q$, número máximo de veículos $K$, distância máxima $L$ e semente de geração de exemplos. O próprio JSON também é editável, incluindo demandas e matriz de distâncias.

### Como explorar a aplicação

1. **Abra o simulador** e observe o depósito e os clientes no grafo.
2. **Clique em “Resolver com Rust/WASM”** para executar a busca exata. O resultado mostra o custo ótimo, a quantidade de veículos utilizados e cada rota com seu percurso, carga e distância; as arestas são desenhadas no SVG.
3. **Altere $Q$, $K$ ou $L$** e observe como o problema muda. Alterar parâmetros atualiza a instância e limpa as rotas anteriores; um novo cálculo só acontece quando você clica em Resolver.
4. **Experimente a instância JSON editável**, ou aumente/reduza o número de clientes. Também é possível obter um resultado de inviabilidade quando as restrições não permitem atender todos.

O limite atual da interface é de **2 a 12 clientes**, justamente porque estamos usando uma busca exata exponencial. O núcleo nativo em Rust admite até 20 clientes, mas isso não significa que toda instância desse tamanho terá execução rápida.

A visualização também foi trabalhada: os vértices representam depósito e clientes, as demandas aparecem junto aos nós, as rotas são desenhadas com arestas curvas e tracejadas e seus pesos são posicionados para evitar sobreposições sempre que possível. A posição dos nós é didática e **não corresponde a coordenadas de entregas reais**.

### Não é uma reimplementação do algoritmo em JavaScript

Esse é um detalhe técnico importante. O navegador não recebe uma versão aproximada do solver escrita em JavaScript. Ele executa o **mesmo núcleo Rust**, compilado para WebAssembly, por meio de um pequeno adaptador no projeto Astro.

O adaptador, em [`crates/cvrp-solver-wasm/src/lib.rs`](https://github.com/jhserodio/jhserodio.github.io/blob/master/crates/cvrp-solver-wasm/src/lib.rs), recebe uma instância JSON, chama o solver e devolve um resultado estruturado:

```rust title="crates/cvrp-solver-wasm/src/lib.rs"
use logistic_problem_with_max_capacity::{
    solve as solve_cvrp, Instance
};
use serde_json::{json, Value};
use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn solve(input: &str) -> String {
    let result = (|| -> Result<Value, String> {
        let instance: Instance = serde_json::from_str(input)
            .map_err(|error| format!("Invalid JSON: {error}"))?;
        match solve_cvrp(&instance)? {
            Some(solution) => Ok(json!({
                "status": "optimal",
                "total_distance": solution.total_distance.to_string(),
                "routes": solution.routes.iter().map(|route| json!({
                    "stops": route.stops,
                    "demand": route.demand,
                    "distance": route.distance
                })).collect::<Vec<_>>()
            })),
            None => Ok(json!({
                "status": "infeasible",
                "routes": []
            })),
        }
    })();

    match result {
        Ok(value) => value.to_string(),
        Err(message) => json!({
            "status": "error",
            "message": message
        }).to_string(),
    }
}
```

A distância total é serializada como string para preservar a precisão de `u128`, que poderia ultrapassar a faixa de inteiros exatos do `Number` do JavaScript.

O frontend utiliza um **Web Worker** para executar o WASM sem bloquear a interface principal. Há controle de cancelamento e de resultados obsoletos: se uma entrada é invalidada, não queremos que um cálculo antigo reapareça no grafo como se correspondesse aos parâmetros novos. Um indicador de processamento oferece feedback visual enquanto a resolução ocorre.

Em outras palavras, a aplicação é uma forma de **explorar diretamente o algoritmo matemático**. Agora que vimos o que ela entrega, vamos entender o que acontece dentro do Rust.

## 3. Da modelagem matemática à escolha do algoritmo

Na [Parte A da pesquisa](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/research/ptBr/modelagem.md), construímos uma formulação MILP com restrições MTZ. Na [Parte C](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/research/ptBr/extensao.md), acrescentamos a restrição de distância máxima. Essa formalização define o problema, mas **o código Rust não executa o MILP**: adotamos duas programações dinâmicas exatas.

Definimos o conjunto de clientes $C=\{1,\ldots,n\}$, o depósito `0`, a demanda positiva $d_i$ e a distância dirigida $c_{ij}\ge 0$. É permitido que $c_{ij}\ne c_{ji}$ e não exigimos desigualdade triangular.

Para uma rota $r=(0,i_1,\ldots,i_m,0)$, devemos satisfazer:

$$
\underbrace{\sum_{t=1}^{m}d_{i_t}}_{\text{demanda}}\le Q,
\qquad
\underbrace{c_{0i_1}+\sum_{t=1}^{m-1}c_{i_ti_{t+1}}+c_{i_m0}}_{\text{distância completa}}\le L.
$$

Também devemos utilizar no máximo $K$ rotas, atender cada cliente exatamente uma vez e minimizar:

$$
\boxed{\min Z=\sum_{r\in\mathcal R_{\text{usadas}}}\operatorname{dist}(r)}.
$$

Uma programação dinâmica global poderia manter o estado de clientes visitados, posição atual, carga e distância acumuladas, além do número de veículos. Mas isso introduziria várias dimensões.

Escolhemos uma decomposição mais clara:

- **Primeira PD (Held–Karp):** encontrar a menor rota para cada subconjunto de clientes, respeitando capacidade e distância.
- **Segunda PD (partição):** combinar essas rotas para cobrir todos os clientes em até $K$ veículos.

A decisão é exata porque **o objetivo minimizado é a própria distância** limitada por $L$. Para um subconjunto fixo, a menor rota é também a melhor escolha para verificar esse limite. Se até a menor distância excede $L$, nenhuma outra ordem de visita será viável. Se o custo financeiro fosse diferente da distância, esse argumento deixaria de valer automaticamente e poderíamos precisar de rótulos Pareto `(custo, distância)`.

## 4. Representando subconjuntos em Rust

A API principal do solver fica em [`src/lib.rs`](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/src/lib.rs).

```rust title="src/lib.rs — Instance"
#[derive(Debug, Deserialize)]
pub struct Instance {
    pub demands: Vec<u64>,
    pub distances: Vec<Vec<u64>>,
    pub vehicle_capacity: u64,
    pub max_vehicles: usize,
    pub max_route_distance: u64,
}
```

As demandas correspondem aos clientes `1..=n`; a matriz de distâncias inclui o depósito no índice `0`. Antes da busca, a implementação valida dimensões, valores positivos e limites dos parâmetros.

Também rejeita rapidamente casos manifestamente inviáveis:

```rust title="src/lib.rs — verificações iniciais"
let n = instance.demands.len();
let count = 1usize << n;
let kmax = instance.max_vehicles.min(n);
let capacity = u128::from(instance.vehicle_capacity);

let total_demand: u128 = instance.demands
    .iter()
    .map(|&d| u128::from(d))
    .sum();

if instance.demands.iter().any(|&d| d > instance.vehicle_capacity)
    || total_demand > capacity * kmax as u128
{
    return Ok((None, metrics));
}
```

Se um cliente sozinho excede $Q$, ou a demanda total supera $KQ$, nenhuma partição será válida. O solver diferencia instância válida porém inviável (`Ok(None)`) de entrada inválida (`Err`).

Para armazenar subconjuntos, usamos **bitmasks**. Com quatro clientes, `0101` representa $\{1,3\}$; a máscara `1111` representa todos os quatro. O depósito não ocupa bit.

Cada cliente pode estar dentro ou fora do conjunto; logo existem:

$$
\boxed{2^n\text{ subconjuntos}.}
$$

Um truque binário importante é remover o bit ligado menos significativo:

```rust
let first = mask.trailing_zeros() as usize;
let smaller = mask & (mask - 1);
demand[mask] =
    demand[smaller] + u128::from(instance.demands[first]);
```

Assim, calculamos a demanda de cada conjunto reutilizando a soma do conjunto menor. Se a demanda exceder $Q$, não expandimos a rota: todas as demandas são positivas, então incluir mais clientes não corrigirá a violação.

## 5. Primeira programação dinâmica: Held–Karp

Definimos:

$$
H(T,j)=\text{menor distância para sair de }0,
\text{ visitar exatamente }T\text{ e terminar em }j.
$$

Esse estado **ainda não inclui** o retorno ao depósito. O caso base é:

$$
\boxed{H(\{j\},j)=c_{0j}.}
$$

Para conjuntos maiores:

$$
\boxed{
H(T,j)=\min_{i\in T\setminus\{j\}}
\bigl(H(T\setminus\{j\},i)+c_{ij}\bigr).
}
$$

Em linguagem de programação, perguntamos: qual é o predecessor `i` que produz o menor custo para chegar ao último cliente `j`? Como o subproblema menor já foi resolvido, não reenumeramos todo o percurso.

Guardamos os custos e predecessores em vetores:

```rust title="src/lib.rs — estados Held–Karp"
const INF: u64 = u64::MAX;
const NONE: u8 = u8::MAX;

let mut h = vec![INF; count * n];
let mut predecessor = vec![NONE; count * n];
```

A indexação `mask * n + last` transforma a tabela conceitual em um vetor linear de acesso direto.

O núcleo da recorrência percorre os predecessores possíveis:

```rust title="src/lib.rs — transição Held–Karp"
let earlier = mask ^ (1usize << last);
let mut candidates = earlier;

while candidates != 0 {
    let prev = candidates.trailing_zeros() as usize;
    candidates &= candidates - 1;

    let previous_cost = h[earlier * n + prev];
    if previous_cost == INF {
        continue;
    }

    if let Some(new_cost) = previous_cost
        .checked_add(instance.distances[prev + 1][last + 1])
    {
        if new_cost <= limit && new_cost < h[index] {
            h[index] = new_cost;
            predecessor[index] = prev as u8;
        }
    }
}
```

Aqui, `earlier` representa $T\setminus\{j\}$. O método `trailing_zeros()` identifica o próximo cliente e `candidates &= candidates - 1` remove seu bit. Usamos `checked_add` para evitar que um overflow seja interpretado como custo válido.

Como todas as distâncias são não negativas, também podemos descartar um caminho parcial que já excedeu $L$: visitas adicionais não reduzirão sua distância.

Para finalizar cada rota, somamos a volta ao depósito:

$$
\boxed{D(T)=\min_{j\in T}\bigl(H(T,j)+c_{j0}\bigr).}
$$

```rust title="src/lib.rs — fechamento da rota"
let partial = h[index];

if partial != INF {
    if let Some(closed) =
        partial.checked_add(instance.distances[last + 1][0])
    {
        if closed <= limit && closed < route_cost[mask] {
            route_cost[mask] = closed;
            route_end[mask] = last as u8;
        }
    }
}
```

O `+ 1` nos índices existe porque os bits começam pelo cliente 1, mas a posição zero na matriz é reservada ao depósito.

Ao fim dessa etapa, `route_cost[mask]` armazena o custo da melhor rota **fechada** para o subconjunto (ou `INF` se inviável), enquanto `route_end[mask]` guarda o último cliente antes do retorno.

## 6. Segunda programação dinâmica: partição das rotas

Agora conhecemos a menor rota para cada subconjunto; precisamos decidir **quais subconjuntos formarão as rotas**.

Definimos:

$$
G(S,k)=\text{menor custo para atender }S
\text{ com no máximo }k\text{ rotas}.
$$

Os casos base são $G(\varnothing,k)=0$ e $G(S,0)=+\infty$ para $S\ne\varnothing$.

Se escolhemos um subconjunto $T$ como uma rota, os clientes em $S\setminus T$ ficam para os demais veículos. Para não contar repetidamente a mesma partição em ordens diferentes, fixamos um **cliente âncora** $a(S)$, que deve estar no conjunto escolhido.

$$
\boxed{
G(S,k)=\min_{\substack{T\subseteq S,\ a(S)\in T\\
A(T)\le Q,\ D(T)\le L}}
\bigl(D(T)+G(S\setminus T,k-1)\bigr).
}
$$

A camada inicial representa a possibilidade de atender um conjunto com uma única rota:

```rust title="src/lib.rs — inicialização da partição"
let mut choices = vec![0u32; (kmax + 1) * count];
let mut previous = vec![u128::MAX; count];

previous[0] = 0;
for mask in 1..count {
    if route_cost[mask] != INF {
        previous[mask] = u128::from(route_cost[mask]);
        choices[count + mask] = mask as u32;
    }
}
```

As próximas camadas combinam rotas:

```rust title="src/lib.rs — partição com âncora"
for k in 2..=kmax {
    let mut current = vec![u128::MAX; count];
    current[0] = 0;

    for mask in 1..count {
        if demand[mask] > capacity * k as u128 {
            continue;
        }

        let anchor = 1usize << mask.trailing_zeros();
        let others = mask ^ anchor;
        let mut extra = others;

        loop {
            let selected = extra | anchor;
            let cost = route_cost[selected];

            if cost != INF {
                let remaining = mask ^ selected;
                let tail = previous[remaining];
                if tail != u128::MAX {
                    let candidate = tail + u128::from(cost);
                    if candidate < current[mask] {
                        current[mask] = candidate;
                        choices[k * count + mask] = selected as u32;
                    }
                }
            }

            if extra == 0 {
                break;
            }
            extra = (extra - 1) & others;
        }
    }
    previous = current;
}
```

`anchor` exige a presença do primeiro cliente de `mask`; `extra` percorre as submáscaras dos demais clientes; `selected` define uma rota candidata; `remaining` define os clientes que restam; `tail` consulta o custo ótimo da camada anterior.

A operação `extra = (extra - 1) & others` enumera submáscaras diretamente, sem construir listas de combinações. A implementação guarda somente duas camadas de **custos** (`previous` e `current`), mas preserva todas as escolhas em `choices` para permitir reconstrução.

Trabalhamos com **até $K$ veículos**, e não obrigatoriamente $K$. Se uma rota é suficiente, ela continua válida quando a frota permite mais veículos.

A solução é exata: toda solução viável corresponde a uma partição de clientes; a primeira PD encontra a melhor ordem em cada parte e a segunda examina as partições admissíveis sem repetir apenas ordens equivalentes.

## 7. Reconstrução, testes e integração com o navegador

Para que o resultado apareça no simulador, não basta calcular o valor ótimo. Precisamos recuperar os clientes de cada veículo e sua ordem de visita.

O vetor `choices` informa quais clientes pertencem à rota selecionada. O vetor `predecessor` permite percorrer, em sentido inverso, a melhor rota Held–Karp e depois inverter a sequência:

```rust title="src/lib.rs — reconstrução (trecho)"
let mut visited = Vec::new();
let mut subset = selected;
let mut last = route_end[selected] as usize;

while subset != 0 {
    visited.push(last + 1);
    let prev = predecessor[subset * n + last];
    subset ^= 1usize << last;

    if subset != 0 {
        last = prev as usize;
    }
}
visited.reverse();
```

O [código completo](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/src/lib.rs) também valida inconsistências e acrescenta o depósito ao início e ao fim de cada rota. As estruturas `Route` e `Solution` carregam as visitas, as demandas, as distâncias individuais e o custo total.

A suíte de testes verifica casos inviáveis por capacidade ou frota, limite de distância, inclusão do **retorno ao depósito**, matrizes assimétricas, ausência da desigualdade triangular e o exemplo de seis clientes com custo ótimo 44. Também compara `solve()` com `solve_with_metrics()`: a versão instrumentada coleta contadores, mas deve encontrar exatamente a mesma solução.

É essa mesma estrutura de resultado que o adaptador WASM envia para a interface Astro. O frontend renderiza as rotas em cartões e desenha o grafo SVG; quando alteramos parâmetros, a solução antiga é descartada até que o usuário solicite uma nova execução. O controle de sessão evita que respostas de cálculos antigos sejam aplicadas sobre uma instância modificada.

Para executar a versão nativa:

```bash
cargo test --all-targets
cargo run --release -- examples/instance.json
```

Para testar a experiência visual, o caminho mais simples continua sendo **[abrir o simulador Rust/WASM](https://serodio.dev/pt/apps/cvrp-solver/)**. A interface foi construída justamente para conectar a teoria às decisões observáveis no resultado.

## 8. Conclusão: complexidade e experimentos computacionais

A abordagem encontra um ótimo, mas a exatidão tem custo exponencial. Na [Parte E](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/research/ptBr/complexidade.md), analisamos as duas etapas.

Held–Karp pode avaliar $n2^{n-1}$ estados válidos e até $n(n-1)2^{n-2}$ transições na ausência de podas:

$$
T_{\mathrm{HK}}(n)=O(n^2 2^n).
$$

Na segunda PD, cada camada adicional pode enumerar até:

$$
\sum_{s=1}^{n}\binom ns2^{s-1}=\boxed{\frac{3^n-1}{2}}
$$

subconjuntos candidatos com âncora. Definindo $K_{\mathrm{ef}}=\min(K,n)$:

$$
\boxed{T(n,K)=O(n^2 2^n+K_{\mathrm{ef}}3^n)}
$$

$$
\boxed{M(n,K)=O((n+K_{\mathrm{ef}})2^n)}.
$$

O termo $2^n$ domina o crescimento das tabelas, enquanto $3^n$ pode dominar o trabalho de combinação das rotas.

Para contrastar a teoria com medições, a [Parte F](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/research/ptBr/experimentos.md) registrou 21 experimentos para $n\in\{8,10,12,14,16,18,20\}$, com demandas unitárias, matriz dirigida sintética, semente `7` e limite de distância `1.000.000`. Nas séries `K=1` e `K=2`, usamos `Q=n`, sem podas por capacidade. Em `K=3`, usamos $Q=\lceil n/3\rceil$, forçando três rotas.

| Clientes | K=1 (ms) | K=2 (ms) | K=3 (ms) |
|---:|---:|---:|---:|
| 8 | 0.0354 | 0.0427 | 0.0370 |
| 10 | 0.1819 | 0.2512 | 0.2074 |
| 12 | 0.9885 | 1.4557 | 1.0629 |
| 14 | 4.8021 | 9.2049 | 8.4918 |
| 16 | 23.4508 | 64.2478 | 74.7289 |
| 18 | 110.0170 | 596.2736 | 518.7642 |
| 20 | 510.3500 | 6844.8984 | 7708.5451 |

As medições foram executadas em **26/11/2026**, em Ubuntu 24.04, Intel Xeon 6975P-C, Rust `1.100.0`, com build otimizado. Para $n\le14$, os tempos são medianas de três execuções; em `n=16`, duas; em `n=18` e `n=20`, uma. O tempo mede `solve()` **sem instrumentação**; os contadores são coletados em outra passagem. O pico de RSS inclui o processo completo.

Em `n=20`, a série `K=2` enumerou **1.743.392.200 candidatos de partição** e apresentou cerca de **247,10 MiB** de RSS. Na série `K=3`, foram **2.968.624.016 candidatos**, aproximadamente **251,02 MiB** de RSS e três rotas no ótimo. Esses resultados não representam benchmarks universais nem devem ser extrapolados diretamente para operações reais. Os dados completos estão no [CSV experimental](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/research/ptBr/results/dados.csv).

O que mais me interessou foi acompanhar a mudança de representações: uma operação logística se torna um grafo; o grafo, uma formulação matemática; a formulação, recorrências; e as recorrências, máscaras de bits, vetores e operações seguras em Rust. O **simulador WebAssembly** fecha esse ciclo, porque torna possível observar e experimentar as decisões que surgem dessas equações.

O resultado não é uma plataforma pronta para milhões de entregas em tempo real. É um **resolvedor exato e verificável para instâncias pequenas ou moderadas**, útil para estudar otimização combinatória e criar resultados de referência.

Uma investigação futura que me interessa envolve demandas incertas e decisões tomadas durante a operação, em um cenário semelhante ao de aplicativos de delivery. Esse estudo **estocástico** exigirá uma nova formulação matemática; não precisamos forçar o reaproveitamento do código determinístico atual.

**Explore o resultado:** [Simulador CVRP em Rust/WASM](https://serodio.dev/pt/apps/cvrp-solver/) · [Código-fonte e pesquisa](https://github.com/jhserodio/logistic_problem_with_max_capacity) · [Programação dinâmica](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/research/ptBr/formulacao.md) · [Complexidade](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/research/ptBr/complexidade.md) · [Experimentos](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/research/ptBr/experimentos.md).
