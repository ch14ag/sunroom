  var ee = (e) => document.getElementById(e),
    be = (e, t) => {
      ee(e) && (ee(e).onclick = t);
    },
    Dt = (e, t) =>
      document
        .querySelectorAll("#content " + e)
        .forEach((o) => (o.onclick = () => t(o.dataset, o))),
    ue = (e) => ee(e).value.trim(),
    vi = (e, t) =>
      e
        .map((o) => {
          let [a, r] = Array.isArray(o) ? o : [o, o];
          return (
            '<option value="' +
            le(a) +
            '"' +
            (String(t) === String(a) ? " selected" : "") +
            ">" +
            le(r) +
            "</option>"
          );
        })
        .join(""),
    Gt = (e, t, o, a) =>
      "<label>" +
      t +
      '<select id="' +
      e +
      '">' +
      vi(o, a) +
      "</select></label>",
    vt = (e, t, o = "", a = "text", r = "") =>
      "<label>" +
      t +
      '<input id="' +
      e +
      '" type="' +
      a +
      '" value="' +
      le(o) +
      '" ' +
      r +
      "></label>",
    io = (e, t, o) =>
      vt(
        e,
        t,
        o || "",
        "number",
        'min="0" max="1000000000000" step="1" inputmode="numeric" placeholder="\u20B9"',
      ),
    qt = (e, t, o, a = 120, r = !1) =>
      vt(e, t, o, "text", 'maxlength="' + a + '" ' + (r ? "required" : "")),
    Ia = (e, t, o, a = 320) =>
      "<label>" +
      t +
      '<textarea maxlength="' +
      a +
      '" id="' +
      e +
      '" rows="3">' +
      le(o) +
      "</textarea></label>",
    ur = (e) =>
      e
        ? new Date(e).toLocaleString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit",
          })
        : "Unscheduled",
    Ho = (e) =>
      e.cover ||
      (e.demo && !e.home.cottage && Da[sa(e.home)]) ||
      e.home.photos?.[e.level + "-0"] ||
      Object.values(e.home.photos || {})[0] ||
      Da[sa(e.home)],
    ja = (e) =>
      Xe(e)
        .replace(/[^a-z0-9]+/gi, "-")
        .replace(/^-|-$/g, "") || "Sunroom",
    ua = (e, t, o) =>
      '<label class="tick"><input type="checkbox" id="' +
      t +
      '" ' +
      (o ? "checked" : "") +
      ">" +
      e +
      "</label>",
    go = (e, t, o = "text/plain;charset=utf-8") => {
      let a = document.createElement("a");
      ((a.href = URL.createObjectURL(new Blob([t], { type: o }))),
        (a.download = e),
        a.click(),
        setTimeout(() => URL.revokeObjectURL(a.href), 3e4));
    };
  async function yi(e, t = !1) {
    let o = await createImageBitmap(e),
      a = t && Math.abs(o.width / o.height - 2) < 0.015,
      r = document.createElement("canvas"),
      s = Math.min(1, (a ? 4096 : 2048) / Math.max(o.width, o.height));
    return (
      (r.width = Math.max(1, Math.round(o.width * s))),
      (r.height = Math.max(1, Math.round(o.height * s))),
      r.getContext("2d").drawImage(o, 0, 0, r.width, r.height),
      o.close(),
      [r.toDataURL("image/jpeg", 0.88), a]
    );
  }
  function gl(e) {
    let { config: t, icon: o, close: a, modal: r, legacy: s } = e,
      i = e.client,
      f,
      d = [],
      m = [],
      g = [],
      S = al(),
      k = null,
      M = !0,
      P = !1,
      B = {
        q: "",
        kind: "",
        status: "",
        source: "",
        order: "default",
        bed: "",
        budget: "",
        only: !1,
      },
      $ = !t.home && t.buyerDemo,
      ae = i ? t : $,
      D = ae
        ? [
            {
              ...(ae.listing || { info: $t(), rooms: {}, stops: [] }),
              home: ae.home,
              level: (ae.home.apt && ae.level) || 0,
            },
            ...(ae.alternatives || []),
          ].map((l, n) => ({ ...l, id: "guest-" + n }))
        : [],
      O = () => (i ? D : [...d, ...S]),
      V = (l) => O().find((n) => n.id === l),
      Q = i && D.length > 1,
      Se = () => document.querySelector("#content form[data-changed]"),
      ke = () => !Se() || window.confirm("Discard unsaved changes?");
    (window.addEventListener("beforeunload", (l) => {
      Se() && (l.preventDefault(), (l.returnValue = ""));
    }),
      ee("content").addEventListener("input", (l) => {
        let n = l.target.closest("#dbEditor,#stopForm,#visitForm");
        n && (n.dataset.changed = "yes");
      }),
      ee("content").addEventListener(
        "click",
        (l) => {
          l.target.closest("#deskBack,#cancelEdit") &&
            !ke() &&
            (l.preventDefault(), l.stopImmediatePropagation());
        },
        !0,
      ));
    let q = () =>
        k?.home === e.home
          ? k
          : S.find(
              (l) => l.home === e.home && (!l.home.apt || l.level === e.level),
            ),
      N = (l, n, w = "", h = "") =>
        '<button type="button" class="act ' +
        h +
        '" id="' +
        l +
        '">' +
        (w ? o(w) : "") +
        n +
        "</button>",
      X = (l = "Properties") => N("deskBack", le(l), "ArrowLeft", "bare"),
      I = (l) =>
        '<span class="typeTag">' +
        (l.demo ? "Sample \xB7 " : "") +
        le(l.info.kind) +
        "</span>",
      Pe = (l, n = "") => '<div class="deskNote ' + n + '">' + l + "</div>",
      Le = (l, n) =>
        '<div class="dbTitle"><small>' +
        le(l) +
        "</small><h3>" +
        le(n) +
        "</h3></div>",
      K = (l, n, w = "") => {
        (r(l, n),
          ee("close")
            .closest("dialog")
            .classList.add("desk", ...(w ? [w] : [])));
      },
      Z = async (l, n) => {
        if (i) return !1;
        try {
          if (!f) throw Error();
          return (await f.write(l, n), !0);
        } catch {
          return ((M = !1), !1);
        }
      },
      te = () =>
        M
          ? "Saved on this device"
          : "Session only \xB7 Download a backup before closing",
      C = (async () => {
        if (!i) {
          try {
            f = await pl();
            let [l, n, w] = await Promise.all(
              ["listings", "visits", "settings"].map((R) => f.read(R)),
            );
            ((d = l.sort((R, x) => x.updated - R.updated)),
              (m = n),
              (P = w.some((R) => R.id === "legacy-removed")),
              (g = (w.find((R) => R.id === "picks")?.stars || []).filter((R) =>
                V(R),
              )));
            for (let R of S) {
              let x = w.find((T) => T.id === R.id);
              x && (R.stops = x.stops);
            }
          } catch {
            M = !1;
          }
          if (
            !P &&
            s &&
            !t.home &&
            !d.some((l) => l.id === "previous-custom")
          ) {
            let l = [
              ...(s.apt
                ? new Set([
                    0,
                    ...Object.keys(s.photos || {})
                      .map((n) => +n.split("-")[0])
                      .filter((n) => n >= 0 && n < 7),
                  ])
                : [0]),
            ]
              .map((n) => ({
                home: fa({ ...s, photos: s.photos || {} }, n),
                level: n,
                info: $t(),
                rooms: {},
                stops: [],
                id: "previous-custom" + (n ? "-" + n : ""),
                updated: 1,
              }))
              .filter((n) => !d.some((w) => w.id === n.id));
            (d.push(...l),
              await Z({ listings: l, settings: [{ id: "legacy-removed" }] }));
          }
          t.home && k && !d.includes(k) && d.unshift(k);
        }
      })();
    function v(l, n, w) {
      i
        ? (k = w || D[0])
        : w
          ? (k = w)
          : t.home === l
            ? (k = {
                ...(t.listing || { info: $t(), rooms: {}, stops: [] }),
                home: l,
                level: l.apt ? n : 0,
                id: "copy-" + Io(),
                updated: Date.now(),
              })
            : (k = d.find((h) => h.home === l) || null);
    }
    function c() {
      let l = q();
      !l ||
        i ||
        (l.demo && l.id.startsWith("demo-")) ||
        ((l.updated = Date.now()),
        Z({ listings: [l] }).then((n) => {
          n ||
            e.tip(
              "Changes are in memory. Save a backup before closing.",
              "Backup",
              b,
              6e3,
            );
        }));
    }
    function p(l) {
      if (!i)
        return l.id.startsWith("demo-")
          ? Z({ settings: [{ id: l.id, stops: l.stops }] })
          : Z({ listings: [l] });
    }
    function F(l) {
      if (g.includes(l)) g = g.filter((n) => n !== l);
      else if (g.length < 3) g.push(l);
      else return !1;
      return (Z({ settings: [{ id: "picks", stars: g }] }), !0);
    }
    let H = (l, n = !1) =>
      '<button type="button" data-star="' +
      l.id +
      '" aria-label="Shortlist ' +
      le(Xe(l)) +
      '" aria-pressed="' +
      g.includes(l.id) +
      '" class="heart">' +
      o("Heart") +
      (n ? (g.includes(l.id) ? "Shortlisted" : "Shortlist") : "") +
      "</button>";
    function E(l, n = !1) {
      (a(),
        (q() !== l || e.estate || (l.home.apt && e.level !== l.level)) &&
          e.load(l),
        n && ve());
    }
    function W(l) {
      return l
        .map((n) => {
          let w = n.home,
            h = n.info;
          return (
            '<article class="deal"><div class="dbCover"><button data-show="' +
            n.id +
            '" aria-label="View ' +
            le(Xe(n)) +
            '"><img src="' +
            le(Ho(n)) +
            '" alt=""></button>' +
            I(n) +
            (i ? "" : H(n)) +
            '</div><section><div class="dbPrice"><b>' +
            so(n) +
            '</b><span class="state ' +
            (h.status === "Available" ? "green" : "") +
            '">' +
            le(h.status) +
            "</span></div><h4>" +
            le(Xe(n)) +
            '</h4><small class="place">' +
            o("MapPin") +
            le(w.place) +
            '</small><div class="facts">' +
            ro(n) +
            " bed <i></i> " +
            ut(n).length +
            " bath <i></i> " +
            (h.carpet
              ? h.carpet.toLocaleString("en-IN") + " ft\xB2 carpet"
              : Co(w)) +
            '</div><div class="dbSplit"><button data-show="' +
            n.id +
            '">Details</button><button data-open="' +
            n.id +
            '">' +
            o("Box") +
            "Explore 3D</button></div></section></article>"
          );
        })
        .join("");
    }
    function j() {
      $ &&
        ((i = !i),
        (Q = i && D.length > 1),
        (k = null),
        e.switchDemo(i ? D[0] : null),
        ne());
    }
    function ie(l, n) {
      return $
        ? '<div class="deskViews">' +
            Le(l, n) +
            N(
              "changeView",
              i ? "Exit demo" : "Buyer demo",
              i ? "ArrowLeft" : "Play",
            ) +
            "</div>"
        : Le(l, n);
    }
    async function ne() {
      if (i) {
        if (!Q) {
          ve();
          return;
        }
        (K(
          "Your shortlist",
          '<div class="topRow">' +
            ie(
              ($ ? "Buyer demo" : "Private tour") +
                "  /  " +
                D.length +
                " properties",
              "Your shortlist",
            ) +
            '<div class="dbActions">' +
            N("compare", "Compare side by side", "Columns2", "dark") +
            '</div></div><p class="offerBlurb">Open a listing for its guided tour, costs and printable brochure.' +
            (D.some((n) => n.demo)
              ? " All sample prices and availability are fictional."
              : "") +
            '</p><div class="dealGrid clientList">' +
            W(D) +
            "</div>",
          "portfolio",
        ),
          be("changeView", j),
          be("compare", re),
          Dt("[data-open]", ({ open: n }) => E(V(n))),
          Dt("[data-show]", ({ show: n }) => E(V(n), !0)));
        return;
      }
      (await C,
        K(
          "Properties",
          '<div class="topRow">' +
            ie("Sunroom  /  Agent workspace", "Properties") +
            '<div class="dbActions">' +
            N("dbTools", "Files", "Download") +
            N(
              "dbVisits",
              "Visits" + (m.length ? " \xB7 " + m.length : ""),
              "CalendarDays",
            ) +
            N("dbNew", "New listing", "Plus", "dark") +
            '</div></div><div class="filters"><label class="lookup">' +
            o("Search") +
            '<input id="dbSearch" aria-label="Search listings" placeholder="Name, location or feature" value="' +
            le(B.q) +
            '"></label>' +
            Gt(
              "dbSource",
              "Listings",
              [
                ["", "All listings"],
                ["saved", "My listings"],
                ["samples", "Samples"],
              ],
              B.source,
            ) +
            Gt(
              "dbKind",
              "Offer",
              [
                ["", "Buy or rent"],
                ["Sale", "Buy"],
                ["Rent", "Rent"],
              ],
              B.kind,
            ) +
            Gt(
              "dbBeds",
              "Bedrooms",
              [
                ["", "Any beds"],
                ["1", "1+ bed"],
                ["2", "2+ beds"],
                ["3", "3+ beds"],
                ["4", "4+ beds"],
              ],
              B.bed,
            ) +
            Gt("dbStatus", "Status", [["", "Any status"], ...Ea], B.status) +
            vt(
              "dbBudget",
              '<span id="budgetTitle">Budget (\u20B9)</span>',
              B.budget,
              "number",
              'min="0" inputmode="numeric" placeholder="No limit"',
            ) +
            '</div><div class="resultsBar"><b id="dbCount"></b>' +
            N("resetFilters", "Reset", "", "bare") +
            Gt(
              "dbSort",
              "Sort",
              [
                ["default", "Recently saved"],
                ["low", "Lowest price"],
                ["high", "Highest price"],
                ["area", "Largest carpet area"],
              ],
              B.order,
            ) +
            '</div><div class="dealGrid" id="dealGrid"></div><div id="compareDock" class="dock"></div>',
          "portfolio",
        ),
        be("changeView", j),
        be("dbNew", Ae),
        be("dbTools", L),
        be("dbVisits", ye),
        be("resetFilters", () => {
          ((B = {}), ne());
        }));
      function l() {
        let n = rl(O(), { ...B, stars: g });
        ((ee("budgetTitle").textContent =
          B.kind === "Rent"
            ? "Max rent / mo (\u20B9)"
            : B.kind === "Sale"
              ? "Max price (\u20B9)"
              : "Max budget (\u20B9)"),
          (ee("dbCount").textContent =
            n.length + (n.length === 1 ? " listing" : " listings")),
          (ee("dealGrid").innerHTML = n.length
            ? W(n)
            : '<div class="noData">No matching properties. Try a wider budget or reset the filters.</div>'),
          (ee("compareDock").innerHTML =
            '<div><b id="pickCount">' +
            (g.length
              ? g.length + " of 3 shortlisted"
              : M
                ? "Compare up to three listings"
                : "Session only \xB7 Back up your files") +
            '</b><small id="pickHint">' +
            (g.length
              ? g.map((w) => le(Xe(V(w)))).join(" \xB7 ")
              : "Sample listings use fictional prices and availability.") +
            "</small></div>" +
            N("onlyPicks", B.only ? "Show all" : "Shortlist", "Heart") +
            N("compare", "Compare", "Columns2", "dark")),
          (ee("compare").disabled = g.length < 2),
          be("compare", re),
          be("onlyPicks", () => {
            ((B.only = !B.only), l());
          }),
          Dt("[data-star]", ({ star: w }) => {
            F(w)
              ? l()
              : (ee("pickHint").textContent =
                  "Remove a heart to add another property.");
          }),
          Dt("[data-open]", ({ open: w }) => E(V(w))),
          Dt("[data-show]", ({ show: w }) => E(V(w), !0)));
      }
      for (let [n, w] of Object.entries({
        dbSearch: "q",
        dbKind: "kind",
        dbBudget: "budget",
        dbStatus: "status",
        dbBeds: "bed",
        dbSort: "order",
        dbSource: "source",
      }))
        ee(n).oninput = () => {
          ((B[w] = ue(n)), l());
        };
      l();
    }
    function re() {
      let l = i ? D : g.map(V).filter(Boolean);
      if (l.length < 2) return ne();
      let n = l.map(nl);
      const sameOffer=l.every(w=>w.info.kind===l[0].info.kind);
      function bar6(idx,h){
        const key=h===5?"carpet":h===1&&sameOffer?"ask":null;
        if(!key||!l[idx].info[key])return "";
        const max=Math.max(...l.map(w=>Number(w.info[key])||0));
        return '<i class="bar6" style="--w:'+Math.round(l[idx].info[key]/max*100)+'%"></i>'
      }
      (K(
        "Compare properties",
        X(i ? "Shortlist" : "Properties") +
          Le(i ? "Your selection" : "Shortlist", "Compare properties") +
          '<div class="summary6"><strong>'+l.length+' properties · '+(sameOffer?'Compare price and carpet area':'Monthly rent and sale totals shown separately')+'</strong><button id="diff6" aria-pressed="false">Differences only</button></div><div class="compareScroll"><table class="comparison" style="--count:' +
          l.length +
          '"><thead><tr><th>Listing</th>' +
          l
            .map(
              (w) =>
                '<th><img src="' +
                le(Ho(w)) +
                '" alt=""><strong>' +
                le(Xe(w)) +
                "</strong><small>" +
                le(w.home.place) +
                '</small><button data-open="' +
                w.id +
                '">' +
                o("Box") +
                "Explore 3D</button></th>",
            )
            .join("") +
          "</tr></thead><tbody>" +
          n[0]
            .map(
              ([w], h) =>
                "<tr><th>" +
                le(w) +
                "</th>" +
                n.map((R,idx) => "<td>" + le(R[h][1]) + bar6(idx,h) + "</td>").join("") +
                "</tr>",
            )
            .join("") +
          '</tbody></table></div><div class="dock compareDock"><small>Sale prices are totals. Rent is monthly. Envelope includes walls.</small>' +
          N("compareCSV", "Save CSV", "Download") +
          (i ? "" : N("sendSelection", "Share shortlist", "Share2", "dark")) +
          "</div>",
        "comparisonView",
      ),
        be("deskBack", ne),
        be("sendSelection", () => Me(!0)),
        Dt("[data-open]", ({ open: w }) => E(V(w))),
        be("diff6",()=>{
          const btn=ee("diff6"),active=btn.getAttribute("aria-pressed")!=="true";
          btn.setAttribute("aria-pressed",String(active));
          document.querySelectorAll(".comparison tbody tr").forEach((tr,h)=>tr.hidden=active&&n.every(R=>R[h][1]===n[0][h][1]));
        }),
        be("compareCSV", () =>
          go(
            "Sunroom-comparison.csv",
            Oa([
              ["Listing", ...l.map(Xe)],
              ["Location", ...l.map((w) => w.home.place)],
              ...n[0].map(([w], h) => [w, ...n.map((R) => R[h][1])]),
            ]),
            "text/csv;charset=utf-8",
          ),
        ));
    }
    function Ae() {
      (K(
        "New listing",
        X() +
          Le("New listing", "Choose a starting layout") +
          '<p>Scale a model from your site measurements, then add listing details and actual room photos.</p><div class="templates">' +
          ht
            .map(
              (l, n) =>
                '<button data-template="' +
                n +
                '"><img alt="" src="' +
                Da[n] +
                '"><b>' +
                Co(l) +
                "</b><small>" +
                le(l.name) +
                " \xB7 " +
                (l.apt ? "7 units" : l.cottage ? "1 floor" : "2 floors") +
                "</small></button>",
            )
            .join("") +
          "</div>",
        "midDesk",
      ),
        be("deskBack", ne),
        Dt("[data-template]", ({ template: l }) => {
          let n = da(
            S.find((w) => sa(w.home) === +l),
            { blank: !0 },
          );
          (delete n.home.layouts,
            delete n.home.finishes,
            delete n.home.switches,
            (n.home.empty = !1),
            ge(n, !0, Ae));
        }));
    }
    function ge(l, n = !1, w = ve) {
      if (i) return;
      let h = structuredClone(l),
        R = h.home,
        x = h.info,
        T = 0,
        Y = (de, Re, ze, Oe, et) =>
          vt(
            de,
            Re,
            +ze.toFixed(5),
            "number",
            'min="' + Oe + '" max="' + et + '" step="any" required',
          );
      K(
        "Listing editor",
        X(n ? "Back" : "Listing") +
          Le("Agent workspace", n ? "New listing" : "Edit listing") +
          '<form id="dbEditor" class="recordForm"><div class="recordCols"><section><h4>Property</h4><div class="pairFields">' +
          qt("nameField", "Property name", R.name, 72, !0) +
          qt("locField", "Area and city", R.place, 125, !0) +
          qt("refField", "Listing reference", x.ref, 40) +
          (R.apt
            ? Gt(
                "apartment",
                "Floor in building",
                Array.from({ length: 7 }, (de, Re) => [
                  Re,
                  "Floor " + (Re + 1) + " \xB7 " + jo(R, Re),
                ]),
                h.level,
              )
            : qt("unitField", "House number or label", x.unit, 32)) +
          (R.apt ? qt("unitField", "Unit label", x.unit, 32) : "") +
          Gt("dealField", "Offered for", ["Sale", "Rent"], x.kind) +
          Gt("stateField", "Availability", Ea, x.status) +
          vt("availableField", "Available from", x.available, "date") +
          Gt("furnField", "Furnishing", dr, x.furnishing) +
          vt(
            "carpetField",
            "Carpet area (ft\xB2)",
            x.carpet || "",
            "number",
            'min="0" max="1000000" step="any" placeholder="If measured"',
          ) +
          vt(
            "parkField",
            "Parking spaces",
            x.parking,
            "number",
            'min="0" max="100" step="1"',
          ) +
          '</div><h4>Pricing in rupees</h4><div class="pairFields">' +
          io("askField", '<span id="askLabel">Asking price</span>', x.ask) +
          io("maintField", "Monthly maintenance", x.maintenance) +
          io("feesField", "Other one-time fees", x.fees) +
          io("depField", "Refundable deposit", x.deposit) +
          '</div><small>Leave price blank for price on request.</small></section><section><h4>Presentation</h4><div class="coverEditor"><img id="coverPreview" alt="Listing cover" src="' +
          le(Ho(h)) +
          '"><div><label class="fileAction">' +
          o("Camera") +
          ' Add cover<input type="file" accept="image/*" id="newCover"></label>' +
          N("clearCover", "Reset cover", "", "bare") +
          "</div></div>" +
          qt("extraField", "Features, separated by commas", x.features, 240) +
          Ia("descField", "Description for the client", x.description, 440) +
          '<h4>Public contact</h4><div class="pairFields">' +
          qt("companyField", "Agency", x.company, 75) +
          qt("agentField", "Agent name", x.agent, 64) +
          vt("phoneField", "Phone", x.phone, "tel", 'maxlength="32"') +
          vt("emailField", "Email", x.email, "email", 'maxlength="128"') +
          "</div></section></div>" +
          (n
            ? Pe(
                "Check the model dimensions, coordinates, time zone and front bearing below. The starting values come from the example property.",
              )
            : "") +
          '<details class="sectionFold" id="modelSection"><summary>Model dimensions and sun direction</summary><small>Scale the ' +
          Co(R).toLowerCase() +
          ' template. The internal wall layout follows the example. Set the front bearing clockwise from north. Check the location and time zone for the daylight simulation.</small><div class="fourFields">' +
          Y("width", "Exterior width (m)", 14 * R.sx, 10, 26) +
          Y("length", "Exterior depth (m)", 9 * R.sz, 7, 18) +
          Y("height", "Floor height (m)", 3.4 * R.sy, 2.7, 5) +
          Y("bearing", "Front bearing (\xB0)", R.bearing, 0, 360) +
          Y("lat", "Latitude", R.lat, -89.99, 89.99) +
          Y("lon", "Longitude", R.lon, -180, 180) +
          Y("offset", "UTC offset (hours)", R.offset, -12, 14) +
          '</div></details><details class="sectionFold"><summary>Actual floor plans</summary><small>Attach a flat scan or drawing for each floor. After saving, open Site plan to calibrate the ruler. The drawing stays separate from the model.</small><div id="planUploads" class="pairFields"></div></details><details class="sectionFold" id="siteSection"><summary>Room measurements, photos and highlights</summary><small>Record the clear width and depth at the property in metres. Measurements appear beside the model in the tour and brochure. You can attach a standard photo or a 2\u22361 panorama to each room.</small><div id="siteRows"></div></details><div class="dock"><div><b id="saveResult" role="status">' +
          (n ? "Creates a separate listing" : "Updates this listing") +
          '</b><small id="editorHint">Use Files to back up your workspace.</small></div>' +
          N("cancelEdit", "Cancel") +
          '<button class="act dark" id="saveListing">' +
          o("Check") +
          "Save listing</button></div></form>",
        "editorDesk",
      );
      let _ = () => {
        ((ee("depField").closest("label").hidden = ue("dealField") === "Sale"),
          (ee("askLabel").textContent =
            ue("dealField") === "Sale" ? "Asking price" : "Monthly rent"));
      };
      ((ee("dealField").onchange = _), _());
      let we = (de) => {
          ((T += de),
            ee("saveListing") &&
              ((ee("saveListing").disabled = T > 0),
              (ee("saveResult").textContent = T
                ? "Preparing photo\u2026"
                : "Ready to save")));
        },
        se = async (de, Re, ze = !1) => {
          let Oe = de.files[0];
          if (!Oe) return;
          let et = ee("dbEditor");
          we(1);
          try {
            let [Qe, At] = await yi(Oe, ze);
            et === ee("dbEditor") && Re(Qe, At);
          } catch {
            et === ee("dbEditor") &&
              (ee("editorHint").textContent =
                "Could not open that image. Choose a JPEG or PNG.");
          } finally {
            (et === ee("dbEditor") && we(-1), (de.value = ""));
          }
        };
      function Ce(de) {
        ((ee("dbEditor").dataset.changed = "yes"),
          (h.cover = de),
          (ee("coverPreview").src = Ho(h)));
      }
      ((ee("newCover").onchange = (de) => se(de.target, Ce)),
        be("clearCover", () => Ce("")),
        (R.panoramas ??= {}),
        (h.plans ??= {}));
      function Be() {
        ee("planUploads").innerHTML = ut(h)
          .map(
            (de) =>
              '<div class="planCard"><b>' +
              le(R.apt ? "Floor " + (de + 1) : jo(R, de)) +
              "</b>" +
              (h.plans[de]
                ? '<img alt="Plan preview" src="' + le(h.plans[de].src) + '">'
                : "") +
              '<div class="dbActions"><label class="fileAction">' +
              o("Image") +
              (h.plans[de] ? "Replace plan" : "Add plan") +
              '<input id="drawing' +
              de +
              '" type="file" accept="image/*"></label>' +
              (h.plans[de]
                ? N("clearDrawing" + de, "Remove", "", "bare")
                : "") +
              "</div></div>",
          )
          .join("");
        for (let de of ut(h))
          ((ee("drawing" + de).onchange = (Re) =>
            se(Re.target, (ze) => {
              ((h.plans[de] = { src: ze }), Be());
            })),
            be("clearDrawing" + de, () => {
              (delete h.plans[de],
                (ee("dbEditor").dataset.changed = "yes"),
                Be());
            }));
      }
      function Ne() {
        (Be(),
          (ee("siteRows").innerHTML = Ut(h)
            .map(
              ({ k: de, l: Re, i: ze, label: Oe, photo: et, w: Qe, d: At }) => {
                let Kt = h.rooms[de] || {};
                return (
                  '<article class="survey" data-roomkey="' +
                  de +
                  '"><div><b>' +
                  le(la(h, Re, ze)) +
                  "</b><small>Model \xB7 " +
                  xo(Qe, At) +
                  "</small></div>" +
                  vt(
                    "sw" + de,
                    "Width (m)",
                    Kt.w || "",
                    "number",
                    'step="any" min=".01" max="1000"',
                  ) +
                  vt(
                    "sd" + de,
                    "Depth (m)",
                    Kt.d || "",
                    "number",
                    'step="any" min=".01" max="1000"',
                  ) +
                  '<div class="photoSlot" id="slot' +
                  de +
                  '"></div><div class="roomNote">' +
                  qt("sn" + de, "Client note", Kt.note || "", 160) +
                  "</div></article>"
                );
              },
            )
            .join("")));
        for (let { k: de } of Ut(h)) {
          let Re = () => {
            let ze = R.photos[de],
              Oe = ee("slot" + de);
            Oe &&
              ((Oe.innerHTML =
                (ze ? '<img src="' + le(ze) + '" alt="Room preview">' : "") +
                '<label class="fileAction">' +
                o("Camera") +
                (ze ? "Replace" : "Add photo") +
                '<input type="file" id="file' +
                de +
                '" accept="image/*"></label>' +
                (ze
                  ? ua("360\xB0", "pan" + de, R.panoramas[de]) +
                    N("clear" + de, "Remove", "", "bare")
                  : "")),
              (ee("file" + de).onchange = (et) =>
                se(
                  et.target,
                  (Qe, At) => {
                    ((R.photos[de] = Qe), (R.panoramas[de] = At), Re());
                  },
                  !0,
                )),
              ze &&
                ((ee("pan" + de).onchange = (et) =>
                  (R.panoramas[de] = et.target.checked)),
                be("clear" + de, () => {
                  ((ee("dbEditor").dataset.changed = "yes"),
                    delete R.photos[de],
                    delete R.panoramas[de],
                    Re());
                })));
          };
          Re();
        }
      }
      (Ne(),
        R.apt &&
          (ee("apartment").onchange = () => {
            let de = +ue("apartment"),
              Re = h.level;
            function ze(Oe) {
              return Object.fromEntries(
                Object.entries(Oe || {})
                  .filter(([et]) => et.split("-")[0] === String(Re))
                  .map(([et, Qe]) => [String(de) + et.slice(1), Qe]),
              );
            }
            for (let { k: Oe } of Ut(h))
              h.rooms[Oe] = {
                w: +ue("sw" + Oe),
                d: +ue("sd" + Oe),
                note: ue("sn" + Oe),
              };
            for (let Oe of [
              "photos",
              "panoramas",
              "layouts",
              "finishes",
              "switches",
            ])
              R[Oe] = ze(R[Oe]);
            ((h.rooms = ze(h.rooms)),
              (h.plans = ze(h.plans)),
              h.stops.forEach((Oe) => (Oe.l = de)),
              (h.level = de),
              Ne());
          }));
      let Ge = () => w();
      function nt() {
        if (!["width", "length"].every((Re) => ee(Re).validity.valid)) return;
        let de = {
          ...h,
          home: { ...R, sx: +ue("width") / 14, sz: +ue("length") / 9 },
        };
        for (let { k: Re, w: ze, d: Oe } of Ut(de)) {
          let et = ee("sw" + Re)
              .closest("article")
              .querySelector("small"),
            Qe = +ue("sw" + Re),
            At = +ue("sd" + Re),
            Kt = Math.max(Math.abs(ze - Qe), Math.abs(Oe - At));
          ((et.textContent =
            "Model \xB7 " +
            xo(ze, Oe) +
            (Qe && At
              ? " \xB7 " + Math.round(Kt * 100) + " cm largest difference"
              : "")),
            et.classList.toggle("diff", !!(Qe && At && Kt > 0.1)));
        }
      }
      (nt(),
        ee("dbEditor").addEventListener("input", (de) => {
          /^(width$|length$|s[wd]\d)/.test(de.target.id) && nt();
        }),
        R.apt && ee("apartment").addEventListener("change", nt),
        be("deskBack", Ge),
        be("cancelEdit", Ge),
        ee("dbEditor").addEventListener(
          "invalid",
          (de) => {
            let Re = de.target.closest("details");
            Re && (Re.open = !0);
          },
          !0,
        ),
        (ee("dbEditor").onsubmit = async (de) => {
          if ((de.preventDefault(), T)) return;
          let Re = (Qe) => (ee("saveResult").textContent = Qe);
          if (!ue("nameField") || !ue("locField")) {
            Re("Enter the property name and location.");
            return;
          }
          for (let Qe of Ut(h)) {
            let At = Qe.k,
              Kt = +ue("sw" + At),
              Us = +ue("sd" + At),
              Gs = ue("sn" + At);
            if (!!Kt != !!Us) {
              ((ee("siteSection").open = !0),
                ee(Kt ? "sd" + At : "sw" + At).focus(),
                Re("Enter both measurements for " + la(h, Qe.l, Qe.i) + "."));
              return;
            }
            Kt || Gs
              ? (h.rooms[At] = { w: Kt, d: Us, note: Gs })
              : delete h.rooms[At];
          }
          let ze = {
              ...R,
              name: ue("nameField"),
              place: ue("locField"),
              sx: +ue("width") / 14,
              sy: +ue("height") / 3.4,
              sz: +ue("length") / 9,
              bearing: +ue("bearing"),
              lat: +ue("lat"),
              lon: +ue("lon"),
              offset: +ue("offset"),
            },
            Oe = el(R, ze);
          if (
            Oe.skipped.length &&
            !window.confirm(
              "The resized model will reset furniture in " +
                Oe.skipped.length +
                " room(s) where it no longer fits. Continue?",
            )
          )
            return;
          if (Math.abs(R.sx - ze.sx) > 1e-4 || Math.abs(R.sz - ze.sz) > 1e-4)
            for (let Qe of h.stops) delete Qe.cam;
          ((h.home = { ...ze, layouts: Oe.layouts }),
            (n || ue("furnField") !== x.furnishing) &&
              (h.home.empty = ue("furnField") === "Unfurnished"),
            Object.assign(x, {
              ref: ue("refField"),
              unit: ue("unitField"),
              kind: ue("dealField"),
              status: ue("stateField"),
              furnishing: ue("furnField"),
              available: ue("availableField"),
              ask: +ue("askField"),
              carpet: +ue("carpetField"),
              fees: +ue("feesField"),
              deposit: ue("dealField") === "Rent" ? +ue("depField") : 0,
              maintenance: +ue("maintField"),
              parking: +ue("parkField"),
              company: ue("companyField"),
              agent: ue("agentField"),
              phone: ue("phoneField"),
              email: ue("emailField"),
              features: ue("extraField"),
              description: ue("descField"),
            }),
            (h.updated = Date.now()),
            (ee("saveListing").disabled = !0),
            Re("Saving\u2026"));
          let et = await Z({ listings: [h] });
          ((d = [h, ...d.filter((Qe) => Qe.id !== h.id)]),
            (B = {}),
            E(h, !0),
            ee("dbNotice") &&
              (ee("dbNotice").textContent = et
                ? "Listing saved on this device"
                : "Session only. Use Files to download a backup."));
        }));
    }
    function ve() {
      let l = q();
      if (!l) return;
      let n = l.info,
        w = l.home,
        h = !l.id.startsWith("demo-"),
        R = Ut(l),
        x = R.filter((se) => se.measured).length,
        T = R.filter((se) => se.photo).length,
        Y = [
          ["Bedrooms", ro(l)],
          ["Bathrooms", ut(l).length],
          [
            "Carpet area",
            n.carpet ? n.carpet.toLocaleString("en-IN") + " ft\xB2" : "\u2014",
          ],
          ["Parking", n.parking],
        ],
        _ = [n.company, n.agent, n.phone, n.email].filter(Boolean),
        we = !l.cover && (!T || (l.demo && !l.home.cottage));
      (K(
        "Property details",
        '<div class="profileHead">' +
          (Q
            ? X("Shortlist")
            : i
              ? "<strong>" + le(n.company || "Sunroom") + "</strong>"
              : X()) +
          '<small id="dbNotice">' +
          (l.demo
            ? "Illustrative listing \xB7 Sample values"
            : i
              ? le(n.ref)
              : te()) +
          '</small></div><div class="heroDeal"><div class="heroPhoto"><img alt="Property cover" src="' +
          le(Ho(l)) +
          '">' +
          I(l) +
          (we ? "<small>Example exterior</small>" : "") +
          '</div><div class="heroBody"><div class="dbPrice"><span class="state ' +
          (n.status === "Available" ? "green" : "") +
          '">' +
          le(n.status) +
          "</span><small>" +
          le(n.ref) +
          "</small></div><h3>" +
          le(Xe(l)) +
          '</h3><small class="place">' +
          o("MapPin") +
          le(w.place) +
          (w.apt
            ? " \xB7 Floor " + (l.level + 1)
            : n.unit
              ? " \xB7 " + le(n.unit)
              : "") +
          '</small><div class="priceLine"><b>' +
          so(l) +
          "</b><small>" +
          (n.ask && n.carpet ? na(l) : "") +
          '</small></div><div class="keyFacts">' +
          Y.map(
            ([se, Ce]) =>
              "<div><b>" + le(Ce) + "</b><small>" + se + "</small></div>",
          ).join("") +
          '</div><div class="dbActions">' +
          N("startGuide", "Guided tour", "Play", "dark") +
          N(
            "showSpace",
            e.mode === "walk" ? "Resume walk" : "Explore 3D",
            "Box",
          ) +
          (i ? "" : H(l)) +
          '</div></div></div><div class="actionGrid">' +
          (i
            ? ""
            : N(
                "updateListing",
                h ? "Edit listing" : "Make my own",
                "Pencil",
              )) +
          N("saveTour", i ? "Save tour" : "Share tour", "Share2") +
          N("flyer", "Brochure", "Printer") +
          N(
            "finance",
            n.kind === "Sale" ? "Cost calculator" : "Move-in cost",
            "Calculator",
          ) +
          N("roomSurvey", "Rooms & photos", "Images") +
          N("arrange", "Tour stops", "Footprints") +
          (i ? "" : N("visitNow", "Log visit", "CalendarDays")) +
          N(
            "openPlan",
            Object.keys(l.plans || {}).length ? "Model plan" : "Floor plan",
            "PanelsTopLeft",
          ) +
          (Object.keys(l.plans || {}).length
            ? N("attached", "Site plan", "Ruler")
            : "") +
          N("openOuter", "Exterior", "House") +
          (e.mode === "walk" || e.mode === "slice" || e.mode === "orbit"
            ? N("snap", "Save image", "Camera")
            : "") +
          '</div><div class="propertyText">' +
          (n.description ? "<p>" + le(n.description) + "</p>" : "") +
          '<div class="featureTags">' +
          [
            Co(w),
            n.furnishing !== "Unspecified" && n.furnishing,
            No(w) + " facing",
            n.maintenance && Pt(n.maintenance) + " upkeep / mo",
            n.kind === "Rent" && n.deposit && Pt(n.deposit) + " deposit",
            n.fees && Pt(n.fees) + " upfront fees",
            n.available && "Available " + n.available,
            ...n.features.split(",").map((se) => se.trim()),
          ]
            .filter(Boolean)
            .map((se) => "<span>" + le(se) + "</span>")
            .join("") +
          '</div><small id="heroStatus">' +
          ia(l).toLocaleString("en-IN") +
          " ft\xB2 model envelope including walls \xB7 " +
          x +
          " measured room" +
          (x === 1 ? "" : "s") +
          " \xB7 " +
          T +
          (l.demo && T ? " sample render" : " room photo") +
          (T === 1 ? "" : "s") +
          "</small></div>" +
          (_.length
            ? '<div class="contactLine"><div><b>' +
              le([n.agent, n.company].filter(Boolean).join(" \xB7 ")) +
              "</b><small>" +
              le([n.phone, n.email].filter(Boolean).join(" \xB7 ")) +
              "</small></div>" +
              N("contactFile", "Save contact", "Download") +
              "</div>"
            : "") +
          (i
            ? '<div class="clientQuery">' +
              N("enquiry", "Prepare viewing request", "CalendarDays") +
              "</div>"
            : '<div class="dbActions subActions">' +
              N("openVisits", "All visits", "CalendarDays", "bare") +
              N("deskFiles", "Files", "Download", "bare") +
              (h
                ? N("clone", "Duplicate", "Copy", "bare") +
                  N("removeRecord", "Remove", "Trash2", "bare danger")
                : "") +
              "</div>"),
        "profile",
      ),
        be("deskBack", ne),
        be("deskFiles", L),
        be("openVisits", ye),
        be("startGuide", () => e.start(xe(l), 0, !0)),
        be("arrange", me),
        be("roomSurvey", z),
        be("finance", oe),
        be("flyer", ce),
        be("saveTour", Me),
        be("openOuter", () => e.modeTo("orbit")),
        be("openPlan", () => e.modeTo("plan")),
        be("showSpace", () => {
          e.mode === "plan" || e.mode === "orbit" ? e.modeTo(xt(e.home)?"pair":"slice") : a();
        }),
        be("snap", () => e.snapshot(ja(l))),
        be("visitNow", () => Te(l)),
        be("attached", () => je()),
        be("enquiry", fe),
        be("contactFile", () => {
          let se = (Ce) =>
            Ce.replace(/[\r\n]/g, " ")
              .replaceAll("\\", "\\\\")
              .replaceAll(";", "\\;")
              .replaceAll(",", "\\,");
          go(
            ja(l) + "-contact.vcf",
            [
              "BEGIN:VCARD",
              "VERSION:3.0",
              "FN:" + se(n.agent || n.company || w.name),
              "N:" + se(n.agent || n.company || w.name) + ";;;;",
              "ORG:" + se(n.company),
              "TEL:" + se(n.phone),
              "EMAIL:" + se(n.email),
              "END:VCARD",
              "",
            ].join(`\r
`),
            "text/vcard",
          );
        }),
        Dt("[data-star]", ({ star: se }, Ce) => {
          F(se)
            ? Ce.setAttribute("aria-pressed", g.includes(se))
            : (ee("dbNotice").textContent =
                "Shortlist full. Remove one in Properties.");
        }),
        be("updateListing", () => {
          if (h) ge(l);
          else {
            let se = da(l);
            ((se.home.name = ""), (se.info = $t()), ge(se, !0));
          }
        }),
        be("clone", () => {
          let se = da(l);
          ((se.home.name += " copy"), (se.info.ref = ""), ge(se, !0));
        }),
        be("removeRecord", async () => {
          if (
            !window.confirm(
              "Remove " +
                Xe(l) +
                " from this workspace? Existing visit notes will remain.",
            )
          )
            return;
          ((d = d.filter((Ce) => Ce.id !== l.id)),
            (g = g.filter((Ce) => Ce !== l.id)));
          let se = [{ id: "picks", stars: g }];
          (l.id === "previous-custom" && se.push({ id: "legacy-removed" }),
            await Z({ settings: se }, { listings: [l.id] }),
            e.exit(),
            ne());
        }));
    }
    function je(l = e.level) {
      let n = q(),
        w = ut(n).filter((x) => n.plans?.[x]),
        h = w.includes(l) ? l : w[0],
        R = n.plans[h];
      (K(
        "Site plan",
        X("Listing") +
          Le(Xe(n), "Site plan") +
          '<div class="dbActions">' +
          (w.length > 1
            ? Gt(
                "chooseDrawing",
                "Floor",
                w.map((x) => [x, Qt(n, x)]),
                h,
              )
            : "<b>" + le(Qt(n, h)) + "</b>") +
          '<div class="dbActions planZoom">' +
          N("planZoomOut", "\u2212") +
          '<small id="planFactor"></small>' +
          N("planZoomIn", "+") +
          '</div></div><div class="planFrame"><div id="zoomedPlan"><img alt="Agent-supplied floor plan" draggable="false" id="drawing"><svg id="planMarks" aria-hidden="true"></svg></div></div><b id="planResult" role="status"></b><div id="planInput" class="dbActions">' +
          vt(
            "knownSpan",
            "Known length (m)",
            R.scale?.length || "",
            "number",
            'min=".001" max="10000" required step="any"',
          ) +
          N("setScale", "Set scale", "Check", "dark") +
          '</div><div class="dbActions planOptions"><small id="refText"></small>' +
          N("clearPlan", "Clear points") +
          N("recalibrate", "Change scale") +
          "</div><small>" +
          (n.demo ? "Example drawing from the 3D model. " : "") +
          "Estimates assume a flat, uniformly scaled plan. Avoid angled photos. Confirm dimensions on site. " +
          (i
            ? "Calibration changes last until you close this panel."
            : "Setting the scale saves the reference to this listing.") +
          "</small>",
        "profile",
      ),
        ee("planZoomIn").setAttribute("aria-label", "Zoom in on plan"),
        ee("planZoomOut").setAttribute("aria-label", "Zoom out of plan"),
        ee("chooseDrawing") &&
          (ee("chooseDrawing").onchange = () => je(+ue("chooseDrawing"))),
        Ws({ plan: R, host: ee("content"), save: i ? null : c }),
        be("deskBack", ve));
    }
    function z() {
      let l = q(),
        n = Ut(l);
      (K(
        "Rooms & photos",
        X("Listing") +
          Le(Xe(l), "Rooms & photos") +
          (l.demo
            ? "<p>Illustrative model. Images in this sample are simulated views.</p>"
            : "<p>Site figures come from the agent. The model follows the selected layout.</p>") +
          ut(l)
            .map(
              (w) =>
                '<section class="surveyGroup"><h4>' +
                le(Qt(l, w)) +
                '</h4><div class="tourRooms">' +
                n
                  .filter((h) => h.l === w)
                  .map(
                    (h) =>
                      '<div class="roomLine">' +
                      (h.photo
                        ? '<button data-photo="' +
                          h.k +
                          '"><img src="' +
                          le(h.photo) +
                          '" alt="View ' +
                          h.label +
                          ' photo"></button>'
                        : "") +
                      "<div><b>" +
                      h.label +
                      "</b><small>Model \xB7 " +
                      xo(h.w, h.d) +
                      (h.measured
                        ? "<br>Site \xB7 " + xo(h.measured.w, h.measured.d)
                        : "") +
                      "</small>" +
                      (h.note ? "<p>" + le(h.note) + "</p>" : "") +
                      '</div><button class="act" data-walk="' +
                      h.k +
                      '">' +
                      o("Footprints") +
                      "Walk</button></div>",
                  )
                  .join("") +
                "</div></section>",
            )
            .join("") +
          (i
            ? ""
            : '<div class="dock">' +
              N("editRooms", "Add measurements & photos", "Pencil", "dark") +
              "</div>"),
        "midDesk",
      ),
        be("deskBack", ve),
        Dt("[data-photo]", ({ photo: w }) => e.photo(w)),
        Dt("[data-walk]", ({ walk: w }) =>
          e.visitRoom(...w.split("-").map(Number)),
        ),
        be("editRooms", () => {
          let w = l;
          (l.demo && ((w = da(l)), (w.info = $t()), (w.home.name += " copy")),
            ge(w, l.demo, z),
            (ee("siteSection").open = !0),
            ee("siteSection").scrollIntoView({ block: "start" }));
        }));
    }
    function oe() {
      let l = q(),
        n = l.info,
        w = n.kind === "Rent";
      (K(
        "Cost calculator",
        X("Listing") +
          Le(Xe(l), w ? "Move-in cost" : "Purchase estimate") +
          '<form class="calcForm"><div class="pairFields">' +
          io("ask", w ? "Monthly rent" : "Price", n.ask) +
          io("fees", "Other upfront costs", n.fees) +
          io("upkeep", "Monthly upkeep", n.maintenance) +
          (w
            ? io("deposit", "Refundable deposit", n.deposit)
            : io("down", "Down payment", Math.round(n.ask * 0.2)) +
              vt(
                "apr",
                "Annual rate (%)",
                "",
                "number",
                'step=".01" min="0" max="100" placeholder="Enter a rate"',
              ) +
              vt(
                "term",
                "Term in years",
                "20",
                "number",
                'min="1" max="50" step="1"',
              )) +
          '</div><div id="calcResult" role="status"></div></form>' +
          Pe(
            w
              ? "Upfront includes the first month of rent and upkeep, deposit and entered fees."
              : "Illustration with fixed monthly payments. Enter your own rate, fees and upkeep. Excludes any unlisted costs.",
          ) +
          "<small>These inputs are temporary and leave the listing unchanged.</small>",
        "smallDesk",
      ),
        be("deskBack", ve));
      let h = ee("ask").closest("form");
      h.onsubmit = (x) => x.preventDefault();
      function R() {
        let x = +ue("ask"),
          T = ee("calcResult");
        if (
          !h.checkValidity() ||
          !x ||
          (!w && (+ue("down") > x || !ue("term")))
        ) {
          T.textContent = x
            ? "Check the amounts and term. Down payment cannot exceed price."
            : "Enter a price to calculate.";
          return;
        }
        let Y = { ...n, ask: x, maintenance: +ue("upkeep"), fees: +ue("fees") },
          _ = ol(
            Y,
            w
              ? { deposit: +ue("deposit") }
              : { apr: +ue("apr"), down: +ue("down"), years: +ue("term") },
          ),
          we = !w && _.principal > 0 && !ue("apr"),
          se = w
            ? [
                ["Due at move-in", _.upfront],
                ["Monthly total", _.monthly],
              ]
            : [
                ["Upfront", _.upfront],
                ["Loan amount", _.principal],
                ["Monthly EMI", we ? null : _.emi],
                ["Monthly with upkeep", we ? null : _.monthly],
                ["Total loan interest", we ? null : _.interest],
              ];
        T.innerHTML =
          se
            .map(
              ([Ce, Be]) =>
                "<div>" +
                Ce +
                "<b>" +
                (Be == null ? "\u2014" : Pt(Be)) +
                "</b></div>",
            )
            .join("") +
          (we
            ? "<span>Enter the annual rate to calculate the EMI.</span>"
            : "");
      }
      ((h.oninput = R), R());
    }
    function ce() {
      let l = q();
      (K(
        "Property brochure",
        '<div class="printBar">' +
          X("Listing") +
          N("printSheet", "Print or save PDF", "Printer", "dark") +
          "</div>" +
          hl(l, Ho(l)),
        "paperDesk",
      ),
        be("deskBack", ve),
        be("printSheet", async () => {
          (await Promise.all(
            [...ee("content").querySelectorAll("img")].map((n) =>
              n.decode().catch(() => {}),
            ),
          ),
            ee("printSheet") && window.print());
        }));
    }
    let xe = (l) => (l.stops.length ? l.stops : sl(l));
    function me() {
      let l = q(),
        n = xe(l),
        w = (x, T) =>
          '<div class="tourStop"><button data-go="' +
          T +
          '" class="stopName"><i>' +
          (T + 1) +
          "</i><span><b>" +
          le(x.title) +
          "</b><small>" +
          le(la(l, x.l, x.i)) +
          " \xB7 " +
          e.time(x.time) +
          (x.cam ? " \xB7 Saved angle" : "") +
          "</small></span></button>" +
          (i
            ? ""
            : '<div class="toolsLine">' +
              (T
                ? '<button aria-label="Move stop ' +
                  (T + 1) +
                  ' up" data-up="' +
                  T +
                  '">' +
                  o("ArrowUp") +
                  "</button>"
                : "") +
              '<button aria-label="Edit stop ' +
              (T + 1) +
              '" data-change="' +
              T +
              '">' +
              o("Pencil") +
              '</button><button aria-label="Remove stop ' +
              (T + 1) +
              '" data-trash="' +
              T +
              '">' +
              o("Trash2") +
              "</button></div>") +
          "</div>";
      if (
        (K(
          "Tour stops",
          X("Listing") +
            Le(Xe(l), "Tour stops") +
            (i
              ? ""
              : Pe(
                  "Open a room, look around and use Save this view to keep the exact angle and time. Removing the last stop restores the suggested route.",
                )) +
            '<div class="routeList">' +
            n.map(w).join("") +
            '</div><div class="dock">' +
            (i
              ? ""
              : N(
                  "newStop",
                  e.mode === "walk" ? "Save this view" : "Add stop",
                  "Plus",
                )) +
            N("goGuide", "Play tour", "Play", "dark") +
            "</div>",
          "midDesk",
        ),
        be("deskBack", ve),
        be("goGuide", () => e.start(n, 0, !0)),
        Dt("[data-go]", ({ go: x }) => e.start(n, +x, !1)),
        i)
      )
        return;
      function h(x) {
        let T = n.slice();
        (x(T), (l.stops = T), p(l), me());
      }
      (Dt("[data-up]", ({ up: x }) =>
        h((T) => T.splice(+x - 1, 0, T.splice(+x, 1)[0])),
      ),
        Dt("[data-trash]", ({ trash: x }) => h((T) => T.splice(+x, 1))),
        Dt("[data-change]", ({ change: x }) => R(n[+x], +x, h)),
        be("newStop", () => {
          if (n.length >= 40) return;
          let x = e.capture();
          R(
            {
              ...x,
              title: Nt(l.home, x.l)[x.i],
              note: l.rooms[x.l + "-" + x.i]?.note || "",
            },
            -1,
            h,
          );
        }),
        (ee("newStop").disabled = n.length >= 40));
      function R(x, T, Y) {
        let _ = x.l + "-" + x.i;
        (K(
          "Tour stop",
          X("Tour stops") +
            Le("Guided tour", T < 0 ? "Add stop" : "Edit stop") +
            '<form id="stopForm">' +
            Gt(
              "stopRoom",
              "Destination",
              Ut(l).map((we) => [we.k, la(l, we.l, we.i)]),
              _,
            ) +
            qt("stopTitle", "Title", x.title, 55, !0) +
            Ia("stopNote", "What the client should notice", x.note, 180) +
            vt(
              "stopTime",
              "Time of day",
              String(Math.floor(x.time / 60)).padStart(2, "0") +
                ":" +
                String(x.time % 60).padStart(2, "0"),
              "time",
              "required",
            ) +
            (x.cam
              ? ua(
                  "Keep this camera angle and room light setting",
                  "useCam",
                  !0,
                )
              : "") +
            (T < 0
              ? Gt(
                  "insert",
                  "Insert after",
                  [
                    [-1, "At the beginning"],
                    ...n.map((we, se) => [se, se + 1 + " \xB7 " + we.title]),
                  ],
                  n.length - 1,
                )
              : "") +
            '<button class="act dark">' +
            o("Check") +
            "Save stop</button></form>",
          "smallDesk",
        ),
          be("deskBack", me),
          (ee("stopRoom").onchange = () => {
            let [we, se] = ue("stopRoom").split("-").map(Number);
            (ee("useCam") && (ee("useCam").disabled = ue("stopRoom") !== _),
              (ee("stopTitle").value = Nt(l.home, we)[se]),
              (ee("stopNote").value = l.rooms[ue("stopRoom")]?.note || ""));
          }),
          (ee("stopForm").onsubmit = (we) => {
            we.preventDefault();
            let [se, Ce] = ue("stopRoom").split("-").map(Number),
              [Be, Ne] = ue("stopTime").split(":").map(Number),
              Ge = {
                ...(ee("useCam")?.checked && ue("stopRoom") === _ ? x : {}),
                l: se,
                i: Ce,
                title: ue("stopTitle") || Nt(l.home, se)[Ce],
                note: ue("stopNote"),
                time: Be * 60 + Ne,
              };
            Y((nt) =>
              T < 0 ? nt.splice(+ue("insert") + 1, 0, Ge) : (nt[T] = Ge),
            );
          }));
      }
    }
    function Me(l = !1) {
      let n = l === !0 && !i,
        w = n ? g.map(V).filter(Boolean) : [q()],
        h = w[0];
      h &&
        (K(
          "Share tour",
          X(n ? "Compare" : "Listing") +
            Le("Offline export", n ? "Share shortlist" : Xe(h)) +
            (n
              ? "<p>One offline HTML file with side-by-side comparison and a separate guided tour for each property.</p>" +
                Pe(
                  w
                    .map(
                      (R) =>
                        le(Xe(R)) +
                        (R.demo ? " \xB7 sample" : "") +
                        " \xB7 " +
                        le(R.info.status),
                    )
                    .join("<br>"),
                )
              : "<p>Send a single HTML file. Clients can explore the 3D model, play the guided tour and print the brochure.</p>") +
            '<div class="checkList">' +
            ua("Show asking price and costs", "showPrice", !0) +
            ua(
              "Include cover, photos and floor plan images",
              "showPhotos",
              !0,
            ) +
            ua("Include agent contact details", "showAgent", !0) +
            "</div>" +
            Pe(
              "Includes listing text, site measurements, room notes, tour stops and coordinates for sunlight. Review free text and images before sharing. Only selected listings are included. Private visits stay out of the file.",
            ) +
            N(
              "download",
              n ? "Download shortlist" : "Download client tour",
              "Download",
              "dark full",
            ) +
            (i || n
              ? ""
              : N("saveWork", "Save editable copy", "Pencil", "full") +
                "<small>For your own use. Includes this listing and the editor.</small>"),
          "smallDesk",
        ),
        i ||
          (ee("download").insertAdjacentHTML(
            "afterend",
            N("summary", "Prepare message", "FileText", "full"),
          ),
          be("summary", () => {
            let R = ee("showPhotos").checked,
              x = {
                pricing: ee("showPrice").checked,
                contact: ee("showAgent").checked,
                photos: !1,
              },
              T = ml(w.map((Y) => ho(Y, x)));
            (K(
              "Prepare message",
              X("Share") +
                Le("For the client", "Prepare message") +
                '<div class="messageBox"><label>Review and edit before sending<textarea id="msgText" rows="10">' +
                le(T) +
                '</textarea></label><div class="dbActions">' +
                N("copyBrief", "Copy message", "Copy", "dark") +
                N("saveBrief", "Save text", "Download") +
                '</div><small role="status" id="copyStatus">You can paste this into a message and attach the HTML tour. Nothing is sent automatically.</small></div>',
              "smallDesk",
            ),
              be("deskBack", () => {
                (Me(n),
                  (ee("showPrice").checked = x.pricing),
                  (ee("showAgent").checked = x.contact),
                  (ee("showPhotos").checked = R));
              }),
              be("saveBrief", () =>
                go(
                  n ? "Sunroom-shortlist.txt" : ja(h) + ".txt",
                  ee("msgText").value,
                ),
              ),
              be("copyBrief", async () => {
                let Y = ee("msgText"),
                  _ = ee("copyStatus");
                try {
                  (await navigator.clipboard.writeText(Y.value),
                    (_.textContent = "Message copied."));
                } catch {
                  (Y.select(),
                    (_.textContent =
                      "Select Copy from the text menu or press Ctrl+C."));
                }
              }));
          })),
        be("deskBack", n ? re : ve),
        be("download", () => {
          let R = {
            pricing: ee("showPrice").checked,
            photos: ee("showPhotos").checked,
            contact: ee("showAgent").checked,
          };
          n ? e.exportCollection(w, R) : e.exportFile(ho(h, R), !1);
        }),
        be("saveWork", () => e.exportFile(ho(h), !0)));
    }
    function fe() {
      let l = q();
      (K(
        "Viewing request",
        X("Listing") +
          Le(Xe(l), "Prepare viewing request") +
          qt("requestName", "Name", "", 70) +
          vt("requestTime", "Preferred date and time", "", "datetime-local") +
          Ia("requestQuery", "Questions", "", 450) +
          '<div class="dock">' +
          N("makeRequest", "Save request as text", "Download", "dark") +
          "</div><small>Send the saved file to the agent yourself. Nothing is sent automatically.</small>",
        "smallDesk",
      ),
        be("deskBack", ve),
        be("makeRequest", () =>
          go(
            ja(l) + "-request.txt",
            [
              "Viewing request",
              Xe(l),
              l.info.ref,
              l.home.place,
              ue("requestName"),
              ue("requestTime") && ur(ue("requestTime")),
              ue("requestQuery"),
            ].filter(Boolean).join(`
`),
          ),
        ));
    }
    function ye(l = !1) {
      if (i) return;
      let n = m.filter((T) => lo(T) === "due").length,
        w = m.filter((T) => lo(T) === "upcoming").length,
        h = { due: 0, upcoming: 1, unscheduled: 2, closed: 3 },
        R = m
          .slice()
          .sort(
            (T, Y) =>
              h[lo(T)] - h[lo(Y)] ||
              (T.when || "z").localeCompare(Y.when || "z"),
          ),
        x = l === !0 ? R.filter((T) => lo(T) === "due") : R;
      (K(
        "Private visits",
        X() +
          Le("Agent only", "Viewings & follow-ups") +
          '<div class="dbActions">' +
          N("addVisit", "Log visit", "Plus", "dark") +
          N("visitList", "Export CSV", "Download") +
          "</div>" +
          Pe(
            "Private notes stay on this device and in your workspace backup. Times use your device clock. Export a calendar file to add an appointment to your calendar.",
          ) +
          (R.length
            ? '<div class="visitSummary dbActions"><small>' +
              n +
              " due \xB7 " +
              w +
              " upcoming</small>" +
              N("dueVisits", l === !0 ? "All visits" : "Show due") +
              "</div>"
            : "") +
          (x.length
            ? '<div class="visitList">' +
              x
                .map(
                  (T) =>
                    '<div class="visitRow"><button data-visit="' +
                    le(T.id) +
                    '"><span><b>' +
                    le(T.person) +
                    "</b><small>" +
                    le(V(T.listing) ? Xe(V(T.listing)) : T.label) +
                    "</small><small>" +
                    le(T.phone) +
                    "</small></span><span><b>" +
                    le(T.stage) +
                    '</b><small class="' +
                    lo(T) +
                    '">' +
                    (lo(T) === "due" ? "Due \xB7 " : "") +
                    ur(T.when) +
                    "</small></span></button>" +
                    (T.when
                      ? '<button data-ics="' +
                        le(T.id) +
                        '" aria-label="Save calendar appointment">' +
                        o("CalendarDays") +
                        "</button>"
                      : "") +
                    "</div>",
                )
                .join("") +
              "</div>"
            : '<div class="noData">No viewings logged yet.</div>'),
        "midDesk",
      ),
        be("deskBack", ne),
        ee("dueVisits") &&
          ((ee("dueVisits").disabled = !n),
          ee("dueVisits").setAttribute("aria-pressed", l === !0),
          be("dueVisits", () => ye(l !== !0))),
        be("addVisit", () => Te(q() || O()[0])),
        (ee("visitList").disabled = !m.length),
        be("visitList", () =>
          go(
            "Sunroom-private-visits.csv",
            Oa([
              [
                "Client",
                "Phone",
                "Property",
                "Status",
                "Local time",
                "Private notes",
              ],
              ...R.map((T) => [
                T.person,
                T.phone,
                T.label,
                T.stage,
                T.when,
                T.notes,
              ]),
            ]),
            "text/csv;charset=utf-8",
          ),
        ),
        Dt("[data-visit]", (T) => {
          let Y = m.find((_) => _.id === T.visit);
          Te(V(Y.listing), Y);
        }),
        Dt("[data-ics]", (T) =>
          go(
            "Sunroom-visit.ics",
            xl(m.find((Y) => Y.id === T.ics)),
            "text/calendar;charset=utf-8",
          ),
        ));
    }
    function Te(l, n) {
      let w = O().map((R) => [R.id, Xe(R) + (R.demo ? " \xB7 sample" : "")]);
      (!l && n && w.unshift([n.listing, n.label + " \xB7 removed"]),
        K(
          "Log visit",
          X("Visits") +
            Le(
              "Private \xB7 Agent only",
              n ? "Edit follow-up" : "Log a viewing",
            ) +
            '<form id="visitForm">' +
            Gt("visitHome", "Property", w, n?.listing || l?.id) +
            qt("vName", "Client name", n?.person, 72, !0) +
            vt("vPhone", "Phone", n?.phone || "", "tel", 'maxlength="32"') +
            Gt(
              "vStage",
              "Stage",
              [
                "Enquiry",
                "Viewing",
                "Follow-up",
                "Offer",
                "Closed",
                "Declined",
              ],
              n?.stage,
            ) +
            vt("vTime", "Next appointment", n?.when || "", "datetime-local") +
            '<small id="appointmentAlert" role="status"></small>' +
            Ia("vNotes", "Private notes", n?.notes || "", 1100) +
            '<div class="dbActions"><button class="act dark">' +
            o("Check") +
            "Save visit</button>" +
            (n ? N("eraseVisit", "Delete", "Trash2", "danger") : "") +
            "</div></form>",
          "smallDesk",
        ),
        be("deskBack", ye));
      let h = () => {
        let R = cl(m, ue("vTime"), n?.id);
        ee("appointmentAlert").textContent =
          R && !["Closed", "Declined"].includes(ue("vStage"))
            ? "Overlaps a 30-minute appointment with " +
              R.person +
              " at " +
              ur(R.when) +
              "."
            : "";
      };
      ((ee("vTime").oninput = h),
        (ee("vStage").onchange = h),
        h(),
        be("eraseVisit", async () => {
          window.confirm("Delete this visit and its private notes?") &&
            ((m = m.filter((R) => R.id !== n.id)),
            await Z({}, { visits: [n.id] }),
            ye());
        }),
        (ee("visitForm").onsubmit = async (R) => {
          R.preventDefault();
          let x = ue("visitHome"),
            T = {
              id: n?.id || Io(),
              listing: x,
              person: ue("vName"),
              phone: ue("vPhone"),
              stage: ue("vStage"),
              when: ue("vTime"),
              notes: ue("vNotes"),
              label: V(x) ? Xe(V(x)) : n.label,
            };
          ((m = [T, ...m.filter((Y) => Y.id !== T.id)]),
            await Z({ visits: [T] }),
            ye());
        }));
    }
    function b() {
      go("Sunroom-private-backup.json", fl(d, m, g), "application/json");
    }
    function L() {
      i ||
        (K(
          "Workspace files",
          X() +
            Le("Agent only", "Files & backup") +
            Pe(
              le(te()) +
                " \xB7 " +
                d.length +
                " saved listings \xB7 " +
                m.length +
                " visit records",
            ) +
            N("archive", "Back up workspace", "Download", "dark full") +
            '<small>Keep this JSON file private. It includes your saved listings, photos, shortlist and visit notes. Use it to move between computers or before clearing browser data.</small><label class="fileAction restore">' +
            o("Undo2") +
            ' Restore a backup<input id="importDesk" type="file" accept=".json,application/json"></label><div id="restoreMsg" role="status"></div>' +
            N("exportStock", "Export listings CSV", "Download", "full") +
            N("emptyCopy", "Download clean simulator", "Box", "full") +
            "<small>The clean simulator has the example homes and editor. It contains no personal listings or visits.</small>",
          "smallDesk",
        ),
        be("deskBack", ne),
        be("archive", b),
        be("emptyCopy", e.clean),
        be("exportStock", () =>
          go(
            "Sunroom-listings.csv",
            Oa([
              [
                "Reference",
                "Property",
                "Location",
                "Offer",
                "Asking INR",
                "Monthly upkeep INR",
                "Carpet ft\xB2",
                "Bedrooms",
                "Parking",
                "Availability",
                "Available from",
                "Model",
              ],
              ...d.map((l) => [
                l.info.ref,
                Xe(l),
                l.home.place,
                l.info.kind,
                l.info.ask || "",
                l.info.maintenance,
                l.info.carpet || "",
                ro(l),
                l.info.parking,
                l.info.status,
                l.info.available,
                Co(l.home),
              ]),
            ]),
            "text/csv;charset=utf-8",
          ),
        ),
        (ee("exportStock").disabled = !d.length),
        (ee("importDesk").onchange = async (l) => {
          let n = l.target.files[0],
            w = ee("restoreMsg");
          if (n)
            try {
              let h = ul(dl(await n.text()), d, m);
              if (!w.isConnected) return;
              ((w.innerHTML =
                Pe(
                  "Add " +
                    h.listings.length +
                    " listings and " +
                    h.visits.length +
                    " visits? Existing listings stay intact. Duplicate IDs become copies.",
                ) + N("confirmImport", "Add to workspace", "Plus", "dark")),
                be("confirmImport", async () => {
                  ee("confirmImport").disabled = !0;
                  let R = [...new Set([...g, ...h.stars])].slice(0, 3),
                    x = await Z({
                      listings: h.listings,
                      visits: h.visits,
                      settings: [{ id: "picks", stars: R }],
                    });
                  ((d = [...h.listings, ...d]),
                    m.push(...h.visits),
                    (g = R.filter((T) => V(T))),
                    (w.textContent = x
                      ? "Backup restored. Open Properties to view your listings."
                      : "Loaded for this session. Keep your original backup."));
                }));
            } catch {
              w.textContent =
                "Cannot read this backup. Choose a Sunroom v5 workspace JSON file.";
            }
        }));
    }
    return {
      ready: C,
      activate: v,
      current: q,
      saveModel: c,
      get multiple() {
        return Q;
      },
      switchDemo: j,
      discard: ke,
      portfolio: ne,
      details: ve,
      files: L,
      share: Me,
      tourManager: me,
      backup: b,
      start: () => e.start(xe(q()), 0, !0),
      get locked() {
        return !!e.home.apt && (i || (!!k && k.home === e.home));
      },
    };
  }
  function Na(e, t = e.pose) {
    let o = e.swing * t,
      a = Math.cos(o),
      r = Math.sin(o),
      s = a * e.fx - r * e.fz,
      i = r * e.fx + a * e.fz,
      f = e.fx * e.slide * t,
      d = e.fz * e.slide * t;
    return {
      c: a,
      s: r,
      nx: s,
      nz: i,
      dx: f,
      dz: d,
      x: e.x + f + i * e.arm,
      z: e.z + d - s * e.arm,
    };
  }
  function wi(e, t) {
    let { c: o, s: a, dx: r, dz: s } = Na(e, t);
    e.pose = t;
    for (let { live: i, rest: f } of e.ranges) {
      if (t === 0) {
        i.set(f);
        continue;
      }
      for (let d = 0; d < i.length; d += 15) {
        for (let m = d; m < d + 9; m += 3) {
          let g = f[m] - e.x,
            S = f[m + 2] - e.z;
          ((i[m] = e.x + r + o * g - a * S),
            (i[m + 2] = e.z + s + a * g + o * S));
        }
        ((i[d + 12] = o * f[d + 12] - a * f[d + 14]),
          (i[d + 14] = a * f[d + 12] + o * f[d + 14]));
      }
    }
  }
  function Ha(e, t, o) {
    if (!o) return;
    let a,
      r = 1 / 0;
    for (let s of e)
      if (s.floor === t)
        for (let i of s.panels) {
          if (o[1] < i.lo - 0.008 || o[1] > i.hi + 0.008) continue;
          let { x: f, z: d, nx: m, nz: g } = Na(i),
            S = o[0] - f,
            k = o[2] - d,
            M = Math.abs(g * S - m * k),
            P = m * S + g * k;
          if (
            M > i.width / 2 + 0.008 ||
            P > 1.6 * i.thick + 0.015 ||
            P < -i.thick * 0.65 - 0.01 - i.slide * i.pose
          )
            continue;
          let B = M / i.width + Math.abs(P) * 0.04;
          B < r && ((a = i), (r = B));
        }
    return a;
  }
  function To(e, t, o, a = e.pose, r = 0.16) {
    let s = Na(e, a),
      i = t - s.x,
      f = o - s.z,
      d = Math.max(0, Math.abs(i * s.nz - f * s.nx) - e.width / 2),
      m = i * s.nx + f * s.nz,
      g = Math.max(0, m - e.thick * 0.6, -m - e.thick * 0.6 - e.slide * a);
    return d * d + g * g < r * r;
  }
  function bl(e, t, o, a = !1) {
    ((e.target = +t),
      (e.start = o),
      (e.from = e.pose),
      (e.duration = a
        ? 0
        : (e.slide ? 430 : 610) * Math.abs(e.target - e.from)));
  }
  function vl(e, t) {
    let o = [];
    for (let a of e)
      for (let r of a.panels)
        if (r.pose !== r.target) {
          let s = r.duration
            ? Math.max(0, Math.min((t - r.start) / r.duration, 1))
            : 1;
          (wi(
            r,
            s === 1
              ? r.target
              : r.from + (r.target - r.from) * s * s * (3 - 2 * s),
          ),
            o.push(r));
        }
    return o;
  }
  function Ua(e, t, o, a, r, s) {
    let i = e.panels[0].hi - e.panels[0].lo > 1.35,
      f =
        ((e.panels[0].hi - e.panels[0].lo) * 0.555) /
        Math.tan((s[1] * Math.PI) / 360),
      d = Math.min(
        2.7,
        Math.max(
          i ? 1.78 : 1.1,
          i ? f : 0,
          (e.w * 0.61) / Math.tan((s[0] * Math.PI) / 360),
        ),
      ),
      m = 1 / 0,
      g = null;
    for (let S = 0; S < 26; S++) {
      let k = 0.36 + S * 0.097;
      for (let M = -11; M <= 11; M++) {
        let P = M * 0.119,
          B = 1.32 * Math.abs(d - k) + Math.abs(P);
        if (B >= m) continue;
        let $ = e.cx + e.fx * k + e.fz * P,
          ae = e.cz + e.fz * k - e.fx * P;
        $ < t.x + 0.17 ||
          $ > t.x + t.w - 0.17 ||
          ae < t.z + 0.17 ||
          ae > t.z + t.d - 0.17 ||
          !o($, ae) ||
          e.panels.some((D) =>
            [0.2, 0.4, 0.6, 0.8, 1].some((O) => To(D, $, ae, O, 0.2)),
          ) ||
          a.some(([D, O, V, Q, Se]) => {
            if (Se !== e.floor) return !1;
            for (let ke = 0.11; ke < 1; ke += 0.07) {
              let q = e.cx + ($ - e.cx) * ke,
                N = e.cz + (ae - e.cz) * ke;
              if (q > D && q < O && N > V && N < Q) return !0;
            }
            return !1;
          }) ||
          ((m = B),
          (g = {
            x: $,
            z: ae,
            y: r,
            yaw: Math.atan2(e.cx - $, ae - e.cz),
            pitch: Math.atan2(e.mid - r, Math.hypot(k, P)),
          }));
      }
    }
    return g;
  }
  function yl(e, t, o, a) {
    let r = e.unit,
      s = t.filter((d) => d !== r && d.floor === r.floor),
      i = o.filter(
        ([d, m, g, S, k]) =>
          k === r.floor && !(r.cx >= d && r.cx <= m && r.cz >= g && r.cz <= S),
      ),
      f = Math.max(4, Math.ceil(e.width / 0.042));
    for (let d = 1; d <= 12; d++) {
      let m = Na(e, d / 12);
      for (let g = 0; g <= f; g++) {
        let S = (g / f - 0.5) * e.width,
          k = m.x + m.nz * S,
          M = m.z - m.nx * S;
        if (
          k < a.x - 0.002 ||
          M < a.z - 0.002 ||
          k > a.x + a.w + 0.002 ||
          M > a.z + a.d + 0.002 ||
          i.some(([P, B, $, ae]) => k > P && k < B && M > $ && M < ae)
        )
          return !0;
        for (let P of s)
          for (let B of P.panels)
            if (
              (B.target || B.pose) &&
              B.hi > e.lo &&
              B.lo < e.hi &&
              To(B, k, M, B.target || B.pose, e.thick * 0.45)
            )
              return !0;
      }
    }
    return !1;
  }
  var wl = Math.PI / 180;
  function pr(e, t, o, a = e, r = 1) {
    if (o.mode === "match" && o.focalPx > 0) return ((e / a) * o.focalPx) / r;
    let s =
      o.mode === "custom"
        ? Math.min(110, Math.max(35, o.degrees || 86))
        : e >= t
          ? 86
          : 92;
    return Math.max(e, t) / 2 / Math.tan((s * wl) / 2);
  }
