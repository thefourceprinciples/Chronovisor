# Chronovisor v3.0 — Iterative UCMS Reconstruction & Living Coherence Atlas

**Client-Side Historical, Textual & Archaeological Reconstruction Workbench**

> *"Best reconstruction = max coherence subject to hard evidence constraints."*

`Chronovisor` is a zero-backend, client-side research workbench built around a two-mode interface: a streamlined **Explorer Mode** for iterative `001 → 002 → 003` reconstructions and a **Full Academic Workbench** housing a 25-Layer UCMS state space, 15 analytical lenses, coherence scoring, and browser-based image/text forensics.

---

## Key Features

### 1. Two-Mode Interface (`Explorer Mode` ↔ `Full Workbench`)
* **Explorer Mode (Default Landing View):**
  * **Iterative Sweep Chaining (`Investigate (001)` → `Next Sweep (002)`):** Strips away modern overlays, recovers the earliest textual or material floor, extracts functional nodes (`NODE A–E`), evaluates competing hypotheses (`H1–H5`), and locks a persistent **`CHRONOVISOR STATE`** ledger (`Hard anchor`, `Confirmed`, `Unresolved`, `Rejected for now — Do Not Upgrade`) that carries forward across sweeps.
  * **4-Card Summary Brief & Full Dossier Reader:** Separates the primary floor/chain, physical/environmental substrate, quarantined overlays (`Do Not Upgrade`), and surgical next-sweep sub-branches (`002.1` / `002.2`).
* **Full Workbench (`5 Tabs`):**
  1. **Vault & Stratigraphy:** Syncs primary historical anchors from `hoshi-engine/canon/`, extracts original-script tokens (`Greek`, `Coptic`, `Hebrew`) and papyrus shelfmarks (`BG 8502`, `P.Oxy.`, `P.Ryl.`, `NHC`), and renders an interactive SVG stratigraphy timeline.
  2. **UCMS 25-Layer & 15-Lens Matrix:** Organizes world-model constraints across **Tier 1 (Hard Constraints)**, **Tier 2 (Strong Constraints)**, and **Tier 3 (Soft / Symbolic Layers)** alongside 15 toggleable analytical lenses.
  3. **Scenario, `S`-Score & CSI Adjudicator:** Computes weighted multi-candidate coherence:
     $$S = 0.22G + 0.18L + 0.18A + 0.16T + 0.08M + 0.10P + 0.08C - \text{Penalties}$$
     and automatically triggers an **`UNDERDETERMINED`** flag whenever top scenarios fall within a `0.080` margin.
  4. **`Palimpsest-Lens` (Canvas Ink Forensics):** Local HTML5 Canvas pixel filters (`Invert Luminance`, `Red Channel Iron-Gall`, `Blue Channel Faded Ink`, `High-Contrast Threshold`, `Edge/Sobel Relief`) with zero server uploads and PNG export.
  5. **`Strata-Overlay` & `Witness Collation`:** Dual-image historical map/plat comparator (`Opacity Blend` + `Split-Screen Wipe`) and parallel witness lexical overlap/variant diffing.

### 2. Local Persistence & Optional Lumen Bridge
* **Local Case Files:** Save and reload full multi-sweep workspaces as local `.json` files (`Save Case (.json)` / `Load Case`) or export clean PDFs (`Print / Save PDF`).
* **Optional API Key (`Set API Key`):** Supports local browser-stored Groq API keys (`localStorage`) for deep multi-section synthesis, with automatic Wikipedia + OpenAlex primary baseline fallback when offline or keyless.
* **Lumen Payload Export (`Copy Lumen Audit Payload`):** Generates a SHA-256 stamped markdown reconstruction packet for cross-checking in **Lumen Observatory (`1. Detective`)**.

---

## License

Licensed under the **GNU Affero General Public License v3.0 (`AGPL-3.0`)**. See `LICENSE` for details.
