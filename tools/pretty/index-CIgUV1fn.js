var gt = Object.defineProperty;
var mt = (o, e, t) =>
  e in o
    ? gt(o, e, { enumerable: !0, configurable: !0, writable: !0, value: t })
    : (o[e] = t);
var a = (o, e, t) => mt(o, typeof e != "symbol" ? e + "" : e, t);
import {
  J as at,
  V as y,
  K as ft,
  l as _t,
  B as Ct,
  Q as St,
  X as nt,
  M as R,
  Y as N,
  h as I,
  g as U,
  Z as ot,
  _ as L,
  $ as F,
  P as V,
  e as kt,
  T as A,
  R as z,
  a0 as wt,
  a as x,
  a1 as Y,
  a2 as yt,
  a3 as bt,
  a4 as Pt,
  a5 as Mt,
  a6 as It,
  a7 as vt,
} from "./index-CXAp3lqu.js";
import {
  K as Tt,
  q as D,
  F as E,
  t as G,
  v as q,
  w as At,
  s as w,
  D as M,
  G as b,
  C as Z,
  m as X,
  n as j,
  f as Rt,
  g as ht,
  d as Et,
  M as Lt,
  x as xt,
  y as Gt,
  z as Q,
  H as Bt,
  U as _,
  l as B,
  u as Ot,
  I as Ht,
} from "./GameStore-DXebGBR7.js";
import { f as Dt } from "./format-BFtammLZ.js";
class Ut extends ft {
  constructor(e = document.createElement("div")) {
    (super(),
      (this.isCSS2DObject = !0),
      (this.element = e),
      (this.element.style.position = "absolute"),
      (this.element.style.userSelect = "none"),
      this.element.setAttribute("draggable", !1),
      (this.center = new _t(0.5, 0.5)),
      this.addEventListener("removed", function () {
        this.traverse(function (t) {
          t.element instanceof Element &&
            t.element.parentNode !== null &&
            t.element.parentNode.removeChild(t.element);
        });
      }));
  }
  copy(e, t) {
    return (
      super.copy(e, t),
      (this.element = e.element.cloneNode(!0)),
      (this.center = e.center),
      this
    );
  }
}
const P = new y(),
  J = new at(),
  $ = new at(),
  tt = new y(),
  et = new y();
class _e {
  constructor(e = {}) {
    const t = this;
    let s, i, r, n;
    const c = { objects: new WeakMap() },
      u = e.element !== void 0 ? e.element : document.createElement("div");
    ((u.style.overflow = "hidden"),
      (this.domElement = u),
      (this.getSize = function () {
        return { width: s, height: i };
      }),
      (this.render = function (h, l) {
        (h.matrixWorldAutoUpdate === !0 && h.updateMatrixWorld(),
          l.parent === null &&
            l.matrixWorldAutoUpdate === !0 &&
            l.updateMatrixWorld(),
          J.copy(l.matrixWorldInverse),
          $.multiplyMatrices(l.projectionMatrix, J),
          p(h, h, l),
          C(h));
      }),
      (this.setSize = function (h, l) {
        ((s = h),
          (i = l),
          (r = s / 2),
          (n = i / 2),
          (u.style.width = h + "px"),
          (u.style.height = l + "px"));
      }));
    function p(h, l, m) {
      if (h.isCSS2DObject) {
        (P.setFromMatrixPosition(h.matrixWorld), P.applyMatrix4($));
        const g =
          h.visible === !0 &&
          P.z >= -1 &&
          P.z <= 1 &&
          h.layers.test(m.layers) === !0;
        if (((h.element.style.display = g === !0 ? "" : "none"), g === !0)) {
          h.onBeforeRender(t, l, m);
          const f = h.element;
          ((f.style.transform =
            "translate(" +
            -100 * h.center.x +
            "%," +
            -100 * h.center.y +
            "%)translate(" +
            (P.x * r + r) +
            "px," +
            (-P.y * n + n) +
            "px)"),
            f.parentNode !== u && u.appendChild(f),
            h.onAfterRender(t, l, m));
        }
        const k = { distanceToCameraSquared: S(m, h) };
        c.objects.set(h, k);
      }
      for (let g = 0, k = h.children.length; g < k; g++) p(h.children[g], l, m);
    }
    function S(h, l) {
      return (
        tt.setFromMatrixPosition(h.matrixWorld),
        et.setFromMatrixPosition(l.matrixWorld),
        tt.distanceToSquared(et)
      );
    }
    function d(h) {
      const l = [];
      return (
        h.traverse(function (m) {
          m.isCSS2DObject && l.push(m);
        }),
        l
      );
    }
    function C(h) {
      const l = d(h).sort(function (g, k) {
          if (g.renderOrder !== k.renderOrder)
            return k.renderOrder - g.renderOrder;
          const f = c.objects.get(g).distanceToCameraSquared,
            v = c.objects.get(k).distanceToCameraSquared;
          return f - v;
        }),
        m = l.length;
      for (let g = 0, k = l.length; g < k; g++)
        l[g].element.style.zIndex = m - g;
    }
  }
}
function ct(o, e) {
  const t = new Ct(),
    s = 64,
    i = [],
    r = [],
    n = e,
    c = 35 * (Math.PI / 180),
    u = 0.3,
    p = [];
  for (let d = 0; d < n; d++) {
    const C = Math.sin(d * 12.9898 + e * 78.233) * 43758.5453,
      h = Math.sin(d * 93.9898 + e * 45.233) * 43758.5453,
      l = Math.sin(d * 54.1234 + e * 23.567) * 43758.5453;
    p.push({
      angleOffset: (C - Math.floor(C) - 0.5) * 0.3,
      angleScale: 0.8 + (h - Math.floor(h)) * 0.5,
      depthScale: 0.7 + (l - Math.floor(l)) * 0.6,
    });
  }
  function S(d) {
    if (n === 0) return 1;
    const C = (Math.PI * 2) / n;
    let h = 1 / 0,
      l = 0;
    for (let f = 0; f < n; f++) {
      const v = p[f],
        pt = f * C + v.angleOffset,
        W = Math.abs(((d - pt + Math.PI) % (Math.PI * 2)) - Math.PI);
      W < h && ((h = W), (l = f));
    }
    const m = p[l],
      g = c * m.angleScale,
      k = u * m.depthScale;
    if (h < g / 2) {
      const f = h / (g / 2),
        v = f * f * f;
      return 1 - k * (1 - v);
    }
    return 1;
  }
  i.push(0, 0, 0);
  for (let d = 0; d <= s; d++) {
    const C = (d / s) * Math.PI * 2,
      h = S(C),
      l = Math.cos(C) * o * h,
      m = Math.sin(C) * o * h;
    i.push(l, 0, m);
  }
  for (let d = 0; d < s; d++) r.push(0, d + 1, d + 2);
  return (
    t.setAttribute("position", new St(i, 3)),
    t.setIndex(r),
    t.computeVertexNormals(),
    t
  );
}
function Kt(o, e) {
  const t = new nt(o * 1.15, 32),
    s = new R({ color: 2763306, side: N }),
    i = new I(t, s);
  ((i.rotation.x = -Math.PI / 2),
    (i.position.y = 0.005),
    (i.name = "Base Disc"));
  const r = ct(o, e),
    n = new R({ color: 0, side: N }),
    c = new I(r, n);
  return ((c.position.y = 0.01), (c.name = "Disc"), { baseDisc: i, disc: c });
}
function Wt(o, e, t, s) {
  (o.geometry.dispose(),
    (o.geometry = new nt(t * 1.15, 32)),
    e.geometry.dispose(),
    (e.geometry = ct(t, s)));
}
class Nt {
  constructor(e) {
    a(this, "base");
    a(this, "chunked");
    a(this, "_width");
    a(this, "_complexity");
    const { baseDisc: t, disc: s } = Kt(e.width, e.complexity);
    ((this.base = t),
      (this.chunked = s),
      (this._width = e.width),
      (this._complexity = e.complexity));
  }
  update(e, t) {
    (Wt(this.base, this.chunked, e, t),
      (this._width = e),
      (this._complexity = t));
  }
  get width() {
    return this._width;
  }
  get complexity() {
    return this._complexity;
  }
}
const T = 0.1,
  lt = 0.06,
  dt = lt * 2.5,
  Ft = 16746496,
  Vt = 16711680,
  zt = 65280,
  ut = 7012352,
  st = 9058816,
  it = 9071104,
  Yt = 32810;
function K(o) {
  const e = document.createElement("div");
  ((e.className = "gp-light-label"),
    (e.textContent = o),
    (e.style.pointerEvents = "none"));
  const t = new Ut(e);
  return ((t.visible = !1), t);
}
function qt(o) {
  const e = new U(T, 16, 16),
    t = new R({ color: 16711680 }),
    s = new I(e, t);
  s.position.set(o * 0.85, 0, 0);
  const i = K("Status");
  return (
    i.position.set(o * 0.55, 0, 0),
    s.add(i),
    { mesh: s, material: t, label: i }
  );
}
function Zt(o) {
  const e = new U(T, 16, 16),
    t = new R({ color: ut }),
    s = new I(e, t),
    i = o * 0.85,
    r = (T * 4) / i;
  s.position.set(i * Math.cos(r), 0, i * Math.sin(r));
  const n = K("Calibration"),
    c = (T * 4) / (o * 0.85);
  return (
    n.position.set(o * 0.55 * Math.cos(c), 0, o * 0.55 * Math.sin(c)),
    s.add(n),
    { mesh: s, material: t, label: n }
  );
}
function Xt(o, e) {
  const t = [],
    s = [],
    i = new U(lt, 16, 16),
    r = o * 0.85,
    n = dt / r,
    c = n * (e - 1),
    u = Math.PI - c / 2;
  for (let S = 0; S < e; S++) {
    const d = new ot({ color: 0, emissive: 0, roughness: 0.4, metalness: 0.2 }),
      C = new I(i, d),
      h = u + S * n;
    (C.position.set(r * Math.cos(h), 0, r * Math.sin(h)), t.push(C), s.push(d));
  }
  const p = K("Instance");
  return (
    p.position.set(-o * 0.55, 0, 0),
    t.length > 0 && t[0].add(p),
    { meshes: t, materials: s, label: p }
  );
}
function jt(o) {
  if (o <= 0.4) {
    const e = o / 0.4;
    return O(ut, st, e);
  } else if (o <= 0.7) {
    const e = (o - 0.4) / 0.3;
    return O(st, it, e);
  } else {
    const e = (o - 0.7) / 0.3;
    return O(it, Yt, e);
  }
}
function O(o, e, t) {
  const s = (o >> 16) & 255,
    i = (o >> 8) & 255,
    r = o & 255,
    n = (e >> 16) & 255,
    c = (e >> 8) & 255,
    u = e & 255,
    p = Math.round(s + (n - s) * t),
    S = Math.round(i + (c - i) * t),
    d = Math.round(r + (u - r) * t);
  return (p << 16) | (S << 8) | d;
}
class Qt extends I {
  constructor(t) {
    const { geometry: s, ringOuterRadius: i } = L(t.width),
      r = new ot({ color: 3815994, roughness: 0.7, metalness: 0.4 });
    super(s, r);
    a(this, "statusLight");
    a(this, "statusLightMaterial");
    a(this, "statusLabel");
    a(this, "calibrationLight");
    a(this, "calibrationLightMaterial");
    a(this, "calibrationLabel");
    a(this, "instanceLights", []);
    a(this, "instanceLightMaterials", []);
    a(this, "instanceLabel", null);
    a(this, "_width");
    ((this.position.y = 0.01),
      (this.castShadow = !0),
      (this.receiveShadow = !0),
      (this.name = "Ring"),
      (this._width = t.width));
    const { mesh: n, material: c, label: u } = qt(i);
    ((this.statusLight = n),
      (this.statusLightMaterial = c),
      (this.statusLabel = u),
      this.add(n));
    const { mesh: p, material: S, label: d } = Zt(i);
    ((this.calibrationLight = p),
      (this.calibrationLightMaterial = S),
      (this.calibrationLabel = d),
      this.add(p));
  }
  get width() {
    return this._width;
  }
  update(t) {
    const { geometry: s, ringOuterRadius: i } = L(t);
    (this.geometry.dispose(),
      (this.geometry = s),
      (this._width = t),
      this.statusLight.position.set(i * 0.85, 0, 0));
    const r = i * 0.85,
      n = (T * 4) / r;
    (this.calibrationLight.position.set(r * Math.cos(n), 0, r * Math.sin(n)),
      this.repositionInstanceLights(i));
  }
  setInstanceCount(t) {
    for (const c of this.instanceLights)
      (this.remove(c), c.geometry.dispose(), c.material.dispose());
    const { ringOuterRadius: s } = L(this._width),
      { meshes: i, materials: r, label: n } = Xt(s, t);
    ((this.instanceLights = i),
      (this.instanceLightMaterials = r),
      (this.instanceLabel = n));
    for (const c of i) this.add(c);
  }
  setActive(t) {
    const s = t ? Ft : 0;
    for (const i of this.instanceLightMaterials) i.emissive.setHex(s);
  }
  repositionInstanceLights(t) {
    const s = this.instanceLights.length;
    if (s === 0) return;
    const i = t * 0.85,
      r = dt / i,
      n = r * (s - 1),
      c = Math.PI - n / 2;
    for (let u = 0; u < s; u++) {
      const p = c + u * r;
      this.instanceLights[u].position.set(i * Math.cos(p), 0, i * Math.sin(p));
    }
  }
  setColor(t) {
    this.statusLightMaterial.color.setHex(t);
  }
  setCalibrationColor(t) {
    this.calibrationLightMaterial.color.setHex(jt(t));
  }
  showDetails() {
    ((this.statusLabel.visible = !0),
      (this.calibrationLabel.visible = !0),
      this.instanceLabel && (this.instanceLabel.visible = !0));
  }
  hideDetails() {
    ((this.statusLabel.visible = !1),
      (this.calibrationLabel.visible = !1),
      this.instanceLabel && (this.instanceLabel.visible = !1));
  }
  getPhases() {
    return [
      new F({
        name: "ring-red",
        syncTo: "core-growth",
        onStart: () => this.setColor(Vt),
      }),
      new F({
        name: "ring-green",
        last: !0,
        duration: 0,
        onStart: () => this.setColor(zt),
      }),
    ];
  }
}
class Jt {
  constructor(e) {
    a(this, "phases");
    a(this, "currentPhaseIndex");
    a(this, "isComplete");
    a(this, "onComplete");
    ((this.phases = e),
      (this.currentPhaseIndex = 0),
      (this.isComplete = !1),
      (this.onComplete = null));
  }
  update(e) {
    var s;
    if (this.isComplete) return;
    let t = e;
    for (; t > 0 && this.currentPhaseIndex < this.phases.length;) {
      const r = this.phases[this.currentPhaseIndex].addTime(t);
      r > 0 ? (this.currentPhaseIndex++, (t = r)) : (t = 0);
    }
    this.currentPhaseIndex >= this.phases.length &&
      !this.isComplete &&
      ((this.isComplete = !0), (s = this.onComplete) == null || s.call(this));
  }
  setOnComplete(e) {
    this.onComplete = e;
  }
  getCurrentPhase() {
    return this.currentPhaseIndex >= this.phases.length
      ? null
      : this.phases[this.currentPhaseIndex];
  }
  reset() {
    ((this.currentPhaseIndex = 0),
      (this.isComplete = !1),
      this.phases.forEach((e) => e.reset()));
  }
}
class $t {
  constructor() {
    a(this, "fillTime");
    a(this, "accumulated");
    a(this, "isHolding");
    ((this.fillTime = Tt), (this.accumulated = 0), (this.isHolding = !1));
  }
  update(e) {
    this.isHolding && (this.accumulated += e);
  }
  getProgress() {
    return Math.min(this.accumulated / this.fillTime, 1);
  }
  timeAfterCeiling() {
    return Math.max(0, this.accumulated - this.fillTime);
  }
  hasExceededThreshold(e = D) {
    return this.timeAfterCeiling() >= e;
  }
  isInFullBoostWindow(e = E) {
    return this.accumulated < this.fillTime ? !1 : this.timeAfterCeiling() < e;
  }
  isInShakeZone(e = E, t = D) {
    const s = this.timeAfterCeiling(),
      i = e + (t - e) / 2;
    return s >= i && s < t;
  }
  startHolding() {
    ((this.accumulated = 0), (this.isHolding = !0));
  }
  stopHolding() {
    ((this.isHolding = !1), (this.accumulated = 0));
  }
  reset() {
    ((this.accumulated = 0), (this.isHolding = !1));
  }
}
const te = 0.2,
  ee = 5,
  se = 0.5,
  ie = 0.1,
  rt = 4,
  re = 0.4,
  ae = 0.1,
  ne = 150,
  oe = 150;
class he {
  constructor() {
    a(this, "_count", 0);
    a(this, "_shakeRemaining", 0);
    a(this, "_lastRollPct", 0);
    a(this, "_active", !1);
    a(this, "_revealProgress", 0);
    a(this, "_hasBroken", !1);
  }
  get count() {
    return this._count;
  }
  get isShaking() {
    return this._shakeRemaining > 0;
  }
  get hasBroken() {
    return this._hasBroken;
  }
  get revealProgress() {
    return this._revealProgress;
  }
  start() {
    ((this._active = !0), (this._lastRollPct = 0));
  }
  reset() {
    ((this._active = !1),
      (this._count = 0),
      (this._shakeRemaining = 0),
      (this._lastRollPct = 0),
      (this._revealProgress = 0),
      (this._hasBroken = !1));
  }
  stop() {
    this._active = !1;
  }
  update(e, t = 0) {
    if (
      !this._active ||
      (this._shakeRemaining > 0 &&
        (this._shakeRemaining = Math.max(0, this._shakeRemaining - e)),
      t >= 1)
    )
      return !1;
    this._revealProgress += (e / 1e3) * te;
    const s = Math.floor((this._revealProgress * 100) / ee);
    if (s <= this._lastRollPct) return !1;
    this._lastRollPct = s;
    const i = Math.min(se + this._count * ie, 0.95);
    if (Math.random() < i) {
      if (
        (this._count++,
        (this._shakeRemaining = ne + (this._count - 1) * oe),
        this._count >= rt)
      ) {
        const n = this._count - rt,
          c = Math.min(re + n * ae, 0.95);
        Math.random() < c && (this._hasBroken = !0);
      }
      return !0;
    }
    return !1;
  }
}
class ce {
  constructor(e) {
    a(this, "kickBarTimer");
    a(this, "impurityEngine", new he());
    a(this, "boostIsActive", !1);
    a(this, "boostSpeedMultiplier", 1);
    ((this.gp = e), (this.kickBarTimer = new $t()));
  }
  get isHolding() {
    return this.kickBarTimer.isHolding;
  }
  get fillTime() {
    return this.kickBarTimer.fillTime;
  }
  get accumulated() {
    return this.kickBarTimer.accumulated;
  }
  set accumulated(e) {
    this.kickBarTimer.accumulated = e;
  }
  getProgress() {
    return this.kickBarTimer.getProgress();
  }
  hasExceededThreshold() {
    return this.kickBarTimer.hasExceededThreshold();
  }
  isInFullBoostWindow() {
    return this.kickBarTimer.isInFullBoostWindow();
  }
  isInShakeZone() {
    return this.kickBarTimer.isInShakeZone();
  }
  getShakeProgress() {
    const e = this.kickBarTimer.timeAfterCeiling(),
      t = D - E;
    return Math.min(Math.max(e - E, 0) / t, 1);
  }
  getSpeedMultiplier() {
    return this.boostIsActive ? this.boostSpeedMultiplier : 1;
  }
  reset() {
    (this.kickBarTimer.reset(),
      (this.boostIsActive = !1),
      (this.boostSpeedMultiplier = 1),
      this.impurityEngine.reset());
  }
  startBoost() {
    if (this.gp.complete) return;
    const t = ((this.gp.config.growthRate ?? G) - G) / (xt - G);
    ((this.boostSpeedMultiplier = q + t * (At - q)),
      (this.boostIsActive = !0),
      this.impurityEngine.start());
  }
  stopBoost() {
    if (!this.boostIsActive) return;
    const e = this.gp.complete,
      t = this.impurityEngine.revealProgress,
      s = this.impurityEngine.hasBroken;
    if (
      ((this.boostIsActive = !1),
      (this.boostSpeedMultiplier = 1),
      this.impurityEngine.stop(),
      t > 0 && !s)
    ) {
      w.addBoostCalibration(t);
      const i = w.getCurrentCalibration();
      (this.gp.shard && (this.gp.shard.calibrationPct = i),
        this.updateCalibrationLight(i),
        i >= 1 && this.emitFullyCalibrated());
    }
    e && t > 0 && !s && this.kickShard(M);
  }
  kickShard(e = M, t = !0) {
    var r;
    if (
      !this.gp.complete ||
      !this.gp.shard ||
      !this.gp.parent ||
      typeof this.gp.parent.addShard != "function"
    )
      return;
    ((r = this.gp.shard.sparkle) != null &&
      r.visible &&
      !b.globalUpgrades.autoKickActive() &&
      ((this.gp.shard.didSparkle = !0),
      V.captureSparkle(this.gp.shard),
      b.currency.add(Z.Sparkle, 1)),
      b.globalUpgrades.autoKickActive()
        ? X.increment(j.AutoKicks)
        : X.increment(j.ManualKicks),
      this.gp.shard.setFlightPower(e));
    const s = new y();
    (this.gp.getWorldPosition(s),
      this.gp.remove(this.gp.shard),
      this.gp.shard.position.copy(this.gp.parent.worldToLocal(s)),
      (this.gp.shard.kickedAt = Date.now()));
    const i = this.gp.shard;
    (this.gp.parent.addShard(i),
      this.recordShardRate(i),
      this.emitSurfaceValuePopup(i, s),
      (this.gp.shard = null),
      (this.gp.timer.isComplete = !0),
      kt.doCount(),
      t && setTimeout(() => this.gp.startNewGrowthCycle(), Rt));
  }
  breakShard() {
    (this.kickBarTimer.reset(),
      (this.gp.isComplete = !0),
      this.gp.shard &&
        (this.gp.shard.setComplete(),
        (this.gp.shard.calibrationPct = w.getCurrentCalibration())),
      this.kickShard());
  }
  update(e) {
    var t, s;
    if (
      this.isHolding &&
      (this.kickBarTimer.update(e),
      this.gp.complete && this.hasExceededThreshold())
    )
      return (this.breakShard(), !1);
    if (this.boostIsActive && this.gp.complete) {
      const i = w.getCurrentCalibration();
      if (i >= 1)
        return (
          (this.boostIsActive = !1),
          this.gp.shard && (this.gp.shard.calibrationPct = i),
          this.kickShard(M),
          !1
        );
      const r = this.impurityEngine.update(e, i);
      if (this.impurityEngine.revealProgress >= 1 - i) {
        const n = this.impurityEngine.revealProgress;
        ((this.boostIsActive = !1), w.addBoostCalibration(n));
        const c = w.getCurrentCalibration();
        return (
          this.gp.shard && (this.gp.shard.calibrationPct = c),
          this.updateCalibrationLight(c),
          c >= 1 && this.emitFullyCalibrated(),
          this.kickShard(M),
          !1
        );
      }
      if (
        r &&
        (A.emit({
          variant: "fade",
          type: "action",
          duration: 1e3,
          target: this.impurityPopupTarget(),
          direction: "right",
          offset: 20,
          text: "Impurity!",
        }),
        this.gp.shard && this.gp.shard.impurityCount++,
        this.impurityEngine.hasBroken)
      )
        return (
          (this.boostIsActive = !1),
          A.emit({
            variant: "fade",
            type: "currency-negative",
            duration: 1500,
            target: this.impurityPopupTarget(),
            direction: "right",
            offset: 20,
            text: "Contaminated!",
          }),
          this.gp.shard &&
            (this.gp.shard.setContaminated(),
            this.gp.parent.addContamination(this.gp.shard.getValue())),
          (this.gp.isComplete = !0),
          (t = this.gp.shard) == null || t.setComplete(),
          (s = this.gp.shard) == null || s.setFinalState(),
          this.kickShard(),
          !1
        );
    }
    return !0;
  }
  startKick(e = !0) {
    var t, s, i;
    if (
      e &&
      ((s = (t = this.gp.environment) == null ? void 0 : t.controls.camera) ==
        null || s.stopFollowing(),
      !this.isCameraOnShard())
    ) {
      const r = (i = this.gp.environment) == null ? void 0 : i.controls.camera;
      if (r && this.gp.shard) {
        const n = new y();
        (this.gp.shard.getWorldPosition(n), r.centerOnKeepingAngle(n));
      }
    }
    this.kickBarTimer.startHolding();
  }
  isCameraOnShard() {
    var s, i;
    const e =
      (i =
        (s = this.gp.environment) == null
          ? void 0
          : s.controls.orbitControls) == null
        ? void 0
        : i.target;
    if (!e || !this.gp.shard) return !1;
    const t = new y();
    return (this.gp.shard.getWorldPosition(t), e.distanceTo(t) < 1);
  }
  updateCalibrationLight(e) {
    ht()
      .getGrowthPlatforms()
      .forEach((s) => {
        s.ring.setCalibrationColor(
          w.getCalibrationForInstance(s.instanceIndex),
        );
      });
  }
  emitFullyCalibrated() {
    A.emit({
      variant: "fade",
      type: "action",
      duration: 1500,
      target: this.impurityPopupTarget(),
      direction: "right",
      offset: 20,
      text: "Fully Calibrated!",
    });
  }
  recordShardRate(e) {
    if (e.contaminated) return;
    const t = e.getValue();
    t <= 0 || (z.gpShards(this.gp.instanceIndex).record(t), z.save());
  }
  emitSurfaceValuePopup(e, t) {
    if (e.contaminated) return;
    const s = e.getValue();
    if (s <= 0) return;
    const i = wt(t);
    i &&
      A.emit({
        variant: "fade",
        type: "currency-pending",
        duration: 1200,
        target: i,
        direction: "above",
        offset: 12,
        text: Dt(Z.Shard, s),
      });
  }
  impurityPopupTarget() {
    return (
      V.boostBarPillTop ?? {
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
      }
    );
  }
  handleKick() {
    if (!this.kickBarTimer.isHolding) return;
    const e = this.kickBarTimer.getProgress();
    if ((this.kickBarTimer.stopHolding(), !this.gp.complete)) return;
    this.gp.shard && (this.gp.shard.calibrationPct = w.getCurrentCalibration());
    const t = w.getCurrentCalibration(),
      s = Q + t * (Bt - Q),
      i = Math.min(e / s, 1),
      r = i * i;
    this.kickShard(r);
  }
  getGrowthDurationMs() {
    var e;
    return (
      ((e = this.gp.shard) == null ? void 0 : e.growthDurationMs) ??
      1 / (Et * (this.gp.config.growthRate ?? 1))
    );
  }
  queueMissedKicks(e) {
    const t = Math.min(e, Gt);
    for (let s = 0; s < t; s++)
      setTimeout(() => {
        var r, n;
        this.gp.complete ||
          ((this.gp.isComplete = !0),
          (r = this.gp.shard) == null || r.setComplete(),
          (n = this.gp.shard) == null || n.setFinalState());
        const i = 0.2 + (Math.random() + Math.random()) / 4;
        (this.startKick(!1),
          (this.accumulated = this.fillTime * i),
          this.gp.shard && (this.gp.shard.fromQueue = !0),
          this.kickShard(M / 2));
      }, s * Lt);
  }
}
class le {
  static schedule(e) {
    const t = new Set();
    e.forEach((i) => {
      if (i.syncTo) {
        const r = e.find((n) => n.name === i.syncTo);
        r && (r.children.push(i), t.add(i));
      }
    });
    const s = e.filter((i) => !t.has(i));
    return (
      s.forEach((i) => {
        if (i.last) {
          const r = Math.max(
            ...s.filter((n) => !n.last && n.stage).map((n) => n.stage),
          );
          i.stage = r + 1;
        }
      }),
      s.sort((i, r) =>
        i.stage === void 0 && r.stage === void 0
          ? 0
          : i.stage === void 0
            ? 1
            : r.stage === void 0
              ? -1
              : i.stage - r.stage,
      ),
      s
    );
  }
}
const H = new Set([
  _.GrowthPlatform.ShardWidth,
  _.GrowthPlatform.ShardHeight,
  _.GrowthPlatform.ShardGrowthRate,
]);
class de {
  constructor(e) {
    a(this, "_sliderActive", !1);
    a(this, "_initialized", !1);
    ((this.gp = e),
      b.onUpgradePreview((t, s, i) => {
        (i !== void 0 && i !== this.gp.instanceIndex) ||
          (H.has(t) &&
            (this._sliderActive ||
              ((this._sliderActive = !0), this.ejectForUpgrade()),
            this.applyUpgrade(t, s),
            this.showUpgradePreview()));
      }),
      b.onUpgradeChange((t, s, i) => {
        (i !== void 0 && i !== -1 && i !== this.gp.instanceIndex) ||
          (this.applyUpgrade(t, s),
          H.has(t) &&
            (this._sliderActive
              ? ((this._sliderActive = !1), this.beginUpgradeGrowth())
              : (this.ejectForUpgrade(), this.gp.startNewGrowthCycle())));
      }));
  }
  ejectForUpgrade() {
    this.gp.complete
      ? this.gp.kick.kickShard(M, !1)
      : (this.gp.remove(this.gp.shard),
        (this.gp.shard = null),
        this.gp.timer && (this.gp.timer.isComplete = !0));
  }
  showUpgradePreview() {
    (this.gp.shard && (this.gp.remove(this.gp.shard), (this.gp.shard = null)),
      this.gp.createShard(),
      this.gp.shard.setComplete(),
      this.gp.shard.setFinalState());
  }
  beginUpgradeGrowth() {
    ((this.gp.shard.isComplete = !1),
      this.gp.shard.resetMaterial(),
      this.gp.startGrowth());
  }
  applyUpgrade(e, t) {
    if (e === _.GrowthPlatform.ShardWidth) {
      const s = B.find((i) => i.name === "coreWidth");
      this.gp.setCoreWidth(x(s.min, s.max, s.steps, t));
    } else if (e === _.GrowthPlatform.ShardHeight) {
      const s = B.find((i) => i.name === "coreHeight");
      this.gp.config.coreHeight = x(s.min, s.max, s.steps, t);
    } else if (e === _.GrowthPlatform.ShardGrowthRate) {
      const s = B.find((i) => i.name === "growthRate");
      this.gp.config.growthRate = x(s.min, s.max, s.steps, t);
    } else
      e === _.GrowthPlatform.ShardDensity &&
        this.gp.shard &&
        this.gp.shard.materials.setOpacity(Ot(e, t));
    this.gp.shard &&
      (e === _.GrowthPlatform.ShardWidth ||
        e === _.GrowthPlatform.ShardHeight ||
        e === _.GrowthPlatform.ShardDensity) &&
      this.gp.shard.refreshCalibration();
  }
  applyInitialUpgrades() {
    var i, r;
    if (this._initialized) return;
    this._initialized = !0;
    const e =
      (r = (i = this.gp.parent) == null ? void 0 : i.objects) == null
        ? void 0
        : r.ships.get(0);
    let t = !1;
    const s = b.getGrowthPlatformUpgrades(this.gp.instanceIndex);
    if (s) {
      const n = [
        [_.GrowthPlatform.ShardWidth, s.shardWidth],
        [_.GrowthPlatform.ShardHeight, s.shardHeight],
        [_.GrowthPlatform.ShardGrowthRate, s.shardGrowthRate],
        [_.GrowthPlatform.ShardDensity, s.shardDensity],
      ];
      for (const [c, u] of n)
        u.active > 0 &&
          (this.applyUpgrade(c, u.active),
          e == null || e.applyUpgrade(c, u.active),
          H.has(c) && (t = !0));
    }
    t && (this.ejectForUpgrade(), this.gp.startNewGrowthCycle());
  }
}
class ue {
  constructor(e) {
    a(this, "gp");
    a(this, "body");
    a(this, "world");
    ((this.gp = e), (this.body = null), (this.world = null));
  }
  createBody(e) {
    !e ||
      this.body ||
      ((this.world = e),
      (this.body = new Y({ mass: 0, type: Y.STATIC })),
      (this.body.collisionFilterGroup = yt),
      (this.body.collisionFilterMask = bt),
      this._addShape(this.gp.width),
      this._syncPosition(),
      e.addBody(this.body));
  }
  updateBody(e) {
    if (this.body) {
      for (; this.body.shapes.length > 0;)
        this.body.removeShape(this.body.shapes[0]);
      (this._addShape(e),
        this._syncPosition(),
        this.body.updateBoundingRadius(),
        this.body.updateAABB());
    }
  }
  _addShape(e) {
    const { outerRadius: t, height: s } = Mt(e),
      i = new Pt(t, t, s, 16);
    this.body.addShape(i);
  }
  _syncPosition() {
    const e = new y();
    (this.gp.getWorldPosition(e), this.body.position.set(e.x, e.y, e.z));
  }
}
class Ce extends It {
  constructor(t = {}, s = null) {
    var r, n;
    super();
    a(this, "_instanceIndex", 0);
    a(this, "_width");
    a(this, "_complexity");
    a(this, "phases", []);
    a(this, "config");
    a(this, "environment");
    a(this, "disc");
    a(this, "ring");
    a(this, "shard", null);
    a(this, "timer", null);
    a(this, "isComplete", !1);
    a(this, "kick");
    a(this, "upgradeWatcher");
    a(this, "physics");
    a(this, "autoKickReadyAt", null);
    ((this._width = t.coreWidth ?? 1),
      (this._complexity = t.coreComplexity ?? 0),
      (this.environment = s),
      (this.config = t),
      (this.disc = new Nt({
        width: this._width,
        complexity: this._complexity,
      })),
      (this.ring = new Qt({ width: this._width })),
      this.add(this.disc.base),
      this.add(this.disc.chunked),
      this.add(this.ring),
      this.ring.setInstanceCount(1),
      (this.kick = new ce(this)),
      (this.upgradeWatcher = new de(this)),
      (this.physics = new ue(this)));
    const i =
      ((n = (r = ht().getMoon()) == null ? void 0 : r.physics) == null
        ? void 0
        : n.getWorld()) ?? null;
    this.physics.createBody(i);
  }
  get width() {
    return this._width;
  }
  get complexity() {
    return this._complexity;
  }
  get complete() {
    return this.isComplete;
  }
  get instanceIndex() {
    return this._instanceIndex;
  }
  set instanceIndex(t) {
    ((this._instanceIndex = t), this.ring.setInstanceCount(t + 1));
  }
  setActive(t) {
    this.ring.setActive(t);
  }
  createShard() {
    (this.timer && (this.timer.isComplete = !0),
      (this.shard = new vt({
        ...this.config,
        coreWidth: this._width,
        coreComplexity: this._complexity,
      })),
      this.add(this.shard),
      this.shard.resetMaterial());
  }
  startGrowth() {
    ((this.phases = le.schedule([
      ...this.shard.getPhases(),
      ...this.ring.getPhases(),
    ])),
      (this.timer = new Jt(this.phases)),
      (this.isComplete = !1),
      this.kick.reset(),
      this.timer.setOnComplete(() => {
        var t;
        ((this.isComplete = !0),
          this.shard.setComplete(),
          this.shard.setFinalState(),
          this.shard.calibrationPct >= 1 &&
            !this.kick.boostIsActive &&
            ((t = this.shard.sparkle) == null || t.doSparkle()));
      }));
  }
  startNewGrowthCycle() {
    (this.createShard(), this.startGrowth());
  }
  update(t) {
    (this.isComplete &&
    !this.kick.isHolding &&
    !document.hidden &&
    b.globalUpgrades.autoKickActive()
      ? (this.autoKickReadyAt === null &&
          (this.autoKickReadyAt = performance.now() + Math.random() * Ht),
        performance.now() >= this.autoKickReadyAt &&
          ((this.autoKickReadyAt = null),
          this.kick.startKick(!1),
          (this.kick.accumulated = this.kick.fillTime),
          this.kick.handleKick()))
      : (this.autoKickReadyAt = null),
      this.kick.update(t) &&
        (this.timer.update(t * this.kick.getSpeedMultiplier()),
        this.shard &&
          this.shard.node &&
          this.shard.node.visible &&
          this.shard.node.updateClipping()));
  }
  setCoreWidth(t) {
    ((this._width = t),
      this.ring.update(t),
      this.disc.update(t, this._complexity),
      this.physics.updateBody(t));
  }
  setCameraTo() {
    var t, s;
    (s = (t = this.environment) == null ? void 0 : t.controls.camera) == null ||
      s.moveCameraTo(this, 1);
  }
  getShakeProgress() {
    return this.kick.getShakeProgress();
  }
  getGrowthProgress() {
    var t;
    return ((t = this.shard) == null ? void 0 : t.getGrowthProgress()) ?? 0;
  }
  getSparkleProgress() {
    var s;
    const t = (s = this.timer) == null ? void 0 : s.getCurrentPhase();
    return !t || t.name !== "sparkle" || !t.duration
      ? 0
      : Math.min(t.accumulated / t.duration, 1);
  }
  getDraggableObjects() {
    const t = [this.disc.base, this.disc.chunked];
    return (this.shard && t.push(this.shard.core), t);
  }
}
export { _e as C, Ce as G, jt as c };
