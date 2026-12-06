# Melissa Miranda

**Full-stack engineering · AI-driven technical leadership**

I’m a Full Stack Developer and Squad Lead. My work spans production CRMs, backend integrations, and AI agents. These public case studies describe the decisions behind the work and how I verify the results.

| Case study | What to look for |
| --- | --- |
| [Acompanha Candidatura](#acompanha-candidatura) | Product decisions, data ownership, and verification of user isolation |
| [Weighted pathfinding](#autonomous-navigation-on-weighted-maps) | Search design, terrain costs, and the limits of a fixed visit order |
| [Quantum simulation](#quantum-cognition-and-decision-theory) | Experiment design and what a Bell-state histogram can establish |

## Acompanha Candidatura

[Deployed application](https://acompanhacandidatura.vercel.app/)

React and TypeScript provide the interface. Supabase Auth and Postgres row-level security enforce access to each user's applications and their related stages. The pipeline tracks outcomes independently of individual stage completion. A scheduled stage can be recorded before the date is confirmed, and the agenda lists future stages with dates. The project was checked with two database users and browser tests for workflow transitions.

## Autonomous navigation on weighted maps

[Python implementation](https://github.com/MelissaMirandaMM/gameMasmorra)

The agent searches a four-direction grid with blocked tiles and terrain-specific traversal costs. A* combines a heap-backed frontier with Manhattan distance, updates the best known cost for each cell, and reconstructs the route from predecessor links. The visual runner composes separate searches for travel to a dungeon, the internal objective, and the return trip.

The runner follows a fixed visit order. A mission-level optimizer would have to compare routes between objectives, then choose the visit order separately. On small maps, I would check A* against a zero-heuristic search and recompute the cost from the returned path.

## Quantum cognition and decision theory

[Research repository](https://github.com/MelissaMirandaMM/Ferramentas)

The available Qiskit script prepares a two-qubit Bell circuit with Hadamard and CNOT gates, samples 1,000 shots in Aer, and plots the measured counts. The expected outcomes in that basis are 00 and 11, with frequencies near an even split. To evaluate measurement-order effects, I would define the operators separately, compare A→B against B→A, and include a commuting control. The README of the research repository describes the wider Cirq and NumPy workflow.

## Run the portfolio locally

From this folder, run `python -m http.server 8000` and open `http://localhost:8000`. The portfolio itself is static. Its interactive grid is a simplified demonstration independent of the Python project.
