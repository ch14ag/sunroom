  var ii = Object.create;
  var Vs = Object.defineProperty;
  var ni = Object.getOwnPropertyDescriptor;
  var fi = Object.getOwnPropertyNames;
  var di = Object.getPrototypeOf,
    ui = Object.prototype.hasOwnProperty;
  var pi = (e, t) => () => (
    t || e((t = { exports: {} }).exports, t),
    t.exports
  );
  var ci = (e, t, o, a) => {
    if ((t && typeof t == "object") || typeof t == "function")
      for (let r of fi(t))
        !ui.call(e, r) &&
          r !== o &&
          Vs(e, r, {
            get: () => t[r],
            enumerable: !(a = ni(t, r)) || a.enumerable,
          });
    return e;
  };
  var mi = (e, t, o) => (
    (o = e != null ? ii(di(e)) : {}),
    ci(
      t || !e || !e.__esModule
        ? Vs(o, "default", { value: e, enumerable: !0 })
        : o,
      e,
    )
  );
  var zl = pi((El, hr) => {
    (function () {
      "use strict";
      var e = Math.PI,
        t = Math.sin,
        o = Math.cos,
        a = Math.tan,
        r = Math.asin,
        s = Math.atan2,
        i = Math.acos,
        f = e / 180,
        d = 1e3 * 60 * 60 * 24,
        m = 2440588,
        g = 2451545;
      function S(v) {
        return v.valueOf() / d - 0.5 + m;
      }
      function k(v) {
        return new Date((v + 0.5 - m) * d);
      }
      function M(v) {
        return S(v) - g;
      }
      var P = f * 23.4397;
      function B(v, c) {
        return s(t(v) * o(P) - a(c) * t(P), o(v));
      }
      function $(v, c) {
        return r(t(c) * o(P) + o(c) * t(P) * t(v));
      }
      function ae(v, c, p) {
        return s(t(v), o(v) * t(c) - a(p) * o(c));
      }
      function D(v, c, p) {
        return r(t(c) * t(p) + o(c) * o(p) * o(v));
      }
      function O(v, c) {
        return f * (280.16 + 360.9856235 * v) - c;
      }
      function V(v) {
        return (
          v < 0 && (v = 0),
          2967e-7 / Math.tan(v + 0.00312536 / (v + 0.08901179))
        );
      }
      function Q(v) {
        return f * (357.5291 + 0.98560028 * v);
      }
      function Se(v) {
        var c = f * (1.9148 * t(v) + 0.02 * t(2 * v) + 3e-4 * t(3 * v)),
          p = f * 102.9372;
        return v + c + p + e;
      }
      function ke(v) {
        var c = Q(v),
          p = Se(c);
        return { dec: $(p, 0), ra: B(p, 0) };
      }
      var q = {};
      q.getPosition = function (v, c, p) {
        var F = f * -p,
          H = f * c,
          E = M(v),
          W = ke(E),
          j = O(E, F) - W.ra;
        return { azimuth: ae(j, H, W.dec), altitude: D(j, H, W.dec) };
      };
      var N = (q.times = [
        [-0.833, "sunrise", "sunset"],
        [-0.3, "sunriseEnd", "sunsetStart"],
        [-6, "dawn", "dusk"],
        [-12, "nauticalDawn", "nauticalDusk"],
        [-18, "nightEnd", "night"],
        [6, "goldenHourEnd", "goldenHour"],
      ]);
      q.addTime = function (v, c, p) {
        N.push([v, c, p]);
      };
      var X = 9e-4;
      function I(v, c) {
        return Math.round(v - X - c / (2 * e));
      }
      function Pe(v, c, p) {
        return X + (v + c) / (2 * e) + p;
      }
      function Le(v, c, p) {
        return g + v + 0.0053 * t(c) - 0.0069 * t(2 * p);
      }
      function K(v, c, p) {
        return i((t(v) - t(c) * t(p)) / (o(c) * o(p)));
      }
      function Z(v) {
        return (-2.076 * Math.sqrt(v)) / 60;
      }
      function te(v, c, p, F, H, E, W) {
        var j = K(v, p, F),
          ie = Pe(j, c, H);
        return Le(ie, E, W);
      }
      q.getTimes = function (v, c, p, F) {
        F = F || 0;
        var H = f * -p,
          E = f * c,
          W = Z(F),
          j = M(v),
          ie = I(j, H),
          ne = Pe(0, H, ie),
          re = Q(ne),
          Ae = Se(re),
          ge = $(Ae, 0),
          ve = Le(ne, re, Ae),
          je,
          z,
          oe,
          ce,
          xe,
          me,
          Me = { solarNoon: k(ve), nadir: k(ve - 0.5) };
        for (je = 0, z = N.length; je < z; je += 1)
          ((oe = N[je]),
            (ce = (oe[0] + W) * f),
            (xe = te(ce, H, E, ge, ie, re, Ae)),
            (me = ve - (xe - ve)),
            (Me[oe[1]] = k(me)),
            (Me[oe[2]] = k(xe)));
        return Me;
      };
      function A(v) {
        var c = f * (218.316 + 13.176396 * v),
          p = f * (134.963 + 13.064993 * v),
          F = f * (93.272 + 13.22935 * v),
          H = c + f * 6.289 * t(p),
          E = f * 5.128 * t(F),
          W = 385001 - 20905 * o(p);
        return { ra: B(H, E), dec: $(H, E), dist: W };
      }
      ((q.getMoonPosition = function (v, c, p) {
        var F = f * -p,
          H = f * c,
          E = M(v),
          W = A(E),
          j = O(E, F) - W.ra,
          ie = D(j, H, W.dec),
          ne = s(t(j), a(H) * o(W.dec) - t(W.dec) * o(j));
        return (
          (ie = ie + V(ie)),
          {
            azimuth: ae(j, H, W.dec),
            altitude: ie,
            distance: W.dist,
            parallacticAngle: ne,
          }
        );
      }),
        (q.getMoonIllumination = function (v) {
          var c = M(v || new Date()),
            p = ke(c),
            F = A(c),
            H = 149598e3,
            E = i(t(p.dec) * t(F.dec) + o(p.dec) * o(F.dec) * o(p.ra - F.ra)),
            W = s(H * t(E), F.dist - H * o(E)),
            j = s(
              o(p.dec) * t(p.ra - F.ra),
              t(p.dec) * o(F.dec) - o(p.dec) * t(F.dec) * o(p.ra - F.ra),
            );
          return {
            fraction: (1 + o(W)) / 2,
            phase: 0.5 + (0.5 * W * (j < 0 ? -1 : 1)) / Math.PI,
            angle: j,
          };
        }));
      function C(v, c) {
        return new Date(v.valueOf() + (c * d) / 24);
      }
      ((q.getMoonTimes = function (v, c, p, F) {
        var H = new Date(v);
        F ? H.setUTCHours(0, 0, 0, 0) : H.setHours(0, 0, 0, 0);
        for (
          var E = 0.133 * f,
            W = q.getMoonPosition(H, c, p).altitude - E,
            j,
            ie,
            ne,
            re,
            Ae,
            ge,
            ve,
            je,
            z,
            oe,
            ce,
            xe,
            me,
            Me = 1;
          Me <= 24 &&
          ((j = q.getMoonPosition(C(H, Me), c, p).altitude - E),
          (ie = q.getMoonPosition(C(H, Me + 1), c, p).altitude - E),
          (Ae = (W + ie) / 2 - j),
          (ge = (ie - W) / 2),
          (ve = -ge / (2 * Ae)),
          (je = (Ae * ve + ge) * ve + j),
          (z = ge * ge - 4 * Ae * j),
          (oe = 0),
          z >= 0 &&
            ((me = Math.sqrt(z) / (Math.abs(Ae) * 2)),
            (ce = ve - me),
            (xe = ve + me),
            Math.abs(ce) <= 1 && oe++,
            Math.abs(xe) <= 1 && oe++,
            ce < -1 && (ce = xe)),
          oe === 1
            ? W < 0
              ? (ne = Me + ce)
              : (re = Me + ce)
            : oe === 2 &&
              ((ne = Me + (je < 0 ? xe : ce)), (re = Me + (je < 0 ? ce : xe))),
          !(ne && re));
          Me += 2
        )
          W = ie;
        var fe = {};
        return (
          ne && (fe.rise = C(H, ne)),
          re && (fe.set = C(H, re)),
          !ne && !re && (fe[je > 0 ? "alwaysUp" : "alwaysDown"] = !0),
          fe
        );
      }),
        typeof El == "object" && typeof hr < "u"
          ? (hr.exports = q)
          : typeof define == "function" && define.amd
            ? define(q)
            : (window.SunCalc = q));
    })();
  });
  function Ta(e, t, o, a) {
    return Math.hypot((e.x - t.x) * o, (e.y - t.y) * a);
  }
  function hi(e, t, o, a, r) {
    let s = Ta(e.a, e.b, a, r);
    return s > 0 ? (e.length * Ta(t, o, a, r)) / s : NaN;
  }
  var La = (e) =>
    typeof e?.length == "number" &&
    e.length > 0 &&
    e.length <= 1e4 &&
    [e.a, e.b].every(
      (t) =>
        t && [t.x, t.y].every((o) => Number.isFinite(o) && o >= 0 && o <= 1),
    ) &&
    Ta(e.a, e.b, 1, 1) > 1e-6;
  function Ws({ plan: e, host: t, save: o }) {
    let a = (P) => t.querySelector("#" + P),
      r = a("drawing"),
      s = a("planMarks"),
      i = a("planResult"),
      f = [],
      d = e.scale,
      m = !d,
      g = 1,
      S = () => {
        let P;
        if (f.length === 2)
          if (m) P = "Enter the known distance in metres and select Set scale.";
          else {
            let B = hi(d, ...f, r.naturalWidth, r.naturalHeight);
            P =
              "Estimated span   " +
              B.toFixed(2) +
              " m  \xB7  " +
              (B / 0.3048).toFixed(2) +
              " ft";
          }
        else
          m
            ? (P = f.length
                ? "Tap the other end of that known distance."
                : "Tap the first end of a known distance.")
            : (P = f.length
                ? "Tap the second point."
                : "Tap any two points to measure.");
        ((i.textContent = P),
          (a("planInput").hidden = !m),
          (a("setScale").disabled = f.length !== 2),
          (a("recalibrate").hidden = !d),
          (a("recalibrate").textContent = m ? "Cancel" : "Change scale"),
          (a("refText").textContent = d
            ? "Reference \xB7 " + d.length + " m"
            : "Scale unset"));
      },
      k = () => {
        let P = ($) => [$.x * 100 + "%", $.y * 100 + "%"];
        function B($, ae, D, O) {
          if (!$) return "";
          let [V, Q] = P($),
            Se = (X, I) =>
              '<circle cx="' +
              X +
              '" cy="' +
              I +
              '" r="5" fill="' +
              D +
              '" stroke="white" stroke-width="2"/>';
          if (!ae) return Se(V, Q);
          let [ke, q] = P(ae),
            N =
              '<line x1="' +
              V +
              '" y1="' +
              Q +
              '" x2="' +
              ke +
              '" y2="' +
              q +
              '" ';
          return (
            N +
            'stroke="white" stroke-width="' +
            (O + 2) +
            '"/>' +
            N +
            'stroke="' +
            D +
            '" stroke-width="' +
            O +
            '"/>' +
            Se(V, Q) +
            Se(ke, q)
          );
        }
        ((s.innerHTML =
          (d && !m ? B(d.a, d.b, "#18816b", 2) : "") +
          B(f[0], f[1], "#dd6821", 3)),
          S());
      };
    ((r.onload = k),
      (r.onclick = (P) => {
        let B = r.getBoundingClientRect();
        if (!r.naturalWidth || !B.width || !B.height) return;
        let $ = {
          x: (P.clientX - B.left) / B.width,
          y: (P.clientY - B.top) / B.height,
        };
        if (
          (f.length === 2 && (f = []),
          f.length && Ta(f[0], $, r.naturalWidth, r.naturalHeight) < 3)
        ) {
          i.textContent = "The points are too close. Choose a longer span.";
          return;
        }
        (f.push($), k());
      }),
      (a("clearPlan").onclick = () => {
        ((f = []), k());
      }),
      (a("recalibrate").onclick = () => {
        ((m = !m), (f = []), k());
      }),
      (a("setScale").onclick = () => {
        let P = a("knownSpan");
        if (!P.reportValidity() || f.length !== 2) return;
        let B = { a: f[0], b: f[1], length: +P.value };
        La(B) && ((d = B), (f = []), (m = !1), o && ((e.scale = d), o()), k());
      }));
    let M = (P) => {
      ((g = Math.max(1, Math.min(4, g + P))),
        (a("zoomedPlan").style.width = g * 100 + "%"),
        (a("planZoomOut").disabled = g === 1),
        (a("planZoomIn").disabled = g === 4),
        (a("planFactor").textContent = g * 100 + "%"));
    };
    ((a("planZoomIn").onclick = () => M(0.5)),
      (a("planZoomOut").onclick = () => M(-0.5)),
      (r.src = e.src),
      M(0),
      k());
  }
