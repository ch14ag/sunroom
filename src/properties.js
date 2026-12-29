  var Ra = {
      sx: 1,
      sy: 1,
      sz: 1,
      lat: 28.46,
      lon: 77.05,
      offset: 5.5,
      bearing: 180,
      photos: {},
    },
    ht = [
      { ...Ra, name: "Palm Residence", place: "Gurugram, India", apt: !1 },
      {
        ...Ra,
        name: "Aria Heights",
        place: "New Delhi, India",
        lat: 28.55,
        lon: 77.24,
        apt: !0,
        sx: 0.89,
        sz: 0.92,
        sy: 0.96,
        bearing: 165,
      },
      {
        ...Ra,
        name: "Neem Cottage",
        place: "Jaipur, India",
        lat: 26.91,
        lon: 75.79,
        apt: !1,
        cottage: !0,
        sx: 0.83,
        sz: 1.08,
        sy: 1.04,
        bearing: 205,
      },
      {
        ...Ra,
        name: "Lakeside Mansion",
        place: "Udaipur, India",
        lat: 24.58,
        lon: 73.68,
        apt: !1,
        wide: !0,
        sx: 1.24,
        sz: 1.16,
        sy: 1.08,
        bearing: 122,
      },
    ];
  var Da = SUNROOM_COVERS;
  var xt = (e) => !e.apt && !e.cottage,
    Ba = (e) => (e.apt ? 7 : e.cottage ? 1 : 2);
  function Nt(e, t) {
    return [
      ...(e.apt
        ? ["Living room", "Kitchen", "Bedroom 1", "Bedroom 2"]
        : t
          ? ["Lounge", "Bedroom 2", "Bedroom 3", "Bedroom 4"]
          : e.wide
            ? ["Living room", "Bedroom 1", "Dining room", "Kitchen"]
            : ["Living room", "Dining room", "Bedroom 1", "Kitchen"]),
      t && !e.apt ? "Hall" : "Foyer",
      "Bathroom",
      e.apt || t ? "Balcony" : e.wide ? "Pool terrace" : "Porch",
    ];
  }
  function _o(e, t) {
    return e.cottage
      ? {
          wall: "#f3e2c3",
          wallMat: 15,
          floor: "#b9704e",
          floorMat: 7,
          wood: 8474675,
          trim: 3757894,
          slat: 5649182,
          rug: 11831891,
          linen: 14993300,
          frame: 6899248,
        }
      : e.wide
        ? {
            wall: "#e7e0d6",
            wallMat: 0,
            floor: t ? "#987156" : "#dcd6c8",
            floorMat: t ? 8 : 13,
            wood: 6767151,
            trim: 3622471,
            slat: 3288361,
            rug: 3624790,
            linen: 9676195,
            frame: 2501933,
          }
        : e.apt
          ? {
              wall: "#eee8dc",
              wallMat: 0,
              floor: [
                "#cfb190",
                "#ad896b",
                "#e3cbb1",
                "#c6895d",
                "#c1aba3",
                "#cba479",
                "#a68e79",
              ][t],
              floorMat: 8,
              wood: 11495744,
              trim: 7492678,
              slat: 9787700,
              rug: 9863531,
              linen: 13879476,
              frame: 2434599,
            }
          : {
              wall: "#f5eee2",
              wallMat: 15,
              floor: t ? "#c3a47c" : "#d5b48d",
              floorMat: 8,
              wood: 11892803,
              trim: 5793865,
              slat: 8933419,
              rug: 6649169,
              linen: 15128759,
              frame: 3553585,
            };
  }
  function qs(e) {
    return e.cottage
      ? {
          Sofa: ["#63775a", 12],
          Armchair: ["#bb5939", 12],
          Table: ["#87552d", 1],
          Chair: ["#a76c38", 1],
          Bed: ["#ae5639", 17],
          Counter: ["#6a795f", 1],
          Island: ["#586b53", 1],
          Sink: ["#6a795f", 1],
          Wardrobe: ["#996839", 1],
          "Coffee table": ["#9e6436", 8],
          "TV unit": ["#71492b", 1],
          Nightstand: ["#935835", 1],
          Plant: ["#af5937", 15],
        }
      : e.wide
        ? {
            Sofa: ["#23535b", 16],
            Armchair: ["#b58355", 16],
            Chair: ["#234751", 16],
            Table: ["#e3d4bc", 13],
            Bed: ["#305968", 12],
            Counter: ["#44352e", 1],
            Island: ["#283739", 0],
            Wardrobe: ["#674833", 1],
            "TV unit": ["#523326", 1],
            Nightstand: ["#61442e", 1],
            Plant: ["#454541", 2],
          }
        : e.apt
          ? {}
          : {
              Sofa: ["#e6dac4", 12],
              Armchair: ["#688060", 12],
              Chair: ["#69775f", 12],
              Bed: ["#8a9467", 12],
              Island: ["#526d55", 1],
              Plant: ["#dfb88c", 15],
            };
  }
  var St = { bottom: 2.64, top: -1.42, half: 0.51, n: 19 };
  function _t(e, t, o) {
    return xt(e) && Math.abs(t) < St.half && o > St.top && o < St.bottom;
  }
  function Oo(e, t, o, a) {
    return _t(e, o, a)
      ? (3.4 * e.sy * (St.bottom - a)) / (St.bottom - St.top)
      : 3.4 * t * e.sy;
  }
  function Js(e, t, o, a, r, s) {
    if (!xt(e)) return !0;
    let { bottom: i, top: f, half: d } = St,
      m = _t(e, o, a);
    return _t(e, r, s)
      ? Math.abs(o) > d - 0.16
        ? !1
        : m
          ? !0
          : a <= f || a >= i
      : m
        ? Math.abs(o) < d - 0.16 && (t === 0 ? s >= i : s <= f)
        : !(
            Math.abs(o) < d + 0.16 &&
            a > f - 0.12 &&
            a < i + 0.12 &&
            (Math.abs(o) >= d - 0.16 || (t === 0 ? a < i : a > f))
          );
  }
  function Zs({
    upper: e,
    sliced: t,
    box: o,
    pole: a,
    wood: r,
    frame: s,
    wide: i,
  }) {
    let { bottom: f, top: d, half: m, n: g } = St,
      S = (f - d) / g,
      k = i ? 11900254 : s;
    if (!e || t) {
      for (let M = 0; M < g; M++) {
        let P = f - (M + 0.5) * S,
          B = t
            ? e
              ? -0.024 - (g - 1 - M) * 0.012
              : 0.068 * (M + 1)
            : ((M + 1) * 3.4) / g,
          $ = t ? (e ? 0.014 : 0.068) : 3.4 / g;
        if (
          (o(0, B - $, P, 2 * m, $, S + 0.001, r, 8),
          o(
            0,
            B - 0.028,
            P + S * 0.43,
            2 * m + 0.012,
            0.03,
            0.032,
            i ? k : 15188889,
            14,
          ),
          !e && M % 2 === 0)
        )
          for (let ae of [-1, 1])
            o(ae * (m - 0.019), B, P, 0.033, t ? 0.22 : 0.81, 0.033, k, 14);
      }
      if (!e && !t)
        for (let M of [-1, 1])
          a(
            [M * (m - 0.019), 0.937, f],
            [M * (m - 0.019), 4.255, d],
            0.034,
            0.034,
            r,
            1,
            10,
          );
    }
    if (e) {
      for (let M of [-1, 1]) {
        for (let P = 0; P < 10; P++)
          o(M * m, 0, d + ((f - d) * P) / 9, 0.034, 0.91, 0.034, k, 14);
        (o(M * m, 0.9, (d + f) / 2, 0.062, 0.062, f - d + 0.06, r, 1),
          o(M * m, 0.01, (d + f) / 2, 0.018, 0.89, f - d, 10665924, 5));
      }
      (o(0, 0.9, f, 2 * m, 0.065, 0.066, r, 1),
        o(0, 0.01, f, 2 * m, 0.89, 0.02, 10075851, 5));
    }
  }
  function Xs(e, t) {
    (e(0, -0.275, 8.06, 14.38, 0.222, 4.12, 14272421, 7),
      e(3.76, -0.058, 8.09, 6.26, 0.05, 3.8, 15789537, 13),
      e(3.76, -0.012, 8.09, 5.93, 0.022, 3.45, 2727850, 11));
    for (let o = 0; o < 3; o++)
      e(1 + o * 0.22, 0.012, 8.09, 0.18, 0.012, 3.42, 8310989, 7);
    e(0, -0.16, 8.06, 14.38, 0.147, 4.12, 12954758, 7);
  }
  var $o = {
      Sofa: [2.18, 0.92, 0.9],
      Armchair: [0.85, 0.86, 0.85],
      Bed: [1.55, 2.03, 1.1],
      Wardrobe: [1.5, 0.6, 2.1],
      Nightstand: [0.52, 0.46, 0.55],
      Table: [1.55, 0.9, 0.76],
      Chair: [0.49, 0.52, 0.91],
      Desk: [1.2, 0.6, 0.75],
      "Coffee table": [1.05, 0.62, 0.41],
      Plant: [0.53, 0.53, 1.25],
      "TV unit": [2.2, 0.43, 1.65],
      Bookshelf: [1.15, 0.38, 2.12],
      Counter: [1.6, 0.76, 0.91],
      Island: [1.8, 0.87, 0.95],
      Chimney: [0.85, 0.54, 0.89],
      Fridge: [0.82, 0.72, 1.88],
      Oven: [0.61, 0.62, 0.89],
      Washer: [0.61, 0.62, 0.86],
      Stove: [0.75, 0.66, 0.9],
      Sink: [0.95, 0.72, 0.91],
    },
    ea = {
      Matte: 0,
      Linen: 12,
      Oak: 1,
      Walnut: 8,
      Marble: 13,
      Steel: 14,
      Plaster: 15,
      Leather: 16,
      Wool: 17,
      Stone: 2,
      Tile: 7,
    },
    Ks = {
      Bed: ["#728b83", 12],
      Sofa: ["#d4c5ad", 12],
      Armchair: ["#905a3d", 16],
      Chair: ["#4c6561", 12],
      Plant: ["#bda389", 15],
      "Coffee table": ["#e6d6bd", 13],
      Island: ["#405551", 0],
      Chimney: ["#464746", 14],
      Fridge: ["#919693", 14],
      Oven: ["#454346", 14],
      Stove: ["#4d5657", 14],
      Washer: ["#f4f3ec", 0],
      Sink: ["#abc2bc", 0],
    },
    Mo = (e) => ({
      color: e.color || Ks[e.type]?.[0] || "#ae7450",
      mat: e.mat ?? Ks[e.type]?.[1] ?? 1,
    }),
    Ht = (e) => (e.type === "Chimney" ? (e.base ?? 1.61) : 0),
    Ys = (e, t) => Ht(e) < Ht(t) + t.h - 1e-5 && Ht(t) < Ht(e) + e.h - 1e-5;
  function ta(e, t, o) {
    let { sx: a, sy: r, sz: s } = e,
      i = [],
      f = qs(e);
    function d(m, g, S, k, M, P, B = 0, $) {
      let ae = {
        type: m,
        x: g * a,
        z: S * s,
        w: k * a,
        d: M * s,
        h: P * r,
        turn: B,
      };
      if (
        (m === "Chimney" && (ae.base = 1.65 * r), $ && (ae.color = $), f[m])
      ) {
        let [D, O] = f[m];
        ((ae.color = D),
          (ae.mat = O),
          m === "Bed" &&
            t.endsWith("2") &&
            (ae.color = e.wide ? "#ad876a" : "#af8054"));
      }
      i.push(ae);
    }
    if (t.startsWith("Bed")) {
      d(
        "Bed",
        1.44,
        0.24,
        2.25,
        2.23,
        1.18,
        0,
        t.endsWith("2") ? "#a87458" : "#577877",
      );
      for (let m of [1.02, 3.88]) d("Nightstand", m, 0.255, 0.39, 0.46, 0.57);
      (o === 2
        ? d("Wardrobe", 0.08, 1.995, 0.535, 1.84, 2.38, 3, "#cfb394")
        : d("Wardrobe", 1.22, 3.49, 2.52, 0.51, 2.38, 2, "#cfb394"),
        d("Plant", 3.73, 2.77, 0.45, 0.51, 1.47));
    } else if (t === "Kitchen")
      (d("Fridge", 0.15, 0.22, 0.82, 0.74, 2.02),
        d("Counter", 1, 0.22, 0.92, 0.74, 0.92),
        d("Stove", 1.94, 0.22, 0.97, 0.74, 0.92),
        d("Chimney", 1.96, 0.22, 0.93, 0.56, 1.14),
        d("Oven", 2.93, 0.22, 0.68, 0.74, 0.92),
        d("Sink", 3.63, 0.22, 1.23, 0.74, 0.92),
        d("Island", 1.51, 2.01, 2.15, 0.88, 0.97),
        d("Chair", 1.76, 3.02, 0.48, 0.48, 0.98, 2),
        d("Chair", 2.9, 3.02, 0.48, 0.48, 0.98, 2));
    else if (t === "Dining room") {
      d("Table", 1.61, 1.55, 1.94, 1.06, 0.78);
      for (let m of [1.85, 2.81])
        (d("Chair", m, 0.89, 0.52, 0.55, 0.94),
          d("Chair", m, 2.72, 0.52, 0.55, 0.94, 2));
      (d("Chair", 0.97, 1.83, 0.53, 0.51, 0.94, 3),
        d("Chair", 3.66, 1.83, 0.53, 0.51, 0.94, 1),
        d("Plant", 0.13, 3.28, 0.57, 0.59, 1.52),
        e.cottage || d("Bookshelf", 2.1, 0.05, 1.79, 0.36, 2.11));
    } else {
      if ((d("Sofa", 1.05, 2.79, 2.98, 1.08, 1.01, 2), t === "Lounge"))
        return (
          (i[0].color = e.wide ? "#a27658" : "#7e8f6b"),
          d("Desk", 0.28, 0.08, 1.35, 0.54, 0.76),
          d("Chair", 0.79, 0.69, 0.5, 0.48, 0.94, 2),
          d("Bookshelf", 1.94, 0.04, 1.76, 0.36, 2.26),
          d("Coffee table", 1.94, 1.56, 1.17, 0.66, 0.42),
          d("Plant", 0.25, 3.23, 0.65, 0.56, 1.6),
          i
        );
      (d("TV unit", 1.06, 0.04, 2.81, 0.44, 1.95),
        d("Coffee table", 1.89, 1.43, 1.28, 0.74, 0.43),
        d("Armchair", 0.3, 1.38, 0.84, 0.84, 0.88, 3),
        d("Plant", 0.18, 0.12, 0.65, 0.63, 1.49),
        d("Nightstand", 0.32, 3.02, 0.55, 0.53, 0.58, 2));
    }
    return i;
  }
  function Mt(e, t, o = 0) {
    let a = e.sx,
      r = e.sz,
      [s, i, f, d] = [
        [-6.845, -1.68, 0.25, 4.37],
        [-6.845, -1.68, -4.37, 0.09],
        [1.68, 6.845, 0.25, 4.37],
        [1.68, 6.845, -4.37, 0.09],
        [-1.52, 1.52, -2.29, 4.34],
        [-1.52, 1.52, -4.395, -2.43],
        [-6.82, 6.82, 4.58, e.wide && o === 0 ? 10.1 : 5.98],
      ][t];
    return { x: s * a, z: f * r, w: (i - s) * a, d: (d - f) * r };
  }
  function oa(e, t) {
    let o = Mt(e, t),
      a = t < 2,
      r = t % 2 === 1,
      s = (r ? -1.34 : 1.34) * e.sz - o.z,
      i = Math.min(0.98 * e.sx, Math.max(0.76, 0.55 * e.sx + 0.21)),
      f = [
        {
          x: a ? o.w - i : 0,
          z: s - 0.59 * e.sz,
          w: i,
          d: 1.18 * e.sz,
          type: "Entry",
        },
      ],
      d = (m, g, S, k) =>
        f.push({
          x: m * e.sx - o.x,
          z: g * e.sz - o.z,
          w: (S - m) * e.sx,
          d: (k - g) * e.sz,
          type: "Trim",
        });
    (e.cottage && t === 1 && d(-5.31, -0.52, -3.17, 0.09),
      a
        ? d(-6.845, r ? -4.37 : 4.34, -6.515, r ? -4.34 : 4.37)
        : d(6.515, r ? -4.37 : 4.34, 6.845, r ? -4.34 : 4.37),
      r && (a ? d(-1.865, -4.37, -1.68, -4.36) : d(1.68, -4.37, 1.865, -4.36)));
    for (let m of a ? [-6.61, -2.58] : [1.765, 5.61])
      d(m, r ? -4.37 : 4.19, m + 0.79, r ? -4.19 : 4.37);
    return f;
  }
  var Qs = (e, t) =>
    e.x < t.x + t.w - 1e-6 &&
    e.x + e.w > t.x + 1e-6 &&
    e.z < t.z + t.d - 1e-6 &&
    e.z + e.d > t.z + 1e-6;
  function mo(e, t, o, a) {
    if (
      !e ||
      ![e.x, e.z, e.w, e.d, e.h].every(Number.isFinite) ||
      Math.min(e.w, e.d, e.h) < 0.1
    )
      return "Enter positive dimensions of at least 10 cm.";
    if (Ht(e) < 0) return "Enter a mounting height above the floor.";
    if (Ht(e) + e.h > o.height + 1e-5) return "Taller than the ceiling.";
    if (e.w > o.w + 1e-5 || e.d > o.d + 1e-5)
      return "Larger than the room. Rotate or resize it.";
    if (
      e.x < -1e-5 ||
      e.z < -1e-5 ||
      e.x + e.w > o.w + 1e-5 ||
      e.z + e.d > o.d + 1e-5
    )
      return "Extends outside the room.";
    for (let s of a)
      if (Qs(e, s))
        return s.type === "Entry"
          ? "Move it clear of the doorway."
          : "Overlaps a fixed feature.";
    let r = t.find((s) => s !== e && Ys(s, e) && Qs(s, e));
    return r ? "Overlaps the " + r.type.toLowerCase() + "." : "";
  }
  function _s(e, t, o, a) {
    let r = [e.x, o.w - e.x - e.w, e.z, o.d - e.z - e.d];
    for (let s of [...t, ...a])
      s === e ||
        !Ys(e, s) ||
        (s.z < e.z + e.d &&
          s.z + s.d > e.z &&
          (s.x + s.w <= e.x + 1e-5 && (r[0] = Math.min(r[0], e.x - s.x - s.w)),
          s.x >= e.x + e.w - 1e-5 && (r[1] = Math.min(r[1], s.x - e.x - e.w))),
        s.x < e.x + e.w &&
          s.x + s.w > e.x &&
          (s.z + s.d <= e.z + 1e-5 && (r[2] = Math.min(r[2], e.z - s.z - s.d)),
          s.z >= e.z + e.d - 1e-5 && (r[3] = Math.min(r[3], s.z - e.z - e.d))));
    return r.map((s) => Math.max(0, s));
  }
  function $s(e, t, o, a) {
    let [r, s, i] = $o[e],
      f = {
        type: e,
        w: r,
        d: s,
        h: i,
        turn: 0,
        x: (o.w - r) / 2,
        z: (o.d - s) / 2,
      };
    if (
      (e === "Chimney" && (f.base = Math.min(1.62, o.height - i)),
      !mo(f, t, o, a))
    )
      return f;
    for (let d = 0; d <= Math.ceil((o.d - s) * 20); d++)
      for (let m = 0; m <= Math.ceil((o.w - r) * 20); m++)
        if (
          ((f.x = Math.min(m / 20, o.w - r)),
          (f.z = Math.min(d / 20, o.d - s)),
          !mo(f, t, o, a))
        )
          return f;
    return (
      (f.x = Math.max(0, (o.w - r) / 2)),
      (f.z = Math.max(0, (o.d - s) / 2)),
      f
    );
  }
  function el(e, t) {
    let o = {},
      a = [];
    for (let [r, s] of Object.entries(e.layouts || {})) {
      let i = +r.split("-")[1],
        f = { ...Mt(t, i), height: 3.105 * t.sy },
        d = oa(t, i);
      s.some((m) => mo(m, s, f, d)) ? a.push(r) : (o[r] = structuredClone(s));
    }
    return { layouts: o, skipped: a };
  }
