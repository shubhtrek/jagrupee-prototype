/* Jagrupee prototype app: plain JavaScript, hash routing, no backend. */
(function () {
  "use strict";

  /* ---------------- state ---------------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };
  const S = {
    lang: store.get("jg_lang", "en"),
    theme: document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light",
    billPhoto: null, age: null, card: null, rstep: 0,
    tq: "", treat: null, tAge: null,
    demands: store.get("jg_demands", SAMPLE_DEMANDS),
    sheet: null, rights: false,
    cName: "Ramesh Pawar", cHosp: "Asha Care Hospital, Nashik",
    speak: ""
  };

  /* ---------------- helpers ---------------- */
  const app = document.getElementById("app");
  const t = (k, p) => {
    let s = (STR[S.lang] && STR[S.lang][k]) || STR.en[k] || k;
    if (p) Object.keys(p).forEach(a => { s = s.split("{" + a + "}").join(p[a]); });
    return s;
  };
  const L = o => o[S.lang] || o.en;
  const inr = n => "₹" + Number(n).toLocaleString("en-IN");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const route = () => location.hash.replace(/^#\/?/, "");
  const go = r => { location.hash = "#/" + r; };

  const I = {
    camera: '<path d="M4 8h3.5L9 5.5h6L16.5 8H20a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.5"/>',
    hospital: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M12 9v6M9 12h6"/>',
    gauge: '<path d="M4 16a8 8 0 1 1 16 0"/><path d="M12 16l3.5-5.5"/>',
    file: '<path d="M7 3h7l5 5v13H7Z"/><path d="M14 3v5h5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    speaker: '<path d="M4 9h4l5-4v14l-5-4H4Z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    check: '<path d="M5 12.5l5 4.5 9-10"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    alert: '<path d="M12 4l9 16H3Z"/><path d="M12 10v4M12 17v.2"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5c1.1 2.3 2.7 3.9 5 5L15 13l5 2v4a1 1 0 0 1-1 1C10.7 20 4 13.3 4 5a1 1 0 0 1 1-1Z"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.9l7.6-4.7M8.2 13.1l7.6 4.7"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6Z"/><path d="M8.5 12l2.5 2.5 4.5-4.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8v.2"/>',
    pin: '<path d="M12 21c-4-4.5-7-8-7-11.5a7 7 0 0 1 14 0C19 13 16 16.5 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2Z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    chev: '<path d="M9 6l6 6-6 6"/>'
  };
  const ic = (n, s, sw) => `<svg width="${s || 20}" height="${s || 20}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw || 2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
  const LOGO = s => `<svg width="${s}" height="${s}" viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="jgl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14B8A6"/><stop offset="1" stop-color="#2563EB"/></linearGradient></defs><circle cx="100" cy="100" r="96" fill="url(#jgl)"/><g transform="translate(0 -3)"><g fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"><path d="M58 56 H142"/><path d="M58 84 H122"/><path d="M122 56 V116 Q122 150 92 150 Q68 150 62 128"/></g><circle cx="92" cy="117" r="8" fill="#fff"/></g></svg>`;

  const pill = st => {
    const m = { no: ["x", t("st_no")], high: ["alert", t("st_high")], ok: ["check", t("st_ok")] }[st];
    return `<span class="pill ${st}">${ic(m[0], 14, 2.5)} ${m[1]}</span>`;
  };
  const chips = (key, opts, val) =>
    `<div class="chips" role="radiogroup">${opts.map(([v, l]) =>
      `<button class="chip ${val === v ? "on" : ""}" data-act="chip" data-k="${key}" data-v="${v}" role="radio" aria-checked="${val === v}">${l}</button>`).join("")}</div>`;

  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2400);
  }

  /* ---------------- voice ---------------- */
  let voices = [];
  function loadVoices() { if ("speechSynthesis" in window) voices = speechSynthesis.getVoices(); }
  if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  function speak(text) {
    if (!("speechSynthesis" in window)) { toast(t("no_voice")); return; }
    if (speechSynthesis.speaking) { speechSynthesis.cancel(); return; }
    const word = S.lang === "mr" ? " रुपये" : " rupees";
    const clean = String(text).replace(/₹\s?([\d,]+)/g, (m, n) => n + word).replace(/<[^>]+>/g, "");
    const u = new SpeechSynthesisUtterance(clean);
    const want = S.lang === "mr" ? ["mr", "hi", "en-in"] : ["en-in", "en"];
    let v = null;
    for (const w of want) { v = voices.find(x => x.lang.toLowerCase().replace("_", "-").startsWith(w)); if (v) break; }
    if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = S.lang === "mr" ? "mr-IN" : "en-IN"; }
    u.rate = 0.95;
    speechSynthesis.speak(u);
  }
  function matchTreatment(q) {
    const s = String(q || "").toLowerCase().trim();
    if (!s) return null;
    return TREATMENTS.find(tr => tr.keys.some(k => s.includes(k.toLowerCase())) ||
      s.includes(tr.name.en.toLowerCase()) || s.includes(tr.name.mr)) || null;
  }

  /* ---------------- layout ---------------- */
  /* the 4 features shown in the nav bar */
  const TABS = [["bill", "camera", "nav_bill"], ["treat", "hospital", "nav_treat"], ["meter", "gauge", "nav_meter"], ["complaint", "file", "nav_complaint"]];
  const TAB_OF = { "bill": "bill", "bill-reading": "bill", "bill-result": "bill", "treat": "treat", "treat-result": "treat", "meter": "meter", "complaint": "complaint" };

  function header(key) {
    const cur = TAB_OF[key];
    return `<header class="hdr"><div class="hdr-in">
      <a class="brand" href="#/bill" aria-label="Jagrupee">${LOGO(30)}<span>Jag<b>rupee</b></span><em class="proto">${t("prototype")}</em></a>
      <nav class="tabs" aria-label="${t("features")}"><div class="tabs-in">
      ${TABS.map(([id, icon, lk]) => `<a href="#/${id}" class="tab ${cur === id ? "on" : ""}" ${cur === id ? 'aria-current="page"' : ""}><span class="ti">${ic(icon, 22)}</span><span class="tl">${t(lk)}</span></a>`).join("")}
      </div></nav>
      <div class="hdr-tools">
        <div class="seg" role="group" aria-label="Language">
          <button data-act="lang" data-v="en" class="${S.lang === "en" ? "on" : ""}">EN</button>
          <button data-act="lang" data-v="mr" class="${S.lang === "mr" ? "on" : ""}">मराठी</button>
        </div>
        <button class="iconbtn" data-act="theme" aria-label="${S.theme === "dark" ? t("light_mode") : t("dark_mode")}" title="${S.theme === "dark" ? t("light_mode") : t("dark_mode")}">${ic(S.theme === "dark" ? "sun" : "moon", 20)}</button>
        <button class="iconbtn" data-act="listen" aria-label="${t("listen")}" title="${t("listen")}">${ic("speaker", 20)}</button>
      </div>
    </div></header>`;
  }

  /* laptop side panel: where this feature fits in the patient's journey, and how it works */
  const JOURNEY = [["treat", "j_before"], ["meter", "j_during"], ["bill", "j_after"], ["complaint", "j_after"]];
  const TAB_ICON = { bill: "camera", treat: "hospital", meter: "gauge", complaint: "file" };
  function side(key) {
    const cur = TAB_OF[key];
    return `<aside class="side" aria-label="${t("how_h")}">
      <section class="panel">
        <h2 class="panel-h">${t("journey_h")}</h2>
        <ol class="journey">${JOURNEY.map(([id, st]) => `<li class="${cur === id ? "on" : ""}"><a href="#/${id}">
          <span class="j-ic">${ic(TAB_ICON[id], 18)}</span><span><small>${t(st)}</small><b>${t("nav_" + id)}</b></span></a></li>`).join("")}</ol>
      </section>
      <section class="panel">
        <h2 class="panel-h">${t("how_h")}</h2>
        <ol class="how">${t("how_" + cur).map(s => `<li>${s}</li>`).join("")}</ol>
        <p class="why"><b>${t("why_h")}.</b> ${t("why_" + cur)}</p>
      </section>
      <a class="help" href="tel:14555">${ic("phone", 22)}<span><small>${t("help_h")}</small><b>14555</b><small>${t("help_p")}</small></span></a>
      <p class="side-foot">${t("proto_foot")}</p>
    </aside>`;
  }

  /* ---------------- views ---------------- */
  const V = {};

  function receipt() {
    const total = BILL.items.reduce((s, i) => s + i.charged, 0);
    return `<div class="receipt" aria-label="Sample bill"><div class="rc-h">${BILL.hospital}</div>
      <div class="rc-s">${BILL.city} · Bill ${BILL.no} · ${BILL.date}<br>Patient: ${BILL.patient}</div>
      ${BILL.items.map(i => `<div class="rc-l"><span>${i.name.en}</span><span>${i.charged.toLocaleString("en-IN")}.00</span></div>`).join("")}
      <div class="rc-t"><span>TOTAL</span><span>₹ ${total.toLocaleString("en-IN")}.00</span></div></div>`;
  }

  V["bill"] = () => {
    S.speak = t("bill_h1") + ". " + t("upload_title") + ".";
    const ph = S.billPhoto;
    const ready = !!(ph && S.age);
    const photo = ph === "sample" ? receipt() : `<img class="photo" src="${ph}" alt="">`;
    return `<p class="eyebrow">${t("step", { a: 1, b: 2 })}</p><h1>${t("bill_h1")}</h1><p class="lead">${t("btn_bill_sub")}</p>
    ${ph ? `<div class="photo-card">${photo}<button class="linkbtn" data-act="clearphoto">${t("retake")}</button></div>`
        : `<label class="drop"><span class="drop-ic">${ic("camera", 28)}</span><b>${t("upload_title")}</b><small>${t("upload_hint")}</small>
             <input type="file" accept="image/*" capture="environment" data-in="photo" hidden></label>
           <div class="or"><span>${t("or")}</span></div>
           <button class="sample" data-act="sample"><span class="sample-ic">${ic("receipt", 22)}</span>
             <span class="sample-t"><b>${t("use_sample")}</b><small>${t("sample_who")}</small></span>${ic("chev", 20)}</button>`}
    <h2 class="q">${t("q_age")}</h2>${chips("age", [["u60", t("age_u60")], ["60", t("age_60")], ["70", t("age_70")]], S.age)}
    <h2 class="q">${t("q_card")}</h2>${chips("card", [["yes", t("yes")], ["no", t("no")], ["dk", t("dk")]], S.card)}
    <button class="btn primary full mt" data-act="checkbill" ${ready ? "" : "disabled"}>${t("check_bill")}</button>
    ${ready ? "" : `<p class="hint">${t("bill_need")}</p>`}
    <p class="note">${ic("lock", 16)} ${t("privacy")}</p>`;
  };

  V["bill-reading"] = () => {
    S.speak = t("reading_h");
    const keys = ["reading1", "reading2", "reading3"];
    return `<div class="loading"><div class="spinner" aria-hidden="true"></div><h1>${t("reading_h")}</h1>
      <ul class="steps">${keys.map((k, i) => `<li class="${S.rstep > i ? "done" : S.rstep === i ? "now" : ""}">
        ${S.rstep > i ? ic("check", 20, 2.6) : '<span class="dot"></span>'} ${t(k)}</li>`).join("")}</ul></div>`;
  };

  V["bill-result"] = () => {
    const items = BILL.items;
    const total = items.reduce((s, i) => s + i.charged, 0);
    const extra = items.reduce((s, i) => s + (i.status === "ok" ? 0 : i.charged - i.fair), 0);
    const cnt = { no: 0, high: 0, ok: 0 };
    items.forEach(i => { cnt[i.status]++; });
    const eligKey = S.age === "70" ? "elig70" : S.card === "yes" ? "eligcard" : null;
    S.speak = inr(extra) + " " + t("res_big_sub") + ". " + (eligKey ? t(eligKey) : "");
    const fairPct = Math.round((total - extra) / total * 1000) / 10;
    return `<p class="eyebrow">${t("step", { a: 2, b: 2 })}</p>
    <div class="summary">
      <p class="res-label">${t("res_label")}</p>
      <div class="big">${inr(extra)}</div><p class="big-sub">${t("res_big_sub")}</p>
      <p class="muted small" style="margin-top:.25rem">${t("res_meta", { x: inr(total), n: items.length })}</p>
      <div class="split" role="img" aria-label="${t("fair_lbl")} ${inr(total - extra)}, ${t("extra_lbl")} ${inr(extra)}">
        <i class="s-fair" style="width:${fairPct}%"></i><i class="s-extra" style="width:${100 - fairPct}%"></i></div>
      <div class="legend"><span><i class="s-fair"></i>${t("fair_lbl")} <b>${inr(total - extra)}</b></span><span><i class="s-extra"></i>${t("extra_lbl")} <b>${inr(extra)}</b></span></div>
      <div class="counts">${cnt.no ? `<span class="pill no">${ic("x", 14, 2.5)} ${cnt.no} ${t("st_no")}</span>` : ""}
        ${cnt.high ? `<span class="pill high">${ic("alert", 14, 2.5)} ${cnt.high} ${t("st_high")}</span>` : ""}
        ${cnt.ok ? `<span class="pill ok">${ic("check", 14, 2.5)} ${cnt.ok} ${t("st_ok")}</span>` : ""}</div>
      <button class="btn secondary sm" data-act="listen">${ic("speaker", 18)} ${t("listen")}</button>
    </div>
    ${eligKey ? `<div class="callout">${ic("shield", 22)}<p>${t(eligKey)}</p></div>` : ""}
    <h2 class="q">${t("items_h")}</h2>
    <div class="list">${items.map(i => `<div class="item"><div class="item-main"><b>${L(i.name)}</b><small>${L(i.why)}</small></div>
      <div class="item-side"><span class="amt">${inr(i.charged)}</span>${pill(i.status)}</div></div>`).join("")}</div>
    <p class="note">${ic("info", 16)} ${t("rates_note")}</p>
    ${S.billPhoto && S.billPhoto !== "sample" ? `<p class="note">${ic("info", 16)} ${t("proto_note")}</p>` : ""}
    <h2 class="q">${t("next_h")}</h2>
    <div class="next">
      <a class="nx main" href="#/complaint"><span class="nx-ic">${ic("file", 22)}</span><span class="nx-t"><b>${t("make_complaint")}</b><small>${t("next_c")}</small></span>${ic("chev", 20)}</a>
      <button class="nx" data-act="sharebill" data-x="${inr(extra)}"><span class="nx-ic">${ic("share", 22)}</span><span class="nx-t"><b>${t("share_family")}</b><small>${t("next_s")}</small></span>${ic("chev", 20)}</button>
      <button class="nx" data-act="newbill"><span class="nx-ic">${ic("camera", 22)}</span><span class="nx-t"><b>${t("check_another")}</b><small>${t("next_a")}</small></span>${ic("chev", 20)}</button>
    </div>`;
  };

  V["treat"] = () => {
    S.speak = t("treat_h1") + " " + t("treat_sub");
    const ready = !!((S.treat || S.tq.trim()) && S.tAge);
    return `<h1>${t("treat_h1")}</h1><p class="lead">${t("treat_sub")}</p>
    <label class="label" for="tq">${t("q_treat")}</label>
    <div class="search"><input id="tq" data-in="tq" value="${esc(S.tq)}" placeholder="${esc(t("treat_ph"))}" autocomplete="off">
      <button class="iconbtn" data-act="mic" aria-label="${t("speak")}">${ic("mic", 20)}</button></div>
    <div class="chips">${TREATMENTS.map(tr => `<button class="chip ${S.treat === tr.id ? "on" : ""}" data-act="pick" data-v="${tr.id}">${L(tr.name)}</button>`).join("")}</div>
    <h2 class="q">${t("q_age")}</h2>${chips("tAge", [["u60", t("age_u60")], ["60", t("age_60")], ["70", t("age_70")]], S.tAge)}
    <button class="btn primary full mt" data-act="checktreat" ${ready ? "" : "disabled"}>${t("check_treat")}</button>`;
  };

  V["treat-result"] = () => {
    const tr = TREATMENTS.find(x => x.id === S.treat);
    if (!tr) {
      S.speak = t("nf_h") + ". " + t("nf_p");
      return `<h1>${t("nf_h")}</h1><p class="lead">${t("nf_p")}</p>
        <div class="actions"><a class="btn primary" href="tel:14555">${ic("phone", 20)} ${t("call_14555")}</a>
        <a class="btn secondary" href="#/treat">${t("check_another_t")}</a></div>`;
    }
    const why = S.tAge === "70" ? t("cov_70") : t("cov_card");
    S.speak = L(tr.name) + ". " + t("covered_h") + ". " + why;
    const free = ["free1", "free2", "free3", "free4", "free5"];
    return `<div class="result-hero"><div class="okcircle">${ic("check", 30, 2.6)}</div>
      <p class="muted">${L(tr.name)}</p><h1>${t("covered_h")}</h1><div class="big">₹0</div><p>${why}</p>
      <div style="margin-top:1rem"><button class="btn secondary sm" data-act="listen">${ic("speaker", 18)} ${t("listen")}</button></div></div>
    <h2 class="q">${t("free_h")}</h2>
    <ul class="checklist">${free.map(k => `<li>${ic("check", 20, 2.6)} ${t(k)}</li>`).join("")}</ul>
    <p class="note">${ic("info", 16)} ${t("carry")}</p>
    <h2 class="q">${t("hosp_h")} <span class="muted small" style="font-weight:500">· ${t("sample_data")}</span></h2>
    <div class="list">${HOSPITALS.map(h => `<div class="hosp">${ic("hospital", 22)}<span><b>${L(h.name)}</b><small>${ic("pin", 14)} ${h.km} km</small></span>
      <div class="trust ${h.trust >= 80 ? "good" : h.trust >= 60 ? "mid" : "bad"}"><b>${h.trust}%</b><small>${t("paid0")}</small><div class="bar"><i style="width:${h.trust}%"></i></div></div></div>`).join("")}</div>
    <div class="actions"><button class="btn primary" data-act="rights">${ic("shield", 20)} ${t("show_rights")}</button>
      <a class="linkbtn" href="#/treat">${t("check_another_t")}</a></div>`;
  };

  function demandRow(d) {
    const ty = DT[d.type];
    const when = new Date(d.time).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
    return `<div class="item"><div class="item-main"><b>${L(ty)}</b><small>${when} · ${d.paid ? t("paid") : t("not_paid")}</small><small>${L(ty.why)}</small></div>
      <div class="item-side"><span class="amt">${inr(d.amount)}</span>${pill(ty.verdict)}</div></div>`;
  }
  function sheetView() {
    const sh = S.sheet;
    const valid = Number(sh.amount) > 0 && sh.type && sh.paid !== null;
    return `<div class="overlay" data-act="closesheet"></div>
    <div class="sheet" role="dialog" aria-modal="true" aria-label="${t("log_demand")}">
      <div class="sheet-h"><h2>${t("log_demand")}</h2><button class="iconbtn" data-act="closesheet" aria-label="${t("close")}">${ic("x", 20)}</button></div>
      <label class="label" for="amt">${t("how_much")}</label>
      <div class="money"><span>₹</span><input id="amt" inputmode="numeric" data-in="amt" value="${esc(sh.amount)}" placeholder="0" autocomplete="off"></div>
      <p class="label">${t("what_for")}</p>
      <div class="chips">${Object.keys(DT).map(k => `<button class="chip ${sh.type === k ? "on" : ""}" data-act="stype" data-v="${k}">${L(DT[k])}</button>`).join("")}</div>
      <p class="label">${t("did_pay")}</p>${chips("spaid", [["1", t("yes")], ["0", t("no")]], sh.paid)}
      <button class="btn primary full mt" data-act="savedemand" ${valid ? "" : "disabled"}>${t("save")}</button>
    </div>`;
  }
  V["meter"] = () => {
    const asked = S.demands.reduce((s, d) => s + d.amount, 0);
    const taken = S.demands.filter(d => d.paid && DT[d.type].verdict === "no").reduce((s, d) => s + d.amount, 0);
    S.speak = t("meter_speak", { x: inr(asked) });
    return `<h1>${t("meter_h1")}</h1><p class="lead">${t("meter_sub")}</p>
    <div class="meter"><div class="mbox good"><span>${t("should_pay")}</span><b>₹0</b></div>
      <div class="mbox ${asked ? "bad" : "good"}"><span>${t("asked_so_far")}</span><b>${inr(asked)}</b></div></div>
    ${taken ? `<div class="alertbar">${ic("alert", 20, 2.2)} ${t("taken_rules", { x: inr(taken) })}</div>` : ""}
    <div class="btn-stack"><button class="btn primary full" data-act="opensheet">${ic("plus", 20, 2.4)} ${t("log_demand")}</button>
      <button class="btn secondary full" data-act="rights">${ic("shield", 20)} ${t("show_rights")}</button></div>
    <h2 class="q">${t("demands_h")}</h2>
    ${S.demands.length ? `<div class="list">${S.demands.slice().reverse().map(demandRow).join("")}</div>` : `<p class="muted">${t("no_demands")}</p>`}
    <div class="row-between"><a class="linkbtn" href="#/complaint">${t("make_complaint")} →</a>
      ${S.demands.length ? `<button class="linkbtn muted" data-act="cleardemands">${t("clear_all")}</button>` : ""}</div>`;
  };

  function buildLetter() {
    const bad = S.demands.filter(d => d.paid && DT[d.type].verdict === "no");
    const total = bad.reduce((s, d) => s + d.amount, 0);
    const name = S.cName.trim() || "____", hosp = S.cHosp.trim() || "____";
    if (S.lang === "mr") {
      const what = bad.length ? `${bad.map(d => `${DT[d.type].mr} ${inr(d.amount)}`).join(", ")} असे एकूण ${inr(total)} घेतले` : "पैसे मागितले";
      return `प्रति,\nतक्रार निवारण अधिकारी,\nराज्य आरोग्य संस्था (PM-JAY), महाराष्ट्र.\n\nरुग्ण ${name} यांना ${hosp} येथे आयुष्मान भारत (PM-JAY) अंतर्गत उपचारासाठी दाखल केले होते. हा उपचार कॅशलेस असूनही हॉस्पिटलने आमच्याकडून ${what}. पावत्या सोबत जोडल्या आहेत.\n\nकृपया ${bad.length ? inr(total) + " परत मिळवून द्यावेत आणि " : ""}PM-JAY नियमांनुसार कारवाई करावी.\n\n— (तुमचे नाव, मोबाईल नंबर)`;
    }
    const what = bad.length ? `took ${bad.map(d => `${inr(d.amount)} for ${DT[d.type].en.toLowerCase()}`).join(" and ")}, a total of ${inr(total)}` : "asked us to pay money";
    return `To the Grievance Officer,\nState Health Agency (PM-JAY), Maharashtra.\n\nThe patient, ${name}, was admitted at ${hosp} for treatment under Ayushman Bharat (PM-JAY). Although the treatment is cashless, the hospital ${what}. Receipts are attached.\n\nI request ${bad.length ? "a refund of " + inr(total) + " and " : ""}action as per PM-JAY rules.\n\n— (Your name, mobile number)`;
  }
  const fmt = s => esc(s).replace(/\n/g, "<br>");
  V["complaint"] = () => {
    S.speak = t("complaint_h1") + ". " + buildLetter();
    return `<h1>${t("complaint_h1")}</h1><p class="lead">${t("complaint_sub")}</p>
    <label class="label" for="cName">${t("f_patient")}</label><input class="input" id="cName" data-in="cName" value="${esc(S.cName)}" autocomplete="off">
    <label class="label" for="cHosp">${t("f_hospital")}</label><input class="input" id="cHosp" data-in="cHosp" value="${esc(S.cHosp)}" autocomplete="off">
    <h2 class="q">${t("your_complaint")}</h2><div class="letter" id="letter">${fmt(buildLetter())}</div>
    <div class="actions"><button class="btn primary" data-act="copy">${ic("copy", 20)} ${t("copy")}</button>
      <button class="btn secondary" data-act="sharecomplaint">${ic("share", 20)} ${t("share")}</button></div>
    <h2 class="q">${t("where_send")}</h2>
    <ol class="where">
      <li><b>${t("w1")}</b><small>${t("w1s")}</small><a class="btn secondary sm" href="tel:14555">${ic("phone", 16)} ${t("call")}</a></li>
      <li><b>${t("w2")}</b><small>cgrms.pmjay.gov.in</small><a class="btn secondary sm" href="https://cgrms.pmjay.gov.in" target="_blank" rel="noopener">${t("open")}</a></li>
      <li><b>${t("w3")}</b><small>${t("w3s")}</small></li>
    </ol>`;
  };

  function rightsView() {
    return `<div class="rights" role="dialog" aria-modal="true" aria-label="Rights Screen">
      <div class="rights-top"><span class="rights-tag">${t("show_staff")}</span>
        <button class="rights-close" data-act="closerights">${ic("x", 22)} ${t("close")}</button></div>
      <div class="rights-body">
        <div class="rights-icon">${ic("shield", 40, 1.8)}</div>
        <h1>Covered by Ayushman Bharat (PM-JAY)</h1>
        <p>This treatment is <b>cashless</b>. Please do not ask for a deposit or any payment.</p>
        <p class="dv">हा उपचार कॅशलेस आहे. कृपया डिपॉझिट किंवा पैसे मागू नका.</p>
        <p class="dv">यह इलाज कैशलेस है। कृपया डिपॉज़िट या कोई पैसा न माँगें।</p>
        <a class="rights-call" href="tel:14555">${ic("phone", 26)}<span><small>PM-JAY helpline · free, 24x7</small><b>14555</b></span></a>
        <p class="rights-foot">Based on NHA patient rights (Adhikar Patra). Prototype.</p>
      </div></div>`;
  }

  /* ---------------- render ---------------- */
  let lastRoute = null;
  function render() {
    const r = route();
    const key = Object.prototype.hasOwnProperty.call(V, r) ? r : "bill";
    document.documentElement.lang = S.lang === "mr" ? "mr" : "en";
    document.documentElement.setAttribute("data-theme", S.theme);
    const tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.setAttribute("content", S.theme === "dark" ? "#0C111D" : "#FFFFFF");
    app.innerHTML = header(key) + `<main class="page" id="main"><div class="col">${V[key]()}</div>${side(key)}</main>` +
      (S.sheet && key === "meter" ? sheetView() : "") + (S.rights ? rightsView() : "");
    document.body.classList.toggle("noscroll", !!(S.rights || (S.sheet && key === "meter")));
    if (lastRoute !== r) { window.scrollTo(0, 0); lastRoute = r; if ("speechSynthesis" in window) speechSynthesis.cancel(); }
  }
  window.addEventListener("hashchange", () => { S.sheet = null; S.rights = false; render(); });

  /* ---------------- actions ---------------- */
  const A = {
    lang(el) { S.lang = el.dataset.v; store.set("jg_lang", S.lang); render(); },
    theme() { S.theme = S.theme === "dark" ? "light" : "dark"; store.set("jg_theme", S.theme); render(); },
    listen() { speak(S.speak); },
    chip(el) {
      const k = el.dataset.k, v = el.dataset.v;
      if (k === "spaid") S.sheet.paid = v; else S[k] = v;
      render();
    },
    sample() { S.billPhoto = "sample"; render(); },
    clearphoto() { S.billPhoto = null; render(); },
    checkbill() {
      S.rstep = 0; go("bill-reading");
      const tick = (n, ms) => setTimeout(() => { if (route() === "bill-reading") { S.rstep = n; render(); } }, ms);
      tick(1, 800); tick(2, 1600);
      setTimeout(() => { if (route() === "bill-reading") go("bill-result"); }, 2500);
    },
    newbill() { S.billPhoto = null; S.age = null; S.card = null; go("bill"); },
    sharebill(el) { shareText(t("res_share", { x: el.dataset.x })); },
    pick(el) { S.treat = el.dataset.v; S.tq = L(TREATMENTS.find(x => x.id === S.treat).name); render(); },
    checktreat() { if (!S.treat) { const m = matchTreatment(S.tq); S.treat = m ? m.id : null; } go("treat-result"); },
    mic() {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) { toast(t("no_mic")); return; }
      const rec = new SR();
      rec.lang = S.lang === "mr" ? "mr-IN" : "en-IN"; rec.interimResults = false; rec.maxAlternatives = 1;
      rec.onresult = e => { S.tq = e.results[0][0].transcript; const m = matchTreatment(S.tq); S.treat = m ? m.id : null; render(); };
      rec.onerror = () => toast(t("mic_err"));
      toast(t("listening")); rec.start();
    },
    rights() { S.rights = true; render(); },
    closerights() { S.rights = false; render(); },
    opensheet() { S.sheet = { amount: "", type: null, paid: null }; render(); setTimeout(() => { const i = document.getElementById("amt"); if (i) i.focus(); }, 50); },
    closesheet() { S.sheet = null; render(); },
    stype(el) { S.sheet.type = el.dataset.v; render(); },
    savedemand() {
      const sh = S.sheet;
      const d = { id: Date.now(), type: sh.type, amount: Number(sh.amount), paid: sh.paid === "1", time: new Date().toISOString() };
      S.demands = S.demands.concat([d]); store.set("jg_demands", S.demands);
      S.sheet = null; render();
      toast(DT[d.type].verdict === "no" ? t("saved_no") : t("saved_ok"));
    },
    cleardemands() { S.demands = []; store.set("jg_demands", S.demands); render(); },
    copy() { copyText(buildLetter()); },
    sharecomplaint() { shareText(buildLetter()); }
  };

  function copyText(txt) {
    const done = () => toast(t("copied"));
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(txt).then(done, () => fallbackCopy(txt, done)); }
    else fallbackCopy(txt, done);
  }
  function fallbackCopy(txt, done) {
    const ta = document.createElement("textarea"); ta.value = txt; ta.setAttribute("readonly", "");
    ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); done(); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }
  function shareText(txt) {
    if (navigator.share) { navigator.share({ title: "Jagrupee", text: txt }).catch(() => {}); }
    else copyText(txt);
  }

  document.addEventListener("click", e => {
    const el = e.target.closest("[data-act]");
    if (!el || el.disabled) return;
    const fn = A[el.dataset.act];
    if (fn) { e.preventDefault(); fn(el, e); }
  });
  document.addEventListener("input", e => {
    const k = e.target.dataset && e.target.dataset.in;
    if (!k) return;
    if (k === "tq") {
      S.tq = e.target.value; const m = matchTreatment(S.tq); S.treat = m ? m.id : null;
      const b = document.querySelector('[data-act="checktreat"]'); if (b) b.disabled = !((S.treat || S.tq.trim()) && S.tAge);
      document.querySelectorAll('[data-act="pick"]').forEach(c => c.classList.toggle("on", c.dataset.v === S.treat));
    } else if (k === "amt") {
      const d = e.target.value.replace(/\D/g, "").slice(0, 8); e.target.value = d; S.sheet.amount = d;
      const b = document.querySelector('[data-act="savedemand"]'); if (b) b.disabled = !(Number(d) > 0 && S.sheet.type && S.sheet.paid !== null);
    } else if (k === "cName" || k === "cHosp") {
      S[k] = e.target.value; const el = document.getElementById("letter"); if (el) el.innerHTML = fmt(buildLetter());
    }
  });
  document.addEventListener("change", e => {
    if (e.target.dataset && e.target.dataset.in === "photo") {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      const rd = new FileReader(); rd.onload = () => { S.billPhoto = rd.result; render(); }; rd.readAsDataURL(f);
    }
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { if (S.rights) A.closerights(); else if (S.sheet) A.closesheet(); }
  });

  /* a page refresh during "Checking your bill" goes back to the bill form */
  if (route() === "bill-reading") history.replaceState(null, "", "#/bill");
  render();
})();
