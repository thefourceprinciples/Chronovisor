const CHRONO_STATE = {
  anchors: [],
  filtered: [],
  selected: null
};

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

  const cacheKey = 'CHRONOVISOR_VAULT_V1';
  if (!forceRefresh) {
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
      if (cached && Date.now() - cached.ts < 1800000 && Array.isArray(cached.items) && cached.items.length) {
        CHRONO_STATE.anchors = cached.items;
        statusEl.value = `LIVE: ${cached.items.length} Verified Anchors (Cached)`;
        filterWitnesses();
        return;
      }
    } catch (_) {}
  }

  const apiUrl = ['https', '://', 'api', '.', 'github', '.', 'com/repos/thefourceprinciples/hoshi-engine/contents/canon'].join('');
  const items = [];
  try {
    const res = await fetch(apiUrl);
    if (res.ok) {
      const files = (await res.json()).filter(f => f.name && f.name.endsWith('.md') && !f.name.startsWith('CIVIC_'));
      for (const f of files.slice(0, 40)) {
        try {
          const r = await fetch(f.download_url);
          if (!r.ok) continue;
          const text = await r.text();
          const sha = await computeDigest(text);
          const type = f.name.startsWith('VAULT_HUNT_') ? 'VAULT HUNT'
            : f.name.startsWith('STRATIGRAPHY_') ? 'STRATIGRAPHY'
            : 'PRIMARY ANCHOR';
          const tier = /UNDERDETERMINED|MISSING WITNESS|TIER Q/i.test(text) && !/TIER A/i.test(text) ? 'Q'
            : /PATRISTIC|SECONDARY|TIER B/i.test(text) && !/TIER A/i.test(text) ? 'B'
            : 'A';
          const title = f.name.replace(/^(ANCHOR_|VAULT_HUNT_|STRATIGRAPHY_)|\.md$/g, '').replace(/_/g, ' ');
          items.push({ file: f.name, type, tier, title, text, sha });
        } catch (_) {}
      }
    }
  } catch (_) {}

  if (!items.length) {
    items.push({
      file: 'ANCHOR_BASELINE.md',
      type: 'PRIMARY ANCHOR',
      tier: 'A',
      title: 'Chronovisor Tier-A Baseline Ready',
      text: 'Trigger Hoshi Sleep Cycle in hoshi-engine to populate ANCHOR_, VAULT_HUNT_, and STRATIGRAPHY_ dossiers.',
      sha: await computeDigest('baseline')
    });
  }

  CHRONO_STATE.anchors = items;
  try { localStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), items })); } catch (_) {}
  statusEl.value = `LIVE: ${items.length} Verified Anchors`;
  filterWitnesses();
}

function renderTimelineSvg() {
  const svg = document.getElementById('stratigraphy_svg');
  const nodes = [
    { x: 95,  century: '2nd–3rd C. CE', label: 'P1 // Early Papyri', sub: 'P.Oxy. / P.Ryl. Greek', color: '#34d399' },
    { x: 315, century: '4th–5th C. CE', label: 'P1 // Coptic Codices', sub: 'BG 8502 / NHC', color: '#f59e0b' },
    { x: 545, century: '3rd–9th C. CE', label: 'Tier B // Patristic', sub: 'Secondary Witnesses', color: '#38bdf8' },
    { x: 775, century: 'Lacunae Gate',  label: 'Tier Q // Gaps', sub: '[UNDERDETERMINED]', color: '#fb7185' }
  ];

  svg.innerHTML = `
    <line x1="60" y1="68" x2="840" y2="68" stroke="rgba(245,158,11,0.45)" stroke-width="2" stroke-dasharray="5"/>
    ${nodes.map(n => `
      <circle cx="${n.x}" cy="68" r="7" fill="${n.color}"/>
      <text x="${n.x}" y="34" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="10">${n.century}</text>
      <text x="${n.x}" y="96" text-anchor="middle" fill="${n.color}" font-family="monospace" font-size="11" font-weight="bold">${n.label}</text>
      <text x="${n.x}" y="114" text-anchor="middle" fill="#e6f2ec" font-family="monospace" font-size="9">${n.sub}</text>
    `).join('')}
  `;
}
function filterWitnesses() {
  const q = (document.getElementById('search_input')?.value || '').trim().toLowerCase();
  const tier = document.getElementById('tier_filter')?.value || 'ALL';

  CHRONO_STATE.filtered = CHRONO_STATE.anchors.filter(a => {
    const tierOk = tier === 'ALL' || a.tier === tier;
    const textOk = !q || (a.title + ' ' + a.file + ' ' + a.text).toLowerCase().includes(q);
    return tierOk && textOk;
  });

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
  if (!CHRONO_STATE.filtered.length) {
    tbody.innerHTML = '<tr><td colspan="4">No matching anchors in current filter.</td></tr>';
    return;
  }
  tbody.innerHTML = CHRONO_STATE.filtered.map((a, idx) => `
    <tr class="${CHRONO_STATE.selected === a ? 'selected' : ''}" onclick="selectAnchor(${idx})">
      <td><span class="tier-badge tier-${a.tier}">TIER ${a.tier}</span></td>
      <td>${a.type}</td>
      <td><strong>${a.title}</strong></td>
      <td><code>${a.sha.slice(0, 10)}</code></td>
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
  const tagEl = document.getElementById('selected_tier_tag');
  const stripEl = document.getElementById('token_strip');
  const readerEl = document.getElementById('witness_reader');

  if (!item) {
    tagEl.textContent = 'NONE SELECTED';
    stripEl.innerHTML = '';
    readerEl.textContent = 'Select any Hoshi canon anchor on the left to inspect its verified primary text.';
    return;
  }

  tagEl.textContent = `TIER ${item.tier} // ${item.type}`;
  const tokens = extractForensicTokens(item.text);
  stripEl.innerHTML = tokens.length
    ? tokens.map(t => `<span class="token-pill">${t}</span>`).join('')
    : '<span class="token-pill">No non-Latin tokens detected in excerpt</span>';
  readerEl.textContent = item.text;
}

async function copyChronovisorPayload() {
  const btn = document.getElementById('payload_btn');
  const item = CHRONO_STATE.selected;
  if (!item) return;

  const tokens = extractForensicTokens(item.text);
  const raw = [
    `# CHRONOVISOR DETERMINISTIC WITNESS PAYLOAD`,
    `- **Anchor File:** \`hoshi-engine/canon/${item.file}\``,
    `- **Witness Title:** ${item.title}`,
    `- **Record Type:** ${item.type} | **Evidence Tier:** \`TIER ${item.tier}\``,
    `- **Extracted Shelfmarks & Script Tokens:** ${tokens.length ? tokens.join(', ') : 'None'}`,
    `- **Source SHA-256 Digest:** \`${item.sha}\``,
    ``,
    `## VERIFIED PRIMARY EXCERPT`,
    item.text.slice(0, 3200)
  ].join('\n');

  const payload = `${raw}\n\n---\n*Ready for Lumen 1. Detective (Anti-Pareidolia Audit) or Stack: Primary Forensics.*`;
  await navigator.clipboard.writeText(payload);
  btn.textContent = 'Copied SHA-256 Payload!';
  setTimeout(() => { btn.textContent = 'Copy Lumen Audit Payload'; }, 2200);
}

window.addEventListener('DOMContentLoaded', () => syncHoshiVault(false));
