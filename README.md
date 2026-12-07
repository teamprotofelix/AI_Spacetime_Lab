<p align="center">
  <img src="assets/icon.svg" width="100" alt="AI Spacetime Lab emblem">
</p>

<h1 align="center">AI Spacetime Lab</h1>

<p align="center"><strong>Understanding the Universe through Physics, Simulation, and Artificial Intelligence</strong></p>
<p align="center">Learn · Simulate · Hypothesize · Verify · Discover</p>
<p align="center"><a href="https://spacetime.moip.ai.kr/">Explore the Laboratory</a> · <a href="ROADMAP.md">Research Roadmap</a> · <a href="TEST_REPORT.md">Validation Report</a></p>

<p align="center"><img src="assets/hero.webp" width="850" alt="Conceptual visualization of spacetime and the universe"></p>

## About the project

**AI Spacetime Lab** is an independent, interactive research and education platform for exploring spacetime, relativity, cosmology, and the fundamental structure of causality.

Its purpose is to connect accessible physics education with hands-on computational experiments and AI-assisted scientific inquiry. Instead of only reading explanations of modern physics, visitors can manipulate models, observe numerical predictions, formulate hypotheses, and investigate the assumptions behind physical laws.

Version 2.0 introduces **PROJECT GENESIS-C**, a research environment focused on causal structures, finite information propagation, and the possible emergence of spacetime-like behavior from simple mathematical models.

The laboratory welcomes curious learners, educators, physics researchers, AI developers, and anyone interested in the relationship between artificial intelligence and scientific discovery.

**Live site:** [spacetime.moip.ai.kr](https://spacetime.moip.ai.kr/)

The current application interface and most original learning materials are in Korean. This English README is an international introduction, not a claim that the entire website is already translated.

## The fundamental questions

- Why does causal influence propagate at a finite speed in our universe?
- Why is the invariant speed associated with the causal structure of spacetime?
- How do space and time transform between observers?
- Could locality, discrete structures, or quantum dynamics give rise to effective light cones?
- How can candidate mathematical laws be tested against invariants, counterexamples, and empirical constraints?
- Can AI help humans formulate better hypotheses and design more informative experiments?

These are research questions, not claimed discoveries. Special relativity describes invariant causal structure; demonstrating finite propagation in a toy model does not explain why the physical universe obeys relativity, derive its invariant speed, or establish a new theory.

## What you can explore

Version 2.0 contains **15 interactive experiments**, including **8 rotatable 3D visualizations**, learning modules, quizzes, research notes, rule exploration and a role-based AI research workbench.

### Foundations of modern physics

| Experiment | What you can investigate |
| --- | --- |
| Light cones | Rotatable causal geometry and whether two events can be causally connected |
| Light clock | Photon paths, proper time and the Lorentz factor |
| Spacetime and simultaneity | Moving reference-frame axes, event coordinates and invariant intervals |
| Velocity addition | Compare classical and relativistic collinear velocity addition |
| Curvature and gravity | Flamm embedding diagram, Schwarzschild horizon and stationary clock rates |
| Cosmological horizons | Numerical integration in flat Lambda-CDM; particle, event and Hubble scales |
| Cosmic expansion | Scale factor, reference galaxy and redshift |
| Rocket equations | Idealized mass-ratio comparisons and relativistic photon rockets |
| Mass and energy | Compare energy release for equal total input mass under model assumptions |

Learning progress, quizzes, topic search, system/light/dark themes, research prompt generation, and Markdown note export are included.

## PROJECT GENESIS-C

<p align="center"><img src="assets/gen-hero.webp" width="850" alt="Mathematical visualization of the GENESIS-C causal network laboratory"></p>

GENESIS-C investigates how causal constraints and propagation behavior appear in simplified computational universes. It combines graph experiments, causal-set-inspired models, wave dispersion, Lorentz transformations and limited symbolic regression.

### Six virtual-universe experiments

| Experiment | Research focus |
| --- | --- |
| [Local lattice](assets/gen-lattice.webp) | Propagation over a local 343-node lattice and graph-distance constraints |
| [Nonlocal connections](assets/gen-network.webp) | Compare propagation after introducing long-range graph connections |
| [Causal diamond](assets/gen-causal.webp) | Visualize causal ordering and intervals in sampled events |
| [Lattice wave dispersion](assets/gen-wave.webp) | Explore discrete wave dispersion and model-dependent propagation |
| [Lorentz transformation](assets/gen-boost.webp) | Explore boosts in 1+2 dimensions and invariant intervals |
| [Expanding universe](assets/gen-expanse.webp) | Investigate a simplified expanding spatial model |

Each of the six new experiments supports interactive rotation, tilt, automatic rotation, parameter adjustments, reset and JSON result export.

The 3D views use mathematical coordinates projected onto Canvas 2D, with camera controls. They are rotatable educational visualizations, not a full four-dimensional spacetime solver, WebGL engine or general-relativistic ray tracer.

### Rule discovery and limited symbolic regression

GENESIS-C implements two complementary computational exercises:

1. Evaluate seven predefined propagation-rule candidates using breadth-first search (BFS) on graph models.
2. Fit coefficients of five predefined candidate formulas on training data using least squares and calculate root mean squared error (RMSE) on held-out data.

The purpose is to rediscover relationships within the implemented models and practice the separation of fitting from evaluation. This is a constrained formula-search exercise, not unrestricted equation discovery, LLM training, or empirical discovery of new laws of nature.

## AI-assisted scientific research

AI can help researchers reason about assumptions, compare mathematical formulations, design experiments, identify potential counterexamples and critique interpretations. It cannot substitute for independent mathematical verification, physical evidence or expert review.

The workbench offers five research perspectives:

| Role | Contribution |
| --- | --- |
| Professor | Explain concepts and clarify the research question |
| Theoretical physicist | Propose candidate physical models and hypotheses |
| Mathematician | Examine equations, invariants, derivations and assumptions |
| Experimental designer | Propose controlled numerical experiments and counterexamples |
| Independent reviewer | Challenge conclusions, assess limitations and request evidence |

These are selectable roles and prompts, not five independently running AI agents. The current workbench supports role handoffs and records, but does not automatically orchestrate a multi-agent research system.

### Research workflow

```mermaid
flowchart TD
    A[Study established physics] --> B[Run a computational experiment]
    B --> C[Record parameters and results]
    C --> D[Formulate a testable hypothesis]
    D --> E[AI-assisted reasoning and critique]
    E --> F[Check invariants and counterexamples]
    F --> G[Compare against independent evidence]
    G --> H{Evidence sufficient?}
    H -->|No| I[Revise or defer hypothesis]
    I --> B
    H -->|Yes| J[Document provisional findings]
    J --> K[Independent scientific review]
```

This diagram represents the intended research method. External literature checks, empirical validation and independent review are human-led activities, not automated capabilities of the current site.

### Two ways to work with AI

**Manual workflow — no API key required**

Run an experiment, send its result to the research workspace, enter a question, generate a role-specific prompt, copy it to an external AI assistant, and record the response after independently checking calculations and references.

**Optional API workflow**

The GENESIS-C workbench can send a request to a user-specified OpenAI-compatible chat/completions endpoint after explicit consent. Supply the complete trusted endpoint URL, model ID and, if needed, an API key. HTTPS or localhost HTTP is required by the application; browser CORS and network restrictions can prevent requests.

- No built-in LLM or mandatory AI service.
- No automatic transmission of research data.
- Keys are used in the current view and are not persisted by the application.
- Never embed long-lived secrets in static site source code. Use a trusted endpoint or properly secured gateway.
- The chosen external provider may receive prompts, experiment data and credentials; review its privacy and retention terms.
- Client cancellation does not guarantee cancellation of server-side computation or billing.
- Real endpoint compatibility, CORS and costs must be verified by the user.

Learning progress and research notes are saved in browser localStorage. Experiment transfers are session-local. Export important research as Markdown or JSON backups; browser data is not a permanent shared research archive.

## Scientific scope and limitations

The project distinguishes established physics, numerical approximation, exploratory models and science fiction.

| Area | Scope |
| --- | --- |
| Special relativity | Inertial frames in flat spacetime, collinear velocity addition, and reduced-dimensional visualizations |
| Gravity | Nonrotating, uncharged Schwarzschild exterior; spatial embedding and stationary observer clock ratios, not complete spacetime geometry |
| Cosmology | Flat Lambda-CDM with present scale factor a = 1, fixed radiation density 0.000092 and dark-energy density determined by flatness; future event horizons assume the model continues |
| Propulsion | Idealized one-way acceleration, excluding braking, gravity, structure mass and efficiency losses; photon rockets are an ideal relativistic limit |
| GENESIS-C | Discrete graph and wave models with assumed local connectivity and update steps; causal samples drawn from existing Minkowski geometry |
| Speculative technologies | SHES, subspace and multidimensional energy concepts are science-fiction settings, not validated engineering designs |

Finite propagation can arise from assumed local connections and finite update intervals in a model. It does not by itself demonstrate emergent Lorentz symmetry or derive the physical value or origin of the speed of light. The laboratory does not currently analyze real observational datasets, solve quantum many-body systems, or establish a new spacetime theory.

The site's references section links to educational and scientific materials. Concept artwork and generated backgrounds are illustrations, not observational astronomy images.

## Technical architecture

The lab is a self-contained static website built with HTML, CSS and JavaScript. The numerical models, lessons, quizzes, artwork and rendering code are included in the repository. No external JavaScript library, backend, Node.js installation or API key is required to use the core site. External references and optional AI services require connectivity.

```text
AI_Spacetime_Lab/
├── index.html           # Site shell and navigation
├── style.css            # Responsive design and themes
├── lessons.js           # Learning content, quizzes and references
├── physics.js           # Numerical physics models
├── app.js               # Routing, rendering and research notes
├── genesis-models.js    # Graph, causal-set and formula-search models
├── genesis.js           # GENESIS-C experiments and AI workbench
├── assets/              # WebP illustrations, SVG icon and artwork scripts
├── tests/               # Numerical and browser tests
├── ROADMAP.md           # Planned research and development
├── TEST_REPORT.md       # Recorded validation and limitations
├── CNAME                # Custom domain
└── .nojekyll            # Static GitHub Pages publishing
```

### Run locally

```sh
git clone https://github.com/teamprotofelix/AI_Spacetime_Lab.git
cd AI_Spacetime_Lab
python -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/). Python is only needed for this optional local server or development tooling. The core site can also be opened directly from its HTML file, subject to browser restrictions.

### GitHub Pages deployment

The repository includes generated static assets, `.nojekyll` and a CNAME configured for `spacetime.moip.ai.kr`. For branch-based deployment, use **Settings → Pages → Deploy from a branch → main → /(root)**. Preserve the custom domain configuration. DNS and HTTPS availability depend on the actual hosting configuration.

## Numerical validation and reproducibility

Run the numerical tests using Node.js:

```sh
node tests/physics.test.cjs
node tests/genesis.test.cjs
```

For browser validation:

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/browser_test.py
python tests/inline_browser_test.py
```

For an existing system Chromium, set the `CHROMIUM_PATH` environment variable as appropriate.

The [V2.0 validation report](TEST_REPORT.md) records passing numerical checks for relativistic invariants, graph distances, causal order, wave dispersion, rule comparisons, held-out regression and seeded reproducibility. It also records passing isolated Chromium checks with inline assets, simulated storage and mocked API responses.

**Outstanding verification:** Actual HTTP hosting was blocked in the original test environment. Real GitHub Pages behavior, persistent browser storage, live external API/CORS compatibility and costs were therefore not established by that report. Inline browser tests do not replace real-host or physical-device testing. The recorded results concern educational models and synthetic data, not experimental confirmation of a new physical law.

## Research roadmap

| Stage | Focus |
| --- | --- |
| V2.0 — GENESIS-C | Implemented educational simulations, constrained rule discovery, role prompts, optional AI API and research archive |
| V2.1 — Reproducibility | Hypothesis IDs, versioned snapshots, repeated trials, uncertainty analysis, isotropy and continuum-limit checks |
| V2.2 — AI research automation | Authorized structured experiment proposals, execution, independent critique and reproducible results |
| V3.0 — Numerical relativity and cosmology | Schwarzschild/Kerr light paths, lensing, FLRW evolution, observational comparisons and numerical convergence |
| V4.0 — Origins of spacetime | Effective light cones in quantum many-body models, causal geometry reconstruction, broader symbolic regression and falsifiable hypotheses |

Read the [original roadmap](ROADMAP.md). Future stages are proposals rather than deployed capabilities or promised scientific results.

## Join the research conversation

We welcome thoughtful contributions from physicists, mathematicians, AI researchers, developers, educators and curious learners worldwide.

Useful contributions include corrections to physical explanations, independent numerical checks, alternative mathematical models, falsifiable hypotheses, reproducibility improvements, more accessible visualizations and translations.

Open a [GitHub issue](https://github.com/teamprotofelix/AI_Spacetime_Lab/issues) or propose a pull request. When presenting a result, include assumptions, equations, parameters, code or reproducible steps, relevant sources and uncertainty. Clearly distinguish established results from speculation and report counterexamples as well as successes.

Public repository visibility does not by itself grant a blanket license for redistribution. No repository-wide license is asserted in this README; review applicable rights for code and artwork.

---

<p align="center"><strong>Do not merely ask what the laws of the universe are. Investigate why they might be that way.</strong></p>
<p align="center">AI Spacetime Lab · PROJECT GENESIS-C · TeamProtoFelix</p>
<p align="center"><a href="https://spacetime.moip.ai.kr/">Explore the Laboratory</a></p>

## GENESIS v2.1 research programs

The [GENESIS hub](https://spacetime.moip.ai.kr/#genesis-hub) groups the original research workspace and three additional programs.

| Program | Entry route | Experiments |
| --- | --- | --- |
| GENESIS-C · Origin of Causality | `#genesis` | C01 lattice propagation, C02 continuous-limit comparison, C03 Lorentz interval |
| GENESIS-S · Emergence of Spacetime | `#genesis-s` | S01 graph growth, S02 causal sets |
| GENESIS-I · Information and Physical Reality | `#genesis-i` | I01 entropy and erasure, I02 binary channels, I03 entanglement |
| GENESIS-V · Simulation Hypothesis | `#genesis-v` | V01 conditional observer ratios, V02 dispersion comparison, V03 Bayesian inference |

The original six GENESIS-C experiments remain at `#genesis3d`. The nine learning labs remain at `#learn`. Calculations are deterministic educational models. Their inputs come from stated assumptions or synthetic data. [Research plan](docs/RESEARCH_PLAN.md) · [References and applicability](docs/REFERENCES.md)

Run locally with `python -m http.server 8000` and open `http://localhost:8000/`. From an experiment, send a structured snapshot to the AI workbench. Choose one of five research roles and record the prediction, falsifier and human review. Export proposals for manual execution. The optional API control requires consent for the selected HTTPS server or local development endpoint. API keys stay in the workbench input while it is open.

New records are saved in this browser. Versioned JSON supports backup and import. Markdown provides a readable research log. Existing v2.0 records appear under GENESIS-C and have a separate backup button.
