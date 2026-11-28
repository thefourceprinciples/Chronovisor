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

window.exportCaseJson = function() {
  const caseData = {
    version: 'Chronovisor-v2.1',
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
      if (data.target) document.getElementById('target_lock').value = data.target;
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
    `# CHRONOVISOR v2.1 CANONICAL RECONSTRUCTION PAYLOAD`,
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
