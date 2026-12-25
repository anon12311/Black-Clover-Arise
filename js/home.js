/* Launch Compendium Homepage (index.html) */
(function () {
  const { mages, meta } = window.ARISE_DATA;
  const I = window.ARISE_I18N;
  const U = window.ARISE_UI;

  const state = {
    q: "",
    el: "all",
    rarity: "all",
    role: "all",
    pool: "all",
    rebal: false,
    sort: "default",
  };

  function renderHero() {
    document.getElementById("hero-section").innerHTML = `
      <div class="hero-banner-bg" aria-hidden="true"></div>
      <svg class="hero-circle" viewBox="0 0 400 400" fill="none" aria-hidden="true">
        <circle cx="200" cy="200" r="188" stroke="#d8b460" stroke-width="1"/>
        <circle cx="200" cy="200" r="172" stroke="#d8b460" stroke-width="0.6" stroke-dasharray="6 8"/>
        <polygon points="200,18 358,290 42,290" stroke="#d8b460" stroke-width="0.8"/>
        <polygon points="200,382 42,110 358,110" stroke="#d8b460" stroke-width="0.8"/>
        <circle cx="200" cy="200" r="108" stroke="#d8b460" stroke-width="0.8"/>
        <circle cx="200" cy="200" r="56" stroke="#d8b460" stroke-width="0.6" stroke-dasharray="3 5"/>
      </svg>
      <div class="wrap hero-content">
        <div class="eyebrow"><span class="eyebrow-dot"></span>${U.esc(I.t("heroEyebrow"))}</div>
        <h1>${U.esc(I.t("heroTitle"))}</h1>
        <p class="lead">${U.esc(I.t("heroLead"))}</p>
        <div class="hero-stats">
          <div class="hstat"><b>${meta.totalMages}</b><span>${U.esc(I.t("statLaunch"))}</span></div>
          <div class="hstat"><b>${meta.ssrCount}/${meta.srCount}/${meta.rCount}</b><span>SSR / SR / R</span></div>
          <div class="hstat"><b>${meta.rebalancedCount}</b><span>${U.esc(I.t("statRebalanced"))}</span></div>
          <div class="hstat"><b>7</b><span>${U.esc(I.t("statPvp"))}</span></div>
        </div>
        <div class="spotlight-grid">
          <a href="${U.esc(I.href("pvp.html#selector"))}" class="spotlight-card">
            <div>
              <span class="spotlight-tag">${U.esc(I.t("spotSelTag"))}</span>
              <h3>${U.esc(I.t("spotSelTitle"))}</h3>
              <p>${U.esc(I.t("spotSelDesc"))}</p>
            </div>
            <div class="spotlight-avatars">
              <img src="images/fana.webp" alt="Fana" loading="lazy">
              <img src="images/vetto.webp" alt="Vetto" loading="lazy">
            </div>
          </a>
          <a href="${U.esc(I.href("pvp.html"))}" class="spotlight-card pvp">
            <div>
              <span class="spotlight-tag">${U.esc(I.t("spotPvpTag"))}</span>
              <h3>${U.esc(I.t("spotPvpTitle"))}</h3>
              <p>${U.esc(I.t("spotPvpDesc"))}</p>
            </div>
            <span class="spotlight-cta">${U.esc(I.t("spotView"))} &rarr;</span>
          </a>
        </div>
      </div>
    `;
  }

  function renderFilterBar() {
    const bar = document.getElementById("filter-bar");
    const chip = (attr, val, label, active, extraClass, dot) =>
      `<button type="button" class="chip${active ? " active" : ""}${extraClass ? " " + extraClass : ""}" data-${attr}="${val}">${dot ? `<span class="el-dot ${dot}"></span>` : ""}${U.esc(label)}</button>`;

    bar.innerHTML = `
      <div class="filter-top">
        <label class="search-box">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
          <input id="q-input" type="search" value="${U.esc(state.q)}" placeholder="${U.esc(I.t("searchPh"))}">
        </label>
        <select id="sort-select" class="sort-select" aria-label="Sort">
          <option value="default"${state.sort === "default" ? " selected" : ""}>${U.esc(I.t("sortDefault"))}</option>
          <option value="hp"${state.sort === "hp" ? " selected" : ""}>${U.esc(I.t("sortHp"))}</option>
          <option value="atk"${state.sort === "atk" ? " selected" : ""}>${U.esc(I.t("sortAtk"))}</option>
          <option value="spd"${state.sort === "spd" ? " selected" : ""}>${U.esc(I.t("sortSpd"))}</option>
          <option value="name"${state.sort === "name" ? " selected" : ""}>${U.esc(I.t("sortName"))}</option>
        </select>
        <span class="count-pill" id="count-pill"></span>
      </div>
      <div class="filter-rows">
        <div class="chip-group">
          ${chip("el", "all", I.t("all"), state.el === "all")}
          ${chip("el", "Power", I.t("el_Power"), state.el === "Power", "", "Power")}
          ${chip("el", "Sense", I.t("el_Sense"), state.el === "Sense", "", "Sense")}
          ${chip("el", "Technique", I.t("el_Technique"), state.el === "Technique", "", "Technique")}
        </div>
        <div class="chip-group">
          ${chip("rarity", "all", I.t("all"), state.rarity === "all")}
          ${chip("rarity", "SSR", "SSR", state.rarity === "SSR")}
          ${chip("rarity", "SR", "SR", state.rarity === "SR")}
          ${chip("rarity", "R", "R", state.rarity === "R")}
        </div>
        <div class="chip-group">
          ${chip("role", "all", I.t("all"), state.role === "all")}
          ${["Attacker", "Defender", "Healer", "Supporter", "Debuffer"]
            .map((r) => chip("role", r, I.t("role_" + r), state.role === r))
            .join("")}
        </div>
        <div class="chip-group">
          ${chip("pool", "selector", I.t("selectorPool"), state.pool === "selector")}
          ${chip("pool", "summer", I.t("summerPool"), state.pool === "summer")}
          <button type="button" class="chip${state.rebal ? " active" : ""}" id="rebal-toggle">${U.esc(I.t("rebalancedOnly"))}</button>
        </div>
        <button type="button" class="chip-reset" id="reset-btn">${U.esc(I.t("reset"))}</button>
      </div>
    `;

    bar.querySelector("#q-input").addEventListener("input", (e) => {
      state.q = e.target.value;
      renderGrid();
    });
    bar.querySelector("#sort-select").addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderGrid();
    });
    bar.querySelectorAll("[data-el]").forEach((b) =>
      b.addEventListener("click", () => { state.el = b.dataset.el; renderFilterBar(); renderGrid(); })
    );
    bar.querySelectorAll("[data-rarity]").forEach((b) =>
      b.addEventListener("click", () => { state.rarity = b.dataset.rarity; renderFilterBar(); renderGrid(); })
    );
    bar.querySelectorAll("[data-role]").forEach((b) =>
      b.addEventListener("click", () => { state.role = b.dataset.role; renderFilterBar(); renderGrid(); })
    );
    bar.querySelectorAll("[data-pool]").forEach((b) =>
      b.addEventListener("click", () => {
        state.pool = state.pool === b.dataset.pool ? "all" : b.dataset.pool;
        renderFilterBar();
        renderGrid();
      })
    );
    bar.querySelector("#rebal-toggle").addEventListener("click", () => {
      state.rebal = !state.rebal;
      renderFilterBar();
      renderGrid();
    });
    bar.querySelector("#reset-btn").addEventListener("click", () => {
      Object.assign(state, { q: "", el: "all", rarity: "all", role: "all", pool: "all", rebal: false, sort: "default" });
      renderFilterBar();
      renderGrid();
    });
  }

  function mainAtk(m) {
    return Math.max(m.stats.ATK || 0, m.stats.MATK || 0);
  }

  function getFiltered() {
    const q = state.q.trim().toLowerCase();
    let list = mages.filter((m) => {
      if (state.el !== "all" && m.element !== state.el) return false;
      if (state.rarity !== "all" && m.rarity !== state.rarity) return false;
      if (state.role !== "all" && m.role !== state.role) return false;
      if (state.pool !== "all" && m.pool !== state.pool) return false;
      if (state.rebal && !m.isRebalanced) return false;
      if (q) {
        const hay = `${m.name} ${m.title} ${m.element} ${m.role} ${m.rarity} ${m.archetype}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === "hp") list = [...list].sort((a, b) => (b.stats.HP || 0) - (a.stats.HP || 0));
    else if (state.sort === "atk") list = [...list].sort((a, b) => mainAtk(b) - mainAtk(a));
    else if (state.sort === "spd") list = [...list].sort((a, b) => (b.stats.SPD || 0) - (a.stats.SPD || 0));
    else if (state.sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }

  function renderGrid() {
    const list = getFiltered();
    const pill = document.getElementById("count-pill");
    if (pill) pill.textContent = `${I.t("showing")} ${list.length} / ${meta.totalMages}`;
    const grid = document.getElementById("mage-grid");
    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">${U.esc(I.t("noResults"))}</div>`;
      return;
    }

    grid.innerHTML = list.map((m, i) => {
      const rightTag =
        m.pool === "selector" ? `<span class="mini-pill selector">${U.esc(I.t("pool_selector"))}</span>`
        : m.pool === "summer" ? `<span class="mini-pill summer">${U.esc(I.t("pool_summer"))}</span>`
        : m.isRebalanced ? `<span class="mini-pill rebalanced">${U.esc(I.t("badge_adjusted"))}</span>`
        : "";
      const atkStat = (m.stats.MATK || 0) >= (m.stats.ATK || 0) ? ["MATK", m.stats.MATK] : ["ATK", m.stats.ATK];
      const hpCls = m.statDeltas.HP ? (m.statDeltas.HP.to > m.statDeltas.HP.from ? "up" : "down") : "";
      const atkCls = m.statDeltas[atkStat[0]] ? (m.statDeltas[atkStat[0]].to > m.statDeltas[atkStat[0]].from ? "up" : "down") : "";
      const spdCls = m.statDeltas.SPD ? (m.statDeltas.SPD.to > m.statDeltas.SPD.from ? "up" : "down") : "";

      return `
        <a href="${U.esc(I.href("mage.html?id=" + encodeURIComponent(m.slug)))}" class="mage-card rarity-${m.rarity}" data-element="${m.element}" style="animation-delay:${Math.min(i * 18, 280)}ms">
          <div class="card-stage${m.isPortrait ? " is-portrait" : ""}">
            <div class="card-top-badges">
              <span class="rarity-badge ${m.rarity}">${m.rarity}</span>
              ${rightTag}
            </div>
            <img src="${U.esc(m.img)}" alt="${U.esc(m.name)}" loading="${i < 10 ? "eager" : "lazy"}">
          </div>
          <div class="card-body">
            <h3 class="card-name">${U.esc(m.name)}</h3>
            <p class="card-title">${U.esc(m.title ? I.tr(m.title) : I.t("role_" + m.role))}</p>
            <div class="card-meta">
              <span class="el-badge ${m.element}"><span class="el-dot ${m.element}"></span>${U.esc(I.t("el_" + m.element))}</span>
              <span class="role-badge">${U.esc(I.t("role_" + m.role))}</span>
            </div>
            <div class="card-stats">
              <div class="cs"><small>HP</small><b class="${hpCls}">${U.formatNum(m.stats.HP)}</b></div>
              <div class="cs"><small>${atkStat[0]}</small><b class="${atkCls}">${U.formatNum(atkStat[1])}</b></div>
              <div class="cs"><small>${U.esc(I.t("stat_SPD"))}</small><b class="${spdCls}">${U.formatNum(m.stats.SPD)}</b></div>
            </div>
          </div>
        </a>
      `;
    }).join("");
  }

  function renderAll() {
    renderHero();
    renderFilterBar();
    renderGrid();
  }

  U.mountShell("mages", renderAll);
  I.ready(renderAll);
})();
