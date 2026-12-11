/* KONA Softbait, Jig Head & Lead-Free Ballast Matcher Engine (2026-12-11) */
(function () {
  const LANG = (document.documentElement.getAttribute("data-kona-home-lang") || "en").toLowerCase();

  const I18N = {
    en: {
      exitZoneLabel: "Ideal Exit Zone (25–30%)",
      exitNote: "Keeps tail action natural",
      hookSizeLabel: "Recommended Hook Size",
      stingerLabel: "Stinger / Trailer Treble",
      stingerNone: "Not needed (tail priority)",
      stingerOpt: "Optional",
      stingerRec: "Recommended",
      primaryKicker: "PRIMARY KONA OEM HOOK",
      stingerKicker: "MATCHED STINGER TREBLE",
      addBtn: "+ Add to OEM Sample Basket",
      specBtn: "View Spec & 3D →",
      copySpecBtn: "Copy OEM Rig Spec",
      fatWarn: "Fat Shad / Kopyto Profile Alert: Use a Wide-Gap (Weitbogen) hook or step up +1 hook size so the point clears the tall dorsal body cleanly.",
      chebNote: "Cheburashka Lead-Free Rig: Articulated tungsten/steel/bismuth weight detaches from the hook—popular across EU/DE markets under EU 2026/2501.",
      euOk: (mat, w) => `✓ EU 2026/2501 Compliant (${mat} @ ${w} g): Lead-free ballast material. Note: Carbon-steel bare hooks & trebles are NOT banned under EU 2026/2501.`,
      euWarn: (w) => {
        const cutoff = w <= 50 ? "2029-12-03 (≤50 g sinkers/jigs)" : "2031-12-03 (>50 g – 1 kg sinkers/jigs)";
        return `⚠ EU 2026/2501 Lead Restriction (${w} g): Lead phase-out cutoff is ${cutoff} (drop-off weights & retail warnings apply from 2027-06-03). Bare steel hooks & trebles remain exempt.`;
      },
      addedToast: (sku) => `Added ${sku} to KONA OEM Sample Basket`,
      copiedToast: "Copied OEM Softbait & Ballast Spec to clipboard",
      diaUnit: "mm Ø",
      vsLead: "vs Lead",
      leadBase: "Baseline (0%)",
      bpTitle: (len, prof) => `Live Rig Blueprint · ${len.toFixed(1)} cm (${(len / 2.54).toFixed(1)}") · ${prof}`,
      bpExitBadge: (a, b) => `Exit Zone: ${a}–${b} cm (25–30%)`
    },
    zh: {
      exitZoneLabel: "理想出钩区 (前 25–30%)",
      exitNote: "保护软虫尾摆，不僵硬",
      hookSizeLabel: "推荐主钩号数",
      stingerLabel: "尾部助投三本钩 (Stinger)",
      stingerNone: "无需加挂（保尾摆）",
      stingerOpt: "可选配",
      stingerRec: "建议加挂",
      primaryKicker: "主推 KONA OEM 型号",
      stingerKicker: "配套尾部三本钩",
      addBtn: "+ 加入 OEM 样品篮",
      specBtn: "查看详情与 3D →",
      copySpecBtn: "复制 OEM 配型清单",
      fatWarn: "胖身软鱼（如 Kopyto / 宽背泳饵）提示：建议选用宽钩门（Wide-Gap）型号或上调 1 个钩号，确保刺鱼时钩尖充分露出背脊。",
      chebNote: "切布拉什卡（Cheburashka）无铅快拆钓组：可拆钨钢/钢/铋配重与鱼钩分离，是欧盟 EU 2026/2501 禁铅法规下的主流替换方案。",
      euOk: (mat, w) => `✓ 符合 EU 2026/2501 无铅合规（${mat} · ${w} g）：无铅配重材质。注：碳钢裸钩与三本钩本身不在欧盟禁铅范围内。`,
      euWarn: (w) => {
        const cutoff = w <= 50 ? "2029-12-03（≤50 g 铅坠/铅头钩）" : "2031-12-03（>50 g–1 kg 铅坠/铅头钩）";
        return `⚠ EU 2026/2501 含铅限制（${w} g）：欧盟禁铅截止节点为 ${cutoff}（含铅脱落配重与零售警示自 2027-06-03 起执行）；纯钢鱼钩与三本钩豁免。`;
      },
      addedToast: (sku) => `已将 ${sku} 加入 KONA OEM 样品篮`,
      copiedToast: "已复制软虫配型与无铅配重工程清单",
      diaUnit: "mm 球径",
      vsLead: "对比铅球",
      leadBase: "基准 (0%)",
      bpTitle: (len, prof) => `实时装配蓝图 · ${len.toFixed(1)} cm (${(len / 2.54).toFixed(1)}") · ${prof}`,
      bpExitBadge: (a, b) => `前 1/3 出钩区：${a}–${b} cm`
    },
    de: {
      exitZoneLabel: "Austrittszone (vorderes Drittel 25–30%)",
      exitNote: "Erhält das natürliche Schwanzspiel",
      hookSizeLabel: "Empfohlene Hakengröße",
      stingerLabel: "Stinger / Angstdrilling",
      stingerNone: "Nicht nötig (Laufverhalten)",
      stingerOpt: "Optional",
      stingerRec: "Empfohlen",
      primaryKicker: "KONA OEM HAUPTHAKEN",
      stingerKicker: "PASSENDER STINGER-DRILLING",
      addBtn: "+ In OEM-Musterkorb",
      specBtn: "Daten & 3D →",
      copySpecBtn: "OEM-Spezifikation kopieren",
      fatWarn: "Bauchiger Gummifisch (z. B. Kopyto): Bitte Weitbogen-Haken (Wide-Gap) wählen oder 1 Größe größer gehen, damit die Hakenspitze frei greift.",
      chebNote: "Cheburashka Bleifrei-Rig: Abnehmbares Tungsten-/Stahl-/Wismut-Gewicht mit Offset- oder Einzelhaken — ideal für EU 2026/2501.",
      euOk: (mat, w) => `✓ EU 2026/2501 Bleifrei-konform (${mat} @ ${w} g). Hinweis: Reine Stahlhaken & Drillinge fallen NICHT unter das EU-Bleiverbot.`,
      euWarn: (w) => {
        const cutoff = w <= 50 ? "03.12.2029 (≤50 g Bleigewichte/Jigköpfe)" : "03.12.2031 (>50 g–1 kg)";
        return `⚠ EU 2026/2501 Bleiverbot (${w} g): Auslauffrist ${cutoff} (Hinweispflicht ab 03.06.2027). Reine Stahlhaken & Drillinge bleiben erlaubt.`;
      },
      addedToast: (sku) => `${sku} in den KONA Musterkorb gelegt`,
      copiedToast: "OEM-Spezifikation in die Zwischenablage kopiert",
      diaUnit: "mm Ø",
      vsLead: "vs. Blei",
      leadBase: "Referenz (0%)",
      bpTitle: (len, prof) => `Live-Montage-Skizze · ${len.toFixed(1)} cm · ${prof}`,
      bpExitBadge: (a, b) => `Austritt: ${a}–${b} cm (25–30%)`
    }
  };
  // Fallback ja/es/pt to clean English technical labels with localized toast/status where needed
  const T = I18N[LANG] || I18N.en;

  const MATERIALS = [
    {
      id: "tungsten", name: "Sintered Tungsten (W-Ni-Fe)", density: 18.0, melt: "~3,422 °C (6,192 °F)",
      color: "#6366F1", euCompliant: true, mold: "Sintered / Brazed only (cannot pour in aluminum Do-It molds)"
    },
    {
      id: "lead", name: "Lead (Pb · Baseline)", density: 11.34, melt: "327.5 °C (621 °F)",
      color: "#64748B", euCompliant: false, mold: "Aluminum Do-It mold pourable (EU 2026/2501 restricted)"
    },
    {
      id: "bismuth", name: "Bismuth / Bi-Sn Alloy", density: 9.78, melt: "271.4 °C (520 °F)",
      color: "#0F766E", euCompliant: true, mold: "Do-It aluminum mold pourable (preheat mold + oil-free degreased hook)"
    },
    {
      id: "steel", name: "Carbon / Stainless Steel", density: 7.85, melt: "~1,425–1,540 °C",
      color: "#0284C7", euCompliant: true, mold: "Machined / Stamped (Cheburashka & drop-shot weights)"
    },
    {
      id: "tin", name: "Tin (Sn)", density: 7.31, melt: "231.9 °C (449 °F)",
      color: "#0891B2", euCompliant: true, mold: "Do-It aluminum mold pourable (soft finesse jigs)"
    },
    {
      id: "zinc", name: "Zinc (Zn)", density: 7.14, melt: "419.5 °C (787 °F)",
      color: "#D97706", euCompliant: true, mold: "Die-cast / high-temp mold (higher melt temp & shrinkage)"
    }
  ];

  const state = {
    length: 10.0,
    profile: "slim",
    rig: "jig90",
    wire: "2x",
    weight: 14,
    material: "tungsten"
  };

  function getSizing(len, rig) {
    if (len <= 7.0) return { jig: "#2 – #1", ewg: "#2 – 1/0", stinger: null, stingerMode: "none" };
    if (len <= 9.0) return { jig: "#1 – 2/0", ewg: "1/0 – 2/0", stinger: "#10 – #12", stingerMode: "opt" };
    if (len <= 11.5) return { jig: "3/0 – 4/0", ewg: "3/0 – 4/0", stinger: "#8", stingerMode: "opt" };
    if (len <= 14.5) return { jig: "4/0 – 5/0", ewg: "4/0 – 5/0", stinger: "1× #8 – #6", stingerMode: "rec" };
    if (len <= 18.5) return { jig: "5/0 – 6/0", ewg: "5/0 – 6/0", stinger: "1× #4 – #2", stingerMode: "rec" };
    return { jig: "7/0 – 8/0", ewg: "7/0 – 10/0", stinger: "1–2× #2 – 1/0", stingerMode: "rec" };
  }

  function getPrimaryHook(rig, wire, len) {
    if (rig === "ewg") {
      if (len >= 19) {
        return { sku: "L43201", name: "Big Worm Heavy Offset Hook (6/0#–10/0#)", url: "https://www.konacn.com/products/worm-ewg-hooks/", utm: "" };
      }
      return { sku: "L41101", name: "EWG Extra-Wide Gap Worm Hook (2/0#–10/0#)", url: "https://www.konacn.com/products/l41101-ewg-worm-hook/", utm: "GB/T 228.1-2021 Lab: 30.60 kgf @ 2/0# (n=1)" };
    }
    if (rig === "cheb") {
      return { sku: "L41101", name: "EWG Offset / Cheburashka Hook (2/0#–10/0#)", url: "https://www.konacn.com/products/l41101-ewg-worm-hook/", utm: "GB/T 228.1-2021 Lab: 30.60 kgf @ 2/0# (n=1)" };
    }
    if (rig === "wacky") {
      return { sku: "L60001", name: "Wacky / Drop Shot Finesse Hook (1/0#–3/0#)", url: "https://www.konacn.com/products/wacky-spoon-hooks/", utm: "" };
    }
    // jig90
    if (len >= 19) {
      return { sku: "L52601", name: "Big Bait Heavy Jig Head Hook (6/0#–8/0#)", url: "https://www.konacn.com/products/jig-head-hooks/", utm: "" };
    }
    if (wire === "1x") {
      return { sku: "L51501", name: "AJ / Light-Game Jig Head Hook (6#–6/0#)", url: "https://www.konacn.com/products/jig-head-hooks/", utm: "GB/T 228.1-2021 Lab: 17.95 kgf @ 3/0# (n=1)" };
    }
    return { sku: "L50201", name: "90° Triangle Bare Jig Hook · Do-It Mold Fit (1/0#–7/0#)", url: "https://www.konacn.com/products/l50201-90-degree-jig-hook/", utm: "90° Leg · Oil-Free Degreased for Lead/Bismuth" };
  }

  function getStingerHook(wire) {
    if (wire === "1x") {
      return { sku: "L20101", name: "ST36 1X Standard Stinger Treble", url: "https://www.konacn.com/products/l20101-st36-1x-treble-hook/", utm: "GB/T 228.1-2021 Lab: 19.22 kgf @ 2# (n=3)" };
    }
    return { sku: "L20001", name: "ST46 2X Strong Stinger Treble", url: "https://www.konacn.com/products/l20001-st46-2x-treble-hook/", utm: "GB/T 228.1-2021 Lab: 23.97 kgf @ 2# (n=3)" };
  }

  function calcSphere(weightG, density) {
    const vol = weightG / density; // cm3
    const diaMm = 2 * Math.cbrt((3 * vol) / (4 * Math.PI)) * 10;
    const leadVol = weightG / 11.34;
    const leadDia = 2 * Math.cbrt((3 * leadVol) / (4 * Math.PI)) * 10;
    const volPct = ((vol / leadVol) - 1) * 100;
    const diaPct = ((diaMm / leadDia) - 1) * 100;
    return { vol, diaMm, leadDia, volPct, diaPct };
  }

  function pushBasket(sku, name, url) {
    if (typeof window.addToBasket === "function") {
      window.addToBasket(sku, name, url);
      return;
    }
    try {
      const key = "kona_quote_basket_v1";
      const arr = JSON.parse(localStorage.getItem(key) || "[]");
      if (!arr.some((x) => x.sku === sku)) arr.push({ sku, name, url, qty: 1 });
      localStorage.setItem(key, JSON.stringify(arr));
    } catch (_) {}
  }

  function showToast(msg) {
    const el = document.getElementById("ksjm-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("is-show"), 2600);
  }

  function renderBlueprintSVG() {
    const svg = document.getElementById("ksjm-svg");
    if (!svg) return;
    const len = state.length;
    const startX = 110;
    const maxW = 540;
    const baitW = Math.max(190, Math.min(maxW, (len / 22) * maxW));
    const endX = startX + baitW;
    const midY = 132;
    const exitMinX = startX + baitW * 0.25;
    const exitMaxX = startX + baitW * 0.30;
    const exitMidX = startX + baitW * 0.28;

    // Softbait silhouette
    let bodyPath = "";
    if (state.profile === "fat") {
      bodyPath = `M ${startX} ${midY - 20} C ${startX + baitW * 0.28} ${midY - 50}, ${startX + baitW * 0.68} ${midY - 36}, ${endX - 24} ${midY - 10} L ${endX} ${midY - 26} L ${endX - 6} ${midY + 26} L ${endX - 24} ${midY + 10} C ${startX + baitW * 0.68} ${midY + 38}, ${startX + baitW * 0.28} ${midY + 46}, ${startX} ${midY + 22} Z`;
    } else if (state.profile === "worm") {
      bodyPath = `M ${startX} ${midY - 10} L ${endX - 10} ${midY - 8} Q ${endX + 4} ${midY} ${endX - 10} ${midY + 8} L ${startX} ${midY + 10} Q ${startX - 8} ${midY} ${startX} ${midY - 10} Z`;
    } else if (state.profile === "craw") {
      bodyPath = `M ${startX} ${midY - 16} Q ${startX + baitW * 0.45} ${midY - 26} ${startX + baitW * 0.72} ${midY - 12} L ${endX} ${midY - 30} L ${endX - 14} ${midY - 4} L ${endX} ${midY + 30} L ${startX + baitW * 0.72} ${midY + 12} Q ${startX + baitW * 0.45} ${midY + 26} ${startX} ${midY + 16} Z`;
    } else {
      // slim shad
      bodyPath = `M ${startX} ${midY - 15} C ${startX + baitW * 0.30} ${midY - 30}, ${startX + baitW * 0.72} ${midY - 18}, ${endX - 22} ${midY - 7} L ${endX} ${midY - 22} L ${endX - 5} ${midY + 22} L ${endX - 22} ${midY + 7} C ${startX + baitW * 0.72} ${midY + 20}, ${startX + baitW * 0.30} ${midY + 28}, ${startX} ${midY + 15} Z`;
    }

    // Ballast sphere radius scaled
    const mat = MATERIALS.find((m) => m.id === state.material) || MATERIALS[0];
    const sp = calcSphere(state.weight, mat.density);
    const rSel = Math.max(9, Math.min(26, sp.diaMm * 1.15));
    const rLead = Math.max(9, Math.min(26, sp.leadDia * 1.15));

    // Hook SVG
    let hookSvg = "";
    if (state.rig === "jig90") {
      hookSvg = `
        <circle cx="${startX - rSel * 0.7}" cy="${midY}" r="${rLead.toFixed(1)}" fill="none" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 3" />
        <circle cx="${startX - rSel * 0.7}" cy="${midY}" r="${rSel.toFixed(1)}" fill="${mat.color}" fill-opacity="0.88" stroke="#E2E8F0" stroke-width="1.5" />
        <line x1="${startX - rSel * 0.7}" y1="${midY - rSel}" x2="${startX - rSel * 0.7}" y2="${midY - rSel - 14}" stroke="#F8FAFC" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="${startX - rSel * 0.7}" cy="${midY - rSel - 18}" r="4.5" fill="none" stroke="#F8FAFC" stroke-width="2.4"/>
        <path d="M ${startX - 2} ${midY} L ${exitMidX} ${midY} C ${exitMidX + 18} ${midY}, ${exitMidX + 20} ${midY - 46}, ${exitMidX - 4} ${midY - 44}" fill="none" stroke="#F8FAFC" stroke-width="3" stroke-linecap="round"/>
      `;
    } else if (state.rig === "ewg") {
      hookSvg = `
        <circle cx="${startX - 8}" cy="${midY}" r="4.5" fill="none" stroke="#F8FAFC" stroke-width="2.4"/>
        <path d="M ${startX - 3} ${midY} L ${startX + 12} ${midY} L ${startX + 16} ${midY + 24} C ${startX + 36} ${midY + 46}, ${exitMidX + 24} ${midY + 34}, ${exitMidX + 18} ${midY - 26} L ${exitMidX - 2} ${midY - 28}" fill="none" stroke="#F8FAFC" stroke-width="3" stroke-linecap="round"/>
      `;
    } else if (state.rig === "cheb") {
      hookSvg = `
        <circle cx="${startX - 26}" cy="${midY}" r="${rLead.toFixed(1)}" fill="none" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 3" />
        <circle cx="${startX - 26}" cy="${midY}" r="${rSel.toFixed(1)}" fill="${mat.color}" fill-opacity="0.88" stroke="#E2E8F0" stroke-width="1.5" />
        <line x1="${startX - 26 + rSel}" y1="${midY}" x2="${startX - 2}" y2="${midY}" stroke="#38BDF8" stroke-width="2.2"/>
        <path d="M ${startX - 2} ${midY} L ${startX + 12} ${midY} L ${startX + 16} ${midY + 22} C ${startX + 36} ${midY + 42}, ${exitMidX + 22} ${midY + 30}, ${exitMidX + 16} ${midY - 28} L ${exitMidX - 2} ${midY - 28}" fill="none" stroke="#F8FAFC" stroke-width="3" stroke-linecap="round"/>
      `;
    } else {
      // wacky
      const midBaitX = startX + baitW * 0.48;
      hookSvg = `
        <rect x="${midBaitX - 4}" y="${midY - 12}" width="8" height="24" rx="2" fill="#F59E0B" opacity="0.9"/>
        <path d="M ${midBaitX} ${midY - 38} L ${midBaitX} ${midY - 12} C ${midBaitX} ${midY + 14}, ${midBaitX + 26} ${midY + 14}, ${midBaitX + 24} ${midY - 18}" fill="none" stroke="#F8FAFC" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="${midBaitX}" cy="${midY - 42}" r="4.5" fill="none" stroke="#F8FAFC" stroke-width="2.4"/>
      `;
    }

    // Stinger treble when len >= 10
    const showStinger = len >= 9.5 && state.rig !== "wacky";
    const stingerX = startX + baitW * 0.66;
    const stingerSvg = showStinger ? `
      <g id="ksjm-stinger-group">
        <line x1="${startX - 4}" y1="${midY - 6}" x2="${stingerX}" y2="${midY + 26}" stroke="#FBBF24" stroke-width="1.8" stroke-dasharray="4 3"/>
        <path d="M ${stingerX} ${midY + 26} L ${stingerX} ${midY + 44} M ${stingerX} ${midY + 44} C ${stingerX - 10} ${midY + 52}, ${stingerX - 14} ${midY + 40}, ${stingerX - 9} ${midY + 34} M ${stingerX} ${midY + 44} C ${stingerX + 10} ${midY + 52}, ${stingerX + 14} ${midY + 40}, ${stingerX + 9} ${midY + 34}" fill="none" stroke="#FBBF24" stroke-width="2.5" stroke-linecap="round"/>
        <text x="${stingerX + 16}" y="${midY + 48}" fill="#FDE68A" font-size="11" font-weight="700">Stinger Treble</text>
      </g>
    ` : "";

    // Ruler ticks
    let ticks = "";
    const stepCm = len > 14 ? 2 : 1;
    for (let c = 0; c <= Math.floor(len); c += stepCm) {
      const tx = startX + (c / len) * baitW;
      ticks += `<line x1="${tx.toFixed(1)}" y1="224" x2="${tx.toFixed(1)}" y2="234" stroke="#64748B" stroke-width="1.2"/>`;
      ticks += `<text x="${tx.toFixed(1)}" y="249" fill="#94A3B8" font-size="10.5" text-anchor="middle">${c}cm</text>`;
    }

    svg.innerHTML = `
      <defs>
        <pattern id="ksjm-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#1E293B" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="720" height="264" fill="url(#ksjm-grid)" rx="8"/>
      <rect x="${exitMinX.toFixed(1)}" y="26" width="${(exitMaxX - exitMinX).toFixed(1)}" height="190" fill="#14B8A6" fill-opacity="0.16" stroke="#2DD4BF" stroke-width="1" stroke-dasharray="3 3"/>
      <text x="${((exitMinX + exitMaxX) / 2).toFixed(1)}" y="20" fill="#5EEAD4" font-size="10.5" font-weight="700" text-anchor="middle">25–30% EXIT</text>
      <path d="${bodyPath}" fill="#38BDF8" fill-opacity="0.24" stroke="#38BDF8" stroke-width="2.2"/>
      ${hookSvg}
      ${stingerSvg}
      <line x1="${startX}" y1="224" x2="${endX.toFixed(1)}" y2="224" stroke="#64748B" stroke-width="1.5"/>
      ${ticks}
    `;
  }

  function renderSpheresSVG() {
    const svg = document.getElementById("ksjm-spheres-svg");
    if (!svg) return;
    const cols = MATERIALS.length;
    const colW = 720 / cols;
    let html = "";
    MATERIALS.forEach((m, i) => {
      const cx = colW * i + colW / 2;
      const sp = calcSphere(state.weight, m.density);
      const r = Math.max(8, Math.min(34, sp.diaMm * 1.18));
      const isSel = m.id === state.material;
      html += `
        <g data-mat-click="${m.id}" style="cursor:pointer">
          ${isSel ? `<rect x="${(colW * i + 5).toFixed(1)}" y="4" width="${(colW - 10).toFixed(1)}" height="114" rx="10" fill="#F3F0FF" stroke="#3F208A" stroke-width="1.8"/>` : ""}
          <circle cx="${cx.toFixed(1)}" cy="46" r="${r.toFixed(1)}" fill="${m.color}" fill-opacity="0.88" stroke="${isSel ? "#251158" : "#FFFFFF"}" stroke-width="2"/>
          <text x="${cx.toFixed(1)}" y="96" fill="#0F172A" font-size="11.5" font-weight="700" text-anchor="middle">${m.id.toUpperCase()}</text>
          <text x="${cx.toFixed(1)}" y="111" fill="#475569" font-size="11" text-anchor="middle">${sp.diaMm.toFixed(1)} mm</text>
        </g>
      `;
    });
    svg.innerHTML = html;
    svg.querySelectorAll("[data-mat-click]").forEach((g) => {
      g.addEventListener("click", () => {
        state.material = g.getAttribute("data-mat-click");
        renderAll();
      });
    });
  }

  function renderAll() {
    const len = state.length;
    const sizing = getSizing(len, state.rig);
    const primary = getPrimaryHook(state.rig, state.wire, len);
    const stinger = getStingerHook(state.wire);
    const exitA = (len * 0.25).toFixed(1);
    const exitB = (len * 0.30).toFixed(1);

    const lenVal = document.getElementById("ksjm-len-val");
    if (lenVal) lenVal.textContent = `${len.toFixed(1)} cm / ${(len / 2.54).toFixed(1)}"`;

    const wtVal = document.getElementById("ksjm-wt-val");
    if (wtVal) wtVal.textContent = `${state.weight} g / ${(state.weight / 28.3495).toFixed(2)} oz`;

    const bpTitle = document.getElementById("ksjm-bp-title");
    if (bpTitle) bpTitle.textContent = T.bpTitle(len, state.profile.toUpperCase());
    const bpExit = document.getElementById("ksjm-bp-exit");
    if (bpExit) bpExit.textContent = T.bpExitBadge(exitA, exitB);

    const kpiHook = document.getElementById("ksjm-kpi-hook");
    if (kpiHook) kpiHook.textContent = state.rig === "ewg" || state.rig === "cheb" ? sizing.ewg : sizing.jig;
    const kpiExit = document.getElementById("ksjm-kpi-exit");
    if (kpiExit) kpiExit.textContent = `${exitA} – ${exitB} cm`;
    const kpiStinger = document.getElementById("ksjm-kpi-stinger");
    if (kpiStinger) {
      kpiStinger.textContent = sizing.stingerMode === "none" ? T.stingerNone : `${sizing.stingerMode === "rec" ? T.stingerRec : T.stingerOpt}: ${sizing.stinger}`;
    }

    const alertBox = document.getElementById("ksjm-alert-box");
    if (alertBox) {
      let alerts = "";
      if (state.profile === "fat") alerts += `<div class="ksjm-alert">${T.fatWarn}</div>`;
      if (state.rig === "cheb") alerts += `<div class="ksjm-alert ksjm-alert--teal">${T.chebNote}</div>`;
      alertBox.innerHTML = alerts;
    }

    const skuBox = document.getElementById("ksjm-sku-box");
    if (skuBox) {
      const showStingerCard = sizing.stingerMode !== "none" && state.rig !== "wacky";
      skuBox.innerHTML = `
        <div class="ksjm-sku-card ksjm-sku-card--primary">
          <div>
            <div class="ksjm-sku-kicker">${T.primaryKicker}</div>
            <div class="ksjm-sku-code" id="ksjm-primary-sku">${primary.sku}</div>
            <div class="ksjm-sku-name">${primary.name}</div>
            ${primary.utm ? `<div class="ksjm-utm-pill">✓ ${primary.utm}</div>` : ""}
          </div>
          <div class="ksjm-sku-actions">
            <button type="button" class="ksjm-btn-primary" id="ksjm-add-primary">${T.addBtn}</button>
            <a class="ksjm-btn-sec" href="${primary.url}">${T.specBtn}</a>
          </div>
        </div>
        ${showStingerCard ? `
        <div class="ksjm-sku-card">
          <div>
            <div class="ksjm-sku-kicker">${T.stingerKicker} (${sizing.stinger})</div>
            <div class="ksjm-sku-code">${stinger.sku}</div>
            <div class="ksjm-sku-name">${stinger.name}</div>
            <div class="ksjm-utm-pill">✓ ${stinger.utm}</div>
          </div>
          <div class="ksjm-sku-actions">
            <button type="button" class="ksjm-btn-primary" id="ksjm-add-stinger">${T.addBtn}</button>
            <a class="ksjm-btn-sec" href="${stinger.url}">${T.specBtn}</a>
          </div>
        </div>` : `
        <div class="ksjm-sku-card">
          <div>
            <div class="ksjm-sku-kicker">${T.stingerKicker}</div>
            <div class="ksjm-sku-code">—</div>
            <div class="ksjm-sku-name">${T.stingerNone}</div>
          </div>
          <div class="ksjm-sku-actions">
            <button type="button" class="ksjm-btn-sec" id="ksjm-copy-spec">${T.copySpecBtn}</button>
          </div>
        </div>`}
      `;
      document.getElementById("ksjm-add-primary")?.addEventListener("click", () => {
        pushBasket(primary.sku, `${primary.name} [Softbait ${len.toFixed(1)}cm]`, primary.url);
        showToast(T.addedToast(primary.sku));
      });
      document.getElementById("ksjm-add-stinger")?.addEventListener("click", () => {
        pushBasket(stinger.sku, `${stinger.name} [Stinger ${sizing.stinger}]`, stinger.url);
        showToast(T.addedToast(stinger.sku));
      });
      document.getElementById("ksjm-copy-spec")?.addEventListener("click", copySpec);
    }

    // Ballast Table & EU Banner
    const selMat = MATERIALS.find((m) => m.id === state.material) || MATERIALS[0];
    const euBanner = document.getElementById("ksjm-eu-banner");
    if (euBanner) {
      euBanner.className = `ksjm-eu-banner ${selMat.euCompliant ? "ksjm-eu-banner--ok" : "ksjm-eu-banner--warn"}`;
      euBanner.textContent = selMat.euCompliant ? T.euOk(selMat.name, state.weight) : T.euWarn(state.weight);
    }

    const tbody = document.getElementById("ksjm-ballast-tbody");
    if (tbody) {
      tbody.innerHTML = MATERIALS.map((m) => {
        const sp = calcSphere(state.weight, m.density);
        const volStr = m.id === "lead" ? T.leadBase : `${sp.volPct > 0 ? "+" : ""}${sp.volPct.toFixed(1)}%`;
        const diaStr = m.id === "lead" ? T.leadBase : `${sp.diaPct > 0 ? "+" : ""}${sp.diaPct.toFixed(1)}%`;
        const euTag = m.euCompliant ? `<span class="ksjm-badge-ok">EU Compliant</span>` : `<span class="ksjm-badge-warn">${state.weight <= 50 ? "Cutoff 2029-12-03" : "Cutoff 2031-12-03"}</span>`;
        return `
          <tr class="${m.id === state.material ? "is-selected" : ""}" data-row-mat="${m.id}">
            <td><strong>${m.name}</strong></td>
            <td>${m.density.toFixed(2)} g/cm³</td>
            <td data-dia-mat="${m.id}"><strong>${sp.diaMm.toFixed(1)} mm</strong> (${diaStr})</td>
            <td>${sp.vol.toFixed(2)} cm³ (${volStr})</td>
            <td>${euTag}</td>
            <td>${m.mold}</td>
          </tr>
        `;
      }).join("");
    }

    // Active button states
    document.querySelectorAll("[data-preset-len]").forEach((b) => b.classList.toggle("is-active", parseFloat(b.dataset.presetLen) === len));
    document.querySelectorAll("[data-profile]").forEach((b) => b.classList.toggle("is-active", b.dataset.profile === state.profile));
    document.querySelectorAll("[data-rig]").forEach((b) => b.classList.toggle("is-active", b.dataset.rig === state.rig));
    document.querySelectorAll("[data-wire]").forEach((b) => b.classList.toggle("is-active", b.dataset.wire === state.wire));
    document.querySelectorAll("[data-preset-wt]").forEach((b) => b.classList.toggle("is-active", parseFloat(b.dataset.presetWt) === state.weight));
    document.querySelectorAll("[data-mat]").forEach((b) => b.classList.toggle("is-active", b.dataset.mat === state.material));

    renderBlueprintSVG();
    renderSpheresSVG();
  }

  function copySpec() {
    const sizing = getSizing(state.length, state.rig);
    const primary = getPrimaryHook(state.rig, state.wire, state.length);
    const mat = MATERIALS.find((m) => m.id === state.material) || MATERIALS[0];
    const sp = calcSphere(state.weight, mat.density);
    const txt = [
      `KONA OEM Softbait & Lead-Free Rig Spec (QB/T 2927.1-2025)`,
      `- Softbait: ${state.length.toFixed(1)} cm (${state.profile}) | Ideal Exit Zone: ${(state.length * 0.25).toFixed(1)}–${(state.length * 0.30).toFixed(1)} cm`,
      `- Rig: ${state.rig.toUpperCase()} | Recommended Hook Size: ${state.rig === "ewg" || state.rig === "cheb" ? sizing.ewg : sizing.jig}`,
      `- Matched KONA SKU: ${primary.sku} (${primary.name})`,
      `- Stinger Treble: ${sizing.stinger || "None"}`,
      `- Ballast: ${state.weight} g ${mat.name} (${sp.diaMm.toFixed(1)} mm sphere Ø, ${sp.vol.toFixed(2)} cm³)`
    ].join("\n");
    navigator.clipboard?.writeText(txt).catch(() => {});
    showToast(T.copiedToast);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const lenSlider = document.getElementById("ksjm-len-slider");
    lenSlider?.addEventListener("input", () => { state.length = parseFloat(lenSlider.value); renderAll(); });
    document.querySelectorAll("[data-preset-len]").forEach((b) => b.addEventListener("click", () => {
      state.length = parseFloat(b.dataset.presetLen);
      if (lenSlider) lenSlider.value = String(state.length);
      renderAll();
    }));
    document.querySelectorAll("[data-profile]").forEach((b) => b.addEventListener("click", () => { state.profile = b.dataset.profile; renderAll(); }));
    document.querySelectorAll("[data-rig]").forEach((b) => b.addEventListener("click", () => { state.rig = b.dataset.rig; renderAll(); }));
    document.querySelectorAll("[data-wire]").forEach((b) => b.addEventListener("click", () => { state.wire = b.dataset.wire; renderAll(); }));

    const wtSlider = document.getElementById("ksjm-wt-slider");
    wtSlider?.addEventListener("input", () => { state.weight = parseFloat(wtSlider.value); renderAll(); });
    document.querySelectorAll("[data-preset-wt]").forEach((b) => b.addEventListener("click", () => {
      state.weight = parseFloat(b.dataset.presetWt);
      if (wtSlider) wtSlider.value = String(state.weight);
      renderAll();
    }));
    document.querySelectorAll("[data-mat]").forEach((b) => b.addEventListener("click", () => { state.material = b.dataset.mat; renderAll(); }));
    document.getElementById("ksjm-copy-top")?.addEventListener("click", copySpec);

    renderAll();
  });

  // GitHub Pages EN / ZH / DE language cycle toggle
  const GH_COPY = {
    en: { h1: "Softbait, Jig Head & Lead-Free Ballast Visual Matcher", btn: "EN / 中文 / DE" },
    zh: { h1: "软虫 / 铅头钩 / 无铅配重可视化配型器", btn: "中文 / DE / EN" },
    de: { h1: "Gummifisch-, Jigkopf- & Bleifrei-Gewichtsrechner", btn: "DE / EN / 中文" }
  };
  const LANG_ORDER = ["en", "zh", "de"];
  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("gh-lang-toggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const cur = (document.documentElement.getAttribute("data-kona-home-lang") || "en").toLowerCase();
      const next = LANG_ORDER[(LANG_ORDER.indexOf(cur) + 1) % LANG_ORDER.length];
      document.documentElement.setAttribute("data-kona-home-lang", next);
      document.documentElement.setAttribute("lang", next === "zh" ? "zh-CN" : next);
      const h1 = document.getElementById("gh-h1");
      if (h1) h1.textContent = GH_COPY[next].h1;
      btn.textContent = GH_COPY[next].btn;
    });
  });

})();
