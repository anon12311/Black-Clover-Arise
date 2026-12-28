/* Shared UI helpers (Header, Footer, Token Renderer) */
(function () {
  const CLOVER_SVG = `<svg viewBox="0 0 64 64" aria-hidden="true">
    <path d="M32 30C24 22 18 14 24 8c4-4 10-2 8 6-2-8 4-10 8-6 6 6 0 14-8 22zm2 2c8-8 16-14 22-8 4 4 2 10-6 8 8 2 10 8 6 12-6 6-14 0-22-8zm-4 0c-8 8-16 14-22 8-4-4-2-10 6-8-8-2-10-8-6-12 6-6 14 0 22 8zm2 2c8 8 14 16 8 22-4 4-10 2-8-6 2 8-4 10-8 6-6-6 0-14 8-22z"/>
    <path d="M31 32c0 12 2 22 5 28" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  </svg>`;

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatNum(v) {
    if (v === null || v === undefined) return "";
    if (typeof v === "number") {
      return Number.isInteger(v) ? v.toLocaleString("en-US") : String(Math.round(v * 100) / 100);
    }
    return String(v);
  }

  function formatArr(vals, unit, lvIdx) {
    if (!vals || !vals.length) return "";
    if (lvIdx >= 0) {
      const i = Math.min(lvIdx, vals.length - 1);
      return `${formatNum(vals[i])}${unit || ""}`;
    }
    const min = vals[0];
    const max = vals[vals.length - 1];
    if (min === max) return `${formatNum(min)}${unit || ""}`;
    return `${formatNum(min)}->${formatNum(max)}${unit || ""}`;
  }

  function fxKey(fxObj) {
    return (fxObj.tokens || []).map((tok) => {
      if (typeof tok === "string") return tok;
      if (Array.isArray(tok)) return `<${tok[1]}:${tok[0]}>`;
      if (tok && typeof tok === "object" && "r" in tok) return `{R${tok.r}}`;
      return "";
    }).join("");
  }

  function renderTranslatedTemplate(tpl, rows, lvIdx) {
    // Replace {R#} and <kind:...> safely without injecting raw HTML
    const tokenRe = /<([123]):([^<>]*)>|\{R(\d+)\}/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = tokenRe.exec(tpl)) !== null) {
      if (m.index > last) out += esc(tpl.slice(last, m.index));
      if (m[1] !== undefined) {
        const kind = m[1];
        const inner = m[2].replace(/\{R(\d+)\}/g, (_, rIdx) => {
          const row = rows[Number(rIdx)];
          return row ? formatArr(row.vals, "", lvIdx) : "";
        });
        const cls = kind === "1" ? "kw-buff" : kind === "2" ? "kw-debuff" : "kw-num";
        out += `<span class="${cls}">${esc(inner)}</span>`;
      } else if (m[3] !== undefined) {
        const row = rows[Number(m[3])];
        out += row ? `<span class="kw-num">${esc(formatArr(row.vals, "", lvIdx))}</span>` : "";
      }
      last = tokenRe.lastIndex;
    }
    if (last < tpl.length) out += esc(tpl.slice(last));
    return out;
  }

  function renderTokens(fxObj, lvIdx) {
    const I = window.ARISE_I18N;
    const rows = fxObj.rows || [];
    if (I.getLang() !== "en") {
      const key = fxKey(fxObj);
      if (I.hasExact(key)) {
        return renderTranslatedTemplate(I.tr(key), rows, lvIdx);
      }
    }
    return (fxObj.tokens || []).map((tok) => {
      if (typeof tok === "string") {
        return esc(I.localizeTerm(tok));
      }
      if (Array.isArray(tok)) {
        const txt = esc(I.localizeTerm(tok[0]));
        const kind = tok[1];
        if (kind === 1) return `<span class="kw-buff">${txt}</span>`;
        if (kind === 2) return `<span class="kw-debuff">${txt}</span>`;
        if (kind === 3) return `<span class="kw-num">${txt}</span>`;
        return txt;
      }
      if (tok && typeof tok === "object" && "r" in tok) {
        const row = rows[tok.r];
        if (!row) return "";
        const val = formatArr(row.vals, "", lvIdx);
        return `<span class="kw-num">${esc(val)}</span>`;
      }
      return "";
    }).join("");
  }

  function renderHeader(activePage) {
    const I = window.ARISE_I18N;
    const langBtns = I.LANGS.map(
      (l) => `<button type="button" class="lang-btn${I.getLang() === l.code ? " active" : ""}" data-lang="${l.code}">${l.label}</button>`
    ).join("");
    const header = document.getElementById("site-header");
    if (!header) return;
    header.className = "topbar";
    header.innerHTML = `
      <div class="wrap topbar-inner">
        <div style="display:flex;align-items:center;gap:12px;min-width:0;">
          <a href="${esc(I.href("index.html"))}" class="brand">
            <img src="images/arise-icon.webp" alt="Black Clover: Arise" class="brand-icon">
            <div class="brand-text">
              <span class="brand-title">Black Clover: Arise</span>
              <span class="brand-sub" data-i18n="brandSub">${esc(I.t("brandSub"))}</span>
            </div>
          </a>
          <span class="brand-by" style="font-size:11.5px;font-weight:600;color:var(--muted,#9e9b90);letter-spacing:0.04em;white-space:nowrap;border-left:1px solid rgba(255,255,255,0.16);padding-left:12px;line-height:1.2;">by traitor</span>
        </div>
        <nav class="nav-links" aria-label="Main">
          <a href="${esc(I.href("index.html"))}" class="nav-link${activePage === "mages" ? " active" : ""}">${esc(I.t("navMages"))}</a>
          <a href="${esc(I.href("tierlist.html"))}" class="nav-link${activePage === "tierlist" ? " active" : ""}">${esc(I.t("navTierlist"))}</a>
          <a href="${esc(I.href("pvp.html"))}" class="nav-link${activePage === "pvp" ? " active" : ""}">${esc(I.t("navPvp"))}</a>
          <a href="${esc(I.href("download.html"))}" class="nav-link${activePage === "download" ? " active" : ""}">${esc(I.t("navDownload"))}</a>
        </nav>
        <div class="lang-switcher" role="group" aria-label="Language">${langBtns}</div>
      </div>
    `;
    header.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => I.setLang(btn.dataset.lang));
    });
  }

  function renderFooter() {
    const I = window.ARISE_I18N;
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="wrap">
        <div><strong>Black Clover: Arise</strong> &middot; ${esc(I.t("footerNote"))}</div>
      </div>
    `;
  }

  function mountShell(activePage, onLangUpdate) {
    window.ARISE_I18N.applyDocAttrs(window.ARISE_I18N.getLang());
    renderHeader(activePage);
    renderFooter();
    window.ARISE_I18N.onChange(() => {
      renderHeader(activePage);
      renderFooter();
      if (onLangUpdate) onLangUpdate();
    });
  }

  window.ARISE_UI = { esc, formatNum, formatArr, renderTokens, mountShell };
})();
