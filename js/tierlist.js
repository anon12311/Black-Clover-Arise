/* Integrated SSR Tier List (tierlist.html) */
(function () {
  const { mages } = window.ARISE_DATA;
  const BY_SLUG = Object.fromEntries(mages.filter((m) => m.rarity === "SSR").map((m) => [m.slug, m]));
  const I = window.ARISE_I18N;
  const U = window.ARISE_UI;

  const TIERS = {
    pvp: {
      SS: [
        ["vanessa-enoteca-swimsuit", "Patch 1.1 #1 carry/sub-DPS: +15/25% DMG while buffed (no ACC tax, no debuff lock), pre-attack Beach Prank, Ult Silence + cleanse."],
        ["yuno-swimsuit", "115 SPD opener with AoE Incapacitate Lv. 3 + guaranteed ST Silence (1t) and anti-heal Page."],
        ["william-vangeance", "Patch 1.1 winner: 120 SPD, CD 2t Counterattack (80->100%, updated Rule #2), guaranteed 15->25% Mobility + Fortify Lv. 2."],
        ["mars", "#1 frontline anchor: 1t team Debuff Immunity, Technique typing, restored S1 Taunt (35% PvP cap), and 70->90% S2 Stun."],
        ["kahono-party", "Temple Trio star: Opening/Festival Aria (+60% PEN, +45% CRIT DMG, +15% DMG), CRIT Rate Lv. 4, Extend Buff, and SP +3 Page. Rule #5 caps Ult Mobility at 30%."],
      ],
      S: [
        ["noelle-silva-swimsuit", "Premier barrier/counter carry. Updated Rule #2 lets AoE trigger 1x Counterattack again, making her even scarier."],
        ["rades-spirito", "+7 SPD, 2t team Status Ailment Immunity, and restored 140->240% MATK team shields."],
        ["lotus-whomalt", "Restored Global Ult: SPD Reduction Lv. 2/3 + 50->60% Remove All Buffs + Incapacitate Lv. 2."],
        ["rill-boismortier", "Restored Incapacitate Lv. 3 + 40% Stun on Ult and strong 2t-CD AoE buff strip."],
        ["fana", "Free Selector star: 40k HP, >=80% passive, S2 DMG RES shred, and 1-stack Burn on Ult."],
        ["kiato", "Temple Trio carry: 9,526 base ATK, guaranteed CRIT Ult at 2+ buffs, and buffed S1/Page/Awakening. Pairs insanely well with Party Kahono."],
      ],
      A: [
        ["leopold-vermillion", "Burn-stack rework (42k HP, 2t-CD AoE Burn, Ult burst + Block HP Recovery)."],
        ["vetto", "Free Selector tank: <=50% passive, restored 80->140% ATK Page Barrier, and AoE Barrier Removal on Page S2."],
        ["jack-the-ripper", "ST tank-buster with restored +50% Page II DMG Dealt, Extra Turn combo, and anti-heal vs Bleed."],
        ["charlotte-roselei", "Fast DEF shred + Mark + 20% anti-heal on Marked enemies."],
        ["valtos", "120 SPD Mobility engine (Rule #5 caps PvP push at 30%/skill) + 2-star Taunt Immunity."],
        ["fuegoleon-vermillion", "Patch 1.1 bump: 9,000 MATK + S1 60->100% Burn (1t) makes him a real Turn-1 Burn carry."],
        ["gifso", "Temple Trio buffer: Patch 1.2 gives CD 2t S2 (Total Defense + Fortify), 60->100% self-cleanse, and 25% Mobility. Ult still only cleanses Poison."],
      ],
      B: [
        ["sally", "Patch 1.1 bump: S2 CD restored to 2t (keeps Extend Buff 1t + Rule #6)."],
        ["asta", "ST Barrier Removal + 50% Buff Strip on Ult + solid Taunt tank (Rule #3 caps S1 at 35%)."],
        ["sol-marron", "Power Status Ailment Immunity (1t) + S2 Barrier Removal + Enhanced Taunt."],
        ["yuno", "Good AoE crit DPS (8,800 MATK, 90->125% Ult), restored 30% DMG Dealt shred, 50% Turn-0 Silence."],
        ["gueldre-poizot", "Invulnerability protect tank with restored S2 CD 2t (Rule #6 blocks consecutive/extended Invuln)."],
        ["heath-grice", "Restored 60->100% Freeze + bumped +20%/Bleed Page (max +60%); still checked by Turn-1 Immunity."],
        ["nozel-silva", "Poison + bumped 40->80% SP -1 Page + 50% AoE Buff Block on Ult, needs setup."],
      ],
    },
    pve: {
      SS: [
        ["fana", "Free Selector PvE queen: AoE Burn/DMG RES shred, 40k HP, self-Lifesteal even without Page."],
        ["vanessa-enoteca-swimsuit", "Patch 1.1 top DPS: works Day 1 with while-buffed DMG scaling + pre-attack Beach Prank + cleanse."],
        ["noelle-silva-swimsuit", "Carries hard stages with team Barriers, counter damage, and Page heal."],
        ["kahono-party", "Top-tier offensive buffer for bosses & farming: Festival Aria (+60% PEN / +45% CRIT DMG / +15% DMG), CRIT Rate Lv. 4, and SP +3 Page."],
      ],
      S: [
        ["sally", "Best hypercarry buffer/extender in PvE with restored S2 CD 2t."],
        ["william-vangeance", "Patch 1.1 enabler: guaranteed 15->25% team Mobility, Fortify Lv. 2, and CD 2t Counterattack."],
        ["leopold-vermillion", "Fast AoE Burn farming with 2t-CD S2, huge self-Lifesteal, and Ult nuke."],
        ["yuno", "High MATK AoE wave clearer with crit Extra Attacks and restored 30% ATK-down passive."],
        ["mars", "Effortless auto-farming tank with Debuff Immunity, restored 100% S1 Taunt, and stuns."],
        ["rades-spirito", "Restored 140->240% MATK team shields + 2t Immunity trivialize bosses and raids."],
        ["lotus-whomalt", "DEF/DMG RES/SPD shredder + AoE buff strip for tough bosses."],
        ["rill-boismortier", "AoE DEF Lv. 3 + Incapacitate Lv. 3 amps whole team's boss damage."],
        ["fuegoleon-vermillion", "Patch 1.1: 9,000 MATK + S1 Burn (1t) makes him a top Burn boss/wave partner."],
        ["kiato", "High-ATK single-target/AoE carry with guaranteed CRIT Ult at 2+ buffs; shreds bosses alongside Party Kahono."],
      ],
      A: [
        ["yuno-swimsuit", "Great AoE debuffer (Incapacitate Lv. 3 + ATK shred + anti-heal Page)."],
        ["jack-the-ripper", "Melts tanky bosses with restored +50% Page II, DEF PEN, and Extra Turn combo."],
        ["charlotte-roselei", "Reliable DEF shred + Mark amplifier for bossing."],
        ["vetto", "Self-sustaining bruiser tank with restored 80->140% ATK Page Barrier and AoE Barrier Removal."],
        ["valtos", "Restored 40->65% Mobility push makes farming speed runs super smooth."],
      ],
      B: [
        ["asta", "Solid Power tank with restored 100% S1 Taunt and ST Barrier Removal."],
        ["sol-marron", "Good Power anti-barrier tank with 1t Immunity and restored 100% S1 Taunt."],
        ["nozel-silva", "Strong Poison DoT stacker with bumped SP -1 chance for longer boss fights."],
        ["gueldre-poizot", "Safe Invulnerability tank with restored S2 CD 2t for hard stages."],
        ["heath-grice", "Restored Freeze + +20%/Bleed Page for specific raids."],
        ["gifso", "Solid defensive support after Patch 1.2 CD 2t S2 (Total Defense + Fortify), though Ult cleanse is Poison-only."],
      ],
    },
  };

  const TEXT = {
    en: { title: "SSR Tier List (Patch 1.2)", subPvp: "All 25 SSRs | 7 Global PvP Rules (updated Rule #2) | Click any mage for full kit", subPve: "All 25 SSRs | Story, Raids & Farming | Click any mage for full kit", pvp: "PvP (7 Rules)", pve: "PvE / Farming", copy: "Copy PNG", save: "Save PNG", hint: "Hover any unit for quick reasoning, or click to open their full kit page.", sel: "Selector (Fana / Vetto)", sum: "Summer Limited" },
    pt: { title: "Tier List SSR (Patch 1.2)", subPvp: "Todos os 25 SSRs | 7 Regras PvP (Regra #2 atualizada) | Clique para ver o kit", subPve: "Todos os 25 SSRs | História, Raids e Farm | Clique para ver o kit", pvp: "PvP (7 Regras)", pve: "PvE / Farm", copy: "Copiar PNG", save: "Salvar PNG", hint: "Passe o mouse para ver o motivo ou clique para abrir o kit completo.", sel: "Seletor (Fana / Vetto)", sum: "Limitado de Verão" },
    fr: { title: "Tier List SSR (Patch 1.2)", subPvp: "Les 25 SSR | 7 Règles PvP (Règle #2 à jour) | Clique pour voir le kit", subPve: "Les 25 SSR | Histoire, Raids & Farm | Clique pour voir le kit", pvp: "PvP (7 Règles)", pve: "PvE / Farm", copy: "Copier PNG", save: "Sauver PNG", hint: "Survole une unité pour voir la raison ou clique pour ouvrir sa fiche.", sel: "Sélecteur (Fana / Vetto)", sum: "Limité Été" },
    es: { title: "Tier List SSR (Parche 1.2)", subPvp: "Los 25 SSR | 7 Reglas PvP (Regla #2 actualizada) | Haz clic para ver el kit", subPve: "Los 25 SSR | Historia, Raids y Farmeo | Haz clic para ver el kit", pvp: "PvP (7 Reglas)", pve: "PvE / Farmeo", copy: "Copiar PNG", save: "Guardar PNG", hint: "Pasa el cursor para ver el motivo o haz clic para abrir su ficha.", sel: "Selector (Fana / Vetto)", sum: "Limitado Verano" },
    th: { title: "เทียร์ลิสต์ SSR (แพตช์ 1.2)", subPvp: "SSR ทั้ง 25 ตัว | กติกา PvP 7 ข้อ (อัปเดตกติกา #2) | คลิกเพื่อดูสกิลเต็ม", subPve: "SSR ทั้ง 25 ตัว | เนื้อเรื่อง เรด และฟาร์ม | คลิกเพื่อดูสกิลเต็ม", pvp: "PvP (7 กติกา)", pve: "PvE / ฟาร์ม", copy: "คัดลอก PNG", save: "บันทึก PNG", hint: "ชี้ที่ตัวละครเพื่อดูเหตุผล หรือคลิกเพื่อเปิดหน้าสกิลเต็ม", sel: "ตัวเลือก (Fana / Vetto)", sum: "ลิมิเต็ดซัมเมอร์" },
    id: { title: "Tier List SSR (Patch 1.2)", subPvp: "Semua 25 SSR | 7 Aturan PvP (Aturan #2 terbaru) | Klik untuk lihat kit", subPve: "Semua 25 SSR | Cerita, Raid & Farming | Klik untuk lihat kit", pvp: "PvP (7 Aturan)", pve: "PvE / Farming", copy: "Salin PNG", save: "Simpan PNG", hint: "Arahkan kursor untuk alasan singkat atau klik untuk membuka halaman kit.", sel: "Selektor (Fana / Vetto)", sum: "Terbatas Musim Panas" },
    sa: { title: "تصنيف SSR (تحديث 1.2)", subPvp: "جميع 25 SSR | 7 قواعد PvP (تحديث القاعدة #2) | اضغط لعرض المهارات", subPve: "جميع 25 SSR | القصة والغارات والتجميع | اضغط لعرض المهارات", pvp: "PvP (7 قواعد)", pve: "PvE / تجميع", copy: "نسخ PNG", save: "حفظ PNG", hint: "مرّر المؤشر لمعرفة السبب أو اضغط لفتح صفحة المهارات الكاملة.", sel: "المُختار (فانا / فيتو)", sum: "محدود الصيف" },
  };

  let mode = "pvp";

  const MOVED = {
    pvp: { "kahono-party": "NEW", "kiato": "NEW", "gifso": "NEW", "sally": "↓", "asta": "↓", "sol-marron": "↓" },
    pve: { "kahono-party": "NEW", "kiato": "NEW", "gifso": "NEW", "sally": "↓" },
  };

  function tx() {
    return TEXT[I.getLang()] || TEXT.en;
  }

  async function renderCanvas() {
    const tiers = TIERS[mode];
    const W = 1280, pad = 28, badgeW = 96, cardW = 132, cardH = 142, gap = 12, rowGap = 12;
    const order = ["SS", "S", "A", "B"];
    const perRow = Math.floor((W - pad * 2 - badgeW - gap * 3) / (cardW + gap));
    const rowHeights = order.map((t) => Math.max(1, Math.ceil(tiers[t].length / perRow)) * (cardH + gap) + gap);
    const headerH = 98, footerH = 44;
    const H = headerH + rowHeights.reduce((a, b) => a + b, 0) + rowGap * 3 + footerH + 22;

    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#07080d";
    ctx.fillRect(0, 0, W, H);

    const modeLabel = mode === "pvp" ? "PvP" : "PvE";
    const modePill = mode === "pvp" ? "PvP | 7 RULES" : "PvE | FARMING";
    ctx.fillStyle = "#f4d98d";
    ctx.font = "800 32px Georgia, serif";
    ctx.fillText(`Black Clover: Arise | SSR ${modeLabel} Tier List`, pad, 52);

    const pillW = 166, pillH = 34, pillX = W - pad - pillW, pillY = 26;
    ctx.fillStyle = mode === "pvp" ? "#ef4444" : "#10b981";
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(pillX, pillY, pillW, pillH, 10);
    else ctx.rect(pillX, pillY, pillW, pillH);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.font = "800 14px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(modePill, pillX + pillW / 2, pillY + pillH / 2);

    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#9a978c";
    ctx.font = "600 15px system-ui, sans-serif";
    ctx.fillText(mode === "pvp" ? "Patch 1.1 | 22 SSRs | 7 Global PvP Rules (updated Rule #2)" : "Patch 1.1 | 22 SSRs | Story, Raids & Farming", pad, 78);

    const loadImg = (src) => new Promise((res) => {
      const im = new Image();
      im.onload = () => res(im);
      im.onerror = () => res(null);
      im.src = src;
    });

    const tierColors = {
      SS: ["#ff7b7b", "#ef4444", "#fff"],
      S: ["#ffd27a", "#f59e0b", "#140f06"],
      A: ["#7dd3fc", "#0ea5e9", "#05131f"],
      B: ["#c4b5fd", "#8b5cf6", "#fff"],
    };
    const elColors = { Power: "#ef4444", Sense: "#10b981", Technique: "#38bdf8" };

    let y = headerH + 6;
    for (let ri = 0; ri < order.length; ri++) {
      const t = order[ri], rh = rowHeights[ri];
      ctx.fillStyle = "#0f111a";
      ctx.fillRect(pad, y, W - pad * 2, rh);
      const [c1, c2, tc] = tierColors[t];
      const grad = ctx.createLinearGradient(pad, y, pad + badgeW, y + rh);
      grad.addColorStop(0, c1); grad.addColorStop(1, c2);
      ctx.fillStyle = grad;
      ctx.fillRect(pad, y, badgeW, rh);
      ctx.fillStyle = tc;
      ctx.font = "800 34px Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(t, pad + badgeW / 2, y + rh / 2);

      const list = tiers[t];
      for (let i = 0; i < list.length; i++) {
        const u = BY_SLUG[list[i][0]];
        if (!u) continue;
        const col = i % perRow, row = Math.floor(i / perRow);
        const x = pad + badgeW + gap + col * (cardW + gap);
        const cy = y + gap + row * (cardH + gap);

        ctx.fillStyle = "#151824";
        ctx.fillRect(x, cy, cardW, cardH);
        ctx.strokeStyle = elColors[u.element] || "#555";
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 1, cy + 1, cardW - 2, cardH - 2);

        const im = await loadImg(u.img);
        if (im) {
          const s = Math.min((cardW - 14) / im.width, 96 / im.height);
          const iw = im.width * s, ih = im.height * s;
          ctx.drawImage(im, x + (cardW - iw) / 2, cy + 6 + (96 - ih) / 2, iw, ih);
        }

        ctx.fillStyle = elColors[u.element];
        ctx.beginPath();
        ctx.arc(x + 13, cy + 13, 5, 0, Math.PI * 2);
        ctx.fill();

        if (u.pool === "selector" || u.pool === "summer") {
          ctx.fillStyle = u.pool === "selector" ? "#fbbf24" : "#06b6d4";
          ctx.fillRect(x + cardW - 34, cy + 6, 28, 14);
          ctx.fillStyle = "#0b0f18";
          ctx.font = "800 8px system-ui, sans-serif";
          ctx.fillText(u.pool === "selector" ? "SEL" : "SUM", x + cardW - 20, cy + 13.5);
        }

        ctx.fillStyle = "#f4f1ea";
        ctx.font = "700 11px system-ui, sans-serif";
        const label = u.pool === "summer" ? u.name.replace(" Enoteca", "").replace(" Silva", "") + " (SS)" : u.name;
        ctx.fillText(label.length > 18 ? label.slice(0, 17) + "..." : label, x + cardW / 2, cy + 123);
      }
      y += rh + rowGap;
    }

    const ly = y + 10;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = "600 13px system-ui, sans-serif";
    let lx = pad;
    for (const [el, col] of [["Power", "#ef4444"], ["Sense", "#10b981"], ["Technique", "#38bdf8"]]) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(lx + 6, ly + 10, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#c9c5ba";
      ctx.fillText(el, lx + 18, ly + 10);
      lx += 105;
    }
    return c;
  }

  function downloadBlob(blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bca-ssr-${mode}-tier-list.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function render() {
    const t = tx();
    const tiers = TIERS[mode];
    const root = document.getElementById("tierlist-root");
    root.innerHTML = `
      <div class="tl-header">
        <div>
          <h1>${U.esc(t.title)}</h1>
          <p>${U.esc(mode === "pvp" ? t.subPvp : t.subPve)}</p>
        </div>
        <div class="tl-controls">
          <div class="tl-toggle" role="group">
            <button type="button" class="tl-btn${mode === "pvp" ? " active" : ""}" id="tl-pvp">${U.esc(t.pvp)}</button>
            <button type="button" class="tl-btn${mode === "pve" ? " active" : ""}" id="tl-pve">${U.esc(t.pve)}</button>
          </div>
          <button type="button" class="tl-btn-gold" id="tl-copy">${U.esc(t.copy)}</button>
          <button type="button" class="tl-btn-outline" id="tl-save">${U.esc(t.save)}</button>
        </div>
      </div>
      <div class="tl-board">
        ${["SS", "S", "A", "B"].map((tier) => `
          <div class="tl-row">
            <div class="tl-badge tl-${tier}">${tier}</div>
            <div class="tl-slots">
              ${tiers[tier].map(([slug, why]) => {
                const u = BY_SLUG[slug];
                if (!u) return "";
                const mv = (MOVED[mode] && MOVED[mode][slug]) || "";
                const mvStyle = mv === "NEW"
                  ? "background:#10b981;color:#052e16"
                  : mv === "↑" ? "background:#38bdf8;color:#082f49"
                  : "background:#ef4444;color:#fff";
                const ptag = mv
                  ? `<span class="tl-ptag" style="${mvStyle}">${mv}</span>`
                  : u.pool === "selector" ? '<span class="tl-ptag selector">SEL</span>'
                  : u.pool === "summer" ? '<span class="tl-ptag summer">SUM</span>' : "";
                const label = u.pool === "summer" ? `${u.name} (SS)` : u.name;
                const localizedRole = I.t(`role_${u.role}`) !== `role_${u.role}` ? I.t(`role_${u.role}`) : u.role;
                const whyText = `${u.name} (${I.t(`el_${u.element}`)} ${localizedRole}): ${I.tr(why)}`;
                return `
                  <a href="${U.esc(I.href(`mage.html?id=${slug}`))}" class="tl-card" data-el="${u.element}" data-why="${U.esc(whyText)}">
                    <div class="tl-art">
                      <span class="tl-el-dot ${u.element}"></span>
                      ${ptag}
                      <img src="${U.esc(u.img)}" alt="${U.esc(u.name)}" loading="lazy">
                    </div>
                    <div class="tl-name">${U.esc(label)}</div>
                  </a>
                `;
              }).join("")}
            </div>
          </div>
        `).join("")}
      </div>
      <div class="tl-reason" id="tl-reason">${U.esc(t.hint)}</div>
      <div class="tl-legend">
        <span class="tl-leg"><i style="background:var(--el-power)"></i>${U.esc(I.t("el_Power"))}</span>
        <span class="tl-leg"><i style="background:var(--el-sense)"></i>${U.esc(I.t("el_Sense"))}</span>
        <span class="tl-leg"><i style="background:var(--el-tech)"></i>${U.esc(I.t("el_Technique"))}</span>
        <span class="tl-leg"><span class="tl-ptag selector" style="position:static">SEL</span> ${U.esc(t.sel)}</span>
        <span class="tl-leg"><span class="tl-ptag summer" style="position:static">SUM</span> ${U.esc(t.sum)}</span>
      </div>
    `;

    root.querySelectorAll(".tl-card").forEach((c) => {
      c.addEventListener("mouseenter", () => {
        document.getElementById("tl-reason").textContent = c.dataset.why;
      });
    });

    document.getElementById("tl-pvp").onclick = () => { mode = "pvp"; render(); };
    document.getElementById("tl-pve").onclick = () => { mode = "pve"; render(); };

    document.getElementById("tl-save").onclick = async () => {
      const btn = document.getElementById("tl-save");
      btn.textContent = "...";
      try {
        const c = await renderCanvas();
        c.toBlob((blob) => {
          if (blob) downloadBlob(blob);
          btn.textContent = "Saved!";
          setTimeout(() => { btn.textContent = tx().save; }, 1600);
        }, "image/png");
      } catch {
        btn.textContent = "Error";
        setTimeout(() => { btn.textContent = tx().save; }, 1600);
      }
    };

    document.getElementById("tl-copy").onclick = async () => {
      const btn = document.getElementById("tl-copy");
      btn.textContent = "...";
      try {
        const c = await renderCanvas();
        const blob = await new Promise((res, rej) => c.toBlob((b) => b ? res(b) : rej(), "image/png"));
        if (navigator.clipboard && window.ClipboardItem) {
          try {
            await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
            btn.textContent = "Copied!";
            setTimeout(() => { btn.textContent = tx().copy; }, 1600);
            return;
          } catch {}
        }
        downloadBlob(blob);
        btn.textContent = "Saved!";
      } catch {
        btn.textContent = "Error";
      }
      setTimeout(() => { btn.textContent = tx().copy; }, 1600);
    };
  }

  U.mountShell("tierlist", render);
  render();
})();
