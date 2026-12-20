import {
  r as d,
  j as r,
  T as W,
  B as X,
  G as N,
  C as M,
} from "./GameStore-DXebGBR7.js";
import { T as Y } from "./ConfirmButton-CYFrVueo.js";
function J({
  variant: e,
  type: l = "info",
  duration: n = 2e3,
  target: s,
  direction: o = "above",
  align: t = "center",
  offset: i = 20,
  style: a,
  onDismiss: c,
  children: p,
}) {
  const [y, j] = d.useState(n),
    [f, u] = d.useState(null),
    m = d.useRef(null),
    b = d.useRef(null);
  (d.useLayoutEffect(() => {
    const v = m.current;
    if (!v) return;
    const _ = v.offsetWidth,
      k = v.offsetHeight,
      T = e === "dismissable" || e === "timed" ? 8 : 0;
    let g, w, $;
    if (typeof s == "object") {
      switch (o) {
        case "above":
          ((g = s.y - k - i), (w = s.x - _ / 2));
          break;
        case "below":
          ((g = s.y + i), (w = s.x - _ / 2));
          break;
        case "left":
          ((g = s.y - k / 2), (w = s.x - _ - i));
          break;
        case "right":
          ((g = s.y - k / 2), (w = s.x + i));
          break;
      }
      u({ top: Math.max(T, g), left: w });
    } else {
      const C = document.querySelector(s);
      if (!C) return;
      const x = C.getBoundingClientRect();
      switch (o) {
        case "above":
          ((g = x.top - k - i),
            (w = t === "start" ? x.left : x.left + x.width / 2 - _ / 2));
          break;
        case "below":
          ((g = x.bottom + i),
            (w = t === "start" ? x.left : x.left + x.width / 2 - _ / 2));
          break;
        case "left":
          ((g = x.top + x.height / 2 - k / 2),
            ($ = window.innerWidth - x.left + i));
          break;
        case "right":
          ((g = x.top + x.height / 2 - k / 2), (w = x.right + i));
          break;
      }
      u(
        $ !== void 0
          ? { top: Math.max(T, g), right: $ }
          : { top: Math.max(T, g), left: w },
      );
    }
  }, []),
    d.useEffect(() => {
      if (e === "timed")
        return (
          (b.current = setInterval(() => {
            j((v) => (v <= 100 ? (clearInterval(b.current), c(), 0) : v - 100));
          }, 100)),
          () => clearInterval(b.current)
        );
    }, [e, n, c]));
  const h = [
      "text-popup",
      `text-popup--${e}`,
      `text-popup--${l}`,
      `text-popup--${o}`,
    ].join(" "),
    R = `${(y / n) * 100}%`;
  return r.jsxs("div", {
    ref: m,
    className: h,
    onClick: e === "dismissable" || e === "timed" ? c : void 0,
    style: {
      position: "fixed",
      "--popup-duration": `${n}ms`,
      opacity: f ? void 0 : 0,
      top: (f == null ? void 0 : f.top) ?? 0,
      left: f && "left" in f ? f.left : void 0,
      right: f && "right" in f ? f.right : void 0,
      ...a,
    },
    onAnimationEnd: e === "fade" ? c : void 0,
    children: [
      r.jsx("span", { className: "text-popup__content", children: p }),
      (e === "dismissable" || e === "timed") &&
        r.jsx(W, {
          variant: "hint",
          className: "text-popup__dismiss-hint",
          children: "[click to dismiss]",
        }),
      (e === "dismissable" || e === "timed") &&
        r.jsx("button", {
          className: `text-popup__close text-popup__close--${o === "left" || o === "above" ? "top-left" : "top-right"}`,
          onClick: (v) => {
            (v.stopPropagation(), c());
          },
          "aria-label": "Dismiss",
          children: "✕",
        }),
      e === "timed" &&
        r.jsx("div", {
          className: "text-popup__timer-bar",
          children: r.jsx("div", {
            className: "text-popup__timer-fill",
            style: { width: R },
          }),
        }),
    ],
  });
}
const L = "ui-slider",
  U = `
.${L} {
  height: 4px;
  background: #555;
  outline: none;
  border-radius: 2px;
  -webkit-appearance: none;
  cursor: pointer;
  position: absolute;
  left: 0;
  top: 0;
  margin: 0;
}
.${L}::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 14px;
  height: 14px;
  background: #666;
  cursor: pointer;
  border-radius: 50%;
  transition: background 0.2s;
}
.${L}::-webkit-slider-thumb:hover {
  background: #888;
}
.${L}::-moz-range-thumb {
  width: 14px;
  height: 14px;
  background: #666;
  cursor: pointer;
  border: none;
  border-radius: 50%;
  transition: background 0.2s;
}
.${L}::-moz-range-thumb:hover {
  background: #888;
}
`;
let A = !1;
function H() {
  if (A) return;
  const e = document.createElement("style");
  ((e.textContent = U), document.head.appendChild(e), (A = !0));
}
function z({
  label: e,
  min: l,
  max: n,
  unlocked: s,
  value: o,
  onChange: t,
  onStart: i,
  onCommit: a,
}) {
  H();
  const c = n > 0 ? (s / n) * 100 : 0;
  return r.jsxs("div", {
    style: S.control,
    children: [
      r.jsx("label", { style: S.label, children: e }),
      r.jsxs("div", {
        style: S.sliderContainer,
        children: [
          r.jsxs("div", {
            style: S.trackWrapper,
            children: [
              r.jsx("div", { style: S.fullTrack }),
              r.jsx("input", {
                type: "range",
                className: L,
                min: l,
                max: s,
                step: 1,
                value: o,
                onMouseDown: () => (i == null ? void 0 : i()),
                onChange: (p) => t(Number(p.target.value)),
                onMouseUp: (p) =>
                  a == null ? void 0 : a(Number(p.target.value)),
                onTouchEnd: (p) =>
                  a == null ? void 0 : a(Number(p.target.value)),
                style: { width: `${c}%` },
              }),
            ],
          }),
          r.jsxs("span", { style: S.valueDisplay, children: [o, "/", n] }),
        ],
      }),
    ],
  });
}
const S = {
  control: { marginBottom: "16px" },
  label: {
    display: "block",
    fontSize: "12px",
    color: "#888",
    marginBottom: "6px",
    fontFamily: "monospace",
  },
  sliderContainer: { display: "flex", alignItems: "center", gap: "12px" },
  trackWrapper: { flex: 1, position: "relative", height: "4px" },
  fullTrack: {
    position: "absolute",
    left: 0,
    top: 0,
    width: "100%",
    height: "4px",
    background: "#222",
    borderRadius: "2px",
  },
  valueDisplay: {
    fontSize: "12px",
    color: "#ccc",
    minWidth: "40px",
    textAlign: "right",
    fontFamily: "monospace",
  },
};
function B({ level: e, price: l, disabled: n, canAfford: s, onConfirm: o }) {
  const t = s ?? !1;
  function i() {
    !n && t && (o == null || o());
  }
  return r.jsxs(X, {
    className: "upgrade-button",
    disabled: n || !t,
    onClick: i,
    children: [
      r.jsxs("span", {
        className: "upgrade-button__level",
        children: ["Lvl ", e],
      }),
      r.jsxs("span", {
        className: "upgrade-button__price",
        style: { color: t ? "var(--green-light)" : "var(--grey-light)" },
        children: [N.currency.getShardIcon(), l],
      }),
    ],
  });
}
function E(e, l) {
  const { price: n } = e;
  let s;
  return (
    typeof n == "function"
      ? (s = n(l))
      : Array.isArray(n)
        ? (s = n[l - 1] ?? 0)
        : (s = n),
    Math.round(s * N.getUpgradeMultiplier(e.category))
  );
}
function I(e) {
  const l = d.useRef({ active: !1, startX: 0, scrollLeft: 0 });
  function n(t) {
    const i = e.current;
    i &&
      ((l.current = { active: !0, startX: t, scrollLeft: i.scrollLeft }),
      (i.style.cursor = "grabbing"));
  }
  function s(t) {
    !l.current.active ||
      !e.current ||
      (e.current.scrollLeft = l.current.scrollLeft - (t - l.current.startX));
  }
  function o() {
    l.current.active = !1;
    const t = e.current;
    t && (t.style.cursor = "grab");
  }
  return {
    onMouseDown: (t) => n(t.pageX),
    onMouseMove: (t) => {
      l.current.active && (t.preventDefault(), s(t.pageX));
    },
    onMouseUp: o,
    onMouseLeave: o,
    onTouchStart: (t) => {
      t.touches[0] && n(t.touches[0].clientX);
    },
    onTouchMove: (t) => {
      t.touches[0] && s(t.touches[0].clientX);
    },
    onTouchEnd: o,
  };
}
function K({
  upgrade: e,
  unlocked: l,
  playerCurrency: n,
  value: s,
  onChange: o,
  onStart: t,
  onCommit: i,
  onBuy: a,
}) {
  const c = d.useRef(null),
    p = I(c),
    [y, j] = d.useState(() => n.get(M.Shard));
  d.useEffect(
    () =>
      n.onChange((u, m) => {
        u === M.Shard && j(m);
      }),
    [n],
  );
  const f = [];
  for (let u = l + 1; u <= e.maxLevel; u++)
    f.push({ level: u, price: E(e, u) });
  return r.jsxs("div", {
    style: D.row,
    children: [
      r.jsx("div", {
        style: D.sliderSection,
        children: r.jsx(z, {
          label: e.name,
          min: 0,
          max: e.maxLevel,
          unlocked: l,
          value: s,
          onChange: o,
          onStart: t,
          onCommit: i,
        }),
      }),
      r.jsx("div", {
        ref: c,
        style: D.buttonStrip,
        ...p,
        children: f.map(({ level: u, price: m }, b) =>
          r.jsx(
            B,
            {
              level: u,
              price: m,
              disabled: b !== 0,
              canAfford: b === 0 && y >= m,
              onConfirm: () => a(u),
            },
            u,
          ),
        ),
      }),
    ],
  });
}
const D = {
  row: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginBottom: "16px",
  },
  sliderSection: { flex: 1, minWidth: 0 },
  buttonStrip: {
    display: "flex",
    gap: "8px",
    overflowX: "scroll",
    width: "fit-content",
    maxWidth: "50%",
    flexShrink: 0,
    scrollbarWidth: "none",
    cursor: "grab",
  },
};
function Q({ upgrade: e, unlocked: l, active: n, onSelect: s, onBuy: o }) {
  const [t, i] = d.useState(() => N.currency.get(M.Shard)),
    a = d.useRef(null),
    c = I(a);
  d.useEffect(
    () =>
      N.currency.onChange((m, b) => {
        m === M.Shard && i(b);
      }),
    [],
  );
  const p = e.startingLevel ?? 0,
    y = l + 1,
    j = y <= e.maxLevel ? E(e, y) : 0,
    f = t >= j,
    u = (m) => m + p;
  return r.jsxs("div", {
    style: P.row,
    children: [
      r.jsx(W, { variant: "label", children: e.name }),
      r.jsxs("div", {
        ref: a,
        style: P.strip,
        ...c,
        children: [
          r.jsx(X, {
            active: n === 0,
            className: "upgrade-button upgrade-button--narrow",
            onClick: () => s(0),
            children: u(0),
          }),
          Array.from({ length: e.maxLevel }, (m, b) => {
            const h = b + 1,
              R = h <= l,
              v = h === y;
            return R
              ? r.jsx(
                  X,
                  {
                    active: h === n,
                    className: "upgrade-button upgrade-button--narrow",
                    onClick: () => s(h),
                    children: u(h),
                  },
                  h,
                )
              : v
                ? r.jsx(
                    B,
                    {
                      level: u(h),
                      price: j,
                      canAfford: f,
                      onConfirm: () => {
                        (o(), s(h));
                      },
                    },
                    h,
                  )
                : r.jsx(B, { level: u(h), price: E(e, h), disabled: !0 }, h);
          }),
        ],
      }),
    ],
  });
}
const P = {
  row: { display: "flex", flexDirection: "column", marginBottom: "16px" },
  strip: {
    display: "flex",
    gap: "6px",
    overflowX: "scroll",
    scrollbarWidth: "none",
    cursor: "grab",
  },
};
function V({
  upgrade: e,
  unlocked: l,
  active: n,
  onToggle: s,
  onBuy: o,
  disabled: t = !1,
}) {
  const [i, a] = d.useState(() => N.currency.get(M.Shard));
  d.useEffect(
    () =>
      N.currency.onChange((y, j) => {
        y === M.Shard && a(j);
      }),
    [],
  );
  const c = E(e, 1),
    p = i >= c;
  return r.jsxs("div", {
    style: F.row,
    children: [
      r.jsx(W, { variant: "label", children: e.name }),
      l
        ? r.jsx(X, {
            active: n && !t,
            disabled: t,
            className: "upgrade-button",
            onClick: () => !t && s(!n),
            style: t ? { opacity: 0.4 } : void 0,
            children: n && !t ? "ON" : "OFF",
          })
        : r.jsx(B, {
            level: 1,
            price: c,
            canAfford: p && !t,
            onConfirm: () => {
              t || (o(), s(!0));
            },
          }),
    ],
  });
}
const F = {
  row: { display: "flex", flexDirection: "column", marginBottom: "16px" },
};
function G() {
  const [e, l] = d.useState(null),
    n = d.useRef({
      active: !1,
      moved: !1,
      startX: 0,
      startY: 0,
      originX: 0,
      originY: 0,
    });
  function s(o) {
    var c;
    o.stopPropagation();
    const t =
      (c = o.currentTarget.closest("[data-draggable]")) == null
        ? void 0
        : c.getBoundingClientRect();
    n.current = {
      active: !0,
      moved: !1,
      startX: o.clientX,
      startY: o.clientY,
      originX:
        (e == null ? void 0 : e.x) ??
        (t == null ? void 0 : t.left) ??
        window.innerWidth / 2 - 300,
      originY:
        (e == null ? void 0 : e.y) ??
        (t == null ? void 0 : t.top) ??
        window.innerHeight / 2 - 200,
    };
    function i(p) {
      n.current.active &&
        ((n.current.moved = !0),
        l({
          x: n.current.originX + (p.clientX - n.current.startX),
          y: n.current.originY + (p.clientY - n.current.startY),
        }));
    }
    function a() {
      ((n.current.active = !1),
        setTimeout(() => {
          n.current.moved = !1;
        }, 0),
        window.removeEventListener("mousemove", i),
        window.removeEventListener("mouseup", a));
    }
    (window.addEventListener("mousemove", i),
      window.addEventListener("mouseup", a));
  }
  return { pos: e, onHandleMouseDown: s, wasMoved: () => n.current.moved };
}
function Z({ title: e, onClose: l, children: n }) {
  const { pos: s, onHandleMouseDown: o, wasMoved: t } = G(),
    i = s
      ? { position: "fixed", left: s.x, top: s.y, transform: "none" }
      : void 0;
  return r.jsx("div", {
    className: "modal-overlay",
    onClick: () => {
      t() || l();
    },
    children: r.jsxs("div", {
      className: "modal-content",
      style: i,
      "data-draggable": !0,
      onClick: (a) => a.stopPropagation(),
      children: [
        r.jsxs("div", {
          className: "modal-title-row",
          children: [
            r.jsx("div", {
              className: "modal-drag-handle",
              onMouseDown: o,
              children: "⠿",
            }),
            r.jsx("div", {
              style: { flex: 1 },
              children: r.jsx(Y, { as: "h2", variant: "heading", children: e }),
            }),
            r.jsx("button", {
              className: "modal-close-button",
              onClick: l,
              children: "✕",
            }),
          ],
        }),
        n,
      ],
    }),
  });
}
export { Z as D, Q as L, K as S, V as T, B as U, J as a, E as g };
