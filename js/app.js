import {
  clubMeta,
  storyBeats,
  careerBenefits,
  orgStructure,
  leadershipTeam,
  memberComposition,
  divisions,
  teamDirectory,
  recruiterPosters,
  achievementsHighlights,
  heritageMilestones,
  programmeGates,
  vehicleTechControls,
  applicationSteps,
  openPositions,
  partnerRecords,
  involvementActivities,
  scoringModes,
  classRegulations,
  scrutineeringStages,
  paddockNotices,
  paddockArticles,
  merchBatchPlan,
  merchItems
} from "../data/clubData.js";

const STORAGE_BAG_KEY = "optimum_racing_bag_v3";
const STORAGE_NOTICES_KEY = "optimum_racing_saved_notices_v3";
const STORAGE_ACTIVITIES_KEY = "optimum_racing_activities_v3";

const state = {
  activeDivision: divisions[0].id,
  activeRosterSection: "all",
  activeProgrammeView: "gates",
  activeActivityFilter: "all",
  selectedActivities: loadJson(STORAGE_ACTIVITIES_KEY, ["act-formula-day"]),
  activeRuleTab: "scoring",
  scoringClass: "concept2027",
  scoringPreset: "finalist",
  scores: { ...scoringModes.concept2027.presets.finalist.values },
  activeClass: "ev",
  activeArticleFilter: "all",
  activeNoticeFilter: "Upcoming",
  activePosFilter: "all",
  activePositionId: openPositions[0].id,
  activeMerchFilter: "all",
  aeroMode: "corner",
  bag: loadJson(STORAGE_BAG_KEY, []),
  deliveryMethod: "pickup",
  savedNotices: loadJson(STORAGE_NOTICES_KEY, []),
  lastReceipt: null,
  egress: {
    running: false,
    startTime: 0,
    rafId: null,
    best: null
  }
};

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues in restricted environments
  }
}

function formatLkr(amount) {
  return `${clubMeta.currency} ${Number(amount).toLocaleString("en-US")}`;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

/* Header scroll & mobile menu */
function initHeader() {
  const header = document.getElementById("site-header");
  const hero = document.getElementById("top");
  const toggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  let heroOutOfView = false;

  const syncHeader = () => {
    const scrolled = window.scrollY > 36 || document.documentElement.scrollTop > 36 || heroOutOfView;
    header.classList.toggle("is-scrolled", scrolled || !mobileNav.hidden);
  };

  if (hero && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        heroOutOfView = !entries[0].isIntersecting;
        syncHeader();
      },
      { threshold: 0.12 }
    );
    observer.observe(hero);
  }

  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });
  window.addEventListener("resize", syncHeader, { passive: true });

  toggle.addEventListener("click", () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    toggle.setAttribute("aria-expanded", String(!isOpen));
    syncHeader();
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      syncHeader();
    });
  });
}

/* Story Beats 2, 3, 4, 6 & 7 */
function initStory() {
  document.getElementById("story-honesty-note").textContent = storyBeats.whatWeBuild.honestyNote;
  document.getElementById("why-summary").textContent = storyBeats.whyWeDoIt.summary;
  document.getElementById("why-ambition").textContent = storyBeats.whyWeDoIt.ambition;

  document.getElementById("concept-spec-strip").innerHTML = storyBeats.whatWeBuild.nonConfidentialHighlights
    .map(
      (item) => `
      <article class="spec-tile">
        <p class="meta-text">${escapeHtml(item.label)}</p>
        <p class="spec-tile-val">${escapeHtml(item.value)}</p>
        <p class="meta-text">${escapeHtml(item.detail)}</p>
      </article>
    `
    )
    .join("");

  document.getElementById("career-benefits-grid").innerHTML = careerBenefits
    .map(
      (benefit) => `
      <article class="benefit-card">
        <span class="benefit-num tabular">${escapeHtml(benefit.code)}</span>
        <h4 class="row-title">${escapeHtml(benefit.title)}</h4>
        <p class="prose">${escapeHtml(benefit.detail)}</p>
      </article>
    `
    )
    .join("");

  const m = storyBeats.nextMilestone;
  document.getElementById("next-milestone-box").innerHTML = `
    <p class="milestone-kicker tabular">${escapeHtml(m.code)} · ${escapeHtml(m.date)}</p>
    <h4 class="row-title">${escapeHtml(m.title)}</h4>
    <p class="prose prose-dark">${escapeHtml(m.detail)}</p>
    <a href="#competitions" class="milestone-link">Inspect all FSUK 2027 programme gates</a>
  `;
}

/* Interactive Divisions Blueprint */
function initDivisions() {
  const tabList = document.getElementById("division-tabs");
  const panel = document.getElementById("division-panel");
  const zones = document.querySelectorAll(".bp-zone");

  tabList.innerHTML = divisions
    .map(
      (div) => `
      <button
        type="button"
        class="tab-item ${div.id === state.activeDivision ? "is-active" : ""}"
        role="tab"
        aria-selected="${div.id === state.activeDivision}"
        data-division-tab="${div.id}"
      >${escapeHtml(div.name)}</button>
    `
    )
    .join("");

  function renderDivision(divisionId) {
    state.activeDivision = divisionId;
    const div = divisions.find((item) => item.id === divisionId) || divisions[0];

    tabList.querySelectorAll("[data-division-tab]").forEach((btn) => {
      const active = btn.dataset.divisionTab === div.id;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    zones.forEach((zone) => {
      zone.classList.toggle("is-active", zone.dataset.division === div.id);
    });

    panel.innerHTML = `
      <p class="division-meta-line">${escapeHtml(div.headcount)} · ${escapeHtml(div.zoneLabel)}</p>
      <h3 class="row-title">${escapeHtml(div.name)}</h3>
      <p class="prose">${escapeHtml(div.summary)}</p>
      <div class="division-specs">
        <div>
          <p class="meta-text">Core software and validation tools</p>
          <p>${escapeHtml(div.tools)}</p>
        </div>
        <div>
          <p class="meta-text">New member entry path</p>
          <p class="prose">${escapeHtml(div.firstSemester)}</p>
        </div>
      </div>
      <div>
        <p class="meta-text">FSUK 2027 section deliverables</p>
        <ul class="division-deliverables">
          ${div.deliverables.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  tabList.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-division-tab]");
    if (!btn) return;
    renderDivision(btn.dataset.divisionTab);
  });

  zones.forEach((zone) => {
    zone.addEventListener("click", () => renderDivision(zone.dataset.division));
    zone.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        renderDivision(zone.dataset.division);
      }
    });
  });

  renderDivision(state.activeDivision);
}

/* Tab 2: Our Team (Composition, Org Chart, Leadership, Directory & Posters) */
function initTeam() {
  document.getElementById("member-composition").innerHTML = memberComposition
    .map(
      (stat) => `
      <div class="comp-stat">
        <p class="comp-val tabular">${escapeHtml(stat.value)}</p>
        <p class="row-title">${escapeHtml(stat.label)}</p>
        <p class="meta-text">${escapeHtml(stat.note)}</p>
      </div>
    `
    )
    .join("");

  document.getElementById("org-chart-wrap").innerHTML = `
    <div class="org-chart">
      <div class="org-ceo-node">
        <span class="org-node-title">${escapeHtml(orgStructure.ceoTitle)}</span>
        <span class="org-node-sub">${escapeHtml(orgStructure.ceoHolder)}</span>
      </div>
      <div class="org-branches">
        ${orgStructure.branches
          .map(
            (branch) => `
            <div class="org-branch-card">
              <div class="org-branch-head">
                <h4 class="row-title">${escapeHtml(branch.role)}</h4>
                <p class="meta-text">${escapeHtml(branch.holder)}</p>
              </div>
              <ul class="org-team-list">
                ${branch.teams.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
              </ul>
            </div>
          `
          )
          .join("")}
      </div>
      <div class="org-trackside">
        <div>
          <h4 class="row-title">${escapeHtml(orgStructure.trackside.role)}</h4>
          <p class="meta-text">${escapeHtml(orgStructure.trackside.note)}</p>
        </div>
        <div class="org-trackside-chips">
          ${orgStructure.trackside.teams.map((t) => `<span class="org-chip">${escapeHtml(t)}</span>`).join("")}
        </div>
      </div>
    </div>
  `;

  const leadershipEl = document.getElementById("leadership-grid");
  leadershipEl.innerHTML = leadershipTeam
    .map(
      (leader) => `
      <article class="leader-item">
        <p class="division-meta-line">${escapeHtml(leader.role)}</p>
        <h4 class="row-title">${escapeHtml(leader.name)}</h4>
        <p class="meta-text">${escapeHtml(leader.batch)}</p>
        <p class="prose">${escapeHtml(leader.focus)}</p>
      </article>
    `
    )
    .join("");

  const filterSelect = document.getElementById("roster-section-filter");
  const tableWrap = document.getElementById("roster-table-wrap");
  const postersEl = document.getElementById("recruiter-posters");

  filterSelect.innerHTML = `
    <option value="all">Track B operations (default view)</option>
    <option value="every">Show all 11 sections</option>
    ${teamDirectory
      .map((grp) => `<option value="${escapeHtml(grp.section)}">${escapeHtml(grp.section)} (${escapeHtml(grp.track)})</option>`)
      .join("")}
  `;

  function renderRoster() {
    let groups;
    if (state.activeRosterSection === "all") {
      groups = teamDirectory.slice(0, 4);
    } else if (state.activeRosterSection === "every") {
      groups = teamDirectory;
    } else {
      groups = teamDirectory.filter((grp) => grp.section === state.activeRosterSection);
    }

    const rows = groups.flatMap((grp) =>
      grp.members.map((m) => ({
        section: grp.section,
        ...m
      }))
    );

    const note =
      state.activeRosterSection === "all"
        ? `<p class="meta-text" style="margin-top:0.85rem;">Showing Track B operations sections by default. Use the department selector above to inspect Battery Pack, Electronics, Vehicle Dynamics, Aerodynamics, Braking and Transmission, Ergonomics, and Cross-Department AI Research representatives.</p>`
        : "";

    tableWrap.innerHTML = `
      <table class="roster-table">
        <thead>
          <tr>
            <th>Representative</th>
            <th>Batch</th>
            <th>Section and focus</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (r) => `
              <tr>
                <td><strong>${escapeHtml(r.name)}</strong></td>
                <td class="meta-text tabular">${escapeHtml(r.batch)}</td>
                <td class="meta-text">${escapeHtml(r.section)} · ${escapeHtml(r.role)}</td>
              </tr>
            `
            )
            .join("")}
        </tbody>
      </table>
      ${note}
    `;
  }

  filterSelect.addEventListener("change", () => {
    state.activeRosterSection = filterSelect.value;
    renderRoster();
  });

  postersEl.innerHTML = recruiterPosters
    .map(
      (poster) => `
      <button type="button" class="poster-trigger" data-preview-src="${escapeHtml(poster.image)}" data-preview-title="${escapeHtml(poster.title)}">
        <img src="${escapeHtml(poster.image)}" alt="${escapeHtml(poster.alt)}" width="723" height="1024" loading="lazy">
      </button>
    `
    )
    .join("");

  renderRoster();
}

/* Tab 3: Achievements & Heritage Timeline */
function initAchievements() {
  document.getElementById("achievements-grid").innerHTML = achievementsHighlights
    .map(
      (item) => `
      <article class="achievement-card">
        <div class="achievement-top">
          <span class="division-meta-line tabular">${escapeHtml(item.year)} · ${escapeHtml(item.tag)}</span>
          <span class="achievement-metric tabular">${escapeHtml(item.metric)}</span>
        </div>
        <h3 class="row-title">${escapeHtml(item.title)}</h3>
        <p class="prose">${escapeHtml(item.detail)}</p>
      </article>
    `
    )
    .join("");

  document.getElementById("heritage-timeline").innerHTML = heritageMilestones
    .map(
      (item) => `
      <li class="timeline-item">
        <span class="timeline-year">${escapeHtml(item.year)}</span>
        <div class="timeline-body">
          <p class="meta-text">${escapeHtml(item.kind)}</p>
          <h4 class="row-title">${escapeHtml(item.title)}</h4>
          <p class="prose">${escapeHtml(item.detail)}</p>
        </div>
      </li>
    `
    )
    .join("");
}

/* Tab 5: Competitions (Programme Controls + Dual-Mode Rulebook Lab) */
function initCompetitions() {
  const toggleWrap = document.getElementById("programme-view-toggle");
  const outputEl = document.getElementById("programme-view-output");

  function renderProgrammeView(viewKey) {
    if (viewKey === "gates") {
      outputEl.innerHTML = `
        <p class="meta-text" style="margin-bottom:1.15rem;">Baseline synchronized to the Faculty of Engineering Academic Calendar (Mid Exams 1 to 5 Feb and 21 to 25 Jun; End Exams 22 Mar to 9 Apr remain zero-work blackouts).</p>
        <div class="gates-grid">
          ${programmeGates
            .map(
              (gate) => `
              <article class="gate-card">
                <div class="archive-head">
                  <span class="gate-code tabular">${escapeHtml(gate.code)} · ${escapeHtml(gate.date)}</span>
                  <span class="meta-text">${escapeHtml(gate.owner)}</span>
                </div>
                <h4 class="row-title">${escapeHtml(gate.title)}</h4>
                <p class="prose prose-dark">${escapeHtml(gate.deliverable)}</p>
              </article>
            `
            )
            .join("")}
        </div>
      `;
    } else {
      outputEl.innerHTML = `
        <p class="meta-text" style="margin-bottom:1.15rem;">Design-stage concept targets from our FSUK 2027 Technical Control Register. Candidate hardware remains subject to formal PDR, CDR, and ESA approval.</p>
        <table class="regs-table">
          <thead>
            <tr>
              <th>Domain</th>
              <th>Concept target</th>
              <th>Rule ref</th>
            </tr>
          </thead>
          <tbody>
            ${vehicleTechControls
              .map(
                (row) => `
                <tr>
                  <td><strong>${escapeHtml(row.domain)}</strong><div class="meta-text">${escapeHtml(row.basis)}</div></td>
                  <td class="prose-dark tabular">${escapeHtml(row.target)}</td>
                  <td class="regs-value">${escapeHtml(row.ruleRef)}</td>
                </tr>
              `
              )
              .join("")}
          </tbody>
        </table>
      `;
    }
  }

  toggleWrap.addEventListener("change", (event) => {
    const radio = event.target.closest("input[name='programme-view']");
    if (!radio) return;
    state.activeProgrammeView = radio.value;
    renderProgrammeView(state.activeProgrammeView);
  });

  renderProgrammeView(state.activeProgrammeView);
  initRulebook();
}

function initRulebook() {
  const tabList = document.getElementById("rulebook-tabs");
  const panels = {
    scoring: document.getElementById("rule-panel-scoring"),
    regs: document.getElementById("rule-panel-regs"),
    scrutineering: document.getElementById("rule-panel-scrutineering")
  };

  tabList.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-rule-tab]");
    if (!btn) return;
    const target = btn.dataset.ruleTab;
    state.activeRuleTab = target;

    tabList.querySelectorAll("[data-rule-tab]").forEach((tab) => {
      const active = tab.dataset.ruleTab === target;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    Object.entries(panels).forEach(([key, el]) => {
      el.hidden = key !== target;
      el.classList.toggle("is-active", key === target);
    });
  });

  initScoringSimulator();
  initClassComparator();
  initScrutineeringLab();
}

function initScoringSimulator() {
  const classToggle = document.getElementById("scoring-class-toggle");
  const presetsWrap = document.getElementById("scoring-presets");
  const slidersContainer = document.getElementById("scoring-sliders-container");

  function renderScoringControls() {
    const mode = scoringModes[state.scoringClass];
    presetsWrap.innerHTML = Object.entries(mode.presets)
      .map(
        ([key, preset]) => `
        <label class="radio-option">
          <input type="radio" name="scoring-preset" value="${key}" ${key === state.scoringPreset ? "checked" : ""}>
          <span>${escapeHtml(preset.label)}</span>
        </label>
      `
      )
      .join("");

    const categories = [...new Set(mode.events.map((e) => e.category))];
    slidersContainer.innerHTML = categories
      .map((cat) => {
        const catEvents = mode.events.filter((e) => e.category === cat);
        const catMax = catEvents.reduce((sum, e) => sum + e.maxPoints, 0);
        return `
          <div class="slider-group">
            <h4 class="row-title">${escapeHtml(cat)} events (${catMax} points max)</h4>
            ${catEvents
              .map((evt) => {
                const val = state.scores[evt.id] ?? 0;
                return `
                  <div class="slider-row">
                    <div class="slider-top">
                      <label class="slider-name" for="slider-${evt.id}">${escapeHtml(evt.name)}</label>
                      <span class="slider-val" id="val-${evt.id}">${val} / ${evt.maxPoints}</span>
                    </div>
                    <input type="range" id="slider-${evt.id}" min="0" max="${evt.maxPoints}" value="${val}" data-score-id="${evt.id}">
                    <p class="meta-text slider-desc">${escapeHtml(evt.description)}</p>
                  </div>
                `;
              })
              .join("")}
          </div>
        `;
      })
      .join("");

    updateScoreboard();
  }

  function updateScoreboard() {
    const mode = scoringModes[state.scoringClass];
    const total = mode.events.reduce((sum, e) => sum + (state.scores[e.id] || 0), 0);
    const pct = total / mode.maxTotal;

    document.getElementById("score-mode-label").textContent = mode.label;
    document.getElementById("score-total").textContent = String(total);
    document.getElementById("score-denom").textContent = `/ ${mode.maxTotal.toLocaleString("en-US")}`;
    document.getElementById("score-footnote").textContent = mode.footnote;

    const barsEl = document.getElementById("score-bars");
    if (state.scoringClass === "concept2027") {
      const trackA = (state.scores.c_design || 0) + (state.scores.c_lts || 0);
      const trackB = (state.scores.c_cost || 0) + (state.scores.c_bpp || 0);
      barsEl.innerHTML = `
        <div class="bar-item">
          <div class="bar-label-row">
            <span>Track A: Engineering Design plus LTS</span>
            <span class="tabular">${trackA} / 190</span>
          </div>
          <div class="bar-track"><div class="bar-fill bar-fill-cyan" style="width:${(trackA / 190) * 100}%"></div></div>
        </div>
        <div class="bar-item">
          <div class="bar-label-row">
            <span>Track B: Cost CRD plus Business Plan</span>
            <span class="tabular">${trackB} / 270</span>
          </div>
          <div class="bar-track"><div class="bar-fill bar-fill-gold" style="width:${(trackB / 270) * 100}%"></div></div>
        </div>
      `;

      document.getElementById("score-insight").textContent =
        pct >= 0.85
          ? "Strong Silverstone Concept Class competitiveness across Track A design justification and Track B Cost and Business Plan defense."
          : "Notice that Track B Cost (150) and Business Plan (120) control 270 of the 460 available Concept Class points alongside Engineering Design and LTS.";
    } else {
      const staticScore = (state.scores.design || 0) + (state.scores.cost || 0) + (state.scores.business || 0);
      const dynamicScore =
        (state.scores.acceleration || 0) +
        (state.scores.skidpad || 0) +
        (state.scores.autocross || 0) +
        (state.scores.efficiency || 0) +
        (state.scores.endurance || 0);
      const enduranceBlock = (state.scores.endurance || 0) + (state.scores.efficiency || 0);

      barsEl.innerHTML = `
        <div class="bar-item">
          <div class="bar-label-row">
            <span>Static events (Handbook)</span>
            <span class="tabular">${staticScore} / 325</span>
          </div>
          <div class="bar-track"><div class="bar-fill bar-fill-gold" style="width:${(staticScore / 325) * 100}%"></div></div>
        </div>
        <div class="bar-item">
          <div class="bar-label-row">
            <span>Dynamic events (Handbook)</span>
            <span class="tabular">${dynamicScore} / 675</span>
          </div>
          <div class="bar-track"><div class="bar-fill bar-fill-cyan" style="width:${(dynamicScore / 675) * 100}%"></div></div>
        </div>
        <div class="bar-item">
          <div class="bar-label-row">
            <span>Endurance plus efficiency block</span>
            <span class="tabular">${enduranceBlock} / 425</span>
          </div>
          <div class="bar-track"><div class="bar-fill bar-fill-light" style="width:${(enduranceBlock / 425) * 100}%"></div></div>
        </div>
      `;

      document.getElementById("score-insight").textContent =
        state.scores.endurance === 0
          ? "Retiring before the 22 km Endurance finish drops up to 425 combined Endurance (325) and Efficiency (100) points."
          : pct >= 0.8
          ? "Podium-caliber balance across static engineering defense and full-distance electric endurance reliability."
          : "Endurance accounts for roughly one-third of all available points, making reliability and energy efficiency decisive.";
    }
  }

  classToggle.addEventListener("change", (event) => {
    const radio = event.target.closest("input[name='scoring-class']");
    if (!radio) return;
    state.scoringClass = radio.value;
    state.scoringPreset = "finalist";
    state.scores = { ...scoringModes[state.scoringClass].presets.finalist.values };
    renderScoringControls();
  });

  presetsWrap.addEventListener("change", (event) => {
    const radio = event.target.closest("input[name='scoring-preset']");
    if (!radio) return;
    state.scoringPreset = radio.value;
    state.scores = { ...scoringModes[state.scoringClass].presets[radio.value].values };
    renderScoringControls();
  });

  slidersContainer.addEventListener("input", (event) => {
    const input = event.target.closest("[data-score-id]");
    if (!input) return;
    const id = input.dataset.scoreId;
    const evt = scoringModes[state.scoringClass].events.find((item) => item.id === id);
    if (!evt) return;
    state.scores[id] = Number(input.value);
    document.getElementById(`val-${id}`).textContent = `${state.scores[id]} / ${evt.maxPoints}`;
    updateScoreboard();
  });

  renderScoringControls();
}

function initClassComparator() {
  const selector = document.getElementById("class-selector");
  const output = document.getElementById("regs-output");

  function renderClass(classKey) {
    const data = classRegulations[classKey];
    output.innerHTML = `
      <div class="regs-head">
        <h4 class="row-title">${escapeHtml(data.title)}</h4>
        <p class="prose prose-dark">${escapeHtml(data.subtitle)}</p>
      </div>
      <table class="regs-table">
        <thead>
          <tr>
            <th>Regulation area</th>
            <th>Verified limit</th>
            <th>Inspection detail</th>
          </tr>
        </thead>
        <tbody>
          ${data.specs
            .map(
              (spec) => `
              <tr>
                <td>${escapeHtml(spec.label)}</td>
                <td class="regs-value">${escapeHtml(spec.value)}</td>
                <td class="prose-dark">${escapeHtml(spec.note)}</td>
              </tr>
            `
            )
            .join("")}
        </tbody>
      </table>
    `;
  }

  selector.addEventListener("change", (event) => {
    const radio = event.target.closest("input[name='vehicle-class']");
    if (!radio) return;
    state.activeClass = radio.value;
    renderClass(state.activeClass);
  });

  renderClass(state.activeClass);
}

function initScrutineeringLab() {
  const listEl = document.getElementById("scrutineering-list");
  listEl.innerHTML = scrutineeringStages
    .map(
      (stage) => `
      <article class="stage-item">
        <div class="stage-top">
          <h4 class="row-title">${escapeHtml(stage.name)}</h4>
          <span class="stage-threshold">${escapeHtml(stage.threshold)}</span>
        </div>
        <p class="prose prose-dark">${escapeHtml(stage.detail)}</p>
      </article>
    `
    )
    .join("");

  const btn = document.getElementById("egress-btn");
  const clockEl = document.getElementById("egress-clock");
  const statusEl = document.getElementById("egress-status");
  const bestEl = document.getElementById("egress-best");

  function tick() {
    if (!state.egress.running) return;
    const elapsed = (performance.now() - state.egress.startTime) / 1000;
    clockEl.textContent = `${elapsed.toFixed(2)} s`;
    if (elapsed > 5.0) {
      statusEl.textContent = "Over the 5.00 s limit. Press stop when both feet touch down.";
    }
    state.egress.rafId = requestAnimationFrame(tick);
  }

  btn.addEventListener("click", () => {
    if (!state.egress.running) {
      state.egress.running = true;
      state.egress.startTime = performance.now();
      btn.textContent = "Feet on pavement (stop)";
      statusEl.textContent = "Release wheel, unbuckle harness, and clear the cockpit under 5.00 s.";
      state.egress.rafId = requestAnimationFrame(tick);
    } else {
      state.egress.running = false;
      cancelAnimationFrame(state.egress.rafId);
      const elapsed = (performance.now() - state.egress.startTime) / 1000;
      clockEl.textContent = `${elapsed.toFixed(2)} s`;
      btn.textContent = "Start egress run";

      if (elapsed <= 5.0) {
        statusEl.textContent = `Pass: Cleared cockpit in ${elapsed.toFixed(2)} s under the 5.00 s rule.`;
      } else {
        statusEl.textContent = `Retest required: ${elapsed.toFixed(2)} s exceeds the 5.00 s Formula Student limit.`;
      }

      if (state.egress.best === null || elapsed < state.egress.best) {
        state.egress.best = elapsed;
        bestEl.textContent = `${elapsed.toFixed(2)} s`;
      }
    }
  });
}

/* Tab 4: News & Events (Activities Pass + Dispatches + Aero Lab + Noticeboard) */
function initActivities() {
  const filterWrap = document.getElementById("activity-filters");
  const listEl = document.getElementById("activities-list");
  const selectedEl = document.getElementById("pass-selected-list");
  const form = document.getElementById("activity-pass-form");
  const feedback = document.getElementById("pass-feedback");

  function renderSelectedPass() {
    const chosen = involvementActivities.filter((a) => state.selectedActivities.includes(a.id));
    if (chosen.length === 0) {
      selectedEl.innerHTML = `<li class="meta-text">No events selected yet. Check any event on the left to add it.</li>`;
      return;
    }
    selectedEl.innerHTML = chosen
      .map((item) => `<li>${escapeHtml(item.title)}<div class="meta-text">${escapeHtml(item.window)}</div></li>`)
      .join("");
  }

  function renderActivities() {
    const filtered =
      state.activeActivityFilter === "all"
        ? involvementActivities
        : involvementActivities.filter((a) => a.category === state.activeActivityFilter);

    listEl.innerHTML = filtered
      .map((act) => {
        const checked = state.selectedActivities.includes(act.id);
        return `
          <article class="activity-item">
            <p class="activity-meta">${escapeHtml(act.category)} · ${escapeHtml(act.window)}</p>
            <h4 class="row-title">${escapeHtml(act.title)}</h4>
            <p class="meta-text">${escapeHtml(act.venue)} · ${escapeHtml(act.audience)}</p>
            <p class="prose">${escapeHtml(act.summary)}</p>
            <ul class="activity-highlights">
              ${act.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
            <div class="activity-footer">
              <label class="rsvp-check">
                <input type="checkbox" data-activity-toggle="${act.id}" ${checked ? "checked" : ""}>
                <span>${checked ? "Included in your campus pass" : "Add to my campus pass"}</span>
              </label>
            </div>
          </article>
        `;
      })
      .join("");
  }

  filterWrap.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-activity-filter]");
    if (!btn) return;
    state.activeActivityFilter = btn.dataset.activityFilter;
    filterWrap.querySelectorAll("[data-activity-filter]").forEach((tab) => {
      const active = tab.dataset.activityFilter === state.activeActivityFilter;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    renderActivities();
  });

  listEl.addEventListener("change", (event) => {
    const input = event.target.closest("[data-activity-toggle]");
    if (!input) return;
    const id = input.dataset.activityToggle;
    if (input.checked) {
      if (!state.selectedActivities.includes(id)) state.selectedActivities.push(id);
    } else {
      state.selectedActivities = state.selectedActivities.filter((item) => item !== id);
    }
    saveJson(STORAGE_ACTIVITIES_KEY, state.selectedActivities);
    renderActivities();
    renderSelectedPass();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = String(document.getElementById("pass-name").value || "").trim();
    const batch = String(document.getElementById("pass-batch").value || "").trim();

    if (!name || state.selectedActivities.length === 0) {
      feedback.className = "form-feedback";
      feedback.textContent = "Enter your name and select at least one Peradeniya event.";
      return;
    }

    const code = `OR-ACT-${Math.floor(1000 + Math.random() * 9000)}`;
    feedback.className = "form-feedback is-success";
    feedback.textContent = `Pass ${code} saved for ${name} (${batch}) across ${state.selectedActivities.length} selected club events. Present this reference at the Automotive Society desk.`;
  });

  renderActivities();
  renderSelectedPass();
}

function initPaddock() {
  const filterWrap = document.getElementById("article-filters");
  const feedEl = document.getElementById("articles-feed");

  function renderArticles() {
    const filtered =
      state.activeArticleFilter === "all"
        ? paddockArticles
        : paddockArticles.filter((a) => a.category === state.activeArticleFilter);

    feedEl.innerHTML = filtered
      .map((article, idx) => {
        if (idx === 0 && article.image) {
          return `
            <article class="article-feature">
              <img src="${escapeHtml(article.image)}" alt="${escapeHtml(article.imageAlt)}" width="1280" height="720" loading="lazy">
              <p class="article-meta">${escapeHtml(article.category)} · ${escapeHtml(article.date)} · ${escapeHtml(article.readTime)}</p>
              <button type="button" class="article-title-btn" data-open-article="${article.id}">${escapeHtml(article.title)}</button>
              <p class="prose">${escapeHtml(article.excerpt)}</p>
              <button type="button" class="text-action" data-open-article="${article.id}">Read technical dispatch</button>
            </article>
          `;
        }
        return `
          <article class="article-row">
            <p class="article-meta">${escapeHtml(article.category)} · ${escapeHtml(article.date)} · ${escapeHtml(article.readTime)}</p>
            <button type="button" class="article-title-btn" data-open-article="${article.id}">${escapeHtml(article.title)}</button>
            <p class="prose">${escapeHtml(article.excerpt)}</p>
            <button type="button" class="text-action" data-open-article="${article.id}">Read technical dispatch</button>
          </article>
        `;
      })
      .join("");
  }

  filterWrap.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-article-filter]");
    if (!btn) return;
    state.activeArticleFilter = btn.dataset.articleFilter;
    filterWrap.querySelectorAll("[data-article-filter]").forEach((tab) => {
      const active = tab.dataset.articleFilter === state.activeArticleFilter;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    renderArticles();
  });

  feedEl.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-article]");
    if (!trigger) return;
    openArticleDrawer(trigger.dataset.openArticle);
  });

  renderArticles();
  initAeroComparator();
  initNoticeboard();
}

function initAeroComparator() {
  const toggleWrap = document.getElementById("aero-mode-toggle");
  const frontFlap = document.getElementById("front-wing-flap");
  const rearFlap = document.getElementById("rear-wing-flap");
  const stream1 = document.getElementById("aero-stream-1");
  const stream2 = document.getElementById("aero-stream-2");
  const stream3 = document.getElementById("aero-stream-3");
  const readouts = document.getElementById("aero-readouts");

  const modes = {
    corner: {
      frontTransform: "translate(118, 152) rotate(-28)",
      rearTransform: "translate(646, 98) rotate(-34)",
      streams: [
        "M24 114 C 130 114, 180 72, 340 66 C 480 60, 570 44, 725 22",
        "M24 142 C 150 142, 220 102, 380 98 C 510 95, 595 76, 725 56",
        "M24 168 C 190 168, 320 170, 520 162 C 600 156, 650 132, 725 118"
      ],
      metrics: [
        { label: "Wing planes", value: "High-angle Corner mode" },
        { label: "Hybrid balance", value: "MGU-K braking harvest (up to 9 MJ/lap)" },
        { label: "Engineering priority", value: "Peak front and rear tire load" }
      ]
    },
    straight: {
      frontTransform: "translate(118, 152) rotate(-4)",
      rearTransform: "translate(646, 98) rotate(-3)",
      streams: [
        "M24 114 C 160 112, 280 100, 440 96 C 560 93, 640 90, 725 88",
        "M24 142 C 170 140, 290 124, 440 120 C 560 118, 640 116, 725 114",
        "M24 168 C 200 168, 350 168, 520 164 C 600 162, 665 160, 725 158"
      ],
      metrics: [
        { label: "Wing planes", value: "Low-drag Straight mode" },
        { label: "Hybrid balance", value: "Up to 350 kW MGU-K plus ~400 kW ICE" },
        { label: "Engineering priority", value: "Minimum drag and energy conservation" }
      ]
    }
  };

  function renderAeroMode(modeKey) {
    const cfg = modes[modeKey];
    const aeroSvg = document.getElementById("f1-aero-svg");
    if (aeroSvg) aeroSvg.classList.toggle("is-straight", modeKey === "straight");
    frontFlap.setAttribute("transform", cfg.frontTransform);
    rearFlap.setAttribute("transform", cfg.rearTransform);
    stream1.setAttribute("d", cfg.streams[0]);
    stream2.setAttribute("d", cfg.streams[1]);
    stream3.setAttribute("d", cfg.streams[2]);

    readouts.innerHTML = cfg.metrics
      .map(
        (m) => `
        <div>
          <span class="meta-text">${escapeHtml(m.label)}</span>
          <span class="aero-metric-val">${escapeHtml(m.value)}</span>
        </div>
      `
      )
      .join("");
  }

  toggleWrap.addEventListener("change", (event) => {
    const radio = event.target.closest("input[name='aero-mode']");
    if (!radio) return;
    state.aeroMode = radio.value;
    renderAeroMode(state.aeroMode);
  });

  renderAeroMode(state.aeroMode);
}

function initNoticeboard() {
  const filters = document.getElementById("notice-filters");
  const listEl = document.getElementById("noticeboard-list");

  function renderNotices() {
    const items =
      state.activeNoticeFilter === "all"
        ? paddockNotices
        : paddockNotices.filter((n) => n.status === state.activeNoticeFilter);

    listEl.innerHTML = items
      .map((notice) => {
        const saved = state.savedNotices.includes(notice.id);
        return `
          <article class="notice-item">
            <p class="meta-text">${escapeHtml(notice.category)} · ${escapeHtml(notice.date)}</p>
            <h4 class="row-title">${escapeHtml(notice.title)}</h4>
            <p class="notice-venue">${escapeHtml(notice.venue)}</p>
            <p class="prose">${escapeHtml(notice.summary)}</p>
            <label class="reminder-toggle">
              <input type="checkbox" data-notice-save="${notice.id}" ${saved ? "checked" : ""}>
              <span>${saved ? "Saved to your reminders" : "Save reminder"}</span>
            </label>
          </article>
        `;
      })
      .join("");
  }

  filters.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-notice-filter]");
    if (!btn) return;
    state.activeNoticeFilter = btn.dataset.noticeFilter;
    filters.querySelectorAll("[data-notice-filter]").forEach((tab) => {
      const active = tab.dataset.noticeFilter === state.activeNoticeFilter;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    renderNotices();
  });

  listEl.addEventListener("change", (event) => {
    const checkbox = event.target.closest("[data-notice-save]");
    if (!checkbox) return;
    const id = checkbox.dataset.noticeSave;
    if (checkbox.checked) {
      if (!state.savedNotices.includes(id)) state.savedNotices.push(id);
    } else {
      state.savedNotices = state.savedNotices.filter((item) => item !== id);
    }
    saveJson(STORAGE_NOTICES_KEY, state.savedNotices);
    renderNotices();
  });

  renderNotices();
}

/* Tab 6: Join Our Team (Recruitment Handbook 2025/2026) */
function initRecruitment() {
  const routerCard = document.getElementById("recruitment-router-card");
  if (clubMeta.recruitmentFormUrl) {
    routerCard.innerHTML = `
      <p class="eyebrow-tag eyebrow-dark">University of Peradeniya Intake</p>
      <h3 class="row-title">Apply via our official Google Form</h3>
      <p class="prose prose-dark">Have your PDF CV and project portfolio link ready before launching the official recruitment questionnaire.</p>
      <a href="${escapeHtml(clubMeta.recruitmentFormUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary">${escapeHtml(clubMeta.recruitmentFormLabel)}</a>
    `;
  } else {
    routerCard.innerHTML = `
      <p class="eyebrow-tag eyebrow-dark">University of Peradeniya Intake</p>
      <h3 class="row-title">Direct student application route</h3>
      <p class="prose prose-dark">Prepare your PDF CV, simulation or design portfolio, and FS Rulebook study notes. Use the intake form below or drop a live Google Form URL into data/clubData.js to route students externally.</p>
      <a href="#uop-apply-form-wrap" class="btn-primary">Jump to UoP application form</a>
    `;
  }

  document.getElementById("application-steps").innerHTML = applicationSteps
    .map(
      (item) => `
      <li class="process-card">
        <span class="process-num tabular">${escapeHtml(item.step)}</span>
        <h4 class="row-title">${escapeHtml(item.title)}</h4>
        <p class="meta-text">${escapeHtml(item.detail)}</p>
      </li>
    `
    )
    .join("");

  const roleSelect = document.getElementById("rec-role");
  roleSelect.innerHTML = `
    <option value="">Select open position</option>
    ${openPositions
      .map((p) => `<option value="${escapeHtml(p.title)}">${escapeHtml(p.title)} (${escapeHtml(p.positionsLabel)})</option>`)
      .join("")}
    <option value="General Volunteer Intake (E/24 to E/25)">General Volunteer Intake (E/24 to E/25)</option>
  `;

  const filterWrap = document.getElementById("position-filters");
  const listEl = document.getElementById("positions-list");
  const detailEl = document.getElementById("position-detail-panel");

  function renderPositions() {
    const filtered =
      state.activePosFilter === "all"
        ? openPositions
        : openPositions.filter((p) => p.group === state.activePosFilter);

    if (!filtered.some((p) => p.id === state.activePositionId) && filtered.length > 0) {
      state.activePositionId = filtered[0].id;
    }

    listEl.innerHTML = filtered
      .map((pos) => {
        const active = pos.id === state.activePositionId;
        return `
          <button
            type="button"
            class="position-row-btn ${active ? "is-active" : ""}"
            role="option"
            aria-selected="${active}"
            data-pos-id="${pos.id}"
          >
            <span class="pos-row-main">
              <span class="pos-row-title">${escapeHtml(pos.title)}</span>
              <span class="meta-text">${escapeHtml(pos.degree)}</span>
            </span>
            <span class="pos-count-badge tabular">${pos.positions} open</span>
          </button>
        `;
      })
      .join("");

    const selected = filtered.find((p) => p.id === state.activePositionId) || filtered[0];
    if (!selected) return;

    detailEl.innerHTML = `
      <div class="pos-detail-head">
        <div>
          <p class="division-meta-line">${escapeHtml(selected.group)} · ${escapeHtml(selected.positionsLabel)}</p>
          <h4 class="pos-detail-title">${escapeHtml(selected.title)}</h4>
        </div>
        <button type="button" class="btn-primary pos-apply-btn" data-apply-role="${escapeHtml(selected.title)}">Apply for this role</button>
      </div>
      <div class="pos-meta-bar">
        <span><strong>Eligibility:</strong> ${escapeHtml(selected.degree)}</span>
        <span><strong>Commitment:</strong> ${escapeHtml(selected.commitment)}</span>
      </div>
      <div class="pos-columns">
        <div>
          <h5 class="row-title">What you will do</h5>
          <ul class="pos-bullet-list">
            ${selected.responsibilities.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
          </ul>
        </div>
        <div>
          <h5 class="row-title">Preferred skills</h5>
          <ul class="pos-bullet-list">
            ${selected.skills.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;
  }

  filterWrap.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-pos-filter]");
    if (!btn) return;
    state.activePosFilter = btn.dataset.posFilter;
    filterWrap.querySelectorAll("[data-pos-filter]").forEach((tab) => {
      const active = tab.dataset.posFilter === state.activePosFilter;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    renderPositions();
  });

  listEl.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-pos-id]");
    if (!btn) return;
    state.activePositionId = btn.dataset.posId;
    renderPositions();
  });

  detailEl.addEventListener("click", (event) => {
    const applyBtn = event.target.closest("[data-apply-role]");
    if (!applyBtn) return;
    const roleTitle = applyBtn.dataset.applyRole;
    roleSelect.value = roleTitle;
    const formWrap = document.getElementById("uop-apply-form-wrap");
    formWrap.scrollIntoView({ behavior: "smooth", block: "start" });
    document.getElementById("rec-name").focus({ preventScroll: true });
  });

  const form = document.getElementById("recruit-form");
  const feedback = document.getElementById("recruit-feedback");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const dept = String(formData.get("department") || "").trim();
    const role = String(formData.get("role") || "").trim();

    if (!name || !email || !dept || !role) {
      feedback.className = "form-feedback";
      feedback.textContent = "Please complete your full name, university email, department, and target open position.";
      return;
    }

    const code = `OR-REC-${Math.floor(1000 + Math.random() * 9000)}`;
    feedback.className = "form-feedback is-success";
    feedback.textContent = `Application draft ${code} prepared for ${name} (${dept}) targeting ${role}. Keep your PDF CV and FS Rulebook notes ready for first-stage CV screening.`;
    form.reset();
  });

  renderPositions();
}

/* Tab 7: Partners & Be a Partner */
function initPartners() {
  document.getElementById("past-partners-grid").innerHTML = partnerRecords.pastAndBarter
    .map(
      (p) => `
      <article class="partner-card">
        <p class="division-meta-line">${escapeHtml(p.type)}</p>
        <h4 class="row-title">${escapeHtml(p.name)}</h4>
        <p class="meta-text">${escapeHtml(p.detail)}</p>
      </article>
    `
    )
    .join("");

  document.getElementById("partner-tracks-list").innerHTML = partnerRecords.partnershipTracks
    .map(
      (tr) => `
      <div class="detail-row">
        <span class="row-title">${escapeHtml(tr.tier)}</span>
        <span class="prose">${escapeHtml(tr.benefit)}</span>
      </div>
    `
    )
    .join("");

  document.getElementById("sponsor-tranches-list").innerHTML = partnerRecords.tranches
    .map(
      (t) => `
      <div class="detail-row">
        <span class="meta-text">${escapeHtml(t.phase)}</span>
        <span>${escapeHtml(t.detail)}</span>
      </div>
    `
    )
    .join("");

  const form = document.getElementById("partner-form");
  const feedback = document.getElementById("partner-feedback");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const org = String(formData.get("org") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const track = String(formData.get("track") || "").trim();

    if (!org || !email) {
      feedback.className = "form-feedback";
      feedback.textContent = "Please enter your organization name and contact email.";
      return;
    }

    const ref = `OR-PTR-${Math.floor(1000 + Math.random() * 9000)}`;
    feedback.className = "form-feedback is-success";
    feedback.textContent = `Partnership request ${ref} logged for ${org} (${track}). Our CEO and Marketing & Finance leads will reply at ${email} or via ${clubMeta.contactEmail}.`;
    form.reset();
  });
}

/* Tab 9: Official Storefront & Bag */
function initMerch() {
  const filters = document.getElementById("merch-filters");
  const gridEl = document.getElementById("merch-grid");

  function renderMerch() {
    const items =
      state.activeMerchFilter === "all"
        ? merchItems
        : merchItems.filter((item) => item.category === state.activeMerchFilter);

    const cardsHtml = items
      .map(
        (item) => `
        <article class="merch-item" data-merch-card="${item.id}">
          <button
            type="button"
            class="merch-media-btn"
            data-preview-src="${escapeHtml(item.image)}"
            data-preview-title="${escapeHtml(item.name)} (front and back)"
            aria-label="Inspect full front and back render of ${escapeHtml(item.name)}"
          >
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt)}" width="1024" height="682" decoding="async">
          </button>

          <div class="merch-info">
            <p class="division-meta-line">${escapeHtml(item.edition)}</p>
            <div class="merch-title-row">
              <h3 class="row-title">${escapeHtml(item.name)}</h3>
              <span class="merch-price">${formatLkr(item.price)}</span>
            </div>
            <p class="meta-text">${escapeHtml(item.fabric)} · ${escapeHtml(item.fit)}</p>
            <p class="prose">${escapeHtml(item.description)}</p>

            <div class="merch-controls">
              <div class="size-field">
                <label for="size-${item.id}">Select size</label>
                <select id="size-${item.id}" data-size-select="${item.id}">
                  ${item.sizes
                    .map((s) => `<option value="${s}" ${s === "M" ? "selected" : ""}>${s}</option>`)
                    .join("")}
                </select>
              </div>
              <button
                type="button"
                class="text-action"
                data-preview-src="${escapeHtml(item.image)}"
                data-preview-title="${escapeHtml(item.name)} (front and back)"
              >Zoom front and back</button>
            </div>

            <button type="button" class="merch-add-btn" data-add-merch="${item.id}">Add to kit bag</button>
          </div>
        </article>
      `
      )
      .join("");

    const campaignPanelHtml =
      state.activeMerchFilter === "all"
        ? `
        <aside class="merch-campaign-panel" aria-label="FSUK 2027 phased apparel fundraising model">
          <p class="division-meta-line" style="color: var(--accent-cyan);">Self-funding campus apparel model · ${escapeHtml(merchBatchPlan.window)}</p>
          <h3 class="row-title">Low-risk phased batch drops supporting FSUK 2027</h3>
          <p class="prose">${escapeHtml(merchBatchPlan.auditNote)}</p>

          <div class="batch-rows">
            <div class="batch-row">
              <span>Batch 1 pilot release</span>
              <span class="batch-val">${merchBatchPlan.pilotUnits} shirts</span>
            </div>
            <div class="batch-row">
              <span>Batch 2 and 3 base target</span>
              <span class="batch-val">${merchBatchPlan.baseUnits} shirts total</span>
            </div>
            <div class="batch-row">
              <span>Confirmed-demand stretch</span>
              <span class="batch-val">${merchBatchPlan.stretchUnits} shirts max</span>
            </div>
            <div class="batch-row">
              <span>Fan pilot tier</span>
              <span class="batch-val">${formatLkr(merchBatchPlan.pilotPriceLkr)} (${formatLkr(merchBatchPlan.netSupportPerFanShirt)} club net)</span>
            </div>
          </div>

          <p class="meta-text">Handover via the Automotive Society Desk at Faculty of Engineering, Peradeniya (free) or islandwide courier (+ LKR 650). Pricing can be adjusted anytime in data/clubData.js.</p>
        </aside>
      `
        : "";

    gridEl.innerHTML = cardsHtml + campaignPanelHtml;
  }

  filters.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-merch-filter]");
    if (!btn) return;
    state.activeMerchFilter = btn.dataset.merchFilter;
    filters.querySelectorAll("[data-merch-filter]").forEach((tab) => {
      const active = tab.dataset.merchFilter === state.activeMerchFilter;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    renderMerch();
  });

  gridEl.addEventListener("click", (event) => {
    const addBtn = event.target.closest("[data-add-merch]");
    if (!addBtn) return;
    const id = addBtn.dataset.addMerch;
    const item = merchItems.find((m) => m.id === id);
    if (!item) return;

    const card = gridEl.querySelector(`[data-merch-card="${id}"]`);
    const selectedSize = card.querySelector(`[data-size-select="${id}"]`)?.value || "M";
    const colorName = item.colors[0].name;

    addToBag(item, colorName, selectedSize);
    openBagDrawer();
  });

  renderMerch();
  syncBagBadge();
}

function addToBag(item, color, size) {
  const key = `${item.id}__${color}__${size}`;
  const existing = state.bag.find((entry) => entry.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({
      key,
      id: item.id,
      name: item.name,
      image: item.image,
      price: item.price,
      color,
      size,
      qty: 1
    });
  }
  state.lastReceipt = null;
  saveJson(STORAGE_BAG_KEY, state.bag);
  syncBagBadge();
}

function syncBagBadge() {
  const count = state.bag.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("bag-count").textContent = String(count);
}

/* Tab 8: Contact Form */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("contact-feedback");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const topic = String(formData.get("topic") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !message) {
      feedback.className = "form-feedback";
      feedback.textContent = "Please complete your name, email address, and message.";
      return;
    }

    const code = `OR-MSG-${Math.floor(1000 + Math.random() * 9000)}`;
    feedback.className = "form-feedback is-success";
    feedback.textContent = `Message ${code} recorded under ${topic} for ${name}. For urgent requests, email ${clubMeta.contactEmail} directly.`;
    form.reset();
  });
}

/* Drawers & Media Lightbox */
let activeOverlay = null;

function openOverlay(el) {
  const backdrop = document.getElementById("drawer-backdrop");
  closeAllOverlays();
  activeOverlay = el;
  backdrop.hidden = false;
  el.hidden = false;
  document.body.style.overflow = "hidden";
  const closeBtn = el.querySelector("[data-close-drawer]");
  if (closeBtn) closeBtn.focus();
}

function closeAllOverlays() {
  document.getElementById("drawer-backdrop").hidden = true;
  document.getElementById("article-drawer").hidden = true;
  document.getElementById("bag-drawer").hidden = true;
  document.getElementById("media-modal").hidden = true;
  document.body.style.overflow = "";
  activeOverlay = null;
}

function openMediaPreview(src, title) {
  document.getElementById("media-modal-title").textContent = title;
  document.getElementById("media-modal-body").innerHTML = `
    <img src="${escapeHtml(src)}" alt="${escapeHtml(title)}">
  `;
  openOverlay(document.getElementById("media-modal"));
}

function openArticleDrawer(articleId) {
  const article = paddockArticles.find((a) => a.id === articleId);
  if (!article) return;

  document.getElementById("article-drawer-meta").textContent =
    `${article.category} · ${article.date} · ${article.readTime}`;

  const bodyEl = document.getElementById("article-drawer-body");
  bodyEl.innerHTML = `
    <h2 class="drawer-article-title" id="article-drawer-title">${escapeHtml(article.title)}</h2>
    ${
      article.image
        ? `<img src="${escapeHtml(article.image)}" alt="${escapeHtml(article.imageAlt)}" width="1280" height="720">`
        : ""
    }
    <ul class="drawer-takeaways">
      ${article.takeaways.map((point) => `<li>${escapeHtml(point)}</li>`).join("")}
    </ul>
    ${article.body.map((para) => `<p class="prose">${escapeHtml(para)}</p>`).join("")}
  `;

  openOverlay(document.getElementById("article-drawer"));
}

function renderBagDrawer() {
  const bodyEl = document.getElementById("bag-drawer-body");

  if (state.lastReceipt) {
    bodyEl.innerHTML = `
      <div class="order-receipt">
        <p class="division-meta-line">Reservation reference ${escapeHtml(state.lastReceipt.code)}</p>
        <h3 class="row-title">Pre-order summary ready for club confirmation</h3>
        <p class="prose">${escapeHtml(state.lastReceipt.summary)}</p>
        <p class="meta-text">Handover option: ${escapeHtml(state.lastReceipt.deliveryLabel)}</p>
        <p class="row-title tabular">Total due: ${formatLkr(state.lastReceipt.total)}</p>
      </div>
      <button type="button" class="btn-primary" id="copy-receipt-btn">Copy order summary</button>
      <p class="meta-text" id="copy-status"></p>
    `;

    document.getElementById("copy-receipt-btn").addEventListener("click", async () => {
      const text = `Optimum Racing Merch Pre-Order (${state.lastReceipt.code}): ${state.lastReceipt.summary} | ${state.lastReceipt.deliveryLabel} | Total ${formatLkr(state.lastReceipt.total)}`;
      const status = document.getElementById("copy-status");
      try {
        await navigator.clipboard.writeText(text);
        status.textContent = "Copied to clipboard. Share this reference with the Marketing and Finance team.";
      } catch {
        status.textContent = text;
      }
    });
    return;
  }

  if (state.bag.length === 0) {
    bodyEl.innerHTML = `
      <p class="prose">Your kit bag is currently empty. Select a size on our official Automotive Society jersey or Optimum Racing polos to reserve team apparel.</p>
      <a href="#store" class="btn-primary" data-close-drawer>Browse official store</a>
    `;
    return;
  }

  const subtotal = state.bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  const courierFee = state.deliveryMethod === "courier" ? 650 : 0;
  const grandTotal = subtotal + courierFee;

  bodyEl.innerHTML = `
    <div>
      ${state.bag
        .map(
          (item) => `
          <div class="bag-item">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" width="96" height="64">
            <div>
              <p class="row-title">${escapeHtml(item.name)}</p>
              <p class="meta-text">${escapeHtml(item.color)} · Size ${escapeHtml(item.size)}</p>
              <p class="meta-text tabular">${formatLkr(item.price)} each</p>
              <div class="bag-item-actions">
                <div class="qty-control" aria-label="Adjust quantity">
                  <button type="button" class="qty-btn" data-qty-delta="-1" data-qty-key="${escapeHtml(item.key)}" aria-label="Decrease quantity">-</button>
                  <span class="qty-val">${item.qty}</span>
                  <button type="button" class="qty-btn" data-qty-delta="1" data-qty-key="${escapeHtml(item.key)}" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="text-action" data-remove-key="${escapeHtml(item.key)}">Remove</button>
              </div>
            </div>
          </div>
        `
        )
        .join("")}
    </div>

    <div class="bag-summary">
      <div class="form-field">
        <label for="bag-delivery">Handover option</label>
        <select id="bag-delivery">
          <option value="pickup" ${state.deliveryMethod === "pickup" ? "selected" : ""}>Automotive Society Desk, Peradeniya (Free)</option>
          <option value="courier" ${state.deliveryMethod === "courier" ? "selected" : ""}>Islandwide courier delivery (+ LKR 650)</option>
        </select>
      </div>

      <div class="bag-total-row tabular">
        <span>Estimated total</span>
        <span>${formatLkr(grandTotal)}</span>
      </div>

      <p class="meta-text">Generates an audited club pre-order reference for our phased FSUK 2027 apparel batch.</p>

      <button type="button" class="btn-primary" id="reserve-order-btn">Reserve team pre-order</button>
    </div>
  `;

  bodyEl.querySelectorAll("[data-qty-delta]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.qtyKey;
      const delta = Number(btn.dataset.qtyDelta);
      const target = state.bag.find((entry) => entry.key === key);
      if (!target) return;
      target.qty += delta;
      if (target.qty <= 0) {
        state.bag = state.bag.filter((entry) => entry.key !== key);
      }
      saveJson(STORAGE_BAG_KEY, state.bag);
      syncBagBadge();
      renderBagDrawer();
    });
  });

  bodyEl.querySelectorAll("[data-remove-key]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.removeKey;
      state.bag = state.bag.filter((entry) => entry.key !== key);
      saveJson(STORAGE_BAG_KEY, state.bag);
      syncBagBadge();
      renderBagDrawer();
    });
  });

  const deliverySelect = document.getElementById("bag-delivery");
  if (deliverySelect) {
    deliverySelect.addEventListener("change", () => {
      state.deliveryMethod = deliverySelect.value;
      renderBagDrawer();
    });
  }

  const reserveBtn = document.getElementById("reserve-order-btn");
  if (reserveBtn) {
    reserveBtn.addEventListener("click", () => {
      const code = `OR-PDN-${Math.floor(1000 + Math.random() * 9000)}`;
      const summary = state.bag
        .map((item) => `${item.qty}x ${item.name} (${item.size})`)
        .join(", ");
      const deliveryLabel =
        state.deliveryMethod === "courier"
          ? "Islandwide courier delivery"
          : clubMeta.pickupLocation;
      state.lastReceipt = {
        code,
        summary,
        deliveryLabel,
        total: grandTotal
      };
      state.bag = [];
      saveJson(STORAGE_BAG_KEY, state.bag);
      syncBagBadge();
      renderBagDrawer();
    });
  }
}

function openBagDrawer() {
  renderBagDrawer();
  openOverlay(document.getElementById("bag-drawer"));
}

function initOverlays() {
  document.getElementById("open-bag-btn").addEventListener("click", openBagDrawer);
  document.getElementById("drawer-backdrop").addEventListener("click", closeAllOverlays);

  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-close-drawer]")) {
      closeAllOverlays();
      return;
    }
    const previewTrigger = event.target.closest("[data-preview-src]");
    if (previewTrigger) {
      openMediaPreview(previewTrigger.dataset.previewSrc, previewTrigger.dataset.previewTitle || "Visual preview");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && activeOverlay) {
      closeAllOverlays();
    }
  });
}

/* Formula Car Launch Intro, Scroll-Linked Circuit Guide & Motorsport Motion */
let replayLaunchSequence = () => {};

function initLaunchIntro() {
  const overlay = document.getElementById("car-launch-overlay");
  const skipBtn = document.getElementById("launch-skip-btn");
  if (!overlay) return;

  let timers = [];

  function clearTimers() {
    timers.forEach((t) => clearTimeout(t));
    timers = [];
  }

  function finishIntro() {
    clearTimers();
    document.body.classList.add("hero-revealed");
    overlay.classList.add("is-fading");
    const t = setTimeout(() => {
      overlay.classList.remove("is-active", "is-driving", "is-fading");
      overlay.setAttribute("aria-hidden", "true");
    }, 280);
    timers.push(t);
  }

  function playIntro() {
    clearTimers();
    document.body.classList.add("hero-anim-ready");
    document.body.classList.remove("hero-revealed");
    overlay.classList.remove("is-driving", "is-fading");
    overlay.classList.add("is-active");
    overlay.setAttribute("aria-hidden", "false");

    // Force style recalculation so CSS animations restart cleanly on replay
    void overlay.offsetWidth;
    overlay.classList.add("is-driving");

    timers.push(
      setTimeout(() => {
        document.body.classList.add("hero-revealed");
      }, 1520)
    );

    timers.push(
      setTimeout(() => {
        finishIntro();
      }, 1880)
    );
  }

  replayLaunchSequence = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    playIntro();
  };

  if (skipBtn) {
    skipBtn.addEventListener("click", finishIntro);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && overlay.classList.contains("is-active")) {
      finishIntro();
    }
  });

  // Skip auto-intro only if landing directly on a deep section anchor
  const deepHash = window.location.hash && window.location.hash !== "#top";
  if (deepHash) {
    document.body.classList.add("hero-revealed");
  } else {
    playIntro();
  }
}

function initTrackGuide() {
  const guideEl = document.getElementById("track-guide");
  const progressPath = document.getElementById("track-rail-progress");
  const waypointsEl = document.getElementById("track-waypoints");
  const carMarker = document.getElementById("track-car-marker");
  const toastEl = document.getElementById("track-toast");
  const toastCode = document.getElementById("track-toast-code");
  const toastTitle = document.getElementById("track-toast-title");
  const toastTip = document.getElementById("track-toast-tip");
  const tourBtn = document.getElementById("guided-tour-btn");
  const tourLabel = document.getElementById("guided-tour-label");
  const heroTourBtn = document.getElementById("hero-guided-lap-btn");
  const replayBtn = document.getElementById("replay-launch-btn");
  const mobileFill = document.getElementById("mobile-track-fill");
  const mobileCar = document.getElementById("mobile-track-car");

  if (!guideEl || !progressPath || !waypointsEl || !carMarker) return;

  const sectors = [
    { id: "top", code: "S01", label: "Who we are", tip: "Optimum Racing · Built on dreams at Peradeniya" },
    { id: "story", code: "S02", label: "Digital twin", tip: "Explore our EV concept blueprint and 6 career benefits" },
    { id: "team", code: "S03", label: "Our team", tip: "64 members, FS org chart, mentors, and recruiter boards" },
    { id: "achievements", code: "S04", label: "Achievements", tip: "2024 Pi-EV 45-page EDP and verified milestones" },
    { id: "competitions", code: "S05", label: "Competitions", tip: "FSUK 2027 gates and 1,000-pt rulebook simulator" },
    { id: "news", code: "S06", label: "News & events", tip: "Campus involvement pass, F1 tech, and active aero lab" },
    { id: "join", code: "S07", label: "Join our team", tip: "29 open roles across 13 teams from the Handbook" },
    { id: "partners", code: "S08", label: "Partners", tip: "30/40/30 audited tranches and Be a Partner inquiry" },
    { id: "store", code: "S09", label: "Official store", tip: "Official jerseys, polos, and team pre-order bag" },
    { id: "contact", code: "S10", label: "Contact", tip: "Reach the Automotive Society desk at Peradeniya" }
  ];

  const totalLen = progressPath.getTotalLength();
  progressPath.style.strokeDasharray = String(totalLen);
  progressPath.style.strokeDashoffset = String(totalLen);

  waypointsEl.innerHTML = sectors
    .map((sec, idx) => {
      const frac = idx / (sectors.length - 1);
      const pt = progressPath.getPointAtLength(totalLen * frac);
      return `
        <button
          type="button"
          class="track-node-btn ${idx === 0 ? "is-active" : ""}"
          style="left:${pt.x.toFixed(1)}px;top:${pt.y.toFixed(1)}px;"
          data-sector-idx="${idx}"
          data-sector-target="${sec.id}"
          aria-label="Drive to ${escapeHtml(sec.label)}"
          title="${escapeHtml(sec.code)} · ${escapeHtml(sec.label)}"
        ></button>
      `;
    })
    .join("");

  const nodeBtns = Array.from(waypointsEl.querySelectorAll(".track-node-btn"));
  let currentSectorIdx = 0;
  let toastHideTimer = null;
  let rafPending = false;
  let tourActive = false;
  let tourTimer = null;
  let tourStepIdx = 0;

  function showToastForSector(idx, autoHide = true) {
    const sec = sectors[idx];
    if (!sec) return;
    toastCode.textContent = sec.code;
    toastTitle.textContent = sec.label;
    toastTip.textContent = sec.tip;

    const frac = idx / (sectors.length - 1);
    const pt = progressPath.getPointAtLength(totalLen * frac);
    const clampedTop = Math.max(8, Math.min(312, pt.y - 26));
    toastEl.style.top = `${clampedTop}px`;
    toastEl.classList.add("is-visible");

    clearTimeout(toastHideTimer);
    if (autoHide && !tourActive) {
      toastHideTimer = setTimeout(() => {
        toastEl.classList.remove("is-visible");
      }, 1600);
    }
  }

  function updateTrack() {
    rafPending = false;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));

    // Update desktop vertical S-curve rail & steering Formula car
    const dist = totalLen * progress;
    progressPath.style.strokeDashoffset = String(Math.max(0, totalLen - dist));
    const pt = progressPath.getPointAtLength(dist);
    const lookAhead = progressPath.getPointAtLength(Math.min(totalLen, dist + 2.5));
    const lookBehind = progressPath.getPointAtLength(Math.max(0, dist - 2.5));
    const angleDeg = (Math.atan2(lookAhead.y - lookBehind.y, lookAhead.x - lookBehind.x) * 180) / Math.PI - 90;

    carMarker.style.transform = `translate3d(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px, 0) rotate(${angleDeg.toFixed(1)}deg)`;

    // Update mobile / compact top racing car bar
    if (mobileFill && mobileCar) {
      mobileFill.style.width = `${(progress * 100).toFixed(2)}%`;
      const travelPx = Math.max(0, window.innerWidth - 52) * progress;
      mobileCar.style.transform = `translate3d(${travelPx.toFixed(1)}px, 0, 0)`;
    }

    // Detect active sector
    const markerY = window.innerHeight * 0.36;
    let activeIdx = 0;
    sectors.forEach((sec, idx) => {
      const el = document.getElementById(sec.id);
      if (!el) return;
      if (el.getBoundingClientRect().top <= markerY) {
        activeIdx = idx;
      }
    });

    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
      activeIdx = sectors.length - 1;
    }

    nodeBtns.forEach((btn, idx) => {
      btn.classList.toggle("is-active", idx === activeIdx);
      btn.classList.toggle("is-passed", idx < activeIdx);
    });

    if (activeIdx !== currentSectorIdx) {
      currentSectorIdx = activeIdx;
      showToastForSector(activeIdx, true);
    }
  }

  function scheduleTrackUpdate() {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(updateTrack);
    }
  }

  function stopGuidedTour() {
    if (!tourActive) return;
    tourActive = false;
    clearTimeout(tourTimer);
    guideEl.classList.remove("is-touring");
    if (tourBtn) tourBtn.classList.remove("is-active");
    if (tourLabel) tourLabel.textContent = "Tour";
    if (heroTourBtn) heroTourBtn.textContent = "Take a guided lap";
    toastHideTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 1400);
  }

  function stepGuidedTour() {
    if (!tourActive) return;
    if (tourStepIdx >= sectors.length) {
      stopGuidedTour();
      return;
    }
    const sec = sectors[tourStepIdx];
    const targetEl = document.getElementById(sec.id);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      currentSectorIdx = tourStepIdx;
      showToastForSector(tourStepIdx, false);
    }
    tourStepIdx += 1;
    tourTimer = setTimeout(stepGuidedTour, 2400);
  }

  function toggleGuidedTour() {
    if (tourActive) {
      stopGuidedTour();
      return;
    }
    tourActive = true;
    tourStepIdx = currentSectorIdx >= sectors.length - 1 ? 0 : currentSectorIdx + 1;
    guideEl.classList.add("is-touring");
    if (tourBtn) tourBtn.classList.add("is-active");
    if (tourLabel) tourLabel.textContent = "Stop";
    if (heroTourBtn) heroTourBtn.textContent = "Stop guided lap";
    stepGuidedTour();
  }

  waypointsEl.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-sector-target]");
    if (!btn) return;
    stopGuidedTour();
    const idx = Number(btn.dataset.sectorIdx);
    const el = document.getElementById(btn.dataset.sectorTarget);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      showToastForSector(idx, true);
    }
  });

  waypointsEl.addEventListener("mouseover", (event) => {
    const btn = event.target.closest("[data-sector-idx]");
    if (!btn) return;
    showToastForSector(Number(btn.dataset.sectorIdx), false);
  });

  if (tourBtn) tourBtn.addEventListener("click", toggleGuidedTour);
  if (heroTourBtn) heroTourBtn.addEventListener("click", toggleGuidedTour);
  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      stopGuidedTour();
      replayLaunchSequence();
    });
  }

  // Cancel auto-tour gracefully if the user manually interacts with scroll
  window.addEventListener("wheel", stopGuidedTour, { passive: true });
  window.addEventListener("touchstart", stopGuidedTour, { passive: true });
  window.addEventListener("keydown", (event) => {
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Space", " "].includes(event.key)) {
      stopGuidedTour();
    }
  });

  window.addEventListener("scroll", scheduleTrackUpdate, { passive: true });
  window.addEventListener("resize", scheduleTrackUpdate, { passive: true });
  updateTrack();
}

function initScrollMotion() {
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) return;

  document.documentElement.classList.add("reveal-ready");

  const revealTargets = document.querySelectorAll(
    ".spec-tile, .benefit-card, .comp-stat, .org-branch-card, .leader-item, .achievement-card, .gate-card, .process-card, .partner-card, .merch-item"
  );

  revealTargets.forEach((el, idx) => {
    el.classList.add("reveal-item");
    el.style.setProperty("--reveal-delay", `${(idx % 4) * 55}ms`);
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
  );

  revealTargets.forEach((el) => revealObserver.observe(el));

  // Animate team composition numbers smoothly once in view
  const compStrip = document.getElementById("member-composition");
  if (compStrip) {
    const countObserver = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        compStrip.querySelectorAll(".comp-val").forEach((el) => {
          const target = Number(el.textContent.trim());
          if (!Number.isFinite(target) || target <= 0) return;
          const duration = 680;
          const start = performance.now();
          const step = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = String(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
        countObserver.disconnect();
      },
      { threshold: 0.25 }
    );
    countObserver.observe(compStrip);
  }
}

/* Initialize application */
initHeader();
initStory();
initDivisions();
initTeam();
initAchievements();
initCompetitions();
initActivities();
initPaddock();
initRecruitment();
initPartners();
initMerch();
initContactForm();
initOverlays();
initScrollMotion();
initTrackGuide();
initLaunchIntro();
