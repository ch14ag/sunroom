  var cr = (e, t, o) => [e, t].map((a) => (2 * Math.atan(a / (2 * o))) / wl),
    kl = (e, t, o, a = 1) => ({
      mode: "match",
      widthCm: e,
      distanceCm: t,
      focalPx: (o * a * t) / e,
    });
