  function ti(e, t, o, a) {
    let r = De.theta,
      s = De.phi,
      i = 44 * dt(u.sx, u.sz),
      f = i * Ve(s),
      d = Yl(G, r, s, i),
      m = (G * 3.4 + 0.6) * u.sy,
      g = d.z0;
    J = {
      x: -Je(r) * f,
      y: m + i * Je(s),
      z: Ve(r) * f + g,
      yaw: r,
      pitch: -s,
    };
    let S = o < 761 && a > o,
      k = a < 520,
      M = S ? 22 : o >= 1080 ? 145 : 80,
      P = S ? 227 : k ? 68 : 137,
      B = S ? 287 : k ? 110 : 145;
    (s > 1.38 && (P += (k ? 13 : S ? 12 : 40) * Zt(1, (s - 1.38) / 0.16)),
      !S && y("panel").classList.contains("slim") && (B -= 30));
    let $ = Zt((o - M * 2) / d.width, dt(a * 0.245, a - P - B) / d.height) * pt,
      ae = (P - B) / 2 - d.mid * $;
    return (
      (We.style.transform = "translateY(" + ae + "px)"),
      { f: ($ * e) / o, offset: ae, span: $ * d.width }
    );
  }
  function zs() {
    it(
      "vertical",
      qe(De.phi > 1.565 ? "Box" : "PanelsTopLeft") +
        (De.phi > 1.565 ? "Angled view" : "Top view"),
    );
  }

  let tiltSequence=0;
  function tiltModel(pair){
    if(rr)return;
    const run=++tiltSequence,mode=pe,from=De.theta,phi=De.phi,
       top=phi<1.56,goal=top?Math.round(from/(yo*2))*yo:(pair?.28:.32)+Math.round(from/(yo*2))*yo,
       angle=top?yo/2:pair?1.015:1.025,duration=durationFor(615),start=performance.now();
    function tilt(now){
      if(run!==tiltSequence||pe!==mode||rr||Tt.active)return;
      const t=duration?ct((now-start)/duration,0,1):1,e=t*t*(3-2*t);
      De.theta=from+(goal-from)*e;De.phi=phi+(angle-phi)*e;Ue();
      if(t<1)requestAnimationFrame(tilt);else if(pair)He("pairRotateText",top?"Angled view":"Top view");else zs();
    }
    tilt(start)
  }
  he("vertical",()=>tiltModel(false));
  he("toggleNames", () => {
    ((Lo = !Lo),
      y("toggleNames").classList.toggle("off", !Lo),
      y("toggleNames").setAttribute("aria-pressed", Lo),
      Ue());
  });
  he("slice", () => lt("slice"));
  function lt(e, t = 0, o = !1) {
    ((e !== "walk" || o) && Ao(), kt && !o && zo());
    let a =
        !o &&
        pe === "slice" &&
        e === "walk" &&
        !motionOff(),
      r;
    if (a && at && !We.hidden) {
      let s = Mt(u, t, G),
        [i, f] = Ko([s.x + s.w / 2, G * 3.4 * u.sy + 0.43, s.z + s.d / 2]);
      ((r = We.cloneNode(!1)),
        r.removeAttribute("id"),
        r.getContext("2d").drawImage(We, 0, 0),
        Object.assign(r.style, {
          position: "fixed",
          inset: "0",
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 6,
          background: document.documentElement.classList.contains("afterDark")?"#101e32":"#eaf0ed",
          transformOrigin: i + "px " + (f - at.offset) + "px",
        }),
        document.body.append(r));
      let d =
          "translate(" +
          (innerWidth / 2 - i) +
          "px," +
          (innerHeight / 2 - f + at.offset) +
          "px) scale(2.9)",
        m = r.animate(
          [
            { opacity: 1, transform: We.style.transform || "none" },
            { opacity: 1, offset: 0.28 },
            { opacity: 0, transform: d },
          ],
          { duration: durationFor(750), easing: "cubic-bezier(.45,0,.15,1)", fill: "both" },
        );
      m.onfinish = () => r.remove();
    }
    for (let s of ["guides", "scaleBar"]) Ee(s, !1);
    ((Xt = null),
      Ee("lens", e === "walk"),
      Ee("storage", !1),
      Ee("toggleRoom", e === "walk"),
      Ee("mini", e === "walk"),
      Ee("roomSize", e === "walk"),
      (y("miniSVG").style.aspectRatio = (15 * u.sx) / (11.6 * u.sz)),
      Ee("units", e !== "orbit" && e !== "pair"),
      Ee("housePair", e === "pair"),
      Ee("bothLevels", xt(u) && e !== "pair"),
      Ee("miniStairs", xt(u)),
      Ee("miniPool", u.wide && !G),
      y("miniSVG").setAttribute(
        "viewBox",
        u.wide && !G ? "-7.5 -5 15 15.4" : "-7.5 -5 15 11.6",
      ),
      u.wide &&
        !G &&
        (y("miniSVG").style.aspectRatio = (15 * u.sx) / (15.4 * u.sz)),
      (We.style.cursor = ""),
      (We.title = ""),
      (pe = e),
      Ft(""),
      (y("app").className = e),
      y("app").classList.toggle("singleFloor", e === "slice" || e === "pair"),
      Wi(),
      e === "pair" &&
        (ha && So(!1),
        (De.theta = 0.28),
        (De.phi = 1.015),
        Vi(),
        He("pairRotateText", "Top view")),
      Ee("walk", e === "slice"),
      Ee("slice", e !== "slice" && e !== "pair"),
      it(
        "estateBack",
        mt
          ? qe("Building2") + "Details"
          : Ie.locked
            ? qe("Building2") + "Listings"
            : u.apt
              ? qe("Layers") + "All floors"
              : qe("House") + "Estate",
      ),
      Ee("tools", e !== "plan" && e !== "pair"),
      Ee("roomBar", e === "plan" || e === "walk"),
      Ee("map", e === "plan"),
      Ee("enter", !1),
      Ee("view", e !== "plan" && e !== "pair"),
      (We.style.transform = ""),
      Ee("sliceOpts", e === "slice"),
      Ee("names", !1),
      ei(),
      e === "walk" &&
        (ks(t),
        !o && ai && navigator.userActivation?.isActive && Os(),
        a &&
          (We.animate([{ scale: 1.075 }, { scale: 1 }], {
            duration: 760,
            easing: "ease-out",
          }),
          Ke(
            t === 4 && xt(u)
              ? G
                ? "Move forward to walk downstairs"
                : "Move forward to walk upstairs"
              : "Tap the bulb, a wall switch or press L",
            "",
            "",
            2600,
          ))),
      e === "plan" && ($l(), Number.isFinite(J.x) || ks(0), Qo(!0)));
  }
  he("walk", () => lt("walk", rt));
  he("enter", () =>
    u.apt && !Ie.locked ? li(!0) : lt(xt(u) ? "pair" : "slice"),
  );
  he("reset", () => lt(pe, pe === "walk" ? rt : 0));
  function Pa(e) {
    if (pe === "walk") {
      let t = Xo(innerWidth, innerHeight),
        o = dt(innerWidth, innerHeight);
      pt = ct(
        pt * e,
        Zt(1, (o * 0.5) / Math.tan(55 * fo) / t),
        dt(2.8, (o * 0.5) / Math.tan(12 * fo) / t),
      );
    } else pt = ct(pt * e, 0.56, 2.8);
    Ue();
  }
  he("plus", () => Pa(1.18));
  he("minus", () => Pa(1 / 1.18));
  he("compass", () => {
    ((De.theta = J.yaw = (180 - u.bearing) * fo), Ue());
  });
  function Ke(e, t = "", o = null, a = 0) {
    if ((clearTimeout(Ol), Ee("tip", !!e), He("tip", e), t)) {
      let r = document.createElement("button");
      ((r.textContent = t), (r.onclick = o), y("tip").append(r));
    }
    a && (Ol = setTimeout(() => Ee("tip", !1), a));
  }
  function Ft(e) {
    ((st = e),
      (yt = null),
      (eo = []),
      it("measure", ""),
      Ke(""),
      y("app").classList.toggle("tool", !!e));
    for (let t of ["ruler", "sun"]) y(t).classList.toggle("on", e === t);
    (Ee("legend", e === "sun"),
      e === "ruler" && Ke("Select the first point", "Done", () => Ft("")),
      e === "sun" &&
        Ke("Select a surface to check sunlight", "Done", () => Ft("")),
      Ue());
  }
  he("ruler", () => Ft(st === "ruler" ? "" : "ruler"));
  he("sun", () => Ft(st === "sun" ? "" : "sun"));
  function oi(e, t) {
    if (pe === "walk" && !st) {
      let a = Zl(e, t);
      if (a) {
        va(a.i);
        return;
      }
    }
    t -= at.offset;
    let o = sr(e, t);
    if (o) {
      if (pe === "walk" && !st) {
        let a = Ha($e.units, G, o);
        if (a) {
          (Ke(""), Bo([a], !a.target));
          return;
        }
      }
      if (st === "ruler") {
        (eo.length === 2 && (eo = []), eo.push(o), _l());
        let a = eo.length === 2 ? Jt(...o.map((r, s) => r - eo[0][s])) : 0;
        Ke(
          eo.length === 2
            ? a.toFixed(2) + " m  \xB7  " + (a * 3.28084).toFixed(2) + " ft"
            : "Select the second point",
          "Done",
          () => Ft(""),
        );
      } else if (st === "sun")
        Ke(
          Bt.alt <= 0
            ? "Sun below horizon"
            : (tt
                  ? tt.sample(
                      (e * at.width) / innerWidth,
                      (t * at.height) / innerHeight,
                    ).group / 255
                  : Vt.atPixel(
                      ct(jt((t * at.height) / innerHeight), 0, at.height - 1) *
                        at.width +
                        ct(jt((e * at.width) / innerWidth), 0, at.width - 1),
                    )) > 0.4
              ? "Direct sun at " + po(ot)
              : "In shade at " + po(ot),
          "Done",
          () => Ft(""),
        );
      else if (pe === "slice") {
        let a = o[0] / u.sx,
          r = o[2] / u.sz;
        if (_t(u, a, r)) {
          lr(1 - G);
          return;
        }
        lt(
          "walk",
          r > 4.5
            ? 6
            : a < -1.6
              ? r > 0.17
                ? 0
                : 1
              : a > 1.6
                ? r > 0.17
                  ? 2
                  : 3
                : r < -2.36
                  ? 5
                  : 4,
        );
      } else if (
        pe === "orbit" &&
        Math.abs(o[0] / u.sx) < 7.55 &&
        Math.abs(o[2] / u.sz) < 6.6
      )
        lr(Ie.locked ? G : ct(Math.floor((o[1] / u.sy + 0.1) / 3.4),0,$e.levels-1));
      else if (pe === "walk")
        if (_t(u, o[0] / u.sx, o[2] / u.sz)) {
          let a = J.x / u.sx,
            r = J.z / u.sz;
          _t(u, a, r) ||
          (Math.abs(a) < 0.36 && (G ? r < St.top : r > St.bottom))
            ? (yt = [0, (G ? 3.24 : -1.81) * u.sz])
            : Ke(
                "Approach the stairs from the landing.",
                G ? "Go down" : "Go up",
                () => {
                  ((G = 1 - G), lt("walk", 4));
                },
                3e3,
              );
        } else yt = [o[0], o[2]];
    }
  }
  function Fo(e, t) {
    let o = e / u.sx,
      a = t / u.sz,
      r = u.wide && G === 0;
    if (
      Math.abs(o) > 6.63 ||
      a < -4.21 ||
      a > (r ? 9.81 : 5.76) ||
      (r && o > 0.62 && a > 6.18) ||
      !Js(u, G, o, a, J.x / u.sx, J.z / u.sz) ||
      (a > 4.22 && a < 4.7 && Math.abs(o) > 0.47) ||
      (!u.empty &&
        a > 4.58 &&
        a < 5.64 &&
        o > -5.12 &&
        o < -2.69 &&
        (u.apt || G)) ||
      (!u.empty && a > 5.18 && o > 2.58 && o < 6.2 && (u.apt || G)) ||
      ((u.apt || G) && a > 5.52 && o > -1.89 && o < -0.64)
    )
      return !1;
    for (let s of $e.units)
      if (s.floor === G) {
        for (let i of s.panels)
          if (
            (i.pose > 0 && To(i, e, t, i.pose, 0.135)) ||
            (i.target &&
              i.pose < 1 &&
              [0.25, 0.5, 0.75, 1].some(
                (f) => f > i.pose && To(i, e, t, f, 0.135),
              ))
          )
            return !1;
      }
    for (let [s, i, f, d, m] of $e.obstacles)
      if (
        m === G &&
        e > s - 0.19 &&
        e < i + 0.19 &&
        t > f - 0.19 &&
        t < d + 0.19
      )
        return !1;
    return !0;
  }
  function Zi(e) {
    let t =
        (+!!Yt.KeyW || +!!Yt.ArrowUp) - (+!!Yt.KeyS || +!!Yt.ArrowDown) - qo[1],
      o = +!!Yt.KeyD - +!!Yt.KeyA + qo[0],
      a = +!!Yt.ArrowRight - +!!Yt.ArrowLeft;
    if (pe === "orbit" || pe === "slice") {
      (a || o || t) && ((De.theta += (o + a) * e), Pa(1 + e * t));
      return;
    }
    if (pe !== "walk") return;
    a && ((Xt = null), (J.yaw += a * e * 1.7), Ue());
    let r = t * Je(J.yaw) + o * Ve(J.yaw),
      s = -t * Ve(J.yaw) + o * Je(J.yaw);
    if (((t || o) && ((yt = null), (Xt = null)), yt)) {
      let i = yt[0] - J.x,
        f = yt[1] - J.z,
        d = Jt(i, f);
      d < 0.15 ? (yt = null) : ((r = i / d), (s = f / d));
    }
    if (r || s) {
      let i = (e * 2.45) / dt(1, Jt(r, s)),
        f = J.x,
        d = J.z;
      if (
        (Fo(f + r * i, d) && (J.x += r * i),
        Fo(J.x, d + s * i) && (J.z += s * i),
        xt(u))
      ) {
        let m = J.x / u.sx,
          g = J.z / u.sz,
          S = Oo(u, G, m, g);
        J.y = S + ft;
        let k = +(S >= 1.7 * u.sy);
        G !== k &&
          ((G = k),
          (xa = -1),
          Qo(!0),
          ei(),
          Ee("miniPool", u.wide && !G),
          y("miniSVG").setAttribute(
            "viewBox",
            u.wide && !G ? "-7.5 -5 15 15.4" : "-7.5 -5 15 11.6",
          ),
          (y("miniSVG").style.aspectRatio =
            (15 * u.sx) / ((u.wide && !G ? 15.4 : 11.6) * u.sz)));
      }
      (yt && Jt(J.x - f, J.z - d) < 0.001 && (yt = null), Ue());
    }
  }
  var oo = new Map(),
    ai = matchMedia("(pointer:fine)").matches,
    wo = !1,
    ri = -1e3,
    ko = () => document.pointerLockElement === We,
    ir = document.createElement("div");
  ir.style.cssText =
    "position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:6px;height:6px;background:white;border:1px solid #0008;box-shadow:0 0 3px #0009;border-radius:50%;z-index:5;pointer-events:none";
  ir.hidden = !0;
  y("app").append(ir);
  document.addEventListener(
    "pointerdown",
    (e) => (ai = e.pointerType === "mouse"),
    !0,
  );
  ir.id="aimDot"; function Ao() {
    ((wo = !1), ko() && document.exitPointerLock());
  }
  let dragFallback=false; function As() { if(wo)dragFallback=true;
    wo &&
      ((wo = !1),
      pe === "walk" &&
        y("overlay").hidden &&
        Ke(
          "Mouse capture unavailable. Press M to retry or drag to look.",
          "",
          "",
          4200,
        ));
  }
  function Os() {
    if (!(
      ko() ||
      wo ||
      pe !== "walk" ||
      Tt.active ||
      kt ||
      st ||
      !y("overlay").hidden
    )) {
      wo = !0;
      try {
        We.requestPointerLock()?.catch(As);
      } catch {
        As();
      }
    }
  }
  document.addEventListener("pointerlockerror", As);
  document.addEventListener("pointerlockchange", () => {
    let e = ko(); if(e) dragFallback=false;
    if (e && !wo) {
      Ao();
      return;
    }
    ((wo = !1),
      (ir.hidden = !e), y("app").classList.toggle("immersive",e),
      (Et = null),
      oo.clear(),
      (yt = null),
      e
        ? ((We.title = ""),
          (We.style.cursor = ""),
          Ke(
            "WASD to move \xB7 Click to interact \xB7 Esc for cursor",
            "",
            "",
            3100,
          ))
        : ((ri = performance.now()),
          co(),
          pe === "walk" &&
            !Tt.active &&
            !kt &&
            y("overlay").hidden &&
            Ke("Click the room or press M for mouse look", "", "", 2600)));
  });
  document.addEventListener("mousemove", (e) => {
    if (
      !ko() ||
      pe !== "walk" ||
      !y("overlay").hidden ||
      !(e.movementX || e.movementY)
    )
      return;
    Xt = null;
    let t =
      0.0024 *
      ct(
        (dt(innerWidth, innerHeight) * 0.53) /
          (pt * Xo(innerWidth, innerHeight)),
        0.055,
        1.6,
      );
    ((J.yaw += e.movementX * t),
      (J.pitch = ct(J.pitch - e.movementY * t, -1.49, 1.49)),
      Ue());
  });
  window.addEventListener("blur", Ao);
  function jl() {
    let [e, t] = oo.values();
    return dt(8, Jt(e[0] - t[0], e[1] - t[1]));
  }
  We.onpointerdown = (e) => {
    tiltSequence++; if (ko()) {
      e.button === 0 && at && oi(innerWidth / 2, innerHeight / 2);
      return;
    }
    if (
      pe === "walk" &&
      !kt &&
      !st &&
      e.pointerType === "mouse" &&
      e.button === 0 &&
      We.requestPointerLock && !dragFallback
    ) {
      Os();
      return;
    }
    (We.setPointerCapture(e.pointerId),
      (yt = null),
      (Xt = null),
      oo.set(e.pointerId, [e.clientX, e.clientY]),
      (Et =
        oo.size === 1
          ? {
              x: e.clientX,
              y: e.clientY,
              moved: !1,
              slop: e.pointerType === "touch" ? 10 : 4,
            }
          : null));
  };
  We.onpointermove = (e) => {
    if (ko()) return;
    if (!oo.has(e.pointerId)) {
      if (pe === "walk" && !st && at && e.pointerType === "mouse") {
        let r = Zl(e.clientX, e.clientY),
          s = !r && Ha($e.units, G, sr(e.clientX, e.clientY));
        ((We.style.cursor = r || s ? "pointer" : ""),
          (We.title = r
            ? (Do(r.i) ? "Turn off " : "Turn on ") +
              Rt()[r.i].toLowerCase() +
              " light"
            : s
              ? (s.target ? "Close " : "Open ") + (s.slide ? "drawer" : "door")
              : ""));
      }
      return;
    }
    let t = oo.size === 2 ? jl() : 0;
    if ((oo.set(e.pointerId, [e.clientX, e.clientY]), t)) {
      Pa(jl() / t);
      return;
    }
    if (!Et) return;
    let o = e.clientX - Et.x,
      a = e.clientY - Et.y;
    if (!(!Et.moved && Jt(o, a) < Et.slop)) {
      if (
        ((Et.moved = !0), (Et.x = e.clientX), (Et.y = e.clientY), pe === "walk")
      ) {
        let r = ct(
          (dt(innerWidth, innerHeight) * 0.53) /
            (pt * Xo(innerWidth, innerHeight)),
          0.055,
          1.6,
        );
        ((J.yaw -= o * 0.005 * r),
          (J.pitch = ct(J.pitch + a * 0.004 * r, -1.39, 1.39)));
      } else
        ((De.theta += o * 0.005),
          (De.phi =
            pe === "slice"
              ? ct(De.phi + a * 0.004, 0.34, yo / 2)
              : ct(De.phi + a * 0.004, -0.05, 1.39)),
          pe === "slice" &&
            De.phi > 1.565 != (y("vertical").textContent === "Angled view") &&
            zs());
      Ue();
    }
  };
  We.onpointerup = (e) => {
    (oo.delete(e.pointerId),
      Et && !Et.moved && at && oi(e.clientX, e.clientY),
      (Et = null));
  };
  We.onpointercancel = (e) => {
    (oo.delete(e.pointerId), (Et = null));
  };
  We.onwheel = (e) => {
    (e.preventDefault(), Pa(Math.exp(-e.deltaY * 0.001)));
  };
  function si(e) {
    let t = y("joy").getBoundingClientRect(),
      o = e.clientX - t.x - t.width / 2,
      a = e.clientY - t.y - t.height / 2,
      r = dt(t.width * 0.32, Jt(o, a));
    ((qo = [o / r, a / r]),
      (y("joy").firstElementChild.style.transform =
        "translate(" + qo[0] * 31 + "px," + qo[1] * 31 + "px)"));
  }
  y("joy").onpointerdown = (e) => {
    (y("joy").setPointerCapture(e.pointerId), si(e));
  };
  y("joy").onpointermove = (e) => {
    e.buttons && si(e);
  };
  function co() {
    (oo.clear(),
      (qo = [0, 0]),
      (y("joy").firstElementChild.style.transform = ""),
      (Yt = {}),
      (Et = null));
  }
  y("joy").onlostpointercapture = co;
  document.addEventListener("visibilitychange", () => {
    ((ma = performance.now()), co());
  });
  window.onblur = co;
  window.onresize = Ue;
  window.onkeydown = (e) => {
    if (e.key === "Escape" && (ko() || wo || performance.now() - ri < 250)) {
      Ao();
      return;
    }
    if (
      !e.repeat &&
      e.code === "KeyM" &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey &&
      pe === "walk" &&
      !Tt.active &&
      y("overlay").hidden &&
      !kt
    ) {
      ko() ? Ao() : Os();
      return;
    }
    if (!rr) {
      if (kt && y("overlay").hidden) {
        if (e.key === "Escape") {
          zo();
          return;
        }
        if (e.code === "Space") {
          (e.preventDefault(), y("guidePlay").click());
          return;
        }
        if (e.code === "ArrowRight" || e.code === "ArrowLeft") {
          (e.preventDefault(),
            Yo(kt.index + (e.code === "ArrowLeft" ? -1 : 1)));
          return;
        }
        if (e.code === "KeyL") {
          va(rt);
          return;
        }
        if (!/^Key[WASD]$/.test(e.code)) return;
      }
      if (e.key === "Escape") {
        y("overlay").hidden
          ? Tt.active
            ? Tt.back()
            : st
              ? Ft("")
              : Ui()
          : Is();
        return;
      }
      if (
        !(Tt.active || pe === "pair") &&
        !(!y("overlay").hidden || e.ctrlKey || e.metaKey || e.altKey)
      ) {
        if (!e.repeat && e.code === "KeyG") {
          Ie.start();
          return;
        }

        if(!e.repeat && e.code==="KeyJ"){e.preventDefault();dayStudy();return}
        if(!e.repeat && pe==="walk" && xt(u) && e.code==="KeyT"){ks(4);Ke(G?"Walk forward to go downstairs":"Walk forward to go upstairs","","",2400);return}
        if(!e.repeat && e.code==="KeyP" && u.photos && Object.keys(u.photos).length){js(u.photos[G+'-'+rt]?G+'-'+rt:Object.keys(u.photos)[0]);return}
        if (!e.repeat && pe === "walk" && e.code === "KeyV") {
          Ds();
          return;
        }
        if (!e.repeat && pe === "walk" && e.code === "KeyE") {
          let t =
            !st && at && Ha($e.units, G, sr(innerWidth / 2, innerHeight / 2));
          t ? Bo([t], !t.target) : Kl();
          return;
        }
        if (!e.repeat && pe === "walk" && e.code === "KeyL") {
          va(rt);
          return;
        }
        if (!e.repeat && pe !== "plan" && e.code === "KeyH") {
          ar();
          return;
        }
        if (!e.repeat && e.code === "KeyF") {
          or();
          return;
        }
        (e.target === y("hours") && e.code.startsWith("Arrow")) ||
          (/^Key[WASD]$|^Arrow/.test(e.code) &&
            ((Yt[e.code] = !0), e.preventDefault()));
      }
    }
  };
  window.onkeyup = (e) => delete Yt[e.code];
  function Ss(e) {
    let t = ct((e - Il) / 1e3, 0, 0.067);
    if (((Il = e), rr || Tt.active)) {
      requestAnimationFrame(Ss);
      return;
    }
    if (Xt) {
      let o = Xt,
        a = ct((e - o.at) / 350, 0, 1),
        r = (1 - a) ** 3;
      ((J.yaw = o.yaw + o.dy * r),
        (J.pitch = o.pitch + o.dp * r),
        a === 1 && (Xt = null),
        Ue());
    }
    (Oi(e),
      y("overlay").hidden && Zi(t),
      ha &&
        e - ma > 76 &&
        ((ot = (ot + dt(1, jt((e - ma) * 0.044))) % 1440), (ma = e), Ma()),
      xs
        ? (Ro(!0), (xs = !1), (ms = !tt || pe === "plan" || st === "sun"))
        : ms && !ha && performance.now() - Hl > 160 && (Ro(!1), (ms = !1)),
      requestAnimationFrame(Ss));
  }
  function Wt(e, t) {
    (Ao(),
      kt && zo(),
      (Xt = null),
      y("overlay").classList.remove("liveLights"));
    for (let o of y("app").children)
      o.id !== "overlay" &&
        !o.inert &&
        ((o.inert = !0), (o.dataset.modalInert = ""));
    ((y("close").parentElement.className = ""),
      co(),
      So(!1),
      (yt = null),
      Ee("overlay", !0),
      He("heading", e),
      it("content", t),
      y("close").focus({ preventScroll: !0 }),
      (y("close").parentElement.scrollTop = 0));
  }
  function gt() {
    for (let e of document.querySelectorAll("#app>[data-modal-inert]"))
      ((e.inert = !1), delete e.dataset.modalInert);
    ((y("close").parentElement.className = ""),
      y("overlay").classList.remove("liveLights"),
      bs?.(),
      (bs = null),
      Ee("overlay", !1),
      it("content", ""));
  }
  function Is() {
    Ie.discard() && gt();
  }
  he("close", Is);
  he("overlay", (e) => {
    e.target === y("overlay") && Is();
  });
  function nr(e, t, o, a = "", r = !1) {
    return (
      '<button class="item ' +
      (r ? "selected" : "") +
      '" id="' +
      e +
      '">' +
      qe(t) +
      "<span>" +
      Lt(o) +
      (a ? "<small>" + Lt(a) + "</small>" : "") +
      "</span>" +
      (r ? qe("Check") : "") +
      "</button>"
    );
  }
  function ao(e, t, o) {
    return '<button class="main" id="' + e + '">' + qe(t) + Lt(o) + "</button>";
  }
  function li(e = !1) {
    if (Ie.locked) {
      Ie.details();
      return;
    }
    Wt(
      u.apt ? "Select apartment" : "Select floor",
      Array.from({ length: $e.levels }, (t, o) =>
        nr(
          "lv" + o,
          "Layers",
          Ot(o),
          (u.apt ? "Floor " + (o + 1) + " \xB7 2 bedrooms" : Cs(u)) +
            " \xB7 " +
            (o * 3.4 * u.sy).toFixed(1) +
            " m above entry",
          G === o,
        ),
      ).join(""),
    );
    for (let t = 0; t < $e.levels; t++)
      he("lv" + t, () => {
        gt(); if(e||pe==="slice")lr(t);else {G=t;lt(pe,pe==="walk"?rt:0)}
      });
  }
  he("level", () => li());
  function Xi() {
    (Wt(
      Ot(),
      Rt()
        .map((e, t) =>
          nr(
            "rm" + t,
            u.photos[G + "-" + t] ? "Image" : "DoorOpen",
            e,
            wa(t),
            pe === "walk" && t === rt,
          ),
        )
        .join(""),
    ),
      Rt().forEach((e, t) =>
        he("rm" + t, () => {
          (gt(), lt("walk", t));
        }),
      ));
  }
  he("room", Xi);
  function js(e) {
    let t = Object.keys(u.photos).sort();
    if (!t.length) return;
    let o = u.photos[e],
      [a, r] = e.split("-").map(Number),
      s = (P) => {
        let [B, $] = P.split("-").map(Number),
          ae = G;
        G = B;
        let D = Ot() + " \xB7 " + Rt()[$];
        return ((G = ae), D);
      },
      i = u.panoramas?.[e];
    if (
      (Wt(
        s(e),
        '<select aria-label="Property photos" id="photoList">' +
          t
            .map(
              (P) =>
                '<option value="' +
                P +
                '" ' +
                (P === e ? "selected" : "") +
                ">" +
                Lt(s(P)) +
                "</option>",
            )
            .join("") +
          '</select><div id="photostage">' +
          (i
            ? '<canvas aria-label="Drag to look around the panorama" id="pano"></canvas>'
            : '<img alt="Room photo" src="' + Lt(o) + '">') +
          "</div><small>" +
          (i ? "Drag to look around. " : "") +
          (Ie.current()?.demo
            ? "This sample is a simulated view."
            : "This photo shows the lighting at capture time.") +
          "</small>" +
          ao("modelRoom", "Footprints", "Walk through model")+
          (t.length>1?'<div class="photoNav"><button id="prevPhoto">← Previous</button><small>'+(t.indexOf(e)+1)+' / '+t.length+'</small><button id="nextPhoto">Next →</button></div>':""),
      ),
      y("close").parentElement.classList.add("photodialog"), t.length>1 && (he("prevPhoto",()=>js(t[(t.indexOf(e)+t.length-1)%t.length])),he("nextPhoto",()=>js(t[(t.indexOf(e)+1)%t.length]))),
      (y("photoList").onchange = (P) => js(P.target.value)),
      he("modelRoom", () => {
        ((G = a), gt(), lt("walk", r));
      }),
      !i)
    )
      return;
    let f = new window.Image(),
      d = y("pano"),
      m = d.getContext("2d"),
      g = 0,
      S = 0,
      k = null,
      M = !1;
    ((f.onload = () => {
      let P = document.createElement("canvas"),
        B = P.getContext("2d"),
        $ = (P.width = f.width),
        ae = (P.height = f.height);
      B.drawImage(f, 0, 0);
      let D = new Uint32Array(B.getImageData(0, 0, $, ae).data.buffer),
        O = (d.width = Zt(1050, Math.floor(d.clientWidth * 1.4))),
        V = (d.height = jt((O * d.clientHeight) / d.clientWidth)),
        Q = m.createImageData(O, V),
        Se = new Uint32Array(Q.data.buffer);
      function ke() {
        let q = Je(S),
          N = Ve(S),
          X = Xo(O, V, d.clientWidth);
        for (let I = 0; I < V; I++) {
          let Pe = (V / 2 - I) / X,
            Le = q + N * Pe,
            K = N - q * Pe;
          for (let Z = 0; Z < O; Z++) {
            let te = (Z - O / 2) / X,
              A = (Math.atan2(te, K) + g) / (yo * 2) + 0.5,
              C = 0.5 - Math.atan2(Le, Math.sqrt(te * te + K * K)) / yo;
            Se[I * O + Z] =
              D[
                Zt(ae - 1, Math.floor(C * ae)) * $ +
                  Math.floor((A - Math.floor(A)) * $)
              ];
          }
        }
        (m.putImageData(Q, 0, 0), (M = !1));
      }
      (ke(),
        (d.onpointerdown = (q) => {
          (d.setPointerCapture(q.pointerId), (k = [q.clientX, q.clientY]));
        }),
        (d.onpointermove = (q) => {
          k &&
            ((g -= ((q.clientX - k[0]) * 3.4) / d.clientWidth),
            (S = ct(
              S + ((q.clientY - k[1]) * 2.1) / d.clientHeight,
              -1.55,
              1.55,
            )),
            (k = [q.clientX, q.clientY]),
            M || ((M = !0), requestAnimationFrame(ke)));
        }),
        (d.onlostpointercapture = () => (k = null)));
    }),
      (f.src = o));
  }
  he("photo", () => js(u.photos[_a] ? _a : Object.keys(u.photos)[0]));
  function Ca() {
    return Tt.active ? Ie.portfolio() : Ie.details();
  }
  he("choose", Ca);
  he("dealLabel", Ca);
if(y("dayCompare"))he("dayCompare",dayStudy);
function dayStudy(){
  if(Tt.active||pe==='pair'||rr)return;
  const times=[0,1,2,3,4,5,6].map(j=>Math.round((to.rise??360)+((to.set??1080)-(to.rise??360))*(j+.5)/7));
  const rooms=Rt().slice(0,6);
  Wt("Sunlight by room",'<div class="sunStudy"><b>'+Lt(u.name)+' · '+Lt(Ot())+'</b><small>'+It+' · '+Lt(u.place)+'</small><div id="studyRows">Calculating shadows…</div><small>Estimated percentage of floor area in direct sun at seven local times. Gold means more sun. Blue means more shade. The model assumes clear skies and uses the modeled roof, walls and surroundings. Select a time to see the floor.</small></div>');
  const box=y("studyRows"), results=[];
  function compute(){
    if(!box.isConnected)return;
    const when=times[results.length],sun=Ps.default.getPosition(gs(when),u.lat,u.lon),a=sun.azimuth+yo-u.bearing*fo;
    Wo=null;
    Vt.lighting(-Je(a)*Ve(sun.altitude),Je(sun.altitude),Ve(a)*Ve(sun.altitude),$e.levels*1.7*u.sy,(u.apt?40:35)*dt(u.sx,u.sz,u.sy),1);
    results.push(rooms.map((name,j)=>{
      const {x,z,w,d}=Mt(u,j,G);let total=0,n=0;
      for(let row=0;row<28;row++)for(let col=0;col<34;col++){
        let X=x+(col+.5)*w/34,Z=z+(row+.5)*d/28;
        if(_t(u,X/u.sx,Z/u.sz))continue;
        n++;if(sun.altitude>0)total+=Vt.probe(X,G*3.4*u.sy+.07,Z);
      }
      return Math.round(100*total/Math.max(n,1));
    }));
    if(results.length<times.length){box.textContent='Checking sunlight · '+results.length+' of 7';requestAnimationFrame(compute);return}
    box.innerHTML='<div class="sunGrid"><span>Local time</span>'+times.map((m,i)=>'<button data-slot="'+i+'">'+po(m).replace(" ","<br>")+'</button>').join('')+
      rooms.map((room,j)=>'<strong>'+Lt(room)+'</strong>'+results.map((row,i)=>'<button data-slot="'+i+'" aria-label="'+Lt(room)+' at '+po(times[i])+', '+row[j]+' percent" style="background:hsl('+(row[j]?42:205)+' '+(row[j]?92:38)+'% '+(row[j]?90-Math.sqrt(row[j])*3.3:91)+'%)">'+row[j]+'%</button>').join('')).join('')+'</div>';
    box.querySelectorAll("button").forEach(el=>el.onclick=()=>{
      gt();ot=times[+el.dataset.slot];Ma();if(pe!=="slice")lt("slice");Ft("sun");
    });
    Ue()
  }
  requestAnimationFrame(compute)
}

  he("dateBtn", () => {
    let e = (t) => (to[t] == null ? "\u2014" : po(to[t]));
    (Wt(
      "Sunlight settings",
      '<label>Date<input id="day" type="date" min="1901-01-01" max="2099-12-31" value="' +
        It +
        '"></label><div class="grid"><div class="stat">Sunrise<small>' +
        e("rise") +
        '</small></div><div class="stat">Sunset<small>' +
        e("set") +
        '</small></div></div><label>Interior lights<select id="lights"><option value="auto">Automatic at dusk</option><option value="on">Always on</option><option value="off">Always off</option></select></label><p>' +
        Lt(u.place) +
        " \xB7 UTC" +
        (u.offset >= 0 ? "+" : "") +
        u.offset +
        "<br>Sun elevation " +
        Bt.alt.toFixed(1) +
        "\xB0 \xB7 Azimuth " +
        jt(Bt.azimuth) +
        "\xB0</p><small>Clear-sky estimate using the modeled walls, trees and surrounding buildings. Actual shade depends on the real site.</small>" +
        ao("apply", "Check", "Apply settings") + nr("studyLaunch","Sun","Compare sunlight by room","View this floor through the day"),
    ),
      he("studyLaunch",()=>{y("apply").click();dayStudy()}), (y("lights").value = zt),
      (y("day").onchange = () => { const old=It;
        y("day").value &&
          y("day").validity.valid &&
          ((It = y("day").value),
          ya(),
          document
            .querySelectorAll(".stat small")
            .forEach((t, o) => (t.textContent = e(o ? "set" : "rise")))); It=old;ya();
      }),
      he("apply", () => {
        y("day").required=true;if(!y("day").reportValidity())return;It=y("day").value;if (zt !== y("lights").value) for (let t in wt) delete wt[t];
        ((zt = y("lights").value), Ie.saveModel(), gt(), ya());
      }));
  });
  he("help", () => {
    (Wt(
      "Explore the property",
      "<p><b>Viewing</b> \xB7 Press G to play the guided tour, Space to pause, and Esc to leave it. The arrow keys change stops.</p><p><b>Exterior</b> \xB7 Drag to orbit. Pinch, scroll or use + and \u2212 to zoom. Select a floor to open it. Tap the property name for exterior, floor plan and editing options.</p><p><b>3D floor</b> \xB7 Drag to rotate and tilt. Use Top view for a straight look down. Select a room to walk inside. The hidden roof and upper floors still cast shadows.</p><p><b>Walkthrough</b> \xB7 Walk up or down the central staircase in the two-storey homes. Move the mouse to look and use WASD to walk. Aim at a switch or cupboard and click. Press Esc to free your cursor, then click the scene or press M to resume. On touchscreens, drag to look and use the joystick or tap the floor to walk. Arrow keys turn or move. Switch floors and rooms with the top menus.</p><p><b>Cupboards</b> \xB7 Tap a door or drawer to open or shut it. Choose Cupboards to see storage in this room. Press E to use the centre of your view or open the list.</p><p><b>Field of view</b> \xB7 Press V or use the eye button to adjust the angle and camera height. Match screen uses your viewing distance and the width of the scene on your screen.</p><p><b>Lighting</b> \xB7 Choose Night. Tap the bulb by the room name, tap a wall switch or press L to compare off and on. The ceiling lamp icon opens the room switches and brightness controls. Auto at dusk clears manual settings for this floor.</p><p><b>Floor plan</b> \xB7 Select any room to go inside. The m/ft button switches metres and decimal feet. Scale lines show the model footprint excluding the porch. Room labels show approximate interior spans. The scale bar applies at floor centre.</p><p><b>Furniture</b> \xB7 Press F to furnish a room and H to hide or show all furniture. Press L to toggle a room light while walking. Set the actual item dimensions, then drag and rotate. Clearances use rectangular footprints. Confirm the delivery route and exact measurements on site.</p><p><b>Room details</b> \xB7 Tap dimensions while walking to set your eye height.</p><p><b>Ruler</b> \xB7 Select two visible surfaces to measure the straight-line distance between them.</p><p><b>Sun and shade</b> \xB7 Use the sun tool to highlight direct sunlight in gold. Drag the timeline or press play to simulate 24 hours. Select the date for sunrise and sunset times. Press J to compare direct sunlight by room, P for available photos and T to reach the stairs in a two-storey home.</p><small>Illustrative model. Measurements and light estimates are approximate. A room photo is a separate reference.</small>" +
        (mt ? "" : ao("startEdit", "Pencil", "Customise property")),
    ),
      mt || he("startEdit", () => Ie.details()));
  });
  he("full", async () => {
    try {
      document.fullscreenElement
        ? await document.exitFullscreen()
        : await document.documentElement.requestFullscreen();
    } catch {
      Ke("Full screen is unavailable in this browser.", "", "", 2800);
    }
  });
  function Ns(e, t) {
    let o = document.createElement("a");
    ((o.href = URL.createObjectURL(
      new Blob([e], { type: "text/html;charset=utf-8" }),
    )),
      (o.download = t),
      o.click(),
      setTimeout(() => URL.revokeObjectURL(o.href), 25e3));
  }
