  var Hs = (e) => il(Ti, e),
    kt = null,
    Ms = 0;
  function zo() {
    if ((clearTimeout(Ms), !kt)) return;
    let e = kt.before;
    ((pt = e.zoom),
      (ft = e.eye),
      (wt = e.overrides),
      (It = e.date),
      (ot = e.minutes),
      (J.y = Oo(u, G, J.x / u.sx, J.z / u.sz) + ft),
      (kt = null),
      y("app").classList.remove("guiding"),
      Ee("guideBar", !1),
      ya());
  }
  function tr() {
    if ((clearTimeout(Ms), !kt)) return;
    let e = kt;
    (it("guidePlay", qe(e.play ? "Pause" : "Play")),
      y("guidePlay").setAttribute(
        "aria-label",
        e.play ? "Pause guided tour" : "Play guided tour",
      ),
      e.play &&
        (Ms = setTimeout(() => {
          if (document.hidden) {
            ((e.play = !1), tr());
            return;
          }
          e.index + 1 < e.list.length ? Yo(e.index + 1) : ((e.play = !1), tr());
        }, 8500)));
  }
  function Yo(e) {
    let t = kt;
    if (!t) return;
    let o = t.list;
    if (e >= o.length) {
      (zo(), Ie.details());
      return;
    }
    let a = o[e];
    if (!a || (Ie.locked && a.l !== G)) return;
    t.index = e;
    let r = pe === "walk" && We.width && !Fs() ? We.cloneNode(!1) : null;
    if (
      (r &&
        (r.removeAttribute("id"),
        r.getContext("2d").drawImage(We, 0, 0),
        Object.assign(r.style, {
          position: "fixed",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 2,
        }),
        document.body.append(r),
        (r.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 430,
          easing: "ease-in-out",
          fill: "both",
        }).onfinish = () => r.remove())),
      (G = a.l),
      (ot = a.time),
      (It = a.date || t.before.date),
      (ft = a.eye || t.before.eye),
      (wt = { ...t.before.overrides }),
      Number.isInteger(a.lights))
    )
      for (let s = 0; s < 7; s++) wt[G + "-" + s] = !!(a.lights & (1 << s));
    if (
      (co(), So(!1), ya(), lt("walk", a.i, !0), a.cam && Fo(a.cam.x, a.cam.z))
    ) {
      let { x: s, z: i, yaw: f, pitch: d } = a.cam;
      ((J = {
        x: s,
        z: i,
        yaw: f,
        pitch: d,
        y: Oo(u, G, s / u.sx, i / u.sz) + ft,
      }),
        (pt = a.zoom || 1),
        Qo(!0));
    }
    (y("app").classList.add("guiding"),
      Ee("guideBar", !0),
      He("guideBrand", Ie.current().info.company || u.name),
      He("guideName", a.title),
      He(
        "guideMeta",
        e +
          1 +
          " / " +
          o.length +
          "    \xB7    " +
          Ot() +
          "    \xB7    " +
          po(ot),
      ),
      He("guideNote", a.note || ""),
      (y("guidePrev").disabled = e === 0),
      it("guideNext", qe(e === o.length - 1 ? "Check" : "ArrowRight")),
      y("guideNext").setAttribute(
        "aria-label",
        e === o.length - 1 ? "Finish tour" : "Next stop",
      ),
      (y("guideProgress").style.width = ((e + 1) / o.length) * 100 + "%"),
      Ke(""),
      Ue(),
      tr());
  }
  function Ki(e, t, o) {
    (Ao(),
      gt(),
      zo(),
      (kt = {
        list: e,
        index: t,
        play: o,
        before: {
          date: It,
          eye: ft,
          overrides: wt,
          minutes: ot,
          zoom: pe === "walk" ? pt : 1,
        },
      }),
      Yo(t));
  }
  he("guidePrev", () => Yo(kt.index - 1));
  he("guideNext", () => Yo(kt.index + 1));
  he("guideEnd", zo);
  he("guidePlay", () => {
    let e = kt;
    ((e.play = !e.play),
      e.play && e.index === e.list.length - 1 ? Yo(0) : tr());
  });
  function Qi() {
    let e = { l: G, i: rt, time: ot, date: It };
    return (
      pe === "walk" &&
        Object.assign(e, {
          eye: ft,
          zoom: pt,
          cam: { x: J.x, z: J.z, yaw: J.yaw, pitch: J.pitch },
          lights: ka()[G],
        }),
      e
    );
  }
  function Yi(e) {
    (gt(), Ro(!1));
    let t = document.createElement("canvas");
    ((t.width = We.width), (t.height = We.height));
    let o = t.getContext("2d");
    ((o.fillStyle = "#edf2ef"),
      o.fillRect(0, 0, t.width, t.height),
      o.drawImage(
        We,
        0,
        pe === "slice" ? (at.offset * t.height) / innerHeight : 0,
      ),
      t.toBlob((a) => {
        if (!a) return;
        let r = document.createElement("a");
        ((r.href = URL.createObjectURL(a)),
          (r.download = e + "-" + pe + "-" + ot + ".png"),
          r.click(),
          setTimeout(() => URL.revokeObjectURL(r.href), 3e4));
      }));
  }
  function _i(e, t) {
    let { home: o, ...a } = e,
      r = {
        home: o,
        listing: a,
        minutes: ot,
        date: It,
        level: G,
        lights: zt,
        eye: ft,
        lens: Ct.mode === "match" ? void 0 : Ct,
        feet: uo,
        overrides: fa({ apt: o.apt, switches: wt }, G).switches,
        editable: t,
        offline: !0,
        bulbs: { temp: Ze.temp, power: Ze.power },
      };
    Ns(
      Hs(r),
      (u.name.replace(/[^a-z0-9-]+/gi, "-") || "Sunroom") +
        (u.apt ? "-" + (G + 1) + "01" : "") +
        (t ? "-editable" : "-tour") +
        ".html",
    );
  }
  function $i(e, t) {
    let o = ll(e, t, {
      minutes: ot,
      date: It,
      lights: "auto",
      eye: ft,
      feet: uo,
      lens: Ct.mode === "match" ? void 0 : Ct,
      bulbs: { temp: Ze.temp, power: Ze.power },
    });
    Ns(Hs(o), "Sunroom-shortlist.html");
  }
  var en = document.title,
    hs;
  function tn(e) {
    (gt(),
      zo(),
      co(),
      So(!1),
      (mt = !!e),
      document.body.classList.toggle("clientMode", mt),
      mt
        ? ((hs = {
            home: u,
            level: G,
            minutes: ot,
            date: It,
            lights: zt,
            eye: ft,
            overrides: wt,
          }),
          (u = e.home),
          (G = e.level),
          (ot = _e.buyerDemo.minutes),
          (It = _e.buyerDemo.date),
          (zt = "auto"),
          (ft = _e.buyerDemo.eye || 1.6),
          y("choose").setAttribute("aria-label", "Property details"),
          it("share", qe("ArrowLeft") + "Exit demo"),
          he("share", Ie.switchDemo),
          Sa(!1, e))
        : (({
            home: u,
            level: G,
            minutes: ot,
            date: It,
            lights: zt,
            eye: ft,
            overrides: wt,
          } = hs),
          (hs = null),
          (document.title = en),
          y("choose").setAttribute("aria-label", "Choose property"),
          it("share", qe("FileText") + "Listing"),
          he("share", Ie.details),
          Aa(!1, ht[1])));
  }
  var Ie = gl({
    client: mt,
    config: _e,
    legacy: Nl,
    icon: qe,
    close: gt,
    modal: Wt,
    tip: Ke,
    start: Ki,
    switchDemo: tn,
    capture: Qi,
    snapshot: Yi,
    exportFile: _i,
    exportCollection: $i,
    time: po,
    get home() {
      return u;
    },
    get mode() {
      return pe;
    },
    get level() {
      return G;
    },
    get estate() {
      return Tt.active;
    },
    photo: js,
    modeTo: (e) => {
      (gt(), lt(e));
    },
    visitRoom: (e, t) => {
      ((G = e), gt(), lt("walk", t));
    },
    exit: () => Aa(),
    clean: () =>
      Ns(Hs({ offline: !0, buyerDemo: _e.buyerDemo }), "Sunroom.html"),
    load: (e) => {
      ((u = e.home),
        (G = e.level),
        Sa(e.id.startsWith("demo-"), e.id.startsWith("demo-") ? null : e));
    },
  });
  he("share", Ie.details);
  he("estateDownload", Ie.files);
  he("quickGuide", Ie.start);
  he("quickStop", Ie.tourManager);
  mt &&
    (document.body.classList.add("clientMode"),
    y("choose").setAttribute("aria-label", "Property details"),
    (document.title = u.name + " \xB7 Sunroom"),
    it("share", qe("Share2") + "Save tour"),
    he("share", Ie.share));
  _e.bulbs && Object.assign(Ze, _e.bulbs);
  _e.home ? (Sa(!1), mt && Ie.portfolio()) : Aa();
  Ee("loading", !1);
  requestAnimationFrame(Ss);
