  var le = (e) =>
      String(e ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;"),
    za = (e) => Number(e.toFixed(2)),
    xo = (e, t) => za(e) + " \xD7 " + za(t) + " m";
  function gi(e, t) {
    let o = e.home,
      a = 14 * o.sx,
      r = 9 * o.sz,
      s = Math.min(550 / a, 330 / r),
      i = 307 - (a * s) / 2,
      f = 193 - (r * s) / 2,
      d = (D) => i + (D + 7) * o.sx * s,
      m = (D) => f + (D + 4.5) * o.sz * s,
      g = ["#e3eee8", "#f4ebdb", "#e5ede9", "#f3e9d9", "#f5f6f0", "#dce9eb"],
      S = (D, O, V, Q, Se) =>
        '<rect x="' +
        d(D) +
        '" y="' +
        m(O) +
        '" width="' +
        (d(V) - d(D)) +
        '" height="' +
        (m(Q) - m(O)) +
        '" fill="' +
        Se +
        '"/>',
      k = (D, O = "#183e38", V = 2.8) =>
        '<path d="' +
        D +
        '" fill="none" stroke="' +
        O +
        '" stroke-width="' +
        V +
        '"/>',
      M = (D, O, V, Q, Se, ke) =>
        k("M" + d(D) + " " + m(O) + "L" + d(V) + " " + m(Q), Se, ke),
      P =
        '<svg viewBox="0 0 636 410" class="floorSketch" role="img" aria-label="' +
        le(Qt(e, t)) +
        ' schematic floor plan" xmlns="http://www.w3.org/2000/svg"><g fill="#153c34" font-family="Manrope,Arial,sans-serif" text-anchor="middle">',
      B = [
        [-7, 0.17, -1.6, 4.5],
        [-7, -4.5, -1.6, 0.17],
        [1.6, 0.17, 7, 4.5],
        [1.6, -4.5, 7, 0.17],
        [-1.6, -2.36, 1.6, 4.5],
        [-1.6, -4.5, 1.6, -2.36],
      ],
      $ = Ut(e).filter((D) => D.l === t);
    (B.forEach((D, O) => {
      P += S(...D, g[O]);
    }),
      (P += M(-7, -4.5, 7, -4.5) + M(-7, 4.5, -7, -4.5) + M(7, 4.5, 7, -4.5)));
    for (let D of [-1, 1]) {
      P +=
        M(D * 7, 4.5, D * 0.53, 4.5) +
        M(D * 7, 0.17, D * 1.6, 0.17) +
        M(D * 1.6, -2.36, D * 0.5, -2.36);
      for (let [O, V] of [
        [-4.5, -1.93],
        [-0.75, 0.75],
        [1.93, 4.5],
      ])
        P += M(1.6 * D, O, 1.6 * D, V);
      for (let O of [4.5, -4.5]) P += M(2.5 * D, O, 5.83 * D, O, "#77a99f", 4);
    }
    let ae = !o.apt && !o.cottage;
    if (ae) {
      P += S(-0.51, -1.42, 0.51, 2.64, "#f4ecdc");
      for (let Q = 0; Q <= 19; Q++)
        P += M(
          -0.51,
          -1.42 + (Q * 4.06) / 19,
          0.51,
          -1.42 + (Q * 4.06) / 19,
          "#938772",
          0.8,
        );
      P +=
        M(-0.51, -1.42, -0.51, 2.64, "#938772", 1) +
        M(0.51, -1.42, 0.51, 2.64, "#938772", 1);
      let D = t ? -1 : 1,
        O = 0.6 + D * 1.45,
        V = 0.6 - D * 1.45;
      P +=
        M(0, O, 0, V, "#245952", 1.6) +
        M(-0.18, V + D * 0.35, 0, V, "#245952", 1.6) +
        M(0.18, V + D * 0.35, 0, V, "#245952", 1.6);
    }
    for (let D = 0; D < 6; D++) {
      let [O, V, Q, Se] = B[D],
        ke = $[D],
        q = (d(O) + d(Q)) / 2,
        N = D === 4 && ae ? m(3.51) : (m(V) + m(Se)) / 2,
        X = Math.min(
          16,
          (d(Q) - d(O)) / (ke.label.length * 0.62 + 1),
          (m(Se) - m(V)) * (D === 4 && ae ? 0.086 : 0.31),
        );
      P +=
        '<text x="' +
        q +
        '" y="' +
        (N - 1) +
        '" font-size="' +
        X +
        '" font-weight="750">' +
        le(ke.label) +
        '</text><text x="' +
        q +
        '" y="' +
        (N + X) +
        '" font-size="' +
        Math.min(X * 0.83, (d(Q) - d(O)) / 7.8) +
        '">' +
        xo(ke.w, ke.d) +
        "</text>";
    }
    return (
      (P +=
        '<text x="307" y="17" font-weight="700" font-size="13">' +
        za(a) +
        ' m</text><text x="307" y="392" font-size="13">' +
        (t && !o.apt ? "Balcony" : "Front") +
        " \xB7 " +
        No(o) +
        " \xB7 " +
        o.bearing +
        '\xB0</text><text font-size="13" transform="translate(16 193) rotate(-90)">' +
        za(r) +
        " m</text>"),
      (P +=
        '<g transform="translate(605 44) rotate(' +
        (180 - o.bearing) +
        ')"><path d="M0 -18L-6 6 0 2 6 6Z"/><text y="-22" font-size="12" font-weight="800">N</text></g>'),
      P + "</g></svg>"
    );
  }
  function hl(e, t) {
    let o = e.info,
      a = Ut(e).filter((i) => i.photo),
      r = [
        [ro(e), "Bedrooms"],
        [ut(e).length, "Bathrooms"],
        [o.parking, "Parking"],
        [o.carpet ? o.carpet + " ft\xB2" : "\u2014", "Carpet area"],
        [ia(e) + " ft\xB2", "Model envelope"],
      ],
      s =
        '<div class="sheet-foot"><div><strong>' +
        le(o.agent || o.company || "Sunroom") +
        "</strong><br>" +
        le(
          [o.agent && o.company, o.phone, o.email]
            .filter(Boolean)
            .join(" \xB7 "),
        ) +
        "</div><span>" +
        le(o.ref) +
        "<br>" +
        (e.demo
          ? "Illustrative listing"
          : "Property details supplied by agent") +
        "</span></div>";
    return (
      '<article class="brochure"><section class="paper"><div class="sheet-head"><b>' +
      le(o.company || "Sunroom") +
      "</b><span>" +
      (e.demo ? "SAMPLE / " : "") +
      le(o.kind.toUpperCase()) +
      " \xB7 " +
      le(o.status) +
      '</span></div><img class="coverShot" alt="Listing cover" src="' +
      le(t) +
      '"><div class="sheet-title"><div><h2>' +
      le(Xe(e)) +
      "</h2><div>" +
      le(e.home.place) +
      (!e.home.apt && o.unit ? " \xB7 " + le(o.unit) : "") +
      "</div></div><strong>" +
      so(e, !0) +
      '</strong></div><div class="sheet-stats">' +
      r.map(([i, f]) => "<div><b>" + i + "</b>" + f + "</div>").join("") +
      "</div><p>" +
      le(o.description) +
      "</p><p><b>" +
      le(o.furnishing) +
      "</b> \xB7 " +
      No(e.home) +
      " facing" +
      (o.features ? " \xB7 " + le(o.features) : "") +
      "</p><p>" +
      [
        o.maintenance && Pt(o.maintenance) + " monthly upkeep",
        o.kind === "Rent" && o.deposit && Pt(o.deposit) + " deposit",
        o.fees && Pt(o.fees) + " other upfront costs",
        o.available && "Available from " + le(o.available),
        o.ask && o.carpet && na(e),
      ]
        .filter(Boolean)
        .join(" \xB7 ") +
      '</p><div class="sheet-plans">' +
      ut(e)
        .map((i) => "<div><b>" + le(Qt(e, i)) + "</b>" + gi(e, i) + "</div>")
        .join("") +
      "</div><small>Illustrative interior layout. Model dimensions include external walls in the total envelope. Confirm actual usable area, costs and availability with the agent.</small>" +
      s +
      '</section><section class="paper"><div class="sheet-head"><b>Room schedule</b><span>' +
      le(Xe(e)) +
      "</span></div>" +
      ut(e)
        .map(
          (i) =>
            "<h3>" +
            le(Qt(e, i)) +
            "</h3><table><thead><tr><th>Room</th><th>3D model</th><th>Site measurement</th><th>Notes</th></tr></thead><tbody>" +
            Ut(e)
              .filter((f) => f.l === i)
              .map(
                (f) =>
                  "<tr><td>" +
                  f.label +
                  "</td><td>" +
                  xo(f.w, f.d) +
                  "</td><td>" +
                  (f.measured ? xo(f.measured.w, f.measured.d) : "\u2014") +
                  "</td><td>" +
                  le(f.note) +
                  "</td></tr>",
              )
              .join("") +
            "</tbody></table>",
        )
        .join("") +
      "<p>Site measurements are agent entries. The 3D view follows the scaled template. Room spans may include stairs or fixed fixtures.</p>" +
      s +
      "</section>" +
      ut(e)
        .filter((i) => e.plans?.[i])
        .map(
          (i) =>
            '<section class="paper"><div class="sheet-head"><b>Site plan \xB7 ' +
            le(Qt(e, i)) +
            "</b><span>" +
            le(Xe(e)) +
            '</span></div><img class="scannedPlan" alt="Agent-supplied plan" src="' +
            le(e.plans[i].src) +
            '"><p>' +
            (e.demo
              ? "Example drawing from the 3D model."
              : "Agent-supplied drawing.") +
            " The print size may differ from the original. Check dimensions on site.</p>" +
            s +
            "</section>",
        )
        .join("") +
      Array.from(
        { length: Math.ceil(a.length / 4) },
        (i, f) =>
          '<section class="paper"><div class="sheet-head"><b>' +
          (e.demo ? "Sample interior renders" : "Room photos") +
          "</b><span>" +
          le(Xe(e)) +
          '</span></div><div class="printPhotos">' +
          a
            .slice(4 * f, 4 * f + 4)
            .map(
              (d) =>
                '<figure><img alt="' +
                d.label +
                '" src="' +
                le(d.photo) +
                '"><figcaption>' +
                le(Qt(e, d.l)) +
                " \xB7 " +
                d.label +
                "</figcaption></figure>",
            )
            .join("") +
          "</div>" +
          s +
          "</section>",
      ).join("") +
      "</article>"
    );
  }
  var bi = (e) =>
    '"' +
    String(e ?? "")
      .replace(/^([\s]*[=+@-])/, "'$1")
      .replaceAll('"', '""') +
    '"';
  function Oa(e) {
    return (
      "\uFEFF" +
      e.map((t) => t.map(bi).join(",")).join(`\r
`)
    );
  }
  function xl(e) {
    let t = (a) =>
        a
          .replaceAll("\\", "\\\\")
          .replaceAll(";", "\\;")
          .replaceAll(",", "\\,")
          .replace(/\r?\n/g, "\\n"),
      o = e.when.replace(/[-:]/g, "").slice(0, 13) + "00";
    return [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Sunroom//Property visits//EN",
      "BEGIN:VEVENT",
      "UID:" + e.id + "@sunroom.local",
      "DTSTAMP:" +
        new Date().toISOString().replace(/[:.-]/g, "").slice(0, 15) +
        "Z",
      "DTSTART:" + o,
      "DURATION:PT30M",
      "SUMMARY:" + t(e.stage + " \xB7 " + e.label),
      "DESCRIPTION:" + t(e.person + " " + e.phone),
      "END:VEVENT",
      "END:VCALENDAR",
      "",
    ].join(`\r
`);
  }
