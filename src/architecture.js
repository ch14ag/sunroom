  function Wa(e, t, o = !1) {
    let { apt: a, sx: r, sz: s, sy: i } = t,
      f = Ba(t),
      d = _o(t, 0),
      { wood: m, slat: g, frame: S, trim: k } = d,
      M = Array.from({ length: f * 4 }, () => []),
      P = 4124,
      B = () => (P = (Math.imul(1664525, P) + 1013904223) >>> 0) / 4294967296,
      $ = new Float32Array(e.memory.buffer, e.mesh(), 56e4 * 15),
      ae = new Uint32Array($.buffer, $.byteOffset, $.length),
      D = 0,
      O = 0,
      V = 0,
      Q = [],
      Se = Array.from({ length: f * 4 }, () => []),
      ke = [],
      q = 0,
      N = {},
      X = 15657180,
      I = 16381417,
      Pe = 16777215,
      Le = 2434599,
      K = 7433833,
      Z = 4471091,
      te = 3487030,
      A = 16774608,
      C = 13879476;
    function v(b, L, l, n, w = 0) {
      if ((o && w === 5 && ((w = 10), (n = 4285042)), O >= 21 && O <= 27)) {
        if (Math.min(b[1], L[1], l[1]) > 1.53) return;
        for (let h of [b, L, l])
          (($[D++] = h[0] * r),
            ($[D++] = (Math.min(h[1], 1.53) + V) * i),
            ($[D++] = h[2] * s));
        ((ae[D++] = n), (ae[D++] = w), (ae[D++] = O), (D += 3));
        return;
      }
      for (let h of [b, L, l])
        (($[D++] = h[0] * r), ($[D++] = (h[1] + V) * i), ($[D++] = h[2] * s));
      ((ae[D++] = n), (ae[D++] = w), (ae[D++] = O), (D += 3));
    }
    function c(b, L, l, n, w, h) {
      (v(b, L, l, w, h), v(b, l, n, w, h));
    }
    function p(b, L, l, n, w, h, R, x = 0, T = !1) {
      if (
        (N.wall &&
          x === 0 &&
          R === X &&
          w >= 0.13 &&
          O > 0 &&
          O < 30 &&
          ((R = parseInt(N.wall.slice(1), 16)), (x = N.wallMat ?? 15)),
        O >= 21 && O <= 27)
      ) {
        if (L >= 1.53) return;
        w = Math.min(1.53 - L, w);
      }
      let Y = b - n / 2,
        _ = b + n / 2,
        we = L + w,
        se = l - h / 2,
        Ce = l + h / 2,
        Be = [Y, L, se],
        Ne = [_, L, se],
        Ge = [_, L, Ce],
        nt = [Y, L, Ce],
        de = [Y, we, se],
        Re = [_, we, se],
        ze = [_, we, Ce],
        Oe = [Y, we, Ce];
      (c(Be, Ne, Ge, nt, R, x),
        c(de, Re, ze, Oe, R, x),
        c(Be, Ne, Re, de, R, x),
        c(Ge, nt, Oe, ze, R, x),
        c(Be, nt, Oe, de, R, x),
        c(Ne, Ge, ze, Re, R, x),
        T && O < 20 && Q.push([Y * r, _ * r, se * s, Ce * s, q]));
    }
    function F(b, L, l, n, w, h = 0, R = 8) {
      let x = L[0] - b[0],
        T = L[1] - b[1],
        Y = L[2] - b[2],
        _ = Math.hypot(x, T, Y),
        we = Math.hypot(x, Y),
        se = we ? Y / we : 1,
        Ce = we ? -x / we : 0,
        Be,
        Ne;
      for (let Ge = 0; Ge <= R; Ge++) {
        let nt = Math.sin((Ge * 6.283185) / R),
          de = Math.cos((Ge * 6.283185) / R),
          Re = de * se + (nt * Ce * T) / _,
          ze = (nt * we) / _,
          Oe = Ce * de - (nt * se * T) / _,
          et = [b[0] + Re * l, b[1] + ze * l, b[2] + Oe * l],
          Qe = [L[0] + Re * n, L[1] + ze * n, L[2] + Oe * n];
        (Ge && (c(Be, Ne, Qe, et, w, h), n > 0.018 && v(Ne, Qe, L, w, h)),
          (Be = et),
          (Ne = Qe));
      }
    }
    let H = (b, L, l, n, w, h, R = n, x = 0, T = 14) =>
      F([b, L, l], [b, L + w, l], n, R, h, x, T);
    function E(b, L, l, n, w, h, R = !1) {
      let x = R
        ? [2242853, 3426600, 4412451, 2506277, 6780217]
        : [4351791, 6718513, 6850627, 7968827, 9677384, 4086574];
      for (let T = 0; T < h; T++) {
        let Y = B() * 6.28,
          _ = B() * 2 - 1,
          we = Math.sqrt(1 - _ * _) * n * (0.4 + 0.6 * B()),
          se = b + Math.cos(Y) * we,
          Ce = L + _ * w,
          Be = l + Math.sin(Y) * we,
          Ne = n * (0.075 + B() * 0.155),
          Ge =
            x[
              Math.floor(
                Math.min(0.999, B() * 0.72 + (_ + 1) * 0.139) * x.length,
              )
            ],
          nt = T % 2 ? 1 : -1,
          de = [se - Ne, Ce - nt * Ne * 0.55, Be + Ne * B()],
          Re = [se + Ne, Ce + nt * Ne * 0.5, Be - Ne * B()],
          ze = Ne * (B() - 0.5),
          Oe = Ne * (0.5 + B()),
          et = Ne * (B() - 0.5);
        (v(de, Re, [se + ze, Ce + Oe, Be + et], Ge, 4),
          v(de, Re, [se - Ne * B(), Ce - Oe, Be - Ne * B()], Ge, 4));
      }
    }
    function W(b, L, l, n = 1, w = 11047032, h = 15, R = n, x = n) {
      let T = D;
      (H(b, L, l, n * 0.16, n * 0.4, w, n * 0.22, h, 12),
        H(b, L + n * 0.4, l, n * 0.18, 0.01, Z));
      for (let Y = 0; Y < 28; Y++) {
        let _ = Y * 2.4,
          we = n * (0.14 + B() * 0.33),
          se = n * (0.24 + B() * 0.58),
          Ce = Math.cos(_),
          Be = Math.sin(_),
          Ne = [b, L + 0.39 * n, l],
          Ge = [
            b + we * Ce * 0.42,
            L + 0.4 * n + se * 0.75,
            l + we * Be * 0.42,
          ],
          nt = [b + we * Ce, L + 0.4 * n + se, l + we * Be],
          de = n * 0.09,
          Re = [Ge[0] - de * Be, Ge[1] - 0.04, Ge[2] + de * Ce],
          ze = [Ge[0] + de * Be, Ge[1] - 0.04, Ge[2] - de * Ce];
        (c(Ne, Re, nt, Ge, 4810285, 4), c(Ne, ze, nt, Ge, 6522168, 4));
      }
      if (R !== n || x !== n)
        for (let Y = T; Y < D; Y += 15)
          for (let _ = Y; _ < Y + 9; _ += 3)
            (($[_] = b * r + (($[_] - b * r) * R) / n),
              ($[_ + 2] = l * s + (($[_ + 2] - l * s) * x) / n));
    }
    function j(b, L, l) {
      O = 100 + Math.round((Math.atan2(b * r, L * s) + Math.PI) * 1e3);
      let n = [b, -0.3, L],
        w = [b + 0.17, l * 0.55, L + 0.17];
      F(n, w, l * 0.025, l * 0.014, 4931632);
      for (let h = 0; h < 12; h++) {
        let R = h * 2.4,
          x = l * (0.12 + B() * 0.23),
          T = [
            b + Math.cos(R) * x,
            l * (0.64 + B() * 0.29),
            L + Math.sin(R) * x,
          ];
        F(
          [b + 0.1, l * (0.3 + 0.22 * B()), L],
          T,
          l * 0.011,
          0.025,
          4668976,
          0,
          5,
        );
        for (let Y = 0; Y < 4; Y++) {
          let _ = [
            T[0] + (B() - 0.5) * l * 0.26,
            T[1] + B() * l * 0.2,
            T[2] + (B() - 0.5) * l * 0.25,
          ];
          (F(T, _, 0.045, 0.009, 4865070, 0, 4),
            E(..._, l * 0.14, l * 0.15, a ? 46 : 65, (h + Y) % 4 != 0));
        }
      }
      O = 0;
    }
    function ie(b, L, l, n = !1, w = !1) {
      let h = (T, Y, _, we, se, Ce, Be, Ne = 0) =>
          n
            ? p(b + _, Y, L + T, Ce, se, we, Be, Ne)
            : p(b + T, Y, L + _, we, se, Ce, Be, Ne),
        R = w ? 1.35 : t.cottage ? 0.68 : 0.08;
      (h(0, 0, 0, l, R, 0.18, X),
        h(0, R, 0, l, 2.91 - R, 0.021, 9943243, 5),
        h(0, 2.91, 0, l, 0.26, 0.18, X));
      for (let T of [R, 2.85]) h(0, T, 0, l, 0.065, 0.16, S);

      if (
        (t.cottage &&
          (h(0, 1.92, 0, l, 0.054, 0.14, S),
          h(0, R - 0.071, 0, l + 0.05, 0.086, 0.24, m, 1)),
        !w && l > 3 && !t.empty && !o)
      ) {
        h(0, 2.97, (L > 0 ? -1 : 1) * 0.21, l, 0.042, 0.045, 9070920, 14);
        for (let T of [1, -1])
          for (let Y = 0; Y < 40; Y++) {
            let _ = Y / 40,
              we = (Y + 1) / 40,
              se = (Ce, Be) => [
                b + T * (l / 2 - 0.105 - Ce * 0.63),
                Be,
                L +
                  (L > 0 ? -1 : 1) *
                    (0.19 + 0.041 * Math.cos(31.41 * Ce) + (0.014 * Be) / 3),
              ];
            c(
              se(_, 0.02),
              se(we, 0.02),
              se(we, 2.98),
              se(_, 2.98),
              t.cottage ? 15853514 : t.wide ? 12432804 : 14009262,
              12,
            );
          }
      }
    }
    function ne(b, L, l, n) {
      (p(b, 0, L, l, 1.04, n, 11256785, o ? 18 : 5),
        p(b, 1.035, L, l + 0.012, 0.032, n + 0.012, te),
        p(b, 0.015, L, l, 0.045, n, te));

    }
    function re(b, L, l, n, w) {
      (p(b, L, l, n, w, 0.09, Le),
        p(b, L + 0.028, l + 0.052, n - 0.055, w - 0.056, 0.02, 1581868));
    }
    function Ae(b, L, l, n, w, h = 1) {
      (p(b, L, l, n, w, 0.055, Z),
        p(b, L + 0.04, l + 0.04 * h, n - 0.08, w - 0.08, 0.035, 14931388));
      let R = [12083511, 12885343, 4020822, 8804149];
      for (let x = 0; x < 3; x++) {
        let T = b + n * (x - 1) * 0.19,
          Y = L + w * (x === 1 ? 0.61 : 0.37),
          _ = n * (x == 1 ? 0.235 : 0.18),
          we = l + (0.061 + 0.004 * x) * h;
        for (let se = 0; se < 28; se++) {
          let Ce = (se * 6.284) / 28,
            Be = Ce + 0.225;
          v(
            [T, Y, we],
            [T + _ * Math.cos(Ce), Y + _ * Math.sin(Ce), we],
            [T + _ * Math.cos(Be), Y + _ * Math.sin(Be), we],
            R[x],
          );
        }
      }
    }
    function ge(b, L) {
      if (t.cottage && L < 4.45) {
        let l = 5.836 - (Math.abs(b) * 2.45) / 7.72;
        (H(b, 3.11, L, 0.014, l - 3.1, Le, 0.014, 14, 6),
          H(b, 3.08, L, 0.23, 0.2, 11040333, 0.067, 14),
          H(b, 3.057, L, 0.223, 0.026, m, 0.232, 1));
      }
      (H(b, 3.07, L, 0.125, 0.055, Le),
        H(b, 3.055, L, 0.097, 0.02, A, 0.098, 6));
    }
    function ve(b, L, l, n) {
      (p(b, 0.004, L, l, 0.017, 0 + n, d.rug, 17),
        p(b, 0.023, L, l - 0.1, 0.009, n - 0.1, d.linen, 17));
      for (let w = -2; w <= 2; w++)
        p(b + 0.19 * w, 0.034, L, 0.018, 0.002, n - 0.2, 11375219);
    }
    function je(b) {
      for (let [L, l] of [
        [-4.5, -1.93],
        [-0.75, 0.74],
        [1.93, 4.5],
      ])
        p(b, 0, (L + l) / 2, 0.16, 3.18, l - L, X, 0, !0);
      for (let L of [-1.34, 1.34]) {
        p(b, 2.48, L, 0.17, 0.7, 1.23, X);
        for (let l of [-1, 1]) p(b, 0, L + l * 0.575, 0.2, 2.48, 0.054, m, 1);
        p(b, 2.42, L, 0.2, 0.08, 1.18, m);
      }
    }
    let z = [],
      oe = new Map();
    function ce(b, L) {
      return (l, n, w) => {
        let h = D / 15;
        if ((w(), o || D === h * 15)) return;
        let R = [q, b, L].join("/");
        oe.has(R) ||
          ((l.floor = q),
          (l.room = b),
          (l.mid += V * i),
          z.push(l),
          oe.set(R, l));
        let x = oe.get(R);
        if (O < 20)
          ((n.lo += V * i),
            (n.hi += V * i),
            (n.pose = n.target = 0),
            (n.ranges = []),
            (n.unit = x),
            x.panels.push(n));
        else {
          let T = l.panels.length;
          (l.panels.push(n), (n = x.panels[T]));
        }
        n.ranges.push({ first: h, last: D / 15, live: $.subarray(h * 15, D) });
      };
    }
    function xe(b, L) {
      if (t.empty || o) return;
      let l = t.layouts?.[q + "-" + b] ?? ta(t, L, b),
        n = Mt(t, b);
      for (let [w, h] of l.entries()) {
        let R = n.x + h.x + h.w / 2,
          x = n.z + h.z + h.d / 2;
        (O < 20 &&
          Ht(h) < 1.55 &&
          Q.push([R - h.w / 2, R + h.w / 2, x - h.d / 2, x + h.d / 2, q]),
          O < 20 &&
            Ht(h) < 0.19 &&
            Se[q * 4 + b].push([R, x, h.w / 2, h.d / 2]),
          mr(h, R, x, {
            sx: r,
            sy: i,
            sz: s,
            box: p,
            tri: v,
            plant: W,
            moving: ce(b, w),
            detail: l.length < 14 && D < 44e4 * 15,
          }));
        let T = R / r,
          Y = x / s;
        if (h.type === "Chimney") {
          let _ = (Ht(h) + h.h) / i,
            we = t.cottage
              ? 5.82 - ((Math.abs(T) + (h.w * 0.12) / r) * 2.45) / 7.72
              : 3.105;
          _ < we &&
            p(T, _, Y, (h.w * 0.24) / r, we - _, (h.d * 0.35) / s, te, 14);
        }
        if (
          (h.type === "Nightstand" &&
            h.h / i < 2.5 &&
            (O < 20 && M[q * 4 + b].push([T, h.h / i + 0.37, Y, 1]),
            H(T, h.h / i, Y, 0.073, 0.35, te),
            H(T, h.h / i + 0.26, Y, 0.176, 0.238, A, 0.123, 6)),
          h.type === "Island" && h.h / i < 1.9)
        ) {
          O < 20 && M[q * 4 + b].push([T, 1.94, Y, 2]);
          for (let _ of [-0.69, 0, 0.69])
            (H(T + _, 2.19, Y, 0.011, 0.99, Le),
              H(T + _, 2, Y, 0.189, 0.24, 12289347, 0.04, 14),
              H(T + _, 1.99, Y, 0.168, 0.015, A, 0.16, 6));
        }
        (h.type === "Coffee table" ||
          h.type === "Table" ||
          h.type === "Island") &&
          W(T, h.h / i + 0.001, Y, 0.34);
      }
      (l.some((w) => w.type === "Bed") &&
        (ve(b < 2 ? -4.26 : 4.26, b % 2 ? -2.18 : 2.48, 3.37, 2.69),
        Ae(b < 2 ? -4.26 : 4.26, 1.49, b % 2 ? -4.24 : 0.285, 1.5, 0.98)),
        l.some((w) => w.type === "Sofa") &&
          ve(b < 2 ? -4.26 : 4.26, b % 2 ? -2.02 : 2.27, 3.7, 2.66));
    }
    function me(b, L, l, n = 1) {
      let w = 1.17 / i;
      // Recessed switch surround, two bevels and a centre seam.
      p(L,w-.08,l+.047*n,.119,.157,.006,0x534e45,14);
      p(L,w-.073,l+.052*n,.106,.074,.012,0xdddcd3);
      p(L,w+.004,l+.052*n,.106,.071,.014,0xf6f4ec);
      (p(L, w - 0.105, l, 0.174, 0.21, 0.028, 3421233, 14),
        p(L, w - 0.095, l + 0.018 * n, 0.158, 0.19, 0.014, I),
        p(L, w - 0.072, l + 0.035 * n, 0.111, 0.148, 0.022, 14802645),
        p(L, w + 0.032, l + 0.061 * n, 0.062, 0.012, 0.005, A, 20 + b),
        O < 20 &&
          ke.push({
            i: b,
            floor: q,
            sign: n,
            at: [L * r, (V + w) * i, (l + 0.062 * n) * s],
          }));
    }
    let Me;
    for (let b of o ? [!1] : [!1, !0])
      for (b && ((Me = P), (P = 4124)), q = 0; q < f; q++) {
        let w = function (x, T, Y, _, we, se, Ce) {
          if (!Ce) {
            p(0, x, 0, T, Y, _, we, se);
            return;
          }
          let { half: Be, bottom: Ne, top: Ge } = St;
          for (let nt of [-1, 1])
            p((nt * (T / 2 + Be)) / 2, x, 0, T / 2 - Be, Y, _, we, se);
          (p(0, x, (Ge - _ / 2) / 2, Be * 2, Y, _ / 2 + Ge, we, se),
            p(0, x, (Ne + _ / 2) / 2, Be * 2, Y, _ / 2 - Ne, we, se));
        };
        ((N = { ..._o(t, q), ...t.finishes?.[q] }),
          (V = q * 3.4),
          (O = q + 1 + (b ? 20 : 0)));
        let L = q > 0,
          l = !a,
          n = L || a,
          h = xt(t);
        if (
          (w(-0.25, 14.24, 0.23, 9.26, X, 0, h && L),
          w(
            -0.022,
            14,
            0.022,
            9,
            parseInt(N.floor.slice(1), 16),
            N.floorMat,
            h && L,
          ),
          h &&
            !o &&
            Zs({
              upper: L,
              sliced: b,
              box: p,
              pole: F,
              wood: m,
              frame: S,
              wide: t.wide,
            }),
          !L && t.wide && (Xs(p, m), !t.empty))
        )
          for (let x of [-4.65, -2.82]) {
            (p(x, 0, 8.1, 1.12, 0.25, 2.49, m, 1, !0),
              p(x, 0.25, 8.1, 1.08, 0.12, 2.44, I, 12),
              p(x, 0.37, 7.27, 0.97, 0.11, 0.53, 4223340, 12));
            for (let T = 0; T < 4; T++)
              p(x, 0.37, 8.84 + 0.06 * T, 1.06, 0.008, 0.029, 4223340, 12);
          }
        if (
          (p(0, -0.29, 5.16, 14.38, 0.286, 1.9, I),
          p(0, -0.018, 5.22, 14.32, 0.018, 1.71, 12827049, 7),
          n)
        ) {
          (ne(-4.32, 6, 5.41, 0.024),
            ne(4.32, 6, 5.41, 0.024),
            ne(0, 6, 3.24, 0.024));
          for (let x of [-1, 1]) ne(x * 7, 5.18, 0.025, 1.7);
        }
        for (let x of [-1, 1]) {

          // Carry facade details into the rooms, including the cutaway mesh.
          if(t.cottage){
            for(const side of [-1,1]){
              p(x*4.27,.11,.17+side*.094,5.12,.68,.024,0xa86b44,1);
              p(x*4.27,.79,.17+side*.102,5.15,.044,.044,m,1);

            }
            for(const z of [-4.3,.34,4.3])p(x*6.79,0,z,.104,3.17,.12,m,1);
          }else if(t.wide){
            p(x*6.827,.11,0,.03,2.99,2.79,0x61706c,13);

            p(x*4.26,2.94,.17,5.14,.092,.34,0x473e33,1);
            for(const side of [-1,1])p(x*4.26,2.929,.17+side*.144,5.09,.015,.026,A,6);
          }else if(!a){

            for(const z of [-1.4,1.4])p(x*6.817,.11,z,.046,3.02,.026,k,14);
          }
          let T = x * 6.95;
          p(T, 0, 0, 0.21, 3.16, 2.82, X);
          for (let _ of [-1, 1])
            (p(T, 0, _ * 4.01, 0.21, 3.16, 1.05, X),
              ie(T, _ * 2.47, 2.08, !0),
              p(x * 6.78, 0, _ * 4.44, 0.53, 3.17, 0.2, I));
          p(x * 1.64, 0, -4.46, 0.45, 3.17, 0.2, I);
          let Y = Nt(t, q)[x < 0 ? 1 : 3];
          if (Y.startsWith("Bed")) {
            p(x * 4.2, 0, -4.46, 2.84, 3.17, 0.19, X);
            for (let _ of [-1, 1]) ie(x * 4.2 + _ * 1.9025, -4.46, 0.965);
          } else ie(x * 4.2, -4.46, 4.77, !1, Y === "Kitchen");
          (je(x * 1.6),
            p(x * 4.27, 0, 0.17, 5.38, 3.16, 0.16, X, 0, !0),
            p(x * 4.27, 0.001, 0.17, 5.38, 0.106, 0.2, I));
          for (let [_, we] of [
            [-3.16, 2.45],
            [0.005, 1.43],
            [3.16, 2.45],
          ])
            p(x * 1.6, 0.001, _, 0.192, 0.106, we, I);
          p(x * 6.95, 0.001, 0, 0.252, 0.106, 2.82, I);
          for (let _ of [-2.1, 2.34])
            for (let we of [3.02, 5.65]) ge(we * x, _);
        }
        (p(0, 0, -4.48, 3.27, 3.16, 0.17, X),
          p(-1.06, 0, -2.36, 1.16, 3.17, 0.14, X, 0, !0),
          p(1.06, 0, -2.36, 1.16, 3.17, 0.14, X, 0, !0),
          p(0, 2.42, -2.36, 1, 0.75, 0.14, X),
          t.empty ||
            (p(1.463, 0, -2.99, 0.118, 1.22, 0.71, I, 13, !0),
            p(1.391, 0.85, -2.99, 0.025, 0.153, 0.224, te, 14),
            p(1.19, 0.16, -2.99, 0.45, 0.25, 0.405, Pe, 0, !0),
            H(0.969, 0.16, -2.99, 0.144, 0.25, Pe, 0.206, 0, 22),
            p(1.168, 0.41, -2.99, 0.41, 0.048, 0.42, I),
            H(0.966, 0.41, -2.99, 0.21, 0.048, I, 0.21, 0, 22),
            o
              ? p(0.77, 0, -4, 0.99, 0.87, 0.58, m, 1, !0)
              : (O < 20 &&
                  Q.push([0.275 * r, 1.265 * r, -4.29 * s, -3.71 * s, q]),
                mr(
                  {
                    type: "Vanity",
                    w: 0.99 * r,
                    d: 0.58 * s,
                    h: 0.87 * i,
                    color: "#" + m.toString(16).padStart(6, "0"),
                    turn: 0,
                    mat: 1,
                  },
                  0.77 * r,
                  -4 * s,
                  {
                    sx: r,
                    sy: i,
                    sz: s,
                    box: p,
                    tri: v,
                    plant: W,
                    moving: ce(5, 0),
                  },
                )),
            p(0.77, 0.87, -4, 1.05, 0.13, 0.64, Pe),
            p(0.77, 1.24, -4.36, 0.89, 1.22, 0.06, 9547185)),
          t.empty ||
            (p(-0.81, 0, -3.56, 1.16, 0.08, 1.51, K, 7),
            p(-0.21, 0, -3.65, 0.025, 2.32, 1.53, Pe, 5),
            H(-0.85, 2.48, -4.06, 0.17, 0.07, te),
            p(-0.85, 2.48, -4.26, 0.035, 0.05, 0.45, te)));
        for (let x of [-3.45, 0, 3.45]) (!h || L || x !== 0) && ge(0, x);
        if (h && !L) for (let x of [-1, 1]) ge(x, 0);
        (ie(-4.2, 4.46, 4.82), ie(4.08, 4.46, 4.63));
        for (let x of [-1, 1]) p(x * 1.64, 0, 4.46, 0.34, 3.17, 0.23, X);
        if (!n || a) {
          p(0, 2.79, 4.47, 3.31, 0.4, 0.27, m, 1);
          for (let x of [-1, 1])
            p(x * 1.21, 0, 4.47, 0.79, 2.8, 0.26, m, 1, !0);
          (p(-0.78, 0, 3.68, 0.095, 2.77, 1.58, g, 1, !0),
            p(-0.709, 0.93, 3.08, 0.055, 0.68, 0.05, te));
        } else {
          for (let x of [-1, 1]) ie(x * 1.128, 4.47, 0.9);
          p(0, 2.81, 4.47, 1.42, 0.36, 0.17, S);
        }
        if (
          (Nt(t, q)
            .slice(0, 4)
            .forEach((x, T) => xe(T, x)),
          me(0, -2.64, 0.257),
          me(2, 2.64, 0.257),
          me(1, -2.64, 0.082, -1),
          me(3, 2.64, 0.082, -1),
          me(4, 0.86, -2.28),
          me(5, -0.86, -2.44, -1),
          L && !a && p(0.988, 0, 4.474, 0.225, 3.16, 0.25, S, 14),
          me(6, 0.988, 4.612),
          ge(0, 5.12),
          !t.empty && !o && (W(1.1, 0, 2.95, 1.38), W(-5.94, 0, 5.12, 1.25)),
          t.cottage)
        ) {
          (p(-4.24, 0, -0.18, 1.99, 2.54, 0.5, 9924179, 2, !0),
            p(-4.24, 0, -0.245, 2.13, 0.135, 0.55, 12096368, 2),
            p(-4.24, 0.13, -0.445, 1.18, 0.79, 0.033, 2696224),
            p(-4.24, 0.965, -0.21, 2.13, 0.118, 0.605, m, 1),
            p(-4.24, 2.5, -0.18, 0.93, 2.88, 0.5, K, 2));
          for (let x = -2; x <= 2; x++)
            p(-4.24 + x * 0.198, 0.15, -0.485, 0.19, 0.12, 0.075, g, 1);
          for (let x of [-6.8, 6.8]) p(x, 0, 5.79, 0.35, 3.4, 0.35, m, 1, !0);
          for (let x of [-1, 1]) p(x * 3.9, 0, 5.93, 4.5, 0.34, 0.32, m, 1);
          for (let x of [-1.6, 1.6])
            (p(x, 3.05, 0.03, 0.21, 2.25, 9.05, X),
              p(x, 5.17, 0.03, 0.28, 0.12, 9.13, m, 1),
              p(x, 2.97, 0.03, 0.27, 0.21, 9.16, m, 1));
        }
        for (let x of [-1, 1]) {
          L || a
            ? p(7 * x, 0, 5.16, 0.35, 3.18, 2.03, I)
            : p(x * 6.86, 0, 4.88, 0.43, 3.18, 1.23, K, 2);
          for (let T of [2.54, 5.2]) ge(x * T, 5.26);
        }
        if (n) {

          if (
            (t.empty || p(4.37, 0, 5.61, 3.08, 0.44, 0.65, 12366756, 7),
            !t.empty)
          )
            for (let x = 0; x < 10; x++)
              E(3.05 + x * 0.29, 0.53, 5.63, 0.35, 0.27, o ? 9 : 76, x % 2);
          if (!t.empty)
            for (let x of [-4.51, -3.28]) {
              (p(x, 0.34, 5.08, 0.78, 0.15, 0.77, m, 1),
                p(x, 0.46, 4.78, 0.75, 0.53, 0.14, C));
              for (let T of [-0.31, 0.31])
                for (let Y of [-0.31, 0.31])
                  p(x + T, 0, 5.1 + Y, 0.05, 0.36, 0.05, Le);
            }
        }
        if (t.cottage) {
          for (let x of [-4.49, 0.17, 4.49])
            (v(
              [-7.06, 3.15, x],
              [7.06, 3.15, x],
              [0, 5.84, x],
              parseInt(N.wall.slice(1), 16),
              N.wallMat,
            ),
              p(0, 3.13, x, 14.19, 0.36, 0.25, m, 1));
          for (let x of [-3.98, -2.04, 0, 2.01, 4.06, 6.13]) {
            p(0, 3.16, x, 14.37, 0.19, 0.16, m, 1);
            for (let T of [-1, 1])
              F([0, 5.69, x], [7.51 * T, 3.29, x], 0.124, 0.105, m, 1, 8);
          }
          p(0, 5.57, 0.53, 0.26, 0.24, 11.9, m, 1);
        } else if (
          (w(3.105, 14.33, 0.052, 9.21, X, 0, h && !L),
          p(
            1.93,
            -0.02,
            5.03,
            1.18,
            3.4,
            1.3,
            t.wide ? 3556424 : 9336676,
            2,
            !0,
          ),
          p(1.93, 1.89, 5.71, 0.155, 0.49, 0.128, Le),
          p(1.93, 1.91, 5.78, 0.085, 0.45, 0.018, A, 6),
          n)
        ) {

          (p(-7.25, -0.26, 5.51, 0.57, 3.66, 2.05, I),
            p(-3.39, -0.25, 5.94, 8.3, 0.31, 1.23, I));
        }
        p(0, 3.095, 5.26, 14.28, 0.06, 1.75, m, 8);
      }
    ((N = {}), (P = Me), (V = 0), (O = f + 1));
    let fe = f * 3.4;
    if (t.cottage) {
      (p(-4.24, 5.37, -0.18, 1.18, 0.16, 0.78, g, 2),
        p(0, 3.24, 6.1, 15.1, 0.22, 0.21, m, 1));
      for (let b of [-4.98, 5.57])
        p(0, 3.165, b, 15.43, 0.24, b > 0 ? 2.04 : 0.96, m, 1);
      for (let b of [-1, 1]) p(b * 7.395, 3.165, 0.03, 0.652, 0.24, 9.1, m, 1);
      for (let b of [-1, 1]) {
        let L = [7.72 * b, fe, -5.45],
          l = [7.72 * b, fe, 6.58],
          n = [0, fe + 2.45, 6.58],
          w = [0, fe + 2.45, -5.45];
        // Use filtered roof detail for distant views instead of subpixel geometry.
        c(L, l, n, w, 12344888, o ? 32 : 2);
        if (o) continue;
        for (let h = 0; h < 68; h++)
          F(
            [0, fe + 2.46, h * 0.18 - 5.45],
            [7.72 * b, fe + 0.01, h * 0.18 - 5.45],
            0.046,
            0.046,
            10046770,
            0,
            5,
          );
      }
      for (let b of [-5.45, 6.58])
        v([-7.72, fe, b], [7.72, fe, b], [0, fe + 2.45, b], X);
    } else {
      (p(0, fe - 0.25, 0.47, 14.4, 0.35, 10.93, I),
        p(-3.38, fe - 0.32, 5.5, 8.33, 0.55, 2.07, I),
        p(-3.4, fe - 0.345, 5.48, 8, 0.035, 1.91, g, 8),
        p(4.89, fe - 0.22, 5.55, 4.92, 0.36, 1.45, X));
      for (let b of [-1, 1])
        (p(b * 7.07, fe + 0.09, 0.47, 0.19, 0.25, 10.93, I),
          p(0, fe + 0.09, 0.47 + b * 5.35, 14.22, 0.25, 0.19, I));
      if (t.wide) {
        p(-3.595, fe + 1.07, 2.27, 5.46, 0.15, 3.42, I);
        for (let b of [-6.18, -1.01])
          for (let L of [0.64, 3.9]) p(b, fe + 0.08, L, 0.16, 1.03, 0.19, k);
      } else {
        p(4.36, fe + 0.09, -2.68, 3.32, 0.77, 2.55, I);
        for (let b = 0; b < 5; b++)
          p(-5.7 + b * 0.98, fe + 0.11, -1.79, 0.92, 0.09, 2.81, 3889254, 14);
      }
    }
    if (o) return { count: D / 15, levels: f };
    if (
      ((O = 0),
      (q = -1),
      p(0, -0.65, 0, 165, 0.24, 165, 8560714, 3),
      p(0, -0.43, 0, 14.2, 0.203, 11.89, K, 2),
      !t.wide)
    )
      for (let b = 0; b < 3; b++)
        p(
          0,
          -0.4,
          6.34 + b * 0.49,
          3.34 + b * 0.18,
          0.33 - 0.12 * b,
          0.5,
          15128772,
          7,
        );
    for (let b = 0; b < 11; b++)
      p(0, -0.41, 8.15 + b * 1.17, 2.78, 0.06, 1.04, 13879478, 7);
    for (let b of [-1, 1]) {
      if (!t.wide) {
        p(b * 4.83, -0.4, 6.28, 5.4, 0.46, 1.16, K, 2);
        for (let L = 0; L < 14; L++) {
          let l = b * (2.28 + L * 0.39);
          (E(l, 0.31, 6.24, 0.51, 0.41, 115, !0),
            L % 3 === 0 && W(l, 0.02, 6.55, 0.61));
        }
        for (let L = 0; L < 15; L++)
          E(
            b * (2 + L * 0.44),
            -0.08,
            7.1 + 0.28 * B(),
            0.58,
            0.39,
            95,
            L % 3 == 0,
          );
      }
      for (let L = 0; L < 30; L++)
        E(b * (8 + B() * 2), 0.14, B() * 19 - 9, 0.96, 0.8, 64, L % 3 == 0);
      for (let L = t.wide ? 1 : 0; L < 4; L++) {
        let l = 8 + L * 3.42;
        (p(b * 1.89, -0.42, l, 0.125, 0.68, 0.125, Le),
          p(b * 1.89, 0.13, l, 0.13, 0.094, 0.13, A, 6));
        for (let n = 0; n < 4; n++)
          E(
            b * (2.24 + B() * 0.7),
            -0.26,
            l + B() * 0.64,
            0.39,
            0.32,
            60,
            n % 2,
          );
      }
      (j(b * 9.95, 5.35, 8.66),
        j(b * 11.82, -4, 10),
        j(b * (a ? 14 : 11.87), 11, a ? 6 : 8.3),
        j(b * 6, -11, 9),
        p(b * 14, -0.42, 0, 0.25, 2.1, 35, K, 2));
      for (let L = 0; L < 14; L++) {
        let l = b * (22 + B() * 17),
          n = B() * 59 - 31,
          w = 3 + B() * (a ? 24 : 8);
        ((O = 100 + Math.round((Math.atan2(l * r, n * s) + Math.PI) * 1e3)),
          p(l, -0.4, n, 5, w, 6, 13617856, 9),
          (O = 0));
      }
    }
    for (let b = 0; b < 5; b++) j(-14 + b * 7, 38 + B() * 4, 8);
    for (let b = 0; b < 2; b++)
      for (let L = 0; L < 10; L++)
        p(
          -30 + L * 6,
          -0.5,
          b ? 45 : -43,
          5,
          3 + B() * (a ? 19 : 9),
          6,
          12237233,
          9,
        );
    if (D > $.length) throw new Error("Scene capacity");
    e.init(D / 15);
    let ye = t.cottage ? 2 : xt(t) ? 1 : 0,
      Te = new Float32Array(e.memory.buffer, e.accents(), f * 32);
    (Te.fill(0),
      M.forEach((b, L) =>
        b.slice(0, 2).forEach((l, n) => Te.set(l, 8 * L + 4 * n)),
      ),
      e.bakeLights(r, i, s, f, ye));
    for (let b of z)
      for (let L of b.panels) for (let l of L.ranges) l.rest = l.live.slice();
    return {
      units: z,
      obstacles: Q,
      switches: ke,
      levelCount: f,
      items: Se,
      levels: f,
      count: D / 15,
      profile: ye,
    };
  }
