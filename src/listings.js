  var sa = (e) => (e.apt ? 1 : e.cottage ? 2 : e.wide ? 3 : 0),
    ut = (e) =>
      e.home.apt ? [e.level] : Array.from({ length: Ba(e.home) }, (t, o) => o),
    jo = (e, t) =>
      e.apt ? "Unit " + (t + 1) + "01" : t ? "First floor" : "Ground floor",
    Xe = (e) =>
      e.home.name +
      (e.home.apt ? " \xB7 " + (e.info.unit || jo(e.home, e.level)) : ""),
    Qt = (e, t) =>
      e.home.apt && e.info.unit
        ? e.info.unit + " \xB7 Floor " + (t + 1)
        : jo(e.home, t),
    la = (e, t, o) =>
      (e.home.cottage ? "" : Qt(e, t) + " \xB7 ") + Nt(e.home, t)[o],
    ro = (e) =>
      ut(e)
        .map((t) => Nt(e.home, t).filter((o) => o.startsWith("Bedroom")).length)
        .reduce((t, o) => t + o, 0),
    Co = (e) => ["House", "Apartment", "Cottage", "Mansion"][sa(e)],
    ia = (e) =>
      Math.round(126 * e.home.sx * e.home.sz * ut(e).length * 10.7639104),
    No = (e) =>
      ["N", "NE", "E", "SE", "S", "SW", "W", "NW"][
        Math.round(e.bearing / 45) % 8
      ],
    Pt = (e, t = "INR") =>
      new Intl.NumberFormat(t === "INR" ? "en-IN" : "en-US", {
        style: "currency",
        currency: t,
        maximumFractionDigits: 0,
      }).format(e),
    tl = (e) =>
      new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(e);
  function so(e, t = !1) {
    let { kind: o, ask: a } = e.info;
    return a
      ? (!t && a >= 1e5
          ? "\u20B9" + (a >= 1e7 ? tl(a / 1e7) + " Cr" : tl(a / 1e5) + " L")
          : Pt(a)) + (o === "Rent" ? " / mo" : "")
      : "Price on request";
  }
  function na(e) {
    let { ask: t, carpet: o, kind: a } = e.info;
    return o && t
      ? Pt(t / o) + " / ft\xB2" + (a === "Rent" ? " / mo" : "")
      : "\u2014";
  }
  function ol(e, t = {}) {
    let {
        ask: o = 0,
        kind: a,
        maintenance: r = 0,
        deposit: s = 0,
        fees: i = 0,
      } = e,
      f = Number(t.fees ?? i),
      d = Number(t.maintenance ?? r);
    if (a === "Rent")
      return { upfront: +o + Number(t.deposit ?? s) + f + d, monthly: +o + d };
    let m = Math.min(+o, Math.max(0, Number(t.down ?? o * 0.2))),
      g = o - m,
      S = Math.max(1, Math.round(12 * Number(t.years ?? 20))),
      k = Math.max(0, Number(t.apr ?? 0)) / 1200,
      M = k ? (g * k) / -Math.expm1(-S * Math.log1p(k)) : g / S;
    return {
      emi: M,
      principal: g,
      upfront: m + f,
      monthly: M + d,
      interest: Math.max(0, S * M - g),
    };
  }
  var Ea = ["Available", "On hold", "Sold", "Leased", "Off market"],
    dr = ["Unspecified", "Furnished", "Semi-furnished", "Unfurnished"],
    $t = () => ({
      ref: "",
      unit: "",
      kind: "Sale",
      ask: 0,
      status: "Available",
      maintenance: 0,
      fees: 0,
      deposit: 0,
      carpet: 0,
      parking: 0,
      furnishing: "Unspecified",
      available: "",
      features: "",
      description: "",
      agent: "",
      company: "",
      phone: "",
      email: "",
    });
  function aa(e, t = 0) {
    let o = ht[e],
      a = e === 1 && [1, 4, 6].includes(t),
      r = {
        ...$t(),
        ref:
          "DEMO-" + (e === 1 ? t + 1 + "01" : ["PAL", "", "NEEM", "LAKE"][e]),
        kind: a ? "Rent" : "Sale",
        ask:
          e === 1
            ? [102e5, 38e3, 1125e4, 115e5, 43500, 124e5, 49e3][t]
            : [245e5, 0, 845e4, 499e5][e],
        maintenance: [6200, 4200, 1600, 9800][e],
        deposit: a ? 8e4 : 0,
        carpet: [2210, 950, 960, 3160][e],
        parking: [2, 1, 1, 3][e],
        status:
          e === 1 && t === 3
            ? "On hold"
            : e === 1 && t === 5
              ? "Sold"
              : "Available",
        furnishing: e === 1 && t % 2 === 1 ? "Semi-furnished" : "Furnished",
        features: [
          "Two storeys, Private balcony, Upstairs lounge",
          "Balcony, Full-height glazing, Open living area",
          "Fireplace, Vaulted ceiling, Covered porch",
          "Pool terrace, Upstairs lounge, Private balcony",
        ][e],
        description: [
          "Walk from the entrance hall to the first-floor lounge. Three bedrooms upstairs share a balcony level.",
          "Compare the daylight in the living room and the two bedrooms, then step onto the balcony.",
          "A single-storey home with exposed timber beams, a fireplace in the dining room and terracotta floors.",
          "The ground floor opens onto a wide pool terrace. Upstairs, three bedrooms surround a separate lounge.",
        ][e],
      };
    return {
      id: "demo-" + e + "-" + t,
      home: o,
      level: t,
      info: r,
      demo: !0,
      rooms: {},
      stops: [],
    };
  }
  var al = () => [
    aa(0),
    aa(1, 0),
    aa(2),
    aa(3),
    ...Array.from({ length: 6 }, (e, t) => aa(1, t + 1)),
  ];
  function rl(
    e,
    {
      q: t = "",
      kind: o = "",
      budget: a = 0,
      bed: r = 0,
      status: s = "",
      order: i = "default",
      only: f = !1,
      stars: d = [],
      source: m = "",
    } = {},
  ) {
    let g = t.toLowerCase().trim().split(/\s+/),
      S = e.filter((k) => {
        let M = k.info,
          P = [
            Xe(k),
            k.home.place,
            M.features,
            M.ref,
            M.description,
            M.furnishing,
            Co(k.home),
            jo(k.home, k.level),
          ]
            .join(" ")
            .toLowerCase();
        return (
          g.every((B) => P.includes(B)) &&
          (!o || M.kind === o) &&
          (!+a || (M.ask > 0 && M.ask <= +a)) &&
          ro(k) >= +r &&
          (!s || M.status === s) &&
          (!f || d.includes(k.id)) &&
          (!m || (m === "samples" ? k.demo : !k.demo))
        );
      });
    return (
      i === "area" && S.sort((k, M) => M.info.carpet - k.info.carpet),
      ["low", "high"].includes(i) &&
        S.sort(
          (k, M) =>
            k.info.kind.localeCompare(M.info.kind) ||
            !k.info.ask - !M.info.ask ||
            (i === "low" ? 1 : -1) * (k.info.ask - M.info.ask),
        ),
      S
    );
  }
  function sl(e) {
    let t = [];
    for (let o of ut(e)) {
      let a = Nt(e.home, o);
      for (let r of [0, 1, 3, 2, 5, 6]) {
        let s = a[r],
          i = e.rooms[o + "-" + r]?.note || "";
        t.push({
          l: o,
          i: r,
          title: s,
          note: i,
          time: r === 6 ? 1040 : r === 2 ? 1260 : r === 3 ? 680 : 930,
        });
      }
    }
    return t;
  }
  function fa(e, t) {
    let o = { ...e };
    if (!e.apt) return o;
    for (let a of ["layouts", "photos", "panoramas", "switches", "finishes"])
      e[a] &&
        (o[a] = Object.fromEntries(
          Object.entries(e[a]).filter(([r]) => r.split("-")[0] === String(t)),
        ));
    return o;
  }
  var ra = (e, t) =>
    Object.fromEntries(
      t.filter((o) => Object.hasOwn(e, o)).map((o) => [o, e[o]]),
    );
  function ho(e, { photos: t = !0, contact: o = !0, pricing: a = !0 } = {}) {
    let r = fa(
        ra(e.home, [
          "name",
          "place",
          "sx",
          "sy",
          "sz",
          "apt",
          "wide",
          "cottage",
          "lat",
          "lon",
          "offset",
          "bearing",
          "layouts",
          "finishes",
          "empty",
          "photos",
          "panoramas",
          "switches",
        ]),
        e.level,
      ),
      s = ra(e.info, Object.keys($t()));
    (o || Object.assign(s, { agent: "", company: "", phone: "", email: "" }),
      a || Object.assign(s, { ask: 0, deposit: 0, fees: 0, maintenance: 0 }),
      t || ((r.photos = {}), (r.panoramas = {})));
    let i = (g) => ut(e).includes(+g),
      f = Object.fromEntries(
        Object.entries(e.rooms || {})
          .filter(([g]) => i(g.split("-")[0]))
          .map(([g, S]) => [g, ra(S, ["w", "d", "note"])]),
      ),
      d = (e.stops || [])
        .filter((g) => i(g.l))
        .map((g) =>
          ra(g, [
            "l",
            "i",
            "title",
            "note",
            "time",
            "cam",
            "eye",
            "zoom",
            "lights",
            "date",
          ]),
        ),
      m = {};
    if (t)
      for (let g of ut(e)) {
        let S = e.plans?.[g];
        if (!S) continue;
        let k = S.scale,
          M = (P) => ({ x: P.x, y: P.y });
        m[g] = {
          src: S.src,
          ...(La(k)
            ? { scale: { a: M(k.a), b: M(k.b), length: k.length } }
            : {}),
        };
      }
    return {
      home: r,
      info: s,
      rooms: f,
      stops: d,
      plans: m,
      level: e.level,
      demo: !!e.demo,
      ...(t && e.cover ? { cover: e.cover } : {}),
    };
  }
  function ll(e, t = {}, o = {}) {
    if (e.length < 1 || e.length > 3)
      throw Error("Select one to three listings.");
    let [{ home: a, ...r }, ...s] = e.map((i) => ho(i, t));
    return {
      ...o,
      home: a,
      listing: r,
      alternatives: s,
      level: r.level,
      overrides: a.switches || {},
      offline: !0,
      editable: !1,
    };
  }
  function il(e, t) {
    let o = JSON.stringify(t).replaceAll("<", "\\u003c");
    return e.replace(
      /(<script id="data" type="application\/json">)[\s\S]*?(<\/script>)/,
      (a, r, s) => r + o + s,
    );
  }
  var Io = () =>
    globalThis.crypto.randomUUID?.() ||
    Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-");
  function da(e, { blank: t = !1 } = {}) {
    let o = structuredClone(ho(e));
    return (
      t &&
        ((o.info = $t()),
        (o.home.name = ""),
        (o.home.place = ""),
        (o.stops = []),
        (o.rooms = {}),
        (o.plans = {}),
        (o.home.photos = {}),
        (o.home.panoramas = {}),
        delete o.cover),
      { ...o, id: Io(), demo: !1, updated: Date.now() }
    );
  }
  function Ut(e) {
    return ut(e).flatMap((t) =>
      Nt(e.home, t).map((o, a) => {
        let r = Mt(e.home, a, t),
          s = t + "-" + a,
          i = e.rooms?.[s] || {};
        return {
          l: t,
          i: a,
          k: s,
          label: o,
          w: r.w,
          d: r.d,
          measured: i.w && i.d ? i : null,
          note: i.note || "",
          photo: e.home.photos?.[s],
        };
      }),
    );
  }
  function nl(e) {
    let t = e.info;
    return [
      ["Offer", t.kind + (e.demo ? " \xB7 Sample" : "")],
      ["Asking price", so(e, !0)],
      ["Monthly upkeep", t.maintenance ? Pt(t.maintenance) : "\u2014"],
      [
        "Refundable deposit",
        t.kind === "Rent" && t.deposit ? Pt(t.deposit) : "\u2014",
      ],
      ["Other one-time costs", t.fees ? Pt(t.fees) : "\u2014"],
      [
        "Carpet area",
        t.carpet ? t.carpet.toLocaleString("en-IN") + " ft\xB2" : "\u2014",
      ],
      ["Price per carpet ft\xB2", na(e)],
      ["Model envelope", ia(e).toLocaleString("en-IN") + " ft\xB2"],
      ["Bedrooms", ro(e)],
      ["Bathrooms", ut(e).length],
      ["Parking spaces", t.parking],
      ["Front", No(e.home) + " \xB7 " + e.home.bearing + "\xB0"],
      ["Furnishing", t.furnishing],
      ["Status", t.status],
      ["Available from", t.available || "\u2014"],
      ["Features", t.features || "\u2014"],
    ];
  }
  function fl(e, t, o) {
    return JSON.stringify({
      format: "Sunroom-5",
      listings: e.map((a) => ({ ...ho(a), id: a.id, updated: a.updated })),
      visits: t,
      stars: o,
    });
  }
  var Ye = (e) => {
      if (!e)
        throw new Error(
          "Invalid or unsupported Sunroom backup. No changes made.",
        );
    },
    bt = (e, t, o) => Number.isFinite(e) && e >= t && e <= o,
    Fa = (e) => typeof e == "string" && /^[a-z0-9-]{3,80}$/i.test(e),
    fr = (e) =>
      typeof e == "string" &&
      /^data:image\/(jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(e),
    Po = (e, t = 4e3) => typeof e == "string" && e.length <= t;
  function dl(e) {
    let t = JSON.parse(
      e,
      (s, i) => (Ye(!["__proto__", "constructor", "prototype"].includes(s)), i),
    );
    Ye(
      t.format === "Sunroom-5" &&
        Array.isArray(t.listings) &&
        Array.isArray(t.visits) &&
        Array.isArray(t.stars),
    );
    let o = new Set(),
      a = t.listings.map((s) => {
        let i = s.home,
          f = s.info;
        (Ye(Fa(s.id) && !s.id.startsWith("demo-") && !o.has(s.id)),
          o.add(s.id),
          Ye(
            Po(i.name, 100) &&
              Po(i.place, 200) &&
              bt(i.sx, 0.7, 1.87) &&
              bt(i.sy, 0.79, 1.48) &&
              bt(i.sz, 0.77, 2.01) &&
              bt(i.lat, -90, 90) &&
              bt(i.lon, -180, 180) &&
              bt(i.offset, -12, 14) &&
              bt(i.bearing, 0, 360),
          ),
          Ye(
            Number.isInteger(s.level) &&
              bt(s.level, 0, i.apt ? 6 : 0) &&
              ["Rent", "Sale"].includes(f.kind) &&
              Ea.includes(f.status) &&
              dr.includes(f.furnishing),
          ));
        for (let [g, S] of Object.entries($t()))
          Ye(typeof S == "number" ? bt(f[g], 0, 1e12) : Po(f[g]));
        let d = new Set(Ut(s).map((g) => g.k));
        s.cover && Ye(fr(s.cover));
        for (let [g, S] of Object.entries(s.plans || {}))
          Ye(
            ut(s).map(String).includes(g) &&
              fr(S.src) &&
              (!S.scale || La(S.scale)),
          );
        for (let [g, S] of Object.entries(i.photos)) Ye(d.has(g) && fr(S));
        for (let [g, S] of Object.entries(i.panoramas || {}))
          Ye(d.has(g) && typeof S == "boolean");
        for (let [g, S] of Object.entries(i.switches || {}))
          Ye(d.has(g) && typeof S == "boolean");
        for (let g of ["cottage", "apt", "wide", "empty"])
          g in i && Ye(typeof i[g] == "boolean");
        Ye([i.apt, i.cottage, i.wide].filter(Boolean).length <= 1);
        for (let [g, S] of Object.entries(s.rooms))
          Ye(d.has(g) && bt(S.w, 0, 1e3) && bt(S.d, 0, 1e3) && Po(S.note));
        let m = (g) => /^#[a-f0-9]{6}$/i.test(g);
        for (let [g, S] of Object.entries(i.finishes || {})) {
          Ye(ut(s).map(String).includes(g));
          for (let k of ["floor", "wall"]) S[k] && Ye(m(S[k]));
          for (let k of ["floorMat", "wallMat"])
            S[k] != null && Ye(bt(S[k], 0, 19));
        }
        for (let [g, S] of Object.entries(i.layouts || {})) {
          let k = +g.split("-")[1],
            M = { ...Mt(i, k), height: 3.105 * i.sy };
          Ye(d.has(g) && k < 4 && Array.isArray(S) && S.length <= 16);
          for (let P of S)
            (Ye(
              Object.hasOwn($o, P.type) &&
                Number.isInteger(P.turn) &&
                bt(P.turn, 0, 3) &&
                (!P.color || m(P.color)) &&
                (P.mat == null || bt(P.mat, 0, 19)),
            ),
              Ye(!mo(P, S, M, oa(i, k))));
        }
        Ye(Array.isArray(s.stops) && s.stops.length <= 40);
        for (let g of s.stops)
          (Ye(
            d.has(g.l + "-" + g.i) &&
              Number.isInteger(g.l) &&
              Number.isInteger(g.i) &&
              bt(g.time, 0, 1439) &&
              Po(g.title) &&
              Po(g.note),
          ),
            g.cam &&
              Ye(
                ["x", "z", "yaw", "pitch"].every((S) =>
                  bt(g.cam[S], -1e6, 1e6),
                ) &&
                  bt(g.eye, 0.9, 2.05) &&
                  bt(g.zoom, 0.05, 20),
              ),
            g.lights != null &&
              Ye(Number.isInteger(g.lights) && bt(g.lights, 0, 127)),
            g.date && Ye(/^\d{4}-\d\d-\d\d$/.test(g.date)));
        return { ...ho(s), id: s.id, demo: !1, updated: Date.now() };
      }),
      r = t.visits.map(
        (s) => (
          Ye(!s.when || /^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d)?$/.test(s.when)),
          Ye(
            Fa(s.id) &&
              Fa(s.listing) &&
              ["person", "phone", "notes", "stage", "when", "label"].every(
                (i) => Po(s[i]),
              ),
          ),
          ra(s, [
            "id",
            "listing",
            "person",
            "phone",
            "notes",
            "stage",
            "when",
            "label",
          ])
        ),
      );
    return (
      Ye(t.stars.every(Fa)),
      { listings: a, visits: r, stars: t.stars.slice(0, 3) }
    );
  }
  function ul(e, t, o) {
    let a = new Set(t.map((f) => f.id)),
      r = new Set(o.map((f) => f.id)),
      s = new Map();
    return {
      listings: e.listings.map((f) => {
        let d = a.has(f.id) ? Io() : f.id;
        return (
          s.set(f.id, d),
          d === f.id
            ? f
            : {
                ...f,
                id: d,
                home: { ...f.home, name: f.home.name.slice(0, 65) + " (copy)" },
              }
        );
      }),
      visits: e.visits.map((f) => ({
        ...f,
        id: r.has(f.id) ? Io() : f.id,
        listing: s.get(f.listing) || f.listing,
      })),
      stars: e.stars.map((f) => s.get(f) || f),
    };
  }
  function pl() {
    return new Promise((e, t) => {
      let o = indexedDB.open("sunroom-agent-5", 1);
      ((o.onupgradeneeded = () => {
        for (let a of ["listings", "visits", "settings"])
          o.result.createObjectStore(a, { keyPath: "id" });
      }),
        (o.onerror = () => t(o.error)),
        (o.onblocked = () => t(Error("Storage is blocked"))),
        (o.onsuccess = () => {
          let a = o.result;
          e({
            read: (i) =>
              new Promise((f, d) => {
                let m = a.transaction(i).objectStore(i).getAll();
                ((m.onsuccess = () => f(m.result)),
                  (m.onerror = () => d(m.error)));
              }),
            write: (i, f = {}) =>
              new Promise((d, m) => {
                let g = a.transaction(
                  [...new Set([...Object.keys(i), ...Object.keys(f)])],
                  "readwrite",
                );
                ((g.oncomplete = () => d()), (g.onabort = () => m(g.error)));
                for (let [S, k] of Object.entries(i))
                  for (let M of k) g.objectStore(S).put(M);
                for (let [S, k] of Object.entries(f))
                  for (let M of k) g.objectStore(S).delete(M);
              }),
          });
        }));
    });
  }
  function lo(e, t = Date.now()) {
    return ["Closed", "Declined"].includes(e.stage)
      ? "closed"
      : e.when
        ? new Date(e.when).getTime() < t
          ? "due"
          : "upcoming"
        : "unscheduled";
  }
  function cl(e, t, o) {
    if (!t) return null;
    let a = new Date(t).getTime();
    return (
      e.find(
        (r) =>
          r.id !== o &&
          r.when &&
          lo(r) !== "closed" &&
          Math.abs(new Date(r.when).getTime() - a) < 18e5,
      ) || null
    );
  }
  function ml(e) {
    return e.map((t) => {
      let o = t.info,
        a = [
          o.maintenance && Pt(o.maintenance) + " upkeep per month",
          o.kind === "Rent" && o.deposit && Pt(o.deposit) + " deposit",
          o.fees && Pt(o.fees) + " other fees",
        ].filter(Boolean);
      return [
        Xe(t) + (t.demo ? " (illustrative sample)" : ""),
        t.home.place + (!t.home.apt && o.unit ? " \xB7 " + o.unit : ""),
        [o.kind, so(t, !0), o.status, o.available && "From " + o.available]
          .filter(Boolean)
          .join(" \xB7 "),
        [
          ro(t) + " bed",
          ut(t).length + " bath",
          o.carpet ? o.carpet + " ft\xB2 carpet" : "",
          o.parking ? o.parking + " parking" : "",
          o.furnishing !== "Unspecified" && o.furnishing,
        ]
          .filter(Boolean)
          .join(" \xB7 "),
        a.join(" \xB7 "),
        o.features,
        o.description,
        o.ref && "Ref " + o.ref,
        [o.agent, o.company, o.phone, o.email].filter(Boolean).join(" \xB7 "),
      ].filter(Boolean).join(`
`);
    }).join(`

`);
  }
