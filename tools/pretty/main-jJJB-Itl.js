import {
  j as e,
  B as r,
  T as t,
  G as p,
  C as o,
  r as g,
  R as f,
} from "./GameStore-DXebGBR7.js";
import { T as s, C as j, c as v } from "./ConfirmButton-CYFrVueo.js";
import { S as c, s as h, f as u } from "./format-BFtammLZ.js";
import { i as S } from "./isLocalhost-b5QvtU5R.js";
function d(a) {
  return u(o.Shard, a);
}
function b() {
  window.location.href = "/shard-game/simulator/index.html";
}
function y({ size: a }) {
  const n = h.isUnlocked(a),
    i = h.getActive() !== null;
  if (!n) {
    const l = c[c.indexOf(a) - 1];
    return e.jsxs("div", {
      className: "simulator-card simulator-card--locked",
      children: [
        e.jsx("div", {
          className: "simulator-card__header",
          children: e.jsxs(s, {
            variant: "heading",
            as: "h3",
            children: ["Simulator ", d(a)],
          }),
        }),
        e.jsxs(t, {
          variant: "hint",
          children: ["Finish Simulator ", d(l), " to unlock."],
        }),
        e.jsx(r, { disabled: !0, children: "Locked" }),
      ],
    });
  }
  return e.jsxs("div", {
    className: "simulator-card",
    children: [
      e.jsx("div", {
        className: "simulator-card__header",
        children: e.jsxs(s, {
          variant: "heading",
          as: "h3",
          children: ["Simulator ", d(a)],
        }),
      }),
      e.jsx(j, {
        question: "Start New Simulator",
        subtext: i ? "This will clear the current simulator" : void 0,
        onConfirm: () => {
          (p.clearGameRun(),
            h.startRun(a),
            (window.location.href = "/shard-game/simulator/index.html"));
        },
      }),
    ],
  });
}
function k() {
  const a = h.getActive();
  return a
    ? e.jsx("div", {
        className: "simulator-panel__continue",
        children: e.jsxs(r, {
          size: "xl",
          variant: "thick",
          onClick: b,
          children: ["Continue ", d(a.size), " Simulator"],
        }),
      })
    : null;
}
function w() {
  return e.jsxs("div", {
    className: "home-panel",
    children: [
      e.jsx(s, { variant: "heading", as: "h2", children: "Simulator" }),
      e.jsx("p", { children: "Grow Shards and Collect Money." }),
      e.jsx(k, {}),
      e.jsx("div", {
        className: "simulator-panel__list",
        children: c.map((a) => e.jsx(y, { size: a }, a)),
      }),
    ],
  });
}
function C(a) {
  const n = Math.max(0, Math.round(a / 1e3)),
    i = Math.floor(n / 3600),
    l = Math.floor((n % 3600) / 60),
    m = n % 60;
  return i > 0 ? `${i}h ${l}m` : l > 0 ? `${l}m ${m}s` : `${m}s`;
}
function N(a) {
  return u(o.Shard, a);
}
function _() {
  const a = c.map((n) => h.getFinishedFor(n)).filter((n) => n !== void 0);
  return a.length === 0
    ? null
    : e.jsxs("div", {
        className: "home-panel",
        children: [
          e.jsx(s, {
            variant: "heading",
            as: "h2",
            children: "Completed Simulators",
          }),
          e.jsx("div", {
            className: "completed-simulators__list",
            children: a.map((n) =>
              e.jsxs(
                "div",
                {
                  className: "completed-simulators__row",
                  children: [
                    e.jsxs(t, {
                      variant: "hint",
                      children: [
                        new Date(n.finishedAt).toLocaleDateString(),
                        " in ",
                        C(n.finishedAt - n.startedAt),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "completed-simulators__totals",
                      children: [
                        e.jsx(t, { variant: "value", children: N(n.size) }),
                        e.jsx(t, {
                          variant: "value",
                          children: u(
                            o.Sparkle,
                            n.finalCurrencies[o.Sparkle] ?? 0,
                          ),
                        }),
                        e.jsx(t, {
                          variant: "value",
                          children: u(o.Bonk, n.finalCurrencies[o.Bonk] ?? 0),
                        }),
                      ],
                    }),
                  ],
                },
                n.size,
              ),
            ),
          }),
        ],
      });
}
function M() {
  return e.jsxs("div", {
    className: "home-panel",
    children: [
      e.jsx(s, { variant: "heading", as: "h2", children: "Moonbase" }),
      e.jsx(t, { variant: "name", children: "Coming Soon" }),
      e.jsx("p", {
        children:
          "When you've mastered the simulator, we'll let you take a crack at a real moon.",
      }),
      e.jsx("br", {}),
      e.jsx("p", {
        children: "Your previous simulator run will be used to automate Moons",
      }),
      e.jsx(r, {
        size: "xl",
        variant: "thick",
        href: "/shard-game/simulator/index.html",
        children: "Investigate",
      }),
    ],
  });
}
function R() {
  return e.jsxs("div", {
    className: "home-panel home-panel--share",
    children: [
      e.jsx(s, {
        variant: "heading",
        spaced: !0,
        as: "h2",
        children: "Share Game",
      }),
      e.jsx("img", {
        src: "remote-qr.png",
        alt: "remote QR code",
        className: "home-panel__qr",
      }),
    ],
  });
}
function $() {
  return e.jsxs("div", {
    className: "home-panel",
    children: [
      e.jsx(s, { variant: "heading", as: "h2", children: "Sandboxes" }),
      e.jsx("p", { children: "Shards and Moons can get pretty crazy." }),
      e.jsx("p", {
        children: "Play around with the settings to find your favourites.",
      }),
      e.jsx(r, {
        size: "xl",
        variant: "thick",
        href: "/shard-game/shape-sandbox/index.html",
        children: "Shape Sandbox",
      }),
      e.jsx(r, {
        size: "xl",
        variant: "thick",
        href: "/shard-game/moon-sandbox/index.html",
        children: "Moon Sandbox",
      }),
    ],
  });
}
function B() {
  return S()
    ? e.jsxs("div", {
        className: "home-panel",
        children: [
          e.jsx(s, { variant: "heading", as: "h2", children: "Dev Stuff" }),
          e.jsx(r, {
            size: "xl",
            variant: "thick",
            href: "/shard-game/storybook/index.html",
            children: "Components",
          }),
          e.jsx(r, {
            size: "xl",
            variant: "thick",
            href: "/shard-game/prototype.html",
            children: "Prototype",
          }),
          e.jsx(j, {
            question: "Clear all local data",
            variant: "danger",
            onConfirm: () => {
              (p.clearAllData(), window.location.reload());
            },
          }),
        ],
      })
    : null;
}
function A() {
  const [a, n] = g.useState(!1);
  return e.jsxs("div", {
    className: "home-panel",
    children: [
      e.jsxs("div", {
        className: "home-panel__toggle-row",
        onClick: () => n((i) => !i),
        children: [
          e.jsx(s, { variant: "heading", as: "h2", children: "Roadmap" }),
          e.jsx("span", {
            className: "home-panel__toggle-icon",
            children: a ? "−" : "+",
          }),
        ],
      }),
      a &&
        e.jsxs(e.Fragment, {
          children: [
            e.jsx(s, {
              variant: "subheading",
              spaced: !0,
              as: "h3",
              children: "Dev Focus",
            }),
            e.jsx("p", {
              children:
                "Besides general tweaks and bug fixes, the main dev focuses are:",
            }),
            e.jsx("p", {
              children: "Fixing the ship path height around the moon.",
            }),
            e.jsx("p", {
              children:
                "Adding Mutliple Ships and Grabbers to up the overall collection rate.",
            }),
            e.jsx(s, {
              variant: "subheading",
              spaced: !0,
              as: "h3",
              children: "Question for Players",
            }),
            e.jsx("p", {
              children: "What should the Sparkle and Bonk currency do?",
            }),
            e.jsx("p", {
              children:
                "They could be used as Shard bonuses, either with an upgrade purchase or just by having them.",
            }),
            e.jsx(s, {
              variant: "subheading",
              spaced: !0,
              as: "h3",
              children: "Upgrade Engine",
            }),
            e.jsx("p", {
              children:
                "Lots of upgrades are planned for Shard growth and Collection.",
            }),
            e.jsx("p", { children: "Complexity / Branch upgrades." }),
            e.jsx("p", {
              children: "Make components from shards and branches.",
            }),
            e.jsx("p", {
              children: "Smarter Ship shard selection and pathmaking.",
            }),
            e.jsx("p", { children: "Ship weight limit upgrades." }),
            e.jsx("p", { children: "Outpost filling / collection upgrades." }),
            e.jsx("p", { children: "Larger outposts with multiple ships." }),
            e.jsx(s, {
              variant: "subheading",
              spaced: !0,
              as: "h3",
              children: "Moonbase",
            }),
            e.jsx("p", {
              children: "A neighbourhood of Moons with nearby players.",
            }),
            e.jsx("p", {
              children:
                "Sub-moons for your moons. They help with the prevailing (below)",
            }),
            e.jsx("p", {
              children:
                "Moons have limited shard material, buy new ones when they run out.",
            }),
            e.jsx("p", {
              children:
                "Moon critters will eat your shards. Fight them off with different critters.",
            }),
            e.jsx(s, {
              variant: "subheading",
              spaced: !0,
              as: "h3",
              children: "Prevailing",
            }),
            e.jsx("p", {
              children: "The essence of nearby shards floats all around you.",
            }),
            e.jsx("p", {
              children:
                "The prevailing can help or hinder your shard's growth.",
            }),
            e.jsx("p", {
              children:
                "Different shard shapes and colors have different uses.",
            }),
            e.jsx(s, {
              variant: "subheading",
              spaced: !0,
              as: "h3",
              children: "Building or Fighting",
            }),
            e.jsx("p", {
              children: "Work together with your neighbours. Or not.",
            }),
            e.jsx("p", {
              children: "Build mega-projects to help your prevailing.",
            }),
            e.jsx("p", {
              children:
                "Hijack other mega-projects and moons to suit your needs.",
            }),
            e.jsx(s, {
              variant: "subheading",
              spaced: !0,
              as: "h3",
              children: "Random Tweaks and Additions",
            }),
            e.jsx("p", {
              children:
                "Sparkle and Bonk Currency. Need to decide how they are spent.",
            }),
            e.jsx("p", {
              children:
                "Shard decay: too many loose shards start to act weird.",
            }),
          ],
        }),
    ],
  });
}
function T() {
  return e.jsxs("div", {
    className: "home-panel",
    children: [
      e.jsx(s, { variant: "heading", as: "h2", children: "Contact" }),
      e.jsx("p", { children: "If you like the game, send me a quick email." }),
      e.jsx("p", {
        children: e.jsx("a", {
          href: "mailto:chriskingwebdev@gmail.com",
          className: "text-link",
          children: "chriskingwebdev@gmail.com",
        }),
      }),
      e.jsx("p", {
        children: "If I get enough interest, I'll start a Discord.",
      }),
    ],
  });
}
const x = document.getElementById("home-root");
x &&
  v
    .createRoot(x)
    .render(
      e.jsxs(f.Fragment, {
        children: [
          e.jsx(s, { children: "Shards" }),
          e.jsx(w, {}),
          e.jsx(_, {}),
          e.jsx(M, {}),
          e.jsx(R, {}),
          e.jsx(T, {}),
          e.jsx($, {}),
          e.jsx(A, {}),
          e.jsx(B, {}),
        ],
      }),
    );
