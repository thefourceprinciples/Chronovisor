const CHRONO_STATE = {
  anchors: [],
  filtered: [],
  selected: null,
  activeLenses: new Set(['Stratigraphic Lens', 'Concordance Lens', 'Linguistic Micro-Chronology Lens', 'Distortion Lens', 'Shadow Lens', 'Speculation Sweep Lens']),
  ucmsNotes: {},
  scenarios: [
    { name: 'Scenario A: Early Horizon', G: 0.90, L: 0.88, A: 0.85, T: 0.84, M: 0.80, P: 0.86, C: 0.87, pen: 0.04, notes: 'Fits primary physical & linguistic constraints with minimal redaction lag.' },
    { name: 'Scenario B: Middle Synthesis Horizon', G: 0.88, L: 0.84, A: 0.82, T: 0.86, M: 0.85, P: 0.84, C: 0.83, pen: 0.06, notes: 'Accounts for secondary redactional smoothing across regional corridors.' },
    { name: 'Scenario C: Late Retrojection', G: 0.72, L: 0.60, A: 0.65, T: 0.75, M: 0.78, P: 0.70, C: 0.64, pen: 0.18, notes: 'Penalized for linguistic anachronism and unsupported discontinuity.' }
  ]
};

const LENSES_15 = [
  'Geospatial Lens', 'Paleoclimate Lens', 'Archaeological Lens', 'Material/Technological Lens',
  'Linguistic Micro-Chronology Lens', 'Textual/Redaction Lens', 'Onomastic Lens', 'Ritual/Religious Lens',
  'Trade/Transmission Lens', 'Governance/Legitimacy Lens', 'Demographic/Migration Lens',
  'Mythic-Continuity Lens', 'Distortion Lens', 'Astronomical Verification Lens', 'Speculation Sweep Lens'
];

const UCMS_25_LAYERS = [
  { id: 1,  tier: 'hard',   name: 'L1. Geospatial Frame', q: 'Where could this physically exist?' },
  { id: 2,  tier: 'hard',   name: 'L2. Climate / Ecology', q: 'Could this survive environmental bounds?' },
  { id: 3,  tier: 'hard',   name: 'L3. Archaeology Substrate', q: 'What was materially present & in what sequence?' },
  { id: 4,  tier: 'hard',   name: 'L4. Material / Technological', q: 'What could people actually build, move, or write?' },
  { id: 5,  tier: 'strong', name: 'L5. Linguistic Stratigraphy', q: 'When & where does this language-form belong?' },
  { id: 6,  tier: 'soft',   name: 'L6. Textual / Redaction', q: 'What is original, layered, edited, or suppressed?' },
  { id: 7,  tier: 'soft',   name: 'L7. Myth / Cosmology', q: 'What symbolic memory survived rewriting?' },
  { id: 8,  tier: 'strong', name: 'L8. Trade / Exchange', q: 'How did goods, scripts & ideas travel?' },
  { id: 9,  tier: 'strong', name: 'L9. Governance / Power', q: 'Who had power to build, erase, or rewrite?' },
  { id: 10, tier: 'strong', name: 'L10. Demographic / Migration', q: 'Which populations persisted, moved, or blended?' },
  { id: 11, tier: 'soft',   name: 'L11. Ritual / Religious', q: 'What ritual behavior was structurally normal?' },
  { id: 12, tier: 'soft',   name: 'L12. Memory / Erasure', q: 'What survived vs. what was hidden/overbuilt?' },
  { id: 13, tier: 'soft',   name: 'L13. Astronomical Sky-Anchor', q: 'Do sky claims fit date, place & calendar?' },
  { id: 14, tier: 'soft',   name: 'L14. Speculation Sweep Gate', q: 'Which parts are evidence vs. our own reach?' },
  { id: 15, tier: 'hard',   name: 'L15. Bio-Genetic Continuity', q: 'Do aDNA/haplogroups confirm continuity?' },
  { id: 16, tier: 'hard',   name: 'L16. Bio-Anthropological / Isotopes', q: 'Do diet/mobility isotopes match claims?' },
  { id: 17, tier: 'hard',   name: 'L17. Economic / Energy Throughput', q: 'Could caloric/fuel capacity sustain this?' },
  { id: 18, tier: 'hard',   name: 'L18. Infrastructure Persistence', q: 'What roads, canals & quarries endured?' },
  { id: 19, tier: 'strong', name: 'L19. Information Density / Latency', q: 'Could copying/literacy propagate at claimed speed?' },
  { id: 20, tier: 'soft',   name: 'L20. Cognitive / Symbolic Compression', q: 'Organic motif density vs. artificial construct?' },
  { id: 21, tier: 'strong', name: 'L21. Temporal Drift / Calendar Integrity', q: 'Do intercalation & regional calendars align?' },
  { id: 22, tier: 'soft',   name: 'L22. Acoustic / Oral Transmission', q: 'Could chant/poetic constraints preserve fidelity?' },
  { id: 23, tier: 'hard',   name: 'L23. Environmental Imprint (Cores)', q: 'Do pollen, sediment & charcoal cores record it?' },
  { id: 24, tier: 'strong', name: 'L24. Network Topology (Graph)', q: 'Does hub centrality & redundancy behave naturally?' },
  { id: 25, tier: 'hard',   name: 'L25. Failure / Collapse Signature', q: 'How did the system break down physically?' }
];

function toggleChronoMode() {
  const isExplorer = document.body.classList.toggle('explorer-mode');
  const btn = document.getElementById('mode_toggle_btn');
  if (btn) btn.textContent = isExplorer ? 'Mode: Explorer (Open Full Workbench)' : 'Mode: Full Workbench (Back to Explorer)';
}

function switchChronoTab(tabId, el) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
  if (el) el.classList.add('active');
  document.getElementById('tab-' + tabId)?.classList.add('active');
}

async function computeDigest(text) {
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(text || '')));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  } catch (_) {
    return 'local-hash';
  }
}

async function syncHoshiVault(forceRefresh = false) {
  const statusEl = document.getElementById('vault_status');
  statusEl.value = 'Syncing hoshi-engine/canon...';
  const apiUrl = ['https', '://', 'api', '.', 'github', '.', 'com/repos/thefourceprinciples/hoshi-engine/contents/canon'].join('');
  const items = [];
  try {
    const res = await fetch(apiUrl);
    if (res.ok) {
      const files = (await res.json()).filter(f => f.name && f.name.endsWith('.md') && !/^(CIVIC_|ANCHOR_ARTIFICIAL_|ANCHOR_BROWNFIELD_)/.test(f.name));
      for (const f of files.slice(0, 40)) {
        try {
          const r = await fetch(f.download_url);
          if (!r.ok) continue;
          const text = await r.text();
          const sha = await computeDigest(text);
          const type = f.name.startsWith('VAULT_HUNT_') ? 'VAULT HUNT' : f.name.startsWith('STRATIGRAPHY_') ? 'STRATIGRAPHY' : 'PRIMARY ANCHOR';
          const tier = /UNDERDETERMINED|MISSING WITNESS|TIER Q/i.test(text) && !/TIER A/i.test(text) ? 'Q' : /PATRISTIC|SECONDARY|TIER B/i.test(text) && !/TIER A/i.test(text) ? 'B' : 'A';
          const title = f.name.replace(/^(ANCHOR_|VAULT_HUNT_|STRATIGRAPHY_)|\.md$/g, '').replace(/_/g, ' ');
          items.push({ file: f.name, type, tier, title, text, sha });
        } catch (_) {}
      }
    }
  } catch (_) {}

  if (!items.length) {
    items.push({
      file: 'ANCHOR_BASELINE.md', type: 'PRIMARY ANCHOR', tier: 'A',
      title: 'Chronovisor Living Coherence Atlas Ready',
      text: 'Trigger Hoshi Sleep Cycle in hoshi-engine to populate ANCHOR_, VAULT_HUNT_, and STRATIGRAPHY_ dossiers.',
      sha: await computeDigest('baseline')
    });
  }
  CHRONO_STATE.anchors = items;
  statusEl.value = `LIVE: ${items.length} Vault Anchors`;
  filterWitnesses();
}
function filterWitnesses() {
  const q = (document.getElementById('search_input')?.value || '').trim().toLowerCase();
  CHRONO_STATE.filtered = CHRONO_STATE.anchors.filter(a => !q || (a.title + ' ' + a.file + ' ' + a.text).toLowerCase().includes(q));
  if (!CHRONO_STATE.selected || !CHRONO_STATE.filtered.includes(CHRONO_STATE.selected)) {
    CHRONO_STATE.selected = CHRONO_STATE.filtered.at(0) || null;
  }
  renderAnchorsTable();
  renderWitnessInspector();
  renderTimelineSvg();
}

function renderAnchorsTable() {
  const tbody = document.getElementById('anchors_tbody');
  document.getElementById('anchor_count').textContent = `${CHRONO_STATE.filtered.length} Anchors`;
  tbody.innerHTML = CHRONO_STATE.filtered.map((a, idx) => `
    <tr class="${CHRONO_STATE.selected === a ? 'selected' : ''}" onclick="selectAnchor(${idx})">
      <td><span class="tier-badge tier-${a.tier}">TIER ${a.tier}</span></td>
      <td>${a.type}</td><td><strong>${a.title}</strong></td><td><code>${a.sha.slice(0, 10)}</code></td>
    </tr>
  `).join('');
}

window.selectAnchor = function(idx) {
  CHRONO_STATE.selected = CHRONO_STATE.filtered.at(idx);
  renderAnchorsTable();
  renderWitnessInspector();
};

function extractForensicTokens(text) {
  const scripts = text.match(/[\u0370-\u03FF\u1F00-\u1FFF\u2C80-\u2CFF\u0590-\u05FF]{3,}/g) || [];
  const shelfmarks = text.match(/\b(BG\s*8502(?:,\d)?|P\.Oxy\.?\s*\d+|P\.Ryl\.?\s*\d+|NHC\s*[IVX]+(?:,\d)?|Papyrus\s+\d+)\b/gi) || [];
  return [...new Set([...shelfmarks, ...scripts])].slice(0, 18);
}

function renderWitnessInspector() {
  const item = CHRONO_STATE.selected;
  if (!item) return;
  document.getElementById('selected_tier_tag').textContent = `TIER ${item.tier} // ${item.type}`;
  const tokens = extractForensicTokens(item.text);
  document.getElementById('token_strip').innerHTML = tokens.length
    ? tokens.map(t => `<span class="pill on">${t}</span>`).join('')
    : '<span class="pill">No non-Latin tokens detected in excerpt</span>';
  document.getElementById('witness_reader').textContent = item.text;
}

function renderTimelineSvg() {
  const nodes = [
    { x: 110, band: 'Tier 1 Hard Bounds', label: 'Geospatial & Material', sub: 'L1–4, 15–18, 23, 25', color: '#34d399' },
    { x: 340, band: 'Tier 2 Strong Bounds', label: 'Linguistic & Network', sub: 'L5, 8–10, 19, 21, 24', color: '#38bdf8' },
    { x: 570, band: 'Tier 3 Soft Overlay', label: 'Textual & Mythic Memory', sub: 'L6–7, 11–13, 20, 22', color: '#f59e0b' },
    { x: 790, band: 'Module 12 Gate', label: 'Speculation & Lacunae', sub: 'L14 // UNDERDETERMINED', color: '#fb7185' }
  ];
  document.getElementById('stratigraphy_svg').innerHTML = `
    <line x1="70" y1="66" x2="830" y2="66" stroke="rgba(245,158,11,0.45)" stroke-width="2" stroke-dasharray="5"/>
    ${nodes.map(n => `
      <circle cx="${n.x}" cy="66" r="7" fill="${n.color}"/>
      <text x="${n.x}" y="32" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="10">${n.band}</text>
      <text x="${n.x}" y="94" text-anchor="middle" fill="${n.color}" font-family="monospace" font-size="11" font-weight="bold">${n.label}</text>
      <text x="${n.x}" y="112" text-anchor="middle" fill="#e6f2ec" font-family="monospace" font-size="9">${n.sub}</text>
    `).join('')}
  `;
}

function renderLensesAndUcms(tierFilter = 'ALL') {
  const lensRoot = document.getElementById('lens_pills');
  document.getElementById('lens_count').textContent = `${CHRONO_STATE.activeLenses.size} Active`;
  lensRoot.innerHTML = LENSES_15.map(l => `
    <span class="pill ${CHRONO_STATE.activeLenses.has(l) ? 'on' : ''}" onclick="toggleLens('${l}')">${l}</span>
  `).join('');

  const root = document.getElementById('ucms_layers_root');
  const list = tierFilter === 'ALL' ? UCMS_25_LAYERS : UCMS_25_LAYERS.filter(x => x.tier === tierFilter);
  root.innerHTML = list.map(layer => `
    <div class="ucms-row ${layer.tier}">
      <div>
        <strong style="font-family:var(--mono); font-size:0.75rem;">${layer.name}</strong>
        <div style="font-size:0.68rem; color:#94a3b8;">${layer.q}</div>
      </div>
      <input type="text" placeholder="Enter constraint evidence or [UNDERDETERMINED]..." value="${(CHRONO_STATE.ucmsNotes[layer.id] || '').replace(/"/g, '&quot;')}" oninput="CHRONO_STATE.ucmsNotes[${layer.id}] = this.value" />
    </div>
  `).join('');
}

window.toggleLens = function(name) {
  if (CHRONO_STATE.activeLenses.has(name)) CHRONO_STATE.activeLenses.delete(name);
  else CHRONO_STATE.activeLenses.add(name);
  renderLensesAndUcms();
};

window.filterUcmsTier = function(t) { renderLensesAndUcms(t); };

function computeScenarioScore(sc) {
  const raw = 0.22 * sc.G + 0.18 * sc.L + 0.18 * sc.A + 0.16 * sc.T + 0.08 * sc.M + 0.10 * sc.P + 0.08 * sc.C - sc.pen;
  return Math.max(0, Math.min(1, raw));
}

function renderAdjudicator() {
  const scored = CHRONO_STATE.scenarios.map((sc, idx) => ({ ...sc, idx, S: computeScenarioScore(sc) }));
  const sorted = [...scored].sort((a, b) => b.S - a.S);
  const margin = sorted.length > 1 ? sorted.at(0).S - sorted.at(1).S : 1;
  const verdictEl = document.getElementById('adjudication_verdict');
  verdictEl.textContent = margin < 0.08
    ? `UNDERDETERMINED GATE TRIGGERED (Margin ${margin.toFixed(3)} < 0.080)`
    : `LEADING FIT: ${sorted.at(0).name.toUpperCase()} (S = ${sorted.at(0).S.toFixed(3)})`;

  document.getElementById('scenarios_grid').innerHTML = scored.map(sc => `
    <div class="card" style="background:rgba(0,0,0,0.3);">
      <h2><span>${sc.name}</span><span>S = ${sc.S.toFixed(3)}</span></h2>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; font-family:var(--mono); font-size:0.72rem;">
        <label>G (Geo): <input type="number" step="0.02" min="0" max="1" value="${sc.G}" onchange="updateSc(${sc.idx},'G',this.value)" style="width:62px"/></label>
        <label>L (Ling): <input type="number" step="0.02" min="0" max="1" value="${sc.L}" onchange="updateSc(${sc.idx},'L',this.value)" style="width:62px"/></label>
        <label>A (Arch): <input type="number" step="0.02" min="0" max="1" value="${sc.A}" onchange="updateSc(${sc.idx},'A',this.value)" style="width:62px"/></label>
        <label>T (Text): <input type="number" step="0.02" min="0" max="1" value="${sc.T}" onchange="updateSc(${sc.idx},'T',this.value)" style="width:62px"/></label>
        <label>C (Conc): <input type="number" step="0.02" min="0" max="1" value="${sc.C}" onchange="updateSc(${sc.idx},'C',this.value)" style="width:62px"/></label>
        <label>Penalties: <input type="number" step="0.02" min="0" max="1" value="${sc.pen}" onchange="updateSc(${sc.idx},'pen',this.value)" style="width:62px"/></label>
      </div>
      <textarea rows="2" onchange="CHRONO_STATE.scenarios[${sc.idx}].notes=this.value">${sc.notes}</textarea>
    </div>
  `).join('');
}

window.updateSc = function(idx, key, val) {
  CHRONO_STATE.scenarios[idx][key] = Math.max(0, Math.min(1, parseFloat(val) || 0));
  renderAdjudicator();
};
window.runChronoAutoSweep = async function() {
  const btn = document.getElementById('autosweep_btn');
  const statusEl = document.getElementById('vault_status');
  const target = (document.getElementById('target_lock')?.value || '').trim();
  const sweep = document.getElementById('sweep_level')?.value || 'Level 3 — Multi-Track Parallel Sweep';
  if (!target) return;

  if (btn) btn.textContent = 'Sweeping...';
  statusEl.value = `Auto-sweeping "${target.slice(0, 26)}"...`;

  let wikiBaseline = '';
  let wikiTitle = target;
  try {
    const q = encodeURIComponent(target.split('(').at(0).trim());
    const sRes = await fetch(`https://wikipedia.org{q}&format=json&origin=*`);
    if (sRes.ok) {
      const sData = await sRes.json();
      const topTitle = sData?.query?.search?.at(0)?.title;
      if (topTitle) {
        wikiTitle = topTitle;
        const sumRes = await fetch(`https://wikipedia.org{encodeURIComponent(topTitle)}`);
        if (sumRes.ok) {
          const sum = await sumRes.json();
          wikiBaseline = sum.extract || '';
        }
      }
    }
  } catch (_) {}

  let openAlexCites = [];
  try {
    const oaRes = await fetch(`https://openalex.org{encodeURIComponent(target)}&per-page=3`);
    if (oaRes.ok) {
      const oaData = await oaRes.json();
      openAlexCites = (oaData.results || []).map(w => `${w.title} (${w.publication_year || 'n.d.'})`);
    }
  } catch (_) {}

  const sysPrompt = `You are Chronovisor v2.2. Return ONLY valid raw JSON (no markdown) with keys:
"envelope": "Date band | Geographic region & coordinates",
"lenses": ["exact names from LENSES_15"],
"ucms": { "1": "...", "2": "...", "3": "...", "4": "...", "5": "...", "6": "...", "7": "...", "8": "...", "9": "...", "10": "...", "11": "...", "12": "...", "13": "...", "14": "...", "15": "...", "16": "...", "17": "...", "18": "...", "19": "...", "20": "...", "21": "...", "22": "...", "23": "...", "24": "...", "25": "..." },
"scenarios": [
  { "name": "Scenario A: Primary Constraint Fit", "G": 0.88, "L": 0.85, "A": 0.86, "T": 0.82, "M": 0.78, "P": 0.84, "C": 0.86, "pen": 0.04, "notes": "1-sentence rationale" },
  { "name": "Scenario B: Alternative Synthesis", "G": 0.84, "L": 0.80, "A": 0.82, "T": 0.84, "M": 0.82, "P": 0.80, "C": 0.81, "pen": 0.06, "notes": "1-sentence rationale" },
  { "name": "Scenario C: Late / Sensationalist Overlay", "G": 0.65, "L": 0.55, "A": 0.60, "T": 0.68, "M": 0.75, "P": 0.62, "C": 0.58, "pen": 0.20, "notes": "1-sentence rationale" }
],
"predictiveNext": "What undiscovered physical or textual evidence would resolve remaining uncertainty",
"observerAudit": "Who shaped the modern or ancient narrative and with what incentives"
Populate ALL 25 UCMS keys ("1" through "25"); mark unattested details [UNDERDETERMINED].`;

  const userPrompt = `TARGET: ${target}\nPROTOCOL: ${sweep}\nBASELINE (${wikiTitle}): ${wikiBaseline}\nSCHOLARSHIP: ${openAlexCites.join('; ')}`;
  let parsed = null;

  try {
    const apiKey = (localStorage.getItem('LUMEN_GEMINI_KEY') || '').replace(/['"\s]/g, '');
    let rawReply = '';

    if (apiKey.startsWith('gsk_')) {
      const r = await fetch('https://groq.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + apiKey },
        body: JSON.stringify({ model: 'llama-3.3-70b-versatile', temperature: 0.2, messages: [{ role: 'system', content: sysPrompt }, { role: 'user', content: userPrompt }] })
      });
      const d = await r.json();
      rawReply = d?.choices?.at(0)?.message?.content || '';
    } else {
      const compactQ = encodeURIComponent(`${sysPrompt}\n\n${userPrompt}`.slice(0, 1800));
      const r = await fetch(`https://pollinations.ai{compactQ}?model=openai&seed=42`);
      if (r.ok) rawReply = await r.text();
    }

    const jsonMatch = rawReply.match(/\{[\s\S]*\}/);
    if (jsonMatch) parsed = JSON.parse(jsonMatch.at(0));
  } catch (_) {}

  if (!parsed) {
    const sentences = (wikiBaseline || `${target} historical & archaeological reconnaissance sweep.`).split(/(?<=[.!?])\s+/);
    const s1 = sentences.at(0) || target;
    const s2 = sentences.at(1) || '[UNDERDETERMINED — REQUIRES PRIMARY EXCAVATION / CORPUS]';
    const s3 = sentences.at(2) || '[UNDERDETERMINED — TIER Q]';
    const ucmsMap = {};
    for (const layer of UCMS_25_LAYERS) {
      if (layer.id === 1 || layer.id === 3) ucmsMap[layer.id] = s1;
      else if (layer.id === 2 || layer.id === 4) ucmsMap[layer.id] = s2;
      else if (layer.id === 12 || layer.id === 14) ucmsMap[layer.id] = `Distortion/Speculation Gate active on "${target}": ${s3}`;
      else if (layer.id === 6 && openAlexCites.length) ucmsMap[layer.id] = `Peer-reviewed literature: ${openAlexCites.join(' | ')}`;
      else ucmsMap[layer.id] = `[UNDERDETERMINED — AWAITING TIER-A WITNESS FOR ${layer.name.toUpperCase()}]`;
    }
    parsed = {
      envelope: `${wikiTitle} | Verified Baseline Envelope`,
      lenses: ['Geospatial Lens', 'Archaeological Lens', 'Material/Technological Lens', 'Distortion Lens', 'Speculation Sweep Lens'],
      ucms: ucmsMap,
      scenarios: [
        { name: 'Scenario A: Material & Stratigraphic Fit', G: 0.88, L: 0.82, A: 0.87, T: 0.80, M: 0.76, P: 0.83, C: 0.85, pen: 0.04, notes: s1.slice(0, 140) },
        { name: 'Scenario B: Regional Cultural Diffusion', G: 0.84, L: 0.79, A: 0.83, T: 0.81, M: 0.80, P: 0.79, C: 0.81, pen: 0.06, notes: s2.slice(0, 140) },
        { name: 'Scenario C: Modern / Sensationalist Projection', G: 0.62, L: 0.50, A: 0.55, T: 0.64, M: 0.78, P: 0.58, C: 0.54, pen: 0.22, notes: 'Penalized for anachronistic framing unsupported by Tier-1 hard constraints.' }
      ],
      predictiveNext: openAlexCites.length ? `Cross-examine primary datasets cited in: ${openAlexCites.at(0)}` : `Stratigraphic excavation report & radiometric/isotopic dataset for ${wikiTitle}.`,
      observerAudit: `Baseline synthesized from Wikipedia (${wikiTitle}) & OpenAlex (${openAlexCites.length} scholarly works); modern sensationalist labels quarantined.`
    };
  }

  if (parsed.envelope) document.getElementById('env_lock').value = parsed.envelope;
  if (Array.isArray(parsed.lenses)) CHRONO_STATE.activeLenses = new Set(parsed.lenses.filter(l => LENSES_15.includes(l)));
  if (parsed.ucms && typeof parsed.ucms === 'object') {
    CHRONO_STATE.ucmsNotes = {};
    for (const [k, v] of Object.entries(parsed.ucms)) CHRONO_STATE.ucmsNotes[Number(k)] = String(v);
  }
  if (Array.isArray(parsed.scenarios) && parsed.scenarios.length) CHRONO_STATE.scenarios = parsed.scenarios;
  if (parsed.predictiveNext) document.getElementById('predictive_next').value = parsed.predictiveNext;
  if (parsed.observerAudit) document.getElementById('observer_audit').value = parsed.observerAudit;

  renderLensesAndUcms('ALL');
  renderAdjudicator();
  statusEl.value = `AUTO-SWEPT: ${Object.keys(CHRONO_STATE.ucmsNotes).length}/25 UCMS Layers Populated`;
  if (btn) btn.textContent = 'Run Auto-Sweep';
};

window.runExplorerSearch = async function() {
  const heroVal = (document.getElementById('hero_target')?.value || '').trim();
  if (!heroVal) return;
  document.getElementById('target_lock').value = heroVal;
  const hStatus = document.getElementById('hero_status');
  const hBtn = document.getElementById('hero_btn');
  hBtn.textContent = 'Investigating...';
  hStatus.textContent = `Checking hard evidence constraints for "${heroVal}"...`;

  await window.runChronoAutoSweep();

  const scored = [...CHRONO_STATE.scenarios].map(s => ({ ...s, S: computeScenarioScore(s) })).sort((a, b) => b.S - a.S);
  const top = scored.at(0);
  document.getElementById('brief_fit').innerHTML = `<strong>${document.getElementById('env_lock').value}</strong><br/><br/>${top ? `${top.name} (Confidence Score: ${top.S.toFixed(2)}): ${top.notes}` : ''}`;
  document.getElementById('brief_hard').textContent = [CHRONO_STATE.ucmsNotes[1], CHRONO_STATE.ucmsNotes[2], CHRONO_STATE.ucmsNotes[3], CHRONO_STATE.ucmsNotes[4]].filter(Boolean).join(' • ') || 'Awaiting Tier-1 physical records.';
  document.getElementById('brief_gaps').textContent = [CHRONO_STATE.ucmsNotes[12], CHRONO_STATE.ucmsNotes[14], document.getElementById('observer_audit').value].filter(Boolean).join(' • ') || 'No distortion flags triggered.';
  document.getElementById('brief_next').textContent = document.getElementById('predictive_next').value || 'Cross-check primary archaeological & textual archives.';

  hStatus.textContent = `Complete — Click "Mode: Explorer (Open Full Workbench)" above to inspect all 25 UCMS layers & lenses.`;
  hBtn.textContent = 'Investigate';
};
window.exportCaseJson = function() {
  const caseData = {
    version: 'Chronovisor-v2.2',
    savedAt: new Date().toISOString(),
    target: document.getElementById('target_lock')?.value || '',
    envelope: document.getElementById('env_lock')?.value || '',
    sweepLevel: document.getElementById('sweep_level')?.value || '',
    activeLenses: [...CHRONO_STATE.activeLenses],
    ucmsNotes: CHRONO_STATE.ucmsNotes,
    scenarios: CHRONO_STATE.scenarios,
    predictiveNext: document.getElementById('predictive_next')?.value || '',
    observerAudit: document.getElementById('observer_audit')?.value || ''
  };
  const blob = new Blob([JSON.stringify(caseData, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `Chronovisor_Case_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
};

window.importCaseJson = function(ev) {
  const file = ev.target.files?.at(0);
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const data = JSON.parse(String(e.target.result || '{}'));
      if (data.target) { document.getElementById('target_lock').value = data.target; document.getElementById('hero_target').value = data.target; }
      if (data.envelope) document.getElementById('env_lock').value = data.envelope;
      if (data.sweepLevel) document.getElementById('sweep_level').value = data.sweepLevel;
      if (Array.isArray(data.activeLenses)) CHRONO_STATE.activeLenses = new Set(data.activeLenses);
      if (data.ucmsNotes) CHRONO_STATE.ucmsNotes = data.ucmsNotes;
      if (Array.isArray(data.scenarios)) CHRONO_STATE.scenarios = data.scenarios;
      if (data.predictiveNext) document.getElementById('predictive_next').value = data.predictiveNext;
      if (data.observerAudit) document.getElementById('observer_audit').value = data.observerAudit;
      renderLensesAndUcms('ALL');
      renderAdjudicator();
      document.getElementById('vault_status').value = `LOADED LOCAL CASE: ${file.name}`;
    } catch (_) {}
  };
  reader.readAsText(file);
};

async function copyChronovisorPayload() {
  const btn = document.getElementById('payload_btn');
  const item = CHRONO_STATE.selected;
  const target = document.getElementById('target_lock')?.value || 'Target';
  const env = document.getElementById('env_lock')?.value || 'Envelope';
  const sweep = document.getElementById('sweep_level')?.value || 'Level 3 — Multi-Track Parallel Sweep';
  const pred = document.getElementById('predictive_next')?.value || '';
  const obs = document.getElementById('observer_audit')?.value || '';
  const scored = CHRONO_STATE.scenarios.map(s => ({ ...s, S: computeScenarioScore(s) })).sort((a, b) => b.S - a.S);
  const margin = scored.length > 1 ? scored.at(0).S - scored.at(1).S : 1;
  const ucmsFilled = UCMS_25_LAYERS.filter(l => (CHRONO_STATE.ucmsNotes[l.id] || '').trim()).map(l => `- **${l.name} [${l.tier.toUpperCase()}]:** ${CHRONO_STATE.ucmsNotes[l.id]}`);

  const raw = [
    `# CHRONOVISOR v2.2 CANONICAL RECONSTRUCTION PAYLOAD`,
    `- **A. Target:** ${target}`,
    `- **B. Temporal & Geospatial Envelope / Node(t):** ${env}`,
    `- **Sweep Protocol:** ${sweep}`,
    `- **C. Active 15-Lens Stack:** ${[...CHRONO_STATE.activeLenses].join(', ')}`,
    `- **D. Primary Vault Witness:** ${item ? `${item.title} (\`${item.file}\` | TIER ${item.tier} | SHA256: \`${item.sha.slice(0, 16)}...\`)` : 'None selected'}`,
    `- **E. Candidate Scenarios & Coherence Score (S):**\n${scored.map(s => `  - ${s.name}: **S = ${s.S.toFixed(3)}** (${s.notes})`).join('\n')}`,
    `- **F/G. Adjudication Verdict:** ${margin < 0.08 ? `UNDERDETERMINED (Margin ${margin.toFixed(3)} < 0.080)` : `Leading Fit: ${scored.at(0).name} (S = ${scored.at(0).S.toFixed(3)})`}`,
    obs ? `- **H. Observer & Distortion Audit:** ${obs}` : '',
    pred ? `- **J. Next Discovery Needed (Predictive Constraint):** ${pred}` : '',
    ucmsFilled.length ? `\n## POPULATED UCMS CONSTRAINT LAYERS\n${ucmsFilled.join('\n')}` : '',
    item ? `\n## VERIFIED WITNESS EXCERPT\n${item.text.slice(0, 2200)}` : ''
  ].filter(Boolean).join('\n');

  const sha = await computeDigest(raw);
  const payload = `${raw}\n\n---\n**SHA-256 Provenance Digest:** \`${sha}\`\n*Ready for Lumen 1. Detective (Anti-Pareidolia Audit) or Stack: Primary Forensics.*`;
  await navigator.clipboard.writeText(payload);
  btn.textContent = 'Copied SHA-256 Payload!';
  setTimeout(() => { btn.textContent = 'Copy Lumen Audit Payload'; }, 2200);
}

window.addEventListener('DOMContentLoaded', () => {
  renderLensesAndUcms('ALL');
  renderAdjudicator();
  syncHoshiVault(false);
});
