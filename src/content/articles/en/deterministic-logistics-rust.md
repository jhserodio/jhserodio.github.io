---
title: "A Deterministic Logistics Optimization Model in Rust with Maximum Capacity Constraints"
description: "From mathematical modeling to an interactive CVRP simulator in Rust/WebAssembly: exact dynamic programming, vehicle capacity, route distance limits, and computational experiments."
lang: en
translationKey: deterministic-cvrp-rust-logistics
publishedAt: 2026-12-02
tags: [rust, mathematics, operations-research, algorithms, dynamic-programming, cvrp, webassembly]
cover: "/article-images/cvrp-logistics-watercolor.avif"
publish: true
---

I have been programming since I was a teenager. Long before working professionally as a software engineer, I was already exploring tools and communities such as Overload, MySpace, and RPG Maker. Back then, programming was a way to understand how things worked and build something that had previously existed only in my imagination.

Over the years, that curiosity became my profession. I worked on real-world systems, dealt with software architecture, scalability, and integrations, but I never lost my interest in the mathematical foundations of computing. That interest eventually brought me back to university for my second degree, this time in **Applied Computational Mathematics at Unicentro**, while continuing my career in software engineering.

This project emerged from the intersection of those two worlds. During an assignment in Mathematical Modeling and Operations Research, I chose to investigate the **Capacitated Vehicle Routing Problem (CVRP)**, adding a maximum travel distance constraint for each vehicle. The task was to find the best allocation of customers to vehicles and their visiting order while respecting capacity, fleet size, and route length.

The result became more than a command-line program: I developed an **exact solver in Rust** and made it available as an **interactive simulator running in the browser through WebAssembly**.

**[Try the CVRP Solver — Rust + WebAssembly](https://serodio.dev/en/apps/cvrp-solver/)**

The application lets you change the number of customers, vehicle capacity, fleet limit, and maximum route distance, inspect a graph, and run the optimization. You can visualize the selected routes and their costs or edit the JSON instance directly to try another scenario. The source code and mathematical research are available in the [GitHub repository](https://github.com/jhserodio/logistic_problem_with_max_capacity).

In this article, I will introduce the problem, show how to explore the interactive application, and focus on **how mathematical recurrences became actual Rust data structures and operations**. I will conclude with complexity analysis and computational experiments.

## 1. A logistics problem with operational constraints

Imagine a central kitchen or distribution center delivering products to several addresses. Similar operations appear in food delivery platforms and companies operating warehouses and distribution hubs.

We have a limited number of vehicles, each with a maximum load capacity. Every vehicle departs from the same depot, serves some customers, and returns. Our objective is to minimize the total distance while respecting all route constraints.

Real operations also involve traffic, delivery time windows, incoming orders, and uncertain demand. **Our study is deterministic**: all demands and distances are known before optimization. The comparison with delivery apps is a motivation only; we are not using real operational data from those platforms.

Our academic example has six customers labeled `1` to `6` and a depot labeled `0`. Their demands are:

$$
(d_1,d_2,d_3,d_4,d_5,d_6)=(2,4,3,4,2,3).
$$

The constraints are vehicle capacity $Q=7$, a fleet limit of $K=3$, and a maximum distance $L=18$ per complete route.

One solution is:

| Route | Path | Demand | Distance |
|---|---|---:|---:|
| 1 | 0 → 1 → 2 → 0 | 6 | 13 |
| 2 | 0 → 3 → 5 → 0 | 5 | 17 |
| 3 | 0 → 6 → 4 → 0 | 7 | 14 |

The total distance is:

$$
Z=13+17+14=\boxed{44}.
$$

Every customer is served exactly once, no route exceeds capacity or distance limits, and three vehicles are used.

The [educational graph](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/research/enUs/graph-analysis.md) displays only the nine arcs belonging to these routes. However, an exact optimization algorithm needs a complete distance matrix. In the [sample JSON](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/examples/instance.json), all other arcs receive an artificial distance of `100`. **For this specific complete instance**, the solver verifies that the total distance `44` is optimal. These values are not measurements of actual geographic distances.

## 2. Try the actual solution: the Rust/WASM simulator

I wanted this project to be more than formulas in an academic report or a terminal output. One of the central implementation goals became making the exact solver **accessible and explorable through an interactive application**.

**[Open the CVRP simulator in English](https://serodio.dev/en/apps/cvrp-solver/)** — a [Portuguese version](https://serodio.dev/pt/apps/cvrp-solver/) is available as well.

The simulator starts with **the same six-customer instance used in the research**. It provides controls for the number of customers, vehicle capacity $Q$, maximum fleet size $K$, maximum route distance $L$, and a seed used to generate examples. You can also directly edit the JSON instance, including demands and the distance matrix.

### How to explore the application

1. **Open the simulator** and inspect the depot and customer nodes in the graph.
2. **Click “Solve with Rust/WASM”** to run the exact optimization. The result includes the optimal total distance, number of vehicles used, and each route with its path, load, and distance. The graph then displays the corresponding edges.
3. **Change $Q$, $K$, or $L$** and inspect the updated instance. Parameter changes clear the previous solution and leave the graph nodes visible; the algorithm only runs again when you click Solve.
4. **Edit the JSON instance** or adjust the number of customers. You can also explore infeasible cases where the constraints make it impossible to serve everyone.

The browser demonstration supports **2 to 12 customers**, because exact combinatorial search grows exponentially. The native Rust implementation accepts up to 20 customers; neither limit promises fast execution for every possible instance.

The visualization received its own attention: nodes identify the depot and customers, demand labels are positioned near them, and routes use curved dashed edges with distance weights arranged to reduce visual overlaps. Node positions are for illustration and **are not real delivery coordinates**.

### This is not the algorithm rewritten in JavaScript

One technical detail is especially important. The browser is not using a separate approximate solver implemented in JavaScript. It executes the **same Rust optimization core**, compiled to WebAssembly and accessed through a small adapter in the Astro project.

The adapter at [`crates/cvrp-solver-wasm/src/lib.rs`](https://github.com/jhserodio/jhserodio.github.io/blob/master/crates/cvrp-solver-wasm/src/lib.rs) receives a JSON instance, calls the Rust solver, and serializes a structured response:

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

The total distance is converted to a string so that a Rust `u128` value is preserved without losing precision in JavaScript's `Number` representation.

The frontend runs the WASM through a **Web Worker**, keeping computation off the main interface thread. Session management supports cancellation and prevents stale results from a previous input from being displayed after parameters change. A loading state also provides visual feedback during computation.

The simulator therefore makes it possible to **experiment with the mathematical algorithm directly**. Having seen the application, we can now examine what the Rust implementation actually does.

## 3. From mathematical modeling to an exact algorithm

In [Part A of the research](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/research/enUs/milp-model.md), we developed a Mixed-Integer Linear Programming (MILP) model with MTZ constraints. In [Part C](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/research/enUs/extension.md), we introduced maximum route distance. Those formulations define the problem precisely, but **the executable Rust solver does not solve the MILP**. It uses two exact dynamic programming stages.

Let $C=\{1,\ldots,n\}$ be the customer set, `0` be the depot, $d_i$ be each positive demand, and $c_{ij}\ge0$ be directed distances. We allow $c_{ij}\ne c_{ji}$ and do not require the triangle inequality.

For a route $r=(0,i_1,\ldots,i_m,0)$, the constraints are:

$$
\underbrace{\sum_{t=1}^{m}d_{i_t}}_{\text{demand}}\le Q,
\qquad
\underbrace{c_{0i_1}+\sum_{t=1}^{m-1}c_{i_ti_{t+1}}+c_{i_m0}}_{\text{complete distance}}\le L.
$$

We must use at most $K$ routes, serve each customer exactly once, and minimize:

$$
\boxed{\min Z=\sum_{r\in\mathcal R_{\text{used}}}\operatorname{dist}(r)}.
$$

A global dynamic programming approach might track visited customers, current position, accumulated load, accumulated distance, and vehicle count in one state. This introduces several resource dimensions.

Instead, we chose a cleaner decomposition:

- **First DP (Held–Karp):** find the shortest complete route for each customer subset, respecting capacity and maximum distance.
- **Second DP (partitioning):** combine those routes to cover every customer using at most $K$ vehicles.

The key assumption is that **the objective being minimized is the same distance limited by $L$**. For a fixed subset, the shortest route is also the best candidate for satisfying that limit. If even the shortest route exceeds $L$, no alternative visit order can meet the limit. If financial cost and distance differed, that conclusion would not necessarily hold; Pareto labels of `(cost, distance)` could be required instead.

## 4. Representing subsets in Rust

The solver's main API lives in [`src/lib.rs`](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/src/lib.rs).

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

Demands correspond to customers `1..=n`, while the distance matrix includes the depot at index `0`. Before running the optimization, the implementation validates dimensions, positive values, and parameter bounds.

It also rejects obviously infeasible cases immediately:

```rust title="src/lib.rs — initial feasibility checks"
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

If one customer alone exceeds $Q$, or if total demand is greater than $KQ$, no feasible partition exists. The solver distinguishes a valid but infeasible instance (`Ok(None)`) from an invalid input (`Err`).

To store subsets efficiently, we use **bitmasks**. For four customers, `0101` represents $\{1,3\}$, while `1111` contains all four. The depot is not assigned a bit.

Each customer is either inside or outside a subset, giving:

$$
\boxed{2^n\text{ subsets}.}
$$

A useful binary operation removes the least significant set bit:

```rust
let first = mask.trailing_zeros() as usize;
let smaller = mask & (mask - 1);
demand[mask] =
    demand[smaller] + u128::from(instance.demands[first]);
```

This allows the demand for each subset to be calculated from the demand of a smaller subset. If the sum exceeds $Q$, we do not expand it into a route: all demands are positive, so adding more customers will not restore feasibility.

## 5. First dynamic programming stage: Held–Karp

We define:

$$
H(T,j)=\text{shortest distance starting at }0,
\text{ visiting exactly }T\text{ and ending at }j.
$$

The return to the depot is **not yet included**. For one customer:

$$
\boxed{H(\{j\},j)=c_{0j}.}
$$

For larger subsets:

$$
\boxed{
H(T,j)=\min_{i\in T\setminus\{j\}}
\bigl(H(T\setminus\{j\},i)+c_{ij}\bigr).
}
$$

In programming terms, which predecessor `i` yields the shortest path to final customer `j`? Since the smaller subproblem has already been solved, we can reuse its result instead of enumerating the entire route again.

We store costs and predecessor choices in vectors:

```rust title="src/lib.rs — Held–Karp state"
const INF: u64 = u64::MAX;
const NONE: u8 = u8::MAX;

let mut h = vec![INF; count * n];
let mut predecessor = vec![NONE; count * n];
```

The index `mask * n + last` turns a conceptual two-dimensional table into a flat vector with direct indexing.

The core recurrence examines possible predecessors:

```rust title="src/lib.rs — Held–Karp transition"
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

Here, `earlier` represents $T\setminus\{j\}$. The `trailing_zeros()` method finds the next customer bit, while `candidates &= candidates - 1` clears it. The `checked_add` operation prevents integer overflow from being mistaken for a valid smaller cost.

Since all distances are non-negative, a partial route exceeding $L$ can also be discarded: adding visits cannot decrease its distance.

To complete each route, we add the return to the depot:

$$
\boxed{D(T)=\min_{j\in T}\bigl(H(T,j)+c_{j0}\bigr).}
$$

```rust title="src/lib.rs — closing the route"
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

The `+ 1` offsets are necessary because customer bit positions are zero-based, while matrix index zero is reserved for the depot.

After this stage, `route_cost[mask]` contains the shortest **closed** route for the subset (or `INF` if infeasible), and `route_end[mask]` identifies its last customer before returning to the depot.

## 6. Second dynamic programming stage: route partitioning

We now know the shortest route for each subset. The remaining challenge is deciding **which subsets should form the final routes**.

Define:

$$
G(S,k)=\text{minimum total distance to serve }S
\text{ using at most }k\text{ routes}.
$$

The base cases are $G(\varnothing,k)=0$ and $G(S,0)=+\infty$ for $S\ne\varnothing$.

If subset $T$ becomes one route, then $S\setminus T$ must be covered by the remaining vehicles. To avoid counting the same partition in different selection orders, we fix an **anchor customer** $a(S)$, which must appear in the chosen subset.

$$
\boxed{
G(S,k)=\min_{\substack{T\subseteq S,\ a(S)\in T\\
A(T)\le Q,\ D(T)\le L}}
\bigl(D(T)+G(S\setminus T,k-1)\bigr).
}
$$

The initial layer represents serving a subset with one route:

```rust title="src/lib.rs — partition initialization"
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

The next layers combine feasible routes:

```rust title="src/lib.rs — anchored subset partitioning"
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

`anchor` forces the first remaining customer into the selected route; `extra` enumerates submasks of the other customers; `selected` is the route candidate; `remaining` is the customer set left to serve; and `tail` retrieves the optimal cost from the previous layer.

The operation `extra = (extra - 1) & others` enumerates submasks directly without allocating lists of combinations. The implementation retains only two **cost** layers (`previous` and `current`), while preserving all decisions in `choices` for reconstruction.

Our model permits **at most $K$ vehicles**, not necessarily exactly $K$. If one route is enough, it remains valid even when more vehicles are available.

The algorithm is exact: every feasible solution corresponds to a customer partition; the first DP finds the best order within each part, and the second examines all admissible partitions while avoiding only equivalent selection orders.

## 7. Reconstruction, tests, and browser integration

To display an actual solution in the simulator, we need more than the optimal cost: we need the customers assigned to each vehicle and their visit order.

The `choices` array identifies which customers belong to a selected route. The `predecessor` array traces the best Held–Karp path backward; reversing it recovers the visiting order:

```rust title="src/lib.rs — route reconstruction (excerpt)"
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

The [complete code](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/src/lib.rs) validates internal consistency and inserts the depot at the beginning and end of each route. The `Route` and `Solution` structures include the stops, demands, individual distances, and total optimal cost.

The tests cover infeasibility due to capacity or fleet size, maximum distance, mandatory **return to the depot**, asymmetric matrices, absence of the triangle inequality, and the six-customer instance with optimal cost 44. They also compare `solve()` to `solve_with_metrics()`: the instrumented version records counters but must return exactly the same solution.

This is the same solution structure sent by the WASM adapter to the Astro interface. The frontend renders cards for each route and an SVG graph. Editing parameters invalidates the old solution, and session management prevents an obsolete computation from drawing routes on a newer instance.

To run the native solver:

```bash
cargo test --all-targets
cargo run --release -- examples/instance.json
```

To explore the visual experience, **[open the Rust/WASM simulator](https://serodio.dev/en/apps/cvrp-solver/)**. The application connects the mathematical model to observable decisions about routes, capacities, and costs.

## 8. Conclusion: complexity and computational experiments

The solver finds an optimum, but exactness has an exponential cost. In [Part E](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/research/enUs/complexity.md), we analyze both stages.

Held–Karp has up to $n2^{n-1}$ valid states and $n(n-1)2^{n-2}$ predecessor transitions without pruning:

$$
T_{\mathrm{HK}}(n)=O(n^2 2^n).
$$

For the second DP, every additional layer may enumerate up to:

$$
\sum_{s=1}^{n}\binom ns2^{s-1}=\boxed{\frac{3^n-1}{2}}
$$

anchored candidate subsets. With $K_{\mathrm{eff}}=\min(K,n)$:

$$
\boxed{T(n,K)=O(n^2 2^n+K_{\mathrm{eff}}3^n)}
$$

$$
\boxed{M(n,K)=O((n+K_{\mathrm{eff}})2^n)}.
$$

The $2^n$ term mainly drives table sizes, while $3^n$ may dominate the work required to combine routes.

To compare theory with measurements, [Part F](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/research/enUs/experiments.md) reports 21 experiments for $n\in\{8,10,12,14,16,18,20\}$, with unit demands, synthetic directed distances, seed `7`, and maximum distance `1,000,000`. For `K=1` and `K=2`, capacity was `Q=n`, with no capacity pruning. For `K=3`, capacity was $Q=\lceil n/3\rceil$, forcing three routes.

| Customers | K=1 (ms) | K=2 (ms) | K=3 (ms) |
|---:|---:|---:|---:|
| 8 | 0.0354 | 0.0427 | 0.0370 |
| 10 | 0.1819 | 0.2512 | 0.2074 |
| 12 | 0.9885 | 1.4557 | 1.0629 |
| 14 | 4.8021 | 9.2049 | 8.4918 |
| 16 | 23.4508 | 64.2478 | 74.7289 |
| 18 | 110.0170 | 596.2736 | 518.7642 |
| 20 | 510.3500 | 6844.8984 | 7708.5451 |

These measurements were collected on **November 26, 2026**, using Ubuntu 24.04, an Intel Xeon 6975P-C processor, Rust `1.100.0`, and an optimized release binary. For $n\le14$, recorded times are medians of three runs; for `n=16`, two runs; and for `n=18` and `n=20`, one run. Execution time measures the **uninstrumented** `solve()` function; counters are collected in a separate pass. Peak RSS includes the complete process.

At `n=20`, the `K=2` series enumerated **1,743,392,200 partition candidates** and reached approximately **247.10 MiB** of RSS. The `K=3` series enumerated **2,968,624,016 candidates**, reached approximately **251.02 MiB** of RSS, and used three routes in the optimal solution. These values are not universal benchmarks and should not be directly extrapolated to real-world delivery operations. Full data is available in the [experimental CSV](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/research/enUs/results/data.csv).

What interested me most was watching the same problem change representations: a logistics operation becomes a graph; the graph becomes a mathematical model; the model becomes recurrences; and those recurrences become bitmasks, vectors, and safe arithmetic in Rust. The **WebAssembly simulator** completes that process by making the decisions behind those equations visible and interactive.

This is not a production-ready platform for millions of real-time deliveries. It is an **exact and verifiable solver for small to moderate instances**, useful for studying combinatorial optimization and establishing reference results.

A future direction I want to explore involves uncertain customer demand and decisions made during delivery operations, similar to a food delivery setting. Such a **stochastic** problem will require its own mathematical formulation; we do not need to force reuse of the current deterministic code.

**Explore the result:** [Interactive CVRP Rust/WASM simulator](https://serodio.dev/en/apps/cvrp-solver/) · [Source code and research](https://github.com/jhserodio/logistic_problem_with_max_capacity) · [Dynamic programming](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/research/enUs/dynamic-programming.md) · [Complexity](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/research/enUs/complexity.md) · [Experiments](https://github.com/jhserodio/logistic_problem_with_max_capacity/blob/master/research/enUs/experiments.md).
