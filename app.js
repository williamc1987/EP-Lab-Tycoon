const TOXICITY_LABELS = {
  heart_failure: "Heart Failure",
  arrhythmia: "Arrhythmia",
  qt: "QT Prolongation",
  myocarditis: "Myocarditis",
  hypertension: "Vascular/HTN",
  pulmonary_htn: "Pulmonary HTN",
};

const RISK_SCORE = {
  none: 0,
  low: 1,
  moderate: 2,
  "moderate-high": 3,
  high: 4,
};

const DRUGS = [
  {
    id: "doxorubicin",
    type: "drug",
    name: "Doxorubicin",
    class: "Anthracycline",
    risk: {
      heart_failure: "high",
      arrhythmia: "moderate",
      qt: "low",
      myocarditis: "none",
      hypertension: "low",
      pulmonary_htn: "none",
    },
    mechanism: "Topoisomerase IIbeta inhibition with mitochondrial ROS injury.",
    doseDependent: "Yes (risk rises with cumulative dose; key threshold around 250 mg/m2).",
    reversibility: "Partial",
    onset: "Acute and chronic",
    monitoring: ["Baseline echo with GLS", "Troponin surveillance during therapy", "Echo every 3 months in high-risk pathways"],
    prevention: ["Dexrazoxane in selected patients", "Consider liposomal anthracycline", "ACE inhibitor/beta-blocker with early strain decline"],
    management: ["Hold therapy for LVEF drop >10% to <50%", "Start guideline-directed HF therapy", "Coordinate cardio-oncology review"],
    guidelines: ["ESC Cardio-Oncology 2022", "ASCO", "IC-OS"],
  },
  {
    id: "trastuzumab",
    type: "drug",
    name: "Trastuzumab",
    class: "HER2 inhibitor",
    risk: {
      heart_failure: "moderate-high",
      arrhythmia: "low",
      qt: "low",
      myocarditis: "rare",
      hypertension: "low",
      pulmonary_htn: "none",
    },
    mechanism: "HER2 blockade impairs cardiomyocyte repair signaling.",
    doseDependent: "No",
    reversibility: "Often reversible",
    onset: "Subacute",
    monitoring: ["Echo every 3 months", "Consider GLS trend tracking", "Symptoms and natriuretic peptide surveillance"],
    prevention: ["Optimize baseline CV risk", "Early ACE inhibitor/beta-blocker in subclinical dysfunction"],
    management: ["Hold for significant EF decline", "Start GDMT", "Repeat echo in 3 weeks or per protocol"],
    guidelines: ["ESC Cardio-Oncology 2022", "ASCO"],
  },
  {
    id: "pembrolizumab",
    type: "drug",
    name: "Pembrolizumab",
    class: "Immune checkpoint inhibitor",
    risk: {
      heart_failure: "moderate",
      arrhythmia: "moderate",
      qt: "low",
      myocarditis: "high",
      hypertension: "low",
      pulmonary_htn: "none",
    },
    mechanism: "T-cell mediated myocardial inflammation.",
    doseDependent: "No",
    reversibility: "Variable; early treatment critical",
    onset: "Early, often first cycles",
    monitoring: ["Baseline ECG and troponin", "Early-cycle troponin trend", "Immediate workup for chest pain/dyspnea"],
    prevention: ["High vigilance in combination ICI", "Rapid specialist escalation pathway"],
    management: ["Hold ICI if myocarditis suspected", "Start methylprednisolone 1-2 mg/kg", "Consider pulse-dose strategy per severe presentation"],
    guidelines: ["ESC Cardio-Oncology 2022", "IC-OS myocarditis consensus"],
  },
  {
    id: "nivolumab",
    type: "drug",
    name: "Nivolumab",
    class: "Immune checkpoint inhibitor",
    risk: {
      heart_failure: "moderate",
      arrhythmia: "moderate",
      qt: "low",
      myocarditis: "high",
      hypertension: "low",
      pulmonary_htn: "none",
    },
    mechanism: "Immune-mediated myocardial injury.",
    doseDependent: "No",
    reversibility: "Variable",
    onset: "Early",
    monitoring: ["ECG and troponin baseline", "Serial troponin in first treatment phase", "Prompt CMR/biopsy pathway when indicated"],
    prevention: ["Structured myocarditis screening protocol"],
    management: ["Immediate treatment interruption", "Steroid pathway activation"],
    guidelines: ["ESC Cardio-Oncology 2022", "IC-OS"],
  },
  {
    id: "arsenic-trioxide",
    type: "drug",
    name: "Arsenic trioxide",
    class: "Differentiation agent",
    risk: {
      heart_failure: "low",
      arrhythmia: "high",
      qt: "high",
      myocarditis: "none",
      hypertension: "low",
      pulmonary_htn: "none",
    },
    mechanism: "Ion channel effects with strong QT liability.",
    doseDependent: "Exposure related",
    reversibility: "Usually reversible",
    onset: "Early",
    monitoring: ["Frequent ECG", "Electrolytes with aggressive repletion", "Medication interaction review"],
    prevention: ["Avoid QT-prolonging co-medications", "Maintain K >4 and Mg >2"],
    management: ["Hold for QTc >500 ms", "Correct electrolytes and reassess ECG"],
    guidelines: ["FDA labeling", "ESC QT guidance"],
  },
  {
    id: "nilotinib",
    type: "drug",
    name: "Nilotinib",
    class: "TKI",
    risk: {
      heart_failure: "low",
      arrhythmia: "moderate",
      qt: "moderate-high",
      myocarditis: "none",
      hypertension: "moderate",
      pulmonary_htn: "none",
    },
    mechanism: "Kinase and repolarization pathway effects.",
    doseDependent: "Partially",
    reversibility: "Usually",
    onset: "Early to subacute",
    monitoring: ["ECG baseline and interval checks", "BP checks", "Metabolic risk review"],
    prevention: ["Correct electrolytes", "Manage vascular risk factors"],
    management: ["Adjust or hold for severe QT or vascular events"],
    guidelines: ["FDA labeling", "ESC Cardio-Oncology 2022"],
  },
  {
    id: "vandetanib",
    type: "drug",
    name: "Vandetanib",
    class: "TKI",
    risk: {
      heart_failure: "low",
      arrhythmia: "high",
      qt: "high",
      myocarditis: "none",
      hypertension: "moderate",
      pulmonary_htn: "none",
    },
    mechanism: "Strong QT-active multikinase inhibition.",
    doseDependent: "Yes",
    reversibility: "Usually",
    onset: "Early",
    monitoring: ["Serial ECG", "Electrolytes", "BP monitoring"],
    prevention: ["Drug interaction review", "Electrolyte optimization"],
    management: ["Hold for marked QTc prolongation", "Resume only when corrected"],
    guidelines: ["FDA labeling", "ESC QT guidance"],
  },
  {
    id: "ribociclib",
    type: "drug",
    name: "Ribociclib",
    class: "CDK4/6 inhibitor",
    risk: {
      heart_failure: "low",
      arrhythmia: "moderate",
      qt: "moderate-high",
      myocarditis: "none",
      hypertension: "low",
      pulmonary_htn: "none",
    },
    mechanism: "Repolarization pathway effects.",
    doseDependent: "Partially",
    reversibility: "Usually",
    onset: "Early cycles",
    monitoring: ["ECG at baseline and cycle checkpoints", "Electrolyte checks"],
    prevention: ["Avoid co-prescribed QT drugs"],
    management: ["Dose interruption for severe QT prolongation"],
    guidelines: ["FDA labeling", "ASCO supportive guidance"],
  },
  {
    id: "bevacizumab",
    type: "drug",
    name: "Bevacizumab",
    class: "VEGF inhibitor",
    risk: {
      heart_failure: "moderate",
      arrhythmia: "low",
      qt: "low",
      myocarditis: "none",
      hypertension: "high",
      pulmonary_htn: "low",
    },
    mechanism: "VEGF blockade leading to endothelial dysfunction and HTN.",
    doseDependent: "Partially",
    reversibility: "Variable",
    onset: "Early to subacute",
    monitoring: ["Frequent BP monitoring", "Urine protein screening", "HF surveillance if high risk"],
    prevention: ["Early antihypertensive therapy"],
    management: ["Intensify BP control", "Hold for severe uncontrolled HTN"],
    guidelines: ["ESC Cardio-Oncology 2022", "ASCO"],
  },
  {
    id: "sunitinib",
    type: "drug",
    name: "Sunitinib",
    class: "VEGF inhibitor",
    risk: {
      heart_failure: "moderate-high",
      arrhythmia: "moderate",
      qt: "moderate",
      myocarditis: "none",
      hypertension: "high",
      pulmonary_htn: "low",
    },
    mechanism: "Vascular and myocardial stress from VEGF pathway inhibition.",
    doseDependent: "Yes",
    reversibility: "Variable",
    onset: "Early to chronic",
    monitoring: ["BP each cycle", "Echo in high-risk patients", "ECG surveillance"],
    prevention: ["Aggressive BP/risk factor control"],
    management: ["Hold or reduce dose for HF/HTN toxicity"],
    guidelines: ["ESC Cardio-Oncology 2022", "FDA label"],
  },
  {
    id: "ponatinib",
    type: "drug",
    name: "Ponatinib",
    class: "TKI",
    risk: {
      heart_failure: "moderate",
      arrhythmia: "moderate",
      qt: "moderate",
      myocarditis: "none",
      hypertension: "high",
      pulmonary_htn: "low",
    },
    mechanism: "Pro-thrombotic and vascular toxicity signal.",
    doseDependent: "Yes",
    reversibility: "Variable",
    onset: "Subacute",
    monitoring: ["BP surveillance", "Vascular event screening", "ECG as indicated"],
    prevention: ["Strict vascular risk management"],
    management: ["Interrupt for arterial thrombotic events"],
    guidelines: ["FDA warning", "ESC Cardio-Oncology 2022"],
  },
  {
    id: "dasatinib",
    type: "drug",
    name: "Dasatinib",
    class: "TKI",
    risk: {
      heart_failure: "moderate",
      arrhythmia: "moderate",
      qt: "low",
      myocarditis: "none",
      hypertension: "moderate",
      pulmonary_htn: "high",
    },
    mechanism: "Pulmonary vascular remodeling and endothelial effects.",
    doseDependent: "Partially",
    reversibility: "Can improve after discontinuation",
    onset: "Subacute to chronic",
    monitoring: ["Dyspnea symptom tracking", "Echo for RVSP changes", "Confirmatory pulmonary HTN workup when needed"],
    prevention: ["Early symptom-triggered evaluation"],
    management: ["Hold/discontinue for pulmonary HTN", "Treat per pulmonary HTN pathway"],
    guidelines: ["ESC Cardio-Oncology 2022", "labeling"],
  },
];

const REGIMENS = [
  { name: "R-CHOP", drugs: ["Doxorubicin", "Cyclophosphamide", "Rituximab"] },
  { name: "Trastuzumab + Taxane", drugs: ["Trastuzumab"] },
  { name: "ICI Dual Therapy", drugs: ["Pembrolizumab", "Nivolumab"] },
  { name: "VEGF-TKI Mix", drugs: ["Sunitinib", "Ponatinib"] },
];

const TABS = ["Risk Summary", "Monitoring Protocol", "Prevention", "Management", "Guidelines"];

const state = {
  selectedToxicity: null,
  query: "",
  selectedEntity: null,
  selectedTab: TABS[0],
};

const $ = (id) => document.getElementById(id);

function normalizeRisk(value) {
  return value === "rare" ? "low" : value;
}

function displayRisk(risk) {
  if (!risk || risk === "none") return "none";
  if (risk === "moderate-high") return "moderate-high";
  return risk;
}

function riskClass(risk) {
  const score = RISK_SCORE[normalizeRisk(risk)] || 0;
  if (score >= 3) return "risk-high";
  if (score === 2) return "risk-moderate";
  return "risk-low";
}

function highestRiskLabel(entity) {
  const max = Math.max(...Object.values(entity.risk).map((v) => RISK_SCORE[normalizeRisk(v)] || 0));
  if (max >= 3) return "High";
  if (max === 2) return "Moderate";
  return "Low";
}

function renderFilterChips() {
  const wrap = $("toxicityFilters");
  wrap.innerHTML = "";

  const allChip = document.createElement("button");
  allChip.className = `chip ${state.selectedToxicity ? "" : "active"}`;
  allChip.type = "button";
  allChip.textContent = "All";
  allChip.addEventListener("click", () => {
    state.selectedToxicity = null;
    renderSearchResults();
    renderFilterChips();
  });
  wrap.appendChild(allChip);

  Object.entries(TOXICITY_LABELS).forEach(([key, label]) => {
    const chip = document.createElement("button");
    chip.className = `chip ${state.selectedToxicity === key ? "active" : ""}`;
    chip.type = "button";
    chip.textContent = label;
    chip.addEventListener("click", () => {
      state.selectedToxicity = state.selectedToxicity === key ? null : key;
      renderSearchResults();
      renderFilterChips();
    });
    wrap.appendChild(chip);
  });
}

function buildRegimenEntity(regimen) {
  const linked = regimen.drugs.map((drugName) => DRUGS.find((drug) => drug.name === drugName)).filter(Boolean);

  const aggregate = {};
  Object.keys(TOXICITY_LABELS).forEach((toxKey) => {
    const maxScore = Math.max(0, ...linked.map((drug) => RISK_SCORE[normalizeRisk(drug.risk[toxKey])] || 0));
    const riskLabel = Object.keys(RISK_SCORE).find((key) => RISK_SCORE[key] === maxScore) || "none";
    aggregate[toxKey] = riskLabel;
  });

  return {
    id: regimen.name.toLowerCase().replace(/\s+/g, "-"),
    type: "regimen",
    name: regimen.name,
    class: "Regimen",
    risk: aggregate,
    mechanism: "Aggregate of linked agent cardiotoxicity mechanisms.",
    doseDependent: "Depends on components",
    reversibility: "Depends on dominant toxicity",
    onset: "Variable",
    monitoring: ["Use highest-risk drug monitoring cadence", "Baseline echo + ECG for most regimens", "Troponin/GLS pathway for high HF or myocarditis risk"],
    prevention: ["Address risk factors before cycle 1", "Use agent-specific cardioprotection where indicated"],
    management: ["Follow dominant toxicity protocol", "Escalate early to cardio-oncology"],
    guidelines: ["ESC Cardio-Oncology 2022", "ASCO", "IC-OS"],
    linkedDrugNames: linked.map((d) => d.name),
  };
}

function allEntities() {
  const regimenEntities = REGIMENS.map((reg) => buildRegimenEntity(reg));
  return [...DRUGS, ...regimenEntities];
}

function matchesToxicity(entity) {
  if (!state.selectedToxicity) return true;
  return (RISK_SCORE[normalizeRisk(entity.risk[state.selectedToxicity])] || 0) >= 2;
}

function matchesQuery(entity) {
  if (!state.query) return true;
  const q = state.query.toLowerCase();
  return entity.name.toLowerCase().includes(q) || entity.class.toLowerCase().includes(q);
}

function renderSearchResults() {
  const list = $("searchResults");
  const matches = allEntities().filter((entity) => matchesToxicity(entity) && matchesQuery(entity));
  list.innerHTML = "";

  if (!matches.length) {
    list.innerHTML = '<div class="result-card">No results. Try a broader query.</div>';
    return;
  }

  matches.forEach((entity) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `result-card ${state.selectedEntity?.id === entity.id ? "selected" : ""}`;
    card.innerHTML = `
      <div class="result-title">${entity.name}</div>
      <div class="result-meta">${entity.class} • Overall ${highestRiskLabel(entity)}</div>
    `;
    card.addEventListener("click", () => {
      state.selectedEntity = entity;
      state.selectedTab = TABS[0];
      renderSearchResults();
      renderDetail();
    });
    list.appendChild(card);
  });
}

function renderRiskGrid(entity) {
  const grid = $("riskGrid");
  grid.innerHTML = "";
  Object.entries(TOXICITY_LABELS).forEach(([key, label]) => {
    const risk = displayRisk(entity.risk[key]);
    const card = document.createElement("div");
    card.className = "risk-card";
    card.innerHTML = `<div class="risk-label">${label}</div><div class="risk-value ${riskClass(risk)}">${risk}</div>`;
    grid.appendChild(card);
  });
}

function renderTabs() {
  const wrap = $("tabs");
  wrap.innerHTML = "";
  TABS.forEach((tab) => {
    const node = document.createElement("button");
    node.type = "button";
    node.className = `tab ${state.selectedTab === tab ? "active" : ""}`;
    node.textContent = tab;
    node.addEventListener("click", () => {
      state.selectedTab = tab;
      renderTabContent(state.selectedEntity);
      renderTabs();
    });
    wrap.appendChild(node);
  });
}

function listMarkup(items) {
  return `<ul class="info-list">${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

function renderTabContent(entity) {
  const pane = $("tabContent");
  if (!entity) {
    pane.innerHTML = "<p>Pick a therapy to view details.</p>";
    return;
  }

  const linked = entity.linkedDrugNames?.length
    ? `<p><strong>Linked drugs:</strong> ${entity.linkedDrugNames.join(", ")}</p>`
    : "";

  if (state.selectedTab === "Risk Summary") {
    pane.innerHTML = `
      <p><strong>Primary mechanism:</strong> ${entity.mechanism}</p>
      <p><strong>Dose relationship:</strong> ${entity.doseDependent}</p>
      <p><strong>Reversibility:</strong> ${entity.reversibility}</p>
      <p><strong>Time to onset:</strong> ${entity.onset}</p>
      ${linked}
    `;
    return;
  }

  if (state.selectedTab === "Monitoring Protocol") {
    pane.innerHTML = listMarkup(entity.monitoring);
    return;
  }

  if (state.selectedTab === "Prevention") {
    pane.innerHTML = listMarkup(entity.prevention);
    return;
  }

  if (state.selectedTab === "Management") {
    pane.innerHTML = listMarkup(entity.management);
    return;
  }

  pane.innerHTML = listMarkup(entity.guidelines);
}

function renderDetail() {
  const entity = state.selectedEntity;
  if (!entity) {
    $("entityName").textContent = "Select a therapy";
    $("entityClass").textContent = "";
    $("overallRiskPill").textContent = "Low";
    $("overallRiskPill").className = "risk-pill risk-low";
    $("riskGrid").innerHTML = "";
    renderTabs();
    renderTabContent(null);
    return;
  }

  const overall = highestRiskLabel(entity);
  $("entityName").textContent = entity.name;
  $("entityClass").textContent = entity.class;
  $("overallRiskPill").textContent = overall;
  $("overallRiskPill").className = `risk-pill ${overall === "High" ? "risk-high" : overall === "Moderate" ? "risk-moderate" : "risk-low"}`;

  renderRiskGrid(entity);
  renderTabs();
  renderTabContent(entity);
}

function computePersonalizedRisk() {
  const form = $("patientForm");
  const factors = {
    priorHF: form.elements.priorHF.checked,
    age65: form.elements.age65.checked,
    radiation: form.elements.radiation.checked,
    highAnthracyclineDose: form.elements.highAnthracyclineDose.checked,
    qtc: Number(form.elements.qtc.value || 0),
    glsDrop: Number(form.elements.glsDrop.value || 0),
  };

  const baseEntity = state.selectedEntity || DRUGS[0];
  let score = Math.max(...Object.values(baseEntity.risk).map((v) => RISK_SCORE[normalizeRisk(v)] || 0));

  if (factors.priorHF) score += 2;
  if (factors.age65) score += 1;
  if (factors.radiation) score += 1;
  if (factors.highAnthracyclineDose) score += 2;

  const tier = score >= 7 ? "High" : score >= 4 ? "Moderate" : "Low";
  const alerts = [];

  if (baseEntity.class.toLowerCase().includes("immune checkpoint") && score >= 4) {
    alerts.push({
      tone: "warn",
      text: "Suspect ICI myocarditis pathway if troponin rises: hold therapy and initiate methylprednisolone 1-2 mg/kg per protocol.",
    });
  }

  if (baseEntity.name === "Doxorubicin" && factors.glsDrop > 15) {
    alerts.push({
      tone: "warn",
      text: "GLS drop >15% suggests subclinical cardiotoxicity: start ACE inhibitor/beta-blocker strategy and increase echo surveillance.",
    });
  }

  if (factors.qtc > 500) {
    alerts.push({
      tone: "warn",
      text: "QTc >500 ms: hold QT-liable therapy, correct electrolytes, and repeat ECG.",
    });
  }

  alerts.unshift({
    tone: tier === "High" ? "" : tier === "Moderate" ? "warn" : "safe",
    text: `Personalized risk tier: ${tier}. Suggested monitoring cadence: ${tier === "High" ? "Echo + biomarkers every cycle or q6-8 weeks" : tier === "Moderate" ? "Echo/biomarker q3 months" : "Routine surveillance pathway"}.`,
  });

  const alertWrap = $("alerts");
  alertWrap.innerHTML = alerts
    .map((item) => `<div class="alert ${item.tone}">${item.text}</div>`)
    .join("");
}

function initRegimens() {
  const select = $("regimenSelect");
  select.innerHTML = REGIMENS.map((reg) => `<option value="${reg.name}">${reg.name}</option>`).join("");
}

function wireEvents() {
  $("searchInput").addEventListener("input", (event) => {
    state.query = event.target.value.trim();
    renderSearchResults();
  });

  $("loadRegimenBtn").addEventListener("click", () => {
    const selected = $("regimenSelect").value;
    const regimen = REGIMENS.find((item) => item.name === selected);
    if (!regimen) return;
    state.selectedEntity = buildRegimenEntity(regimen);
    state.selectedTab = TABS[0];
    renderDetail();
    renderSearchResults();
  });

  $("personalizeBtn").addEventListener("click", computePersonalizedRisk);
}

function init() {
  renderFilterChips();
  initRegimens();
  wireEvents();
  state.selectedEntity = DRUGS.find((drug) => drug.name === "Doxorubicin") || DRUGS[0];
  renderSearchResults();
  renderDetail();
  computePersonalizedRisk();
}

init();
