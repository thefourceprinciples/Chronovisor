# Chronovisor v3.0 — Iterative UCMS Reconstruction & Living Coherence Atlas

**Client-Side Historical, Textual & Archaeological Reconstruction Workbench**

> *"Best reconstruction = max coherence subject to hard evidence constraints."*

`Chronovisor` is a zero-backend, client-side research workbench built around a two-mode interface: a streamlined **Explorer Mode** for iterative `001 → 002 → 003` reconstructions and a **Full Academic Workbench** housing a 25-Layer UCMS state space, 16 analytical lenses, coherence scoring, browser-based image/text forensics, and a tri-modal **Glyph-Chord & Neural Entrainment** visualizer.

---

## Key Features

### 1. Two-Mode Interface (`Explorer Mode` ↔ `Full Workbench`)
* **Explorer Mode (Default Landing View):**
  * **Iterative Sweep Chaining (`Investigate (001)` → `Next Sweep (002)`):** Strips away modern overlays, recovers the earliest textual or material floor, extracts functional nodes (`NODE A–E`), evaluates competing hypotheses (`H1–H5`), and locks a persistent **`CHRONOVISOR STATE`** ledger (`Hard anchor`, `Confirmed`, `Unresolved`, `Rejected for now — Do Not Upgrade`) that carries forward across sweeps.
  * **4-Card Summary Brief & Full Dossier Reader:** Separates the primary floor/chain, physical/environmental substrate, quarantined overlays (`Do Not Upgrade`), and surgical next-sweep sub-branches (`002.1` / `002.2`).
* **Full Workbench (`6 Tabs`):**
  1. **Vault & Stratigraphy:** Syncs primary historical anchors from `hoshi-engine/canon/`, extracts original-script tokens (`Greek`, `Coptic`, `Hebrew`) and papyrus shelfmarks (`BG 8502`, `P.Oxy.`, `P.Ryl.`, `NHC`), and renders an interactive SVG stratigraphy timeline.
  2. **UCMS 25-Layer & 16-Lens Matrix:** Organizes world-model constraints across **Tier 1 (Hard Constraints)**, **Tier 2 (Strong Constraints)**, and **Tier 3 (Soft / Symbolic Layers)** alongside 16 toggleable analytical lenses.
  3. **Scenario, `S`-Score & CSI Adjudicator:** Computes weighted multi-candidate coherence:
     $$S = 0.22G + 0.18L + 0.18A + 0.16T + 0.08M + 0.10P + 0.08C - \text{Penalties}$$
     and automatically triggers an **`UNDERDETERMINED`** flag whenever top scenarios fall within a `0.080` margin.
  4. **`Palimpsest-Lens` (Canvas Ink Forensics):** Local HTML5 Canvas pixel filters (`Invert Luminance`, `Red Channel Iron-Gall`, `Blue Channel Faded Ink`, `High-Contrast Threshold`, `Edge/Sobel Relief`) with zero server uploads and PNG export.
  5. **`Strata-Overlay` & `Witness Collation`:** Dual-image historical map/plat comparator (`Opacity Blend` + `Split-Screen Wipe`) and parallel witness lexical overlap/variant diffing.
  6. **`Glyph-Chord & Entrainment` (`glyph-chord.js`):** Tri-modal symbolic and acoustic atlas preloaded with **11 Canonical Chronovisor vNext Case Files** (`Tarim ANE`, `YHWH → Jehovah`, `El–YHWH Merger`, `Kenite–Midianite`, `Asherah & Queen of Heaven`, `Bronze Age Collapse`, `Acrophonic Alphabet`, `House of David & Solomon's Temple`, `Elephantine Temple of YHW`, `Eridu Hydraulic Node`, and `Glyph-Chord Interface Spec`). Projects Tier 1–3 constraints and isolated Layer 14 speculation halos onto interactive radial SVG geometry, synthesizes an opt-in **5.5 Hz Theta carrier pulse** tuned to each sweep's **CSI harmonic ratio** via the Web Audio API, and pushes selected sweeps directly into Explorer Mode (`Send to Explorer`).

### 2. Local Persistence & Optional Lumen Bridge
* **Local Case Files:** Save and reload full multi-sweep workspaces as local `.json` files (`Save Case (.json)` / `Load Case`) or export clean PDFs (`Print / Save PDF`).
* **Optional API Key (`Set API Key`):** Supports local browser-stored Groq API keys (`localStorage`) for deep multi-section synthesis, with automatic Wikipedia + OpenAlex primary baseline fallback when offline or keyless.
* **Lumen Payload Export (`Copy Lumen Audit Payload`):** Generates a SHA-256 stamped markdown reconstruction packet for cross-checking in **Lumen Observatory (`1. Detective`)**.

---

## Repository Structure

* `index.html` — Main two-mode UI shell (`Explorer Mode` + `6-Tab Workbench`)
* `app.js` — Core iterative sweep engine, Hoshi Vault synchronization, `S`-score adjudication, and canvas forensics
* `lenses.js` — 25-Layer UCMS definitions and 16 analytical lens configurations
* `glyph-chord.js` — Radial SVG Glyph-Chord renderer, 5.5 Hz Web Audio CSI synthesizer, and 11-Case Chronovisor vNext archive

## Comparative Infrastructure Research

The provisional **Anticipatory Infrastructure Cycle** lens and **Chronovisor Investigation 003 — The Infrastructure Cycle: From Public Promise to Permanent Dependency** are documented in:

- [Analytical Layer v1](docs/ANTICIPATORY_INFRASTRUCTURE_CYCLE_V1.md)
- [Investigation 003 — Comparative foundation](investigations/CHRONOVISOR_INVESTIGATION_003_INFRASTRUCTURE_CYCLE.md)
- [Investigation 003 — Sweep 02: PORTS-Pike risk allocation](investigations/CHRONOVISOR_INVESTIGATION_003_PORTS_PIKE_SWEEP_02.md)
- [Investigation 003 — Sweep 03: Generation ownership and Japan–U.S. finance](investigations/CHRONOVISOR_INVESTIGATION_003_PORTS_PIKE_SWEEP_03.md)
- [Investigation 003 — Sweep 04: Who actually controls the electricity?](investigations/CHRONOVISOR_INVESTIGATION_003_PORTS_PIKE_SWEEP_04.md)
- [Investigation 003 — Sweep 05: Who owns, operates, dispatches, and gets paid?](investigations/CHRONOVISOR_INVESTIGATION_003_PORTS_PIKE_SWEEP_05.md)
- [Investigation 003 — Sweep 06: Follow the money and the missing agreement](investigations/CHRONOVISOR_INVESTIGATION_003_PORTS_PIKE_SWEEP_06.md)
- [Investigation 003 — Sweep 07: Recover the missing agreement and reconstruct the legal ownership chain](investigations/CHRONOVISOR_INVESTIGATION_003_PORTS_PIKE_SWEEP_07.md)
- [Investigation 003 — Sweep 08: The funding decision, legal structure, and pre-permitting commitments](investigations/CHRONOVISOR_INVESTIGATION_003_PORTS_PIKE_SWEEP_08.md)
- [Investigation 003 — Sweep 09: The Japanese investment entities, government framework, and corporate perimeter](investigations/CHRONOVISOR_INVESTIGATION_003_PORTS_PIKE_SWEEP_09.md)

This cross-case lens operates across the existing UCMS 25 layers; it does not add a twenty-sixth layer. It is a falsifiable research model, not a universal law or presumption of coordinated intent. Evidence, inference, counterexamples, and unresolved claims must remain distinct.

---

## License

Licensed under the **GNU Affero General Public License v3.0 (`AGPL-3.0`)**. See `LICENSE` for details.

## Investigation 003 — PORTS-Pike Sweep 10
- [Sweep 10: The Commerce/JBIC Vehicle and the Missing Legal Bridge](investigations/CHRONOVISOR_INVESTIGATION_003_PORTS_PIKE_SWEEP_10.md)

## Investigation 003 — PORTS-Pike Sweep 11
- [Sweep 11: Follow the Signatory](investigations/CHRONOVISOR_INVESTIGATION_003_PORTS_PIKE_SWEEP_11.md)


## Investigation 003 — PORTS-Pike Sweep 12
- [Sweep 12: The Award Recipient and Corporate Chain](investigations/CHRONOVISOR_INVESTIGATION_003_PORTS_PIKE_SWEEP_12.md)


## Investigation 003 — PORTS-Pike Sweep 13
- [Sweep 13: Recover the Actual Instruments](investigations/CHRONOVISOR_INVESTIGATION_003_PORTS_PIKE_SWEEP_13.md)


## Investigation 003 — PORTS-Pike Sweep 14
- [Sweep 14: Public-Record Instrument Trace](investigations/CHRONOVISOR_INVESTIGATION_003_PORTS_PIKE_SWEEP_14.md)


## Investigation 003 — PORTS-Pike Sweep 15
- [Sweep 15: DOE Lease, Federal Land Obligations, and Generation Footprint](investigations/CHRONOVISOR_INVESTIGATION_003_PORTS_PIKE_SWEEP_15.md)

## Investigation 003 — PORTS-Pike Sweep 16
- [Sweep 16: DOE Lease Instrument Retrieval](investigations/CHRONOVISOR_INVESTIGATION_003_PORTS_PIKE_SWEEP_16.md)

## Investigation 003 — PORTS-Pike Sweep 17
- [Sweep 17: Reconstructing the Physical Footprint](investigations/CHRONOVISOR_INVESTIGATION_003_PORTS_PIKE_SWEEP_17.md)


## Investigation 003 — PORTS-Pike Sweep 18
- [Sweep 18: Generation Network, Gavin Node, and Fuel Dependency](investigations/CHRONOVISOR_INVESTIGATION_003_PORTS_PIKE_SWEEP_18.md)


## Investigation 003 — PORTS-Pike Sweep 19
- [Sweep 19: Fuel Security, Grid Backbone, and Critical-Path Dependencies](investigations/CHRONOVISOR_INVESTIGATION_003_PORTS_PIKE_SWEEP_19.md)

## Investigation 003 — PORTS-Pike Sweep 20
- [Federal land lease and environmental obligations](investigations/CHRONOVISOR_INVESTIGATION_003_PORTS_PIKE_SWEEP_20.md)


## Investigation 004 — The Inherited Infrastructure Ledger

A new comparative investigation examining the infrastructure dependencies behind access to electricity, telecommunications, cloud computing, and AI. It is distinct from Investigation 003's Anticipatory Infrastructure Cycle: Investigation 004 tests concentration, intermediation, switching barriers, countervailing decentralization, and physical dependencies.

- [Investigation 004 — Sweep 01: From invention to dependence](investigations/CHRONOVISOR_INVESTIGATION_004_INHERITED_INFRASTRUCTURE_LEDGER_SWEEP_01.md)
