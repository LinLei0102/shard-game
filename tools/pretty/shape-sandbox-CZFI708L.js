import { l as $ } from "./GameStore-DXebGBR7.js";
/* empty css                       */ import {
  D as U,
  F as X,
  m as K,
  n as Q,
  q as Z,
  W as ee,
  p as te,
  u as ne,
  V as ae,
  G as oe,
  H as ie,
  I as k,
  N as re,
} from "./index-CXAp3lqu.js";
import { G as le } from "./index-CIgUV1fn.js";
import "./format-BFtammLZ.js";
function se(e) {
  return ((e.config.branches.branchLength || 0) / 10) * U;
}
function M(e, n = {}) {
  const o = localStorage.getItem(e);
  if (o)
    try {
      return JSON.parse(o);
    } catch (t) {
      return (console.error(`Failed to parse saved ${e}:`, t), n);
    }
  return n;
}
function ce(e, n) {
  localStorage.setItem(e, JSON.stringify(n));
}
const E = "shardProperties";
function de() {
  const e = M(E, {}),
    n = document.createElement("div");
  ((n.id = "properties-panel"), (n.className = "properties-panel"));
  const o = document.createElement("div");
  ((o.className = "panel-header"),
    (o.innerHTML = `
    <h3>Shard Properties</h3>
    <button class="toggle-btn">▶</button>
  `));
  const t = document.createElement("div");
  ((t.className = "panel-content"),
    (t.style.display = "none"),
    $.filter((i) => i.name !== "growthRate").forEach((i) => {
      const p = document.createElement("div");
      p.className = "property-control";
      const s = (i.max - i.min) / i.steps,
        l = e[i.name],
        c = l !== void 0 ? l : i.min,
        v = Math.round((c - i.min) / s);
      let r;
      (i.name === "branchAzimuthMode"
        ? (r = ["Even", "Golden", "Fixed", "Random"][c] ?? "Even")
        : (r = c.toFixed(1)),
        (p.innerHTML = `
      <label for="${i.name}">${i.label}</label>
      <div class="slider-container">
        <input
          type="range"
          id="${i.name}"
          min="0"
          max="${i.steps}"
          value="${v}"
          step="1"
          data-prop-name="${i.name}"
        />
        <span class="value-display" id="${i.name}-value">${r}</span>
      </div>
    `),
        t.appendChild(p));
    }),
    n.appendChild(o),
    n.appendChild(t),
    document.body.appendChild(n),
    n.addEventListener(
      "wheel",
      (i) => {
        i.stopPropagation();
      },
      { passive: !1 },
    ));
  const h = o.querySelector(".toggle-btn");
  let S = !0,
    C = null;
  h.addEventListener("click", () => {
    const i = S;
    ((S = !S),
      (t.style.display = S ? "none" : "block"),
      (h.textContent = S ? "▶" : "▼"),
      i && !S && C && C());
  });
  const _ = n.querySelectorAll('input[type="range"]'),
    I = new Map();
  return (
    _.forEach((i) => {
      i.addEventListener("input", (p) => {
        const s = p.target,
          l = s.dataset.propName ?? "",
          c = $.find((z) => z.name === l),
          v = parseInt(s.value),
          r = c ? (c.max - c.min) / c.steps : 0,
          m = ((c == null ? void 0 : c.min) ?? 0) + v * r;
        let w;
        l === "branchAzimuthMode"
          ? (w = ["Even", "Golden", "Fixed", "Random"][m] ?? "Even")
          : (w = m.toFixed(1));
        const F = document.getElementById(`${l}-value`);
        F && (F.textContent = w);
        const P = M(E, {});
        ((P[l] = m), ce(E, P));
        const T = I.get(l);
        T && T(m, v);
      });
    }),
    {
      onPropertyChange(i, p) {
        I.set(i, p);
      },
      getValue(i) {
        const p = n.querySelector(`#${i}`),
          s = $.find((v) => v.name === i),
          l = parseInt((p == null ? void 0 : p.value) ?? "0"),
          c = s ? (s.max - s.min) / s.steps : 0;
        return ((s == null ? void 0 : s.min) ?? 0) + l * c;
      },
      setValue(i, p) {
        const s = n.querySelector(`#${i}`),
          l = $.find((m) => m.name === i),
          c = l ? (l.max - l.min) / l.steps : 1,
          v = Math.round((p - ((l == null ? void 0 : l.min) ?? 0)) / c);
        s && (s.value = String(v));
        const r = document.getElementById(`${i}-value`);
        r && (r.textContent = p.toFixed(1));
      },
      getSavedValues() {
        return M(E, {});
      },
      close() {
        ((S = !0), (t.style.display = "none"), (h.textContent = "▶"));
      },
      onOpen(i) {
        C = i;
      },
      addCustomSlidersAfter(i, p) {
        const s = t.querySelector(`#${i}`),
          l = (s == null ? void 0 : s.closest(".property-control")) ?? null,
          c = [];
        p.forEach((r) => {
          const m = document.createElement("div");
          ((m.className = "property-control"),
            (m.innerHTML = `
          <label for="${r.id}">${r.label}</label>
          <div class="slider-container">
            <input type="range" id="${r.id}" min="${r.min}" max="${r.max}" step="${r.step}" value="${r.value}" />
            <span class="value-display" id="${r.id}-value">${r.value.toFixed(2)}</span>
          </div>
        `),
            c.push(m));
          const w = m.querySelector(`#${r.id}`),
            F = m.querySelector(`#${r.id}-value`);
          w.addEventListener("input", () => {
            const P = parseFloat(w.value);
            ((F.textContent = P.toFixed(2)), r.onInput(P));
          });
        });
        let v = l;
        if (v)
          for (const r of c) (v.insertAdjacentElement("afterend", r), (v = r));
        else c.forEach((r) => t.appendChild(r));
      },
    }
  );
}
function pe() {
  return M(E, {});
}
const W = new WeakMap();
function ue(e) {
  ((e.transmission = 0),
    (e.thickness = 0),
    (e.transparent = !0),
    (e.depthWrite = !0),
    (e.alphaToCoverage = !1),
    (e.side = X),
    (e.needsUpdate = !0));
  const n = {
    rippleAmplitude: { value: 0 },
    rippleFrequency: { value: 6 },
    rippleMaxY: { value: 1 / 0 },
    rippleAngle: { value: 0 },
    rippleJitter: { value: 0 },
  };
  W.set(e, n);
  const o = e.onBeforeCompile;
  ((e.onBeforeCompile = (t) => {
    (o == null || o(t, void 0),
      (t.uniforms.rippleAmplitude = n.rippleAmplitude),
      (t.uniforms.rippleFrequency = n.rippleFrequency),
      (t.uniforms.rippleMaxY = n.rippleMaxY),
      (t.uniforms.rippleAngle = n.rippleAngle),
      (t.uniforms.rippleJitter = n.rippleJitter),
      (t.vertexShader =
        `varying vec3 vRipplePos;
` + t.vertexShader),
      (t.vertexShader = t.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
      vRipplePos = position;`,
      )),
      (t.fragmentShader =
        `
      uniform float rippleAmplitude;
      uniform float rippleFrequency;
      uniform float rippleMaxY;
      uniform float rippleAngle;
      uniform float rippleJitter;
      varying vec3 vRipplePos;
    ` + t.fragmentShader),
      (t.fragmentShader = t.fragmentShader.replace(
        "#include <clipping_planes_fragment>",
        `#include <clipping_planes_fragment>
      float rippleInBand = 0.0;
      if (vRipplePos.y < rippleMaxY && rippleAmplitude > 0.0) {
        float spacing = rippleMaxY / (rippleFrequency + 1.0);
        float theta = atan(vRipplePos.z, vRipplePos.x);
        // Rough ring index from Y alone, then look up its random angle
        float rawRing = floor(vRipplePos.y / spacing);
        float angleRand = fract(sin(rawRing * 45.1234) * 23421.631) - 0.5;
        float yShift = theta * rippleAngle * spacing * angleRand * 2.0;
        float adjustedY = vRipplePos.y + yShift;
        float t = adjustedY / spacing;
        float ringIndex = floor(t);
        float ringRand = fract(sin(ringIndex * 12.9898) * 43758.5453);
        float jitterOffset = (ringRand - 0.5) * rippleJitter;
        float phase = fract(t + jitterOffset);
        float halfWidth = 0.25 * rippleAmplitude;
        if (abs(phase - 0.5) < halfWidth) rippleInBand = 1.0;
      }
      `,
      )),
      (t.fragmentShader = t.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
      if (rippleInBand > 0.5) {
        diffuseColor.a *= 0.9;
      }`,
      )));
  }),
    (e.needsUpdate = !0));
}
function V(e, n, o, t) {
  const h = W.get(e);
  h &&
    ((h.rippleAmplitude.value = n),
    o !== void 0 && (h.rippleFrequency.value = o),
    t !== void 0 && (h.rippleMaxY.value = t));
}
function O(e, n) {
  const o = W.get(e);
  o && (o.rippleAngle.value = n);
}
function j(e, n) {
  const o = W.get(e);
  o && (o.rippleJitter.value = n);
}
const B = new WeakMap();
function me(e) {
  const n = {
    sbLaneCount: { value: 8 },
    sbLaneStrength: { value: 1 },
    sbLaneWiggle: { value: 0 },
    sbLaneFlicker: { value: 0 },
  };
  B.set(e, n);
  const o = e.onBeforeCompile;
  ((e.onBeforeCompile = (t) => {
    (o == null || o(t, void 0),
      (t.uniforms.sbLaneCount = n.sbLaneCount),
      (t.uniforms.sbLaneStrength = n.sbLaneStrength),
      (t.uniforms.sbLaneWiggle = n.sbLaneWiggle),
      (t.uniforms.sbLaneFlicker = n.sbLaneFlicker),
      (t.vertexShader =
        `varying vec3 vSbLanePos;
` + t.vertexShader),
      (t.vertexShader = t.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
      vSbLanePos = position;`,
      )),
      (t.fragmentShader =
        `
      uniform float sbLaneCount;
      uniform float sbLaneStrength;
      uniform float sbLaneWiggle;
      uniform float sbLaneFlicker;
      varying vec3 vSbLanePos;
    ` + t.fragmentShader),
      (t.fragmentShader = t.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
      if (sbLaneStrength > 0.001) {
        float sbTheta = atan(vSbLanePos.z, vSbLanePos.x);
        float sbLaneT = (sbTheta + 3.14159265) / 6.2831853;
        float sbScaled = sbLaneT * sbLaneCount;
        float sbNearRaw = floor(sbScaled + 0.5);
        float sbNearIdx = mod(sbNearRaw, sbLaneCount);
        float sbWFreq = 0.8 + mod(sbNearIdx * 0.37, 1.0) * 2.0;
        float sbWPhase = mod(sbNearIdx * 2.17, 6.2831);
        float sbWiggle = sin(vSbLanePos.y * sbWFreq + sbWPhase) * sbLaneWiggle;
        float sbWiggledScaled = sbScaled + sbWiggle;
        float sbHalfWindow = sbLaneFlicker * 0.5;
        float sbSum = 0.0;
        const int SB_SAMPLES = 9;
        for (int i = 0; i < SB_SAMPLES; i++) {
          float t = float(i) / float(SB_SAMPLES - 1) - 0.5;
          float s = sbWiggledScaled + t * sbHalfWindow * 2.0;
          float idx = mod(floor(s), sbLaneCount);
          sbSum += 0.6 + mod(idx * 0.618, 1.0) * 0.4;
        }
        float sbBlended = sbSum / float(SB_SAMPLES);
        diffuseColor.a *= mix(1.0, sbBlended, sbLaneStrength);
      }
      `,
      )));
  }),
    (e.needsUpdate = !0));
}
function H(e, n, o) {
  const t = B.get(e);
  t &&
    ((t.sbLaneStrength.value = n), o !== void 0 && (t.sbLaneCount.value = o));
}
function Y(e, n) {
  const o = B.get(e);
  o && (o.sbLaneWiggle.value = n);
}
function D(e, n) {
  const o = B.get(e);
  o && (o.sbLaneFlicker.value = n);
}
const J = document.getElementById("game"),
  N = new K();
N.background = new Q(657935);
const x = new Z({ canvas: J }),
  R = new ee({ canvas: J, antialias: !0 });
R.setSize(window.innerWidth, window.innerHeight);
R.setPixelRatio(Math.min(window.devicePixelRatio, 2));
R.shadowMap.enabled = !0;
R.shadowMap.type = te;
x.handleResize(R);
N.add(x.ambientLighting);
N.add(x.getObjects());
const fe = new ne({}),
  A = fe.generate();
x.addMoon(A);
const ge = x.getCamera(),
  f = pe();
let a = null,
  q = 0;
const d = { amplitude: 0, bumps: 0, density: 0.6, angle: 0, jitter: 0 },
  y = { twist: 0, wave: 0 },
  u = { strength: 0, count: 0, wiggle: 0, flicker: 0 };
let L = null;
function g() {
  (a && A.remove(a), (a = new le({ ...f }, x)), A.add(a), a.createShard());
  const e = a.shard;
  (e.setFinalState(), ue(e.core.material));
  const n = e.config.core.height;
  return (
    V(e.core.material, d.amplitude, d.bumps, n),
    O(e.core.material, d.angle),
    j(e.core.material, d.jitter),
    me(e.core.material),
    H(e.core.material, u.strength, u.count),
    Y(e.core.material, u.wiggle),
    D(e.core.material, u.flicker),
    e.materials.setOpacity(d.density),
    (L = ie(n, e.config.core.width)),
    k(L, y.twist, y.wave),
    e.core.add(L),
    e.core.scale.set(1, 1, 1),
    e.branches &&
      e.node &&
      e.branches.branches.forEach((o) => {
        o.position.y = e.node.position.y;
      }),
    (q = e.config.core.height),
    e
  );
}
g();
const be = new ae(0, A.mesh.position.y + A.radius, 0);
x.controls.attach({
  camera: x.getCamera(),
  useOrbitControls: !0,
  orbitTarget: be,
  cameraPosition: oe,
});
const b = de();
b.addCustomSlidersAfter("maxComplexity", [
  {
    id: "density",
    label: "Density",
    min: 0,
    max: 1,
    step: 0.01,
    value: d.density,
    onInput: (e) => {
      ((d.density = e),
        a != null && a.shard && a.shard.materials.setOpacity(e));
    },
  },
  {
    id: "ripple-amp",
    label: "Ripple Amplitude (1 - cal)",
    min: 0,
    max: 2,
    step: 0.01,
    value: d.amplitude,
    onInput: (e) => {
      ((d.amplitude = e),
        a != null && a.shard && V(a.shard.core.material, d.amplitude, d.bumps));
    },
  },
  {
    id: "ripple-bumps",
    label: "Ripple Bumps",
    min: 0,
    max: 20,
    step: 1,
    value: d.bumps,
    onInput: (e) => {
      ((d.bumps = e),
        a != null && a.shard && V(a.shard.core.material, d.amplitude, d.bumps));
    },
  },
  {
    id: "ripple-angle",
    label: "Ripple Angle",
    min: 0,
    max: 1,
    step: 0.01,
    value: d.angle,
    onInput: (e) => {
      ((d.angle = e), a != null && a.shard && O(a.shard.core.material, e));
    },
  },
  {
    id: "ripple-jitter",
    label: "Ripple Jitter",
    min: 0,
    max: 1,
    step: 0.01,
    value: d.jitter,
    onInput: (e) => {
      ((d.jitter = e), a != null && a.shard && j(a.shard.core.material, e));
    },
  },
  {
    id: "ribbon-twist",
    label: "Ribbon Twist",
    min: 0,
    max: 3,
    step: 0.01,
    value: y.twist,
    onInput: (e) => {
      ((y.twist = e), L && k(L, y.twist, y.wave));
    },
  },
  {
    id: "ribbon-wave",
    label: "Ribbon Wave",
    min: 0,
    max: 0.5,
    step: 0.01,
    value: y.wave,
    onInput: (e) => {
      ((y.wave = e), L && k(L, y.twist, y.wave));
    },
  },
  {
    id: "lanes-strength",
    label: "Lanes Strength",
    min: 0,
    max: 1,
    step: 0.01,
    value: u.strength,
    onInput: (e) => {
      ((u.strength = e),
        a != null && a.shard && H(a.shard.core.material, e, u.count));
    },
  },
  {
    id: "lanes-count",
    label: "Lanes Count",
    min: 2,
    max: 32,
    step: 1,
    value: u.count,
    onInput: (e) => {
      ((u.count = e),
        a != null && a.shard && H(a.shard.core.material, u.strength, e));
    },
  },
  {
    id: "lanes-wiggle",
    label: "Lanes Wiggle",
    min: 0,
    max: 1,
    step: 0.01,
    value: u.wiggle,
    onInput: (e) => {
      ((u.wiggle = e), a != null && a.shard && Y(a.shard.core.material, e));
    },
  },
  {
    id: "lanes-blur",
    label: "Lanes Blur",
    min: 0,
    max: 1,
    step: 0.01,
    value: u.flicker,
    onInput: (e) => {
      ((u.flicker = e), a != null && a.shard && D(a.shard.core.material, e));
    },
  },
]);
b.onPropertyChange("coreWidth", (e) => {
  ((f.coreWidth = e), g());
});
b.onPropertyChange("coreHeight", (e) => {
  ((f.coreHeight = e), g());
});
b.onPropertyChange("coreComplexity", (e) => {
  ((f.coreComplexity = e), g());
});
b.onPropertyChange("coreNodeSize", (e) => {
  ((f.coreNodeSize = e), g());
});
b.onPropertyChange("branchCount", (e) => {
  ((f.branchCount = e), g());
});
b.onPropertyChange("branchSegments", (e) => {
  ((f.branchSegments = e), g());
});
b.onPropertyChange("twigCount", (e) => {
  ((f.twigCount = e), g());
});
b.onPropertyChange("twigAngle", (e) => {
  ((f.twigAngle = e), g());
});
b.onPropertyChange("twigRotation", (e) => {
  ((f.twigRotation = e), g());
});
b.onPropertyChange("twigRecursion", (e) => {
  ((f.twigRecursion = e), g());
});
b.onPropertyChange("branchLength", (e) => {
  ((f.branchLength = e), g());
});
b.onPropertyChange("maxComplexity", (e) => {
  ((f.maxComplexity = e), g());
});
const he = document.getElementById("shard-volume"),
  ve = document.getElementById("shard-complexity");
function Se(e) {
  const n = e.core.currentVolume(),
    o = e.getNode(),
    t = o ? o.currentVolume() : 0,
    h = e.branches ? e.branches.currentVolume() : 0,
    S = e.getVolume(),
    C = e.core.scale.y,
    _ = e.getComplexity(),
    I = e.branches ? e.branches.complexity() : 0,
    i = e.branches ? e.branches.getIntersections().length : 0;
  ((he.textContent = `Core Volume: ${n.toFixed(2)}
Node Volume: ${t.toFixed(2)}
Branch Volume: ${h.toFixed(2)}
Total Volume: ${S.toFixed(2)}
Core Scale Y: ${C.toFixed(3)}`),
    (ve.textContent = `Core Complexity: ${_} | Branch Complexity: ${I} | Intersections: ${i}`));
}
document.getElementById("refresh").addEventListener("click", () => {
  location.reload();
});
function G() {
  requestAnimationFrame(G);
  const e = a.shard,
    n = e.getNode();
  n && n.updateClipping();
  let o = q;
  const t = e.config.node.level;
  if (t > 0) {
    const h = re.calculateRadius(t),
      S = se(e),
      C = q + h + S;
    o = Math.max(o, C);
  }
  (Se(e),
    e.branches && e.branches.highlightIntersections(),
    (x.targetExtent = o),
    x.update(),
    R.render(N, ge));
}
G();
