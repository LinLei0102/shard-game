import {
  j as e,
  T as a,
  B as i,
  G as y,
  r as o,
  K as b,
} from "./GameStore-DXebGBR7.js";
import { c as C, T as s, C as T } from "./ConfirmButton-CYFrVueo.js";
import {
  U as d,
  L as B,
  T as p,
  S as k,
  a as g,
  D as S,
} from "./DraggableModal-DMO-Ery4.js";
function n({ title: t, children: r }) {
  return e.jsxs("section", {
    className: "section",
    children: [
      e.jsx("h2", { className: "section-title", children: t }),
      e.jsx("div", { className: "section-row", children: r }),
    ],
  });
}
function w() {
  const [t, r] = o.useState(0),
    l = o.useRef(null),
    u = o.useRef(null),
    j = b;
  function x() {
    const f = t;
    u.current = performance.now();
    function m() {
      const v = performance.now() - u.current,
        h = Math.min(f + (v / j) * 100, 100);
      (r(h), h < 100 && (l.current = requestAnimationFrame(m)));
    }
    l.current = requestAnimationFrame(m);
  }
  function c() {
    (l.current && cancelAnimationFrame(l.current), r(0));
  }
  return (
    o.useEffect(
      () => () => {
        l.current && cancelAnimationFrame(l.current);
      },
      [],
    ),
    e.jsx(i, {
      size: "xl",
      style: {
        background: `linear-gradient(to right, var(--blue) ${t}%, var(--grey-dark) ${t}%)`,
      },
      onMouseDown: x,
      onMouseUp: c,
      onMouseLeave: c,
      onTouchStart: x,
      onTouchEnd: c,
      children: "Press Me",
    })
  );
}
function M() {
  const [t, r] = o.useState(!1);
  return e.jsxs(e.Fragment, {
    children: [
      e.jsx(i, { onClick: () => r(!0), children: "Open Modal" }),
      t &&
        e.jsx(S, {
          title: "Example Modal",
          onClose: () => r(!1),
          children: e.jsx("p", {
            style: { padding: "20px", color: "var(--grey-light)" },
            children: "Modal content goes here.",
          }),
        }),
    ],
  });
}
function D() {
  return e.jsxs("div", {
    className: "storybook",
    children: [
      e.jsx(s, { children: "Component Gallery" }),
      e.jsx(n, {
        title: "Title",
        children: e.jsxs("div", {
          className: "section-col",
          children: [
            e.jsx(s, { children: "Default (Science Gothic)" }),
            e.jsx(s, { variant: "heading", as: "h2", children: "Heading" }),
            e.jsx(s, {
              variant: "subheading",
              as: "h3",
              children: "Subheading",
            }),
            e.jsx(s, { variant: "condensed", children: "Condensed" }),
            e.jsx(s, { variant: "muted", children: "Muted" }),
            e.jsx(s, {
              variant: "secondary",
              children: "Secondary (Space Mono)",
            }),
          ],
        }),
      }),
      e.jsxs(n, {
        title: "Text",
        children: [
          e.jsx(a, { variant: "label", children: "Label" }),
          e.jsx(a, { variant: "value", children: "Value" }),
          e.jsx(a, { variant: "name", children: "Name" }),
          e.jsx(a, { variant: "hint", children: "Hint" }),
        ],
      }),
      e.jsxs(n, {
        title: "Button",
        children: [
          e.jsx(i, { onClick: () => {}, children: "Default" }),
          e.jsx(i, { bordered: !0, onClick: () => {}, children: "Bordered" }),
          e.jsx(i, { disabled: !0, children: "Disabled" }),
          e.jsx(i, { inert: !0, children: "Inert" }),
        ],
      }),
      e.jsxs(n, {
        title: "Confirm / Upgrade",
        children: [
          e.jsx(T, { question: "Delete all data", onConfirm: () => {} }),
          e.jsx(d, { level: 1, price: 50, canAfford: !0, onConfirm: () => {} }),
          e.jsx(d, {
            level: 2,
            price: 200,
            canAfford: !1,
            onConfirm: () => {},
          }),
          e.jsx(d, { level: 3, price: 500, disabled: !0, onConfirm: () => {} }),
        ],
      }),
      e.jsxs(n, {
        title: "Button (xl)",
        children: [
          e.jsx(i, { size: "xl", onClick: () => {}, children: "Kick" }),
          e.jsx(i, {
            size: "xl",
            bordered: !0,
            onClick: () => {},
            children: "Collect",
          }),
          e.jsx(i, { size: "xl", disabled: !0, children: "Disabled" }),
          e.jsx(w, {}),
        ],
      }),
      e.jsx(n, {
        title: "Level Select / Toggle",
        children: e.jsxs("div", {
          className: "section-col",
          style: { width: "300px" },
          children: [
            e.jsx(B, {
              upgrade: {
                id: "demo-level",
                name: "Branch Count",
                type: "level-select",
                category: "growth_platform",
                subcategory: "",
                description: "",
                maxLevel: 4,
                price: 50,
              },
              unlocked: 2,
              active: 1,
              onSelect: () => {},
              onBuy: () => {},
            }),
            e.jsx(p, {
              upgrade: {
                id: "demo-toggle",
                name: "Auto Kick",
                type: "toggle",
                category: "growth_platform",
                subcategory: "",
                description: "",
                maxLevel: 1,
                price: 100,
              },
              unlocked: !1,
              active: !1,
              onToggle: () => {},
              onBuy: () => {},
            }),
            e.jsx(p, {
              upgrade: {
                id: "demo-toggle-on",
                name: "Auto Collect",
                type: "toggle",
                category: "growth_platform",
                subcategory: "",
                description: "",
                maxLevel: 1,
                price: 100,
              },
              unlocked: !0,
              active: !0,
              onToggle: () => {},
              onBuy: () => {},
            }),
          ],
        }),
      }),
      e.jsx(n, {
        title: "Slider",
        children: e.jsx("div", {
          className: "section-col",
          style: { width: "400px" },
          children: e.jsx(k, {
            upgrade: {
              id: "demo-slider",
              name: "Branch Density",
              type: "slider",
              category: "growth_platform",
              subcategory: "",
              description: "",
              maxLevel: 4,
              price: 75,
            },
            unlocked: 2,
            playerCurrency: y.currency,
            value: 1,
            onChange: () => {},
            onCommit: () => {},
            onBuy: () => {},
          }),
        }),
      }),
      e.jsx(n, { title: "Modal", children: e.jsx(M, {}) }),
      e.jsx(n, {
        title: "TextPopup",
        children: e.jsx("div", {
          className: "section-col",
          style: {
            position: "relative",
            minHeight: "200px",
            gap: "var(--space-2xl)",
          },
          children: e.jsxs("div", {
            style: {
              display: "flex",
              gap: "var(--space-xl)",
              flexWrap: "wrap",
              alignItems: "flex-start",
            },
            children: [
              ["info", "action", "currency", "currency-negative"].map((t) =>
                e.jsx(
                  g,
                  {
                    variant: "dismissable",
                    type: t,
                    target: { x: 0, y: 0 },
                    onDismiss: () => {},
                    style: { position: "static", visibility: "visible" },
                    children: t,
                  },
                  t,
                ),
              ),
              e.jsx(g, {
                variant: "timed",
                type: "info",
                duration: 999999,
                target: { x: 0, y: 0 },
                onDismiss: () => {},
                style: { position: "static", visibility: "visible" },
                children: "timed",
              }),
            ],
          }),
        }),
      }),
    ],
  });
}
C.createRoot(document.getElementById("root")).render(e.jsx(D, {}));
