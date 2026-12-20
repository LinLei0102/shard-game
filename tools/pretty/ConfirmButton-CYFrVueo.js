import { Q as kc, j as Ln, r as Sc, B as Ec } from "./GameStore-DXebGBR7.js";
var xl = {},
  gi = { exports: {} },
  ge = {},
  wi = { exports: {} },
  ki = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var ya;
function Cc() {
  return (
    ya ||
      ((ya = 1),
      (function (T) {
        function D(w, P) {
          var E = w.length;
          w.push(P);
          e: for (; 0 < E;) {
            var F = (E - 1) >>> 1,
              U = w[F];
            if (0 < ie(U, P)) ((w[F] = P), (w[E] = U), (E = F));
            else break e;
          }
        }
        function p(w) {
          return w.length === 0 ? null : w[0];
        }
        function Re(w) {
          if (w.length === 0) return null;
          var P = w[0],
            E = w.pop();
          if (E !== P) {
            w[0] = E;
            e: for (var F = 0, U = w.length, an = U >>> 1; F < an;) {
              var Fe = 2 * (F + 1) - 1,
                Pt = w[Fe],
                Ie = Fe + 1,
                qn = w[Ie];
              if (0 > ie(Pt, E))
                Ie < U && 0 > ie(qn, Pt)
                  ? ((w[F] = qn), (w[Ie] = E), (F = Ie))
                  : ((w[F] = Pt), (w[Fe] = E), (F = Fe));
              else if (Ie < U && 0 > ie(qn, E))
                ((w[F] = qn), (w[Ie] = E), (F = Ie));
              else break e;
            }
          }
          return P;
        }
        function ie(w, P) {
          var E = w.sortIndex - P.sortIndex;
          return E !== 0 ? E : w.id - P.id;
        }
        if (
          typeof performance == "object" &&
          typeof performance.now == "function"
        ) {
          var oe = performance;
          T.unstable_now = function () {
            return oe.now();
          };
        } else {
          var se = Date,
            Me = se.now();
          T.unstable_now = function () {
            return se.now() - Me;
          };
        }
        var de = [],
          We = [],
          pr = 1,
          ae = null,
          Z = 3,
          $n = !1,
          Ze = !1,
          Q = !1,
          $ = typeof setTimeout == "function" ? setTimeout : null,
          Yn = typeof clearTimeout == "function" ? clearTimeout : null,
          Xn = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" &&
          navigator.scheduling !== void 0 &&
          navigator.scheduling.isInputPending !== void 0 &&
          navigator.scheduling.isInputPending.bind(navigator.scheduling);
        function Rn(w) {
          for (var P = p(We); P !== null;) {
            if (P.callback === null) Re(We);
            else if (P.startTime <= w)
              (Re(We), (P.sortIndex = P.expirationTime), D(de, P));
            else break;
            P = p(We);
          }
        }
        function we(w) {
          if (((Q = !1), Rn(w), !Ze))
            if (p(de) !== null) ((Ze = !0), xe(sn));
            else {
              var P = p(We);
              P !== null && Jn(we, P.startTime - w);
            }
        }
        function sn(w, P) {
          ((Ze = !1), Q && ((Q = !1), Yn(Je), (Je = -1)), ($n = !0));
          var E = Z;
          try {
            for (
              Rn(P), ae = p(de);
              ae !== null && (!(ae.expirationTime > P) || (w && !_t()));
            ) {
              var F = ae.callback;
              if (typeof F == "function") {
                ((ae.callback = null), (Z = ae.priorityLevel));
                var U = F(ae.expirationTime <= P);
                ((P = T.unstable_now()),
                  typeof U == "function"
                    ? (ae.callback = U)
                    : ae === p(de) && Re(de),
                  Rn(P));
              } else Re(de);
              ae = p(de);
            }
            if (ae !== null) var an = !0;
            else {
              var Fe = p(We);
              (Fe !== null && Jn(we, Fe.startTime - P), (an = !1));
            }
            return an;
          } finally {
            ((ae = null), (Z = E), ($n = !1));
          }
        }
        var De = !1,
          Oe = null,
          Je = -1,
          Gn = 5,
          xt = -1;
        function _t() {
          return !(T.unstable_now() - xt < Gn);
        }
        function Mn() {
          if (Oe !== null) {
            var w = T.unstable_now();
            xt = w;
            var P = !0;
            try {
              P = Oe(!0, w);
            } finally {
              P ? qe() : ((De = !1), (Oe = null));
            }
          } else De = !1;
        }
        var qe;
        if (typeof Xn == "function")
          qe = function () {
            Xn(Mn);
          };
        else if (typeof MessageChannel < "u") {
          var Zn = new MessageChannel(),
            Nt = Zn.port2;
          ((Zn.port1.onmessage = Mn),
            (qe = function () {
              Nt.postMessage(null);
            }));
        } else
          qe = function () {
            $(Mn, 0);
          };
        function xe(w) {
          ((Oe = w), De || ((De = !0), qe()));
        }
        function Jn(w, P) {
          Je = $(function () {
            w(T.unstable_now());
          }, P);
        }
        ((T.unstable_IdlePriority = 5),
          (T.unstable_ImmediatePriority = 1),
          (T.unstable_LowPriority = 4),
          (T.unstable_NormalPriority = 3),
          (T.unstable_Profiling = null),
          (T.unstable_UserBlockingPriority = 2),
          (T.unstable_cancelCallback = function (w) {
            w.callback = null;
          }),
          (T.unstable_continueExecution = function () {
            Ze || $n || ((Ze = !0), xe(sn));
          }),
          (T.unstable_forceFrameRate = function (w) {
            0 > w || 125 < w
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (Gn = 0 < w ? Math.floor(1e3 / w) : 5);
          }),
          (T.unstable_getCurrentPriorityLevel = function () {
            return Z;
          }),
          (T.unstable_getFirstCallbackNode = function () {
            return p(de);
          }),
          (T.unstable_next = function (w) {
            switch (Z) {
              case 1:
              case 2:
              case 3:
                var P = 3;
                break;
              default:
                P = Z;
            }
            var E = Z;
            Z = P;
            try {
              return w();
            } finally {
              Z = E;
            }
          }),
          (T.unstable_pauseExecution = function () {}),
          (T.unstable_requestPaint = function () {}),
          (T.unstable_runWithPriority = function (w, P) {
            switch (w) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                w = 3;
            }
            var E = Z;
            Z = w;
            try {
              return P();
            } finally {
              Z = E;
            }
          }),
          (T.unstable_scheduleCallback = function (w, P, E) {
            var F = T.unstable_now();
            switch (
              (typeof E == "object" && E !== null
                ? ((E = E.delay),
                  (E = typeof E == "number" && 0 < E ? F + E : F))
                : (E = F),
              w)
            ) {
              case 1:
                var U = -1;
                break;
              case 2:
                U = 250;
                break;
              case 5:
                U = 1073741823;
                break;
              case 4:
                U = 1e4;
                break;
              default:
                U = 5e3;
            }
            return (
              (U = E + U),
              (w = {
                id: pr++,
                callback: P,
                priorityLevel: w,
                startTime: E,
                expirationTime: U,
                sortIndex: -1,
              }),
              E > F
                ? ((w.sortIndex = E),
                  D(We, w),
                  p(de) === null &&
                    w === p(We) &&
                    (Q ? (Yn(Je), (Je = -1)) : (Q = !0), Jn(we, E - F)))
                : ((w.sortIndex = U),
                  D(de, w),
                  Ze || $n || ((Ze = !0), xe(sn))),
              w
            );
          }),
          (T.unstable_shouldYield = _t),
          (T.unstable_wrapCallback = function (w) {
            var P = Z;
            return function () {
              var E = Z;
              Z = P;
              try {
                return w.apply(this, arguments);
              } finally {
                Z = E;
              }
            };
          }));
      })(ki)),
    ki
  );
}
var ga;
function xc() {
  return (ga || ((ga = 1), (wi.exports = Cc())), wi.exports);
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var wa;
function _c() {
  if (wa) return ge;
  wa = 1;
  var T = kc(),
    D = xc();
  function p(e) {
    for (
      var n = "https://reactjs.org/docs/error-decoder.html?invariant=" + e,
        t = 1;
      t < arguments.length;
      t++
    )
      n += "&args[]=" + encodeURIComponent(arguments[t]);
    return (
      "Minified React error #" +
      e +
      "; visit " +
      n +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  var Re = new Set(),
    ie = {};
  function oe(e, n) {
    (se(e, n), se(e + "Capture", n));
  }
  function se(e, n) {
    for (ie[e] = n, e = 0; e < n.length; e++) Re.add(n[e]);
  }
  var Me = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    de = Object.prototype.hasOwnProperty,
    We =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    pr = {},
    ae = {};
  function Z(e) {
    return de.call(ae, e)
      ? !0
      : de.call(pr, e)
        ? !1
        : We.test(e)
          ? (ae[e] = !0)
          : ((pr[e] = !0), !1);
  }
  function $n(e, n, t, r) {
    if (t !== null && t.type === 0) return !1;
    switch (typeof n) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r
          ? !1
          : t !== null
            ? !t.acceptsBooleans
            : ((e = e.toLowerCase().slice(0, 5)),
              e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function Ze(e, n, t, r) {
    if (n === null || typeof n > "u" || $n(e, n, t, r)) return !0;
    if (r) return !1;
    if (t !== null)
      switch (t.type) {
        case 3:
          return !n;
        case 4:
          return n === !1;
        case 5:
          return isNaN(n);
        case 6:
          return isNaN(n) || 1 > n;
      }
    return !1;
  }
  function Q(e, n, t, r, l, u, i) {
    ((this.acceptsBooleans = n === 2 || n === 3 || n === 4),
      (this.attributeName = r),
      (this.attributeNamespace = l),
      (this.mustUseProperty = t),
      (this.propertyName = e),
      (this.type = n),
      (this.sanitizeURL = u),
      (this.removeEmptyString = i));
  }
  var $ = {};
  ("children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (e) {
      $[e] = new Q(e, 0, !1, e, null, !1, !1);
    }),
    [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
    ].forEach(function (e) {
      var n = e[0];
      $[n] = new Q(n, 1, !1, e[1], null, !1, !1);
    }),
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(
      function (e) {
        $[e] = new Q(e, 2, !1, e.toLowerCase(), null, !1, !1);
      },
    ),
    [
      "autoReverse",
      "externalResourcesRequired",
      "focusable",
      "preserveAlpha",
    ].forEach(function (e) {
      $[e] = new Q(e, 2, !1, e, null, !1, !1);
    }),
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
      .split(" ")
      .forEach(function (e) {
        $[e] = new Q(e, 3, !1, e.toLowerCase(), null, !1, !1);
      }),
    ["checked", "multiple", "muted", "selected"].forEach(function (e) {
      $[e] = new Q(e, 3, !0, e, null, !1, !1);
    }),
    ["capture", "download"].forEach(function (e) {
      $[e] = new Q(e, 4, !1, e, null, !1, !1);
    }),
    ["cols", "rows", "size", "span"].forEach(function (e) {
      $[e] = new Q(e, 6, !1, e, null, !1, !1);
    }),
    ["rowSpan", "start"].forEach(function (e) {
      $[e] = new Q(e, 5, !1, e.toLowerCase(), null, !1, !1);
    }));
  var Yn = /[\-:]([a-z])/g;
  function Xn(e) {
    return e[1].toUpperCase();
  }
  ("accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (e) {
      var n = e.replace(Yn, Xn);
      $[n] = new Q(n, 1, !1, e, null, !1, !1);
    }),
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
      .split(" ")
      .forEach(function (e) {
        var n = e.replace(Yn, Xn);
        $[n] = new Q(n, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
      }),
    ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
      var n = e.replace(Yn, Xn);
      $[n] = new Q(n, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
    }),
    ["tabIndex", "crossOrigin"].forEach(function (e) {
      $[e] = new Q(e, 1, !1, e.toLowerCase(), null, !1, !1);
    }),
    ($.xlinkHref = new Q(
      "xlinkHref",
      1,
      !1,
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      !1,
    )),
    ["src", "href", "action", "formAction"].forEach(function (e) {
      $[e] = new Q(e, 1, !1, e.toLowerCase(), null, !0, !0);
    }));
  function Rn(e, n, t, r) {
    var l = $.hasOwnProperty(n) ? $[n] : null;
    (l !== null
      ? l.type !== 0
      : r ||
        !(2 < n.length) ||
        (n[0] !== "o" && n[0] !== "O") ||
        (n[1] !== "n" && n[1] !== "N")) &&
      (Ze(n, t, l, r) && (t = null),
      r || l === null
        ? Z(n) &&
          (t === null ? e.removeAttribute(n) : e.setAttribute(n, "" + t))
        : l.mustUseProperty
          ? (e[l.propertyName] = t === null ? (l.type === 3 ? !1 : "") : t)
          : ((n = l.attributeName),
            (r = l.attributeNamespace),
            t === null
              ? e.removeAttribute(n)
              : ((l = l.type),
                (t = l === 3 || (l === 4 && t === !0) ? "" : "" + t),
                r ? e.setAttributeNS(r, n, t) : e.setAttribute(n, t))));
  }
  var we = T.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    sn = Symbol.for("react.element"),
    De = Symbol.for("react.portal"),
    Oe = Symbol.for("react.fragment"),
    Je = Symbol.for("react.strict_mode"),
    Gn = Symbol.for("react.profiler"),
    xt = Symbol.for("react.provider"),
    _t = Symbol.for("react.context"),
    Mn = Symbol.for("react.forward_ref"),
    qe = Symbol.for("react.suspense"),
    Zn = Symbol.for("react.suspense_list"),
    Nt = Symbol.for("react.memo"),
    xe = Symbol.for("react.lazy"),
    Jn = Symbol.for("react.offscreen"),
    w = Symbol.iterator;
  function P(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (w && e[w]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var E = Object.assign,
    F;
  function U(e) {
    if (F === void 0)
      try {
        throw Error();
      } catch (t) {
        var n = t.stack.trim().match(/\n( *(at )?)/);
        F = (n && n[1]) || "";
      }
    return (
      `
` +
      F +
      e
    );
  }
  var an = !1;
  function Fe(e, n) {
    if (!e || an) return "";
    an = !0;
    var t = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (n)
        if (
          ((n = function () {
            throw Error();
          }),
          Object.defineProperty(n.prototype, "props", {
            set: function () {
              throw Error();
            },
          }),
          typeof Reflect == "object" && Reflect.construct)
        ) {
          try {
            Reflect.construct(n, []);
          } catch (d) {
            var r = d;
          }
          Reflect.construct(e, [], n);
        } else {
          try {
            n.call();
          } catch (d) {
            r = d;
          }
          e.call(n.prototype);
        }
      else {
        try {
          throw Error();
        } catch (d) {
          r = d;
        }
        e();
      }
    } catch (d) {
      if (d && r && typeof d.stack == "string") {
        for (
          var l = d.stack.split(`
`),
            u = r.stack.split(`
`),
            i = l.length - 1,
            o = u.length - 1;
          1 <= i && 0 <= o && l[i] !== u[o];
        )
          o--;
        for (; 1 <= i && 0 <= o; i--, o--)
          if (l[i] !== u[o]) {
            if (i !== 1 || o !== 1)
              do
                if ((i--, o--, 0 > o || l[i] !== u[o])) {
                  var s =
                    `
` + l[i].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      s.includes("<anonymous>") &&
                      (s = s.replace("<anonymous>", e.displayName)),
                    s
                  );
                }
              while (1 <= i && 0 <= o);
            break;
          }
      }
    } finally {
      ((an = !1), (Error.prepareStackTrace = t));
    }
    return (e = e ? e.displayName || e.name : "") ? U(e) : "";
  }
  function Pt(e) {
    switch (e.tag) {
      case 5:
        return U(e.type);
      case 16:
        return U("Lazy");
      case 13:
        return U("Suspense");
      case 19:
        return U("SuspenseList");
      case 0:
      case 2:
      case 15:
        return ((e = Fe(e.type, !1)), e);
      case 11:
        return ((e = Fe(e.type.render, !1)), e);
      case 1:
        return ((e = Fe(e.type, !0)), e);
      default:
        return "";
    }
  }
  function Ie(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Oe:
        return "Fragment";
      case De:
        return "Portal";
      case Gn:
        return "Profiler";
      case Je:
        return "StrictMode";
      case qe:
        return "Suspense";
      case Zn:
        return "SuspenseList";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case _t:
          return (e.displayName || "Context") + ".Consumer";
        case xt:
          return (e._context.displayName || "Context") + ".Provider";
        case Mn:
          var n = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = n.displayName || n.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case Nt:
          return (
            (n = e.displayName || null),
            n !== null ? n : Ie(e.type) || "Memo"
          );
        case xe:
          ((n = e._payload), (e = e._init));
          try {
            return Ie(e(n));
          } catch {}
      }
    return null;
  }
  function qn(e) {
    var n = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (n.displayName || "Context") + ".Consumer";
      case 10:
        return (n._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return (
          (e = n.render),
          (e = e.displayName || e.name || ""),
          n.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
        );
      case 7:
        return "Fragment";
      case 5:
        return n;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return Ie(n);
      case 8:
        return n === Je ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof n == "function") return n.displayName || n.name || null;
        if (typeof n == "string") return n;
    }
    return null;
  }
  function fn(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Si(e) {
    var n = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (n === "checkbox" || n === "radio")
    );
  }
  function Ea(e) {
    var n = Si(e) ? "checked" : "value",
      t = Object.getOwnPropertyDescriptor(e.constructor.prototype, n),
      r = "" + e[n];
    if (
      !e.hasOwnProperty(n) &&
      typeof t < "u" &&
      typeof t.get == "function" &&
      typeof t.set == "function"
    ) {
      var l = t.get,
        u = t.set;
      return (
        Object.defineProperty(e, n, {
          configurable: !0,
          get: function () {
            return l.call(this);
          },
          set: function (i) {
            ((r = "" + i), u.call(this, i));
          },
        }),
        Object.defineProperty(e, n, { enumerable: t.enumerable }),
        {
          getValue: function () {
            return r;
          },
          setValue: function (i) {
            r = "" + i;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[n]);
          },
        }
      );
    }
  }
  function mr(e) {
    e._valueTracker || (e._valueTracker = Ea(e));
  }
  function Ei(e) {
    if (!e) return !1;
    var n = e._valueTracker;
    if (!n) return !0;
    var t = n.getValue(),
      r = "";
    return (
      e && (r = Si(e) ? (e.checked ? "true" : "false") : e.value),
      (e = r),
      e !== t ? (n.setValue(e), !0) : !1
    );
  }
  function vr(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function _l(e, n) {
    var t = n.checked;
    return E({}, n, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: t ?? e._wrapperState.initialChecked,
    });
  }
  function Ci(e, n) {
    var t = n.defaultValue == null ? "" : n.defaultValue,
      r = n.checked != null ? n.checked : n.defaultChecked;
    ((t = fn(n.value != null ? n.value : t)),
      (e._wrapperState = {
        initialChecked: r,
        initialValue: t,
        controlled:
          n.type === "checkbox" || n.type === "radio"
            ? n.checked != null
            : n.value != null,
      }));
  }
  function xi(e, n) {
    ((n = n.checked), n != null && Rn(e, "checked", n, !1));
  }
  function Nl(e, n) {
    xi(e, n);
    var t = fn(n.value),
      r = n.type;
    if (t != null)
      r === "number"
        ? ((t === 0 && e.value === "") || e.value != t) && (e.value = "" + t)
        : e.value !== "" + t && (e.value = "" + t);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    (n.hasOwnProperty("value")
      ? Pl(e, n.type, t)
      : n.hasOwnProperty("defaultValue") && Pl(e, n.type, fn(n.defaultValue)),
      n.checked == null &&
        n.defaultChecked != null &&
        (e.defaultChecked = !!n.defaultChecked));
  }
  function _i(e, n, t) {
    if (n.hasOwnProperty("value") || n.hasOwnProperty("defaultValue")) {
      var r = n.type;
      if (!(
        (r !== "submit" && r !== "reset") ||
        (n.value !== void 0 && n.value !== null)
      ))
        return;
      ((n = "" + e._wrapperState.initialValue),
        t || n === e.value || (e.value = n),
        (e.defaultValue = n));
    }
    ((t = e.name),
      t !== "" && (e.name = ""),
      (e.defaultChecked = !!e._wrapperState.initialChecked),
      t !== "" && (e.name = t));
  }
  function Pl(e, n, t) {
    (n !== "number" || vr(e.ownerDocument) !== e) &&
      (t == null
        ? (e.defaultValue = "" + e._wrapperState.initialValue)
        : e.defaultValue !== "" + t && (e.defaultValue = "" + t));
  }
  var zt = Array.isArray;
  function bn(e, n, t, r) {
    if (((e = e.options), n)) {
      n = {};
      for (var l = 0; l < t.length; l++) n["$" + t[l]] = !0;
      for (t = 0; t < e.length; t++)
        ((l = n.hasOwnProperty("$" + e[t].value)),
          e[t].selected !== l && (e[t].selected = l),
          l && r && (e[t].defaultSelected = !0));
    } else {
      for (t = "" + fn(t), n = null, l = 0; l < e.length; l++) {
        if (e[l].value === t) {
          ((e[l].selected = !0), r && (e[l].defaultSelected = !0));
          return;
        }
        n !== null || e[l].disabled || (n = e[l]);
      }
      n !== null && (n.selected = !0);
    }
  }
  function zl(e, n) {
    if (n.dangerouslySetInnerHTML != null) throw Error(p(91));
    return E({}, n, {
      value: void 0,
      defaultValue: void 0,
      children: "" + e._wrapperState.initialValue,
    });
  }
  function Ni(e, n) {
    var t = n.value;
    if (t == null) {
      if (((t = n.children), (n = n.defaultValue), t != null)) {
        if (n != null) throw Error(p(92));
        if (zt(t)) {
          if (1 < t.length) throw Error(p(93));
          t = t[0];
        }
        n = t;
      }
      (n == null && (n = ""), (t = n));
    }
    e._wrapperState = { initialValue: fn(t) };
  }
  function Pi(e, n) {
    var t = fn(n.value),
      r = fn(n.defaultValue);
    (t != null &&
      ((t = "" + t),
      t !== e.value && (e.value = t),
      n.defaultValue == null && e.defaultValue !== t && (e.defaultValue = t)),
      r != null && (e.defaultValue = "" + r));
  }
  function zi(e) {
    var n = e.textContent;
    n === e._wrapperState.initialValue &&
      n !== "" &&
      n !== null &&
      (e.value = n);
  }
  function Ti(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Tl(e, n) {
    return e == null || e === "http://www.w3.org/1999/xhtml"
      ? Ti(n)
      : e === "http://www.w3.org/2000/svg" && n === "foreignObject"
        ? "http://www.w3.org/1999/xhtml"
        : e;
  }
  var hr,
    Li = (function (e) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
        ? function (n, t, r, l) {
            MSApp.execUnsafeLocalFunction(function () {
              return e(n, t, r, l);
            });
          }
        : e;
    })(function (e, n) {
      if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
        e.innerHTML = n;
      else {
        for (
          hr = hr || document.createElement("div"),
            hr.innerHTML = "<svg>" + n.valueOf().toString() + "</svg>",
            n = hr.firstChild;
          e.firstChild;
        )
          e.removeChild(e.firstChild);
        for (; n.firstChild;) e.appendChild(n.firstChild);
      }
    });
  function Tt(e, n) {
    if (n) {
      var t = e.firstChild;
      if (t && t === e.lastChild && t.nodeType === 3) {
        t.nodeValue = n;
        return;
      }
    }
    e.textContent = n;
  }
  var Lt = {
      animationIterationCount: !0,
      aspectRatio: !0,
      borderImageOutset: !0,
      borderImageSlice: !0,
      borderImageWidth: !0,
      boxFlex: !0,
      boxFlexGroup: !0,
      boxOrdinalGroup: !0,
      columnCount: !0,
      columns: !0,
      flex: !0,
      flexGrow: !0,
      flexPositive: !0,
      flexShrink: !0,
      flexNegative: !0,
      flexOrder: !0,
      gridArea: !0,
      gridRow: !0,
      gridRowEnd: !0,
      gridRowSpan: !0,
      gridRowStart: !0,
      gridColumn: !0,
      gridColumnEnd: !0,
      gridColumnSpan: !0,
      gridColumnStart: !0,
      fontWeight: !0,
      lineClamp: !0,
      lineHeight: !0,
      opacity: !0,
      order: !0,
      orphans: !0,
      tabSize: !0,
      widows: !0,
      zIndex: !0,
      zoom: !0,
      fillOpacity: !0,
      floodOpacity: !0,
      stopOpacity: !0,
      strokeDasharray: !0,
      strokeDashoffset: !0,
      strokeMiterlimit: !0,
      strokeOpacity: !0,
      strokeWidth: !0,
    },
    Ca = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Lt).forEach(function (e) {
    Ca.forEach(function (n) {
      ((n = n + e.charAt(0).toUpperCase() + e.substring(1)), (Lt[n] = Lt[e]));
    });
  });
  function Ri(e, n, t) {
    return n == null || typeof n == "boolean" || n === ""
      ? ""
      : t || typeof n != "number" || n === 0 || (Lt.hasOwnProperty(e) && Lt[e])
        ? ("" + n).trim()
        : n + "px";
  }
  function Mi(e, n) {
    e = e.style;
    for (var t in n)
      if (n.hasOwnProperty(t)) {
        var r = t.indexOf("--") === 0,
          l = Ri(t, n[t], r);
        (t === "float" && (t = "cssFloat"),
          r ? e.setProperty(t, l) : (e[t] = l));
      }
  }
  var xa = E(
    { menuitem: !0 },
    {
      area: !0,
      base: !0,
      br: !0,
      col: !0,
      embed: !0,
      hr: !0,
      img: !0,
      input: !0,
      keygen: !0,
      link: !0,
      meta: !0,
      param: !0,
      source: !0,
      track: !0,
      wbr: !0,
    },
  );
  function Ll(e, n) {
    if (n) {
      if (xa[e] && (n.children != null || n.dangerouslySetInnerHTML != null))
        throw Error(p(137, e));
      if (n.dangerouslySetInnerHTML != null) {
        if (n.children != null) throw Error(p(60));
        if (
          typeof n.dangerouslySetInnerHTML != "object" ||
          !("__html" in n.dangerouslySetInnerHTML)
        )
          throw Error(p(61));
      }
      if (n.style != null && typeof n.style != "object") throw Error(p(62));
    }
  }
  function Rl(e, n) {
    if (e.indexOf("-") === -1) return typeof n.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Ml = null;
  function Dl(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var Ol = null,
    et = null,
    nt = null;
  function Di(e) {
    if ((e = qt(e))) {
      if (typeof Ol != "function") throw Error(p(280));
      var n = e.stateNode;
      n && ((n = Vr(n)), Ol(e.stateNode, e.type, n));
    }
  }
  function Oi(e) {
    et ? (nt ? nt.push(e) : (nt = [e])) : (et = e);
  }
  function Fi() {
    if (et) {
      var e = et,
        n = nt;
      if (((nt = et = null), Di(e), n)) for (e = 0; e < n.length; e++) Di(n[e]);
    }
  }
  function Ii(e, n) {
    return e(n);
  }
  function ji() {}
  var Fl = !1;
  function Ui(e, n, t) {
    if (Fl) return e(n, t);
    Fl = !0;
    try {
      return Ii(e, n, t);
    } finally {
      ((Fl = !1), (et !== null || nt !== null) && (ji(), Fi()));
    }
  }
  function Rt(e, n) {
    var t = e.stateNode;
    if (t === null) return null;
    var r = Vr(t);
    if (r === null) return null;
    t = r[n];
    e: switch (n) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        ((r = !r.disabled) ||
          ((e = e.type),
          (r = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !r));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (t && typeof t != "function") throw Error(p(231, n, typeof t));
    return t;
  }
  var Il = !1;
  if (Me)
    try {
      var Mt = {};
      (Object.defineProperty(Mt, "passive", {
        get: function () {
          Il = !0;
        },
      }),
        window.addEventListener("test", Mt, Mt),
        window.removeEventListener("test", Mt, Mt));
    } catch {
      Il = !1;
    }
  function _a(e, n, t, r, l, u, i, o, s) {
    var d = Array.prototype.slice.call(arguments, 3);
    try {
      n.apply(t, d);
    } catch (v) {
      this.onError(v);
    }
  }
  var Dt = !1,
    yr = null,
    gr = !1,
    jl = null,
    Na = {
      onError: function (e) {
        ((Dt = !0), (yr = e));
      },
    };
  function Pa(e, n, t, r, l, u, i, o, s) {
    ((Dt = !1), (yr = null), _a.apply(Na, arguments));
  }
  function za(e, n, t, r, l, u, i, o, s) {
    if ((Pa.apply(this, arguments), Dt)) {
      if (Dt) {
        var d = yr;
        ((Dt = !1), (yr = null));
      } else throw Error(p(198));
      gr || ((gr = !0), (jl = d));
    }
  }
  function Dn(e) {
    var n = e,
      t = e;
    if (e.alternate) for (; n.return;) n = n.return;
    else {
      e = n;
      do ((n = e), (n.flags & 4098) !== 0 && (t = n.return), (e = n.return));
      while (e);
    }
    return n.tag === 3 ? t : null;
  }
  function Vi(e) {
    if (e.tag === 13) {
      var n = e.memoizedState;
      if (
        (n === null && ((e = e.alternate), e !== null && (n = e.memoizedState)),
        n !== null)
      )
        return n.dehydrated;
    }
    return null;
  }
  function Bi(e) {
    if (Dn(e) !== e) throw Error(p(188));
  }
  function Ta(e) {
    var n = e.alternate;
    if (!n) {
      if (((n = Dn(e)), n === null)) throw Error(p(188));
      return n !== e ? null : e;
    }
    for (var t = e, r = n; ;) {
      var l = t.return;
      if (l === null) break;
      var u = l.alternate;
      if (u === null) {
        if (((r = l.return), r !== null)) {
          t = r;
          continue;
        }
        break;
      }
      if (l.child === u.child) {
        for (u = l.child; u;) {
          if (u === t) return (Bi(l), e);
          if (u === r) return (Bi(l), n);
          u = u.sibling;
        }
        throw Error(p(188));
      }
      if (t.return !== r.return) ((t = l), (r = u));
      else {
        for (var i = !1, o = l.child; o;) {
          if (o === t) {
            ((i = !0), (t = l), (r = u));
            break;
          }
          if (o === r) {
            ((i = !0), (r = l), (t = u));
            break;
          }
          o = o.sibling;
        }
        if (!i) {
          for (o = u.child; o;) {
            if (o === t) {
              ((i = !0), (t = u), (r = l));
              break;
            }
            if (o === r) {
              ((i = !0), (r = u), (t = l));
              break;
            }
            o = o.sibling;
          }
          if (!i) throw Error(p(189));
        }
      }
      if (t.alternate !== r) throw Error(p(190));
    }
    if (t.tag !== 3) throw Error(p(188));
    return t.stateNode.current === t ? e : n;
  }
  function Ai(e) {
    return ((e = Ta(e)), e !== null ? Hi(e) : null);
  }
  function Hi(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null;) {
      var n = Hi(e);
      if (n !== null) return n;
      e = e.sibling;
    }
    return null;
  }
  var Qi = D.unstable_scheduleCallback,
    Wi = D.unstable_cancelCallback,
    La = D.unstable_shouldYield,
    Ra = D.unstable_requestPaint,
    W = D.unstable_now,
    Ma = D.unstable_getCurrentPriorityLevel,
    Ul = D.unstable_ImmediatePriority,
    Ki = D.unstable_UserBlockingPriority,
    wr = D.unstable_NormalPriority,
    Da = D.unstable_LowPriority,
    $i = D.unstable_IdlePriority,
    kr = null,
    Ke = null;
  function Oa(e) {
    if (Ke && typeof Ke.onCommitFiberRoot == "function")
      try {
        Ke.onCommitFiberRoot(kr, e, void 0, (e.current.flags & 128) === 128);
      } catch {}
  }
  var je = Math.clz32 ? Math.clz32 : ja,
    Fa = Math.log,
    Ia = Math.LN2;
  function ja(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((Fa(e) / Ia) | 0)) | 0);
  }
  var Sr = 64,
    Er = 4194304;
  function Ot(e) {
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function Cr(e, n) {
    var t = e.pendingLanes;
    if (t === 0) return 0;
    var r = 0,
      l = e.suspendedLanes,
      u = e.pingedLanes,
      i = t & 268435455;
    if (i !== 0) {
      var o = i & ~l;
      o !== 0 ? (r = Ot(o)) : ((u &= i), u !== 0 && (r = Ot(u)));
    } else ((i = t & ~l), i !== 0 ? (r = Ot(i)) : u !== 0 && (r = Ot(u)));
    if (r === 0) return 0;
    if (
      n !== 0 &&
      n !== r &&
      (n & l) === 0 &&
      ((l = r & -r), (u = n & -n), l >= u || (l === 16 && (u & 4194240) !== 0))
    )
      return n;
    if (((r & 4) !== 0 && (r |= t & 16), (n = e.entangledLanes), n !== 0))
      for (e = e.entanglements, n &= r; 0 < n;)
        ((t = 31 - je(n)), (l = 1 << t), (r |= e[t]), (n &= ~l));
    return r;
  }
  function Ua(e, n) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return n + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return n + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Va(e, n) {
    for (
      var t = e.suspendedLanes,
        r = e.pingedLanes,
        l = e.expirationTimes,
        u = e.pendingLanes;
      0 < u;
    ) {
      var i = 31 - je(u),
        o = 1 << i,
        s = l[i];
      (s === -1
        ? ((o & t) === 0 || (o & r) !== 0) && (l[i] = Ua(o, n))
        : s <= n && (e.expiredLanes |= o),
        (u &= ~o));
    }
  }
  function Vl(e) {
    return (
      (e = e.pendingLanes & -1073741825),
      e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
    );
  }
  function Yi() {
    var e = Sr;
    return ((Sr <<= 1), (Sr & 4194240) === 0 && (Sr = 64), e);
  }
  function Bl(e) {
    for (var n = [], t = 0; 31 > t; t++) n.push(e);
    return n;
  }
  function Ft(e, n, t) {
    ((e.pendingLanes |= n),
      n !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
      (e = e.eventTimes),
      (n = 31 - je(n)),
      (e[n] = t));
  }
  function Ba(e, n) {
    var t = e.pendingLanes & ~n;
    ((e.pendingLanes = n),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.expiredLanes &= n),
      (e.mutableReadLanes &= n),
      (e.entangledLanes &= n),
      (n = e.entanglements));
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < t;) {
      var l = 31 - je(t),
        u = 1 << l;
      ((n[l] = 0), (r[l] = -1), (e[l] = -1), (t &= ~u));
    }
  }
  function Al(e, n) {
    var t = (e.entangledLanes |= n);
    for (e = e.entanglements; t;) {
      var r = 31 - je(t),
        l = 1 << r;
      ((l & n) | (e[r] & n) && (e[r] |= n), (t &= ~l));
    }
  }
  var M = 0;
  function Xi(e) {
    return (
      (e &= -e),
      1 < e ? (4 < e ? ((e & 268435455) !== 0 ? 16 : 536870912) : 4) : 1
    );
  }
  var Gi,
    Hl,
    Zi,
    Ji,
    qi,
    Ql = !1,
    xr = [],
    cn = null,
    dn = null,
    pn = null,
    It = new Map(),
    jt = new Map(),
    mn = [],
    Aa =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " ",
      );
  function bi(e, n) {
    switch (e) {
      case "focusin":
      case "focusout":
        cn = null;
        break;
      case "dragenter":
      case "dragleave":
        dn = null;
        break;
      case "mouseover":
      case "mouseout":
        pn = null;
        break;
      case "pointerover":
      case "pointerout":
        It.delete(n.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        jt.delete(n.pointerId);
    }
  }
  function Ut(e, n, t, r, l, u) {
    return e === null || e.nativeEvent !== u
      ? ((e = {
          blockedOn: n,
          domEventName: t,
          eventSystemFlags: r,
          nativeEvent: u,
          targetContainers: [l],
        }),
        n !== null && ((n = qt(n)), n !== null && Hl(n)),
        e)
      : ((e.eventSystemFlags |= r),
        (n = e.targetContainers),
        l !== null && n.indexOf(l) === -1 && n.push(l),
        e);
  }
  function Ha(e, n, t, r, l) {
    switch (n) {
      case "focusin":
        return ((cn = Ut(cn, e, n, t, r, l)), !0);
      case "dragenter":
        return ((dn = Ut(dn, e, n, t, r, l)), !0);
      case "mouseover":
        return ((pn = Ut(pn, e, n, t, r, l)), !0);
      case "pointerover":
        var u = l.pointerId;
        return (It.set(u, Ut(It.get(u) || null, e, n, t, r, l)), !0);
      case "gotpointercapture":
        return (
          (u = l.pointerId),
          jt.set(u, Ut(jt.get(u) || null, e, n, t, r, l)),
          !0
        );
    }
    return !1;
  }
  function eo(e) {
    var n = On(e.target);
    if (n !== null) {
      var t = Dn(n);
      if (t !== null) {
        if (((n = t.tag), n === 13)) {
          if (((n = Vi(t)), n !== null)) {
            ((e.blockedOn = n),
              qi(e.priority, function () {
                Zi(t);
              }));
            return;
          }
        } else if (n === 3 && t.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = t.tag === 3 ? t.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function _r(e) {
    if (e.blockedOn !== null) return !1;
    for (var n = e.targetContainers; 0 < n.length;) {
      var t = Kl(e.domEventName, e.eventSystemFlags, n[0], e.nativeEvent);
      if (t === null) {
        t = e.nativeEvent;
        var r = new t.constructor(t.type, t);
        ((Ml = r), t.target.dispatchEvent(r), (Ml = null));
      } else return ((n = qt(t)), n !== null && Hl(n), (e.blockedOn = t), !1);
      n.shift();
    }
    return !0;
  }
  function no(e, n, t) {
    _r(e) && t.delete(n);
  }
  function Qa() {
    ((Ql = !1),
      cn !== null && _r(cn) && (cn = null),
      dn !== null && _r(dn) && (dn = null),
      pn !== null && _r(pn) && (pn = null),
      It.forEach(no),
      jt.forEach(no));
  }
  function Vt(e, n) {
    e.blockedOn === n &&
      ((e.blockedOn = null),
      Ql ||
        ((Ql = !0),
        D.unstable_scheduleCallback(D.unstable_NormalPriority, Qa)));
  }
  function Bt(e) {
    function n(l) {
      return Vt(l, e);
    }
    if (0 < xr.length) {
      Vt(xr[0], e);
      for (var t = 1; t < xr.length; t++) {
        var r = xr[t];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (
      cn !== null && Vt(cn, e),
        dn !== null && Vt(dn, e),
        pn !== null && Vt(pn, e),
        It.forEach(n),
        jt.forEach(n),
        t = 0;
      t < mn.length;
      t++
    )
      ((r = mn[t]), r.blockedOn === e && (r.blockedOn = null));
    for (; 0 < mn.length && ((t = mn[0]), t.blockedOn === null);)
      (eo(t), t.blockedOn === null && mn.shift());
  }
  var tt = we.ReactCurrentBatchConfig,
    Nr = !0;
  function Wa(e, n, t, r) {
    var l = M,
      u = tt.transition;
    tt.transition = null;
    try {
      ((M = 1), Wl(e, n, t, r));
    } finally {
      ((M = l), (tt.transition = u));
    }
  }
  function Ka(e, n, t, r) {
    var l = M,
      u = tt.transition;
    tt.transition = null;
    try {
      ((M = 4), Wl(e, n, t, r));
    } finally {
      ((M = l), (tt.transition = u));
    }
  }
  function Wl(e, n, t, r) {
    if (Nr) {
      var l = Kl(e, n, t, r);
      if (l === null) (su(e, n, r, Pr, t), bi(e, r));
      else if (Ha(l, e, n, t, r)) r.stopPropagation();
      else if ((bi(e, r), n & 4 && -1 < Aa.indexOf(e))) {
        for (; l !== null;) {
          var u = qt(l);
          if (
            (u !== null && Gi(u),
            (u = Kl(e, n, t, r)),
            u === null && su(e, n, r, Pr, t),
            u === l)
          )
            break;
          l = u;
        }
        l !== null && r.stopPropagation();
      } else su(e, n, r, null, t);
    }
  }
  var Pr = null;
  function Kl(e, n, t, r) {
    if (((Pr = null), (e = Dl(r)), (e = On(e)), e !== null))
      if (((n = Dn(e)), n === null)) e = null;
      else if (((t = n.tag), t === 13)) {
        if (((e = Vi(n)), e !== null)) return e;
        e = null;
      } else if (t === 3) {
        if (n.stateNode.current.memoizedState.isDehydrated)
          return n.tag === 3 ? n.stateNode.containerInfo : null;
        e = null;
      } else n !== e && (e = null);
    return ((Pr = e), null);
  }
  function to(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (Ma()) {
          case Ul:
            return 1;
          case Ki:
            return 4;
          case wr:
          case Da:
            return 16;
          case $i:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var vn = null,
    $l = null,
    zr = null;
  function ro() {
    if (zr) return zr;
    var e,
      n = $l,
      t = n.length,
      r,
      l = "value" in vn ? vn.value : vn.textContent,
      u = l.length;
    for (e = 0; e < t && n[e] === l[e]; e++);
    var i = t - e;
    for (r = 1; r <= i && n[t - r] === l[u - r]; r++);
    return (zr = l.slice(e, 1 < r ? 1 - r : void 0));
  }
  function Tr(e) {
    var n = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && n === 13 && (e = 13))
        : (e = n),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function Lr() {
    return !0;
  }
  function lo() {
    return !1;
  }
  function ke(e) {
    function n(t, r, l, u, i) {
      ((this._reactName = t),
        (this._targetInst = l),
        (this.type = r),
        (this.nativeEvent = u),
        (this.target = i),
        (this.currentTarget = null));
      for (var o in e)
        e.hasOwnProperty(o) && ((t = e[o]), (this[o] = t ? t(u) : u[o]));
      return (
        (this.isDefaultPrevented = (
          u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1
        )
          ? Lr
          : lo),
        (this.isPropagationStopped = lo),
        this
      );
    }
    return (
      E(n.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var t = this.nativeEvent;
          t &&
            (t.preventDefault
              ? t.preventDefault()
              : typeof t.returnValue != "unknown" && (t.returnValue = !1),
            (this.isDefaultPrevented = Lr));
        },
        stopPropagation: function () {
          var t = this.nativeEvent;
          t &&
            (t.stopPropagation
              ? t.stopPropagation()
              : typeof t.cancelBubble != "unknown" && (t.cancelBubble = !0),
            (this.isPropagationStopped = Lr));
        },
        persist: function () {},
        isPersistent: Lr,
      }),
      n
    );
  }
  var rt = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Yl = ke(rt),
    At = E({}, rt, { view: 0, detail: 0 }),
    $a = ke(At),
    Xl,
    Gl,
    Ht,
    Rr = E({}, At, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: Jl,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== Ht &&
              (Ht && e.type === "mousemove"
                ? ((Xl = e.screenX - Ht.screenX), (Gl = e.screenY - Ht.screenY))
                : (Gl = Xl = 0),
              (Ht = e)),
            Xl);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : Gl;
      },
    }),
    uo = ke(Rr),
    Ya = E({}, Rr, { dataTransfer: 0 }),
    Xa = ke(Ya),
    Ga = E({}, At, { relatedTarget: 0 }),
    Zl = ke(Ga),
    Za = E({}, rt, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Ja = ke(Za),
    qa = E({}, rt, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    ba = ke(qa),
    ef = E({}, rt, { data: 0 }),
    io = ke(ef),
    nf = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    tf = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    rf = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function lf(e) {
    var n = this.nativeEvent;
    return n.getModifierState
      ? n.getModifierState(e)
      : (e = rf[e])
        ? !!n[e]
        : !1;
  }
  function Jl() {
    return lf;
  }
  var uf = E({}, At, {
      key: function (e) {
        if (e.key) {
          var n = nf[e.key] || e.key;
          if (n !== "Unidentified") return n;
        }
        return e.type === "keypress"
          ? ((e = Tr(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? tf[e.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Jl,
      charCode: function (e) {
        return e.type === "keypress" ? Tr(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? Tr(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    of = ke(uf),
    sf = E({}, Rr, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    oo = ke(sf),
    af = E({}, At, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Jl,
    }),
    ff = ke(af),
    cf = E({}, rt, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    df = ke(cf),
    pf = E({}, Rr, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    mf = ke(pf),
    vf = [9, 13, 27, 32],
    ql = Me && "CompositionEvent" in window,
    Qt = null;
  Me && "documentMode" in document && (Qt = document.documentMode);
  var hf = Me && "TextEvent" in window && !Qt,
    so = Me && (!ql || (Qt && 8 < Qt && 11 >= Qt)),
    ao = " ",
    fo = !1;
  function co(e, n) {
    switch (e) {
      case "keyup":
        return vf.indexOf(n.keyCode) !== -1;
      case "keydown":
        return n.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function po(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var lt = !1;
  function yf(e, n) {
    switch (e) {
      case "compositionend":
        return po(n);
      case "keypress":
        return n.which !== 32 ? null : ((fo = !0), ao);
      case "textInput":
        return ((e = n.data), e === ao && fo ? null : e);
      default:
        return null;
    }
  }
  function gf(e, n) {
    if (lt)
      return e === "compositionend" || (!ql && co(e, n))
        ? ((e = ro()), (zr = $l = vn = null), (lt = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(n.ctrlKey || n.altKey || n.metaKey) || (n.ctrlKey && n.altKey)) {
          if (n.char && 1 < n.char.length) return n.char;
          if (n.which) return String.fromCharCode(n.which);
        }
        return null;
      case "compositionend":
        return so && n.locale !== "ko" ? null : n.data;
      default:
        return null;
    }
  }
  var wf = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function mo(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n === "input" ? !!wf[e.type] : n === "textarea";
  }
  function vo(e, n, t, r) {
    (Oi(r),
      (n = Ir(n, "onChange")),
      0 < n.length &&
        ((t = new Yl("onChange", "change", null, t, r)),
        e.push({ event: t, listeners: n })));
  }
  var Wt = null,
    Kt = null;
  function kf(e) {
    Do(e, 0);
  }
  function Mr(e) {
    var n = at(e);
    if (Ei(n)) return e;
  }
  function Sf(e, n) {
    if (e === "change") return n;
  }
  var ho = !1;
  if (Me) {
    var bl;
    if (Me) {
      var eu = "oninput" in document;
      if (!eu) {
        var yo = document.createElement("div");
        (yo.setAttribute("oninput", "return;"),
          (eu = typeof yo.oninput == "function"));
      }
      bl = eu;
    } else bl = !1;
    ho = bl && (!document.documentMode || 9 < document.documentMode);
  }
  function go() {
    Wt && (Wt.detachEvent("onpropertychange", wo), (Kt = Wt = null));
  }
  function wo(e) {
    if (e.propertyName === "value" && Mr(Kt)) {
      var n = [];
      (vo(n, Kt, e, Dl(e)), Ui(kf, n));
    }
  }
  function Ef(e, n, t) {
    e === "focusin"
      ? (go(), (Wt = n), (Kt = t), Wt.attachEvent("onpropertychange", wo))
      : e === "focusout" && go();
  }
  function Cf(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Mr(Kt);
  }
  function xf(e, n) {
    if (e === "click") return Mr(n);
  }
  function _f(e, n) {
    if (e === "input" || e === "change") return Mr(n);
  }
  function Nf(e, n) {
    return (e === n && (e !== 0 || 1 / e === 1 / n)) || (e !== e && n !== n);
  }
  var Ue = typeof Object.is == "function" ? Object.is : Nf;
  function $t(e, n) {
    if (Ue(e, n)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof n != "object" ||
      n === null
    )
      return !1;
    var t = Object.keys(e),
      r = Object.keys(n);
    if (t.length !== r.length) return !1;
    for (r = 0; r < t.length; r++) {
      var l = t[r];
      if (!de.call(n, l) || !Ue(e[l], n[l])) return !1;
    }
    return !0;
  }
  function ko(e) {
    for (; e && e.firstChild;) e = e.firstChild;
    return e;
  }
  function So(e, n) {
    var t = ko(e);
    e = 0;
    for (var r; t;) {
      if (t.nodeType === 3) {
        if (((r = e + t.textContent.length), e <= n && r >= n))
          return { node: t, offset: n - e };
        e = r;
      }
      e: {
        for (; t;) {
          if (t.nextSibling) {
            t = t.nextSibling;
            break e;
          }
          t = t.parentNode;
        }
        t = void 0;
      }
      t = ko(t);
    }
  }
  function Eo(e, n) {
    return e && n
      ? e === n
        ? !0
        : e && e.nodeType === 3
          ? !1
          : n && n.nodeType === 3
            ? Eo(e, n.parentNode)
            : "contains" in e
              ? e.contains(n)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(n) & 16)
                : !1
      : !1;
  }
  function Co() {
    for (var e = window, n = vr(); n instanceof e.HTMLIFrameElement;) {
      try {
        var t = typeof n.contentWindow.location.href == "string";
      } catch {
        t = !1;
      }
      if (t) e = n.contentWindow;
      else break;
      n = vr(e.document);
    }
    return n;
  }
  function nu(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      n &&
      ((n === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        n === "textarea" ||
        e.contentEditable === "true")
    );
  }
  function Pf(e) {
    var n = Co(),
      t = e.focusedElem,
      r = e.selectionRange;
    if (
      n !== t &&
      t &&
      t.ownerDocument &&
      Eo(t.ownerDocument.documentElement, t)
    ) {
      if (r !== null && nu(t)) {
        if (
          ((n = r.start),
          (e = r.end),
          e === void 0 && (e = n),
          "selectionStart" in t)
        )
          ((t.selectionStart = n),
            (t.selectionEnd = Math.min(e, t.value.length)));
        else if (
          ((e = ((n = t.ownerDocument || document) && n.defaultView) || window),
          e.getSelection)
        ) {
          e = e.getSelection();
          var l = t.textContent.length,
            u = Math.min(r.start, l);
          ((r = r.end === void 0 ? u : Math.min(r.end, l)),
            !e.extend && u > r && ((l = r), (r = u), (u = l)),
            (l = So(t, u)));
          var i = So(t, r);
          l &&
            i &&
            (e.rangeCount !== 1 ||
              e.anchorNode !== l.node ||
              e.anchorOffset !== l.offset ||
              e.focusNode !== i.node ||
              e.focusOffset !== i.offset) &&
            ((n = n.createRange()),
            n.setStart(l.node, l.offset),
            e.removeAllRanges(),
            u > r
              ? (e.addRange(n), e.extend(i.node, i.offset))
              : (n.setEnd(i.node, i.offset), e.addRange(n)));
        }
      }
      for (n = [], e = t; (e = e.parentNode);)
        e.nodeType === 1 &&
          n.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof t.focus == "function" && t.focus(), t = 0; t < n.length; t++)
        ((e = n[t]),
          (e.element.scrollLeft = e.left),
          (e.element.scrollTop = e.top));
    }
  }
  var zf = Me && "documentMode" in document && 11 >= document.documentMode,
    ut = null,
    tu = null,
    Yt = null,
    ru = !1;
  function xo(e, n, t) {
    var r =
      t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
    ru ||
      ut == null ||
      ut !== vr(r) ||
      ((r = ut),
      "selectionStart" in r && nu(r)
        ? (r = { start: r.selectionStart, end: r.selectionEnd })
        : ((r = (
            (r.ownerDocument && r.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (r = {
            anchorNode: r.anchorNode,
            anchorOffset: r.anchorOffset,
            focusNode: r.focusNode,
            focusOffset: r.focusOffset,
          })),
      (Yt && $t(Yt, r)) ||
        ((Yt = r),
        (r = Ir(tu, "onSelect")),
        0 < r.length &&
          ((n = new Yl("onSelect", "select", null, n, t)),
          e.push({ event: n, listeners: r }),
          (n.target = ut))));
  }
  function Dr(e, n) {
    var t = {};
    return (
      (t[e.toLowerCase()] = n.toLowerCase()),
      (t["Webkit" + e] = "webkit" + n),
      (t["Moz" + e] = "moz" + n),
      t
    );
  }
  var it = {
      animationend: Dr("Animation", "AnimationEnd"),
      animationiteration: Dr("Animation", "AnimationIteration"),
      animationstart: Dr("Animation", "AnimationStart"),
      transitionend: Dr("Transition", "TransitionEnd"),
    },
    lu = {},
    _o = {};
  Me &&
    ((_o = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete it.animationend.animation,
      delete it.animationiteration.animation,
      delete it.animationstart.animation),
    "TransitionEvent" in window || delete it.transitionend.transition);
  function Or(e) {
    if (lu[e]) return lu[e];
    if (!it[e]) return e;
    var n = it[e],
      t;
    for (t in n) if (n.hasOwnProperty(t) && t in _o) return (lu[e] = n[t]);
    return e;
  }
  var No = Or("animationend"),
    Po = Or("animationiteration"),
    zo = Or("animationstart"),
    To = Or("transitionend"),
    Lo = new Map(),
    Ro =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  function hn(e, n) {
    (Lo.set(e, n), oe(n, [e]));
  }
  for (var uu = 0; uu < Ro.length; uu++) {
    var iu = Ro[uu],
      Tf = iu.toLowerCase(),
      Lf = iu[0].toUpperCase() + iu.slice(1);
    hn(Tf, "on" + Lf);
  }
  (hn(No, "onAnimationEnd"),
    hn(Po, "onAnimationIteration"),
    hn(zo, "onAnimationStart"),
    hn("dblclick", "onDoubleClick"),
    hn("focusin", "onFocus"),
    hn("focusout", "onBlur"),
    hn(To, "onTransitionEnd"),
    se("onMouseEnter", ["mouseout", "mouseover"]),
    se("onMouseLeave", ["mouseout", "mouseover"]),
    se("onPointerEnter", ["pointerout", "pointerover"]),
    se("onPointerLeave", ["pointerout", "pointerover"]),
    oe(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    oe(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    oe("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    oe(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    oe(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    oe(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var Xt =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    Rf = new Set(
      "cancel close invalid load scroll toggle".split(" ").concat(Xt),
    );
  function Mo(e, n, t) {
    var r = e.type || "unknown-event";
    ((e.currentTarget = t), za(r, n, void 0, e), (e.currentTarget = null));
  }
  function Do(e, n) {
    n = (n & 4) !== 0;
    for (var t = 0; t < e.length; t++) {
      var r = e[t],
        l = r.event;
      r = r.listeners;
      e: {
        var u = void 0;
        if (n)
          for (var i = r.length - 1; 0 <= i; i--) {
            var o = r[i],
              s = o.instance,
              d = o.currentTarget;
            if (((o = o.listener), s !== u && l.isPropagationStopped()))
              break e;
            (Mo(l, o, d), (u = s));
          }
        else
          for (i = 0; i < r.length; i++) {
            if (
              ((o = r[i]),
              (s = o.instance),
              (d = o.currentTarget),
              (o = o.listener),
              s !== u && l.isPropagationStopped())
            )
              break e;
            (Mo(l, o, d), (u = s));
          }
      }
    }
    if (gr) throw ((e = jl), (gr = !1), (jl = null), e);
  }
  function I(e, n) {
    var t = n[mu];
    t === void 0 && (t = n[mu] = new Set());
    var r = e + "__bubble";
    t.has(r) || (Oo(n, e, 2, !1), t.add(r));
  }
  function ou(e, n, t) {
    var r = 0;
    (n && (r |= 4), Oo(t, e, r, n));
  }
  var Fr = "_reactListening" + Math.random().toString(36).slice(2);
  function Gt(e) {
    if (!e[Fr]) {
      ((e[Fr] = !0),
        Re.forEach(function (t) {
          t !== "selectionchange" && (Rf.has(t) || ou(t, !1, e), ou(t, !0, e));
        }));
      var n = e.nodeType === 9 ? e : e.ownerDocument;
      n === null || n[Fr] || ((n[Fr] = !0), ou("selectionchange", !1, n));
    }
  }
  function Oo(e, n, t, r) {
    switch (to(n)) {
      case 1:
        var l = Wa;
        break;
      case 4:
        l = Ka;
        break;
      default:
        l = Wl;
    }
    ((t = l.bind(null, n, t, e)),
      (l = void 0),
      !Il ||
        (n !== "touchstart" && n !== "touchmove" && n !== "wheel") ||
        (l = !0),
      r
        ? l !== void 0
          ? e.addEventListener(n, t, { capture: !0, passive: l })
          : e.addEventListener(n, t, !0)
        : l !== void 0
          ? e.addEventListener(n, t, { passive: l })
          : e.addEventListener(n, t, !1));
  }
  function su(e, n, t, r, l) {
    var u = r;
    if ((n & 1) === 0 && (n & 2) === 0 && r !== null)
      e: for (;;) {
        if (r === null) return;
        var i = r.tag;
        if (i === 3 || i === 4) {
          var o = r.stateNode.containerInfo;
          if (o === l || (o.nodeType === 8 && o.parentNode === l)) break;
          if (i === 4)
            for (i = r.return; i !== null;) {
              var s = i.tag;
              if (
                (s === 3 || s === 4) &&
                ((s = i.stateNode.containerInfo),
                s === l || (s.nodeType === 8 && s.parentNode === l))
              )
                return;
              i = i.return;
            }
          for (; o !== null;) {
            if (((i = On(o)), i === null)) return;
            if (((s = i.tag), s === 5 || s === 6)) {
              r = u = i;
              continue e;
            }
            o = o.parentNode;
          }
        }
        r = r.return;
      }
    Ui(function () {
      var d = u,
        v = Dl(t),
        h = [];
      e: {
        var m = Lo.get(e);
        if (m !== void 0) {
          var g = Yl,
            S = e;
          switch (e) {
            case "keypress":
              if (Tr(t) === 0) break e;
            case "keydown":
            case "keyup":
              g = of;
              break;
            case "focusin":
              ((S = "focus"), (g = Zl));
              break;
            case "focusout":
              ((S = "blur"), (g = Zl));
              break;
            case "beforeblur":
            case "afterblur":
              g = Zl;
              break;
            case "click":
              if (t.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              g = uo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              g = Xa;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              g = ff;
              break;
            case No:
            case Po:
            case zo:
              g = Ja;
              break;
            case To:
              g = df;
              break;
            case "scroll":
              g = $a;
              break;
            case "wheel":
              g = mf;
              break;
            case "copy":
            case "cut":
            case "paste":
              g = ba;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              g = oo;
          }
          var C = (n & 4) !== 0,
            K = !C && e === "scroll",
            f = C ? (m !== null ? m + "Capture" : null) : m;
          C = [];
          for (var a = d, c; a !== null;) {
            c = a;
            var y = c.stateNode;
            if (
              (c.tag === 5 &&
                y !== null &&
                ((c = y),
                f !== null &&
                  ((y = Rt(a, f)), y != null && C.push(Zt(a, y, c)))),
              K)
            )
              break;
            a = a.return;
          }
          0 < C.length &&
            ((m = new g(m, S, null, t, v)), h.push({ event: m, listeners: C }));
        }
      }
      if ((n & 7) === 0) {
        e: {
          if (
            ((m = e === "mouseover" || e === "pointerover"),
            (g = e === "mouseout" || e === "pointerout"),
            m &&
              t !== Ml &&
              (S = t.relatedTarget || t.fromElement) &&
              (On(S) || S[be]))
          )
            break e;
          if (
            (g || m) &&
            ((m =
              v.window === v
                ? v
                : (m = v.ownerDocument)
                  ? m.defaultView || m.parentWindow
                  : window),
            g
              ? ((S = t.relatedTarget || t.toElement),
                (g = d),
                (S = S ? On(S) : null),
                S !== null &&
                  ((K = Dn(S)), S !== K || (S.tag !== 5 && S.tag !== 6)) &&
                  (S = null))
              : ((g = null), (S = d)),
            g !== S)
          ) {
            if (
              ((C = uo),
              (y = "onMouseLeave"),
              (f = "onMouseEnter"),
              (a = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((C = oo),
                (y = "onPointerLeave"),
                (f = "onPointerEnter"),
                (a = "pointer")),
              (K = g == null ? m : at(g)),
              (c = S == null ? m : at(S)),
              (m = new C(y, a + "leave", g, t, v)),
              (m.target = K),
              (m.relatedTarget = c),
              (y = null),
              On(v) === d &&
                ((C = new C(f, a + "enter", S, t, v)),
                (C.target = c),
                (C.relatedTarget = K),
                (y = C)),
              (K = y),
              g && S)
            )
              n: {
                for (C = g, f = S, a = 0, c = C; c; c = ot(c)) a++;
                for (c = 0, y = f; y; y = ot(y)) c++;
                for (; 0 < a - c;) ((C = ot(C)), a--);
                for (; 0 < c - a;) ((f = ot(f)), c--);
                for (; a--;) {
                  if (C === f || (f !== null && C === f.alternate)) break n;
                  ((C = ot(C)), (f = ot(f)));
                }
                C = null;
              }
            else C = null;
            (g !== null && Fo(h, m, g, C, !1),
              S !== null && K !== null && Fo(h, K, S, C, !0));
          }
        }
        e: {
          if (
            ((m = d ? at(d) : window),
            (g = m.nodeName && m.nodeName.toLowerCase()),
            g === "select" || (g === "input" && m.type === "file"))
          )
            var x = Sf;
          else if (mo(m))
            if (ho) x = _f;
            else {
              x = Cf;
              var _ = Ef;
            }
          else
            (g = m.nodeName) &&
              g.toLowerCase() === "input" &&
              (m.type === "checkbox" || m.type === "radio") &&
              (x = xf);
          if (x && (x = x(e, d))) {
            vo(h, x, t, v);
            break e;
          }
          (_ && _(e, m, d),
            e === "focusout" &&
              (_ = m._wrapperState) &&
              _.controlled &&
              m.type === "number" &&
              Pl(m, "number", m.value));
        }
        switch (((_ = d ? at(d) : window), e)) {
          case "focusin":
            (mo(_) || _.contentEditable === "true") &&
              ((ut = _), (tu = d), (Yt = null));
            break;
          case "focusout":
            Yt = tu = ut = null;
            break;
          case "mousedown":
            ru = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((ru = !1), xo(h, t, v));
            break;
          case "selectionchange":
            if (zf) break;
          case "keydown":
          case "keyup":
            xo(h, t, v);
        }
        var N;
        if (ql)
          e: {
            switch (e) {
              case "compositionstart":
                var z = "onCompositionStart";
                break e;
              case "compositionend":
                z = "onCompositionEnd";
                break e;
              case "compositionupdate":
                z = "onCompositionUpdate";
                break e;
            }
            z = void 0;
          }
        else
          lt
            ? co(e, t) && (z = "onCompositionEnd")
            : e === "keydown" &&
              t.keyCode === 229 &&
              (z = "onCompositionStart");
        (z &&
          (so &&
            t.locale !== "ko" &&
            (lt || z !== "onCompositionStart"
              ? z === "onCompositionEnd" && lt && (N = ro())
              : ((vn = v),
                ($l = "value" in vn ? vn.value : vn.textContent),
                (lt = !0))),
          (_ = Ir(d, z)),
          0 < _.length &&
            ((z = new io(z, e, null, t, v)),
            h.push({ event: z, listeners: _ }),
            N ? (z.data = N) : ((N = po(t)), N !== null && (z.data = N)))),
          (N = hf ? yf(e, t) : gf(e, t)) &&
            ((d = Ir(d, "onBeforeInput")),
            0 < d.length &&
              ((v = new io("onBeforeInput", "beforeinput", null, t, v)),
              h.push({ event: v, listeners: d }),
              (v.data = N))));
      }
      Do(h, n);
    });
  }
  function Zt(e, n, t) {
    return { instance: e, listener: n, currentTarget: t };
  }
  function Ir(e, n) {
    for (var t = n + "Capture", r = []; e !== null;) {
      var l = e,
        u = l.stateNode;
      (l.tag === 5 &&
        u !== null &&
        ((l = u),
        (u = Rt(e, t)),
        u != null && r.unshift(Zt(e, u, l)),
        (u = Rt(e, n)),
        u != null && r.push(Zt(e, u, l))),
        (e = e.return));
    }
    return r;
  }
  function ot(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Fo(e, n, t, r, l) {
    for (var u = n._reactName, i = []; t !== null && t !== r;) {
      var o = t,
        s = o.alternate,
        d = o.stateNode;
      if (s !== null && s === r) break;
      (o.tag === 5 &&
        d !== null &&
        ((o = d),
        l
          ? ((s = Rt(t, u)), s != null && i.unshift(Zt(t, s, o)))
          : l || ((s = Rt(t, u)), s != null && i.push(Zt(t, s, o)))),
        (t = t.return));
    }
    i.length !== 0 && e.push({ event: n, listeners: i });
  }
  var Mf = /\r\n?/g,
    Df = /\u0000|\uFFFD/g;
  function Io(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        Mf,
        `
`,
      )
      .replace(Df, "");
  }
  function jr(e, n, t) {
    if (((n = Io(n)), Io(e) !== n && t)) throw Error(p(425));
  }
  function Ur() {}
  var au = null,
    fu = null;
  function cu(e, n) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof n.children == "string" ||
      typeof n.children == "number" ||
      (typeof n.dangerouslySetInnerHTML == "object" &&
        n.dangerouslySetInnerHTML !== null &&
        n.dangerouslySetInnerHTML.__html != null)
    );
  }
  var du = typeof setTimeout == "function" ? setTimeout : void 0,
    Of = typeof clearTimeout == "function" ? clearTimeout : void 0,
    jo = typeof Promise == "function" ? Promise : void 0,
    Ff =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof jo < "u"
          ? function (e) {
              return jo.resolve(null).then(e).catch(If);
            }
          : du;
  function If(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function pu(e, n) {
    var t = n,
      r = 0;
    do {
      var l = t.nextSibling;
      if ((e.removeChild(t), l && l.nodeType === 8))
        if (((t = l.data), t === "/$")) {
          if (r === 0) {
            (e.removeChild(l), Bt(n));
            return;
          }
          r--;
        } else (t !== "$" && t !== "$?" && t !== "$!") || r++;
      t = l;
    } while (t);
    Bt(n);
  }
  function yn(e) {
    for (; e != null; e = e.nextSibling) {
      var n = e.nodeType;
      if (n === 1 || n === 3) break;
      if (n === 8) {
        if (((n = e.data), n === "$" || n === "$!" || n === "$?")) break;
        if (n === "/$") return null;
      }
    }
    return e;
  }
  function Uo(e) {
    e = e.previousSibling;
    for (var n = 0; e;) {
      if (e.nodeType === 8) {
        var t = e.data;
        if (t === "$" || t === "$!" || t === "$?") {
          if (n === 0) return e;
          n--;
        } else t === "/$" && n++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var st = Math.random().toString(36).slice(2),
    $e = "__reactFiber$" + st,
    Jt = "__reactProps$" + st,
    be = "__reactContainer$" + st,
    mu = "__reactEvents$" + st,
    jf = "__reactListeners$" + st,
    Uf = "__reactHandles$" + st;
  function On(e) {
    var n = e[$e];
    if (n) return n;
    for (var t = e.parentNode; t;) {
      if ((n = t[be] || t[$e])) {
        if (
          ((t = n.alternate),
          n.child !== null || (t !== null && t.child !== null))
        )
          for (e = Uo(e); e !== null;) {
            if ((t = e[$e])) return t;
            e = Uo(e);
          }
        return n;
      }
      ((e = t), (t = e.parentNode));
    }
    return null;
  }
  function qt(e) {
    return (
      (e = e[$e] || e[be]),
      !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3)
        ? null
        : e
    );
  }
  function at(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(p(33));
  }
  function Vr(e) {
    return e[Jt] || null;
  }
  var vu = [],
    ft = -1;
  function gn(e) {
    return { current: e };
  }
  function j(e) {
    0 > ft || ((e.current = vu[ft]), (vu[ft] = null), ft--);
  }
  function O(e, n) {
    (ft++, (vu[ft] = e.current), (e.current = n));
  }
  var wn = {},
    te = gn(wn),
    pe = gn(!1),
    Fn = wn;
  function ct(e, n) {
    var t = e.type.contextTypes;
    if (!t) return wn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === n)
      return r.__reactInternalMemoizedMaskedChildContext;
    var l = {},
      u;
    for (u in t) l[u] = n[u];
    return (
      r &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = n),
        (e.__reactInternalMemoizedMaskedChildContext = l)),
      l
    );
  }
  function me(e) {
    return ((e = e.childContextTypes), e != null);
  }
  function Br() {
    (j(pe), j(te));
  }
  function Vo(e, n, t) {
    if (te.current !== wn) throw Error(p(168));
    (O(te, n), O(pe, t));
  }
  function Bo(e, n, t) {
    var r = e.stateNode;
    if (((n = n.childContextTypes), typeof r.getChildContext != "function"))
      return t;
    r = r.getChildContext();
    for (var l in r) if (!(l in n)) throw Error(p(108, qn(e) || "Unknown", l));
    return E({}, t, r);
  }
  function Ar(e) {
    return (
      (e =
        ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) ||
        wn),
      (Fn = te.current),
      O(te, e),
      O(pe, pe.current),
      !0
    );
  }
  function Ao(e, n, t) {
    var r = e.stateNode;
    if (!r) throw Error(p(169));
    (t
      ? ((e = Bo(e, n, Fn)),
        (r.__reactInternalMemoizedMergedChildContext = e),
        j(pe),
        j(te),
        O(te, e))
      : j(pe),
      O(pe, t));
  }
  var en = null,
    Hr = !1,
    hu = !1;
  function Ho(e) {
    en === null ? (en = [e]) : en.push(e);
  }
  function Vf(e) {
    ((Hr = !0), Ho(e));
  }
  function kn() {
    if (!hu && en !== null) {
      hu = !0;
      var e = 0,
        n = M;
      try {
        var t = en;
        for (M = 1; e < t.length; e++) {
          var r = t[e];
          do r = r(!0);
          while (r !== null);
        }
        ((en = null), (Hr = !1));
      } catch (l) {
        throw (en !== null && (en = en.slice(e + 1)), Qi(Ul, kn), l);
      } finally {
        ((M = n), (hu = !1));
      }
    }
    return null;
  }
  var dt = [],
    pt = 0,
    Qr = null,
    Wr = 0,
    _e = [],
    Ne = 0,
    In = null,
    nn = 1,
    tn = "";
  function jn(e, n) {
    ((dt[pt++] = Wr), (dt[pt++] = Qr), (Qr = e), (Wr = n));
  }
  function Qo(e, n, t) {
    ((_e[Ne++] = nn), (_e[Ne++] = tn), (_e[Ne++] = In), (In = e));
    var r = nn;
    e = tn;
    var l = 32 - je(r) - 1;
    ((r &= ~(1 << l)), (t += 1));
    var u = 32 - je(n) + l;
    if (30 < u) {
      var i = l - (l % 5);
      ((u = (r & ((1 << i) - 1)).toString(32)),
        (r >>= i),
        (l -= i),
        (nn = (1 << (32 - je(n) + l)) | (t << l) | r),
        (tn = u + e));
    } else ((nn = (1 << u) | (t << l) | r), (tn = e));
  }
  function yu(e) {
    e.return !== null && (jn(e, 1), Qo(e, 1, 0));
  }
  function gu(e) {
    for (; e === Qr;)
      ((Qr = dt[--pt]), (dt[pt] = null), (Wr = dt[--pt]), (dt[pt] = null));
    for (; e === In;)
      ((In = _e[--Ne]),
        (_e[Ne] = null),
        (tn = _e[--Ne]),
        (_e[Ne] = null),
        (nn = _e[--Ne]),
        (_e[Ne] = null));
  }
  var Se = null,
    Ee = null,
    V = !1,
    Ve = null;
  function Wo(e, n) {
    var t = Le(5, null, null, 0);
    ((t.elementType = "DELETED"),
      (t.stateNode = n),
      (t.return = e),
      (n = e.deletions),
      n === null ? ((e.deletions = [t]), (e.flags |= 16)) : n.push(t));
  }
  function Ko(e, n) {
    switch (e.tag) {
      case 5:
        var t = e.type;
        return (
          (n =
            n.nodeType !== 1 || t.toLowerCase() !== n.nodeName.toLowerCase()
              ? null
              : n),
          n !== null
            ? ((e.stateNode = n), (Se = e), (Ee = yn(n.firstChild)), !0)
            : !1
        );
      case 6:
        return (
          (n = e.pendingProps === "" || n.nodeType !== 3 ? null : n),
          n !== null ? ((e.stateNode = n), (Se = e), (Ee = null), !0) : !1
        );
      case 13:
        return (
          (n = n.nodeType !== 8 ? null : n),
          n !== null
            ? ((t = In !== null ? { id: nn, overflow: tn } : null),
              (e.memoizedState = {
                dehydrated: n,
                treeContext: t,
                retryLane: 1073741824,
              }),
              (t = Le(18, null, null, 0)),
              (t.stateNode = n),
              (t.return = e),
              (e.child = t),
              (Se = e),
              (Ee = null),
              !0)
            : !1
        );
      default:
        return !1;
    }
  }
  function wu(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function ku(e) {
    if (V) {
      var n = Ee;
      if (n) {
        var t = n;
        if (!Ko(e, n)) {
          if (wu(e)) throw Error(p(418));
          n = yn(t.nextSibling);
          var r = Se;
          n && Ko(e, n)
            ? Wo(r, t)
            : ((e.flags = (e.flags & -4097) | 2), (V = !1), (Se = e));
        }
      } else {
        if (wu(e)) throw Error(p(418));
        ((e.flags = (e.flags & -4097) | 2), (V = !1), (Se = e));
      }
    }
  }
  function $o(e) {
    for (
      e = e.return;
      e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;
    )
      e = e.return;
    Se = e;
  }
  function Kr(e) {
    if (e !== Se) return !1;
    if (!V) return ($o(e), (V = !0), !1);
    var n;
    if (
      ((n = e.tag !== 3) &&
        !(n = e.tag !== 5) &&
        ((n = e.type),
        (n = n !== "head" && n !== "body" && !cu(e.type, e.memoizedProps))),
      n && (n = Ee))
    ) {
      if (wu(e)) throw (Yo(), Error(p(418)));
      for (; n;) (Wo(e, n), (n = yn(n.nextSibling)));
    }
    if (($o(e), e.tag === 13)) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(p(317));
      e: {
        for (e = e.nextSibling, n = 0; e;) {
          if (e.nodeType === 8) {
            var t = e.data;
            if (t === "/$") {
              if (n === 0) {
                Ee = yn(e.nextSibling);
                break e;
              }
              n--;
            } else (t !== "$" && t !== "$!" && t !== "$?") || n++;
          }
          e = e.nextSibling;
        }
        Ee = null;
      }
    } else Ee = Se ? yn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Yo() {
    for (var e = Ee; e;) e = yn(e.nextSibling);
  }
  function mt() {
    ((Ee = Se = null), (V = !1));
  }
  function Su(e) {
    Ve === null ? (Ve = [e]) : Ve.push(e);
  }
  var Bf = we.ReactCurrentBatchConfig;
  function bt(e, n, t) {
    if (
      ((e = t.ref),
      e !== null && typeof e != "function" && typeof e != "object")
    ) {
      if (t._owner) {
        if (((t = t._owner), t)) {
          if (t.tag !== 1) throw Error(p(309));
          var r = t.stateNode;
        }
        if (!r) throw Error(p(147, e));
        var l = r,
          u = "" + e;
        return n !== null &&
          n.ref !== null &&
          typeof n.ref == "function" &&
          n.ref._stringRef === u
          ? n.ref
          : ((n = function (i) {
              var o = l.refs;
              i === null ? delete o[u] : (o[u] = i);
            }),
            (n._stringRef = u),
            n);
      }
      if (typeof e != "string") throw Error(p(284));
      if (!t._owner) throw Error(p(290, e));
    }
    return e;
  }
  function $r(e, n) {
    throw (
      (e = Object.prototype.toString.call(n)),
      Error(
        p(
          31,
          e === "[object Object]"
            ? "object with keys {" + Object.keys(n).join(", ") + "}"
            : e,
        ),
      )
    );
  }
  function Xo(e) {
    var n = e._init;
    return n(e._payload);
  }
  function Go(e) {
    function n(f, a) {
      if (e) {
        var c = f.deletions;
        c === null ? ((f.deletions = [a]), (f.flags |= 16)) : c.push(a);
      }
    }
    function t(f, a) {
      if (!e) return null;
      for (; a !== null;) (n(f, a), (a = a.sibling));
      return null;
    }
    function r(f, a) {
      for (f = new Map(); a !== null;)
        (a.key !== null ? f.set(a.key, a) : f.set(a.index, a), (a = a.sibling));
      return f;
    }
    function l(f, a) {
      return ((f = zn(f, a)), (f.index = 0), (f.sibling = null), f);
    }
    function u(f, a, c) {
      return (
        (f.index = c),
        e
          ? ((c = f.alternate),
            c !== null
              ? ((c = c.index), c < a ? ((f.flags |= 2), a) : c)
              : ((f.flags |= 2), a))
          : ((f.flags |= 1048576), a)
      );
    }
    function i(f) {
      return (e && f.alternate === null && (f.flags |= 2), f);
    }
    function o(f, a, c, y) {
      return a === null || a.tag !== 6
        ? ((a = di(c, f.mode, y)), (a.return = f), a)
        : ((a = l(a, c)), (a.return = f), a);
    }
    function s(f, a, c, y) {
      var x = c.type;
      return x === Oe
        ? v(f, a, c.props.children, y, c.key)
        : a !== null &&
            (a.elementType === x ||
              (typeof x == "object" &&
                x !== null &&
                x.$$typeof === xe &&
                Xo(x) === a.type))
          ? ((y = l(a, c.props)), (y.ref = bt(f, a, c)), (y.return = f), y)
          : ((y = hl(c.type, c.key, c.props, null, f.mode, y)),
            (y.ref = bt(f, a, c)),
            (y.return = f),
            y);
    }
    function d(f, a, c, y) {
      return a === null ||
        a.tag !== 4 ||
        a.stateNode.containerInfo !== c.containerInfo ||
        a.stateNode.implementation !== c.implementation
        ? ((a = pi(c, f.mode, y)), (a.return = f), a)
        : ((a = l(a, c.children || [])), (a.return = f), a);
    }
    function v(f, a, c, y, x) {
      return a === null || a.tag !== 7
        ? ((a = Kn(c, f.mode, y, x)), (a.return = f), a)
        : ((a = l(a, c)), (a.return = f), a);
    }
    function h(f, a, c) {
      if ((typeof a == "string" && a !== "") || typeof a == "number")
        return ((a = di("" + a, f.mode, c)), (a.return = f), a);
      if (typeof a == "object" && a !== null) {
        switch (a.$$typeof) {
          case sn:
            return (
              (c = hl(a.type, a.key, a.props, null, f.mode, c)),
              (c.ref = bt(f, null, a)),
              (c.return = f),
              c
            );
          case De:
            return ((a = pi(a, f.mode, c)), (a.return = f), a);
          case xe:
            var y = a._init;
            return h(f, y(a._payload), c);
        }
        if (zt(a) || P(a))
          return ((a = Kn(a, f.mode, c, null)), (a.return = f), a);
        $r(f, a);
      }
      return null;
    }
    function m(f, a, c, y) {
      var x = a !== null ? a.key : null;
      if ((typeof c == "string" && c !== "") || typeof c == "number")
        return x !== null ? null : o(f, a, "" + c, y);
      if (typeof c == "object" && c !== null) {
        switch (c.$$typeof) {
          case sn:
            return c.key === x ? s(f, a, c, y) : null;
          case De:
            return c.key === x ? d(f, a, c, y) : null;
          case xe:
            return ((x = c._init), m(f, a, x(c._payload), y));
        }
        if (zt(c) || P(c)) return x !== null ? null : v(f, a, c, y, null);
        $r(f, c);
      }
      return null;
    }
    function g(f, a, c, y, x) {
      if ((typeof y == "string" && y !== "") || typeof y == "number")
        return ((f = f.get(c) || null), o(a, f, "" + y, x));
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case sn:
            return (
              (f = f.get(y.key === null ? c : y.key) || null),
              s(a, f, y, x)
            );
          case De:
            return (
              (f = f.get(y.key === null ? c : y.key) || null),
              d(a, f, y, x)
            );
          case xe:
            var _ = y._init;
            return g(f, a, c, _(y._payload), x);
        }
        if (zt(y) || P(y)) return ((f = f.get(c) || null), v(a, f, y, x, null));
        $r(a, y);
      }
      return null;
    }
    function S(f, a, c, y) {
      for (
        var x = null, _ = null, N = a, z = (a = 0), b = null;
        N !== null && z < c.length;
        z++
      ) {
        N.index > z ? ((b = N), (N = null)) : (b = N.sibling);
        var R = m(f, N, c[z], y);
        if (R === null) {
          N === null && (N = b);
          break;
        }
        (e && N && R.alternate === null && n(f, N),
          (a = u(R, a, z)),
          _ === null ? (x = R) : (_.sibling = R),
          (_ = R),
          (N = b));
      }
      if (z === c.length) return (t(f, N), V && jn(f, z), x);
      if (N === null) {
        for (; z < c.length; z++)
          ((N = h(f, c[z], y)),
            N !== null &&
              ((a = u(N, a, z)),
              _ === null ? (x = N) : (_.sibling = N),
              (_ = N)));
        return (V && jn(f, z), x);
      }
      for (N = r(f, N); z < c.length; z++)
        ((b = g(N, f, z, c[z], y)),
          b !== null &&
            (e && b.alternate !== null && N.delete(b.key === null ? z : b.key),
            (a = u(b, a, z)),
            _ === null ? (x = b) : (_.sibling = b),
            (_ = b)));
      return (
        e &&
          N.forEach(function (Tn) {
            return n(f, Tn);
          }),
        V && jn(f, z),
        x
      );
    }
    function C(f, a, c, y) {
      var x = P(c);
      if (typeof x != "function") throw Error(p(150));
      if (((c = x.call(c)), c == null)) throw Error(p(151));
      for (
        var _ = (x = null), N = a, z = (a = 0), b = null, R = c.next();
        N !== null && !R.done;
        z++, R = c.next()
      ) {
        N.index > z ? ((b = N), (N = null)) : (b = N.sibling);
        var Tn = m(f, N, R.value, y);
        if (Tn === null) {
          N === null && (N = b);
          break;
        }
        (e && N && Tn.alternate === null && n(f, N),
          (a = u(Tn, a, z)),
          _ === null ? (x = Tn) : (_.sibling = Tn),
          (_ = Tn),
          (N = b));
      }
      if (R.done) return (t(f, N), V && jn(f, z), x);
      if (N === null) {
        for (; !R.done; z++, R = c.next())
          ((R = h(f, R.value, y)),
            R !== null &&
              ((a = u(R, a, z)),
              _ === null ? (x = R) : (_.sibling = R),
              (_ = R)));
        return (V && jn(f, z), x);
      }
      for (N = r(f, N); !R.done; z++, R = c.next())
        ((R = g(N, f, z, R.value, y)),
          R !== null &&
            (e && R.alternate !== null && N.delete(R.key === null ? z : R.key),
            (a = u(R, a, z)),
            _ === null ? (x = R) : (_.sibling = R),
            (_ = R)));
      return (
        e &&
          N.forEach(function (wc) {
            return n(f, wc);
          }),
        V && jn(f, z),
        x
      );
    }
    function K(f, a, c, y) {
      if (
        (typeof c == "object" &&
          c !== null &&
          c.type === Oe &&
          c.key === null &&
          (c = c.props.children),
        typeof c == "object" && c !== null)
      ) {
        switch (c.$$typeof) {
          case sn:
            e: {
              for (var x = c.key, _ = a; _ !== null;) {
                if (_.key === x) {
                  if (((x = c.type), x === Oe)) {
                    if (_.tag === 7) {
                      (t(f, _.sibling),
                        (a = l(_, c.props.children)),
                        (a.return = f),
                        (f = a));
                      break e;
                    }
                  } else if (
                    _.elementType === x ||
                    (typeof x == "object" &&
                      x !== null &&
                      x.$$typeof === xe &&
                      Xo(x) === _.type)
                  ) {
                    (t(f, _.sibling),
                      (a = l(_, c.props)),
                      (a.ref = bt(f, _, c)),
                      (a.return = f),
                      (f = a));
                    break e;
                  }
                  t(f, _);
                  break;
                } else n(f, _);
                _ = _.sibling;
              }
              c.type === Oe
                ? ((a = Kn(c.props.children, f.mode, y, c.key)),
                  (a.return = f),
                  (f = a))
                : ((y = hl(c.type, c.key, c.props, null, f.mode, y)),
                  (y.ref = bt(f, a, c)),
                  (y.return = f),
                  (f = y));
            }
            return i(f);
          case De:
            e: {
              for (_ = c.key; a !== null;) {
                if (a.key === _)
                  if (
                    a.tag === 4 &&
                    a.stateNode.containerInfo === c.containerInfo &&
                    a.stateNode.implementation === c.implementation
                  ) {
                    (t(f, a.sibling),
                      (a = l(a, c.children || [])),
                      (a.return = f),
                      (f = a));
                    break e;
                  } else {
                    t(f, a);
                    break;
                  }
                else n(f, a);
                a = a.sibling;
              }
              ((a = pi(c, f.mode, y)), (a.return = f), (f = a));
            }
            return i(f);
          case xe:
            return ((_ = c._init), K(f, a, _(c._payload), y));
        }
        if (zt(c)) return S(f, a, c, y);
        if (P(c)) return C(f, a, c, y);
        $r(f, c);
      }
      return (typeof c == "string" && c !== "") || typeof c == "number"
        ? ((c = "" + c),
          a !== null && a.tag === 6
            ? (t(f, a.sibling), (a = l(a, c)), (a.return = f), (f = a))
            : (t(f, a), (a = di(c, f.mode, y)), (a.return = f), (f = a)),
          i(f))
        : t(f, a);
    }
    return K;
  }
  var vt = Go(!0),
    Zo = Go(!1),
    Yr = gn(null),
    Xr = null,
    ht = null,
    Eu = null;
  function Cu() {
    Eu = ht = Xr = null;
  }
  function xu(e) {
    var n = Yr.current;
    (j(Yr), (e._currentValue = n));
  }
  function _u(e, n, t) {
    for (; e !== null;) {
      var r = e.alternate;
      if (
        ((e.childLanes & n) !== n
          ? ((e.childLanes |= n), r !== null && (r.childLanes |= n))
          : r !== null && (r.childLanes & n) !== n && (r.childLanes |= n),
        e === t)
      )
        break;
      e = e.return;
    }
  }
  function yt(e, n) {
    ((Xr = e),
      (Eu = ht = null),
      (e = e.dependencies),
      e !== null &&
        e.firstContext !== null &&
        ((e.lanes & n) !== 0 && (ve = !0), (e.firstContext = null)));
  }
  function Pe(e) {
    var n = e._currentValue;
    if (Eu !== e)
      if (((e = { context: e, memoizedValue: n, next: null }), ht === null)) {
        if (Xr === null) throw Error(p(308));
        ((ht = e), (Xr.dependencies = { lanes: 0, firstContext: e }));
      } else ht = ht.next = e;
    return n;
  }
  var Un = null;
  function Nu(e) {
    Un === null ? (Un = [e]) : Un.push(e);
  }
  function Jo(e, n, t, r) {
    var l = n.interleaved;
    return (
      l === null ? ((t.next = t), Nu(n)) : ((t.next = l.next), (l.next = t)),
      (n.interleaved = t),
      rn(e, r)
    );
  }
  function rn(e, n) {
    e.lanes |= n;
    var t = e.alternate;
    for (t !== null && (t.lanes |= n), t = e, e = e.return; e !== null;)
      ((e.childLanes |= n),
        (t = e.alternate),
        t !== null && (t.childLanes |= n),
        (t = e),
        (e = e.return));
    return t.tag === 3 ? t.stateNode : null;
  }
  var Sn = !1;
  function Pu(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, interleaved: null, lanes: 0 },
      effects: null,
    };
  }
  function qo(e, n) {
    ((e = e.updateQueue),
      n.updateQueue === e &&
        (n.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          effects: e.effects,
        }));
  }
  function ln(e, n) {
    return {
      eventTime: e,
      lane: n,
      tag: 0,
      payload: null,
      callback: null,
      next: null,
    };
  }
  function En(e, n, t) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (((r = r.shared), (L & 2) !== 0)) {
      var l = r.pending;
      return (
        l === null ? (n.next = n) : ((n.next = l.next), (l.next = n)),
        (r.pending = n),
        rn(e, t)
      );
    }
    return (
      (l = r.interleaved),
      l === null ? ((n.next = n), Nu(r)) : ((n.next = l.next), (l.next = n)),
      (r.interleaved = n),
      rn(e, t)
    );
  }
  function Gr(e, n, t) {
    if (
      ((n = n.updateQueue), n !== null && ((n = n.shared), (t & 4194240) !== 0))
    ) {
      var r = n.lanes;
      ((r &= e.pendingLanes), (t |= r), (n.lanes = t), Al(e, t));
    }
  }
  function bo(e, n) {
    var t = e.updateQueue,
      r = e.alternate;
    if (r !== null && ((r = r.updateQueue), t === r)) {
      var l = null,
        u = null;
      if (((t = t.firstBaseUpdate), t !== null)) {
        do {
          var i = {
            eventTime: t.eventTime,
            lane: t.lane,
            tag: t.tag,
            payload: t.payload,
            callback: t.callback,
            next: null,
          };
          (u === null ? (l = u = i) : (u = u.next = i), (t = t.next));
        } while (t !== null);
        u === null ? (l = u = n) : (u = u.next = n);
      } else l = u = n;
      ((t = {
        baseState: r.baseState,
        firstBaseUpdate: l,
        lastBaseUpdate: u,
        shared: r.shared,
        effects: r.effects,
      }),
        (e.updateQueue = t));
      return;
    }
    ((e = t.lastBaseUpdate),
      e === null ? (t.firstBaseUpdate = n) : (e.next = n),
      (t.lastBaseUpdate = n));
  }
  function Zr(e, n, t, r) {
    var l = e.updateQueue;
    Sn = !1;
    var u = l.firstBaseUpdate,
      i = l.lastBaseUpdate,
      o = l.shared.pending;
    if (o !== null) {
      l.shared.pending = null;
      var s = o,
        d = s.next;
      ((s.next = null), i === null ? (u = d) : (i.next = d), (i = s));
      var v = e.alternate;
      v !== null &&
        ((v = v.updateQueue),
        (o = v.lastBaseUpdate),
        o !== i &&
          (o === null ? (v.firstBaseUpdate = d) : (o.next = d),
          (v.lastBaseUpdate = s)));
    }
    if (u !== null) {
      var h = l.baseState;
      ((i = 0), (v = d = s = null), (o = u));
      do {
        var m = o.lane,
          g = o.eventTime;
        if ((r & m) === m) {
          v !== null &&
            (v = v.next =
              {
                eventTime: g,
                lane: 0,
                tag: o.tag,
                payload: o.payload,
                callback: o.callback,
                next: null,
              });
          e: {
            var S = e,
              C = o;
            switch (((m = n), (g = t), C.tag)) {
              case 1:
                if (((S = C.payload), typeof S == "function")) {
                  h = S.call(g, h, m);
                  break e;
                }
                h = S;
                break e;
              case 3:
                S.flags = (S.flags & -65537) | 128;
              case 0:
                if (
                  ((S = C.payload),
                  (m = typeof S == "function" ? S.call(g, h, m) : S),
                  m == null)
                )
                  break e;
                h = E({}, h, m);
                break e;
              case 2:
                Sn = !0;
            }
          }
          o.callback !== null &&
            o.lane !== 0 &&
            ((e.flags |= 64),
            (m = l.effects),
            m === null ? (l.effects = [o]) : m.push(o));
        } else
          ((g = {
            eventTime: g,
            lane: m,
            tag: o.tag,
            payload: o.payload,
            callback: o.callback,
            next: null,
          }),
            v === null ? ((d = v = g), (s = h)) : (v = v.next = g),
            (i |= m));
        if (((o = o.next), o === null)) {
          if (((o = l.shared.pending), o === null)) break;
          ((m = o),
            (o = m.next),
            (m.next = null),
            (l.lastBaseUpdate = m),
            (l.shared.pending = null));
        }
      } while (!0);
      if (
        (v === null && (s = h),
        (l.baseState = s),
        (l.firstBaseUpdate = d),
        (l.lastBaseUpdate = v),
        (n = l.shared.interleaved),
        n !== null)
      ) {
        l = n;
        do ((i |= l.lane), (l = l.next));
        while (l !== n);
      } else u === null && (l.shared.lanes = 0);
      ((An |= i), (e.lanes = i), (e.memoizedState = h));
    }
  }
  function es(e, n, t) {
    if (((e = n.effects), (n.effects = null), e !== null))
      for (n = 0; n < e.length; n++) {
        var r = e[n],
          l = r.callback;
        if (l !== null) {
          if (((r.callback = null), (r = t), typeof l != "function"))
            throw Error(p(191, l));
          l.call(r);
        }
      }
  }
  var er = {},
    Ye = gn(er),
    nr = gn(er),
    tr = gn(er);
  function Vn(e) {
    if (e === er) throw Error(p(174));
    return e;
  }
  function zu(e, n) {
    switch ((O(tr, n), O(nr, e), O(Ye, er), (e = n.nodeType), e)) {
      case 9:
      case 11:
        n = (n = n.documentElement) ? n.namespaceURI : Tl(null, "");
        break;
      default:
        ((e = e === 8 ? n.parentNode : n),
          (n = e.namespaceURI || null),
          (e = e.tagName),
          (n = Tl(n, e)));
    }
    (j(Ye), O(Ye, n));
  }
  function gt() {
    (j(Ye), j(nr), j(tr));
  }
  function ns(e) {
    Vn(tr.current);
    var n = Vn(Ye.current),
      t = Tl(n, e.type);
    n !== t && (O(nr, e), O(Ye, t));
  }
  function Tu(e) {
    nr.current === e && (j(Ye), j(nr));
  }
  var B = gn(0);
  function Jr(e) {
    for (var n = e; n !== null;) {
      if (n.tag === 13) {
        var t = n.memoizedState;
        if (
          t !== null &&
          ((t = t.dehydrated), t === null || t.data === "$?" || t.data === "$!")
        )
          return n;
      } else if (n.tag === 19 && n.memoizedProps.revealOrder !== void 0) {
        if ((n.flags & 128) !== 0) return n;
      } else if (n.child !== null) {
        ((n.child.return = n), (n = n.child));
        continue;
      }
      if (n === e) break;
      for (; n.sibling === null;) {
        if (n.return === null || n.return === e) return null;
        n = n.return;
      }
      ((n.sibling.return = n.return), (n = n.sibling));
    }
    return null;
  }
  var Lu = [];
  function Ru() {
    for (var e = 0; e < Lu.length; e++)
      Lu[e]._workInProgressVersionPrimary = null;
    Lu.length = 0;
  }
  var qr = we.ReactCurrentDispatcher,
    Mu = we.ReactCurrentBatchConfig,
    Bn = 0,
    A = null,
    X = null,
    J = null,
    br = !1,
    rr = !1,
    lr = 0,
    Af = 0;
  function re() {
    throw Error(p(321));
  }
  function Du(e, n) {
    if (n === null) return !1;
    for (var t = 0; t < n.length && t < e.length; t++)
      if (!Ue(e[t], n[t])) return !1;
    return !0;
  }
  function Ou(e, n, t, r, l, u) {
    if (
      ((Bn = u),
      (A = n),
      (n.memoizedState = null),
      (n.updateQueue = null),
      (n.lanes = 0),
      (qr.current = e === null || e.memoizedState === null ? Kf : $f),
      (e = t(r, l)),
      rr)
    ) {
      u = 0;
      do {
        if (((rr = !1), (lr = 0), 25 <= u)) throw Error(p(301));
        ((u += 1),
          (J = X = null),
          (n.updateQueue = null),
          (qr.current = Yf),
          (e = t(r, l)));
      } while (rr);
    }
    if (
      ((qr.current = tl),
      (n = X !== null && X.next !== null),
      (Bn = 0),
      (J = X = A = null),
      (br = !1),
      n)
    )
      throw Error(p(300));
    return e;
  }
  function Fu() {
    var e = lr !== 0;
    return ((lr = 0), e);
  }
  function Xe() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (J === null ? (A.memoizedState = J = e) : (J = J.next = e), J);
  }
  function ze() {
    if (X === null) {
      var e = A.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = X.next;
    var n = J === null ? A.memoizedState : J.next;
    if (n !== null) ((J = n), (X = e));
    else {
      if (e === null) throw Error(p(310));
      ((X = e),
        (e = {
          memoizedState: X.memoizedState,
          baseState: X.baseState,
          baseQueue: X.baseQueue,
          queue: X.queue,
          next: null,
        }),
        J === null ? (A.memoizedState = J = e) : (J = J.next = e));
    }
    return J;
  }
  function ur(e, n) {
    return typeof n == "function" ? n(e) : n;
  }
  function Iu(e) {
    var n = ze(),
      t = n.queue;
    if (t === null) throw Error(p(311));
    t.lastRenderedReducer = e;
    var r = X,
      l = r.baseQueue,
      u = t.pending;
    if (u !== null) {
      if (l !== null) {
        var i = l.next;
        ((l.next = u.next), (u.next = i));
      }
      ((r.baseQueue = l = u), (t.pending = null));
    }
    if (l !== null) {
      ((u = l.next), (r = r.baseState));
      var o = (i = null),
        s = null,
        d = u;
      do {
        var v = d.lane;
        if ((Bn & v) === v)
          (s !== null &&
            (s = s.next =
              {
                lane: 0,
                action: d.action,
                hasEagerState: d.hasEagerState,
                eagerState: d.eagerState,
                next: null,
              }),
            (r = d.hasEagerState ? d.eagerState : e(r, d.action)));
        else {
          var h = {
            lane: v,
            action: d.action,
            hasEagerState: d.hasEagerState,
            eagerState: d.eagerState,
            next: null,
          };
          (s === null ? ((o = s = h), (i = r)) : (s = s.next = h),
            (A.lanes |= v),
            (An |= v));
        }
        d = d.next;
      } while (d !== null && d !== u);
      (s === null ? (i = r) : (s.next = o),
        Ue(r, n.memoizedState) || (ve = !0),
        (n.memoizedState = r),
        (n.baseState = i),
        (n.baseQueue = s),
        (t.lastRenderedState = r));
    }
    if (((e = t.interleaved), e !== null)) {
      l = e;
      do ((u = l.lane), (A.lanes |= u), (An |= u), (l = l.next));
      while (l !== e);
    } else l === null && (t.lanes = 0);
    return [n.memoizedState, t.dispatch];
  }
  function ju(e) {
    var n = ze(),
      t = n.queue;
    if (t === null) throw Error(p(311));
    t.lastRenderedReducer = e;
    var r = t.dispatch,
      l = t.pending,
      u = n.memoizedState;
    if (l !== null) {
      t.pending = null;
      var i = (l = l.next);
      do ((u = e(u, i.action)), (i = i.next));
      while (i !== l);
      (Ue(u, n.memoizedState) || (ve = !0),
        (n.memoizedState = u),
        n.baseQueue === null && (n.baseState = u),
        (t.lastRenderedState = u));
    }
    return [u, r];
  }
  function ts() {}
  function rs(e, n) {
    var t = A,
      r = ze(),
      l = n(),
      u = !Ue(r.memoizedState, l);
    if (
      (u && ((r.memoizedState = l), (ve = !0)),
      (r = r.queue),
      Uu(is.bind(null, t, r, e), [e]),
      r.getSnapshot !== n || u || (J !== null && J.memoizedState.tag & 1))
    ) {
      if (
        ((t.flags |= 2048),
        ir(9, us.bind(null, t, r, l, n), void 0, null),
        q === null)
      )
        throw Error(p(349));
      (Bn & 30) !== 0 || ls(t, n, l);
    }
    return l;
  }
  function ls(e, n, t) {
    ((e.flags |= 16384),
      (e = { getSnapshot: n, value: t }),
      (n = A.updateQueue),
      n === null
        ? ((n = { lastEffect: null, stores: null }),
          (A.updateQueue = n),
          (n.stores = [e]))
        : ((t = n.stores), t === null ? (n.stores = [e]) : t.push(e)));
  }
  function us(e, n, t, r) {
    ((n.value = t), (n.getSnapshot = r), os(n) && ss(e));
  }
  function is(e, n, t) {
    return t(function () {
      os(n) && ss(e);
    });
  }
  function os(e) {
    var n = e.getSnapshot;
    e = e.value;
    try {
      var t = n();
      return !Ue(e, t);
    } catch {
      return !0;
    }
  }
  function ss(e) {
    var n = rn(e, 1);
    n !== null && Qe(n, e, 1, -1);
  }
  function as(e) {
    var n = Xe();
    return (
      typeof e == "function" && (e = e()),
      (n.memoizedState = n.baseState = e),
      (e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ur,
        lastRenderedState: e,
      }),
      (n.queue = e),
      (e = e.dispatch = Wf.bind(null, A, e)),
      [n.memoizedState, e]
    );
  }
  function ir(e, n, t, r) {
    return (
      (e = { tag: e, create: n, destroy: t, deps: r, next: null }),
      (n = A.updateQueue),
      n === null
        ? ((n = { lastEffect: null, stores: null }),
          (A.updateQueue = n),
          (n.lastEffect = e.next = e))
        : ((t = n.lastEffect),
          t === null
            ? (n.lastEffect = e.next = e)
            : ((r = t.next), (t.next = e), (e.next = r), (n.lastEffect = e))),
      e
    );
  }
  function fs() {
    return ze().memoizedState;
  }
  function el(e, n, t, r) {
    var l = Xe();
    ((A.flags |= e),
      (l.memoizedState = ir(1 | n, t, void 0, r === void 0 ? null : r)));
  }
  function nl(e, n, t, r) {
    var l = ze();
    r = r === void 0 ? null : r;
    var u = void 0;
    if (X !== null) {
      var i = X.memoizedState;
      if (((u = i.destroy), r !== null && Du(r, i.deps))) {
        l.memoizedState = ir(n, t, u, r);
        return;
      }
    }
    ((A.flags |= e), (l.memoizedState = ir(1 | n, t, u, r)));
  }
  function cs(e, n) {
    return el(8390656, 8, e, n);
  }
  function Uu(e, n) {
    return nl(2048, 8, e, n);
  }
  function ds(e, n) {
    return nl(4, 2, e, n);
  }
  function ps(e, n) {
    return nl(4, 4, e, n);
  }
  function ms(e, n) {
    if (typeof n == "function")
      return (
        (e = e()),
        n(e),
        function () {
          n(null);
        }
      );
    if (n != null)
      return (
        (e = e()),
        (n.current = e),
        function () {
          n.current = null;
        }
      );
  }
  function vs(e, n, t) {
    return (
      (t = t != null ? t.concat([e]) : null),
      nl(4, 4, ms.bind(null, n, e), t)
    );
  }
  function Vu() {}
  function hs(e, n) {
    var t = ze();
    n = n === void 0 ? null : n;
    var r = t.memoizedState;
    return r !== null && n !== null && Du(n, r[1])
      ? r[0]
      : ((t.memoizedState = [e, n]), e);
  }
  function ys(e, n) {
    var t = ze();
    n = n === void 0 ? null : n;
    var r = t.memoizedState;
    return r !== null && n !== null && Du(n, r[1])
      ? r[0]
      : ((e = e()), (t.memoizedState = [e, n]), e);
  }
  function gs(e, n, t) {
    return (Bn & 21) === 0
      ? (e.baseState && ((e.baseState = !1), (ve = !0)), (e.memoizedState = t))
      : (Ue(t, n) ||
          ((t = Yi()), (A.lanes |= t), (An |= t), (e.baseState = !0)),
        n);
  }
  function Hf(e, n) {
    var t = M;
    ((M = t !== 0 && 4 > t ? t : 4), e(!0));
    var r = Mu.transition;
    Mu.transition = {};
    try {
      (e(!1), n());
    } finally {
      ((M = t), (Mu.transition = r));
    }
  }
  function ws() {
    return ze().memoizedState;
  }
  function Qf(e, n, t) {
    var r = Nn(e);
    if (
      ((t = {
        lane: r,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      ks(e))
    )
      Ss(n, t);
    else if (((t = Jo(e, n, t, r)), t !== null)) {
      var l = ce();
      (Qe(t, e, r, l), Es(t, n, r));
    }
  }
  function Wf(e, n, t) {
    var r = Nn(e),
      l = {
        lane: r,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
    if (ks(e)) Ss(n, l);
    else {
      var u = e.alternate;
      if (
        e.lanes === 0 &&
        (u === null || u.lanes === 0) &&
        ((u = n.lastRenderedReducer), u !== null)
      )
        try {
          var i = n.lastRenderedState,
            o = u(i, t);
          if (((l.hasEagerState = !0), (l.eagerState = o), Ue(o, i))) {
            var s = n.interleaved;
            (s === null
              ? ((l.next = l), Nu(n))
              : ((l.next = s.next), (s.next = l)),
              (n.interleaved = l));
            return;
          }
        } catch {
        } finally {
        }
      ((t = Jo(e, n, l, r)),
        t !== null && ((l = ce()), Qe(t, e, r, l), Es(t, n, r)));
    }
  }
  function ks(e) {
    var n = e.alternate;
    return e === A || (n !== null && n === A);
  }
  function Ss(e, n) {
    rr = br = !0;
    var t = e.pending;
    (t === null ? (n.next = n) : ((n.next = t.next), (t.next = n)),
      (e.pending = n));
  }
  function Es(e, n, t) {
    if ((t & 4194240) !== 0) {
      var r = n.lanes;
      ((r &= e.pendingLanes), (t |= r), (n.lanes = t), Al(e, t));
    }
  }
  var tl = {
      readContext: Pe,
      useCallback: re,
      useContext: re,
      useEffect: re,
      useImperativeHandle: re,
      useInsertionEffect: re,
      useLayoutEffect: re,
      useMemo: re,
      useReducer: re,
      useRef: re,
      useState: re,
      useDebugValue: re,
      useDeferredValue: re,
      useTransition: re,
      useMutableSource: re,
      useSyncExternalStore: re,
      useId: re,
      unstable_isNewReconciler: !1,
    },
    Kf = {
      readContext: Pe,
      useCallback: function (e, n) {
        return ((Xe().memoizedState = [e, n === void 0 ? null : n]), e);
      },
      useContext: Pe,
      useEffect: cs,
      useImperativeHandle: function (e, n, t) {
        return (
          (t = t != null ? t.concat([e]) : null),
          el(4194308, 4, ms.bind(null, n, e), t)
        );
      },
      useLayoutEffect: function (e, n) {
        return el(4194308, 4, e, n);
      },
      useInsertionEffect: function (e, n) {
        return el(4, 2, e, n);
      },
      useMemo: function (e, n) {
        var t = Xe();
        return (
          (n = n === void 0 ? null : n),
          (e = e()),
          (t.memoizedState = [e, n]),
          e
        );
      },
      useReducer: function (e, n, t) {
        var r = Xe();
        return (
          (n = t !== void 0 ? t(n) : n),
          (r.memoizedState = r.baseState = n),
          (e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: n,
          }),
          (r.queue = e),
          (e = e.dispatch = Qf.bind(null, A, e)),
          [r.memoizedState, e]
        );
      },
      useRef: function (e) {
        var n = Xe();
        return ((e = { current: e }), (n.memoizedState = e));
      },
      useState: as,
      useDebugValue: Vu,
      useDeferredValue: function (e) {
        return (Xe().memoizedState = e);
      },
      useTransition: function () {
        var e = as(!1),
          n = e[0];
        return ((e = Hf.bind(null, e[1])), (Xe().memoizedState = e), [n, e]);
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (e, n, t) {
        var r = A,
          l = Xe();
        if (V) {
          if (t === void 0) throw Error(p(407));
          t = t();
        } else {
          if (((t = n()), q === null)) throw Error(p(349));
          (Bn & 30) !== 0 || ls(r, n, t);
        }
        l.memoizedState = t;
        var u = { value: t, getSnapshot: n };
        return (
          (l.queue = u),
          cs(is.bind(null, r, u, e), [e]),
          (r.flags |= 2048),
          ir(9, us.bind(null, r, u, t, n), void 0, null),
          t
        );
      },
      useId: function () {
        var e = Xe(),
          n = q.identifierPrefix;
        if (V) {
          var t = tn,
            r = nn;
          ((t = (r & ~(1 << (32 - je(r) - 1))).toString(32) + t),
            (n = ":" + n + "R" + t),
            (t = lr++),
            0 < t && (n += "H" + t.toString(32)),
            (n += ":"));
        } else ((t = Af++), (n = ":" + n + "r" + t.toString(32) + ":"));
        return (e.memoizedState = n);
      },
      unstable_isNewReconciler: !1,
    },
    $f = {
      readContext: Pe,
      useCallback: hs,
      useContext: Pe,
      useEffect: Uu,
      useImperativeHandle: vs,
      useInsertionEffect: ds,
      useLayoutEffect: ps,
      useMemo: ys,
      useReducer: Iu,
      useRef: fs,
      useState: function () {
        return Iu(ur);
      },
      useDebugValue: Vu,
      useDeferredValue: function (e) {
        var n = ze();
        return gs(n, X.memoizedState, e);
      },
      useTransition: function () {
        var e = Iu(ur)[0],
          n = ze().memoizedState;
        return [e, n];
      },
      useMutableSource: ts,
      useSyncExternalStore: rs,
      useId: ws,
      unstable_isNewReconciler: !1,
    },
    Yf = {
      readContext: Pe,
      useCallback: hs,
      useContext: Pe,
      useEffect: Uu,
      useImperativeHandle: vs,
      useInsertionEffect: ds,
      useLayoutEffect: ps,
      useMemo: ys,
      useReducer: ju,
      useRef: fs,
      useState: function () {
        return ju(ur);
      },
      useDebugValue: Vu,
      useDeferredValue: function (e) {
        var n = ze();
        return X === null ? (n.memoizedState = e) : gs(n, X.memoizedState, e);
      },
      useTransition: function () {
        var e = ju(ur)[0],
          n = ze().memoizedState;
        return [e, n];
      },
      useMutableSource: ts,
      useSyncExternalStore: rs,
      useId: ws,
      unstable_isNewReconciler: !1,
    };
  function Be(e, n) {
    if (e && e.defaultProps) {
      ((n = E({}, n)), (e = e.defaultProps));
      for (var t in e) n[t] === void 0 && (n[t] = e[t]);
      return n;
    }
    return n;
  }
  function Bu(e, n, t, r) {
    ((n = e.memoizedState),
      (t = t(r, n)),
      (t = t == null ? n : E({}, n, t)),
      (e.memoizedState = t),
      e.lanes === 0 && (e.updateQueue.baseState = t));
  }
  var rl = {
    isMounted: function (e) {
      return (e = e._reactInternals) ? Dn(e) === e : !1;
    },
    enqueueSetState: function (e, n, t) {
      e = e._reactInternals;
      var r = ce(),
        l = Nn(e),
        u = ln(r, l);
      ((u.payload = n),
        t != null && (u.callback = t),
        (n = En(e, u, l)),
        n !== null && (Qe(n, e, l, r), Gr(n, e, l)));
    },
    enqueueReplaceState: function (e, n, t) {
      e = e._reactInternals;
      var r = ce(),
        l = Nn(e),
        u = ln(r, l);
      ((u.tag = 1),
        (u.payload = n),
        t != null && (u.callback = t),
        (n = En(e, u, l)),
        n !== null && (Qe(n, e, l, r), Gr(n, e, l)));
    },
    enqueueForceUpdate: function (e, n) {
      e = e._reactInternals;
      var t = ce(),
        r = Nn(e),
        l = ln(t, r);
      ((l.tag = 2),
        n != null && (l.callback = n),
        (n = En(e, l, r)),
        n !== null && (Qe(n, e, r, t), Gr(n, e, r)));
    },
  };
  function Cs(e, n, t, r, l, u, i) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(r, u, i)
        : n.prototype && n.prototype.isPureReactComponent
          ? !$t(t, r) || !$t(l, u)
          : !0
    );
  }
  function xs(e, n, t) {
    var r = !1,
      l = wn,
      u = n.contextType;
    return (
      typeof u == "object" && u !== null
        ? (u = Pe(u))
        : ((l = me(n) ? Fn : te.current),
          (r = n.contextTypes),
          (u = (r = r != null) ? ct(e, l) : wn)),
      (n = new n(t, u)),
      (e.memoizedState =
        n.state !== null && n.state !== void 0 ? n.state : null),
      (n.updater = rl),
      (e.stateNode = n),
      (n._reactInternals = e),
      r &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = l),
        (e.__reactInternalMemoizedMaskedChildContext = u)),
      n
    );
  }
  function _s(e, n, t, r) {
    ((e = n.state),
      typeof n.componentWillReceiveProps == "function" &&
        n.componentWillReceiveProps(t, r),
      typeof n.UNSAFE_componentWillReceiveProps == "function" &&
        n.UNSAFE_componentWillReceiveProps(t, r),
      n.state !== e && rl.enqueueReplaceState(n, n.state, null));
  }
  function Au(e, n, t, r) {
    var l = e.stateNode;
    ((l.props = t), (l.state = e.memoizedState), (l.refs = {}), Pu(e));
    var u = n.contextType;
    (typeof u == "object" && u !== null
      ? (l.context = Pe(u))
      : ((u = me(n) ? Fn : te.current), (l.context = ct(e, u))),
      (l.state = e.memoizedState),
      (u = n.getDerivedStateFromProps),
      typeof u == "function" && (Bu(e, n, u, t), (l.state = e.memoizedState)),
      typeof n.getDerivedStateFromProps == "function" ||
        typeof l.getSnapshotBeforeUpdate == "function" ||
        (typeof l.UNSAFE_componentWillMount != "function" &&
          typeof l.componentWillMount != "function") ||
        ((n = l.state),
        typeof l.componentWillMount == "function" && l.componentWillMount(),
        typeof l.UNSAFE_componentWillMount == "function" &&
          l.UNSAFE_componentWillMount(),
        n !== l.state && rl.enqueueReplaceState(l, l.state, null),
        Zr(e, t, l, r),
        (l.state = e.memoizedState)),
      typeof l.componentDidMount == "function" && (e.flags |= 4194308));
  }
  function wt(e, n) {
    try {
      var t = "",
        r = n;
      do ((t += Pt(r)), (r = r.return));
      while (r);
      var l = t;
    } catch (u) {
      l =
        `
Error generating stack: ` +
        u.message +
        `
` +
        u.stack;
    }
    return { value: e, source: n, stack: l, digest: null };
  }
  function Hu(e, n, t) {
    return { value: e, source: null, stack: t ?? null, digest: n ?? null };
  }
  function Qu(e, n) {
    try {
      console.error(n.value);
    } catch (t) {
      setTimeout(function () {
        throw t;
      });
    }
  }
  var Xf = typeof WeakMap == "function" ? WeakMap : Map;
  function Ns(e, n, t) {
    ((t = ln(-1, t)), (t.tag = 3), (t.payload = { element: null }));
    var r = n.value;
    return (
      (t.callback = function () {
        (fl || ((fl = !0), (li = r)), Qu(e, n));
      }),
      t
    );
  }
  function Ps(e, n, t) {
    ((t = ln(-1, t)), (t.tag = 3));
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = n.value;
      ((t.payload = function () {
        return r(l);
      }),
        (t.callback = function () {
          Qu(e, n);
        }));
    }
    var u = e.stateNode;
    return (
      u !== null &&
        typeof u.componentDidCatch == "function" &&
        (t.callback = function () {
          (Qu(e, n),
            typeof r != "function" &&
              (xn === null ? (xn = new Set([this])) : xn.add(this)));
          var i = n.stack;
          this.componentDidCatch(n.value, {
            componentStack: i !== null ? i : "",
          });
        }),
      t
    );
  }
  function zs(e, n, t) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Xf();
      var l = new Set();
      r.set(n, l);
    } else ((l = r.get(n)), l === void 0 && ((l = new Set()), r.set(n, l)));
    l.has(t) || (l.add(t), (e = sc.bind(null, e, n, t)), n.then(e, e));
  }
  function Ts(e) {
    do {
      var n;
      if (
        ((n = e.tag === 13) &&
          ((n = e.memoizedState),
          (n = n !== null ? n.dehydrated !== null : !0)),
        n)
      )
        return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Ls(e, n, t, r, l) {
    return (e.mode & 1) === 0
      ? (e === n
          ? (e.flags |= 65536)
          : ((e.flags |= 128),
            (t.flags |= 131072),
            (t.flags &= -52805),
            t.tag === 1 &&
              (t.alternate === null
                ? (t.tag = 17)
                : ((n = ln(-1, 1)), (n.tag = 2), En(t, n, 1))),
            (t.lanes |= 1)),
        e)
      : ((e.flags |= 65536), (e.lanes = l), e);
  }
  var Gf = we.ReactCurrentOwner,
    ve = !1;
  function fe(e, n, t, r) {
    n.child = e === null ? Zo(n, null, t, r) : vt(n, e.child, t, r);
  }
  function Rs(e, n, t, r, l) {
    t = t.render;
    var u = n.ref;
    return (
      yt(n, l),
      (r = Ou(e, n, t, r, u, l)),
      (t = Fu()),
      e !== null && !ve
        ? ((n.updateQueue = e.updateQueue),
          (n.flags &= -2053),
          (e.lanes &= ~l),
          un(e, n, l))
        : (V && t && yu(n), (n.flags |= 1), fe(e, n, r, l), n.child)
    );
  }
  function Ms(e, n, t, r, l) {
    if (e === null) {
      var u = t.type;
      return typeof u == "function" &&
        !ci(u) &&
        u.defaultProps === void 0 &&
        t.compare === null &&
        t.defaultProps === void 0
        ? ((n.tag = 15), (n.type = u), Ds(e, n, u, r, l))
        : ((e = hl(t.type, null, r, n, n.mode, l)),
          (e.ref = n.ref),
          (e.return = n),
          (n.child = e));
    }
    if (((u = e.child), (e.lanes & l) === 0)) {
      var i = u.memoizedProps;
      if (
        ((t = t.compare), (t = t !== null ? t : $t), t(i, r) && e.ref === n.ref)
      )
        return un(e, n, l);
    }
    return (
      (n.flags |= 1),
      (e = zn(u, r)),
      (e.ref = n.ref),
      (e.return = n),
      (n.child = e)
    );
  }
  function Ds(e, n, t, r, l) {
    if (e !== null) {
      var u = e.memoizedProps;
      if ($t(u, r) && e.ref === n.ref)
        if (((ve = !1), (n.pendingProps = r = u), (e.lanes & l) !== 0))
          (e.flags & 131072) !== 0 && (ve = !0);
        else return ((n.lanes = e.lanes), un(e, n, l));
    }
    return Wu(e, n, t, r, l);
  }
  function Os(e, n, t) {
    var r = n.pendingProps,
      l = r.children,
      u = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
      if ((n.mode & 1) === 0)
        ((n.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          O(St, Ce),
          (Ce |= t));
      else {
        if ((t & 1073741824) === 0)
          return (
            (e = u !== null ? u.baseLanes | t : t),
            (n.lanes = n.childLanes = 1073741824),
            (n.memoizedState = {
              baseLanes: e,
              cachePool: null,
              transitions: null,
            }),
            (n.updateQueue = null),
            O(St, Ce),
            (Ce |= e),
            null
          );
        ((n.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          (r = u !== null ? u.baseLanes : t),
          O(St, Ce),
          (Ce |= r));
      }
    else
      (u !== null ? ((r = u.baseLanes | t), (n.memoizedState = null)) : (r = t),
        O(St, Ce),
        (Ce |= r));
    return (fe(e, n, l, t), n.child);
  }
  function Fs(e, n) {
    var t = n.ref;
    ((e === null && t !== null) || (e !== null && e.ref !== t)) &&
      ((n.flags |= 512), (n.flags |= 2097152));
  }
  function Wu(e, n, t, r, l) {
    var u = me(t) ? Fn : te.current;
    return (
      (u = ct(n, u)),
      yt(n, l),
      (t = Ou(e, n, t, r, u, l)),
      (r = Fu()),
      e !== null && !ve
        ? ((n.updateQueue = e.updateQueue),
          (n.flags &= -2053),
          (e.lanes &= ~l),
          un(e, n, l))
        : (V && r && yu(n), (n.flags |= 1), fe(e, n, t, l), n.child)
    );
  }
  function Is(e, n, t, r, l) {
    if (me(t)) {
      var u = !0;
      Ar(n);
    } else u = !1;
    if ((yt(n, l), n.stateNode === null))
      (ul(e, n), xs(n, t, r), Au(n, t, r, l), (r = !0));
    else if (e === null) {
      var i = n.stateNode,
        o = n.memoizedProps;
      i.props = o;
      var s = i.context,
        d = t.contextType;
      typeof d == "object" && d !== null
        ? (d = Pe(d))
        : ((d = me(t) ? Fn : te.current), (d = ct(n, d)));
      var v = t.getDerivedStateFromProps,
        h =
          typeof v == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function";
      (h ||
        (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
          typeof i.componentWillReceiveProps != "function") ||
        ((o !== r || s !== d) && _s(n, i, r, d)),
        (Sn = !1));
      var m = n.memoizedState;
      ((i.state = m),
        Zr(n, r, i, l),
        (s = n.memoizedState),
        o !== r || m !== s || pe.current || Sn
          ? (typeof v == "function" && (Bu(n, t, v, r), (s = n.memoizedState)),
            (o = Sn || Cs(n, t, o, r, m, s, d))
              ? (h ||
                  (typeof i.UNSAFE_componentWillMount != "function" &&
                    typeof i.componentWillMount != "function") ||
                  (typeof i.componentWillMount == "function" &&
                    i.componentWillMount(),
                  typeof i.UNSAFE_componentWillMount == "function" &&
                    i.UNSAFE_componentWillMount()),
                typeof i.componentDidMount == "function" &&
                  (n.flags |= 4194308))
              : (typeof i.componentDidMount == "function" &&
                  (n.flags |= 4194308),
                (n.memoizedProps = r),
                (n.memoizedState = s)),
            (i.props = r),
            (i.state = s),
            (i.context = d),
            (r = o))
          : (typeof i.componentDidMount == "function" && (n.flags |= 4194308),
            (r = !1)));
    } else {
      ((i = n.stateNode),
        qo(e, n),
        (o = n.memoizedProps),
        (d = n.type === n.elementType ? o : Be(n.type, o)),
        (i.props = d),
        (h = n.pendingProps),
        (m = i.context),
        (s = t.contextType),
        typeof s == "object" && s !== null
          ? (s = Pe(s))
          : ((s = me(t) ? Fn : te.current), (s = ct(n, s))));
      var g = t.getDerivedStateFromProps;
      ((v =
        typeof g == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function") ||
        (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
          typeof i.componentWillReceiveProps != "function") ||
        ((o !== h || m !== s) && _s(n, i, r, s)),
        (Sn = !1),
        (m = n.memoizedState),
        (i.state = m),
        Zr(n, r, i, l));
      var S = n.memoizedState;
      o !== h || m !== S || pe.current || Sn
        ? (typeof g == "function" && (Bu(n, t, g, r), (S = n.memoizedState)),
          (d = Sn || Cs(n, t, d, r, m, S, s) || !1)
            ? (v ||
                (typeof i.UNSAFE_componentWillUpdate != "function" &&
                  typeof i.componentWillUpdate != "function") ||
                (typeof i.componentWillUpdate == "function" &&
                  i.componentWillUpdate(r, S, s),
                typeof i.UNSAFE_componentWillUpdate == "function" &&
                  i.UNSAFE_componentWillUpdate(r, S, s)),
              typeof i.componentDidUpdate == "function" && (n.flags |= 4),
              typeof i.getSnapshotBeforeUpdate == "function" &&
                (n.flags |= 1024))
            : (typeof i.componentDidUpdate != "function" ||
                (o === e.memoizedProps && m === e.memoizedState) ||
                (n.flags |= 4),
              typeof i.getSnapshotBeforeUpdate != "function" ||
                (o === e.memoizedProps && m === e.memoizedState) ||
                (n.flags |= 1024),
              (n.memoizedProps = r),
              (n.memoizedState = S)),
          (i.props = r),
          (i.state = S),
          (i.context = s),
          (r = d))
        : (typeof i.componentDidUpdate != "function" ||
            (o === e.memoizedProps && m === e.memoizedState) ||
            (n.flags |= 4),
          typeof i.getSnapshotBeforeUpdate != "function" ||
            (o === e.memoizedProps && m === e.memoizedState) ||
            (n.flags |= 1024),
          (r = !1));
    }
    return Ku(e, n, t, r, u, l);
  }
  function Ku(e, n, t, r, l, u) {
    Fs(e, n);
    var i = (n.flags & 128) !== 0;
    if (!r && !i) return (l && Ao(n, t, !1), un(e, n, u));
    ((r = n.stateNode), (Gf.current = n));
    var o =
      i && typeof t.getDerivedStateFromError != "function" ? null : r.render();
    return (
      (n.flags |= 1),
      e !== null && i
        ? ((n.child = vt(n, e.child, null, u)), (n.child = vt(n, null, o, u)))
        : fe(e, n, o, u),
      (n.memoizedState = r.state),
      l && Ao(n, t, !0),
      n.child
    );
  }
  function js(e) {
    var n = e.stateNode;
    (n.pendingContext
      ? Vo(e, n.pendingContext, n.pendingContext !== n.context)
      : n.context && Vo(e, n.context, !1),
      zu(e, n.containerInfo));
  }
  function Us(e, n, t, r, l) {
    return (mt(), Su(l), (n.flags |= 256), fe(e, n, t, r), n.child);
  }
  var $u = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Yu(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Vs(e, n, t) {
    var r = n.pendingProps,
      l = B.current,
      u = !1,
      i = (n.flags & 128) !== 0,
      o;
    if (
      ((o = i) ||
        (o = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0),
      o
        ? ((u = !0), (n.flags &= -129))
        : (e === null || e.memoizedState !== null) && (l |= 1),
      O(B, l & 1),
      e === null)
    )
      return (
        ku(n),
        (e = n.memoizedState),
        e !== null && ((e = e.dehydrated), e !== null)
          ? ((n.mode & 1) === 0
              ? (n.lanes = 1)
              : e.data === "$!"
                ? (n.lanes = 8)
                : (n.lanes = 1073741824),
            null)
          : ((i = r.children),
            (e = r.fallback),
            u
              ? ((r = n.mode),
                (u = n.child),
                (i = { mode: "hidden", children: i }),
                (r & 1) === 0 && u !== null
                  ? ((u.childLanes = 0), (u.pendingProps = i))
                  : (u = yl(i, r, 0, null)),
                (e = Kn(e, r, t, null)),
                (u.return = n),
                (e.return = n),
                (u.sibling = e),
                (n.child = u),
                (n.child.memoizedState = Yu(t)),
                (n.memoizedState = $u),
                e)
              : Xu(n, i))
      );
    if (((l = e.memoizedState), l !== null && ((o = l.dehydrated), o !== null)))
      return Zf(e, n, i, r, o, l, t);
    if (u) {
      ((u = r.fallback), (i = n.mode), (l = e.child), (o = l.sibling));
      var s = { mode: "hidden", children: r.children };
      return (
        (i & 1) === 0 && n.child !== l
          ? ((r = n.child),
            (r.childLanes = 0),
            (r.pendingProps = s),
            (n.deletions = null))
          : ((r = zn(l, s)), (r.subtreeFlags = l.subtreeFlags & 14680064)),
        o !== null ? (u = zn(o, u)) : ((u = Kn(u, i, t, null)), (u.flags |= 2)),
        (u.return = n),
        (r.return = n),
        (r.sibling = u),
        (n.child = r),
        (r = u),
        (u = n.child),
        (i = e.child.memoizedState),
        (i =
          i === null
            ? Yu(t)
            : {
                baseLanes: i.baseLanes | t,
                cachePool: null,
                transitions: i.transitions,
              }),
        (u.memoizedState = i),
        (u.childLanes = e.childLanes & ~t),
        (n.memoizedState = $u),
        r
      );
    }
    return (
      (u = e.child),
      (e = u.sibling),
      (r = zn(u, { mode: "visible", children: r.children })),
      (n.mode & 1) === 0 && (r.lanes = t),
      (r.return = n),
      (r.sibling = null),
      e !== null &&
        ((t = n.deletions),
        t === null ? ((n.deletions = [e]), (n.flags |= 16)) : t.push(e)),
      (n.child = r),
      (n.memoizedState = null),
      r
    );
  }
  function Xu(e, n) {
    return (
      (n = yl({ mode: "visible", children: n }, e.mode, 0, null)),
      (n.return = e),
      (e.child = n)
    );
  }
  function ll(e, n, t, r) {
    return (
      r !== null && Su(r),
      vt(n, e.child, null, t),
      (e = Xu(n, n.pendingProps.children)),
      (e.flags |= 2),
      (n.memoizedState = null),
      e
    );
  }
  function Zf(e, n, t, r, l, u, i) {
    if (t)
      return n.flags & 256
        ? ((n.flags &= -257), (r = Hu(Error(p(422)))), ll(e, n, i, r))
        : n.memoizedState !== null
          ? ((n.child = e.child), (n.flags |= 128), null)
          : ((u = r.fallback),
            (l = n.mode),
            (r = yl({ mode: "visible", children: r.children }, l, 0, null)),
            (u = Kn(u, l, i, null)),
            (u.flags |= 2),
            (r.return = n),
            (u.return = n),
            (r.sibling = u),
            (n.child = r),
            (n.mode & 1) !== 0 && vt(n, e.child, null, i),
            (n.child.memoizedState = Yu(i)),
            (n.memoizedState = $u),
            u);
    if ((n.mode & 1) === 0) return ll(e, n, i, null);
    if (l.data === "$!") {
      if (((r = l.nextSibling && l.nextSibling.dataset), r)) var o = r.dgst;
      return (
        (r = o),
        (u = Error(p(419))),
        (r = Hu(u, r, void 0)),
        ll(e, n, i, r)
      );
    }
    if (((o = (i & e.childLanes) !== 0), ve || o)) {
      if (((r = q), r !== null)) {
        switch (i & -i) {
          case 4:
            l = 2;
            break;
          case 16:
            l = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            l = 32;
            break;
          case 536870912:
            l = 268435456;
            break;
          default:
            l = 0;
        }
        ((l = (l & (r.suspendedLanes | i)) !== 0 ? 0 : l),
          l !== 0 &&
            l !== u.retryLane &&
            ((u.retryLane = l), rn(e, l), Qe(r, e, l, -1)));
      }
      return (fi(), (r = Hu(Error(p(421)))), ll(e, n, i, r));
    }
    return l.data === "$?"
      ? ((n.flags |= 128),
        (n.child = e.child),
        (n = ac.bind(null, e)),
        (l._reactRetry = n),
        null)
      : ((e = u.treeContext),
        (Ee = yn(l.nextSibling)),
        (Se = n),
        (V = !0),
        (Ve = null),
        e !== null &&
          ((_e[Ne++] = nn),
          (_e[Ne++] = tn),
          (_e[Ne++] = In),
          (nn = e.id),
          (tn = e.overflow),
          (In = n)),
        (n = Xu(n, r.children)),
        (n.flags |= 4096),
        n);
  }
  function Bs(e, n, t) {
    e.lanes |= n;
    var r = e.alternate;
    (r !== null && (r.lanes |= n), _u(e.return, n, t));
  }
  function Gu(e, n, t, r, l) {
    var u = e.memoizedState;
    u === null
      ? (e.memoizedState = {
          isBackwards: n,
          rendering: null,
          renderingStartTime: 0,
          last: r,
          tail: t,
          tailMode: l,
        })
      : ((u.isBackwards = n),
        (u.rendering = null),
        (u.renderingStartTime = 0),
        (u.last = r),
        (u.tail = t),
        (u.tailMode = l));
  }
  function As(e, n, t) {
    var r = n.pendingProps,
      l = r.revealOrder,
      u = r.tail;
    if ((fe(e, n, r.children, t), (r = B.current), (r & 2) !== 0))
      ((r = (r & 1) | 2), (n.flags |= 128));
    else {
      if (e !== null && (e.flags & 128) !== 0)
        e: for (e = n.child; e !== null;) {
          if (e.tag === 13) e.memoizedState !== null && Bs(e, t, n);
          else if (e.tag === 19) Bs(e, t, n);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === n) break e;
          for (; e.sibling === null;) {
            if (e.return === null || e.return === n) break e;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      r &= 1;
    }
    if ((O(B, r), (n.mode & 1) === 0)) n.memoizedState = null;
    else
      switch (l) {
        case "forwards":
          for (t = n.child, l = null; t !== null;)
            ((e = t.alternate),
              e !== null && Jr(e) === null && (l = t),
              (t = t.sibling));
          ((t = l),
            t === null
              ? ((l = n.child), (n.child = null))
              : ((l = t.sibling), (t.sibling = null)),
            Gu(n, !1, l, t, u));
          break;
        case "backwards":
          for (t = null, l = n.child, n.child = null; l !== null;) {
            if (((e = l.alternate), e !== null && Jr(e) === null)) {
              n.child = l;
              break;
            }
            ((e = l.sibling), (l.sibling = t), (t = l), (l = e));
          }
          Gu(n, !0, t, null, u);
          break;
        case "together":
          Gu(n, !1, null, null, void 0);
          break;
        default:
          n.memoizedState = null;
      }
    return n.child;
  }
  function ul(e, n) {
    (n.mode & 1) === 0 &&
      e !== null &&
      ((e.alternate = null), (n.alternate = null), (n.flags |= 2));
  }
  function un(e, n, t) {
    if (
      (e !== null && (n.dependencies = e.dependencies),
      (An |= n.lanes),
      (t & n.childLanes) === 0)
    )
      return null;
    if (e !== null && n.child !== e.child) throw Error(p(153));
    if (n.child !== null) {
      for (
        e = n.child, t = zn(e, e.pendingProps), n.child = t, t.return = n;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (t = t.sibling = zn(e, e.pendingProps)),
          (t.return = n));
      t.sibling = null;
    }
    return n.child;
  }
  function Jf(e, n, t) {
    switch (n.tag) {
      case 3:
        (js(n), mt());
        break;
      case 5:
        ns(n);
        break;
      case 1:
        me(n.type) && Ar(n);
        break;
      case 4:
        zu(n, n.stateNode.containerInfo);
        break;
      case 10:
        var r = n.type._context,
          l = n.memoizedProps.value;
        (O(Yr, r._currentValue), (r._currentValue = l));
        break;
      case 13:
        if (((r = n.memoizedState), r !== null))
          return r.dehydrated !== null
            ? (O(B, B.current & 1), (n.flags |= 128), null)
            : (t & n.child.childLanes) !== 0
              ? Vs(e, n, t)
              : (O(B, B.current & 1),
                (e = un(e, n, t)),
                e !== null ? e.sibling : null);
        O(B, B.current & 1);
        break;
      case 19:
        if (((r = (t & n.childLanes) !== 0), (e.flags & 128) !== 0)) {
          if (r) return As(e, n, t);
          n.flags |= 128;
        }
        if (
          ((l = n.memoizedState),
          l !== null &&
            ((l.rendering = null), (l.tail = null), (l.lastEffect = null)),
          O(B, B.current),
          r)
        )
          break;
        return null;
      case 22:
      case 23:
        return ((n.lanes = 0), Os(e, n, t));
    }
    return un(e, n, t);
  }
  var Hs, Zu, Qs, Ws;
  ((Hs = function (e, n) {
    for (var t = n.child; t !== null;) {
      if (t.tag === 5 || t.tag === 6) e.appendChild(t.stateNode);
      else if (t.tag !== 4 && t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === n) break;
      for (; t.sibling === null;) {
        if (t.return === null || t.return === n) return;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
  }),
    (Zu = function () {}),
    (Qs = function (e, n, t, r) {
      var l = e.memoizedProps;
      if (l !== r) {
        ((e = n.stateNode), Vn(Ye.current));
        var u = null;
        switch (t) {
          case "input":
            ((l = _l(e, l)), (r = _l(e, r)), (u = []));
            break;
          case "select":
            ((l = E({}, l, { value: void 0 })),
              (r = E({}, r, { value: void 0 })),
              (u = []));
            break;
          case "textarea":
            ((l = zl(e, l)), (r = zl(e, r)), (u = []));
            break;
          default:
            typeof l.onClick != "function" &&
              typeof r.onClick == "function" &&
              (e.onclick = Ur);
        }
        Ll(t, r);
        var i;
        t = null;
        for (d in l)
          if (!r.hasOwnProperty(d) && l.hasOwnProperty(d) && l[d] != null)
            if (d === "style") {
              var o = l[d];
              for (i in o) o.hasOwnProperty(i) && (t || (t = {}), (t[i] = ""));
            } else
              d !== "dangerouslySetInnerHTML" &&
                d !== "children" &&
                d !== "suppressContentEditableWarning" &&
                d !== "suppressHydrationWarning" &&
                d !== "autoFocus" &&
                (ie.hasOwnProperty(d)
                  ? u || (u = [])
                  : (u = u || []).push(d, null));
        for (d in r) {
          var s = r[d];
          if (
            ((o = l != null ? l[d] : void 0),
            r.hasOwnProperty(d) && s !== o && (s != null || o != null))
          )
            if (d === "style")
              if (o) {
                for (i in o)
                  !o.hasOwnProperty(i) ||
                    (s && s.hasOwnProperty(i)) ||
                    (t || (t = {}), (t[i] = ""));
                for (i in s)
                  s.hasOwnProperty(i) &&
                    o[i] !== s[i] &&
                    (t || (t = {}), (t[i] = s[i]));
              } else (t || (u || (u = []), u.push(d, t)), (t = s));
            else
              d === "dangerouslySetInnerHTML"
                ? ((s = s ? s.__html : void 0),
                  (o = o ? o.__html : void 0),
                  s != null && o !== s && (u = u || []).push(d, s))
                : d === "children"
                  ? (typeof s != "string" && typeof s != "number") ||
                    (u = u || []).push(d, "" + s)
                  : d !== "suppressContentEditableWarning" &&
                    d !== "suppressHydrationWarning" &&
                    (ie.hasOwnProperty(d)
                      ? (s != null && d === "onScroll" && I("scroll", e),
                        u || o === s || (u = []))
                      : (u = u || []).push(d, s));
        }
        t && (u = u || []).push("style", t);
        var d = u;
        (n.updateQueue = d) && (n.flags |= 4);
      }
    }),
    (Ws = function (e, n, t, r) {
      t !== r && (n.flags |= 4);
    }));
  function or(e, n) {
    if (!V)
      switch (e.tailMode) {
        case "hidden":
          n = e.tail;
          for (var t = null; n !== null;)
            (n.alternate !== null && (t = n), (n = n.sibling));
          t === null ? (e.tail = null) : (t.sibling = null);
          break;
        case "collapsed":
          t = e.tail;
          for (var r = null; t !== null;)
            (t.alternate !== null && (r = t), (t = t.sibling));
          r === null
            ? n || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (r.sibling = null);
      }
  }
  function le(e) {
    var n = e.alternate !== null && e.alternate.child === e.child,
      t = 0,
      r = 0;
    if (n)
      for (var l = e.child; l !== null;)
        ((t |= l.lanes | l.childLanes),
          (r |= l.subtreeFlags & 14680064),
          (r |= l.flags & 14680064),
          (l.return = e),
          (l = l.sibling));
    else
      for (l = e.child; l !== null;)
        ((t |= l.lanes | l.childLanes),
          (r |= l.subtreeFlags),
          (r |= l.flags),
          (l.return = e),
          (l = l.sibling));
    return ((e.subtreeFlags |= r), (e.childLanes = t), n);
  }
  function qf(e, n, t) {
    var r = n.pendingProps;
    switch ((gu(n), n.tag)) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (le(n), null);
      case 1:
        return (me(n.type) && Br(), le(n), null);
      case 3:
        return (
          (r = n.stateNode),
          gt(),
          j(pe),
          j(te),
          Ru(),
          r.pendingContext &&
            ((r.context = r.pendingContext), (r.pendingContext = null)),
          (e === null || e.child === null) &&
            (Kr(n)
              ? (n.flags |= 4)
              : e === null ||
                (e.memoizedState.isDehydrated && (n.flags & 256) === 0) ||
                ((n.flags |= 1024), Ve !== null && (oi(Ve), (Ve = null)))),
          Zu(e, n),
          le(n),
          null
        );
      case 5:
        Tu(n);
        var l = Vn(tr.current);
        if (((t = n.type), e !== null && n.stateNode != null))
          (Qs(e, n, t, r, l),
            e.ref !== n.ref && ((n.flags |= 512), (n.flags |= 2097152)));
        else {
          if (!r) {
            if (n.stateNode === null) throw Error(p(166));
            return (le(n), null);
          }
          if (((e = Vn(Ye.current)), Kr(n))) {
            ((r = n.stateNode), (t = n.type));
            var u = n.memoizedProps;
            switch (((r[$e] = n), (r[Jt] = u), (e = (n.mode & 1) !== 0), t)) {
              case "dialog":
                (I("cancel", r), I("close", r));
                break;
              case "iframe":
              case "object":
              case "embed":
                I("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < Xt.length; l++) I(Xt[l], r);
                break;
              case "source":
                I("error", r);
                break;
              case "img":
              case "image":
              case "link":
                (I("error", r), I("load", r));
                break;
              case "details":
                I("toggle", r);
                break;
              case "input":
                (Ci(r, u), I("invalid", r));
                break;
              case "select":
                ((r._wrapperState = { wasMultiple: !!u.multiple }),
                  I("invalid", r));
                break;
              case "textarea":
                (Ni(r, u), I("invalid", r));
            }
            (Ll(t, u), (l = null));
            for (var i in u)
              if (u.hasOwnProperty(i)) {
                var o = u[i];
                i === "children"
                  ? typeof o == "string"
                    ? r.textContent !== o &&
                      (u.suppressHydrationWarning !== !0 &&
                        jr(r.textContent, o, e),
                      (l = ["children", o]))
                    : typeof o == "number" &&
                      r.textContent !== "" + o &&
                      (u.suppressHydrationWarning !== !0 &&
                        jr(r.textContent, o, e),
                      (l = ["children", "" + o]))
                  : ie.hasOwnProperty(i) &&
                    o != null &&
                    i === "onScroll" &&
                    I("scroll", r);
              }
            switch (t) {
              case "input":
                (mr(r), _i(r, u, !0));
                break;
              case "textarea":
                (mr(r), zi(r));
                break;
              case "select":
              case "option":
                break;
              default:
                typeof u.onClick == "function" && (r.onclick = Ur);
            }
            ((r = l), (n.updateQueue = r), r !== null && (n.flags |= 4));
          } else {
            ((i = l.nodeType === 9 ? l : l.ownerDocument),
              e === "http://www.w3.org/1999/xhtml" && (e = Ti(t)),
              e === "http://www.w3.org/1999/xhtml"
                ? t === "script"
                  ? ((e = i.createElement("div")),
                    (e.innerHTML = "<script><\/script>"),
                    (e = e.removeChild(e.firstChild)))
                  : typeof r.is == "string"
                    ? (e = i.createElement(t, { is: r.is }))
                    : ((e = i.createElement(t)),
                      t === "select" &&
                        ((i = e),
                        r.multiple
                          ? (i.multiple = !0)
                          : r.size && (i.size = r.size)))
                : (e = i.createElementNS(e, t)),
              (e[$e] = n),
              (e[Jt] = r),
              Hs(e, n, !1, !1),
              (n.stateNode = e));
            e: {
              switch (((i = Rl(t, r)), t)) {
                case "dialog":
                  (I("cancel", e), I("close", e), (l = r));
                  break;
                case "iframe":
                case "object":
                case "embed":
                  (I("load", e), (l = r));
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Xt.length; l++) I(Xt[l], e);
                  l = r;
                  break;
                case "source":
                  (I("error", e), (l = r));
                  break;
                case "img":
                case "image":
                case "link":
                  (I("error", e), I("load", e), (l = r));
                  break;
                case "details":
                  (I("toggle", e), (l = r));
                  break;
                case "input":
                  (Ci(e, r), (l = _l(e, r)), I("invalid", e));
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  ((e._wrapperState = { wasMultiple: !!r.multiple }),
                    (l = E({}, r, { value: void 0 })),
                    I("invalid", e));
                  break;
                case "textarea":
                  (Ni(e, r), (l = zl(e, r)), I("invalid", e));
                  break;
                default:
                  l = r;
              }
              (Ll(t, l), (o = l));
              for (u in o)
                if (o.hasOwnProperty(u)) {
                  var s = o[u];
                  u === "style"
                    ? Mi(e, s)
                    : u === "dangerouslySetInnerHTML"
                      ? ((s = s ? s.__html : void 0), s != null && Li(e, s))
                      : u === "children"
                        ? typeof s == "string"
                          ? (t !== "textarea" || s !== "") && Tt(e, s)
                          : typeof s == "number" && Tt(e, "" + s)
                        : u !== "suppressContentEditableWarning" &&
                          u !== "suppressHydrationWarning" &&
                          u !== "autoFocus" &&
                          (ie.hasOwnProperty(u)
                            ? s != null && u === "onScroll" && I("scroll", e)
                            : s != null && Rn(e, u, s, i));
                }
              switch (t) {
                case "input":
                  (mr(e), _i(e, r, !1));
                  break;
                case "textarea":
                  (mr(e), zi(e));
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + fn(r.value));
                  break;
                case "select":
                  ((e.multiple = !!r.multiple),
                    (u = r.value),
                    u != null
                      ? bn(e, !!r.multiple, u, !1)
                      : r.defaultValue != null &&
                        bn(e, !!r.multiple, r.defaultValue, !0));
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Ur);
              }
              switch (t) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (n.flags |= 4);
          }
          n.ref !== null && ((n.flags |= 512), (n.flags |= 2097152));
        }
        return (le(n), null);
      case 6:
        if (e && n.stateNode != null) Ws(e, n, e.memoizedProps, r);
        else {
          if (typeof r != "string" && n.stateNode === null) throw Error(p(166));
          if (((t = Vn(tr.current)), Vn(Ye.current), Kr(n))) {
            if (
              ((r = n.stateNode),
              (t = n.memoizedProps),
              (r[$e] = n),
              (u = r.nodeValue !== t) && ((e = Se), e !== null))
            )
              switch (e.tag) {
                case 3:
                  jr(r.nodeValue, t, (e.mode & 1) !== 0);
                  break;
                case 5:
                  e.memoizedProps.suppressHydrationWarning !== !0 &&
                    jr(r.nodeValue, t, (e.mode & 1) !== 0);
              }
            u && (n.flags |= 4);
          } else
            ((r = (t.nodeType === 9 ? t : t.ownerDocument).createTextNode(r)),
              (r[$e] = n),
              (n.stateNode = r));
        }
        return (le(n), null);
      case 13:
        if (
          (j(B),
          (r = n.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (V && Ee !== null && (n.mode & 1) !== 0 && (n.flags & 128) === 0)
            (Yo(), mt(), (n.flags |= 98560), (u = !1));
          else if (((u = Kr(n)), r !== null && r.dehydrated !== null)) {
            if (e === null) {
              if (!u) throw Error(p(318));
              if (
                ((u = n.memoizedState),
                (u = u !== null ? u.dehydrated : null),
                !u)
              )
                throw Error(p(317));
              u[$e] = n;
            } else
              (mt(),
                (n.flags & 128) === 0 && (n.memoizedState = null),
                (n.flags |= 4));
            (le(n), (u = !1));
          } else (Ve !== null && (oi(Ve), (Ve = null)), (u = !0));
          if (!u) return n.flags & 65536 ? n : null;
        }
        return (n.flags & 128) !== 0
          ? ((n.lanes = t), n)
          : ((r = r !== null),
            r !== (e !== null && e.memoizedState !== null) &&
              r &&
              ((n.child.flags |= 8192),
              (n.mode & 1) !== 0 &&
                (e === null || (B.current & 1) !== 0
                  ? G === 0 && (G = 3)
                  : fi())),
            n.updateQueue !== null && (n.flags |= 4),
            le(n),
            null);
      case 4:
        return (
          gt(),
          Zu(e, n),
          e === null && Gt(n.stateNode.containerInfo),
          le(n),
          null
        );
      case 10:
        return (xu(n.type._context), le(n), null);
      case 17:
        return (me(n.type) && Br(), le(n), null);
      case 19:
        if ((j(B), (u = n.memoizedState), u === null)) return (le(n), null);
        if (((r = (n.flags & 128) !== 0), (i = u.rendering), i === null))
          if (r) or(u, !1);
          else {
            if (G !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = n.child; e !== null;) {
                if (((i = Jr(e)), i !== null)) {
                  for (
                    n.flags |= 128,
                      or(u, !1),
                      r = i.updateQueue,
                      r !== null && ((n.updateQueue = r), (n.flags |= 4)),
                      n.subtreeFlags = 0,
                      r = t,
                      t = n.child;
                    t !== null;
                  )
                    ((u = t),
                      (e = r),
                      (u.flags &= 14680066),
                      (i = u.alternate),
                      i === null
                        ? ((u.childLanes = 0),
                          (u.lanes = e),
                          (u.child = null),
                          (u.subtreeFlags = 0),
                          (u.memoizedProps = null),
                          (u.memoizedState = null),
                          (u.updateQueue = null),
                          (u.dependencies = null),
                          (u.stateNode = null))
                        : ((u.childLanes = i.childLanes),
                          (u.lanes = i.lanes),
                          (u.child = i.child),
                          (u.subtreeFlags = 0),
                          (u.deletions = null),
                          (u.memoizedProps = i.memoizedProps),
                          (u.memoizedState = i.memoizedState),
                          (u.updateQueue = i.updateQueue),
                          (u.type = i.type),
                          (e = i.dependencies),
                          (u.dependencies =
                            e === null
                              ? null
                              : {
                                  lanes: e.lanes,
                                  firstContext: e.firstContext,
                                })),
                      (t = t.sibling));
                  return (O(B, (B.current & 1) | 2), n.child);
                }
                e = e.sibling;
              }
            u.tail !== null &&
              W() > Et &&
              ((n.flags |= 128), (r = !0), or(u, !1), (n.lanes = 4194304));
          }
        else {
          if (!r)
            if (((e = Jr(i)), e !== null)) {
              if (
                ((n.flags |= 128),
                (r = !0),
                (t = e.updateQueue),
                t !== null && ((n.updateQueue = t), (n.flags |= 4)),
                or(u, !0),
                u.tail === null &&
                  u.tailMode === "hidden" &&
                  !i.alternate &&
                  !V)
              )
                return (le(n), null);
            } else
              2 * W() - u.renderingStartTime > Et &&
                t !== 1073741824 &&
                ((n.flags |= 128), (r = !0), or(u, !1), (n.lanes = 4194304));
          u.isBackwards
            ? ((i.sibling = n.child), (n.child = i))
            : ((t = u.last),
              t !== null ? (t.sibling = i) : (n.child = i),
              (u.last = i));
        }
        return u.tail !== null
          ? ((n = u.tail),
            (u.rendering = n),
            (u.tail = n.sibling),
            (u.renderingStartTime = W()),
            (n.sibling = null),
            (t = B.current),
            O(B, r ? (t & 1) | 2 : t & 1),
            n)
          : (le(n), null);
      case 22:
      case 23:
        return (
          ai(),
          (r = n.memoizedState !== null),
          e !== null && (e.memoizedState !== null) !== r && (n.flags |= 8192),
          r && (n.mode & 1) !== 0
            ? (Ce & 1073741824) !== 0 &&
              (le(n), n.subtreeFlags & 6 && (n.flags |= 8192))
            : le(n),
          null
        );
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(p(156, n.tag));
  }
  function bf(e, n) {
    switch ((gu(n), n.tag)) {
      case 1:
        return (
          me(n.type) && Br(),
          (e = n.flags),
          e & 65536 ? ((n.flags = (e & -65537) | 128), n) : null
        );
      case 3:
        return (
          gt(),
          j(pe),
          j(te),
          Ru(),
          (e = n.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((n.flags = (e & -65537) | 128), n)
            : null
        );
      case 5:
        return (Tu(n), null);
      case 13:
        if (
          (j(B), (e = n.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (n.alternate === null) throw Error(p(340));
          mt();
        }
        return (
          (e = n.flags),
          e & 65536 ? ((n.flags = (e & -65537) | 128), n) : null
        );
      case 19:
        return (j(B), null);
      case 4:
        return (gt(), null);
      case 10:
        return (xu(n.type._context), null);
      case 22:
      case 23:
        return (ai(), null);
      case 24:
        return null;
      default:
        return null;
    }
  }
  var il = !1,
    ue = !1,
    ec = typeof WeakSet == "function" ? WeakSet : Set,
    k = null;
  function kt(e, n) {
    var t = e.ref;
    if (t !== null)
      if (typeof t == "function")
        try {
          t(null);
        } catch (r) {
          H(e, n, r);
        }
      else t.current = null;
  }
  function Ju(e, n, t) {
    try {
      t();
    } catch (r) {
      H(e, n, r);
    }
  }
  var Ks = !1;
  function nc(e, n) {
    if (((au = Nr), (e = Co()), nu(e))) {
      if ("selectionStart" in e)
        var t = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          t = ((t = e.ownerDocument) && t.defaultView) || window;
          var r = t.getSelection && t.getSelection();
          if (r && r.rangeCount !== 0) {
            t = r.anchorNode;
            var l = r.anchorOffset,
              u = r.focusNode;
            r = r.focusOffset;
            try {
              (t.nodeType, u.nodeType);
            } catch {
              t = null;
              break e;
            }
            var i = 0,
              o = -1,
              s = -1,
              d = 0,
              v = 0,
              h = e,
              m = null;
            n: for (;;) {
              for (
                var g;
                h !== t || (l !== 0 && h.nodeType !== 3) || (o = i + l),
                  h !== u || (r !== 0 && h.nodeType !== 3) || (s = i + r),
                  h.nodeType === 3 && (i += h.nodeValue.length),
                  (g = h.firstChild) !== null;
              )
                ((m = h), (h = g));
              for (;;) {
                if (h === e) break n;
                if (
                  (m === t && ++d === l && (o = i),
                  m === u && ++v === r && (s = i),
                  (g = h.nextSibling) !== null)
                )
                  break;
                ((h = m), (m = h.parentNode));
              }
              h = g;
            }
            t = o === -1 || s === -1 ? null : { start: o, end: s };
          } else t = null;
        }
      t = t || { start: 0, end: 0 };
    } else t = null;
    for (
      fu = { focusedElem: e, selectionRange: t }, Nr = !1, k = n;
      k !== null;
    )
      if (((n = k), (e = n.child), (n.subtreeFlags & 1028) !== 0 && e !== null))
        ((e.return = n), (k = e));
      else
        for (; k !== null;) {
          n = k;
          try {
            var S = n.alternate;
            if ((n.flags & 1024) !== 0)
              switch (n.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (S !== null) {
                    var C = S.memoizedProps,
                      K = S.memoizedState,
                      f = n.stateNode,
                      a = f.getSnapshotBeforeUpdate(
                        n.elementType === n.type ? C : Be(n.type, C),
                        K,
                      );
                    f.__reactInternalSnapshotBeforeUpdate = a;
                  }
                  break;
                case 3:
                  var c = n.stateNode.containerInfo;
                  c.nodeType === 1
                    ? (c.textContent = "")
                    : c.nodeType === 9 &&
                      c.documentElement &&
                      c.removeChild(c.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(p(163));
              }
          } catch (y) {
            H(n, n.return, y);
          }
          if (((e = n.sibling), e !== null)) {
            ((e.return = n.return), (k = e));
            break;
          }
          k = n.return;
        }
    return ((S = Ks), (Ks = !1), S);
  }
  function sr(e, n, t) {
    var r = n.updateQueue;
    if (((r = r !== null ? r.lastEffect : null), r !== null)) {
      var l = (r = r.next);
      do {
        if ((l.tag & e) === e) {
          var u = l.destroy;
          ((l.destroy = void 0), u !== void 0 && Ju(n, t, u));
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function ol(e, n) {
    if (
      ((n = n.updateQueue), (n = n !== null ? n.lastEffect : null), n !== null)
    ) {
      var t = (n = n.next);
      do {
        if ((t.tag & e) === e) {
          var r = t.create;
          t.destroy = r();
        }
        t = t.next;
      } while (t !== n);
    }
  }
  function qu(e) {
    var n = e.ref;
    if (n !== null) {
      var t = e.stateNode;
      switch (e.tag) {
        case 5:
          e = t;
          break;
        default:
          e = t;
      }
      typeof n == "function" ? n(e) : (n.current = e);
    }
  }
  function $s(e) {
    var n = e.alternate;
    (n !== null && ((e.alternate = null), $s(n)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 &&
        ((n = e.stateNode),
        n !== null &&
          (delete n[$e],
          delete n[Jt],
          delete n[mu],
          delete n[jf],
          delete n[Uf])),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  function Ys(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Xs(e) {
    e: for (;;) {
      for (; e.sibling === null;) {
        if (e.return === null || Ys(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function bu(e, n, t) {
    var r = e.tag;
    if (r === 5 || r === 6)
      ((e = e.stateNode),
        n
          ? t.nodeType === 8
            ? t.parentNode.insertBefore(e, n)
            : t.insertBefore(e, n)
          : (t.nodeType === 8
              ? ((n = t.parentNode), n.insertBefore(e, t))
              : ((n = t), n.appendChild(e)),
            (t = t._reactRootContainer),
            t != null || n.onclick !== null || (n.onclick = Ur)));
    else if (r !== 4 && ((e = e.child), e !== null))
      for (bu(e, n, t), e = e.sibling; e !== null;)
        (bu(e, n, t), (e = e.sibling));
  }
  function ei(e, n, t) {
    var r = e.tag;
    if (r === 5 || r === 6)
      ((e = e.stateNode), n ? t.insertBefore(e, n) : t.appendChild(e));
    else if (r !== 4 && ((e = e.child), e !== null))
      for (ei(e, n, t), e = e.sibling; e !== null;)
        (ei(e, n, t), (e = e.sibling));
  }
  var ee = null,
    Ae = !1;
  function Cn(e, n, t) {
    for (t = t.child; t !== null;) (Gs(e, n, t), (t = t.sibling));
  }
  function Gs(e, n, t) {
    if (Ke && typeof Ke.onCommitFiberUnmount == "function")
      try {
        Ke.onCommitFiberUnmount(kr, t);
      } catch {}
    switch (t.tag) {
      case 5:
        ue || kt(t, n);
      case 6:
        var r = ee,
          l = Ae;
        ((ee = null),
          Cn(e, n, t),
          (ee = r),
          (Ae = l),
          ee !== null &&
            (Ae
              ? ((e = ee),
                (t = t.stateNode),
                e.nodeType === 8
                  ? e.parentNode.removeChild(t)
                  : e.removeChild(t))
              : ee.removeChild(t.stateNode)));
        break;
      case 18:
        ee !== null &&
          (Ae
            ? ((e = ee),
              (t = t.stateNode),
              e.nodeType === 8
                ? pu(e.parentNode, t)
                : e.nodeType === 1 && pu(e, t),
              Bt(e))
            : pu(ee, t.stateNode));
        break;
      case 4:
        ((r = ee),
          (l = Ae),
          (ee = t.stateNode.containerInfo),
          (Ae = !0),
          Cn(e, n, t),
          (ee = r),
          (Ae = l));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          !ue &&
          ((r = t.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
        ) {
          l = r = r.next;
          do {
            var u = l,
              i = u.destroy;
            ((u = u.tag),
              i !== void 0 && ((u & 2) !== 0 || (u & 4) !== 0) && Ju(t, n, i),
              (l = l.next));
          } while (l !== r);
        }
        Cn(e, n, t);
        break;
      case 1:
        if (
          !ue &&
          (kt(t, n),
          (r = t.stateNode),
          typeof r.componentWillUnmount == "function")
        )
          try {
            ((r.props = t.memoizedProps),
              (r.state = t.memoizedState),
              r.componentWillUnmount());
          } catch (o) {
            H(t, n, o);
          }
        Cn(e, n, t);
        break;
      case 21:
        Cn(e, n, t);
        break;
      case 22:
        t.mode & 1
          ? ((ue = (r = ue) || t.memoizedState !== null), Cn(e, n, t), (ue = r))
          : Cn(e, n, t);
        break;
      default:
        Cn(e, n, t);
    }
  }
  function Zs(e) {
    var n = e.updateQueue;
    if (n !== null) {
      e.updateQueue = null;
      var t = e.stateNode;
      (t === null && (t = e.stateNode = new ec()),
        n.forEach(function (r) {
          var l = fc.bind(null, e, r);
          t.has(r) || (t.add(r), r.then(l, l));
        }));
    }
  }
  function He(e, n) {
    var t = n.deletions;
    if (t !== null)
      for (var r = 0; r < t.length; r++) {
        var l = t[r];
        try {
          var u = e,
            i = n,
            o = i;
          e: for (; o !== null;) {
            switch (o.tag) {
              case 5:
                ((ee = o.stateNode), (Ae = !1));
                break e;
              case 3:
                ((ee = o.stateNode.containerInfo), (Ae = !0));
                break e;
              case 4:
                ((ee = o.stateNode.containerInfo), (Ae = !0));
                break e;
            }
            o = o.return;
          }
          if (ee === null) throw Error(p(160));
          (Gs(u, i, l), (ee = null), (Ae = !1));
          var s = l.alternate;
          (s !== null && (s.return = null), (l.return = null));
        } catch (d) {
          H(l, n, d);
        }
      }
    if (n.subtreeFlags & 12854)
      for (n = n.child; n !== null;) (Js(n, e), (n = n.sibling));
  }
  function Js(e, n) {
    var t = e.alternate,
      r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ((He(n, e), Ge(e), r & 4)) {
          try {
            (sr(3, e, e.return), ol(3, e));
          } catch (C) {
            H(e, e.return, C);
          }
          try {
            sr(5, e, e.return);
          } catch (C) {
            H(e, e.return, C);
          }
        }
        break;
      case 1:
        (He(n, e), Ge(e), r & 512 && t !== null && kt(t, t.return));
        break;
      case 5:
        if (
          (He(n, e),
          Ge(e),
          r & 512 && t !== null && kt(t, t.return),
          e.flags & 32)
        ) {
          var l = e.stateNode;
          try {
            Tt(l, "");
          } catch (C) {
            H(e, e.return, C);
          }
        }
        if (r & 4 && ((l = e.stateNode), l != null)) {
          var u = e.memoizedProps,
            i = t !== null ? t.memoizedProps : u,
            o = e.type,
            s = e.updateQueue;
          if (((e.updateQueue = null), s !== null))
            try {
              (o === "input" &&
                u.type === "radio" &&
                u.name != null &&
                xi(l, u),
                Rl(o, i));
              var d = Rl(o, u);
              for (i = 0; i < s.length; i += 2) {
                var v = s[i],
                  h = s[i + 1];
                v === "style"
                  ? Mi(l, h)
                  : v === "dangerouslySetInnerHTML"
                    ? Li(l, h)
                    : v === "children"
                      ? Tt(l, h)
                      : Rn(l, v, h, d);
              }
              switch (o) {
                case "input":
                  Nl(l, u);
                  break;
                case "textarea":
                  Pi(l, u);
                  break;
                case "select":
                  var m = l._wrapperState.wasMultiple;
                  l._wrapperState.wasMultiple = !!u.multiple;
                  var g = u.value;
                  g != null
                    ? bn(l, !!u.multiple, g, !1)
                    : m !== !!u.multiple &&
                      (u.defaultValue != null
                        ? bn(l, !!u.multiple, u.defaultValue, !0)
                        : bn(l, !!u.multiple, u.multiple ? [] : "", !1));
              }
              l[Jt] = u;
            } catch (C) {
              H(e, e.return, C);
            }
        }
        break;
      case 6:
        if ((He(n, e), Ge(e), r & 4)) {
          if (e.stateNode === null) throw Error(p(162));
          ((l = e.stateNode), (u = e.memoizedProps));
          try {
            l.nodeValue = u;
          } catch (C) {
            H(e, e.return, C);
          }
        }
        break;
      case 3:
        if (
          (He(n, e), Ge(e), r & 4 && t !== null && t.memoizedState.isDehydrated)
        )
          try {
            Bt(n.containerInfo);
          } catch (C) {
            H(e, e.return, C);
          }
        break;
      case 4:
        (He(n, e), Ge(e));
        break;
      case 13:
        (He(n, e),
          Ge(e),
          (l = e.child),
          l.flags & 8192 &&
            ((u = l.memoizedState !== null),
            (l.stateNode.isHidden = u),
            !u ||
              (l.alternate !== null && l.alternate.memoizedState !== null) ||
              (ri = W())),
          r & 4 && Zs(e));
        break;
      case 22:
        if (
          ((v = t !== null && t.memoizedState !== null),
          e.mode & 1 ? ((ue = (d = ue) || v), He(n, e), (ue = d)) : He(n, e),
          Ge(e),
          r & 8192)
        ) {
          if (
            ((d = e.memoizedState !== null),
            (e.stateNode.isHidden = d) && !v && (e.mode & 1) !== 0)
          )
            for (k = e, v = e.child; v !== null;) {
              for (h = k = v; k !== null;) {
                switch (((m = k), (g = m.child), m.tag)) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    sr(4, m, m.return);
                    break;
                  case 1:
                    kt(m, m.return);
                    var S = m.stateNode;
                    if (typeof S.componentWillUnmount == "function") {
                      ((r = m), (t = m.return));
                      try {
                        ((n = r),
                          (S.props = n.memoizedProps),
                          (S.state = n.memoizedState),
                          S.componentWillUnmount());
                      } catch (C) {
                        H(r, t, C);
                      }
                    }
                    break;
                  case 5:
                    kt(m, m.return);
                    break;
                  case 22:
                    if (m.memoizedState !== null) {
                      ea(h);
                      continue;
                    }
                }
                g !== null ? ((g.return = m), (k = g)) : ea(h);
              }
              v = v.sibling;
            }
          e: for (v = null, h = e; ;) {
            if (h.tag === 5) {
              if (v === null) {
                v = h;
                try {
                  ((l = h.stateNode),
                    d
                      ? ((u = l.style),
                        typeof u.setProperty == "function"
                          ? u.setProperty("display", "none", "important")
                          : (u.display = "none"))
                      : ((o = h.stateNode),
                        (s = h.memoizedProps.style),
                        (i =
                          s != null && s.hasOwnProperty("display")
                            ? s.display
                            : null),
                        (o.style.display = Ri("display", i))));
                } catch (C) {
                  H(e, e.return, C);
                }
              }
            } else if (h.tag === 6) {
              if (v === null)
                try {
                  h.stateNode.nodeValue = d ? "" : h.memoizedProps;
                } catch (C) {
                  H(e, e.return, C);
                }
            } else if (
              ((h.tag !== 22 && h.tag !== 23) ||
                h.memoizedState === null ||
                h === e) &&
              h.child !== null
            ) {
              ((h.child.return = h), (h = h.child));
              continue;
            }
            if (h === e) break e;
            for (; h.sibling === null;) {
              if (h.return === null || h.return === e) break e;
              (v === h && (v = null), (h = h.return));
            }
            (v === h && (v = null),
              (h.sibling.return = h.return),
              (h = h.sibling));
          }
        }
        break;
      case 19:
        (He(n, e), Ge(e), r & 4 && Zs(e));
        break;
      case 21:
        break;
      default:
        (He(n, e), Ge(e));
    }
  }
  function Ge(e) {
    var n = e.flags;
    if (n & 2) {
      try {
        e: {
          for (var t = e.return; t !== null;) {
            if (Ys(t)) {
              var r = t;
              break e;
            }
            t = t.return;
          }
          throw Error(p(160));
        }
        switch (r.tag) {
          case 5:
            var l = r.stateNode;
            r.flags & 32 && (Tt(l, ""), (r.flags &= -33));
            var u = Xs(e);
            ei(e, u, l);
            break;
          case 3:
          case 4:
            var i = r.stateNode.containerInfo,
              o = Xs(e);
            bu(e, o, i);
            break;
          default:
            throw Error(p(161));
        }
      } catch (s) {
        H(e, e.return, s);
      }
      e.flags &= -3;
    }
    n & 4096 && (e.flags &= -4097);
  }
  function tc(e, n, t) {
    ((k = e), qs(e));
  }
  function qs(e, n, t) {
    for (var r = (e.mode & 1) !== 0; k !== null;) {
      var l = k,
        u = l.child;
      if (l.tag === 22 && r) {
        var i = l.memoizedState !== null || il;
        if (!i) {
          var o = l.alternate,
            s = (o !== null && o.memoizedState !== null) || ue;
          o = il;
          var d = ue;
          if (((il = i), (ue = s) && !d))
            for (k = l; k !== null;)
              ((i = k),
                (s = i.child),
                i.tag === 22 && i.memoizedState !== null
                  ? na(l)
                  : s !== null
                    ? ((s.return = i), (k = s))
                    : na(l));
          for (; u !== null;) ((k = u), qs(u), (u = u.sibling));
          ((k = l), (il = o), (ue = d));
        }
        bs(e);
      } else
        (l.subtreeFlags & 8772) !== 0 && u !== null
          ? ((u.return = l), (k = u))
          : bs(e);
    }
  }
  function bs(e) {
    for (; k !== null;) {
      var n = k;
      if ((n.flags & 8772) !== 0) {
        var t = n.alternate;
        try {
          if ((n.flags & 8772) !== 0)
            switch (n.tag) {
              case 0:
              case 11:
              case 15:
                ue || ol(5, n);
                break;
              case 1:
                var r = n.stateNode;
                if (n.flags & 4 && !ue)
                  if (t === null) r.componentDidMount();
                  else {
                    var l =
                      n.elementType === n.type
                        ? t.memoizedProps
                        : Be(n.type, t.memoizedProps);
                    r.componentDidUpdate(
                      l,
                      t.memoizedState,
                      r.__reactInternalSnapshotBeforeUpdate,
                    );
                  }
                var u = n.updateQueue;
                u !== null && es(n, u, r);
                break;
              case 3:
                var i = n.updateQueue;
                if (i !== null) {
                  if (((t = null), n.child !== null))
                    switch (n.child.tag) {
                      case 5:
                        t = n.child.stateNode;
                        break;
                      case 1:
                        t = n.child.stateNode;
                    }
                  es(n, i, t);
                }
                break;
              case 5:
                var o = n.stateNode;
                if (t === null && n.flags & 4) {
                  t = o;
                  var s = n.memoizedProps;
                  switch (n.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      s.autoFocus && t.focus();
                      break;
                    case "img":
                      s.src && (t.src = s.src);
                  }
                }
                break;
              case 6:
                break;
              case 4:
                break;
              case 12:
                break;
              case 13:
                if (n.memoizedState === null) {
                  var d = n.alternate;
                  if (d !== null) {
                    var v = d.memoizedState;
                    if (v !== null) {
                      var h = v.dehydrated;
                      h !== null && Bt(h);
                    }
                  }
                }
                break;
              case 19:
              case 17:
              case 21:
              case 22:
              case 23:
              case 25:
                break;
              default:
                throw Error(p(163));
            }
          ue || (n.flags & 512 && qu(n));
        } catch (m) {
          H(n, n.return, m);
        }
      }
      if (n === e) {
        k = null;
        break;
      }
      if (((t = n.sibling), t !== null)) {
        ((t.return = n.return), (k = t));
        break;
      }
      k = n.return;
    }
  }
  function ea(e) {
    for (; k !== null;) {
      var n = k;
      if (n === e) {
        k = null;
        break;
      }
      var t = n.sibling;
      if (t !== null) {
        ((t.return = n.return), (k = t));
        break;
      }
      k = n.return;
    }
  }
  function na(e) {
    for (; k !== null;) {
      var n = k;
      try {
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            var t = n.return;
            try {
              ol(4, n);
            } catch (s) {
              H(n, t, s);
            }
            break;
          case 1:
            var r = n.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = n.return;
              try {
                r.componentDidMount();
              } catch (s) {
                H(n, l, s);
              }
            }
            var u = n.return;
            try {
              qu(n);
            } catch (s) {
              H(n, u, s);
            }
            break;
          case 5:
            var i = n.return;
            try {
              qu(n);
            } catch (s) {
              H(n, i, s);
            }
        }
      } catch (s) {
        H(n, n.return, s);
      }
      if (n === e) {
        k = null;
        break;
      }
      var o = n.sibling;
      if (o !== null) {
        ((o.return = n.return), (k = o));
        break;
      }
      k = n.return;
    }
  }
  var rc = Math.ceil,
    sl = we.ReactCurrentDispatcher,
    ni = we.ReactCurrentOwner,
    Te = we.ReactCurrentBatchConfig,
    L = 0,
    q = null,
    Y = null,
    ne = 0,
    Ce = 0,
    St = gn(0),
    G = 0,
    ar = null,
    An = 0,
    al = 0,
    ti = 0,
    fr = null,
    he = null,
    ri = 0,
    Et = 1 / 0,
    on = null,
    fl = !1,
    li = null,
    xn = null,
    cl = !1,
    _n = null,
    dl = 0,
    cr = 0,
    ui = null,
    pl = -1,
    ml = 0;
  function ce() {
    return (L & 6) !== 0 ? W() : pl !== -1 ? pl : (pl = W());
  }
  function Nn(e) {
    return (e.mode & 1) === 0
      ? 1
      : (L & 2) !== 0 && ne !== 0
        ? ne & -ne
        : Bf.transition !== null
          ? (ml === 0 && (ml = Yi()), ml)
          : ((e = M),
            e !== 0 ||
              ((e = window.event), (e = e === void 0 ? 16 : to(e.type))),
            e);
  }
  function Qe(e, n, t, r) {
    if (50 < cr) throw ((cr = 0), (ui = null), Error(p(185)));
    (Ft(e, t, r),
      ((L & 2) === 0 || e !== q) &&
        (e === q && ((L & 2) === 0 && (al |= t), G === 4 && Pn(e, ne)),
        ye(e, r),
        t === 1 &&
          L === 0 &&
          (n.mode & 1) === 0 &&
          ((Et = W() + 500), Hr && kn())));
  }
  function ye(e, n) {
    var t = e.callbackNode;
    Va(e, n);
    var r = Cr(e, e === q ? ne : 0);
    if (r === 0)
      (t !== null && Wi(t), (e.callbackNode = null), (e.callbackPriority = 0));
    else if (((n = r & -r), e.callbackPriority !== n)) {
      if ((t != null && Wi(t), n === 1))
        (e.tag === 0 ? Vf(ra.bind(null, e)) : Ho(ra.bind(null, e)),
          Ff(function () {
            (L & 6) === 0 && kn();
          }),
          (t = null));
      else {
        switch (Xi(r)) {
          case 1:
            t = Ul;
            break;
          case 4:
            t = Ki;
            break;
          case 16:
            t = wr;
            break;
          case 536870912:
            t = $i;
            break;
          default:
            t = wr;
        }
        t = ca(t, ta.bind(null, e));
      }
      ((e.callbackPriority = n), (e.callbackNode = t));
    }
  }
  function ta(e, n) {
    if (((pl = -1), (ml = 0), (L & 6) !== 0)) throw Error(p(327));
    var t = e.callbackNode;
    if (Ct() && e.callbackNode !== t) return null;
    var r = Cr(e, e === q ? ne : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || n) n = vl(e, r);
    else {
      n = r;
      var l = L;
      L |= 2;
      var u = ua();
      (q !== e || ne !== n) && ((on = null), (Et = W() + 500), Qn(e, n));
      do
        try {
          ic();
          break;
        } catch (o) {
          la(e, o);
        }
      while (!0);
      (Cu(),
        (sl.current = u),
        (L = l),
        Y !== null ? (n = 0) : ((q = null), (ne = 0), (n = G)));
    }
    if (n !== 0) {
      if (
        (n === 2 && ((l = Vl(e)), l !== 0 && ((r = l), (n = ii(e, l)))),
        n === 1)
      )
        throw ((t = ar), Qn(e, 0), Pn(e, r), ye(e, W()), t);
      if (n === 6) Pn(e, r);
      else {
        if (
          ((l = e.current.alternate),
          (r & 30) === 0 &&
            !lc(l) &&
            ((n = vl(e, r)),
            n === 2 && ((u = Vl(e)), u !== 0 && ((r = u), (n = ii(e, u)))),
            n === 1))
        )
          throw ((t = ar), Qn(e, 0), Pn(e, r), ye(e, W()), t);
        switch (((e.finishedWork = l), (e.finishedLanes = r), n)) {
          case 0:
          case 1:
            throw Error(p(345));
          case 2:
            Wn(e, he, on);
            break;
          case 3:
            if (
              (Pn(e, r),
              (r & 130023424) === r && ((n = ri + 500 - W()), 10 < n))
            ) {
              if (Cr(e, 0) !== 0) break;
              if (((l = e.suspendedLanes), (l & r) !== r)) {
                (ce(), (e.pingedLanes |= e.suspendedLanes & l));
                break;
              }
              e.timeoutHandle = du(Wn.bind(null, e, he, on), n);
              break;
            }
            Wn(e, he, on);
            break;
          case 4:
            if ((Pn(e, r), (r & 4194240) === r)) break;
            for (n = e.eventTimes, l = -1; 0 < r;) {
              var i = 31 - je(r);
              ((u = 1 << i), (i = n[i]), i > l && (l = i), (r &= ~u));
            }
            if (
              ((r = l),
              (r = W() - r),
              (r =
                (120 > r
                  ? 120
                  : 480 > r
                    ? 480
                    : 1080 > r
                      ? 1080
                      : 1920 > r
                        ? 1920
                        : 3e3 > r
                          ? 3e3
                          : 4320 > r
                            ? 4320
                            : 1960 * rc(r / 1960)) - r),
              10 < r)
            ) {
              e.timeoutHandle = du(Wn.bind(null, e, he, on), r);
              break;
            }
            Wn(e, he, on);
            break;
          case 5:
            Wn(e, he, on);
            break;
          default:
            throw Error(p(329));
        }
      }
    }
    return (ye(e, W()), e.callbackNode === t ? ta.bind(null, e) : null);
  }
  function ii(e, n) {
    var t = fr;
    return (
      e.current.memoizedState.isDehydrated && (Qn(e, n).flags |= 256),
      (e = vl(e, n)),
      e !== 2 && ((n = he), (he = t), n !== null && oi(n)),
      e
    );
  }
  function oi(e) {
    he === null ? (he = e) : he.push.apply(he, e);
  }
  function lc(e) {
    for (var n = e; ;) {
      if (n.flags & 16384) {
        var t = n.updateQueue;
        if (t !== null && ((t = t.stores), t !== null))
          for (var r = 0; r < t.length; r++) {
            var l = t[r],
              u = l.getSnapshot;
            l = l.value;
            try {
              if (!Ue(u(), l)) return !1;
            } catch {
              return !1;
            }
          }
      }
      if (((t = n.child), n.subtreeFlags & 16384 && t !== null))
        ((t.return = n), (n = t));
      else {
        if (n === e) break;
        for (; n.sibling === null;) {
          if (n.return === null || n.return === e) return !0;
          n = n.return;
        }
        ((n.sibling.return = n.return), (n = n.sibling));
      }
    }
    return !0;
  }
  function Pn(e, n) {
    for (
      n &= ~ti,
        n &= ~al,
        e.suspendedLanes |= n,
        e.pingedLanes &= ~n,
        e = e.expirationTimes;
      0 < n;
    ) {
      var t = 31 - je(n),
        r = 1 << t;
      ((e[t] = -1), (n &= ~r));
    }
  }
  function ra(e) {
    if ((L & 6) !== 0) throw Error(p(327));
    Ct();
    var n = Cr(e, 0);
    if ((n & 1) === 0) return (ye(e, W()), null);
    var t = vl(e, n);
    if (e.tag !== 0 && t === 2) {
      var r = Vl(e);
      r !== 0 && ((n = r), (t = ii(e, r)));
    }
    if (t === 1) throw ((t = ar), Qn(e, 0), Pn(e, n), ye(e, W()), t);
    if (t === 6) throw Error(p(345));
    return (
      (e.finishedWork = e.current.alternate),
      (e.finishedLanes = n),
      Wn(e, he, on),
      ye(e, W()),
      null
    );
  }
  function si(e, n) {
    var t = L;
    L |= 1;
    try {
      return e(n);
    } finally {
      ((L = t), L === 0 && ((Et = W() + 500), Hr && kn()));
    }
  }
  function Hn(e) {
    _n !== null && _n.tag === 0 && (L & 6) === 0 && Ct();
    var n = L;
    L |= 1;
    var t = Te.transition,
      r = M;
    try {
      if (((Te.transition = null), (M = 1), e)) return e();
    } finally {
      ((M = r), (Te.transition = t), (L = n), (L & 6) === 0 && kn());
    }
  }
  function ai() {
    ((Ce = St.current), j(St));
  }
  function Qn(e, n) {
    ((e.finishedWork = null), (e.finishedLanes = 0));
    var t = e.timeoutHandle;
    if ((t !== -1 && ((e.timeoutHandle = -1), Of(t)), Y !== null))
      for (t = Y.return; t !== null;) {
        var r = t;
        switch ((gu(r), r.tag)) {
          case 1:
            ((r = r.type.childContextTypes), r != null && Br());
            break;
          case 3:
            (gt(), j(pe), j(te), Ru());
            break;
          case 5:
            Tu(r);
            break;
          case 4:
            gt();
            break;
          case 13:
            j(B);
            break;
          case 19:
            j(B);
            break;
          case 10:
            xu(r.type._context);
            break;
          case 22:
          case 23:
            ai();
        }
        t = t.return;
      }
    if (
      ((q = e),
      (Y = e = zn(e.current, null)),
      (ne = Ce = n),
      (G = 0),
      (ar = null),
      (ti = al = An = 0),
      (he = fr = null),
      Un !== null)
    ) {
      for (n = 0; n < Un.length; n++)
        if (((t = Un[n]), (r = t.interleaved), r !== null)) {
          t.interleaved = null;
          var l = r.next,
            u = t.pending;
          if (u !== null) {
            var i = u.next;
            ((u.next = l), (r.next = i));
          }
          t.pending = r;
        }
      Un = null;
    }
    return e;
  }
  function la(e, n) {
    do {
      var t = Y;
      try {
        if ((Cu(), (qr.current = tl), br)) {
          for (var r = A.memoizedState; r !== null;) {
            var l = r.queue;
            (l !== null && (l.pending = null), (r = r.next));
          }
          br = !1;
        }
        if (
          ((Bn = 0),
          (J = X = A = null),
          (rr = !1),
          (lr = 0),
          (ni.current = null),
          t === null || t.return === null)
        ) {
          ((G = 1), (ar = n), (Y = null));
          break;
        }
        e: {
          var u = e,
            i = t.return,
            o = t,
            s = n;
          if (
            ((n = ne),
            (o.flags |= 32768),
            s !== null && typeof s == "object" && typeof s.then == "function")
          ) {
            var d = s,
              v = o,
              h = v.tag;
            if ((v.mode & 1) === 0 && (h === 0 || h === 11 || h === 15)) {
              var m = v.alternate;
              m
                ? ((v.updateQueue = m.updateQueue),
                  (v.memoizedState = m.memoizedState),
                  (v.lanes = m.lanes))
                : ((v.updateQueue = null), (v.memoizedState = null));
            }
            var g = Ts(i);
            if (g !== null) {
              ((g.flags &= -257),
                Ls(g, i, o, u, n),
                g.mode & 1 && zs(u, d, n),
                (n = g),
                (s = d));
              var S = n.updateQueue;
              if (S === null) {
                var C = new Set();
                (C.add(s), (n.updateQueue = C));
              } else S.add(s);
              break e;
            } else {
              if ((n & 1) === 0) {
                (zs(u, d, n), fi());
                break e;
              }
              s = Error(p(426));
            }
          } else if (V && o.mode & 1) {
            var K = Ts(i);
            if (K !== null) {
              ((K.flags & 65536) === 0 && (K.flags |= 256),
                Ls(K, i, o, u, n),
                Su(wt(s, o)));
              break e;
            }
          }
          ((u = s = wt(s, o)),
            G !== 4 && (G = 2),
            fr === null ? (fr = [u]) : fr.push(u),
            (u = i));
          do {
            switch (u.tag) {
              case 3:
                ((u.flags |= 65536), (n &= -n), (u.lanes |= n));
                var f = Ns(u, s, n);
                bo(u, f);
                break e;
              case 1:
                o = s;
                var a = u.type,
                  c = u.stateNode;
                if (
                  (u.flags & 128) === 0 &&
                  (typeof a.getDerivedStateFromError == "function" ||
                    (c !== null &&
                      typeof c.componentDidCatch == "function" &&
                      (xn === null || !xn.has(c))))
                ) {
                  ((u.flags |= 65536), (n &= -n), (u.lanes |= n));
                  var y = Ps(u, o, n);
                  bo(u, y);
                  break e;
                }
            }
            u = u.return;
          } while (u !== null);
        }
        oa(t);
      } catch (x) {
        ((n = x), Y === t && t !== null && (Y = t = t.return));
        continue;
      }
      break;
    } while (!0);
  }
  function ua() {
    var e = sl.current;
    return ((sl.current = tl), e === null ? tl : e);
  }
  function fi() {
    ((G === 0 || G === 3 || G === 2) && (G = 4),
      q === null ||
        ((An & 268435455) === 0 && (al & 268435455) === 0) ||
        Pn(q, ne));
  }
  function vl(e, n) {
    var t = L;
    L |= 2;
    var r = ua();
    (q !== e || ne !== n) && ((on = null), Qn(e, n));
    do
      try {
        uc();
        break;
      } catch (l) {
        la(e, l);
      }
    while (!0);
    if ((Cu(), (L = t), (sl.current = r), Y !== null)) throw Error(p(261));
    return ((q = null), (ne = 0), G);
  }
  function uc() {
    for (; Y !== null;) ia(Y);
  }
  function ic() {
    for (; Y !== null && !La();) ia(Y);
  }
  function ia(e) {
    var n = fa(e.alternate, e, Ce);
    ((e.memoizedProps = e.pendingProps),
      n === null ? oa(e) : (Y = n),
      (ni.current = null));
  }
  function oa(e) {
    var n = e;
    do {
      var t = n.alternate;
      if (((e = n.return), (n.flags & 32768) === 0)) {
        if (((t = qf(t, n, Ce)), t !== null)) {
          Y = t;
          return;
        }
      } else {
        if (((t = bf(t, n)), t !== null)) {
          ((t.flags &= 32767), (Y = t));
          return;
        }
        if (e !== null)
          ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
        else {
          ((G = 6), (Y = null));
          return;
        }
      }
      if (((n = n.sibling), n !== null)) {
        Y = n;
        return;
      }
      Y = n = e;
    } while (n !== null);
    G === 0 && (G = 5);
  }
  function Wn(e, n, t) {
    var r = M,
      l = Te.transition;
    try {
      ((Te.transition = null), (M = 1), oc(e, n, t, r));
    } finally {
      ((Te.transition = l), (M = r));
    }
    return null;
  }
  function oc(e, n, t, r) {
    do Ct();
    while (_n !== null);
    if ((L & 6) !== 0) throw Error(p(327));
    t = e.finishedWork;
    var l = e.finishedLanes;
    if (t === null) return null;
    if (((e.finishedWork = null), (e.finishedLanes = 0), t === e.current))
      throw Error(p(177));
    ((e.callbackNode = null), (e.callbackPriority = 0));
    var u = t.lanes | t.childLanes;
    if (
      (Ba(e, u),
      e === q && ((Y = q = null), (ne = 0)),
      ((t.subtreeFlags & 2064) === 0 && (t.flags & 2064) === 0) ||
        cl ||
        ((cl = !0),
        ca(wr, function () {
          return (Ct(), null);
        })),
      (u = (t.flags & 15990) !== 0),
      (t.subtreeFlags & 15990) !== 0 || u)
    ) {
      ((u = Te.transition), (Te.transition = null));
      var i = M;
      M = 1;
      var o = L;
      ((L |= 4),
        (ni.current = null),
        nc(e, t),
        Js(t, e),
        Pf(fu),
        (Nr = !!au),
        (fu = au = null),
        (e.current = t),
        tc(t),
        Ra(),
        (L = o),
        (M = i),
        (Te.transition = u));
    } else e.current = t;
    if (
      (cl && ((cl = !1), (_n = e), (dl = l)),
      (u = e.pendingLanes),
      u === 0 && (xn = null),
      Oa(t.stateNode),
      ye(e, W()),
      n !== null)
    )
      for (r = e.onRecoverableError, t = 0; t < n.length; t++)
        ((l = n[t]), r(l.value, { componentStack: l.stack, digest: l.digest }));
    if (fl) throw ((fl = !1), (e = li), (li = null), e);
    return (
      (dl & 1) !== 0 && e.tag !== 0 && Ct(),
      (u = e.pendingLanes),
      (u & 1) !== 0 ? (e === ui ? cr++ : ((cr = 0), (ui = e))) : (cr = 0),
      kn(),
      null
    );
  }
  function Ct() {
    if (_n !== null) {
      var e = Xi(dl),
        n = Te.transition,
        t = M;
      try {
        if (((Te.transition = null), (M = 16 > e ? 16 : e), _n === null))
          var r = !1;
        else {
          if (((e = _n), (_n = null), (dl = 0), (L & 6) !== 0))
            throw Error(p(331));
          var l = L;
          for (L |= 4, k = e.current; k !== null;) {
            var u = k,
              i = u.child;
            if ((k.flags & 16) !== 0) {
              var o = u.deletions;
              if (o !== null) {
                for (var s = 0; s < o.length; s++) {
                  var d = o[s];
                  for (k = d; k !== null;) {
                    var v = k;
                    switch (v.tag) {
                      case 0:
                      case 11:
                      case 15:
                        sr(8, v, u);
                    }
                    var h = v.child;
                    if (h !== null) ((h.return = v), (k = h));
                    else
                      for (; k !== null;) {
                        v = k;
                        var m = v.sibling,
                          g = v.return;
                        if (($s(v), v === d)) {
                          k = null;
                          break;
                        }
                        if (m !== null) {
                          ((m.return = g), (k = m));
                          break;
                        }
                        k = g;
                      }
                  }
                }
                var S = u.alternate;
                if (S !== null) {
                  var C = S.child;
                  if (C !== null) {
                    S.child = null;
                    do {
                      var K = C.sibling;
                      ((C.sibling = null), (C = K));
                    } while (C !== null);
                  }
                }
                k = u;
              }
            }
            if ((u.subtreeFlags & 2064) !== 0 && i !== null)
              ((i.return = u), (k = i));
            else
              e: for (; k !== null;) {
                if (((u = k), (u.flags & 2048) !== 0))
                  switch (u.tag) {
                    case 0:
                    case 11:
                    case 15:
                      sr(9, u, u.return);
                  }
                var f = u.sibling;
                if (f !== null) {
                  ((f.return = u.return), (k = f));
                  break e;
                }
                k = u.return;
              }
          }
          var a = e.current;
          for (k = a; k !== null;) {
            i = k;
            var c = i.child;
            if ((i.subtreeFlags & 2064) !== 0 && c !== null)
              ((c.return = i), (k = c));
            else
              e: for (i = a; k !== null;) {
                if (((o = k), (o.flags & 2048) !== 0))
                  try {
                    switch (o.tag) {
                      case 0:
                      case 11:
                      case 15:
                        ol(9, o);
                    }
                  } catch (x) {
                    H(o, o.return, x);
                  }
                if (o === i) {
                  k = null;
                  break e;
                }
                var y = o.sibling;
                if (y !== null) {
                  ((y.return = o.return), (k = y));
                  break e;
                }
                k = o.return;
              }
          }
          if (
            ((L = l), kn(), Ke && typeof Ke.onPostCommitFiberRoot == "function")
          )
            try {
              Ke.onPostCommitFiberRoot(kr, e);
            } catch {}
          r = !0;
        }
        return r;
      } finally {
        ((M = t), (Te.transition = n));
      }
    }
    return !1;
  }
  function sa(e, n, t) {
    ((n = wt(t, n)),
      (n = Ns(e, n, 1)),
      (e = En(e, n, 1)),
      (n = ce()),
      e !== null && (Ft(e, 1, n), ye(e, n)));
  }
  function H(e, n, t) {
    if (e.tag === 3) sa(e, e, t);
    else
      for (; n !== null;) {
        if (n.tag === 3) {
          sa(n, e, t);
          break;
        } else if (n.tag === 1) {
          var r = n.stateNode;
          if (
            typeof n.type.getDerivedStateFromError == "function" ||
            (typeof r.componentDidCatch == "function" &&
              (xn === null || !xn.has(r)))
          ) {
            ((e = wt(t, e)),
              (e = Ps(n, e, 1)),
              (n = En(n, e, 1)),
              (e = ce()),
              n !== null && (Ft(n, 1, e), ye(n, e)));
            break;
          }
        }
        n = n.return;
      }
  }
  function sc(e, n, t) {
    var r = e.pingCache;
    (r !== null && r.delete(n),
      (n = ce()),
      (e.pingedLanes |= e.suspendedLanes & t),
      q === e &&
        (ne & t) === t &&
        (G === 4 || (G === 3 && (ne & 130023424) === ne && 500 > W() - ri)
          ? Qn(e, 0)
          : (ti |= t)),
      ye(e, n));
  }
  function aa(e, n) {
    n === 0 &&
      ((e.mode & 1) === 0
        ? (n = 1)
        : ((n = Er), (Er <<= 1), (Er & 130023424) === 0 && (Er = 4194304)));
    var t = ce();
    ((e = rn(e, n)), e !== null && (Ft(e, n, t), ye(e, t)));
  }
  function ac(e) {
    var n = e.memoizedState,
      t = 0;
    (n !== null && (t = n.retryLane), aa(e, t));
  }
  function fc(e, n) {
    var t = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode,
          l = e.memoizedState;
        l !== null && (t = l.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(p(314));
    }
    (r !== null && r.delete(n), aa(e, t));
  }
  var fa;
  fa = function (e, n, t) {
    if (e !== null)
      if (e.memoizedProps !== n.pendingProps || pe.current) ve = !0;
      else {
        if ((e.lanes & t) === 0 && (n.flags & 128) === 0)
          return ((ve = !1), Jf(e, n, t));
        ve = (e.flags & 131072) !== 0;
      }
    else ((ve = !1), V && (n.flags & 1048576) !== 0 && Qo(n, Wr, n.index));
    switch (((n.lanes = 0), n.tag)) {
      case 2:
        var r = n.type;
        (ul(e, n), (e = n.pendingProps));
        var l = ct(n, te.current);
        (yt(n, t), (l = Ou(null, n, r, e, l, t)));
        var u = Fu();
        return (
          (n.flags |= 1),
          typeof l == "object" &&
          l !== null &&
          typeof l.render == "function" &&
          l.$$typeof === void 0
            ? ((n.tag = 1),
              (n.memoizedState = null),
              (n.updateQueue = null),
              me(r) ? ((u = !0), Ar(n)) : (u = !1),
              (n.memoizedState =
                l.state !== null && l.state !== void 0 ? l.state : null),
              Pu(n),
              (l.updater = rl),
              (n.stateNode = l),
              (l._reactInternals = n),
              Au(n, r, e, t),
              (n = Ku(null, n, r, !0, u, t)))
            : ((n.tag = 0), V && u && yu(n), fe(null, n, l, t), (n = n.child)),
          n
        );
      case 16:
        r = n.elementType;
        e: {
          switch (
            (ul(e, n),
            (e = n.pendingProps),
            (l = r._init),
            (r = l(r._payload)),
            (n.type = r),
            (l = n.tag = dc(r)),
            (e = Be(r, e)),
            l)
          ) {
            case 0:
              n = Wu(null, n, r, e, t);
              break e;
            case 1:
              n = Is(null, n, r, e, t);
              break e;
            case 11:
              n = Rs(null, n, r, e, t);
              break e;
            case 14:
              n = Ms(null, n, r, Be(r.type, e), t);
              break e;
          }
          throw Error(p(306, r, ""));
        }
        return n;
      case 0:
        return (
          (r = n.type),
          (l = n.pendingProps),
          (l = n.elementType === r ? l : Be(r, l)),
          Wu(e, n, r, l, t)
        );
      case 1:
        return (
          (r = n.type),
          (l = n.pendingProps),
          (l = n.elementType === r ? l : Be(r, l)),
          Is(e, n, r, l, t)
        );
      case 3:
        e: {
          if ((js(n), e === null)) throw Error(p(387));
          ((r = n.pendingProps),
            (u = n.memoizedState),
            (l = u.element),
            qo(e, n),
            Zr(n, r, null, t));
          var i = n.memoizedState;
          if (((r = i.element), u.isDehydrated))
            if (
              ((u = {
                element: r,
                isDehydrated: !1,
                cache: i.cache,
                pendingSuspenseBoundaries: i.pendingSuspenseBoundaries,
                transitions: i.transitions,
              }),
              (n.updateQueue.baseState = u),
              (n.memoizedState = u),
              n.flags & 256)
            ) {
              ((l = wt(Error(p(423)), n)), (n = Us(e, n, r, t, l)));
              break e;
            } else if (r !== l) {
              ((l = wt(Error(p(424)), n)), (n = Us(e, n, r, t, l)));
              break e;
            } else
              for (
                Ee = yn(n.stateNode.containerInfo.firstChild),
                  Se = n,
                  V = !0,
                  Ve = null,
                  t = Zo(n, null, r, t),
                  n.child = t;
                t;
              )
                ((t.flags = (t.flags & -3) | 4096), (t = t.sibling));
          else {
            if ((mt(), r === l)) {
              n = un(e, n, t);
              break e;
            }
            fe(e, n, r, t);
          }
          n = n.child;
        }
        return n;
      case 5:
        return (
          ns(n),
          e === null && ku(n),
          (r = n.type),
          (l = n.pendingProps),
          (u = e !== null ? e.memoizedProps : null),
          (i = l.children),
          cu(r, l) ? (i = null) : u !== null && cu(r, u) && (n.flags |= 32),
          Fs(e, n),
          fe(e, n, i, t),
          n.child
        );
      case 6:
        return (e === null && ku(n), null);
      case 13:
        return Vs(e, n, t);
      case 4:
        return (
          zu(n, n.stateNode.containerInfo),
          (r = n.pendingProps),
          e === null ? (n.child = vt(n, null, r, t)) : fe(e, n, r, t),
          n.child
        );
      case 11:
        return (
          (r = n.type),
          (l = n.pendingProps),
          (l = n.elementType === r ? l : Be(r, l)),
          Rs(e, n, r, l, t)
        );
      case 7:
        return (fe(e, n, n.pendingProps, t), n.child);
      case 8:
        return (fe(e, n, n.pendingProps.children, t), n.child);
      case 12:
        return (fe(e, n, n.pendingProps.children, t), n.child);
      case 10:
        e: {
          if (
            ((r = n.type._context),
            (l = n.pendingProps),
            (u = n.memoizedProps),
            (i = l.value),
            O(Yr, r._currentValue),
            (r._currentValue = i),
            u !== null)
          )
            if (Ue(u.value, i)) {
              if (u.children === l.children && !pe.current) {
                n = un(e, n, t);
                break e;
              }
            } else
              for (u = n.child, u !== null && (u.return = n); u !== null;) {
                var o = u.dependencies;
                if (o !== null) {
                  i = u.child;
                  for (var s = o.firstContext; s !== null;) {
                    if (s.context === r) {
                      if (u.tag === 1) {
                        ((s = ln(-1, t & -t)), (s.tag = 2));
                        var d = u.updateQueue;
                        if (d !== null) {
                          d = d.shared;
                          var v = d.pending;
                          (v === null
                            ? (s.next = s)
                            : ((s.next = v.next), (v.next = s)),
                            (d.pending = s));
                        }
                      }
                      ((u.lanes |= t),
                        (s = u.alternate),
                        s !== null && (s.lanes |= t),
                        _u(u.return, t, n),
                        (o.lanes |= t));
                      break;
                    }
                    s = s.next;
                  }
                } else if (u.tag === 10) i = u.type === n.type ? null : u.child;
                else if (u.tag === 18) {
                  if (((i = u.return), i === null)) throw Error(p(341));
                  ((i.lanes |= t),
                    (o = i.alternate),
                    o !== null && (o.lanes |= t),
                    _u(i, t, n),
                    (i = u.sibling));
                } else i = u.child;
                if (i !== null) i.return = u;
                else
                  for (i = u; i !== null;) {
                    if (i === n) {
                      i = null;
                      break;
                    }
                    if (((u = i.sibling), u !== null)) {
                      ((u.return = i.return), (i = u));
                      break;
                    }
                    i = i.return;
                  }
                u = i;
              }
          (fe(e, n, l.children, t), (n = n.child));
        }
        return n;
      case 9:
        return (
          (l = n.type),
          (r = n.pendingProps.children),
          yt(n, t),
          (l = Pe(l)),
          (r = r(l)),
          (n.flags |= 1),
          fe(e, n, r, t),
          n.child
        );
      case 14:
        return (
          (r = n.type),
          (l = Be(r, n.pendingProps)),
          (l = Be(r.type, l)),
          Ms(e, n, r, l, t)
        );
      case 15:
        return Ds(e, n, n.type, n.pendingProps, t);
      case 17:
        return (
          (r = n.type),
          (l = n.pendingProps),
          (l = n.elementType === r ? l : Be(r, l)),
          ul(e, n),
          (n.tag = 1),
          me(r) ? ((e = !0), Ar(n)) : (e = !1),
          yt(n, t),
          xs(n, r, l),
          Au(n, r, l, t),
          Ku(null, n, r, !0, e, t)
        );
      case 19:
        return As(e, n, t);
      case 22:
        return Os(e, n, t);
    }
    throw Error(p(156, n.tag));
  };
  function ca(e, n) {
    return Qi(e, n);
  }
  function cc(e, n, t, r) {
    ((this.tag = e),
      (this.key = t),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.ref = null),
      (this.pendingProps = n),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = r),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function Le(e, n, t, r) {
    return new cc(e, n, t, r);
  }
  function ci(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function dc(e) {
    if (typeof e == "function") return ci(e) ? 1 : 0;
    if (e != null) {
      if (((e = e.$$typeof), e === Mn)) return 11;
      if (e === Nt) return 14;
    }
    return 2;
  }
  function zn(e, n) {
    var t = e.alternate;
    return (
      t === null
        ? ((t = Le(e.tag, n, e.key, e.mode)),
          (t.elementType = e.elementType),
          (t.type = e.type),
          (t.stateNode = e.stateNode),
          (t.alternate = e),
          (e.alternate = t))
        : ((t.pendingProps = n),
          (t.type = e.type),
          (t.flags = 0),
          (t.subtreeFlags = 0),
          (t.deletions = null)),
      (t.flags = e.flags & 14680064),
      (t.childLanes = e.childLanes),
      (t.lanes = e.lanes),
      (t.child = e.child),
      (t.memoizedProps = e.memoizedProps),
      (t.memoizedState = e.memoizedState),
      (t.updateQueue = e.updateQueue),
      (n = e.dependencies),
      (t.dependencies =
        n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }),
      (t.sibling = e.sibling),
      (t.index = e.index),
      (t.ref = e.ref),
      t
    );
  }
  function hl(e, n, t, r, l, u) {
    var i = 2;
    if (((r = e), typeof e == "function")) ci(e) && (i = 1);
    else if (typeof e == "string") i = 5;
    else
      e: switch (e) {
        case Oe:
          return Kn(t.children, l, u, n);
        case Je:
          ((i = 8), (l |= 8));
          break;
        case Gn:
          return (
            (e = Le(12, t, n, l | 2)),
            (e.elementType = Gn),
            (e.lanes = u),
            e
          );
        case qe:
          return (
            (e = Le(13, t, n, l)),
            (e.elementType = qe),
            (e.lanes = u),
            e
          );
        case Zn:
          return (
            (e = Le(19, t, n, l)),
            (e.elementType = Zn),
            (e.lanes = u),
            e
          );
        case Jn:
          return yl(t, l, u, n);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case xt:
                i = 10;
                break e;
              case _t:
                i = 9;
                break e;
              case Mn:
                i = 11;
                break e;
              case Nt:
                i = 14;
                break e;
              case xe:
                ((i = 16), (r = null));
                break e;
            }
          throw Error(p(130, e == null ? e : typeof e, ""));
      }
    return (
      (n = Le(i, t, n, l)),
      (n.elementType = e),
      (n.type = r),
      (n.lanes = u),
      n
    );
  }
  function Kn(e, n, t, r) {
    return ((e = Le(7, e, r, n)), (e.lanes = t), e);
  }
  function yl(e, n, t, r) {
    return (
      (e = Le(22, e, r, n)),
      (e.elementType = Jn),
      (e.lanes = t),
      (e.stateNode = { isHidden: !1 }),
      e
    );
  }
  function di(e, n, t) {
    return ((e = Le(6, e, null, n)), (e.lanes = t), e);
  }
  function pi(e, n, t) {
    return (
      (n = Le(4, e.children !== null ? e.children : [], e.key, n)),
      (n.lanes = t),
      (n.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      n
    );
  }
  function pc(e, n, t, r, l) {
    ((this.tag = n),
      (this.containerInfo = e),
      (this.finishedWork =
        this.pingCache =
        this.current =
        this.pendingChildren =
          null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.pendingContext = this.context = null),
      (this.callbackPriority = 0),
      (this.eventTimes = Bl(0)),
      (this.expirationTimes = Bl(-1)),
      (this.entangledLanes =
        this.finishedLanes =
        this.mutableReadLanes =
        this.expiredLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Bl(0)),
      (this.identifierPrefix = r),
      (this.onRecoverableError = l),
      (this.mutableSourceEagerHydrationData = null));
  }
  function mi(e, n, t, r, l, u, i, o, s) {
    return (
      (e = new pc(e, n, t, o, s)),
      n === 1 ? ((n = 1), u === !0 && (n |= 8)) : (n = 0),
      (u = Le(3, null, null, n)),
      (e.current = u),
      (u.stateNode = e),
      (u.memoizedState = {
        element: r,
        isDehydrated: t,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null,
      }),
      Pu(u),
      e
    );
  }
  function mc(e, n, t) {
    var r =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: De,
      key: r == null ? null : "" + r,
      children: e,
      containerInfo: n,
      implementation: t,
    };
  }
  function da(e) {
    if (!e) return wn;
    e = e._reactInternals;
    e: {
      if (Dn(e) !== e || e.tag !== 1) throw Error(p(170));
      var n = e;
      do {
        switch (n.tag) {
          case 3:
            n = n.stateNode.context;
            break e;
          case 1:
            if (me(n.type)) {
              n = n.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        n = n.return;
      } while (n !== null);
      throw Error(p(171));
    }
    if (e.tag === 1) {
      var t = e.type;
      if (me(t)) return Bo(e, t, n);
    }
    return n;
  }
  function pa(e, n, t, r, l, u, i, o, s) {
    return (
      (e = mi(t, r, !0, e, l, u, i, o, s)),
      (e.context = da(null)),
      (t = e.current),
      (r = ce()),
      (l = Nn(t)),
      (u = ln(r, l)),
      (u.callback = n ?? null),
      En(t, u, l),
      (e.current.lanes = l),
      Ft(e, l, r),
      ye(e, r),
      e
    );
  }
  function gl(e, n, t, r) {
    var l = n.current,
      u = ce(),
      i = Nn(l);
    return (
      (t = da(t)),
      n.context === null ? (n.context = t) : (n.pendingContext = t),
      (n = ln(u, i)),
      (n.payload = { element: e }),
      (r = r === void 0 ? null : r),
      r !== null && (n.callback = r),
      (e = En(l, n, i)),
      e !== null && (Qe(e, l, i, u), Gr(e, l, i)),
      i
    );
  }
  function wl(e) {
    if (((e = e.current), !e.child)) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function ma(e, n) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var t = e.retryLane;
      e.retryLane = t !== 0 && t < n ? t : n;
    }
  }
  function vi(e, n) {
    (ma(e, n), (e = e.alternate) && ma(e, n));
  }
  function vc() {
    return null;
  }
  var va =
    typeof reportError == "function"
      ? reportError
      : function (e) {
          console.error(e);
        };
  function hi(e) {
    this._internalRoot = e;
  }
  ((kl.prototype.render = hi.prototype.render =
    function (e) {
      var n = this._internalRoot;
      if (n === null) throw Error(p(409));
      gl(e, n, null, null);
    }),
    (kl.prototype.unmount = hi.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var n = e.containerInfo;
          (Hn(function () {
            gl(null, e, null, null);
          }),
            (n[be] = null));
        }
      }));
  function kl(e) {
    this._internalRoot = e;
  }
  kl.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var n = Ji();
      e = { blockedOn: null, target: e, priority: n };
      for (var t = 0; t < mn.length && n !== 0 && n < mn[t].priority; t++);
      (mn.splice(t, 0, e), t === 0 && eo(e));
    }
  };
  function yi(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function Sl(e) {
    return !(
      !e ||
      (e.nodeType !== 1 &&
        e.nodeType !== 9 &&
        e.nodeType !== 11 &&
        (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
    );
  }
  function ha() {}
  function hc(e, n, t, r, l) {
    if (l) {
      if (typeof r == "function") {
        var u = r;
        r = function () {
          var d = wl(i);
          u.call(d);
        };
      }
      var i = pa(n, r, e, 0, null, !1, !1, "", ha);
      return (
        (e._reactRootContainer = i),
        (e[be] = i.current),
        Gt(e.nodeType === 8 ? e.parentNode : e),
        Hn(),
        i
      );
    }
    for (; (l = e.lastChild);) e.removeChild(l);
    if (typeof r == "function") {
      var o = r;
      r = function () {
        var d = wl(s);
        o.call(d);
      };
    }
    var s = mi(e, 0, !1, null, null, !1, !1, "", ha);
    return (
      (e._reactRootContainer = s),
      (e[be] = s.current),
      Gt(e.nodeType === 8 ? e.parentNode : e),
      Hn(function () {
        gl(n, s, t, r);
      }),
      s
    );
  }
  function El(e, n, t, r, l) {
    var u = t._reactRootContainer;
    if (u) {
      var i = u;
      if (typeof l == "function") {
        var o = l;
        l = function () {
          var s = wl(i);
          o.call(s);
        };
      }
      gl(n, i, e, l);
    } else i = hc(t, n, e, l, r);
    return wl(i);
  }
  ((Gi = function (e) {
    switch (e.tag) {
      case 3:
        var n = e.stateNode;
        if (n.current.memoizedState.isDehydrated) {
          var t = Ot(n.pendingLanes);
          t !== 0 &&
            (Al(n, t | 1),
            ye(n, W()),
            (L & 6) === 0 && ((Et = W() + 500), kn()));
        }
        break;
      case 13:
        (Hn(function () {
          var r = rn(e, 1);
          if (r !== null) {
            var l = ce();
            Qe(r, e, 1, l);
          }
        }),
          vi(e, 1));
    }
  }),
    (Hl = function (e) {
      if (e.tag === 13) {
        var n = rn(e, 134217728);
        if (n !== null) {
          var t = ce();
          Qe(n, e, 134217728, t);
        }
        vi(e, 134217728);
      }
    }),
    (Zi = function (e) {
      if (e.tag === 13) {
        var n = Nn(e),
          t = rn(e, n);
        if (t !== null) {
          var r = ce();
          Qe(t, e, n, r);
        }
        vi(e, n);
      }
    }),
    (Ji = function () {
      return M;
    }),
    (qi = function (e, n) {
      var t = M;
      try {
        return ((M = e), n());
      } finally {
        M = t;
      }
    }),
    (Ol = function (e, n, t) {
      switch (n) {
        case "input":
          if ((Nl(e, t), (n = t.name), t.type === "radio" && n != null)) {
            for (t = e; t.parentNode;) t = t.parentNode;
            for (
              t = t.querySelectorAll(
                "input[name=" + JSON.stringify("" + n) + '][type="radio"]',
              ),
                n = 0;
              n < t.length;
              n++
            ) {
              var r = t[n];
              if (r !== e && r.form === e.form) {
                var l = Vr(r);
                if (!l) throw Error(p(90));
                (Ei(r), Nl(r, l));
              }
            }
          }
          break;
        case "textarea":
          Pi(e, t);
          break;
        case "select":
          ((n = t.value), n != null && bn(e, !!t.multiple, n, !1));
      }
    }),
    (Ii = si),
    (ji = Hn));
  var yc = { usingClientEntryPoint: !1, Events: [qt, at, Vr, Oi, Fi, si] },
    dr = {
      findFiberByHostInstance: On,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    },
    gc = {
      bundleType: dr.bundleType,
      version: dr.version,
      rendererPackageName: dr.rendererPackageName,
      rendererConfig: dr.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: we.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (e) {
        return ((e = Ai(e)), e === null ? null : e.stateNode);
      },
      findFiberByHostInstance: dr.findFiberByHostInstance || vc,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Cl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Cl.isDisabled && Cl.supportsFiber)
      try {
        ((kr = Cl.inject(gc)), (Ke = Cl));
      } catch {}
  }
  return (
    (ge.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = yc),
    (ge.createPortal = function (e, n) {
      var t =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!yi(n)) throw Error(p(200));
      return mc(e, n, null, t);
    }),
    (ge.createRoot = function (e, n) {
      if (!yi(e)) throw Error(p(299));
      var t = !1,
        r = "",
        l = va;
      return (
        n != null &&
          (n.unstable_strictMode === !0 && (t = !0),
          n.identifierPrefix !== void 0 && (r = n.identifierPrefix),
          n.onRecoverableError !== void 0 && (l = n.onRecoverableError)),
        (n = mi(e, 1, !1, null, null, t, !1, r, l)),
        (e[be] = n.current),
        Gt(e.nodeType === 8 ? e.parentNode : e),
        new hi(n)
      );
    }),
    (ge.findDOMNode = function (e) {
      if (e == null) return null;
      if (e.nodeType === 1) return e;
      var n = e._reactInternals;
      if (n === void 0)
        throw typeof e.render == "function"
          ? Error(p(188))
          : ((e = Object.keys(e).join(",")), Error(p(268, e)));
      return ((e = Ai(n)), (e = e === null ? null : e.stateNode), e);
    }),
    (ge.flushSync = function (e) {
      return Hn(e);
    }),
    (ge.hydrate = function (e, n, t) {
      if (!Sl(n)) throw Error(p(200));
      return El(null, e, n, !0, t);
    }),
    (ge.hydrateRoot = function (e, n, t) {
      if (!yi(e)) throw Error(p(405));
      var r = (t != null && t.hydratedSources) || null,
        l = !1,
        u = "",
        i = va;
      if (
        (t != null &&
          (t.unstable_strictMode === !0 && (l = !0),
          t.identifierPrefix !== void 0 && (u = t.identifierPrefix),
          t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
        (n = pa(n, null, e, 1, t ?? null, l, !1, u, i)),
        (e[be] = n.current),
        Gt(e),
        r)
      )
        for (e = 0; e < r.length; e++)
          ((t = r[e]),
            (l = t._getVersion),
            (l = l(t._source)),
            n.mutableSourceEagerHydrationData == null
              ? (n.mutableSourceEagerHydrationData = [t, l])
              : n.mutableSourceEagerHydrationData.push(t, l));
      return new kl(n);
    }),
    (ge.render = function (e, n, t) {
      if (!Sl(n)) throw Error(p(200));
      return El(null, e, n, !1, t);
    }),
    (ge.unmountComponentAtNode = function (e) {
      if (!Sl(e)) throw Error(p(40));
      return e._reactRootContainer
        ? (Hn(function () {
            El(null, null, e, !1, function () {
              ((e._reactRootContainer = null), (e[be] = null));
            });
          }),
          !0)
        : !1;
    }),
    (ge.unstable_batchedUpdates = si),
    (ge.unstable_renderSubtreeIntoContainer = function (e, n, t, r) {
      if (!Sl(t)) throw Error(p(200));
      if (e == null || e._reactInternals === void 0) throw Error(p(38));
      return El(e, n, t, !1, r);
    }),
    (ge.version = "18.3.1-next-f1338f8080-20240426"),
    ge
  );
}
var ka;
function Nc() {
  if (ka) return gi.exports;
  ka = 1;
  function T() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(T);
      } catch (D) {
        console.error(D);
      }
  }
  return (T(), (gi.exports = _c()), gi.exports);
}
var Sa;
function Pc() {
  if (Sa) return xl;
  Sa = 1;
  var T = Nc();
  return ((xl.createRoot = T.createRoot), (xl.hydrateRoot = T.hydrateRoot), xl);
}
var Rc = Pc();
const zc = "title";
function Mc({
  children: T,
  variant: D = "default",
  as: p = "h1",
  spaced: Re = !1,
  className: ie = "",
}) {
  const oe = [
    zc,
    D !== "default" ? `title--${D}` : "",
    Re ? "title--spaced" : "",
    ie,
  ]
    .filter(Boolean)
    .join(" ");
  return Ln.jsx(p, { className: oe, children: T });
}
function Tc({ onConfirm: T, onCancel: D }) {
  return Ln.jsxs("span", {
    className: "confirm-row",
    children: [
      Ln.jsx("span", {
        className: "confirm-row__confirm",
        onClick: T,
        children: "✓",
      }),
      Ln.jsx("span", {
        className: "confirm-row__cancel",
        onClick: D,
        children: "✕",
      }),
    ],
  });
}
function Dc({ question: T, subtext: D, variant: p, onConfirm: Re }) {
  const [ie, oe] = Sc.useState(!1);
  return Ln.jsxs(Ec, {
    variant: p,
    onClick: () => oe((se) => !se),
    children: [
      Ln.jsx("span", { className: "confirm-button__label", children: T }),
      ie &&
        D &&
        Ln.jsx("span", { className: "confirm-button__subtext", children: D }),
      ie &&
        Ln.jsx(Tc, {
          onConfirm: (se) => {
            (se.stopPropagation(), Re(), oe(!1));
          },
          onCancel: (se) => {
            (se.stopPropagation(), oe(!1));
          },
        }),
    ],
  });
}
export { Dc as C, Mc as T, Tc as a, Rc as c };
