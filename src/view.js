  var Xo = (e, t, o = innerWidth) => pr(e, t, Ct, o, devicePixelRatio);
  function zi() {
    try {
      localStorage.setItem("sunroom-lens-1", JSON.stringify(Ct));
    } catch {}
  }
  function Zo() {
    return cr(innerWidth, innerHeight, Xo(innerWidth, innerHeight) * pt);
  }
  function Ds() {
    let e = Math.round(Math.max(...Zo()));
    (Wt(
      "Field of view",
      '<small id="liveAngles"></small><div class="chipRow" id="viewMode"><button>Natural</button><button>Custom</button><button>Match screen</button></div><div class="dialogGroup" id="angleControls">' +
        Jo("visualAngle", "Long-side angle", 35, 110) +
        '</div><small id="angleNote">Natural uses 86\xB0 across a landscape display or 92\xB0 down a portrait display. Drag for a custom view.</small><div id="displayCal" hidden><small>Measure the visible scene from left to right, then the distance from your eyes to the screen. Sit centred for true-to-scale perspective.</small><div class="grid"><label>Scene width (cm)<input type="number" min="3" max="800" step="any" required id="sceneCm"></label><label>Eye distance (cm)<input type="number" min="5" max="1000" step="any" required id="seatCm"></label></div><small id="calNote" role="status"></small></div><div class="dialogGroup">' +
        Jo("viewHeight", "Eye height", 90, 205) +
        "</div>" +
        ao("finishLens", "Check", "Done"),
    ),
      y("overlay").classList.add("liveLights"),
      (y("sceneCm").value = Ct.widthCm ?? ""),
      (y("seatCm").value = Ct.distanceCm ?? ""));
    let t = Array.from(y("viewMode").children),
      o = y("visualAngle");
    o.value = e;
    function a() {
      let [f, d] = Zo();
      (He(
        "liveAngles",
        f.toFixed(1) +
          "\xB0 horizontal  \xB7  " +
          d.toFixed(1) +
          "\xB0 vertical",
      ),
        He("visualAngleValue", o.value + "\xB0"),
        He("viewHeightValue", jt(ft * 100) + " cm"),
        Ue());
    }
    function r(f) {
      ((Ct = f), (pt = 1), zi(), a());
    }
    function s() {
      let f = +y("sceneCm").value,
        d = +y("seatCm").value;
      if (!y("sceneCm").validity.valid || !y("seatCm").validity.valid)
        return (He("calNote", "Enter both measurements to calibrate."), !1);
      let m = kl(f, d, innerWidth, devicePixelRatio);
      return dt(
        ...cr(
          innerWidth,
          innerHeight,
          pr(innerWidth, innerHeight, m, innerWidth, devicePixelRatio),
        ),
      ) > 125
        ? (He(
            "calNote",
            "This angle exceeds 125\xB0. Move farther back or use a smaller window.",
          ),
          !1)
        : (r(m),
          He(
            "calNote",
            "Calibrated for this display. Measure again if you move to another screen.",
          ),
          !0);
    }
    function i(f, d = !0) {
      let m = f === "match";
      if (
        (t.forEach((g, S) => {
          let k = ["natural", "custom", "match"][S] === f;
          (g.classList.toggle("sel", k), g.setAttribute("aria-pressed", k));
        }),
        Ee("displayCal", m),
        Ee("angleControls", !m),
        Ee("angleNote", !m),
        !!d)
      ) {
        if (m) {
          s();
          return;
        }
        (f === "natural" && (o.value = innerWidth >= innerHeight ? 86 : 92),
          r(f === "natural" ? { mode: f } : { mode: f, degrees: +o.value }));
      }
    }
    (t.forEach(
      (f, d) => (f.onclick = () => i(["natural", "custom", "match"][d])),
    ),
      (o.oninput = () => i("custom")),
      (y("sceneCm").oninput = y("seatCm").oninput = s),
      (y("viewHeight").value = jt(ft * 100)),
      (y("viewHeight").oninput = () => {
        ((ft = +y("viewHeight").value / 100),
          (J.y = Oo(u, G, J.x / u.sx, J.z / u.sz) + ft),
          a());
      }),
      i(pt === 1 ? Ct.mode : "custom", !1),
      a(),
      Ct.mode === "match" &&
        He(
          "calNote",
          "Calibration is active. Measure the current view again if your display changes.",
        ),
      he("finishLens", () => {
        (!y("displayCal").hidden &&
          (!y("sceneCm").reportValidity() ||
            !y("seatCm").reportValidity() ||
            ((Ct.mode !== "match" ||
              Ct.widthCm !== +y("sceneCm").value ||
              Ct.distanceCm !== +y("seatCm").value) &&
              !s()))) ||
          gt();
      }));
  }
  he("lens", Ds);
  var Vo = new Map(),
    Xt = null,
    ws = () => $e.units.filter((e) => e.floor === G && e.room === rt),
    Bs = (e) => e.panels.some((t) => t.target),
    Fs = () => motionOff();
  function Xl() {
    let e = ws();
    (Ee("storage", pe === "walk" && e.length && !st),
      y("storage").classList.toggle("opened", e.some(Bs)));
  }
  function Oi(e) {
    let t = vl($e.units, e);
    if (t.length) {
      tt?.syncPanels(t);
      for (let o of t) Vo.set(o.unit.floor, 0);
      ((Wo = null), Ue());
    } else if (Vo.size) {
      let [o, a] = Vo.entries().next().value;
      (Vt.bakeRange(u.sx, u.sy, u.sz, o, a, a + 2),
        a === 14
          ? (Vo.delete(o), tt?.refreshLevel(Vt, o), Ue())
          : Vo.set(o, a + 2));
    }
  }
  function Bo(e, t, o = 0) {
    yt = null;
    let a = performance.now(),
      r = Fs(),
      s = !1,
      i = !1;
    for (let f of e)
      if (f.target !== +t) {
        if (t && yl(f, $e.units, $e.obstacles, Mt(u, f.unit.room, G))) {
          i = !0;
          continue;
        }
        if (
          t &&
          [0.2, 0.4, 0.6, 0.8, 1].some((d) => To(f, J.x, J.z, d, 0.135))
        ) {
          s = !0;
          continue;
        }
        bl(f, t, a + (r ? 0 : o), r);
      }
    (i
      ? Ke(
          "Something blocks the opening. Close nearby doors or move the furniture.",
          "",
          null,
          3e3,
        )
      : s &&
        Ke(
          "Step back to give it room.",
          "Move back",
          () => {
            let f = e[0].unit,
              d = Ua(
                f,
                Mt(u, f.room, G),
                Fo,
                $e.obstacles,
                G * 3.4 * u.sy + ft,
                Zo(),
              );
            (Ke(""),
              d
                ? ((J = d), Bo(e, !0))
                : Ke(
                    "No clear viewing spot. Move to the side and try again.",
                    "",
                    null,
                    2400,
                  ));
          },
          3200,
        ),
      Xl(),
      Ue());
  }
  function Ii(e) {
    let t = Ua(
        e,
        Mt(u, e.room, G),
        Fo,
        $e.obstacles,
        G * 3.4 * u.sy + ft,
        Zo(),
      ),
      o = !Bs(e);
    if (!t) {
      o
        ? Ke(
            "No clear viewing spot. Tap a visible handle to use it.",
            "",
            null,
            2700,
          )
        : Bo(e.panels, !1);
      return;
    }
    let a = Math.atan2(Je(J.yaw - t.yaw), Ve(J.yaw - t.yaw)),
      r = ct(a, -0.29, 0.29),
      s = ct(J.pitch - t.pitch, -0.12, 0.12);
    ((J = t),
      !Fs() &&
        Jt(r, s) > 0.02 &&
        (Xt = {
          at: performance.now(),
          dy: r,
          dp: s,
          yaw: J.yaw,
          pitch: J.pitch,
        }),
      Bo(e.panels, o, Xt ? 120 : 0));
  }
  function Kl() {
    if (!ws().length) {
      Ke("No cupboards in this room.", "", null, 1750);
      return;
    }
    st && Ft("");
    let e = ws().sort(
      (t, o) => +(o.name === "Wardrobe") - +(t.name === "Wardrobe"),
    );
    (Wt(
      "Cupboards & drawers",
      "<small>" +
        Lt(Rt()[rt]) +
        " \xB7 Choose a unit to face it and open or close it. Tap individual fronts in the room to move them separately.</small>" +
        e
          .map((t, o) => {
            let a = e.filter((i) => i.name === t.name),
              r = t.name + (a.length > 1 ? " " + (a.indexOf(t) + 1) : ""),
              s = t.panels.filter((i) => i.target).length;
            return (
              '<button class="item storageItem" id="unit' +
              o +
              '">' +
              qe(t.panels[0].slide ? "Layers" : "DoorOpen") +
              "<span>" +
              r +
              "<small>" +
              t.panels.length +
              (t.panels[0].slide ? " drawers" : " doors") +
              " \xB7 " +
              no(t.w) +
              " wide</small></span><b>" +
              (s ? "Close" : "Open") +
              "</b></button>"
            );
          })
          .join("") +
        (e.some(Bs)
          ? ao("shutUnits", "RotateCcw", "Close all in this room")
          : ""),
    ),
      e.forEach((t, o) =>
        he("unit" + o, () => {
          (gt(), Ke(""), Ii(t));
        }),
      ),
      y("shutUnits") &&
        he("shutUnits", () => {
          (gt(),
            Bo(
              e.flatMap((t) => t.panels),
              !1,
            ));
        }));
  }
  he("storage", Kl);
  function ji() {
    let e = J.x / u.sx,
      t = J.z / u.sz,
      o = Math.atan2(at.width / 2, at.f),
      a = (r) => [(2.27 * Je(r)) / u.sx, (-2.27 * Ve(r)) / u.sz].join(" ");
    (y("locator").firstElementChild.setAttribute(
      "d",
      "M0 0L" + a(J.yaw - o) + "L" + a(J.yaw + o) + "Z",
    ),
      y("locator").setAttribute("transform", "translate(" + e + " " + t + ")"));
  }
  function Ni() {
    let { w: e, d: t } = Mt(u, rt, G),
      o = Ie.current()?.rooms[G + "-" + rt],
      a = pe === "walk" && _t(u, J.x / u.sx, J.z / u.sz),
      r = [
        ["Width \xD7 run", Gl()],
        ["Rise", no(3.4 * u.sy)],
        ["Steps", St.n],
        ["Eye height", no(ft)],
      ];
    (Wt(
      a ? "Staircase" : Rt()[rt],
      "<p>" +
        Lt(Ot()) +
        " \xB7 " +
        Lt(u.name) +
        '</p><div class="grid">' +
        (a
          ? r
          : [
              ...(o?.w && o?.d
                ? [
                    ["Site measurement", vo(o.w) + " \xD7 " + no(o.d)],
                    [
                      "Site rectangle",
                      vo(o.w) * vo(o.d) > 0
                        ? +(o.w * o.d * ga() ** 2).toFixed(2) +
                          " " +
                          Eo() +
                          "\xB2"
                        : "\u2014",
                    ],
                  ]
                : []),
              ["Model span", wa(rt)],
              [
                "Model footprint",
                +(e * t).toFixed(2) +
                  " m\xB2 / " +
                  jt((e * t) / 0.3048 ** 2) +
                  " ft\xB2",
              ],
              [
                "Ceiling height",
                rt === 6
                  ? "Outdoor"
                  : u.cottage
                    ? no(3.16 * u.sy) + " to " + no(5.57 * u.sy)
                    : no(3.105 * u.sy),
              ],
              ["Eye height", no(ft)],
            ]
        )
          .map(
            ([s, i]) =>
              '<div class="stat"><small>' + s + "</small>" + i + "</div>",
          )
          .join("") +
        "</div>" +
        (!a && o?.note ? "<p>" + Lt(o.note) + "</p>" : "") +
        '<label>Eye height (cm)<input id="eyeHeight" type="number" value="' +
        jt(ft * 100) +
        '" min="90" max="205"></label>' +
        ao("eyeApply", "Check", "Apply eye height") +
        (a || mt ? "" : ao("walkPlan", "Sofa", "Plan furniture")) +
        "<small>Dimensions are estimates from the model. Wall trim and fixtures can reduce available space.</small>",
    ),
      he("eyeApply", () => {
        !y("eyeHeight").reportValidity() ||
          !y("eyeHeight").value ||
          ((ft = +y("eyeHeight").value / 100),
          (J.y = Oo(u, G, J.x / u.sx, J.z / u.sz) + ft),
          gt(),
          Ue());
      }),
      !a && !mt && he("walkPlan", or));
  }
  var ft = _e.eye ?? 1.6;
  he("roomSize", Ni);
  he("mini", () => lt("slice"));
  y("estateLogo").innerHTML = document.querySelector(
    "#app > header .logo",
  ).innerHTML;
  Rl();
  var Tt = Bl(Vt, (e, t, o) => {
      if (!o) {
        ((u = e), (G = t), Sa());
        return;
      }
      Hi(e, t, o);
    }),
    rr = !1;
  function er(e) {
    ((rr = e),
      (y("app").inert = e),
      y("app").classList.toggle("inFlight", e),
      co());
  }
  var Ya = () => new Promise((e) => requestAnimationFrame(e));
  async function Hi(e, t, o) {
    (er(!0), Tt.hide(!0));
    try {
      if (
        (await o.ready,
        await Ya(),
        (u = e),
        (G = t),
        Sa(),
        y("app").classList.add("inFlight"),
        pe === "pair")
      ) {
        (Ro(!1), await o.ready, o.reveal());
        let g = Array.from(y("twoModels").children).map((S, k) =>
          S.animate(
            [
              {
                opacity: 0,
                transform:
                  "translate(" +
                  (innerWidth / 2 -
                    S.getBoundingClientRect().left -
                    S.clientWidth / 2) +
                  "px," +
                  (innerHeight / 2 -
                    S.getBoundingClientRect().top -
                    S.clientHeight / 2) +
                  "px) scale(.48)",
              },
              { opacity: 1, transform: "translate(0,0) scale(1)" },
            ],
            {
              duration: openingTime(810),
              delay: openingTime(k * 85),
              easing: "cubic-bezier(.25,.62,.27,1)",
              fill: "backwards",
            },
          ),
        );
        await Promise.all(g.map((S) => S.finished));
        return;
      }

      // Composite the finished high-resolution cutaway even on slow renderers.
      Ro(false);xs=false;await o.ready;
      const span=ti(innerWidth,innerHeight,innerWidth,innerHeight).span;
      const begin=Math.max(.21,Math.min(.94,o.width/span));
      const anim=We.animate([{scale:begin,opacity:0},{opacity:1,offset:.36},{scale:1,opacity:1}],{duration:openingTime(835),easing:'cubic-bezier(.26,.04,.16,1)'});
      o.reveal();await anim.finished;
    } finally {
      (Ee("estate", !1),
        o.clean(),
        er(!1),
        y("app").classList.add("arrived"),
        Ue(),
        setTimeout(() => y("app").classList.remove("arrived"), 370));
    }
  }
  async function Aa(e = !1, t = u) {
    Ao();
    let o = e && u === t && pe === "slice" && !Tt.active;
    (gt(), So(!1), co(), Ft(""), (yt = null), Tt.show(e, t));
    let a = o && Tt.reassemble(G);if(!a&&pe!=="estate"&&!motionOff()&&y("app").className!=="inEstate"&&y("app").className!==""){y("town").animate([{opacity:0,scale:1.24},{opacity:1,scale:1}],{duration:durationFor(735),easing:glide});y("lots").animate([{opacity:0,translate:"0 16px"},{opacity:1,translate:"0 0"}],{duration:durationFor(475),delay:durationFor(190),fill:"backwards"})}
    if (a) {
      er(!0);
      try {
        await a.ready;
      } finally {
        (a.clean(), er(!1));
      }
    }
    y("app").className = "inEstate";
  }
  function Ui() {
    if (pe !== "slice" && pe !== "pair") {
      lt("slice");
      return;
    }
    if (pe === "slice" && xt(u)) {
      reopenPair();
      return;
    }
    mt ? Ca() : Aa(!!u.apt && !Ie.locked);
  }
  he("estateBack", () =>
    mt ? Ca() : Ie.locked ? Ie.portfolio() : Aa(!!u.apt),
  );
  he("estateHelp", () =>
    Wt(
      "Explore the estate",
      "<p>Drag to rotate the 3D model, or pinch to zoom. Tap any building or its name to look inside.</p><p><b>Aria Heights</b> opens into seven floors. Select a level to see its roofless apartment.</p><p>Palm Residence and Lakeside Mansion show both floors. Drag to rotate, tap a floor, then tap a room. Walk up or down the central staircase or use the floor menu. In a home, choose <b>Walkthrough</b> or tap a room to go inside. Open Properties for saved listings, comparison, visits and backups. Select Listing inside a home to prepare a tour or brochure.</p><small>The neighbourhood is an illustrative collection of sample properties from different locations.</small>",
    ),
  );
  he("estateFull", () => y("full").click());
  he("library", Ca);
  function Sa(e = !0, t = null) {
    (Ie.activate(u, G, t),
      mt
        ? ((document.title = u.name + " \xB7 Sunroom"),
          (wt = u.switches ??= u === _e.home ? _e.overrides || {} : {}),
          t && Ie.multiple && (zt = "auto"))
        : u !== _e.home && (zt = "auto"));
    let o = Tt.active;
    if (
      !mt &&
      ((wt = u.switches ??= u === _e.home ? _e.overrides || {} : {}), e)
    )
      try {
        u.finishes =
          JSON.parse(localStorage.getItem($a(u) + "-finishes")) ||
          u.finishes ||
          {};
      } catch {}
    if (
      (Ts(),
      o && Tt.hide(),
      (rt = 0),
      (Lo = !0),
      y("toggleNames").classList.remove("off"),
      y("toggleNames").setAttribute("aria-pressed", !0),
      Wl(),
      Vl(),
      !mt && e)
    )
      try {
        u.layouts = JSON.parse(localStorage.getItem($a(u))) || u.layouts || {};
      } catch {}
    (ba(),
      ya(),
      He("title", u.name),
      He("place", u.place),
      He("beds", Ri(u)),
      He("area", Ul()),
      He("kind", Cs(u)),
      He("enterLabel", u.apt && !Ie.locked ? "Choose apartment" : "Enter home"),
      (xa = -1),
      lt(xt(u) ? "pair" : "slice"),
      o &&
        !motionOff() &&
        y("app").animate(
          [
            { opacity: 0.52, scale: 0.975 },
            { opacity: 1, scale: 1 },
          ],
          { duration: 310, easing: "ease-out" },
        ));
  }
  y("enter").querySelector("b").id = "enterLabel";
  function ya() {
    let e = Ps.default.getTimes(gs(720), u.lat, u.lon),
      t = (r) => (isNaN(+r) ? null : jt((r - gs(0)) / 6e4 + 1440) % 1440);
    to = {
      rise: t(e.sunrise),
      set: t(e.sunset),
      noon: t(e.solarNoon),
      night: 1320,
    };
    for (let [r, s] of Object.entries(to))
      ((y(r).disabled = s == null),
        (y(r).title = s == null ? "Unavailable" : po(s)));
    let o = to.rise / 14.39,
      a = to.set / 14.39;
    ((y("gradient").style.background =
      "linear-gradient(90deg,#637cba,#97afd9 " +
      dt(0, o - 8) +
      "%,#ffab60 " +
      o +
      "%,#ffda7e " +
      (o + 9) +
      "%,#ffe499 50%,#ffbb60 " +
      (a - 6) +
      "%,#ff9667 " +
      a +
      "%,#8e85ba " +
      (a + 8) +
      "%,#657fbe)"),
      it(
        "dateBtn",
        qe("CalendarDays") +
          new Date(It + "T12:00:00Z").toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
            timeZone: "UTC",
          }) +
          qe("ChevronDown"),
      ),
      Ma());
  }
  function syncTheme6(on){
    const estate=y("estate"),button=y("twilight");
    document.documentElement.classList.toggle("afterDark",on);
    if(estate.classList.contains("night")===on)return;
    estate.classList.toggle("night",on);
    button.setAttribute("aria-pressed",String(on));
    button.title=on?"Day mode":"Night mode";
    if(Tt?.active)Tt.refresh();
  }
  function Ma() {
    st === "sun" &&
      y("tip").textContent.includes(" at ") &&
      Ke("Select a surface to check sunlight", "Done", () => Ft(""));
    let e = Ps.default.getPosition(gs(ot), u.lat, u.lon),
      t = e.azimuth + yo - u.bearing * fo;
    ((Bt = {
      azimuth: (e.azimuth / fo + 540) % 360,
      alt: e.altitude / fo,
      x: -Je(t) * Ve(e.altitude),
      y: Je(e.altitude),
      z: Ve(t) * Ve(e.altitude),
    }),
      syncTheme6(Bt.alt < -6),
      (y("hours").value = ot),
      y("hours").setAttribute("aria-valuetext", po(ot)),
      He("clock", po(ot)),
      it(
        "alt",
        Bt.alt > 0
          ? qe("Sun") + jt(Bt.alt) + "\xB0"
          : Bt.alt > -6
            ? qe(ot < to.noon ? "Sunrise" : "Sunset") + "Twilight"
            : qe("Moon") + "Night",
      ),
      (y("alt").title =
        "Elevation " +
        Bt.alt.toFixed(1) +
        "\xB0 \xB7 Azimuth " +
        jt(Bt.azimuth) +
        "\xB0"),
      Ue());
  }
  function So(e) {
    ((ha = e),
      it("play", qe(e ? "Pause" : "Play")),
      y("play").setAttribute(
        "aria-label",
        e ? "Pause time lapse" : "Play time lapse",
      ),
      (ma = performance.now()),
      Ue());
  }
  he("play", () => So(!ha));
  for (let e of ["rise", "noon", "set", "night"])
    he(e, () => {
      (So(!1),
        (ot = to[e]),
        Ma(),
        e === "night" &&
          (st && Ft(""),
          pe === "walk"
            ? Ke(
                Rt()[rt] + " \xB7 Light " + (Do(rt) ? "on" : "off"),
                Do(rt) ? "Turn off" : "Turn on",
                () => va(rt),
                3400,
              )
            : Ke("Night \xB7 " + Ot(), "Room lights", Rs, 3e3)));
    });
  y("hours").oninput = (e) => {
    (So(!1), (ot = +e.target.value), Ma());
  };
  he("collapse", () => {
    (y("panel").classList.toggle("slim"), Ue());
  });
  function Ue() {
    ((xs = !0), (Hl = performance.now()));
  }
  function Ko([e, t, o]) {
    let { width: a, height: r, f: s } = at,
      i = e - J.x,
      f = t - J.y,
      d = o - J.z,
      m = i * Ve(J.yaw) + d * Je(J.yaw),
      g = i * Je(J.yaw) - d * Ve(J.yaw),
      S = g * Ve(J.pitch) + f * Je(J.pitch);
    return [
      innerWidth * (0.5 + (m * s) / (a * S)),
      innerHeight *
        (0.5 - ((f * Ve(J.pitch) - g * Je(J.pitch)) * s) / (r * S)) +
        at.offset,
      S,
    ];
  }
  function sr(e, t) {
    let { width: o, height: a, f: r } = at,
      s = ct(jt((e * o) / innerWidth), 0, o - 1),
      i = ct(jt((t * a) / innerHeight), 0, a - 1),
      f = tt
        ? 1 / (tt.sample(s, i).depth || 1 / 0)
        : new Float32Array(Vt.memory.buffer, Vt.depth(), o * a)[s + i * o];
    if (!f) return;
    let d = (s - o / 2) / r,
      m = (a / 2 - i) / r,
      g = Ve(J.pitch) - m * Je(J.pitch);
    return [
      J.x + (d * Ve(J.yaw) + g * Je(J.yaw)) / f,
      J.y + (m * Ve(J.pitch) + Je(J.pitch)) / f,
      J.z + (d * Je(J.yaw) - g * Ve(J.yaw)) / f,
    ];
  }
  function Ro(e) {
    let t = innerWidth,
      o = innerHeight,
      [a, r] = Uo(t, o, e);
    if (pe === "orbit") {
      let { theta: k, phi: M, radius: P } = De,
        B = P * Ve(M);
      J = {
        x: -Je(k) * B,
        y: $e.levels * 1.7 * u.sy + P * Je(M),
        z: Ve(k) * B + 0.8 * u.sz,
        yaw: k,
        pitch: -M,
      };
    }
    let s =
      pe === "orbit"
        ? Zt(a * (u.apt ? 1.1 : 0.97), r * (u.apt ? 0.945 : 1.63)) * pt
        : Xo(a, r) * pt;
    pe === "orbit" && t / o < 0.85 && (s = a * (u.apt ? 1.18 : 1.005) * pt);
    let i = 0;
    if (pe === "slice") {
      let k = ti(a, r, t, o);
      ((s = k.f), (i = k.offset));
    }
    at = { width: a, height: r, f: s, offset: i };
    let f = [ot, It, !e, u.bearing].join("/");
    if (
      (!tt || pe === "plan") &&
      Wo !== f &&
      !(e && Wo === [ot, It, !0, u.bearing].join("/"))
    ) {
      let k = Bt;
      (Vt.lighting(
        k.x,
        k.y,
        k.z,
        $e.levels * 1.7 * u.sy,
        (u.apt ? 40 : 35) * dt(u.sx, u.sz, u.sy),
        +!e,
      ),
        (Wo = f));
    }
    if (pe === "plan") {
      qi(e);
      return;
    }
    if (pe === "pair") {
      Gi(e);
      return;
    }
    let d = ka();
    (Ql(
      We,
      Li,
      [J.x, J.y, J.z, Je(J.yaw), Ve(J.yaw), Je(J.pitch), Ve(J.pitch)],
      G,
      a,
      r,
      s,
      e,
      pe === "slice" ? 21 + G : 10,
    ),
      (y("needle").style.transform =
        "rotate(" + (-J.yaw / fo - u.bearing + 180) + "deg)"));
    let [m, g, S] = Ko([0, ((u.apt ? 2 : G) * 3.4 + 1.6) * u.sy, 5.82 * u.sz]);
    if (
      (Ee(
        "enter",
        pe === "orbit" &&
          !st &&
          S > 1 &&
          Ve(J.yaw) > 0.21 &&
          g < innerHeight * 0.77 &&
          m > 42 &&
          m < innerWidth - 42,
      ),
      (y("enter").style.left = m + "px"),
      (y("enter").style.top = g + "px"),
      pe === "walk" && (Qo(), ji(), Ls(), Xl(), y("liveAngles")))
    ) {
      let [k, M] = Zo();
      He(
        "liveAngles",
        k.toFixed(1) +
          "\xB0 horizontal  \xB7  " +
          M.toFixed(1) +
          "\xB0 vertical",
      );
    }
    (y("lighting").setAttribute("aria-pressed", d[G] !== 0),
      pe === "slice" && !rr && (Ji(), Bi()),
      eo.length && _l());
  }
  function Ql(e, t, o, a, r, s, i, f, d) {
    (e.width !== r || e.height !== s) && ((e.width = r), (e.height = s));
    let m = ka();
    if (tt)
      try {
        tt.render(
          t,
          r,
          s,
          o,
          i,
          d,
          [Bt.x, Bt.y, Bt.z],
          $e.levels * 1.7 * u.sy,
          (u.apt ? 40 : 35) * dt(u.sx, u.sz, u.sy),
          [u.sx, u.sy, u.sz],
          m,
          st === "sun",
          [0, 0, 0],
          pe === "walk",
        );
      } catch (g) {
        (pa(g), (Wo = null), Ro(f));
        return;
      }
    else
      (Vt.roomLight?.(
        u.sx,
        u.sy,
        u.sz,
        ...m,
        Ze.temp,
        Ze.power,
        Ze.exposure,
        +Ze.occlusion,
      ),
        Vt.render(
          r,
          s,
          ...o,
          i,
          d,
          +f,
          +(m[a] > 0),
          +(pe === "walk"),
          +(st === "sun"),
          Math.atan2(o[0], o[2]),
        ),
        t.putImageData(
          new ImageData(
            new Uint8ClampedArray(Vt.memory.buffer, Vt.pixels(), r * s * 4),
            r,
            s,
          ),
          0,
          0,
        ));
  }
  function Gi(e) {
    let t = [y("groundModel"), y("upperModel")],
      o = t[0].clientWidth,
      a = t[0].clientHeight;
    if (o < 1 || a < 1) return;
    let [r, s] = Uo(o, a, e),
      i = De.theta,
      f = De.phi,
      d = 44 * dt(u.sx, u.sz),
      m = [0, 1].map((S) => Yl(S, i, f, d)),
      g = Zt(...m.map((S) => Zt((r * 0.956) / S.width, (s * 0.91) / S.height)));
    for (let [S, k] of t.entries()) {
      let M = m[S];
      (k.width !== r || k.height !== s) && ((k.width = r), (k.height = s));
      let P = [
        -d * Je(i) * Ve(f),
        (S * 3.4 + 0.6) * u.sy + d * Je(f),
        d * Ve(i) * Ve(f) + M.z0,
        Je(i),
        Ve(i),
        -Je(f),
        Ve(f),
      ];
      ((k.style.translate = "0 " + (-M.mid * g * a) / s + "px"),
        Ql(k, k.getContext("2d"), P, S, r, s, g, e, 21 + S));
    }
  }
  function Yl(e, t, o, a) {
    let r = u.wide && e === 0,
      s = (r ? 2.75 : 0.78) * u.sz,
      i = [],
      f = [];
    for (let d of [-7.26 * u.sx, 7.26 * u.sx])
      for (let m of [-(r ? 7.4 : 5.46) * u.sz, (r ? 7.4 : 5.46) * u.sz])
        for (let g of [-0.91 * u.sy, 0.94 * u.sy]) {
          let S = d * Ve(t) + m * Je(t),
            k = d * Je(t) - m * Ve(t),
            M = a + k * Ve(o) - g * Je(o);
          (i.push(S / M), f.push(-(g * Ve(o) + k * Je(o)) / M));
        }
    return {
      z0: s,
      width: dt(...i) - Zt(...i),
      height: dt(...f) - Zt(...f),
      mid: (dt(...f) + Zt(...f)) / 2,
    };
  }

  async function lr(e) {
    if(rr)return;
    const pair=pe==="pair", sameView=pair||pe==="slice", angle={...De}, zoom=pt;
    const move=!motionOff();
    const copies=[];
    function lift(canvas, chosen){
      if(!move||canvas.hidden||!canvas.width)return;
      const r=canvas.getBoundingClientRect(), c=document.createElement("canvas");
      if(!r.width)return;
      c.width=canvas.width;c.height=canvas.height;c.getContext('2d').drawImage(canvas,0,0);
      Object.assign(c.style,{position:'fixed',pointerEvents:'none',zIndex:chosen?8:7,top:r.top+'px',left:r.left+'px',width:r.width+'px',height:r.height+'px',filter:'drop-shadow(0 16px 22px #213b3426)'});
      document.body.append(c);copies.push({c,r,chosen});
    }
    if(pair){lift(y("upperModel"),!!e);lift(y("groundModel"),!e)}else lift(We,true);
    er(true);
    try{
      G=e;rt=0;xa=-1;lt("slice");
      if(sameView){De=angle;pt=pair?1:zoom;zs()}
      if(!copies.length)return;
      y("app").classList.add("inFlight");
      Ro(false); xs=false;
      const anim={duration:durationFor(780),easing:'cubic-bezier(.28,.02,.18,1)',fill:'both'};
      const jobs=copies.map(({c,r,chosen})=>{
        if(!chosen)return c.animate([{opacity:1},{opacity:0,transform:"scale(.86)"}],{...anim,duration:durationFor(385)});
        const x=innerWidth/2-r.left-r.width/2,dy=innerHeight/2+at.offset-r.top-r.height/2;
        const dest=pair?'translate('+x+'px,'+dy+'px) scale('+Math.min(1.62,innerWidth/r.width)+')':'scale(1.055)';
        return c.animate([{opacity:1,transform:'none'},{opacity:1,offset:.39},{opacity:0,transform:dest}],anim)
      });
      jobs.push(We.animate([{opacity:0,scale:pair?.78:.95},{opacity:0,offset:.24},{opacity:1,scale:1}],anim));
      await Promise.allSettled(jobs.map(a=>a.finished));jobs.forEach(a=>a.cancel());
    }finally{copies.forEach(({c})=>c.remove());er(false);Ue()}
  }
  function Vi() {
    He("pairName", u.name);
    for (let [e, t] of Array.from(y("twoModels").children).entries())
      ((t.querySelector("small").textContent = e
        ? "Lounge \xB7 3 bedrooms \xB7 Balcony"
        : u.wide
          ? "Living \xB7 Dining \xB7 Pool terrace"
          : "Living \xB7 Kitchen \xB7 Bedroom"),
        t.setAttribute("aria-label", "Open " + Ot(e) + " of " + u.name));
  }
  for (let [e, t] of Array.from(y("twoModels").children).entries()) {
    let o = null,
      a = !1;
    ((t.onpointerdown = (r) => {
      tiltSequence++; ((o = { x: r.clientX, y: r.clientY, a: De.theta, b: De.phi }),
        t.setPointerCapture(r.pointerId),
        (a = !1));
    }),
      (t.onpointermove = (r) => {
        if (!o) return;
        let s = r.clientX - o.x,
          i = r.clientY - o.y;
        (!a && Jt(s, i) < 6) ||
          ((a = !0),
          (De.theta = o.a + s * 0.005),
          (De.phi = ct(o.b + 0.004 * i, 0.43, yo / 2)),
          He("pairRotateText", De.phi > 1.56 ? "Angled view" : "Top view"),
          Ue());
      }),
      (t.onlostpointercapture = () => (o = null)),
      (t.onclick = (r) => {
        (!r.detail || !a) && lr(e);
      }));
  }
  he("bothLevels", reopenPair);
  he("pairOutside", () => lt("orbit"));
  he("pairRotate",()=>tiltModel(true));
  function _l() {
    let e = eo.map(Ko);
    if (e.some((o) => o[2] <= 0)) {
      it("measure", "");
      return;
    }
    let t = e
      .map(
        ([o, a]) =>
          '<circle cx="' +
          o +
          '" cy="' +
          a +
          '" r="6" fill="#ffcf68" stroke="#222" stroke-width="2"/>',
      )
      .join("");
    (e.length === 2 &&
      (t =
        '<line stroke="#ffcf68" stroke-width="3" x1="' +
        e[0][0] +
        '" y1="' +
        e[0][1] +
        '" x2="' +
        e[1][0] +
        '" y2="' +
        e[1][1] +
        '"/>' +
        t),
      it("measure", t));
  }
  function Qo(e = !1) {
    let t = J.x / u.sx,
      o = J.z / u.sz,
      a =
        o > 4.5
          ? 6
          : t < -1.6
            ? o > 0.17
              ? 0
              : 1
            : t > 1.6
              ? o > 0.17
                ? 2
                : 3
              : o < -2.36
                ? 5
                : 4,
      r = _t(u, t, o);
    (a === xa && !e && r === y("room").classList.contains("stairs")) ||
      (y("room").classList.toggle("stairs", r),
      (xa = a),
      (rt = a),
      He("roomSize", r ? Gl() : wa(a)),
      (_a = G + "-" + a),
      it(
        "level",
        qe("Layers") + "<span>" + Lt(Ot()) + "</span>" + qe("ChevronDown"),
      ),
      it(
        "room",
        qe("DoorOpen") +
          (pe === "plan" ? "Choose room" : r ? "Staircase" : Rt()[a]) +
          qe("ChevronDown"),
      ),
      Ee("photo", Object.keys(u.photos).length > 0),
      (y("photo").title = u.photos[_a]
        ? "View this room photo"
        : "View property photos"));
  }
  function Wi() {
    ((pt = 1),
      (De = {
        theta: u.apt ? 0.265 : 0.335,
        phi: u.apt ? 0.115 : 0.066,
        radius: (u.apt ? 40 : 25.6) * dt(u.sx, u.sz, u.sy),
      }),
      pe === "slice" && ((De.theta = 0.32), (De.phi = 1.025), zs()),
      (yt = null),
      (eo = []),
      it("measure", ""),
      Ue());
  }
  function ks(e) {
    let [t, o, a] = [
      [-2.1, 1.29, -111],
      [-2.05, -1.33, -63],
      [2.16, 1.26, 111],
      [2.06, -1.34, 65],
      [0, 3.85, 0],
      [0, -2.69, 9],
      [-0.2, 5.32, -153],
    ][e];
    (e === 6 && u.wide && !G && ((t = -0.05), (o = 5.17), (a = 125)),
      e === 4 && xt(u) && G && ((o = -1.86), (t = 0), (a = 180)),
      e === 2 &&
        Rt()[e].startsWith("Bed") &&
        !u.layouts?.[G + "-" + e] &&
        ((t = 2.67), (o = 3.52), (a = 43)),
      e === 1 && u.cottage && ((t = -2.18), (o = -3.81), (a = -139)),
      (J = {
        x: t * u.sx,
        z: o * u.sz,
        y: G * 3.4 * u.sy + ft,
        yaw: a * fo,
        pitch:
          e === 4 && G && xt(u) ? -0.52 : e === 1 && u.cottage ? -0.19 : -0.12,
      }),
      e < 4 &&
        u.layouts?.[G + "-" + e] &&
        ((J.x = (e < 2 ? -1 : 1) * (1.68 * u.sx + 0.32)),
        (J.z = (e % 2 ? -1.34 : 1.34) * u.sz)),
      (pt = 1),
      (yt = null));
    let r = $e.units.find(
      (s) =>
        s.floor === G &&
        s.room === e &&
        s.panels.some(
          (i) =>
            (i.target || i.pose) &&
            [i.pose, i.target].some((f) => To(i, J.x, J.z, f)),
        ),
    );
    if (r) {
      let s = Ua(r, Mt(u, e, G), Fo, $e.obstacles, J.y, Zo());
      s ? (J = s) : Bo(r.panels, !1);
    }
    (Qo(!0), Ue());
  }
  function qi(e) {
    let t = y("planLight"),
      o = e ? 98 : 294,
      a = e ? 63 : 189;
    ((t.width = o), (t.height = a));
    let r = t.getContext("2d"),
      s = r.createImageData(o, a),
      i = 0,
      f = o * a;
    if (Bt.alt > 0)
      for (let d = 0; d < a; d++)
        for (let m = 0; m < o; m++) {
          let g = ((m + 0.5) / o - 0.5) * 14,
            S = ((d + 0.5) / a - 0.5) * 9;
          if (G === 1 && _t(u, g, S)) {
            f--;
            continue;
          }
          let k = Vt.probe(g * u.sx, G * 3.4 * u.sy + 0.07, S * u.sz),
            M = 4 * (d * o + m);
          ((s.data[M] = 255),
            (s.data[M + 1] = 179),
            (s.data[M + 2] = 26),
            (s.data[M + 3] = k * 202),
            (i += k));
        }
    (r.putImageData(s, 0, 0),
      He(
        "coverage",
        Bt.alt <= 0
          ? "No direct sunlight"
          : ((i / f) * 100).toFixed(1) + "% of floor in direct sun",
      ));
  }
  function $l() {
    (it(
      "plan",
      Rt()
        .slice(0, 6)
        .map(
          (e, t) =>
            '<button data-room="' +
            t +
            '">' +
            e +
            "<small>" +
            wa(t) +
            "</small></button>",
        )
        .join(""),
    ),
      xt(u) &&
        y("plan").children[4].insertAdjacentHTML(
          "beforeend",
          '<small class="stairsHint">' +
            (G ? "\u2193 Downstairs" : "\u2191 Upstairs") +
            "</small>",
        ),
      (y("plan").style.aspectRatio = (14 * u.sx) / (9 * u.sz)));
    for (let e of y("plan").children)
      e.onclick = () => lt("walk", +e.dataset.room);
    y("plan").insertAdjacentHTML(
      "beforeend",
      '<canvas id="planLight"></canvas><span id="coverage"></span>',
    );
  }
  var Lo = !0;
  function ei() {
    pe === "slice" && Es();
    let e = u.apt && pe === "slice";
    He(
      "kind",
      e
        ? "Floor " + (G + 1) + " \xB7 " + Ot()
        : Cs(u) + (xt(u) && pe !== "orbit" ? " \xB7 " + Ot() : ""),
    );
    let t = Ie.current();
    if (t) {
      let o = t.info.ask
        ? so(t) + (t.demo ? " \xB7 Sample" : "")
        : "Listing details";
      (He("dealLabel", o), (y("dealLabel").title = "Open listing details"));
    }
    (Ee(
      "storeys",
      !Ie.locked &&
        ((pe === "slice" && !e && $e.levels > 1) ||
          (pe === "orbit" && $e.levels > 1)),
    ),
      it(
        "storeys",
        Array.from({ length: $e.levels }, (o, a) => {
          let r = $e.levels - 1 - a;
          return (
            '<button data-floor="' +
            r +
            '" aria-label="View ' +
            Lt(Ot(r)) +
            ' in 3D" aria-pressed="' +
            (r === G && pe === "slice") +
            '" class="' +
            (r === G && pe === "slice" ? "current" : "") +
            '"><b>' +
            (u.apt ? r + 1 : r || "G") +
            "</b><span>" +
            Lt(Ot(r)) +
            "</span></button>"
          );
        }).join(""),
      ));
    for (let o of y("storeys").children)
      o.onclick = () => {
        (pe === "slice" && G === +o.dataset.floor) || lr(+o.dataset.floor);
      };
  }
  function Es() {
    it(
      "names",
      Rt()
        .map(
          (e, t) =>
            '<button data-index="' +
            t +
            '" title="Walk into ' +
            e +
            '">' +
            e +
            "<small>" +
            wa(t) +
            "</small></button>",
        )
        .join(""),
    );

    for (let e of y("names").children){
      const idx=+e.dataset.index,key=G+'-'+idx,photo=u.photos?.[key];
      if(photo){
         const tag=document.createElement('span');tag.className="roomShot";
         tag.innerHTML=qe("Camera");tag.title="View "+Rt()[idx]+" photo";
         e.append(tag);
      }
      e.onclick = event => photo && event.target.closest('.roomShot')?js(key):lt("walk",idx);
    }
    xt(u) &&
      (y("names").insertAdjacentHTML(
        "beforeend",
        '<button id="stairTag">' +
          (G ? "\u2193 Ground floor" : "\u2191 First floor") +
          "</button>",
      ),
      he("stairTag", () => lr(1 - G)));
  }
  function Ji() {
    if ((Ee("names", Lo && !st && De.phi > 0.57), y("names").hidden)) return;
    let e = [
      [-4.26, 2.25],
      [-4.26, -2.12],
      [4.26, 2.23],
      [4.26, -2.12],
      [0, xt(u) ? 3.34 : 1],
      [0, -3.39],
      [0, u.wide && !G ? 8.09 : 5.27],
    ];
    xt(u) && e.push([0, 0.38]);
    for (let [t, [o, a]] of e.entries()) {
      let [r, s] = Ko([o * u.sx, (G * 3.4 + 0.57) * u.sy, a * u.sz]),
        i = y("names").children[t];
      ((i.style.left = r + "px"),
        (i.style.top = s + "px"),
        (i.hidden =
          (innerWidth < 610 && t >= 4 && t !== 7) ||
          s < 80 ||
          s > innerHeight - 85 ||
          r < 35 ||
          r > innerWidth - 35));
    }
  }
