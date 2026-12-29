  var y = (e) => document.getElementById(e),
    Ee = (e, t) => y(e).toggleAttribute("hidden", !t),
    he = (e, t) => (y(e).onclick = t),
    it = (e, t) => (y(e).innerHTML = t),
    He = (e, t) => (y(e).textContent = t),
    Ti = "<!doctype html>" + document.documentElement.outerHTML,
    _e = JSON.parse(y("data").textContent),
    mt = !!_e.home && !_e.editable;
  function qe(e) {
    let [t, o, a] = Ci[e];
    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      a
        .map(
          ([r, s]) =>
            "<" +
            r +
            " " +
            Object.keys(s)
              .map((i) => i + '="' + s[i] + '"')
              .join(" ") +
            "/>",
        )
        .join("") +
      "</svg>"
    );
  }
  for (let e of document.querySelectorAll("[data-i]"))
    e.insertAdjacentHTML("afterbegin", qe(e.dataset.i));
  var Lt = (e) =>
      String(e)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;"),
    { sin: Je, cos: Ve, PI: yo, hypot: Jt, max: dt, min: Zt, round: jt } = Math,
    fo = yo / 180,
    ct = (e, t, o) => dt(t, Zt(e, o)),
    Vt = new WebAssembly.Instance(
      new WebAssembly.Module(
        Uint8Array.from(
          atob(
            SUNROOM_WASM,
          ),
          (e) => e.charCodeAt(0),
        ),
      ),
    ).exports,
    We = y("view"),
    Li = We.getContext("2d", { alpha: !0 }),
    Cs = (e) =>
      e.apt
        ? "Apartment building"
        : e.cottage
          ? "Single-storey cottage"
          : e.wide
            ? "Pool mansion"
            : "Independent villa",
    Ri = (e) => (e.apt ? "2 beds" : e.cottage ? "1 bed" : "4 beds"),
    Nl = _e.editable ? _e.home : null;
  try {
    !mt &&
      !_e.editable &&
      (Nl = JSON.parse(localStorage.getItem("sunroom-v1")));
  } catch {}
  var u = _e.home || ht[0],
    G = _e.level ?? 0,
    pe = "orbit",
    $e,
    J = {},
    at,
    ot = _e.minutes ?? 960,
    It =
      _e.date ||
      new Date(Date.now() - new Date().getTimezoneOffset() * 6e4)
        .toISOString()
        .slice(0, 10),
    Bt,
    to,
    Wo,
    ha = !1,
    st = "",
    zt = _e.lights || "auto",
    Et = null,
    eo = [],
    yt = null,
    qo = [0, 0],
    Yt = {},
    xa = -1,
    xs = !0,
    ms = !0,
    Hl = 0,
    ma = 0,
    Ol,
    Il = 0,
    pt = 1,
    De = {},
    rt = 0,
    _a = "",
    gs = (e) =>
      new Date(Date.parse(It + "T00:00:00Z") + (e - u.offset * 60) * 6e4),
    po = (e) => {
      let t = Math.floor(e / 60);
      return (
        (t % 12 || 12) +
        ":" +
        String(e % 60).padStart(2, "0") +
        (t >= 12 ? " PM" : " AM")
      );
    },
    Ot = (e = G) =>
      u.apt
        ? (e === G && Ie.current()?.info.unit) || "Unit " + (e + 1) + "01"
        : e
          ? "First floor"
          : "Ground floor",
    Rt = () => Nt(u, G),
    Ul = () =>
      jt(
        14 * 9 * u.sx * u.sz * (u.apt || u.cottage ? 1 : 2) * ga() ** 2,
      ).toLocaleString("en-IN") +
      " " +
      Eo() +
      "\xB2",
    uo = _e.feet ?? !1,
    bo = !1,
    bs = null,
    ga = () => (uo ? 1 / 0.3048 : 1),
    Eo = () => (uo ? "ft" : "m"),
    vo = (e) => Number((e * ga()).toFixed(2)),
    no = (e) => vo(e) + " " + Eo();
  function Gl() {
    return (
      vo(2 * St.half * u.sx) +
      " \xD7 " +
      vo((St.bottom - St.top) * u.sz) +
      " " +
      Eo()
    );
  }
  function wa(e) {
    let { w: t, d: o } = Mt(u, e, G);
    return vo(t) + " \xD7 " + vo(o) + " " + Eo();
  }
  function Vl() {
    for (let e of y("units").children)
      e.classList.toggle("sel", e.textContent === Eo());
    y("units").setAttribute(
      "aria-label",
      "Switch to " + (uo ? "metres" : "feet"),
    );
  }
  function Di() {
    ((uo = !uo),
      He("area", Ul()),
      Vl(),
      (y("units").title = "Switch to " + (uo ? "metres" : "feet")),
      pe === "slice" && Es(),
      pe === "plan" && $l(),
      pe === "walk" && Qo(!0),
      Ue());
  }
  function Bi() {
    if (
      (Ee("guides", bo && !st && De.phi > 0.55),
      Ee("scaleBar", bo && !st),
      !bo || st)
    )
      return;
    let e = (G * 3.4 + 1.53) * u.sy,
      t =
        (at.f * innerWidth) /
        at.width /
        (44 * dt(u.sx, u.sz) + 0.6 * u.sy * Je(De.phi)),
      o =
        [0.1, 0.2, 0.5, 1, 2, 3, 5, 10, 15, 20, 30, 50]
          .filter((f) => (f * t) / ga() <= (innerWidth < 761 ? 72 : 105))
          .pop() || 0.1;
    ((y("barLine").style.width = (o * t) / ga() + "px"),
      He("barValue", o + " " + Eo()));
    let a = (f, d) => Ko([f * u.sx, e, d * u.sz]);
    function r(f, d, m) {
      let [g, S] = f,
        [k, M] = d,
        P = Math.atan2(M - S, k - g) / fo,
        B = Jt(k - g, M - S) / 2;
      (P > 90 && (P -= 180), P < -90 && (P += 180));
      let $ = no(m),
        ae = $.length * 4.1 + 6;
      return B < ae + 7
        ? ""
        : '<g transform="translate(' +
            (g + k) / 2 +
            " " +
            (S + M) / 2 +
            ") rotate(" +
            P +
            ')"><path stroke="#ffffffd0" stroke-width="1.3" d="M-' +
            B +
            " -5v10m0 -5H-" +
            ae +
            "M" +
            ae +
            " 0H" +
            B +
            'm0 -5v10"/><text fill="white" text-anchor="middle" y="4.5">' +
            $ +
            "</text></g>";
    }
    let s = Ve(De.theta) > 0 ? -5.13 : 6.58,
      i = Je(De.theta) > 0 ? 7.82 : -7.82;
    it(
      "guides",
      r(a(-7, s), a(7, s), 14 * u.sx) + r(a(i, -4.5), a(i, 4.5), 9 * u.sz),
    );
  }
  function Wl() {
    (y("scale").classList.toggle("off", !bo),
      y("scale").setAttribute("aria-pressed", bo),
      y("names").classList.toggle("withSize", bo));
  }
  he("scale", () => {
    ((bo = !bo), Wl(), Ue());
  });
  he("units", Di);
  function ba() {
    (Vo.clear(),
      (Xt = null),
      ($e = Wa(Vt, u)),
      tt?.upload(Vt, $e.count, $e),
      (Wo = null));
  }
  var wt = _e.overrides || {};
  function ka() {
    let e = zt === "on" || (zt === "auto" && Bt.alt < 9);
    return Int32Array.from({ length: 7 }, (t, o) => {
      let a = e ? 127 : 0;
      for (let r = 0; r < 7; r++) {
        let s = wt[o + "-" + r];
        s !== void 0 && (a = s ? a | (1 << r) : a & ~(1 << r));
      }
      return a;
    });
  }
  function Fi(e, t) {
    let o = { empty: u.empty, layouts: u.layouts };
    (gt(), (u.empty = !1), (u.layouts = e));
    try {
      ba();
    } catch (r) {
      if ((Object.assign(u, o), ba(), Ue(), r.message !== "Scene capacity"))
        throw r;
      Ke(
        "This layout has too many detailed pieces. The previous layout was restored.",
        "Edit",
        or,
        5e3,
      );
      return;
    }
    (Ts(), (rt = t));
    let a = !0;
    if (!mt && ht.includes(u))
      try {
        localStorage.setItem($a(u), JSON.stringify(e));
      } catch {
        a = !1;
      }
    else Ie.saveModel();
    (pe === "walk"
      ? lt("walk", t)
      : pe !== "slice"
        ? lt("slice")
        : (Ft(""), Es(), Ue()),
      (Lo = !1),
      y("toggleNames").classList.add("off"),
      y("toggleNames").setAttribute("aria-pressed", !1),
      Ke(
        a
          ? "Layout applied \xB7 " + Rt()[t]
          : "Layout applied for this session only",
        "Walk inside",
        () => lt("walk", t),
        3400,
      ));
  }
  function or() {
    mt ||
      (bs = Fl({
        home: u,
        room: rt,
        level: G,
        levelName: Lt(Ot()),
        labels: Rt(),
        modal: Wt,
        icon: qe,
        feet: uo,
        commit: Fi,
      }));
  }
  he("furnish", or);
