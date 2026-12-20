import "./GameStore-DXebGBR7.js";
/* empty css                       */ import {
  m as z,
  n as q,
  W,
  p as K,
  q as X,
  a8 as M,
  a9 as Y,
  aa as j,
  ab as J,
  ac as Q,
  ad as Z,
  ae as ee,
  af as te,
  ag as ne,
  ah as ae,
  ai as se,
  aj as oe,
  ak as le,
  al as re,
  am as ie,
  an as ce,
  u as ue,
  ao as de,
  ap as me,
  aq as he,
  V as pe,
  ar as L,
  as as ve,
} from "./index-CXAp3lqu.js";
import "./format-BFtammLZ.js";
const D = [
  {
    name: "showDebugOverlay",
    label: "Debug Overlay",
    values: [0, 1],
    default: 1,
  },
  {
    name: "steepness",
    label: "Steepness",
    values: [0.5, 1, 2, 4, 8, 16, 32],
    default: 1,
  },
  {
    name: "complexity",
    label: "Complexity",
    values: [0.5, 1, 2, 4, 8, 16, 32],
    default: 4,
  },
  {
    name: "octaves",
    label: "Octaves",
    values: [0.5, 1, 2, 3, 4, 6, 8, 16, 32],
    default: 1,
  },
  {
    name: "persistence",
    label: "Persistence",
    values: [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
    default: 0.5,
  },
  {
    name: "lacunarity",
    label: "Lacunarity",
    values: [1, 1.5, 2, 2.5, 3, 4],
    default: 2,
  },
  {
    name: "craterCount",
    label: "Crater Count",
    values: [0, 4, 8, 16, 32, 64],
    default: 8,
  },
  {
    name: "craterDepth",
    label: "Crater Depth",
    values: [0.5, 1, 2, 4, 8, 16, 32],
    default: 8,
  },
  {
    name: "rockCount",
    label: "Rock Count",
    values: [0, 4, 8, 16, 32, 64, 96, 128],
    default: 16,
  },
  {
    name: "elevationDisplacement",
    label: "Elevation Displacement",
    values: [0.5, 1, 2, 4, 8, 16, 32],
    default: 4,
  },
  {
    name: "blackness",
    label: "Blackness",
    values: [0, 0.1, 0.2, 0.3, 0.4, 0.5],
    default: 0,
  },
  {
    name: "lowThreshold",
    label: "Low Threshold",
    values: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
    default: 0,
  },
  {
    name: "highThreshold",
    label: "High Threshold",
    values: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
    default: 1,
  },
  {
    name: "smoothness",
    label: "Smoothness",
    values: [1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0],
    default: 0,
  },
  {
    name: "elevationDepth",
    label: "Elevation Depth",
    values: [0.5, 1, 2, 4, 8, 16, 32, 64],
    default: 4,
  },
  {
    name: "elevationHeight",
    label: "Elevation Height",
    values: [0.5, 1, 2, 4, 8, 16, 32, 64],
    default: 4,
  },
];
function w(e, n = {}) {
  const c = localStorage.getItem(e);
  if (c)
    try {
      return JSON.parse(c);
    } catch (m) {
      return (console.error(`Failed to parse saved ${e}:`, m), n);
    }
  return n;
}
function _(e, n) {
  localStorage.setItem(e, JSON.stringify(n));
}
const g = "moonProperties",
  P = "▶",
  ge = "▼";
function k() {
  const e = w(g, {});
  return (
    e.elevationScale !== void 0 &&
      e.steepness === void 0 &&
      ((e.steepness = e.elevationScale), _(g, e)),
    e.elevationGridSize !== void 0 &&
      e.complexity === void 0 &&
      ((e.complexity = e.elevationGridSize), _(g, e)),
    e.curviness !== void 0 &&
      e.smoothness === void 0 &&
      ((e.smoothness = e.curviness), delete e.curviness, _(g, e)),
    e
  );
}
function b(e) {
  return ((e.max ?? 0) - (e.min ?? 0)) / (e.steps ?? 1);
}
function S(e) {
  return Array.isArray(e.values) ? e.values : null;
}
function Ee(e, n) {
  const c = n[e.name],
    m = S(e);
  if (m) {
    if (c !== void 0) {
      const s = m.indexOf(c);
      if (s !== -1) return { value: c, step: s };
    }
    const T = e.default ?? m[0],
      t = m.indexOf(T),
      o = t >= 0 ? t : 0;
    return { value: m[o], step: o };
  }
  const y = b(e),
    h = e.min ?? 0,
    E = c !== void 0 ? c : h,
    A = Math.round((E - h) / y);
  return { value: E, step: A };
}
function Oe() {
  const e = k(),
    n = document.createElement("div");
  ((n.id = "properties-panel"), (n.className = "properties-panel"));
  const c = document.createElement("div");
  ((c.className = "panel-header"),
    (c.innerHTML = `
    <h3>Moon Properties</h3>
    <button class="toggle-btn">${P}</button>
  `));
  const m = document.createElement("div");
  ((m.className = "panel-content"),
    (m.style.display = "none"),
    D.forEach((t) => {
      const o = document.createElement("div");
      o.className = "property-control";
      const s = S(t),
        i = s ? s.length - 1 : t.steps,
        { value: d, step: p } = Ee(t, e);
      ((o.innerHTML = `
      <label for="${t.name}">${t.label}</label>
      <div class="slider-container">
        <input
          type="range"
          id="${t.name}"
          min="0"
          max="${i}"
          value="${p}"
          step="1"
          data-prop-name="${t.name}"
        />
        <span class="value-display" id="${t.name}-value">${d.toFixed(1)}</span>
      </div>
    `),
        m.appendChild(o));
    }),
    n.appendChild(c),
    n.appendChild(m),
    document.body.appendChild(n),
    n.addEventListener(
      "wheel",
      (t) => {
        t.stopPropagation();
      },
      { passive: !1 },
    ));
  const y = c.querySelector(".toggle-btn");
  let h = !0,
    E = null;
  y.addEventListener("click", () => {
    const t = h;
    ((h = !h),
      (m.style.display = h ? "none" : "block"),
      (y.textContent = h ? P : ge),
      t && !h && E && E());
  });
  const A = n.querySelectorAll('input[type="range"]'),
    T = new Map();
  return (
    A.forEach((t) => {
      t.addEventListener("input", (o) => {
        const s = o.target,
          i = s.dataset.propName ?? "",
          d = D.find((B) => B.name === i),
          p = Number.parseInt(s.value, 10),
          C = d ? S(d) : null,
          f = C
            ? C[p]
            : ((d == null ? void 0 : d.min) ?? 0) + p * (d ? b(d) : 0),
          I = document.getElementById(`${i}-value`);
        I && (I.textContent = f.toFixed(1));
        const x = w(g, {});
        ((x[i] = f), _(g, x));
        const F = T.get(i);
        F && F(f, p);
      });
    }),
    {
      onPropertyChange(t, o) {
        T.set(t, o);
      },
      getValue(t) {
        const o = n.querySelector(`#${t}`),
          s = D.find((p) => p.name === t),
          i = Number.parseInt((o == null ? void 0 : o.value) ?? "0", 10),
          d = s ? S(s) : null;
        return d
          ? d[i]
          : ((s == null ? void 0 : s.min) ?? 0) + i * (s ? b(s) : 0);
      },
      setValue(t, o) {
        const s = n.querySelector(`#${t}`),
          i = D.find((f) => f.name === t),
          d = i ? S(i) : null,
          p = d
            ? Math.max(0, d.indexOf(o))
            : Math.round(
                (o - ((i == null ? void 0 : i.min) ?? 0)) / (i ? b(i) : 1),
              );
        s && (s.value = String(p));
        const C = document.getElementById(`${t}-value`);
        C && (C.textContent = o.toFixed(1));
      },
      getSavedValues() {
        return w(g, {});
      },
      close() {
        ((h = !0), (m.style.display = "none"), (y.textContent = P));
      },
      onOpen(t) {
        E = t;
      },
    }
  );
}
function ye() {
  return k();
}
const V = document.getElementById("game"),
  N = new z();
N.background = new q(657935);
const O = new W({ canvas: V, antialias: !0 });
O.setSize(window.innerWidth, window.innerHeight);
O.setPixelRatio(Math.min(window.devicePixelRatio, 2));
O.shadowMap.enabled = !0;
O.shadowMap.type = K;
const v = new X({ canvas: V }),
  $ = v.getCamera(),
  U = document.getElementById("seed-value"),
  R = document.getElementById("seed-link");
v.handleResize(O);
N.add(v.ambientLighting);
v.controls.setRegenerateHandler(() => {
  ((a.seed = (a.seed ?? 0) + 1), r());
});
function Ce() {
  const n = new URLSearchParams(window.location.search).get("seed");
  if (n === null) return M;
  const c = Number.parseInt(n, 10);
  return Number.isFinite(c) ? c : M;
}
function fe(e) {
  if ((U && (U.textContent = `Seed: ${e} (G to generate)`), R)) {
    const n = new URL(window.location.href);
    (n.searchParams.set("seed", e), (R.href = n.toString()));
  }
}
const l = ye(),
  a = {
    radius: he,
    segments: me,
    roughness: de,
    craterCount: l.craterCount ?? ce,
    craterDepth: l.craterDepth ?? ie,
    rockCount: l.rockCount ?? re,
    showDebugOverlay: l.showDebugOverlay ?? 1,
    steepness: l.steepness ?? l.elevationScale ?? le,
    complexity: l.complexity ?? l.elevationGridSize ?? oe,
    octaves: l.octaves ?? se,
    persistence: l.persistence ?? ae,
    lacunarity: l.lacunarity ?? ne,
    blackness: l.blackness ?? te,
    lowThreshold: l.lowThreshold ?? ee,
    highThreshold: l.highThreshold ?? Z,
    smoothness: l.smoothness ?? Q,
    elevationDisplacement: l.elevationDisplacement ?? J,
    elevationDepth: l.elevationDepth ?? j,
    elevationHeight: l.elevationHeight ?? Y,
    seed: Ce() || M,
  };
let H = null;
function r() {
  ((H = new ue(a).generate()), v.addMoon(H), fe(a.seed));
}
r();
const Se = new pe(L.x, L.y, L.z);
v.controls.attach({
  camera: $,
  useOrbitControls: !0,
  orbitTarget: Se,
  cameraPosition: ve,
});
const u = Oe();
u.onPropertyChange("steepness", (e) => {
  ((a.steepness = e), r());
});
u.onPropertyChange("complexity", (e) => {
  ((a.complexity = e), r());
});
u.onPropertyChange("octaves", (e) => {
  ((a.octaves = e), r());
});
u.onPropertyChange("persistence", (e) => {
  ((a.persistence = e), r());
});
u.onPropertyChange("lacunarity", (e) => {
  ((a.lacunarity = e), r());
});
u.onPropertyChange("craterCount", (e) => {
  ((a.craterCount = e), r());
});
u.onPropertyChange("craterDepth", (e) => {
  ((a.craterDepth = e), r());
});
u.onPropertyChange("rockCount", (e) => {
  ((a.rockCount = e), r());
});
u.onPropertyChange("showDebugOverlay", (e) => {
  ((a.showDebugOverlay = e), r());
});
u.onPropertyChange("elevationDisplacement", (e) => {
  ((a.elevationDisplacement = e), r());
});
u.onPropertyChange("blackness", (e) => {
  ((a.blackness = e), r());
});
u.onPropertyChange("lowThreshold", (e) => {
  ((a.lowThreshold = e), r());
});
u.onPropertyChange("highThreshold", (e) => {
  ((a.highThreshold = e), r());
});
u.onPropertyChange("smoothness", (e) => {
  ((a.smoothness = e), r());
});
u.onPropertyChange("elevationDepth", (e) => {
  ((a.elevationDepth = e), r());
});
u.onPropertyChange("elevationHeight", (e) => {
  ((a.elevationHeight = e), r());
});
N.add(v.getObjects());
function G() {
  (requestAnimationFrame(G), v.update(), O.render(N, $));
}
G();
