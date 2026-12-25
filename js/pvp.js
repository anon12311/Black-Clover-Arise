/* Launch PvP Ruleset & Balance Hub (pvp.html) */
(function () {
  const { mages, pvpRules } = window.ARISE_DATA;
  const I = window.ARISE_I18N;
  const U = window.ARISE_UI;

  function render() {
    const locRules = I.getPvpRules();
    const fana = mages.find((m) => m.slug === "fana");
    const vetto = mages.find((m) => m.slug === "vetto");
    const rebalanced = mages.filter((m) => m.isRebalanced);

    document.getElementById("pvp-root").innerHTML = `
      <section class="hero" style="padding-bottom:26px">
        <div class="hero-content">
          <div class="eyebrow"><span class="eyebrow-dot"></span>${U.esc(I.t("pvpEyebrow"))}</div>
          <h1>${U.esc(I.t("pvpTitle"))}</h1>
          <p class="lead">${U.esc(I.t("pvpLead"))}</p>
        </div>
      </section>

      <section class="pvp-grid">
        ${pvpRules.map((r, i) => {
          const lr = locRules[i] || r.en;
          const isPartial = [1, 3, 4].includes(r.num);
          const labels = {
            en: [isPartial ? "Partially Live" : "Upcoming"],
            pt: [isPartial ? "Parcialmente Ativa" : "Em Breve"],
            fr: [isPartial ? "Partiellement Active" : "À Venir"],
            es: [isPartial ? "Parcialmente Activa" : "Próximamente"],
            th: [isPartial ? "ใช้งานบางส่วน" : "เร็วๆ นี้"],
            id: [isPartial ? "Sebagian Aktif" : "Segera Hadir"],
            sa: [isPartial ? "مفعّلة جزئياً" : "قريباً"],
          };
          const badgeTxt = (labels[I.getLang()] || labels.en)[0];
          const badgeStyle = isPartial
            ? "background:rgba(16,185,129,0.16);color:#6ee7b7;border:1px solid rgba(16,185,129,0.4);"
            : "background:rgba(245,158,11,0.14);color:#fcd34d;border:1px solid rgba(245,158,11,0.35);";
          return `
            <article class="rule-card">
              <div class="rule-top">
                <span class="rule-num">${U.esc(I.t("ruleLabel"))} #${r.num}</span>
                <span style="font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:0.05em;padding:3px 8px;border-radius:999px;${badgeStyle}">${U.esc(badgeTxt)}</span>
                <span class="rule-stat">${U.esc(r.stat)}</span>
              </div>
              <h3>${U.esc(lr.title)}</h3>
              <span class="rule-scope">${U.esc(lr.scope)}</span>
              <p>${U.esc(lr.desc)}</p>
            </article>
          `;
        }).join("")}
      </section>

      <section id="selector" class="panel panel-gold">
        <div class="panel-head">
          <h2>${U.esc(I.t("selectorHubTitle"))}</h2>
        </div>
        <p style="margin:0 0 18px;color:var(--text-2);font-size:14px">${U.esc(I.t("selectorHubDesc"))}</p>
        <div class="selector-showcase" style="margin-bottom:0">
          ${[fana, vetto].filter(Boolean).map((m) => `
            <a href="${U.esc(I.href("mage.html?id=" + encodeURIComponent(m.slug)))}" class="sel-card">
              <img src="${U.esc(m.img)}" alt="${U.esc(m.name)}">
              <div>
                <div style="display:flex;gap:6px;margin-bottom:6px;flex-wrap:wrap">
                  <span class="rarity-badge SSR">SSR</span>
                  <span class="el-badge ${m.element}"><span class="el-dot ${m.element}"></span>${U.esc(I.t("el_" + m.element))}</span>
                  <span class="role-badge">${U.esc(I.t("role_" + m.role))}</span>
                </div>
                <h3 style="margin:0 0 4px;font-family:var(--font-display);font-size:20px">${U.esc(m.name)}</h3>
                <p style="margin:0;color:var(--text-2);font-size:13px">${U.esc(I.tr(m.archetype))}</p>
              </div>
            </a>
          `).join("")}
        </div>
      </section>

      <section class="panel" style="margin-bottom:56px">
        <div class="panel-head">
          <h2>${U.esc(I.t("rebalIndexTitle"))}</h2>
          <span class="count-pill">${rebalanced.length}</span>
        </div>
        <div class="rebal-index" style="padding-bottom:0">
          ${rebalanced.map((m) => `
            <a href="${U.esc(I.href("mage.html?id=" + encodeURIComponent(m.slug)))}" class="rebal-chip">
              <img src="${U.esc(m.img)}" alt="${U.esc(m.name)}" loading="lazy">
              <div>
                <b>${U.esc(m.name)}</b>
                <small>${m.rarity} &middot; ${U.esc(I.t("el_" + m.element))} &middot; ${U.esc(I.t("role_" + m.role))}</small>
              </div>
            </a>
          `).join("")}
        </div>
      </section>
    `;
  }

  U.mountShell("pvp", render);
  I.ready(render);
})();
