var Ve = Object.defineProperty;
var qe = (n, t, a) =>
  t in n
    ? Ve(n, t, { enumerable: !0, configurable: !0, writable: !0, value: a })
    : (n[t] = a);
var K = (n, t, a) => qe(n, typeof t != "symbol" ? t + "" : t, a);
import {
  s as U,
  P as xe,
  a as te,
  G as m,
  j as e,
  B as I,
  T as k,
  r,
  g as M,
  U as P,
  e as ve,
  b as $e,
  C as x,
  c as Ce,
  d as Ye,
  f as Je,
  u as ae,
  h as ye,
  A as Pe,
  E as C,
  i as F,
  S as X,
  k as q,
  l as he,
  m as Z,
  n as O,
  o as Ne,
  R as Qe,
  p as Xe,
} from "./GameStore-DXebGBR7.js";
import { a as Ze, T as se, C as Y, c as et } from "./ConfirmButton-CYFrVueo.js";
import {
  P as z,
  o as be,
  O as Se,
  s as je,
  C as tt,
  a as ue,
  E as re,
  S as st,
  b as nt,
  c as at,
  R as me,
  d as rt,
  e as ie,
  f as it,
  g as Ae,
  M as Ee,
  h as Re,
  i as ot,
  B as ct,
  L as lt,
  j as dt,
  r as ht,
  U as oe,
  k as pe,
  T as ut,
  V as ce,
  l as mt,
  m as pt,
  n as gt,
  W as ft,
  p as xt,
  q as vt,
  t as Be,
  u as bt,
  v as Ie,
  w as Te,
  x as St,
  y as jt,
  z as _t,
  A as kt,
} from "./index-CXAp3lqu.js";
import { c as wt, C as Ct, G as yt } from "./index-CIgUV1fn.js";
import {
  D as de,
  T as Pt,
  L as Nt,
  S as At,
  g as Et,
  a as J,
} from "./DraggableModal-DMO-Ery4.js";
import { f as W, s as le } from "./format-BFtammLZ.js";
import { i as Rt } from "./isLocalhost-b5QvtU5R.js";
class Bt {
  constructor(t, a = null, s = null) {
    K(this, "gp");
    K(this, "collectorShip");
    K(this, "moon");
    K(this, "listeners");
    K(this, "state");
    ((this.gp = t),
      (this.collectorShip = a),
      (this.moon = s),
      (this.listeners = new Set()),
      (this.state = this.computeState()));
  }
  update() {
    const t = this.computeState();
    this.stateChanged(t) && ((this.state = t), this.notify());
  }
  computeState() {
    var t, a, s, i, o, f;
    return {
      isComplete: this.gp.complete,
      elapsed: this.getElapsedTime(),
      total: this.getTotalDuration(),
      progress: this.getProgress(),
      currentPhaseIndex:
        ((t = this.gp.timer) == null ? void 0 : t.currentPhaseIndex) ?? 0,
      currentPhase: this.getCurrentPhaseName(),
      isSparkleActive: this.isSparkleActive(),
      kickBarProgress: this.getKickBarProgress(),
      isHolding: this.isHolding(),
      isInFullBoostWindow:
        ((a = this.gp.kick) == null ? void 0 : a.isInFullBoostWindow()) ?? !1,
      isInShakeZone:
        ((s = this.gp.kick) == null ? void 0 : s.isInShakeZone()) ?? !1,
      calibrationPreviewPct: this.getCalibrationPreviewPct(),
      isBoostActive: this.isBoostActive(),
      hasShardOnMoon: this.hasShardOnMoon(),
      isCollectorBusy: this.isCollectorBusy(),
      canCollect: this.canCollect(),
      isImpurityShaking:
        ((i = this.gp.kick) == null ? void 0 : i.impurityEngine.isShaking) ??
        !1,
      impurityCount:
        ((o = this.gp.kick) == null ? void 0 : o.impurityEngine.count) ?? 0,
      impurityRevealProgress:
        ((f = this.gp.kick) == null
          ? void 0
          : f.impurityEngine.revealProgress) ?? 0,
    };
  }
  getCurrentPhaseName() {
    var s;
    if (!this.gp.timer) return "initializing";
    const { phases: t, currentPhaseIndex: a } = this.gp.timer;
    return a >= t.length
      ? "complete"
      : (((s = t[a]) == null ? void 0 : s.name) ?? "unknown");
  }
  getElapsedTime() {
    var i, o;
    if (!this.gp.timer) return 0;
    const { phases: t, currentPhaseIndex: a } = this.gp.timer;
    let s = 0;
    for (let f = 0; f < a && f < t.length; f++)
      s += ((i = t[f]) == null ? void 0 : i.duration) ?? 0;
    return (
      a < t.length && (s += ((o = t[a]) == null ? void 0 : o.accumulated) ?? 0),
      s
    );
  }
  getTotalDuration() {
    var t;
    return (
      ((t = this.gp.timer) == null
        ? void 0
        : t.phases.reduce((a, s) => a + (s.duration ?? 0), 0)) ?? 0
    );
  }
  getProgress() {
    const t = this.getTotalDuration();
    return t > 0 ? this.getElapsedTime() / t : 0;
  }
  isSparkleActive() {
    var t, a;
    return (
      ((a = (t = this.gp.shard) == null ? void 0 : t.sparkle) == null
        ? void 0
        : a.visible) || !1
    );
  }
  getKickBarProgress() {
    var t;
    return ((t = this.gp.kick) == null ? void 0 : t.getProgress()) ?? 0;
  }
  isHolding() {
    var t;
    return ((t = this.gp.kick) == null ? void 0 : t.isHolding) || !1;
  }
  getCalibrationPreviewPct() {
    const t = U.getCurrentCalibration(),
      a = xe - te,
      s = te + t * a,
      i = U.getCalibrationDelta() * a,
      o = this.gp.getShakeProgress();
    return o <= 0 ? 0 : s + Math.min(o * 2, 1) * i;
  }
  isBoostActive() {
    var t;
    return ((t = this.gp.kick) == null ? void 0 : t.boostIsActive) || !1;
  }
  setGp(t) {
    ((this.gp = t), (this.state = this.computeState()), this.notify());
  }
  subscribe(t) {
    return (this.listeners.add(t), () => this.listeners.delete(t));
  }
  notify() {
    this.listeners.forEach((t) => t(this.state));
  }
  isCollectorBusy() {
    return this.collectorShip ? this.collectorShip.isBusy() : !1;
  }
  hasShardOnMoon() {
    return this.moon ? this.moon.objects.shards.length > 0 : !1;
  }
  canCollect() {
    return this.hasShardOnMoon() && !this.isCollectorBusy();
  }
  stateChanged(t) {
    return JSON.stringify(t) !== JSON.stringify(this.state);
  }
}
const It = "gold",
  Tt = "rgb(40, 40, 40)",
  Gt = "var(--blue)";
function Ge({
  onMouseDown: n,
  onMouseUp: t,
  onMouseLeave: a,
  isSparkleActive: s,
  isHolding: i,
}) {
  if (m.globalUpgrades.autoKickActive())
    return e.jsxs(I, {
      size: "xl",
      onClick: () => m.disableAutoKick(),
      children: ["AUTO-KICK", e.jsx("br", {}), "ENABLED"],
    });
  const f = i ? Gt : Tt,
    l = i ? "" : "kick-button--waiting";
  return e.jsx(I, {
    size: "xl",
    variant: "thick",
    className: `action-panel__action-button${l ? ` ${l}` : ""}`,
    active: i,
    onMouseDown: n,
    onMouseUp: t,
    onMouseLeave: a,
    onTouchStart: n,
    onTouchEnd: t,
    style: {
      position: "relative",
      background: f,
      borderColor: "var(--white-20)",
      boxShadow: s ? `0 0 20px ${It}` : "none",
      userSelect: "none",
      WebkitTapHighlightColor: "transparent",
      WebkitTouchCallout: "none",
    },
    children: e.jsxs("span", {
      style: {
        position: "relative",
        zIndex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      },
      children: ["KICK", e.jsx(k, { variant: "hint", children: "[K]" })],
    }),
  });
}
const Mt = "rgb(40, 40, 40)",
  Lt = "var(--blue)";
function Ut({
  onMouseDown: n,
  onMouseUp: t,
  onMouseLeave: a,
  isBoostActive: s,
}) {
  return e.jsx(I, {
    size: "xl",
    variant: "thick",
    active: s,
    onMouseDown: n,
    onMouseUp: t,
    onMouseLeave: a,
    onTouchStart: n,
    onTouchEnd: t,
    className: "action-panel__action-button",
    style: {
      position: "relative",
      background: s ? Lt : Mt,
      borderColor: "var(--white-20)",
      userSelect: "none",
      WebkitTapHighlightColor: "transparent",
      WebkitTouchCallout: "none",
    },
    children: e.jsxs("span", {
      style: {
        position: "relative",
        zIndex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      },
      children: ["BOOST", e.jsx(k, { variant: "hint", children: "[B]" })],
    }),
  });
}
const Me = 40;
function Dt({ stateManager: n }) {
  const [t, a] = r.useState([]),
    s = r.useRef(0),
    i = r.useRef(null),
    o = r.useRef(0),
    f = r.useRef(!1),
    l = r.useRef(null),
    p = r.useRef(null),
    j = r.useRef(null),
    b = r.useRef(null),
    _ = r.useRef(null),
    h = r.useRef(null),
    v = r.useRef(null),
    w = r.useRef(null),
    c = r.useRef(50);
  return (
    r.useEffect(() => {
      const u = () => {
        var ke, we;
        const g = U.getCurrentCalibration(),
          y = te + g * (xe - te),
          T = n.gp.isComplete,
          L = n.gp.getGrowthProgress(),
          D = n.gp.kick.boostIsActive,
          B = n.gp.kick.impurityEngine.revealProgress,
          G = D && B > 0 ? B * (xe - te) : 0,
          A = Math.min(y + G, 100);
        ((c.current = A),
          j.current && (j.current.style.height = `${A}%`),
          b.current && (b.current.style.height = `${(100 / A) * 100}%`),
          l.current && z.captureBoostBarPillTop(l.current, A));
        const S = T && n.gp.kick.isHolding && !D ? n.gp.kick.getProgress() : 0,
          E = T ? 0 : Math.max(0, y * (1 - L));
        (h.current &&
          ((h.current.style.display = E > 0 ? "" : "none"),
          (h.current.style.height = `${(E / A) * 100}%`)),
          v.current &&
            ((v.current.style.display = S > 0 ? "" : "none"),
            (v.current.style.height = `${S * 100}%`)),
          w.current &&
            S > 0 &&
            (w.current.style.height = `${(100 / A) * (1 / S) * 100}%`));
        const R =
          ((we = (ke = n.gp.shard) == null ? void 0 : ke.sparkle) == null
            ? void 0
            : we.visible) ?? !1;
        (_.current &&
          ((_.current.style.display = R ? "" : "none"),
          (_.current.style.height = "100%")),
          p.current &&
            p.current.style.setProperty("--glow-strength", R ? 1 : 0));
        const N = n.gp.kick.impurityEngine.isShaking ?? !1,
          H = n.gp.kick.impurityEngine.count ?? 0;
        if (
          (T && !D
            ? s.current !== 0 && (a([]), (s.current = 0))
            : H > s.current && (a((ne) => [...ne, A]), (s.current = H)),
          !f.current && N && (o.current = 0),
          (f.current = N),
          l.current)
        )
          if (N) {
            o.current += 16;
            const ne = Math.min(H * 1.5, 10),
              We = Math.sin((o.current * Me * Math.PI) / 1e3) * ne,
              ze = Math.cos((o.current * Me * 0.7 * Math.PI) / 1e3) * ne * 0.4;
            l.current.style.transform = `translate(${We.toFixed(2)}px, ${ze.toFixed(2)}px)`;
          } else ((o.current = 0), (l.current.style.transform = "none"));
        i.current = requestAnimationFrame(u);
      };
      return (
        (i.current = requestAnimationFrame(u)),
        () => cancelAnimationFrame(i.current)
      );
    }, [n]),
    e.jsxs("div", {
      className: "boost-bar__wrapper",
      children: [
        e.jsx("div", {
          ref: p,
          className: "boost-bar__glow",
          style: { "--glow-strength": 0 },
        }),
        e.jsxs("div", {
          ref: l,
          className: "boost-bar",
          children: [
            e.jsx("div", {
              ref: _,
              className: "boost-bar__sparkle",
              style: { display: "none", height: "100%" },
            }),
            e.jsxs("div", {
              ref: j,
              className: "boost-bar__gradient-pill",
              style: { height: "50%" },
              children: [
                e.jsx("div", {
                  ref: b,
                  className: "boost-bar__gradient",
                  style: { height: "200%" },
                }),
                t.map((u, g) => {
                  const y = -4 + ((g * 7) % 20),
                    T = (g * 13) % 20,
                    L = (g * 11) % 20;
                  return e.jsx(
                    "div",
                    {
                      className: "boost-bar__crack",
                      style: {
                        bottom: `${(u / c.current) * 100}%`,
                        transform: `skewY(${y}deg)`,
                        left: `${T}%`,
                        right: `${L}%`,
                      },
                    },
                    g,
                  );
                }),
                e.jsx("div", {
                  ref: h,
                  className: "boost-bar__hold-cover",
                  style: { display: "none" },
                }),
                e.jsx("div", {
                  ref: v,
                  className: "boost-bar__kick-ring",
                  style: { display: "none" },
                  children: e.jsx("div", {
                    ref: w,
                    className: "boost-bar__kick-gradient",
                  }),
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );
}
function Ot(n) {
  return `#${n.toString(16).padStart(6, "0")}`;
}
function Kt({ count: n, activeIndex: t, onSelect: a }) {
  const [, s] = r.useState(0);
  return (
    r.useEffect(() => m.onUpgradeChange(() => s((i) => i + 1)), []),
    e.jsx("div", {
      className: "gp-cal-icons",
      children: Array.from({ length: n }, (i, o) => {
        const f = U.getCalibrationForInstance(o);
        return e.jsx(
          "button",
          {
            className: `gp-cal-icons__icon${o === t ? " gp-cal-icons__icon--active" : ""}`,
            style: { background: Ot(wt(f)) },
            onClick: () => a(o),
            "aria-label": `Select growth platform ${o + 1}`,
          },
          o,
        );
      }),
    })
  );
}
class Ft {
  constructor(t) {
    K(this, "activeIndex", 0);
    this.stateManager = t;
  }
  startBoost() {
    this.stateManager.gp.kick.startBoost();
  }
  stopBoost() {
    this.stateManager.gp.kick.stopBoost();
  }
  startKickCharge() {
    (be.set(Se.DidClickKick), this.stateManager.gp.kick.startKick());
  }
  executeKick() {
    this.stateManager.gp.kick.handleKick();
  }
  cancelKick() {
    this.stateManager.gp.kick.isHolding &&
      this.stateManager.gp.kick.handleKick();
  }
  next() {
    const t = M().getGrowthPlatforms();
    t.length <= 1 ||
      ((this.activeIndex = (this.activeIndex + 1) % t.length),
      this._activate(t[this.activeIndex]));
  }
  prev() {
    const t = M().getGrowthPlatforms();
    t.length <= 1 ||
      ((this.activeIndex = (this.activeIndex - 1 + t.length) % t.length),
      this._activate(t[this.activeIndex]));
  }
  setIndex(t) {
    const a = M().getGrowthPlatforms();
    t < 0 ||
      t >= a.length ||
      t === this.activeIndex ||
      ((this.activeIndex = t), this._activate(a[this.activeIndex]));
  }
  getActiveIndex() {
    return this.activeIndex;
  }
  _activate(t) {
    const a = M();
    (a.setActiveGrowthPlatform(t),
      a.setCameraToGrowthPlatform(t),
      this.stateManager.setGp(t),
      t.shard && je.focus(t.shard));
  }
}
function $t({ stateManager: n, popupsRef: t }) {
  const [a, s] = r.useState(n.state),
    [i, o] = r.useState(1),
    [f, l] = r.useState(() => m.globalUpgrades.autoKickActive()),
    [p, j] = r.useState(
      () => m.globalUpgrades.getUnlocked(P.Global.AutoKick) > 0,
    ),
    [b, _] = r.useState(() => U.isAutoKickAllowed()),
    h = r.useRef(new Ft(n));
  (r.useEffect(
    () => (
      o(M().getGrowthPlatforms().length),
      m.onGrowthPlatformAdded(() => {
        o(M().getGrowthPlatforms().length);
      })
    ),
    [],
  ),
    r.useEffect(
      () =>
        m.onUpgradeChange(() => {
          (l(m.globalUpgrades.autoKickActive()),
            j(m.globalUpgrades.getUnlocked(P.Global.AutoKick) > 0),
            _(U.isAutoKickAllowed()));
        }),
      [],
    ),
    r.useEffect(
      () =>
        U.onChange(() => {
          _(U.isAutoKickAllowed());
        }),
      [],
    ),
    r.useEffect(() => n.subscribe(s), [n]));
  const v = r.useRef(!1),
    w = () => {
      ((v.current = !0), h.current.startBoost());
    },
    c = () => {
      ((v.current = !1), h.current.stopBoost());
    },
    u = () => h.current.startKickCharge(),
    g = () => {
      var G;
      const B = Math.min(Math.round(n.state.kickBarProgress * 100), 100);
      (h.current.executeKick(),
        (G = t == null ? void 0 : t.current) == null || G.showKick(B));
    },
    y = () => h.current.cancelKick();
  r.useEffect(() => {
    const B = (A) => {
        (A.key.toLowerCase() === "b" && !A.repeat && w(),
          A.key.toLowerCase() === "k" && !A.repeat && u());
      },
      G = (A) => {
        (A.key.toLowerCase() === "b" && c(),
          A.key.toLowerCase() === "k" && g());
      };
    return (
      window.addEventListener("keydown", B),
      window.addEventListener("keyup", G),
      () => {
        (window.removeEventListener("keydown", B),
          window.removeEventListener("keyup", G));
      }
    );
  }, [n]);
  const T = () => {
      (h.current.prev(), o(M().getGrowthPlatforms().length));
    },
    L = () => {
      (h.current.next(), o(M().getGrowthPlatforms().length));
    },
    D = (B) => {
      (h.current.setIndex(B), o(M().getGrowthPlatforms().length));
    };
  return f
    ? e.jsx(Ge, { isSparkleActive: a.isSparkleActive, isHolding: !1 })
    : e.jsxs("div", {
        className: "kick-panel action-panel",
        children: [
          e.jsx("div", {
            className: "kick-panel__bar",
            children: e.jsx(Dt, { stateManager: n }),
          }),
          a.isComplete && !a.isBoostActive && !v.current
            ? e.jsx(Ge, {
                onMouseDown: u,
                onMouseUp: g,
                onMouseLeave: y,
                isSparkleActive: a.isSparkleActive,
                isHolding: a.isHolding,
              })
            : e.jsx(Ut, {
                onMouseDown: w,
                onMouseUp: c,
                onMouseLeave: c,
                isBoostActive: a.isBoostActive,
              }),
          p &&
            b &&
            e.jsx(I, {
              className: "action-panel__auto-button",
              onClick: () => m.setGlobalUpgradeActive(P.Global.AutoKick, 1),
              children: "Enable Auto-Kick",
            }),
          i > 1 &&
            e.jsx(tt, {
              onPrev: T,
              onNext: L,
              children: e.jsx(Kt, {
                count: i,
                activeIndex: h.current.getActiveIndex(),
                onSelect: D,
              }),
            }),
        ],
      });
}
const Ht = "var(--blue)",
  Wt = "rgb(40, 40, 40)";
function zt({ collectorStateManager: n }) {
  const [t, a] = r.useState(n.state),
    [s, i] = r.useState(() => m.globalUpgrades.autoCollectActive()),
    [o, f] = r.useState(
      () => m.globalUpgrades.getUnlocked(P.Global.AutoCollect) > 0,
    );
  if (
    (r.useEffect(() => n.subscribe(a), [n]),
    r.useEffect(
      () =>
        m.onUpgradeChange(() => {
          (i(m.globalUpgrades.autoCollectActive()),
            f(m.globalUpgrades.getUnlocked(P.Global.AutoCollect) > 0));
        }),
      [],
    ),
    r.useEffect(() => {
      const b = (_) => {
        _.key.toLowerCase() === "c" &&
          !_.repeat &&
          t.canCollect &&
          (be.set(Se.DidManualCollection), n.handleCollect());
      };
      return (
        window.addEventListener("keydown", b),
        () => window.removeEventListener("keydown", b)
      );
    }, [t.canCollect, n]),
    s)
  )
    return e.jsxs(I, {
      size: "xl",
      onClick: () => m.disableAutoCollect(),
      children: ["AUTO-COLLECT", e.jsx("br", {}), "ENABLED"],
    });
  const { canCollect: l, isCollecting: p } = t,
    j = l && !p;
  return e.jsxs("div", {
    className: "collect-panel action-panel",
    children: [
      e.jsx(I, {
        size: "xl",
        variant: "thick",
        className: `action-panel__action-button${j ? " collect-button--waiting" : ""}`,
        active: j,
        onClick: l
          ? () => {
              (be.set(Se.DidManualCollection), n.handleCollect());
            }
          : void 0,
        style: {
          background: l ? Ht : Wt,
          opacity: l ? 1 : 0.5,
          cursor: l ? "pointer" : "not-allowed",
          userSelect: "none",
          WebkitTapHighlightColor: "transparent",
        },
        children: e.jsxs("span", {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          },
          children: [
            "COLLECT",
            e.jsx(k, {
              variant: "hint",
              children: p ? "collecting..." : "[C]",
            }),
          ],
        }),
      }),
      o &&
        e.jsx(I, {
          className: "action-panel__auto-button",
          onClick: () => m.setGlobalUpgradeActive(P.Global.AutoCollect, 1),
          children: "Enable Auto-Collect",
        }),
    ],
  });
}
function Vt({
  entityType: n,
  selected: t,
  unlocked: a,
  instanceBadges: s,
  onSelect: i,
}) {
  const o = ve[n];
  return e.jsx("div", {
    className: "tab-row",
    children: o.map((f, l) => {
      const p = l < a,
        j = l === a,
        b = s == null ? void 0 : s[l];
      return e.jsxs(
        "div",
        {
          className: "instance-select-row__btn-wrap",
          children: [
            b != null &&
              b > 0 &&
              e.jsx("span", {
                className: "instance-select-row__badge",
                children: b,
              }),
            e.jsxs(I, {
              active: l === t,
              disabled: !p && !j,
              className: `upgrade-button${p ? "" : " tab-unpurchased"}`,
              onClick: () => i(l),
              children: [n, " ", l + 1],
            }),
          ],
        },
        l,
      );
    }),
  });
}
function qt({ price: n, canAfford: t, onConfirm: a }) {
  const [s, i] = r.useState(!1);
  function o() {
    t && i((p) => !p);
  }
  function f(p) {
    (p.stopPropagation(), a(), i(!1));
  }
  function l(p) {
    (p.stopPropagation(), i(!1));
  }
  return e.jsx("div", {
    className: "price-slot",
    onClick: o,
    children: s
      ? e.jsx(Ze, { onConfirm: f, onCancel: l })
      : e.jsxs("span", {
          className: "price-slot__price",
          style: { color: t ? "var(--green-light)" : "var(--grey-light)" },
          children: [m.currency.getShardIcon(), n],
        }),
  });
}
function Yt({ label: n, price: t, canAfford: a, onConfirm: s }) {
  return e.jsxs("div", {
    style: Jt.panel,
    children: [
      e.jsx(se, { variant: "muted", children: n }),
      e.jsx(qt, { price: t, canAfford: a, onConfirm: s }),
    ],
  });
}
const Jt = {
    panel: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "200px",
      gap: "16px",
    },
  },
  Qt = ["ShardDensity", "ShardWidth", "ShardHeight"],
  Xt = {
    ShardWidth: P.GrowthPlatform.ShardWidth,
    ShardHeight: P.GrowthPlatform.ShardHeight,
    ShardDensity: P.GrowthPlatform.ShardDensity,
  };
function Zt({ engine: n, activeValues: t }) {
  return e.jsxs("div", {
    className: "calibration-section",
    children: [
      e.jsx("span", {
        className: "calibration-section__label",
        children: "Calibration",
      }),
      Qt.map((a) => {
        const s = t[Xt[a]] ?? 0;
        return e.jsxs(
          "div",
          {
            className: "calibration-section__type-row",
            children: [
              e.jsx("span", {
                className: "calibration-section__type-label",
                children: a.replace("Shard", ""),
              }),
              e.jsxs("div", {
                className: "calibration-section__row-labels",
                children: [
                  e.jsx("span", {
                    className: "calibration-section__row-label",
                    children: "Level",
                  }),
                  e.jsx("span", {
                    className: "calibration-section__row-label--green",
                    children: "Cal.",
                  }),
                ],
              }),
              e.jsx("div", {
                className: "calibration-section__cells",
                children: n
                  .getRow(a)
                  .map((i, o) =>
                    e.jsxs(
                      "div",
                      {
                        className: "calibration-section__cell",
                        children: [
                          e.jsx("span", {
                            className: `calibration-section__level-num${o === s ? " calibration-section__level-num--active" : ""}`,
                            children: o,
                          }),
                          e.jsx("span", {
                            className: `calibration-section__cal-value calibration-section__cal-value--${Math.round(i / 10)}`,
                            children: i === 0 ? "0" : (i / 10).toFixed(1),
                          }),
                        ],
                      },
                      o,
                    ),
                  ),
              }),
            ],
          },
          a,
        );
      }),
    ],
  });
}
const es = 60 * 1e3,
  ge = $e[x.Shard].icon;
function ts({ minValue: n, calibrationPct: t, growthRate: a, rateHistory: s }) {
  const i = n * (1 + t * Ce),
    o = n * (1 + Ce),
    f = 1 / (Ye * a) + Je,
    l = i * (es / f),
    [p, j] = r.useState(() => s.perMinute()),
    [b, _] = r.useState(() => s.entries.length);
  return (
    r.useEffect(() => {
      const h = () => {
        (j(s.perMinute()), _(s.entries.length));
      };
      return (h(), s.onChange(h));
    }, [s]),
    e.jsxs("div", {
      className: "shard-stats-section",
      children: [
        e.jsxs("div", {
          className: "shard-stats-section__col",
          children: [
            e.jsxs("div", {
              className: "shard-stats-section__row",
              children: [
                e.jsx("span", {
                  className: "shard-stats-section__label",
                  children: "Shard Min Value",
                }),
                e.jsxs("span", {
                  className: "shard-stats-section__stat",
                  children: [ge, n.toFixed(2)],
                }),
              ],
            }),
            e.jsxs("div", {
              className: "shard-stats-section__row",
              children: [
                e.jsx("span", {
                  className: "shard-stats-section__label",
                  children: "Shard Max Value",
                }),
                e.jsxs("span", {
                  className: "shard-stats-section__stat",
                  children: [ge, o.toFixed(2)],
                }),
              ],
            }),
            e.jsxs("div", {
              className: "shard-stats-section__row",
              children: [
                e.jsx("span", {
                  className: "shard-stats-section__label",
                  children: "Shard Calibration",
                }),
                e.jsxs("span", {
                  className: "shard-stats-section__stat",
                  children: [Math.round(t * 100), "%"],
                }),
              ],
            }),
          ],
        }),
        e.jsxs("div", {
          className: "shard-stats-section__col",
          children: [
            e.jsxs("div", {
              className: "shard-stats-section__row",
              children: [
                e.jsx("span", {
                  className: "shard-stats-section__label",
                  children: "Shard Current Value",
                }),
                e.jsxs("span", {
                  className: "shard-stats-section__stat",
                  children: [ge, i.toFixed(2)],
                }),
              ],
            }),
            e.jsxs("div", {
              className: "shard-stats-section__row",
              children: [
                e.jsx("span", {
                  className: "shard-stats-section__label",
                  children: "Projected / min",
                }),
                e.jsx("span", {
                  className: "shard-stats-section__stat",
                  children: W(x.Shard, l),
                }),
              ],
            }),
            e.jsxs("div", {
              className: "shard-stats-section__row",
              children: [
                e.jsx("span", {
                  className: "shard-stats-section__label",
                  children: "Actual / min (last 3 shards)",
                }),
                e.jsx("span", {
                  className: "shard-stats-section__stat",
                  children: b < 2 ? "—" : W(x.Shard, p),
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );
}
const ss = 1e3;
function ns({ activeValues: n, rateHistory: t, shipInstanceIndex: a }) {
  const s = ae(P.Ship.ShipTopSpeed, n[P.Ship.ShipTopSpeed] ?? 0),
    i = ae(P.Ship.ShipAcceleration, n[P.Ship.ShipAcceleration] ?? 0),
    o = ae(P.Ship.GrabberCount, n[P.Ship.GrabberCount] ?? 0),
    f = ae(P.Ship.GrabberSpeed, n[P.Ship.GrabberSpeed] ?? 0),
    [l, p] = r.useState(() => t.perMinute()),
    [j, b] = r.useState(() => t.entries.length),
    [_, h] = r.useState(0);
  return (
    r.useEffect(() => {
      const v = () => {
        (p(t.perMinute()), b(t.entries.length));
      };
      return (v(), t.onChange(v));
    }, [t]),
    r.useEffect(() => {
      const v = () => {
        var u;
        const c = (u = M().moon) == null ? void 0 : u.objects.ships.get(a);
        h((c == null ? void 0 : c.getProjectedPerMinute()) ?? 0);
      };
      v();
      const w = window.setInterval(v, ss);
      return () => window.clearInterval(w);
    }, [a]),
    e.jsxs("div", {
      className: "shard-stats-section",
      children: [
        e.jsxs("div", {
          className: "shard-stats-section__col",
          children: [
            e.jsxs("div", {
              className: "shard-stats-section__row",
              children: [
                e.jsx("span", {
                  className: "shard-stats-section__label",
                  children: "Top Speed",
                }),
                e.jsxs("span", {
                  className: "shard-stats-section__stat",
                  children: [s, " m/s"],
                }),
              ],
            }),
            e.jsxs("div", {
              className: "shard-stats-section__row",
              children: [
                e.jsx("span", {
                  className: "shard-stats-section__label",
                  children: "Acceleration",
                }),
                e.jsxs("span", {
                  className: "shard-stats-section__stat",
                  children: [i, " m/s²"],
                }),
              ],
            }),
            e.jsxs("div", {
              className: "shard-stats-section__row",
              children: [
                e.jsx("span", {
                  className: "shard-stats-section__label",
                  children: "Grabber Count",
                }),
                e.jsx("span", {
                  className: "shard-stats-section__stat",
                  children: o,
                }),
              ],
            }),
          ],
        }),
        e.jsxs("div", {
          className: "shard-stats-section__col",
          children: [
            e.jsxs("div", {
              className: "shard-stats-section__row",
              children: [
                e.jsx("span", {
                  className: "shard-stats-section__label",
                  children: "Grabber Speed",
                }),
                e.jsxs("span", {
                  className: "shard-stats-section__stat",
                  children: [f, " m/s"],
                }),
              ],
            }),
            e.jsxs("div", {
              className: "shard-stats-section__row",
              children: [
                e.jsx("span", {
                  className: "shard-stats-section__label",
                  children: "Projected / min",
                }),
                e.jsx("span", {
                  className: "shard-stats-section__stat",
                  children: W(x.Shard, _),
                }),
              ],
            }),
            e.jsxs("div", {
              className: "shard-stats-section__row",
              children: [
                e.jsx("span", {
                  className: "shard-stats-section__label",
                  children: "Actual / min (last 3 deliveries)",
                }),
                e.jsx("span", {
                  className: "shard-stats-section__stat",
                  children: j < 2 ? "—" : W(x.Shard, l),
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );
}
function as({ rateHistory: n }) {
  const [t, a] = r.useState(() => n.perMinute()),
    [s, i] = r.useState(() => n.entries.length);
  return (
    r.useEffect(() => {
      const o = () => {
        (a(n.perMinute()), i(n.entries.length));
      };
      return (o(), n.onChange(o));
    }, [n]),
    e.jsx("div", {
      className: "shard-stats-section",
      children: e.jsx("div", {
        className: "shard-stats-section__col",
        children: e.jsxs("div", {
          className: "shard-stats-section__row",
          children: [
            e.jsx("span", {
              className: "shard-stats-section__label",
              children: "Delivered / min",
            }),
            e.jsx("span", {
              className: "shard-stats-section__stat",
              children: s < 2 ? "—" : W(x.Shard, t),
            }),
          ],
        }),
      }),
    })
  );
}
function rs({ renderUpgrade: n }) {
  const t = ye.find((l) => l.id === P.Global.AutoKick),
    a = ye.find((l) => l.id === P.Global.AutoCollect);
  function s() {
    return m.growthPlatformUpgrades.map((l, p) =>
      U.getCalibrationForInstance(p),
    );
  }
  const [i, o] = r.useState(s);
  r.useEffect(
    () =>
      m.currency.onChange(() => {
        o(s());
      }),
    [],
  );
  const f = !U.isAutoKickAllowed();
  return e.jsxs(e.Fragment, {
    children: [
      n(a),
      n(t, f),
      f &&
        e.jsxs(k, {
          variant: "hint",
          style: {
            marginTop: "calc(-1 * var(--space-md))",
            marginBottom: "var(--space-md)",
            display: "block",
          },
          children: [
            Math.round(Pe * 100),
            "% calibration required for auto-kick",
          ],
        }),
      f &&
        e.jsx("div", {
          style: {
            display: "flex",
            gap: "var(--space-md)",
            marginBottom: "var(--space-md)",
          },
          children: i.map((l, p) =>
            e.jsxs(
              "div",
              {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                },
                children: [
                  e.jsxs(k, { variant: "label", children: ["Shard ", p + 1] }),
                  e.jsxs(k, {
                    variant: "value",
                    style: {
                      color: l >= Pe ? "var(--green-light)" : "var(--red)",
                    },
                    children: [Math.round(l * 100), "%"],
                  }),
                ],
              },
              p,
            ),
          ),
        }),
    ],
  });
}
const is = {
  [C.Shard]: "growth_platform",
  [C.Ship]: "ship",
  [C.Outpost]: "outpost",
};
function os({ onClose: n }) {
  const [t, a] = r.useState(!1),
    [s, i] = r.useState(() => F.get(X.SelectedEntityPanel)),
    [o, f] = r.useState(() => F.getInstanceIndex(s));
  function l(d) {
    (v(
      Object.fromEntries(
        q.map((S) => [S.id, m.getUpgradeState(S.id, d).active]),
      ),
    ),
      c(
        Object.fromEntries(
          q.map((S) => [S.id, m.getUpgradeState(S.id, d).unlocked]),
        ),
      ));
  }
  function p(d) {
    a(!1);
    const S = F.getInstanceIndex(d);
    (i(d), f(S), F.set(X.SelectedEntityPanel, d), l(S));
  }
  function j(d) {
    (f(d), F.setInstanceIndex(s, d), l(d));
  }
  const [b, _] = r.useState(() => m.affordableCounts.get());
  (r.useEffect(() => m.affordableCounts.onChange(_), []),
    r.useEffect(
      () =>
        m.onUpgradeChange((d, S) => {
          v((E) => ({ ...E, [d]: S }));
        }),
      [],
    ));
  const [h, v] = r.useState(() =>
      Object.fromEntries(
        q.map((d) => [d.id, m.getUpgradeState(d.id, o).active]),
      ),
    ),
    [w, c] = r.useState(() =>
      Object.fromEntries(
        q.map((d) => [d.id, m.getUpgradeState(d.id, o).unlocked]),
      ),
    ),
    u = is[s],
    g = u ? q.filter((d) => d.category === u) : [],
    y = (() => {
      const d = he.find((H) => H.name === "coreWidth"),
        S = he.find((H) => H.name === "coreHeight"),
        E = ue(d.min, d.max, d.steps, h[P.GrowthPlatform.ShardWidth] ?? 0),
        R = ue(S.min, S.max, S.steps, h[P.GrowthPlatform.ShardHeight] ?? 0);
      return rt(R, E) * m.getUpgradeValue(P.GrowthPlatform.ShardDensity, o);
    })(),
    T = (() => {
      const d = ["ShardWidth", "ShardHeight", "ShardDensity"];
      return (
        d
          .map((R) => U.getValue(R, h[P.GrowthPlatform[R]] ?? 0))
          .reduce((R, N) => R + N, 0) /
        d.length /
        100
      );
    })(),
    L = (() => {
      const d = he.find((S) => S.name === "growthRate");
      return ue(
        d.min,
        d.max,
        d.steps,
        h[P.GrowthPlatform.ShardGrowthRate] ?? 0,
      );
    })();
  function D(d) {
    const S = q.find((N) => N.id === d);
    if (!S) return;
    const E = w[d] ?? 0;
    if (E >= S.maxLevel) return;
    const R = Et(S, E + 1);
    m.currency.get(x.Shard) < R ||
      (m.currency.subtract(x.Shard, R),
      S.category === "global"
        ? m.globalUpgrades.purchase(d)
        : s === C.Shard
          ? m.purchaseGrowthPlatformUpgrade(o, d)
          : s === C.Ship && m.purchaseShipUpgrade(o, d),
      Z.increment(O.UpgradesPurchased),
      Z.increment(O.UpgradePurchaseValue, R),
      m.affordableCounts.recompute(),
      c((N) => ({ ...N, [d]: (N[d] ?? 0) + 1 })));
  }
  function B(d, S) {
    v((R) => ({ ...R, [d]: S }));
    const E = q.find((R) => R.id === d);
    (E == null ? void 0 : E.category) === "global"
      ? m.setGlobalUpgradeActive(d, S)
      : s === C.Shard
        ? m.setGrowthPlatformUpgradeActive(o, d, S)
        : s === C.Ship && m.setShipUpgradeActive(o, d, S);
  }
  function G(d, S = !1) {
    const E = w[d.id] ?? 0,
      R = h[d.id] ?? 0;
    return d.type === "toggle"
      ? e.jsx(
          Pt,
          {
            upgrade: d,
            unlocked: E >= 1,
            active: R === 1,
            disabled: S,
            onToggle: (N) => B(d.id, N ? 1 : 0),
            onBuy: () => D(d.id),
          },
          d.id,
        )
      : d.type === "level-select"
        ? e.jsx(
            Nt,
            {
              upgrade: d,
              unlocked: E,
              active: R,
              onSelect: (N) => B(d.id, N),
              onBuy: () => D(d.id),
            },
            d.id,
          )
        : e.jsx(
            At,
            {
              upgrade: d,
              unlocked: E,
              playerCurrency: m.currency,
              value: R,
              onChange: (N) => {
                (v((H) => ({ ...H, [d.id]: N })), m.previewUpgrade(d.id, N, o));
              },
              onCommit: (N) => B(d.id, N),
              onBuy: (N) => {
                (D(d.id), B(d.id, N));
              },
            },
            d.id,
          );
  }
  function A(d) {
    const S =
        d === C.Shard
          ? m.growthPlatformUpgrades.length
          : d === C.Ship
            ? m.shipUpgrades.length
            : m.outpostUpgrades.length,
      E = ve[d][S];
    return E !== void 0 && m.currency.get(x.Shard) >= E;
  }
  return e.jsx(de, {
    title: "Üpgrades",
    onClose: n,
    children: e.jsxs("div", {
      className: "modal-inner",
      children: [
        e.jsxs("div", {
          className: "modal-button-row",
          children: [
            e.jsx(re, {
              type: "Automation",
              keyHint: "A",
              isActive: t,
              isVisible: !0,
              badge: b.automation,
              onPress: () => {
                (a(!0), l(o));
              },
            }),
            e.jsx(re, {
              type: C.Shard,
              keyHint: "1",
              preview: e.jsx(st, {}),
              isActive: !t && s === C.Shard,
              isVisible: !0,
              canAfford: A(C.Shard),
              badge: b.entityTotals[C.Shard],
              onPress: () => p(C.Shard),
            }),
            e.jsx(re, {
              type: C.Ship,
              keyHint: "2",
              preview: e.jsx(nt, {}),
              isActive: !t && s === C.Ship,
              isVisible: !0,
              canAfford: A(C.Ship),
              badge: b.entityTotals[C.Ship],
              onPress: () => p(C.Ship),
            }),
            e.jsx(re, {
              type: C.Outpost,
              keyHint: "3",
              preview: e.jsx(at, {}),
              isActive: !t && s === C.Outpost,
              isVisible: !0,
              canAfford: A(C.Outpost),
              badge: b.entityTotals[C.Outpost],
              onPress: () => p(C.Outpost),
            }),
          ],
        }),
        e.jsxs("div", {
          className: "tab-container",
          children: [
            !t &&
              e.jsx(Vt, {
                entityType: s,
                selected: o,
                unlocked: m.getEntityCount(s),
                instanceBadges: b.byEntity[s],
                onSelect: j,
              }),
            e.jsx("div", {
              className: "tab-panel",
              children: t
                ? e.jsx(rs, { renderUpgrade: G })
                : o < m.getEntityCount(s)
                  ? e.jsxs(e.Fragment, {
                      children: [
                        g.map((d) => G(d)),
                        s === C.Shard &&
                          e.jsx(ts, {
                            minValue: y,
                            calibrationPct: T,
                            growthRate: L,
                            rateHistory: me.gpShards(o),
                          }),
                        s === C.Shard &&
                          e.jsx(Zt, { engine: U, activeValues: h }),
                        s === C.Ship &&
                          e.jsx(ns, {
                            activeValues: h,
                            rateHistory: me.shipDeliveries(o),
                            shipInstanceIndex: o,
                          }),
                        s === C.Outpost &&
                          e.jsx(as, { rateHistory: me.outpostDeliveries(o) }),
                      ],
                    })
                  : (() => {
                      const d = m.getEntityCount(s),
                        S = ve[s][d];
                      return S === void 0
                        ? null
                        : e.jsx(Yt, {
                            label: `Purchase ${s} ${d + 1}`,
                            price: S,
                            canAfford: m.currency.get(x.Shard) >= S,
                            onConfirm: () => j(m.buyEntity(s)),
                          });
                    })(),
            }),
          ],
        }),
      ],
    }),
  });
}
function Le() {
  var s;
  const n = (s = M().getMoon()) == null ? void 0 : s.physics.world;
  if (!n) return { awake: 0, total: 0 };
  const t = n.bodies.filter((i) => i.type === 1);
  return { awake: t.filter((i) => i.sleepState !== 2).length, total: t.length };
}
function cs({ onClose: n }) {
  const [t, a] = r.useState(() => ie.counts),
    [s, i] = r.useState(() => Le());
  (r.useEffect(() => ie.onChange(a), []),
    r.useEffect(() => {
      const f = setInterval(() => i(Le()), 1e3);
      return () => clearInterval(f);
    }, []));
  const o = t[t.length - 1];
  return e.jsx(de, {
    title: "§hards",
    onClose: n,
    children: e.jsxs("div", {
      className: "modal-inner",
      children: [
        e.jsxs("div", {
          className: "modal-field",
          children: [
            e.jsx(k, { variant: "label", children: "On Surface" }),
            e.jsx(k, {
              variant: "value",
              children: (o == null ? void 0 : o.surface) ?? "—",
            }),
          ],
        }),
        e.jsxs("div", {
          className: "modal-field",
          children: [
            e.jsx(k, { variant: "label", children: "Awake Bodies" }),
            e.jsxs(k, {
              variant: "value",
              children: [s.awake, " / ", s.total],
            }),
          ],
        }),
      ],
    }),
  });
}
class ls {
  constructor() {
    K(this, "_sphere", null);
    K(this, "_sphereInner", null);
    K(this, "_queueLine", null);
  }
  toggle() {
    const t = M().getMoon();
    if (!t) return;
    if (this._sphere) {
      this._removeDebugObjects(t);
      return;
    }
    const a = t.mesh.parent,
      s = t.mesh.position,
      i = t.radius + it,
      o = new Ae(i, 32, 32),
      f = new Ee({
        color: 4491519,
        wireframe: !0,
        opacity: 0.3,
        transparent: !0,
      });
    ((this._sphere = new Re(o, f)),
      this._sphere.position.copy(s),
      a == null || a.add(this._sphere));
    const l = t.radius + ot,
      p = new Ae(l, 32, 32),
      j = new Ee({
        color: 16746564,
        wireframe: !0,
        opacity: 0.3,
        transparent: !0,
      });
    ((this._sphereInner = new Re(p, j)),
      this._sphereInner.position.copy(s),
      a == null || a.add(this._sphereInner));
    const b = t.outpostQueue.getSlotPositions();
    if (b.length >= 2) {
      const _ = new ct().setFromPoints(b),
        h = new lt({ color: 16720418 });
      ((this._queueLine = new dt(_, h)), a == null || a.add(this._queueLine));
    }
  }
  _removeDebugObjects(t) {
    var a, s, i;
    ((a = t.mesh.parent) == null || a.remove(this._sphere),
      this._sphere.geometry.dispose(),
      this._sphere.material.dispose(),
      (this._sphere = null),
      (s = t.mesh.parent) == null || s.remove(this._sphereInner),
      this._sphereInner.geometry.dispose(),
      this._sphereInner.material.dispose(),
      (this._sphereInner = null),
      this._queueLine &&
        ((i = t.mesh.parent) == null || i.remove(this._queueLine),
        this._queueLine.geometry.dispose(),
        this._queueLine.material.dispose(),
        (this._queueLine = null)));
  }
}
const ds = new ls(),
  hs = [100, 1e3, 1e4];
function us() {
  return e.jsxs("div", {
    className: "modal-field",
    children: [
      e.jsx(k, { variant: "label", children: "Add Currency" }),
      e.jsx("div", {
        className: "modal-button-row",
        children: hs.map((n) =>
          e.jsxs(
            I,
            {
              onClick: () => m.currency.add(x.Shard, n),
              children: ["+", n.toLocaleString()],
            },
            n,
          ),
        ),
      }),
    ],
  });
}
const ms = new Set([
  O.TotalShardValue,
  O.UpgradePurchaseValue,
  O.ShardEarned,
  O.ExplodedShardValue,
]);
function ps({ onClose: n }) {
  var c;
  const t = m.currency.getMetadata(x.Shard).icon,
    [a, s] = r.useState(!1),
    [i, o] = r.useState(!1),
    [f, l] = r.useState(() => F.get(X.ShowResetButton));
  r.useEffect(() => F.onChange((u) => l(u[X.ShowResetButton])), []);
  const [p, j] = r.useState(() => ie.counts),
    [b, _] = r.useState(() => Z.getAll());
  (r.useEffect(() => ie.onChange(j), []), r.useEffect(() => Z.onChange(_), []));
  const h = p[p.length - 1];
  function v() {
    var u;
    ((u = M().getMoon()) == null || u.physics.toggleHeightfieldDebug(),
      s((g) => !g));
  }
  function w() {
    (ds.toggle(), o((u) => !u));
  }
  return e.jsx(de, {
    title: "Ðata",
    onClose: n,
    children: e.jsxs("div", {
      className: "modal-inner",
      children: [
        e.jsx(se, {
          variant: "heading",
          as: "h3",
          children: "Simulator Settings",
        }),
        e.jsx("div", {
          className: "modal-field",
          children: e.jsx("div", {
            className: "modal-button-row",
            children: e.jsx(Y, {
              question: "Delete current simulator",
              variant: "danger",
              onConfirm: () => {
                (m.clearGameRun(),
                  le.clearActive(),
                  (window.location.href = "/shard-game/"));
              },
            }),
          }),
        }),
        e.jsxs("div", {
          className: "modal-columns",
          children: [
            e.jsxs("div", {
              className: "modal-column",
              children: [
                e.jsx(se, {
                  variant: "heading",
                  as: "h3",
                  children: "Simulator Stats",
                }),
                e.jsxs("div", {
                  className: "modal-column-row",
                  children: [
                    e.jsx(k, { variant: "label", children: "Shards on Moon" }),
                    e.jsx(k, {
                      variant: "value",
                      children: (h == null ? void 0 : h.surface) ?? 0,
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className: "modal-column-row",
                  children: [
                    e.jsx(k, { variant: "label", children: "Contamination" }),
                    e.jsxs(k, {
                      variant: "value",
                      children: [
                        t,
                        (
                          ((c = M().getMoon()) == null
                            ? void 0
                            : c.contamination) ?? 0
                        ).toFixed(2),
                      ],
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className: "modal-column-row",
                  children: [
                    e.jsx(k, {
                      variant: "label",
                      children: Ne[O.ExplodedShardValue],
                    }),
                    e.jsxs(k, {
                      variant: "value",
                      children: [t, b[O.ExplodedShardValue]],
                    }),
                  ],
                }),
              ],
            }),
            e.jsxs("div", {
              className: "modal-column",
              children: [
                e.jsx(se, {
                  variant: "heading",
                  as: "h3",
                  children: "User Stats",
                }),
                Object.values(O)
                  .filter((u) => u !== O.ExplodedShardValue)
                  .map((u) =>
                    e.jsxs(
                      "div",
                      {
                        className: "modal-column-row",
                        children: [
                          e.jsx(k, { variant: "label", children: Ne[u] }),
                          e.jsx(k, {
                            variant: "value",
                            children: ms.has(u) ? `${t}${b[u]}` : b[u],
                          }),
                        ],
                      },
                      u,
                    ),
                  ),
              ],
            }),
          ],
        }),
        Rt() &&
          e.jsxs(e.Fragment, {
            children: [
              e.jsxs("div", {
                className: "modal-field",
                children: [
                  e.jsx(k, { variant: "label", children: "Reset" }),
                  e.jsxs("div", {
                    className: "modal-button-row",
                    children: [
                      e.jsx(Y, {
                        question: "Clear all data",
                        onConfirm: () => {
                          (m.clearAllData(), window.location.reload());
                        },
                      }),
                      e.jsx(Y, {
                        question: "Clear calibration",
                        onConfirm: () => U.reset(),
                      }),
                      e.jsx(Y, {
                        question: "Clear all upgrades",
                        onConfirm: () => m.clearAllUpgrades(),
                      }),
                      e.jsx(Y, {
                        question: "Clear all currency",
                        onConfirm: () => m.clearAllCurrency(),
                      }),
                      e.jsx(Y, {
                        question: "Clear user stats",
                        onConfirm: () => Z.reset(),
                      }),
                      e.jsx(Y, {
                        question: "Clear onboarding",
                        onConfirm: () => {
                          (ht(), window.location.reload());
                        },
                      }),
                    ],
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "modal-field",
                children: [
                  e.jsx(k, { variant: "label", children: "Settings" }),
                  e.jsx("div", {
                    className: "modal-button-row",
                    children: e.jsxs(I, {
                      onClick: () => F.set(X.ShowResetButton, !f),
                      children: [f ? "Hide" : "Show", " Reset Button"],
                    }),
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "modal-field",
                children: [
                  e.jsx(k, { variant: "label", children: "Currency" }),
                  e.jsx(us, {}),
                ],
              }),
              e.jsxs("div", {
                className: "modal-field",
                children: [
                  e.jsx(k, { variant: "label", children: "Debug" }),
                  e.jsxs("div", {
                    className: "modal-button-row",
                    children: [
                      e.jsxs(I, {
                        onClick: v,
                        children: [a ? "Hide" : "Show", " Heightfield"],
                      }),
                      e.jsxs(I, {
                        onClick: w,
                        children: [i ? "Hide" : "Show", " Flight Paths"],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
      ],
    }),
  });
}
let gs = 0;
const fs = 2e3,
  xs = {
    [x.Shard]: ".currency-display__shard",
    [x.Sparkle]: ".currency-display__sparkle",
    [x.Bonk]: ".currency-display__bonk",
  };
function vs({ onPanelOpen: n } = {}) {
  const t = m.currency,
    [a, s] = r.useState(null),
    [i, o] = r.useState(() => oe.isVisible("currency-bar")),
    [f, l] = r.useState([]),
    [p, j] = r.useState(() => m.affordableCounts.get().total),
    b = r.useRef({
      [x.Shard]: t.get(x.Shard),
      [x.Sparkle]: t.get(x.Sparkle),
      [x.Bonk]: t.get(x.Bonk),
    }),
    [_, h] = r.useState({ [x.Shard]: 0, [x.Sparkle]: 0, [x.Bonk]: 0 });
  function v(g) {
    s((y) => (y !== g && (n == null || n()), y === g ? null : g));
  }
  (r.useEffect(() => {
    h({
      [x.Shard]: t.get(x.Shard),
      [x.Sparkle]: t.get(x.Sparkle),
      [x.Bonk]: t.get(x.Bonk),
    });
    const g = t.onChange((T, L) => {
        const D = b.current[T],
          B = L - D;
        if (
          ((b.current[T] = L),
          h((G) => ({ ...G, [T]: L })),
          Math.abs(B) >= 0.01)
        ) {
          const G = ++gs;
          l((A) => [...A, { id: G, delta: B, currency: T }]);
        }
      }),
      y = m.affordableCounts.onChange((T) => {
        j(T.total);
      });
    return () => {
      (g(), y());
    };
  }, [t]),
    r.useEffect(() => oe.onChange("currency-bar", () => o(!0)), []));
  const w = t.getMetadata(x.Shard),
    c = t.getMetadata(x.Sparkle),
    u = t.getMetadata(x.Bonk);
  return i
    ? e.jsxs(e.Fragment, {
        children: [
          e.jsxs("div", {
            className: "currency-display",
            children: [
              e.jsx(I, {
                size: "xl",
                inert: !0,
                children: e.jsxs("span", {
                  className: "currency-display__amounts",
                  children: [
                    e.jsxs("span", {
                      className: "currency-display__shard",
                      children: [
                        w.icon,
                        _[x.Shard].toFixed(_[x.Shard] >= 1e3 ? 0 : w.decimals),
                      ],
                    }),
                    e.jsxs("span", {
                      className: "currency-display__sparkle",
                      children: [c.icon, _[x.Sparkle].toFixed(c.decimals)],
                    }),
                    e.jsxs("span", {
                      className: "currency-display__bonk",
                      children: [u.icon, _[x.Bonk].toFixed(u.decimals)],
                    }),
                  ],
                }),
              }),
              e.jsxs("div", {
                className: "currency-display__nav",
                children: [
                  e.jsxs("div", {
                    className: "currency-display__upgrades-btn",
                    children: [
                      p > 0 &&
                        e.jsx("span", {
                          className: "currency-display__upgrade-badge",
                          children: p,
                        }),
                      e.jsx(I, {
                        size: "xl",
                        onClick: () => v("upgrades"),
                        style:
                          a === "upgrades"
                            ? { background: "var(--blue-dim)" }
                            : p > 0
                              ? {
                                  background: "var(--blue)",
                                  borderColor: "var(--blue)",
                                  color: "var(--white)",
                                }
                              : void 0,
                        children: "Üpgrades",
                      }),
                    ],
                  }),
                  e.jsx(I, {
                    size: "xl",
                    onClick: () => v("data"),
                    style:
                      a === "data" ? { background: "var(--blue-dim)" } : void 0,
                    children: "Ðata",
                  }),
                ],
              }),
            ],
          }),
          f.map((g) => {
            const y = t.getMetadata(g.currency),
              L = Math.abs(g.delta).toFixed(y.decimals),
              D = g.delta > 0 ? `${y.icon}${L}` : `${y.icon}${L}`;
            return e.jsx(
              J,
              {
                variant: "fade",
                type: g.delta > 0 ? "currency" : "currency-negative",
                duration: fs,
                target: xs[g.currency],
                direction: "above",
                offset: window.innerWidth <= 480 ? 8 : 20,
                onDismiss: () => l((B) => B.filter((G) => G.id !== g.id)),
                children: D,
              },
              g.id,
            );
          }),
          a === "upgrades" && e.jsx(os, { onClose: () => s(null) }),
          a === "shards" && e.jsx(cs, { onClose: () => s(null) }),
          a === "data" && e.jsx(ps, { onClose: () => s(null) }),
        ],
      })
    : null;
}
let ee = 0;
function Ue(n) {
  return Array.isArray(n)
    ? n.map((t, a) =>
        e.jsxs(
          Qe.Fragment,
          { children: [t, a < n.length - 1 && e.jsx("br", {})] },
          a,
        ),
      )
    : n;
}
const bs = r.forwardRef(function (t, a) {
  const [s, i] = r.useState([]),
    [o, f] = r.useState([]),
    [l, p] = r.useState([]),
    [j, b] = r.useState([]),
    [_, h] = r.useState([]),
    [v, w] = r.useState(() => pe.getAll());
  return (
    r.useImperativeHandle(a, () => ({
      showKick: (c) => {
        const u = ++ee;
        i((g) => [...g, { id: u, percent: c }]);
      },
    })),
    r.useEffect(
      () =>
        ut.onEmit((c) => {
          const u = ++ee;
          h((g) => [...g, { id: u, ...c }]);
        }),
      [],
    ),
    r.useEffect(() => pe.onChange(w), []),
    r.useEffect(
      () =>
        m.currency.onChange((c, u) => {
          if (c === x.Sparkle && z.sparkle) {
            const g = ++ee;
            f((y) => [...y, { id: g, pos: { ...z.sparkle } }]);
          }
          if (c === x.Bonk && z.bonk) {
            const g = ++ee;
            p((y) => [...y, { id: g, pos: { ...z.bonk } }]);
          }
          if (c === x.Shard && z.delivery) {
            const g = ++ee;
            b((y) => [
              ...y,
              { id: g, pos: { ...z.delivery }, amount: z.deliveryAmount },
            ]);
          }
        }),
      [],
    ),
    e.jsxs(e.Fragment, {
      children: [
        o.map((c) =>
          e.jsx(
            J,
            {
              variant: "fade",
              type: "currency",
              duration: 1200,
              target: c.pos,
              direction: "right",
              offset: 24,
              onDismiss: () => f((u) => u.filter((g) => g.id !== c.id)),
              children: "¤1",
            },
            c.id,
          ),
        ),
        l.map((c) =>
          e.jsx(
            J,
            {
              variant: "fade",
              type: "currency",
              duration: 1200,
              target: c.pos,
              direction: "above",
              offset: 12,
              onDismiss: () => p((u) => u.filter((g) => g.id !== c.id)),
              children: "ß1",
            },
            c.id,
          ),
        ),
        j.map((c) =>
          e.jsxs(
            J,
            {
              variant: "fade",
              type: "currency",
              duration: 1200,
              target: c.pos,
              direction: "above",
              offset: 12,
              onDismiss: () => b((u) => u.filter((g) => g.id !== c.id)),
              children: [$e[x.Shard].icon, c.amount],
            },
            c.id,
          ),
        ),
        s.map((c) =>
          e.jsxs(
            J,
            {
              variant: "fade",
              type: "action",
              duration: 1500,
              target: ".strength-bar__gold-line",
              direction: "right",
              offset: 20,
              onDismiss: () => i((u) => u.filter((g) => g.id !== c.id)),
              style: { fontSize: "var(--font-size-base)", textAlign: "center" },
              children: [c.percent, "%"],
            },
            c.id,
          ),
        ),
        v.map((c) =>
          e.jsx(
            J,
            {
              variant: c.variant,
              type: c.type,
              target: c.target,
              direction: c.direction,
              align: c.align,
              offset: c.offset,
              onDismiss: () => pe.dismiss(c.id),
              children: Ue(c.text),
            },
            c.id,
          ),
        ),
        _.map((c) =>
          e.jsx(
            J,
            {
              variant: c.variant,
              type: c.type,
              duration: c.duration,
              target: c.target,
              direction: c.direction,
              offset: c.offset,
              onDismiss: () => h((u) => u.filter((g) => g.id !== c.id)),
              children: Ue(c.text),
            },
            c.id,
          ),
        ),
      ],
    })
  );
});
function Ss({ stateManager: n, collectorStateManager: t }) {
  const a = r.useRef(null),
    s = r.useRef(null),
    [i, o] = r.useState(() => oe.isVisible("collect-button")),
    [f, l] = r.useState(() => F.get(X.ShowResetButton));
  return (
    r.useEffect(() => oe.onChange("collect-button", () => o(!0)), []),
    r.useEffect(() => F.onChange((p) => l(p[X.ShowResetButton])), []),
    r.useEffect(() => {
      const p = a.current;
      if (!p) return;
      const j = new ResizeObserver(([b]) => {
        document.documentElement.style.setProperty(
          "--bottom-row-height",
          `${b.contentRect.height}px`,
        );
      });
      return (j.observe(p), () => j.disconnect());
    }, []),
    e.jsxs(e.Fragment, {
      children: [
        e.jsx("div", {
          className: "bottom-row",
          children: e.jsxs("div", {
            ref: a,
            className: "bottom-row__inner",
            children: [
              e.jsx("div", {
                className: "bottom-row__left",
                children: e.jsx($t, { stateManager: n, popupsRef: s }),
              }),
              e.jsxs("div", {
                className: "bottom-row__center",
                children: [
                  e.jsx(vs, {}),
                  f &&
                    e.jsx("div", {
                      className: "bottom-row__reset",
                      children: e.jsx(I, {
                        size: "xl",
                        onClick: () => Xe.clearAll(),
                        children: "Ræset",
                      }),
                    }),
                ],
              }),
              e.jsx("div", {
                className: "bottom-row__right",
                children: i && t && e.jsx(zt, { collectorStateManager: t }),
              }),
            ],
          }),
        }),
        e.jsx(bs, { ref: s }),
      ],
    })
  );
}
function De() {
  return e.jsx("div", {
    className: "home-button-container",
    children: e.jsx(I, { href: "/shard-game/", children: "home" }),
  });
}
function Oe(n, t, a) {
  const s = n.clone().project(t),
    i = a.getSize(new mt());
  return { x: (s.x * 0.5 + 0.5) * i.width, y: (-s.y * 0.5 + 0.5) * i.height };
}
function js(n, t, a) {
  const s = a.x - t.x,
    i = a.y - t.y,
    o = Math.sqrt(s * s + i * i),
    f = Math.atan2(i, s) * (180 / Math.PI);
  ((n.style.left = `${t.x}px`),
    (n.style.top = `${t.y}px`),
    (n.style.width = `${o}px`),
    (n.style.transform = `rotate(${f}deg)`));
}
function _s({ growthPlatforms: n }) {
  const t = r.useRef(null),
    a = r.useRef(null);
  return (
    r.useEffect(() => {
      const s = a.current;
      if (!s) return;
      const i = n.flatMap((l) => {
          const p = [
            { mesh: l.ring.statusLight, label: l.ring.statusLabel },
            { mesh: l.ring.calibrationLight, label: l.ring.calibrationLabel },
          ];
          return (
            l.ring.instanceLights.length > 0 &&
              l.ring.instanceLabel &&
              p.push({
                mesh: l.ring.instanceLights[0],
                label: l.ring.instanceLabel,
              }),
            p
          );
        }),
        o = i.map(() => {
          const l = document.createElement("div");
          return ((l.className = "gp-light-line"), s.appendChild(l), l);
        }),
        f = () => {
          const l = M(),
            p = l.getCamera(),
            j = l.getRenderer();
          if (!p || !j) {
            t.current = requestAnimationFrame(f);
            return;
          }
          (i.forEach(({ mesh: b, label: _ }, h) => {
            if (!_.visible) {
              o[h].style.display = "none";
              return;
            }
            o[h].style.display = "block";
            const v = new ce();
            b.getWorldPosition(v);
            const w = new ce();
            _.getWorldPosition(w);
            const c = Oe(v, p, j),
              u = Oe(w, p, j),
              g = {
                from: {
                  x: c.x + (u.x - c.x) * 0.15,
                  y: c.y + (u.y - c.y) * 0.15,
                },
                to: {
                  x: u.x - (u.x - c.x) * 0.15,
                  y: u.y - (u.y - c.y) * 0.15,
                },
              };
            js(o[h], g.from, g.to);
          }),
            (t.current = requestAnimationFrame(f)));
        };
      return (
        (t.current = requestAnimationFrame(f)),
        () => {
          (cancelAnimationFrame(t.current), o.forEach((l) => l.remove()));
        }
      );
    }, [n]),
    e.jsx("div", { ref: a, className: "gp-light-lines" })
  );
}
let fe = !1;
const He = {
  isPaused() {
    return fe;
  },
  pause() {
    fe = !0;
  },
  resume() {
    fe = !1;
  },
};
function ks(n) {
  const t = Math.max(0, Math.round(n / 1e3)),
    a = Math.floor(t / 3600),
    s = Math.floor((t % 3600) / 60),
    i = t % 60;
  return a > 0 ? `${a}h ${s}m` : s > 0 ? `${s}m ${i}s` : `${i}s`;
}
function ws({ run: n, onClose: t }) {
  const a = n.finishedAt - n.startedAt;
  return e.jsx(de, {
    title: "Simulator Complete",
    onClose: t,
    children: e.jsxs("div", {
      className: "modal-inner",
      children: [
        e.jsxs(se, {
          variant: "heading",
          as: "h3",
          children: [W(x.Shard, n.size), " Reached"],
        }),
        e.jsxs("div", {
          className: "simulator-complete__stats",
          children: [
            e.jsxs("div", {
              className: "simulator-complete__row",
              children: [
                e.jsx(k, { variant: "label", children: "Shards" }),
                e.jsx(k, { variant: "value", children: W(x.Shard, n.size) }),
              ],
            }),
            e.jsxs("div", {
              className: "simulator-complete__row",
              children: [
                e.jsx(k, { variant: "label", children: "Sparkles" }),
                e.jsx(k, {
                  variant: "value",
                  children: W(x.Sparkle, n.finalCurrencies[x.Sparkle] ?? 0),
                }),
              ],
            }),
            e.jsxs("div", {
              className: "simulator-complete__row",
              children: [
                e.jsx(k, { variant: "label", children: "Bonks" }),
                e.jsx(k, {
                  variant: "value",
                  children: W(x.Bonk, n.finalCurrencies[x.Bonk] ?? 0),
                }),
              ],
            }),
            e.jsxs("div", {
              className: "simulator-complete__row",
              children: [
                e.jsx(k, { variant: "label", children: "Duration" }),
                e.jsx(k, { variant: "value", children: ks(a) }),
              ],
            }),
          ],
        }),
        e.jsx(I, {
          size: "xl",
          variant: "thick",
          onClick: t,
          children: "Back to Home",
        }),
      ],
    }),
  });
}
function Ke() {
  const [n, t] = r.useState(null);
  return (
    r.useEffect(
      () =>
        Z.onChange((a) => {
          const s = le.getActive();
          if (!s || a[O.ShardEarned] < s.size) return;
          const i = le.completeRun({
            [x.Shard]: m.currency.get(x.Shard),
            [x.Sparkle]: m.currency.get(x.Sparkle),
            [x.Bonk]: m.currency.get(x.Bonk),
          });
          i && (He.pause(), t(i));
        }),
      [],
    ),
    n
      ? e.jsx(ws, {
          run: n,
          onClose: () => {
            (m.clearGameRun(), (window.location.href = "/shard-game/"));
          },
        })
      : null
  );
}
le.getActive() || (window.location.href = "/shard-game/");
const _e = document.getElementById("canvas"),
  Q = new pt();
Q.background = new gt(657935);
const $ = new ft({ canvas: _e, antialias: !0 });
$.setSize(window.innerWidth, window.innerHeight);
$.setPixelRatio(window.devicePixelRatio);
$.shadowMap.enabled = !0;
$.shadowMap.type = xt;
$.localClippingEnabled = !0;
const V = new Ct();
V.setSize(window.innerWidth, window.innerHeight);
V.domElement.style.position = "absolute";
V.domElement.style.top = "0";
V.domElement.style.pointerEvents = "none";
V.domElement.style.zIndex = "1";
document.body.appendChild(V.domElement);
const Fe = et.createRoot(document.getElementById("root"));
setTimeout(() => {
  const n = new vt({ canvas: _e, scene: Q });
  (n.setRenderer($),
    n.handleResize($),
    Q.add(n.getObjects()),
    Q.add(n.ambientLighting));
  function t(h = 0) {
    const v = new yt(
      {
        width: 1,
        complexity: 0,
        coreHeight: 5,
        coreWidth: 1,
        coreComplexity: 0,
        coreNodeSize: 0,
        branchCount: 0,
        branchSegments: 2,
        branchLength: 5,
      },
      n,
    );
    return ((v.instanceIndex = h), v);
  }
  const a = m.growthPlatformUpgrades.map((h, v) => t(v));
  let s = null,
    i = null;
  const o = new Bt(a[0]);
  (a.forEach((h) => {
    (h.upgradeWatcher.applyInitialUpgrades(),
      h.shard || h.startNewGrowthCycle(),
      h.ring.setCalibrationColor(U.getCalibrationForInstance(h.instanceIndex)));
  }),
    Fe.render(
      e.jsxs(e.Fragment, {
        children: [e.jsx(De, {}), e.jsx(Be, {}), e.jsx(Ke, {})],
      }),
    ),
    setTimeout(() => {
      const h = new bt({
        seed: 12345,
        complexity: 8,
        rockCount: 256,
        showDebugOverlay: 0,
      });
      ((s = h.generate()),
        m.shipUpgrades.forEach((u, g) => {
          const y = new Ie({ instanceIndex: g });
          ((y.environment = n), s.addCollectorShip(y));
        }),
        m.outpostUpgrades.forEach(() => {
          const u = new Te();
          ((u.environment = n), s.addOutpost(u));
        }),
        n.addMoon(s, { enablePhysics: !1, childObjects: a }),
        s.positioning.placeGrowthPlatforms(a, s, { offset: 0.5 }),
        a.forEach((u) => n.setGrowthPlatform(u)));
      const v = new ce(0, s.mesh.position.y + s.radius, 0);
      (s.objects
        .createRocks(s, {
          count: 0,
          random: h.random,
          jitter: h.config.rockJitter,
          embedMin: h.config.rockEmbedMin,
          embedMax: h.config.rockEmbedMax,
          clusterCenter: v,
          clusterCount: 8,
          clusterRadius: 25,
        })
        .forEach((u) => s.add(u)),
        s.physics.createBody({
          createHeightfield: !0,
          showHeightfieldDebug: s.showDebugOverlay,
          scene: Q,
        }),
        m.onShipAdded((u) => {
          const g = new Ie({ instanceIndex: u });
          ((g.environment = n), s.addCollectorShip(g));
        }),
        m.onOutpostAdded(() => {
          const u = new Te();
          ((u.environment = n), s.addOutpost(u));
        }),
        m.onGrowthPlatformAdded(() => {
          const u = t(a.length);
          (u.upgradeWatcher.applyInitialUpgrades(),
            u.startNewGrowthCycle(),
            a.push(u),
            n.setGrowthPlatform(u),
            s.add(u),
            s.positioning.placeGrowthPlatforms(a, s, { offset: 0.5 }));
        }),
        St(_e));
      const c = new ce(0, s.mesh.position.y + s.radius, 0);
      (n.controls.attach({
        camera: n.camera,
        useOrbitControls: !0,
        orbitTarget: c,
        cameraPosition: jt,
      }),
        (i = new _t(s)),
        Fe.render(
          e.jsxs(e.Fragment, {
            children: [
              e.jsx(De, {}),
              e.jsx(Be, {}),
              e.jsx(Ss, { stateManager: o, collectorStateManager: i }),
              e.jsx(_s, { growthPlatforms: a }),
              e.jsx(Ke, {}),
            ],
          }),
        ));
    }, 0));
  const f = new kt();
  function l() {
    var w;
    requestAnimationFrame(l);
    const h = f.getDelta(),
      v = h * 1e3;
    ((n.targetExtent =
      ((w = a[0].shard) == null ? void 0 : w.getTotalExtent()) ?? 0),
      n.update(),
      He.isPaused() ||
        (s == null || s.updatePhysics(h),
        a.forEach((c) => c.update(v)),
        s == null || s.objects.ships.getAll().forEach((c) => c.update(v)),
        o.update(),
        i == null || i.update(),
        m.update(v)),
      $.render(Q, n.getCamera()),
      V.render(Q, n.getCamera()));
  }
  const p = 3e4,
    j = "hiddenAt";
  function b(h) {
    a.forEach((v) => {
      const w = Math.floor(h / v.kick.getGrowthDurationMs());
      w > 0 && v.kick.queueMissedKicks(w);
    });
  }
  (setTimeout(() => {
    if (m.globalUpgrades.autoKickActive()) {
      const h = sessionStorage.getItem(j);
      if (h !== null) {
        const v = Date.now() - Number(h);
        v >= p && b(v);
      }
      sessionStorage.removeItem(j);
    }
  }, 1e3),
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) sessionStorage.setItem(j, String(Date.now()));
      else if (m.globalUpgrades.autoKickActive()) {
        const h = sessionStorage.getItem(j);
        if (h !== null) {
          const v = Date.now() - Number(h);
          (v >= p && b(v), sessionStorage.removeItem(j));
        }
      }
    }),
    window.addEventListener("resize", () => {
      (n.handleResize($),
        $.setSize(window.innerWidth, window.innerHeight),
        V.setSize(window.innerWidth, window.innerHeight));
    }));
  const _ = () => {
    const h = je.getActiveShard(),
      v = h && !a.some((c) => c.shard === h),
      w = n.getActiveGrowthPlatform();
    a.forEach((c) => {
      h && !v && c === w ? c.ring.showDetails() : c.ring.hideDetails();
    });
  };
  (je.onActiveShardChange(_), n.onActiveGrowthPlatformChange(_), l());
}, 0);
