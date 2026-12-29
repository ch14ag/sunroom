  var ca = [
    { x: -14, z: -13, h: 7.15, group: 1 },
    { x: 14, z: -13, h: 23.5, group: 11 },
    { x: -14, z: 12, h: 6.42, group: 3 },
    { x: 14, z: 10.85, h: 8.7, group: 4 },
  ];
  function Dl(e) {
    let t = new Float32Array(e.memory.buffer, e.mesh(), 39e5),
      o = new Uint32Array(t.buffer, t.byteOffset, t.length),
      a = 0,
      r = 0,
      s = 0,
      i = 0,
      f = 0,
      d = 325,
      m = () => (d = (Math.imul(d, 1664525) + 1013904223) >>> 0) / 4294967296,
      g = 16315624,
      S = 13880246,
      k = 4345938,
      M = 2505024,
      P = 4285042,
      B = 10644034,
      $ = 6719045,
      ae = 16576471;
    function D(K, Z, te, A, C = 0) {
      for (let v of [K, Z, te])
        ((t[a++] = v[0] + s), (t[a++] = v[1] + i), (t[a++] = v[2] + f));
      ((o[a++] = A), (o[a++] = C), (o[a++] = r), (a += 3));
    }
    function O(K, Z, te, A, C, v) {
      (D(K, Z, te, C, v), D(te, A, K, C, v));
    }
    function V(K, Z, te, A, C, v, c, p = 0) {
      let F = K - A / 2,
        H = F + A,
        E = te - v / 2,
        W = E + v,
        j = Z + C,
        ie = [F, Z, E],
        ne = [H, Z, E],
        re = [H, Z, W],
        Ae = [F, Z, W],
        ge = [F, j, E],
        ve = [H, j, E],
        je = [H, j, W],
        z = [F, j, W];
      (O(ie, ne, re, Ae, c, p),
        O(ge, ve, je, z, c, p),
        O(ie, ne, ve, ge, c, p),
        O(re, Ae, z, je, c, p),
        O(ie, Ae, z, ge, c, p),
        O(ne, re, je, ve, c, p));
    }
    function Q(K, Z, te, A, C, v, c, p = 8) {
      let F;
      for (let H = 0; H <= 4; H++) {
        let E = (H * Math.PI) / 4,
          W = [];
        for (let j = 0; j < p; j++) {
          let ie = ((j + (H % 2) * 0.5) * Math.PI * 2) / p,
            ne = Math.sin(E) * (0.91 + m() * 0.18);
          W.push([
            K + Math.cos(ie) * A * ne,
            Z - Math.cos(E) * C,
            te + Math.sin(ie) * v * ne,
          ]);
        }
        if (F)
          for (let j = 0; j < p; j++) {
            let ie = (j + 1) % p;
            O(F[j], F[ie], W[ie], W[j], c);
          }
        F = W;
      }
    }
    let Se = [5539413, 3700311, 7508796, 9743947, 5669191, 8825170, 4619340];
    function ke(K, Z, te, A = !1) {
      V(K, 0.03, Z, 0.26, te * 0.58, 0.26, 7492668);
      let C = Se[Math.floor(m() * Se.length)];
      if (A) {
        Q(K, te * 0.56, Z, te * 0.122, te * 0.475, te * 0.122, C);
        return;
      }
      Q(K, te * 0.69, Z, te * 0.293, te * 0.322, te * 0.293, C);
      for (let v = 0; v < 4; v++) {
        let c = v * 1.57 + 0.24;
        Q(
          K + Math.cos(c) * te * 0.18,
          te * (0.57 + m() * 0.12),
          Z + Math.sin(c) * te * 0.18,
          te * 0.19,
          te * 0.225,
          te * 0.19,
          C,
          7,
        );
      }
    }
    function q(K, Z, te, A, C = 0.68) {
      V(K, 0.04, Z, te, C, A, $);
      let v = Math.floor(Math.max(te, A) * 1.55);
      for (let c = 0; c < v; c++)
        Q(
          K + (te > A ? (c + 0.5) / v - 0.5 : 0) * te,
          C,
          Z + (te < A ? (c + 0.5) / v - 0.5 : 0) * A,
          0.51,
          0.34 + m() * 0.16,
          0.49,
          Se[2 + (c % 3)],
          6,
        );
    }
    function N(K, Z, te) {
      let A = [];
      for (let C = 0; C < 4; C++)
        for (let v = 0; v <= 7; v++) {
          let c = ((C + v / 7) * Math.PI) / 2;
          A.push([
            (C === 0 || C === 3 ? 1 : -1) * 25.6 + Z * Math.cos(c),
            K,
            (C < 2 ? 1 : -1) * 22 + Z * Math.sin(c),
          ]);
        }
      for (let C = 0; C < A.length; C++) {
        let v = A[C],
          c = A[(C + 1) % A.length];
        (D(v, c, [0, K, 0], te),
          O(v, c, [c[0], K - 1, c[2]], [v[0], K - 1, v[2]], te));
      }
    }
    (N(-0.88, 1.72, 12763821), N(-0.11, 1.98, g), N(0.035, 1.78, 11256694));
    for (let K = 0; K < 2; K++) {
      let Z = (A, C, v, c, p, F, H, mat=0) =>
          K ? V(v, C, A, F, p, c, H,mat) : V(A, C, v, c, p, F, H,mat),
        te = K ? 54.9 : 47.7;
      Z(0, 0.04, 0, 5.55, 0.04, te, 6516856);
      for (let A of [-1, 1]) {
        (Z(A * 3.31, 0.042, 0, 1.16, 0.12, te, S),
          Z(A * 2.79, 0.039, 0, 0.13, 0.155, te, ae));
        for (let C = 0; C < 7; C++)
          Z((C - 3) * 0.71, 0.086, A * 4.74, 0.35, 0.012, 1.34, g);
        for (let C = 7; C < te / 2; C += 3)
          Z(0, 0.082, A * C, 0.115, 0.01, 1.17, ae);
        for (let C = 8; C < te / 2; C += 8)
          (Z(A * 3.57, 0.14, C * A, 0.107, 2.65, 0.107, M),
            Z(A * 3.57, 2.77, C * A, 0.29, 0.46, 0.29, ae, 31),
            Z(A * 3.57, 3.23, C * A, 0.39, 0.1, 0.39, M));
      }
    }
    V(0, 0.085, 0, 7.92, 0.125, 7.91, 6516856);
    function X(K, Z, te, A = !1) {
      const forward=(A?K:Z)<0?1:-1;
      let C = (v,c,p,F,H,E,W,mat=0) => A
        ? V(K+forward*p,c,Z+v,E,H,F,W,mat)
        : V(K+v,c,Z+forward*p,F,H,E,W,mat);
      (C(0, 0.28, 0, 1.57, 0.67, 3.55, te),
        C(0, 0.95, -0.23, 1.43, 0.51, 2.14, M),
        C(0, 1.45, -0.28, 1.43, 0.095, 1.96, te));
      for (let v of [-1, 1]) {
        (C(v * 0.5, 0.6, 1.78, 0.405, 0.225, 0.065, 0xe4efff, 29),
          C(v*.54,.585,-1.78,.34,.17,.052,0xa91f19,30),
          C(v * 0.724, 0.95, -0.18, 0.044, 0.53, 0.12, te));
        for (let c of [-1, 1])
          C(0.75 * v, 0.115, c * 1.08, 0.173, 0.61, 0.6, 2437430);
      }
    }
    (X(1.36, -12.4, 16246989),
      X(-1.37, 14.6, 3689818),
      X(-11.5, -1.38, 13136198, !0),
      X(21, 1.38, 16381162, !0));
    for (let K of [-1, 1]) {
      for (let Z = 0; Z < 10; Z++)
        ke(-25 + Z * 5.52, -21.8, 3.6 + m() * 3, Z % 3 === 0);
      for (let Z = 0; Z < 4; Z++)
        (ke(25.62 * K, -18 + Z * 4.14, 4.3 + m() * 3, Z % 2 === 0),
          ke(25.58 * K, 6.6 + Z * 4.6, 3.9 + m() * 2, Z % 2 === 1));
      for (let Z of [5.6, 23])
        for (let te of [-17.4, -8, 6.31, 17.1])
          ke(Z * K, te, (Z === 5.6 ? 3.4 : 4.9) + m() * 1.5, !0);
      (q(24.2 * K, 13.7, 0.68, 16.7),
        q(24.2 * K, -12.8, 0.68, 15.8),
        q(14 * K, 5.01, 16.7, 0.53, 0.48),
        q(9.3 * K, -5.23, 6.81, 0.66),
        q(19.5 * K, -5.23, 7.3, 0.66),
        q(20.4 * K, 22, 8.8, 0.67, 0.54),
        q(9 * K, 22, 6.22, 0.67, 0.54));
      for (let Z of [6, 22.1]) ke(Z * K, 21, 3 + m() * 1.5);
    }
    let I = { memory: { buffer: new ArrayBuffer(56e4 * 60) }, mesh: () => 0 },
      Pe = new Float32Array(I.memory.buffer),
      Le = new Uint32Array(I.memory.buffer);
    return (
      ca.forEach(({ x: K, z: Z, group: te }, A) => {
        ((s = K), (f = Z), (r = te), (i = 0.06));
        let C = ht[A];
        V(0, 0, 0.33, 14.52 * C.sx, 0.17, 11.96 * C.sz, S, 7);
        let v = C.wide ? 10.25 : 6.35;
        for (let F = 0; F < (A === 3 ? 0 : A === 2 ? 4 : 3); F++)
          V(0, 0, (v + 0.32) * C.sz + F * 0.88, 2.6, 0.096, 0.76, g);
        i = 0.36;
        let { count: c, levels: p } = Wa(I, C, !0);
        if (a + c * 15 > t.length) throw Error("Estate capacity");
        for (let F = 0; F < c * 15; F += 15) {
          for (let H = F; H < F + 9; H += 3)
            ((t[a++] = Pe[H] + s),
              (t[a++] = Pe[H + 1] + i),
              (t[a++] = Pe[H + 2] + f));
          ((o[a++] = Le[F + 9]),
            (o[a++] = Le[F + 10]),
            (o[a++] = C.apt ? 10 + Math.min(p, Le[F + 11]) : te),
            (a += 3));
        }
      }),
      e.init(a / 15),
      e.lighting(-0.53, 0.77, 0.354, 7.4, 82, 1),
      a / 15
    );
  }
  function Bl(e, t) {
    let o = (z) => document.getElementById(z),
      a = o("estate"),
      r = o("town"),
      s = r.getContext("2d"),
      i = o("grounds"),
      f = i.getContext("2d"),
      {
        sin: d,
        cos: m,
        min: g,
        max: S,
        round: k,
        abs: M,
        hypot: P,
        PI: B,
      } = Math,
      $ = (z, oe, ce) => S(oe, g(z, ce)),
      ae = (z, oe, ce) => z + (oe - z) * ce,
      D = matchMedia("(prefers-reduced-motion: reduce)"),
      O = ht[1],
      V = !1,
      Q = 0,
      Se = 0,
      ke = 0.51,
      q = 0.55,
      N = 1,
      X = 0,
      I = 0,
      Pe = 0,
      Le = 0,
      K = 0,
      Z = "",
      te,
      A,
      C = new Map(),
      v = !1,
      c = ca.map(({ group: z }, oe) => {
        let ce = document.createElement("button");
        return (
          (ce.className = "lot"),
          (ce.innerHTML =
            "<span>" +
            ht[oe].name +
            "</span>" +
            (oe === 1 ? "<b>7 floors</b>" : oe === 2 ? "" : "<b>2 floors</b>") +
            "<i></i>"),
          ce.setAttribute(
            "aria-label",
            oe === 1 ? "Aria Heights, show 7 floors" : "Open " + ht[oe].name,
          ),
          (ce.onclick = () => ne(z)),
          (ce.onpointerenter = () => j(z)),
          (ce.onpointerleave = () => j(0)),
          o("lots").append(ce),
          ce
        );
      }),
      p = Array.from({ length: 7 }, (z, oe) => {
        let ce = document.createElement("button");
        return (
          (ce.innerHTML =
            "<i></i><strong>Floor " +
            (oe + 1) +
            "</strong><span>Unit " +
            (oe + 1) +
            "01</span>"),
          ce.setAttribute(
            "aria-label",
            "Open floor " + (oe + 1) + ", Unit " + (oe + 1) + "01",
          ),
          (ce.onclick = () => ne(11 + oe)),
          (ce.onpointerenter = ce.onfocus = () => j(11 + oe)),
          (ce.onpointerleave = ce.onblur = () => j(0)),
          o("deck").prepend(ce),
          ce
        );
      });
    function F(z) {
      let oe = innerWidth,
        ce = innerHeight,
        xe = oe / ce < 0.92,
        me = ce < 540,
        Me = ae(ke, 0.37 + Math.round((ke - 0.37) / (2 * B)) * 2 * B, z),
        fe = ae(q, 0.225, z),
        ye = m(Me),
        Te = d(Me),
        b = m(fe),
        L = d(fe),
        l = 174,
        n = 14 * z,
        w = ae(xe ? 3.8 : 4.3, 11.5, z),
        h = -13 * z,
        R = xe ? 0.66 : me ? 4.7 : 3.45,
        x =
          g(
            oe / (xe ? 73 : 76),
            (ce - (me ? 78 : xe ? 214 : 150)) / (xe ? 57 : 54),
          ) * N,
        T = xe ? g(178, ce * 0.24) : me ? 53 : 80,
        Y = me ? 14 : xe ? 30 : 34,
        _ = g((ce - T - Y) / 54, (oe - (xe ? 110 : 175)) / (xe ? 24 : 41)),
        we = ae(x, _, z),
        se = l * we,
        Ce = ae(0, -g(xe ? 53 : 65, oe * 0.107), z),
        Be = ae(xe ? 32 : me ? 12 : 18, (T - Y) / 2, z),
        Ne = R * z,
        Ge = 4.51 * z;
      function nt(de, Re, ze, Oe = 0) {
        ((de -= n), (Re -= w), (ze -= h));
        let et = de * Te - ze * ye,
          Qe = se / (l + et * b - Re * L);
        return [
          oe / 2 + Ce + (de * ye + ze * Te + Oe * Ne) * Qe,
          ce / 2 + Be - (Re * b + et * L + Oe * Ge) * Qe,
        ];
      }
      return {
        W: oe,
        H: ce,
        ox: Ce,
        oy: Be,
        scale: we,
        shiftX: Ne,
        shiftY: Ge,
        project: nt,
        args: [n - l * Te * b, w + l * L, h + l * ye * b, Te, ye, -L, b],
        f: se,
      };
    }
    function H(z, oe, ce, xe, me) {
      let {
          W: Me,
          H: fe,
          ox: ye,
          oy: Te,
          args: b,
          f: L,
          shiftX: l,
          shiftY: n,
        } = ce,
        [w, h] = Uo(Me, fe, me, !0);
      if(me && a.classList.contains("flying")){
        const ratio=Math.min(1,Math.sqrt(1650000/(w*h)));
        w=Math.max(1,Math.round(w*ratio));h=Math.max(1,Math.round(h*ratio));
      }
      if (
        ((z.width !== w || z.height !== h) && ((z.width = w), (z.height = h)),
        (z.style.transform = "translate3d(" + ye + "px," + Te + "px,0)"),
        e.spread(l, n, K),
        tt)
      )
        try {
          tt.render(
            oe,
            w,
            h,
            b,
            (L * w) / Me,
            xe,
            [-0.53, 0.77, 0.354],
            7.4,
            82,
            [1, 1, 1],
            new Int32Array(7),
            !1,
            [l, n, K],
          );
        } catch (R) {
          (pa(R), H(z, oe, ce, xe, me));
          return;
        }
      else
        (e.render(w, h, ...b, (L * w) / Me, xe, +me, 0, 0, 0, 0),
          oe.putImageData(
            new ImageData(
              new Uint8ClampedArray(e.memory.buffer, e.pixels(), w * h * 4),
              w,
              h,
            ),
            0,
            0,
          ));
      if(!tt&&a.classList.contains("night")){
        const pixels=oe.getImageData(0,0,w,h),buf=pixels.data;
        for(let ix=0;ix<buf.length;ix+=4){
          const R=buf[ix],G=buf[ix+1],B=buf[ix+2];
          if(B>R*1.32&&G>R*1.2&&B<192&&B>55&&G<152&&e.pick(ix/4)>0){
            const brightness=.50+.45*G/152;buf[ix]=225*brightness;buf[ix+1]=177*brightness;buf[ix+2]=130*brightness;
          }else{buf[ix]=R*.31;buf[ix+1]=G*.43;buf[ix+2]=B*.64;}
        }
        oe.putImageData(pixels,0,0);
        if(xe===-1||xe===-3){
          oe.save();oe.globalCompositeOperation="lighter";
          for(const [x,z,dx,dz] of [[1.36,-12.4,0,1],[-1.37,14.6,0,-1],[-11.5,-1.38,1,0],[21,1.38,-1,0]]){
            for(const side of [-.5,.5]){
              const project=(distance,height)=>{const [px,py]=ce.project(x+dx*distance+dz*side,height,z+dz*distance+dx*side);return [(px-ye)*w/Me,(py-Te)*h/fe]};
              for(let step=0;step<14;step++){
                const [cx,cy]=project(2.6+step*.48,.16),radius=(.85+step*.104)*ce.scale*w/Me;
                const g=oe.createRadialGradient(cx,cy,0,cx,cy,radius);g.addColorStop(0,"rgba(198,218,255,"+(.23*(1-step/14))+")");g.addColorStop(1,"rgba(145,175,220,0)");
                oe.fillStyle=g;oe.fillRect(cx-radius,cy-radius,radius*2,radius*2);
              }
              if(project(1.8,.7)[1]>project(0,.7)[1]){
                oe.fillStyle="#f6fbff";oe.beginPath();oe.arc(...project(1.81,.7),.145*ce.scale*w/Me,0,Math.PI*2);oe.fill()
              }
            }
          }
          oe.restore();
          const lit=oe.getImageData(0,0,w,h),la=lit.data,src=new Uint32Array(buf.buffer),dest=new Uint32Array(la.buffer);
          for(let k=0;k<src.length;k++)if(dest[k]!==src[k]&&(!buf[4*k+3]||e.pick(k)>0))dest[k]=src[k];
          oe.putImageData(lit,0,0);
        }
      }
      z === r && (te = { ox: ye, oy: Te, W: Me, H: fe, w, h });
    }
    function E(z) {
      if (!V) return;
      let oe = Se,
        ce = F(oe),
        { W: xe, H: me, project: Me, scale: fe } = ce;
      if (oe > 0 && oe < 1) {
        let ye = [xe, me, ke, q, N].join();
        (Z !== ye && (H(i, f, F(0), -3, !0), (Z = ye)),
          (i.style.opacity = S(0, 1 - oe * 2.2)),
          (i.hidden = !1));
      } else i.hidden = !0;
      if ((H(r, s, ce, oe === 0 ? -1 : -2, z), oe === 0)) {
        a.classList.toggle(
          "adjusted",
          M(ke - 0.51) > 0.13 ||
            M(N - 1) > 0.1 ||
            M(q - (xe / me < 0.92 ? 0.7 : 0.55)) > 0.14,
        );
        let ye = [];
        c.forEach((Te, b) => {
          let { x: L, z: l, h: n } = ca[b],
            w = Me(L, n + 0.5, l),
            h = me < 540 ? 11 : xe < 680 ? 73 : 17,
            R = w[0] < -25 || w[0] > xe + 25 || w[1] > me + 40 || w[1] < -50;
          if (((Te.hidden = R), R)) return;
          let x = Te.offsetWidth / 2,
            T = Te.offsetHeight,
            Y = $(w[0], x + 8, xe - x - 8),
            _ = $(w[1] - fe * (b === 1 ? 4.28 : 3.7), h + T, me - 88);
          _ - T < 74 && (Y - x < 185 || Y + x > xe - 266) && (_ = T + 74);
          for (let we = 0; we < 4; we++) {
            let se = ye.find(
              (Ce) => M(Ce.x - Y) < x + Ce.hw + 5 && M(Ce.y - _) < T + 6,
            );
            if (!se) break;
            _ = se.y + T + 7;
          }
          ((Te.style.left = Y + "px"),
            (Te.style.top = _ + "px"),
            Te.style.setProperty("--stem", $(w[1] - _ - 3, 9, 40) + "px"),
            Te.style.setProperty(
              "--anchor",
              $(w[0] - Y, -x + 17, x - 17) + "px",
            ),
            ye.push({ x: Y, y: _, hw: x }));
        });
      }
      oe === 1 &&
        p.forEach((ye, Te) => {
          let [b, L] = Me(14, 1.71 + Te * 3.264, -12.55, Te - 3),
            l = g(xe - ye.offsetWidth - 9, b + fe * 10.4);
          ((ye.style.top = L + "px"),
            (ye.style.left = l + "px"),
            ye.style.setProperty("--rule", S(7, l - b - fe * 7.25) + "px"));
        });
    }
    function W(z = !0) {
      rr || !V ||
        X ||
        (A ||
          (A = requestAnimationFrame(() => {
            ((A = 0), X || E(z));
          })),
        clearTimeout(I),
        z &&
          (I = setTimeout(() => {
            X || E(!1);
          }, 155)));
    }
    function j(z) {
      !V ||
        X ||
        K === z ||
        ((K = z),
        (r.style.cursor = z ? "pointer" : Q ? "default" : "grab"),
        c.forEach((oe, ce) =>
          oe.classList.toggle("hot", z >= 11 ? ce === 1 : z === ca[ce].group),
        ),
        p.forEach((oe, ce) => oe.classList.toggle("hot", z === ce + 11)),
        Q && W(!1));
    }
    function ie(z, oe = !1) {
      const returnLabels6=!z&&Q&&!oe&&!motionOff()&&!D.matches;
      for(const pin of c) pin.getAnimations().forEach(anim=>anim.cancel());
      (clearTimeout(I),
        cancelAnimationFrame(X),
        (X = 0),
        j(0),
        (Q = z),
        (Le = Se),
        (Pe = 0),
        z || (O = ht[1]),
        z && (o("towerCopy").querySelector("h1").textContent = O.name),
        a.classList.toggle("expanded", !!z),
        (o("estateCopy").inert = !!z),
        (o("towerCopy").inert = !z),
        (o("estateTools").inert = !!z),
        a.classList.add("moving"),
        (o("lots").inert = !0),
        (o("deck").inert = !0));
      let ce = oe || motionOff() ? 0 : Math.abs(z - Le) * 930;
      function xe(me) {
        Pe || (Pe = me);
        let Me = ce ? g((me - Pe) / ce, 1) : 1;
        if (((Se = ae(Le, z, Me * Me * (3 - 2 * Me))), Me >= 1)) {
          ((Se = z),
            (X = 0),
            a.classList.remove("moving"),
            (o("lots").inert = !!z),
            (o("deck").inert = !z),
            E(!1));
          if(returnLabels6){
            [...c].sort((a,b)=>a.offsetTop-b.offsetTop).forEach((pin,index)=>{
              pin.animate([{opacity:0,translate:"0 12px"},{opacity:1,translate:"0 0"}],
                {duration:motionMode==="quick"?160:340,delay:index*(motionMode==="quick"?25:60),fill:"backwards",easing:"cubic-bezier(.2,.75,.25,1)"});
            });
          }
          return;
        }
        (E(!0), (X = requestAnimationFrame(xe)));
      }
      xe(performance.now());
    }
    let flight6=0,first6=true;
    const nightBtn=o("twilight");
    function twilight(on){
      a.classList.toggle("night",on);
      nightBtn.setAttribute("aria-pressed",String(on));
      nightBtn.title=on?"Day mode":"Night mode";
      Z="";if(V)W(false);
    }
    nightBtn.onclick=()=>{
      const on=!a.classList.contains("night");
      twilight(on);So(false);ot=on?1320:960;Ma();
    };
    function stop6(){
      cancelAnimationFrame(flight6);flight6=0;a.classList.remove("flying");
    }
    function fly6(){
      if(!V||X||Q||rr)return;
      if(flight6){stop6();ge();return}
      let start,base=innerWidth/innerHeight<.92?.7:.55;
      a.classList.add("flying");
      function frame(now){
        if(!V||X||Q||rr){stop6();return}
        start??=now;
        let time=Math.min(1,(now-start)/(motionMode==="quick"?1500:3900)),u=1-Math.pow(1-time,3);
        ke=.51-1.18*(1-u);q=base+(.99-base)*(1-u);
        N=1+.11*(1-u)-.065*Math.sin(Math.PI*u);
        E(time<1);
        if(time<1)flight6=requestAnimationFrame(frame);else stop6()
      }
      flight6=requestAnimationFrame(frame);
    }
    o("flight").onclick=fly6;
    for(let type of ["pointerdown","wheel","keydown"])a.addEventListener(type,ev=>{if(flight6&&!ev.target.closest("#flight")){stop6();ge()}},true);
    function ne(z) {
      if (!(rr || X || !V || !z)) {cancelAnimationFrame(A);A=0;clearTimeout(I);
        if (Q) {
          if (z < 11 || z > 17) return;
          let oe = z - 11;
          t(O,oe,motionOff()?null:isolateEstate(e,a,r,z));
          return;
        }
        z >= 11
          ? (motionOff()?ie(1):fanTower(e,a,r,()=>ie(1,true),F(0)))
          : t(ht[z-1],0,motionOff()?null:isolateEstate(e,a,r,z,F(0)));
      }
    }
    function re(z) {
      if (!te || X) return 0;
      let { ox: oe, oy: ce, W: xe, H: me, w: Me, h: fe } = te,
        ye = Math.floor(((z.clientX - oe) * Me) / xe),
        Te = Math.floor(((z.clientY - ce) * fe) / me);
      return ye < 0 || Te < 0 || ye >= Me || Te >= fe
        ? 0
        : tt
          ? ye < 0 || ye >= Me || Te < 0 || Te >= fe
            ? 0
            : tt.sample(ye, Te).group
          : e.pick(Te * Me + ye);
    }
    function Ae() {
      V && W();
    }
    function ge() {
      ((ke = 0.51),
        (q = innerWidth < innerHeight * 0.92 ? 0.7 : 0.55),
        (N = 1),
        W());
    }
    function ve(z) {
      ((N = $(N * z, 0.7, 2.25)), W());
    }
    function je() {
      let [z, oe] = C.values();
      return S(10, P(z.x - oe.x, z.y - oe.y));
    }
    return (
      (r.onpointerdown = (z) => {
        X ||
          (r.setPointerCapture(z.pointerId),
          C.set(z.pointerId, { x: z.clientX, y: z.clientY, d: 0 }),
          (v = C.size > 1));
      }),
      (r.onpointermove = (z) => {
        let oe = C.get(z.pointerId);
        if (!oe) {
          z.pointerType === "mouse" && j(re(z));
          return;
        }
        let ce = C.size === 2 ? je() : 0,
          xe = z.clientX - oe.x,
          me = z.clientY - oe.y;
        if (
          ((oe.d += M(xe) + M(me)),
          (oe.x = z.clientX),
          (oe.y = z.clientY),
          oe.d > 5 && (v = !0),
          !(Q || !v || X))
        ) {
          if (ce) {
            ve(je() / ce);
            return;
          }
          ((ke = (ke + xe * 0.005) % (2 * B)),
            (q = $(q + me * 0.004, 0.27, 1.11)),
            j(0),
            W());
        }
      }),
      (r.onpointerup = (z) => {
        C.delete(z.pointerId) && !v && ne(re(z));
      }),
      (r.onpointercancel = (z) => C.delete(z.pointerId)),
      (r.onwheel = (z) => {
        (z.preventDefault(), !Q && !X && ve(Math.exp(-z.deltaY * 0.001)));
      }),
      (o("near").onclick = () => ve(1.16)),
      (o("far").onclick = () => ve(1 / 1.16)),
      (o("homeView").onclick = ge),
      (o("toEstate").onclick = () => ie(0)),
      window.addEventListener("resize", Ae),
      {
        refresh() {
          ((Z = ""), W(!1));
        },
        get active() {
          return V;
        },
        expand(z) {
          ((O = z), ie(1, !!Q));
        },
        back() {
          Q && ie(0);
        },
        show(z = !1, oe = ht[1]) {
          ((O = oe),
            (V = !0),
            C.clear(),
            (K = 0),
            (Z = ""),
            (a.hidden = !1),
            te || (q = innerWidth < innerHeight * 0.92 ? 0.7 : 0.55),
            c.concat(p).forEach((xe) => xe.classList.remove("hot")));
          let ce = Dl(e);
          (tt?.upload(e, ce), (Se = +z), ie(+z, !0));
          if(first6&&!z&&!motionOff()&&!D.matches)fly6();first6=false;
        },
        reassemble(z) {
          return motionOff() ? null : Va(e, a, r, z, !0);
        },
        hide(z = !1) {stop6();
          ((V = !1),
            cancelAnimationFrame(X),
            cancelAnimationFrame(A),
            clearTimeout(I),
            (A = X = 0),
            (a.hidden = !z),
            e.spread(0, 0, 0));
        },
      }
    );
  }
