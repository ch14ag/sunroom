  var Fe = (e) => document.getElementById(e),
    Go = (e, t) => (Fe(e).onclick = t),
    Pi = (e) => Math.round(e * 1e3) / 1e3,
    qa = (e, t) => Math.min(Math.max(0, t), Math.max(0, Pi(e)));
  function Fl({
    home: e,
    room: t,
    level: o,
    levelName: a,
    labels: r,
    modal: s,
    icon: i,
    feet: f,
    commit: d,
  }) {
    let m = f ? 3.280839895013123 : 1,
      g = f ? "ft" : "m",
      S = (c) => +(c * m).toFixed(2),
      k = (c) => S(c) + " " + g,
      M = [0, 1, 2, 3],
      P = M.includes(t) ? t : M[0],
      B = !1,
      $ = {},
      ae = [],
      D,
      O,
      V,
      Q = -1,
      Se = null,
      ke = !1,
      q = () => o + "-" + P;
    (s(
      "Furniture & appliances",
      '<div class="fitHead"><label>' +
        a +
        '<select id="fitRoom">' +
        M.map((c) => '<option value="' + c + '">' + r[c] + "</option>").join(
          "",
        ) +
        '</select></label><div id="fitSize"></div></div><div class="fitBody"><section><div id="boardZone"><div id="board"><div id="fixed"></div><div id="objects"></div></div></div><div id="boardNote"><span><i></i>Keep clear</span><span id="gridSize"></span></div></section><section class="settings"><div class="addRow"><select id="type" aria-label="Furniture or appliance">' +
        Object.keys($o)
          .map((c) => "<option>" + c + "</option>")
          .join("") +
        '</select><button id="addPiece">' +
        i("Plus") +
        'Add item</button></div><select id="currentPiece" aria-label="Select an item"></select><div class="selectedItem"><b id="pieceName"></b><button id="undo" title="Undo" aria-label="Undo">' +
        i("Undo2") +
        '</button><button id="spin" title="Rotate 90\xB0" aria-label="Rotate 90 degrees">' +
        i("RotateCw") +
        '</button><button id="deletePiece" aria-label="Remove item" title="Remove">' +
        i("Trash2") +
        '</button></div><div id="fitInputs">' +
        ["Width", "Depth", "Height"]
          .map(
            (c, p) =>
              "<label>" +
              c +
              " (" +
              g +
              ')<input autocomplete="off" inputmode="decimal" type="number" step="0.01" min="0.1" id="dim' +
              p +
              '"></label>',
          )
          .join("") +
        '</div><div class="itemStyle"><label>Colour<input id="fabric" type="color"></label><label>Texture<select id="fabricMat">' +
        Object.entries(ea)
          .map(([c, p]) => '<option value="' + p + '">' + c + "</option>")
          .join("") +
        '</select></label><label id="hangLabel">Mount (' +
        g +
        ')<input id="mount" type="number" min="0" step="0.01"></label></div><div id="statusFit" aria-live="polite"></div><div id="gaps"></div><small id="plannerNote">Drag or use arrow keys to move. Choose overlapping items from the list. Mount a chimney above your stove.</small></section></div><div class="fitBottom"><button id="original">Restore sample</button><button class="main" id="applyFit">' +
        i("Check") +
        "Apply in 3D</button></div>",
    ),
      Fe("close").parentElement.classList.add("planner"));
    let N = Fe("board");
    function X(c) {
      ((B = !1),
        (P = c),
        (O = { ...Mt(e, P), height: 3.105 * e.sy }),
        (V = oa(e, P)),
        (ae = []),
        (Fe("fitRoom").value = P));
      let p = Object.hasOwn($, P);
      ((ke = p && $[P] === null),
        (D = structuredClone((p ? $[P] : e.layouts?.[q()]) ?? ta(e, r[P], P))),
        (Q = D.length ? 0 : -1),
        (Fe("fitSize").innerHTML =
          k(O.w) +
          " \xD7 " +
          k(O.d) +
          "<small>" +
          S(O.w * O.d * m) +
          " " +
          g +
          "\xB2 \xB7 " +
          k(O.height) +
          " ceiling</small>"));
      let F = f ? 0.3048 : 0.5;
      ((Fe("gridSize").textContent = "Grid " + k(F)),
        (N.style.backgroundSize =
          (F * 100) / O.w + "% " + (F * 100) / O.d + "%"),
        (Fe("fixed").innerHTML = V.map(
          (H, E) =>
            '<div class="block" style="' +
            Le(H) +
            '">' +
            (E ? "" : "Entry") +
            "</div>",
        ).join("")),
        I(),
        Z());
    }
    function I() {
      let c = Fe("boardZone"),
        p = Math.min((c.clientWidth - 10) / O.w, (c.clientHeight - 10) / O.d);
      ((N.style.width = p * O.w + "px"), (N.style.height = p * O.d + "px"));
    }
    let Pe = new ResizeObserver(I);
    Pe.observe(Fe("boardZone"));
    function Le(c) {
      return (
        "left:" +
        (c.x * 100) / O.w +
        "%;top:" +
        (c.z * 100) / O.d +
        "%;width:" +
        (c.w * 100) / O.w +
        "%;height:" +
        (c.d * 100) / O.d +
        "%;"
      );
    }
    function K() {
      (ae.push(structuredClone({ items: D, sel: Q, restore: ke, dirty: B })),
        ae.length > 40 && ae.shift(),
        (ke = !1),
        (B = !0));
    }
    function Z() {
      let c = D[Q];
      Fe("objects").innerHTML = D.map(
        (p, F) =>
          '<button aria-label="' +
          p.type +
          " " +
          (F + 1) +
          '" data-item="' +
          F +
          '" style="background:' +
          Mo(p).color +
          ";" +
          Le(p) +
          '"><span>' +
          p.type +
          '</span><i data-turn="' +
          p.turn +
          '"></i></button>',
      ).join("");
      for (let [p, F] of ["w", "d", "h"].entries()) {
        let H = Fe("dim" + p);
        ((H.disabled = !c), (H.value = c ? S(c[F]) : ""));
      }
      ((Fe("pieceName").textContent = c
        ? c.type + " \xB7 " + (Q + 1) + " of " + D.length
        : ke
          ? "Sample selected"
          : "Empty room"),
        (Fe("spin").disabled = Fe("deletePiece").disabled = !c),
        (Fe("addPiece").disabled = D.length >= 16),
        (Fe("currentPiece").innerHTML = D.length
          ? D.map(
              (p, F) =>
                '<option value="' +
                F +
                '">' +
                (F + 1) +
                " \xB7 " +
                p.type +
                "</option>",
            ).join("")
          : "<option>Empty room</option>"),
        (Fe("currentPiece").value = Q),
        (Fe("currentPiece").disabled =
          Fe("fabric").disabled =
          Fe("fabricMat").disabled =
            !c),
        (Fe("hangLabel").hidden = c?.type !== "Chimney"),
        c &&
          ((Fe("fabric").value = Mo(c).color),
          (Fe("fabricMat").value = Mo(c).mat),
          (Fe("mount").value = S(Ht(c)))),
        te());
    }
    function te() {
      let c = D[Q],
        p = "";
      for (let [F, H] of D.entries()) {
        let E = Fe("objects").children[F],
          W = mo(H, D, O, V);
        ((E.style.cssText = "background:" + Mo(H).color + ";" + Le(H)),
          E.classList.toggle("chosen", F === Q),
          E.classList.toggle("bad", !!W),
          W && !p && (p = W));
      }
      (c && (p = mo(c, D, O, V) || p),
        Fe("statusFit").classList.toggle("bad", !!p),
        (Fe("statusFit").textContent =
          p ||
          (c
            ? "Fits the available floor space"
            : ke
              ? "Apply to bring back the sample furniture."
              : "Apply to leave this room empty.")),
        (Fe("applyFit").disabled = Fe("fitRoom").disabled = !!p),
        (Fe("undo").disabled = !ae.length),
        (Fe("gaps").innerHTML =
          c && !p
            ? "<strong>Clearance to nearest edge</strong><div>" +
              _s(c, D, O, V)
                .map(
                  (F, H) =>
                    "<span>" +
                    ["Left", "Right", "Top", "Bottom"][H] +
                    "<b>" +
                    k(F) +
                    "</b></span>",
                )
                .join("") +
              "</div>"
            : ""));
    }
    function A() {
      $[P] = ke ? null : structuredClone(D);
    }
    ((Fe("fitRoom").onchange = (c) => {
      (B && A(), X(+c.target.value));
    }),
      Go("addPiece", () => {
        (K(), D.push($s(Fe("type").value, D, O, V)), (Q = D.length - 1), Z());
      }),
      (Fe("currentPiece").onchange = (c) => {
        ((Q = +c.target.value), Z());
      }),
      (Fe("fabric").onchange = (c) => {
        (K(), (D[Q].color = c.target.value), te());
      }),
      (Fe("fabricMat").onchange = (c) => {
        (K(), (D[Q].mat = +c.target.value), te());
      }),
      (Fe("mount").oninput = (c) => {
        (K(), (D[Q].base = +c.target.value / m), te());
      }),
      Go("deletePiece", () => {
        (K(), D.splice(Q, 1), (Q = Math.min(D.length - 1, Q)), Z());
      }),
      Go("original", () => {
        (K(), (ke = !1), (D = ta(e, r[P], P)), (Q = 0), Z());
      }),
      Go("undo", () => {
        ae.length &&
          (({ items: D, sel: Q, restore: ke, dirty: B } = ae.pop()), Z());
      }));
    function C(c, p, F) {
      ((c.x = qa(c.x + (c.w - p) / 2, O.w - p)),
        (c.z = qa(c.z + (c.d - F) / 2, O.d - F)),
        (c.w = p),
        (c.d = F));
    }
    Go("spin", () => {
      let c = D[Q];
      (K(), (c.turn = (c.turn + 1) % 4), C(c, c.d, c.w), Z());
    });
    for (let [c, p] of ["w", "d", "h"].entries()) {
      let F = Fe("dim" + c),
        H = !1,
        E;
      ((F.onfocus = () => {
        ((H = !1), (E = { ...D[Q] }));
      }),
        (F.oninput = () => {
          let W = D[Q],
            j = +F.value / m;
          W &&
            (H || (K(), (H = !0)),
            (j = Math.min(100, Math.max(0, j))),
            p === "h"
              ? (W.h = j)
              : (E && Object.assign(W, E),
                C(W, p === "w" ? j : W.w, p === "d" ? j : W.d)),
            te());
        }));
    }
    function v(c, p, F) {
      ((c.x = qa(p, O.w - c.w)), (c.z = qa(F, O.d - c.d)), te());
    }
    return (
      (N.onpointerdown = (c) => {
        let p = c.target.closest("[data-item]");
        if (!p) return;
        (c.preventDefault(), (Q = +p.dataset.item));
        let F = D[Q];
        ((Se = {
          x: c.clientX,
          y: c.clientY,
          startX: F.x,
          startZ: F.z,
          moved: !1,
        }),
          N.setPointerCapture(c.pointerId),
          Z(),
          Fe("objects").children[Q].focus({ preventScroll: !0 }));
      }),
      (N.onpointermove = (c) => {
        if (!Se) return;
        if (!Se.moved) {
          if (Math.hypot(c.clientX - Se.x, c.clientY - Se.y) < 2) return;
          (K(), (Se.moved = !0));
        }
        let p = N.getBoundingClientRect();
        v(
          D[Q],
          Se.startX + ((c.clientX - Se.x) * O.w) / p.width,
          Se.startZ + ((c.clientY - Se.y) * O.d) / p.height,
        );
      }),
      (N.onlostpointercapture = () => (Se = null)),
      (N.onkeydown = (c) => {
        let p = +c.target.dataset.item;
        if (!Number.isInteger(p)) return;
        if (c.key === "Enter" || c.key === " ") {
          (c.preventDefault(), (Q = p), Z(), Fe("objects").children[p].focus());
          return;
        }
        if (!c.key.startsWith("Arrow")) return;
        (c.preventDefault(), (Q = p));
        let F = D[p];
        K();
        let H = c.shiftKey ? 0.1 : 0.01;
        (v(
          F,
          F.x + H * ((c.key === "ArrowRight") - (c.key === "ArrowLeft")),
          F.z + H * ((c.key === "ArrowDown") - (c.key === "ArrowUp")),
        ),
          Z(),
          Fe("objects").children[p].focus());
      }),
      Go("applyFit", () => {
        (B || !Object.keys($).length) && A();
        let c = { ...e.layouts };
        for (let [p, F] of Object.entries($)) {
          let H = o + "-" + p;
          F === null ? delete c[H] : (c[H] = F);
        }
        (Pe.disconnect(), d(c, P));
      }),
      X(P),
      () => Pe.disconnect()
    );
  }
