  var $a = (e) =>
    "sunroom-furniture-v1-" +
    (ht.includes(e)
      ? ht.indexOf(e)
      : "custom-" +
        e.name +
        "-" +
        [e.apt, e.sx, e.sy, e.sz, e.wide, e.cottage].join("_"));
  function vs(e, t, o) {
    return (
      "<label>" +
      t +
      '<select id="' +
      e +
      '">' +
      Object.entries(o)
        .map(([a, r]) => '<option value="' + r + '">' + a + "</option>")
        .join("") +
      "</select></label>"
    );
  }
  function Jo(e, t, o, a, r = 1) {
    return (
      '<label><span class="flexLine">' +
      t +
      '<output id="' +
      e +
      'Value"></output></span><input type="range" id="' +
      e +
      '" min="' +
      o +
      '" max="' +
      a +
      '" step="' +
      r +
      '"></label>'
    );
  }
  function ys(e, t, o = () => {}) {
    let a = y(e);
    a.value = Ze[e];
    let r = () => {
      (He(e + "Value", a.value + t), o());
    };
    ((a.oninput = r), r());
  }
  function ql() {
    try {
      localStorage.setItem("sunroom-display-2", JSON.stringify(Ze));
    } catch {}
  }
  function Jl() {
    let e = !!tt;
    (Wt(
      "Graphics settings",
      '<small id="adapter">' +
        (e
          ? "WebGL 2 \xB7 Hardware acceleration requested"
          : "Software renderer \xB7 WebGL 2 unavailable") +
        '</small><div class="chipRow" id="presets"><button>Balanced</button><button>High</button><button>Ultra</button></div><div class="dialogGroup">' +
        vs("motionSelect","Building animations",{"Smooth":"smooth","Quick":"quick","Follow system":"system","Off":"off"})+Jo("res", "Render scale", 60, 200, 5) +
        '<small id="renderSize"></small>' +
        (e
          ? vs("shadow", "Sun shadows", {
              "Standard \xB7 1024": 1024,
              "High \xB7 2048": 2048,
              "Ultra \xB7 4096": 4096,
            }) +
            '<label class="flexLine">Edge smoothing<input id="aa" type="checkbox"></label>'
          : "") +
        '<label class="flexLine">Contact shadows<input id="occlusion" type="checkbox"></label>' +
        Jo("exposure", "Exposure", 60, 155, 5) +
        "</div><small>" +
        (e
          ? "100% uses the display resolution, including display scaling. Ultra renders above native resolution up to 16.8 megapixels."
          : "For full quality, enable graphics acceleration in Chrome or Edge and reopen this file. Software rendering uses a lower resolution during motion and up to 2.56 megapixels at rest.") +
        "</small>" +
        ao("applyG", "Check", "Apply settings") +
        (pe === "walk" && !Tt.active
          ? nr(
              "viewG",
              "Eye",
              "Field of view",
              "Walkthrough camera and eye height",
            )
          : ""),
    ),
      y("viewG") && he("viewG", Ds));
    y("motionSelect").value=motionMode;let t = Array.from(y("presets").children);
    function o() {
      let a = Ze.res;
      Ze.res = +y("res").value;
      let [r, s] = Uo(innerWidth, innerHeight, !1);
      (He(
        "renderSize",
        r +
          " \xD7 " +
          s +
          " pixels" +
          (e ? " \xB7 Includes movement" : " \xB7 Still view"),
      ),
        (Ze.res = a),
        t.forEach((i, f) =>
          i.classList.toggle("sel", +y("res").value === [75, 100, 150][f]),
        ));
    }
    (e && ((y("shadow").value = Ze.shadow), (y("aa").checked = Ze.aa)),
      (y("occlusion").checked = Ze.occlusion),
      ys("res", "%", o),
      ys("exposure", "%"),
      t.forEach(
        (a, r) =>
          (a.onclick = () => {
            ((y("res").value = [75, 100, 150][r]),
              y("res").oninput(),
              e && ((y("shadow").value = 1024 << r), (y("aa").checked = !0)),
              (y("occlusion").checked = r !== 0));
          }),
      ),
      he("applyG", () => {motionMode=y("motionSelect").value;try{localStorage.setItem("sunroom-motion-v55",motionMode)}catch{}
        for (let a of ["res", "exposure", "shadow"])
          y(a) && (Ze[a] = +y(a).value);
        for (let a of ["occlusion", "aa"]) y(a) && (Ze[a] = y(a).checked);
        (ql(), gt(), Tt.refresh(), Ue());
      }));
  }
  he("graphics", Jl);
  he("estateSettings", Jl);initCleanView();
  function Ts() {
    (it(
      "shellToggle",
      qe(u.empty ? "Eye" : "EyeOff") +
        (u.empty ? "Show furniture" : "Unfurnished"),
    ),
      y("shellToggle").setAttribute("aria-pressed", !!u.empty),
      y("empty").setAttribute("aria-pressed", !!u.empty),
      y("empty").setAttribute(
        "aria-label",
        u.empty ? "Show furniture" : "Hide furniture",
      ),
      it("empty", qe(u.empty ? "Eye" : "EyeOff")));
  }
  function ar() {
    ((u.empty = !u.empty),
      ba(),
      Ts(),
      Ft(""),
      Ie.saveModel(),
      pe === "walk" && !Fo(J.x, J.z) && ks(rt),
      Ke(
        u.empty ? "Unfurnished view" : "Furniture restored",
        u.empty ? "Show furniture" : "Hide furniture",
        ar,
        2100,
      ));
  }
  he("empty", ar);
  he("shellToggle", ar);
  function Ei() {
    if (mt) return;
    let e = { ..._o(u, G), ...u.finishes?.[G] },
      t = (r, s, i) =>
        "<label>" +
        s +
        '<input type="color" value="' +
        i +
        '" id="' +
        r +
        '"></label>',
      o = u.wide
        ? "#9d7355"
        : u.cottage
          ? "#e7cbad"
          : u.apt
            ? [
                "#cfb190",
                "#ad896b",
                "#e3cbb1",
                "#c6895d",
                "#c1aba3",
                "#cba479",
                "#a68e79",
              ][G]
            : "#cdac86";
    (Wt(
      "Walls & floors",
      "<small>" +
        Lt(Ot()) +
        ' \xB7 Applies to this floor</small><div class="dialogGroup"><div class="grid">' +
        t("wallTint", "Wall colour", e.wall || "#eee8dc") +
        vs("wallMat", "Wall finish", ea) +
        t("floorTint", "Floor colour", e.floor || o) +
        vs("floorMat", "Floor finish", ea) +
        '</div></div><small>Material palettes</small><div class="chipRow" id="palettes"><button>Natural</button><button>Stone</button><button>Walnut</button></div>' +
        ao("updateFinish", "Check", "Apply finishes") +
        nr("originalFinish", "RotateCcw", "Restore original finishes"),
    ),
      (y("wallMat").value = e.wallMat ?? 15),
      (y("floorMat").value = e.floorMat ?? 8),
      Array.from(y("palettes").children).forEach(
        (r, s) =>
          (r.onclick = () => {
            let [i, f, d, m] = [
              ["#ece6d9", "#c39e78", 15, 8],
              ["#d4d6cd", "#dad8d2", 0, 13],
              ["#d6c8b1", "#886449", 15, 1],
            ][s];
            ((y("wallTint").value = i),
              (y("floorTint").value = f),
              (y("wallMat").value = d),
              (y("floorMat").value = m));
          }),
      ));
    function a(r) {
      if (
        ((u.finishes = { ...u.finishes }),
        r
          ? delete u.finishes[G]
          : (u.finishes[G] = {
              wall: y("wallTint").value,
              floor: y("floorTint").value,
              wallMat: +y("wallMat").value,
              floorMat: +y("floorMat").value,
            }),
        !mt && ht.includes(u))
      )
        try {
          localStorage.setItem($a(u) + "-finishes", JSON.stringify(u.finishes));
        } catch {}
      else Ie.saveModel();
      (gt(), ba(), Ue());
    }
    (he("updateFinish", () => a(!1)), he("originalFinish", () => a(!0)));
  }
  he("materials", Ei);
  var Do = (e) => !!(ka()[G] & (1 << e));
  function Ls() {
    let e = Do(rt);
    (y("toggleRoom").setAttribute("aria-checked", e),
      y("toggleRoom").setAttribute("aria-pressed", e),
      (y("toggleRoom").title =
        (e ? "Turn off " : "Turn on ") + Rt()[rt].toLowerCase() + " light (L)"),
      He("lightStatus", e ? "On" : "Off"));
  }
  function va(e) {
    (st && Ft(""),
      (wt[G + "-" + e] = !Do(e)),
      Ie.saveModel(),
      (yt = null),
      Ls(),
      Ue(),
      Ke(
        Rt()[e] + " \xB7 Light " + (Do(e) ? "on" : "off"),
        "All lights",
        Rs,
        1600,
      ));
  }
  function Rs() {
    (st && Ft(""),
      Ke(""),
      Wt(
        "Room lights",
        '<div class="flexLine lampTime"><small id="lampClock"></small><button id="seeNight">' +
          qe("Moon") +
          'View at night</button></div><div class="chipRow"><button id="automatic">Auto at dusk</button><button id="onAll">All on</button><button id="offAll">All off</button></div><div id="circuits"></div><div class="dialogGroup">' +
          Jo("power", "Brightness", 10, 160, 5) +
          Jo("temp", "Bulb temperature", 2400, 6500, 100) +
          "</div><small>Switches control this floor. Brightness and colour apply to the whole home.</small>" +
          ao("doneLights", "Check", "Done"),
      ),
      y("overlay").classList.add("liveLights"),
      it(
        "circuits",
        Rt()
          .map(
            (t, o) =>
              '<button role="switch" class="roomSwitch" aria-label="' +
              Lt(t) +
              ' light">' +
              qe("Lightbulb") +
              "<b>" +
              Lt(t) +
              "</b><span></span><i></i></button>",
          )
          .join(""),
      ));
    function e() {
      let t = ka()[G],
        o = zt === "auto" && Rt().every((a, r) => wt[G + "-" + r] === void 0);
      (He("lampClock", Ot() + " \xB7 " + po(ot)),
        Ee("seeNight", ot !== to.night));
      for (let [a, r] of [
        ["automatic", o],
        ["onAll", !o && t === 127],
        ["offAll", !o && !t],
      ])
        (y(a).classList.toggle("sel", r), y(a).setAttribute("aria-pressed", r));
      (Array.from(y("circuits").children).forEach((a, r) => {
        let s = !!(t & (1 << r));
        (a.setAttribute("aria-checked", s),
          a.setAttribute("aria-pressed", s),
          (a.querySelector("span").textContent = s ? "On" : "Off"));
      }),
        pe === "walk" && Ls(),
        Ue());
    }
    (he("seeNight", () => {
      ((ot = to.night), Ma(), e());
    }),
      Array.from(y("circuits").children).forEach(
        (t, o) =>
          (t.onclick = () => {
            ((wt[G + "-" + o] = !Do(o)), Ie.saveModel(), e());
          }),
      ));
    for (let [t, o] of [
      ["automatic", null],
      ["onAll", !0],
      ["offAll", !1],
    ])
      he(t, () => {
        if (o === null) {
          if (zt !== "auto") {
            for (let a = 0; a < $e.levels; a++)
              if (a !== G)
                for (let r = 0; r < 7; r++) wt[a + "-" + r] ??= zt === "on";
          }
          zt = "auto";
        }
        for (let a = 0; a < 7; a++) {
          let r = G + "-" + a;
          o === null ? delete wt[r] : (wt[r] = o);
        }
        (Ie.saveModel(), e());
      });
    for (let t of ["temp", "power"])
      ys(t, t === "temp" ? " K" : "%", () => {
        ((Ze[t] = +y(t).value), ql(), Ue());
      });
    (he("doneLights", gt), e());
  }
  he("toggleRoom", () => va(rt));
  he("lighting", Rs);
  function Zl(e, t) {
    let o,
      a = 1 / 0;
    for (let r of $e.switches) {
      if (r.floor !== G || (J.z - r.at[2]) * r.sign <= 0) continue;
      let [s, i, f] = Ko(r.at);
      if (
        f < 0.052 ||
        f > 8 ||
        s < 0 ||
        i < 0 ||
        s >= innerWidth ||
        i >= innerHeight
      )
        continue;
      let d = dt(
          25,
          (0.158 * dt(u.sx, u.sy) * at.f * innerWidth) / at.width / f,
        ),
        m = Jt(e - s, t - i);
      if (m > d || m >= a) continue;
      let g = sr(s, i);
      !g ||
        Jt(g[0] - r.at[0], g[1] - r.at[1], g[2] - r.at[2]) > 0.065 ||
        ((a = m), (o = r));
    }
    return o;
  }
  var Ct = { mode: "natural" };
  try {
    Ct = JSON.parse(localStorage.getItem("sunroom-lens-1")) || Ct;
  } catch {}
  _e.lens && (Ct = _e.lens);
