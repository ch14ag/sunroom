  var ki = {
      res: 150,
      shadow: 4096,
      occlusion: !0,
      aa: !0,
      exposure: 100,
      temp: 3e3,
      power: 100,
    },
    Ze = { ...ki };
  try {
    Object.assign(Ze, JSON.parse(localStorage.getItem("sunroom-display-2")));
  } catch {}
  function Uo(e, t, o, a = !1) {
    let r = (devicePixelRatio * Ze.res) / 100,
      s = tt
        ? Math.min(
            Math.sqrt(16777216 / (e * t)),
            tt.maxSize / e,
            tt.maxSize / t,
          )
        : Math.sqrt(
            (o ? Math.min(125e4, (7e5 * Ze.res) / 100) : 256e4) / (e * t),
          ),
      i = Math.min(r, s);
    return [Math.max(1, Math.floor(e * i)), Math.max(1, Math.floor(t * i))];
  }
  var tt = null;
  function pa(e) {
    ((tt = null), console.warn("Software rendering in use", e.message));
  }
  function Rl() {
    try {
      tt = Si();
    } catch (e) {
      pa(e);
    }
  }
  function Ai(e, t, o) {
    o instanceof Int32Array ? e.uniform1iv(t, o) : e.uniform1i(t, o);
  }
  function Si() {
    let e = document.createElement("canvas"),
      t = e.getContext("webgl2", {
        antialias: !1,
        premultipliedAlpha: !1,
        depth: !1,
        alpha: !0,
        powerPreference: "high-performance",
      });
    if (!t) throw Error("WebGL 2 unavailable");
    e.addEventListener("webglcontextlost", (E) => {
      (E.preventDefault(),
        (tt = null),
        window.dispatchEvent(new Event("resize")));
    });
    function o(E, W) {
      let j = t.createProgram();
      for (let [re, Ae] of [
        [t.VERTEX_SHADER, E],
        [t.FRAGMENT_SHADER, W],
      ]) {
        let ge = t.createShader(re);
        if (
          (t.shaderSource(ge, Ae),
          t.compileShader(ge),
          !t.getShaderParameter(ge, t.COMPILE_STATUS))
        )
          throw Error(t.getShaderInfoLog(ge));
        t.attachShader(j, ge);
      }
      if ((t.linkProgram(j), !t.getProgramParameter(j, t.LINK_STATUS)))
        throw Error(t.getProgramInfoLog(j));
      let ie = {},
        ne = {};
      for (let re = 0; re < t.getProgramParameter(j, t.ACTIVE_UNIFORMS); re++) {
        let Ae = t.getActiveUniform(j, re),
          ge = Ae.name.split("[")[0];
        ((ie[ge] = t.getUniformLocation(j, Ae.name)), (ne[ge] = Ae.type));
      }
      return (re) => {
        t.useProgram(j);
        for (let Ae in ie) {
          let ge = re[Ae],
            ve = ie[Ae];
          switch (ne[Ae]) {
            case t.FLOAT_VEC2:
              t.uniform2fv(ve, ge);
              break;
            case t.FLOAT_VEC3:
              t.uniform3fv(ve, ge);
              break;
            case t.FLOAT_VEC4:
              t.uniform4fv(ve, ge);
              break;
            case t.FLOAT:
              t.uniform1f(ve, ge);
              break;
            default:
              Ai(t, ve, ge);
          }
        }
      };
    }
    let a = o(Ml, Cl),
      r = o(
        Sl,
        `#version 300 es
void main(){}`,
      ),
      s = o(Tl, Ll),
      i = t.createVertexArray(),
      f = t.createBuffer();
    (t.bindVertexArray(i), t.bindBuffer(t.ARRAY_BUFFER, f));
    for (let E = 0; E < 3; E++)
      (t.enableVertexAttribArray(E),
        E === 2
          ? t.vertexAttribIPointer(E, 2, t.UNSIGNED_INT, 32, 24)
          : t.vertexAttribPointer(E, 3, t.FLOAT, !1, 32, 12 * E));
    let d = t.FRAMEBUFFER,
      m = t.TEXTURE_2D,
      g = t.createFramebuffer(),
      S = t.createFramebuffer(),
      k = t.COLOR_ATTACHMENT0,
      M = t.COLOR_ATTACHMENT1,
      P = [0, 1, 2, 3].map(() => t.createTexture()),
      B = (E) => {
        (t.activeTexture(t.TEXTURE0 + E), t.bindTexture(m, P[E]));
      },
      $ = (E, W, j, ie, ne) => {
        (B(E),
          t.texImage2D(
            m,
            0,
            ne ? t.DEPTH_COMPONENT24 : t.RGBA8,
            j,
            ie,
            0,
            ne ? t.DEPTH_COMPONENT : t.RGBA,
            ne ? t.UNSIGNED_INT : t.UNSIGNED_BYTE,
            null,
          ));
        for (let re of [t.TEXTURE_MIN_FILTER, t.TEXTURE_MAG_FILTER])
          t.texParameteri(m, re, E < 2 ? t.LINEAR : t.NEAREST);
        for (let re of [t.TEXTURE_WRAP_S, t.TEXTURE_WRAP_T])
          t.texParameteri(m, re, t.CLAMP_TO_EDGE);
        (E === 0 &&
          (t.texParameteri(m, t.TEXTURE_COMPARE_MODE, t.COMPARE_REF_TO_TEXTURE),
          t.texParameteri(m, t.TEXTURE_COMPARE_FUNC, t.LEQUAL)),
          t.framebufferTexture2D(d, W, m, P[E], 0));
      },
      ae = () => {
        if (t.checkFramebufferStatus(d) !== t.FRAMEBUFFER_COMPLETE)
          throw Error("Framebuffer allocation failed");
      },
      D = "",
      O = 0,
      V = 0,
      Q = 0,
      Se = [],
      ke,
      q = new Float32Array(7 * 4 * 16 * 4),
      N = t.createTexture(),
      X = t.TEXTURE_2D_ARRAY,
      I = new Float32Array(56 * 4),
      Pe = 0;
    function Le(E, W) {
      ((Pe = W?.profile || 0),
        I.fill(0),
        W &&
          I.set(
            new Float32Array(E.memory.buffer, E.accents(), W.levelCount * 32),
          ),
        t.activeTexture(t.TEXTURE4),
        t.bindTexture(X, N));
      let j = W ? 1024 : 1,
        ie = W?.levelCount || 1;
      t.texImage3D(
        X,
        0,
        t.R8,
        j,
        j,
        ie,
        0,
        t.RED,
        t.UNSIGNED_BYTE,
        W ? new Uint8Array(E.memory.buffer, E.indoor(), ie * j * j) : null,
      );
      for (let ne of [t.TEXTURE_MIN_FILTER, t.TEXTURE_MAG_FILTER])
        t.texParameteri(X, ne, t.NEAREST);
      for (let ne of [t.TEXTURE_WRAP_S, t.TEXTURE_WRAP_T])
        t.texParameteri(X, ne, t.CLAMP_TO_EDGE);
    }
    let K,
      Z = new Float32Array(0);
    function te(E, W, j, ie, ne, re) {
      for (let Ae = j; Ae < j + 9; Ae += 3)
        ((ie[re++] = E[Ae]),
          (ie[re++] = E[Ae + 1]),
          (ie[re++] = E[Ae + 2]),
          (ie[re++] = E[j + 12]),
          (ie[re++] = E[j + 13]),
          (ie[re++] = E[j + 14]),
          (ne[re++] = W[j + 9]),
          (ne[re++] = W[j + 11] * 256 + W[j + 10]));
      return re;
    }
    function A(E) {
      t.bindBuffer(t.ARRAY_BUFFER, f);
      for (let W of E)
        for (let j of W.ranges) {
          let ie = (j.last - j.first) * 24;
          Z.length < ie && (Z = new Float32Array(ie));
          let ne = new Uint32Array(Z.buffer),
            re = j.live,
            Ae = new Uint32Array(re.buffer, re.byteOffset, re.length),
            ge = 0;
          for (let ve = 0; ve < re.length; ve += 15)
            ge = te(re, Ae, ve, Z, ne, ge);
          t.bufferSubData(t.ARRAY_BUFFER, 4 * K[j.first], Z, 0, ge);
        }
      ((D = ""), (ke = null));
    }
    function C(E, W) {
      (t.activeTexture(t.TEXTURE4),
        t.bindTexture(X, N),
        t.texSubImage3D(
          X,
          0,
          0,
          0,
          W,
          1024,
          1024,
          1,
          t.RED,
          t.UNSIGNED_BYTE,
          new Uint8Array(E.memory.buffer, E.indoor() + W * 1048576, 1048576),
        ));
    }
    function v(E, W, j) {
      if (((K = new Int32Array(W)), Le(E, j), q.fill(0), j))
        for (let ve = 0; ve < j.levelCount; ve++)
          for (let je = 0; je < 4; je++) {
            let z = j.items[ve * 4 + je];
            for (let oe = 0; oe < Math.min(16, z.length); oe++)
              q.set(z[oe], ((ve * 4 + je) * 16 + oe) * 4);
          }
      ((D = ""), (Se = []), (ke = null));
      let ie = new Float32Array(E.memory.buffer, E.mesh(), W * 15),
        ne = new Uint32Array(ie.buffer, ie.byteOffset, ie.length),
        re = new Float32Array(W * 24),
        Ae = new Uint32Array(re.buffer),
        ge = 0;
      for (let ve of [0, 1, 2]) {
        let je = ge / 8;
        for (let z = 0; z < ie.length; z += 15) {
          let oe = ne[z + 10],
            ce = ne[z + 11],
            xe = ce >= 21 && ce <= 27;
          (oe === 5 ? 2 : xe ? 1 : 0) === ve &&
            ((K[z / 15] = ge), (ge = te(ie, ne, z, re, Ae, ge)));
        }
        Se.push([je, ge / 8 - je]);
      }
      (t.bindBuffer(t.ARRAY_BUFFER, f),
        t.bufferData(t.ARRAY_BUFFER, re, t.STATIC_DRAW));
    }
    function c(E, W) {
      ((E = Math.min(V - 1, Math.max(0, E | 0))),
        (W = Q - 1 - Math.min(Q - 1, Math.max(0, W | 0))));
      let j = new Uint8Array(4);
      return (
        t.bindFramebuffer(d, g),
        t.readBuffer(M),
        t.readPixels(E, W, 1, 1, t.RGBA, t.UNSIGNED_BYTE, j),
        t.bindFramebuffer(d, null),
        { depth: (j[0] * 65536 + j[1] * 256 + j[2]) / 32768, group: j[3] }
      );
    }
    function p(E) {
      ke ||
        ((ke = new Uint8Array(V * Q * 4)),
        t.bindFramebuffer(d, g),
        t.readBuffer(M),
        t.readPixels(0, 0, V, Q, t.RGBA, t.UNSIGNED_BYTE, ke),
        t.bindFramebuffer(d, null));
      let W = E.getImageData(0, 0, V, Q);
      return {
        rgba: new Uint32Array(W.data.buffer),
        pick: (j) => ke[4 * ((Q - 1 - Math.floor(j / V)) * V + (j % V)) + 3],
      };
    }
    let F = Math.min(
      8192,
      t.getParameter(t.MAX_TEXTURE_SIZE),
      t.getParameter(t.MAX_RENDERBUFFER_SIZE),
    );
    function H(
      E,
      W,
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
      ce = [0, 0, 0],
      xe = !1,
    ) {
      ke = null;
      let [me, Me, fe, ye, Te, b, L] = ie,
        l = Math.min(Ze.shadow, F),
        n =
          re >= 21
            ? re - 21
            : Math.min(6, Math.max(0, Math.floor(Me / (3.4 * je[1])))),
        w = {
          localDepth: 4,
          accents: I,
          profile: Pe,
          blocks: q.subarray(n * 256, n * 256 + 256),
          eye: [me, Me, fe],
          right: [Te, 0, ye],
          up: [-ye * b, L, Te * b],
          forward: [ye * L, b, -Te * L],
          sun: Ae,
          center: ge,
          span: ve,
          stretch: je,
          viewport: [W, j],
          focal: ne,
          cut: re,
          fan: ce,
          shadowMap: 0, dimensions6: ht.slice(0,4).flatMap(b=>[b.sx,b.sy,b.sz]), night6: +document.getElementById("estate").classList.contains("night"),
          colour: 1,
          metric: 2,
          lamps: z,
          study: +oe,
          walk: +xe,
          aa: +Ze.aa,
          ao: +Ze.occlusion,
          exposure: Ze.exposure / 100,
          power: Ze.power / 100,
          kelvin: Ze.temp,
        };
      (t.disable(t.DITHER),
        t.bindVertexArray(i),
        (W !== V || j !== Q) &&
          ((V = e.width = W),
          (Q = e.height = j),
          t.bindFramebuffer(d, g),
          $(1, k, V, Q, !1),
          $(2, M, V, Q, !1),
          $(3, t.DEPTH_ATTACHMENT, V, Q, !0),
          t.drawBuffers([k, M]),
          ae()),
        t.enable(t.DEPTH_TEST));
      let h = [l, ...Ae, ge, ve].join(",");
      if (
        (D !== h &&
          (t.bindFramebuffer(d, S),
          l !== O &&
            ((O = l),
            $(0, t.DEPTH_ATTACHMENT, l, l, !0),
            t.drawBuffers([t.NONE]),
            t.readBuffer(t.NONE),
            ae()),
          t.viewport(0, 0, l, l),
          t.clear(t.DEPTH_BUFFER_BIT),
          Ae[1] > 0 && (r(w), t.drawArrays(t.TRIANGLES, ...Se[0])),
          (D = h)),
        t.bindFramebuffer(d, g),
        t.viewport(0, 0, V, Q),
        t.drawBuffers([k, M]),
        t.clearColor(0, 0, 0, 0),
        t.clear(t.COLOR_BUFFER_BIT | t.DEPTH_BUFFER_BIT),
        a(w),
        t.drawArrays(t.TRIANGLES, ...Se[re >= 21 ? 1 : 0]),
        Se[2][1] &&
          (t.drawBuffers([k, t.NONE]),
          t.enable(t.BLEND),
          t.blendFuncSeparate(
            t.SRC_ALPHA,
            t.ONE_MINUS_SRC_ALPHA,
            t.ONE,
            t.ONE_MINUS_SRC_ALPHA,
          ),
          t.drawArrays(t.TRIANGLES, ...Se[2]),
          t.disable(t.BLEND)),
        t.disable(t.DEPTH_TEST),
        t.bindFramebuffer(d, null),
        t.bindVertexArray(null),
        s(w),
        t.drawArrays(t.TRIANGLES, 0, 3),
        t.getError() !== t.NO_ERROR)
      )
        throw Error("Graphics driver rejected render pass");
      ((E.globalCompositeOperation = "copy"),
        E.drawImage(e, 0, 0),
        (E.globalCompositeOperation = "source-over"));
    }
    return {
      upload: v,
      syncPanels: A,
      refreshLevel: C,
      render: H,
      sample: c,
      layer: p,
      maxSize: F,
    };
  }
