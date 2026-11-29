# Chronovisor v2.1 — Living Coherence Atlas & 25-Layer UCMS Engine

**Deterministic Reality Consistency Engine & Historical Reconstruction Workbench**

> *"Best reconstruction = max coherence subject to hard evidence constraints."*

`Chronovisor` is a 100% client-side, zero-backend research workbench designed for both **1-click automated sweeps** and **human-in-the-loop forensic inspection**—with optional SHA-256 provenance payload export into **Lumen Observatory (`1. Detective`)**.

---

## Core Architecture

$$\text{Chronovisor} = \text{UCMS (25 Layers)} + \text{15 Analytical Lenses} + \text{Constraint Hierarchy} + \text{Adjudicator } (S) + \text{Underdetermination Gate}$$

1. **1-Click `Run Auto-Sweep` Engine (`Levels 1–7`):**
   * Enter any historical person, event, site, ruin, or text into **Target Object** and click **`Run Auto-Sweep`**.
   * Anchors against live primary/encyclopedic baselines, selects relevant analytical lenses, populates the 25-Layer UCMS matrix, scores competing scenarios, and flags unverified gaps as `[UNDERDETERMINED]`.
2. **Tab 1 — Vault & Stratigraphy (`Modules 0–4`):**
   * Syncs verified primary witnesses (`ANCHOR_`, `VAULT_HUNT_`, `STRATIGRAPHY_`) from `hoshi-engine/canon/`.
   * Extracts original-script lexical tokens (`Greek`, `Coptic`, `Hebrew`, `Latin`) and museum shelfmarks (`BG 8502`, `P.Oxy.`, `P.Ryl.`, `NHC`).
   * Renders the chronological and epistemic stratigraphy timeline (`SVG`).
3. **Tab 2 — UCMS 25-Layer & 15-Lens Matrix (`Constraint Hierarchy Enforced`):**
   * **Tier 1 (Hard Constraints):** Geospatial (`L1`), Climate/Ecology (`L2`), Archaeology (`L3`), Material/Tech (`L4`), Bio-Genetics (`L15`), Bio-Anthropology/Isotopes (`L16`), Energy/Economic Throughput (`L17`), Infrastructure Persistence (`L18`), Environmental Imprint (`L23`), and Failure/Collapse Signatures (`L25`).
   * **Tier 2 (Strong Constraints):** Linguistics (`L5`), Trade/Exchange (`L8`), Governance/Power (`L9`), Demographics/Migration (`L10`), Information Latency (`L19`), Calendar Integrity (`L21`), and Network Topology (`L24`).
   * **Tier 3 (Soft / Symbolic Layers):** Textual/Redaction (`L6`), Myth/Cosmology (`L7`), Ritual/Religious (`L11`), Memory/Erasure (`L12`), Astronomical Sky-Anchors (`L13`), Speculation Sweep Gate (`L14`), Symbolic Compression (`L20`), and Oral Transmission (`L22`).
   * **Core Law:** Lower-tier layers never override higher-tier hard constraints.
4. **Tab 3 — Scenario, `S`-Score & CSI Adjudicator (`Modules 10–12`):**
   * Computes weighted multi-candidate coherence:
     $$S = 0.22G + 0.18L + 0.18A + 0.16T + 0.08M + 0.10P + 0.08C - \text{Penalties}$$
   * **Mandatory Underdetermination Gate:** Automatically flags **`UNDERDETERMINED`** whenever top candidate scenarios fall within a `0.080` margin.
   * Tracks **Predictive Forward Constraints** (*what undiscovered evidence must exist next*) and **Observer / Distortion Audits**.
5. **Tab 4 — `Palimpsest-Lens` (Client-Side HTML5 Canvas Ink Forensics):**
   * Local pixel-level inspection for manuscript scans and archival plates (`Invert Luminance`, `Red Channel Iron-Gall`, `Blue Channel Faded Ink`, `High-Contrast Threshold`, and `Edge/Sobel Relief`) with zero server uploads and 1-click PNG export.
6. **Tab 5 — `Strata-Overlay` & `Witness Collation`:**
   * Dual-image historical map / Sanborn plat comparator (`Opacity Blend` + `Split-Screen Wipe`).
   * Side-by-side parallel witness diff computing lexical agreement `%` and orthographic/redactional variants.

---

## Standalone & Lumen Integration Workflow

* **Standalone Workbench:** Open `https://github.io`, enter a target, click **`Run Auto-Sweep`** (or populate layers manually), save/load local `.json` case files (`Save Case (.json)` / `Load Case`), or print clean PDF dossiers (`Print / Save PDF`).
* **Optional Lumen Bridge:** Click **`Copy Lumen Audit Payload`** to copy a SHA-256 stamped markdown reconstruction packet ready for **`1. Detective`** or **`Stack: Primary Forensics`** in Lumen.

---

## License

Licensed under the **GNU Affero General Public License v3.0 (`AGPL-3.0`)**. See `LICENSE` for details.
