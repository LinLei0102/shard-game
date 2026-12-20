var Xt = Object.defineProperty;
var Yt = (o, t, e) =>
  t in o
    ? Xt(o, t, { enumerable: !0, configurable: !0, writable: !0, value: e })
    : (o[t] = e);
var h = (o, t, e) => Yt(o, typeof t != "symbol" ? t + "" : t, e);
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const n of document.querySelectorAll('link[rel="modulepreload"]')) s(n);
  new MutationObserver((n) => {
    for (const i of n)
      if (i.type === "childList")
        for (const c of i.addedNodes)
          c.tagName === "LINK" && c.rel === "modulepreload" && s(c);
  }).observe(document, { childList: !0, subtree: !0 });
  function e(n) {
    const i = {};
    return (
      n.integrity && (i.integrity = n.integrity),
      n.referrerPolicy && (i.referrerPolicy = n.referrerPolicy),
      n.crossOrigin === "use-credentials"
        ? (i.credentials = "include")
        : n.crossOrigin === "anonymous"
          ? (i.credentials = "omit")
          : (i.credentials = "same-origin"),
      i
    );
  }
  function s(n) {
    if (n.ep) return;
    n.ep = !0;
    const i = e(n);
    fetch(n.href, i);
  }
})();
function zt(o) {
  return o && o.__esModule && Object.prototype.hasOwnProperty.call(o, "default")
    ? o.default
    : o;
}
var et = { exports: {} },
  W = {},
  rt = { exports: {} },
  l = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Pt;
function Qt() {
  if (Pt) return l;
  Pt = 1;
  var o = Symbol.for("react.element"),
    t = Symbol.for("react.portal"),
    e = Symbol.for("react.fragment"),
    s = Symbol.for("react.strict_mode"),
    n = Symbol.for("react.profiler"),
    i = Symbol.for("react.provider"),
    c = Symbol.for("react.context"),
    p = Symbol.for("react.forward_ref"),
    u = Symbol.for("react.suspense"),
    f = Symbol.for("react.memo"),
    S = Symbol.for("react.lazy"),
    C = Symbol.iterator;
  function R(r) {
    return r === null || typeof r != "object"
      ? null
      : ((r = (C && r[C]) || r["@@iterator"]),
        typeof r == "function" ? r : null);
  }
  var T = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    G = Object.assign,
    L = {};
  function P(r, a, g) {
    ((this.props = r),
      (this.context = a),
      (this.refs = L),
      (this.updater = g || T));
  }
  ((P.prototype.isReactComponent = {}),
    (P.prototype.setState = function (r, a) {
      if (typeof r != "object" && typeof r != "function" && r != null)
        throw Error(
          "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, r, a, "setState");
    }),
    (P.prototype.forceUpdate = function (r) {
      this.updater.enqueueForceUpdate(this, r, "forceUpdate");
    }));
  function K() {}
  K.prototype = P.prototype;
  function Y(r, a, g) {
    ((this.props = r),
      (this.context = a),
      (this.refs = L),
      (this.updater = g || T));
  }
  var z = (Y.prototype = new K());
  ((z.constructor = Y), G(z, P.prototype), (z.isPureReactComponent = !0));
  var At = Array.isArray,
    Ut = Object.prototype.hasOwnProperty,
    Q = { current: null },
    Ct = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Et(r, a, g) {
    var _,
      m = {},
      y = null,
      A = null;
    if (a != null)
      for (_ in (a.ref !== void 0 && (A = a.ref),
      a.key !== void 0 && (y = "" + a.key),
      a))
        Ut.call(a, _) && !Ct.hasOwnProperty(_) && (m[_] = a[_]);
    var w = arguments.length - 2;
    if (w === 1) m.children = g;
    else if (1 < w) {
      for (var b = Array(w), k = 0; k < w; k++) b[k] = arguments[k + 2];
      m.children = b;
    }
    if (r && r.defaultProps)
      for (_ in ((w = r.defaultProps), w)) m[_] === void 0 && (m[_] = w[_]);
    return {
      $$typeof: o,
      type: r,
      key: y,
      ref: A,
      props: m,
      _owner: Q.current,
    };
  }
  function $t(r, a) {
    return {
      $$typeof: o,
      type: r.type,
      key: a,
      ref: r.ref,
      props: r.props,
      _owner: r._owner,
    };
  }
  function Z(r) {
    return typeof r == "object" && r !== null && r.$$typeof === o;
  }
  function Ft(r) {
    var a = { "=": "=0", ":": "=2" };
    return (
      "$" +
      r.replace(/[=:]/g, function (g) {
        return a[g];
      })
    );
  }
  var xt = /\/+/g;
  function tt(r, a) {
    return typeof r == "object" && r !== null && r.key != null
      ? Ft("" + r.key)
      : a.toString(36);
  }
  function j(r, a, g, _, m) {
    var y = typeof r;
    (y === "undefined" || y === "boolean") && (r = null);
    var A = !1;
    if (r === null) A = !0;
    else
      switch (y) {
        case "string":
        case "number":
          A = !0;
          break;
        case "object":
          switch (r.$$typeof) {
            case o:
            case t:
              A = !0;
          }
      }
    if (A)
      return (
        (A = r),
        (m = m(A)),
        (r = _ === "" ? "." + tt(A, 0) : _),
        At(m)
          ? ((g = ""),
            r != null && (g = r.replace(xt, "$&/") + "/"),
            j(m, a, g, "", function (k) {
              return k;
            }))
          : m != null &&
            (Z(m) &&
              (m = $t(
                m,
                g +
                  (!m.key || (A && A.key === m.key)
                    ? ""
                    : ("" + m.key).replace(xt, "$&/") + "/") +
                  r,
              )),
            a.push(m)),
        1
      );
    if (((A = 0), (_ = _ === "" ? "." : _ + ":"), At(r)))
      for (var w = 0; w < r.length; w++) {
        y = r[w];
        var b = _ + tt(y, w);
        A += j(y, a, g, b, m);
      }
    else if (((b = R(r)), typeof b == "function"))
      for (r = b.call(r), w = 0; !(y = r.next()).done;)
        ((y = y.value), (b = _ + tt(y, w++)), (A += j(y, a, g, b, m)));
    else if (y === "object")
      throw (
        (a = String(r)),
        Error(
          "Objects are not valid as a React child (found: " +
            (a === "[object Object]"
              ? "object with keys {" + Object.keys(r).join(", ") + "}"
              : a) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    return A;
  }
  function $(r, a, g) {
    if (r == null) return r;
    var _ = [],
      m = 0;
    return (
      j(r, _, "", "", function (y) {
        return a.call(g, y, m++);
      }),
      _
    );
  }
  function qt(r) {
    if (r._status === -1) {
      var a = r._result;
      ((a = a()),
        a.then(
          function (g) {
            (r._status === 0 || r._status === -1) &&
              ((r._status = 1), (r._result = g));
          },
          function (g) {
            (r._status === 0 || r._status === -1) &&
              ((r._status = 2), (r._result = g));
          },
        ),
        r._status === -1 && ((r._status = 0), (r._result = a)));
    }
    if (r._status === 1) return r._result.default;
    throw r._result;
  }
  var E = { current: null },
    F = { transition: null },
    Jt = {
      ReactCurrentDispatcher: E,
      ReactCurrentBatchConfig: F,
      ReactCurrentOwner: Q,
    };
  function It() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return (
    (l.Children = {
      map: $,
      forEach: function (r, a, g) {
        $(
          r,
          function () {
            a.apply(this, arguments);
          },
          g,
        );
      },
      count: function (r) {
        var a = 0;
        return (
          $(r, function () {
            a++;
          }),
          a
        );
      },
      toArray: function (r) {
        return (
          $(r, function (a) {
            return a;
          }) || []
        );
      },
      only: function (r) {
        if (!Z(r))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return r;
      },
    }),
    (l.Component = P),
    (l.Fragment = e),
    (l.Profiler = n),
    (l.PureComponent = Y),
    (l.StrictMode = s),
    (l.Suspense = u),
    (l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Jt),
    (l.act = It),
    (l.cloneElement = function (r, a, g) {
      if (r == null)
        throw Error(
          "React.cloneElement(...): The argument must be a React element, but you passed " +
            r +
            ".",
        );
      var _ = G({}, r.props),
        m = r.key,
        y = r.ref,
        A = r._owner;
      if (a != null) {
        if (
          (a.ref !== void 0 && ((y = a.ref), (A = Q.current)),
          a.key !== void 0 && (m = "" + a.key),
          r.type && r.type.defaultProps)
        )
          var w = r.type.defaultProps;
        for (b in a)
          Ut.call(a, b) &&
            !Ct.hasOwnProperty(b) &&
            (_[b] = a[b] === void 0 && w !== void 0 ? w[b] : a[b]);
      }
      var b = arguments.length - 2;
      if (b === 1) _.children = g;
      else if (1 < b) {
        w = Array(b);
        for (var k = 0; k < b; k++) w[k] = arguments[k + 2];
        _.children = w;
      }
      return { $$typeof: o, type: r.type, key: m, ref: y, props: _, _owner: A };
    }),
    (l.createContext = function (r) {
      return (
        (r = {
          $$typeof: c,
          _currentValue: r,
          _currentValue2: r,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null,
        }),
        (r.Provider = { $$typeof: i, _context: r }),
        (r.Consumer = r)
      );
    }),
    (l.createElement = Et),
    (l.createFactory = function (r) {
      var a = Et.bind(null, r);
      return ((a.type = r), a);
    }),
    (l.createRef = function () {
      return { current: null };
    }),
    (l.forwardRef = function (r) {
      return { $$typeof: p, render: r };
    }),
    (l.isValidElement = Z),
    (l.lazy = function (r) {
      return { $$typeof: S, _payload: { _status: -1, _result: r }, _init: qt };
    }),
    (l.memo = function (r, a) {
      return { $$typeof: f, type: r, compare: a === void 0 ? null : a };
    }),
    (l.startTransition = function (r) {
      var a = F.transition;
      F.transition = {};
      try {
        r();
      } finally {
        F.transition = a;
      }
    }),
    (l.unstable_act = It),
    (l.useCallback = function (r, a) {
      return E.current.useCallback(r, a);
    }),
    (l.useContext = function (r) {
      return E.current.useContext(r);
    }),
    (l.useDebugValue = function () {}),
    (l.useDeferredValue = function (r) {
      return E.current.useDeferredValue(r);
    }),
    (l.useEffect = function (r, a) {
      return E.current.useEffect(r, a);
    }),
    (l.useId = function () {
      return E.current.useId();
    }),
    (l.useImperativeHandle = function (r, a, g) {
      return E.current.useImperativeHandle(r, a, g);
    }),
    (l.useInsertionEffect = function (r, a) {
      return E.current.useInsertionEffect(r, a);
    }),
    (l.useLayoutEffect = function (r, a) {
      return E.current.useLayoutEffect(r, a);
    }),
    (l.useMemo = function (r, a) {
      return E.current.useMemo(r, a);
    }),
    (l.useReducer = function (r, a, g) {
      return E.current.useReducer(r, a, g);
    }),
    (l.useRef = function (r) {
      return E.current.useRef(r);
    }),
    (l.useState = function (r) {
      return E.current.useState(r);
    }),
    (l.useSyncExternalStore = function (r, a, g) {
      return E.current.useSyncExternalStore(r, a, g);
    }),
    (l.useTransition = function () {
      return E.current.useTransition();
    }),
    (l.version = "18.3.1"),
    l
  );
}
var Rt;
function Wt() {
  return (Rt || ((Rt = 1), (rt.exports = Qt())), rt.exports);
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var kt;
function Zt() {
  if (kt) return W;
  kt = 1;
  var o = Wt(),
    t = Symbol.for("react.element"),
    e = Symbol.for("react.fragment"),
    s = Object.prototype.hasOwnProperty,
    n = o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    i = { key: !0, ref: !0, __self: !0, __source: !0 };
  function c(p, u, f) {
    var S,
      C = {},
      R = null,
      T = null;
    (f !== void 0 && (R = "" + f),
      u.key !== void 0 && (R = "" + u.key),
      u.ref !== void 0 && (T = u.ref));
    for (S in u) s.call(u, S) && !i.hasOwnProperty(S) && (C[S] = u[S]);
    if (p && p.defaultProps)
      for (S in ((u = p.defaultProps), u)) C[S] === void 0 && (C[S] = u[S]);
    return {
      $$typeof: t,
      type: p,
      key: R,
      ref: T,
      props: C,
      _owner: n.current,
    };
  }
  return ((W.Fragment = e), (W.jsx = c), (W.jsxs = c), W);
}
var Ot;
function te() {
  return (Ot || ((Ot = 1), (et.exports = Zt())), et.exports);
}
var B = te(),
  ee = Wt();
const _e = zt(ee);
function be({ children: o, variant: t, className: e = "", style: s }) {
  const n = ["text--" + t, e].filter(Boolean).join(" ");
  return B.jsx("span", { className: n, style: s, children: o });
}
function ye({
  onClick: o,
  onMouseDown: t,
  onMouseUp: e,
  onMouseLeave: s,
  onTouchStart: n,
  onTouchEnd: i,
  children: c,
  href: p,
  bordered: u = !1,
  active: f = !1,
  disabled: S = !1,
  inert: C = !1,
  size: R = "default",
  variant: T,
  style: G,
  className: L = "",
}) {
  const P = [
    "button",
    u ? "button--bordered" : "",
    f ? "button--active" : "",
    S ? "button--disabled" : "",
    C ? "button--inert" : "",
    R !== "default" ? `button--${R}` : "",
    T ? `button--${T}` : "",
    L,
  ]
    .filter(Boolean)
    .join(" ");
  return p
    ? B.jsxs("a", {
        href: p,
        className: P,
        style: G,
        children: [B.jsx("div", { className: "button__coverage" }), c],
      })
    : B.jsxs("button", {
        className: P,
        onClick: S ? void 0 : o,
        onMouseDown: S ? void 0 : t,
        onMouseUp: S ? void 0 : e,
        onMouseLeave: S ? void 0 : s,
        onTouchStart: S ? void 0 : n,
        onTouchEnd: S ? void 0 : i,
        onContextMenu: (K) => K.preventDefault(),
        disabled: S,
        style: G,
        children: [B.jsx("div", { className: "button__coverage" }), c],
      });
}
const st = "shard_",
  re = [
    "currency",
    "upgrades",
    "stats",
    "session",
    "onboarding",
    "onboarding-stats",
    "ui-visibility",
    "persistent-popups",
    "simulator",
    "rates",
  ];
class se {
  save(t, e) {
    localStorage.setItem(`${st}${t}`, JSON.stringify(e));
  }
  load(t) {
    const e = localStorage.getItem(`${st}${t}`);
    if (e === null) return null;
    try {
      return JSON.parse(e);
    } catch {
      return null;
    }
  }
  clear(t) {
    localStorage.removeItem(`${st}${t}`);
  }
  clearAll() {
    (this.clearAllSilent(), window.location.reload());
  }
  clearAllSilent() {
    re.forEach((t) => this.clear(t));
  }
}
const U = new se();
var q = ((o) => (
  (o.BoostKicks = "boostKicks"),
  (o.ManualKicks = "manualKicks"),
  (o.AutoKicks = "autoKicks"),
  (o.ManualCollections = "manualCollections"),
  (o.AutoCollections = "autoCollections"),
  (o.TotalShardsCollected = "totalShardsCollected"),
  (o.TotalShardValue = "totalShardValue"),
  (o.UpgradesPurchased = "upgradesPurchased"),
  (o.UpgradePurchaseValue = "upgradePurchaseValue"),
  (o.ShardEarned = "shardEarned"),
  (o.SparkleEarned = "sparkleEarned"),
  (o.BonkEarned = "bonkEarned"),
  (o.ExplodedShardValue = "explodedShardValue"),
  o
))(q || {});
const ot = {
    boostKicks: 0,
    manualKicks: 0,
    autoKicks: 0,
    manualCollections: 0,
    autoCollections: 0,
    totalShardsCollected: 0,
    totalShardValue: 0,
    upgradesPurchased: 0,
    upgradePurchaseValue: 0,
    shardEarned: 0,
    sparkleEarned: 0,
    bonkEarned: 0,
    explodedShardValue: 0,
  },
  we = {
    boostKicks: "Boost Kicks",
    manualKicks: "Manual Complete Kicks",
    autoKicks: "Auto Complete Kicks",
    manualCollections: "Shards Manually Collected",
    autoCollections: "Shards Auto Collected",
    totalShardsCollected: "Total Shards Collected",
    totalShardValue: "Total Shard Value",
    upgradesPurchased: "Upgrades Purchased",
    upgradePurchaseValue: "Upgrade Purchase Value",
    shardEarned: "Shard Earned",
    sparkleEarned: "Sparkle Earned",
    bonkEarned: "Bonk Earned",
    explodedShardValue: "Exploded Shard Value",
  },
  nt = "stats";
class oe {
  constructor() {
    h(this, "_counts", { ...ot });
    h(this, "_subscribers", new Set());
  }
  load() {
    const t = U.load(nt);
    t && (this._counts = { ...ot, ...t });
  }
  save() {
    U.save(nt, this._counts);
  }
  get(t) {
    return this._counts[t];
  }
  getAll() {
    return { ...this._counts };
  }
  increment(t, e = 1) {
    ((this._counts[t] = parseFloat((this._counts[t] + e).toFixed(2))),
      this.save(),
      this._notify());
  }
  reset() {
    ((this._counts = { ...ot }), U.clear(nt), this._notify());
  }
  onChange(t) {
    return (this._subscribers.add(t), () => this._subscribers.delete(t));
  }
  _notify() {
    this._subscribers.forEach((t) => t(this.getAll()));
  }
}
const wt = new oe();
wt.load();
var V = ((o) => (
  (o.Shard = "shard"),
  (o.Sparkle = "sparkle"),
  (o.Bonk = "bonk"),
  o
))(V || {});
const ne = {
    shard: q.ShardEarned,
    sparkle: q.SparkleEarned,
    bonk: q.BonkEarned,
  },
  at = {
    shard: { name: "Shard", icon: "§", decimals: 2 },
    sparkle: { name: "Sparkle", icon: "¤", decimals: 0 },
    bonk: { name: "Bonk", icon: "ß", decimals: 0 },
  };
class Tt {
  constructor(t) {
    h(this, "amounts");
    h(this, "subscribers");
    ((this.amounts = new Map()),
      (this.subscribers = new Set()),
      this.amounts.set("shard", (t == null ? void 0 : t.shard) ?? 0),
      this.amounts.set("sparkle", (t == null ? void 0 : t.sparkle) ?? 0),
      this.amounts.set("bonk", (t == null ? void 0 : t.bonk) ?? 0));
  }
  add(t, e) {
    if (e <= 0) return this.get(t);
    const s = this.amounts.get(t) || 0,
      n = this.roundValue(t, s + e);
    return (
      this.amounts.set(t, n),
      this.notifySubscribers(t, n),
      wt.increment(ne[t], e),
      n
    );
  }
  subtract(t, e) {
    if (e <= 0) return this.get(t);
    const s = this.amounts.get(t) || 0,
      n = this.roundValue(t, Math.max(0, s - e));
    return (this.amounts.set(t, n), this.notifySubscribers(t, n), n);
  }
  get(t) {
    return this.amounts.get(t) || 0;
  }
  reset(t, e = 0) {
    const s = this.roundValue(t, Math.max(0, e));
    return (this.amounts.set(t, s), this.notifySubscribers(t, s), s);
  }
  getMetadata(t) {
    return at[t];
  }
  getShardIcon() {
    return at.shard.icon;
  }
  getAll() {
    return new Map(this.amounts);
  }
  onChange(t) {
    return (
      this.subscribers.add(t),
      () => {
        this.subscribers.delete(t);
      }
    );
  }
  roundValue(t, e) {
    const s = at[t].decimals;
    if (s === 0) return Math.round(e);
    const n = Math.pow(10, s);
    return Math.round(e * n) / n;
  }
  notifySubscribers(t, e) {
    this.subscribers.forEach((s) => s(t, e));
  }
}
const x = {
  Global: { AutoKick: "autoKick", AutoCollect: "autoCollect" },
  GrowthPlatform: {
    ShardWidth: "shardWidth",
    ShardHeight: "shardHeight",
    ShardGrowthRate: "shardGrowthRate",
    ShardDensity: "shardDensity",
    Max: "maxGrowthPlatforms",
    Active: "activeGrowthPlatforms",
  },
  Ship: {
    GrabberSpeed: "grabberSpeed",
    ShipTopSpeed: "shipTopSpeed",
    ShipAcceleration: "shipAcceleration",
    GrabberCount: "grabberCount",
  },
};
class ae {
  constructor(t, e) {
    h(this, "_states");
    h(this, "_catalog");
    if (
      ((this._catalog = new Map(t.map((s) => [s.id, s]))),
      (this._states = new Map(
        t.map((s) => [s.id, { unlocked: 0, active: 0 }]),
      )),
      e)
    ) {
      for (const [s, n] of Object.entries(e))
        if (this._catalog.has(s)) {
          const i = this._clamp(s, n.unlocked),
            c = Math.min(i, this._clamp(s, n.active));
          this._states.set(s, { unlocked: i, active: c });
        }
    }
  }
  getUnlocked(t) {
    var e;
    return ((e = this._states.get(t)) == null ? void 0 : e.unlocked) ?? 0;
  }
  getActive(t) {
    var e;
    return ((e = this._states.get(t)) == null ? void 0 : e.active) ?? 0;
  }
  getAll() {
    return this._states;
  }
  purchase(t) {
    const e = this._states.get(t);
    e && (e.unlocked = this._clamp(t, e.unlocked + 1));
  }
  setActive(t, e) {
    const s = this._states.get(t);
    s && (s.active = Math.min(s.unlocked, this._clamp(t, e)));
  }
  reset() {
    for (const [t] of this._catalog.entries())
      this._states.set(t, { unlocked: 0, active: 0 });
  }
  _clamp(t, e) {
    const s = this._catalog.get(t).maxLevel;
    return Math.min(s, Math.max(0, e));
  }
}
const ve = 1,
  Ae = 10,
  ie = [
    { name: "coreWidth", label: "Core Width", steps: 10, min: 1, max: 2.5 },
    { name: "coreHeight", label: "Core Height", steps: 10, min: 5, max: 12.5 },
    { name: "growthRate", label: "Growth Rate", steps: 10, min: 1, max: 10 },
    {
      name: "coreComplexity",
      label: "Core Complexity",
      steps: 10,
      min: 0,
      max: 10,
    },
    { name: "coreNodeSize", label: "Core Node Size", steps: 5, min: 0, max: 5 },
    { name: "branchCount", label: "Branch Count", steps: 10, min: 0, max: 10 },
    {
      name: "branchSegments",
      label: "Branch Segments",
      steps: 5,
      min: 0,
      max: 5,
    },
    { name: "branchLength", label: "Branch Length", steps: 9, min: 1, max: 10 },
    { name: "twigCount", label: "Twig Count", steps: 5, min: 0, max: 5 },
    { name: "twigAngle", label: "Twig Angle", steps: 9, min: 0, max: 90 },
    {
      name: "twigRotation",
      label: "Twig Rotation",
      steps: 12,
      min: 0,
      max: 360,
    },
    {
      name: "twigRecursion",
      label: "Twig Recursion",
      steps: 5,
      min: 0,
      max: 5,
    },
    {
      name: "maxComplexity",
      label: "Max Complexity",
      steps: 10,
      min: 0,
      max: 5e3,
    },
  ];
var d = ((o) => (
  (o.Shard = "Shard"),
  (o.Ship = "Ship"),
  (o.Outpost = "Outpost"),
  o
))(d || {});
const N = {
    [d.Shard]: [1, 5, 10, 20],
    [d.Ship]: [1, 2, 5, 10, 30],
    [d.Outpost]: [1, 3, 10],
  },
  it = 100,
  Bt = {
    [d.Shard]: N[d.Shard].map((o, t) => (t === 0 ? 0 : o * it)),
    [d.Ship]: N[d.Ship].map((o, t) => (t === 0 ? 0 : o * it)),
    [d.Outpost]: N[d.Outpost].map((o, t) => (t === 0 ? 0 : o * it)),
  };
function ct(o) {
  var t;
  return ((t = ie.find((e) => e.name === o)) == null ? void 0 : t.steps) ?? 1;
}
const vt = [
    {
      id: x.Global.AutoKick,
      type: "toggle",
      category: "global",
      subcategory: "automation",
      name: "Auto Kick",
      description: "Automatically kicks the shard when growth is complete.",
      maxLevel: 1,
      price: 100,
    },
    {
      id: x.Global.AutoCollect,
      type: "toggle",
      category: "global",
      subcategory: "automation",
      name: "Auto Collect",
      description: "Automatically collects shards from the moon.",
      maxLevel: 1,
      price: 50,
    },
  ],
  Nt = [
    {
      id: x.GrowthPlatform.ShardGrowthRate,
      type: "slider",
      category: "growth_platform",
      subcategory: "geometry",
      name: "Growth Rate",
      description: "Increases the speed at which the shard grows.",
      maxLevel: ct("growthRate"),
      price: (o) => 10 * o ** 2,
    },
    {
      id: x.GrowthPlatform.ShardDensity,
      type: "slider",
      category: "growth_platform",
      subcategory: "geometry",
      name: "Shard Density",
      description:
        "Increases the opacity and solidity of the hardened shard crystal.",
      maxLevel: 10,
      price: (o) => Math.round(10 * Math.sqrt(o)),
      valueFn: (o) => 0.4 + (o / 10) * 0.6,
    },
    {
      id: x.GrowthPlatform.ShardWidth,
      type: "slider",
      category: "growth_platform",
      subcategory: "geometry",
      name: "Shard Width",
      description: "Increases the width of the shard core.",
      maxLevel: ct("coreWidth"),
      price: (o) => 10 * o ** 2,
    },
    {
      id: x.GrowthPlatform.ShardHeight,
      type: "slider",
      category: "growth_platform",
      subcategory: "geometry",
      name: "Shard Height",
      description: "Increases the height of the shard core.",
      maxLevel: ct("coreHeight"),
      price: (o) => 10 * o ** 2,
    },
  ],
  Vt = [
    {
      id: x.Ship.GrabberSpeed,
      type: "level-select",
      category: "ship",
      subcategory: "automation",
      name: "Grabber Speed",
      description:
        "Increases the speed at which the grabber lowers and raises.",
      values: [2.5, 5, 10, 20, 30, 40, 60],
      get maxLevel() {
        return this.values.length - 1;
      },
      price: [10, 50, 100, 250, 500, 1e3],
    },
    {
      id: x.Ship.ShipTopSpeed,
      type: "level-select",
      category: "ship",
      subcategory: "automation",
      name: "Ship Top Speed",
      description: "Increases the maximum flight speed of the collector ship.",
      values: [15, 40, 80, 140, 250, 500, 750, 1e3],
      get maxLevel() {
        return this.values.length - 1;
      },
      price: [100, 200, 300, 400, 500, 600, 700],
    },
    {
      id: x.Ship.ShipAcceleration,
      type: "level-select",
      category: "ship",
      subcategory: "automation",
      name: "Ship Acceleration",
      description:
        "Increases how quickly the collector ship reaches top speed.",
      values: [8, 20, 40, 70, 100, 200, 300, 400],
      get maxLevel() {
        return this.values.length - 1;
      },
      price: [100, 200, 300, 400, 500, 600, 700],
    },
    {
      id: x.Ship.GrabberCount,
      type: "level-select",
      category: "ship",
      subcategory: "automation",
      name: "Grabber Count",
      description: "Adds additional grabbers to the collector ship.",
      values: [1, 2, 3],
      get maxLevel() {
        return this.values.length - 1;
      },
      startingLevel: 1,
      price: [500, 1e3],
    },
  ],
  ce = [],
  he = [...vt, ...Nt, ...Vt, ...ce];
function ht(o, t) {
  var s, n;
  const e = he.find((i) => i.id === o);
  return e != null && e.valueFn
    ? e.valueFn(t)
    : (((s = e == null ? void 0 : e.values) == null ? void 0 : s[t]) ??
        ((n = e == null ? void 0 : e.values) == null ? void 0 : n[0]) ??
        0);
}
class Lt extends ae {
  constructor(t) {
    super(vt, t);
  }
  autoKickActive() {
    return this.getActive(x.Global.AutoKick) === 1;
  }
  autoCollectActive() {
    return this.getActive(x.Global.AutoCollect) === 1;
  }
}
function M(o) {
  return {
    unlocked: (o == null ? void 0 : o.unlocked) ?? 0,
    active: (o == null ? void 0 : o.active) ?? 0,
  };
}
class ut {
  constructor(t) {
    h(this, "shardWidth");
    h(this, "shardHeight");
    h(this, "shardGrowthRate");
    h(this, "shardDensity");
    ((this.shardWidth = M(t == null ? void 0 : t.shardWidth)),
      (this.shardHeight = M(t == null ? void 0 : t.shardHeight)),
      (this.shardGrowthRate = M(t == null ? void 0 : t.shardGrowthRate)),
      (this.shardDensity = M(t == null ? void 0 : t.shardDensity)));
  }
  reset() {
    ((this.shardWidth = M()),
      (this.shardHeight = M()),
      (this.shardGrowthRate = M()),
      (this.shardDensity = M()));
  }
  toJSON() {
    return {
      shardWidth: this.shardWidth,
      shardHeight: this.shardHeight,
      shardGrowthRate: this.shardGrowthRate,
      shardDensity: this.shardDensity,
    };
  }
}
function D(o) {
  return {
    unlocked: (o == null ? void 0 : o.unlocked) ?? 0,
    active: (o == null ? void 0 : o.active) ?? 0,
  };
}
class lt {
  constructor(t) {
    h(this, "grabberSpeed");
    h(this, "shipTopSpeed");
    h(this, "shipAcceleration");
    h(this, "grabberCount");
    ((this.grabberSpeed = D(t == null ? void 0 : t.grabberSpeed)),
      (this.shipTopSpeed = D(t == null ? void 0 : t.shipTopSpeed)),
      (this.shipAcceleration = D(t == null ? void 0 : t.shipAcceleration)),
      (this.grabberCount = D(t == null ? void 0 : t.grabberCount)));
  }
  reset() {
    ((this.grabberSpeed = D()),
      (this.shipTopSpeed = D()),
      (this.shipAcceleration = D()),
      (this.grabberCount = D()));
  }
  toJSON() {
    return {
      grabberSpeed: this.grabberSpeed,
      shipTopSpeed: this.shipTopSpeed,
      shipAcceleration: this.shipAcceleration,
      grabberCount: this.grabberCount,
    };
  }
}
class dt {
  constructor(t) {}
  reset() {}
  toJSON() {
    return {};
  }
}
let bt = null;
function Ue(o) {
  bt = o;
}
function ue() {
  if (!bt) throw new Error("No active SpaceEnvironment");
  return bt;
}
const Ce = 2e3,
  Ee = 1500,
  xe = 800,
  X = 1,
  Ie = 500 * X,
  Pe = 100 * X,
  Re = 25 * X,
  ke = 20,
  Oe = 100,
  Te = 0.5,
  Le = 1,
  Me = 20,
  De = 2,
  Ge = 0.5,
  Ke = 100,
  He = 300,
  We = 25,
  Be = 3334e-8 / X,
  Mt = 0.85,
  Ne = 200,
  O = ["ShardWidth", "ShardHeight", "ShardDensity"],
  H = 11,
  I = 100,
  pt = 10,
  Dt = "calibration",
  Ve = 3;
function Gt() {
  return {
    ShardWidth: Array(H).fill(0),
    ShardHeight: Array(H).fill(0),
    ShardDensity: Array(H).fill(0),
  };
}
class le {
  constructor() {
    h(this, "matrix");
    h(this, "_changeSubscribers", new Set());
    this.matrix = this.load();
  }
  onChange(t) {
    return (
      this._changeSubscribers.add(t),
      () => this._changeSubscribers.delete(t)
    );
  }
  addCalibration(t) {
    for (const e of O) this.applyRolloff(e, t);
    this.save();
  }
  addBoostCalibration(t) {
    var u, f, S;
    const e = this._activeInstanceIndex(),
      s = {
        ShardWidth:
          ((u = v.growthPlatformUpgrades[e]) == null
            ? void 0
            : u.shardWidth.active) ?? 0,
        ShardHeight:
          ((f = v.growthPlatformUpgrades[e]) == null
            ? void 0
            : f.shardHeight.active) ?? 0,
        ShardDensity:
          ((S = v.growthPlatformUpgrades[e]) == null
            ? void 0
            : S.shardDensity.active) ?? 0,
      },
      n = t * I * O.length,
      i = {
        ShardWidth: I - (this.matrix.ShardWidth[s.ShardWidth] ?? 0),
        ShardHeight: I - (this.matrix.ShardHeight[s.ShardHeight] ?? 0),
        ShardDensity: I - (this.matrix.ShardDensity[s.ShardDensity] ?? 0),
      },
      c = i.ShardWidth + i.ShardHeight + i.ShardDensity;
    if (c <= 0) {
      this.save();
      return;
    }
    const p = {
      ShardWidth: n * (i.ShardWidth / c),
      ShardHeight: n * (i.ShardHeight / c),
      ShardDensity: n * (i.ShardDensity / c),
    };
    for (const C of O) {
      if (i[C] <= 0) continue;
      const R = s[C],
        T = this.matrix[C][R] ?? 0,
        G = Math.min(I, T + p[C]);
      for (let L = 0; L < H; L++) {
        const P = Math.abs(L - R);
        if (P > 2) continue;
        const K = G - P * I * 0.2;
        K > (this.matrix[C][L] ?? 0) &&
          (this.matrix[C][L] = Math.min(I, Math.max(0, K)));
      }
    }
    this.save();
  }
  addCalibrationForCurrentLevels() {
    var s, n, i;
    const t = this._activeInstanceIndex(),
      e = {
        ShardWidth:
          ((s = v.growthPlatformUpgrades[t]) == null
            ? void 0
            : s.shardWidth.active) ?? 0,
        ShardHeight:
          ((n = v.growthPlatformUpgrades[t]) == null
            ? void 0
            : n.shardHeight.active) ?? 0,
        ShardDensity:
          ((i = v.growthPlatformUpgrades[t]) == null
            ? void 0
            : i.shardDensity.active) ?? 0,
      };
    for (const c of O) {
      const p = e[c];
      (this.matrix[c][p] ?? 0) >= I || this.applyRolloff(c, p);
    }
    this.save();
  }
  getMatrix() {
    return this.matrix;
  }
  getRow(t) {
    return [...this.matrix[t]];
  }
  getValue(t, e) {
    return this.matrix[t][e] ?? 0;
  }
  getCalibrationDelta() {
    var n, i, c;
    const t = this._activeInstanceIndex(),
      e = {
        ShardWidth:
          ((n = v.growthPlatformUpgrades[t]) == null
            ? void 0
            : n.shardWidth.active) ?? 0,
        ShardHeight:
          ((i = v.growthPlatformUpgrades[t]) == null
            ? void 0
            : i.shardHeight.active) ?? 0,
        ShardDensity:
          ((c = v.growthPlatformUpgrades[t]) == null
            ? void 0
            : c.shardDensity.active) ?? 0,
      };
    return (
      O.filter((p) => (this.matrix[p][e[p]] ?? 0) < I).length / O.length / I
    );
  }
  getCalibrationForInstance(t) {
    var n, i, c;
    const e = {
      ShardWidth:
        ((n = v.growthPlatformUpgrades[t]) == null
          ? void 0
          : n.shardWidth.active) ?? 0,
      ShardHeight:
        ((i = v.growthPlatformUpgrades[t]) == null
          ? void 0
          : i.shardHeight.active) ?? 0,
      ShardDensity:
        ((c = v.growthPlatformUpgrades[t]) == null
          ? void 0
          : c.shardDensity.active) ?? 0,
    };
    return O.reduce((p, u) => p + this.getValue(u, e[u]), 0) / O.length / I;
  }
  getCurrentCalibration() {
    return this.getCalibrationForInstance(this._activeInstanceIndex());
  }
  getMinCalibration() {
    const t = v.growthPlatformUpgrades.length;
    if (t === 0) return 0;
    let e = 1 / 0;
    for (let s = 0; s < t; s++)
      e = Math.min(e, this.getCalibrationForInstance(s));
    return e;
  }
  reset() {
    ((this.matrix = Gt()), this.save());
  }
  removeCalibrationForCurrentLevels() {
    var s, n, i;
    const t = this._activeInstanceIndex(),
      e = {
        ShardWidth:
          ((s = v.growthPlatformUpgrades[t]) == null
            ? void 0
            : s.shardWidth.active) ?? 0,
        ShardHeight:
          ((n = v.growthPlatformUpgrades[t]) == null
            ? void 0
            : n.shardHeight.active) ?? 0,
        ShardDensity:
          ((i = v.growthPlatformUpgrades[t]) == null
            ? void 0
            : i.shardDensity.active) ?? 0,
      };
    for (const c of O) {
      const p = e[c];
      (this.matrix[c][p] ?? 0) <= 0 || this.applyRolloffDown(c, p);
    }
    this.save();
  }
  applyRolloff(t, e) {
    const s = this.matrix[t],
      n = s[e] ?? 0;
    for (let i = 0; i < H; i++) {
      const c = Math.abs(i - e);
      if (c > 2) continue;
      const p = n + pt - c * pt * 2;
      p > 0 && (s[i] ?? 0) < p && (s[i] = Math.min(I, p));
    }
  }
  applyRolloffDown(t, e) {
    const s = this.matrix[t];
    for (let n = 0; n < H; n++)
      Math.abs(n - e) > 2 || (s[n] = Math.max(0, (s[n] ?? 0) - pt * 2));
  }
  _activeInstanceIndex() {
    var t;
    return (
      ((t = ue().getActiveGrowthPlatform()) == null
        ? void 0
        : t.instanceIndex) ?? 0
    );
  }
  save() {
    (U.save(Dt, this.matrix),
      this.checkAutoKickThreshold(),
      this._changeSubscribers.forEach((t) => t()));
  }
  isAutoKickAllowed(t) {
    const e = t ?? v.growthPlatformUpgrades;
    return e.length === 0
      ? !0
      : e.every((s) => {
          const n = {
            ShardWidth: s.shardWidth.active,
            ShardHeight: s.shardHeight.active,
            ShardDensity: s.shardDensity.active,
          };
          return (
            O.reduce((c, p) => c + this.getValue(p, n[p]), 0) / O.length / I >=
            Mt
          );
        });
  }
  checkAutoKickThreshold() {
    (v.growthPlatformUpgrades.some(
      (e, s) => this.getCalibrationForInstance(s) < Mt,
    ) && v.disableAutoKick(),
      v.affordableCounts.recompute());
  }
  load() {
    const t = U.load(Dt),
      e = Gt();
    return !t || typeof t != "object"
      ? e
      : {
          ShardWidth: Array.isArray(t.ShardWidth) ? t.ShardWidth : e.ShardWidth,
          ShardHeight: Array.isArray(t.ShardHeight)
            ? t.ShardHeight
            : e.ShardHeight,
          ShardDensity: Array.isArray(t.ShardDensity)
            ? t.ShardDensity
            : e.ShardDensity,
        };
  }
}
const J = new le();
function jt(o, t) {
  const { price: e } = o;
  return typeof e == "function" ? e(t) : Array.isArray(e) ? (e[t - 1] ?? 0) : e;
}
function Kt(o, t, e, s, n) {
  var u;
  const i = t,
    c = N[s][e] ?? 1;
  let p = 0;
  for (const f of o) {
    const S = ((u = i[f.id]) == null ? void 0 : u.unlocked) ?? 0;
    S >= f.maxLevel || (n >= Math.round(jt(f, S + 1) * c) && p++);
  }
  return p;
}
class de {
  constructor(t, e, s, n, i) {
    h(this, "_counts");
    h(this, "_subscribers", new Set());
    h(this, "_gpInstances");
    h(this, "_shipInstances");
    h(this, "_outpostInstances");
    h(this, "_globalUpgrades");
    h(this, "_currency");
    ((this._currency = t),
      (this._gpInstances = e),
      (this._shipInstances = s),
      (this._outpostInstances = n),
      (this._globalUpgrades = i),
      (this._counts = this._compute()),
      t.onChange((c) => {
        c === V.Shard && this._recompute();
      }));
  }
  get() {
    return this._counts;
  }
  onChange(t) {
    return (this._subscribers.add(t), () => this._subscribers.delete(t));
  }
  recompute() {
    this._recompute();
  }
  _recompute() {
    ((this._counts = this._compute()),
      this._subscribers.forEach((t) => t(this._counts)));
  }
  _compute() {
    const t = this._currency.get(V.Shard),
      e = this._gpInstances.map((u, f) => Kt(Nt, u, f, d.Shard, t));
    this._appendUnlockSlot(e, d.Shard, t);
    const s = this._shipInstances.map((u, f) => Kt(Vt, u, f, d.Ship, t));
    this._appendUnlockSlot(s, d.Ship, t);
    const n = this._outpostInstances.map(() => 0);
    this._appendUnlockSlot(n, d.Outpost, t);
    let i = 0;
    for (const u of vt) {
      if (u.id === x.Global.AutoKick && !J.isAutoKickAllowed(this._gpInstances))
        continue;
      const f = this._globalUpgrades.getUnlocked(u.id);
      f >= u.maxLevel || (t >= jt(u, f + 1) && i++);
    }
    const c = {
      [d.Shard]: e.reduce((u, f) => u + f, 0),
      [d.Ship]: s.reduce((u, f) => u + f, 0),
      [d.Outpost]: n.reduce((u, f) => u + f, 0),
    };
    return {
      total: i + c[d.Shard] + c[d.Ship] + c[d.Outpost],
      automation: i,
      byEntity: { [d.Shard]: e, [d.Ship]: s, [d.Outpost]: n },
      entityTotals: c,
    };
  }
  _appendUnlockSlot(t, e, s) {
    const n = Bt[e][t.length];
    n === void 0 || n <= 0 || t.push(s >= n ? 1 : 0);
  }
}
var pe = ((o) => (
  (o.ShowResetButton = "showResetButton"),
  (o.SelectedEntityPanel = "selectedEntityPanel"),
  (o.SelectedShardIndex = "selectedShardIndex"),
  (o.SelectedShipIndex = "selectedShipIndex"),
  (o.SelectedOutpostIndex = "selectedOutpostIndex"),
  o
))(pe || {});
const gt = {
    showResetButton: !1,
    selectedEntityPanel: d.Shard,
    selectedShardIndex: 0,
    selectedShipIndex: 0,
    selectedOutpostIndex: 0,
  },
  Ht = "settings",
  ft = {
    [d.Shard]: "selectedShardIndex",
    [d.Ship]: "selectedShipIndex",
    [d.Outpost]: "selectedOutpostIndex",
  };
class ge {
  constructor() {
    h(this, "_settings", { ...gt });
    h(this, "_subscribers", new Set());
  }
  load() {
    const t = U.load(Ht);
    t && (this._settings = { ...gt, ...t });
  }
  save() {
    U.save(Ht, this._settings);
  }
  get(t) {
    return this._settings[t];
  }
  set(t, e) {
    ((this._settings[t] = e), this.save(), this._notify());
  }
  getInstanceIndex(t) {
    const e = ft[t];
    return this._settings[e];
  }
  setInstanceIndex(t, e) {
    this.set(ft[t], e);
  }
  resetSelectedInstances() {
    for (const t of Object.values(ft)) this._settings[t] = gt[t];
    (this.save(), this._notify());
  }
  onChange(t) {
    return (this._subscribers.add(t), () => this._subscribers.delete(t));
  }
  _notify() {
    this._subscribers.forEach((t) => t({ ...this._settings }));
  }
}
const yt = new ge();
yt.load();
const St = "currency",
  mt = "upgrades",
  _t = "session",
  fe = 6e4;
class Se {
  constructor() {
    h(this, "currency");
    h(this, "globalUpgrades");
    h(this, "growthPlatformUpgrades");
    h(this, "shipUpgrades");
    h(this, "outpostUpgrades");
    h(this, "affordableCounts");
    h(this, "_autoSaveAccumulator", 0);
    h(this, "_upgradeSubscribers", new Set());
    h(this, "_upgradePrepareSubscribers", new Set());
    h(this, "_upgradePreviewSubscribers", new Set());
    h(this, "_growthPlatformAddedSubscribers", new Set());
    h(this, "_shipAddedSubscribers", new Set());
    h(this, "_outpostAddedSubscribers", new Set());
    let t = null,
      e = null;
    try {
      ((t = U.load(St)), (e = U.load(mt)));
    } catch {
      U.clearAllSilent();
    }
    try {
      ((this.currency = new Tt(t ?? void 0)),
        (this.globalUpgrades = new Lt(
          (e == null ? void 0 : e.globals) ?? void 0,
        )),
        (this.growthPlatformUpgrades = (
          (e == null ? void 0 : e.growthPlatforms) ?? [{}]
        ).map((s) => new ut(s))),
        (this.shipUpgrades = ((e == null ? void 0 : e.ships) ?? [{}]).map(
          (s) => new lt(s),
        )),
        (this.outpostUpgrades = ((e == null ? void 0 : e.outposts) ?? [{}]).map(
          (s) => new dt(s),
        )));
    } catch {
      (U.clearAllSilent(),
        (this.currency = new Tt()),
        (this.globalUpgrades = new Lt()),
        (this.growthPlatformUpgrades = [new ut()]),
        (this.shipUpgrades = [new lt()]),
        (this.outpostUpgrades = [new dt()]));
    }
    this.affordableCounts = new de(
      this.currency,
      this.growthPlatformUpgrades,
      this.shipUpgrades,
      this.outpostUpgrades,
      this.globalUpgrades,
    );
  }
  onGrowthPlatformAdded(t) {
    return (
      this._growthPlatformAddedSubscribers.add(t),
      () => this._growthPlatformAddedSubscribers.delete(t)
    );
  }
  onShipAdded(t) {
    return (
      this._shipAddedSubscribers.add(t),
      () => this._shipAddedSubscribers.delete(t)
    );
  }
  onOutpostAdded(t) {
    return (
      this._outpostAddedSubscribers.add(t),
      () => this._outpostAddedSubscribers.delete(t)
    );
  }
  onUpgradePrepare(t) {
    return (
      this._upgradePrepareSubscribers.add(t),
      () => this._upgradePrepareSubscribers.delete(t)
    );
  }
  prepareUpgrade(t) {
    this._upgradePrepareSubscribers.forEach((e) => e(t));
  }
  onUpgradePreview(t) {
    return (
      this._upgradePreviewSubscribers.add(t),
      () => this._upgradePreviewSubscribers.delete(t)
    );
  }
  previewUpgrade(t, e, s = 0) {
    this._upgradePreviewSubscribers.forEach((n) => n(t, e, s));
  }
  onUpgradeChange(t) {
    return (
      this._upgradeSubscribers.add(t),
      () => this._upgradeSubscribers.delete(t)
    );
  }
  disableAutoKick() {
    this.setGlobalUpgradeActive(x.Global.AutoKick, 0);
  }
  disableAutoCollect() {
    this.setGlobalUpgradeActive(x.Global.AutoCollect, 0);
  }
  getGrowthPlatformUpgrades(t) {
    return this.growthPlatformUpgrades[t];
  }
  getShipUpgrades(t) {
    return this.shipUpgrades[t];
  }
  getOutpostUpgrades(t) {
    return this.outpostUpgrades[t];
  }
  purchaseGrowthPlatformUpgrade(t, e) {
    const s = this.growthPlatformUpgrades[t];
    s && (s[e].unlocked++, this.save());
  }
  purchaseShipUpgrade(t, e) {
    const s = this.shipUpgrades[t];
    s && (s[e].unlocked++, this.save());
  }
  purchaseOutpostUpgrade(t, e) {
    this.outpostUpgrades[t] && this.save();
  }
  setGrowthPlatformUpgradeActive(t, e, s) {
    const n = this.growthPlatformUpgrades[t];
    n &&
      ((n[e].active = s),
      this.save(),
      J.checkAutoKickThreshold(),
      this._upgradeSubscribers.forEach((i) => i(e, s, t)));
  }
  setShipUpgradeActive(t, e, s) {
    const n = this.shipUpgrades[t];
    n &&
      ((n[e].active = s),
      this.save(),
      this._upgradeSubscribers.forEach((i) => i(e, s, t)));
  }
  setGlobalUpgradeActive(t, e) {
    (this.globalUpgrades.setActive(t, e),
      this.save(),
      this._upgradeSubscribers.forEach((s) => s(t, e, -1)));
  }
  getUpgradeValue(t, e = 0) {
    const s = this.growthPlatformUpgrades[e];
    if (s && t in s) return ht(t, s[t].active);
    const n = this.shipUpgrades[e];
    return n && t in n
      ? ht(t, n[t].active)
      : ht(t, this.globalUpgrades.getActive(t));
  }
  getUpgradeState(t, e = 0) {
    const s = this.growthPlatformUpgrades[e];
    if (s && t in s) return s[t];
    const n = this.shipUpgrades[e];
    return n && t in n
      ? n[t]
      : (this.globalUpgrades.getAll().get(t) ?? { unlocked: 0, active: 0 });
  }
  buyEntity(t) {
    const e = Bt[t][this.getEntityCount(t)];
    return e === void 0
      ? -1
      : (this.currency.subtract(V.Shard, e),
        t === d.Shard
          ? this.addGrowthPlatform()
          : t === d.Ship
            ? this.addShip()
            : this.addOutpost(),
        this.affordableCounts.recompute(),
        this.getEntityCount(t) - 1);
  }
  getUpgradeMultiplier(t) {
    const e =
      t === "growth_platform"
        ? d.Shard
        : t === "ship"
          ? d.Ship
          : t === "outpost"
            ? d.Outpost
            : null;
    if (!e) return 1;
    const s = yt.getInstanceIndex(e);
    return N[e][s] ?? 1;
  }
  getEntityCount(t) {
    return t === d.Shard
      ? this.growthPlatformUpgrades.length
      : t === d.Ship
        ? this.shipUpgrades.length
        : this.outpostUpgrades.length;
  }
  addGrowthPlatform() {
    const t = new ut();
    (this.growthPlatformUpgrades.push(t), this.save());
    const e = this.growthPlatformUpgrades.length - 1;
    return (this._growthPlatformAddedSubscribers.forEach((s) => s(e)), t);
  }
  addShip() {
    const t = new lt();
    (this.shipUpgrades.push(t), this.save());
    const e = this.shipUpgrades.length - 1;
    return (this._shipAddedSubscribers.forEach((s) => s(e)), t);
  }
  addOutpost() {
    const t = new dt();
    (this.outpostUpgrades.push(t), this.save());
    const e = this.outpostUpgrades.length - 1;
    return (this._outpostAddedSubscribers.forEach((s) => s(e)), t);
  }
  clearAllCurrency() {
    for (const t of Object.values(V)) this.currency.reset(t, 0);
    U.clear(St);
  }
  clearAllUpgrades() {
    var t, e, s;
    (this.globalUpgrades.reset(),
      this.growthPlatformUpgrades.splice(1),
      (t = this.growthPlatformUpgrades[0]) == null || t.reset(),
      this.shipUpgrades.splice(1),
      (e = this.shipUpgrades[0]) == null || e.reset(),
      this.outpostUpgrades.splice(1),
      (s = this.outpostUpgrades[0]) == null || s.reset(),
      U.clear(mt),
      yt.resetSelectedInstances());
  }
  clearAllData() {
    (U.clearAll(), J.reset());
  }
  clearGameRun() {
    (this.clearAllCurrency(),
      this.clearAllUpgrades(),
      wt.reset(),
      U.clear(_t),
      J.reset());
  }
  update(t) {
    ((this._autoSaveAccumulator += t),
      this._autoSaveAccumulator >= fe &&
        ((this._autoSaveAccumulator = 0), this.save()));
  }
  getLastSavedAt() {
    var t;
    return ((t = U.load(_t)) == null ? void 0 : t.timestamp) ?? null;
  }
  save() {
    const t = {};
    for (const [n, i] of this.currency.getAll()) t[n] = i;
    U.save(St, t);
    const e = {};
    for (const [n, i] of this.globalUpgrades.getAll()) e[n] = i;
    const s = {
      globals: e,
      growthPlatforms: this.growthPlatformUpgrades.map((n) => n.toJSON()),
      ships: this.shipUpgrades.map((n) => n.toJSON()),
      outposts: this.outpostUpgrades.map((n) => n.toJSON()),
    };
    (U.save(mt, s), U.save(_t, { timestamp: Date.now() }));
  }
}
const v = new Se();
export {
  Mt as A,
  ye as B,
  V as C,
  Ge as D,
  d as E,
  Re as F,
  v as G,
  Le as H,
  Ne as I,
  Ce as J,
  Ie as K,
  Ee as L,
  He as M,
  xe as N,
  Ue as O,
  Oe as P,
  Wt as Q,
  _e as R,
  pe as S,
  be as T,
  x as U,
  ke as a,
  at as b,
  Ve as c,
  Be as d,
  Bt as e,
  Ke as f,
  ue as g,
  vt as h,
  yt as i,
  B as j,
  he as k,
  ie as l,
  wt as m,
  q as n,
  we as o,
  U as p,
  Pe as q,
  ee as r,
  J as s,
  ve as t,
  ht as u,
  Me as v,
  De as w,
  Ae as x,
  We as y,
  Te as z,
};
