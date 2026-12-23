// ==UserScript==
// @name         Twitch Watchlist
// @namespace    twitch-watchlist-local
// @version      1.8.6
// @description  Подсветка сохранённых каналов и удобное управление списком.
// @match        https://www.twitch.tv/*
// @match        https://twitch.tv/*
// @match        https://m.twitch.tv/*
// @require      https://cdn.jsdelivr.net/gh/asdAet/libs@main/twh_libs.js
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_listValues
// @grant        GM_addValueChangeListener
// @grant        GM_setClipboard
// @grant        GM_xmlhttpRequest
// @grant        GM_deleteValue
// @grant        window.close
// @connect      *
// @run-at       document-idle
// @noframes
// ==/UserScript==

(() => {
  const host = typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
  const libs = host && host.__twh_libs_v1__;
  if (!libs) {
    console.error("[Twitch Watchlist] Не загружены библиотеки userscript (@require twh_libs.js). Проверьте доступ к GitHub/jsDelivr.");
    if (!document.getElementById("twh-libs-missing")) {
      const note = document.createElement("div");
      note.id = "twh-libs-missing";
      note.style.cssText = "position:fixed;left:12px;bottom:12px;z-index:2147483647;max-width:360px;padding:10px 12px;border-radius:8px;background:#2a1d1d;color:#ffd7d2;font:12px/1.4 system-ui,sans-serif;border:1px solid #8a4a44";
      note.textContent = "Twitch Watchlist: не загружены библиотеки userscript (twh_libs.js). Проверьте @require.";
      if (document.body) document.body.appendChild(note);
    }
    return;
  }
  libs.v1(); libs.E1(); libs.D1();
  const { Y1, Zd, V1, L1, j1, X1, Tt, al, Q1, Z, am, ut, hm, gm, Sm, nf, og, sg, xt, yE, Js, mg, vg, hE, hu, dg, yu, yg, sl, SE, he, bg, ke, Is, pE, Fe, Un, $s, Sg, Ut, pg, EE, Fs, Hn, $l, CE, Tg, Cg, _g, ks, Ag, Ng, Og, te, TE, Ge, Eg, _E, AE, NE, OE, Co, _o, zg, Ht, Rl, Ws, Oo, Mg, Ps, td, Dg, xg, Ug, zo, Hg, dl, No, Bt, Bn, zE, wt, Rg, Ao, ed, Fl, ld, RE, ME, DE, xE, Ni, BE, wg, Bg, Gg, UE, HE, wE, Gt, gu, nd, Oi, GE, qE, qg, Yg, Ro, ad, ud, bu, YE, VE, Vg, Lg, jg, Pe, Qg, Zg, XE, We, ml, LE, zi, jE, Xg, pu, da, Mo, KE, QE, ZE, JE, IE, Do, Kg, Ig, $g, FE, xo, $E, cd, id, Jg, Fg, kg, l1, n1, sd, a1, Zt, Gn, kE, ma, od, WE, Uo, fd, Pg, PE, tT, rd, Wg, eT, lT, nT, t1, aT, uT, e1, iT, dd, i1, c1, md, o1, Su, f1, ee, u1, oT, kl, Ho, vd, gd, bd, Pl, Wl, fT, Eu, r1, hd, rT, aC, s1, sT, yd, d1, dT, m1, mT, Ri, vT, Mi, v1, pd, h1, yT, gT, y1, g1, S1, Td, qt, tl, bT, qn, Sd, pT, mC, ST, Ed, ET, TT, b1, CT, p1, _T, AT, E1, wo, le, va, OT, Di, Cd, zT, _d, RT, Ad, T1, MT, C1, _1, A1, DT, Nd, wd, ne, Yt, UT, qe, HT, xi, wT, Ml, BT, zd, GT, qT, Bo, DC, Rd, O1, z1, YT, R1, VT, LT, jT, XT, Go, M1, Od, QT, Md, Dd, ZT, xd, N1, Ud, KT, Hd, D1 } = libs;
  var IT = al(() => {
    var g = Z(ut()),
      x1 = Z(sg());
    v1();
    E1();
    D1();
    (() => {
      "use strict";
      const TWH_VERSION = "1.8.6";
      if (document.getElementById("twh-host")) return;
      let t = "twh.nick.",
        e = "twh.black.nick.",
        l = "twh.signal",
        n = "twh.settings",
        a = "twh.black.settings",
        u = {
          enabled: !0,
          chat: !0,
          bg: "#9146ff",
          opacity: 18,
          textEnabled: !1,
          text: "#ffffff",
          borderEnabled: !1,
          border: "#bf94ff",
          borderWidth: 1,
          radius: 4,
          weight: "inherit",
          underline: !1
        },
        i = {
          bg: "#e56458",
          opacity: 22,
          textEnabled: !1,
          text: "#ffffff",
          borderEnabled: !1,
          border: "#e56458",
          borderWidth: 1,
          radius: 4,
          weight: "inherit",
          underline: !1
        },
        c = {
          ...u
        },
        o = {
          ...i
        },
        r = new Set,
        d = new Set,
        h = () => {},
        s = "",
        v = !0,
        S = null,
        T = {
          started: new Date().toISOString(),
          tracing: !1,
          events: [],
          mutations: 0,
          roots: 0,
          scanned: 0,
          marked: 0,
          unmarked: 0,
          runs: 0,
          lastMs: 0,
          maxMs: 0,
          errors: 0
        };

      function A(b, E, _ = !1) {
        _ && !T.tracing || (T.events.push({
          time: new Date().toLocaleTimeString(),
          kind: b,
          message: E
        }), T.events.length > 250 && T.events.shift())
      }

      function m(b, E) {
        T.errors++, A("\u041E\u0428\u0418\u0411\u041A\u0410", `${b}: ${String(E?.message||E)}`), console.error("[Twitch Watchlist]", b, E)
      }

      function f(b, E) {
        v = !1, s = "\u041E\u0448\u0438\u0431\u043A\u0430 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 Tampermonkey. \u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u043E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u044B; \u043D\u0435 \u043F\u0435\u0440\u0435\u0443\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0439\u0442\u0435 \u0441\u043A\u0440\u0438\u043F\u0442 \u0434\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u043E\u0439 \u043A\u043E\u043F\u0438\u0438.", m(b, E), ll(), h()
      }
      A("\u0421\u0422\u0410\u0420\u0422", "\u0417\u0430\u043F\u0443\u0441\u043A \u0434\u0432\u0438\u0436\u043A\u0430. \u041B\u043E\u0433\u0438 \u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u044D\u0442\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435.");

      function y() {
        try {
          let b = GM_listValues(),
            E = new Set,
            _ = new Set;
          for (let z of b) z.startsWith(t) && GM_getValue(z, !1) === !0 ? E.add(z.slice(t.length)) : z.startsWith(e) && GM_getValue(z, !1) === !0 && _.add(z.slice(e.length));
          r = E, d = _
        } catch (b) {
          f("\u0427\u0442\u0435\u043D\u0438\u0435 \u0441\u043F\u0438\u0441\u043A\u043E\u0432", b)
        }
      }
      try {
        c = {
          ...u,
          ...GM_getValue(n, {})
        }, o = {
          ...i,
          ...GM_getValue(a, {})
        }
      } catch (b) {
        f("\u0427\u0442\u0435\u043D\u0438\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A", b)
      }

      function p() {
        GM_setValue(l, `${Date.now()}-${Math.random()}`)
      }

      function N(b) {
        let E = b.trim().replace(/^@/, "").toLowerCase();
        return /^[a-z0-9_]{1,25}$/.test(E) ? E : null
      }

      function R(b) {
        return b === "black" ? d : r
      }

      function O(b) {
        return b === "black" ? e : t
      }

      const whiteOrderPrefix='twh.white.order.v1.';
      let whiteOrderSequence=0;
      function markWhiteAdded(login) { GM_setValue(whiteOrderPrefix+login, {time:Date.now(),sequence:++whiteOrderSequence}); }
      function forgetWhiteOrder(login) { GM_deleteValue(whiteOrderPrefix+login); }
      function sortedList(kind) {
        const names=[...R(kind)];
        return kind === 'white' ? apiIntegration.sortedWhite(names) : names.sort((a,b)=>a.localeCompare(b));
      }
      function M(b, E = "white") {
        let _ = 0,
          z = 0,
          D = 0,
          H = [],
          J = !1;
        if (!v) return {
          added: _,
          duplicates: z,
          overlap: D,
          invalid: H,
          failed: !0
        };
        let ot = R(E),
          I = R(E === "black" ? "white" : "black"),
          bt = O(E),
          fe = O(E === "black" ? "white" : "black");
        try {
          for (let U of b) {
            if (!U.trim()) continue;
            let L = N(U);
            if (!L) {
              H.push(U.trim());
              continue
            }
            if (ot.has(L) || GM_getValue(bt + L, !1) === !0) {
              ot.add(L), z++;
              if (I.has(L) || GM_getValue(fe + L, !1) === !0) {D++; GM_setValue(fe + L, !1); I.delete(L); apiIntegration.enqueueList(L, E); p(); Ye();}
              continue
            }(I.has(L) || GM_getValue(fe + L, !1) === !0) && (D++, GM_setValue(fe + L, !1), I.delete(L)), GM_setValue(bt + L, !0), ot.add(L), E === "white" ? markWhiteAdded(L) : forgetWhiteOrder(L), apiIntegration.enqueueList(L, E), _++
          }
          _ && (p(), Ye())
        } catch (U) {
          if (J = !0, f("\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043D\u0438\u043A\u043E\u0432", U), _) {
            try {
              p()
            } catch {}
            Ye()
          }
        }
        return A("\u0421\u041F\u0418\u0421\u041E\u041A", `${E}: \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E ${_}; \u0434\u0443\u0431\u043B\u0438\u043A\u0430\u0442\u043E\u0432 ${z}; \u043D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0445 ${H.length}.`), ll(), h(), {
          added: _,
          duplicates: z,
          overlap: D,
          invalid: H,
          failed: J
        }
      }

      function B(b, E = "white") {
        if (v) try {
          return GM_setValue(O(E) + b, !1), R(E).delete(b), E === "white" && forgetWhiteOrder(b), apiIntegration.enqueueList(b, null), p(), A("\u0421\u041F\u0418\u0421\u041E\u041A", `\u0423\u0434\u0430\u043B\u0435\u043D\u0438\u0435 \u0438\u0437 ${E}.`), Ye(), ll(), h(), !0
        } catch (_) {
          return f("\u0423\u0434\u0430\u043B\u0435\u043D\u0438\u0435 \u043D\u0438\u043A\u0430", _), Ye(), ll(), h(), !1
        }
      }

      function x(b) {
        if (!v) return;
        let E = {
          ...c,
          ...b
        };
        try {
          GM_setValue(n, E);
          let _ = c.enabled !== E.enabled || c.chat !== E.chat;
          c = E, be(), _ && Ye(), h()
        } catch (_) {
          f("\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A", _)
        }
      }

      function F(b) {
        if (!v) return;
        let E = {
          ...o,
          ...b
        };
        try {
          GM_setValue(a, E), o = E, be(), h()
        } catch (_) {
          f("\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u044F blacklist", _)
        }
      }
      y();
      let ye = new Set("directory downloads jobs p search settings subscriptions inventory drops videos clips collections following friends messages wallet turbo login signup products store channel browse moderation popout moderator creator dashboard team tags embed".split(" "));

      function ae(b) {
        try {
          let E = new URL(b.href, location.href);
          if (!/^(?:www\.|m\.)?twitch\.tv$/i.test(E.hostname)) return null;
          let _ = E.pathname.match(/^\/([a-z0-9_]{1,25})\/?$/i);
          if (!_) return null;
          let z = _[1].toLowerCase();
          return ye.has(z) ? null : z
        } catch {
          return null
        }
      }
      let yt = "data-twh-watched",
        chatTargetSel = '[data-a-target="chat-message-username"], .seventv-chat-user-username',
        ge = `a[href], [data-a-target="side-nav-title"], ${chatTargetSel}`,
        ue = document.createElement("style");
      ue.id = "twh-style", document.head.append(ue);

      function Kt(b) {
        let E = /^#[a-f\d]{6}$/i.test(b) ? b : "#9146ff";
        return [1, 3, 5].map(_ => parseInt(E.slice(_, _ + 2), 16)).join(",")
      }

      function el(b, E) {
        let _ = Math.max(0, Math.min(100, Number(b.opacity) || 0)) / 100,
          z = Math.max(0, Math.min(4, Number(b.borderWidth) || 0)),
          D = Math.max(0, Math.min(16, Number(b.radius) || 0)),
          H = `:root body [${yt}="${E}"][${yt}][${yt}]`,
          J = `${b.textEnabled?`color:rgb(${Kt(b.text)}) !important;-webkit-text-fill-color:rgb(${Kt(b.text)}) !important;`:""}${b.weight==="bold"?"font-weight:700 !important;":""}${b.underline?"text-decoration:underline !important;":""}`,
          X = b.borderEnabled ? `inset 0 0 0 ${z}px rgb(${Kt(b.border)})` : `inset 0 0 0 1px rgba(${Kt(b.bg)},${Math.min(.65,Math.max(.38,_ + .25)).toFixed(2)})`,
          C = `${H}:is(${chatTargetSel})`,
          P = b.textEnabled ? `${C} [data-seventv-painted-text="true"]{background-image:none !important;background-color:transparent !important;filter:none !important;}` : "";
        return `${H}{width:fit-content !important;max-width:100% !important;background-color:rgba(${Kt(b.bg)},${_}) !important;${b.borderEnabled?`box-shadow:inset 0 0 0 ${z}px rgb(${Kt(b.border)}) !important;`:""}border-radius:${D}px !important;${J}box-decoration-break:clone;-webkit-box-decoration-break:clone;} ${H} *{${J}} ${C}{display:inline-block !important;padding:1px 6px !important;margin:0 1px !important;line-height:1.35 !important;vertical-align:baseline !important;box-shadow:${X} !important;${J}} ${C} *{${J}} ${P}`
      }

      function be() {
        ue.textContent = el(c, "white") + el(o, "black")
      }

      function nt(b) {
        return c.enabled && b ? d.has(b) ? "black" : r.has(b) ? "white" : null : null
      }

      function gt(b, E) {
        if (!b || !b.isConnected) return;
        let _ = nt(E),
          z = b.getAttribute(yt);
        _ ? z !== _ && (b.setAttribute(yt, _), T.marked++, A("\u0421\u041E\u0412\u041F\u0410\u0414\u0415\u041D\u0418\u0415", `${_}: ${E} / ${b.tagName.toLowerCase()}`, !0)) : z !== null && (b.removeAttribute(yt), T.unmarked++, A("\u0421\u041D\u042F\u0422\u041E", b.tagName.toLowerCase(), !0))
      }

      function Dl(b) {
        let E = ae(b),
          _ = null,
          z = "\u041D\u0435\u0442 \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0435\u0433\u043E \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u043E\u0433\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430",
          D = b.querySelector('[data-a-target="side-nav-title"]');
        return D ? (_ = D, z = "\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u043F\u0430\u043D\u0435\u043B\u044C") : b.matches('[data-a-target="preview-card-channel-link"]') ? (_ = Array.from(b.querySelectorAll("p[title]")).find(H => H.textContent.trim() && !H.closest('[data-a-target="preview-card-title-link"]')) || null, z = _ ? "\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043A\u0430\u043D\u0430\u043B\u0430" : "\u0412 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u043D\u0438\u043A\u0430") : E && !b.querySelector("img,svg,button") && b.textContent.trim().toLowerCase() === E && (_ = Array.from(b.querySelectorAll("h1,h2,h3,h4,p,span")).reverse().find(H => H.textContent.trim().toLowerCase() === E && H.children.length === 0) || b, z = "\u0422\u0435\u043A\u0441\u0442\u043E\u0432\u0430\u044F \u0441\u0441\u044B\u043B\u043A\u0430 \u043A\u0430\u043D\u0430\u043B\u0430"), E || (z = "\u041D\u0435 \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0441\u0441\u044B\u043B\u043A\u043E\u0439 \u043D\u0430 \u043A\u0430\u043D\u0430\u043B"), {
          login: E,
          target: _,
          reason: z
        }
      }

      function Yn(b) {
        if (!(b instanceof Element)) return;
        if (b.matches(chatTargetSel)) {
          let z = b.getAttribute("data-a-user") || b.textContent;
          if (b.matches(".seventv-chat-user-username")) {
            let D = b.getAttribute("data-enhancer-real-name") || "";
            if (D) {
              let H = D.match(/\(@([^)]+)\)\s*$/);
              z = H ? H[1] : D.replace(/^@/, "")
            } else z = b.textContent
          }
          gt(b, c.chat ? N(z) : null);
          return
        }
        if (b.matches('[data-a-target="side-nav-title"]')) {
          let z = b.closest("a[href]");
          gt(b, z ? ae(z) : N(b.textContent));
          return
        }
        if (!b.matches("a[href]")) return;
        if (b.closest('[data-a-target="side-nav-title"]')) {
          gt(b, null);
          return
        }
        let {
          login: E,
          target: _
        } = Dl(b);
        for (let z of b.querySelectorAll(`[${yt}]`)) z !== _ && !z.matches(chatTargetSel) && gt(z, null);
        twhHideCard(b, E), b !== _ && gt(b, null), _ && gt(_, E), S?.anchor === b && ll(), b.querySelector(":scope > h1") && H1(b, E)
      }
      let Bd = location.pathname;

      function qo() {
        let b = location.pathname.match(/^\/([a-z0-9_]{1,25})\/?$/i);
        if (!b) return null;
        let E = b[1].toLowerCase();
        return ye.has(E) ? null : E
      }

      function ll() {
        if (S) {
          if (!S.host.isConnected || !S.anchor.isConnected || qo() !== S.name || ae(S.anchor) !== S.name) {
            S.host.remove(), S = null;
            return
          }
          if (S.minerDot) {
            let state=apiIntegration.minerStatus(S.name), kind=state === "В майнере" ? "present" : state === "Не в майнере" ? "absent" : "unknown";
            S.minerDot.className="miner-dot " + kind; S.minerDot.title=state; S.minerDot.setAttribute("aria-label",state); S.minerDot.replaceChildren(...(kind === "unknown" ? [twhIconNode("q"), twhTextNode("?")] : []));
          }
          for (let [b, E] of Object.entries(S.buttons)) {
            let _ = R(b).has(S.name);
            E.setAttribute("aria-pressed", String(_)), E.replaceChildren(twhIconNode(_ ? "check" : "plus", "sm"), twhIconNode(b === "white" ? "shield" : "ban"), twhTextNode((_ ? "✓ " : "+ ") + (b === "white" ? "Whitelist" : "Blacklist"))), E.title = (_ ? "Канал в " : "Перенести канал в ") + (b === "white" ? "whitelist" : "blacklist"), E.setAttribute("aria-label", E.title), E.disabled = !v
          }
        }
      }

      function U1(b, E) {
        if (!v) return !1;
        let _ = R(E),
          z = R(E === "white" ? "black" : "white"),
          D = O(E) + b,
          H = O(E === "white" ? "black" : "white") + b,
          J = !1;
        try {
          return GM_getValue(D, !1) !== !0 && (GM_setValue(D, !0), J = !0), _.add(b), GM_getValue(H, !1) === !0 && (GM_setValue(H, !1), J = !0), z.delete(b), J && (apiIntegration.enqueueList(b, E), p(), Ye()), A("\u0421\u041F\u0418\u0421\u041E\u041A", `\u041F\u0435\u0440\u0435\u043D\u043E\u0441 ${b} \u0432 ${E}.`, !0), ll(), h(), !0
        } catch (ot) {
          if (f("\u041F\u0435\u0440\u0435\u043D\u043E\u0441 \u043C\u0435\u0436\u0434\u0443 \u0441\u043F\u0438\u0441\u043A\u0430\u043C\u0438", ot), J) {
            try {
              p()
            } catch {}
            Ye()
          }
          return ll(), h(), !1
        }
      }

      function H1(b, E) {
        if (!E || E !== qo() || !b.querySelector(":scope > h1") || !b.parentElement || S && (ll(), S?.host.isConnected)) return;
        let _ = document.createElement("span");
        _.setAttribute("data-twh-channel-actions", ""), _.setAttribute("data-icons", twhIconsOn() ? "on" : "off"), _.style.cssText = "display:inline-flex;vertical-align:middle;margin-inline-start:8px;max-width:100%;min-width:0;flex-shrink:1;";
        let z = _.attachShadow({
            mode: "open"
          }),
          D = document.createElement("style");
        D.textContent = ":host{font:12px/1.3 system-ui,-apple-system,Segoe UI,sans-serif;color-scheme:dark}*{box-sizing:border-box}.controls{display:inline-flex;align-items:center;flex-wrap:wrap;gap:5px;max-width:100%}button{min-height:30px;padding:4px 8px;border:1px solid #62616a;border-radius:6px;background:#242329;color:#eee;font:600 12px/1.3 system-ui,-apple-system,Segoe UI,sans-serif;white-space:nowrap;cursor:pointer}button:hover{background:#38343e;border-color:#bbb}button:focus-visible{outline:2px solid #bf94ff;outline-offset:2px}button[aria-pressed=true][data-kind=white]{background:#3a2b4d;border-color:#ad7bed;color:#fff}button[aria-pressed=true][data-kind=black]{background:#4c292a;border-color:#ef8f87;color:#fff}button:disabled{opacity:.55;cursor:not-allowed}.miner-dot{display:inline-flex;width:12px;height:12px;flex:none;border-radius:50%;align-items:center;justify-content:center;font:700 9px/1 system-ui}.miner-dot.present{background:#32bf70}.miner-dot.absent{background:#858585}.miner-dot.unknown{border:1px solid #aaa;color:#eee}.miner-dot:focus-visible{outline:2px solid #bf94ff;outline-offset:3px}.status{color:#ffc2bc;font:12px/1.3 system-ui;flex-basis:100%;max-width:280px;white-space:normal}.status:empty{display:none}.ic{display:inline-block;flex:none;width:15px;height:15px;vertical-align:middle}.ic.sm{width:12px;height:12px}.miner-dot .ic{width:9px;height:9px;stroke-width:3}button{display:inline-flex;align-items:center;gap:4px}:host([data-icons=off]) .ic{display:none!important}:host(:not([data-icons=off])) .ic-tx{display:none!important}", z.append(D);
        let H = document.createElement("span");
        H.className = "controls";
        let J = document.createElement("span");
        J.className = "status", J.setAttribute("role", "status");
        let ot = {};
        for (let I of ["white", "black"]) {
          let bt = document.createElement("button");
          bt.type = "button", bt.dataset.kind = I, bt.title = I === "white" ? "\u041F\u0435\u0440\u0435\u043D\u0435\u0441\u0442\u0438 \u043A\u0430\u043D\u0430\u043B \u0432 whitelist" : "\u041F\u0435\u0440\u0435\u043D\u0435\u0441\u0442\u0438 \u043A\u0430\u043D\u0430\u043B \u0432 blacklist", bt.setAttribute("aria-label", bt.title), bt.addEventListener("click", fe => {
            if (fe.preventDefault(), fe.stopPropagation(), qo() !== E || ae(b) !== E) {
              J.textContent = "\u041A\u0430\u043D\u0430\u043B \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443.";
              return
            }
            J.textContent = "", U1(E, I) || (J.textContent = "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043F\u0438\u0441\u043A\u0438.")
          }), ot[I] = bt, H.append(bt)
        }
        let minerDot=document.createElement("span"); minerDot.setAttribute("role","img"); minerDot.tabIndex=0; H.append(minerDot);
        H.append(J), z.append(H), b.insertAdjacentElement("afterend", _), S = {
          host: _,
          anchor: b,
          name: E,
          buttons: ot,
          status: J,
          minerDot
        }, ll(), apiIntegration.refreshMiner(), A("\u0418\u041D\u0422\u0415\u0420\u0424\u0415\u0419\u0421", `\u041A\u043D\u043E\u043F\u043A\u0438 \u043A\u0430\u043D\u0430\u043B\u0430 ${E} \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B.`, !0)
      }

      function Yo() {
        Bd !== location.pathname && (Bd = location.pathname, ll(), Ye(), h())
      }
      window.addEventListener("popstate", Yo), window.addEventListener("hashchange", Yo);
      let tn = new Set,
        Ui = 0,
        nl = [],
        xl = 0;

      function Tu(b) {
        !(b instanceof Element) || b.id === "twh-host" || b.closest("#twh-host") || b.matches("[data-twh-channel-actions]") || (tn.add(b), Ui || (Ui = setTimeout(Gd, 40)))
      }

      function Gd() {
        Ui = 0;
        let b = performance.now(),
          E = 0;
        try {
          for (; performance.now() - b < 8;) {
            if (xl >= nl.length) {
              if (nl = [], xl = 0, !tn.size) break;
              let z = tn.values().next().value;
              if (tn.delete(z), !z.isConnected) continue;
              T.roots++, z.matches(ge) && nl.push(z);
              for (let D of z.querySelectorAll(ge)) nl.push(D)
            }
            if (xl < nl.length) {
              let z = nl[xl++];
              z.isConnected && (Yn(z), T.scanned++, E++)
            }
          }
        } catch (z) {
          m("\u041E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0430 DOM", z), nl = [], xl = 0
        }
        let _ = performance.now() - b;
        T.runs++, T.lastMs = _, T.maxMs = Math.max(T.maxMs, _), E && A("\u0421\u041A\u0410\u041D", `${E} \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432, ${_.toFixed(1)} \u043C\u0441; \u043E\u0447\u0435\u0440\u0435\u0434\u044C: ${tn.size+nl.length-xl}`, !0), (tn.size || xl < nl.length) && (Ui = setTimeout(Gd, 0))
      }

      function Ye() {
        A("\u0421\u041A\u0410\u041D", "\u0417\u0430\u043F\u0440\u043E\u0448\u0435\u043D\u0430 \u043F\u043E\u043B\u043D\u0430\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B."), Tu(document.body)
      }
      new MutationObserver(b => {
        Yo(), T.mutations += b.length;
        for (let E of b) {
          let _ = E.target.nodeType === Node.ELEMENT_NODE ? E.target : E.target.parentElement;
          if (!(!_ || _.closest("#twh-host")))
            if (E.type === "childList") {
              for (let D of E.addedNodes) Tu(D);
              let z = _.closest(ge);
              z && Tu(z);
              for (let D of E.removedNodes)
                if (D.nodeType === Node.ELEMENT_NODE && D.matches("[data-twh-channel-actions]")) {
                  let H = _.querySelector(":scope > a[href] > h1");
                  H && Tu(H.parentElement)
                }
            } else {
              let z = _.closest(ge);
              z && Tu(z)
            }
        }
      }).observe(document.body, {
        subtree: !0,
        childList: !0,
        characterData: !0,
        attributes: !0,
        attributeFilter: ["href", "data-a-user", "title", "data-enhancer-real-name"]
      }), GM_addValueChangeListener(l, (b, E, _, z) => {
        z && (y(), A("\u0421\u0418\u041D\u0425\u0420\u041E\u041D\u0418\u0417\u0410\u0426\u0418\u042F", "\u0421\u043F\u0438\u0441\u043E\u043A \u0438\u0437\u043C\u0435\u043D\u0451\u043D \u0432 \u0434\u0440\u0443\u0433\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435."), Ye(), ll(), h())
      }), GM_addValueChangeListener(a, (b, E, _, z) => {
        z && (o = {
          ...i,
          ..._
        }, A("\u0421\u0418\u041D\u0425\u0420\u041E\u041D\u0418\u0417\u0410\u0426\u0418\u042F", "\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435 blacklist \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u043E \u0432 \u0434\u0440\u0443\u0433\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435."), be(), h())
      }), GM_addValueChangeListener(n, (b, E, _, z) => {
        if (z) {
          let D = {
              ...u,
              ..._
            },
            H = c.enabled !== D.enabled || c.chat !== D.chat;
          c = D, A("\u0421\u0418\u041D\u0425\u0420\u041E\u041D\u0418\u0417\u0410\u0426\u0418\u042F", "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u044B \u0432 \u0434\u0440\u0443\u0433\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435."), be(), H && Ye(), h()
        }
      }), be(), Ye();
      let Vo = document.createElement("div");
      Vo.id = "twh-host", Vo.setAttribute("data-icons", twhIconsOn() ? "on" : "off"), document.body.append(Vo);
      let qd = Vo.attachShadow({
          mode: "open"
        }),
        Yd = document.createElement("style");
      Yd.textContent = `
:host{all:initial;color-scheme:dark;--bg:#121214;--bg-subtle:#161618;--surface:#1a1a1d;--surface-2:#1f1f23;--surface-3:#252529;--surface-hover:#2a2a2f;--border:#2f2f35;--border-strong:#42424a;--text:#f2f2f4;--text-muted:#b8b8c0;--text-soft:#8e8e97;--accent:#9146ff;--accent-hover:#9f5cff;--accent-soft:rgba(145,70,255,.12);--accent-border:#6f42bc;--danger:#e06a5f;--danger-soft:rgba(224,106,95,.10);--success:#45bf78;--radius:10px;--radius-sm:8px;--radius-xs:6px;--shadow:0 16px 40px rgba(0,0,0,.45);--focus:#bf94ff;--transition:140ms ease}
*{box-sizing:border-box}
.panel{position:fixed;right:16px;bottom:16px;z-index:2147483647;width:440px;max-width:calc(100vw - 16px);max-height:calc(100dvh - 16px);overflow:hidden;background:var(--bg);color:var(--text);border:1px solid var(--border-strong);border-radius:14px;box-shadow:var(--shadow);font:13px/1.45 "IBM Plex Sans",system-ui,-apple-system,Segoe UI,Roboto,sans-serif;display:flex;flex-direction:column;container-type:inline-size;min-width:0;min-height:0}
button,input,textarea,select{font:inherit;color:inherit}
button{cursor:pointer}
button:disabled,input:disabled,select:disabled,textarea:disabled{opacity:.55;cursor:default}
button:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible,a:focus-visible,summary:focus-visible{outline:2px solid var(--focus);outline-offset:2px}
a{color:#c7a3ff;text-decoration:none}a:hover{text-decoration:underline}

header{height:56px;padding:8px 12px 8px 32px;display:flex;justify-content:space-between;align-items:center;background:var(--bg-subtle);border-bottom:1px solid var(--border);flex:none;cursor:grab;user-select:none;touch-action:none}
header:active{cursor:grabbing}
.brand{display:flex;align-items:center;gap:10px;min-width:0}
.brand-title{display:flex;align-items:center;gap:6px;min-width:0}
.brand strong{font-size:14px;display:block;line-height:1.2;letter-spacing:.01em}
.brand-version{flex:none;padding:0;border:0;background:transparent;color:var(--text-soft);font:600 10px/1.2 ui-monospace,SFMono-Regular,Consolas,monospace;font-variant-numeric:tabular-nums;letter-spacing:.01em;white-space:nowrap}
.brand-sub{font-size:10px;letter-spacing:.1em;color:var(--text-soft);text-transform:uppercase}
.brandmark{display:grid;place-items:center;width:30px;height:30px;background:var(--accent);color:#fff;font-weight:700;border-radius:8px;flex:none}
.iconbtn{width:34px;height:34px;border:1px solid var(--border);background:transparent;color:var(--text-muted);border-radius:8px;font-size:20px;line-height:1;display:inline-flex;align-items:center;justify-content:center;flex:none}
.iconbtn:hover{background:var(--surface-hover);color:var(--text)}

.body{overflow-y:auto;flex:1;min-height:0;max-height:none;padding:12px 12px 36px;overscroll-behavior:contain}
h2{font-size:16px;line-height:1.25;margin:0 0 10px;font-weight:650;letter-spacing:.005em}
h3{font-size:13px;line-height:1.3;margin:16px 0 8px;font-weight:650;color:var(--text)}
p{margin:0 0 10px}
.description,.hint{color:var(--text-muted)}
.hint{font-size:12px;line-height:1.45;margin:8px 0 10px}
label{display:block;color:var(--text-muted);font-weight:550;margin:0 0 6px;font-size:12px}

input:not([type=checkbox]):not([type=color]):not([type=range]),textarea,select,.api-grid select{display:block;width:100%;min-width:0;min-height:38px;background:#141417;border:1px solid var(--border-strong);color:var(--text);border-radius:var(--radius-sm);padding:8px 10px;font-weight:400;transition:border-color var(--transition),background-color var(--transition),box-shadow var(--transition)}
input:not([type=checkbox]):not([type=color]):not([type=range]):hover,textarea:hover,select:hover{border-color:#5a5a66}
input::placeholder,textarea::placeholder{color:#7a7a84}
textarea{min-height:100px;resize:vertical;line-height:1.45}
.inputrow{display:flex;gap:8px;align-items:stretch}
.inputrow input{flex:1}
.inputrow>.secondary,.inputrow>.primary{flex:none}

.primary,.secondary,.pagination button,.delete{border-radius:var(--radius-sm);min-height:38px;padding:8px 12px;color:var(--text);font-weight:600;transition:background-color var(--transition),border-color var(--transition),color var(--transition)}
.primary{border:1px solid var(--accent-border);background:var(--accent);color:#fff}
.primary:hover:not(:disabled){background:var(--accent-hover)}
.secondary,.pagination button{background:var(--surface-2);border:1px solid var(--border-strong);color:var(--text)}
.secondary:hover:not(:disabled),.pagination button:hover:not(:disabled),.iconbtn:hover{background:var(--surface-hover)}
.delete{color:#efb0a9;border:0;background:transparent;min-height:34px;font-size:12px;padding:6px 8px}
.delete:hover:not(:disabled){background:var(--danger-soft);color:#ffd1cc}

/* Tabs */
.tabs{display:flex;width:100%;box-sizing:border-box;flex-wrap:nowrap;overflow-x:auto;overscroll-behavior-x:contain;gap:4px;background:var(--bg-subtle);border:1px solid var(--border);border-radius:10px;padding:4px;margin-bottom:14px;flex:none;position:sticky;top:-12px;z-index:2}
.tabs button{flex:1 0 auto;white-space:nowrap;border:0;background:transparent;color:var(--text-muted);min-height:36px;border-radius:7px;font-size:12px;font-weight:600;padding:6px 10px;display:inline-flex;align-items:center;justify-content:center;gap:6px}
.tabs button:hover{color:var(--text);background:rgba(255,255,255,.04)}
.tabs button[data-state=active]{background:var(--surface-3);color:var(--text);box-shadow:inset 0 0 0 1px #5a4a72}
.tabs button:focus-visible{outline:2px solid var(--focus);outline-offset:-2px}
.tabs .ic{width:16px;height:16px}

/* Shared surfaces / lists */
.summary,.stat{display:flex;justify-content:space-between;align-items:center;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-sm);padding:10px 12px;margin:10px 0}
.summary span,.stat span{color:var(--text-muted)}.summary strong,.stat strong{font-size:16px;color:var(--text)}
.sectionhead{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:4px}
.counter{color:#d7c3f7;background:rgba(145,70,255,.12);border:1px solid rgba(145,70,255,.2);border-radius:999px;padding:2px 8px;font-size:11px;font-weight:600}
.list,.api-list,.api-rewards{max-height:320px;overflow:auto;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--surface)}
.list{margin-top:10px}
.row,.api-reward{display:flex;align-items:center;gap:8px;min-height:44px;padding:8px 10px;border-bottom:1px solid #2a2a30;background:transparent}
.row{justify-content:space-between;padding:8px 10px}
.row:last-child,.api-reward:last-child,.api-list button:last-child,.api-channel-row:last-child,.profile-row:last-child{border-bottom:0}
.row:hover,.api-reward:hover{background:rgba(255,255,255,.025)}
.row span{overflow-wrap:anywhere}
.empty,.api-alert-empty{padding:28px 16px;text-align:center;color:var(--text-muted);font-size:13px;line-height:1.5;margin:0}

/* Inputs in lists */
#search-white,#search-black,input[placeholder="Поиск канала"],input[placeholder="Поиск"]{margin-top:0}

/* Pagination */
.pagination{display:flex;justify-content:space-between;align-items:center;margin-top:10px;gap:8px}
.pagination span{color:var(--text-muted);font-size:12px}

/* Toggle */
.toggle{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid #2a2a30}
.toggle:last-child{border-bottom:0}
.toggle-label{font-weight:550;color:var(--text);font-size:13px}
.toggle .hint{margin:3px 0 0}
.switch{border:0;flex:none;width:40px;height:22px;background:#5a5a63;border-radius:999px;padding:2px;transition:background-color var(--transition)}
.switch[data-state=checked]{background:var(--accent)}
.thumb{display:block;background:#fff;border-radius:50%;width:18px;height:18px;transition:transform .12s}
.switch[data-state=checked] .thumb{transform:translateX(18px)}

/* Grid / form bits */
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.grid label{margin:0}
.full{width:100%}
.actions{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
.actions button{flex:1 1 140px}
.notice{white-space:pre-wrap;overflow-wrap:anywhere;margin-top:10px;padding:10px 12px;border-left:3px solid #8a63c7;background:var(--surface-2);border:1px solid var(--border);border-left-width:3px;border-radius:6px;color:var(--text-muted);font-size:12px;line-height:1.45}
.error{border-left-color:var(--danger);color:#ffd6d2;background:rgba(224,106,95,.08)}

/* Compact stats */
.compact-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:12px 0 14px}
.compact-stats div{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--surface);padding:9px 10px}
.compact-stats span{color:var(--text-muted);font-size:12px}
.compact-stats strong{font-size:15px}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}

/* Accordion */
.accordion{display:grid;gap:8px;margin-top:12px}
.accordion-item{border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--surface);overflow:hidden}
.accordion-header{margin:0}
.accordion-trigger{width:100%;min-height:42px;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;border:0;background:transparent;color:var(--text);font-weight:600;text-align:left;font-size:13px}
.accordion-trigger:hover{background:rgba(255,255,255,.03)}
.accordion-trigger span{display:block;flex:none;width:8px;height:8px;margin-right:4px;border-right:2px solid var(--text-muted);border-bottom:2px solid var(--text-muted);transform:rotate(45deg);transition:transform .12s}
.accordion-trigger[data-state=open] span{transform:rotate(225deg)}
.accordion-content{padding:0 12px 12px}
.accordion-content h3:first-child{margin-top:4px}
.accordion-content[data-state="closed"]{display:none}
input[type=color]{display:block;width:100%;height:36px;margin:6px 0;border:1px solid var(--border-strong);border-radius:var(--radius-xs);background:var(--surface);cursor:pointer;padding:2px}
input[type=range]{display:block;width:100%;height:32px;margin:4px 0;accent-color:var(--accent)}
.preview{padding:12px;margin:12px 0;background:var(--bg-subtle);border:1px solid var(--border);border-radius:var(--radius-sm);color:var(--text-muted);font-size:12px}
.preview span{padding:0;box-decoration-break:clone;-webkit-box-decoration-break:clone}

/* Resize handles */
.resize{position:absolute;right:2px;bottom:2px;width:30px;height:30px;border:0;background:transparent;color:var(--text-soft);border-radius:6px;cursor:nwse-resize;touch-action:none;line-height:1;display:grid;place-items:center}
.resize:hover{background:var(--surface-hover);color:var(--text)}
.resize-topleft{left:2px;top:2px;right:auto;bottom:auto;width:24px;height:24px}

/* Debug */
.debug-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:14px}
.debug-grid div{border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--surface);padding:9px 10px;min-width:0}
.debug-grid span{display:block;color:var(--text-muted);font-size:11px;margin-bottom:2px}
.debug-grid b{display:block;font-size:14px;overflow-wrap:anywhere}
.debug-output{white-space:pre-wrap;overflow-wrap:anywhere;background:#141417;color:#d8d8de;border:1px solid var(--border);border-radius:var(--radius-sm);padding:10px;font:11px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace;max-height:260px;overflow:auto}
.log{min-height:100px}
.debug-grid .debug-wide{grid-column:1/-1}
.debug-details{margin-top:10px;border:1px solid var(--border);border-radius:var(--radius-sm);background:#141417;overflow:hidden}
.debug-details summary{cursor:pointer;padding:9px 10px;color:var(--text);font-size:12px;font-weight:600}
.debug-details summary:hover{color:#d9c6ff}
.debug-details .debug-output{border:0;border-top:1px solid var(--border);border-radius:0;max-height:320px}
.debug-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:8px 0}
.debug-toolbar label{display:flex;align-items:center;gap:6px;margin:0;font-size:12px;white-space:nowrap}
.debug-toolbar .hint{margin:0}
.debug-toolbar select{width:auto!important;min-width:130px;min-height:34px;padding:6px 8px;margin:0}
.debug-requests{display:grid;border:1px solid var(--border);border-radius:var(--radius-sm);background:#141417;overflow-x:hidden;overflow-y:auto;max-height:320px}
.debug-request{padding:9px 10px;border-bottom:1px solid #2a2a30;min-width:0}
.debug-request:last-child{border-bottom:0}
.debug-request-head{display:flex;align-items:flex-start;gap:6px;min-width:0}
.debug-method{flex:none;padding:0 5px;border:1px solid rgba(145,70,255,.25);border-radius:4px;background:var(--accent-soft);color:#d9c6ff;font:600 10px/1.6 ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.03em}
.debug-path{flex:1 1 auto;min-width:0;margin:0;overflow-wrap:anywhere;color:var(--text);font:11px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace}
.debug-status{flex:none;padding:2px 6px;border:1px solid var(--border);border-radius:999px;color:var(--text-muted);font-size:10px;font-weight:700;white-space:nowrap}
.debug-status.ok{color:#8fdcae;border-color:rgba(69,191,120,.35);background:rgba(69,191,120,.08)}
.debug-status.error{color:#ffb3ac;border-color:rgba(224,106,95,.4);background:rgba(224,106,95,.1)}
.debug-request-meta{display:flex;flex-wrap:wrap;gap:4px 8px;margin-top:5px;color:var(--text-muted);font-size:10px;line-height:1.4}
.debug-source{color:#c9adf7}
.debug-request-error{margin-top:5px;color:#ffd1cc;font-size:11px;line-height:1.4;overflow-wrap:anywhere}

/* API / lists shared */
.api-tab{min-width:0}
.api-grid{display:grid;grid-template-columns:minmax(110px,1fr) minmax(160px,2fr);gap:10px;margin-top:10px;align-items:start}
.api-grid h3{margin-top:0}
.api-toolbar{display:flex;gap:8px;align-items:center;margin-bottom:10px}
.api-filters{display:flex;flex-wrap:wrap;align-items:center;gap:2px 14px;margin:8px 0}
.api-filters label{white-space:nowrap;margin:0}
.api-list{max-height:400px}
.api-list button{display:block;width:100%;text-align:left;min-height:40px;border-radius:0;border:0;border-bottom:1px solid #2a2a30;overflow-wrap:anywhere}
.api-list button.api-entry{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:44px;background:transparent;color:var(--text);text-align:left;padding:10px 12px}
.api-list button.api-entry:hover{background:rgba(255,255,255,.04)}
.api-list button.api-entry[aria-pressed=true]{background:var(--accent-soft);box-shadow:inset 3px 0 var(--accent)}
.api-details{min-width:0}
.api-section{margin:14px 0 20px}
.api-section h3{margin-top:14px}
.list-import{margin-top:10px;border-top:1px solid #2a2a30}
.list-import:first-of-type{border-top:0}
.list-import summary{cursor:pointer;color:var(--text);font-weight:550;padding:10px 0;font-size:13px}
.list-import summary:hover{color:#d9c6ff}
.list-import h3{display:none}

/* Channel rows */
.api-channel-controls{display:flex;flex-wrap:wrap;gap:0 6px;align-items:center}
.api-channel-controls label{font-size:12px}
.api-retain{width:140px;flex:none}
.retain-all{width:auto;min-width:150px;height:30px;padding:2px 6px;font-size:12px}
.api-grid.channels-grid{grid-template-columns:minmax(175px,1fr) minmax(130px,1fr)}
.api-channel-row{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:6px;min-height:44px;padding:8px 10px;background:transparent;border-bottom:1px solid #2a2a30;cursor:pointer}
.api-channel-row:hover{background:rgba(255,255,255,.035)}
.api-channel-row[data-selected=true]{background:var(--accent-soft);box-shadow:inset 3px 0 var(--accent)}
.api-channel-row a,.api-channel-row a:hover{font-size:12px;overflow-wrap:anywhere;min-width:0;color:#c9adf7;text-decoration:none;cursor:pointer}
.api-channel-row a:hover{text-decoration:underline}
.api-online-dot{display:inline-block;flex:none;width:8px;height:8px;border-radius:50%;background:#6a6a73}
.api-online-dot.online{background:var(--success)}
.api-list button.api-row-select{width:auto;min-width:0;min-height:30px;padding:4px 6px;border:0;background:transparent;color:var(--text-muted);text-align:center;font-size:11px;white-space:nowrap;border-radius:6px}
.api-list button.api-row-select:hover{background:rgba(255,255,255,.06);color:var(--text)}
.api-channel-row .api-shortage{font-size:10px}
.api-channel-row{position:relative}
.api-channel-row.alerts-row{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr)}
.api-row-right{display:flex;align-items:center;justify-content:flex-end;gap:6px;min-width:0}
.api-row-right .api-shortage{margin-left:0}
.api-list,.api-details,.list{overflow-anchor:none}
.api-panel-layout{display:grid;grid-template-columns:minmax(175px,1fr) minmax(200px,1.15fr);gap:10px;align-items:stretch;min-height:0;flex:1 1 0}
.api-panel-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);min-width:0;min-height:0;display:flex;flex-direction:column;overflow:hidden}
.api-panel-head{padding:12px 12px 10px;border-bottom:1px solid #2c2c32;flex:none;background:rgba(255,255,255,.01);display:flex;align-items:center;justify-content:space-between;gap:10px}
.api-panel-head-main{min-width:0;flex:1 1 auto}
.api-panel-head h3{font-size:13px;line-height:1.3;margin:0;font-weight:650;color:var(--text)}
.api-panel-head p{font-size:12px;color:var(--text-muted);margin:4px 0 0;overflow-wrap:anywhere}
.api-panel-head-actions{display:flex;align-items:center;gap:4px;flex:none;margin-left:auto}
.api-icon-toggle{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;padding:0;border:0;border-radius:8px;background:transparent;color:var(--text-muted);cursor:pointer;transition:color .18s ease,background-color .18s ease,transform .18s ease,opacity .18s ease}
.api-icon-toggle:hover{color:var(--text);background:rgba(255,255,255,.05)}
.api-icon-toggle:active{transform:scale(.96)}
.api-icon-toggle[aria-pressed=true]{color:#c9adf7}
.api-icon-toggle .ic{width:18px;height:18px}
.api-panel-search{padding:10px;flex:none;border-bottom:1px solid #2a2a30}
.api-panel-search input{min-height:36px!important}
.api-panel-body{padding:10px 12px 12px;overflow:auto;min-height:0;flex:1 1 0}
.api-panel-card .api-list{border:0;border-radius:0;max-height:none;flex:1 1 0;min-height:0;overflow:auto;background:transparent}
.api-panel-card .api-rewards{border:0;border-radius:0;max-height:none;overflow:visible;background:transparent}
.api-panel-card .api-reward{min-height:44px;padding:10px 12px;line-height:1.35}
.api-panel-body>.api-rewards{margin:-10px -12px -12px}
.api-panel-body>.api-alert-empty{margin:0}
.api-panel-card .api-grid{margin:0;min-height:0}
.api-channel-name{min-width:0;overflow-wrap:anywhere}
.api-shortage{margin-left:auto;flex:none;font-size:11px;font-weight:600;color:#cbb8e3;white-space:nowrap}
.api-channel-row .api-shortage.missing{color:#f08a80}
.api-channel-row .api-channel-name{display:flex;flex-direction:row;align-items:center;gap:8px;min-width:0}

/* Icons */
.ic{display:inline-block;flex:none;width:16px;height:16px;vertical-align:middle}
.ict,.icl{display:inline-flex;align-items:center;justify-content:center;gap:6px;vertical-align:middle;min-width:0}
:host([data-icons=off]) .ic,:host([data-icons=off]) .ic-only{display:none!important}
:host(:not([data-icons=off])) .ic-tx{display:none!important}
.tabs .ic{width:16px;height:16px}
.miner-dot .ic{width:10px;height:10px;stroke-width:3}
.ic-only{display:inline-flex;vertical-align:middle;margin-left:4px}
.ic-only .ic{width:14px;height:14px}
.rw-on{color:var(--success)}.rw-off{color:#8a8a93}.rw-missing{color:#f0b06a}.rw-unavailable{margin-left:8px;color:#8a8a93;opacity:.6;font-size:11px;white-space:nowrap}
.local-retention .ic{width:14px;height:14px}
.api-shortage .ic{width:14px;height:14px;color:var(--success)}
.local-retention{justify-self:center;padding:0 4px;color:var(--text-muted);font-size:11px;white-space:nowrap}
.retain-all{min-height:30px;padding:3px 8px;font-size:12px}

/* List identity / actions */
.list-identity{min-width:0;display:flex;flex-direction:row;align-items:center;gap:6px;overflow-wrap:anywhere}
.miner-dot{display:inline-flex;align-items:center;justify-content:center;flex:none;width:10px;height:10px;border-radius:50%;font-size:9px;font-weight:700;line-height:1}
.miner-dot.present{background:var(--success)}.miner-dot.absent{background:#6a6a73}.miner-dot.unknown{border:1px solid #8a8a93;color:var(--text-muted);background:transparent}
.miner-dot:focus-visible{outline:2px solid var(--focus);outline-offset:3px}
.not-mining{display:inline-block;flex:none;width:8px;height:8px;border-radius:50%;background:#f2c94c;box-shadow:0 0 0 1px rgba(0,0,0,.35)}
.list-identity .not-mining{margin-left:0}
.api-entry .not-mining{margin-left:6px;vertical-align:middle}
.list-actions{display:flex;align-items:center;gap:4px;flex-shrink:0}
.transfer{font-size:12px;color:var(--text-muted);background:transparent;border:0;border-radius:6px;padding:6px;min-height:30px;min-width:30px}
.transfer:hover:not(:disabled){background:var(--surface-hover);color:var(--text)}
.quick-wrap{display:inline-flex;flex-direction:column;align-items:stretch;max-width:110px}
.quick-miner{min-height:30px;min-width:70px;padding:4px 8px;border-radius:6px;font-size:12px;font-weight:600;white-space:nowrap;border:1px solid transparent}
.quick-miner.add{color:#cfead9;background:rgba(70,191,122,.1);border-color:rgba(70,191,122,.28)}
.quick-miner.remove{color:#f0cbc7;background:rgba(224,106,95,.1);border-color:rgba(224,106,95,.25)}
.quick-miner.confirm{color:#f5e6bf;background:rgba(210,164,74,.12);border-color:rgba(210,164,74,.35)}
.quick-miner:hover:not(:disabled){filter:brightness(1.12)}
.quick-error{display:block;max-width:110px;margin-top:4px;color:#ffd4d0;white-space:normal;overflow-wrap:anywhere;font-size:11px;line-height:1.3}

/* Settings cards */
.settings-title{margin:2px 0 14px}
.settings-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));align-items:start;gap:10px}
.settings-column{display:grid;grid-template-columns:minmax(0,1fr);align-content:start;gap:10px;min-width:0}
.settings-card{min-width:0;padding:14px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden}
.settings-card>h2{font-size:13px;line-height:1.3;margin:-2px 0 12px;padding:0 0 10px;color:var(--text);font-weight:650;border-bottom:1px solid #2c2c32}
.settings-card .toggle{gap:10px;padding:9px 0}
.settings-card .toggle>div:first-child{min-width:0;flex:1 1 120px}
.settings-card .toggle-label{overflow-wrap:anywhere}
.settings-card .hint{margin:8px 0 10px}
.settings-card .list-import{margin-top:8px}
.settings-card .list-import summary{padding:8px 0}
.settings-card .accordion{margin-top:10px}
.settings-card .accordion-content{min-width:0}

/* Body lists layout */
.body-lists>div{display:flex;flex-direction:column;height:100%;min-height:100%}
.body-lists .tabs{flex:none;position:relative;top:auto}
.body-lists .list-tab[data-state=active]{display:flex;flex:1 1 0;flex-direction:column;min-height:0}
.body-lists .list-tab>form,.body-lists .list-tab>.compact-stats,.body-lists .list-tab>.sectionhead,.body-lists .list-tab>input,.body-lists .list-tab>.notice,.body-lists .list-tab>p{flex:none}
.body-lists .list-tab>.list{flex:1 1 0;min-height:100px;max-height:none;overflow:auto}
.body-lists .api-tab{display:flex;flex:1 1 0;flex-direction:column;min-height:0}
.body-lists .api-tab>input,.body-lists .api-tab>.api-filters,.body-lists .api-tab>.notice,.body-lists .api-tab>button{flex:none}
.body-lists .api-grid,.body-lists .api-grid.channels-grid{flex:1 1 0;min-height:100px;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:stretch}
.body-lists .api-grid>.api-list,.body-lists .api-grid>.api-details{min-width:0;min-height:0;max-height:none;overflow:auto}
.body-lists .api-details .api-rewards{max-height:none;overflow:visible}

/* Alerts (reference) */
.api-alert-layout{display:grid;grid-template-columns:minmax(205px,1fr) minmax(175px,1fr) minmax(190px,1.15fr);gap:10px;align-items:stretch;min-height:0;flex:1 1 0}
.api-alert-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);min-width:0;min-height:0;display:flex;flex-direction:column;overflow:hidden}
.api-alert-head{padding:12px 12px 10px;border-bottom:1px solid #2c2c32;flex:none;background:rgba(255,255,255,.01)}
.api-alert-head h3{font-size:13px;line-height:1.3;color:var(--text);margin:0;font-weight:650}
.api-alert-head p{font-size:12px;color:var(--text-muted);margin:4px 0 0;overflow-wrap:anywhere}
.api-alert-settings-body{padding:4px 12px 12px;overflow:auto;min-height:0}
.api-alert-group{margin-top:10px}
.api-alert-group h4{margin:0 0 6px;font-size:11px;line-height:1.3;color:#c9a9ef;font-weight:700;text-transform:uppercase;letter-spacing:.04em}
.api-alert-check{display:flex;gap:9px;align-items:flex-start;margin:0;padding:6px 0;font-size:13px;color:var(--text);font-weight:500;line-height:1.35;cursor:pointer}
.api-alert-check input{height:auto;margin:2px 0 0;flex:none;accent-color:var(--accent)}
.api-alert-check span{min-width:0}
.api-alert-check small,.api-alert-field small{display:block;margin-top:3px;color:var(--text-muted);font-size:11px;line-height:1.35;font-weight:400}
.api-alert-field{display:block;font-size:12px;line-height:1.3;font-weight:600;color:var(--text-muted);margin:8px 0 0}
.api-alert-field select{width:100%;min-height:36px;margin:5px 0 0;background:#141417;color:var(--text);border:1px solid var(--border-strong);border-radius:var(--radius-xs);padding:7px 8px;font:inherit;font-weight:400}
.api-alert-field select:focus-visible,.api-alert-check input:focus-visible{outline:2px solid var(--focus);outline-offset:2px}
.api-alert-hint{font-size:12px;color:var(--text-muted);margin:8px 0;line-height:1.4}
.api-alert-search{padding:10px;flex:none;border-bottom:1px solid #2a2a30}
.api-alert-search input{height:36px!important;font-size:13px!important}
.api-alert-card .api-list{border:0;border-radius:0;max-height:none;flex:1 1 0;min-height:0;overflow:auto;background:transparent}
.api-alert-card .api-rewards{border:0;border-radius:0;max-height:none;flex:1 1 0;min-height:0;overflow:auto;background:transparent}
.api-alert-card .api-reward{min-height:44px;padding:10px 12px;line-height:1.35}
.api-alert-card .api-reward input{height:auto;flex:none;accent-color:var(--accent)}
.api-alert-card .api-channel-row.alerts-row{grid-template-columns:minmax(0,1fr) minmax(0,auto)}
.api-alert-card .api-channel-name a{font-size:13px}
.api-alert-card .api-row-select{font-size:12px!important}
.api-alert-card .api-shortage{font-size:11px}
.body-lists .api-alert-tab{overflow:auto}
.body-lists .api-alert-layout{min-height:240px}

/* Profiles */
.profile-panel{overflow:auto}
.profile-card{width:100%;max-width:none;flex:1 1 auto;min-height:0}
.profile-body{padding:12px;flex:1 1 auto;min-height:0;overflow:auto}
.profile-create>div{display:flex;gap:8px}
.profile-create input{min-width:0;flex:1}
.profile-list{border:1px solid var(--border);border-radius:var(--radius-sm);overflow:hidden;background:#141417}
.profile-row{display:flex;align-items:center;gap:8px;padding:8px;border-bottom:1px solid #2a2a30}
.profile-select{flex:1;min-width:0;min-height:40px;text-align:left;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border:1px solid var(--border-strong);border-radius:var(--radius-sm);background:var(--surface-2);color:var(--text);overflow-wrap:anywhere}
.profile-select:hover:not(:disabled){background:var(--surface-hover)}
.profile-select.active{background:var(--accent-soft);border-color:#6a4a96;color:var(--text);opacity:1}
.profile-active{font-size:11px;color:#d2b8f5;font-weight:600}
.profile-actions{display:flex;gap:6px}
.profile-actions button{font-size:12px;min-height:36px}

/* Hide visible scrollbars; wheel, touch, trackpad and keyboard scrolling remain enabled. */
.panel *{scrollbar-width:none;-ms-overflow-style:none}
.panel *::-webkit-scrollbar{display:none;width:0;height:0}

/* Responsive */
@container (max-width:760px){.api-alert-layout{grid-template-columns:minmax(165px,0.9fr) minmax(165px,1fr);grid-template-areas:'settings channels' 'settings rewards';grid-template-rows:minmax(200px,1fr) minmax(200px,1fr)}.api-alert-settings{grid-area:settings}.api-alert-channels{grid-area:channels}.api-alert-rewards{grid-area:rewards}.body-lists .api-alert-layout{flex:1 1 0;min-height:410px}.api-alert-card .api-list,.api-alert-card .api-rewards{max-height:400px}}
@container (max-width:470px){.grid,.debug-grid{grid-template-columns:1fr}.inputrow{flex-wrap:wrap}.inputrow input{flex:1 1 170px}.actions{flex-wrap:wrap}.actions button{flex:1 1 145px}.profile-row{flex-wrap:wrap}.profile-select{flex-basis:100%}.profile-actions{width:100%}.profile-actions button{flex:1}}
@container (max-width:380px){.settings-grid{grid-template-columns:minmax(0,1fr)}.settings-card .card-body{padding:10px}.settings-card .toggle{flex-wrap:wrap}.api-alert-layout{grid-template-columns:minmax(0,1fr);grid-template-areas:'settings' 'channels' 'rewards';grid-template-rows:minmax(200px,320px) minmax(180px,240px) minmax(180px,240px)}.api-alert-card .api-list,.api-alert-card .api-rewards{max-height:300px}}
@container (max-width:370px){.body-lists .api-grid,.body-lists .api-grid.channels-grid,.api-panel-layout{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) minmax(0,1fr);min-height:180px}.body-lists .api-grid>.api-list{max-height:none}.api-grid.channels-grid .api-list{max-height:180px}.api-grid{grid-template-columns:1fr}}
@media (max-width:460px){.panel{right:8px;bottom:8px}}
@media (prefers-reduced-motion:reduce){.thumb,.accordion-trigger span,.primary,.secondary,.pagination button,.delete,.switch,input,textarea,select{transition:none}}
`, qd.append(Yd);
      let Vd = document.createElement("div");
      qd.append(Vd);

      function B1() {
        let E;
        try {
          E = ue.sheet ? `\u043F\u0440\u0430\u0432\u0438\u043B: ${ue.sheet.cssRules.length}` : "\u0442\u0430\u0431\u043B\u0438\u0446\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 (\u0432\u043E\u0437\u043C\u043E\u0436\u0435\u043D CSP)"
        } catch (_) {
          E = `\u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C: ${_.message}`
        }
        const lines = [
          `Twitch Watchlist ${TWH_VERSION} — диагностика`,
          `Время: ${new Date().toISOString()}`,
          `Страница: ${location.origin+location.pathname}`,
          `Браузер: ${navigator.userAgent}`,
          `Whitelist: ${r.size}; blacklist: ${d.size}`,
          `Подсветка: ${c.enabled?"вкл":"выкл"}, чат: ${c.chat?"вкл":"выкл"}`,
          `Стиль: ${E}; whitelist: ${JSON.stringify(c)}; blacklist: ${JSON.stringify(o)}`,
          `Метки в DOM: ${document.querySelectorAll(`[${yt}]`).length}`,
          `Мутаций: ${T.mutations}; корней: ${T.roots}; проверено элементов: ${T.scanned}`,
          `Пакетов: ${T.runs}; последний: ${T.lastMs.toFixed(1)} мс; максимум: ${T.maxMs.toFixed(1)} мс; очередь: ${tn.size+nl.length-xl}`,
          `Поставлено меток: ${T.marked}; снято: ${T.unmarked}; ошибок: ${T.errors}`,
          `Запуск: ${T.started}`
        ];
        try {
          const info=apiIntegration.debugInfo(), stats=info.stats;
          lines.push(
            `Профиль: ${info.activeProfile===null?'не выбран':info.activeProfile}`,
            `API: ${info.configured?'настроен':'не настроен'}; адрес: ${info.host}; синхронизация: ${info.syncBusy?'выполняется':info.sync}; ожидают отправки: ${info.pendingOps}`,
            `Майнер: ${info.minerError||(info.minerCount===null?'нет данных':'каналов: '+info.minerCount)}; перезапуск: ${info.restart.required?(info.restart.logins.length?'нужен ('+info.restart.logins.join(', ')+')':'нужен'):'не требуется'}`,
            `API-запросы: ${stats.total}; ошибок: ${stats.failures}; среднее: ${stats.avgMs} мс; максимум: ${stats.maxMs} мс`,
            'ДИАГНОСТИКА БОТА:',
            info.diagnostics?JSON.stringify(info.diagnostics,null,2):'не загружена',
            `ЖУРНАЛ API-ЗАПРОСОВ (${info.requests.length})`
          );
          if(!info.requests.length)lines.push('Запросов не было.');
          else lines.push(...info.requests.slice().reverse().map(item=>{
            const status=item.ok?String(item.status??'OK'):(item.status&&(item.status<200||item.status>=300)?'HTTP '+item.status:'ошибка');
            return `[${new Date(item.at).toISOString()}] ${item.source} ${item.method} ${item.path} → ${status} (${item.durationMs} мс)${item.profile?', профиль '+item.profile:''}${item.error?'; '+item.error:''}`;
          }));
        } catch (error) {
          lines.push(`Отладочные данные API недоступны: ${String(error&&error.message||error)}`);
        }
        lines.push('', 'ЛОГ (максимум 250 записей)', ...T.events.map(event=>`[${event.time}] ${event.kind}: ${event.message}`));
        return lines.filter(Boolean).join('\n');
      }
      let Hi = "twh.panel.geometry";

      function G1(b) {
        let E = (0, g.useRef)(null),
          _ = (0, g.useRef)(null),
          z = (0, g.useRef)(null);

        function D(U, L = b, free = false) {
          let _t = window.innerWidth,
            zt = window.innerHeight,
            Q = Math.min(300, Math.max(80, _t - 16)),
            mt = Math.min(260, Math.max(56, zt - 16)),
            q = Math.max(Q, Math.min(Number(U.w) || 440, _t - 16)),
            ya = Math.max(mt, Math.min(Number(U.h) || 560, zt - 16)),
            Vt = L ? ya : 56;
          return {
            w: q,
            h: ya,
            x: free ? (Number.isFinite(U.x) ? U.x : _t - q - 16) : Math.max(8, Math.min(Number.isFinite(U.x) ? U.x : _t - q - 16, Math.max(8, _t - q - 8))),
            y: free ? (Number.isFinite(U.y) ? U.y : zt - Vt - 16) : Math.max(8, Math.min(Number.isFinite(U.y) ? U.y : zt - Vt - 16, Math.max(8, zt - Vt - 8)))
          }
        }

        function H(U, free = false) {
          let L = E.current;
          L && (U = D(U, b, free), _.current = U, Object.assign(L.style, {
            left: U.x + "px",
            top: U.y + "px",
            width: U.w + "px",
            height: (b ? U.h : 56) + "px",
            right: "auto",
            bottom: "auto"
          }))
        }(0, g.useEffect)(() => {
          if (!b) return;
          let U = _.current;
          try {
            U = U || GM_getValue(Hi, null)
          } catch (Q) {
            m("\u0427\u0442\u0435\u043D\u0438\u0435 \u0440\u0430\u0437\u043C\u0435\u0440\u0430 \u043F\u0430\u043D\u0435\u043B\u0438", Q)
          }
          U = U || {
            w: 440,
            h: 560
          };
          let L = Math.min(U.w, innerWidth - 16),
            _t = Math.min(U.h, innerHeight - 16);
          H({
            ...U,
            x: (innerWidth - L) / 2,
            y: (innerHeight - _t) / 2
          });
          let zt = () => H(_.current);
          return window.addEventListener("resize", zt), () => window.removeEventListener("resize", zt)
        }, [b]);

        function J(U, L) {
          U.button !== 0 || !_.current || L === "move" && U.target.closest("button") || (U.preventDefault(), U.currentTarget.setPointerCapture(U.pointerId), z.current = {
            mode: L,
            x: U.clientX,
            y: U.clientY,
            g: {
              ..._.current
            }
          })
        }

        function ot(U) {
          let L = z.current;
          if (!L) return;
          let _t = U.clientX - L.x,
            zt = U.clientY - L.y,
            Q = {
              ...L.g
            };
          const free = L.mode === "move";
          if (free) Q.x += _t, Q.y += zt;
          else if (L.mode === "resize-top-left") {
            let mt = Q.x + Q.w,
              q = Q.y + Q.h;
            Q.x = Math.max(8, Math.min(mt - Math.min(300, innerWidth - 16), Q.x + _t)), Q.y = Math.max(8, Math.min(q - Math.min(260, innerHeight - 16), Q.y + zt)), Q.w = mt - Q.x, Q.h = q - Q.y
          } else Q.w = Math.min(innerWidth - Q.x - 8, Q.w + _t), Q.h = Math.min(innerHeight - Q.y - 8, Q.h + zt);
          H(Q, free)
        }

        function I() {
          if (z.current) {
            z.current = null;
            try {
              GM_setValue(Hi, _.current)
            } catch (U) {
              m("\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u0440\u0430\u0437\u043C\u0435\u0440\u0430 \u043F\u0430\u043D\u0435\u043B\u0438", U)
            }
          }
        }

        function fe(U) {
          let L = 10;
          if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(U.key)) return;
          U.preventDefault();
          let _t = {
            ..._.current
          };
          _t.w += U.key === "ArrowRight" ? L : U.key === "ArrowLeft" ? -L : 0, _t.h += U.key === "ArrowDown" ? L : U.key === "ArrowUp" ? -L : 0, H(_t);
          try {
            GM_setValue(Hi, _.current)
          } catch (zt) {
            m("\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u0440\u0430\u0437\u043C\u0435\u0440\u0430 \u043F\u0430\u043D\u0435\u043B\u0438", zt)
          }
        }
        return {
          panelRef: E,
          start: J,
          move: ot,
          stop: I,
          keyResize: fe
        }
      }

      function Vn({
        label: b,
        checked: E,
        onChange: _,
        description: z
      }) {
        return g.default.createElement("div", {
          className: "toggle"
        }, g.default.createElement("div", null, g.default.createElement("div", {
          className: "toggle-label"
        }, b), z && g.default.createElement("div", {
          className: "hint"
        }, z)), g.default.createElement(b1, {
          className: "switch",
          checked: E,
          onCheckedChange: _,
          "aria-label": b
        }, g.default.createElement(p1, {
          className: "thumb"
        })))
      }

      function Ld(b) {
        if (b.failed) return "\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F. \u0427\u0430\u0441\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u043C\u043E\u0433\u043B\u0430 \u0431\u044B\u0442\u044C \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0430; \u043F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043F\u0438\u0441\u043E\u043A.";
        let E = `\u0414\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E: ${b.added} \xB7 \u0414\u0443\u0431\u043B\u0438\u043A\u0430\u0442\u043E\u0432: ${b.duplicates} \xB7 \u041E\u0448\u0438\u0431\u043E\u043A: ${b.invalid.length}`;
        return b.overlap && (E += `
Перенесено из другого списка: ${b.overlap}.`), b.invalid.length && (E += `
\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435: ${b.invalid.slice(0,6).join(", ")}${b.invalid.length>6?"\u2026":""}`), E
      }

      function jd({
        kind: b,
        version: E
      }) {
        let [_, z] = (0, g.useState)(""), [D, H] = (0, g.useState)(""), [J, ot] = (0, g.useState)(0), [I, bt] = (0, g.useState)(""), [fe, U] = (0, g.useState)(""), L = (0, g.useMemo)(() => sortedList(b), [b, E]), _t = (0, g.useMemo)(() => L.filter(Vt => Vt.includes(D.trim().toLowerCase())), [L, D]), mt = (0, g.useMemo)(() => { const cur = qo(); return _t.slice().sort((a,c)=>(+(cur===c.toLowerCase())-+(cur===a.toLowerCase()))||0); }, [_t, E]), q = Vt => {
          if (Vt.preventDefault(), !_.trim()) {
            bt("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0438\u043A.");
            return
          }
          let Cu = M([_], b);
          bt(Ld(Cu)), !Cu.invalid.length && !Cu.failed && z("")
        }, ya = document.querySelectorAll(`[${yt}="${b}"]`).length;
        (0, g.useEffect)(() => { if(b === "white") apiIntegration.refreshMiner(); }, [b]);
        return g.default.createElement(g.default.Fragment, null, b === "white" && apiIntegration.minerError() && g.default.createElement("div",{className:"notice error",role:"alert"},apiIntegration.minerError()), apiIntegration.listError() && g.default.createElement("div",{className:"notice error",role:"alert"},apiIntegration.listError()), g.default.createElement("form", {
          onSubmit: q
        }, g.default.createElement("label", {
          className: "sr-only",
          htmlFor: "nickname-" + b
        }, "\u041D\u0438\u043A \u043A\u0430\u043D\u0430\u043B\u0430"), g.default.createElement("div", {
          className: "inputrow"
        }, g.default.createElement("input", {
          id: "nickname-" + b,
          placeholder: "\u041D\u0438\u043A \u043A\u0430\u043D\u0430\u043B\u0430",
          value: _,
          onChange: Vt => z(Vt.target.value),
          autoComplete: "off",
          spellCheck: "false"
        }), g.default.createElement("button", {
          className: "primary",
          disabled: !v,
          title: "Добавить",
          "aria-label": "Добавить"
        }, twhIT("plus", "Добавить")))), I && g.default.createElement("div", {
          className: "notice",
          role: "status"
        }, I), b === "black" && g.default.createElement("div", {
          className: "compact-stats",
          "aria-label": "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430"
        }, g.default.createElement("div", null, g.default.createElement("span", null, "\u0412 \u0441\u043F\u0438\u0441\u043A\u0435"), g.default.createElement("strong", null, L.length)), g.default.createElement("div", null, g.default.createElement("span", null, "\u041D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435"), g.default.createElement("strong", null, ya))), g.default.createElement("div", {
          className: "sectionhead"
        }, g.default.createElement("h2", null, "\u0421\u043F\u0438\u0441\u043E\u043A \u043D\u0438\u043A\u043E\u0432"), g.default.createElement("span", {style:{display:"inline-flex",gap:"6px",alignItems:"center"}}, g.default.createElement("span", {
          className: "counter"
        }, _t.length), b === "white" && g.default.createElement("span", {className:"counter",title:"Каналы из whitelist, которые уже в майнере"}, "В майнере: ", apiIntegration.minerCount(L) ?? "—"))), g.default.createElement("label", {
          className: "sr-only",
          htmlFor: "search-" + b
        }, "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0441\u043F\u0438\u0441\u043A\u0443"), g.default.createElement("input", {
          id: "search-" + b,
          placeholder: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0441\u043F\u0438\u0441\u043A\u0443",
          value: D,
          onChange: Vt => {
            H(Vt.target.value), ot(0)
          },
          autoComplete: "off"
        }), fe && g.default.createElement("div", {
          className: "notice",
          role: "status"
        }, fe), g.default.createElement("div", {
          className: "list"
        }, mt.length ? mt.map(Vt => g.default.createElement("div", {
          className: "row",
          key: Vt,
          "data-pinned": qo() === Vt.toLowerCase() || undefined
        }, g.default.createElement("div", {className:"list-identity"}, g.default.createElement("span", null, Vt), apiIntegration.notMining(Vt) && g.default.createElement("span",{className:"not-mining",role:"img",title:"Канал не майнится","aria-label":"Не майнится"})), g.default.createElement("div",{className:"list-actions"},b === "white" && g.default.createElement(apiIntegration.MinerAction,{login:Vt}),b === "white" && g.default.createElement("span",{className:"miner-dot " + (apiIntegration.minerStatus(Vt)==="В майнере" ? "present" : apiIntegration.minerStatus(Vt)==="Не в майнере" ? "absent" : "unknown"),role:"img",tabIndex:0,title:apiIntegration.minerStatus(Vt),"aria-label":apiIntegration.minerStatus(Vt)},apiIntegration.minerStatus(Vt)==="Майнер: нет данных" ? twhIT("q","?") : null),g.default.createElement("button", {className:"transfer",type:"button",disabled:!v,"aria-label":(b === "white" ? "В blacklist " : "В whitelist ")+Vt,title:b === "white" ? "В blacklist" : "В whitelist",onClick:()=>{let result=M([Vt], b === "white" ? "black" : "white"); U(result.failed ? "Не удалось перенести: " + Vt : "Перенесён: " + Vt)}}, twhIT(b === "white" ? "ban" : "shield", b === "white" ? "В blacklist" : "В whitelist")), g.default.createElement("button", {
          className: "delete",
          disabled: !v,
          "aria-label": "Удалить " + Vt,
          title: "Удалить",
          onClick: () => {
            B(Vt, b) && U(`\u0423\u0434\u0430\u043B\u0451\u043D: ${Vt}`)
          }
        }, twhIT("trash", "Удалить"))))) : g.default.createElement("div", {
          className: "empty"
        }, L.length ? "\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E" : "\u0421\u043F\u0438\u0441\u043E\u043A \u043F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442")), b === "black" && g.default.createElement("p", {
          className: "hint"
        }, "\u0415\u0441\u043B\u0438 \u043D\u0438\u043A \u0432 \u043E\u0431\u043E\u0438\u0445 \u0441\u043F\u0438\u0441\u043A\u0430\u0445, \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 blacklist."))
      }

      function Xd({
        kind: b
      }) {
        let E = b === "black" ? o : c,
          _ = (D, H) => b === "black" ? F({
            [D]: H
          }) : x({
            [D]: H
          }),
          z = () => b === "black" ? F({
            ...i
          }) : x({
            ...u,
            enabled: c.enabled,
            chat: c.chat
          });
        return g.default.createElement(g.default.Fragment, null, g.default.createElement("div", {
          className: "grid"
        }, g.default.createElement("label", null, "\u0426\u0432\u0435\u0442 \u0444\u043E\u043D\u0430", g.default.createElement("input", {
          type: "color",
          value: E.bg,
          onChange: D => _("bg", D.target.value)
        })), g.default.createElement("label", null, "\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C \u0444\u043E\u043D\u0430: ", E.opacity, "%", g.default.createElement("input", {
          type: "range",
          min: "0",
          max: "100",
          value: E.opacity,
          onChange: D => _("opacity", +D.target.value)
        })), g.default.createElement("label", null, "\u0421\u043A\u0440\u0443\u0433\u043B\u0435\u043D\u0438\u0435: ", E.radius, "px", g.default.createElement("input", {
          type: "range",
          min: "0",
          max: "16",
          value: E.radius,
          onChange: D => _("radius", +D.target.value)
        })), g.default.createElement("label", null, "\u0422\u043E\u043B\u0449\u0438\u043D\u0430 \u0440\u0430\u043C\u043A\u0438: ", E.borderWidth, "px", g.default.createElement("input", {
          type: "range",
          min: "0",
          max: "4",
          value: E.borderWidth,
          onChange: D => _("borderWidth", +D.target.value)
        }))), g.default.createElement(Vn, {
          label: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0446\u0432\u0435\u0442 \u043D\u0438\u043A\u0430",
          checked: !!E.textEnabled,
          onChange: D => _("textEnabled", D)
        }), E.textEnabled && g.default.createElement("label", null, "\u0426\u0432\u0435\u0442 \u0442\u0435\u043A\u0441\u0442\u0430", g.default.createElement("input", {
          type: "color",
          value: E.text,
          onChange: D => _("text", D.target.value)
        })), g.default.createElement(Vn, {
          label: "\u0420\u0430\u043C\u043A\u0430",
          checked: !!E.borderEnabled,
          onChange: D => _("borderEnabled", D)
        }), E.borderEnabled && g.default.createElement("label", null, "\u0426\u0432\u0435\u0442 \u0440\u0430\u043C\u043A\u0438", g.default.createElement("input", {
          type: "color",
          value: E.border,
          onChange: D => _("border", D.target.value)
        })), g.default.createElement(Vn, {
          label: "\u0416\u0438\u0440\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442",
          checked: E.weight === "bold",
          onChange: D => _("weight", D ? "bold" : "inherit")
        }), g.default.createElement(Vn, {
          label: "\u041F\u043E\u0434\u0447\u0451\u0440\u043A\u0438\u0432\u0430\u043D\u0438\u0435",
          checked: !!E.underline,
          onChange: D => _("underline", D)
        }), g.default.createElement("div", {
          className: "preview"
        }, "\u041F\u0440\u0438\u043C\u0435\u0440: ", g.default.createElement("span", {
          style: {
            background: `rgba(${Kt(E.bg)},${E.opacity/100})`,
            color: E.textEnabled ? E.text : void 0,
            borderRadius: E.radius,
            boxShadow: E.borderEnabled ? `inset 0 0 0 ${E.borderWidth}px ${E.border}` : void 0,
            fontWeight: E.weight,
            textDecoration: E.underline ? "underline" : void 0
          }
        }, "nickname")), g.default.createElement("button", {
          disabled: !v,
          className: "secondary full",
          onClick: z
        }, twhIL("reset", "Сбросить оформление")))
      }

      function Qd({
        kind: b
      }) {
        let [E, _] = (0, g.useState)(""), [z, D] = (0, g.useState)(""), H = b === "white" ? "whitelist" : "blacklist";

        function J() {
          if (!E.trim()) {
            D("\u0421\u043F\u0438\u0441\u043E\u043A \u043F\u0443\u0441\u0442.");
            return
          }
          let I = M(E.split(/\r?\n/), b);
          D(Ld(I)), !I.invalid.length && !I.failed && _("")
        }

        function ot() {
          try {
            let I = [...R(b)].sort((bt, fe) => bt.localeCompare(fe));
            if (!I.length) {
              D("\u0421\u043F\u0438\u0441\u043E\u043A \u043F\u0443\u0441\u0442.");
              return
            }
            GM_setClipboard(I.join(`
`), "text"), D(`\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E \u043D\u0438\u043A\u043E\u0432: ${I.length}.`)
          } catch (I) {
            m("\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0441\u043F\u0438\u0441\u043A\u0430", I), D("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A.")
          }
        }
        return g.default.createElement(g.default.Fragment, null, g.default.createElement("h3", null, "\u0418\u043C\u043F\u043E\u0440\u0442 \u0438 \u044D\u043A\u0441\u043F\u043E\u0440\u0442"), g.default.createElement("label", {
          htmlFor: "bulk-" + b
        }, "\u041E\u0434\u0438\u043D \u043D\u0438\u043A \u043D\u0430 \u0441\u0442\u0440\u043E\u043A\u0443"), g.default.createElement("textarea", {
          id: "bulk-" + b,
          value: E,
          onChange: I => _(I.target.value),
          placeholder: `twitchdev
example_channel`,
          spellCheck: "false"
        }), g.default.createElement("div", {
          className: "actions"
        }, g.default.createElement("button", {
          className: "secondary",
          disabled: !v,
          onClick: J
        }, twhIL("download", "Импортировать")), g.default.createElement("button", {
          className: "secondary",
          onClick: ot
        }, twhIL("copy", "Копировать " + H))), z && g.default.createElement("div", {
          className: "notice",
          role: "status"
        }, z))
      }
      let ha = !1,
        Lo = () => {
          ha = !ha
        };
      // Central notification service for shortcut actions. Event kinds can be extended independently.
      const twhNoticeKey='twh.notifications.v1';
      const twhNoticeKinds={success:'Успешное добавление и перенос',info:'Канал уже в списке',error:'Ошибки и причины отказа'};
      function twhNoticeCfg(){
        try{const v=GM_getValue(twhNoticeKey,null)||{};const seconds=Number(v.seconds);return {enabled:v.enabled!==false,success:v.success!==false,info:v.info!==false,error:v.error!==false,seconds:Number.isFinite(seconds)&&seconds>=1&&seconds<=60?seconds:5}}catch(e){return {enabled:true,success:true,info:true,error:true,seconds:5}}
      }
      function twhSaveNotices(cfg){GM_setValue(twhNoticeKey,cfg);window.dispatchEvent(new Event('twh-notifications-changed'))}
      function twhNotify(kind,message){
        const cfg=twhNoticeCfg();if(!cfg.enabled||!cfg[kind]||!Object.hasOwn(twhNoticeKinds,kind))return;
        let host=document.getElementById('twh-notification-host');
        if(!host){
          host=document.createElement('div');host.id='twh-notification-host';
          const root=host.attachShadow({mode:'open'}),style=document.createElement('style'),list=document.createElement('div');
          style.textContent=':host{all:initial;position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:2147483647;width:min(440px,calc(100vw - 24px));pointer-events:none;font:14px/1.4 system-ui,sans-serif}.stack{display:flex;flex-direction:column;gap:8px}.toast{pointer-events:auto;display:flex;align-items:flex-start;gap:12px;color:#fff;background:#242329;border:1px solid #777;border-left:4px solid #a970ff;border-radius:8px;padding:12px 14px;box-shadow:0 5px 20px #0009}.success{border-left-color:#32bf70}.error{border-left-color:#ef7366}.message{flex:1;min-width:0;overflow-wrap:anywhere}button{border:0;background:transparent;color:#eee;font:20px/1 system-ui;cursor:pointer;padding:0 2px}button:focus-visible{outline:2px solid #bf94ff;outline-offset:2px}';
          list.className='stack';root.append(style,list);document.body.append(host);
        }
        const list=host.shadowRoot.querySelector('.stack');while(list.children.length>=3)list.firstElementChild.remove();
        const toast=document.createElement('div'),text=document.createElement('span'),close=document.createElement('button');
        toast.className='toast '+kind;toast.setAttribute('role',kind==='error'?'alert':'status');text.className='message';text.textContent=message;
        close.type='button';close.setAttribute('aria-label','Закрыть уведомление');close.textContent='×';close.addEventListener('click',()=>toast.remove());
        toast.append(text,close);list.append(toast);setTimeout(()=>toast.remove(),cfg.seconds*1000);
      }
      function TwhNotificationSettings(){
        const [cfg,setCfg]=(0,g.useState)(twhNoticeCfg),[seconds,setSeconds]=(0,g.useState)(()=>String(twhNoticeCfg().seconds));
        (0,g.useEffect)(()=>{const changed=()=>{const next=twhNoticeCfg();setCfg(next);setSeconds(String(next.seconds))};window.addEventListener('twh-notifications-changed',changed);return()=>window.removeEventListener('twh-notifications-changed',changed)},[]);
        const set=(key,value)=>twhSaveNotices({...twhNoticeCfg(),[key]:value});
        const saveSeconds=()=>{const n=Number(seconds);const value=Number.isFinite(n)&&n>=1&&n<=60?Math.round(n):twhNoticeCfg().seconds;set('seconds',value)};
        return g.default.createElement(g.default.Fragment,null,
          g.default.createElement(Vn,{label:'Показывать уведомления биндов',checked:cfg.enabled,onChange:value=>set('enabled',!!value)}),
          ...Object.entries(twhNoticeKinds).map(([key,label])=>g.default.createElement(Vn,{key,label,checked:cfg[key],onChange:value=>set(key,!!value)})),
          g.default.createElement('label',null,'Длительность уведомления, секунд (1–60)',g.default.createElement('input',{type:'number',min:1,max:60,step:1,value:seconds,onChange:e=>setSeconds(e.target.value),onBlur:saveSeconds,onKeyDown:e=>{if(e.key==='Enter')e.currentTarget.blur()}})),
          g.default.createElement('p',{className:'hint'},'Уведомления появляются по центру сверху. Настройки относятся к действиям биндов.'));
      }
      try{GM_addValueChangeListener(twhNoticeKey,(key,oldValue,newValue,remote)=>{if(remote)window.dispatchEvent(new Event('twh-notifications-changed'))})}catch(e){}

      // Never choose a channel from recommendations, avatars, guests or the URL alone.
      function twhResolveShortcutChannel(){
        const current=qo();if(!current)return {error:'Канал не добавлен: откройте основную страницу канала.'};
        const visible=node=>node.isConnected&&!node.closest('[aria-hidden="true"],[hidden]')&&node.getClientRects().length>0&&getComputedStyle(node).visibility!=='hidden';
        const sections=[...document.querySelectorAll('section#live-channel-stream-information')].filter(visible);
        if(!sections.length)return {error:'Канал не добавлен: сведения о трансляции не найдены или ещё не загрузились.'};
        if(sections.length!==1)return {error:'Канал не добавлен: найдено несколько видимых блоков сведений о трансляции.'};
        const headings=[...sections[0].querySelectorAll('h1')].filter(visible);
        if(!headings.length)return {error:'Канал не добавлен: заголовок канала в сведениях о трансляции не найден.'};
        if(headings.length!==1)return {error:'Канал не добавлен: найдено несколько заголовков каналов. Нужен ровно один.'};
        const link=headings[0].parentElement;
        if(!link||!link.matches('a[href]'))return {error:'Канал не добавлен: заголовок канала не содержит ссылку.'};
        const login=ae(link);
        if(!login)return {error:'Канал не добавлен: ссылка в заголовке не содержит корректный адрес канала Twitch.'};
        if(login!==current)return {error:'Канал не добавлен: заголовок не совпадает с адресом страницы. Дождитесь загрузки.'};
        return {login};
      }
      function twhRunListShortcut(kind){
        const result=twhResolveShortcutChannel();if(result.error){twhNotify('error',result.error);return}
        const login=result.login,target=kind==='white'?'whitelist':'blacklist',other=kind==='white'?'black':'white';
        if(R(kind).has(login)&&!R(other).has(login)){twhNotify('info',login+' уже находится в '+target+'.');return}
        const moved=R(other).has(login);
        if(!U1(login,kind)){twhNotify('error','Не удалось полностью сохранить '+login+' в '+target+'. Проверьте список и хранилище скрипта.');return}
        twhNotify('success',login+(moved?' перенесён в ':' добавлен в ')+target+'. Изменение сохранено локально.');
      }

      let twhBindRecording = null;
      const twhBindKey = 'twh.keybinds.v1';
      function twhBindCfg(){
        try{const saved=GM_getValue(twhBindKey,null)||{};return {enabled:saved.enabled===true,white:saved.white||null,black:saved.black||null,close:saved.close||null}}catch(e){return {enabled:false,white:null,black:null,close:null}}
      }
      function twhSaveBinds(cfg){GM_setValue(twhBindKey,cfg);window.dispatchEvent(new Event('twh-keybinds-changed'))}
      function twhBindFromEvent(e){
        const mods=[e.ctrlKey&&'Ctrl',e.altKey&&'Alt',e.shiftKey&&'Shift',e.metaKey&&'Meta'].filter(Boolean);
        return {code:e.code,ctrl:!!e.ctrlKey,alt:!!e.altKey,shift:!!e.shiftKey,meta:!!e.metaKey,label:[...mods,e.key===' '?'Space':e.key.length===1?e.key.toUpperCase():e.key].join(' + ')};
      }
      function twhSameBind(a,b){return !!a&&!!b&&a.code===b.code&&a.ctrl===b.ctrl&&a.alt===b.alt&&a.shift===b.shift&&a.meta===b.meta}
      function twhBindNotify(message){window.dispatchEvent(new CustomEvent('twh-keybinds-recording',{detail:message||''}))}
      function twhHandleBind(e){
        if(twhBindRecording){
          e.preventDefault();e.stopImmediatePropagation();
          if(e.repeat)return;
          if(e.key==='Escape'){twhBindRecording=null;twhBindNotify('Назначение отменено.');return}
          if(['Control','Shift','Alt','Meta','AltGraph'].includes(e.key))return;
          if(!e.code||e.code==='Unidentified'){twhBindNotify('Не удалось распознать клавишу. Попробуйте другую.');return}
          if(e.key==='Insert'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.shiftKey){twhBindNotify('Insert уже открывает панель. Выберите другую клавишу.');return}
          const bind=twhBindFromEvent(e),cfg=twhBindCfg();
          if(['white','black','close'].some(k=>k!==twhBindRecording&&twhSameBind(cfg[k],bind))){twhBindNotify('Этот бинд уже назначен. Выберите другой.');return}
          cfg[twhBindRecording]=bind;twhBindRecording=null;twhSaveBinds(cfg);twhBindNotify('Бинд сохранён.');return;
        }
        if(e.repeat||e.isComposing||e.defaultPrevented)return;
        if(e.composedPath().some(node=>node instanceof Element&&(node.matches('input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"]')||node.isContentEditable)))return;
        const cfg=twhBindCfg();if(!cfg.enabled)return;
        const bind=twhBindFromEvent(e),action=['white','black','close'].find(k=>twhSameBind(cfg[k],bind));
        if(!action)return;
        e.preventDefault();e.stopImmediatePropagation();
        if(action==='close')window.close();else twhRunListShortcut(action);
      }
      document.addEventListener("keydown", b => {
        if(twhBindRecording){twhHandleBind(b);return}
        if(b.key === "Insert" && !b.repeat && !b.ctrlKey && !b.altKey && !b.metaKey && !b.shiftKey){b.preventDefault();b.stopPropagation();Lo();return}
        twhHandleBind(b);
      }, !0);
      function TwhBindSettings(){
        const [cfg,setCfg]=(0,g.useState)(twhBindCfg),[recording,setRecording]=(0,g.useState)(null),[message,setMessage]=(0,g.useState)('');
        (0,g.useEffect)(()=>{
          const changed=()=>setCfg(twhBindCfg()),recorded=e=>{setRecording(twhBindRecording);setMessage(e.detail||'')};
          window.addEventListener('twh-keybinds-changed',changed);window.addEventListener('twh-keybinds-recording',recorded);
          return()=>{twhBindRecording=null;window.removeEventListener('twh-keybinds-changed',changed);window.removeEventListener('twh-keybinds-recording',recorded)};
        },[]);
        const rows=[['white','Добавить канал в whitelist'],['black','Добавить канал в blacklist'],['close','Закрыть страницу']];
        return g.default.createElement(g.default.Fragment,null,
          g.default.createElement(Vn,{label:'Включить бинды',checked:cfg.enabled,onChange:value=>twhSaveBinds({...twhBindCfg(),enabled:!!value})}),
          ...rows.map(([key,label])=>g.default.createElement('div',{key,className:'toggle'},
            g.default.createElement('div',{className:'toggle-label'},label),
            g.default.createElement('div',{style:{display:'flex',gap:'6px',alignItems:'center'}},
              g.default.createElement('button',{type:'button',className:'secondary','aria-label':'Назначить: '+label,onClick:()=>{twhBindRecording=key;setRecording(key);setMessage('Нажмите клавишу или сочетание. Esc — отмена.')}},recording===key?'Нажмите клавишу…':cfg[key]?.label||'Не назначено'),
              g.default.createElement('button',{type:'button',className:'secondary','aria-label':'Очистить: '+label,disabled:!cfg[key],onClick:()=>{twhBindRecording=null;setRecording(null);twhSaveBinds({...twhBindCfg(),[key]:null});setMessage('Бинд удалён.')}},'×')))),
          message&&g.default.createElement('p',{className:'hint',role:'status'},message),
          g.default.createElement('p',{className:'hint'},'Канал берётся только из единственного видимого заголовка в сведениях о трансляции; он должен совпадать с адресом страницы. Бинды не срабатывают при вводе текста. Insert открывает панель. Закрытие вкладки зависит от ограничений браузера.'));
      }
      try{GM_addValueChangeListener(twhBindKey,(k,oldValue,newValue,remote)=>{if(remote)window.dispatchEvent(new Event('twh-keybinds-changed'))})}catch(e){}


      function twhIconsOn(){try{return GM_getValue('twh.ui.icons.v1',true)!==false}catch(e){return true}}
      function twhIconShapes(name){
        const P=d=>['path',{d}],C=(cx,cy,r)=>['circle',{cx,cy,r}],Q=(x,y,width,height,rx)=>['rect',{x,y,width,height,rx}];
        const m={
          x:[P('M18 6 6 18'),P('m6 6 12 12')],
          plus:[P('M12 5v14'),P('M5 12h14')],
          minus:[P('M5 12h14')],
          check:[P('M20 6 9 17l-5-5')],
          trash:[P('M3 6h18'),P('M8 6V4h8v2'),P('M19 6l-1 14H6L5 6'),P('M10 11v6'),P('M14 11v6')],
          shield:[P('M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z'),P('m9 12 2 2 4-4')],
          ban:[C(12,12,9),P('M5.7 5.7l12.6 12.6')],
          tv:[Q(2,7,20,14,2),P('m17 2-5 5-5-5')],
          pickaxe:[P('M14.5 12.5 6.6 20.4a1.4 1.4 0 0 1-2-2l7.9-7.9'),P('M15.7 4.3A12.5 12.5 0 0 0 5.5 3a1 1 0 0 0 .1 1.7 22 22 0 0 1 6.3 3.4'),P('M17.7 3.7a1 1 0 0 0-1.4 0l-4.6 4.6a1 1 0 0 0 0 1.4l2.6 2.6a1 1 0 0 0 1.4 0l4.6-4.6a1 1 0 0 0 0-1.4z'),P('M19.7 8.3a12.5 12.5 0 0 1 1.3 10.2 1 1 0 0 1-1.7-.1 22 22 0 0 0-3.4-6.3')],
          bell:[P('M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9'),P('M10.3 21a1.9 1.9 0 0 0 3.4 0')],
          gear:[P('M12.2 2h-.4a2 2 0 0 0-2 2v.2a2 2 0 0 1-1 1.7l-.4.3a2 2 0 0 1-2 0l-.2-.1a2 2 0 0 0-2.7.7l-.2.4a2 2 0 0 0 .7 2.7l.2.1a2 2 0 0 1 1 1.7v.5a2 2 0 0 1-1 1.7l-.2.1a2 2 0 0 0-.7 2.7l.2.4a2 2 0 0 0 2.7.7l.2-.1a2 2 0 0 1 2 0l.4.3a2 2 0 0 1 1 1.7v.2a2 2 0 0 0 2 2h.4a2 2 0 0 0 2-2v-.2a2 2 0 0 1 1-1.7l.4-.3a2 2 0 0 1 2 0l.2.1a2 2 0 0 0 2.7-.7l.2-.4a2 2 0 0 0-.7-2.7l-.2-.1a2 2 0 0 1-1-1.7v-.5a2 2 0 0 1 1-1.7l.2-.1a2 2 0 0 0 .7-2.7l-.2-.4a2 2 0 0 0-2.7-.7l-.2.1a2 2 0 0 1-2 0l-.4-.3a2 2 0 0 1-1-1.7V4a2 2 0 0 0-2-2z'),C(12,12,3)],
          bug:[P('m8 2 1.9 1.9'),P('M14.1 3.9 16 2'),P('M9 7.1v-1a3 3 0 1 1 6 0v1'),P('M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6'),P('M12 20v-9'),P('M6.5 9C4.6 8.8 3 7.1 3 5'),P('M6 13H2'),P('M3 21c0-2.1 1.7-3.9 3.8-4'),P('M21 5c0 2.1-1.6 3.8-3.5 4'),P('M22 13h-4'),P('M17.2 17c2.1.1 3.8 1.9 3.8 4')],
          q:[P('M8.5 8.5a3.5 3.5 0 0 1 6.8 1.2c0 2.3-3.3 3.3-3.3 3.3'),P('M12 18h.01')],
          radio:[C(12,12,2),P('M4.9 19.1C1 15.2 1 8.8 4.9 4.9'),P('M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5'),P('M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5'),P('M19.1 4.9C23 8.8 23 15.1 19.1 19')],
          toggle:[Q(2,6,20,12,6),C(16,12,2)],
          eye:[P('M2.1 12a10.9 10.9 0 0 1 19.8 0 10.9 10.9 0 0 1-19.8 0'),C(12,12,3)],
          eyeoff:[P('M10.7 5.1A10.7 10.7 0 0 1 22 12a13 13 0 0 1-1.7 2.7'),P('M14.1 14.2a3 3 0 0 1-4.2-4.2'),P('M17.5 17.5A10.7 10.7 0 0 1 2 12a13.2 13.2 0 0 1 4.5-5.5'),P('m2 2 20 20')],
          bookmark:[P('M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z')],
          globe:[C(12,12,10),P('M2 12h20'),P('M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z')],
          save:[P('M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z'),P('M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7'),P('M7 3v4a1 1 0 0 0 1 1h7')],
          refresh:[P('M21 12a9 9 0 1 1-2.6-6.4L21 8'),P('M21 3v5h-5')],
          reset:[P('M3 12a9 9 0 1 0 2.6-6.4L3 8'),P('M3 3v5h5')],
          copy:[Q(8,8,14,14,2),P('M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2')],
          scan:[P('M3 7V5a2 2 0 0 1 2-2h2'),P('M17 3h2a2 2 0 0 1 2 2v2'),P('M21 17v2a2 2 0 0 1-2 2h-2'),P('M7 21H5a2 2 0 0 1-2-2v-2'),P('M7 12h10')],
          file:[P('M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'),P('M14 2v6h6'),P('M16 13H8'),P('M16 17H8')],
          download:[P('M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'),P('m7 10 5 5 5-5'),P('M12 15V3')],
          alert:[P('M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z'),P('M12 9v4'),P('M12 17h.01')],
          on:[C(12,12,9),P('m8.5 12 2.5 2.5 4.5-5')],
          off:[C(12,12,9),P('M8 12h8')],
          gripbr:[P('M20 10 10 20'),P('M20 15l-5 5')],
          griptl:[P('M4 14 14 4'),P('M4 9l5-5')]
        };
        return m[name]||m.q;
      }
      function twhIcon(name,cls){return g.default.createElement('svg',{className:'ic'+(cls?' '+cls:''),viewBox:'0 0 24 24',width:16,height:16,fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':'true',focusable:'false'},...twhIconShapes(name).map((x,i)=>g.default.createElement(x[0],{key:i,...x[1]})))}
      function twhIT(name,text,cls){return g.default.createElement('span',{className:'ict'},twhIcon(name,cls),g.default.createElement('span',{className:'ic-tx'},text))}
      function twhIL(name,text){return g.default.createElement('span',{className:'icl'},twhIcon(name),g.default.createElement('span',null,text))}
      function twhIconNode(name,cls){const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');const a={class:'ic'+(cls?' '+cls:''),viewBox:'0 0 24 24',width:'16',height:'16',fill:'none',stroke:'currentColor','stroke-width':'2','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true',focusable:'false'};for(const k in a)svg.setAttribute(k,a[k]);for(const [tag,attrs] of twhIconShapes(name)){const n=document.createElementNS(ns,tag);for(const k in attrs)n.setAttribute(k,String(attrs[k]));svg.append(n)}return svg}
      function twhTextNode(text){const x=document.createElement('span');x.className='ic-tx';x.textContent=text;return x}
      function twhApplyIcons(){const v=twhIconsOn()?'on':'off';document.getElementById('twh-host')?.setAttribute('data-icons',v);document.querySelectorAll('[data-twh-channel-actions]').forEach(n=>n.setAttribute('data-icons',v))}
      function TwhIconsToggle(){const [on,setOn]=(0,g.useState)(twhIconsOn);(0,g.useEffect)(()=>{const f=()=>setOn(twhIconsOn());window.addEventListener('twh-icons-changed',f);return()=>window.removeEventListener('twh-icons-changed',f)},[]);return g.default.createElement(Vn,{label:'Иконки вместо текста',description:'Подсказка появляется при наведении. Выключите, чтобы вернуть текстовые подписи.',checked:on,onChange:v=>{GM_setValue('twh.ui.icons.v1',!!v);setOn(!!v);twhApplyIcons()}})}
      try{GM_addValueChangeListener('twh.ui.icons.v1',()=>{twhApplyIcons();window.dispatchEvent(new Event('twh-icons-changed'))})}catch(e){}

      // Settings apply only to overlays on live video preview cards.
      function twhPreviewCfg(){try{const v=GM_getValue('twh.preview.overlays.v1',null);return {live:!!(v&&v.live),viewers:!!(v&&v.viewers)}}catch(e){return {live:false,viewers:false}}}
      function twhApplyPreviewCfg(){
        const cfg=twhPreviewCfg();let style=document.getElementById('twh-preview-overlays-style');
        if(!style){style=document.createElement('style');style.id='twh-preview-overlays-style';(document.head||document.documentElement).append(style)}
        const preview='[data-a-target="preview-card-image-link"]';
        style.textContent=(cfg.live?`${preview} .tw-channel-status-text-indicator{display:none!important}`:'')+
          (cfg.viewers?`${preview}:has(.tw-channel-status-text-indicator) .tw-media-card-stat,${preview}:has(img[src*="/previews-ttv/live_user_"]) .tw-media-card-stat{display:none!important}`:'');
      }
      function TwhPreviewToggles(){
        const [cfg,setCfg]=(0,g.useState)(twhPreviewCfg);
        (0,g.useEffect)(()=>{const f=()=>setCfg(twhPreviewCfg());window.addEventListener('twh-preview-overlays-changed',f);return()=>window.removeEventListener('twh-preview-overlays-changed',f)},[]);
        const set=(key,value)=>{const next={...twhPreviewCfg(),[key]:!!value};GM_setValue('twh.preview.overlays.v1',next);setCfg(next);twhApplyPreviewCfg()};
        return g.default.createElement(g.default.Fragment,null,
          g.default.createElement(Vn,{label:'Скрывать плашку «В эфире» на превью',checked:cfg.live,onChange:v=>set('live',v)}),
          g.default.createElement(Vn,{label:'Скрывать количество зрителей на превью',checked:cfg.viewers,onChange:v=>set('viewers',v)}));
      }
      twhApplyPreviewCfg();
      try{GM_addValueChangeListener('twh.preview.overlays.v1',(key,oldValue,newValue,remote)=>{if(remote){twhApplyPreviewCfg();window.dispatchEvent(new Event('twh-preview-overlays-changed'))}})}catch(e){}

      function twhHideCfg(){if(!twhHideCfg.v){let v=null;try{v=GM_getValue('twh.hide.v1',null)}catch(e){}twhHideCfg.v={white:!!(v&&v.white),black:!!(v&&v.black)}}return twhHideCfg.v}
      function twhCardOf(a){
        const side=a.closest('.side-nav-card');
        if(side){const t=side.closest('.tw-transition');return t&&t.querySelectorAll('.side-nav-card').length===1?t:side}
        const art=a.closest('article');if(!art)return null;
        for(const sel of ['[data-target]','.tw-transition','.shelf-card__impression-wrapper']){const w=art.parentElement&&art.parentElement.closest(sel);if(w&&w.querySelectorAll('article').length===1)return w}
        return art;
      }
      function twhHideCard(a,login){
        try{
          if(!(a instanceof Element)||!a.matches('a[data-a-target="preview-card-channel-link"], a.side-nav-card__link'))return;
          if(!document.getElementById('twh-hide-style')){const st=document.createElement('style');st.id='twh-hide-style';st.textContent='[data-twh-hidden]{display:none!important}';(document.head||document.documentElement).append(st)}
          const card=twhCardOf(a);if(!card)return;
          const cfg=twhHideCfg(),name=login?String(login).toLowerCase():null;
          const kind=name?(d.has(name)?'black':r.has(name)?'white':null):null;
          if(kind&&cfg[kind])card.setAttribute('data-twh-hidden',kind);else if(card.hasAttribute('data-twh-hidden'))card.removeAttribute('data-twh-hidden');
        }catch(e){}
      }
      function TwhHideToggles(){
        const [cfg,setCfg]=(0,g.useState)(()=>({...twhHideCfg()}));
        const set=(k,v)=>{const next={...twhHideCfg(),[k]:!!v};try{GM_setValue('twh.hide.v1',next)}catch(e){}twhHideCfg.v=next;setCfg(next);Ye()};
        return g.default.createElement(g.default.Fragment,null,
          g.default.createElement(Vn,{label:'Скрывать каналы из whitelist',checked:cfg.white,onChange:v=>set('white',v)}),
          g.default.createElement(Vn,{label:'Скрывать каналы из blacklist',checked:cfg.black,onChange:v=>set('black',v)}),
          g.default.createElement('p',{className:'hint'},'Скрываются карточки в каталоге, рекомендациях и боковой панели. Чат и страница канала не скрываются.'));
      }
      try{GM_addValueChangeListener('twh.hide.v1',(k,o,n,remote)=>{if(remote){twhHideCfg.v=null;Ye()}})}catch(e){}
      const apiIntegration=(()=>{
      // API integration. The miner is only changed by explicitly confirmed actions.
      const API_CONFIG='twh.api.config.v1', API_QUEUE='twh.api.queue.v1', API_SEED='twh.api.seed.v1';
      let apiCache={}, apiSelections={}, retentionCache={}, syncBusy=false, syncMessage='', minerNames=null, minerError='', minerSequence=0;
      let activeProfile=GM_getValue('twh.profile.active.v1',null);
      const RESTART_PENDING_KEY='twh.miner.restart-pending.v1';
      function pendingProfileId(){return activeProfile===null||activeProfile===undefined?null:String(activeProfile)}
      function restartPendingState(){
        try{
          const raw=GM_getValue(RESTART_PENDING_KEY,null),cfg=getApiConfig();
          if(!raw||typeof raw!=='object'||raw.url!==cfg.url||raw.profile!==pendingProfileId()||raw.required!==true)return {required:false,logins:[]};
          const logins=Array.isArray(raw.logins)?raw.logins.filter(x=>typeof x==='string').map(x=>x.toLowerCase()):[];
          return {required:true,logins:[...new Set(logins)]};
        }catch(e){return {required:false,logins:[]}}
      }
      function saveRestartPending(state){
        try{GM_setValue(RESTART_PENDING_KEY,{url:getApiConfig().url,profile:pendingProfileId(),required:state.required===true,logins:state.logins,at:Date.now()});}catch(e){}
        ll();h();
      }
      function markRestartRequired(logins){
        const cur=restartPendingState();
        const add=(logins||[]).map(x=>String(x).toLowerCase()).filter(x=>/^[a-z0-9_]{1,25}$/.test(x));
        saveRestartPending({required:true,logins:[...new Set([...cur.logins,...add])]});
      }
      function removeRestartPendingLogin(login){
        const cur=restartPendingState(),name=String(login||'').toLowerCase();
        if(!cur.required||!cur.logins.includes(name))return;
        saveRestartPending({required:true,logins:cur.logins.filter(x=>x!==name)});
      }
      function clearRestartPending(){
        const cur=restartPendingState();
        if(!cur.required)return;
        try{GM_deleteValue(RESTART_PENDING_KEY);}catch(e){}
        ll();h();
      }
      function notMining(login){
        const cur=restartPendingState();
        return cur.required&&cur.logins.includes(String(login||'').toLowerCase());
      }
      function getApiConfig(){ return GM_getValue(API_CONFIG,{url:'',key:''}) || {url:'',key:''}; }
      const API_LOG_LIMIT=100;
      let apiLog=[], apiLogSequence=0, lastDiagnostics=null;
      function apiHostLabel(cfg=getApiConfig()){
        if(!cfg||!cfg.url)return 'не настроен';
        try{const u=new URL(cfg.url);return u.origin+(u.pathname&&u.pathname!=='/'?u.pathname:'');}catch(e){return 'некорректный адрес'}
      }
      function recordApiRequest(entry){
        apiLog.push({id:++apiLogSequence,at:Date.now(),...entry});
        if(apiLog.length>API_LOG_LIMIT)apiLog.splice(0,apiLog.length-API_LOG_LIMIT);
        try{window.dispatchEvent(new Event('twh-api-log-changed'));}catch(e){}
      }
      function clearApiLog(){
        apiLog=[];
        try{window.dispatchEvent(new Event('twh-api-log-changed'));}catch(e){}
      }
      function apiLogStats(requests=apiLog){
        const failures=requests.filter(item=>!item.ok).length;
        const durations=requests.map(item=>item.durationMs).filter(Number.isFinite);
        return {
          total:requests.length,
          failures,
          avgMs:durations.length?Math.round(durations.reduce((sum,value)=>sum+value,0)/durations.length):0,
          maxMs:durations.length?Math.max(...durations):0,
          last:requests.length?requests[requests.length-1]:null
        };
      }
      function debugInfo(){
        const cfg=getApiConfig(),requests=apiLog.slice();
        return {
          version:TWH_VERSION,
          configured:!!(cfg.url&&cfg.key),
          host:apiHostLabel(cfg),
          activeProfile:activeProfile===null||activeProfile===undefined?null:String(activeProfile),
          syncBusy,
          sync:syncMessage||'ещё не запускалась',
          pendingOps:pendingOps().length,
          restart:restartPendingState(),
          minerError,
          minerCount:minerNames===null?null:minerNames.size,
          requests,
          stats:apiLogStats(requests),
          diagnostics:lastDiagnostics
        };
      }
      // Arbitrary HTTPS API servers are supported, but Twitch origins are forbidden so the API key is never sent to Twitch.
      function isForbiddenApiHost(url){
        const hostname=String(url.hostname||'').toLowerCase().replace(/^\[|\]$/g,'').replace(/\.$/,'');
        return hostname==='twitch.tv'||hostname.endsWith('.twitch.tv');
      }
      function apiRequest(method,path,body,source='меню'){
        const cfg=getApiConfig();
        const started=Date.now(), startedMs=performance.now();
        const requestMethod=String(method||'GET').toUpperCase(), requestPath=String(path||'');
        const requestProfile=activeProfile===null||activeProfile===undefined?null:String(activeProfile);
        const requestSource=source||'меню';
        return new Promise((resolve,reject)=>{
          let timer=null, finished=false, request;
          const finish=(ok,value,status=null)=>{
            if(finished)return;
            finished=true;
            if(timer)clearTimeout(timer);
            const numericStatus=status===null||status===undefined||!Number.isFinite(Number(status))?null:Number(status);
            recordApiRequest({
              at:started,
              method:requestMethod,
              path:requestPath,
              source:requestSource,
              profile:requestProfile,
              ok,
              status:numericStatus,
              durationMs:Math.max(0,Math.round(performance.now()-startedMs)),
              error:ok?'':String(value&&value.message?value.message:value)
            });
            ok?resolve(value):reject(value);
          };
          try {
            const url=new URL(cfg.url);
            if(!cfg.key || !/^https?:$/.test(url.protocol) || url.username || url.password || url.search || url.hash) throw Error('Укажите адрес API и ключ в настройках');
            if(isForbiddenApiHost(url)) throw Error('API-ключ нельзя отправлять на Twitch');
            if(url.protocol!=='https:' && !['localhost','127.0.0.1','[::1]'].includes(url.hostname)) throw Error('Для удалённого сервера нужен HTTPS или SSH-туннель');
            const base=url.href.replace(/\/$/,'');
            timer=setTimeout(()=>{const timeoutError=Error('Превышено время ожидания API');finish(false,timeoutError);if(request&&request.abort)request.abort()},15000);
            request=GM_xmlhttpRequest({method:requestMethod,url:base+requestPath,anonymous:true,redirect:'error',headers:{'X-API-Key':cfg.key,'Content-Type':'application/json',...(activeProfile===null?{}:{'X-Profile-Id':String(activeProfile)})},data:body===undefined?undefined:JSON.stringify(body),
              onload:r=>{ let data; try {data=JSON.parse(r.responseText);} catch {return finish(false,Error('API вернул некорректный JSON'),r.status);} if(r.status<200||r.status>=300) return finish(false,Error(`API ${r.status}: ${data&&data.error||'ошибка'}`),r.status); finish(true,data,r.status);},
              onerror:()=>finish(false,Error('Нет соединения с API')),onabort:()=>finish(false,Error('Запрос отменён'))});
          } catch(err){finish(false,err);}
        });
      }
      function sameMinerNames(a,b){
        if(a===null||b===null)return a===b;
        if(a.size!==b.size)return false;
        for(const name of a)if(!b.has(name))return false;
        return true;
      }
      function notifyMinerChanged(){try{window.dispatchEvent(new Event('twh-miner-changed'))}catch(e){}}
      async function refreshMiner(){
        const id=++minerSequence;
        try { const data=await apiRequest('GET','/v1/channels',undefined,'майнер'); if(!Array.isArray(data.channels))throw Error('Неожиданный формат каналов API'); const names=new Set(); for(const c of data.channels){if(typeof c.login!=='string')throw Error('Некорректный канал API');names.add(c.login.toLowerCase());} if(id===minerSequence){const changed=!sameMinerNames(minerNames,names);minerNames=names;minerError='';ll();h();if(changed)notifyMinerChanged();} }
        catch(e){if(id===minerSequence){const changed=minerNames!==null;minerNames=null;minerError='Не удалось получить список майнера: '+e.message;ll();h();if(changed)notifyMinerChanged();}}
        const pending=restartPendingState();
        if(id===minerSequence&&pending.required&&pending.logins.length){
          try { const online=await apiRequest('GET','/v1/online',undefined,'майнер'); const active=new Set((Array.isArray(online.channels)?online.channels:[]).map(c=>String(c.login||'').toLowerCase())); const left=pending.logins.filter(x=>!active.has(x)); if(left.length!==pending.logins.length){ if(left.length)saveRestartPending({required:true,logins:left}); else clearRestartPending(); } } catch(e){}
        }
      }
      const OP_PREFIX='twh.api.op.v2.';
      function pendingOps(){
        return GM_listValues().filter(k=>k.startsWith(OP_PREFIX)).map(k=>({key:k,...GM_getValue(k,{})})).filter(x=>typeof x.id==='string'&&typeof x.login==='string').sort((a,b)=>(a.created||0)-(b.created||0)||a.id.localeCompare(b.id));
      }
      function migrateOldQueue(){
        const old=GM_getValue(API_QUEUE,{})||{};
        for(const [login,list] of Object.entries(old)){
          if(!/^[a-z0-9_]{1,25}$/.test(login)||!['white','black',null].includes(list)) continue;
          const id='legacy-'+login+'-'+(list||'none');
          GM_setValue(OP_PREFIX+id,{id,login,list,created:0});
        }
        if(Object.keys(old).length) GM_setValue(API_QUEUE,{});
      }
      function enqueueList(login,list){
        const id=crypto.randomUUID();
        GM_setValue(OP_PREFIX+id,{id,login,list,profile:activeProfile,created:Date.now()});
        syncLists().catch(()=>{});
      }
      async function syncLists(){
        if(syncBusy){while(syncBusy)await new Promise(r=>setTimeout(r,30));return;} if(!getApiConfig().url || !getApiConfig().key){syncMessage='Настройте API для синхронизации списков.'; h(); return;}
        syncBusy=true;let succeeded=false;
        try {
          migrateOldQueue();
          const cfg=getApiConfig();
          const status=await apiRequest('GET','/v1/profiles/status',undefined,'фон');
          if(status.active!==null && GM_getValue(API_SEED,'')!==cfg.url && (r.size||d.size)) throw Error('Локальные списки ещё не синхронизированы с этим сервером. Автоматический перенос в профиль остановлен');
          if(GM_getValue(API_SEED,'')!==cfg.url){
            const black=[...d], white=[...r].filter(x=>!d.has(x));
            const all=[...white.map(x=>[x,'white']),...black.map(x=>[x,'black'])];
            for(let i=0;i<all.length;i+=200){let chunk=all.slice(i,i+200);await apiRequest('POST','/v1/lists/import',{white:chunk.filter(x=>x[1]==='white').map(x=>x[0]),black:chunk.filter(x=>x[1]==='black').map(x=>x[0])},'фон');}
            GM_setValue(API_SEED,cfg.url);
          }
          if(status.active!==null){ if(activeProfile!==status.active){apiCache={};apiSelections={};retentionCache={};window.dispatchEvent(new Event('twh-profile-changed'));} activeProfile=status.active; GM_setValue('twh.profile.active.v1',activeProfile); }
          for(const op of pendingOps()){
            if(status.active!==null && op.profile!==activeProfile) continue;
            await apiRequest('PUT','/v1/lists/'+encodeURIComponent(op.login),{list:op.list,operation_id:op.id},'фон');
            GM_deleteValue(op.key);
          }
          // Transfer the old local dates once, before profile switching is allowed.
          if(GM_getValue('twh.profile.dates-migrated.v1','')!==cfg.url){
            const current=await apiRequest('GET','/v1/lists',undefined,'фон'),dates={};
            for(const name of current.white||[]){const local=GM_getValue(whiteOrderPrefix+name,null);if(local&&Number.isSafeInteger(local.time))dates[name]=local.time;}
            if(status.date_migration_open===false && GM_listValues().some(k=>k.startsWith(whiteOrderPrefix))){
              const key='twh.profile.legacy-dates-backup.v1';const existing=GM_getValue(key,{})||{},all={};for(const k of GM_listValues())if(k.startsWith(whiteOrderPrefix)){const v=GM_getValue(k,null);if(v&&Number.isSafeInteger(v.time))all[k.slice(whiteOrderPrefix.length)]=v.time;}GM_setValue(key,{...existing,...all});
            }else if(Object.keys(dates).length)await apiRequest('POST','/v1/lists/white-dates',{dates},'фон');
            GM_setValue('twh.profile.dates-migrated.v1',cfg.url);
          }
          if(status.active===null){const initial=await apiRequest('GET','/v1/profiles',undefined,'фон');activeProfile=initial.active;GM_setValue('twh.profile.active.v1',activeProfile);}
          const data=await apiRequest('GET','/v1/lists',undefined,'фон');
          if(data.active!==activeProfile) throw Error('Профиль изменился. Повторите синхронизацию');
          if(!Array.isArray(data.white)||!Array.isArray(data.black)) throw Error('Неожиданный формат списков API');
          GM_setValue('twh.white.server-order.v1',data.white);
          if(data.white_meta&&typeof data.white_meta==='object')for(const name of data.white){const meta=data.white_meta[name],stamp=meta&&Date.parse(meta.added_at);if(Number.isFinite(stamp))GM_setValue(whiteOrderPrefix+name,{time:stamp,sequence:meta.seq||0});}
          const allPending=pendingOps(),pending=allPending.filter(op=>op.profile===activeProfile),white=new Set(data.white),black=new Set(data.black);
          for(const op of pending) {white.delete(op.login);black.delete(op.login);if(op.list==='white')white.add(op.login);if(op.list==='black')black.add(op.login);}
          let changed=false;
          for(const name of new Set([...r,...d,...white,...black])){
            if(r.has(name)!==white.has(name)){GM_setValue(t+name,white.has(name));if(!white.has(name))forgetWhiteOrder(name);changed=true;}
            if(d.has(name)!==black.has(name)){GM_setValue(e+name,black.has(name));changed=true;}
          }
          if(changed){y();p();Ye();ll();} succeeded=true;
          syncMessage=allPending.length?'Не удалось синхронизировать изменения других профилей. Выберите нужный профиль или удалите ожидающие изменения.':'Списки синхронизированы';
        } catch(err){ syncMessage='Не удалось синхронизировать списки: '+err.message+'. Изменения сохранены локально и будут отправлены повторно.'; }
        finally{syncBusy=false; h();if(succeeded && pendingOps().some(op=>op.profile===activeProfile)) setTimeout(()=>syncLists().catch(()=>{}),0);}
      }
      setInterval(()=>{syncLists().catch(()=>{});},20000);
      setInterval(()=>{if(S?.host.isConnected && document.visibilityState==='visible')refreshMiner();},60000);
      document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible' && S?.host.isConnected)refreshMiner();});
      setTimeout(()=>{syncLists().catch(()=>{});},1000);
      const el=g.default.createElement;
      const btn=(label,action,disabled=false,icon)=>el('button',{className:'secondary',onClick:action,disabled},icon?twhIL(icon,label):label);
      const listBtn=(label,active,action)=>{const isPinned=qo()===label.toLowerCase();return el('button',{className:'api-entry',type:'button','aria-pressed':!!active,'data-pinned':isPinned||undefined,onClick:action},el('span',null,label,apiIntegration.notMining(label)&&el('span',{className:'not-mining',role:'img',title:'Канал не майнится','aria-label':'Не майнится'})),active&&el('span',{'aria-hidden':true},twhIT('check','✓')));};
      const toggle=(label,checked,onChange,disabled=false,icon)=>el('label',{title:icon?label:undefined,style:{display:'flex',alignItems:'center',gap:'8px',margin:'8px 0'}},el('input',{type:'checkbox','aria-label':icon?label:undefined,checked:!!checked,disabled,onChange:e=>onChange(e.target.checked),style:{height:'auto'}}),icon?twhIT(icon,label):label);
      const iconToggle=(label,checked,onChange,iconName,iconNameOff,disabled=false)=>el('button',{type:'button',className:'api-icon-toggle','aria-label':label,'aria-pressed':!!checked,title:label,disabled,onClick:()=>onChange(!checked)},twhIcon(checked?(iconNameOff||iconName):iconName));
      function MinerAction({login}) {
        const [armed,setArmed]=(0,g.useState)(null), [busy,setBusy]=(0,g.useState)(false), [error,setError]=(0,g.useState)('');
        const timer=(0,g.useRef)(null), deadline=(0,g.useRef)(0), mounted=(0,g.useRef)(true);
        (0,g.useEffect)(()=>()=>{mounted.current=false;clearTimeout(timer.current)},[]);
        const status=minerNames===null?null:minerNames.has(login.toLowerCase());
        async function act() {
          if(status===null||busy)return;
          if(armed===null){setError('');deadline.current=Date.now()+4000;setArmed(status);clearTimeout(timer.current);timer.current=setTimeout(()=>setArmed(null),4000);return;}
          if(Date.now()>=deadline.current){clearTimeout(timer.current);setArmed(null);return;}
          clearTimeout(timer.current);setArmed(null);setBusy(true);setError('');
          try {
            await refreshMiner();
            if(minerNames===null)throw Error(minerError||'Нет данных майнера');
            if(minerNames.has(login.toLowerCase())!==armed)throw Error('Канал уже изменился. Проверьте состояние и повторите.');
            let result;
            if(armed) result=await apiRequest('DELETE','/v1/channels/'+encodeURIComponent(login),undefined,'меню');
            else result=await apiRequest('POST','/v1/channels',{login,make_predictions:false,follow_raid:true,claim_drops:true,watch_streak:true},'меню');
            if(result&&result.restart_required){ if(armed)removeRestartPendingLogin(login); else markRestartRequired([login]); }
            delete apiCache.channels; delete apiCache.miner; delete apiCache.alerts;
            await refreshMiner();
            // The backend updates the canonical list with the miner change.
            await syncLists();
          } catch(e){if(mounted.current)setError(e.message);await refreshMiner();}
          finally{if(mounted.current)setBusy(false);}
        }
        const pending=armed!==null;
        return el('span',{className:'quick-wrap'},el('button',{type:'button',className:'quick-miner '+(pending?'confirm':status===true?'remove':'add'),disabled:busy||status===null,onClick:act,title:pending?'Нажмите ещё раз для подтверждения':status===true?'Убрать из майнера':'Добавить в майнер','aria-label':(pending?'Точно? ':status===true?'Убрать из майнера ':'Добавить в майнер ')+login},pending?'Точно?':twhIT(status===true?'minus':'plus',status===true?'Убрать':'Добавить')),error&&el('span',{className:'quick-error',role:'alert'},error));
      }
      function ProfilesPanel(){
        const [data,setData]=(0,g.useState)(null), [name,setName]=(0,g.useState)(''), [error,setError]=(0,g.useState)(''), [note,setNote]=(0,g.useState)(''), [busy,setBusy]=(0,g.useState)(false);
        async function load(){try{await syncLists();const status=await apiRequest('GET','/v1/profiles/status',undefined,'профили');if(status.active===null&&syncMessage.startsWith('Не удалось'))throw Error(syncMessage);setData(await apiRequest('GET','/v1/profiles',undefined,'профили'));if(syncMessage.startsWith('Не удалось'))setError(syncMessage);else setError('')}catch(e){setError(e.message)}}
        (0,g.useEffect)(()=>{load()},[]);
        async function act(method,path,body){
          setBusy(true);setError('');setNote('');
          try{const result=await apiRequest(method,path,body,'профили'); if(result.active!==undefined){activeProfile=result.active;GM_setValue('twh.profile.active.v1',activeProfile);apiCache={};apiSelections={};retentionCache={};window.dispatchEvent(new Event('twh-profile-changed'));await syncLists();await refreshMiner();if(result.restart_required)markRestartRequired(minerNames?[...minerNames]:[]);else clearRestartPending();setNote(result.restart_required?'Профиль включён. Перезапустите майнер вручную.':'Профиль уже активен.');} else setNote('Сохранено.');await load();return true;}catch(e){setError(e.message);return false}finally{setBusy(false)}
        }
        async function create(e){e.preventDefault();const n=name.trim();if(!n){setError('Введите название профиля.');return;}if(await act('POST','/v1/profiles',{name:n}))setName('');}
        const activate=async p=>{if(p.id===data.active)return;await syncLists();if(pendingOps().some(op=>op.profile===activeProfile)){setError('Сначала синхронизируйте ожидающие изменения текущего профиля.');return;}await act('POST','/v1/profiles/'+p.id+'/activate',{});};
        const rename=p=>{const n=window.prompt('Новое название профиля:',p.name);if(n!==null&&n.trim()&&n.trim()!==p.name)act('PATCH','/v1/profiles/'+p.id,{name:n.trim()});};
        const remove=p=>{if(window.confirm('Удалить профиль «'+p.name+'»?'))act('DELETE','/v1/profiles/'+p.id);};
        const discard=()=>{if(!window.confirm('Удалить все несинхронизированные изменения списков на этом устройстве? Это действие нельзя отменить.'))return;for(const op of pendingOps())GM_deleteValue(op.key);syncLists().then(load);};
        return el('div',{className:'api-tab profile-panel'},el('div',{className:'api-alert-card profile-card'},el('div',{className:'api-alert-head'},el('h3',null,'Профили'),el('p',null,'Списки и настройки каналов')),el('div',{className:'profile-body'},el('form',{className:'profile-create',onSubmit:create},el('label',{htmlFor:'profile-name'},'Название'),el('div',null,el('input',{id:'profile-name',value:name,maxLength:80,placeholder:'Название профиля',onChange:e=>setName(e.target.value)}),el('button',{type:'submit',className:'primary',disabled:busy},'Создать'))),el('p',{className:'hint'},'Новый профиль пустой. Майнер перезапускается вручную.'),Object.keys(GM_getValue('twh.profile.legacy-dates-backup.v1',{})||{}).length>0&&el('div',{className:'notice error'},'Старые даты добавления сохранены только в резервной копии браузера: профиль уже переключали до синхронизации. Обратитесь за восстановлением.'),error&&el('div',{className:'notice error',role:'alert'},error),note&&el('div',{className:'notice',role:'status'},note),pendingOps().length>0&&el('div',{className:'notice'},'Ожидают изменения списков: '+pendingOps().length,' ',el('button',{type:'button',className:'secondary',onClick:discard},'Удалить ожидающие')),!data&&!error&&el('p',{className:'hint'},'Загрузка…'),data&&el('div',{className:'profile-list'},...data.profiles.map(p=>el('div',{className:'profile-row',key:p.id},el('button',{type:'button',className:'profile-select'+(p.id===data.active?' active':''),disabled:busy||p.id===data.active,onClick:()=>activate(p)},el('span',null,p.name),p.id===data.active&&el('span',{className:'profile-active'},'Активен')),el('div',{className:'profile-actions'},el('button',{type:'button',className:'secondary',disabled:busy,onClick:()=>rename(p),'aria-label':'Переименовать '+p.name},'Переименовать'),el('button',{type:'button',className:'secondary',disabled:busy||p.id===data.active,onClick:()=>remove(p),'aria-label':'Удалить '+p.name},'Удалить'))))))));
      }
      function ApiPanel({tab}){
        const [cache,setCache]=(0,g.useState)(()=>apiCache[tab]||null);
        const [error,setError]=(0,g.useState)(''); const [pollError,setPollError]=(0,g.useState)(''); const [notice,setNotice]=(0,g.useState)(''); const [busy,setBusy]=(0,g.useState)(false);
        const [selected,setSelectedState]=(0,g.useState)(()=>apiSelections[tab]||''); const setSelected=value=>{apiSelections[tab]=value;setSelectedState(value)}; const [query,setQuery]=(0,g.useState)('');
        const [cfg,setCfg]=(0,g.useState)(getApiConfig); const filterKey='twh.filters.'+tab+'.v1'; const readFilters=()=>{try{const v=GM_getValue(filterKey,null);return v&&typeof v==='object'?v:{}}catch(e){return {}}}; const saveFilter=(name,value)=>{try{GM_setValue(filterKey,{...readFilters(),[name]:!!value})}catch(e){}}; const [onlyOnline,setOnlyOnlineState]=(0,g.useState)(()=>readFilters().onlyOnline===true); const [onlyEnabled,setOnlyEnabledState]=(0,g.useState)(()=>readFilters().onlyEnabled===true); const [hideDefaults,setHideDefaultsState]=(0,g.useState)(()=>readFilters().hideDefaults===true); const setOnlyOnline=v=>{setOnlyOnlineState(!!v);saveFilter('onlyOnline',v)}, setOnlyEnabled=v=>{setOnlyEnabledState(!!v);saveFilter('onlyEnabled',v)}, setHideDefaults=v=>{setHideDefaultsState(!!v);saveFilter('hideDefaults',v)};
        const [edit,setEdit]=(0,g.useState)(()=>{const c=tab==='miner'&&apiCache.miner?.config.channels.find(x=>x.login===selected);return c?{original:c.login,login:c.login,...c.settings}:null}); const [channelOptions,setChannelOptions]=(0,g.useState)(null);
        const optionVersions=(0,g.useRef)({});
        const [interval,setIntervalText]=(0,g.useState)(''); const [globalMode,setGlobalMode]=(0,g.useState)('no');
        const [logs,setLogs]=(0,g.useState)(''); const [lines,setLines]=(0,g.useState)('100'); const [logSource,setLogSource]=(0,g.useState)('file');
        const [,setApiLogTick]=(0,g.useState)(0); const [logFilter,setLogFilter]=(0,g.useState)('all');
        const seq=(0,g.useRef)(0), mounted=(0,g.useRef)(true), selectedRef=(0,g.useRef)(''); selectedRef.current=selected;
        (0,g.useEffect)(()=>()=>{mounted.current=false;seq.current++},[]);
        const safe=fn=>{if(mounted.current)fn();};
        async function load(){
          const id=++seq.current; safe(()=>setBusy(true)); safe(()=>setError(''));
          try{
            let result;
            if(tab==='miner') result={config:await apiRequest('GET','/v1/channels',undefined,'меню')};
            else if(tab==='general') result={settings:await apiRequest('GET','/v1/settings',undefined,'меню')};
            else if(tab==='diagnostics') result={diagnostics:await apiRequest('GET','/v1/diagnostics',undefined,'меню')};
            else {
              const chosen=selected; const [snap,config,online,options]=await Promise.all([apiRequest('GET','/v1/snapshots',undefined,'меню'),apiRequest('GET','/v1/channels',undefined,'меню'),apiRequest('GET','/v1/online',undefined,'меню'),tab==='alerts'&&chosen?apiRequest('GET','/v1/channels/'+encodeURIComponent(chosen)+'/notifications',undefined,'меню').catch(()=>null):Promise.resolve(null)]);
              result={snap,config,online}; if(options&&id===seq.current&&selectedRef.current===chosen) safe(()=>setChannelOptions({...options,__login:chosen}));
            }
            if(id!==seq.current)return;
            if(tab==='diagnostics')lastDiagnostics=result.diagnostics;
            apiCache[tab]=result; safe(()=>setCache(result));
            if(tab==='general'){safe(()=>setIntervalText(String(result.settings.interval))); safe(()=>setGlobalMode(result.settings.retention_global));}
          } catch(e){if(id===seq.current)safe(()=>setError(e.message));}
          finally {if(id===seq.current)safe(()=>setBusy(false));}
        }
        (0,g.useEffect)(()=>{if(tab!=='api-config')load();},[tab]);
        const [minerTick,setMinerTick]=(0,g.useState)(0);
        (0,g.useEffect)(()=>{const f=()=>setMinerTick(x=>x+1);window.addEventListener('twh-miner-changed',f);return()=>window.removeEventListener('twh-miner-changed',f)},[]);
        (0,g.useEffect)(()=>{if(tab!=='api-config'&&minerTick)load()},[minerTick]);
        (0,g.useEffect)(()=>{const f=()=>{setSelected('');setChannelOptions(null);load()};window.addEventListener('twh-profile-changed',f);return()=>window.removeEventListener('twh-profile-changed',f)},[tab]);
        (0,g.useEffect)(()=>{
          if(tab!=='alerts')return;
          let alive=true, pending=false;
          const poll=async()=>{
            if(!alive||pending||document.visibilityState!=='visible')return;
            pending=true;const id=seq.current;
            try{const snap=await apiRequest('GET','/v1/snapshots',undefined,'фон');if(!Array.isArray(snap.channels))throw Error('Некорректный ответ о каналах');
              if(alive&&id===seq.current){setPollError('');setCache(prev=>{if(!prev)return prev;const result={...prev,snap};apiCache[tab]=result;return result})}
            }catch(e){if(alive&&id===seq.current)setPollError('Не удалось обновить данные: '+e.message)}finally{pending=false}
          };
          const timer=setInterval(poll,15000);const visible=()=>{if(document.visibilityState==='visible')poll()};document.addEventListener('visibilitychange',visible);
          return()=>{alive=false;clearInterval(timer);document.removeEventListener('visibilitychange',visible)};
        },[tab]);
        (0,g.useEffect)(()=>{if(tab!=='general')return;const reload=()=>load();window.addEventListener('twh-api-config-updated',reload);return()=>window.removeEventListener('twh-api-config-updated',reload)},[tab]);
        (0,g.useEffect)(()=>{if(tab!=='diagnostics')return;const changed=()=>setApiLogTick(value=>value+1);window.addEventListener('twh-api-log-changed',changed);return()=>window.removeEventListener('twh-api-log-changed',changed)},[tab]);
        (0,g.useEffect)(()=>{
          if(tab!=='alerts'||!selected){setChannelOptions(null);return;}
          let alive=true;const version=optionVersions.current[selected]||0;setChannelOptions(null);
          apiRequest('GET','/v1/channels/'+encodeURIComponent(selected)+'/notifications',undefined,'меню').then(x=>{if(alive&&version===(optionVersions.current[selected]||0)){setChannelOptions({...x,__login:selected});}}).catch(e=>{if(alive&&!/^API 404\b/.test(e.message||''))setError(e.message)});
          return ()=>{alive=false};
        },[tab,selected]);
        async function mutate(method,path,body,confirmText){
          if(confirmText&&!window.confirm(confirmText)) return false;
          seq.current++;setBusy(true);setError('');setNotice('');
          try{const result=await apiRequest(method,path,body,'меню'); if(path==='/v1/miner/restart')clearRestartPending(); else if(result&&result.restart_required){ if(method==='DELETE'&&path.startsWith('/v1/channels/'))removeRestartPendingLogin(decodeURIComponent(path.slice('/v1/channels/'.length))); else if((method==='POST'||method==='PATCH')&&/^\/v1\/channels(\/|$)/.test(path)&&body&&body.login){ if(method==='PATCH'){const old=decodeURIComponent(path.slice('/v1/channels/'.length)); if(old!==body.login)removeRestartPendingLogin(old);} markRestartRequired([body.login]); } else markRestartRequired([]); } if(tab==='miner'){await refreshMiner();await syncLists();} await load();safe(()=>setNotice(tab==='miner'?(path==='/v1/miner/restart'?'Майнер перезапущен.':'Сохранено. Для применения перезапустите майнер.'):result.restart_required?'Сохранено. Для применения перезапустите майнер.':result.status==='requested'?'Чтение лога запрошено.':''));return true;} catch(e){safe(()=>setError(e.message));safe(()=>setBusy(false));return false;}
        }
        function saveConfig(){
          try{const u=new URL(cfg.url);if(!/^https?:$/.test(u.protocol)||u.username||u.password||u.search||u.hash||!cfg.key)throw Error('Введите корректный адрес и ключ');
            if(isForbiddenApiHost(u))throw Error('API-ключ нельзя отправлять на Twitch');
            if(u.protocol!=='https:'&&!['localhost','127.0.0.1','[::1]'].includes(u.hostname))throw Error('Нужен HTTPS или SSH-туннель на localhost');
            const newUrl=u.href.replace(/\/$/,'');const previous=getApiConfig().url;if(previous&&previous!==newUrl&&(pendingOps().length||Object.keys(GM_getValue(API_QUEUE,{})||{}).length))throw Error('Есть несинхронизированные изменения списков. Сначала восстановите соединение с прежним сервером.');
            GM_setValue(API_CONFIG,{url:newUrl,key:cfg.key});if(previous!==newUrl){activeProfile=null;GM_setValue('twh.profile.active.v1',null)}apiCache={};retentionCache={};lastDiagnostics=null;minerNames=null;minerError='';minerSequence++;ll();if(S?.host.isConnected)refreshMiner();window.dispatchEvent(new Event('twh-api-config-updated'));setError('Сохранено. Откройте нужную вкладку.'); syncLists().catch(()=>{});
          }catch(e){setError(e.message)}
        }
        if(tab==='api-config')return el('div',null,el('p',{className:'hint'},'Удалённый сервер — только HTTPS. Для SSH-туннеля используйте http://127.0.0.1:8765.'),el('label',null,'Адрес API',el('input',{value:cfg.url,placeholder:'http://127.0.0.1:8765',onChange:e=>setCfg({...cfg,url:e.target.value})})),el('label',null,'API-ключ',el('input',{type:'password',value:cfg.key,autoComplete:'off',onChange:e=>setCfg({...cfg,key:e.target.value})})),btn('Сохранить',saveConfig,false,'save'),el('p',{className:'hint'},'Ключ хранится в Tampermonkey; не передавайте его другим.'),error&&el('div',{className:'notice',role:'status'},error));
        const top=null;
        const msg=el(g.default.Fragment,null,error&&el('div',{className:'notice error',role:'alert'},error,' ',btn('Повторить',load,busy,'refresh')),pollError&&el('div',{className:'notice error',role:'alert'},pollError),notice&&el('div',{className:'notice',role:'status'},notice));
        const optionReady=tab==='alerts'&&!!selected&&channelOptions?.__login===selected;
        if(tab==='diagnostics'){
          const info=debugInfo(), diag=cache&&cache.diagnostics?cache.diagnostics:null;
          const stats=info.stats, last=stats.last;
          const lastLabel=last?`${last.method} ${last.path} → ${last.ok?String(last.status??'OK'):(last.status&&(last.status<200||last.status>=300)?'HTTP '+last.status:'ошибка')} · ${last.durationMs} мс`:'—';
          const syncLabel=info.syncBusy?'выполняется':info.sync;
          const minerLabel=info.minerError||(info.minerCount===null?'нет данных':'каналов: '+info.minerCount);
          const restartLabel=info.restart.required?(info.restart.logins.length?'нужен: '+info.restart.logins.join(', '):'нужен'):'не требуется';
          const profileLabel=info.activeProfile===null?'не выбран':info.activeProfile;
          const card=item=>{const [label,value,wide]=item;return el('div',{className:wide?'debug-wide':undefined,key:label},el('span',null,label),el('b',null,value));};
          const allRequests=info.requests.slice().reverse();
          const shownRequests=logFilter==='all'?allRequests:allRequests.filter(item=>item.source===logFilter);
          const requestStatus=item=>item.ok?String(item.status??'OK'):(item.status&&(item.status<200||item.status>=300)?'HTTP '+item.status:'ошибка');
          const requestTime=item=>{try{return new Date(item.at).toLocaleTimeString('ru-RU',{hour12:false})}catch(e){return new Date(item.at).toISOString().slice(11,19)}};
          const copy=(text,message)=>{try{GM_setClipboard(text,'text');setNotice(message)}catch(e){setError('Не удалось скопировать данные в буфер обмена')}};
          const showLog=async()=>{let n=Number(lines);if(!Number.isInteger(n)||n<1||n>2000){setError('Введите число строк от 1 до 2000');return;}try{const x=await apiRequest('GET','/v1/miner/logs?source='+logSource+'&lines='+n,undefined,'меню');setLogs(x.logs||'Лог пуст');}catch(e){setError(e.message)}};
          const summaryCards=[
            ['API',info.configured?'настроен':'не настроен'],
            ['Адрес API',info.host],
            ['Профиль',profileLabel],
            ['Синхронизация',syncLabel],
            ['Ожидают синхронизации',String(info.pendingOps)],
            ['Майнер',minerLabel],
            ['Запросов / ошибок',`${stats.total} / ${stats.failures}`],
            ['Среднее / максимум, мс',`${stats.avgMs} / ${stats.maxMs}`],
            ['Перезапуск майнера',restartLabel,true],
            ['Последний запрос',lastLabel,true]
          ];
          const diagCards=diag?[
            ['Статус источника',diag.source_status??'—'],
            ['Последняя проверка',diag.last_check||'—'],
            ['Последние данные',diag.last_data||'—'],
            ['Догон лога',typeof diag.caught_up==='boolean'?(diag.caught_up?'да':'нет'):'—'],
            ['Ошибок парсинга',String(diag.parse_errors??'—')],
            ['Номер сканирования',String(diag.scan_seq??'—')],
            ['Очередь уведомлений',String(diag.outbox_count??'—')],
            ['Хранение логов, дней',String(diag.log_retention_days??'—')],
            ['Удаление архивов',diag.delete_result||'—',true]
          ]:[];
          const requestItems=shownRequests.map(item=>el('div',{className:'debug-request',key:item.id,role:'listitem'},
            el('div',{className:'debug-request-head'},
              el('span',{className:'debug-method'},item.method),
              el('code',{className:'debug-path'},item.path),
              el('span',{className:'debug-status '+(item.ok?'ok':'error')},requestStatus(item))),
            el('div',{className:'debug-request-meta'},
              el('span',null,requestTime(item)),
              el('span',{className:'debug-source'},item.source),
              el('span',null,item.durationMs+' мс'),
              item.profile&&el('span',null,'профиль '+item.profile)),
            item.error&&el('div',{className:'debug-request-error'},item.error)));
          return el('section',{className:'api-section'},top,msg,
            el('h3',null,'API и синхронизация'),
            el('p',{className:'hint'},'Текущее состояние подключения и локальной очереди. API-ключ не показывается и не записывается в журнал.'),
            el('div',{className:'debug-grid'},...summaryCards.map(card)),
            el('h3',null,'Журнал запросов API'),
            el('p',{className:'hint'},'Только запросы этого userscript: метод, путь, статус, длительность, профиль и источник. Заголовки, тело и ключ не сохраняются; хранится до 100 записей, журнал сбрасывается при перезагрузке.'),
            el('div',{className:'debug-toolbar'},
              el('label',null,'Источник',
                el('select',{'aria-label':'Источник запросов',value:logFilter,onChange:e=>setLogFilter(e.target.value)},
                  el('option',{value:'all'},'Все'),
                  el('option',{value:'меню'},'Меню'),
                  el('option',{value:'профили'},'Профили'),
                  el('option',{value:'майнер'},'Майнер'),
                  el('option',{value:'фон'},'Фон'))),
              el('span',{className:'hint'},`Показано ${shownRequests.length} из ${allRequests.length}`)),
            shownRequests.length?el('div',{className:'debug-requests',role:'list','aria-label':'Журнал запросов API'},...requestItems):el('p',{className:'hint'},allRequests.length?'Нет запросов для выбранного источника.':'Запросов ещё не было.'),
            el('div',{className:'actions'},
              btn('Копировать запросы',()=>copy(JSON.stringify(shownRequests.map(item=>({time:new Date(item.at).toISOString(),source:item.source,method:item.method,path:item.path,status:item.status,ok:item.ok,duration_ms:item.durationMs,profile:item.profile,error:item.error||undefined})),null,2),'Журнал запросов скопирован.'),!shownRequests.length,'copy'),
              btn('Очистить запросы',()=>{clearApiLog();setNotice('Журнал запросов очищен.');},!allRequests.length,'trash')),
            el('h3',null,'Состояние бота'),
            el('p',{className:'hint'},'Состояние источника и сбора данных; API-ключ не включается.'),
            !cache&&busy&&el('p',{className:'hint'},'Загрузка диагностики…'),
            !cache&&!busy&&!error&&el('p',{className:'hint'},'Диагностика недоступна. Проверьте настройки API.'),
            diag&&el(g.default.Fragment,null,
              el('div',{className:'debug-grid'},...diagCards.map(card)),
              el('details',{className:'debug-details'},el('summary',null,'Сырой JSON диагностики'),el('pre',{className:'debug-output'},JSON.stringify(diag,null,2)))),
            el('div',{className:'actions'},
              btn('Обновить диагностику',load,busy,'refresh'),
              btn('Прочитать лог сейчас',()=>mutate('POST','/v1/refresh'),busy,'refresh'),
              btn('Копировать диагностику',()=>{if(diag)copy(JSON.stringify(diag,null,2),'Диагностика скопирована.')},!diag,'copy')),
            el('h3',null,'Логи майнера'),
            el('p',{className:'hint'},'Логи могут содержать секреты. Не пересылайте их без проверки.'),
            el('div',{className:'grid'},
              el('label',null,'Источник',el('select',{value:logSource,onChange:e=>setLogSource(e.target.value)},el('option',{value:'file'},'Файл лога'),el('option',{value:'docker'},'Docker stdout/stderr'))),
              el('label',null,'Последних строк',el('input',{type:'number',min:1,max:2000,value:lines,onChange:e=>setLines(e.target.value)}))),
            btn('Показать лог',showLog,false,'file'),
            logs&&el('pre',{className:'debug-output'},logs));
        }
        if(!cache)return el('div',{className:(tab==='channels'||tab==='alerts'||tab==='miner')?'api-tab':undefined},top,msg,tab==='channels'&&el('input',{placeholder:'Поиск канала',value:query,onChange:e=>setQuery(e.target.value)}),!error&&!busy&&el('p',null,'Нет данных. Настройте API.'));
        if(tab==='general'){
          const globalSelect=(label,key)=>el('label',null,label,el('select',{value:cache.settings[key]||'no',disabled:busy,onChange:e=>mutate('PATCH','/v1/settings',{[key]:e.target.value})},el('option',{value:'no'},'Выкл.'),el('option',{value:'yes'},'Вкл.')));
          return el('div',null,top,msg,
            el('label',null,'Частота чтения лога, секунд',el('input',{type:'number',min:1,max:999999999,value:interval,onChange:e=>setIntervalText(e.target.value),onKeyDown:e=>{if(e.key==='Enter')e.currentTarget.blur()},onBlur:()=>{let n=Number(interval);if(!Number.isInteger(n)||n<1||n>999999999){setError('Введите целое число секунд от 1 до 999999999');return;}if(n!==cache.settings.interval)mutate('PATCH','/v1/settings',{interval:n});}})),
            globalSelect('Сохранять уведомления после отправки','retention_global'),
            globalSelect('Суммировать нехватку для всех выбранных наград','aggregate_shortage_global'),
            globalSelect('Повторное уведомление','online_only_global'),
            globalSelect('Уведомлять о доступности наград','reward_availability_global'),
            globalSelect('Уведомлять об изменении цены наград','reward_price_global'),
            globalSelect('Скрыть стандартные награды в боте','hide_default_rewards'),
            el('p',{className:'hint'},'Это общие значения. В настройках каждого канала можно выбрать общее значение или своё. При неизвестном статусе онлайна уведомление ожидает подтверждения.'));
        }
        if(tab==='miner'){
          const cur=qo();
          const items=cache.config.channels.filter(x=>x.login.includes(query.toLowerCase())).sort((a,b)=>(+(cur===b.login.toLowerCase())-+(cur===a.login.toLowerCase()))||a.login.localeCompare(b.login));
          const fields=['make_predictions','follow_raid','claim_drops','watch_streak']; const fieldNames={make_predictions:'Участвовать в предсказаниях',follow_raid:'Следовать за рейдами',claim_drops:'Получать Drops',watch_streak:'Серия просмотров'};
          return el('div',{className:'api-tab'},top,msg,
            el('div',{className:'api-panel-layout'},
              el('section',{className:'api-panel-card','aria-label':'Каналы майнера'},
                el('div',{className:'api-panel-head'},el('div',{className:'api-panel-head-main'},el('h3',null,'Каналы'),el('p',null,'Выберите канал · '+items.length))),
                el('div',{className:'api-panel-search'},el('input',{placeholder:'Поиск',value:query,onChange:e=>setQuery(e.target.value)})),
                el('div',{className:'api-list'},...items.map(c=>listBtn(c.login,selected===c.login,()=>{setSelected(c.login);setEdit({original:c.login,login:c.login,...c.settings});})))),
              el('section',{className:'api-panel-card','aria-label':'Настройки майнера'},
                el('div',{className:'api-panel-head'},el('div',{className:'api-panel-head-main'},el('h3',null,'Майнер'),el('p',null,selected?'Канал: '+selected:'Добавьте или выберите канал'))),
                el('div',{className:'api-panel-body'},
                  btn('Добавить канал',()=>{setSelected('');setEdit({original:null,login:'',make_predictions:false,follow_raid:true,claim_drops:true,watch_streak:true})},busy,'plus'),
                  edit&&el('div',null,el('label',null,'Ник канала',el('input',{value:edit.login,onChange:e=>setEdit({...edit,login:e.target.value})})),...fields.map(k=>el('label',{key:k},fieldNames[k],el('select',{value:edit[k]===null?'unknown':String(edit[k]),onChange:e=>setEdit({...edit,[k]:e.target.value==='unknown'?null:e.target.value==='true'})},el('option',{value:'unknown'},'Неизвестно'),el('option',{value:'true'},'Да'),el('option',{value:'false'},'Нет')))),
                  btn('Сохранить',async()=>{const login=edit.login.trim().toLowerCase();if(!/^[a-z0-9_]{1,25}$/.test(login)){setError('Некорректный ник');return;}const payload={login};fields.forEach(k=>{if(edit[k]!==null)payload[k]=edit[k]});if(await mutate(edit.original?'PATCH':'POST',edit.original?'/v1/channels/'+encodeURIComponent(edit.original):'/v1/channels',payload)){setSelected('');setEdit(null)}},busy,'save'),
                  edit.original&&btn('Удалить',async()=>{if(await mutate('DELETE','/v1/channels/'+encodeURIComponent(edit.original),undefined,`Удалить ${edit.original} из конфигурации майнера?`)){setSelected('');setEdit(null)}},busy,'trash'),
                  btn('Перезапустить майнер',()=>mutate('POST','/v1/miner/restart',undefined,'Перезапустить контейнер майнера?'),busy,'refresh'))))));
        }
        const byLogin=new Map(cache.snap.channels.map(c=>[c.login.toLowerCase(),c]));
        const states=new Map(cache.online.channels.map(x=>[x.login.toLowerCase(),x.state]));
        const remaining=snapshot=>snapshot && Number.isFinite(snapshot.shortage) ? snapshot.shortage : null;
        const cur=qo();
        const items=cache.config.channels.map(c=>{const snap=byLogin.get(c.login.toLowerCase());return {login:c.login,snapshot:snap,state:states.get(c.login.toLowerCase())||'unknown',remaining:tab==='alerts'?remaining(snap):null,isPinned:cur===c.login.toLowerCase(),notMining:apiIntegration.notMining(c.login)}}).filter(c=>c.login.toLowerCase().includes(query.toLowerCase())).filter(c=>!onlyOnline||c.state==='online');
        items.sort((a,b)=>(b.isPinned-a.isPinned)||(tab==='alerts'?((a.remaining===null)-(b.remaining===null)||(a.remaining??0)-(b.remaining??0)):0)||a.login.localeCompare(b.login));
        const current=items.find(c=>c.login===selected);const snap=current?.snapshot;
        const isDefaultReward=r=>{if(!snap||snap.id==null||typeof r.id!=='string')return false;const prefix=String(snap.id)+':';return r.id.startsWith(prefix)&&/^[A-Z][A-Z0-9_]*$/.test(r.id.slice(prefix.length));};
        async function notificationChange(body){const login=selected;seq.current++;optionVersions.current[login]=(optionVersions.current[login]||0)+1;setBusy(true);setError('');try{const x=await apiRequest('PATCH','/v1/channels/'+encodeURIComponent(login)+'/notifications',body,'меню');if(mounted.current&&selectedRef.current===login)setChannelOptions({...x,__login:login});await load()}catch(e){safe(()=>{setError(e.message);setBusy(false)})}}
        if(tab==='alerts'){
          const canEdit=!!current&&optionReady;
          const check=(label,description,checked,onChange,disabled=false)=>el('label',{className:'api-alert-check'},
            el('input',{type:'checkbox',checked:!!checked,disabled,onChange:e=>onChange(e.target.checked)}),
            el('span',null,label,description&&el('small',null,description)));
          const field=(label,description,key,effectiveKey)=>el('label',{className:'api-alert-field'},label,
            el('select',{value:canEdit?(channelOptions[key]||'inherit'):'',disabled:busy||!canEdit,'aria-label':label,
              onChange:e=>notificationChange({[key]:e.target.value})},
              !canEdit&&el('option',{value:''},'Выберите канал'),
              el('option',{value:'inherit'},'Общее'+(canEdit?' ('+(channelOptions[effectiveKey]?'вкл.':'выкл.')+')':'')),
              el('option',{value:'yes'},'Включено'),el('option',{value:'no'},'Выключено')),
            el('small',null,description));
          const shownRewards=snap?snap.rewards.filter(r=>(r.present||r.tracked)&&(!onlyEnabled||r.enabled)&&(!hideDefaults||!isDefaultReward(r))).sort((a,b)=>{const x=a.cost==null?NaN:Number(a.cost),y=b.cost==null?NaN:Number(b.cost);return (Number.isFinite(y)?y:-Infinity)-(Number.isFinite(x)?x:-Infinity)}):[];
          return el('div',{className:'api-tab api-alert-tab'},msg,
            el('div',{className:'api-alert-layout'},
              el('section',{className:'api-alert-card api-alert-settings','aria-label':'Настройки уведомлений'},
                el('div',{className:'api-alert-head'},el('h3',null,'Настройки'),el('p',null,'Фильтры и параметры канала')),
                el('div',{className:'api-alert-settings-body'},
                  el('div',{className:'api-alert-group'},el('h4',null,'Показать в списке'),
                    check('Каналы в эфире','Скрыть каналы не в эфире.',onlyOnline,setOnlyOnline),
                    check('Включённые награды','Скрыть выключенные стримером.',onlyEnabled,setOnlyEnabled),
                    check('Скрыть стандартные','Убрать встроенные награды Twitch.',hideDefaults,setHideDefaults)),
                  el('div',{className:'api-alert-group'},el('h4',null,'Настройки канала'),
                    el('p',{className:'api-alert-hint'},current?'Канал: '+current.login:'Выберите канал в списке.'),
                    check('Уведомления','Разрешить уведомления канала.',canEdit&&channelOptions.alerts,v=>notificationChange({alerts:v}),busy||!canEdit),
                    field('Сохранять после отправки','Оставить награду в отслеживании.','retention','retain_effective'),
                    field('Суммировать награды','Ждать баллы на все выбранные награды.','aggregate_shortage','aggregate_effective'),
                    field('Повторное уведомление','Уведомлять, когда канал онлайн и хватает баллов.','online_only','online_only_effective')))),
              el('section',{className:'api-alert-card api-alert-channels','aria-label':'Каналы'},
                el('div',{className:'api-alert-head'},el('h3',null,'Каналы'),el('p',null,'Выберите канал · '+items.length)),
                el('div',{className:'api-alert-search'},el('input',{placeholder:'Поиск канала','aria-label':'Поиск канала',value:query,onChange:e=>setQuery(e.target.value)})),
                el('div',{className:'api-list'},items.length?items.map(c=>{
                  const active=selected===c.login, state=c.state==='online'?'онлайн':c.state==='offline'?'офлайн':'нет данных об онлайне';
                  const isPinned=qo()===c.login.toLowerCase();
                  const balance=c.snapshot?.balance==null?'—':Number(c.snapshot.balance).toLocaleString('ru-RU');
                  return el('div',{key:c.login,className:'api-channel-row alerts-row','data-selected':active,'data-pinned':isPinned||undefined,onClick:()=>setSelected(c.login)},
                    el('span',{className:'api-channel-name'},el('span',{className:'api-online-dot'+(c.state==='online'?' online':''),title:state,'aria-hidden':true}),
                      el('a',{href:'https://www.twitch.tv/'+encodeURIComponent(c.login),target:'_blank',rel:'noopener noreferrer',title:'Открыть канал: '+state,'aria-label':c.login+' — открыть канал, '+state,onClick:e=>e.stopPropagation()},c.login),c.notMining&&el('span',{className:'not-mining',role:'img',title:'Канал не майнится','aria-label':'Не майнится'})),
                    el('span',{className:'api-row-right'},el('button',{type:'button',className:'api-row-select','aria-label':'Выбрать канал '+c.login,'aria-pressed':active,title:'Баланс: '+balance,onClick:e=>{e.stopPropagation();setSelected(c.login)}},balance),
                      el('span',{className:'api-shortage'+(c.remaining!==null&&c.remaining>0?' missing':''),title:c.remaining===null?'Нет данных о выбранных наградах':c.remaining===0?'Баллов хватает':'Не хватает баллов'},c.remaining===null?'—':c.remaining===0?'✓':'−'+c.remaining.toLocaleString('ru-RU'))));
                }):el('p',{className:'api-alert-empty'},'Каналы не найдены.'))),
              el('section',{className:'api-alert-card api-alert-rewards','aria-label':'Награды канала'},
                el('div',{className:'api-alert-head'},el('h3',null,'Награды'),el('p',null,current?current.login:'Выберите канал')),
                !current?el('p',{className:'api-alert-empty'},'Выберите канал, чтобы увидеть награды.'):
                !snap?el('p',{className:'api-alert-empty'},'Данных от майнера пока нет.'):
                !shownRewards.length?el('p',{className:'api-alert-empty'},'Нет наград с текущими фильтрами.'):
                el('div',{className:'api-rewards'},...shownRewards.map(r=>el('label',{className:'api-reward',key:r.id},
                  el('input',{type:'checkbox',checked:r.tracked,disabled:busy||(!r.present&&!r.tracked),onChange:e=>mutate('PUT','/v1/watches/'+encodeURIComponent(current.login)+'/'+encodeURIComponent(r.id),{enabled:e.target.checked}),'aria-label':'Отслеживать награду '+r.title}),
                  el('span',null,r.title,' · ',Number(r.cost).toLocaleString('ru-RU'),(r.enabled&&!r.paused&&r.in_stock!==false)?null:el('span',{className:'rw-unavailable'},'не доступно'),r.present?'':' · отсутствует')))))));
        }
        const shownRewards=snap?snap.rewards.filter(r=>(r.present||r.tracked)&&(!hideDefaults||!isDefaultReward(r))).sort((a,b)=>{const x=a.cost==null?NaN:Number(a.cost),y=b.cost==null?NaN:Number(b.cost);return (Number.isFinite(y)?y:-Infinity)-(Number.isFinite(x)?x:-Infinity)}):[];
        return el('div',{className:'api-tab'},top,msg,
          el('div',{className:'api-panel-layout'},
            el('section',{className:'api-panel-card','aria-label':'Каналы'},
              el('div',{className:'api-panel-head'},
                el('div',{className:'api-panel-head-main'},el('h3',null,'Каналы'),el('p',null,'Выберите канал · '+items.length)),
                el('div',{className:'api-panel-head-actions'},
                  iconToggle('Только онлайн',onlyOnline,setOnlyOnline,'radio'),
                  iconToggle('Скрыть стандартные',hideDefaults,setHideDefaults,'eye','eyeoff'))),
              el('div',{className:'api-panel-search'},
                el('input',{placeholder:'Поиск канала','aria-label':'Поиск канала',value:query,onChange:e=>setQuery(e.target.value)})),
              el('div',{className:'api-list'},items.length?items.map(c=>{
                const active=selected===c.login, state=c.state==='online'?'онлайн':c.state==='offline'?'офлайн':'нет данных об онлайне';
                const balance=c.snapshot?.balance==null?'—':Number(c.snapshot.balance).toLocaleString('ru-RU');
                return el('div',{key:c.login,className:'api-channel-row alerts-row','data-selected':active,'data-pinned':c.isPinned||undefined,onClick:()=>setSelected(c.login)},
                  el('span',{className:'api-channel-name'},el('span',{className:'api-online-dot'+(c.state==='online'?' online':''),title:state,'aria-hidden':true}),el('a',{href:'https://www.twitch.tv/'+encodeURIComponent(c.login),target:'_blank',rel:'noopener noreferrer',title:'Открыть канал: '+state,'aria-label':c.login+' — открыть канал, '+state,onClick:e=>e.stopPropagation()},c.login),c.notMining&&el('span',{className:'not-mining',role:'img',title:'Канал не майнится','aria-label':'Не майнится'})),
                  el('span',{className:'api-row-right'},el('button',{type:'button',className:'api-row-select','aria-label':'Выбрать канал '+c.login,'aria-pressed':active,title:'Баланс: '+balance,onClick:e=>{e.stopPropagation();setSelected(c.login)}},balance)));
              }):el('p',{className:'api-alert-empty'},'Каналы не найдены.'))),
            el('section',{className:'api-panel-card','aria-label':'Награды канала'},
              el('div',{className:'api-panel-head'},el('div',{className:'api-panel-head-main'},el('h3',null,'Награды'),el('p',null,current?'Канал: '+current.login:'Выберите канал'))),
              el('div',{className:'api-panel-body'},
                !current?el('p',{className:'api-alert-empty'},'Выберите канал, чтобы увидеть награды.'):
                !snap?el('p',{className:'api-alert-empty'},'Данных от майнера пока нет.'):
                !shownRewards.length?el('p',{className:'api-alert-empty'},'Нет наград с текущими фильтрами.'):
                el('div',{className:'api-rewards'},...shownRewards.map(r=>el('div',{className:'api-reward',key:r.id},
                  el('span',null,r.title,' · ',Number(r.cost).toLocaleString('ru-RU'),el('span',{className:'ic-tx'},' · ',r.enabled?'вкл.':'выкл.',r.present?'':' · отсутствует'),el('span',{className:'ic-only '+(r.enabled?'rw-on':'rw-off'),role:'img',title:r.enabled?'Награда включена':'Награда выключена','aria-label':r.enabled?'включена':'выключена'},twhIcon(r.enabled?'on':'off')),!r.present&&el('span',{className:'ic-only rw-missing',role:'img',title:'Награда отсутствует','aria-label':'отсутствует'},twhIcon('alert'))))))))));
      }

function sortedWhite(names){
        const stored=GM_getValue('twh.white.server-order.v1',[]), server=Array.isArray(stored)?stored:[];
        const order=new Map(server.map((name,index)=>[name,index]));
        const latest=new Map(); for(const op of pendingOps())if(op.profile===activeProfile)latest.set(op.login,op);
        const pending=[...latest.values()].filter(op=>op.list==='white').sort((a,b)=>(b.created||0)-(a.created||0)||b.id.localeCompare(a.id));
        const pendingOrder=new Map(pending.map((op,index)=>[op.login,index]));
        const local=new Map(names.map(name=>[name,GM_getValue(whiteOrderPrefix+name,null)]));
        const rank=name=>pendingOrder.has(name)?0:order.has(name)?1:2;
        return names.sort((a,b)=>{const ar=rank(a),br=rank(b); if(ar!==br)return ar-br; if(ar===0)return pendingOrder.get(a)-pendingOrder.get(b); if(ar===1)return order.get(a)-order.get(b); const x=local.get(a),y=local.get(b);return (y?.time||0)-(x?.time||0)||(y?.sequence||0)-(x?.sequence||0)||a.localeCompare(b)});
      }
return {enqueueList,ApiPanel,ProfilesPanel,MinerAction,sortedWhite, syncNow:syncLists, refreshMiner, debugInfo, minerCount:names=>minerNames===null?null:names.filter(name=>minerNames.has(name.toLowerCase())).length, minerStatus:login=>minerNames===null?'Майнер: нет данных':minerNames.has(login.toLowerCase())?'В майнере':'Не в майнере', minerError:()=>minerError, listError:()=>syncMessage.startsWith('Не удалось')||syncMessage.startsWith('Настройте')?syncMessage:'', notMining};
})();
      function q1() {
        let [b, E] = (0, g.useState)(0), [_, z] = (0, g.useState)(!1), [D, H] = (0, g.useState)("main"), [J, ot] = (0, g.useState)(""), [L, _t] = (0, g.useState)(!1), [zt, Q] = (0, g.useState)(0), mt = G1(_);
        return (0, g.useLayoutEffect)(() => (Lo = () => z(q => !q), ha && (ha = !1, z(q => !q)), () => {
          Lo = () => {
            ha = !ha
          }
        }), []), (0, g.useEffect)(() => {
          if (!_) return;
          let q = setInterval(() => Q(ya => ya + 1), 1e3);
          return () => clearInterval(q)
        }, [_]), (0, g.useEffect)(() => (h = () => E(q => q + 1), () => {
          h = () => {}
        }), []), _ ? g.default.createElement("aside", {
          ref: mt.panelRef,
          className: "panel",
          "aria-label": "Twitch Watchlist"
        }, g.default.createElement("header", {
          title: "\u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438\u0442\u0435 \u043F\u0430\u043D\u0435\u043B\u044C \u0437\u0430 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A",
          onPointerDown: q => mt.start(q, "move"),
          onPointerMove: mt.move,
          onPointerUp: mt.stop,
          onPointerCancel: mt.stop
        }, g.default.createElement("div", {
          className: "brand"
        }, g.default.createElement("span", {
          className: "brandmark"
        }, "W"), g.default.createElement("div", {className:"brand-text"}, g.default.createElement("div", {className:"brand-title"}, g.default.createElement("strong", null, "Watchlist"), g.default.createElement("span", {className:"brand-version", title:"Версия скрипта", "aria-label":"Версия "+TWH_VERSION}, "v"+TWH_VERSION)), g.default.createElement("span", {
          className: "brand-sub"
        }, "TWITCH \xB7 INSERT"))), g.default.createElement("button", {
          className: "iconbtn",
          onClick: () => z(!1),
          "aria-label": "Закрыть панель",
          title: "Закрыть панель"
        }, twhIT("x", "\xD7"))), g.default.createElement("div", {
          className: "body" + (["main","black","channels","miner","alerts","profiles"].includes(D) ? " body-lists" : "")
        }, g.default.createElement(d1, {
          value: D,
          onValueChange: q => {
            H(q), ot(""), mt.panelRef.current?.querySelector(".body")?.scrollTo({top:0,behavior:"instant"}), (q === "main" || q === "black") && apiIntegration.syncNow()
          }
        }, g.default.createElement(m1, {
          className: "tabs",
          "aria-label": "\u0420\u0430\u0437\u0434\u0435\u043B\u044B"
        }, g.default.createElement(Ri, {
          value: "main", title: "Whitelist", "aria-label": "Whitelist"
        }, twhIT("shield", "Whitelist")), g.default.createElement(Ri, {
          value: "black", title: "Blacklist", "aria-label": "Blacklist"
        }, twhIT("ban", "Blacklist")), g.default.createElement(Ri, {value:"channels", title:"Каналы", "aria-label":"Каналы"}, twhIT("tv", "Каналы")), g.default.createElement(Ri, {value:"miner", title:"Майнер", "aria-label":"Майнер"}, twhIT("pickaxe", "Майнер")), g.default.createElement(Ri, {value:"alerts", title:"Уведы", "aria-label":"Уведы"}, twhIT("bell", "Уведы")), g.default.createElement(Ri, {value:"profiles", title:"Профили", "aria-label":"Профили"}, twhIT("bookmark", "Профили")), g.default.createElement(Ri, {
          value: "settings", title: "Настройки", "aria-label": "Настройки"
        }, twhIT("gear", "Настройки")), g.default.createElement(Ri, {
          value: "debug", title: "Деббаг", "aria-label": "Деббаг"
        }, twhIT("bug", "Деббаг"))), s && g.default.createElement("div", {
          className: "notice error",
          role: "alert"
        }, s), g.default.createElement(Mi, {
          value: "main", className: "list-tab"
        }, g.default.createElement(jd, {
          kind: "white",
          version: b
        })), g.default.createElement(Mi, {
          value: "black", className: "list-tab"
        }, g.default.createElement(jd, {
          kind: "black",
          version: b
        })), ...["channels","miner","alerts"].map(name=>g.default.createElement(Mi,{key:name,value:name,className:"list-tab"},g.default.createElement(apiIntegration.ApiPanel,{tab:name}))), g.default.createElement(Mi,{value:"profiles",className:"list-tab"},g.default.createElement(apiIntegration.ProfilesPanel,null)), g.default.createElement(Mi, {
          value: "settings", className: "settings-tab"
        }, g.default.createElement("h2", {className:"settings-title"}, "Настройки"), g.default.createElement("div", {className:"settings-grid"},
          g.default.createElement("div",{className:"settings-column"},g.default.createElement("section",{className:"settings-card"},g.default.createElement("h2",null,"Интерфейс"),g.default.createElement(TwhIconsToggle,null)),g.default.createElement("section",{className:"settings-card"},g.default.createElement("h2",null,"Превью видео"),g.default.createElement(TwhPreviewToggles,null)),g.default.createElement("section",{className:"settings-card"},g.default.createElement("h2",null,"Скрытие каналов"),g.default.createElement(TwhHideToggles,null)),g.default.createElement("section",{className:"settings-card"},g.default.createElement("h2",null,"Подсветка"),g.default.createElement(Vn, {
          label: "\u041F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u0430 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0430",
          checked: !!c.enabled,
          onChange: q => x({
            enabled: q
          })
        }), g.default.createElement(Vn, {
          label: "\u041F\u043E\u0434\u0441\u0432\u0435\u0447\u0438\u0432\u0430\u0442\u044C \u043D\u0438\u043A\u0438 \u0432 \u0447\u0430\u0442\u0435",
          checked: !!c.chat,
          onChange: q => x({
            chat: q
          })
        }), g.default.createElement("p", {
          className: "hint"
        }, "\u041F\u0440\u0438 \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0438 \u0432 \u043E\u0431\u043E\u0438\u0445 \u0441\u043F\u0438\u0441\u043A\u0430\u0445 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 blacklist."), g.default.createElement(O1, {
          type: "multiple",
          className: "accordion"
        }, g.default.createElement(Dd, {
          value: "white",
          className: "accordion-item"
        }, g.default.createElement(xd, {
          className: "accordion-header"
        }, g.default.createElement(Ud, {
          className: "accordion-trigger"
        }, "Whitelist ", g.default.createElement("span", {
          "aria-hidden": "true"
        }))), g.default.createElement(Hd, {
          forceMount: !0,
          className: "accordion-content"
        }, g.default.createElement("h3", null, "\u0412\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434"), g.default.createElement(Xd, {
          kind: "white"
        }))), g.default.createElement(Dd, {
          value: "black",
          className: "accordion-item"
        }, g.default.createElement(xd, {
          className: "accordion-header"
        }, g.default.createElement(Ud, {
          className: "accordion-trigger"
        }, "Blacklist ", g.default.createElement("span", {
          "aria-hidden": "true"
        }))), g.default.createElement(Hd, {
          forceMount: !0,
          className: "accordion-content"
        }, g.default.createElement("h3", null, "\u0412\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434"), g.default.createElement(Xd, {
          kind: "black"
        })))))),g.default.createElement("div",{className:"settings-column"},g.default.createElement("section",{className:"settings-card"},g.default.createElement("h2",null,"Бинды"),g.default.createElement(TwhBindSettings,null)),g.default.createElement("section",{className:"settings-card"},g.default.createElement("h2",null,"Уведомления биндов"),g.default.createElement(TwhNotificationSettings,null)),g.default.createElement("section",{className:"settings-card"},g.default.createElement("h2",null,"API сервера"),g.default.createElement(apiIntegration.ApiPanel,{tab:"api-config"})),g.default.createElement("section",{className:"settings-card"},g.default.createElement("h2",null,"Настройки бота"),g.default.createElement(apiIntegration.ApiPanel,{tab:"general"})),g.default.createElement("section",{className:"settings-card"},g.default.createElement("h2",null,"Импорт и экспорт"),g.default.createElement("details",{className:"list-import"},g.default.createElement("summary",null,"Whitelist"),g.default.createElement(Qd,{kind:"white"})),g.default.createElement("details",{className:"list-import"},g.default.createElement("summary",null,"Blacklist"),g.default.createElement(Qd,{kind:"black"})))))), g.default.createElement(Mi, {
          value: "debug"
        }, g.default.createElement("h2", null, "Диагностика"), g.default.createElement(apiIntegration.ApiPanel,{tab:"diagnostics"}), g.default.createElement("h3",null,"Подсветка и поиск"), g.default.createElement("div", {
          className: "debug-grid"
        }, g.default.createElement("div", null, g.default.createElement("span", null, "Whitelist / blacklist"), g.default.createElement("b", null, r.size, " / ", d.size)), g.default.createElement("div", null, g.default.createElement("span", null, "\u041C\u0435\u0442\u043A\u0438 \u0432 DOM"), g.default.createElement("b", null, document.querySelectorAll(`[${yt}]`).length)), g.default.createElement("div", null, g.default.createElement("span", null, "\u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432"), g.default.createElement("b", null, T.scanned)), g.default.createElement("div", null, g.default.createElement("span", null, "\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439 DOM"), g.default.createElement("b", null, T.mutations)), g.default.createElement("div", null, g.default.createElement("span", null, "\u041E\u0447\u0435\u0440\u0435\u0434\u044C \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 / \u043A\u043E\u0440\u043D\u0435\u0439"), g.default.createElement("b", null, nl.length - xl, " / ", tn.size)), g.default.createElement("div", null, g.default.createElement("span", null, "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 / \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C, \u043C\u0441"), g.default.createElement("b", null, T.lastMs.toFixed(1), " / ", T.maxMs.toFixed(1))), g.default.createElement("div", null, g.default.createElement("span", null, "\u041C\u0435\u0442\u043A\u0438 + / \u2212"), g.default.createElement("b", null, T.marked, " / ", T.unmarked)), g.default.createElement("div", null, g.default.createElement("span", null, "\u041E\u0448\u0438\u0431\u043A\u0438"), g.default.createElement("b", null, T.errors))), g.default.createElement("div", {
          className: "actions"
        }, g.default.createElement("button", {
          className: "secondary",
          onClick: () => {
            Ye(), ot("\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u0430.")
          }
        }, twhIL("scan", "Пересканировать"))), g.default.createElement(Vn, {
          label: "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u044B\u0439 \u043B\u043E\u0433",
          description: "\u0421\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u044F \u0438 \u043F\u0430\u043A\u0435\u0442\u044B \u0441\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F.",
          checked: L,
          onChange: q => {
            T.tracing = q, _t(q), A("\u041B\u041E\u0413", q ? "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0430." : "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430.")
          }
        }), g.default.createElement("h3", null, "\u0416\u0443\u0440\u043D\u0430\u043B \u0441\u043E\u0431\u044B\u0442\u0438\u0439"), g.default.createElement("pre", {
          className: "debug-output log",
          "aria-label": "\u0416\u0443\u0440\u043D\u0430\u043B \u0441\u043E\u0431\u044B\u0442\u0438\u0439"
        }, T.events.length ? T.events.map(q => `[${q.time}] ${q.kind}: ${q.message}`).join(`
`) : "\u0416\u0443\u0440\u043D\u0430\u043B \u043F\u0443\u0441\u0442."), g.default.createElement("div", {
          className: "actions"
        }, g.default.createElement("button", {
          className: "secondary",
          onClick: () => {
            try {
              GM_setClipboard(B1(), "text"), ot("\u0414\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043E\u0442\u0447\u0451\u0442 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D.")
            } catch (q) {
              m("\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043E\u0442\u0447\u0451\u0442\u0430", q), ot("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043E\u0442\u0447\u0451\u0442.")
            }
          }
        }, twhIL("copy", "Копировать отчёт")), g.default.createElement("button", {
          className: "secondary",
          onClick: () => {
            T.events = [], Q(q => q + 1), ot("\u0416\u0443\u0440\u043D\u0430\u043B \u043E\u0447\u0438\u0449\u0435\u043D.")
          }
        }, twhIL("trash", "Очистить лог"))), g.default.createElement("p", {
          className: "hint"
        }, "Отчёт содержит адрес страницы, браузер, настройки, состояние API, последние запросы и диагностику; API-ключ не включается. Журналы: события — до 250 записей, API — до 100; сбрасываются при перезагрузке."))), D === "debug" && J && g.default.createElement("div", {
          className: "notice",
          role: "status"
        }, J)), g.default.createElement("button", {
          type: "button",
          className: "resize resize-topleft",
          "aria-label": "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0440\u0430\u0437\u043C\u0435\u0440 \u043E\u0442 \u0432\u0435\u0440\u0445\u043D\u0435\u0433\u043E \u043B\u0435\u0432\u043E\u0433\u043E \u0443\u0433\u043B\u0430",
          title: "\u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435 \u0432\u0432\u0435\u0440\u0445 \u0438 \u0432\u043B\u0435\u0432\u043E, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C",
          onPointerDown: q => mt.start(q, "resize-top-left"),
          onPointerMove: mt.move,
          onPointerUp: mt.stop,
          onPointerCancel: mt.stop,
          onKeyDown: mt.keyResize
        }, twhIT("griptl", "◤")), g.default.createElement("button", {
          type: "button",
          className: "resize",
          "aria-label": "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0440\u0430\u0437\u043C\u0435\u0440 \u043F\u0430\u043D\u0435\u043B\u0438",
          title: "\u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435 \u0437\u0430 \u0443\u0433\u043E\u043B \u0438\u043B\u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u0441\u0442\u0440\u0435\u043B\u043A\u0438",
          onPointerDown: q => mt.start(q, "resize"),
          onPointerMove: mt.move,
          onPointerUp: mt.stop,
          onPointerCancel: mt.stop,
          onKeyDown: mt.keyResize
        }, twhIT("gripbr", "◢"))) : null
      }(0, x1.createRoot)(Vd).render(g.default.createElement(q1, null))
    })()
  });
  IT();
})();
