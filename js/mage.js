/* Dedicated Character Page (mage.html?id=<slug>) */
(function () {
  const { mages } = window.ARISE_DATA;
  const I = window.ARISE_I18N;
  const U = window.ARISE_UI;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("id") || mages[0].slug;
  const idx = Math.max(0, mages.findIndex((m) => m.slug === slug));
  const mage = mages[idx];
  const prev = mages[(idx - 1 + mages.length) % mages.length];
  const next = mages[(idx + 1) % mages.length];

  document.title = `${mage.name} | Black Clover: Arise`;

  let lvIdx = -1; // -1 = range, 0..4 = Lv.1..5
  let pageEquipped = false;

  const STAT_MAX = {
    HP: 70000, ATK: 10500, MATK: 10500, DEF: 6800, SPD: 125,
    ACC: 260, "DMG RES": 360, "CRIT Rate": 26, "CRIT DMG": 65,
    "CRIT RES": 40, PEN: 140, Endurance: 90,
  };
  const STAT_PCT = new Set(["CRIT Rate", "CRIT DMG", "CRIT RES"]);
  const STAT_ORDER = ["HP", "ATK", "MATK", "DEF", "SPD", "ACC", "DMG RES", "CRIT Rate", "CRIT DMG", "PEN", "Endurance"];

  function renderSkillCard(sk, fullSpan) {
    const chips = [];
    if (sk.cd !== null && sk.cd !== undefined) {
      chips.push(`<span class="sk-chip cd">${U.esc(I.t("cdLabel"))}: ${sk.cd}${U.esc(I.t("turnsShort"))}</span>`);
    }
    (sk.dmg || []).forEach((d) => {
      const val = U.formatArr(d.vals, d.un || "%", lvIdx);
      const hits = d.hits && d.hits > 1 ? ` &middot; ${d.hits} ${I.t("hitsLabel")}` : "";
      chips.push(`<span class="sk-chip dmg">${U.esc(val)}${hits}</span>`);
    });
    if (sk.modified) {
      chips.push(`<span class="sk-chip upd">${U.esc(I.t("badge_adjusted"))}</span>`);
    }

    const fxHtml = (sk.fx || []).map((fx) => `<li>${U.renderTokens(fx, lvIdx)}</li>`).join("");
    const partnerHtml = sk.partnerSlug
      ? `<a class="partner-link" href="${U.esc(I.href("mage.html?id=" + encodeURIComponent(sk.partnerSlug)))}">${U.esc(I.t("unitedPartner"))}: ${U.esc(sk.at.replace("United Attack with ", ""))} &rarr;</a>`
      : "";

    return `
      <article class="skill-card${sk.modified ? " modified" : ""}${fullSpan ? " full-span" : ""}">
        <div class="skill-head">
          <div>
            <div class="skill-slot-tag">${U.esc(I.localizeTerm(sk.at || sk.slot))}</div>
            <h3 class="skill-name">${U.esc(sk.name ? I.tr(sk.name) : I.localizeTerm(sk.slot))}</h3>
          </div>
          <div class="skill-chips">${chips.join("")}</div>
        </div>
        ${sk.desc ? `<p class="skill-desc">${U.esc(I.tr(sk.desc))}</p>` : ""}
        ${fxHtml ? `<ul class="fx-list">${fxHtml}</ul>` : ""}
        ${partnerHtml}
      </article>
    `;
  }

  function pickSkills() {
    const hasPageVariant = mage.skills.some((s) => s.at.includes("with its page equipped"));
    const pageMap = {};
    mage.skills.forEach((s) => {
      if (s.at.endsWith(" with its page equipped")) {
        pageMap[s.at.replace(" with its page equipped", "")] = s;
      }
    });

    const actives = [];
    const passives = [];
    mage.skills.forEach((s) => {
      if (s.at.includes("with its page equipped")) return;
      const isPassive = s.slot.toLowerCase().includes("passive");
      if (isPassive) {
        passives.push(s);
      } else {
        actives.push(pageEquipped && pageMap[s.at] ? pageMap[s.at] : s);
      }
    });
    return { actives, passives, hasPageVariant };
  }

  function render() {
    const root = document.getElementById("mage-root");
    const statRows = STAT_ORDER.filter((k) => mage.stats[k] !== undefined).map((k) => {
      const val = mage.stats[k];
      const delta = mage.statDeltas[k];
      const unit = STAT_PCT.has(k) ? "%" : "";
      const pct = Math.max(6, Math.min(100, Math.round((val / (STAT_MAX[k] || 100)) * 100)));
      let dHtml = "";
      if (delta) {
        const diff = Math.round((delta.to - delta.from) * 100) / 100;
        const sign = diff > 0 ? "+" : "";
        const cls = diff > 0 ? "up" : "down";
        dHtml = `<span class="delta-pill ${cls}">${sign}${U.formatNum(diff)}${unit}</span>`;
      }
      return `
        <div class="stat-row">
          <div class="stat-row-top">
            <span class="stat-label">${U.esc(I.t("stat_" + k))}</span>
            <span class="stat-val">${U.formatNum(val)}${unit}${dHtml}</span>
          </div>
          <div class="stat-track"><div class="stat-fill" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join("");

    const poolPill =
      mage.pool === "selector" ? `<span class="mini-pill selector">${U.esc(I.t("pool_selector"))}</span>`
      : mage.pool === "summer" ? `<span class="mini-pill summer">${U.esc(I.t("pool_summer"))}</span>`
      : "";

    const patchHtml = mage.isRebalanced ? `
      <section class="panel panel-gold">
        <div class="panel-head">
          <h2>${U.esc(I.t("rebalanceTitle"))}</h2>
          <span class="mini-pill rebalanced">${U.esc(I.t("badge_adjusted"))}</span>
        </div>
        <div class="patch-list">
          ${mage.patchNotes.map((p) => `
            <div class="patch-item">
              <span class="ptag ${p.tag}">${U.esc(I.t("tag_" + p.tag))}</span>
              <span class="patch-slot">${U.esc(I.localizeTerm(p.slot))}</span>
              <span class="patch-before">${U.esc(I.tr(p.before))}</span>
              <span class="patch-arrow">&rarr;</span>
              <span class="patch-after">${U.esc(I.tr(p.after))}</span>
            </div>
          `).join("")}
        </div>
      </section>
    ` : "";

    const { actives, passives, hasPageVariant } = pickSkills();

    root.innerHTML = `
      <div class="crumb-bar">
        <a href="${U.esc(I.href("index.html"))}" class="back-link"><span class="arrow-ico">&larr;</span>${U.esc(I.t("backToMages"))}</a>
        <span class="count-pill">#${mage.id}</span>
      </div>

      <section class="mage-hero" data-element="${mage.element}">
        <div class="hero-art${mage.isPortrait ? " is-portrait" : ""}">
          <img src="${U.esc(mage.img)}" alt="${U.esc(mage.name)}">
        </div>
        <div class="hero-info">
          <div class="hero-badges">
            <span class="rarity-badge ${mage.rarity}">${mage.rarity}</span>
            <span class="el-badge ${mage.element}"><span class="el-dot ${mage.element}"></span>${U.esc(I.t("el_" + mage.element))}</span>
            <span class="role-badge">${U.esc(I.t("role_" + mage.role))}</span>
            ${poolPill}
          </div>
          <h1>${U.esc(mage.name)}</h1>
          <p class="subtitle">${U.esc(mage.title ? I.tr(mage.title) : I.tr(mage.archetype))}</p>
          <div class="arch-grid">
            <div class="arch-box"><small>${U.esc(I.t("archetype"))}</small><span>${U.esc(I.tr(mage.archetype))}</span></div>
            <div class="arch-box"><small>${U.esc(I.t("counteredBy"))}</small><span>${U.esc(I.tr(mage.counterplay))}</span></div>
          </div>
          <div class="stat-panel">
            <div class="stat-panel-title"><span>${U.esc(I.t("statsTitle"))}</span></div>
            <div class="stat-grid">${statRows}</div>
          </div>
        </div>
      </section>

      ${patchHtml}

      <section class="panel">
        <div class="panel-head">
          <h2>${U.esc(I.t("skillsTitle"))}</h2>
          <div class="skill-controls">
            <div class="lv-bar" role="group" aria-label="Skill Level">
              <button type="button" class="lv-btn${lvIdx === -1 ? " active" : ""}" data-lv="-1">${U.esc(I.t("lvRange"))}</button>
              ${[0, 1, 2, 3, 4].map((i) => `<button type="button" class="lv-btn${lvIdx === i ? " active" : ""}" data-lv="${i}">Lv.${i + 1}</button>`).join("")}
            </div>
            ${hasPageVariant ? `<button type="button" class="page-toggle${pageEquipped ? " active" : ""}" id="page-toggle">&#9733; ${U.esc(I.t("pageEquipped"))}</button>` : ""}
          </div>
        </div>
        <div class="skill-grid">
          ${actives.map((s) => renderSkillCard(s, false)).join("")}
          ${passives.map((s) => renderSkillCard(s, passives.length % 2 === 1 && s === passives[passives.length - 1])).join("")}
        </div>
      </section>

      <nav class="prev-next" aria-label="Mage navigation">
        <a href="${U.esc(I.href("mage.html?id=" + encodeURIComponent(prev.slug)))}" class="pn-card">
          <img src="${U.esc(prev.img)}" alt="${U.esc(prev.name)}">
          <div><small>&larr; ${U.esc(I.t("prevMage"))}</small><b>${U.esc(prev.name)}</b></div>
        </a>
        <a href="${U.esc(I.href("mage.html?id=" + encodeURIComponent(next.slug)))}" class="pn-card">
          <div><small>${U.esc(I.t("nextMage"))} &rarr;</small><b>${U.esc(next.name)}</b></div>
          <img src="${U.esc(next.img)}" alt="${U.esc(next.name)}">
        </a>
      </nav>
    `;

    root.querySelectorAll(".lv-btn").forEach((b) =>
      b.addEventListener("click", () => { lvIdx = Number(b.dataset.lv); render(); })
    );
    const pt = root.querySelector("#page-toggle");
    if (pt) pt.addEventListener("click", () => { pageEquipped = !pageEquipped; render(); });
  }

  U.mountShell("mages", render);
  I.ready(render);
})();
