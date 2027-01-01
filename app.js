const CHRONO_STATE = {
  iteration: 1,
  baseTarget: '',
  chronovisorStateLedger: '',
  lastParsed: null,
  anchors: [],
  filtered: [],
  selected: null,
  activeLenses: new Set(['Geospatial Lens', 'Archaeological Lens', 'Material/Technological Lens', 'Linguistic Micro-Chronology Lens', 'Distortion Lens', 'Speculation Sweep Lens']),
  ucmsNotes: {},
  scenarios: [
    { name: 'Scenario A: Textual / Material Floor Fit', G: 0.90, L: 0.88, A: 0.87, T: 0.85, M: 0.80, P: 0.86, C: 0.88, pen: 0.04, notes: 'Anchored strictly to earliest recoverable physical & textual witnesses.' },
    { name: 'Scenario B: Regional Ecological / Cultural Diffusion', G: 0.85, L: 0.82, A: 0.83, T: 0.84, M: 0.82, P: 0.80, C: 0.82, pen: 0.06, notes: 'Accounts for wider regional motif parallels without premature conflation.' },
    { name: 'Scenario C: Modern / Sensationalist Overlay', G: 0.62, L: 0.52, A: 0.58, T: 0.65, M: 0.76, P: 0.60, C: 0.55, pen: 0.22, notes: 'Penalized for anachronistic back-projection stripped in Step 1.' }
  ]
};

const LENSES_16 = [
  'Geospatial Lens', 'Paleoclimate Lens', 'Archaeological Lens', 'Material/Technological Lens',
  'Linguistic Micro-Chronology Lens', 'Textual/Redaction Lens', 'Onomastic Lens', 'Ritual/Religious Lens',
  'Trade/Transmission Lens', 'Governance/Legitimacy Lens', 'Demographic/Migration Lens',
  'Mythic-Continuity Lens', 'Distortion Lens', 'Astronomical Verification Lens', 'Speculation Sweep Lens',
  'Anticipatory Infrastructure Cycle Lens'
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

window.setChronoApiKey = function() {
  const current = localStorage.getItem('LUMEN_GEMINI_KEY') || '';
  const entered = prompt('Paste your Groq API Key (gsk_...) for full 3,000-word Chronovisor sweeps:', current);
  if (entered !== null) {
    const clean = entered.replace(/['"\s]/g, '');
    if (clean) localStorage.setItem('LUMEN_GEMINI_KEY', clean);
    else localStorage.removeItem('LUMEN_GEMINI_KEY');
    updateKeyBadge();
  }
};

function updateKeyBadge() {
  const btn = document.getElementById('apikey_btn');
  const k = (localStorage.getItem('LUMEN_GEMINI_KEY') || '').trim();
  if (btn) btn.textContent = k.startsWith('gsk_') ? 'API Key: Groq Active' : 'Set API Key';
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
  } catch (_) { return 'local-hash'; }
}

async function syncHoshiVault() {
  const statusEl = document.getElementById('vault_status');
  statusEl.value = 'Syncing historical canon...';
  const apiUrl = 'https://' + ['api', 'github', 'com'].join('.') + '/repos/thefourceprinciples/hoshi-engine/contents/canon';
  const items = [];
  try {
    const res = await fetch(apiUrl);
    if (res.ok) {
      const files = (await res.json()).filter(f => f.name && f.name.endsWith('.md') && !/^(CIVIC_|ANCHOR_ARTIFICIAL_|ANCHOR_BROWNFIELD_|VAULT_HUNT_ARTIFICIAL_|VAULT_HUNT_BROWNFIELD_|STRATIGRAPHY_ARTIFICIAL_|STRATIGRAPHY_BROWNFIELD_)/.test(f.name));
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
  CHRONO_STATE.anchors = items;
  statusEl.value = items.length ? 'LIVE: ' + items.length + ' Historical Anchors' : 'READY';
  filterWitnesses();
}

function filterWitnesses() {
  const q = (document.getElementById('search_input')?.value || '').trim().toLowerCase();
  CHRONO_STATE.filtered = CHRONO_STATE.anchors.filter(a => !q || (a.title + ' ' + a.file + ' ' + a.text).toLowerCase().includes(q));
  renderAnchorsTable();
  renderWitnessInspector();
  renderTimelineSvg();
}

function renderAnchorsTable() {
  const tbody = document.getElementById('anchors_tbody');
  document.getElementById('anchor_count').textContent = CHRONO_STATE.filtered.length + ' Anchors';
  if (!CHRONO_STATE.filtered.length) {
    tbody.innerHTML = '<tr><td colspan="4">No historical anchors loaded yet.</td></tr>';
    return;
  }
  tbody.innerHTML = CHRONO_STATE.filtered.map((a, idx) =>
    '<tr class="' + (CHRONO_STATE.selected === a ? 'selected' : '') + '" onclick="selectAnchor(' + idx + ')">' +
      '<td><span class="tier-badge tier-' + a.tier + '">TIER ' + a.tier + '</span></td>' +
      '<td>' + a.type + '</td><td><strong>' + a.title + '</strong></td><td><code>' + a.sha.slice(0, 10) + '</code></td>' +
    '</tr>'
  ).join('');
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
  document.getElementById('selected_tier_tag').textContent = 'TIER ' + item.tier + ' // ' + item.type;
  const tokens = extractForensicTokens(item.text);
  document.getElementById('token_strip').innerHTML = tokens.length
    ? tokens.map(t => '<span class="pill on">' + t + '</span>').join('')
    : '<span class="pill">No Greek/Coptic/Hebrew tokens detected in excerpt</span>';
  document.getElementById('witness_reader').textContent = item.text;
}
function renderTimelineSvg() {
  const nodes = [
    { x: 110, band: 'Tier 1 Hard Bounds', label: 'Geospatial & Material', sub: 'L1–4, 15–18, 23, 25', color: '#34d399' },
    { x: 340, band: 'Tier 2 Strong Bounds', label: 'Linguistic & Network', sub: 'L5, 8–10, 19, 21, 24', color: '#38bdf8' },
    { x: 570, band: 'Tier 3 Soft Overlay', label: 'Textual & Mythic Memory', sub: 'L6–7, 11–13, 20, 22', color: '#f59e0b' },
    { x: 790, band: 'Module 12 Gate', label: 'Speculation & Lacunae', sub: 'L14 // DO NOT UPGRADE', color: '#fb7185' }
  ];
  document.getElementById('stratigraphy_svg').innerHTML =
    '<line x1="70" y1="66" x2="830" y2="66" stroke="rgba(245,158,11,0.45)" stroke-width="2" stroke-dasharray="5"/>' +
    nodes.map(n =>
      '<circle cx="' + n.x + '" cy="66" r="7" fill="' + n.color + '"/>' +
      '<text x="' + n.x + '" y="32" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="10">' + n.band + '</text>' +
      '<text x="' + n.x + '" y="94" text-anchor="middle" fill="' + n.color + '" font-family="monospace" font-size="11" font-weight="bold">' + n.label + '</text>' +
      '<text x="' + n.x + '" y="112" text-anchor="middle" fill="#e6f2ec" font-family="monospace" font-size="9">' + n.sub + '</text>'
    ).join('');
}

function renderLensesAndUcms(tierFilter = 'ALL') {
  const lensRoot = document.getElementById('lens_pills');
  document.getElementById('lens_count').textContent = CHRONO_STATE.activeLenses.size + ' Active';
  lensRoot.innerHTML = LENSES_16.map(l =>
    '<span class="pill ' + (CHRONO_STATE.activeLenses.has(l) ? 'on' : '') + '" onclick="toggleLens(\'' + l + '\')">' + l + '</span>'
  ).join('');

  const root = document.getElementById('ucms_layers_root');
  const list = tierFilter === 'ALL' ? UCMS_25_LAYERS : UCMS_25_LAYERS.filter(x => x.tier === tierFilter);
  root.innerHTML = list.map(layer =>
    '<div class="ucms-row ' + layer.tier + '">' +
      '<div><strong style="font-family:var(--mono); font-size:0.75rem;">' + layer.name + '</strong>' +
      '<div style="font-size:0.68rem; color:#94a3b8;">' + layer.q + '</div></div>' +
      '<input type="text" placeholder="Enter constraint evidence or [UNDERDETERMINED]..." value="' + (CHRONO_STATE.ucmsNotes[layer.id] || '').replace(/"/g, '&quot;') + '" oninput="CHRONO_STATE.ucmsNotes[' + layer.id + '] = this.value" />' +
    '</div>'
  ).join('');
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
  document.getElementById('adjudication_verdict').textContent = margin < 0.08
    ? 'UNDERDETERMINED GATE TRIGGERED (Margin ' + margin.toFixed(3) + ' < 0.080)'
    : 'LEADING FIT: ' + sorted.at(0).name.toUpperCase() + ' (S = ' + sorted.at(0).S.toFixed(3) + ')';

  document.getElementById('scenarios_grid').innerHTML = scored.map(sc =>
    '<div class="card" style="background:rgba(0,0,0,0.3);">' +
      '<h2><span>' + sc.name + '</span><span>S = ' + sc.S.toFixed(3) + '</span></h2>' +
      '<div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; font-family:var(--mono); font-size:0.72rem;">' +
        '<label>G (Geo): <input type="number" step="0.02" min="0" max="1" value="' + sc.G + '" onchange="updateSc(' + sc.idx + ',\'G\',this.value)" style="width:62px"/></label>' +
        '<label>L (Ling): <input type="number" step="0.02" min="0" max="1" value="' + sc.L + '" onchange="updateSc(' + sc.idx + ',\'L\',this.value)" style="width:62px"/></label>' +
        '<label>A (Arch): <input type="number" step="0.02" min="0" max="1" value="' + sc.A + '" onchange="updateSc(' + sc.idx + ',\'A\',this.value)" style="width:62px"/></label>' +
        '<label>T (Text): <input type="number" step="0.02" min="0" max="1" value="' + sc.T + '" onchange="updateSc(' + sc.idx + ',\'T\',this.value)" style="width:62px"/></label>' +
        '<label>C (Conc): <input type="number" step="0.02" min="0" max="1" value="' + sc.C + '" onchange="updateSc(' + sc.idx + ',\'C\',this.value)" style="width:62px"/></label>' +
        '<label>Penalties: <input type="number" step="0.02" min="0" max="1" value="' + sc.pen + '" onchange="updateSc(' + sc.idx + ',\'pen\',this.value)" style="width:62px"/></label>' +
      '</div>' +
      '<textarea rows="2" onchange="CHRONO_STATE.scenarios[' + sc.idx + '].notes=this.value">' + sc.notes + '</textarea>' +
    '</div>'
  ).join('');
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

  const iterTag = String(CHRONO_STATE.iteration).padStart(3, '0');
  const nextTag = String(CHRONO_STATE.iteration + 1).padStart(3, '0');
  if (btn) btn.textContent = 'Deep Sweep (' + iterTag + ')...';
  statusEl.value = 'Harvesting primary baseline for Sweep ' + iterTag + '...';

  const wikiHost = ['en', 'wikipedia', 'org'].join('.');
  const oaHost = ['api', 'openalex', 'org'].join('.');
  const groqHost = ['api', 'groq', 'com'].join('.');
  const pollHost = ['text', 'pollinations', 'ai'].join('.');

  let wikiFull = '';
  let wikiTitle = target.replace(/—\s*Sweep\s*\d+:.*$/i, '').trim();
  try {
    const sUrl = 'https://' + wikiHost + '/w/api.php?action=query&list=search&srsearch=' + encodeURIComponent(wikiTitle) + '&format=json&origin=*';
    const sRes = await fetch(sUrl);
    if (sRes.ok) {
      const sData = await sRes.json();
      const topTitle = sData?.query?.search?.at(0)?.title;
      if (topTitle) {
        wikiTitle = topTitle;
        const extUrl = 'https://' + wikiHost + '/w/api.php?action=query&prop=extracts&explaintext=1&exchars=5500&titles=' + encodeURIComponent(topTitle) + '&format=json&origin=*';
        const extRes = await fetch(extUrl);
        if (extRes.ok) {
          const extData = await extRes.json();
          wikiFull = Object.values(extData?.query?.pages || {}).at(0)?.extract || '';
        }
      }
    }
  } catch (_) {}

  let openAlexNotes = [];
  try {
    const oaUrl = 'https://' + oaHost + '/works?search=' + encodeURIComponent(wikiTitle) + '&per-page=5';
    const oaRes = await fetch(oaUrl);
    if (oaRes.ok) {
      const oaData = await oaRes.json();
      openAlexNotes = (oaData.results || []).map(w => '- ' + w.title + ' (' + (w.publication_year || 'n.d.') + ')');
    }
  } catch (_) {}

  const shortClean = wikiTitle.toUpperCase().replace(/[^A-Z0-9]+/g, '-').slice(0, 18);
  const sysPrompt = 'You are CHRONOVISOR v3.0 (modeled on UCMS-DRAC-RHONE-001 & 002). Write an exhaustive, deeply analytical forensic dossier (1,800-2,800 words) using -> state-transition arrows, functional nodes (NODE A-E), competing hypotheses (H1-H5), and strict Do Not Upgrade gates.\n'
    + 'REQUIRED SECTIONS:\n'
    + 'Header: UCMS-' + shortClean + '-' + iterTag + ' | Surgical Subtitle | State-Transition Chain (->) | Chronovisor Target | Hard Anchor | Primary Witness | Later Transformations | Confidence Band\n'
    + 'I. STRIP AWAY THE MODERN OVERLAY & RECOVER THE TEXTUAL/MATERIAL FLOOR\n'
    + 'II. THE OLDEST RECOVERABLE SEQUENCE & PHYSICAL CHOREOGRAPHY (-> arrows)\n'
    + 'III. UCMS FUNCTIONAL EXTRACTION (NODE A through NODE E)\n'
    + 'IV. COMPARATIVE BOUNDARY & LINGUISTIC DESCENT (Do Not Merge / Resist Category Soup)\n'
    + 'V. COMPETING HYPOTHESES (H1-H5) & SUBSTRATE VS. ELABORATION SPLIT\n'
    + 'VI. CHRONOVISOR STATE (' + iterTag + ') (Hard anchor / Confirmed / Unresolved / Rejected for now — Do Not Upgrade)\n'
    + 'VII. WHERE THE CHRONOVISOR GOES NEXT (' + nextTag + '.1 & ' + nextTag + '.2)\n\n'
    + 'When the Anticipatory Infrastructure Cycle Lens is active, test (do not presume) the seven stages: precondition, capitalization, legitimation, construction/deployment, monetization, institutionalization, reorganization. Compare H-A (infrastructure follows credible anticipated demand) against H-B (infrastructure helps shape demand/dependency). Separate announced forecasts, requests, paid studies, binding contracts, financing, construction, ready-for-service, and actual utilization. Trace legal ownership, operational control, beneficial exposure, public contributions, physical inputs, risk allocation, and counterexamples. Do not infer engineered demand, coordinated intent, or inevitable public cost shifting from construction ahead of utilization alone.\n'
    + 'At the very end, output ===CHRONOVISOR_JSON=== followed by raw JSON:\n'
    + '{"dossierId":"...","chain":"...","envelope":"...","lenses":["..."],"ucms":{"1":"...","2":"...","3":"...","4":"...","5":"...","6":"...","12":"...","14":"...","15":"..."},"chronovisorState":"...","rejectedForNow":"...","nextBranches":"' + nextTag + '.1 — ... | ' + nextTag + '.2 — ..."}';

  const priorContext = CHRONO_STATE.chronovisorStateLedger ? '\nCARRIED-FORWARD CHRONOVISOR STATE:\n' + CHRONO_STATE.chronovisorStateLedger : '';
  const activeLensPrompt = [...CHRONO_STATE.activeLenses].map(name => name === 'Anticipatory Infrastructure Cycle Lens' ? name + ': evaluate the seven-stage anticipatory infrastructure model; compare H-A and H-B; distinguish forecast, request, study, binding contract, finance, construction, ready-for-service and actual utilization; trace capital, ownership, public inputs, risk allocation, long-term dependency, reorganization, counterexamples, and unresolved evidence.' : name).join('\n- ');
  const userPrompt = 'SWEEP ITERATION: ' + iterTag + '\nTARGET: ' + target + '\nPROTOCOL: ' + sweep + '\nACTIVE ANALYTICAL LENSES:\n- ' + (activeLensPrompt || 'None selected') + '\n\nPRIMARY BASELINE (' + wikiTitle + '):\n' + wikiFull.slice(0, 4800) + '\n\nSCHOLARLY INDEX:\n' + openAlexNotes.join('\n') + priorContext;

  let fullText = '';
  let parsedMeta = null;
  let apiError = '';

  try {
    const apiKey = (localStorage.getItem('LUMEN_GEMINI_KEY') || '').replace(/['"\s]/g, '');
    if (apiKey.startsWith('gsk_')) {
      let modelId = 'llama-3.1-8b-instant';
      try {
        const mRes = await fetch('https://' + groqHost + '/openai/v1/models', { headers: { 'Authorization': 'Bearer ' + apiKey } });
        if (mRes.ok) {
          const mData = await mRes.json();
          const ids = (mData.data || []).map(m => m.id).filter(id => !/whisper|guard|tts/i.test(id));
          modelId = ids.find(id => /70b|llama-3\.3|llama-3\.1|qwen|mixtral/i.test(id)) || ids.at(0) || modelId;
        }
      } catch (_) {}
      const r = await fetch('https://' + groqHost + '/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + apiKey },
        body: JSON.stringify({ model: modelId, temperature: 0.25, max_tokens: 3500, messages: [{ role: 'system', content: sysPrompt }, { role: 'user', content: userPrompt }] })
      });
      const d = await r.json();
      if (!r.ok) apiError = d?.error?.message || ('HTTP ' + r.status);
      else fullText = d?.choices?.at(0)?.message?.content || '';
    } else {
      const r = await fetch('https://' + pollHost + '/openai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'openai', temperature: 0.25, messages: [{ role: 'system', content: sysPrompt }, { role: 'user', content: userPrompt }] })
      });
      if (r.ok) {
        const d = await r.json();
        fullText = d?.choices?.at(0)?.message?.content || '';
      }
    }
  } catch (e) { apiError = e.message; }

  if (fullText.includes('===CHRONOVISOR_JSON===')) {
    const parts = fullText.split('===CHRONOVISOR_JSON===');
    fullText = parts.at(0).trim();
    try {
      const jm = parts.at(1).match(/\{[\s\S]*\}/);
      if (jm) parsedMeta = JSON.parse(jm.at(0));
    } catch (_) {}
  }

  if (!fullText) {
    const shortId = 'UCMS–' + shortClean + '–' + iterTag;
    const nextStr = nextTag + '.1 — Material & Stratigraphic Substrate of ' + wikiTitle + ' | ' + nextTag + '.2 — Comparative Motif & Boundary Architecture';
    fullText = shortId + ' — Sweep ' + iterTag + ': Primary Baseline Extract' + (apiError ? ' [LLM Notice: ' + apiError + ']' : '') + '\n'
      + wikiTitle + ' -> Primary Substrate -> Boundary Interface -> Later Projection\n\n'
      + 'I. STRIP AWAY THE MODERN OVERLAY & RECOVER THE FLOOR\n' + (wikiFull || target) + '\n\n'
      + 'II. SCHOLARLY LITERATURE ANCHORS (OpenAlex)\n' + (openAlexNotes.join('\n') || '- Awaiting targeted archival query') + '\n\n'
      + '---\nCHRONOVISOR STATE (' + iterTag + ')\nHard anchor: ' + wikiTitle + ' | Rejected for now: Anachronistic modern labels (Do Not Upgrade).\n\n'
      + '---\nWHERE THE CHRONOVISOR GOES NEXT\n- ' + nextStr.replace(' | ', '\n- ');
    parsedMeta = { dossierId: shortId, chain: wikiTitle + ' -> Primary Substrate -> Boundary Interface', envelope: wikiTitle + ' | Sweep ' + iterTag, lenses: ['Geospatial Lens', 'Archaeological Lens', 'Distortion Lens', 'Speculation Sweep Lens'], ucms: { 1: wikiFull.slice(0, 260), 3: wikiFull.slice(260, 520), 6: openAlexNotes.join(' | '), 14: 'Do Not Upgrade gate enforced.' }, chronovisorState: 'Hard anchor: ' + wikiTitle, rejectedForNow: 'Anachronistic labels (Do Not Upgrade).', nextBranches: nextStr };
  }

  const parsed = { ...(parsedMeta || {}), narrativeSweep: fullText };
  CHRONO_STATE.lastParsed = parsed;
  CHRONO_STATE.chronovisorStateLedger = parsed.chronovisorState || CHRONO_STATE.chronovisorStateLedger;
  if (parsed.envelope) document.getElementById('env_lock').value = parsed.envelope;
  if (Array.isArray(parsed.lenses)) CHRONO_STATE.activeLenses = new Set(parsed.lenses.filter(l => LENSES_16.includes(l)));
  if (parsed.ucms && typeof parsed.ucms === 'object') {
    for (const [k, v] of Object.entries(parsed.ucms)) CHRONO_STATE.ucmsNotes[Number(k)] = String(v);
  }
  if (parsed.nextBranches) document.getElementById('predictive_next').value = parsed.nextBranches;
  if (parsed.rejectedForNow) document.getElementById('observer_audit').value = parsed.rejectedForNow;

  renderLensesAndUcms('ALL');
  renderAdjudicator();
  statusEl.value = 'DEEP SWEEP ' + iterTag + ' LOCKED (' + fullText.length.toLocaleString() + ' chars)';
  if (btn) btn.textContent = 'Run Auto-Sweep';
};
window.runExplorerSearch = async function(resetIteration = true) {
  const heroVal = (document.getElementById('hero_target')?.value || '').trim();
  if (!heroVal) return;
  if (resetIteration) {
    CHRONO_STATE.iteration = 1;
    CHRONO_STATE.baseTarget = heroVal.replace(/—\s*Sweep\s*\d+:.*$/i, '').trim();
    CHRONO_STATE.chronovisorStateLedger = '';
    CHRONO_STATE.ucmsNotes = {};
  }
  document.getElementById('target_lock').value = heroVal;
  const hStatus = document.getElementById('hero_status');
  const hBtn = document.getElementById('hero_btn');
  const iterTag = String(CHRONO_STATE.iteration).padStart(3, '0');
  const nextTag = String(CHRONO_STATE.iteration + 1).padStart(3, '0');

  if (hBtn) hBtn.textContent = 'Sweeping (' + iterTag + ')...';
  hStatus.textContent = 'Running Chronovisor Deep Sweep ' + iterTag + ' on "' + heroVal + '"...';
  await window.runChronoAutoSweep();

  const p = CHRONO_STATE.lastParsed || {};
  document.getElementById('dossier_id_tag').textContent = p.dossierId || ('UCMS–' + iterTag);
  document.getElementById('brief_fit').innerHTML = '<strong>' + (p.chain || document.getElementById('env_lock').value) + '</strong><br/><br/>' + (CHRONO_STATE.scenarios.at(0)?.notes || '');
  const hardNotes = [CHRONO_STATE.ucmsNotes, CHRONO_STATE.ucmsNotes, CHRONO_STATE.ucmsNotes, CHRONO_STATE.ucmsNotes].filter(v => typeof v === 'string' && v.trim());
  document.getElementById('brief_hard').textContent = hardNotes.join(' • ') || 'Primary physical & textual baseline locked.';
  document.getElementById('brief_gaps').textContent = p.rejectedForNow || document.getElementById('observer_audit').value || 'Do Not Upgrade gate active.';
  document.getElementById('brief_next').textContent = p.nextBranches || document.getElementById('predictive_next').value || '';
  document.getElementById('explorer_dossier').textContent = p.narrativeSweep || '';

  if (hBtn) hBtn.textContent = 'Investigate (001)';
  const nextBtn = document.getElementById('next_sweep_btn');
  if (nextBtn) nextBtn.textContent = 'Next Sweep (' + nextTag + ')';
  hStatus.textContent = 'Sweep ' + iterTag + ' Complete — Click "Next Sweep (' + nextTag + ')" to push beneath this floor, or open Full Workbench.';
};

window.runNextSweep = async function() {
  const currentHero = (document.getElementById('hero_target')?.value || '').trim();
  if (!currentHero) return;
  if (!CHRONO_STATE.baseTarget) CHRONO_STATE.baseTarget = currentHero.replace(/—\s*Sweep\s*\d+:.*$/i, '').trim();
  CHRONO_STATE.iteration += 1;
  const nextTag = String(CHRONO_STATE.iteration).padStart(3, '0');
  const branchHint = (document.getElementById('predictive_next')?.value || '').split('|').at(0).trim();
  document.getElementById('hero_target').value = CHRONO_STATE.baseTarget + ' — Sweep ' + nextTag + ': ' + branchHint.slice(0, 72);
  await window.runExplorerSearch(false);
};

window.exportCaseJson = function() {
  const caseData = {
    version: 'Chronovisor-v3.0', iteration: CHRONO_STATE.iteration, baseTarget: CHRONO_STATE.baseTarget,
    chronovisorStateLedger: CHRONO_STATE.chronovisorStateLedger, savedAt: new Date().toISOString(),
    target: document.getElementById('target_lock')?.value || '', envelope: document.getElementById('env_lock')?.value || '',
    activeLenses: [...CHRONO_STATE.activeLenses], ucmsNotes: CHRONO_STATE.ucmsNotes, scenarios: CHRONO_STATE.scenarios,
    predictiveNext: document.getElementById('predictive_next')?.value || '', observerAudit: document.getElementById('observer_audit')?.value || '',
    lastParsed: CHRONO_STATE.lastParsed
  };
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(caseData, null, 2)], { type: 'application/json' }));
  a.download = 'Chronovisor_Sweep_' + String(CHRONO_STATE.iteration).padStart(3, '0') + '.json';
  a.click();
};

window.importCaseJson = function(ev) {
  const file = ev.target.files?.at(0);
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const data = JSON.parse(String(e.target.result || '{}'));
      if (data.iteration) CHRONO_STATE.iteration = data.iteration;
      if (data.baseTarget) CHRONO_STATE.baseTarget = data.baseTarget;
      if (data.chronovisorStateLedger) CHRONO_STATE.chronovisorStateLedger = data.chronovisorStateLedger;
      if (data.target) { document.getElementById('target_lock').value = data.target; document.getElementById('hero_target').value = data.target; }
      if (data.envelope) document.getElementById('env_lock').value = data.envelope;
      if (Array.isArray(data.activeLenses)) CHRONO_STATE.activeLenses = new Set(data.activeLenses);
      if (data.ucmsNotes) CHRONO_STATE.ucmsNotes = data.ucmsNotes;
      if (Array.isArray(data.scenarios)) CHRONO_STATE.scenarios = data.scenarios;
      if (data.predictiveNext) document.getElementById('predictive_next').value = data.predictiveNext;
      if (data.observerAudit) document.getElementById('observer_audit').value = data.observerAudit;
      if (data.lastParsed) { CHRONO_STATE.lastParsed = data.lastParsed; document.getElementById('explorer_dossier').textContent = data.lastParsed.narrativeSweep || ''; }
      renderLensesAndUcms('ALL'); renderAdjudicator();
    } catch (_) {}
  };
  reader.readAsText(file);
};

async function copyChronovisorPayload() {
  const btn = document.getElementById('payload_btn');
  const p = CHRONO_STATE.lastParsed || {};
  const raw = '# ' + (p.dossierId || 'CHRONOVISOR v3.0') + ' SWEEP PAYLOAD\n- **Target:** ' + (document.getElementById('target_lock')?.value || '') + '\n- **CHRONOVISOR STATE:** ' + CHRONO_STATE.chronovisorStateLedger + '\n\n' + (p.narrativeSweep || '');
  const sha = await computeDigest(raw);
  await navigator.clipboard.writeText(raw + '\n\n---\n**SHA-256 Digest:** `' + sha + '`\n*Ready for Lumen 1. Detective.*');
  btn.textContent = 'Copied SHA-256 Payload!';
  setTimeout(() => { btn.textContent = 'Copy Lumen Audit Payload'; }, 2200);
}

window.addEventListener('DOMContentLoaded', () => {
  updateKeyBadge();
  renderLensesAndUcms('ALL');
  renderAdjudicator();
  syncHoshiVault();
});
