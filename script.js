(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/react/cjs/react.production.min.js
  var require_react_production_min = __commonJS({
    "node_modules/react/cjs/react.production.min.js"(exports) {
      "use strict";
      var l = /* @__PURE__ */ Symbol.for("react.element");
      var n = /* @__PURE__ */ Symbol.for("react.portal");
      var p = /* @__PURE__ */ Symbol.for("react.fragment");
      var q = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var r = /* @__PURE__ */ Symbol.for("react.profiler");
      var t = /* @__PURE__ */ Symbol.for("react.provider");
      var u = /* @__PURE__ */ Symbol.for("react.context");
      var v = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var w = /* @__PURE__ */ Symbol.for("react.suspense");
      var x = /* @__PURE__ */ Symbol.for("react.memo");
      var y = /* @__PURE__ */ Symbol.for("react.lazy");
      var z = Symbol.iterator;
      function A(a) {
        if (null === a || "object" !== typeof a) return null;
        a = z && a[z] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var B = { isMounted: function() {
        return false;
      }, enqueueForceUpdate: function() {
      }, enqueueReplaceState: function() {
      }, enqueueSetState: function() {
      } };
      var C = Object.assign;
      var D = {};
      function E(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D;
        this.updater = e || B;
      }
      E.prototype.isReactComponent = {};
      E.prototype.setState = function(a, b) {
        if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, a, b, "setState");
      };
      E.prototype.forceUpdate = function(a) {
        this.updater.enqueueForceUpdate(this, a, "forceUpdate");
      };
      function F() {
      }
      F.prototype = E.prototype;
      function G(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D;
        this.updater = e || B;
      }
      var H2 = G.prototype = new F();
      H2.constructor = G;
      C(H2, E.prototype);
      H2.isPureReactComponent = true;
      var I = Array.isArray;
      var J = Object.prototype.hasOwnProperty;
      var K2 = { current: null };
      var L = { key: true, ref: true, __self: true, __source: true };
      function M(a, b, e) {
        var d, c = {}, k = null, h = null;
        if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k = "" + b.key), b) J.call(b, d) && !L.hasOwnProperty(d) && (c[d] = b[d]);
        var g = arguments.length - 2;
        if (1 === g) c.children = e;
        else if (1 < g) {
          for (var f = Array(g), m = 0; m < g; m++) f[m] = arguments[m + 2];
          c.children = f;
        }
        if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
        return { $$typeof: l, type: a, key: k, ref: h, props: c, _owner: K2.current };
      }
      function N(a, b) {
        return { $$typeof: l, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
      }
      function O(a) {
        return "object" === typeof a && null !== a && a.$$typeof === l;
      }
      function escape(a) {
        var b = { "=": "=0", ":": "=2" };
        return "$" + a.replace(/[=:]/g, function(a2) {
          return b[a2];
        });
      }
      var P = /\/+/g;
      function Q(a, b) {
        return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
      }
      function R(a, b, e, d, c) {
        var k = typeof a;
        if ("undefined" === k || "boolean" === k) a = null;
        var h = false;
        if (null === a) h = true;
        else switch (k) {
          case "string":
          case "number":
            h = true;
            break;
          case "object":
            switch (a.$$typeof) {
              case l:
              case n:
                h = true;
            }
        }
        if (h) return h = a, c = c(h), a = "" === d ? "." + Q(h, 0) : d, I(c) ? (e = "", null != a && (e = a.replace(P, "$&/") + "/"), R(c, b, e, "", function(a2) {
          return a2;
        })) : null != c && (O(c) && (c = N(c, e + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P, "$&/") + "/") + a)), b.push(c)), 1;
        h = 0;
        d = "" === d ? "." : d + ":";
        if (I(a)) for (var g = 0; g < a.length; g++) {
          k = a[g];
          var f = d + Q(k, g);
          h += R(k, b, e, f, c);
        }
        else if (f = A(a), "function" === typeof f) for (a = f.call(a), g = 0; !(k = a.next()).done; ) k = k.value, f = d + Q(k, g++), h += R(k, b, e, f, c);
        else if ("object" === k) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
        return h;
      }
      function S(a, b, e) {
        if (null == a) return a;
        var d = [], c = 0;
        R(a, d, "", "", function(a2) {
          return b.call(e, a2, c++);
        });
        return d;
      }
      function T(a) {
        if (-1 === a._status) {
          var b = a._result;
          b = b();
          b.then(function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
          }, function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
          });
          -1 === a._status && (a._status = 0, a._result = b);
        }
        if (1 === a._status) return a._result.default;
        throw a._result;
      }
      var U = { current: null };
      var V = { transition: null };
      var W2 = { ReactCurrentDispatcher: U, ReactCurrentBatchConfig: V, ReactCurrentOwner: K2 };
      function X() {
        throw Error("act(...) is not supported in production builds of React.");
      }
      exports.Children = { map: S, forEach: function(a, b, e) {
        S(a, function() {
          b.apply(this, arguments);
        }, e);
      }, count: function(a) {
        var b = 0;
        S(a, function() {
          b++;
        });
        return b;
      }, toArray: function(a) {
        return S(a, function(a2) {
          return a2;
        }) || [];
      }, only: function(a) {
        if (!O(a)) throw Error("React.Children.only expected to receive a single React element child.");
        return a;
      } };
      exports.Component = E;
      exports.Fragment = p;
      exports.Profiler = r;
      exports.PureComponent = G;
      exports.StrictMode = q;
      exports.Suspense = w;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W2;
      exports.act = X;
      exports.cloneElement = function(a, b, e) {
        if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
        var d = C({}, a.props), c = a.key, k = a.ref, h = a._owner;
        if (null != b) {
          void 0 !== b.ref && (k = b.ref, h = K2.current);
          void 0 !== b.key && (c = "" + b.key);
          if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
          for (f in b) J.call(b, f) && !L.hasOwnProperty(f) && (d[f] = void 0 === b[f] && void 0 !== g ? g[f] : b[f]);
        }
        var f = arguments.length - 2;
        if (1 === f) d.children = e;
        else if (1 < f) {
          g = Array(f);
          for (var m = 0; m < f; m++) g[m] = arguments[m + 2];
          d.children = g;
        }
        return { $$typeof: l, type: a.type, key: c, ref: k, props: d, _owner: h };
      };
      exports.createContext = function(a) {
        a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
        a.Provider = { $$typeof: t, _context: a };
        return a.Consumer = a;
      };
      exports.createElement = M;
      exports.createFactory = function(a) {
        var b = M.bind(null, a);
        b.type = a;
        return b;
      };
      exports.createRef = function() {
        return { current: null };
      };
      exports.forwardRef = function(a) {
        return { $$typeof: v, render: a };
      };
      exports.isValidElement = O;
      exports.lazy = function(a) {
        return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T };
      };
      exports.memo = function(a, b) {
        return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
      };
      exports.startTransition = function(a) {
        var b = V.transition;
        V.transition = {};
        try {
          a();
        } finally {
          V.transition = b;
        }
      };
      exports.unstable_act = X;
      exports.useCallback = function(a, b) {
        return U.current.useCallback(a, b);
      };
      exports.useContext = function(a) {
        return U.current.useContext(a);
      };
      exports.useDebugValue = function() {
      };
      exports.useDeferredValue = function(a) {
        return U.current.useDeferredValue(a);
      };
      exports.useEffect = function(a, b) {
        return U.current.useEffect(a, b);
      };
      exports.useId = function() {
        return U.current.useId();
      };
      exports.useImperativeHandle = function(a, b, e) {
        return U.current.useImperativeHandle(a, b, e);
      };
      exports.useInsertionEffect = function(a, b) {
        return U.current.useInsertionEffect(a, b);
      };
      exports.useLayoutEffect = function(a, b) {
        return U.current.useLayoutEffect(a, b);
      };
      exports.useMemo = function(a, b) {
        return U.current.useMemo(a, b);
      };
      exports.useReducer = function(a, b, e) {
        return U.current.useReducer(a, b, e);
      };
      exports.useRef = function(a) {
        return U.current.useRef(a);
      };
      exports.useState = function(a) {
        return U.current.useState(a);
      };
      exports.useSyncExternalStore = function(a, b, e) {
        return U.current.useSyncExternalStore(a, b, e);
      };
      exports.useTransition = function() {
        return U.current.useTransition();
      };
      exports.version = "18.3.1";
    }
  });

  // node_modules/react/index.js
  var require_react = __commonJS({
    "node_modules/react/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/scheduler/cjs/scheduler.production.min.js
  var require_scheduler_production_min = __commonJS({
    "node_modules/scheduler/cjs/scheduler.production.min.js"(exports) {
      "use strict";
      function f(a, b) {
        var c = a.length;
        a.push(b);
        a: for (; 0 < c; ) {
          var d = c - 1 >>> 1, e = a[d];
          if (0 < g(e, b)) a[d] = b, a[c] = e, c = d;
          else break a;
        }
      }
      function h(a) {
        return 0 === a.length ? null : a[0];
      }
      function k(a) {
        if (0 === a.length) return null;
        var b = a[0], c = a.pop();
        if (c !== b) {
          a[0] = c;
          a: for (var d = 0, e = a.length, w = e >>> 1; d < w; ) {
            var m = 2 * (d + 1) - 1, C = a[m], n = m + 1, x = a[n];
            if (0 > g(C, c)) n < e && 0 > g(x, C) ? (a[d] = x, a[n] = c, d = n) : (a[d] = C, a[m] = c, d = m);
            else if (n < e && 0 > g(x, c)) a[d] = x, a[n] = c, d = n;
            else break a;
          }
        }
        return b;
      }
      function g(a, b) {
        var c = a.sortIndex - b.sortIndex;
        return 0 !== c ? c : a.id - b.id;
      }
      if ("object" === typeof performance && "function" === typeof performance.now) {
        l = performance;
        exports.unstable_now = function() {
          return l.now();
        };
      } else {
        p = Date, q = p.now();
        exports.unstable_now = function() {
          return p.now() - q;
        };
      }
      var l;
      var p;
      var q;
      var r = [];
      var t = [];
      var u = 1;
      var v = null;
      var y = 3;
      var z = false;
      var A = false;
      var B = false;
      var D = "function" === typeof setTimeout ? setTimeout : null;
      var E = "function" === typeof clearTimeout ? clearTimeout : null;
      var F = "undefined" !== typeof setImmediate ? setImmediate : null;
      "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
      function G(a) {
        for (var b = h(t); null !== b; ) {
          if (null === b.callback) k(t);
          else if (b.startTime <= a) k(t), b.sortIndex = b.expirationTime, f(r, b);
          else break;
          b = h(t);
        }
      }
      function H2(a) {
        B = false;
        G(a);
        if (!A) if (null !== h(r)) A = true, I(J);
        else {
          var b = h(t);
          null !== b && K2(H2, b.startTime - a);
        }
      }
      function J(a, b) {
        A = false;
        B && (B = false, E(L), L = -1);
        z = true;
        var c = y;
        try {
          G(b);
          for (v = h(r); null !== v && (!(v.expirationTime > b) || a && !M()); ) {
            var d = v.callback;
            if ("function" === typeof d) {
              v.callback = null;
              y = v.priorityLevel;
              var e = d(v.expirationTime <= b);
              b = exports.unstable_now();
              "function" === typeof e ? v.callback = e : v === h(r) && k(r);
              G(b);
            } else k(r);
            v = h(r);
          }
          if (null !== v) var w = true;
          else {
            var m = h(t);
            null !== m && K2(H2, m.startTime - b);
            w = false;
          }
          return w;
        } finally {
          v = null, y = c, z = false;
        }
      }
      var N = false;
      var O = null;
      var L = -1;
      var P = 5;
      var Q = -1;
      function M() {
        return exports.unstable_now() - Q < P ? false : true;
      }
      function R() {
        if (null !== O) {
          var a = exports.unstable_now();
          Q = a;
          var b = true;
          try {
            b = O(true, a);
          } finally {
            b ? S() : (N = false, O = null);
          }
        } else N = false;
      }
      var S;
      if ("function" === typeof F) S = function() {
        F(R);
      };
      else if ("undefined" !== typeof MessageChannel) {
        T = new MessageChannel(), U = T.port2;
        T.port1.onmessage = R;
        S = function() {
          U.postMessage(null);
        };
      } else S = function() {
        D(R, 0);
      };
      var T;
      var U;
      function I(a) {
        O = a;
        N || (N = true, S());
      }
      function K2(a, b) {
        L = D(function() {
          a(exports.unstable_now());
        }, b);
      }
      exports.unstable_IdlePriority = 5;
      exports.unstable_ImmediatePriority = 1;
      exports.unstable_LowPriority = 4;
      exports.unstable_NormalPriority = 3;
      exports.unstable_Profiling = null;
      exports.unstable_UserBlockingPriority = 2;
      exports.unstable_cancelCallback = function(a) {
        a.callback = null;
      };
      exports.unstable_continueExecution = function() {
        A || z || (A = true, I(J));
      };
      exports.unstable_forceFrameRate = function(a) {
        0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P = 0 < a ? Math.floor(1e3 / a) : 5;
      };
      exports.unstable_getCurrentPriorityLevel = function() {
        return y;
      };
      exports.unstable_getFirstCallbackNode = function() {
        return h(r);
      };
      exports.unstable_next = function(a) {
        switch (y) {
          case 1:
          case 2:
          case 3:
            var b = 3;
            break;
          default:
            b = y;
        }
        var c = y;
        y = b;
        try {
          return a();
        } finally {
          y = c;
        }
      };
      exports.unstable_pauseExecution = function() {
      };
      exports.unstable_requestPaint = function() {
      };
      exports.unstable_runWithPriority = function(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            a = 3;
        }
        var c = y;
        y = a;
        try {
          return b();
        } finally {
          y = c;
        }
      };
      exports.unstable_scheduleCallback = function(a, b, c) {
        var d = exports.unstable_now();
        "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
        switch (a) {
          case 1:
            var e = -1;
            break;
          case 2:
            e = 250;
            break;
          case 5:
            e = 1073741823;
            break;
          case 4:
            e = 1e4;
            break;
          default:
            e = 5e3;
        }
        e = c + e;
        a = { id: u++, callback: b, priorityLevel: a, startTime: c, expirationTime: e, sortIndex: -1 };
        c > d ? (a.sortIndex = c, f(t, a), null === h(r) && a === h(t) && (B ? (E(L), L = -1) : B = true, K2(H2, c - d))) : (a.sortIndex = e, f(r, a), A || z || (A = true, I(J)));
        return a;
      };
      exports.unstable_shouldYield = M;
      exports.unstable_wrapCallback = function(a) {
        var b = y;
        return function() {
          var c = y;
          y = b;
          try {
            return a.apply(this, arguments);
          } finally {
            y = c;
          }
        };
      };
    }
  });

  // node_modules/scheduler/index.js
  var require_scheduler = __commonJS({
    "node_modules/scheduler/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_scheduler_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/react-dom/cjs/react-dom.production.min.js
  var require_react_dom_production_min = __commonJS({
    "node_modules/react-dom/cjs/react-dom.production.min.js"(exports) {
      "use strict";
      var aa = require_react();
      var ca = require_scheduler();
      function p(a) {
        for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
        return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      var da = /* @__PURE__ */ new Set();
      var ea = {};
      function fa(a, b) {
        ha(a, b);
        ha(a + "Capture", b);
      }
      function ha(a, b) {
        ea[a] = b;
        for (a = 0; a < b.length; a++) da.add(b[a]);
      }
      var ia = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement);
      var ja = Object.prototype.hasOwnProperty;
      var ka = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
      var la = {};
      var ma = {};
      function oa(a) {
        if (ja.call(ma, a)) return true;
        if (ja.call(la, a)) return false;
        if (ka.test(a)) return ma[a] = true;
        la[a] = true;
        return false;
      }
      function pa(a, b, c, d) {
        if (null !== c && 0 === c.type) return false;
        switch (typeof b) {
          case "function":
          case "symbol":
            return true;
          case "boolean":
            if (d) return false;
            if (null !== c) return !c.acceptsBooleans;
            a = a.toLowerCase().slice(0, 5);
            return "data-" !== a && "aria-" !== a;
          default:
            return false;
        }
      }
      function qa(a, b, c, d) {
        if (null === b || "undefined" === typeof b || pa(a, b, c, d)) return true;
        if (d) return false;
        if (null !== c) switch (c.type) {
          case 3:
            return !b;
          case 4:
            return false === b;
          case 5:
            return isNaN(b);
          case 6:
            return isNaN(b) || 1 > b;
        }
        return false;
      }
      function v(a, b, c, d, e, f, g) {
        this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
        this.attributeName = d;
        this.attributeNamespace = e;
        this.mustUseProperty = c;
        this.propertyName = a;
        this.type = b;
        this.sanitizeURL = f;
        this.removeEmptyString = g;
      }
      var z = {};
      "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
        z[a] = new v(a, 0, false, a, null, false, false);
      });
      [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
        var b = a[0];
        z[b] = new v(b, 1, false, a[1], null, false, false);
      });
      ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
        z[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
      });
      ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
        z[a] = new v(a, 2, false, a, null, false, false);
      });
      "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
        z[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
      });
      ["checked", "multiple", "muted", "selected"].forEach(function(a) {
        z[a] = new v(a, 3, true, a, null, false, false);
      });
      ["capture", "download"].forEach(function(a) {
        z[a] = new v(a, 4, false, a, null, false, false);
      });
      ["cols", "rows", "size", "span"].forEach(function(a) {
        z[a] = new v(a, 6, false, a, null, false, false);
      });
      ["rowSpan", "start"].forEach(function(a) {
        z[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
      });
      var ra = /[\-:]([a-z])/g;
      function sa(a) {
        return a[1].toUpperCase();
      }
      "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
        var b = a.replace(
          ra,
          sa
        );
        z[b] = new v(b, 1, false, a, null, false, false);
      });
      "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
        var b = a.replace(ra, sa);
        z[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
      });
      ["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
        var b = a.replace(ra, sa);
        z[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
      });
      ["tabIndex", "crossOrigin"].forEach(function(a) {
        z[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
      });
      z.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
      ["src", "href", "action", "formAction"].forEach(function(a) {
        z[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
      });
      function ta(a, b, c, d) {
        var e = z.hasOwnProperty(b) ? z[b] : null;
        if (null !== e ? 0 !== e.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa(b, c, e, d) && (c = null), d || null === e ? oa(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e.mustUseProperty ? a[e.propertyName] = null === c ? 3 === e.type ? false : "" : c : (b = e.attributeName, d = e.attributeNamespace, null === c ? a.removeAttribute(b) : (e = e.type, c = 3 === e || 4 === e && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
      }
      var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      var va = /* @__PURE__ */ Symbol.for("react.element");
      var wa = /* @__PURE__ */ Symbol.for("react.portal");
      var ya = /* @__PURE__ */ Symbol.for("react.fragment");
      var za = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var Aa = /* @__PURE__ */ Symbol.for("react.profiler");
      var Ba = /* @__PURE__ */ Symbol.for("react.provider");
      var Ca = /* @__PURE__ */ Symbol.for("react.context");
      var Da = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var Ea = /* @__PURE__ */ Symbol.for("react.suspense");
      var Fa = /* @__PURE__ */ Symbol.for("react.suspense_list");
      var Ga = /* @__PURE__ */ Symbol.for("react.memo");
      var Ha = /* @__PURE__ */ Symbol.for("react.lazy");
      var Ia = /* @__PURE__ */ Symbol.for("react.offscreen");
      var Ja = Symbol.iterator;
      function Ka(a) {
        if (null === a || "object" !== typeof a) return null;
        a = Ja && a[Ja] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var A = Object.assign;
      var La;
      function Ma(a) {
        if (void 0 === La) try {
          throw Error();
        } catch (c) {
          var b = c.stack.trim().match(/\n( *(at )?)/);
          La = b && b[1] || "";
        }
        return "\n" + La + a;
      }
      var Na = false;
      function Oa(a, b) {
        if (!a || Na) return "";
        Na = true;
        var c = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          if (b) if (b = function() {
            throw Error();
          }, Object.defineProperty(b.prototype, "props", { set: function() {
            throw Error();
          } }), "object" === typeof Reflect && Reflect.construct) {
            try {
              Reflect.construct(b, []);
            } catch (l) {
              var d = l;
            }
            Reflect.construct(a, [], b);
          } else {
            try {
              b.call();
            } catch (l) {
              d = l;
            }
            a.call(b.prototype);
          }
          else {
            try {
              throw Error();
            } catch (l) {
              d = l;
            }
            a();
          }
        } catch (l) {
          if (l && d && "string" === typeof l.stack) {
            for (var e = l.stack.split("\n"), f = d.stack.split("\n"), g = e.length - 1, h = f.length - 1; 1 <= g && 0 <= h && e[g] !== f[h]; ) h--;
            for (; 1 <= g && 0 <= h; g--, h--) if (e[g] !== f[h]) {
              if (1 !== g || 1 !== h) {
                do
                  if (g--, h--, 0 > h || e[g] !== f[h]) {
                    var k = "\n" + e[g].replace(" at new ", " at ");
                    a.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", a.displayName));
                    return k;
                  }
                while (1 <= g && 0 <= h);
              }
              break;
            }
          }
        } finally {
          Na = false, Error.prepareStackTrace = c;
        }
        return (a = a ? a.displayName || a.name : "") ? Ma(a) : "";
      }
      function Pa(a) {
        switch (a.tag) {
          case 5:
            return Ma(a.type);
          case 16:
            return Ma("Lazy");
          case 13:
            return Ma("Suspense");
          case 19:
            return Ma("SuspenseList");
          case 0:
          case 2:
          case 15:
            return a = Oa(a.type, false), a;
          case 11:
            return a = Oa(a.type.render, false), a;
          case 1:
            return a = Oa(a.type, true), a;
          default:
            return "";
        }
      }
      function Qa(a) {
        if (null == a) return null;
        if ("function" === typeof a) return a.displayName || a.name || null;
        if ("string" === typeof a) return a;
        switch (a) {
          case ya:
            return "Fragment";
          case wa:
            return "Portal";
          case Aa:
            return "Profiler";
          case za:
            return "StrictMode";
          case Ea:
            return "Suspense";
          case Fa:
            return "SuspenseList";
        }
        if ("object" === typeof a) switch (a.$$typeof) {
          case Ca:
            return (a.displayName || "Context") + ".Consumer";
          case Ba:
            return (a._context.displayName || "Context") + ".Provider";
          case Da:
            var b = a.render;
            a = a.displayName;
            a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
            return a;
          case Ga:
            return b = a.displayName || null, null !== b ? b : Qa(a.type) || "Memo";
          case Ha:
            b = a._payload;
            a = a._init;
            try {
              return Qa(a(b));
            } catch (c) {
            }
        }
        return null;
      }
      function Ra(a) {
        var b = a.type;
        switch (a.tag) {
          case 24:
            return "Cache";
          case 9:
            return (b.displayName || "Context") + ".Consumer";
          case 10:
            return (b._context.displayName || "Context") + ".Provider";
          case 18:
            return "DehydratedFragment";
          case 11:
            return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
          case 7:
            return "Fragment";
          case 5:
            return b;
          case 4:
            return "Portal";
          case 3:
            return "Root";
          case 6:
            return "Text";
          case 16:
            return Qa(b);
          case 8:
            return b === za ? "StrictMode" : "Mode";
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
            if ("function" === typeof b) return b.displayName || b.name || null;
            if ("string" === typeof b) return b;
        }
        return null;
      }
      function Sa(a) {
        switch (typeof a) {
          case "boolean":
          case "number":
          case "string":
          case "undefined":
            return a;
          case "object":
            return a;
          default:
            return "";
        }
      }
      function Ta(a) {
        var b = a.type;
        return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
      }
      function Ua(a) {
        var b = Ta(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
        if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
          var e = c.get, f = c.set;
          Object.defineProperty(a, b, { configurable: true, get: function() {
            return e.call(this);
          }, set: function(a2) {
            d = "" + a2;
            f.call(this, a2);
          } });
          Object.defineProperty(a, b, { enumerable: c.enumerable });
          return { getValue: function() {
            return d;
          }, setValue: function(a2) {
            d = "" + a2;
          }, stopTracking: function() {
            a._valueTracker = null;
            delete a[b];
          } };
        }
      }
      function Va(a) {
        a._valueTracker || (a._valueTracker = Ua(a));
      }
      function Wa(a) {
        if (!a) return false;
        var b = a._valueTracker;
        if (!b) return true;
        var c = b.getValue();
        var d = "";
        a && (d = Ta(a) ? a.checked ? "true" : "false" : a.value);
        a = d;
        return a !== c ? (b.setValue(a), true) : false;
      }
      function Xa(a) {
        a = a || ("undefined" !== typeof document ? document : void 0);
        if ("undefined" === typeof a) return null;
        try {
          return a.activeElement || a.body;
        } catch (b) {
          return a.body;
        }
      }
      function Ya(a, b) {
        var c = b.checked;
        return A({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
      }
      function Za(a, b) {
        var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
        c = Sa(null != b.value ? b.value : c);
        a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
      }
      function ab(a, b) {
        b = b.checked;
        null != b && ta(a, "checked", b, false);
      }
      function bb(a, b) {
        ab(a, b);
        var c = Sa(b.value), d = b.type;
        if (null != c) if ("number" === d) {
          if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
        } else a.value !== "" + c && (a.value = "" + c);
        else if ("submit" === d || "reset" === d) {
          a.removeAttribute("value");
          return;
        }
        b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa(b.defaultValue));
        null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
      }
      function db(a, b, c) {
        if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
          var d = b.type;
          if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
          b = "" + a._wrapperState.initialValue;
          c || b === a.value || (a.value = b);
          a.defaultValue = b;
        }
        c = a.name;
        "" !== c && (a.name = "");
        a.defaultChecked = !!a._wrapperState.initialChecked;
        "" !== c && (a.name = c);
      }
      function cb(a, b, c) {
        if ("number" !== b || Xa(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
      }
      var eb = Array.isArray;
      function fb(a, b, c, d) {
        a = a.options;
        if (b) {
          b = {};
          for (var e = 0; e < c.length; e++) b["$" + c[e]] = true;
          for (c = 0; c < a.length; c++) e = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e && (a[c].selected = e), e && d && (a[c].defaultSelected = true);
        } else {
          c = "" + Sa(c);
          b = null;
          for (e = 0; e < a.length; e++) {
            if (a[e].value === c) {
              a[e].selected = true;
              d && (a[e].defaultSelected = true);
              return;
            }
            null !== b || a[e].disabled || (b = a[e]);
          }
          null !== b && (b.selected = true);
        }
      }
      function gb(a, b) {
        if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
        return A({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
      }
      function hb(a, b) {
        var c = b.value;
        if (null == c) {
          c = b.children;
          b = b.defaultValue;
          if (null != c) {
            if (null != b) throw Error(p(92));
            if (eb(c)) {
              if (1 < c.length) throw Error(p(93));
              c = c[0];
            }
            b = c;
          }
          null == b && (b = "");
          c = b;
        }
        a._wrapperState = { initialValue: Sa(c) };
      }
      function ib(a, b) {
        var c = Sa(b.value), d = Sa(b.defaultValue);
        null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
        null != d && (a.defaultValue = "" + d);
      }
      function jb(a) {
        var b = a.textContent;
        b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
      }
      function kb(a) {
        switch (a) {
          case "svg":
            return "http://www.w3.org/2000/svg";
          case "math":
            return "http://www.w3.org/1998/Math/MathML";
          default:
            return "http://www.w3.org/1999/xhtml";
        }
      }
      function lb(a, b) {
        return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
      }
      var mb;
      var nb = (function(a) {
        return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e) {
          MSApp.execUnsafeLocalFunction(function() {
            return a(b, c, d, e);
          });
        } : a;
      })(function(a, b) {
        if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
        else {
          mb = mb || document.createElement("div");
          mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
          for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
          for (; b.firstChild; ) a.appendChild(b.firstChild);
        }
      });
      function ob(a, b) {
        if (b) {
          var c = a.firstChild;
          if (c && c === a.lastChild && 3 === c.nodeType) {
            c.nodeValue = b;
            return;
          }
        }
        a.textContent = b;
      }
      var pb = {
        animationIterationCount: true,
        aspectRatio: true,
        borderImageOutset: true,
        borderImageSlice: true,
        borderImageWidth: true,
        boxFlex: true,
        boxFlexGroup: true,
        boxOrdinalGroup: true,
        columnCount: true,
        columns: true,
        flex: true,
        flexGrow: true,
        flexPositive: true,
        flexShrink: true,
        flexNegative: true,
        flexOrder: true,
        gridArea: true,
        gridRow: true,
        gridRowEnd: true,
        gridRowSpan: true,
        gridRowStart: true,
        gridColumn: true,
        gridColumnEnd: true,
        gridColumnSpan: true,
        gridColumnStart: true,
        fontWeight: true,
        lineClamp: true,
        lineHeight: true,
        opacity: true,
        order: true,
        orphans: true,
        tabSize: true,
        widows: true,
        zIndex: true,
        zoom: true,
        fillOpacity: true,
        floodOpacity: true,
        stopOpacity: true,
        strokeDasharray: true,
        strokeDashoffset: true,
        strokeMiterlimit: true,
        strokeOpacity: true,
        strokeWidth: true
      };
      var qb = ["Webkit", "ms", "Moz", "O"];
      Object.keys(pb).forEach(function(a) {
        qb.forEach(function(b) {
          b = b + a.charAt(0).toUpperCase() + a.substring(1);
          pb[b] = pb[a];
        });
      });
      function rb(a, b, c) {
        return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
      }
      function sb(a, b) {
        a = a.style;
        for (var c in b) if (b.hasOwnProperty(c)) {
          var d = 0 === c.indexOf("--"), e = rb(c, b[c], d);
          "float" === c && (c = "cssFloat");
          d ? a.setProperty(c, e) : a[c] = e;
        }
      }
      var tb = A({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
      function ub(a, b) {
        if (b) {
          if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
          if (null != b.dangerouslySetInnerHTML) {
            if (null != b.children) throw Error(p(60));
            if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
          }
          if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
        }
      }
      function vb(a, b) {
        if (-1 === a.indexOf("-")) return "string" === typeof b.is;
        switch (a) {
          case "annotation-xml":
          case "color-profile":
          case "font-face":
          case "font-face-src":
          case "font-face-uri":
          case "font-face-format":
          case "font-face-name":
          case "missing-glyph":
            return false;
          default:
            return true;
        }
      }
      var wb = null;
      function xb(a) {
        a = a.target || a.srcElement || window;
        a.correspondingUseElement && (a = a.correspondingUseElement);
        return 3 === a.nodeType ? a.parentNode : a;
      }
      var yb = null;
      var zb = null;
      var Ab = null;
      function Bb(a) {
        if (a = Cb(a)) {
          if ("function" !== typeof yb) throw Error(p(280));
          var b = a.stateNode;
          b && (b = Db(b), yb(a.stateNode, a.type, b));
        }
      }
      function Eb(a) {
        zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
      }
      function Fb() {
        if (zb) {
          var a = zb, b = Ab;
          Ab = zb = null;
          Bb(a);
          if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
        }
      }
      function Gb(a, b) {
        return a(b);
      }
      function Hb() {
      }
      var Ib = false;
      function Jb(a, b, c) {
        if (Ib) return a(b, c);
        Ib = true;
        try {
          return Gb(a, b, c);
        } finally {
          if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
        }
      }
      function Kb(a, b) {
        var c = a.stateNode;
        if (null === c) return null;
        var d = Db(c);
        if (null === d) return null;
        c = d[b];
        a: switch (b) {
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
            (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
            a = !d;
            break a;
          default:
            a = false;
        }
        if (a) return null;
        if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
        return c;
      }
      var Lb = false;
      if (ia) try {
        Mb = {};
        Object.defineProperty(Mb, "passive", { get: function() {
          Lb = true;
        } });
        window.addEventListener("test", Mb, Mb);
        window.removeEventListener("test", Mb, Mb);
      } catch (a) {
        Lb = false;
      }
      var Mb;
      function Nb(a, b, c, d, e, f, g, h, k) {
        var l = Array.prototype.slice.call(arguments, 3);
        try {
          b.apply(c, l);
        } catch (m) {
          this.onError(m);
        }
      }
      var Ob = false;
      var Pb = null;
      var Qb = false;
      var Rb = null;
      var Sb = { onError: function(a) {
        Ob = true;
        Pb = a;
      } };
      function Tb(a, b, c, d, e, f, g, h, k) {
        Ob = false;
        Pb = null;
        Nb.apply(Sb, arguments);
      }
      function Ub(a, b, c, d, e, f, g, h, k) {
        Tb.apply(this, arguments);
        if (Ob) {
          if (Ob) {
            var l = Pb;
            Ob = false;
            Pb = null;
          } else throw Error(p(198));
          Qb || (Qb = true, Rb = l);
        }
      }
      function Vb(a) {
        var b = a, c = a;
        if (a.alternate) for (; b.return; ) b = b.return;
        else {
          a = b;
          do
            b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
          while (a);
        }
        return 3 === b.tag ? c : null;
      }
      function Wb(a) {
        if (13 === a.tag) {
          var b = a.memoizedState;
          null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
          if (null !== b) return b.dehydrated;
        }
        return null;
      }
      function Xb(a) {
        if (Vb(a) !== a) throw Error(p(188));
      }
      function Yb(a) {
        var b = a.alternate;
        if (!b) {
          b = Vb(a);
          if (null === b) throw Error(p(188));
          return b !== a ? null : a;
        }
        for (var c = a, d = b; ; ) {
          var e = c.return;
          if (null === e) break;
          var f = e.alternate;
          if (null === f) {
            d = e.return;
            if (null !== d) {
              c = d;
              continue;
            }
            break;
          }
          if (e.child === f.child) {
            for (f = e.child; f; ) {
              if (f === c) return Xb(e), a;
              if (f === d) return Xb(e), b;
              f = f.sibling;
            }
            throw Error(p(188));
          }
          if (c.return !== d.return) c = e, d = f;
          else {
            for (var g = false, h = e.child; h; ) {
              if (h === c) {
                g = true;
                c = e;
                d = f;
                break;
              }
              if (h === d) {
                g = true;
                d = e;
                c = f;
                break;
              }
              h = h.sibling;
            }
            if (!g) {
              for (h = f.child; h; ) {
                if (h === c) {
                  g = true;
                  c = f;
                  d = e;
                  break;
                }
                if (h === d) {
                  g = true;
                  d = f;
                  c = e;
                  break;
                }
                h = h.sibling;
              }
              if (!g) throw Error(p(189));
            }
          }
          if (c.alternate !== d) throw Error(p(190));
        }
        if (3 !== c.tag) throw Error(p(188));
        return c.stateNode.current === c ? a : b;
      }
      function Zb(a) {
        a = Yb(a);
        return null !== a ? $b(a) : null;
      }
      function $b(a) {
        if (5 === a.tag || 6 === a.tag) return a;
        for (a = a.child; null !== a; ) {
          var b = $b(a);
          if (null !== b) return b;
          a = a.sibling;
        }
        return null;
      }
      var ac = ca.unstable_scheduleCallback;
      var bc = ca.unstable_cancelCallback;
      var cc = ca.unstable_shouldYield;
      var dc = ca.unstable_requestPaint;
      var B = ca.unstable_now;
      var ec = ca.unstable_getCurrentPriorityLevel;
      var fc = ca.unstable_ImmediatePriority;
      var gc = ca.unstable_UserBlockingPriority;
      var hc = ca.unstable_NormalPriority;
      var ic = ca.unstable_LowPriority;
      var jc = ca.unstable_IdlePriority;
      var kc = null;
      var lc = null;
      function mc(a) {
        if (lc && "function" === typeof lc.onCommitFiberRoot) try {
          lc.onCommitFiberRoot(kc, a, void 0, 128 === (a.current.flags & 128));
        } catch (b) {
        }
      }
      var oc = Math.clz32 ? Math.clz32 : nc;
      var pc = Math.log;
      var qc = Math.LN2;
      function nc(a) {
        a >>>= 0;
        return 0 === a ? 32 : 31 - (pc(a) / qc | 0) | 0;
      }
      var rc = 64;
      var sc = 4194304;
      function tc(a) {
        switch (a & -a) {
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
            return a & 4194240;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return a & 130023424;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 1073741824;
          default:
            return a;
        }
      }
      function uc(a, b) {
        var c = a.pendingLanes;
        if (0 === c) return 0;
        var d = 0, e = a.suspendedLanes, f = a.pingedLanes, g = c & 268435455;
        if (0 !== g) {
          var h = g & ~e;
          0 !== h ? d = tc(h) : (f &= g, 0 !== f && (d = tc(f)));
        } else g = c & ~e, 0 !== g ? d = tc(g) : 0 !== f && (d = tc(f));
        if (0 === d) return 0;
        if (0 !== b && b !== d && 0 === (b & e) && (e = d & -d, f = b & -b, e >= f || 16 === e && 0 !== (f & 4194240))) return b;
        0 !== (d & 4) && (d |= c & 16);
        b = a.entangledLanes;
        if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc(b), e = 1 << c, d |= a[c], b &= ~e;
        return d;
      }
      function vc(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 4:
            return b + 250;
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
            return b + 5e3;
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
      function wc(a, b) {
        for (var c = a.suspendedLanes, d = a.pingedLanes, e = a.expirationTimes, f = a.pendingLanes; 0 < f; ) {
          var g = 31 - oc(f), h = 1 << g, k = e[g];
          if (-1 === k) {
            if (0 === (h & c) || 0 !== (h & d)) e[g] = vc(h, b);
          } else k <= b && (a.expiredLanes |= h);
          f &= ~h;
        }
      }
      function xc(a) {
        a = a.pendingLanes & -1073741825;
        return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
      }
      function yc() {
        var a = rc;
        rc <<= 1;
        0 === (rc & 4194240) && (rc = 64);
        return a;
      }
      function zc(a) {
        for (var b = [], c = 0; 31 > c; c++) b.push(a);
        return b;
      }
      function Ac(a, b, c) {
        a.pendingLanes |= b;
        536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
        a = a.eventTimes;
        b = 31 - oc(b);
        a[b] = c;
      }
      function Bc(a, b) {
        var c = a.pendingLanes & ~b;
        a.pendingLanes = b;
        a.suspendedLanes = 0;
        a.pingedLanes = 0;
        a.expiredLanes &= b;
        a.mutableReadLanes &= b;
        a.entangledLanes &= b;
        b = a.entanglements;
        var d = a.eventTimes;
        for (a = a.expirationTimes; 0 < c; ) {
          var e = 31 - oc(c), f = 1 << e;
          b[e] = 0;
          d[e] = -1;
          a[e] = -1;
          c &= ~f;
        }
      }
      function Cc(a, b) {
        var c = a.entangledLanes |= b;
        for (a = a.entanglements; c; ) {
          var d = 31 - oc(c), e = 1 << d;
          e & b | a[d] & b && (a[d] |= b);
          c &= ~e;
        }
      }
      var C = 0;
      function Dc(a) {
        a &= -a;
        return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
      }
      var Ec;
      var Fc;
      var Gc;
      var Hc;
      var Ic;
      var Jc = false;
      var Kc = [];
      var Lc = null;
      var Mc = null;
      var Nc = null;
      var Oc = /* @__PURE__ */ new Map();
      var Pc = /* @__PURE__ */ new Map();
      var Qc = [];
      var Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
      function Sc(a, b) {
        switch (a) {
          case "focusin":
          case "focusout":
            Lc = null;
            break;
          case "dragenter":
          case "dragleave":
            Mc = null;
            break;
          case "mouseover":
          case "mouseout":
            Nc = null;
            break;
          case "pointerover":
          case "pointerout":
            Oc.delete(b.pointerId);
            break;
          case "gotpointercapture":
          case "lostpointercapture":
            Pc.delete(b.pointerId);
        }
      }
      function Tc(a, b, c, d, e, f) {
        if (null === a || a.nativeEvent !== f) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f, targetContainers: [e] }, null !== b && (b = Cb(b), null !== b && Fc(b)), a;
        a.eventSystemFlags |= d;
        b = a.targetContainers;
        null !== e && -1 === b.indexOf(e) && b.push(e);
        return a;
      }
      function Uc(a, b, c, d, e) {
        switch (b) {
          case "focusin":
            return Lc = Tc(Lc, a, b, c, d, e), true;
          case "dragenter":
            return Mc = Tc(Mc, a, b, c, d, e), true;
          case "mouseover":
            return Nc = Tc(Nc, a, b, c, d, e), true;
          case "pointerover":
            var f = e.pointerId;
            Oc.set(f, Tc(Oc.get(f) || null, a, b, c, d, e));
            return true;
          case "gotpointercapture":
            return f = e.pointerId, Pc.set(f, Tc(Pc.get(f) || null, a, b, c, d, e)), true;
        }
        return false;
      }
      function Vc(a) {
        var b = Wc(a.target);
        if (null !== b) {
          var c = Vb(b);
          if (null !== c) {
            if (b = c.tag, 13 === b) {
              if (b = Wb(c), null !== b) {
                a.blockedOn = b;
                Ic(a.priority, function() {
                  Gc(c);
                });
                return;
              }
            } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
              a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
              return;
            }
          }
        }
        a.blockedOn = null;
      }
      function Xc(a) {
        if (null !== a.blockedOn) return false;
        for (var b = a.targetContainers; 0 < b.length; ) {
          var c = Yc(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
          if (null === c) {
            c = a.nativeEvent;
            var d = new c.constructor(c.type, c);
            wb = d;
            c.target.dispatchEvent(d);
            wb = null;
          } else return b = Cb(c), null !== b && Fc(b), a.blockedOn = c, false;
          b.shift();
        }
        return true;
      }
      function Zc(a, b, c) {
        Xc(a) && c.delete(b);
      }
      function $c() {
        Jc = false;
        null !== Lc && Xc(Lc) && (Lc = null);
        null !== Mc && Xc(Mc) && (Mc = null);
        null !== Nc && Xc(Nc) && (Nc = null);
        Oc.forEach(Zc);
        Pc.forEach(Zc);
      }
      function ad(a, b) {
        a.blockedOn === b && (a.blockedOn = null, Jc || (Jc = true, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
      }
      function bd(a) {
        function b(b2) {
          return ad(b2, a);
        }
        if (0 < Kc.length) {
          ad(Kc[0], a);
          for (var c = 1; c < Kc.length; c++) {
            var d = Kc[c];
            d.blockedOn === a && (d.blockedOn = null);
          }
        }
        null !== Lc && ad(Lc, a);
        null !== Mc && ad(Mc, a);
        null !== Nc && ad(Nc, a);
        Oc.forEach(b);
        Pc.forEach(b);
        for (c = 0; c < Qc.length; c++) d = Qc[c], d.blockedOn === a && (d.blockedOn = null);
        for (; 0 < Qc.length && (c = Qc[0], null === c.blockedOn); ) Vc(c), null === c.blockedOn && Qc.shift();
      }
      var cd = ua.ReactCurrentBatchConfig;
      var dd = true;
      function ed(a, b, c, d) {
        var e = C, f = cd.transition;
        cd.transition = null;
        try {
          C = 1, fd(a, b, c, d);
        } finally {
          C = e, cd.transition = f;
        }
      }
      function gd(a, b, c, d) {
        var e = C, f = cd.transition;
        cd.transition = null;
        try {
          C = 4, fd(a, b, c, d);
        } finally {
          C = e, cd.transition = f;
        }
      }
      function fd(a, b, c, d) {
        if (dd) {
          var e = Yc(a, b, c, d);
          if (null === e) hd(a, b, d, id, c), Sc(a, d);
          else if (Uc(e, a, b, c, d)) d.stopPropagation();
          else if (Sc(a, d), b & 4 && -1 < Rc.indexOf(a)) {
            for (; null !== e; ) {
              var f = Cb(e);
              null !== f && Ec(f);
              f = Yc(a, b, c, d);
              null === f && hd(a, b, d, id, c);
              if (f === e) break;
              e = f;
            }
            null !== e && d.stopPropagation();
          } else hd(a, b, d, null, c);
        }
      }
      var id = null;
      function Yc(a, b, c, d) {
        id = null;
        a = xb(d);
        a = Wc(a);
        if (null !== a) if (b = Vb(a), null === b) a = null;
        else if (c = b.tag, 13 === c) {
          a = Wb(b);
          if (null !== a) return a;
          a = null;
        } else if (3 === c) {
          if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
          a = null;
        } else b !== a && (a = null);
        id = a;
        return null;
      }
      function jd(a) {
        switch (a) {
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
            switch (ec()) {
              case fc:
                return 1;
              case gc:
                return 4;
              case hc:
              case ic:
                return 16;
              case jc:
                return 536870912;
              default:
                return 16;
            }
          default:
            return 16;
        }
      }
      var kd = null;
      var ld = null;
      var md = null;
      function nd() {
        if (md) return md;
        var a, b = ld, c = b.length, d, e = "value" in kd ? kd.value : kd.textContent, f = e.length;
        for (a = 0; a < c && b[a] === e[a]; a++) ;
        var g = c - a;
        for (d = 1; d <= g && b[c - d] === e[f - d]; d++) ;
        return md = e.slice(a, 1 < d ? 1 - d : void 0);
      }
      function od(a) {
        var b = a.keyCode;
        "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
        10 === a && (a = 13);
        return 32 <= a || 13 === a ? a : 0;
      }
      function pd() {
        return true;
      }
      function qd() {
        return false;
      }
      function rd2(a) {
        function b(b2, d, e, f, g) {
          this._reactName = b2;
          this._targetInst = e;
          this.type = d;
          this.nativeEvent = f;
          this.target = g;
          this.currentTarget = null;
          for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f) : f[c]);
          this.isDefaultPrevented = (null != f.defaultPrevented ? f.defaultPrevented : false === f.returnValue) ? pd : qd;
          this.isPropagationStopped = qd;
          return this;
        }
        A(b.prototype, { preventDefault: function() {
          this.defaultPrevented = true;
          var a2 = this.nativeEvent;
          a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd);
        }, stopPropagation: function() {
          var a2 = this.nativeEvent;
          a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd);
        }, persist: function() {
        }, isPersistent: pd });
        return b;
      }
      var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
        return a.timeStamp || Date.now();
      }, defaultPrevented: 0, isTrusted: 0 };
      var td = rd2(sd);
      var ud = A({}, sd, { view: 0, detail: 0 });
      var vd = rd2(ud);
      var wd;
      var xd;
      var yd;
      var Ad = A({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
        return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
      }, movementX: function(a) {
        if ("movementX" in a) return a.movementX;
        a !== yd && (yd && "mousemove" === a.type ? (wd = a.screenX - yd.screenX, xd = a.screenY - yd.screenY) : xd = wd = 0, yd = a);
        return wd;
      }, movementY: function(a) {
        return "movementY" in a ? a.movementY : xd;
      } });
      var Bd = rd2(Ad);
      var Cd = A({}, Ad, { dataTransfer: 0 });
      var Dd = rd2(Cd);
      var Ed = A({}, ud, { relatedTarget: 0 });
      var Fd = rd2(Ed);
      var Gd = A({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Hd = rd2(Gd);
      var Id = A({}, sd, { clipboardData: function(a) {
        return "clipboardData" in a ? a.clipboardData : window.clipboardData;
      } });
      var Jd = rd2(Id);
      var Kd = A({}, sd, { data: 0 });
      var Ld = rd2(Kd);
      var Md = {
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
        MozPrintableKey: "Unidentified"
      };
      var Nd = {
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
        224: "Meta"
      };
      var Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
      function Pd(a) {
        var b = this.nativeEvent;
        return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
      }
      function zd() {
        return Pd;
      }
      var Qd = A({}, ud, { key: function(a) {
        if (a.key) {
          var b = Md[a.key] || a.key;
          if ("Unidentified" !== b) return b;
        }
        return "keypress" === a.type ? (a = od(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
      }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
        return "keypress" === a.type ? od(a) : 0;
      }, keyCode: function(a) {
        return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      }, which: function(a) {
        return "keypress" === a.type ? od(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      } });
      var Rd = rd2(Qd);
      var Sd = A({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 });
      var Td = rd2(Sd);
      var Ud = A({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd });
      var Vd = rd2(Ud);
      var Wd = A({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Xd = rd2(Wd);
      var Yd = A({}, Ad, {
        deltaX: function(a) {
          return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
        },
        deltaY: function(a) {
          return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
        },
        deltaZ: 0,
        deltaMode: 0
      });
      var Zd = rd2(Yd);
      var $d = [9, 13, 27, 32];
      var ae = ia && "CompositionEvent" in window;
      var be = null;
      ia && "documentMode" in document && (be = document.documentMode);
      var ce = ia && "TextEvent" in window && !be;
      var de = ia && (!ae || be && 8 < be && 11 >= be);
      var ee = String.fromCharCode(32);
      var fe = false;
      function ge(a, b) {
        switch (a) {
          case "keyup":
            return -1 !== $d.indexOf(b.keyCode);
          case "keydown":
            return 229 !== b.keyCode;
          case "keypress":
          case "mousedown":
          case "focusout":
            return true;
          default:
            return false;
        }
      }
      function he(a) {
        a = a.detail;
        return "object" === typeof a && "data" in a ? a.data : null;
      }
      var ie = false;
      function je(a, b) {
        switch (a) {
          case "compositionend":
            return he(b);
          case "keypress":
            if (32 !== b.which) return null;
            fe = true;
            return ee;
          case "textInput":
            return a = b.data, a === ee && fe ? null : a;
          default:
            return null;
        }
      }
      function ke(a, b) {
        if (ie) return "compositionend" === a || !ae && ge(a, b) ? (a = nd(), md = ld = kd = null, ie = false, a) : null;
        switch (a) {
          case "paste":
            return null;
          case "keypress":
            if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
              if (b.char && 1 < b.char.length) return b.char;
              if (b.which) return String.fromCharCode(b.which);
            }
            return null;
          case "compositionend":
            return de && "ko" !== b.locale ? null : b.data;
          default:
            return null;
        }
      }
      var le = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
      function me(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return "input" === b ? !!le[a.type] : "textarea" === b ? true : false;
      }
      function ne(a, b, c, d) {
        Eb(d);
        b = oe(b, "onChange");
        0 < b.length && (c = new td("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
      }
      var pe = null;
      var qe = null;
      function re(a) {
        se(a, 0);
      }
      function te(a) {
        var b = ue(a);
        if (Wa(b)) return a;
      }
      function ve(a, b) {
        if ("change" === a) return b;
      }
      var we = false;
      if (ia) {
        if (ia) {
          ye = "oninput" in document;
          if (!ye) {
            ze = document.createElement("div");
            ze.setAttribute("oninput", "return;");
            ye = "function" === typeof ze.oninput;
          }
          xe = ye;
        } else xe = false;
        we = xe && (!document.documentMode || 9 < document.documentMode);
      }
      var xe;
      var ye;
      var ze;
      function Ae() {
        pe && (pe.detachEvent("onpropertychange", Be), qe = pe = null);
      }
      function Be(a) {
        if ("value" === a.propertyName && te(qe)) {
          var b = [];
          ne(b, qe, a, xb(a));
          Jb(re, b);
        }
      }
      function Ce(a, b, c) {
        "focusin" === a ? (Ae(), pe = b, qe = c, pe.attachEvent("onpropertychange", Be)) : "focusout" === a && Ae();
      }
      function De(a) {
        if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te(qe);
      }
      function Ee(a, b) {
        if ("click" === a) return te(b);
      }
      function Fe(a, b) {
        if ("input" === a || "change" === a) return te(b);
      }
      function Ge(a, b) {
        return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
      }
      var He = "function" === typeof Object.is ? Object.is : Ge;
      function Ie(a, b) {
        if (He(a, b)) return true;
        if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
        var c = Object.keys(a), d = Object.keys(b);
        if (c.length !== d.length) return false;
        for (d = 0; d < c.length; d++) {
          var e = c[d];
          if (!ja.call(b, e) || !He(a[e], b[e])) return false;
        }
        return true;
      }
      function Je(a) {
        for (; a && a.firstChild; ) a = a.firstChild;
        return a;
      }
      function Ke(a, b) {
        var c = Je(a);
        a = 0;
        for (var d; c; ) {
          if (3 === c.nodeType) {
            d = a + c.textContent.length;
            if (a <= b && d >= b) return { node: c, offset: b - a };
            a = d;
          }
          a: {
            for (; c; ) {
              if (c.nextSibling) {
                c = c.nextSibling;
                break a;
              }
              c = c.parentNode;
            }
            c = void 0;
          }
          c = Je(c);
        }
      }
      function Le(a, b) {
        return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
      }
      function Me() {
        for (var a = window, b = Xa(); b instanceof a.HTMLIFrameElement; ) {
          try {
            var c = "string" === typeof b.contentWindow.location.href;
          } catch (d) {
            c = false;
          }
          if (c) a = b.contentWindow;
          else break;
          b = Xa(a.document);
        }
        return b;
      }
      function Ne(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
      }
      function Oe(a) {
        var b = Me(), c = a.focusedElem, d = a.selectionRange;
        if (b !== c && c && c.ownerDocument && Le(c.ownerDocument.documentElement, c)) {
          if (null !== d && Ne(c)) {
            if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
            else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
              a = a.getSelection();
              var e = c.textContent.length, f = Math.min(d.start, e);
              d = void 0 === d.end ? f : Math.min(d.end, e);
              !a.extend && f > d && (e = d, d = f, f = e);
              e = Ke(c, f);
              var g = Ke(
                c,
                d
              );
              e && g && (1 !== a.rangeCount || a.anchorNode !== e.node || a.anchorOffset !== e.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e.node, e.offset), a.removeAllRanges(), f > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
            }
          }
          b = [];
          for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
          "function" === typeof c.focus && c.focus();
          for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
        }
      }
      var Pe = ia && "documentMode" in document && 11 >= document.documentMode;
      var Qe = null;
      var Re = null;
      var Se = null;
      var Te = false;
      function Ue(a, b, c) {
        var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
        Te || null == Qe || Qe !== Xa(d) || (d = Qe, "selectionStart" in d && Ne(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se && Ie(Se, d) || (Se = d, d = oe(Re, "onSelect"), 0 < d.length && (b = new td("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe)));
      }
      function Ve(a, b) {
        var c = {};
        c[a.toLowerCase()] = b.toLowerCase();
        c["Webkit" + a] = "webkit" + b;
        c["Moz" + a] = "moz" + b;
        return c;
      }
      var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") };
      var Xe = {};
      var Ye = {};
      ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
      function Ze(a) {
        if (Xe[a]) return Xe[a];
        if (!We[a]) return a;
        var b = We[a], c;
        for (c in b) if (b.hasOwnProperty(c) && c in Ye) return Xe[a] = b[c];
        return a;
      }
      var $e = Ze("animationend");
      var af = Ze("animationiteration");
      var bf = Ze("animationstart");
      var cf = Ze("transitionend");
      var df = /* @__PURE__ */ new Map();
      var ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
      function ff(a, b) {
        df.set(a, b);
        fa(b, [a]);
      }
      for (gf = 0; gf < ef.length; gf++) {
        hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
        ff(jf, "on" + kf);
      }
      var hf;
      var jf;
      var kf;
      var gf;
      ff($e, "onAnimationEnd");
      ff(af, "onAnimationIteration");
      ff(bf, "onAnimationStart");
      ff("dblclick", "onDoubleClick");
      ff("focusin", "onFocus");
      ff("focusout", "onBlur");
      ff(cf, "onTransitionEnd");
      ha("onMouseEnter", ["mouseout", "mouseover"]);
      ha("onMouseLeave", ["mouseout", "mouseover"]);
      ha("onPointerEnter", ["pointerout", "pointerover"]);
      ha("onPointerLeave", ["pointerout", "pointerover"]);
      fa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
      fa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
      fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
      fa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
      var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ");
      var mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
      function nf(a, b, c) {
        var d = a.type || "unknown-event";
        a.currentTarget = c;
        Ub(d, b, void 0, a);
        a.currentTarget = null;
      }
      function se(a, b) {
        b = 0 !== (b & 4);
        for (var c = 0; c < a.length; c++) {
          var d = a[c], e = d.event;
          d = d.listeners;
          a: {
            var f = void 0;
            if (b) for (var g = d.length - 1; 0 <= g; g--) {
              var h = d[g], k = h.instance, l = h.currentTarget;
              h = h.listener;
              if (k !== f && e.isPropagationStopped()) break a;
              nf(e, h, l);
              f = k;
            }
            else for (g = 0; g < d.length; g++) {
              h = d[g];
              k = h.instance;
              l = h.currentTarget;
              h = h.listener;
              if (k !== f && e.isPropagationStopped()) break a;
              nf(e, h, l);
              f = k;
            }
          }
        }
        if (Qb) throw a = Rb, Qb = false, Rb = null, a;
      }
      function D(a, b) {
        var c = b[of];
        void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
        var d = a + "__bubble";
        c.has(d) || (pf(b, a, 2, false), c.add(d));
      }
      function qf(a, b, c) {
        var d = 0;
        b && (d |= 4);
        pf(c, a, d, b);
      }
      var rf = "_reactListening" + Math.random().toString(36).slice(2);
      function sf(a) {
        if (!a[rf]) {
          a[rf] = true;
          da.forEach(function(b2) {
            "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
          });
          var b = 9 === a.nodeType ? a : a.ownerDocument;
          null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
        }
      }
      function pf(a, b, c, d) {
        switch (jd(b)) {
          case 1:
            var e = ed;
            break;
          case 4:
            e = gd;
            break;
          default:
            e = fd;
        }
        c = e.bind(null, b, c, a);
        e = void 0;
        !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e = true);
        d ? void 0 !== e ? a.addEventListener(b, c, { capture: true, passive: e }) : a.addEventListener(b, c, true) : void 0 !== e ? a.addEventListener(b, c, { passive: e }) : a.addEventListener(b, c, false);
      }
      function hd(a, b, c, d, e) {
        var f = d;
        if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
          if (null === d) return;
          var g = d.tag;
          if (3 === g || 4 === g) {
            var h = d.stateNode.containerInfo;
            if (h === e || 8 === h.nodeType && h.parentNode === e) break;
            if (4 === g) for (g = d.return; null !== g; ) {
              var k = g.tag;
              if (3 === k || 4 === k) {
                if (k = g.stateNode.containerInfo, k === e || 8 === k.nodeType && k.parentNode === e) return;
              }
              g = g.return;
            }
            for (; null !== h; ) {
              g = Wc(h);
              if (null === g) return;
              k = g.tag;
              if (5 === k || 6 === k) {
                d = f = g;
                continue a;
              }
              h = h.parentNode;
            }
          }
          d = d.return;
        }
        Jb(function() {
          var d2 = f, e2 = xb(c), g2 = [];
          a: {
            var h2 = df.get(a);
            if (void 0 !== h2) {
              var k2 = td, n = a;
              switch (a) {
                case "keypress":
                  if (0 === od(c)) break a;
                case "keydown":
                case "keyup":
                  k2 = Rd;
                  break;
                case "focusin":
                  n = "focus";
                  k2 = Fd;
                  break;
                case "focusout":
                  n = "blur";
                  k2 = Fd;
                  break;
                case "beforeblur":
                case "afterblur":
                  k2 = Fd;
                  break;
                case "click":
                  if (2 === c.button) break a;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                  k2 = Bd;
                  break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                  k2 = Dd;
                  break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                  k2 = Vd;
                  break;
                case $e:
                case af:
                case bf:
                  k2 = Hd;
                  break;
                case cf:
                  k2 = Xd;
                  break;
                case "scroll":
                  k2 = vd;
                  break;
                case "wheel":
                  k2 = Zd;
                  break;
                case "copy":
                case "cut":
                case "paste":
                  k2 = Jd;
                  break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                  k2 = Td;
              }
              var t = 0 !== (b & 4), J = !t && "scroll" === a, x = t ? null !== h2 ? h2 + "Capture" : null : h2;
              t = [];
              for (var w = d2, u; null !== w; ) {
                u = w;
                var F = u.stateNode;
                5 === u.tag && null !== F && (u = F, null !== x && (F = Kb(w, x), null != F && t.push(tf(w, F, u))));
                if (J) break;
                w = w.return;
              }
              0 < t.length && (h2 = new k2(h2, n, null, c, e2), g2.push({ event: h2, listeners: t }));
            }
          }
          if (0 === (b & 7)) {
            a: {
              h2 = "mouseover" === a || "pointerover" === a;
              k2 = "mouseout" === a || "pointerout" === a;
              if (h2 && c !== wb && (n = c.relatedTarget || c.fromElement) && (Wc(n) || n[uf])) break a;
              if (k2 || h2) {
                h2 = e2.window === e2 ? e2 : (h2 = e2.ownerDocument) ? h2.defaultView || h2.parentWindow : window;
                if (k2) {
                  if (n = c.relatedTarget || c.toElement, k2 = d2, n = n ? Wc(n) : null, null !== n && (J = Vb(n), n !== J || 5 !== n.tag && 6 !== n.tag)) n = null;
                } else k2 = null, n = d2;
                if (k2 !== n) {
                  t = Bd;
                  F = "onMouseLeave";
                  x = "onMouseEnter";
                  w = "mouse";
                  if ("pointerout" === a || "pointerover" === a) t = Td, F = "onPointerLeave", x = "onPointerEnter", w = "pointer";
                  J = null == k2 ? h2 : ue(k2);
                  u = null == n ? h2 : ue(n);
                  h2 = new t(F, w + "leave", k2, c, e2);
                  h2.target = J;
                  h2.relatedTarget = u;
                  F = null;
                  Wc(e2) === d2 && (t = new t(x, w + "enter", n, c, e2), t.target = u, t.relatedTarget = J, F = t);
                  J = F;
                  if (k2 && n) b: {
                    t = k2;
                    x = n;
                    w = 0;
                    for (u = t; u; u = vf(u)) w++;
                    u = 0;
                    for (F = x; F; F = vf(F)) u++;
                    for (; 0 < w - u; ) t = vf(t), w--;
                    for (; 0 < u - w; ) x = vf(x), u--;
                    for (; w--; ) {
                      if (t === x || null !== x && t === x.alternate) break b;
                      t = vf(t);
                      x = vf(x);
                    }
                    t = null;
                  }
                  else t = null;
                  null !== k2 && wf(g2, h2, k2, t, false);
                  null !== n && null !== J && wf(g2, J, n, t, true);
                }
              }
            }
            a: {
              h2 = d2 ? ue(d2) : window;
              k2 = h2.nodeName && h2.nodeName.toLowerCase();
              if ("select" === k2 || "input" === k2 && "file" === h2.type) var na = ve;
              else if (me(h2)) if (we) na = Fe;
              else {
                na = De;
                var xa = Ce;
              }
              else (k2 = h2.nodeName) && "input" === k2.toLowerCase() && ("checkbox" === h2.type || "radio" === h2.type) && (na = Ee);
              if (na && (na = na(a, d2))) {
                ne(g2, na, c, e2);
                break a;
              }
              xa && xa(a, h2, d2);
              "focusout" === a && (xa = h2._wrapperState) && xa.controlled && "number" === h2.type && cb(h2, "number", h2.value);
            }
            xa = d2 ? ue(d2) : window;
            switch (a) {
              case "focusin":
                if (me(xa) || "true" === xa.contentEditable) Qe = xa, Re = d2, Se = null;
                break;
              case "focusout":
                Se = Re = Qe = null;
                break;
              case "mousedown":
                Te = true;
                break;
              case "contextmenu":
              case "mouseup":
              case "dragend":
                Te = false;
                Ue(g2, c, e2);
                break;
              case "selectionchange":
                if (Pe) break;
              case "keydown":
              case "keyup":
                Ue(g2, c, e2);
            }
            var $a;
            if (ae) b: {
              switch (a) {
                case "compositionstart":
                  var ba = "onCompositionStart";
                  break b;
                case "compositionend":
                  ba = "onCompositionEnd";
                  break b;
                case "compositionupdate":
                  ba = "onCompositionUpdate";
                  break b;
              }
              ba = void 0;
            }
            else ie ? ge(a, c) && (ba = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba = "onCompositionStart");
            ba && (de && "ko" !== c.locale && (ie || "onCompositionStart" !== ba ? "onCompositionEnd" === ba && ie && ($a = nd()) : (kd = e2, ld = "value" in kd ? kd.value : kd.textContent, ie = true)), xa = oe(d2, ba), 0 < xa.length && (ba = new Ld(ba, a, null, c, e2), g2.push({ event: ba, listeners: xa }), $a ? ba.data = $a : ($a = he(c), null !== $a && (ba.data = $a))));
            if ($a = ce ? je(a, c) : ke(a, c)) d2 = oe(d2, "onBeforeInput"), 0 < d2.length && (e2 = new Ld("onBeforeInput", "beforeinput", null, c, e2), g2.push({ event: e2, listeners: d2 }), e2.data = $a);
          }
          se(g2, b);
        });
      }
      function tf(a, b, c) {
        return { instance: a, listener: b, currentTarget: c };
      }
      function oe(a, b) {
        for (var c = b + "Capture", d = []; null !== a; ) {
          var e = a, f = e.stateNode;
          5 === e.tag && null !== f && (e = f, f = Kb(a, c), null != f && d.unshift(tf(a, f, e)), f = Kb(a, b), null != f && d.push(tf(a, f, e)));
          a = a.return;
        }
        return d;
      }
      function vf(a) {
        if (null === a) return null;
        do
          a = a.return;
        while (a && 5 !== a.tag);
        return a ? a : null;
      }
      function wf(a, b, c, d, e) {
        for (var f = b._reactName, g = []; null !== c && c !== d; ) {
          var h = c, k = h.alternate, l = h.stateNode;
          if (null !== k && k === d) break;
          5 === h.tag && null !== l && (h = l, e ? (k = Kb(c, f), null != k && g.unshift(tf(c, k, h))) : e || (k = Kb(c, f), null != k && g.push(tf(c, k, h))));
          c = c.return;
        }
        0 !== g.length && a.push({ event: b, listeners: g });
      }
      var xf = /\r\n?/g;
      var yf = /\u0000|\uFFFD/g;
      function zf(a) {
        return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
      }
      function Af(a, b, c) {
        b = zf(b);
        if (zf(a) !== b && c) throw Error(p(425));
      }
      function Bf() {
      }
      var Cf = null;
      var Df = null;
      function Ef(a, b) {
        return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
      }
      var Ff = "function" === typeof setTimeout ? setTimeout : void 0;
      var Gf = "function" === typeof clearTimeout ? clearTimeout : void 0;
      var Hf = "function" === typeof Promise ? Promise : void 0;
      var Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
        return Hf.resolve(null).then(a).catch(If);
      } : Ff;
      function If(a) {
        setTimeout(function() {
          throw a;
        });
      }
      function Kf(a, b) {
        var c = b, d = 0;
        do {
          var e = c.nextSibling;
          a.removeChild(c);
          if (e && 8 === e.nodeType) if (c = e.data, "/$" === c) {
            if (0 === d) {
              a.removeChild(e);
              bd(b);
              return;
            }
            d--;
          } else "$" !== c && "$?" !== c && "$!" !== c || d++;
          c = e;
        } while (c);
        bd(b);
      }
      function Lf(a) {
        for (; null != a; a = a.nextSibling) {
          var b = a.nodeType;
          if (1 === b || 3 === b) break;
          if (8 === b) {
            b = a.data;
            if ("$" === b || "$!" === b || "$?" === b) break;
            if ("/$" === b) return null;
          }
        }
        return a;
      }
      function Mf(a) {
        a = a.previousSibling;
        for (var b = 0; a; ) {
          if (8 === a.nodeType) {
            var c = a.data;
            if ("$" === c || "$!" === c || "$?" === c) {
              if (0 === b) return a;
              b--;
            } else "/$" === c && b++;
          }
          a = a.previousSibling;
        }
        return null;
      }
      var Nf = Math.random().toString(36).slice(2);
      var Of = "__reactFiber$" + Nf;
      var Pf = "__reactProps$" + Nf;
      var uf = "__reactContainer$" + Nf;
      var of = "__reactEvents$" + Nf;
      var Qf = "__reactListeners$" + Nf;
      var Rf = "__reactHandles$" + Nf;
      function Wc(a) {
        var b = a[Of];
        if (b) return b;
        for (var c = a.parentNode; c; ) {
          if (b = c[uf] || c[Of]) {
            c = b.alternate;
            if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
              if (c = a[Of]) return c;
              a = Mf(a);
            }
            return b;
          }
          a = c;
          c = a.parentNode;
        }
        return null;
      }
      function Cb(a) {
        a = a[Of] || a[uf];
        return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
      }
      function ue(a) {
        if (5 === a.tag || 6 === a.tag) return a.stateNode;
        throw Error(p(33));
      }
      function Db(a) {
        return a[Pf] || null;
      }
      var Sf = [];
      var Tf = -1;
      function Uf(a) {
        return { current: a };
      }
      function E(a) {
        0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
      }
      function G(a, b) {
        Tf++;
        Sf[Tf] = a.current;
        a.current = b;
      }
      var Vf = {};
      var H2 = Uf(Vf);
      var Wf = Uf(false);
      var Xf = Vf;
      function Yf(a, b) {
        var c = a.type.contextTypes;
        if (!c) return Vf;
        var d = a.stateNode;
        if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
        var e = {}, f;
        for (f in c) e[f] = b[f];
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e);
        return e;
      }
      function Zf(a) {
        a = a.childContextTypes;
        return null !== a && void 0 !== a;
      }
      function $f() {
        E(Wf);
        E(H2);
      }
      function ag(a, b, c) {
        if (H2.current !== Vf) throw Error(p(168));
        G(H2, b);
        G(Wf, c);
      }
      function bg(a, b, c) {
        var d = a.stateNode;
        b = b.childContextTypes;
        if ("function" !== typeof d.getChildContext) return c;
        d = d.getChildContext();
        for (var e in d) if (!(e in b)) throw Error(p(108, Ra(a) || "Unknown", e));
        return A({}, c, d);
      }
      function cg(a) {
        a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
        Xf = H2.current;
        G(H2, a);
        G(Wf, Wf.current);
        return true;
      }
      function dg(a, b, c) {
        var d = a.stateNode;
        if (!d) throw Error(p(169));
        c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E(Wf), E(H2), G(H2, a)) : E(Wf);
        G(Wf, c);
      }
      var eg = null;
      var fg = false;
      var gg = false;
      function hg(a) {
        null === eg ? eg = [a] : eg.push(a);
      }
      function ig(a) {
        fg = true;
        hg(a);
      }
      function jg() {
        if (!gg && null !== eg) {
          gg = true;
          var a = 0, b = C;
          try {
            var c = eg;
            for (C = 1; a < c.length; a++) {
              var d = c[a];
              do
                d = d(true);
              while (null !== d);
            }
            eg = null;
            fg = false;
          } catch (e) {
            throw null !== eg && (eg = eg.slice(a + 1)), ac(fc, jg), e;
          } finally {
            C = b, gg = false;
          }
        }
        return null;
      }
      var kg = [];
      var lg = 0;
      var mg = null;
      var ng = 0;
      var og = [];
      var pg = 0;
      var qg = null;
      var rg = 1;
      var sg = "";
      function tg(a, b) {
        kg[lg++] = ng;
        kg[lg++] = mg;
        mg = a;
        ng = b;
      }
      function ug(a, b, c) {
        og[pg++] = rg;
        og[pg++] = sg;
        og[pg++] = qg;
        qg = a;
        var d = rg;
        a = sg;
        var e = 32 - oc(d) - 1;
        d &= ~(1 << e);
        c += 1;
        var f = 32 - oc(b) + e;
        if (30 < f) {
          var g = e - e % 5;
          f = (d & (1 << g) - 1).toString(32);
          d >>= g;
          e -= g;
          rg = 1 << 32 - oc(b) + e | c << e | d;
          sg = f + a;
        } else rg = 1 << f | c << e | d, sg = a;
      }
      function vg(a) {
        null !== a.return && (tg(a, 1), ug(a, 1, 0));
      }
      function wg(a) {
        for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
        for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
      }
      var xg = null;
      var yg = null;
      var I = false;
      var zg = null;
      function Ag(a, b) {
        var c = Bg(5, null, null, 0);
        c.elementType = "DELETED";
        c.stateNode = b;
        c.return = a;
        b = a.deletions;
        null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
      }
      function Cg(a, b) {
        switch (a.tag) {
          case 5:
            var c = a.type;
            b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
            return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
          case 6:
            return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
          case 13:
            return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
          default:
            return false;
        }
      }
      function Dg(a) {
        return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
      }
      function Eg(a) {
        if (I) {
          var b = yg;
          if (b) {
            var c = b;
            if (!Cg(a, b)) {
              if (Dg(a)) throw Error(p(418));
              b = Lf(c.nextSibling);
              var d = xg;
              b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I = false, xg = a);
            }
          } else {
            if (Dg(a)) throw Error(p(418));
            a.flags = a.flags & -4097 | 2;
            I = false;
            xg = a;
          }
        }
      }
      function Fg(a) {
        for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
        xg = a;
      }
      function Gg(a) {
        if (a !== xg) return false;
        if (!I) return Fg(a), I = true, false;
        var b;
        (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
        if (b && (b = yg)) {
          if (Dg(a)) throw Hg(), Error(p(418));
          for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
        }
        Fg(a);
        if (13 === a.tag) {
          a = a.memoizedState;
          a = null !== a ? a.dehydrated : null;
          if (!a) throw Error(p(317));
          a: {
            a = a.nextSibling;
            for (b = 0; a; ) {
              if (8 === a.nodeType) {
                var c = a.data;
                if ("/$" === c) {
                  if (0 === b) {
                    yg = Lf(a.nextSibling);
                    break a;
                  }
                  b--;
                } else "$" !== c && "$!" !== c && "$?" !== c || b++;
              }
              a = a.nextSibling;
            }
            yg = null;
          }
        } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
        return true;
      }
      function Hg() {
        for (var a = yg; a; ) a = Lf(a.nextSibling);
      }
      function Ig() {
        yg = xg = null;
        I = false;
      }
      function Jg(a) {
        null === zg ? zg = [a] : zg.push(a);
      }
      var Kg = ua.ReactCurrentBatchConfig;
      function Lg(a, b, c) {
        a = c.ref;
        if (null !== a && "function" !== typeof a && "object" !== typeof a) {
          if (c._owner) {
            c = c._owner;
            if (c) {
              if (1 !== c.tag) throw Error(p(309));
              var d = c.stateNode;
            }
            if (!d) throw Error(p(147, a));
            var e = d, f = "" + a;
            if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f) return b.ref;
            b = function(a2) {
              var b2 = e.refs;
              null === a2 ? delete b2[f] : b2[f] = a2;
            };
            b._stringRef = f;
            return b;
          }
          if ("string" !== typeof a) throw Error(p(284));
          if (!c._owner) throw Error(p(290, a));
        }
        return a;
      }
      function Mg(a, b) {
        a = Object.prototype.toString.call(b);
        throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
      }
      function Ng(a) {
        var b = a._init;
        return b(a._payload);
      }
      function Og(a) {
        function b(b2, c2) {
          if (a) {
            var d2 = b2.deletions;
            null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
          }
        }
        function c(c2, d2) {
          if (!a) return null;
          for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
          return null;
        }
        function d(a2, b2) {
          for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
          return a2;
        }
        function e(a2, b2) {
          a2 = Pg(a2, b2);
          a2.index = 0;
          a2.sibling = null;
          return a2;
        }
        function f(b2, c2, d2) {
          b2.index = d2;
          if (!a) return b2.flags |= 1048576, c2;
          d2 = b2.alternate;
          if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
          b2.flags |= 2;
          return c2;
        }
        function g(b2) {
          a && null === b2.alternate && (b2.flags |= 2);
          return b2;
        }
        function h(a2, b2, c2, d2) {
          if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e(b2, c2);
          b2.return = a2;
          return b2;
        }
        function k(a2, b2, c2, d2) {
          var f2 = c2.type;
          if (f2 === ya) return m(a2, b2, c2.props.children, d2, c2.key);
          if (null !== b2 && (b2.elementType === f2 || "object" === typeof f2 && null !== f2 && f2.$$typeof === Ha && Ng(f2) === b2.type)) return d2 = e(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
          d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
          d2.ref = Lg(a2, b2, c2);
          d2.return = a2;
          return d2;
        }
        function l(a2, b2, c2, d2) {
          if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e(b2, c2.children || []);
          b2.return = a2;
          return b2;
        }
        function m(a2, b2, c2, d2, f2) {
          if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f2), b2.return = a2, b2;
          b2 = e(b2, c2);
          b2.return = a2;
          return b2;
        }
        function q(a2, b2, c2) {
          if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
          if ("object" === typeof b2 && null !== b2) {
            switch (b2.$$typeof) {
              case va:
                return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
              case wa:
                return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
              case Ha:
                var d2 = b2._init;
                return q(a2, d2(b2._payload), c2);
            }
            if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
            Mg(a2, b2);
          }
          return null;
        }
        function r(a2, b2, c2, d2) {
          var e2 = null !== b2 ? b2.key : null;
          if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e2 ? null : h(a2, b2, "" + c2, d2);
          if ("object" === typeof c2 && null !== c2) {
            switch (c2.$$typeof) {
              case va:
                return c2.key === e2 ? k(a2, b2, c2, d2) : null;
              case wa:
                return c2.key === e2 ? l(a2, b2, c2, d2) : null;
              case Ha:
                return e2 = c2._init, r(
                  a2,
                  b2,
                  e2(c2._payload),
                  d2
                );
            }
            if (eb(c2) || Ka(c2)) return null !== e2 ? null : m(a2, b2, c2, d2, null);
            Mg(a2, c2);
          }
          return null;
        }
        function y(a2, b2, c2, d2, e2) {
          if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h(b2, a2, "" + d2, e2);
          if ("object" === typeof d2 && null !== d2) {
            switch (d2.$$typeof) {
              case va:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k(b2, a2, d2, e2);
              case wa:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l(b2, a2, d2, e2);
              case Ha:
                var f2 = d2._init;
                return y(a2, b2, c2, f2(d2._payload), e2);
            }
            if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m(b2, a2, d2, e2, null);
            Mg(b2, d2);
          }
          return null;
        }
        function n(e2, g2, h2, k2) {
          for (var l2 = null, m2 = null, u = g2, w = g2 = 0, x = null; null !== u && w < h2.length; w++) {
            u.index > w ? (x = u, u = null) : x = u.sibling;
            var n2 = r(e2, u, h2[w], k2);
            if (null === n2) {
              null === u && (u = x);
              break;
            }
            a && u && null === n2.alternate && b(e2, u);
            g2 = f(n2, g2, w);
            null === m2 ? l2 = n2 : m2.sibling = n2;
            m2 = n2;
            u = x;
          }
          if (w === h2.length) return c(e2, u), I && tg(e2, w), l2;
          if (null === u) {
            for (; w < h2.length; w++) u = q(e2, h2[w], k2), null !== u && (g2 = f(u, g2, w), null === m2 ? l2 = u : m2.sibling = u, m2 = u);
            I && tg(e2, w);
            return l2;
          }
          for (u = d(e2, u); w < h2.length; w++) x = y(u, e2, w, h2[w], k2), null !== x && (a && null !== x.alternate && u.delete(null === x.key ? w : x.key), g2 = f(x, g2, w), null === m2 ? l2 = x : m2.sibling = x, m2 = x);
          a && u.forEach(function(a2) {
            return b(e2, a2);
          });
          I && tg(e2, w);
          return l2;
        }
        function t(e2, g2, h2, k2) {
          var l2 = Ka(h2);
          if ("function" !== typeof l2) throw Error(p(150));
          h2 = l2.call(h2);
          if (null == h2) throw Error(p(151));
          for (var u = l2 = null, m2 = g2, w = g2 = 0, x = null, n2 = h2.next(); null !== m2 && !n2.done; w++, n2 = h2.next()) {
            m2.index > w ? (x = m2, m2 = null) : x = m2.sibling;
            var t2 = r(e2, m2, n2.value, k2);
            if (null === t2) {
              null === m2 && (m2 = x);
              break;
            }
            a && m2 && null === t2.alternate && b(e2, m2);
            g2 = f(t2, g2, w);
            null === u ? l2 = t2 : u.sibling = t2;
            u = t2;
            m2 = x;
          }
          if (n2.done) return c(
            e2,
            m2
          ), I && tg(e2, w), l2;
          if (null === m2) {
            for (; !n2.done; w++, n2 = h2.next()) n2 = q(e2, n2.value, k2), null !== n2 && (g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
            I && tg(e2, w);
            return l2;
          }
          for (m2 = d(e2, m2); !n2.done; w++, n2 = h2.next()) n2 = y(m2, e2, w, n2.value, k2), null !== n2 && (a && null !== n2.alternate && m2.delete(null === n2.key ? w : n2.key), g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
          a && m2.forEach(function(a2) {
            return b(e2, a2);
          });
          I && tg(e2, w);
          return l2;
        }
        function J(a2, d2, f2, h2) {
          "object" === typeof f2 && null !== f2 && f2.type === ya && null === f2.key && (f2 = f2.props.children);
          if ("object" === typeof f2 && null !== f2) {
            switch (f2.$$typeof) {
              case va:
                a: {
                  for (var k2 = f2.key, l2 = d2; null !== l2; ) {
                    if (l2.key === k2) {
                      k2 = f2.type;
                      if (k2 === ya) {
                        if (7 === l2.tag) {
                          c(a2, l2.sibling);
                          d2 = e(l2, f2.props.children);
                          d2.return = a2;
                          a2 = d2;
                          break a;
                        }
                      } else if (l2.elementType === k2 || "object" === typeof k2 && null !== k2 && k2.$$typeof === Ha && Ng(k2) === l2.type) {
                        c(a2, l2.sibling);
                        d2 = e(l2, f2.props);
                        d2.ref = Lg(a2, l2, f2);
                        d2.return = a2;
                        a2 = d2;
                        break a;
                      }
                      c(a2, l2);
                      break;
                    } else b(a2, l2);
                    l2 = l2.sibling;
                  }
                  f2.type === ya ? (d2 = Tg(f2.props.children, a2.mode, h2, f2.key), d2.return = a2, a2 = d2) : (h2 = Rg(f2.type, f2.key, f2.props, null, a2.mode, h2), h2.ref = Lg(a2, d2, f2), h2.return = a2, a2 = h2);
                }
                return g(a2);
              case wa:
                a: {
                  for (l2 = f2.key; null !== d2; ) {
                    if (d2.key === l2) if (4 === d2.tag && d2.stateNode.containerInfo === f2.containerInfo && d2.stateNode.implementation === f2.implementation) {
                      c(a2, d2.sibling);
                      d2 = e(d2, f2.children || []);
                      d2.return = a2;
                      a2 = d2;
                      break a;
                    } else {
                      c(a2, d2);
                      break;
                    }
                    else b(a2, d2);
                    d2 = d2.sibling;
                  }
                  d2 = Sg(f2, a2.mode, h2);
                  d2.return = a2;
                  a2 = d2;
                }
                return g(a2);
              case Ha:
                return l2 = f2._init, J(a2, d2, l2(f2._payload), h2);
            }
            if (eb(f2)) return n(a2, d2, f2, h2);
            if (Ka(f2)) return t(a2, d2, f2, h2);
            Mg(a2, f2);
          }
          return "string" === typeof f2 && "" !== f2 || "number" === typeof f2 ? (f2 = "" + f2, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e(d2, f2), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f2, a2.mode, h2), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
        }
        return J;
      }
      var Ug = Og(true);
      var Vg = Og(false);
      var Wg = Uf(null);
      var Xg = null;
      var Yg = null;
      var Zg = null;
      function $g() {
        Zg = Yg = Xg = null;
      }
      function ah(a) {
        var b = Wg.current;
        E(Wg);
        a._currentValue = b;
      }
      function bh(a, b, c) {
        for (; null !== a; ) {
          var d = a.alternate;
          (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
          if (a === c) break;
          a = a.return;
        }
      }
      function ch(a, b) {
        Xg = a;
        Zg = Yg = null;
        a = a.dependencies;
        null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
      }
      function eh(a) {
        var b = a._currentValue;
        if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
          if (null === Xg) throw Error(p(308));
          Yg = a;
          Xg.dependencies = { lanes: 0, firstContext: a };
        } else Yg = Yg.next = a;
        return b;
      }
      var fh = null;
      function gh(a) {
        null === fh ? fh = [a] : fh.push(a);
      }
      function hh(a, b, c, d) {
        var e = b.interleaved;
        null === e ? (c.next = c, gh(b)) : (c.next = e.next, e.next = c);
        b.interleaved = c;
        return ih(a, d);
      }
      function ih(a, b) {
        a.lanes |= b;
        var c = a.alternate;
        null !== c && (c.lanes |= b);
        c = a;
        for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
        return 3 === c.tag ? c.stateNode : null;
      }
      var jh = false;
      function kh(a) {
        a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
      }
      function lh(a, b) {
        a = a.updateQueue;
        b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
      }
      function mh(a, b) {
        return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
      }
      function nh(a, b, c) {
        var d = a.updateQueue;
        if (null === d) return null;
        d = d.shared;
        if (0 !== (K2 & 2)) {
          var e = d.pending;
          null === e ? b.next = b : (b.next = e.next, e.next = b);
          d.pending = b;
          return ih(a, c);
        }
        e = d.interleaved;
        null === e ? (b.next = b, gh(d)) : (b.next = e.next, e.next = b);
        d.interleaved = b;
        return ih(a, c);
      }
      function oh(a, b, c) {
        b = b.updateQueue;
        if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      function ph(a, b) {
        var c = a.updateQueue, d = a.alternate;
        if (null !== d && (d = d.updateQueue, c === d)) {
          var e = null, f = null;
          c = c.firstBaseUpdate;
          if (null !== c) {
            do {
              var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
              null === f ? e = f = g : f = f.next = g;
              c = c.next;
            } while (null !== c);
            null === f ? e = f = b : f = f.next = b;
          } else e = f = b;
          c = { baseState: d.baseState, firstBaseUpdate: e, lastBaseUpdate: f, shared: d.shared, effects: d.effects };
          a.updateQueue = c;
          return;
        }
        a = c.lastBaseUpdate;
        null === a ? c.firstBaseUpdate = b : a.next = b;
        c.lastBaseUpdate = b;
      }
      function qh(a, b, c, d) {
        var e = a.updateQueue;
        jh = false;
        var f = e.firstBaseUpdate, g = e.lastBaseUpdate, h = e.shared.pending;
        if (null !== h) {
          e.shared.pending = null;
          var k = h, l = k.next;
          k.next = null;
          null === g ? f = l : g.next = l;
          g = k;
          var m = a.alternate;
          null !== m && (m = m.updateQueue, h = m.lastBaseUpdate, h !== g && (null === h ? m.firstBaseUpdate = l : h.next = l, m.lastBaseUpdate = k));
        }
        if (null !== f) {
          var q = e.baseState;
          g = 0;
          m = l = k = null;
          h = f;
          do {
            var r = h.lane, y = h.eventTime;
            if ((d & r) === r) {
              null !== m && (m = m.next = {
                eventTime: y,
                lane: 0,
                tag: h.tag,
                payload: h.payload,
                callback: h.callback,
                next: null
              });
              a: {
                var n = a, t = h;
                r = b;
                y = c;
                switch (t.tag) {
                  case 1:
                    n = t.payload;
                    if ("function" === typeof n) {
                      q = n.call(y, q, r);
                      break a;
                    }
                    q = n;
                    break a;
                  case 3:
                    n.flags = n.flags & -65537 | 128;
                  case 0:
                    n = t.payload;
                    r = "function" === typeof n ? n.call(y, q, r) : n;
                    if (null === r || void 0 === r) break a;
                    q = A({}, q, r);
                    break a;
                  case 2:
                    jh = true;
                }
              }
              null !== h.callback && 0 !== h.lane && (a.flags |= 64, r = e.effects, null === r ? e.effects = [h] : r.push(h));
            } else y = { eventTime: y, lane: r, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, null === m ? (l = m = y, k = q) : m = m.next = y, g |= r;
            h = h.next;
            if (null === h) if (h = e.shared.pending, null === h) break;
            else r = h, h = r.next, r.next = null, e.lastBaseUpdate = r, e.shared.pending = null;
          } while (1);
          null === m && (k = q);
          e.baseState = k;
          e.firstBaseUpdate = l;
          e.lastBaseUpdate = m;
          b = e.shared.interleaved;
          if (null !== b) {
            e = b;
            do
              g |= e.lane, e = e.next;
            while (e !== b);
          } else null === f && (e.shared.lanes = 0);
          rh |= g;
          a.lanes = g;
          a.memoizedState = q;
        }
      }
      function sh(a, b, c) {
        a = b.effects;
        b.effects = null;
        if (null !== a) for (b = 0; b < a.length; b++) {
          var d = a[b], e = d.callback;
          if (null !== e) {
            d.callback = null;
            d = c;
            if ("function" !== typeof e) throw Error(p(191, e));
            e.call(d);
          }
        }
      }
      var th = {};
      var uh = Uf(th);
      var vh = Uf(th);
      var wh = Uf(th);
      function xh(a) {
        if (a === th) throw Error(p(174));
        return a;
      }
      function yh(a, b) {
        G(wh, b);
        G(vh, a);
        G(uh, th);
        a = b.nodeType;
        switch (a) {
          case 9:
          case 11:
            b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
            break;
          default:
            a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
        }
        E(uh);
        G(uh, b);
      }
      function zh() {
        E(uh);
        E(vh);
        E(wh);
      }
      function Ah(a) {
        xh(wh.current);
        var b = xh(uh.current);
        var c = lb(b, a.type);
        b !== c && (G(vh, a), G(uh, c));
      }
      function Bh(a) {
        vh.current === a && (E(uh), E(vh));
      }
      var L = Uf(0);
      function Ch(a) {
        for (var b = a; null !== b; ) {
          if (13 === b.tag) {
            var c = b.memoizedState;
            if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
          } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
            if (0 !== (b.flags & 128)) return b;
          } else if (null !== b.child) {
            b.child.return = b;
            b = b.child;
            continue;
          }
          if (b === a) break;
          for (; null === b.sibling; ) {
            if (null === b.return || b.return === a) return null;
            b = b.return;
          }
          b.sibling.return = b.return;
          b = b.sibling;
        }
        return null;
      }
      var Dh = [];
      function Eh() {
        for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
        Dh.length = 0;
      }
      var Fh = ua.ReactCurrentDispatcher;
      var Gh = ua.ReactCurrentBatchConfig;
      var Hh = 0;
      var M = null;
      var N = null;
      var O = null;
      var Ih = false;
      var Jh = false;
      var Kh = 0;
      var Lh = 0;
      function P() {
        throw Error(p(321));
      }
      function Mh(a, b) {
        if (null === b) return false;
        for (var c = 0; c < b.length && c < a.length; c++) if (!He(a[c], b[c])) return false;
        return true;
      }
      function Nh(a, b, c, d, e, f) {
        Hh = f;
        M = b;
        b.memoizedState = null;
        b.updateQueue = null;
        b.lanes = 0;
        Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
        a = c(d, e);
        if (Jh) {
          f = 0;
          do {
            Jh = false;
            Kh = 0;
            if (25 <= f) throw Error(p(301));
            f += 1;
            O = N = null;
            b.updateQueue = null;
            Fh.current = Qh;
            a = c(d, e);
          } while (Jh);
        }
        Fh.current = Rh;
        b = null !== N && null !== N.next;
        Hh = 0;
        O = N = M = null;
        Ih = false;
        if (b) throw Error(p(300));
        return a;
      }
      function Sh() {
        var a = 0 !== Kh;
        Kh = 0;
        return a;
      }
      function Th() {
        var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
        null === O ? M.memoizedState = O = a : O = O.next = a;
        return O;
      }
      function Uh() {
        if (null === N) {
          var a = M.alternate;
          a = null !== a ? a.memoizedState : null;
        } else a = N.next;
        var b = null === O ? M.memoizedState : O.next;
        if (null !== b) O = b, N = a;
        else {
          if (null === a) throw Error(p(310));
          N = a;
          a = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null };
          null === O ? M.memoizedState = O = a : O = O.next = a;
        }
        return O;
      }
      function Vh(a, b) {
        return "function" === typeof b ? b(a) : b;
      }
      function Wh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = N, e = d.baseQueue, f = c.pending;
        if (null !== f) {
          if (null !== e) {
            var g = e.next;
            e.next = f.next;
            f.next = g;
          }
          d.baseQueue = e = f;
          c.pending = null;
        }
        if (null !== e) {
          f = e.next;
          d = d.baseState;
          var h = g = null, k = null, l = f;
          do {
            var m = l.lane;
            if ((Hh & m) === m) null !== k && (k = k.next = { lane: 0, action: l.action, hasEagerState: l.hasEagerState, eagerState: l.eagerState, next: null }), d = l.hasEagerState ? l.eagerState : a(d, l.action);
            else {
              var q = {
                lane: m,
                action: l.action,
                hasEagerState: l.hasEagerState,
                eagerState: l.eagerState,
                next: null
              };
              null === k ? (h = k = q, g = d) : k = k.next = q;
              M.lanes |= m;
              rh |= m;
            }
            l = l.next;
          } while (null !== l && l !== f);
          null === k ? g = d : k.next = h;
          He(d, b.memoizedState) || (dh = true);
          b.memoizedState = d;
          b.baseState = g;
          b.baseQueue = k;
          c.lastRenderedState = d;
        }
        a = c.interleaved;
        if (null !== a) {
          e = a;
          do
            f = e.lane, M.lanes |= f, rh |= f, e = e.next;
          while (e !== a);
        } else null === e && (c.lanes = 0);
        return [b.memoizedState, c.dispatch];
      }
      function Xh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = c.dispatch, e = c.pending, f = b.memoizedState;
        if (null !== e) {
          c.pending = null;
          var g = e = e.next;
          do
            f = a(f, g.action), g = g.next;
          while (g !== e);
          He(f, b.memoizedState) || (dh = true);
          b.memoizedState = f;
          null === b.baseQueue && (b.baseState = f);
          c.lastRenderedState = f;
        }
        return [f, d];
      }
      function Yh() {
      }
      function Zh(a, b) {
        var c = M, d = Uh(), e = b(), f = !He(d.memoizedState, e);
        f && (d.memoizedState = e, dh = true);
        d = d.queue;
        $h(ai.bind(null, c, d, a), [a]);
        if (d.getSnapshot !== b || f || null !== O && O.memoizedState.tag & 1) {
          c.flags |= 2048;
          bi(9, ci.bind(null, c, d, e, b), void 0, null);
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(c, b, e);
        }
        return e;
      }
      function di(a, b, c) {
        a.flags |= 16384;
        a = { getSnapshot: b, value: c };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
      }
      function ci(a, b, c, d) {
        b.value = c;
        b.getSnapshot = d;
        ei(b) && fi(a);
      }
      function ai(a, b, c) {
        return c(function() {
          ei(b) && fi(a);
        });
      }
      function ei(a) {
        var b = a.getSnapshot;
        a = a.value;
        try {
          var c = b();
          return !He(a, c);
        } catch (d) {
          return true;
        }
      }
      function fi(a) {
        var b = ih(a, 1);
        null !== b && gi(b, a, 1, -1);
      }
      function hi(a) {
        var b = Th();
        "function" === typeof a && (a = a());
        b.memoizedState = b.baseState = a;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
        b.queue = a;
        a = a.dispatch = ii.bind(null, M, a);
        return [b.memoizedState, a];
      }
      function bi(a, b, c, d) {
        a = { tag: a, create: b, destroy: c, deps: d, next: null };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
        return a;
      }
      function ji() {
        return Uh().memoizedState;
      }
      function ki(a, b, c, d) {
        var e = Th();
        M.flags |= a;
        e.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
      }
      function li(a, b, c, d) {
        var e = Uh();
        d = void 0 === d ? null : d;
        var f = void 0;
        if (null !== N) {
          var g = N.memoizedState;
          f = g.destroy;
          if (null !== d && Mh(d, g.deps)) {
            e.memoizedState = bi(b, c, f, d);
            return;
          }
        }
        M.flags |= a;
        e.memoizedState = bi(1 | b, c, f, d);
      }
      function mi(a, b) {
        return ki(8390656, 8, a, b);
      }
      function $h(a, b) {
        return li(2048, 8, a, b);
      }
      function ni(a, b) {
        return li(4, 2, a, b);
      }
      function oi(a, b) {
        return li(4, 4, a, b);
      }
      function pi(a, b) {
        if ("function" === typeof b) return a = a(), b(a), function() {
          b(null);
        };
        if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
          b.current = null;
        };
      }
      function qi(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return li(4, 4, pi.bind(null, b, a), c);
      }
      function ri() {
      }
      function si(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        c.memoizedState = [a, b];
        return a;
      }
      function ti(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        a = a();
        c.memoizedState = [a, b];
        return a;
      }
      function ui(a, b, c) {
        if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
        He(c, b) || (c = yc(), M.lanes |= c, rh |= c, a.baseState = true);
        return b;
      }
      function vi(a, b) {
        var c = C;
        C = 0 !== c && 4 > c ? c : 4;
        a(true);
        var d = Gh.transition;
        Gh.transition = {};
        try {
          a(false), b();
        } finally {
          C = c, Gh.transition = d;
        }
      }
      function wi() {
        return Uh().memoizedState;
      }
      function xi(a, b, c) {
        var d = yi(a);
        c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, c);
        else if (c = hh(a, b, c, d), null !== c) {
          var e = R();
          gi(c, a, d, e);
          Bi(c, b, d);
        }
      }
      function ii(a, b, c) {
        var d = yi(a), e = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, e);
        else {
          var f = a.alternate;
          if (0 === a.lanes && (null === f || 0 === f.lanes) && (f = b.lastRenderedReducer, null !== f)) try {
            var g = b.lastRenderedState, h = f(g, c);
            e.hasEagerState = true;
            e.eagerState = h;
            if (He(h, g)) {
              var k = b.interleaved;
              null === k ? (e.next = e, gh(b)) : (e.next = k.next, k.next = e);
              b.interleaved = e;
              return;
            }
          } catch (l) {
          } finally {
          }
          c = hh(a, b, e, d);
          null !== c && (e = R(), gi(c, a, d, e), Bi(c, b, d));
        }
      }
      function zi(a) {
        var b = a.alternate;
        return a === M || null !== b && b === M;
      }
      function Ai(a, b) {
        Jh = Ih = true;
        var c = a.pending;
        null === c ? b.next = b : (b.next = c.next, c.next = b);
        a.pending = b;
      }
      function Bi(a, b, c) {
        if (0 !== (c & 4194240)) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      var Rh = { readContext: eh, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useInsertionEffect: P, useLayoutEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useMutableSource: P, useSyncExternalStore: P, useId: P, unstable_isNewReconciler: false };
      var Oh = { readContext: eh, useCallback: function(a, b) {
        Th().memoizedState = [a, void 0 === b ? null : b];
        return a;
      }, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return ki(
          4194308,
          4,
          pi.bind(null, b, a),
          c
        );
      }, useLayoutEffect: function(a, b) {
        return ki(4194308, 4, a, b);
      }, useInsertionEffect: function(a, b) {
        return ki(4, 2, a, b);
      }, useMemo: function(a, b) {
        var c = Th();
        b = void 0 === b ? null : b;
        a = a();
        c.memoizedState = [a, b];
        return a;
      }, useReducer: function(a, b, c) {
        var d = Th();
        b = void 0 !== c ? c(b) : b;
        d.memoizedState = d.baseState = b;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
        d.queue = a;
        a = a.dispatch = xi.bind(null, M, a);
        return [d.memoizedState, a];
      }, useRef: function(a) {
        var b = Th();
        a = { current: a };
        return b.memoizedState = a;
      }, useState: hi, useDebugValue: ri, useDeferredValue: function(a) {
        return Th().memoizedState = a;
      }, useTransition: function() {
        var a = hi(false), b = a[0];
        a = vi.bind(null, a[1]);
        Th().memoizedState = a;
        return [b, a];
      }, useMutableSource: function() {
      }, useSyncExternalStore: function(a, b, c) {
        var d = M, e = Th();
        if (I) {
          if (void 0 === c) throw Error(p(407));
          c = c();
        } else {
          c = b();
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(d, b, c);
        }
        e.memoizedState = c;
        var f = { value: c, getSnapshot: b };
        e.queue = f;
        mi(ai.bind(
          null,
          d,
          f,
          a
        ), [a]);
        d.flags |= 2048;
        bi(9, ci.bind(null, d, f, c, b), void 0, null);
        return c;
      }, useId: function() {
        var a = Th(), b = Q.identifierPrefix;
        if (I) {
          var c = sg;
          var d = rg;
          c = (d & ~(1 << 32 - oc(d) - 1)).toString(32) + c;
          b = ":" + b + "R" + c;
          c = Kh++;
          0 < c && (b += "H" + c.toString(32));
          b += ":";
        } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
        return a.memoizedState = b;
      }, unstable_isNewReconciler: false };
      var Ph = {
        readContext: eh,
        useCallback: si,
        useContext: eh,
        useEffect: $h,
        useImperativeHandle: qi,
        useInsertionEffect: ni,
        useLayoutEffect: oi,
        useMemo: ti,
        useReducer: Wh,
        useRef: ji,
        useState: function() {
          return Wh(Vh);
        },
        useDebugValue: ri,
        useDeferredValue: function(a) {
          var b = Uh();
          return ui(b, N.memoizedState, a);
        },
        useTransition: function() {
          var a = Wh(Vh)[0], b = Uh().memoizedState;
          return [a, b];
        },
        useMutableSource: Yh,
        useSyncExternalStore: Zh,
        useId: wi,
        unstable_isNewReconciler: false
      };
      var Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
        return Xh(Vh);
      }, useDebugValue: ri, useDeferredValue: function(a) {
        var b = Uh();
        return null === N ? b.memoizedState = a : ui(b, N.memoizedState, a);
      }, useTransition: function() {
        var a = Xh(Vh)[0], b = Uh().memoizedState;
        return [a, b];
      }, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
      function Ci(a, b) {
        if (a && a.defaultProps) {
          b = A({}, b);
          a = a.defaultProps;
          for (var c in a) void 0 === b[c] && (b[c] = a[c]);
          return b;
        }
        return b;
      }
      function Di(a, b, c, d) {
        b = a.memoizedState;
        c = c(d, b);
        c = null === c || void 0 === c ? b : A({}, b, c);
        a.memoizedState = c;
        0 === a.lanes && (a.updateQueue.baseState = c);
      }
      var Ei = { isMounted: function(a) {
        return (a = a._reactInternals) ? Vb(a) === a : false;
      }, enqueueSetState: function(a, b, c) {
        a = a._reactInternals;
        var d = R(), e = yi(a), f = mh(d, e);
        f.payload = b;
        void 0 !== c && null !== c && (f.callback = c);
        b = nh(a, f, e);
        null !== b && (gi(b, a, e, d), oh(b, a, e));
      }, enqueueReplaceState: function(a, b, c) {
        a = a._reactInternals;
        var d = R(), e = yi(a), f = mh(d, e);
        f.tag = 1;
        f.payload = b;
        void 0 !== c && null !== c && (f.callback = c);
        b = nh(a, f, e);
        null !== b && (gi(b, a, e, d), oh(b, a, e));
      }, enqueueForceUpdate: function(a, b) {
        a = a._reactInternals;
        var c = R(), d = yi(a), e = mh(c, d);
        e.tag = 2;
        void 0 !== b && null !== b && (e.callback = b);
        b = nh(a, e, d);
        null !== b && (gi(b, a, d, c), oh(b, a, d));
      } };
      function Fi(a, b, c, d, e, f, g) {
        a = a.stateNode;
        return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie(c, d) || !Ie(e, f) : true;
      }
      function Gi(a, b, c) {
        var d = false, e = Vf;
        var f = b.contextType;
        "object" === typeof f && null !== f ? f = eh(f) : (e = Zf(b) ? Xf : H2.current, d = b.contextTypes, f = (d = null !== d && void 0 !== d) ? Yf(a, e) : Vf);
        b = new b(c, f);
        a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
        b.updater = Ei;
        a.stateNode = b;
        b._reactInternals = a;
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e, a.__reactInternalMemoizedMaskedChildContext = f);
        return b;
      }
      function Hi(a, b, c, d) {
        a = b.state;
        "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
        "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
        b.state !== a && Ei.enqueueReplaceState(b, b.state, null);
      }
      function Ii(a, b, c, d) {
        var e = a.stateNode;
        e.props = c;
        e.state = a.memoizedState;
        e.refs = {};
        kh(a);
        var f = b.contextType;
        "object" === typeof f && null !== f ? e.context = eh(f) : (f = Zf(b) ? Xf : H2.current, e.context = Yf(a, f));
        e.state = a.memoizedState;
        f = b.getDerivedStateFromProps;
        "function" === typeof f && (Di(a, b, f, c), e.state = a.memoizedState);
        "function" === typeof b.getDerivedStateFromProps || "function" === typeof e.getSnapshotBeforeUpdate || "function" !== typeof e.UNSAFE_componentWillMount && "function" !== typeof e.componentWillMount || (b = e.state, "function" === typeof e.componentWillMount && e.componentWillMount(), "function" === typeof e.UNSAFE_componentWillMount && e.UNSAFE_componentWillMount(), b !== e.state && Ei.enqueueReplaceState(e, e.state, null), qh(a, c, e, d), e.state = a.memoizedState);
        "function" === typeof e.componentDidMount && (a.flags |= 4194308);
      }
      function Ji(a, b) {
        try {
          var c = "", d = b;
          do
            c += Pa(d), d = d.return;
          while (d);
          var e = c;
        } catch (f) {
          e = "\nError generating stack: " + f.message + "\n" + f.stack;
        }
        return { value: a, source: b, stack: e, digest: null };
      }
      function Ki(a, b, c) {
        return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
      }
      function Li(a, b) {
        try {
          console.error(b.value);
        } catch (c) {
          setTimeout(function() {
            throw c;
          });
        }
      }
      var Mi = "function" === typeof WeakMap ? WeakMap : Map;
      function Ni(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        c.payload = { element: null };
        var d = b.value;
        c.callback = function() {
          Oi || (Oi = true, Pi = d);
          Li(a, b);
        };
        return c;
      }
      function Qi(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        var d = a.type.getDerivedStateFromError;
        if ("function" === typeof d) {
          var e = b.value;
          c.payload = function() {
            return d(e);
          };
          c.callback = function() {
            Li(a, b);
          };
        }
        var f = a.stateNode;
        null !== f && "function" === typeof f.componentDidCatch && (c.callback = function() {
          Li(a, b);
          "function" !== typeof d && (null === Ri ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
          var c2 = b.stack;
          this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
        });
        return c;
      }
      function Si(a, b, c) {
        var d = a.pingCache;
        if (null === d) {
          d = a.pingCache = new Mi();
          var e = /* @__PURE__ */ new Set();
          d.set(b, e);
        } else e = d.get(b), void 0 === e && (e = /* @__PURE__ */ new Set(), d.set(b, e));
        e.has(c) || (e.add(c), a = Ti.bind(null, a, b, c), b.then(a, a));
      }
      function Ui(a) {
        do {
          var b;
          if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
          if (b) return a;
          a = a.return;
        } while (null !== a);
        return null;
      }
      function Vi(a, b, c, d, e) {
        if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
        a.flags |= 65536;
        a.lanes = e;
        return a;
      }
      var Wi = ua.ReactCurrentOwner;
      var dh = false;
      function Xi(a, b, c, d) {
        b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
      }
      function Yi(a, b, c, d, e) {
        c = c.render;
        var f = b.ref;
        ch(b, e);
        d = Nh(a, b, c, d, f, e);
        c = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
        I && c && vg(b);
        b.flags |= 1;
        Xi(a, b, d, e);
        return b.child;
      }
      function $i(a, b, c, d, e) {
        if (null === a) {
          var f = c.type;
          if ("function" === typeof f && !aj(f) && void 0 === f.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f, bj(a, b, f, d, e);
          a = Rg(c.type, null, d, b, b.mode, e);
          a.ref = b.ref;
          a.return = b;
          return b.child = a;
        }
        f = a.child;
        if (0 === (a.lanes & e)) {
          var g = f.memoizedProps;
          c = c.compare;
          c = null !== c ? c : Ie;
          if (c(g, d) && a.ref === b.ref) return Zi(a, b, e);
        }
        b.flags |= 1;
        a = Pg(f, d);
        a.ref = b.ref;
        a.return = b;
        return b.child = a;
      }
      function bj(a, b, c, d, e) {
        if (null !== a) {
          var f = a.memoizedProps;
          if (Ie(f, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f, 0 !== (a.lanes & e)) 0 !== (a.flags & 131072) && (dh = true);
          else return b.lanes = a.lanes, Zi(a, b, e);
        }
        return cj(a, b, c, d, e);
      }
      function dj(a, b, c) {
        var d = b.pendingProps, e = d.children, f = null !== a ? a.memoizedState : null;
        if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G(ej, fj), fj |= c;
        else {
          if (0 === (c & 1073741824)) return a = null !== f ? f.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G(ej, fj), fj |= a, null;
          b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
          d = null !== f ? f.baseLanes : c;
          G(ej, fj);
          fj |= d;
        }
        else null !== f ? (d = f.baseLanes | c, b.memoizedState = null) : d = c, G(ej, fj), fj |= d;
        Xi(a, b, e, c);
        return b.child;
      }
      function gj(a, b) {
        var c = b.ref;
        if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
      }
      function cj(a, b, c, d, e) {
        var f = Zf(c) ? Xf : H2.current;
        f = Yf(b, f);
        ch(b, e);
        c = Nh(a, b, c, d, f, e);
        d = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
        I && d && vg(b);
        b.flags |= 1;
        Xi(a, b, c, e);
        return b.child;
      }
      function hj(a, b, c, d, e) {
        if (Zf(c)) {
          var f = true;
          cg(b);
        } else f = false;
        ch(b, e);
        if (null === b.stateNode) ij(a, b), Gi(b, c, d), Ii(b, c, d, e), d = true;
        else if (null === a) {
          var g = b.stateNode, h = b.memoizedProps;
          g.props = h;
          var k = g.context, l = c.contextType;
          "object" === typeof l && null !== l ? l = eh(l) : (l = Zf(c) ? Xf : H2.current, l = Yf(b, l));
          var m = c.getDerivedStateFromProps, q = "function" === typeof m || "function" === typeof g.getSnapshotBeforeUpdate;
          q || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k !== l) && Hi(b, g, d, l);
          jh = false;
          var r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e);
          k = b.memoizedState;
          h !== d || r !== k || Wf.current || jh ? ("function" === typeof m && (Di(b, c, m, d), k = b.memoizedState), (h = jh || Fi(b, c, h, d, r, k, l)) ? (q || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k), g.props = d, g.state = k, g.context = l, d = h) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
        } else {
          g = b.stateNode;
          lh(a, b);
          h = b.memoizedProps;
          l = b.type === b.elementType ? h : Ci(b.type, h);
          g.props = l;
          q = b.pendingProps;
          r = g.context;
          k = c.contextType;
          "object" === typeof k && null !== k ? k = eh(k) : (k = Zf(c) ? Xf : H2.current, k = Yf(b, k));
          var y = c.getDerivedStateFromProps;
          (m = "function" === typeof y || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== q || r !== k) && Hi(b, g, d, k);
          jh = false;
          r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e);
          var n = b.memoizedState;
          h !== q || r !== n || Wf.current || jh ? ("function" === typeof y && (Di(b, c, y, d), n = b.memoizedState), (l = jh || Fi(b, c, l, d, r, n, k) || false) ? (m || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n, k), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n, k)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n), g.props = d, g.state = n, g.context = k, d = l) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), d = false);
        }
        return jj(a, b, c, d, f, e);
      }
      function jj(a, b, c, d, e, f) {
        gj(a, b);
        var g = 0 !== (b.flags & 128);
        if (!d && !g) return e && dg(b, c, false), Zi(a, b, f);
        d = b.stateNode;
        Wi.current = b;
        var h = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
        b.flags |= 1;
        null !== a && g ? (b.child = Ug(b, a.child, null, f), b.child = Ug(b, null, h, f)) : Xi(a, b, h, f);
        b.memoizedState = d.state;
        e && dg(b, c, true);
        return b.child;
      }
      function kj(a) {
        var b = a.stateNode;
        b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
        yh(a, b.containerInfo);
      }
      function lj(a, b, c, d, e) {
        Ig();
        Jg(e);
        b.flags |= 256;
        Xi(a, b, c, d);
        return b.child;
      }
      var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
      function nj(a) {
        return { baseLanes: a, cachePool: null, transitions: null };
      }
      function oj(a, b, c) {
        var d = b.pendingProps, e = L.current, f = false, g = 0 !== (b.flags & 128), h;
        (h = g) || (h = null !== a && null === a.memoizedState ? false : 0 !== (e & 2));
        if (h) f = true, b.flags &= -129;
        else if (null === a || null !== a.memoizedState) e |= 1;
        G(L, e & 1);
        if (null === a) {
          Eg(b);
          a = b.memoizedState;
          if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
          g = d.children;
          a = d.fallback;
          return f ? (d = b.mode, f = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f ? (f.childLanes = 0, f.pendingProps = g) : f = pj(g, d, 0, null), a = Tg(a, d, c, null), f.return = b, a.return = b, f.sibling = a, b.child = f, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
        }
        e = a.memoizedState;
        if (null !== e && (h = e.dehydrated, null !== h)) return rj(a, b, g, d, h, e, c);
        if (f) {
          f = d.fallback;
          g = b.mode;
          e = a.child;
          h = e.sibling;
          var k = { mode: "hidden", children: d.children };
          0 === (g & 1) && b.child !== e ? (d = b.child, d.childLanes = 0, d.pendingProps = k, b.deletions = null) : (d = Pg(e, k), d.subtreeFlags = e.subtreeFlags & 14680064);
          null !== h ? f = Pg(h, f) : (f = Tg(f, g, c, null), f.flags |= 2);
          f.return = b;
          d.return = b;
          d.sibling = f;
          b.child = d;
          d = f;
          f = b.child;
          g = a.child.memoizedState;
          g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
          f.memoizedState = g;
          f.childLanes = a.childLanes & ~c;
          b.memoizedState = mj;
          return d;
        }
        f = a.child;
        a = f.sibling;
        d = Pg(f, { mode: "visible", children: d.children });
        0 === (b.mode & 1) && (d.lanes = c);
        d.return = b;
        d.sibling = null;
        null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
        b.child = d;
        b.memoizedState = null;
        return d;
      }
      function qj(a, b) {
        b = pj({ mode: "visible", children: b }, a.mode, 0, null);
        b.return = a;
        return a.child = b;
      }
      function sj(a, b, c, d) {
        null !== d && Jg(d);
        Ug(b, a.child, null, c);
        a = qj(b, b.pendingProps.children);
        a.flags |= 2;
        b.memoizedState = null;
        return a;
      }
      function rj(a, b, c, d, e, f, g) {
        if (c) {
          if (b.flags & 256) return b.flags &= -257, d = Ki(Error(p(422))), sj(a, b, g, d);
          if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
          f = d.fallback;
          e = b.mode;
          d = pj({ mode: "visible", children: d.children }, e, 0, null);
          f = Tg(f, e, g, null);
          f.flags |= 2;
          d.return = b;
          f.return = b;
          d.sibling = f;
          b.child = d;
          0 !== (b.mode & 1) && Ug(b, a.child, null, g);
          b.child.memoizedState = nj(g);
          b.memoizedState = mj;
          return f;
        }
        if (0 === (b.mode & 1)) return sj(a, b, g, null);
        if ("$!" === e.data) {
          d = e.nextSibling && e.nextSibling.dataset;
          if (d) var h = d.dgst;
          d = h;
          f = Error(p(419));
          d = Ki(f, d, void 0);
          return sj(a, b, g, d);
        }
        h = 0 !== (g & a.childLanes);
        if (dh || h) {
          d = Q;
          if (null !== d) {
            switch (g & -g) {
              case 4:
                e = 2;
                break;
              case 16:
                e = 8;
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
                e = 32;
                break;
              case 536870912:
                e = 268435456;
                break;
              default:
                e = 0;
            }
            e = 0 !== (e & (d.suspendedLanes | g)) ? 0 : e;
            0 !== e && e !== f.retryLane && (f.retryLane = e, ih(a, e), gi(d, a, e, -1));
          }
          tj();
          d = Ki(Error(p(421)));
          return sj(a, b, g, d);
        }
        if ("$?" === e.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e._reactRetry = b, null;
        a = f.treeContext;
        yg = Lf(e.nextSibling);
        xg = b;
        I = true;
        zg = null;
        null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
        b = qj(b, d.children);
        b.flags |= 4096;
        return b;
      }
      function vj(a, b, c) {
        a.lanes |= b;
        var d = a.alternate;
        null !== d && (d.lanes |= b);
        bh(a.return, b, c);
      }
      function wj(a, b, c, d, e) {
        var f = a.memoizedState;
        null === f ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e } : (f.isBackwards = b, f.rendering = null, f.renderingStartTime = 0, f.last = d, f.tail = c, f.tailMode = e);
      }
      function xj(a, b, c) {
        var d = b.pendingProps, e = d.revealOrder, f = d.tail;
        Xi(a, b, d.children, c);
        d = L.current;
        if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
        else {
          if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
            if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
            else if (19 === a.tag) vj(a, c, b);
            else if (null !== a.child) {
              a.child.return = a;
              a = a.child;
              continue;
            }
            if (a === b) break a;
            for (; null === a.sibling; ) {
              if (null === a.return || a.return === b) break a;
              a = a.return;
            }
            a.sibling.return = a.return;
            a = a.sibling;
          }
          d &= 1;
        }
        G(L, d);
        if (0 === (b.mode & 1)) b.memoizedState = null;
        else switch (e) {
          case "forwards":
            c = b.child;
            for (e = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e = c), c = c.sibling;
            c = e;
            null === c ? (e = b.child, b.child = null) : (e = c.sibling, c.sibling = null);
            wj(b, false, e, c, f);
            break;
          case "backwards":
            c = null;
            e = b.child;
            for (b.child = null; null !== e; ) {
              a = e.alternate;
              if (null !== a && null === Ch(a)) {
                b.child = e;
                break;
              }
              a = e.sibling;
              e.sibling = c;
              c = e;
              e = a;
            }
            wj(b, true, c, null, f);
            break;
          case "together":
            wj(b, false, null, null, void 0);
            break;
          default:
            b.memoizedState = null;
        }
        return b.child;
      }
      function ij(a, b) {
        0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
      }
      function Zi(a, b, c) {
        null !== a && (b.dependencies = a.dependencies);
        rh |= b.lanes;
        if (0 === (c & b.childLanes)) return null;
        if (null !== a && b.child !== a.child) throw Error(p(153));
        if (null !== b.child) {
          a = b.child;
          c = Pg(a, a.pendingProps);
          b.child = c;
          for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
          c.sibling = null;
        }
        return b.child;
      }
      function yj(a, b, c) {
        switch (b.tag) {
          case 3:
            kj(b);
            Ig();
            break;
          case 5:
            Ah(b);
            break;
          case 1:
            Zf(b.type) && cg(b);
            break;
          case 4:
            yh(b, b.stateNode.containerInfo);
            break;
          case 10:
            var d = b.type._context, e = b.memoizedProps.value;
            G(Wg, d._currentValue);
            d._currentValue = e;
            break;
          case 13:
            d = b.memoizedState;
            if (null !== d) {
              if (null !== d.dehydrated) return G(L, L.current & 1), b.flags |= 128, null;
              if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
              G(L, L.current & 1);
              a = Zi(a, b, c);
              return null !== a ? a.sibling : null;
            }
            G(L, L.current & 1);
            break;
          case 19:
            d = 0 !== (c & b.childLanes);
            if (0 !== (a.flags & 128)) {
              if (d) return xj(a, b, c);
              b.flags |= 128;
            }
            e = b.memoizedState;
            null !== e && (e.rendering = null, e.tail = null, e.lastEffect = null);
            G(L, L.current);
            if (d) break;
            else return null;
          case 22:
          case 23:
            return b.lanes = 0, dj(a, b, c);
        }
        return Zi(a, b, c);
      }
      var zj;
      var Aj;
      var Bj;
      var Cj;
      zj = function(a, b) {
        for (var c = b.child; null !== c; ) {
          if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
          else if (4 !== c.tag && null !== c.child) {
            c.child.return = c;
            c = c.child;
            continue;
          }
          if (c === b) break;
          for (; null === c.sibling; ) {
            if (null === c.return || c.return === b) return;
            c = c.return;
          }
          c.sibling.return = c.return;
          c = c.sibling;
        }
      };
      Aj = function() {
      };
      Bj = function(a, b, c, d) {
        var e = a.memoizedProps;
        if (e !== d) {
          a = b.stateNode;
          xh(uh.current);
          var f = null;
          switch (c) {
            case "input":
              e = Ya(a, e);
              d = Ya(a, d);
              f = [];
              break;
            case "select":
              e = A({}, e, { value: void 0 });
              d = A({}, d, { value: void 0 });
              f = [];
              break;
            case "textarea":
              e = gb(a, e);
              d = gb(a, d);
              f = [];
              break;
            default:
              "function" !== typeof e.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
          }
          ub(c, d);
          var g;
          c = null;
          for (l in e) if (!d.hasOwnProperty(l) && e.hasOwnProperty(l) && null != e[l]) if ("style" === l) {
            var h = e[l];
            for (g in h) h.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
          } else "dangerouslySetInnerHTML" !== l && "children" !== l && "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && "autoFocus" !== l && (ea.hasOwnProperty(l) ? f || (f = []) : (f = f || []).push(l, null));
          for (l in d) {
            var k = d[l];
            h = null != e ? e[l] : void 0;
            if (d.hasOwnProperty(l) && k !== h && (null != k || null != h)) if ("style" === l) if (h) {
              for (g in h) !h.hasOwnProperty(g) || k && k.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
              for (g in k) k.hasOwnProperty(g) && h[g] !== k[g] && (c || (c = {}), c[g] = k[g]);
            } else c || (f || (f = []), f.push(
              l,
              c
            )), c = k;
            else "dangerouslySetInnerHTML" === l ? (k = k ? k.__html : void 0, h = h ? h.__html : void 0, null != k && h !== k && (f = f || []).push(l, k)) : "children" === l ? "string" !== typeof k && "number" !== typeof k || (f = f || []).push(l, "" + k) : "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && (ea.hasOwnProperty(l) ? (null != k && "onScroll" === l && D("scroll", a), f || h === k || (f = [])) : (f = f || []).push(l, k));
          }
          c && (f = f || []).push("style", c);
          var l = f;
          if (b.updateQueue = l) b.flags |= 4;
        }
      };
      Cj = function(a, b, c, d) {
        c !== d && (b.flags |= 4);
      };
      function Dj(a, b) {
        if (!I) switch (a.tailMode) {
          case "hidden":
            b = a.tail;
            for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
            null === c ? a.tail = null : c.sibling = null;
            break;
          case "collapsed":
            c = a.tail;
            for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
            null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
        }
      }
      function S(a) {
        var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
        if (b) for (var e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags & 14680064, d |= e.flags & 14680064, e.return = a, e = e.sibling;
        else for (e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags, d |= e.flags, e.return = a, e = e.sibling;
        a.subtreeFlags |= d;
        a.childLanes = c;
        return b;
      }
      function Ej(a, b, c) {
        var d = b.pendingProps;
        wg(b);
        switch (b.tag) {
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
            return S(b), null;
          case 1:
            return Zf(b.type) && $f(), S(b), null;
          case 3:
            d = b.stateNode;
            zh();
            E(Wf);
            E(H2);
            Eh();
            d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
            if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
            Aj(a, b);
            S(b);
            return null;
          case 5:
            Bh(b);
            var e = xh(wh.current);
            c = b.type;
            if (null !== a && null != b.stateNode) Bj(a, b, c, d, e), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            else {
              if (!d) {
                if (null === b.stateNode) throw Error(p(166));
                S(b);
                return null;
              }
              a = xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.type;
                var f = b.memoizedProps;
                d[Of] = b;
                d[Pf] = f;
                a = 0 !== (b.mode & 1);
                switch (c) {
                  case "dialog":
                    D("cancel", d);
                    D("close", d);
                    break;
                  case "iframe":
                  case "object":
                  case "embed":
                    D("load", d);
                    break;
                  case "video":
                  case "audio":
                    for (e = 0; e < lf.length; e++) D(lf[e], d);
                    break;
                  case "source":
                    D("error", d);
                    break;
                  case "img":
                  case "image":
                  case "link":
                    D(
                      "error",
                      d
                    );
                    D("load", d);
                    break;
                  case "details":
                    D("toggle", d);
                    break;
                  case "input":
                    Za(d, f);
                    D("invalid", d);
                    break;
                  case "select":
                    d._wrapperState = { wasMultiple: !!f.multiple };
                    D("invalid", d);
                    break;
                  case "textarea":
                    hb(d, f), D("invalid", d);
                }
                ub(c, f);
                e = null;
                for (var g in f) if (f.hasOwnProperty(g)) {
                  var h = f[g];
                  "children" === g ? "string" === typeof h ? d.textContent !== h && (true !== f.suppressHydrationWarning && Af(d.textContent, h, a), e = ["children", h]) : "number" === typeof h && d.textContent !== "" + h && (true !== f.suppressHydrationWarning && Af(
                    d.textContent,
                    h,
                    a
                  ), e = ["children", "" + h]) : ea.hasOwnProperty(g) && null != h && "onScroll" === g && D("scroll", d);
                }
                switch (c) {
                  case "input":
                    Va(d);
                    db(d, f, true);
                    break;
                  case "textarea":
                    Va(d);
                    jb(d);
                    break;
                  case "select":
                  case "option":
                    break;
                  default:
                    "function" === typeof f.onClick && (d.onclick = Bf);
                }
                d = e;
                b.updateQueue = d;
                null !== d && (b.flags |= 4);
              } else {
                g = 9 === e.nodeType ? e : e.ownerDocument;
                "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
                "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
                a[Of] = b;
                a[Pf] = d;
                zj(a, b, false, false);
                b.stateNode = a;
                a: {
                  g = vb(c, d);
                  switch (c) {
                    case "dialog":
                      D("cancel", a);
                      D("close", a);
                      e = d;
                      break;
                    case "iframe":
                    case "object":
                    case "embed":
                      D("load", a);
                      e = d;
                      break;
                    case "video":
                    case "audio":
                      for (e = 0; e < lf.length; e++) D(lf[e], a);
                      e = d;
                      break;
                    case "source":
                      D("error", a);
                      e = d;
                      break;
                    case "img":
                    case "image":
                    case "link":
                      D(
                        "error",
                        a
                      );
                      D("load", a);
                      e = d;
                      break;
                    case "details":
                      D("toggle", a);
                      e = d;
                      break;
                    case "input":
                      Za(a, d);
                      e = Ya(a, d);
                      D("invalid", a);
                      break;
                    case "option":
                      e = d;
                      break;
                    case "select":
                      a._wrapperState = { wasMultiple: !!d.multiple };
                      e = A({}, d, { value: void 0 });
                      D("invalid", a);
                      break;
                    case "textarea":
                      hb(a, d);
                      e = gb(a, d);
                      D("invalid", a);
                      break;
                    default:
                      e = d;
                  }
                  ub(c, e);
                  h = e;
                  for (f in h) if (h.hasOwnProperty(f)) {
                    var k = h[f];
                    "style" === f ? sb(a, k) : "dangerouslySetInnerHTML" === f ? (k = k ? k.__html : void 0, null != k && nb(a, k)) : "children" === f ? "string" === typeof k ? ("textarea" !== c || "" !== k) && ob(a, k) : "number" === typeof k && ob(a, "" + k) : "suppressContentEditableWarning" !== f && "suppressHydrationWarning" !== f && "autoFocus" !== f && (ea.hasOwnProperty(f) ? null != k && "onScroll" === f && D("scroll", a) : null != k && ta(a, f, k, g));
                  }
                  switch (c) {
                    case "input":
                      Va(a);
                      db(a, d, false);
                      break;
                    case "textarea":
                      Va(a);
                      jb(a);
                      break;
                    case "option":
                      null != d.value && a.setAttribute("value", "" + Sa(d.value));
                      break;
                    case "select":
                      a.multiple = !!d.multiple;
                      f = d.value;
                      null != f ? fb(a, !!d.multiple, f, false) : null != d.defaultValue && fb(
                        a,
                        !!d.multiple,
                        d.defaultValue,
                        true
                      );
                      break;
                    default:
                      "function" === typeof e.onClick && (a.onclick = Bf);
                  }
                  switch (c) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      d = !!d.autoFocus;
                      break a;
                    case "img":
                      d = true;
                      break a;
                    default:
                      d = false;
                  }
                }
                d && (b.flags |= 4);
              }
              null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            }
            S(b);
            return null;
          case 6:
            if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
            else {
              if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
              c = xh(wh.current);
              xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.memoizedProps;
                d[Of] = b;
                if (f = d.nodeValue !== c) {
                  if (a = xg, null !== a) switch (a.tag) {
                    case 3:
                      Af(d.nodeValue, c, 0 !== (a.mode & 1));
                      break;
                    case 5:
                      true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
                  }
                }
                f && (b.flags |= 4);
              } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
            }
            S(b);
            return null;
          case 13:
            E(L);
            d = b.memoizedState;
            if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
              if (I && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f = false;
              else if (f = Gg(b), null !== d && null !== d.dehydrated) {
                if (null === a) {
                  if (!f) throw Error(p(318));
                  f = b.memoizedState;
                  f = null !== f ? f.dehydrated : null;
                  if (!f) throw Error(p(317));
                  f[Of] = b;
                } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
                S(b);
                f = false;
              } else null !== zg && (Fj(zg), zg = null), f = true;
              if (!f) return b.flags & 65536 ? b : null;
            }
            if (0 !== (b.flags & 128)) return b.lanes = c, b;
            d = null !== d;
            d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L.current & 1) ? 0 === T && (T = 3) : tj()));
            null !== b.updateQueue && (b.flags |= 4);
            S(b);
            return null;
          case 4:
            return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S(b), null;
          case 10:
            return ah(b.type._context), S(b), null;
          case 17:
            return Zf(b.type) && $f(), S(b), null;
          case 19:
            E(L);
            f = b.memoizedState;
            if (null === f) return S(b), null;
            d = 0 !== (b.flags & 128);
            g = f.rendering;
            if (null === g) if (d) Dj(f, false);
            else {
              if (0 !== T || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
                g = Ch(a);
                if (null !== g) {
                  b.flags |= 128;
                  Dj(f, false);
                  d = g.updateQueue;
                  null !== d && (b.updateQueue = d, b.flags |= 4);
                  b.subtreeFlags = 0;
                  d = c;
                  for (c = b.child; null !== c; ) f = c, a = d, f.flags &= 14680066, g = f.alternate, null === g ? (f.childLanes = 0, f.lanes = a, f.child = null, f.subtreeFlags = 0, f.memoizedProps = null, f.memoizedState = null, f.updateQueue = null, f.dependencies = null, f.stateNode = null) : (f.childLanes = g.childLanes, f.lanes = g.lanes, f.child = g.child, f.subtreeFlags = 0, f.deletions = null, f.memoizedProps = g.memoizedProps, f.memoizedState = g.memoizedState, f.updateQueue = g.updateQueue, f.type = g.type, a = g.dependencies, f.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
                  G(L, L.current & 1 | 2);
                  return b.child;
                }
                a = a.sibling;
              }
              null !== f.tail && B() > Gj && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
            }
            else {
              if (!d) if (a = Ch(g), null !== a) {
                if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f, true), null === f.tail && "hidden" === f.tailMode && !g.alternate && !I) return S(b), null;
              } else 2 * B() - f.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
              f.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f.last, null !== c ? c.sibling = g : b.child = g, f.last = g);
            }
            if (null !== f.tail) return b = f.tail, f.rendering = b, f.tail = b.sibling, f.renderingStartTime = B(), b.sibling = null, c = L.current, G(L, d ? c & 1 | 2 : c & 1), b;
            S(b);
            return null;
          case 22:
          case 23:
            return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S(b), null;
          case 24:
            return null;
          case 25:
            return null;
        }
        throw Error(p(156, b.tag));
      }
      function Ij(a, b) {
        wg(b);
        switch (b.tag) {
          case 1:
            return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 3:
            return zh(), E(Wf), E(H2), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
          case 5:
            return Bh(b), null;
          case 13:
            E(L);
            a = b.memoizedState;
            if (null !== a && null !== a.dehydrated) {
              if (null === b.alternate) throw Error(p(340));
              Ig();
            }
            a = b.flags;
            return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 19:
            return E(L), null;
          case 4:
            return zh(), null;
          case 10:
            return ah(b.type._context), null;
          case 22:
          case 23:
            return Hj(), null;
          case 24:
            return null;
          default:
            return null;
        }
      }
      var Jj = false;
      var U = false;
      var Kj = "function" === typeof WeakSet ? WeakSet : Set;
      var V = null;
      function Lj(a, b) {
        var c = a.ref;
        if (null !== c) if ("function" === typeof c) try {
          c(null);
        } catch (d) {
          W2(a, b, d);
        }
        else c.current = null;
      }
      function Mj(a, b, c) {
        try {
          c();
        } catch (d) {
          W2(a, b, d);
        }
      }
      var Nj = false;
      function Oj(a, b) {
        Cf = dd;
        a = Me();
        if (Ne(a)) {
          if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
          else a: {
            c = (c = a.ownerDocument) && c.defaultView || window;
            var d = c.getSelection && c.getSelection();
            if (d && 0 !== d.rangeCount) {
              c = d.anchorNode;
              var e = d.anchorOffset, f = d.focusNode;
              d = d.focusOffset;
              try {
                c.nodeType, f.nodeType;
              } catch (F) {
                c = null;
                break a;
              }
              var g = 0, h = -1, k = -1, l = 0, m = 0, q = a, r = null;
              b: for (; ; ) {
                for (var y; ; ) {
                  q !== c || 0 !== e && 3 !== q.nodeType || (h = g + e);
                  q !== f || 0 !== d && 3 !== q.nodeType || (k = g + d);
                  3 === q.nodeType && (g += q.nodeValue.length);
                  if (null === (y = q.firstChild)) break;
                  r = q;
                  q = y;
                }
                for (; ; ) {
                  if (q === a) break b;
                  r === c && ++l === e && (h = g);
                  r === f && ++m === d && (k = g);
                  if (null !== (y = q.nextSibling)) break;
                  q = r;
                  r = q.parentNode;
                }
                q = y;
              }
              c = -1 === h || -1 === k ? null : { start: h, end: k };
            } else c = null;
          }
          c = c || { start: 0, end: 0 };
        } else c = null;
        Df = { focusedElem: a, selectionRange: c };
        dd = false;
        for (V = b; null !== V; ) if (b = V, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V = a;
        else for (; null !== V; ) {
          b = V;
          try {
            var n = b.alternate;
            if (0 !== (b.flags & 1024)) switch (b.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (null !== n) {
                  var t = n.memoizedProps, J = n.memoizedState, x = b.stateNode, w = x.getSnapshotBeforeUpdate(b.elementType === b.type ? t : Ci(b.type, t), J);
                  x.__reactInternalSnapshotBeforeUpdate = w;
                }
                break;
              case 3:
                var u = b.stateNode.containerInfo;
                1 === u.nodeType ? u.textContent = "" : 9 === u.nodeType && u.documentElement && u.removeChild(u.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(p(163));
            }
          } catch (F) {
            W2(b, b.return, F);
          }
          a = b.sibling;
          if (null !== a) {
            a.return = b.return;
            V = a;
            break;
          }
          V = b.return;
        }
        n = Nj;
        Nj = false;
        return n;
      }
      function Pj(a, b, c) {
        var d = b.updateQueue;
        d = null !== d ? d.lastEffect : null;
        if (null !== d) {
          var e = d = d.next;
          do {
            if ((e.tag & a) === a) {
              var f = e.destroy;
              e.destroy = void 0;
              void 0 !== f && Mj(b, c, f);
            }
            e = e.next;
          } while (e !== d);
        }
      }
      function Qj(a, b) {
        b = b.updateQueue;
        b = null !== b ? b.lastEffect : null;
        if (null !== b) {
          var c = b = b.next;
          do {
            if ((c.tag & a) === a) {
              var d = c.create;
              c.destroy = d();
            }
            c = c.next;
          } while (c !== b);
        }
      }
      function Rj(a) {
        var b = a.ref;
        if (null !== b) {
          var c = a.stateNode;
          switch (a.tag) {
            case 5:
              a = c;
              break;
            default:
              a = c;
          }
          "function" === typeof b ? b(a) : b.current = a;
        }
      }
      function Sj(a) {
        var b = a.alternate;
        null !== b && (a.alternate = null, Sj(b));
        a.child = null;
        a.deletions = null;
        a.sibling = null;
        5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
        a.stateNode = null;
        a.return = null;
        a.dependencies = null;
        a.memoizedProps = null;
        a.memoizedState = null;
        a.pendingProps = null;
        a.stateNode = null;
        a.updateQueue = null;
      }
      function Tj(a) {
        return 5 === a.tag || 3 === a.tag || 4 === a.tag;
      }
      function Uj(a) {
        a: for (; ; ) {
          for (; null === a.sibling; ) {
            if (null === a.return || Tj(a.return)) return null;
            a = a.return;
          }
          a.sibling.return = a.return;
          for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
            if (a.flags & 2) continue a;
            if (null === a.child || 4 === a.tag) continue a;
            else a.child.return = a, a = a.child;
          }
          if (!(a.flags & 2)) return a.stateNode;
        }
      }
      function Vj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
        else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
      }
      function Wj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
        else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
      }
      var X = null;
      var Xj = false;
      function Yj(a, b, c) {
        for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
      }
      function Zj(a, b, c) {
        if (lc && "function" === typeof lc.onCommitFiberUnmount) try {
          lc.onCommitFiberUnmount(kc, c);
        } catch (h) {
        }
        switch (c.tag) {
          case 5:
            U || Lj(c, b);
          case 6:
            var d = X, e = Xj;
            X = null;
            Yj(a, b, c);
            X = d;
            Xj = e;
            null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X.removeChild(c.stateNode));
            break;
          case 18:
            null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X, c.stateNode));
            break;
          case 4:
            d = X;
            e = Xj;
            X = c.stateNode.containerInfo;
            Xj = true;
            Yj(a, b, c);
            X = d;
            Xj = e;
            break;
          case 0:
          case 11:
          case 14:
          case 15:
            if (!U && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
              e = d = d.next;
              do {
                var f = e, g = f.destroy;
                f = f.tag;
                void 0 !== g && (0 !== (f & 2) ? Mj(c, b, g) : 0 !== (f & 4) && Mj(c, b, g));
                e = e.next;
              } while (e !== d);
            }
            Yj(a, b, c);
            break;
          case 1:
            if (!U && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
              d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
            } catch (h) {
              W2(c, b, h);
            }
            Yj(a, b, c);
            break;
          case 21:
            Yj(a, b, c);
            break;
          case 22:
            c.mode & 1 ? (U = (d = U) || null !== c.memoizedState, Yj(a, b, c), U = d) : Yj(a, b, c);
            break;
          default:
            Yj(a, b, c);
        }
      }
      function ak(a) {
        var b = a.updateQueue;
        if (null !== b) {
          a.updateQueue = null;
          var c = a.stateNode;
          null === c && (c = a.stateNode = new Kj());
          b.forEach(function(b2) {
            var d = bk.bind(null, a, b2);
            c.has(b2) || (c.add(b2), b2.then(d, d));
          });
        }
      }
      function ck(a, b) {
        var c = b.deletions;
        if (null !== c) for (var d = 0; d < c.length; d++) {
          var e = c[d];
          try {
            var f = a, g = b, h = g;
            a: for (; null !== h; ) {
              switch (h.tag) {
                case 5:
                  X = h.stateNode;
                  Xj = false;
                  break a;
                case 3:
                  X = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
                case 4:
                  X = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
              }
              h = h.return;
            }
            if (null === X) throw Error(p(160));
            Zj(f, g, e);
            X = null;
            Xj = false;
            var k = e.alternate;
            null !== k && (k.return = null);
            e.return = null;
          } catch (l) {
            W2(e, b, l);
          }
        }
        if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
      }
      function dk(a, b) {
        var c = a.alternate, d = a.flags;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            ck(b, a);
            ek(a);
            if (d & 4) {
              try {
                Pj(3, a, a.return), Qj(3, a);
              } catch (t) {
                W2(a, a.return, t);
              }
              try {
                Pj(5, a, a.return);
              } catch (t) {
                W2(a, a.return, t);
              }
            }
            break;
          case 1:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            break;
          case 5:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            if (a.flags & 32) {
              var e = a.stateNode;
              try {
                ob(e, "");
              } catch (t) {
                W2(a, a.return, t);
              }
            }
            if (d & 4 && (e = a.stateNode, null != e)) {
              var f = a.memoizedProps, g = null !== c ? c.memoizedProps : f, h = a.type, k = a.updateQueue;
              a.updateQueue = null;
              if (null !== k) try {
                "input" === h && "radio" === f.type && null != f.name && ab(e, f);
                vb(h, g);
                var l = vb(h, f);
                for (g = 0; g < k.length; g += 2) {
                  var m = k[g], q = k[g + 1];
                  "style" === m ? sb(e, q) : "dangerouslySetInnerHTML" === m ? nb(e, q) : "children" === m ? ob(e, q) : ta(e, m, q, l);
                }
                switch (h) {
                  case "input":
                    bb(e, f);
                    break;
                  case "textarea":
                    ib(e, f);
                    break;
                  case "select":
                    var r = e._wrapperState.wasMultiple;
                    e._wrapperState.wasMultiple = !!f.multiple;
                    var y = f.value;
                    null != y ? fb(e, !!f.multiple, y, false) : r !== !!f.multiple && (null != f.defaultValue ? fb(
                      e,
                      !!f.multiple,
                      f.defaultValue,
                      true
                    ) : fb(e, !!f.multiple, f.multiple ? [] : "", false));
                }
                e[Pf] = f;
              } catch (t) {
                W2(a, a.return, t);
              }
            }
            break;
          case 6:
            ck(b, a);
            ek(a);
            if (d & 4) {
              if (null === a.stateNode) throw Error(p(162));
              e = a.stateNode;
              f = a.memoizedProps;
              try {
                e.nodeValue = f;
              } catch (t) {
                W2(a, a.return, t);
              }
            }
            break;
          case 3:
            ck(b, a);
            ek(a);
            if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
              bd(b.containerInfo);
            } catch (t) {
              W2(a, a.return, t);
            }
            break;
          case 4:
            ck(b, a);
            ek(a);
            break;
          case 13:
            ck(b, a);
            ek(a);
            e = a.child;
            e.flags & 8192 && (f = null !== e.memoizedState, e.stateNode.isHidden = f, !f || null !== e.alternate && null !== e.alternate.memoizedState || (fk = B()));
            d & 4 && ak(a);
            break;
          case 22:
            m = null !== c && null !== c.memoizedState;
            a.mode & 1 ? (U = (l = U) || m, ck(b, a), U = l) : ck(b, a);
            ek(a);
            if (d & 8192) {
              l = null !== a.memoizedState;
              if ((a.stateNode.isHidden = l) && !m && 0 !== (a.mode & 1)) for (V = a, m = a.child; null !== m; ) {
                for (q = V = m; null !== V; ) {
                  r = V;
                  y = r.child;
                  switch (r.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                      Pj(4, r, r.return);
                      break;
                    case 1:
                      Lj(r, r.return);
                      var n = r.stateNode;
                      if ("function" === typeof n.componentWillUnmount) {
                        d = r;
                        c = r.return;
                        try {
                          b = d, n.props = b.memoizedProps, n.state = b.memoizedState, n.componentWillUnmount();
                        } catch (t) {
                          W2(d, c, t);
                        }
                      }
                      break;
                    case 5:
                      Lj(r, r.return);
                      break;
                    case 22:
                      if (null !== r.memoizedState) {
                        gk(q);
                        continue;
                      }
                  }
                  null !== y ? (y.return = r, V = y) : gk(q);
                }
                m = m.sibling;
              }
              a: for (m = null, q = a; ; ) {
                if (5 === q.tag) {
                  if (null === m) {
                    m = q;
                    try {
                      e = q.stateNode, l ? (f = e.style, "function" === typeof f.setProperty ? f.setProperty("display", "none", "important") : f.display = "none") : (h = q.stateNode, k = q.memoizedProps.style, g = void 0 !== k && null !== k && k.hasOwnProperty("display") ? k.display : null, h.style.display = rb("display", g));
                    } catch (t) {
                      W2(a, a.return, t);
                    }
                  }
                } else if (6 === q.tag) {
                  if (null === m) try {
                    q.stateNode.nodeValue = l ? "" : q.memoizedProps;
                  } catch (t) {
                    W2(a, a.return, t);
                  }
                } else if ((22 !== q.tag && 23 !== q.tag || null === q.memoizedState || q === a) && null !== q.child) {
                  q.child.return = q;
                  q = q.child;
                  continue;
                }
                if (q === a) break a;
                for (; null === q.sibling; ) {
                  if (null === q.return || q.return === a) break a;
                  m === q && (m = null);
                  q = q.return;
                }
                m === q && (m = null);
                q.sibling.return = q.return;
                q = q.sibling;
              }
            }
            break;
          case 19:
            ck(b, a);
            ek(a);
            d & 4 && ak(a);
            break;
          case 21:
            break;
          default:
            ck(
              b,
              a
            ), ek(a);
        }
      }
      function ek(a) {
        var b = a.flags;
        if (b & 2) {
          try {
            a: {
              for (var c = a.return; null !== c; ) {
                if (Tj(c)) {
                  var d = c;
                  break a;
                }
                c = c.return;
              }
              throw Error(p(160));
            }
            switch (d.tag) {
              case 5:
                var e = d.stateNode;
                d.flags & 32 && (ob(e, ""), d.flags &= -33);
                var f = Uj(a);
                Wj(a, f, e);
                break;
              case 3:
              case 4:
                var g = d.stateNode.containerInfo, h = Uj(a);
                Vj(a, h, g);
                break;
              default:
                throw Error(p(161));
            }
          } catch (k) {
            W2(a, a.return, k);
          }
          a.flags &= -3;
        }
        b & 4096 && (a.flags &= -4097);
      }
      function hk(a, b, c) {
        V = a;
        ik(a, b, c);
      }
      function ik(a, b, c) {
        for (var d = 0 !== (a.mode & 1); null !== V; ) {
          var e = V, f = e.child;
          if (22 === e.tag && d) {
            var g = null !== e.memoizedState || Jj;
            if (!g) {
              var h = e.alternate, k = null !== h && null !== h.memoizedState || U;
              h = Jj;
              var l = U;
              Jj = g;
              if ((U = k) && !l) for (V = e; null !== V; ) g = V, k = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e) : null !== k ? (k.return = g, V = k) : jk(e);
              for (; null !== f; ) V = f, ik(f, b, c), f = f.sibling;
              V = e;
              Jj = h;
              U = l;
            }
            kk(a, b, c);
          } else 0 !== (e.subtreeFlags & 8772) && null !== f ? (f.return = e, V = f) : kk(a, b, c);
        }
      }
      function kk(a) {
        for (; null !== V; ) {
          var b = V;
          if (0 !== (b.flags & 8772)) {
            var c = b.alternate;
            try {
              if (0 !== (b.flags & 8772)) switch (b.tag) {
                case 0:
                case 11:
                case 15:
                  U || Qj(5, b);
                  break;
                case 1:
                  var d = b.stateNode;
                  if (b.flags & 4 && !U) if (null === c) d.componentDidMount();
                  else {
                    var e = b.elementType === b.type ? c.memoizedProps : Ci(b.type, c.memoizedProps);
                    d.componentDidUpdate(e, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
                  }
                  var f = b.updateQueue;
                  null !== f && sh(b, f, d);
                  break;
                case 3:
                  var g = b.updateQueue;
                  if (null !== g) {
                    c = null;
                    if (null !== b.child) switch (b.child.tag) {
                      case 5:
                        c = b.child.stateNode;
                        break;
                      case 1:
                        c = b.child.stateNode;
                    }
                    sh(b, g, c);
                  }
                  break;
                case 5:
                  var h = b.stateNode;
                  if (null === c && b.flags & 4) {
                    c = h;
                    var k = b.memoizedProps;
                    switch (b.type) {
                      case "button":
                      case "input":
                      case "select":
                      case "textarea":
                        k.autoFocus && c.focus();
                        break;
                      case "img":
                        k.src && (c.src = k.src);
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
                  if (null === b.memoizedState) {
                    var l = b.alternate;
                    if (null !== l) {
                      var m = l.memoizedState;
                      if (null !== m) {
                        var q = m.dehydrated;
                        null !== q && bd(q);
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
              U || b.flags & 512 && Rj(b);
            } catch (r) {
              W2(b, b.return, r);
            }
          }
          if (b === a) {
            V = null;
            break;
          }
          c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function gk(a) {
        for (; null !== V; ) {
          var b = V;
          if (b === a) {
            V = null;
            break;
          }
          var c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function jk(a) {
        for (; null !== V; ) {
          var b = V;
          try {
            switch (b.tag) {
              case 0:
              case 11:
              case 15:
                var c = b.return;
                try {
                  Qj(4, b);
                } catch (k) {
                  W2(b, c, k);
                }
                break;
              case 1:
                var d = b.stateNode;
                if ("function" === typeof d.componentDidMount) {
                  var e = b.return;
                  try {
                    d.componentDidMount();
                  } catch (k) {
                    W2(b, e, k);
                  }
                }
                var f = b.return;
                try {
                  Rj(b);
                } catch (k) {
                  W2(b, f, k);
                }
                break;
              case 5:
                var g = b.return;
                try {
                  Rj(b);
                } catch (k) {
                  W2(b, g, k);
                }
            }
          } catch (k) {
            W2(b, b.return, k);
          }
          if (b === a) {
            V = null;
            break;
          }
          var h = b.sibling;
          if (null !== h) {
            h.return = b.return;
            V = h;
            break;
          }
          V = b.return;
        }
      }
      var lk = Math.ceil;
      var mk = ua.ReactCurrentDispatcher;
      var nk = ua.ReactCurrentOwner;
      var ok = ua.ReactCurrentBatchConfig;
      var K2 = 0;
      var Q = null;
      var Y = null;
      var Z = 0;
      var fj = 0;
      var ej = Uf(0);
      var T = 0;
      var pk = null;
      var rh = 0;
      var qk = 0;
      var rk = 0;
      var sk = null;
      var tk = null;
      var fk = 0;
      var Gj = Infinity;
      var uk = null;
      var Oi = false;
      var Pi = null;
      var Ri = null;
      var vk = false;
      var wk = null;
      var xk = 0;
      var yk = 0;
      var zk = null;
      var Ak = -1;
      var Bk = 0;
      function R() {
        return 0 !== (K2 & 6) ? B() : -1 !== Ak ? Ak : Ak = B();
      }
      function yi(a) {
        if (0 === (a.mode & 1)) return 1;
        if (0 !== (K2 & 2) && 0 !== Z) return Z & -Z;
        if (null !== Kg.transition) return 0 === Bk && (Bk = yc()), Bk;
        a = C;
        if (0 !== a) return a;
        a = window.event;
        a = void 0 === a ? 16 : jd(a.type);
        return a;
      }
      function gi(a, b, c, d) {
        if (50 < yk) throw yk = 0, zk = null, Error(p(185));
        Ac(a, c, d);
        if (0 === (K2 & 2) || a !== Q) a === Q && (0 === (K2 & 2) && (qk |= c), 4 === T && Ck(a, Z)), Dk(a, d), 1 === c && 0 === K2 && 0 === (b.mode & 1) && (Gj = B() + 500, fg && jg());
      }
      function Dk(a, b) {
        var c = a.callbackNode;
        wc(a, b);
        var d = uc(a, a === Q ? Z : 0);
        if (0 === d) null !== c && bc(c), a.callbackNode = null, a.callbackPriority = 0;
        else if (b = d & -d, a.callbackPriority !== b) {
          null != c && bc(c);
          if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
            0 === (K2 & 6) && jg();
          }), c = null;
          else {
            switch (Dc(d)) {
              case 1:
                c = fc;
                break;
              case 4:
                c = gc;
                break;
              case 16:
                c = hc;
                break;
              case 536870912:
                c = jc;
                break;
              default:
                c = hc;
            }
            c = Fk(c, Gk.bind(null, a));
          }
          a.callbackPriority = b;
          a.callbackNode = c;
        }
      }
      function Gk(a, b) {
        Ak = -1;
        Bk = 0;
        if (0 !== (K2 & 6)) throw Error(p(327));
        var c = a.callbackNode;
        if (Hk() && a.callbackNode !== c) return null;
        var d = uc(a, a === Q ? Z : 0);
        if (0 === d) return null;
        if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
        else {
          b = d;
          var e = K2;
          K2 |= 2;
          var f = Jk();
          if (Q !== a || Z !== b) uk = null, Gj = B() + 500, Kk(a, b);
          do
            try {
              Lk();
              break;
            } catch (h) {
              Mk(a, h);
            }
          while (1);
          $g();
          mk.current = f;
          K2 = e;
          null !== Y ? b = 0 : (Q = null, Z = 0, b = T);
        }
        if (0 !== b) {
          2 === b && (e = xc(a), 0 !== e && (d = e, b = Nk(a, e)));
          if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
          if (6 === b) Ck(a, d);
          else {
            e = a.current.alternate;
            if (0 === (d & 30) && !Ok(e) && (b = Ik(a, d), 2 === b && (f = xc(a), 0 !== f && (d = f, b = Nk(a, f))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
            a.finishedWork = e;
            a.finishedLanes = d;
            switch (b) {
              case 0:
              case 1:
                throw Error(p(345));
              case 2:
                Pk(a, tk, uk);
                break;
              case 3:
                Ck(a, d);
                if ((d & 130023424) === d && (b = fk + 500 - B(), 10 < b)) {
                  if (0 !== uc(a, 0)) break;
                  e = a.suspendedLanes;
                  if ((e & d) !== d) {
                    R();
                    a.pingedLanes |= a.suspendedLanes & e;
                    break;
                  }
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 4:
                Ck(a, d);
                if ((d & 4194240) === d) break;
                b = a.eventTimes;
                for (e = -1; 0 < d; ) {
                  var g = 31 - oc(d);
                  f = 1 << g;
                  g = b[g];
                  g > e && (e = g);
                  d &= ~f;
                }
                d = e;
                d = B() - d;
                d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
                if (10 < d) {
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 5:
                Pk(a, tk, uk);
                break;
              default:
                throw Error(p(329));
            }
          }
        }
        Dk(a, B());
        return a.callbackNode === c ? Gk.bind(null, a) : null;
      }
      function Nk(a, b) {
        var c = sk;
        a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
        a = Ik(a, b);
        2 !== a && (b = tk, tk = c, null !== b && Fj(b));
        return a;
      }
      function Fj(a) {
        null === tk ? tk = a : tk.push.apply(tk, a);
      }
      function Ok(a) {
        for (var b = a; ; ) {
          if (b.flags & 16384) {
            var c = b.updateQueue;
            if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
              var e = c[d], f = e.getSnapshot;
              e = e.value;
              try {
                if (!He(f(), e)) return false;
              } catch (g) {
                return false;
              }
            }
          }
          c = b.child;
          if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
          else {
            if (b === a) break;
            for (; null === b.sibling; ) {
              if (null === b.return || b.return === a) return true;
              b = b.return;
            }
            b.sibling.return = b.return;
            b = b.sibling;
          }
        }
        return true;
      }
      function Ck(a, b) {
        b &= ~rk;
        b &= ~qk;
        a.suspendedLanes |= b;
        a.pingedLanes &= ~b;
        for (a = a.expirationTimes; 0 < b; ) {
          var c = 31 - oc(b), d = 1 << c;
          a[c] = -1;
          b &= ~d;
        }
      }
      function Ek(a) {
        if (0 !== (K2 & 6)) throw Error(p(327));
        Hk();
        var b = uc(a, 0);
        if (0 === (b & 1)) return Dk(a, B()), null;
        var c = Ik(a, b);
        if (0 !== a.tag && 2 === c) {
          var d = xc(a);
          0 !== d && (b = d, c = Nk(a, d));
        }
        if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B()), c;
        if (6 === c) throw Error(p(345));
        a.finishedWork = a.current.alternate;
        a.finishedLanes = b;
        Pk(a, tk, uk);
        Dk(a, B());
        return null;
      }
      function Qk(a, b) {
        var c = K2;
        K2 |= 1;
        try {
          return a(b);
        } finally {
          K2 = c, 0 === K2 && (Gj = B() + 500, fg && jg());
        }
      }
      function Rk(a) {
        null !== wk && 0 === wk.tag && 0 === (K2 & 6) && Hk();
        var b = K2;
        K2 |= 1;
        var c = ok.transition, d = C;
        try {
          if (ok.transition = null, C = 1, a) return a();
        } finally {
          C = d, ok.transition = c, K2 = b, 0 === (K2 & 6) && jg();
        }
      }
      function Hj() {
        fj = ej.current;
        E(ej);
      }
      function Kk(a, b) {
        a.finishedWork = null;
        a.finishedLanes = 0;
        var c = a.timeoutHandle;
        -1 !== c && (a.timeoutHandle = -1, Gf(c));
        if (null !== Y) for (c = Y.return; null !== c; ) {
          var d = c;
          wg(d);
          switch (d.tag) {
            case 1:
              d = d.type.childContextTypes;
              null !== d && void 0 !== d && $f();
              break;
            case 3:
              zh();
              E(Wf);
              E(H2);
              Eh();
              break;
            case 5:
              Bh(d);
              break;
            case 4:
              zh();
              break;
            case 13:
              E(L);
              break;
            case 19:
              E(L);
              break;
            case 10:
              ah(d.type._context);
              break;
            case 22:
            case 23:
              Hj();
          }
          c = c.return;
        }
        Q = a;
        Y = a = Pg(a.current, null);
        Z = fj = b;
        T = 0;
        pk = null;
        rk = qk = rh = 0;
        tk = sk = null;
        if (null !== fh) {
          for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
            c.interleaved = null;
            var e = d.next, f = c.pending;
            if (null !== f) {
              var g = f.next;
              f.next = e;
              d.next = g;
            }
            c.pending = d;
          }
          fh = null;
        }
        return a;
      }
      function Mk(a, b) {
        do {
          var c = Y;
          try {
            $g();
            Fh.current = Rh;
            if (Ih) {
              for (var d = M.memoizedState; null !== d; ) {
                var e = d.queue;
                null !== e && (e.pending = null);
                d = d.next;
              }
              Ih = false;
            }
            Hh = 0;
            O = N = M = null;
            Jh = false;
            Kh = 0;
            nk.current = null;
            if (null === c || null === c.return) {
              T = 1;
              pk = b;
              Y = null;
              break;
            }
            a: {
              var f = a, g = c.return, h = c, k = b;
              b = Z;
              h.flags |= 32768;
              if (null !== k && "object" === typeof k && "function" === typeof k.then) {
                var l = k, m = h, q = m.tag;
                if (0 === (m.mode & 1) && (0 === q || 11 === q || 15 === q)) {
                  var r = m.alternate;
                  r ? (m.updateQueue = r.updateQueue, m.memoizedState = r.memoizedState, m.lanes = r.lanes) : (m.updateQueue = null, m.memoizedState = null);
                }
                var y = Ui(g);
                if (null !== y) {
                  y.flags &= -257;
                  Vi(y, g, h, f, b);
                  y.mode & 1 && Si(f, l, b);
                  b = y;
                  k = l;
                  var n = b.updateQueue;
                  if (null === n) {
                    var t = /* @__PURE__ */ new Set();
                    t.add(k);
                    b.updateQueue = t;
                  } else n.add(k);
                  break a;
                } else {
                  if (0 === (b & 1)) {
                    Si(f, l, b);
                    tj();
                    break a;
                  }
                  k = Error(p(426));
                }
              } else if (I && h.mode & 1) {
                var J = Ui(g);
                if (null !== J) {
                  0 === (J.flags & 65536) && (J.flags |= 256);
                  Vi(J, g, h, f, b);
                  Jg(Ji(k, h));
                  break a;
                }
              }
              f = k = Ji(k, h);
              4 !== T && (T = 2);
              null === sk ? sk = [f] : sk.push(f);
              f = g;
              do {
                switch (f.tag) {
                  case 3:
                    f.flags |= 65536;
                    b &= -b;
                    f.lanes |= b;
                    var x = Ni(f, k, b);
                    ph(f, x);
                    break a;
                  case 1:
                    h = k;
                    var w = f.type, u = f.stateNode;
                    if (0 === (f.flags & 128) && ("function" === typeof w.getDerivedStateFromError || null !== u && "function" === typeof u.componentDidCatch && (null === Ri || !Ri.has(u)))) {
                      f.flags |= 65536;
                      b &= -b;
                      f.lanes |= b;
                      var F = Qi(f, h, b);
                      ph(f, F);
                      break a;
                    }
                }
                f = f.return;
              } while (null !== f);
            }
            Sk(c);
          } catch (na) {
            b = na;
            Y === c && null !== c && (Y = c = c.return);
            continue;
          }
          break;
        } while (1);
      }
      function Jk() {
        var a = mk.current;
        mk.current = Rh;
        return null === a ? Rh : a;
      }
      function tj() {
        if (0 === T || 3 === T || 2 === T) T = 4;
        null === Q || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q, Z);
      }
      function Ik(a, b) {
        var c = K2;
        K2 |= 2;
        var d = Jk();
        if (Q !== a || Z !== b) uk = null, Kk(a, b);
        do
          try {
            Tk();
            break;
          } catch (e) {
            Mk(a, e);
          }
        while (1);
        $g();
        K2 = c;
        mk.current = d;
        if (null !== Y) throw Error(p(261));
        Q = null;
        Z = 0;
        return T;
      }
      function Tk() {
        for (; null !== Y; ) Uk(Y);
      }
      function Lk() {
        for (; null !== Y && !cc(); ) Uk(Y);
      }
      function Uk(a) {
        var b = Vk(a.alternate, a, fj);
        a.memoizedProps = a.pendingProps;
        null === b ? Sk(a) : Y = b;
        nk.current = null;
      }
      function Sk(a) {
        var b = a;
        do {
          var c = b.alternate;
          a = b.return;
          if (0 === (b.flags & 32768)) {
            if (c = Ej(c, b, fj), null !== c) {
              Y = c;
              return;
            }
          } else {
            c = Ij(c, b);
            if (null !== c) {
              c.flags &= 32767;
              Y = c;
              return;
            }
            if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
            else {
              T = 6;
              Y = null;
              return;
            }
          }
          b = b.sibling;
          if (null !== b) {
            Y = b;
            return;
          }
          Y = b = a;
        } while (null !== b);
        0 === T && (T = 5);
      }
      function Pk(a, b, c) {
        var d = C, e = ok.transition;
        try {
          ok.transition = null, C = 1, Wk(a, b, c, d);
        } finally {
          ok.transition = e, C = d;
        }
        return null;
      }
      function Wk(a, b, c, d) {
        do
          Hk();
        while (null !== wk);
        if (0 !== (K2 & 6)) throw Error(p(327));
        c = a.finishedWork;
        var e = a.finishedLanes;
        if (null === c) return null;
        a.finishedWork = null;
        a.finishedLanes = 0;
        if (c === a.current) throw Error(p(177));
        a.callbackNode = null;
        a.callbackPriority = 0;
        var f = c.lanes | c.childLanes;
        Bc(a, f);
        a === Q && (Y = Q = null, Z = 0);
        0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc, function() {
          Hk();
          return null;
        }));
        f = 0 !== (c.flags & 15990);
        if (0 !== (c.subtreeFlags & 15990) || f) {
          f = ok.transition;
          ok.transition = null;
          var g = C;
          C = 1;
          var h = K2;
          K2 |= 4;
          nk.current = null;
          Oj(a, c);
          dk(c, a);
          Oe(Df);
          dd = !!Cf;
          Df = Cf = null;
          a.current = c;
          hk(c, a, e);
          dc();
          K2 = h;
          C = g;
          ok.transition = f;
        } else a.current = c;
        vk && (vk = false, wk = a, xk = e);
        f = a.pendingLanes;
        0 === f && (Ri = null);
        mc(c.stateNode, d);
        Dk(a, B());
        if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e = b[c], d(e.value, { componentStack: e.stack, digest: e.digest });
        if (Oi) throw Oi = false, a = Pi, Pi = null, a;
        0 !== (xk & 1) && 0 !== a.tag && Hk();
        f = a.pendingLanes;
        0 !== (f & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
        jg();
        return null;
      }
      function Hk() {
        if (null !== wk) {
          var a = Dc(xk), b = ok.transition, c = C;
          try {
            ok.transition = null;
            C = 16 > a ? 16 : a;
            if (null === wk) var d = false;
            else {
              a = wk;
              wk = null;
              xk = 0;
              if (0 !== (K2 & 6)) throw Error(p(331));
              var e = K2;
              K2 |= 4;
              for (V = a.current; null !== V; ) {
                var f = V, g = f.child;
                if (0 !== (V.flags & 16)) {
                  var h = f.deletions;
                  if (null !== h) {
                    for (var k = 0; k < h.length; k++) {
                      var l = h[k];
                      for (V = l; null !== V; ) {
                        var m = V;
                        switch (m.tag) {
                          case 0:
                          case 11:
                          case 15:
                            Pj(8, m, f);
                        }
                        var q = m.child;
                        if (null !== q) q.return = m, V = q;
                        else for (; null !== V; ) {
                          m = V;
                          var r = m.sibling, y = m.return;
                          Sj(m);
                          if (m === l) {
                            V = null;
                            break;
                          }
                          if (null !== r) {
                            r.return = y;
                            V = r;
                            break;
                          }
                          V = y;
                        }
                      }
                    }
                    var n = f.alternate;
                    if (null !== n) {
                      var t = n.child;
                      if (null !== t) {
                        n.child = null;
                        do {
                          var J = t.sibling;
                          t.sibling = null;
                          t = J;
                        } while (null !== t);
                      }
                    }
                    V = f;
                  }
                }
                if (0 !== (f.subtreeFlags & 2064) && null !== g) g.return = f, V = g;
                else b: for (; null !== V; ) {
                  f = V;
                  if (0 !== (f.flags & 2048)) switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(9, f, f.return);
                  }
                  var x = f.sibling;
                  if (null !== x) {
                    x.return = f.return;
                    V = x;
                    break b;
                  }
                  V = f.return;
                }
              }
              var w = a.current;
              for (V = w; null !== V; ) {
                g = V;
                var u = g.child;
                if (0 !== (g.subtreeFlags & 2064) && null !== u) u.return = g, V = u;
                else b: for (g = w; null !== V; ) {
                  h = V;
                  if (0 !== (h.flags & 2048)) try {
                    switch (h.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Qj(9, h);
                    }
                  } catch (na) {
                    W2(h, h.return, na);
                  }
                  if (h === g) {
                    V = null;
                    break b;
                  }
                  var F = h.sibling;
                  if (null !== F) {
                    F.return = h.return;
                    V = F;
                    break b;
                  }
                  V = h.return;
                }
              }
              K2 = e;
              jg();
              if (lc && "function" === typeof lc.onPostCommitFiberRoot) try {
                lc.onPostCommitFiberRoot(kc, a);
              } catch (na) {
              }
              d = true;
            }
            return d;
          } finally {
            C = c, ok.transition = b;
          }
        }
        return false;
      }
      function Xk(a, b, c) {
        b = Ji(c, b);
        b = Ni(a, b, 1);
        a = nh(a, b, 1);
        b = R();
        null !== a && (Ac(a, 1, b), Dk(a, b));
      }
      function W2(a, b, c) {
        if (3 === a.tag) Xk(a, a, c);
        else for (; null !== b; ) {
          if (3 === b.tag) {
            Xk(b, a, c);
            break;
          } else if (1 === b.tag) {
            var d = b.stateNode;
            if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri || !Ri.has(d))) {
              a = Ji(c, a);
              a = Qi(b, a, 1);
              b = nh(b, a, 1);
              a = R();
              null !== b && (Ac(b, 1, a), Dk(b, a));
              break;
            }
          }
          b = b.return;
        }
      }
      function Ti(a, b, c) {
        var d = a.pingCache;
        null !== d && d.delete(b);
        b = R();
        a.pingedLanes |= a.suspendedLanes & c;
        Q === a && (Z & c) === c && (4 === T || 3 === T && (Z & 130023424) === Z && 500 > B() - fk ? Kk(a, 0) : rk |= c);
        Dk(a, b);
      }
      function Yk(a, b) {
        0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc, sc <<= 1, 0 === (sc & 130023424) && (sc = 4194304)));
        var c = R();
        a = ih(a, b);
        null !== a && (Ac(a, b, c), Dk(a, c));
      }
      function uj(a) {
        var b = a.memoizedState, c = 0;
        null !== b && (c = b.retryLane);
        Yk(a, c);
      }
      function bk(a, b) {
        var c = 0;
        switch (a.tag) {
          case 13:
            var d = a.stateNode;
            var e = a.memoizedState;
            null !== e && (c = e.retryLane);
            break;
          case 19:
            d = a.stateNode;
            break;
          default:
            throw Error(p(314));
        }
        null !== d && d.delete(b);
        Yk(a, c);
      }
      var Vk;
      Vk = function(a, b, c) {
        if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
        else {
          if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
          dh = 0 !== (a.flags & 131072) ? true : false;
        }
        else dh = false, I && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
        b.lanes = 0;
        switch (b.tag) {
          case 2:
            var d = b.type;
            ij(a, b);
            a = b.pendingProps;
            var e = Yf(b, H2.current);
            ch(b, c);
            e = Nh(null, b, d, a, e, c);
            var f = Sh();
            b.flags |= 1;
            "object" === typeof e && null !== e && "function" === typeof e.render && void 0 === e.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f = true, cg(b)) : f = false, b.memoizedState = null !== e.state && void 0 !== e.state ? e.state : null, kh(b), e.updater = Ei, b.stateNode = e, e._reactInternals = b, Ii(b, d, a, c), b = jj(null, b, d, true, f, c)) : (b.tag = 0, I && f && vg(b), Xi(null, b, e, c), b = b.child);
            return b;
          case 16:
            d = b.elementType;
            a: {
              ij(a, b);
              a = b.pendingProps;
              e = d._init;
              d = e(d._payload);
              b.type = d;
              e = b.tag = Zk(d);
              a = Ci(d, a);
              switch (e) {
                case 0:
                  b = cj(null, b, d, a, c);
                  break a;
                case 1:
                  b = hj(null, b, d, a, c);
                  break a;
                case 11:
                  b = Yi(null, b, d, a, c);
                  break a;
                case 14:
                  b = $i(null, b, d, Ci(d.type, a), c);
                  break a;
              }
              throw Error(p(
                306,
                d,
                ""
              ));
            }
            return b;
          case 0:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), cj(a, b, d, e, c);
          case 1:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), hj(a, b, d, e, c);
          case 3:
            a: {
              kj(b);
              if (null === a) throw Error(p(387));
              d = b.pendingProps;
              f = b.memoizedState;
              e = f.element;
              lh(a, b);
              qh(b, d, null, c);
              var g = b.memoizedState;
              d = g.element;
              if (f.isDehydrated) if (f = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f, b.memoizedState = f, b.flags & 256) {
                e = Ji(Error(p(423)), b);
                b = lj(a, b, d, c, e);
                break a;
              } else if (d !== e) {
                e = Ji(Error(p(424)), b);
                b = lj(a, b, d, c, e);
                break a;
              } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
              else {
                Ig();
                if (d === e) {
                  b = Zi(a, b, c);
                  break a;
                }
                Xi(a, b, d, c);
              }
              b = b.child;
            }
            return b;
          case 5:
            return Ah(b), null === a && Eg(b), d = b.type, e = b.pendingProps, f = null !== a ? a.memoizedProps : null, g = e.children, Ef(d, e) ? g = null : null !== f && Ef(d, f) && (b.flags |= 32), gj(a, b), Xi(a, b, g, c), b.child;
          case 6:
            return null === a && Eg(b), null;
          case 13:
            return oj(a, b, c);
          case 4:
            return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi(a, b, d, c), b.child;
          case 11:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), Yi(a, b, d, e, c);
          case 7:
            return Xi(a, b, b.pendingProps, c), b.child;
          case 8:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 12:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 10:
            a: {
              d = b.type._context;
              e = b.pendingProps;
              f = b.memoizedProps;
              g = e.value;
              G(Wg, d._currentValue);
              d._currentValue = g;
              if (null !== f) if (He(f.value, g)) {
                if (f.children === e.children && !Wf.current) {
                  b = Zi(a, b, c);
                  break a;
                }
              } else for (f = b.child, null !== f && (f.return = b); null !== f; ) {
                var h = f.dependencies;
                if (null !== h) {
                  g = f.child;
                  for (var k = h.firstContext; null !== k; ) {
                    if (k.context === d) {
                      if (1 === f.tag) {
                        k = mh(-1, c & -c);
                        k.tag = 2;
                        var l = f.updateQueue;
                        if (null !== l) {
                          l = l.shared;
                          var m = l.pending;
                          null === m ? k.next = k : (k.next = m.next, m.next = k);
                          l.pending = k;
                        }
                      }
                      f.lanes |= c;
                      k = f.alternate;
                      null !== k && (k.lanes |= c);
                      bh(
                        f.return,
                        c,
                        b
                      );
                      h.lanes |= c;
                      break;
                    }
                    k = k.next;
                  }
                } else if (10 === f.tag) g = f.type === b.type ? null : f.child;
                else if (18 === f.tag) {
                  g = f.return;
                  if (null === g) throw Error(p(341));
                  g.lanes |= c;
                  h = g.alternate;
                  null !== h && (h.lanes |= c);
                  bh(g, c, b);
                  g = f.sibling;
                } else g = f.child;
                if (null !== g) g.return = f;
                else for (g = f; null !== g; ) {
                  if (g === b) {
                    g = null;
                    break;
                  }
                  f = g.sibling;
                  if (null !== f) {
                    f.return = g.return;
                    g = f;
                    break;
                  }
                  g = g.return;
                }
                f = g;
              }
              Xi(a, b, e.children, c);
              b = b.child;
            }
            return b;
          case 9:
            return e = b.type, d = b.pendingProps.children, ch(b, c), e = eh(e), d = d(e), b.flags |= 1, Xi(a, b, d, c), b.child;
          case 14:
            return d = b.type, e = Ci(d, b.pendingProps), e = Ci(d.type, e), $i(a, b, d, e, c);
          case 15:
            return bj(a, b, b.type, b.pendingProps, c);
          case 17:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi(b, d, e), Ii(b, d, e, c), jj(null, b, d, true, a, c);
          case 19:
            return xj(a, b, c);
          case 22:
            return dj(a, b, c);
        }
        throw Error(p(156, b.tag));
      };
      function Fk(a, b) {
        return ac(a, b);
      }
      function $k(a, b, c, d) {
        this.tag = a;
        this.key = c;
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
        this.index = 0;
        this.ref = null;
        this.pendingProps = b;
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
        this.mode = d;
        this.subtreeFlags = this.flags = 0;
        this.deletions = null;
        this.childLanes = this.lanes = 0;
        this.alternate = null;
      }
      function Bg(a, b, c, d) {
        return new $k(a, b, c, d);
      }
      function aj(a) {
        a = a.prototype;
        return !(!a || !a.isReactComponent);
      }
      function Zk(a) {
        if ("function" === typeof a) return aj(a) ? 1 : 0;
        if (void 0 !== a && null !== a) {
          a = a.$$typeof;
          if (a === Da) return 11;
          if (a === Ga) return 14;
        }
        return 2;
      }
      function Pg(a, b) {
        var c = a.alternate;
        null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
        c.flags = a.flags & 14680064;
        c.childLanes = a.childLanes;
        c.lanes = a.lanes;
        c.child = a.child;
        c.memoizedProps = a.memoizedProps;
        c.memoizedState = a.memoizedState;
        c.updateQueue = a.updateQueue;
        b = a.dependencies;
        c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
        c.sibling = a.sibling;
        c.index = a.index;
        c.ref = a.ref;
        return c;
      }
      function Rg(a, b, c, d, e, f) {
        var g = 2;
        d = a;
        if ("function" === typeof a) aj(a) && (g = 1);
        else if ("string" === typeof a) g = 5;
        else a: switch (a) {
          case ya:
            return Tg(c.children, e, f, b);
          case za:
            g = 8;
            e |= 8;
            break;
          case Aa:
            return a = Bg(12, c, b, e | 2), a.elementType = Aa, a.lanes = f, a;
          case Ea:
            return a = Bg(13, c, b, e), a.elementType = Ea, a.lanes = f, a;
          case Fa:
            return a = Bg(19, c, b, e), a.elementType = Fa, a.lanes = f, a;
          case Ia:
            return pj(c, e, f, b);
          default:
            if ("object" === typeof a && null !== a) switch (a.$$typeof) {
              case Ba:
                g = 10;
                break a;
              case Ca:
                g = 9;
                break a;
              case Da:
                g = 11;
                break a;
              case Ga:
                g = 14;
                break a;
              case Ha:
                g = 16;
                d = null;
                break a;
            }
            throw Error(p(130, null == a ? a : typeof a, ""));
        }
        b = Bg(g, c, b, e);
        b.elementType = a;
        b.type = d;
        b.lanes = f;
        return b;
      }
      function Tg(a, b, c, d) {
        a = Bg(7, a, d, b);
        a.lanes = c;
        return a;
      }
      function pj(a, b, c, d) {
        a = Bg(22, a, d, b);
        a.elementType = Ia;
        a.lanes = c;
        a.stateNode = { isHidden: false };
        return a;
      }
      function Qg(a, b, c) {
        a = Bg(6, a, null, b);
        a.lanes = c;
        return a;
      }
      function Sg(a, b, c) {
        b = Bg(4, null !== a.children ? a.children : [], a.key, b);
        b.lanes = c;
        b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
        return b;
      }
      function al(a, b, c, d, e) {
        this.tag = b;
        this.containerInfo = a;
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
        this.timeoutHandle = -1;
        this.callbackNode = this.pendingContext = this.context = null;
        this.callbackPriority = 0;
        this.eventTimes = zc(0);
        this.expirationTimes = zc(-1);
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
        this.entanglements = zc(0);
        this.identifierPrefix = d;
        this.onRecoverableError = e;
        this.mutableSourceEagerHydrationData = null;
      }
      function bl(a, b, c, d, e, f, g, h, k) {
        a = new al(a, b, c, h, k);
        1 === b ? (b = 1, true === f && (b |= 8)) : b = 0;
        f = Bg(3, null, null, b);
        a.current = f;
        f.stateNode = a;
        f.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
        kh(f);
        return a;
      }
      function cl(a, b, c) {
        var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
        return { $$typeof: wa, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
      }
      function dl(a) {
        if (!a) return Vf;
        a = a._reactInternals;
        a: {
          if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
          var b = a;
          do {
            switch (b.tag) {
              case 3:
                b = b.stateNode.context;
                break a;
              case 1:
                if (Zf(b.type)) {
                  b = b.stateNode.__reactInternalMemoizedMergedChildContext;
                  break a;
                }
            }
            b = b.return;
          } while (null !== b);
          throw Error(p(171));
        }
        if (1 === a.tag) {
          var c = a.type;
          if (Zf(c)) return bg(a, c, b);
        }
        return b;
      }
      function el(a, b, c, d, e, f, g, h, k) {
        a = bl(c, d, true, a, e, f, g, h, k);
        a.context = dl(null);
        c = a.current;
        d = R();
        e = yi(c);
        f = mh(d, e);
        f.callback = void 0 !== b && null !== b ? b : null;
        nh(c, f, e);
        a.current.lanes = e;
        Ac(a, e, d);
        Dk(a, d);
        return a;
      }
      function fl(a, b, c, d) {
        var e = b.current, f = R(), g = yi(e);
        c = dl(c);
        null === b.context ? b.context = c : b.pendingContext = c;
        b = mh(f, g);
        b.payload = { element: a };
        d = void 0 === d ? null : d;
        null !== d && (b.callback = d);
        a = nh(e, b, g);
        null !== a && (gi(a, e, g, f), oh(a, e, g));
        return g;
      }
      function gl(a) {
        a = a.current;
        if (!a.child) return null;
        switch (a.child.tag) {
          case 5:
            return a.child.stateNode;
          default:
            return a.child.stateNode;
        }
      }
      function hl(a, b) {
        a = a.memoizedState;
        if (null !== a && null !== a.dehydrated) {
          var c = a.retryLane;
          a.retryLane = 0 !== c && c < b ? c : b;
        }
      }
      function il(a, b) {
        hl(a, b);
        (a = a.alternate) && hl(a, b);
      }
      function jl() {
        return null;
      }
      var kl = "function" === typeof reportError ? reportError : function(a) {
        console.error(a);
      };
      function ll(a) {
        this._internalRoot = a;
      }
      ml.prototype.render = ll.prototype.render = function(a) {
        var b = this._internalRoot;
        if (null === b) throw Error(p(409));
        fl(a, b, null, null);
      };
      ml.prototype.unmount = ll.prototype.unmount = function() {
        var a = this._internalRoot;
        if (null !== a) {
          this._internalRoot = null;
          var b = a.containerInfo;
          Rk(function() {
            fl(null, a, null, null);
          });
          b[uf] = null;
        }
      };
      function ml(a) {
        this._internalRoot = a;
      }
      ml.prototype.unstable_scheduleHydration = function(a) {
        if (a) {
          var b = Hc();
          a = { blockedOn: null, target: a, priority: b };
          for (var c = 0; c < Qc.length && 0 !== b && b < Qc[c].priority; c++) ;
          Qc.splice(c, 0, a);
          0 === c && Vc(a);
        }
      };
      function nl(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
      }
      function ol(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
      }
      function pl() {
      }
      function ql(a, b, c, d, e) {
        if (e) {
          if ("function" === typeof d) {
            var f = d;
            d = function() {
              var a2 = gl(g);
              f.call(a2);
            };
          }
          var g = el(b, d, a, 0, null, false, false, "", pl);
          a._reactRootContainer = g;
          a[uf] = g.current;
          sf(8 === a.nodeType ? a.parentNode : a);
          Rk();
          return g;
        }
        for (; e = a.lastChild; ) a.removeChild(e);
        if ("function" === typeof d) {
          var h = d;
          d = function() {
            var a2 = gl(k);
            h.call(a2);
          };
        }
        var k = bl(a, 0, false, null, null, false, false, "", pl);
        a._reactRootContainer = k;
        a[uf] = k.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        Rk(function() {
          fl(b, k, c, d);
        });
        return k;
      }
      function rl(a, b, c, d, e) {
        var f = c._reactRootContainer;
        if (f) {
          var g = f;
          if ("function" === typeof e) {
            var h = e;
            e = function() {
              var a2 = gl(g);
              h.call(a2);
            };
          }
          fl(b, g, a, e);
        } else g = ql(c, b, a, e, d);
        return gl(g);
      }
      Ec = function(a) {
        switch (a.tag) {
          case 3:
            var b = a.stateNode;
            if (b.current.memoizedState.isDehydrated) {
              var c = tc(b.pendingLanes);
              0 !== c && (Cc(b, c | 1), Dk(b, B()), 0 === (K2 & 6) && (Gj = B() + 500, jg()));
            }
            break;
          case 13:
            Rk(function() {
              var b2 = ih(a, 1);
              if (null !== b2) {
                var c2 = R();
                gi(b2, a, 1, c2);
              }
            }), il(a, 1);
        }
      };
      Fc = function(a) {
        if (13 === a.tag) {
          var b = ih(a, 134217728);
          if (null !== b) {
            var c = R();
            gi(b, a, 134217728, c);
          }
          il(a, 134217728);
        }
      };
      Gc = function(a) {
        if (13 === a.tag) {
          var b = yi(a), c = ih(a, b);
          if (null !== c) {
            var d = R();
            gi(c, a, b, d);
          }
          il(a, b);
        }
      };
      Hc = function() {
        return C;
      };
      Ic = function(a, b) {
        var c = C;
        try {
          return C = a, b();
        } finally {
          C = c;
        }
      };
      yb = function(a, b, c) {
        switch (b) {
          case "input":
            bb(a, c);
            b = c.name;
            if ("radio" === c.type && null != b) {
              for (c = a; c.parentNode; ) c = c.parentNode;
              c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
              for (b = 0; b < c.length; b++) {
                var d = c[b];
                if (d !== a && d.form === a.form) {
                  var e = Db(d);
                  if (!e) throw Error(p(90));
                  Wa(d);
                  bb(d, e);
                }
              }
            }
            break;
          case "textarea":
            ib(a, c);
            break;
          case "select":
            b = c.value, null != b && fb(a, !!c.multiple, b, false);
        }
      };
      Gb = Qk;
      Hb = Rk;
      var sl = { usingClientEntryPoint: false, Events: [Cb, ue, Db, Eb, Fb, Qk] };
      var tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
      var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
        a = Zb(a);
        return null === a ? null : a.stateNode;
      }, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
      if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
        vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!vl.isDisabled && vl.supportsFiber) try {
          kc = vl.inject(ul), lc = vl;
        } catch (a) {
        }
      }
      var vl;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
      exports.createPortal = function(a, b) {
        var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
        if (!nl(b)) throw Error(p(200));
        return cl(a, b, null, c);
      };
      exports.createRoot = function(a, b) {
        if (!nl(a)) throw Error(p(299));
        var c = false, d = "", e = kl;
        null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e = b.onRecoverableError));
        b = bl(a, 1, false, null, null, c, false, d, e);
        a[uf] = b.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        return new ll(b);
      };
      exports.findDOMNode = function(a) {
        if (null == a) return null;
        if (1 === a.nodeType) return a;
        var b = a._reactInternals;
        if (void 0 === b) {
          if ("function" === typeof a.render) throw Error(p(188));
          a = Object.keys(a).join(",");
          throw Error(p(268, a));
        }
        a = Zb(b);
        a = null === a ? null : a.stateNode;
        return a;
      };
      exports.flushSync = function(a) {
        return Rk(a);
      };
      exports.hydrate = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, true, c);
      };
      exports.hydrateRoot = function(a, b, c) {
        if (!nl(a)) throw Error(p(405));
        var d = null != c && c.hydratedSources || null, e = false, f = "", g = kl;
        null !== c && void 0 !== c && (true === c.unstable_strictMode && (e = true), void 0 !== c.identifierPrefix && (f = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
        b = el(b, null, a, 1, null != c ? c : null, e, false, f, g);
        a[uf] = b.current;
        sf(a);
        if (d) for (a = 0; a < d.length; a++) c = d[a], e = c._getVersion, e = e(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e] : b.mutableSourceEagerHydrationData.push(
          c,
          e
        );
        return new ml(b);
      };
      exports.render = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, false, c);
      };
      exports.unmountComponentAtNode = function(a) {
        if (!ol(a)) throw Error(p(40));
        return a._reactRootContainer ? (Rk(function() {
          rl(null, null, a, false, function() {
            a._reactRootContainer = null;
            a[uf] = null;
          });
        }), true) : false;
      };
      exports.unstable_batchedUpdates = Qk;
      exports.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
        if (!ol(c)) throw Error(p(200));
        if (null == a || void 0 === a._reactInternals) throw Error(p(38));
        return rl(a, b, c, false, d);
      };
      exports.version = "18.3.1-next-f1338f8080-20240426";
    }
  });

  // node_modules/react-dom/index.js
  var require_react_dom = __commonJS({
    "node_modules/react-dom/index.js"(exports, module) {
      "use strict";
      function checkDCE() {
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
          return;
        }
        if (false) {
          throw new Error("^_^");
        }
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
        } catch (err) {
          console.error(err);
        }
      }
      if (true) {
        checkDCE();
        module.exports = require_react_dom_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/react-dom/client.js
  var require_client = __commonJS({
    "node_modules/react-dom/client.js"(exports) {
      "use strict";
      var m = require_react_dom();
      if (true) {
        exports.createRoot = m.createRoot;
        exports.hydrateRoot = m.hydrateRoot;
      } else {
        i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        exports.createRoot = function(c, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.createRoot(c, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
        exports.hydrateRoot = function(c, h, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.hydrateRoot(c, h, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
      }
      var i;
    }
  });

  // node_modules/react/cjs/react-jsx-runtime.production.min.js
  var require_react_jsx_runtime_production_min = __commonJS({
    "node_modules/react/cjs/react-jsx-runtime.production.min.js"(exports) {
      "use strict";
      var f = require_react();
      var k = /* @__PURE__ */ Symbol.for("react.element");
      var l = /* @__PURE__ */ Symbol.for("react.fragment");
      var m = Object.prototype.hasOwnProperty;
      var n = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner;
      var p = { key: true, ref: true, __self: true, __source: true };
      function q(c, a, g) {
        var b, d = {}, e = null, h = null;
        void 0 !== g && (e = "" + g);
        void 0 !== a.key && (e = "" + a.key);
        void 0 !== a.ref && (h = a.ref);
        for (b in a) m.call(a, b) && !p.hasOwnProperty(b) && (d[b] = a[b]);
        if (c && c.defaultProps) for (b in a = c.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
        return { $$typeof: k, type: c, key: e, ref: h, props: d, _owner: n.current };
      }
      exports.Fragment = l;
      exports.jsx = q;
      exports.jsxs = q;
    }
  });

  // node_modules/react/jsx-runtime.js
  var require_jsx_runtime = __commonJS({
    "node_modules/react/jsx-runtime.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_jsx_runtime_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // src/entry.tsx
  var import_client = __toESM(require_client());

  // src/App.tsx
  var import_react5 = __toESM(require_react());

  // src/shim.tsx
  var import_react = __toESM(require_react());
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  function FileCard({ children, lang, dir }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sa-card", lang, dir, children });
  }
  function useFileContext() {
    return { isOwnerUser: true };
  }
  function useLocalState(key, initial) {
    const k = "akhmim." + key;
    const [v, setV] = (0, import_react.useState)(() => {
      try {
        const raw = localStorage.getItem(k);
        return raw === null ? initial : JSON.parse(raw);
      } catch {
        return initial;
      }
    });
    const [err, setErr] = (0, import_react.useState)("");
    (0, import_react.useEffect)(() => {
      try {
        localStorage.setItem(k, JSON.stringify(v));
        setErr("");
      } catch {
        setErr("تعذر الحفظ في المتصفح.");
      }
    }, [v]);
    return [v, setV, { ready: true, message: err || "البيانات محفوظة على المتصفح ده في جهازك." }];
  }
  function CopyButton({ text, label, variant }) {
    const [state, setState] = (0, import_react.useState)("");
    const copy = async () => {
      let ok = false;
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try {
          ok = document.execCommand("copy");
        } catch {
          ok = false;
        }
        ta.remove();
      }
      setState(ok ? "اتنسخ ✓" : "النسخ اتمنع");
      setTimeout(() => setState(""), 1800);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: `sa-copy${variant === "primary" ? " is-primary" : ""}`, onClick: () => {
      void copy();
    }, children: state || label || "نسخ" });
  }
  function Group({ label, heading, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "sa-group", children: [
      label ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "sa-group-h", children: label }) : null,
      children
    ] });
  }
  function FileButton({ variant, compact, onClick, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sa-btn sa-btn-" + (variant || "secondary") + (compact ? " sa-btn-c" : ""), onClick, children });
  }

  // src/Ticket.tsx
  var import_react2 = __toESM(require_react());

  // src/template.ts
  var templateUrl = "data:image/jpeg;base64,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AAAAAAACJEJACM7NzTvXrfp88Senz//aAAwDAQACEAMRAAAh+0R5GOOOe+6yyyyygAAABNNNNNFtpWg4N23qYwww0MMMU995BBDDF/8A/vvogghP/wDzgEEF33HHC44rLLLLLK4889HHPU009jywLlJsIJLPPPPPHPPHX330001WctMesBnPhr0fLDYw45/X3kEEMMX/AP8AvvogghP/APzgEEF3kuN776IIIZ//AN5BBBNNNZxwwACUK9pG95xxxxxxxxxxxtNNNNNlxNRxxXEb48qyNZ1BBBMHWwCCCCG++/8A/wCsMMH/AO99NMMQwYi7bhFNNd998oAAAQww0MKFCDDEbamZ9NNNNMMMMc88888888888888MZlyyeHmZJ2U+8lSqCCCCG++++++++6DDCCCCCAAAE//AP8A/wB95BBBBBBBd9999/8A4pQQQSl7fcccccccccccccccccccccccMIMCWdIbOBpQYgxIhqwgghvvvvvvvvugwwgggggAABP/AP8A/wDfeQQQQQQQXfffff8A+MBBb31YOlUEEEEEEEEEEEEEEEEEEEEEEEEFFRXNpp/JmlAEcb+sIIb77777777oMMIIIIIAAAT/AP8A/wD33kEEEEEEF33333/+MAALX31YOlUEEEEEEEEEEEEEEEEEEEEEEEEUEGnnBlnyLUAFX/8ArCG++++++++6DDCCCCCAAAE//wD/AP33kEEEEEEF33333/8AjAAACX9hWDpVBBBBBBBBBBLBBBBBBBBBBBBBCpBkhObYIeVIDV//AKxvvvvvvvvugwwgggggAAD9v/8A/wB95BBBBBBBd9999/8A4wAAAgl4QFgaVQQQQQQQQQRTQQQRigzCjzxjxTQBX31o7E+lKK1f/wC/77777777oMMIIIIIAwATTz//AN95BBBBBBBd9999/wD7h+KQggiQAPgaVAQQQQQQQRz7agUpAmBge9CADRkF6CaHZLwKFY1f/wBf7777777oMMIIIIIABgYFfb/33kEEEEEEF33333//ACPY8iCCCoAA+DrUBBBBBLff+++1BZqVAlIUCAwkgmBesrUZRs+BvJ/9X++++++6DDCCCCCAAAU8849995BBBBBBBd9999//AIwIYgggggqAAvK61AQQQYNfvs8ZIAUk8I0swQ8YYMQ4dPSgqaNVlY6feV/vvvvugwwgghiO8884QQQQx+QQQQQQQXfffewgAgghjDDDAgqAgqK61AQQQQQ40AQQQQQQQQQQQggggggAFPKQKeHVlQqeQ1+rDTSUsss88888888888wh21cMccccfPPPPPPPPPPPPDUcKAqAgqKaXAQQQQQQQQQQQQQQQQQQggggggAAFPKQKbMVlQqQw13PPOAwwgggggggggggggAGV1QAAAAHffffffffffffffQAqgqAgqK6fAQQQQQQQQQQQQQQQQQggggggAAAFPKQKaAVlQ1Qw1/POAwwgggggggggggggAAAV1QAAAHfffffffffffffffQAqgqAnqK6fAQQQQQQQQQQQQQQQQggggggAAAABKKXKYHVkelAw1/OAwwgggggggggggggAAAAVlQAAHffffffffffffffffQBQAqHvIKafAQQQQQQQQQQQQQQQggggggAAAAAVKP+FR/FgQlAw1/wwwgggggggggggggAAAABmxgAHfffffffffffffffffR/CAvPPgKdfAQQQQQQQQQQQQQQggggggAAAAAAVPUxp+1FoQlAw00kMcccccccdfLAAAAgghrv7wQjjjjjjjks8888888897/vQgtPvgKVfAQQQQQQQQQQQQQggggggAAAAAAAXFT4mj2/gQlAw6gwgggggAABP/8A/wD995BBBBBBBd9999//AIwAAAgggggggggggnlPogKVfAQQQQQQQQQQQQggggggAAAAAAAgaaRGXMavAQlAw6ggggggAABP/wD/AP8AfeQQQQQQQXfffff/AOMAAAIIIIIIIIIIIJ75SIIGlXwEEEEEEEEEEEIIIIIIAAAAAAAIEWVPZs41bykJYMOoIIIIAAAT/wD/AP8A33kEEEEEEF33333/APjAAACCCCCCCCCCCCe++ACCBlV8BBBBBBBBBBCCCCCCAAAAAAAACEYJwnaHTW4BAWDBrCCCAAAE/wD/AP8A995BBBBBBBd9999//jAAJIEBFJKqfOJFgf8AvvgAggVFfAQQQQQQQQQggggggAAAAAAAAgPJc8LcCa3OAQFgQawggAABP/8A/wD995BBBBBBBd9999//AIwAADYJLFK4qLl/1AHfvvgAngWVdAQQQQQQQQggggggAAAAAAAAgVOJcL0t1V/NKRPgQawgAABP/wD/AP8AfeQQQQQQQXfffff/AOMAAAKHEIIIJKIA4l/77774B78ElVwEEEEEEEIIIIIIAAAAAAAAIAzhk44Owmv6zynz8EGsAAAT/wD/AP8A33kEEEEEEF33333/AHjCCCCCCCCCCCCCCCW88++2+f8A/jp2VAQQQQQQggggggAAAAAAAAgFOGX8NaD21vPPKfPgQaQ4AQgggAAAMMMMMMMLDDDDDHHzzzzzzzzzzzzzzzw884xDFPvfvhoxKbAQQQQggggggAAAAAAAggDOGWwAUs5Y/PPPKfPgQacggggggAAAAAAAAAHffffffffffffffffffffffYQQQQWPFPvPvo7gGWdCQQQgggggAAAAAAAgAfOGXwAQgna3/PPPKPOgQaQAggggAAAAAAAAAHffffffffffffffffffffffYQQQQQaPFPvPvlhLFGxcbCQQQwgAAAAAQQBXOJdV4AQhuex/PPPPKOAgQbaAgggAAAAAAAAAHffffffffffffffffffffffYQQQQQQaPFPvPvjmoz6L8XcLDDBQRCASTDHOJGS6NvSguWx/PPPPPbAQgRdoAggAAAAAAAAAHfffffffffbffffffffffffYQQQQQQQZvFIfPvIaHyhWlK2RXccPPPPPMdSdS7Kvw9K3Wx/PPPPPffgQhfVrBAABDDDDDDDEMMMMMMMMMJQNPPPPPOccccYQggQQQwwzjyQfvIYiZexXoeqPg/wDHGFHHH8NYSifUrxeXN/zzzzz33/4EL31b/wB95BBBBBBBd9999/8A4wABKAawggggggggnvvvvvvvvvvoQQfoQUSvKuD5GmWz9KAAAAFOBq2W2qL0W43vPPPPPff/AP4X/wB9U995BBBBBBBd9999/wD4wAACwQcwgggggggnvvvvvvvvvvoQQQQwQdSEzZouG2WBp2cYccYTZmnFx8TczvPPPPPPff8A/wD+9999U95BBBBBBBd9999//jAAAChBdoCCCCCCCe++++++++++hBBBBDBA39NBhZhp2UOkq27O6jJ9doTT+Ac71G8qiAc43/72/wDffFOQQQQQQQXfffff/wCMAAALIF322oIIIIJ77777777776EEEEEEMB0Jb381HLX090TZ7T77Bq121+whR6D/AAw9aZ7LfNLD+188QBBBBBBBd9999/8A4wAAAloXfffbwgggnvvvvvvvvvvoQQQQQQQnfRvvf+wwcbezMLjrzjn7jvjtPPPMSdaM3/PfOIhmpzW/PAAQQQQQXfffff8A+MAAAIYB33332oIIJ77777777776EEEEEEEFf33773/+8kEFHW00kAAAAAAABzzkmRQWHuAM0jAjdeoQcDAAEEEEF33333/+MAAAIJ9333332koJ7777X777b/6UEEEEEEF1f3377v8A/wD4wQQcQUYAAAAAAAHPJRVFWGXLrZlbrUGSPVHgAKAQQQXfffff/wCMAAAIILT3333338p777raxbXXxYLx8oCoIF31f337gH/+MEEEEEFz33kAAABzyWSlQnRWSH3330CzVXHAJgjy0EF33333/wDjAAACCCP999999/8Asvvvpd0I2Y8iYOhb0IaXffV/feAgf4wQQQQQXPfeQAAAFPJYHbANSO1zglPqAHAeBedvWMfaHfffff8A+MAAAIIJL333333/AO+r+++9f++++hBBBBByBd999/8AfQgA4wQQQRhXPdMQCQABPJb3fM5Fp1j+95Mes/XRNU9mHZUPcsssstLjzzzTTTT/AP8A/wD/AP7ggARww08888/77777776EIL33/wB9AALBBBBBFe4/pC2umJtdhikK1uPpT9F99e+AQz1I/eRYM/19999999999999h888888888888sBBBBBBBBBBBBBBBnPX9/8AYwHKgQQQQb3LJY44QQAvV/tWt0OnViAs8EIcAJqQJU+YDZQEffffffffffffefPPPPPPPPPPPPPLDQQQQQQQQQQQQQVv1/f4wnPagQQQXPfeQAAAAAPKZCQbT0n/AKAIIAAAAAT76wkthliSAHX33333333332Xzzzzzzzzzzzzzzzy0EEEEEEEEEEEFb9f2kIL334EEFz33kAAAAABT2Uvr736NzlnmMUGovP77z69JkcSV8lX33333333331zzzzzzzzzzzzzzzzzykEEEEEEEEEEFb9f2gIL3lYEFz33kAAAAAATwpindC36uHfxy1waDwL7zzz0IUik32kH333333333lXzzzzzzzzzzzzzzzzzzwkEEEEEEEEEH39f2gIDkFYFz33kAAAAAATzyHCFiQtfwKIAAAACT77zzzz0ZWRcYGGpvHHHHHHGQ/wC++88888+++884AAAAAEMs22uOOOOOdvPd9oAABBWc995AAAAAAE88oVI8DqW/4CAAAAAE++888889+9UA+08loCCCCCO29999/wDvvvvvPPPOAgggggnvvi1fffffffffff6AAgQ1vfeQAAAD3RHu5ryVbKH+LCTSw+hL/vuNvN9/PfuQqKQAFaAgghtHfffff/vvvvvPPPOAgggggnvvvvnPfffffffff4aAggww/eQAAABBGUobSkK/WzndfTDg6NXFqVWkvPN/PfqAqB6AVVin7Pffffff/vvvvvPPPOAgggggnvvvvvr9ffffffff4QaAngxauQAAAAABPPPHHk4aBaPTvUAAABPvvPgnPPPPOf6AqFaDSDXffffffff/AL7777zzzzgIIIIIJ77777777z333333+EEGh74X+oAAAAUnavnOxT2xqRwD3DsskLPKQ/jX83zzzgD+g6gZ/wAQV9999999/wDvvvvvPPPOAgggggnvvvvvvvvqffffff4QQQVPvv8A+sAAAfOT+RcJ/eZa/wBpm1aFqzR2jhXu0aE880FNzR8+D39AV999999/+++++88884CCCCCCe+++++++++59999/hBBBBU++/wDqQAAABP8Azzzz326heKMjQs8Cb77zzzytmVCR/wDqDB8rHDVo999999/+++++88884CCCCCCe++++7/5273yaq54jZMBBCU+j++pAAAE8888899//AP1xr2bQXaFPvusA2Jhghf8A/wDqDB+36w5g99999/8AvvvvvPPPOAgggggnvvvvv18+LPVDIKvfC4/wQglIw/vtQABPPPPPPff/AP8A7TaPQN4E9IjLQlM1nUd//wD/AOkK3ppwzRT3333/AO++++88884CCCCCCe++++++vN/tNPKtuOiCCxCCCIDD+iVAE8888899/wD/AP8AvDu6zkMlXWLR1ahww3+//wD/AGB7DfCVkhz333/77777zzzzgIIIIIJ77777zzzzzz7HHHO9088844JygMOIJUTzzzzz33//AP8A/wD8tday0wjUqYsMMMMX/wD/AP8A2FSbmySSBXzzzzzzzzzzzzzwwwwwwx223/8A/wD/AP8A/wD/AP8APPLRxxx158/W8oDDCCV8888899//AP8APbb+/VGgtHQzIzcUIMPPPLPEE2T66Alizzzzzzzzzzzzzzzzzzzzz333333333333332wEEEEX/+kJb6kMAISjzzzz33/wD/AOiwrRFFN5sG8wCBOL2Qh2SZw8GzIfO2WGf/ADzzzzzzzzzzzzzzzzzz3333333333333330EEEEX/8A/DCW+oACE/o88899/wD/AP8A/P8AnTVRQsjpVK1Gxj+PuYc3jGlVRUZ2BZf/ADzzzzzzzzzzzzzzzzz3333333333333333kEEEX/wD/APgwlPqghP8A+nzz33//AP8A/wCK3zzzzywJa+WFxXFVCkF30lGhRFQlg3lXvzzzzzzzzzzzzzzzzz3333333333333332AEEEX/AP8A/vjwlPqBPf8Aynz32yI5EpSd5jYUWugjOf0wuxpzmmUK8MHlZvqtiEFavf777777777777777/8A/wD8888888888885jzzz/ffdMNGs3vrvffOAPff6McgywYlSwUdg1clLmocTY95K4gLW161qo0hAQV/vvvvvPPPOAgggggnvvvvvvvvvPPLADDEA88/PvtrvjvvvvutvfeAQPf8A/wDvq98888888+iCCCCW++vbDKyyiCCSyCPS+5BBX++++88884CCCCCCe+++++++++++q0IwhHOO+++++++++++6AW95BBA//wD/AOrzzzzzzzz6IIIIIIJb77689/MMMONOMEYEMEFf777zzzzgIIIIIJ777777777777zyEJ77777rb7Lr7r7pLIIBbkEEFz//AP8AzU9g8cpTu733wrUnwcdePDzv/wDEqk80wlQEMEFf77zzzzgIIIIIJ777777777777ECU777LI888888889IIIIIJIEEF3z//AP8A/SkPTLePH4Z/0j1BOp39KA+hnB/Mv/mQVAQAQV/vPPPOAgggggnvvvvvvuu/ZDARXPupz/8A/PPPLLPfP+888IIIMEF33z//AP8A4ww3z3dogoIgkIR/vvfj9fv7XPHT3+QQVAXAQVfPPPOAhg6AcUcMAPPDbTffeYXPup3/APvII444444ooJLPf88qs0X33z//APjDDeYt2ppdPlA3G31+1ohkvF/7de65BBBAf/BBV888/OHhBBBBBBBd9999995F8+if/wAgjvtu8gw9stvvrjgk8/8A/wB9999//jDDKecZHfpz7UVK3QE8YfzUPx8lg7wBBBBC9/BBc7iPe+hBBBBBBBd9999995F+6H/6Ce/62RPrWTBwqiJy5mKCTCA198z/AIww37Hv77fvrj/aYgxso+nP/wD/AP8A7f8AkEEEEeHGOPN/7776EEEEEEEF3333333kXzp/+I7/ALDO79cs+tvKhtN0Mx2uC/sA8iDjDDf/AP8A/wD++++++4CCCCAA0Nt9QwAAAAwSghxAiBDD/wDvvoQQQQQQQXffffffeRfOn/5nv8xwwwwww4QwwwQQUQwQ89h87Yggww3/AOTP/wB1q+ww4CCBEIIE+98gBBBOJBDDBBBICBDD/wDvoQQQQQQQXfffffffYfOn+5tcQRTTRTTTTTTTTTTTTTTTSU1qlwhqw378xwKvE5nu3hjWM8ABemX2Yx64PGGKAdg36ggQw/6ogwwwwwwwwwwwwwww3vOAHffffffffffffffffffffbNPKQePmhvq3/77TDbTDDDejYcUcMBLvbA6eY00kgwyQQX/AOoIkMP8kEEEEEEEEEEEEEEEEX74Ib//AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD8bykG1er76v8A/wD/AP777777gIIIIAATX3yQEEggEQMMEoh//wDueoDDipBBBBBBBBBBBBBBBBf+iG//AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP1vKQ/V7vvq/wD/AP8AvvvvvuAggggABOZyof7GyV6RQql2lf8A/wD/AP6Q3wKQQQQQQQQQQQQQQQRfqgn/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/W8pD972++r/AP8A777777gIIIIAAT33yJFJJMKGpxJAkX//AP8A/frX/wAAYEEEEEEEEEEEEEEF/wCiG/8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD+nykP2tb76n/777777gIIIIAAT33yAEEEEEEMMEEF/wD/AP8A/wA3+9//AAEEwgjjjjjjjjjjgk/9jlfcccdfffffffffffffffffffPvQw/a1vvt/vvvvvuAggggABPffIAQQQQQQwwQQX//AP8A/wDI1vvf/wAAEEF33333333320l75ftb+8N8MMMMMMMMMMMMMMMMMMMMMMMP2tb6Jb77777gIIIIAAT33yAEEEEEEMMEEF//AP8A/wDyMNb73/8AABBd99999999995B8q/qf/HHrDDDDDDDDDDDDDDDDDDDDDDpD9rWiDU++++4CCCCAAE998gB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";

  // src/photos/logo.svg
  var logo_default = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 545 236" width="545" height="236"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="%23e3ad2c"/><stop offset="1" stop-color="%23c98a0e"/></linearGradient></defs><path fill="url(%23g)" d="M130.67 118.36C130.05 117.74 130.03 117.31 130.62 116.68C131.42 115.81 134.86 114.09 137.58 113.19C140.84 112.11 143.46 111.17 145.83 110.22C147.58 109.53 148.53 109.10 153.08 107.01C153.90 106.63 155.25 105.88 156.08 105.35C156.91 104.81 157.92 104.21 158.33 104.00C159.02 103.66 161.06 102.27 163.27 100.65C168.06 97.13 160.39 96.04 146.52 98.26C142.68 98.88 141.10 99.22 138.11 100.08C132.09 101.80 128.74 102.26 128.00 101.47C126.75 100.12 128.48 98.18 131.92 97.07C132.83 96.78 134.38 96.23 135.36 95.85C138.32 94.71 144.30 94.00 150.91 94.00C156.05 93.99 159.53 93.67 163.58 92.83C172.29 91.02 175.67 89.48 181.95 84.48C184.76 82.24 185.44 82.18 204.50 82.51C212.77 82.65 216.60 80.13 218.58 73.27C219.36 70.54 218.90 69.32 216.58 68.00C214.02 66.53 214.06 64.79 216.70 62.68C223.64 57.14 232.41 52.15 238.83 50.09C239.34 49.93 240.26 49.57 240.88 49.31C242.95 48.41 247.99 47.36 254.42 46.48C258.25 45.96 258.25 45.96 273.42 45.83C281.76 45.75 290.31 45.62 292.42 45.52C294.53 45.42 297.91 45.26 299.94 45.17C301.97 45.07 304.25 44.88 305.02 44.74C305.79 44.61 307.77 44.34 309.41 44.16C311.06 43.97 312.90 43.72 313.50 43.59C315.60 43.13 320.42 42.01 321.00 41.84C325.24 40.58 339.38 40.71 347.73 42.09C350.06 42.47 354.52 42.90 360.76 43.35C366.23 43.73 380.22 43.35 382.57 42.74C386.27 41.80 385.60 38.76 381.05 35.86C380.43 35.46 379.00 34.55 377.88 33.83C376.77 33.11 374.59 31.80 373.05 30.91C371.51 30.02 369.57 28.82 368.75 28.26C367.93 27.69 366.61 26.86 365.83 26.41C364.22 25.49 358.38 21.82 357.50 21.18C352.85 17.78 351.73 16.24 353.01 14.97C353.76 14.22 354.58 14.36 356.46 15.54C357.26 16.05 358.47 16.74 359.15 17.08C359.82 17.42 361.55 18.43 362.98 19.33C364.41 20.22 366.21 21.30 366.97 21.72C367.73 22.15 368.86 22.85 369.47 23.30C370.08 23.74 370.96 24.32 371.42 24.58C374.00 26.07 378.25 28.66 379.33 29.42C380.02 29.90 381.31 30.70 382.20 31.19C383.09 31.68 384.67 32.67 385.70 33.38C386.74 34.10 388.93 35.57 390.58 36.66C394.03 38.92 395.91 40.43 399.62 43.86C403.55 47.51 414.69 58.94 415.56 60.23C417.59 63.24 412.83 65.31 407.75 63.62C406.74 63.29 405.05 62.78 404.00 62.50C402.95 62.21 401.45 61.69 400.67 61.33C399.89 60.98 398.69 60.48 398.00 60.24C397.31 59.99 395.89 59.36 394.83 58.84C393.78 58.31 392.24 57.63 391.42 57.33C390.59 57.03 388.90 56.32 387.67 55.74C386.03 54.98 384.72 54.51 382.83 54.03C381.41 53.66 379.43 53.13 378.43 52.85C370.12 50.51 358.92 50.19 351.72 52.08C344.76 53.91 340.36 56.69 336.29 61.83C335.67 62.61 334.79 63.70 334.33 64.25C330.94 68.29 331.99 70.59 337.83 71.92C340.66 72.56 343.89 73.36 346.17 73.99C347.50 74.35 349.83 74.85 351.34 75.08C353.20 75.37 354.81 75.75 356.33 76.24C357.57 76.65 359.67 77.25 360.99 77.58C364.65 78.50 370.69 81.20 374.24 83.49C375.35 84.21 377.01 85.17 377.95 85.64C378.88 86.11 380.83 87.23 382.28 88.14C383.73 89.04 385.97 90.42 387.25 91.20C388.53 91.97 390.18 92.99 390.92 93.45C391.65 93.91 393.41 94.91 394.83 95.67C396.25 96.43 398.65 97.85 400.17 98.83C401.68 99.81 403.47 100.91 404.15 101.27C407.40 102.98 408.09 105.07 406.06 107.03C404.08 108.94 402.71 108.69 398.75 105.72C397.28 104.62 395.33 103.23 394.42 102.62C393.50 102.02 392.15 101.10 391.42 100.58C390.68 100.06 389.71 99.45 389.25 99.22C388.79 98.98 387.70 98.29 386.83 97.67C385.96 97.04 384.65 96.18 383.92 95.74C383.18 95.30 381.87 94.41 381.00 93.76C376.21 90.17 369.03 85.97 368.22 86.29C366.56 86.92 371.23 90.59 379.42 95.08C380.63 95.75 381.40 96.29 382.67 97.39C383.08 97.74 383.98 98.36 384.67 98.76C386.86 100.04 393.77 106.17 395.68 108.56C397.28 110.54 396.09 111.97 392.98 111.79C390.51 111.65 389.40 110.87 385.88 106.79C385.11 105.90 384.14 104.89 383.71 104.54C383.29 104.20 382.21 103.24 381.31 102.40C380.27 101.43 379.16 100.60 378.22 100.07C377.42 99.62 376.13 98.80 375.34 98.25C373.62 97.03 368.48 93.63 366.42 92.33C365.59 91.82 364.32 90.96 363.58 90.43C360.56 88.26 354.92 86.00 350.42 85.16C349.41 84.97 346.78 84.37 344.58 83.84C342.38 83.30 340.13 82.77 339.58 82.67C339.03 82.56 337.72 82.19 336.67 81.83C335.61 81.48 332.84 80.78 330.50 80.27C328.16 79.76 325.09 79.08 323.67 78.75C319.30 77.75 316.35 77.82 313.00 79.02C308.33 80.70 308.40 80.68 306.22 80.85C302.35 81.16 300.21 80.66 295.65 78.36C294.03 77.54 292.19 76.70 291.57 76.49C290.94 76.29 289.71 75.80 288.84 75.41C286.94 74.57 285.28 74.03 282.12 73.24C280.81 72.91 278.40 72.28 276.75 71.83C272.28 70.60 265.90 69.60 263.33 69.72C259.35 69.90 257.96 70.75 254.19 75.33C250.19 80.19 244.54 84.58 240.36 86.07C238.12 86.87 232.95 88.14 230.58 88.48C226.62 89.05 223.17 89.48 221.08 89.67C219.98 89.77 218.22 89.96 217.17 90.09C213.05 90.59 207.95 91.01 201.06 91.42C189.55 92.09 189.25 92.19 176.00 99.46C174.58 100.24 173.22 101.02 172.98 101.19C172.74 101.35 171.39 102.11 169.98 102.88C165.87 105.12 163.16 106.67 162.08 107.39C161.17 108.01 158.71 109.33 154.67 111.36C151.93 112.73 140.32 116.73 137.13 117.40C136.06 117.63 134.56 118.00 133.80 118.23C131.44 118.94 131.25 118.95 130.67 118.36Z"/><path fill="%23ee3b47" d="M324.67 223.00C320.42 222.85 319.91 222.45 316.55 216.75C315.41 214.81 312.45 210.02 309.65 205.58C308.90 204.39 307.71 202.44 307.01 201.25C306.31 200.06 305.36 198.52 304.90 197.83C304.43 197.15 303.49 195.60 302.80 194.41C297.67 185.56 296.70 184.50 293.66 184.37C289.63 184.19 288.87 184.85 287.07 190.08C283.31 200.98 284.12 200.23 276.03 200.30C269.46 200.36 268.97 200.22 268.08 198.10C267.68 197.15 268.53 194.10 271.21 186.75C271.81 185.10 273.21 181.09 274.31 177.83C275.41 174.58 276.77 170.60 277.32 169.00C278.64 165.18 278.58 164.52 276.77 163.53C275.89 163.05 235.33 163.10 234.52 163.58C233.29 164.31 233.20 164.65 233.92 165.95C234.27 166.57 234.78 167.52 235.06 168.05C236.36 170.59 236.01 170.53 249.96 170.56C262.87 170.59 262.53 170.55 263.33 171.86C264.13 173.18 262.84 177.98 261.27 179.56C260.00 180.82 261.10 180.74 244.92 180.83C230.71 180.91 230.40 180.92 229.84 181.26C228.79 181.87 228.61 182.40 228.98 183.85C229.16 184.53 229.35 185.37 229.41 185.71C229.47 186.06 229.75 186.61 230.05 186.95C231.10 188.14 230.21 188.07 245.67 188.17C261.05 188.26 260.08 188.19 260.92 189.31C261.76 190.43 260.23 196.61 258.57 198.78C257.38 200.35 258.81 200.24 237.43 200.30C216.33 200.34 216.46 200.35 214.41 199.34C211.76 198.04 210.75 196.28 210.76 193.00C210.77 190.47 210.71 190.66 215.75 176.17C216.92 172.82 218.79 167.42 219.90 164.17C223.79 152.87 224.60 151.81 229.83 151.17C231.74 150.94 324.94 150.94 327.17 151.17C333.77 151.86 337.17 155.68 336.09 161.19C335.78 162.79 333.68 169.53 332.83 171.67C330.07 178.60 326.32 182.10 319.95 183.69C317.23 184.37 316.35 184.96 316.34 186.13C316.33 186.96 316.83 187.80 320.96 194.02C323.06 197.17 325.06 200.24 325.42 200.83C325.77 201.43 326.68 202.82 327.43 203.92C328.18 205.02 329.69 207.30 330.79 209.00C331.89 210.70 333.73 213.53 334.89 215.31C337.55 219.38 337.83 220.49 336.55 222.01C335.72 223.00 332.37 223.28 324.67 223.00ZM21.67 200.08C15.62 198.86 12.89 194.39 14.70 188.67C15.95 184.73 16.60 184.45 24.36 184.53C30.49 184.60 30.26 184.54 32.47 186.54C33.47 187.45 34.05 187.85 34.55 187.97C35.81 188.29 50.59 188.26 51.58 187.94C53.77 187.25 55.47 184.15 54.47 182.68C53.57 181.34 54.41 181.43 40.75 181.32C27.22 181.22 27.68 181.26 25.17 180.05C21.91 178.48 20.26 175.32 20.80 171.65C21.02 170.09 23.73 161.96 24.59 160.28C27.12 155.29 32.11 151.79 37.58 151.17C39.70 150.93 68.80 150.94 71.04 151.18C78.25 151.96 81.59 157.47 78.81 163.98C77.69 166.58 77.23 166.74 70.33 166.81C63.28 166.88 63.41 166.90 61.60 165.17C59.39 163.06 60.62 163.25 49.17 163.25C38.05 163.25 38.05 163.25 37.35 164.40C36.73 165.39 37.81 167.97 39.29 169.05C40.77 170.12 40.29 170.08 52.92 170.09C65.21 170.10 65.58 170.13 67.79 170.97C72.88 172.91 74.74 178.87 71.70 183.55C71.00 184.63 70.93 184.84 70.82 186.16C70.23 192.83 64.19 199.04 57.25 200.10C55.12 200.43 23.29 200.41 21.67 200.08ZM86.50 200.08C81.93 199.30 79.25 196.75 78.74 192.73C78.52 190.98 79.50 187.57 83.33 176.75C84.08 174.64 85.36 170.97 86.17 168.58C91.95 151.56 91.90 151.67 94.19 151.18C95.08 150.99 104.58 150.93 105.48 151.10C107.53 151.52 108.18 154.11 107.01 157.29C105.99 160.07 104.27 165.03 102.84 169.33C102.12 171.49 100.84 175.20 100.00 177.58C96.86 186.47 96.83 186.66 98.68 187.75C99.39 188.17 116.07 188.26 117.86 187.86C120.24 187.33 120.43 186.99 123.51 178.17C126.66 169.12 128.85 162.79 130.33 158.45C132.95 150.77 132.69 150.95 141.37 151.03C150.49 151.12 150.35 149.87 143.45 169.75C142.40 172.78 140.59 178.03 139.43 181.42C136.39 190.26 135.77 191.67 134.20 193.37C133.66 193.94 132.92 194.87 132.54 195.42C130.86 197.90 128.25 199.37 124.25 200.09C122.40 200.43 88.44 200.42 86.50 200.08ZM146.08 200.16C145.80 200.08 145.31 199.74 145.00 199.41C143.97 198.35 144.08 197.61 146.33 191.08C147.37 188.06 149.13 182.88 150.25 179.58C151.37 176.28 152.79 172.23 153.40 170.58C154.01 168.93 155.49 164.67 156.68 161.12C159.54 152.57 159.69 152.28 161.50 151.43C162.55 150.94 202.87 150.88 204.92 151.36C209.74 152.50 212.09 155.24 212.07 159.67C212.06 161.75 212.06 161.75 209.97 167.92C206.51 178.11 205.10 180.68 202.30 181.91C201.53 182.25 200.94 182.69 200.08 183.57C198.64 185.05 197.68 185.47 195.25 185.67C194.33 185.75 193.22 185.93 192.77 186.07C192.05 186.30 190.34 186.33 179.75 186.33C163.63 186.33 165.18 185.73 162.66 192.93C159.97 200.63 160.38 200.34 152.01 200.32C149.03 200.31 146.36 200.24 146.08 200.16ZM187.92 174.48C190.35 174.04 191.26 172.98 192.57 169.08C193.69 165.79 193.57 164.59 192.04 163.64C191.32 163.19 172.70 162.93 170.73 163.34C168.90 163.72 168.56 164.55 169.52 166.29C170.18 167.49 170.20 167.57 170.07 168.48C169.57 171.87 170.25 173.98 172.00 174.47C172.83 174.71 186.67 174.72 187.92 174.48ZM313.45 172.30C316.12 171.54 318.59 166.15 317.08 164.36C316.10 163.20 316.68 163.26 305.42 163.20C294.17 163.14 293.73 163.16 292.99 163.78C292.13 164.51 292.11 164.68 292.77 165.93C293.20 166.73 293.41 167.40 293.52 168.23C293.83 170.77 294.69 172.12 296.25 172.52C297.23 172.77 312.49 172.58 313.45 172.30ZM389.30 160.50C387.02 159.81 386.75 157.27 388.57 153.70C389.81 151.27 390.38 151.09 397.18 151.03C402.78 150.98 402.78 150.98 403.52 151.53C405.68 153.17 405.44 156.35 403.02 158.17C402.59 158.49 401.86 159.11 401.41 159.55C400.95 159.98 400.32 160.41 400.00 160.50C399.30 160.70 389.94 160.70 389.30 160.50Z"/><path fill="%23f6ecd6" d="M349.50 200.21C343.56 199.88 342.22 197.10 344.60 190.02C347.10 182.55 347.01 182.61 355.39 182.70C361.74 182.76 362.17 182.93 362.38 185.48C362.60 188.14 362.90 188.25 369.50 188.25C377.08 188.25 376.57 188.67 379.59 179.95C385.76 162.16 384.21 164.11 392.25 164.03C398.87 163.96 399.13 163.99 400.03 164.84C401.19 165.95 401.52 164.73 394.80 184.17C390.47 196.71 387.57 199.65 379.00 200.17C376.83 200.30 351.81 200.34 349.50 200.21ZM409.13 200.16C405.19 199.80 402.49 197.57 401.83 194.15C401.56 192.78 401.86 191.41 403.42 186.83C415.11 152.49 414.57 153.80 417.75 152.21C419.82 151.18 415.62 151.25 474.78 151.25C535.95 151.25 529.34 151.10 530.30 152.52C531.12 153.71 528.81 160.84 527.17 162.19C526.11 163.06 526.17 163.06 514.64 163.16C503.85 163.25 503.85 163.25 503.35 163.74C502.46 164.59 502.50 164.87 503.83 166.76C505.27 168.82 505.36 168.50 496.68 193.46C494.22 200.57 494.59 200.34 485.33 200.27C478.18 200.21 477.93 199.89 480.11 193.58C480.71 191.84 482.34 187.08 483.75 183.00C485.15 178.92 486.98 173.66 487.81 171.31C489.86 165.48 489.94 164.90 488.75 163.86C487.91 163.12 489.56 163.15 456.20 163.20L425.31 163.25L424.72 163.89C424.01 164.67 424.04 164.88 425.16 166.75C425.60 167.48 426.16 168.44 426.40 168.88C427.42 170.68 426.60 170.57 440.49 170.67C453.93 170.76 453.50 170.72 454.31 171.75C455.23 172.93 453.67 178.28 451.98 179.73C450.87 180.68 451.02 180.67 436.22 180.67C421.66 180.67 420.91 180.70 420.14 181.44C419.47 182.08 419.43 182.37 419.81 183.63C419.99 184.25 420.22 185.19 420.32 185.72C420.52 186.83 420.97 187.55 421.72 187.96C422.21 188.23 423.38 188.26 436.33 188.33C452.03 188.43 451.29 188.37 452.02 189.57C452.51 190.38 452.40 191.22 451.40 194.17C449.95 198.45 449.21 199.57 447.52 200.00C446.61 200.24 411.54 200.39 409.13 200.16Z"/></svg>';

  // src/stations.ts
  var ALL_STATIONS = [
    "ابو تيج",
    "ابو سمبل 1",
    "ابو سمبل 2",
    "ابو قرقاص",
    "اخميم",
    "ارمنت",
    "اسنا",
    "اسوان",
    "اسيوط",
    "اسيوط 2",
    "افواج المنيا",
    "الاسماعيليه",
    "الاضافيه - المنيا",
    "الاقصر",
    "البلينا",
    "الترجمان",
    "الجيزه",
    "الخلوه",
    "الزقازيق",
    "السويس",
    "الطور",
    "العاصمه الاداريه",
    "العالمين الجديده",
    "العامريه",
    "العريش",
    "العلمين الجديده",
    "العين السخنه",
    "الغردقه",
    "الغردقه 2",
    "الفيوم",
    "اللوتس",
    "المطار",
    "المعموره",
    "المنشاه",
    "المنصوره",
    "المنيا",
    "النقيب - فيصل",
    "برديس",
    "بورسعيد",
    "جامعه المنصوره",
    "جراج السلام",
    "جرجا",
    "جهينه",
    "رمسيس - السبتيه",
    "رمسيس",
    "رمسيس - محطه مصر",
    "زمرده 3",
    "زهران",
    "ساقلته",
    "سفاجا",
    "سمالوط",
    "سوهاج",
    "سوهاج - الكورنيش",
    "سيدي جابر",
    "شرم - الرويسات",
    "شيراتون الغردقه",
    "صقر قريش",
    "طما",
    "طهطا",
    "عبد المنعن رياض",
    "عدلي منصور",
    "قنا",
    "ماربيلا",
    "مارينا 4",
    "مارينا 2",
    "محرم بك",
    "محطه اسيوط",
    "مدينه نصر حي شرق سوهاج",
    "مرسي مطروح",
    "مطار برج العرب",
    "ملاوي 2",
    "ملوي",
    "ميامي",
    "نادي السكه",
    "نجع حمادي",
    "نوبيع"
  ];

  // src/Ticket.tsx
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var SA = true;
  function downloadPng(url, name) {
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  var W = 1536;
  var H = 1600;
  var BOXES = {
    from: { x: 1096, y: 192, w: 338, h: 86 },
    to: { x: 727, y: 192, w: 336, h: 86 },
    date: { x: 727, y: 405, w: 707, h: 86 },
    time: { x: 727, y: 671, w: 707, h: 86 },
    seat: { x: 727, y: 937, w: 707, h: 86 },
    code: { x: 727, y: 1203, w: 707, h: 86 }
  };
  var FROM_QUICK = ["اخميم", "الجيزه", "سوهاج", "الخلوه"];
  var TO_QUICK = ["الجيزه", "سوهاج", "الخلوه"];
  function norm(t) {
    return t.replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
  }
  var FONT = '"SF Arabic", "Geeza Pro", "Noto Naskh Arabic", "Noto Sans Arabic", "Segoe UI", Tahoma, sans-serif';
  function todayIso() {
    const d = /* @__PURE__ */ new Date();
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  }
  function fmtDate(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
    return m ? `${m[3]}/${m[2]}/${m[1]}` : iso;
  }
  var darkLogo = null;
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  var NOTE_LINES = [
    ["توقيتات السفر مدونة بنظام 24", "ساعة"],
    ["التأكد من تاريخ وميعاد الرحلة", "قبل مغادرة المكتب"],
    ["في حالة نسيان أو ضياع هذه", "الرسالة لا يحق للراكب المطالبة", "بالتذكرة"],
    ["يُرجى إظهار هذه الرسالة", "لموظف الشباك لطباعة التذكرة"],
    ["يُرجى التواجد قبل الرحلة بوقت", "كافٍ، التأخير مسؤولية الراكب"],
    ["رحلة سعيدة يا فندم، إن شاء الله", "توصل بالسلامة"]
  ];
  var NOTE_Y = [563, 683, 802, 970, 1090, 1210];
  function drawPreviewBase(ctx, onLogo) {
    const gold = "rgba(217,182,111,.38)";
    ctx.fillStyle = "rgba(255,255,255,.045)";
    ctx.strokeStyle = gold;
    ctx.lineWidth = 3;
    [[44, 44, 592, 1350], [670, 44, 821, 1350], [44, 1426, 1447, 128]].forEach((p) => {
      rr(ctx, p[0], p[1], p[2], p[3], 40);
      ctx.fill();
      ctx.stroke();
    });
    Object.keys(BOXES).forEach((k) => {
      const b = BOXES[k];
      rr(ctx, b.x, b.y, b.w, b.h, 26);
      ctx.fillStyle = "rgba(255,255,255,.07)";
      ctx.fill();
      ctx.strokeStyle = "rgba(217,182,111,.3)";
      ctx.lineWidth = 2;
      ctx.stroke();
    });
    ctx.direction = "rtl";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#d9b66f";
    ctx.font = `700 40px ${FONT}`;
    ctx.textAlign = "right";
    [["من:", 1434, 142], ["إلى:", 1063, 146], ["تاريخ السفر:", 1434, 356], ["ميعاد السفر:", 1434, 622], ["رقم المقعد:", 1434, 888], ["كود الطباعة:", 1434, 1154]].forEach((l) => ctx.fillText(l[0], l[1], l[2]));
    ctx.fillStyle = "#e9dcc0";
    ctx.font = `700 37px ${FONT}`;
    NOTE_LINES.forEach((ls, i) => ls.forEach((s, j) => {
      ctx.fillText(s, 560, NOTE_Y[i] + j * 51);
    }));
    ctx.fillStyle = "#e03a46";
    NOTE_Y.forEach((y) => {
      ctx.beginPath();
      ctx.arc(590, y, 8, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.textAlign = "center";
    ctx.fillStyle = "#f3e7c9";
    ctx.font = `700 42px ${FONT}`;
    ctx.fillText("سوبرجيت معاك في كل مكان", 767, 1491);
    ctx.fillStyle = "#e03a46";
    [478, 1058].forEach((x) => {
      ctx.beginPath();
      ctx.arc(x, 1491, 9, 0, Math.PI * 2);
      ctx.fill();
    });
    if (!darkLogo) {
      darkLogo = new Image();
      darkLogo.onload = onLogo;
      darkLogo.src = logo_default;
    }
    if (darkLogo.complete && darkLogo.naturalWidth) ctx.drawImage(darkLogo, 110, 90, 440, 191);
  }
  function canvasDataUrl(c) {
    return new Promise((res, rej) => {
      c.toBlob((b) => {
        if (!b) {
          rej(new Error("no blob"));
          return;
        }
        const fr = new FileReader();
        fr.onload = () => res(String(fr.result));
        fr.onerror = () => rej(new Error("read failed"));
        fr.readAsDataURL(b);
      }, "image/png");
    });
  }
  function draw(canvas, img, values, preview = false, onLogo = () => {
  }) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const k = canvas.width / W;
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.clearRect(0, 0, W, H);
    if (preview) drawPreviewBase(ctx, onLogo);
    else ctx.drawImage(img, 0, 0, W, H);
    ctx.direction = "rtl";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = preview ? "#f3e7c9" : "#1a1a1a";
    Object.keys(BOXES).forEach((k2) => {
      const text = values[k2].trim();
      if (!text) return;
      const b = BOXES[k2];
      let size = 44;
      ctx.font = `700 ${size}px ${FONT}`;
      while (size > 20 && ctx.measureText(text).width > b.w - 44) {
        size -= 2;
        ctx.font = `700 ${size}px ${FONT}`;
      }
      ctx.fillText(text, b.x + b.w / 2, b.y + b.h / 2 + 3);
    });
  }
  function normPhone(raw) {
    let d = raw.replace(/[\u0660-\u0669]/g, (c) => String(c.charCodeAt(0) - 1632)).replace(/[\u06F0-\u06F9]/g, (c) => String(c.charCodeAt(0) - 1776));
    const intl = /^\s*(\+|00)/.test(d);
    d = d.replace(/\D/g, "");
    if (d.startsWith("00")) d = d.slice(2);
    if (!intl && d.startsWith("0")) d = "20" + d.slice(1);
    else if (!intl && /^1[0125]\d{8}$/.test(d)) d = "20" + d;
    if (d.startsWith("20")) return /^201[0125]\d{8}$/.test(d) ? d : null;
    return /^[1-9]\d{9,14}$/.test(d) ? d : null;
  }
  function Field({ label, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "tk-field", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "tk-label", children: label }),
      children
    ] });
  }
  function StationPick({ label, value, onChange, quick }) {
    const [open, setOpen] = (0, import_react2.useState)(false);
    const q = norm(value);
    const list = q ? ALL_STATIONS.filter((s) => norm(s).includes(q)) : ALL_STATIONS;
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "tk-field", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "tk-label", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "tk-chips", children: quick.map((s) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "tk-chip", "aria-pressed": value === s, onClick: () => {
        onChange(s);
        setOpen(false);
      }, children: s }, s)) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "tk-input", value, onChange: (e) => {
        onChange(e.target.value);
        setOpen(true);
      }, onFocus: () => setOpen(true), onBlur: () => setOpen(false), placeholder: "ابحث عن محطة أو اكتبها", "aria-label": label, autoComplete: "off" }),
      open ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "tk-list", role: "listbox", "aria-label": `محطات ${label}`, children: list.length ? list.map((s) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", role: "option", "aria-selected": value === s, className: "tk-opt", onPointerDown: (e) => e.preventDefault(), onClick: () => {
        onChange(s);
        setOpen(false);
      }, children: s }, s)) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "tk-none", children: "مفيش محطة بالاسم ده، هيتكتب زي ما كتبته." }) }) : null
    ] });
  }
  var READY_MSG = `تم الحجز يا فندم 

في حالة نسيان او ضياع هذه الرسالة لا يحق للراكب المطالبة بالتذكرة 
يرجي اظهار هذه الرساله لموظف الشباك لطباعة التذكرة 
يرجي التواجد قبل الرحلة بوقت كاف التأخير مسؤولية الراكب
رحلة سعيدة يا فندم إن شاء الله توصل بالسلامة`;
  var HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"));
  var MINS = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, "0"));
  function TimePick({ hh, mm, setHh, setMm }) {
    const [open, setOpen] = (0, import_react2.useState)(false);
    const pr = (0, import_react2.useRef)(null);
    (0, import_react2.useEffect)(() => {
      if (open && pr.current) pr.current.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }, [open]);
    const step = (d) => {
      const n = (parseInt(mm, 10) + d + 60) % 60;
      setMm(String(n).padStart(2, "0"));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "tk-tp", dir: "ltr", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: "tk-tpbtn", "aria-expanded": open, onClick: () => setOpen(!open), children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: hh ? `${hh} : ${mm}` : "اختار الميعاد" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { "aria-hidden": "true", children: open ? "▴" : "▾" })
      ] }),
      open ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "tk-tppanel", ref: pr, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "tk-tphead", children: "الساعة" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "tk-tpgrid tk-tph", children: HOURS.map((h) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "tk-tpcell", "aria-pressed": hh === h, onClick: () => setHh(h), children: h }, h)) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "tk-tphead", children: "الدقيقة" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "tk-tpgrid tk-tpm", children: MINS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "tk-tpcell", "aria-pressed": mm === m, onClick: () => setMm(m), children: m }, m)) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "tk-tpfoot", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "tk-tpcell tk-tpstep", "aria-label": "دقيقة أقل", onClick: () => step(-1), children: "−" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "tk-tpval", children: hh ? `${hh}:${mm}` : "--:--" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "tk-tpcell tk-tpstep", "aria-label": "دقيقة أكثر", onClick: () => step(1), children: "+" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "tk-tpdone", onClick: () => setOpen(false), children: "تم" })
        ] })
      ] }) : null
    ] });
  }
  function Icon({ n }) {
    const P = {
      download: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 4v11" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M7.5 11l4.5 4.5 4.5-4.5" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M5 19h14" })
      ] }),
      phone: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "7", y: "3", width: "10", height: "18", rx: "2.2" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M11 18h2" })
      ] }),
      sun: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "12", cy: "12", r: "3.6" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4" })
      ] }),
      moon: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z" }),
      save: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M5 4h11l3 3v13H5z" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M8 4v5h7V4" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M8 20v-6h8v6" })
      ] }),
      check: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M5 12.8l4.4 4.4L19 7.4" })
    };
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { className: "sj-ico", viewBox: "0 0 24 24", "aria-hidden": "true", children: P[n] });
  }
  function TicketPane({ custs, black, routePrice, onAuto, onUndo, onOpenLog }) {
    const [logged, setLogged] = (0, import_react2.useState)(null);
    const [logFail, setLogFail] = (0, import_react2.useState)(false);
    const [booked, setBooked] = (0, import_react2.useState)(false);
    const flashBooked = () => {
      setBooked(true);
      setTimeout(() => setBooked(false), 2200);
    };
    const [from, setFrom] = (0, import_react2.useState)("");
    const [to, setTo] = (0, import_react2.useState)("");
    const [date, setDate] = (0, import_react2.useState)(todayIso());
    const [hh, setHh] = (0, import_react2.useState)("");
    const [mm, setMm] = (0, import_react2.useState)("00");
    const time = hh ? `${hh}:${mm}` : "";
    const [seat, setSeat] = (0, import_react2.useState)("");
    const [code, setCode] = (0, import_react2.useState)("");
    const [result, setResult] = (0, import_react2.useState)("");
    const [note, setNote] = (0, import_react2.useState)("");
    const [phone, setPhone] = (0, import_react2.useState)("");
    const [price, setPrice] = (0, import_react2.useState)("");
    const [waNote, setWaNote] = (0, import_react2.useState)(null);
    const [tpl, setTpl] = (0, import_react2.useState)("auto");
    const [sentHint, setSentHint] = (0, import_react2.useState)(false);
    const [more, setMore] = (0, import_react2.useState)(false);
    const [rush, setRush] = (0, import_react2.useState)(false);
    const pn = normPhone(phone) || "";
    const rc = pn ? custs.find((x) => x.h === pn) : void 0;
    const bl = pn && black[pn] !== void 0 ? black[pn] : void 0;
    const lastP = from.trim() && to.trim() ? routePrice(from.trim(), to.trim()) : 0;
    const useRoute = () => {
      if (!rc || !rc.r.includes(" ← ")) return;
      const [a, b] = rc.r.split(" ← ");
      setFrom(a);
      setTo(b);
    };
    const [saveHelp, setSaveHelp] = (0, import_react2.useState)(false);
    const [doneKey, setDoneKey] = (0, import_react2.useState)(0);
    const canvasRef = (0, import_react2.useRef)(null);
    const imgRef = (0, import_react2.useRef)(null);
    const [ready, setReady] = (0, import_react2.useState)(false);
    const [logoTick, setLogoTick] = (0, import_react2.useState)(0);
    const [sizeTick, setSizeTick] = (0, import_react2.useState)(0);
    (0, import_react2.useEffect)(() => {
      const el = canvasRef.current;
      if (!el || typeof ResizeObserver === "undefined") return;
      const ro = new ResizeObserver(() => setSizeTick((n) => n + 1));
      ro.observe(el);
      window.addEventListener("resize", () => setSizeTick((n) => n + 1));
      return () => ro.disconnect();
    }, []);
    const [isDark, setIsDark] = (0, import_react2.useState)(() => typeof document !== "undefined" && document.documentElement.classList.contains("tk-dark"));
    (0, import_react2.useEffect)(() => {
      const r = document.documentElement;
      const sync = () => setIsDark(r.classList.contains("tk-dark"));
      sync();
      const mo = new MutationObserver(sync);
      mo.observe(r, { attributes: true, attributeFilter: ["class"] });
      return () => mo.disconnect();
    }, []);
    const exportCanvas = () => {
      if (!imgRef.current) return null;
      const c = document.createElement("canvas");
      c.width = W;
      c.height = H;
      draw(c, imgRef.current, values, false);
      return c;
    };
    const tripText = [from.trim() && to.trim() ? `${from.trim()} ← ${to.trim()}` : from.trim() || to.trim(), fmtDate(date), time, seat.trim() ? `مقعد ${seat.trim()}` : "", code.trim() ? `كود ${code.trim()}` : ""].filter(Boolean).join(" | ");
    const values = { from, to, date: fmtDate(date), time, seat, code };
    (0, import_react2.useEffect)(() => {
      if (ready && canvasRef.current && imgRef.current) {
        {
          const cw = canvasRef.current.clientWidth || 400;
          const dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1));
          const pw = Math.max(400, Math.min(W, Math.round(cw * dpr)));
          if (canvasRef.current.width !== pw) {
            canvasRef.current.width = pw;
            canvasRef.current.height = Math.round(pw * H / W);
          }
        }
        draw(canvasRef.current, imgRef.current, values, isDark, () => setLogoTick((n) => n + 1));
        const el = canvasRef.current;
        el.classList.remove("tk-fillnow");
        void el.offsetWidth;
        el.classList.add("tk-fillnow");
      }
      setResult("");
    }, [ready, isDark, logoTick, sizeTick, from, to, date, hh, mm, seat, code]);
    const revealImage = (hint) => {
      setSaveHelp(true);
      setNote(hint);
      setTimeout(() => {
        var _a;
        (_a = document.getElementById("tk-final")) == null ? void 0 : _a.scrollIntoView({ block: "center", behavior: "smooth" });
      }, 150);
    };
    const autoLog = () => {
      const r = onAuto(draft());
      setLogged(r);
      setLogFail(!r);
      if (r) flashBooked();
    };
    const make = async () => {
      const c = exportCanvas();
      if (!c) return;
      setNote("");
      autoLog();
      let url = "";
      try {
        url = await canvasDataUrl(c);
      } catch {
        setNote("تعذر تجهيز الصورة على المتصفح ده.");
        return;
      }
      setResult(url);
      setDoneKey((k) => k + 1);
      const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || navigator.maxTouchPoints > 1 && /Mac/i.test(navigator.platform);
      if (!mobile && SA) {
        downloadPng(url, `ticket-${seat || "superjet"}.png`);
        revealImage("الصورة نزلت على الكمبيوتر (فولدر التنزيلات) وظاهرة تحت كمان. لو ما نزلتش: كليك يمين عليها واختار «حفظ الصورة باسم…».");
        return;
      }
      if (!mobile) {
        revealImage("الصورة جاهزة تحت. كليك يمين عليها واختار «حفظ الصورة باسم…» عشان تنزل على الكمبيوتر.");
        return;
      }
      try {
        const blob = await new Promise((res) => c.toBlob(res, "image/png"));
        const nav = navigator;
        if (blob) {
          const file = new File([blob], `ticket-${seat || "superjet"}.png`, { type: "image/png" });
          if (nav.canShare && nav.canShare({ files: [file] })) {
            await nav.share({ files: [file] });
            return;
          }
        }
      } catch {
      }
      setNote("الصورة جاهزة تحت. اضغط عليها مطولًا واختار حفظ أو مشاركة.");
    };
    const saveHelpNow = () => {
      if (!result) {
        void make();
        return;
      }
      if (SA) {
        downloadPng(result, `ticket-${seat || "superjet"}.png`);
      }
      revealImage("الصورة جاهزة تحت. كليك يمين عليها واختار «حفظ الصورة باسم…» عشان تنزل على الكمبيوتر.");
    };
    const sendWa = async () => {
      const c = exportCanvas();
      const num = normPhone(phone);
      if (!c) return;
      if (!num) {
        setWaNote({ ok: false, text: "رقم الواتساب مش صحيح. اكتبه بالشكل ده: 01012345678" });
        return;
      }
      autoLog();
      const lines = ["تذكرة سفر - سوبرجيت"];
      if (from.trim()) lines.push(`من: ${from.trim()}`);
      if (to.trim()) lines.push(`إلى: ${to.trim()}`);
      if (date) lines.push(`التاريخ: ${fmtDate(date)}`);
      if (time) lines.push(`الميعاد: ${time}`);
      if (seat.trim()) lines.push(`رقم المقعد: ${seat.trim()}`);
      if (code.trim()) lines.push(`كود الطباعة: ${code.trim()}`);
      const link = `https://wa.me/${num}?text=${encodeURIComponent(tpl === "ready" ? READY_MSG : lines.join("\n"))}`;
      const getBlob = () => new Promise((res, rej) => c.toBlob((b) => b ? res(b) : rej(new Error("no blob")), "image/png"));
      let copied = false;
      let dataUrl = "";
      try {
        dataUrl = c.toDataURL("image/png");
        setResult(dataUrl);
        setDoneKey((k) => k + 1);
      } catch {
      }
      try {
        const CI = window.ClipboardItem;
        if (!CI || !navigator.clipboard || !navigator.clipboard.write) throw new Error("unsupported");
        await navigator.clipboard.write([new CI({ "image/png": getBlob() })]);
        copied = true;
      } catch {
        try {
          if (dataUrl) {
            const im = document.createElement("img");
            im.src = dataUrl;
            im.alt = "";
            im.style.cssText = "position:fixed;left:-9999px;top:0;width:300px;height:auto;";
            document.body.appendChild(im);
            await im.decode();
            const sel = window.getSelection();
            const r = document.createRange();
            r.selectNode(im);
            sel == null ? void 0 : sel.removeAllRanges();
            sel == null ? void 0 : sel.addRange(r);
            copied = document.execCommand("copy");
            sel == null ? void 0 : sel.removeAllRanges();
            im.remove();
          }
        } catch {
        }
      }
      setSentHint(true);
      const w = window.open(link, "_blank");
      try {
        if (w) w.opener = null;
      } catch {
      }
      const opened = !!w;
      setWaNote({
        ok: copied,
        link: opened ? void 0 : link,
        text: (copied ? "الصورة اتنسخت، اعمل لصق (Ctrl+V) في الشات وابعت. لو ما اتلصقتش: كليك يمين على الصورة تحت واختار Copy image." : "الصورة ظاهرة تحت. كليك يمين عليها واختار Copy image ثم Ctrl+V في الشات، أو اسحبها جوه الشات.") + (opened ? "" : " لو الشات ما اتفتحش، اضغط الزر تحت.")
      });
    };
    const clearImage = () => {
      setResult("");
      setSaveHelp(false);
      setNote("");
      setWaNote(null);
      setLogged(null);
      setLogFail(false);
    };
    const clear = () => {
      clearImage();
      setFrom("");
      setTo("");
      setDate(todayIso());
      setHh("");
      setMm("00");
      setSeat("");
      setCode("");
      setPrice("");
    };
    const draft = () => ({ from: from.trim(), to: to.trim(), date, time, seat: seat.trim(), code: code.trim(), phone, n: 1, price });
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "tk-cols", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Group, { label: "بيانات الرحلة", heading: true, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "tk-rush", "aria-pressed": rush, onClick: () => setRush(!rush), children: rush ? "الحجز السريع شغال" : "حجز سريع" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "tk-form", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StationPick, { label: "من", value: from, onChange: setFrom, quick: FROM_QUICK }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StationPick, { label: "إلى", value: to, onChange: setTo, quick: TO_QUICK }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Field, { label: "تاريخ السفر", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "tk-input", type: "date", value: date, onChange: (e) => setDate(e.target.value) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "tk-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "tk-label", children: "ميعاد السفر (نظام 24 ساعة)" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(TimePick, { hh, mm, setHh, setMm })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "tk-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "tk-label", children: "سعر التذكرة (ج)" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "tk-chips", children: [360, 460, 475].map((v) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "tk-chip", "aria-pressed": price.trim() === String(v), onClick: () => setPrice(String(v)), children: v }, v)) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "tk-input", inputMode: "numeric", value: price, onChange: (e) => setPrice(e.target.value), placeholder: "أو اكتب أي سعر" }),
            lastP > 0 && price.trim() !== String(Math.round(lastP)) ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: "tk-chip tk-sug", onClick: () => setPrice(String(Math.round(lastP))), children: [
              "آخر سعر للخط ده: ",
              Math.round(lastP),
              " ج"
            ] }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "tk-more", "aria-expanded": more, onClick: () => setMore(!more), children: more ? "إخفاء التفاصيل الإضافية" : "تفاصيل إضافية (مقعد، كود الطباعة)" }),
          more ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "tk-pair", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Field, { label: "رقم المقعد", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "tk-input", inputMode: "numeric", value: seat, onChange: (e) => setSeat(e.target.value) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Field, { label: "كود الطباعة", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "tk-input", dir: "ltr", autoCapitalize: "characters", value: code, onChange: (e) => setCode(e.target.value) }) })
          ] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "tk-actions", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(FileButton, { variant: "ghost", compact: true, onClick: clear, children: "مسح البيانات" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Group, { label: "التذكرة", heading: true, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { ref: (el) => {
          imgRef.current = el;
        }, src: templateUrl, alt: "", className: "tk-hidden", onLoad: () => setReady(true), onError: () => setNote("تعذر تحميل القالب، حدّث الصفحة.") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("canvas", { ref: canvasRef, width: W, height: H, className: "tk-canvas", "aria-label": "معاينة التذكرة" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "tk-actions", children: booked ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "tk-bookok", role: "status", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("svg", { viewBox: "0 0 28 28", "aria-hidden": "true", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "14", cy: "14", r: "11" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M8.5 14.5l4 4 7-8" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "تم الحجز" })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(FileButton, { variant: "primary", onClick: () => {
          void make();
        }, children: "حجز" }) }),
        result ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "tk-actions", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(FileButton, { variant: "ghost", compact: true, onClick: clearImage, children: "مسح الصورة" }) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "tk-actions", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: "tk-prbtn", disabled: !ready, onClick: saveHelpNow, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Icon, { n: "save" }),
          " حفظ الصورة على الكمبيوتر"
        ] }) }),
        rush ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "tk-wa", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Field, { label: "رقم واتساب العميل", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "tk-input", dir: "ltr", type: "tel", inputMode: "tel", autoComplete: "off", placeholder: "01012345678", value: phone, onChange: (e) => {
            setPhone(e.target.value);
            setWaNote(null);
          } }) }),
          bl !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "tk-note tk-warn", role: "alert", children: [
            "تحذير: الرقم ده في القائمة السوداء",
            bl ? ` (${bl})` : "",
            "."
          ] }) : null,
          rc ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "tk-note tk-ok", role: "status", children: [
            "عميل متكرر: ",
            rc.c !== rc.h ? rc.c + " · " : "",
            rc.n,
            " رحلة",
            rc.r ? ` · آخر رحلة ${rc.r}` : "",
            " ",
            rc.r.includes(" ← ") ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "tk-chip", onClick: useRoute, children: "استخدم نفس الخط" }) : null
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "tk-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "tk-label", children: "نص الرسالة" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "tk-chips", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "tk-chip", "aria-pressed": tpl === "auto", onClick: () => {
                setTpl("auto");
                setWaNote(null);
              }, children: "ملخص الرحلة (تلقائي)" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "tk-chip", "aria-pressed": tpl === "ready", onClick: () => {
                setTpl("ready");
                setWaNote(null);
              }, children: "رسالة الحجز الجاهزة" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "tk-actions", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "tk-wabtn", disabled: !ready, onClick: () => {
            void sendWa();
          }, children: "إرسال واتساب" }) }),
          waNote ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: waNote.ok ? "tk-note tk-ok" : "tk-note", role: "status", children: waNote.text }) : null,
          (waNote == null ? void 0 : waNote.link) ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { className: "tk-walink", href: waNote.link, target: "_blank", rel: "noopener noreferrer", children: "افتح شات واتساب" }) }) : null
        ] }),
        logged ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "tk-logged", role: "status", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Icon, { n: "check" }),
            " ",
            logged.status === "new" ? "تم الحجز واتسجل في اليومية" : "التذكرة دي مسجلة قبل كده، اتحدّثت من غير تكرار"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "tk-delbtn", onClick: () => {
            onUndo(logged.id);
            setLogged(null);
          }, children: "تراجع" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "tk-delbtn", onClick: onOpenLog, children: "افتح اليومية" })
        ] }) : null,
        logFail ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "tk-note", role: "status", children: "ماتسجلتش في اليومية: اختار محطة الركوب والوصول الأول، أو يكون يوم الرحلة ده مقفول (افتحه من اليومية)، أو الذاكرة ممتلية." }) : null,
        note ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "tk-note", role: "status", children: note }) : null,
        result ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "tk-done", role: "status", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("svg", { viewBox: "0 0 28 28", "aria-hidden": "true", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "14", cy: "14", r: "10" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M9 14.5l3.6 3.6L19 11" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "الصورة جاهزة" })
        ] }, doneKey) : null,
        result ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { id: "tk-final", className: "tk-result", src: result, alt: "التذكرة النهائية" }) : null,
        result && saveHelp ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "tk-savebox", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "tk-savehead", children: "إزاي الصورة تنزل على الكمبيوتر" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("ol", { className: "tk-savelist", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { children: "كليك يمين على الصورة اللي فوق." }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { children: "اختار «حفظ الصورة باسم…» (Save image as)." }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { children: "اختار مكان الحفظ واضغط «حفظ»." })
          ] })
        ] }) : null
      ] })
    ] });
  }

  // src/qr.ts
  var QR_URL = "https://files.instinct.com/f7nk7s0qo0oo";
  var QR_ROWS = [
    "11111110011111001010101111111",
    "10000010101110001100001000001",
    "10111010101110001010101011101",
    "10111010100101011100001011101",
    "10111010010001001011101011101",
    "10000010000001101110101000001",
    "11111110101010101010101111111",
    "00000000110100100001000000000",
    "10000010111011111100011001110",
    "00101100001011110111010110110",
    "10000111001101110100010110000",
    "10110000111000100001111111000",
    "10100111010111110000111100001",
    "01101000110000010111101110011",
    "01101011010010011000101011100",
    "10001000010010111000100100101",
    "11100010100100011111000001100",
    "10111000110011011111101110111",
    "11101010111000010001110011001",
    "10010100100111011000110000000",
    "10011011101010111100111110111",
    "00000000101100111011100011000",
    "11111110001010011101101011100",
    "10000010001100110011100010011",
    "10111010000111101011111111001",
    "10111010010010111001110001101",
    "10111010001111010100011111110",
    "10000010001001010001010001101",
    "11111110110000000101011110100"
  ];

  // src/Lock.tsx
  var import_react3 = __toESM(require_react());
  var import_jsx_runtime3 = __toESM(require_jsx_runtime());
  var EMPTY_LOCK = { on: false, a: "p", s: "", h: "" };
  var ITER = 15e4;
  var hex = (b) => Array.from(b).map((x) => x.toString(16).padStart(2, "0")).join("");
  var rnd = (n) => {
    const b = new Uint8Array(n);
    try {
      crypto.getRandomValues(b);
    } catch {
      for (let i = 0; i < n; i++) b[i] = Math.floor(Math.random() * 256);
    }
    return b;
  };
  var K = new Uint32Array([1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298]);
  function sha256(m) {
    const l = m.length;
    const n = l + 9 + 63 >> 6 << 6;
    const p = new Uint8Array(n);
    p.set(m);
    p[l] = 128;
    const dv = new DataView(p.buffer);
    dv.setUint32(n - 4, l * 8 >>> 0);
    dv.setUint32(n - 8, Math.floor(l * 8 / 4294967296));
    const H2 = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]);
    const w = new Uint32Array(64);
    const rr3 = (x, c) => x >>> c | x << 32 - c;
    for (let o = 0; o < n; o += 64) {
      for (let i = 0; i < 16; i++) w[i] = dv.getUint32(o + i * 4);
      for (let i = 16; i < 64; i++) {
        const s0 = rr3(w[i - 15], 7) ^ rr3(w[i - 15], 18) ^ w[i - 15] >>> 3;
        const s1 = rr3(w[i - 2], 17) ^ rr3(w[i - 2], 19) ^ w[i - 2] >>> 10;
        w[i] = w[i - 16] + s0 + w[i - 7] + s1 >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H2;
      for (let i = 0; i < 64; i++) {
        const S1 = rr3(e, 6) ^ rr3(e, 11) ^ rr3(e, 25);
        const ch = e & f ^ ~e & g;
        const t1 = h + S1 + ch + K[i] + w[i] >>> 0;
        const S0 = rr3(a, 2) ^ rr3(a, 13) ^ rr3(a, 22);
        const mj = a & b ^ a & c ^ b & c;
        const t2 = S0 + mj >>> 0;
        h = g;
        g = f;
        f = e;
        e = d + t1 >>> 0;
        d = c;
        c = b;
        b = a;
        a = t1 + t2 >>> 0;
      }
      H2[0] += a;
      H2[1] += b;
      H2[2] += c;
      H2[3] += d;
      H2[4] += e;
      H2[5] += f;
      H2[6] += g;
      H2[7] += h;
    }
    const out = new Uint8Array(32);
    const ov = new DataView(out.buffer);
    for (let i = 0; i < 8; i++) ov.setUint32(i * 4, H2[i]);
    return out;
  }
  var hasSubtle = () => {
    try {
      return !!(typeof crypto !== "undefined" && crypto.subtle && crypto.subtle.importKey);
    } catch {
      return false;
    }
  };
  async function hashSecret(secret, salt, algo) {
    const enc = new TextEncoder();
    if (algo === "p") {
      if (!hasSubtle()) throw new Error("nosubtle");
      const key = await crypto.subtle.importKey("raw", enc.encode(secret), "PBKDF2", false, ["deriveBits"]);
      const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: ITER }, key, 256);
      return hex(new Uint8Array(bits));
    }
    let cur = sha256(enc.encode(`${salt}:${secret}`));
    for (let i = 0; i < 2e4; i++) {
      const nx = new Uint8Array(cur.length + 4);
      nx.set(cur);
      nx.set(enc.encode(salt).slice(0, 4), cur.length);
      cur = sha256(nx);
    }
    return hex(cur);
  }
  var pickAlgo = () => hasSubtle() ? "p" : "j";
  var toEn = (v) => v.replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 1632)).replace(/[۰-۹]/g, (c) => String(c.charCodeAt(0) - 1776)).replace(/\D/g, "");
  async function makeCfg(pin) {
    const a = pickAlgo();
    const s = hex(rnd(16));
    return { on: true, a, s, h: await hashSecret(pin, s, a) };
  }
  async function checkPin(cfg, pin) {
    try {
      return await hashSecret(pin, cfg.s, cfg.a) === cfg.h;
    } catch {
      return false;
    }
  }
  var FAIL = "akhmim.pinfail.v1";
  var mem = {};
  var rd = (k) => {
    var _a;
    try {
      return localStorage.getItem(k);
    } catch {
      return (_a = mem[k]) != null ? _a : null;
    }
  };
  var wr = (k, v) => {
    if (v === null) {
      delete mem[k];
      try {
        localStorage.removeItem(k);
      } catch {
      }
    } else {
      mem[k] = v;
      try {
        localStorage.setItem(k, v);
      } catch {
      }
    }
  };
  var getFail = () => {
    try {
      return JSON.parse(rd(FAIL) || "");
    } catch {
      return { n: 0, until: 0 };
    }
  };
  var waitFor = (n) => Math.min(900, 30 * 2 ** Math.max(0, n - 5)) * 1e3;
  function failOne() {
    const f = getFail();
    const n = f.n + 1;
    const until = n >= 5 ? Date.now() + waitFor(n) : 0;
    wr(FAIL, JSON.stringify({ n, until }));
  }
  var failClear = () => wr(FAIL, null);
  function useLock() {
    const [cfg, setCfg, saved] = useLocalState("pin.v1", EMPTY_LOCK);
    const [authed, setAuthed] = (0, import_react3.useState)(false);
    return { cfg, setCfg, ready: saved.ready, authed, setAuthed };
  }
  function LoginCard({ cfg, setCfg, onDone, onSkip }) {
    const setup = !cfg.h;
    const [pin, setPin] = (0, import_react3.useState)("");
    const [pin2, setPin2] = (0, import_react3.useState)("");
    const [msg, setMsg] = (0, import_react3.useState)("");
    const [busy, setBusy] = (0, import_react3.useState)(false);
    const [now, setNow] = (0, import_react3.useState)(Date.now());
    (0, import_react3.useEffect)(() => {
      const t = setInterval(() => setNow(Date.now()), 500);
      return () => clearInterval(t);
    }, []);
    const lockLeft = Math.max(0, Math.ceil((getFail().until - now) / 1e3));
    const doSetup = async () => {
      if (pin.length < 4 || pin.length > 8) {
        setMsg("الـPIN لازم يكون من 4 لـ 8 أرقام.");
        return;
      }
      if (pin !== pin2) {
        setMsg("الـPIN مش متطابق، اكتبه تاني.");
        return;
      }
      setBusy(true);
      try {
        setCfg(await makeCfg(pin));
        setPin("");
        setPin2("");
        onDone();
      } catch {
        setMsg("المتصفح ده مش بيدعم الحماية دي.");
      }
      setBusy(false);
    };
    const doLogin = async () => {
      if (lockLeft > 0) return;
      setBusy(true);
      if (await checkPin(cfg, pin)) {
        failClear();
        setPin("");
        onDone();
      } else {
        failOne();
        setPin("");
        const f = getFail();
        setMsg(f.until > Date.now() ? `غلط كتير. استنى ${Math.ceil((f.until - Date.now()) / 1e3)} ثانية.` : `الـPIN غلط. باقي ${Math.max(0, 5 - f.n)} محاولات قبل الانتظار.`);
        setNow(Date.now());
      }
      setBusy(false);
    };
    const tryAuto = async (v) => {
      if (setup || v.length < 4 || busy || getFail().until > Date.now()) return;
      if (await checkPin(cfg, v)) {
        failClear();
        setPin("");
        onDone();
      } else if (v.length >= 8) {
        failOne();
        setPin("");
        const f = getFail();
        setMsg(f.until > Date.now() ? `غلط كتير. استنى ${Math.ceil((f.until - Date.now()) / 1e3)} ثانية.` : `الـPIN غلط. باقي ${Math.max(0, 5 - f.n)} محاولات قبل الانتظار.`);
        setNow(Date.now());
      }
    };
    const go = () => {
      void (setup ? doSetup() : doLogin());
    };
    const field = (v, set, label, auto) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "sj-lf", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { className: "sj-pin", type: "password", inputMode: "numeric", pattern: "[0-9]*", autoComplete: "off", maxLength: 8, dir: "ltr", autoFocus: auto, value: v, onChange: (e) => {
        const nv = toEn(e.target.value).slice(0, 8);
        set(nv);
        setMsg("");
        if (!setup) void tryAuto(nv);
      }, onKeyDown: (e) => {
        if (e.key === "Enter") go();
      } })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "sj-lcard", role: "dialog", "aria-label": "تسجيل الدخول", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { children: setup ? "اعمل PIN للدخول" : "أهلا بيك" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "sj-lp", children: setup ? "اختار PIN من 4 لـ 8 أرقام. هيتطلب كل ما تفتح الصفحة." : "اكتب الـPIN عشان تدخل." }),
      field(pin, setPin, setup ? "PIN جديد" : "PIN", true),
      setup ? field(pin2, setPin2, "أكد الـPIN") : null,
      lockLeft > 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "sj-lm", role: "alert", children: [
        "مقفول مؤقتًا، استنى ",
        lockLeft,
        " ثانية."
      ] }) : msg ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "sj-lm", role: "alert", children: msg }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "sj-lbtn", disabled: busy || lockLeft > 0 || !pin || setup && !pin2, onClick: go, children: setup ? "حفظ والمتابعة" : "دخول" }),
      setup ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "sj-llink", onClick: onSkip, children: "مش دلوقتي" }) : null
    ] });
  }
  function LockSettings({ cfg, setCfg, onLockNow }) {
    const [open, setOpen] = (0, import_react3.useState)("");
    const [cur, setCur] = (0, import_react3.useState)("");
    const [n1, setN1] = (0, import_react3.useState)("");
    const [n2, setN2] = (0, import_react3.useState)("");
    const [msg, setMsg] = (0, import_react3.useState)(null);
    const has = !!cfg.h;
    const reset = () => {
      setOpen("");
      setCur("");
      setN1("");
      setN2("");
    };
    const inp = (v, s, label) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "tk-field", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "tk-label", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { className: "tk-input", type: "password", inputMode: "numeric", pattern: "[0-9]*", maxLength: 8, dir: "ltr", autoComplete: "off", value: v, onChange: (e) => s(toEn(e.target.value).slice(0, 8)) })
    ] });
    const act = async () => {
      setMsg(null);
      if (open === "on") {
        if (has) {
          setCfg({ ...cfg, on: true });
          reset();
          setMsg({ ok: true, t: "القفل اتشغل." });
          return;
        }
        if (n1.length < 4 || n1 !== n2) {
          setMsg({ ok: false, t: "اكتب PIN من 4 لـ 8 أرقام وأكده." });
          return;
        }
        setCfg(await makeCfg(n1));
        reset();
        setMsg({ ok: true, t: "القفل اتشغل." });
        return;
      }
      if (getFail().until > Date.now()) {
        setMsg({ ok: false, t: "استنى شوية وجرب تاني." });
        return;
      }
      if (!await checkPin(cfg, cur)) {
        failOne();
        setMsg({ ok: false, t: "الـPIN الحالي غلط." });
        return;
      }
      failClear();
      if (open === "off") {
        setCfg({ ...cfg, on: false });
        reset();
        setMsg({ ok: true, t: "القفل اتقفل. الـPIN لسه محفوظ." });
      }
      if (open === "change") {
        if (n1.length < 4 || n1 !== n2) {
          setMsg({ ok: false, t: "الـPIN الجديد لازم 4 لـ 8 أرقام ومتطابق." });
          return;
        }
        const s = hex(rnd(16));
        setCfg({ ...cfg, s, h: await hashSecret(n1, s, cfg.a) });
        reset();
        setMsg({ ok: true, t: "اتغير الـPIN." });
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "sj-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { className: "sj-h", children: "قفل الصفحة (PIN)" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "sj-p", children: [
        has ? cfg.on ? "القفل شغال." : "القفل مقفول (الـPIN محفوظ)." : "القفل لسه ما اتفعلش.",
        " ده حماية على مستوى المتصفح بس، مش تشفير للبيانات."
      ] }),
      open === "" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "sj-btns", children: [
        !has || !cfg.on ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "sj-btn", onClick: () => setOpen("on"), children: has ? "تشغيل القفل" : "اعمل PIN وشغّل القفل" }) : null,
        has && cfg.on ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "sj-btn is-ghost sj-sm", onClick: onLockNow, children: "اقفل دلوقتي" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "sj-btn is-ghost sj-sm", onClick: () => setOpen("change"), children: "تغيير الـPIN" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "sj-btn is-ghost sj-sm", onClick: () => setOpen("off"), children: "إيقاف القفل" })
        ] }) : null
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "sj-form", children: [
        open === "on" && !has ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
          inp(n1, setN1, "PIN جديد"),
          inp(n2, setN2, "أكد الـPIN")
        ] }) : null,
        open === "on" && has ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "sj-p", children: "هيتشغل بنفس الـPIN المحفوظ." }) : null,
        open === "change" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
          inp(cur, setCur, "الـPIN الحالي"),
          inp(n1, setN1, "PIN جديد"),
          inp(n2, setN2, "أكد الـPIN الجديد")
        ] }) : null,
        open === "off" ? inp(cur, setCur, "الـPIN الحالي") : null,
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "sj-btns", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "sj-btn", onClick: () => {
            void act();
          }, children: "تأكيد" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "sj-btn is-ghost", onClick: reset, children: "إلغاء" })
        ] })
      ] }),
      msg ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: msg.ok ? "sj-p sj-ok" : "sj-p sj-rem", role: "status", children: msg.t }) : null
    ] });
  }

  // src/Extra.tsx
  var import_react4 = __toESM(require_react());
  var import_jsx_runtime4 = __toESM(require_jsx_runtime());
  var fmtD = (iso) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
    return m ? `${m[3]}/${m[2]}/${m[1]}` : iso;
  };
  var money = (n) => `${Math.round(n).toLocaleString("en-US")} ج`;
  var FONT2 = '"SF Arabic", "Geeza Pro", "Noto Naskh Arabic", "Noto Sans Arabic", "Segoe UI", Tahoma, sans-serif';
  var zero = () => ({ n: 0, a: 0, p: 0, e: 0 });
  function totals(sales, exp, from, to) {
    const t = zero();
    sales.forEach((s) => {
      if (!s.x && s.d >= from && s.d <= to) {
        t.n += s.n;
        t.a += s.a;
        t.p += Math.min(s.p, s.a);
      }
    });
    exp.forEach((x) => {
      if (x.d >= from && x.d <= to) t.e += x.a;
    });
    return t;
  }
  var RW = 1080;
  var RH = 1527;
  function rr2(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function reportCanvas(sales, exp, day, closed) {
    const c = document.createElement("canvas");
    c.width = RW;
    c.height = RH;
    const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, 0, RH);
    g.addColorStop(0, "#1d1710");
    g.addColorStop(1, "#0f0c08");
    x.fillStyle = g;
    x.fillRect(0, 0, RW, RH);
    x.strokeStyle = "rgba(217,182,111,.5)";
    x.lineWidth = 3;
    rr2(x, 30, 30, RW - 60, RH - 60, 36);
    x.stroke();
    x.direction = "rtl";
    x.textBaseline = "middle";
    x.textAlign = "center";
    x.fillStyle = "#f3d68a";
    x.font = `800 64px ${FONT2}`;
    x.fillText("فرع أخميم - سوبرجيت", RW / 2, 130);
    x.fillStyle = "#e9dcc0";
    x.font = `600 38px ${FONT2}`;
    x.fillText(`تقرير يوم ${fmtD(day)}`, RW / 2, 205);
    x.strokeStyle = "rgba(217,182,111,.6)";
    x.lineWidth = 2;
    x.beginPath();
    x.moveTo(300, 250);
    x.lineTo(RW - 300, 250);
    x.stroke();
    const t = totals(sales, exp, day, day);
    const cells = [
      ["التذاكر", String(t.n), "#f3e7c9"],
      ["إجمالي المبيعات", money(t.a), "#f3d68a"],
      ["المدفوع", money(t.p), "#7fd6a2"],
      ["المتبقي", money(t.a - t.p), "#f0997f"],
      ["المصاريف", money(t.e), "#f0997f"],
      ["الصافي", money(t.p - t.e), t.p - t.e >= 0 ? "#7fd6a2" : "#f0997f"]
    ];
    cells.forEach((cl, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cx = 70 + (1 - col) * 490;
      const cy = 290 + row * 170;
      x.fillStyle = "rgba(255,255,255,.05)";
      rr2(x, cx, cy, 450, 140, 26);
      x.fill();
      x.strokeStyle = "rgba(217,182,111,.35)";
      x.lineWidth = 2;
      x.stroke();
      x.textAlign = "center";
      x.fillStyle = cl[2];
      x.font = `800 52px ${FONT2}`;
      x.fillText(cl[1], cx + 225, cy + 55);
      x.fillStyle = "#cdbf9f";
      x.font = `600 28px ${FONT2}`;
      x.fillText(cl[0], cx + 225, cy + 108);
    });
    let y = 830;
    x.textAlign = "right";
    x.fillStyle = "#d9b66f";
    x.font = `800 36px ${FONT2}`;
    x.fillText("الخطوط", RW - 80, y);
    y += 28;
    const rmap = {};
    sales.forEach((s) => {
      if (!s.x && s.d === day) {
        const k = `${s.f} ← ${s.t}`;
        const o = rmap[k] || { n: 0, a: 0 };
        o.n += s.n;
        o.a += s.a;
        rmap[k] = o;
      }
    });
    const rows = Object.entries(rmap).sort((p, q) => q[1].a - p[1].a).slice(0, 6);
    x.font = `600 31px ${FONT2}`;
    if (!rows.length) {
      y += 40;
      x.fillStyle = "#9d927a";
      x.fillText("مفيش حجوزات في اليوم ده", RW - 80, y);
    }
    rows.forEach((r) => {
      y += 52;
      x.fillStyle = "#efe3c6";
      x.textAlign = "right";
      x.fillText(r[0], RW - 80, y);
      x.textAlign = "left";
      x.fillText(`${money(r[1].a)}  ·  ${r[1].n} تذكرة`, 80, y);
    });
    y += 70;
    x.textAlign = "right";
    x.fillStyle = "#d9b66f";
    x.font = `800 36px ${FONT2}`;
    x.fillText("المصاريف", RW - 80, y);
    y += 10;
    const ex = exp.filter((q) => q.d === day).slice(0, 5);
    x.font = `600 31px ${FONT2}`;
    if (!ex.length) {
      y += 50;
      x.fillStyle = "#9d927a";
      x.fillText("مفيش مصاريف", RW - 80, y);
    }
    ex.forEach((q) => {
      y += 52;
      x.fillStyle = "#efe3c6";
      x.textAlign = "right";
      x.fillText(q.n || "مصروف", RW - 80, y);
      x.textAlign = "left";
      x.fillText(money(q.a), 80, y);
    });
    x.textAlign = "center";
    if (closed) {
      x.fillStyle = "rgba(217,182,111,.12)";
      rr2(x, 70, RH - 250, RW - 140, 110, 26);
      x.fill();
      x.fillStyle = "#f3d68a";
      x.font = `700 32px ${FONT2}`;
      const diff = closed.c - closed.e;
      x.fillText(`اليوم مقفول: المتوقع ${money(closed.e)}  ·  الفعلي ${money(closed.c)}  ·  ${diff === 0 ? "مطابق" : diff > 0 ? `زيادة ${money(diff)}` : `عجز ${money(-diff)}`}`, RW / 2, RH - 195);
    }
    x.fillStyle = "#8f846c";
    x.font = `500 24px ${FONT2}`;
    x.fillText("سوبرجيت معاك في كل مكان", RW / 2, RH - 70);
    return c;
  }
  function dataUrlBytes(url) {
    const b = atob(url.split(",")[1]);
    const u = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i += 1) u[i] = b.charCodeAt(i);
    return u;
  }
  function pdfFromCanvas(c) {
    const jpg = dataUrlBytes(c.toDataURL("image/jpeg", 0.92));
    const enc = new TextEncoder();
    const parts = [];
    const offs = [];
    let len = 0;
    const push = (u) => {
      parts.push(u);
      len += u.length;
    };
    const str = (s) => push(enc.encode(s));
    str("%PDF-1.4\n");
    const obj = (n, body) => {
      offs[n] = len;
      str(`${n} 0 obj
`);
      if (typeof body === "string") str(body);
      else body.forEach(push);
      str("\nendobj\n");
    };
    obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
    obj(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
    obj(3, "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>");
    obj(4, [enc.encode(`<< /Type /XObject /Subtype /Image /Width ${c.width} /Height ${c.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>
stream
`), jpg, enc.encode("\nendstream")]);
    const content = "q 595 0 0 842 0 0 cm /Im0 Do Q";
    obj(5, `<< /Length ${content.length} >>
stream
${content}
endstream`);
    const xref = len;
    str(`xref
0 6
0000000000 65535 f 
`);
    for (let i = 1; i <= 5; i += 1) str(`${String(offs[i]).padStart(10, "0")} 00000 n 
`);
    str(`trailer
<< /Size 6 /Root 1 0 R >>
startxref
${xref}
%%EOF`);
    return new Blob(parts, { type: "application/pdf" });
  }
  function ReportActions({ sales, exp, day, closed, standalone }) {
    const [img, setImg] = (0, import_react4.useState)("");
    const [msg, setMsg] = (0, import_react4.useState)("");
    const build = () => reportCanvas(sales, exp, day, closed);
    const save = (blob, name) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4e3);
    };
    const asImage = async () => {
      setMsg("");
      const c = build();
      const blob = await new Promise((res) => c.toBlob(res, "image/png"));
      if (!blob) {
        setMsg("تعذر تجهيز الصورة.");
        return;
      }
      setImg(URL.createObjectURL(blob));
      if (standalone) {
        save(blob, `report-${day}.png`);
        setMsg("نزلت صورة التقرير في فولدر التنزيلات، وظاهرة تحت.");
        return;
      }
      try {
        const CI = window.ClipboardItem;
        if (CI && navigator.clipboard && navigator.clipboard.write) {
          await navigator.clipboard.write([new CI({ "image/png": blob })]);
          setMsg("الصورة اتنسخت وظاهرة تحت. الصقها في واتساب.");
          return;
        }
      } catch {
      }
      setMsg("الصورة ظاهرة تحت. اضغط عليها مطولًا (أو كليك يمين) واختار حفظ أو مشاركة.");
    };
    const asPdf = () => {
      setMsg("");
      try {
        const blob = pdfFromCanvas(build());
        if (standalone) {
          save(blob, `report-${day}.pdf`);
          setMsg("نزل ملف PDF في فولدر التنزيلات.");
        } else setMsg("تنزيل PDF شغال في نسخة الكمبيوتر بس. هنا استخدم «صورة التقرير».");
      } catch {
        setMsg("تعذر تجهيز الـPDF.");
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "st-rep", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "st-repb", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "sj-btn is-ghost sj-sm", onClick: () => {
          void asImage();
        }, children: "تقرير اليوم كصورة" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "sj-btn is-ghost sj-sm", onClick: asPdf, children: "تقرير اليوم PDF" })
      ] }),
      msg ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "sj-p", role: "status", children: msg }) : null,
      img ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("img", { className: "st-repimg", src: img, alt: "تقرير اليوم" }) : null
    ] });
  }
  var esc = (v) => v.replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);
  function printManifest(rows, day) {
    const list = rows.filter((r) => !r.x && r.d === day).sort((x, y) => `${x.m || "99:99"}${x.f}${x.t}`.localeCompare(`${y.m || "99:99"}${y.f}${y.t}`));
    const tr = list.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(r.f)} ← ${esc(r.t)}</td><td>${esc(r.m || "-")}</td><td>${esc(r.s || "-")}</td><td>${esc(r.c || "-")}</td><td dir="ltr">${esc(r.h && r.h.startsWith("20") && r.h.length === 12 ? `0${r.h.slice(2)}` : r.h || "-")}</td><td>${r.a > 0 ? Math.round(r.a) : "-"}</td><td>${r.a > 0 && r.p >= r.a ? "مدفوع" : "غير مدفوع"}</td></tr>`).join("");
    const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>كشف الركاب ${fmtD(day)}</title><style>body{font-family:Tahoma,"Segoe UI",sans-serif;margin:24px;color:#111}h1{font-size:22px;margin:0 0 4px}p{margin:0 0 14px;color:#555}table{width:100%;border-collapse:collapse;font-size:14px}th,td{border:1px solid #999;padding:7px 8px;text-align:right}th{background:#eee}</style></head><body><h1>كشف الركاب - فرع أخميم سوبرجيت</h1><p>يوم ${fmtD(day)} · عدد التذاكر ${list.length}</p><table><thead><tr><th>#</th><th>الخط</th><th>الميعاد</th><th>المقعد</th><th>الاسم</th><th>الموبايل</th><th>السعر</th><th>الدفع</th></tr></thead><tbody>${tr || '<tr><td colspan="8">مفيش حجوزات</td></tr>'}</tbody></table></body></html>`;
    const f = document.createElement("iframe");
    f.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;";
    document.body.appendChild(f);
    const doc = f.contentDocument;
    if (!doc || !f.contentWindow) {
      f.remove();
      return false;
    }
    doc.open();
    doc.write(html);
    doc.close();
    setTimeout(() => {
      var _a, _b;
      try {
        (_a = f.contentWindow) == null ? void 0 : _a.focus();
        (_b = f.contentWindow) == null ? void 0 : _b.print();
      } catch {
      }
      setTimeout(() => f.remove(), 6e4);
    }, 250);
    return true;
  }

  // src/photos/app-icon.png
  var app_icon_default = "data:image/png;base64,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";

  // src/photos/logo-light.svg
  var logo_light_default = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 545 236" width="545" height="236"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="%23e3ad2c"/><stop offset="1" stop-color="%23c98a0e"/></linearGradient></defs><path fill="url(%23g)" d="M130.67 118.36C130.05 117.74 130.03 117.31 130.62 116.68C131.42 115.81 134.86 114.09 137.58 113.19C140.84 112.11 143.46 111.17 145.83 110.22C147.58 109.53 148.53 109.10 153.08 107.01C153.90 106.63 155.25 105.88 156.08 105.35C156.91 104.81 157.92 104.21 158.33 104.00C159.02 103.66 161.06 102.27 163.27 100.65C168.06 97.13 160.39 96.04 146.52 98.26C142.68 98.88 141.10 99.22 138.11 100.08C132.09 101.80 128.74 102.26 128.00 101.47C126.75 100.12 128.48 98.18 131.92 97.07C132.83 96.78 134.38 96.23 135.36 95.85C138.32 94.71 144.30 94.00 150.91 94.00C156.05 93.99 159.53 93.67 163.58 92.83C172.29 91.02 175.67 89.48 181.95 84.48C184.76 82.24 185.44 82.18 204.50 82.51C212.77 82.65 216.60 80.13 218.58 73.27C219.36 70.54 218.90 69.32 216.58 68.00C214.02 66.53 214.06 64.79 216.70 62.68C223.64 57.14 232.41 52.15 238.83 50.09C239.34 49.93 240.26 49.57 240.88 49.31C242.95 48.41 247.99 47.36 254.42 46.48C258.25 45.96 258.25 45.96 273.42 45.83C281.76 45.75 290.31 45.62 292.42 45.52C294.53 45.42 297.91 45.26 299.94 45.17C301.97 45.07 304.25 44.88 305.02 44.74C305.79 44.61 307.77 44.34 309.41 44.16C311.06 43.97 312.90 43.72 313.50 43.59C315.60 43.13 320.42 42.01 321.00 41.84C325.24 40.58 339.38 40.71 347.73 42.09C350.06 42.47 354.52 42.90 360.76 43.35C366.23 43.73 380.22 43.35 382.57 42.74C386.27 41.80 385.60 38.76 381.05 35.86C380.43 35.46 379.00 34.55 377.88 33.83C376.77 33.11 374.59 31.80 373.05 30.91C371.51 30.02 369.57 28.82 368.75 28.26C367.93 27.69 366.61 26.86 365.83 26.41C364.22 25.49 358.38 21.82 357.50 21.18C352.85 17.78 351.73 16.24 353.01 14.97C353.76 14.22 354.58 14.36 356.46 15.54C357.26 16.05 358.47 16.74 359.15 17.08C359.82 17.42 361.55 18.43 362.98 19.33C364.41 20.22 366.21 21.30 366.97 21.72C367.73 22.15 368.86 22.85 369.47 23.30C370.08 23.74 370.96 24.32 371.42 24.58C374.00 26.07 378.25 28.66 379.33 29.42C380.02 29.90 381.31 30.70 382.20 31.19C383.09 31.68 384.67 32.67 385.70 33.38C386.74 34.10 388.93 35.57 390.58 36.66C394.03 38.92 395.91 40.43 399.62 43.86C403.55 47.51 414.69 58.94 415.56 60.23C417.59 63.24 412.83 65.31 407.75 63.62C406.74 63.29 405.05 62.78 404.00 62.50C402.95 62.21 401.45 61.69 400.67 61.33C399.89 60.98 398.69 60.48 398.00 60.24C397.31 59.99 395.89 59.36 394.83 58.84C393.78 58.31 392.24 57.63 391.42 57.33C390.59 57.03 388.90 56.32 387.67 55.74C386.03 54.98 384.72 54.51 382.83 54.03C381.41 53.66 379.43 53.13 378.43 52.85C370.12 50.51 358.92 50.19 351.72 52.08C344.76 53.91 340.36 56.69 336.29 61.83C335.67 62.61 334.79 63.70 334.33 64.25C330.94 68.29 331.99 70.59 337.83 71.92C340.66 72.56 343.89 73.36 346.17 73.99C347.50 74.35 349.83 74.85 351.34 75.08C353.20 75.37 354.81 75.75 356.33 76.24C357.57 76.65 359.67 77.25 360.99 77.58C364.65 78.50 370.69 81.20 374.24 83.49C375.35 84.21 377.01 85.17 377.95 85.64C378.88 86.11 380.83 87.23 382.28 88.14C383.73 89.04 385.97 90.42 387.25 91.20C388.53 91.97 390.18 92.99 390.92 93.45C391.65 93.91 393.41 94.91 394.83 95.67C396.25 96.43 398.65 97.85 400.17 98.83C401.68 99.81 403.47 100.91 404.15 101.27C407.40 102.98 408.09 105.07 406.06 107.03C404.08 108.94 402.71 108.69 398.75 105.72C397.28 104.62 395.33 103.23 394.42 102.62C393.50 102.02 392.15 101.10 391.42 100.58C390.68 100.06 389.71 99.45 389.25 99.22C388.79 98.98 387.70 98.29 386.83 97.67C385.96 97.04 384.65 96.18 383.92 95.74C383.18 95.30 381.87 94.41 381.00 93.76C376.21 90.17 369.03 85.97 368.22 86.29C366.56 86.92 371.23 90.59 379.42 95.08C380.63 95.75 381.40 96.29 382.67 97.39C383.08 97.74 383.98 98.36 384.67 98.76C386.86 100.04 393.77 106.17 395.68 108.56C397.28 110.54 396.09 111.97 392.98 111.79C390.51 111.65 389.40 110.87 385.88 106.79C385.11 105.90 384.14 104.89 383.71 104.54C383.29 104.20 382.21 103.24 381.31 102.40C380.27 101.43 379.16 100.60 378.22 100.07C377.42 99.62 376.13 98.80 375.34 98.25C373.62 97.03 368.48 93.63 366.42 92.33C365.59 91.82 364.32 90.96 363.58 90.43C360.56 88.26 354.92 86.00 350.42 85.16C349.41 84.97 346.78 84.37 344.58 83.84C342.38 83.30 340.13 82.77 339.58 82.67C339.03 82.56 337.72 82.19 336.67 81.83C335.61 81.48 332.84 80.78 330.50 80.27C328.16 79.76 325.09 79.08 323.67 78.75C319.30 77.75 316.35 77.82 313.00 79.02C308.33 80.70 308.40 80.68 306.22 80.85C302.35 81.16 300.21 80.66 295.65 78.36C294.03 77.54 292.19 76.70 291.57 76.49C290.94 76.29 289.71 75.80 288.84 75.41C286.94 74.57 285.28 74.03 282.12 73.24C280.81 72.91 278.40 72.28 276.75 71.83C272.28 70.60 265.90 69.60 263.33 69.72C259.35 69.90 257.96 70.75 254.19 75.33C250.19 80.19 244.54 84.58 240.36 86.07C238.12 86.87 232.95 88.14 230.58 88.48C226.62 89.05 223.17 89.48 221.08 89.67C219.98 89.77 218.22 89.96 217.17 90.09C213.05 90.59 207.95 91.01 201.06 91.42C189.55 92.09 189.25 92.19 176.00 99.46C174.58 100.24 173.22 101.02 172.98 101.19C172.74 101.35 171.39 102.11 169.98 102.88C165.87 105.12 163.16 106.67 162.08 107.39C161.17 108.01 158.71 109.33 154.67 111.36C151.93 112.73 140.32 116.73 137.13 117.40C136.06 117.63 134.56 118.00 133.80 118.23C131.44 118.94 131.25 118.95 130.67 118.36Z"/><path fill="%23ee3b47" d="M324.67 223.00C320.42 222.85 319.91 222.45 316.55 216.75C315.41 214.81 312.45 210.02 309.65 205.58C308.90 204.39 307.71 202.44 307.01 201.25C306.31 200.06 305.36 198.52 304.90 197.83C304.43 197.15 303.49 195.60 302.80 194.41C297.67 185.56 296.70 184.50 293.66 184.37C289.63 184.19 288.87 184.85 287.07 190.08C283.31 200.98 284.12 200.23 276.03 200.30C269.46 200.36 268.97 200.22 268.08 198.10C267.68 197.15 268.53 194.10 271.21 186.75C271.81 185.10 273.21 181.09 274.31 177.83C275.41 174.58 276.77 170.60 277.32 169.00C278.64 165.18 278.58 164.52 276.77 163.53C275.89 163.05 235.33 163.10 234.52 163.58C233.29 164.31 233.20 164.65 233.92 165.95C234.27 166.57 234.78 167.52 235.06 168.05C236.36 170.59 236.01 170.53 249.96 170.56C262.87 170.59 262.53 170.55 263.33 171.86C264.13 173.18 262.84 177.98 261.27 179.56C260.00 180.82 261.10 180.74 244.92 180.83C230.71 180.91 230.40 180.92 229.84 181.26C228.79 181.87 228.61 182.40 228.98 183.85C229.16 184.53 229.35 185.37 229.41 185.71C229.47 186.06 229.75 186.61 230.05 186.95C231.10 188.14 230.21 188.07 245.67 188.17C261.05 188.26 260.08 188.19 260.92 189.31C261.76 190.43 260.23 196.61 258.57 198.78C257.38 200.35 258.81 200.24 237.43 200.30C216.33 200.34 216.46 200.35 214.41 199.34C211.76 198.04 210.75 196.28 210.76 193.00C210.77 190.47 210.71 190.66 215.75 176.17C216.92 172.82 218.79 167.42 219.90 164.17C223.79 152.87 224.60 151.81 229.83 151.17C231.74 150.94 324.94 150.94 327.17 151.17C333.77 151.86 337.17 155.68 336.09 161.19C335.78 162.79 333.68 169.53 332.83 171.67C330.07 178.60 326.32 182.10 319.95 183.69C317.23 184.37 316.35 184.96 316.34 186.13C316.33 186.96 316.83 187.80 320.96 194.02C323.06 197.17 325.06 200.24 325.42 200.83C325.77 201.43 326.68 202.82 327.43 203.92C328.18 205.02 329.69 207.30 330.79 209.00C331.89 210.70 333.73 213.53 334.89 215.31C337.55 219.38 337.83 220.49 336.55 222.01C335.72 223.00 332.37 223.28 324.67 223.00ZM21.67 200.08C15.62 198.86 12.89 194.39 14.70 188.67C15.95 184.73 16.60 184.45 24.36 184.53C30.49 184.60 30.26 184.54 32.47 186.54C33.47 187.45 34.05 187.85 34.55 187.97C35.81 188.29 50.59 188.26 51.58 187.94C53.77 187.25 55.47 184.15 54.47 182.68C53.57 181.34 54.41 181.43 40.75 181.32C27.22 181.22 27.68 181.26 25.17 180.05C21.91 178.48 20.26 175.32 20.80 171.65C21.02 170.09 23.73 161.96 24.59 160.28C27.12 155.29 32.11 151.79 37.58 151.17C39.70 150.93 68.80 150.94 71.04 151.18C78.25 151.96 81.59 157.47 78.81 163.98C77.69 166.58 77.23 166.74 70.33 166.81C63.28 166.88 63.41 166.90 61.60 165.17C59.39 163.06 60.62 163.25 49.17 163.25C38.05 163.25 38.05 163.25 37.35 164.40C36.73 165.39 37.81 167.97 39.29 169.05C40.77 170.12 40.29 170.08 52.92 170.09C65.21 170.10 65.58 170.13 67.79 170.97C72.88 172.91 74.74 178.87 71.70 183.55C71.00 184.63 70.93 184.84 70.82 186.16C70.23 192.83 64.19 199.04 57.25 200.10C55.12 200.43 23.29 200.41 21.67 200.08ZM86.50 200.08C81.93 199.30 79.25 196.75 78.74 192.73C78.52 190.98 79.50 187.57 83.33 176.75C84.08 174.64 85.36 170.97 86.17 168.58C91.95 151.56 91.90 151.67 94.19 151.18C95.08 150.99 104.58 150.93 105.48 151.10C107.53 151.52 108.18 154.11 107.01 157.29C105.99 160.07 104.27 165.03 102.84 169.33C102.12 171.49 100.84 175.20 100.00 177.58C96.86 186.47 96.83 186.66 98.68 187.75C99.39 188.17 116.07 188.26 117.86 187.86C120.24 187.33 120.43 186.99 123.51 178.17C126.66 169.12 128.85 162.79 130.33 158.45C132.95 150.77 132.69 150.95 141.37 151.03C150.49 151.12 150.35 149.87 143.45 169.75C142.40 172.78 140.59 178.03 139.43 181.42C136.39 190.26 135.77 191.67 134.20 193.37C133.66 193.94 132.92 194.87 132.54 195.42C130.86 197.90 128.25 199.37 124.25 200.09C122.40 200.43 88.44 200.42 86.50 200.08ZM146.08 200.16C145.80 200.08 145.31 199.74 145.00 199.41C143.97 198.35 144.08 197.61 146.33 191.08C147.37 188.06 149.13 182.88 150.25 179.58C151.37 176.28 152.79 172.23 153.40 170.58C154.01 168.93 155.49 164.67 156.68 161.12C159.54 152.57 159.69 152.28 161.50 151.43C162.55 150.94 202.87 150.88 204.92 151.36C209.74 152.50 212.09 155.24 212.07 159.67C212.06 161.75 212.06 161.75 209.97 167.92C206.51 178.11 205.10 180.68 202.30 181.91C201.53 182.25 200.94 182.69 200.08 183.57C198.64 185.05 197.68 185.47 195.25 185.67C194.33 185.75 193.22 185.93 192.77 186.07C192.05 186.30 190.34 186.33 179.75 186.33C163.63 186.33 165.18 185.73 162.66 192.93C159.97 200.63 160.38 200.34 152.01 200.32C149.03 200.31 146.36 200.24 146.08 200.16ZM187.92 174.48C190.35 174.04 191.26 172.98 192.57 169.08C193.69 165.79 193.57 164.59 192.04 163.64C191.32 163.19 172.70 162.93 170.73 163.34C168.90 163.72 168.56 164.55 169.52 166.29C170.18 167.49 170.20 167.57 170.07 168.48C169.57 171.87 170.25 173.98 172.00 174.47C172.83 174.71 186.67 174.72 187.92 174.48ZM313.45 172.30C316.12 171.54 318.59 166.15 317.08 164.36C316.10 163.20 316.68 163.26 305.42 163.20C294.17 163.14 293.73 163.16 292.99 163.78C292.13 164.51 292.11 164.68 292.77 165.93C293.20 166.73 293.41 167.40 293.52 168.23C293.83 170.77 294.69 172.12 296.25 172.52C297.23 172.77 312.49 172.58 313.45 172.30ZM389.30 160.50C387.02 159.81 386.75 157.27 388.57 153.70C389.81 151.27 390.38 151.09 397.18 151.03C402.78 150.98 402.78 150.98 403.52 151.53C405.68 153.17 405.44 156.35 403.02 158.17C402.59 158.49 401.86 159.11 401.41 159.55C400.95 159.98 400.32 160.41 400.00 160.50C399.30 160.70 389.94 160.70 389.30 160.50Z"/><path fill="%232a2326" d="M349.50 200.21C343.56 199.88 342.22 197.10 344.60 190.02C347.10 182.55 347.01 182.61 355.39 182.70C361.74 182.76 362.17 182.93 362.38 185.48C362.60 188.14 362.90 188.25 369.50 188.25C377.08 188.25 376.57 188.67 379.59 179.95C385.76 162.16 384.21 164.11 392.25 164.03C398.87 163.96 399.13 163.99 400.03 164.84C401.19 165.95 401.52 164.73 394.80 184.17C390.47 196.71 387.57 199.65 379.00 200.17C376.83 200.30 351.81 200.34 349.50 200.21ZM409.13 200.16C405.19 199.80 402.49 197.57 401.83 194.15C401.56 192.78 401.86 191.41 403.42 186.83C415.11 152.49 414.57 153.80 417.75 152.21C419.82 151.18 415.62 151.25 474.78 151.25C535.95 151.25 529.34 151.10 530.30 152.52C531.12 153.71 528.81 160.84 527.17 162.19C526.11 163.06 526.17 163.06 514.64 163.16C503.85 163.25 503.85 163.25 503.35 163.74C502.46 164.59 502.50 164.87 503.83 166.76C505.27 168.82 505.36 168.50 496.68 193.46C494.22 200.57 494.59 200.34 485.33 200.27C478.18 200.21 477.93 199.89 480.11 193.58C480.71 191.84 482.34 187.08 483.75 183.00C485.15 178.92 486.98 173.66 487.81 171.31C489.86 165.48 489.94 164.90 488.75 163.86C487.91 163.12 489.56 163.15 456.20 163.20L425.31 163.25L424.72 163.89C424.01 164.67 424.04 164.88 425.16 166.75C425.60 167.48 426.16 168.44 426.40 168.88C427.42 170.68 426.60 170.57 440.49 170.67C453.93 170.76 453.50 170.72 454.31 171.75C455.23 172.93 453.67 178.28 451.98 179.73C450.87 180.68 451.02 180.67 436.22 180.67C421.66 180.67 420.91 180.70 420.14 181.44C419.47 182.08 419.43 182.37 419.81 183.63C419.99 184.25 420.22 185.19 420.32 185.72C420.52 186.83 420.97 187.55 421.72 187.96C422.21 188.23 423.38 188.26 436.33 188.33C452.03 188.43 451.29 188.37 452.02 189.57C452.51 190.38 452.40 191.22 451.40 194.17C449.95 198.45 449.21 199.57 447.52 200.00C446.61 200.24 411.54 200.39 409.13 200.16Z"/></svg>';

  // src/photos/logo-gazelle.svg
  var logo_gazelle_default = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 545 236" width="545" height="236"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="%23e3ad2c"/><stop offset="1" stop-color="%23c98a0e"/></linearGradient></defs><path fill="url(%23g)" d="M130.67 118.36C130.05 117.74 130.03 117.31 130.62 116.68C131.42 115.81 134.86 114.09 137.58 113.19C140.84 112.11 143.46 111.17 145.83 110.22C147.58 109.53 148.53 109.10 153.08 107.01C153.90 106.63 155.25 105.88 156.08 105.35C156.91 104.81 157.92 104.21 158.33 104.00C159.02 103.66 161.06 102.27 163.27 100.65C168.06 97.13 160.39 96.04 146.52 98.26C142.68 98.88 141.10 99.22 138.11 100.08C132.09 101.80 128.74 102.26 128.00 101.47C126.75 100.12 128.48 98.18 131.92 97.07C132.83 96.78 134.38 96.23 135.36 95.85C138.32 94.71 144.30 94.00 150.91 94.00C156.05 93.99 159.53 93.67 163.58 92.83C172.29 91.02 175.67 89.48 181.95 84.48C184.76 82.24 185.44 82.18 204.50 82.51C212.77 82.65 216.60 80.13 218.58 73.27C219.36 70.54 218.90 69.32 216.58 68.00C214.02 66.53 214.06 64.79 216.70 62.68C223.64 57.14 232.41 52.15 238.83 50.09C239.34 49.93 240.26 49.57 240.88 49.31C242.95 48.41 247.99 47.36 254.42 46.48C258.25 45.96 258.25 45.96 273.42 45.83C281.76 45.75 290.31 45.62 292.42 45.52C294.53 45.42 297.91 45.26 299.94 45.17C301.97 45.07 304.25 44.88 305.02 44.74C305.79 44.61 307.77 44.34 309.41 44.16C311.06 43.97 312.90 43.72 313.50 43.59C315.60 43.13 320.42 42.01 321.00 41.84C325.24 40.58 339.38 40.71 347.73 42.09C350.06 42.47 354.52 42.90 360.76 43.35C366.23 43.73 380.22 43.35 382.57 42.74C386.27 41.80 385.60 38.76 381.05 35.86C380.43 35.46 379.00 34.55 377.88 33.83C376.77 33.11 374.59 31.80 373.05 30.91C371.51 30.02 369.57 28.82 368.75 28.26C367.93 27.69 366.61 26.86 365.83 26.41C364.22 25.49 358.38 21.82 357.50 21.18C352.85 17.78 351.73 16.24 353.01 14.97C353.76 14.22 354.58 14.36 356.46 15.54C357.26 16.05 358.47 16.74 359.15 17.08C359.82 17.42 361.55 18.43 362.98 19.33C364.41 20.22 366.21 21.30 366.97 21.72C367.73 22.15 368.86 22.85 369.47 23.30C370.08 23.74 370.96 24.32 371.42 24.58C374.00 26.07 378.25 28.66 379.33 29.42C380.02 29.90 381.31 30.70 382.20 31.19C383.09 31.68 384.67 32.67 385.70 33.38C386.74 34.10 388.93 35.57 390.58 36.66C394.03 38.92 395.91 40.43 399.62 43.86C403.55 47.51 414.69 58.94 415.56 60.23C417.59 63.24 412.83 65.31 407.75 63.62C406.74 63.29 405.05 62.78 404.00 62.50C402.95 62.21 401.45 61.69 400.67 61.33C399.89 60.98 398.69 60.48 398.00 60.24C397.31 59.99 395.89 59.36 394.83 58.84C393.78 58.31 392.24 57.63 391.42 57.33C390.59 57.03 388.90 56.32 387.67 55.74C386.03 54.98 384.72 54.51 382.83 54.03C381.41 53.66 379.43 53.13 378.43 52.85C370.12 50.51 358.92 50.19 351.72 52.08C344.76 53.91 340.36 56.69 336.29 61.83C335.67 62.61 334.79 63.70 334.33 64.25C330.94 68.29 331.99 70.59 337.83 71.92C340.66 72.56 343.89 73.36 346.17 73.99C347.50 74.35 349.83 74.85 351.34 75.08C353.20 75.37 354.81 75.75 356.33 76.24C357.57 76.65 359.67 77.25 360.99 77.58C364.65 78.50 370.69 81.20 374.24 83.49C375.35 84.21 377.01 85.17 377.95 85.64C378.88 86.11 380.83 87.23 382.28 88.14C383.73 89.04 385.97 90.42 387.25 91.20C388.53 91.97 390.18 92.99 390.92 93.45C391.65 93.91 393.41 94.91 394.83 95.67C396.25 96.43 398.65 97.85 400.17 98.83C401.68 99.81 403.47 100.91 404.15 101.27C407.40 102.98 408.09 105.07 406.06 107.03C404.08 108.94 402.71 108.69 398.75 105.72C397.28 104.62 395.33 103.23 394.42 102.62C393.50 102.02 392.15 101.10 391.42 100.58C390.68 100.06 389.71 99.45 389.25 99.22C388.79 98.98 387.70 98.29 386.83 97.67C385.96 97.04 384.65 96.18 383.92 95.74C383.18 95.30 381.87 94.41 381.00 93.76C376.21 90.17 369.03 85.97 368.22 86.29C366.56 86.92 371.23 90.59 379.42 95.08C380.63 95.75 381.40 96.29 382.67 97.39C383.08 97.74 383.98 98.36 384.67 98.76C386.86 100.04 393.77 106.17 395.68 108.56C397.28 110.54 396.09 111.97 392.98 111.79C390.51 111.65 389.40 110.87 385.88 106.79C385.11 105.90 384.14 104.89 383.71 104.54C383.29 104.20 382.21 103.24 381.31 102.40C380.27 101.43 379.16 100.60 378.22 100.07C377.42 99.62 376.13 98.80 375.34 98.25C373.62 97.03 368.48 93.63 366.42 92.33C365.59 91.82 364.32 90.96 363.58 90.43C360.56 88.26 354.92 86.00 350.42 85.16C349.41 84.97 346.78 84.37 344.58 83.84C342.38 83.30 340.13 82.77 339.58 82.67C339.03 82.56 337.72 82.19 336.67 81.83C335.61 81.48 332.84 80.78 330.50 80.27C328.16 79.76 325.09 79.08 323.67 78.75C319.30 77.75 316.35 77.82 313.00 79.02C308.33 80.70 308.40 80.68 306.22 80.85C302.35 81.16 300.21 80.66 295.65 78.36C294.03 77.54 292.19 76.70 291.57 76.49C290.94 76.29 289.71 75.80 288.84 75.41C286.94 74.57 285.28 74.03 282.12 73.24C280.81 72.91 278.40 72.28 276.75 71.83C272.28 70.60 265.90 69.60 263.33 69.72C259.35 69.90 257.96 70.75 254.19 75.33C250.19 80.19 244.54 84.58 240.36 86.07C238.12 86.87 232.95 88.14 230.58 88.48C226.62 89.05 223.17 89.48 221.08 89.67C219.98 89.77 218.22 89.96 217.17 90.09C213.05 90.59 207.95 91.01 201.06 91.42C189.55 92.09 189.25 92.19 176.00 99.46C174.58 100.24 173.22 101.02 172.98 101.19C172.74 101.35 171.39 102.11 169.98 102.88C165.87 105.12 163.16 106.67 162.08 107.39C161.17 108.01 158.71 109.33 154.67 111.36C151.93 112.73 140.32 116.73 137.13 117.40C136.06 117.63 134.56 118.00 133.80 118.23C131.44 118.94 131.25 118.95 130.67 118.36Z"/></svg>';

  // src/photos/logo-letters.svg
  var logo_letters_default = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 545 236" width="545" height="236"><path fill="%23ee3b47" d="M324.67 223.00C320.42 222.85 319.91 222.45 316.55 216.75C315.41 214.81 312.45 210.02 309.65 205.58C308.90 204.39 307.71 202.44 307.01 201.25C306.31 200.06 305.36 198.52 304.90 197.83C304.43 197.15 303.49 195.60 302.80 194.41C297.67 185.56 296.70 184.50 293.66 184.37C289.63 184.19 288.87 184.85 287.07 190.08C283.31 200.98 284.12 200.23 276.03 200.30C269.46 200.36 268.97 200.22 268.08 198.10C267.68 197.15 268.53 194.10 271.21 186.75C271.81 185.10 273.21 181.09 274.31 177.83C275.41 174.58 276.77 170.60 277.32 169.00C278.64 165.18 278.58 164.52 276.77 163.53C275.89 163.05 235.33 163.10 234.52 163.58C233.29 164.31 233.20 164.65 233.92 165.95C234.27 166.57 234.78 167.52 235.06 168.05C236.36 170.59 236.01 170.53 249.96 170.56C262.87 170.59 262.53 170.55 263.33 171.86C264.13 173.18 262.84 177.98 261.27 179.56C260.00 180.82 261.10 180.74 244.92 180.83C230.71 180.91 230.40 180.92 229.84 181.26C228.79 181.87 228.61 182.40 228.98 183.85C229.16 184.53 229.35 185.37 229.41 185.71C229.47 186.06 229.75 186.61 230.05 186.95C231.10 188.14 230.21 188.07 245.67 188.17C261.05 188.26 260.08 188.19 260.92 189.31C261.76 190.43 260.23 196.61 258.57 198.78C257.38 200.35 258.81 200.24 237.43 200.30C216.33 200.34 216.46 200.35 214.41 199.34C211.76 198.04 210.75 196.28 210.76 193.00C210.77 190.47 210.71 190.66 215.75 176.17C216.92 172.82 218.79 167.42 219.90 164.17C223.79 152.87 224.60 151.81 229.83 151.17C231.74 150.94 324.94 150.94 327.17 151.17C333.77 151.86 337.17 155.68 336.09 161.19C335.78 162.79 333.68 169.53 332.83 171.67C330.07 178.60 326.32 182.10 319.95 183.69C317.23 184.37 316.35 184.96 316.34 186.13C316.33 186.96 316.83 187.80 320.96 194.02C323.06 197.17 325.06 200.24 325.42 200.83C325.77 201.43 326.68 202.82 327.43 203.92C328.18 205.02 329.69 207.30 330.79 209.00C331.89 210.70 333.73 213.53 334.89 215.31C337.55 219.38 337.83 220.49 336.55 222.01C335.72 223.00 332.37 223.28 324.67 223.00ZM21.67 200.08C15.62 198.86 12.89 194.39 14.70 188.67C15.95 184.73 16.60 184.45 24.36 184.53C30.49 184.60 30.26 184.54 32.47 186.54C33.47 187.45 34.05 187.85 34.55 187.97C35.81 188.29 50.59 188.26 51.58 187.94C53.77 187.25 55.47 184.15 54.47 182.68C53.57 181.34 54.41 181.43 40.75 181.32C27.22 181.22 27.68 181.26 25.17 180.05C21.91 178.48 20.26 175.32 20.80 171.65C21.02 170.09 23.73 161.96 24.59 160.28C27.12 155.29 32.11 151.79 37.58 151.17C39.70 150.93 68.80 150.94 71.04 151.18C78.25 151.96 81.59 157.47 78.81 163.98C77.69 166.58 77.23 166.74 70.33 166.81C63.28 166.88 63.41 166.90 61.60 165.17C59.39 163.06 60.62 163.25 49.17 163.25C38.05 163.25 38.05 163.25 37.35 164.40C36.73 165.39 37.81 167.97 39.29 169.05C40.77 170.12 40.29 170.08 52.92 170.09C65.21 170.10 65.58 170.13 67.79 170.97C72.88 172.91 74.74 178.87 71.70 183.55C71.00 184.63 70.93 184.84 70.82 186.16C70.23 192.83 64.19 199.04 57.25 200.10C55.12 200.43 23.29 200.41 21.67 200.08ZM86.50 200.08C81.93 199.30 79.25 196.75 78.74 192.73C78.52 190.98 79.50 187.57 83.33 176.75C84.08 174.64 85.36 170.97 86.17 168.58C91.95 151.56 91.90 151.67 94.19 151.18C95.08 150.99 104.58 150.93 105.48 151.10C107.53 151.52 108.18 154.11 107.01 157.29C105.99 160.07 104.27 165.03 102.84 169.33C102.12 171.49 100.84 175.20 100.00 177.58C96.86 186.47 96.83 186.66 98.68 187.75C99.39 188.17 116.07 188.26 117.86 187.86C120.24 187.33 120.43 186.99 123.51 178.17C126.66 169.12 128.85 162.79 130.33 158.45C132.95 150.77 132.69 150.95 141.37 151.03C150.49 151.12 150.35 149.87 143.45 169.75C142.40 172.78 140.59 178.03 139.43 181.42C136.39 190.26 135.77 191.67 134.20 193.37C133.66 193.94 132.92 194.87 132.54 195.42C130.86 197.90 128.25 199.37 124.25 200.09C122.40 200.43 88.44 200.42 86.50 200.08ZM146.08 200.16C145.80 200.08 145.31 199.74 145.00 199.41C143.97 198.35 144.08 197.61 146.33 191.08C147.37 188.06 149.13 182.88 150.25 179.58C151.37 176.28 152.79 172.23 153.40 170.58C154.01 168.93 155.49 164.67 156.68 161.12C159.54 152.57 159.69 152.28 161.50 151.43C162.55 150.94 202.87 150.88 204.92 151.36C209.74 152.50 212.09 155.24 212.07 159.67C212.06 161.75 212.06 161.75 209.97 167.92C206.51 178.11 205.10 180.68 202.30 181.91C201.53 182.25 200.94 182.69 200.08 183.57C198.64 185.05 197.68 185.47 195.25 185.67C194.33 185.75 193.22 185.93 192.77 186.07C192.05 186.30 190.34 186.33 179.75 186.33C163.63 186.33 165.18 185.73 162.66 192.93C159.97 200.63 160.38 200.34 152.01 200.32C149.03 200.31 146.36 200.24 146.08 200.16ZM187.92 174.48C190.35 174.04 191.26 172.98 192.57 169.08C193.69 165.79 193.57 164.59 192.04 163.64C191.32 163.19 172.70 162.93 170.73 163.34C168.90 163.72 168.56 164.55 169.52 166.29C170.18 167.49 170.20 167.57 170.07 168.48C169.57 171.87 170.25 173.98 172.00 174.47C172.83 174.71 186.67 174.72 187.92 174.48ZM313.45 172.30C316.12 171.54 318.59 166.15 317.08 164.36C316.10 163.20 316.68 163.26 305.42 163.20C294.17 163.14 293.73 163.16 292.99 163.78C292.13 164.51 292.11 164.68 292.77 165.93C293.20 166.73 293.41 167.40 293.52 168.23C293.83 170.77 294.69 172.12 296.25 172.52C297.23 172.77 312.49 172.58 313.45 172.30ZM389.30 160.50C387.02 159.81 386.75 157.27 388.57 153.70C389.81 151.27 390.38 151.09 397.18 151.03C402.78 150.98 402.78 150.98 403.52 151.53C405.68 153.17 405.44 156.35 403.02 158.17C402.59 158.49 401.86 159.11 401.41 159.55C400.95 159.98 400.32 160.41 400.00 160.50C399.30 160.70 389.94 160.70 389.30 160.50Z"/><path fill="%23f6ecd6" d="M349.50 200.21C343.56 199.88 342.22 197.10 344.60 190.02C347.10 182.55 347.01 182.61 355.39 182.70C361.74 182.76 362.17 182.93 362.38 185.48C362.60 188.14 362.90 188.25 369.50 188.25C377.08 188.25 376.57 188.67 379.59 179.95C385.76 162.16 384.21 164.11 392.25 164.03C398.87 163.96 399.13 163.99 400.03 164.84C401.19 165.95 401.52 164.73 394.80 184.17C390.47 196.71 387.57 199.65 379.00 200.17C376.83 200.30 351.81 200.34 349.50 200.21ZM409.13 200.16C405.19 199.80 402.49 197.57 401.83 194.15C401.56 192.78 401.86 191.41 403.42 186.83C415.11 152.49 414.57 153.80 417.75 152.21C419.82 151.18 415.62 151.25 474.78 151.25C535.95 151.25 529.34 151.10 530.30 152.52C531.12 153.71 528.81 160.84 527.17 162.19C526.11 163.06 526.17 163.06 514.64 163.16C503.85 163.25 503.85 163.25 503.35 163.74C502.46 164.59 502.50 164.87 503.83 166.76C505.27 168.82 505.36 168.50 496.68 193.46C494.22 200.57 494.59 200.34 485.33 200.27C478.18 200.21 477.93 199.89 480.11 193.58C480.71 191.84 482.34 187.08 483.75 183.00C485.15 178.92 486.98 173.66 487.81 171.31C489.86 165.48 489.94 164.90 488.75 163.86C487.91 163.12 489.56 163.15 456.20 163.20L425.31 163.25L424.72 163.89C424.01 164.67 424.04 164.88 425.16 166.75C425.60 167.48 426.16 168.44 426.40 168.88C427.42 170.68 426.60 170.57 440.49 170.67C453.93 170.76 453.50 170.72 454.31 171.75C455.23 172.93 453.67 178.28 451.98 179.73C450.87 180.68 451.02 180.67 436.22 180.67C421.66 180.67 420.91 180.70 420.14 181.44C419.47 182.08 419.43 182.37 419.81 183.63C419.99 184.25 420.22 185.19 420.32 185.72C420.52 186.83 420.97 187.55 421.72 187.96C422.21 188.23 423.38 188.26 436.33 188.33C452.03 188.43 451.29 188.37 452.02 189.57C452.51 190.38 452.40 191.22 451.40 194.17C449.95 198.45 449.21 199.57 447.52 200.00C446.61 200.24 411.54 200.39 409.13 200.16Z"/></svg>';

  // src/photos/logo-letters-light.svg
  var logo_letters_light_default = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 545 236" width="545" height="236"><path fill="%23ee3b47" d="M324.67 223.00C320.42 222.85 319.91 222.45 316.55 216.75C315.41 214.81 312.45 210.02 309.65 205.58C308.90 204.39 307.71 202.44 307.01 201.25C306.31 200.06 305.36 198.52 304.90 197.83C304.43 197.15 303.49 195.60 302.80 194.41C297.67 185.56 296.70 184.50 293.66 184.37C289.63 184.19 288.87 184.85 287.07 190.08C283.31 200.98 284.12 200.23 276.03 200.30C269.46 200.36 268.97 200.22 268.08 198.10C267.68 197.15 268.53 194.10 271.21 186.75C271.81 185.10 273.21 181.09 274.31 177.83C275.41 174.58 276.77 170.60 277.32 169.00C278.64 165.18 278.58 164.52 276.77 163.53C275.89 163.05 235.33 163.10 234.52 163.58C233.29 164.31 233.20 164.65 233.92 165.95C234.27 166.57 234.78 167.52 235.06 168.05C236.36 170.59 236.01 170.53 249.96 170.56C262.87 170.59 262.53 170.55 263.33 171.86C264.13 173.18 262.84 177.98 261.27 179.56C260.00 180.82 261.10 180.74 244.92 180.83C230.71 180.91 230.40 180.92 229.84 181.26C228.79 181.87 228.61 182.40 228.98 183.85C229.16 184.53 229.35 185.37 229.41 185.71C229.47 186.06 229.75 186.61 230.05 186.95C231.10 188.14 230.21 188.07 245.67 188.17C261.05 188.26 260.08 188.19 260.92 189.31C261.76 190.43 260.23 196.61 258.57 198.78C257.38 200.35 258.81 200.24 237.43 200.30C216.33 200.34 216.46 200.35 214.41 199.34C211.76 198.04 210.75 196.28 210.76 193.00C210.77 190.47 210.71 190.66 215.75 176.17C216.92 172.82 218.79 167.42 219.90 164.17C223.79 152.87 224.60 151.81 229.83 151.17C231.74 150.94 324.94 150.94 327.17 151.17C333.77 151.86 337.17 155.68 336.09 161.19C335.78 162.79 333.68 169.53 332.83 171.67C330.07 178.60 326.32 182.10 319.95 183.69C317.23 184.37 316.35 184.96 316.34 186.13C316.33 186.96 316.83 187.80 320.96 194.02C323.06 197.17 325.06 200.24 325.42 200.83C325.77 201.43 326.68 202.82 327.43 203.92C328.18 205.02 329.69 207.30 330.79 209.00C331.89 210.70 333.73 213.53 334.89 215.31C337.55 219.38 337.83 220.49 336.55 222.01C335.72 223.00 332.37 223.28 324.67 223.00ZM21.67 200.08C15.62 198.86 12.89 194.39 14.70 188.67C15.95 184.73 16.60 184.45 24.36 184.53C30.49 184.60 30.26 184.54 32.47 186.54C33.47 187.45 34.05 187.85 34.55 187.97C35.81 188.29 50.59 188.26 51.58 187.94C53.77 187.25 55.47 184.15 54.47 182.68C53.57 181.34 54.41 181.43 40.75 181.32C27.22 181.22 27.68 181.26 25.17 180.05C21.91 178.48 20.26 175.32 20.80 171.65C21.02 170.09 23.73 161.96 24.59 160.28C27.12 155.29 32.11 151.79 37.58 151.17C39.70 150.93 68.80 150.94 71.04 151.18C78.25 151.96 81.59 157.47 78.81 163.98C77.69 166.58 77.23 166.74 70.33 166.81C63.28 166.88 63.41 166.90 61.60 165.17C59.39 163.06 60.62 163.25 49.17 163.25C38.05 163.25 38.05 163.25 37.35 164.40C36.73 165.39 37.81 167.97 39.29 169.05C40.77 170.12 40.29 170.08 52.92 170.09C65.21 170.10 65.58 170.13 67.79 170.97C72.88 172.91 74.74 178.87 71.70 183.55C71.00 184.63 70.93 184.84 70.82 186.16C70.23 192.83 64.19 199.04 57.25 200.10C55.12 200.43 23.29 200.41 21.67 200.08ZM86.50 200.08C81.93 199.30 79.25 196.75 78.74 192.73C78.52 190.98 79.50 187.57 83.33 176.75C84.08 174.64 85.36 170.97 86.17 168.58C91.95 151.56 91.90 151.67 94.19 151.18C95.08 150.99 104.58 150.93 105.48 151.10C107.53 151.52 108.18 154.11 107.01 157.29C105.99 160.07 104.27 165.03 102.84 169.33C102.12 171.49 100.84 175.20 100.00 177.58C96.86 186.47 96.83 186.66 98.68 187.75C99.39 188.17 116.07 188.26 117.86 187.86C120.24 187.33 120.43 186.99 123.51 178.17C126.66 169.12 128.85 162.79 130.33 158.45C132.95 150.77 132.69 150.95 141.37 151.03C150.49 151.12 150.35 149.87 143.45 169.75C142.40 172.78 140.59 178.03 139.43 181.42C136.39 190.26 135.77 191.67 134.20 193.37C133.66 193.94 132.92 194.87 132.54 195.42C130.86 197.90 128.25 199.37 124.25 200.09C122.40 200.43 88.44 200.42 86.50 200.08ZM146.08 200.16C145.80 200.08 145.31 199.74 145.00 199.41C143.97 198.35 144.08 197.61 146.33 191.08C147.37 188.06 149.13 182.88 150.25 179.58C151.37 176.28 152.79 172.23 153.40 170.58C154.01 168.93 155.49 164.67 156.68 161.12C159.54 152.57 159.69 152.28 161.50 151.43C162.55 150.94 202.87 150.88 204.92 151.36C209.74 152.50 212.09 155.24 212.07 159.67C212.06 161.75 212.06 161.75 209.97 167.92C206.51 178.11 205.10 180.68 202.30 181.91C201.53 182.25 200.94 182.69 200.08 183.57C198.64 185.05 197.68 185.47 195.25 185.67C194.33 185.75 193.22 185.93 192.77 186.07C192.05 186.30 190.34 186.33 179.75 186.33C163.63 186.33 165.18 185.73 162.66 192.93C159.97 200.63 160.38 200.34 152.01 200.32C149.03 200.31 146.36 200.24 146.08 200.16ZM187.92 174.48C190.35 174.04 191.26 172.98 192.57 169.08C193.69 165.79 193.57 164.59 192.04 163.64C191.32 163.19 172.70 162.93 170.73 163.34C168.90 163.72 168.56 164.55 169.52 166.29C170.18 167.49 170.20 167.57 170.07 168.48C169.57 171.87 170.25 173.98 172.00 174.47C172.83 174.71 186.67 174.72 187.92 174.48ZM313.45 172.30C316.12 171.54 318.59 166.15 317.08 164.36C316.10 163.20 316.68 163.26 305.42 163.20C294.17 163.14 293.73 163.16 292.99 163.78C292.13 164.51 292.11 164.68 292.77 165.93C293.20 166.73 293.41 167.40 293.52 168.23C293.83 170.77 294.69 172.12 296.25 172.52C297.23 172.77 312.49 172.58 313.45 172.30ZM389.30 160.50C387.02 159.81 386.75 157.27 388.57 153.70C389.81 151.27 390.38 151.09 397.18 151.03C402.78 150.98 402.78 150.98 403.52 151.53C405.68 153.17 405.44 156.35 403.02 158.17C402.59 158.49 401.86 159.11 401.41 159.55C400.95 159.98 400.32 160.41 400.00 160.50C399.30 160.70 389.94 160.70 389.30 160.50Z"/><path fill="%232a2326" d="M349.50 200.21C343.56 199.88 342.22 197.10 344.60 190.02C347.10 182.55 347.01 182.61 355.39 182.70C361.74 182.76 362.17 182.93 362.38 185.48C362.60 188.14 362.90 188.25 369.50 188.25C377.08 188.25 376.57 188.67 379.59 179.95C385.76 162.16 384.21 164.11 392.25 164.03C398.87 163.96 399.13 163.99 400.03 164.84C401.19 165.95 401.52 164.73 394.80 184.17C390.47 196.71 387.57 199.65 379.00 200.17C376.83 200.30 351.81 200.34 349.50 200.21ZM409.13 200.16C405.19 199.80 402.49 197.57 401.83 194.15C401.56 192.78 401.86 191.41 403.42 186.83C415.11 152.49 414.57 153.80 417.75 152.21C419.82 151.18 415.62 151.25 474.78 151.25C535.95 151.25 529.34 151.10 530.30 152.52C531.12 153.71 528.81 160.84 527.17 162.19C526.11 163.06 526.17 163.06 514.64 163.16C503.85 163.25 503.85 163.25 503.35 163.74C502.46 164.59 502.50 164.87 503.83 166.76C505.27 168.82 505.36 168.50 496.68 193.46C494.22 200.57 494.59 200.34 485.33 200.27C478.18 200.21 477.93 199.89 480.11 193.58C480.71 191.84 482.34 187.08 483.75 183.00C485.15 178.92 486.98 173.66 487.81 171.31C489.86 165.48 489.94 164.90 488.75 163.86C487.91 163.12 489.56 163.15 456.20 163.20L425.31 163.25L424.72 163.89C424.01 164.67 424.04 164.88 425.16 166.75C425.60 167.48 426.16 168.44 426.40 168.88C427.42 170.68 426.60 170.57 440.49 170.67C453.93 170.76 453.50 170.72 454.31 171.75C455.23 172.93 453.67 178.28 451.98 179.73C450.87 180.68 451.02 180.67 436.22 180.67C421.66 180.67 420.91 180.70 420.14 181.44C419.47 182.08 419.43 182.37 419.81 183.63C419.99 184.25 420.22 185.19 420.32 185.72C420.52 186.83 420.97 187.55 421.72 187.96C422.21 188.23 423.38 188.26 436.33 188.33C452.03 188.43 451.29 188.37 452.02 189.57C452.51 190.38 452.40 191.22 451.40 194.17C449.95 198.45 449.21 199.57 447.52 200.00C446.61 200.24 411.54 200.39 409.13 200.16Z"/></svg>';

  // src/App.tsx
  var import_jsx_runtime5 = __toESM(require_jsx_runtime());
  var STANDALONE = true;
  var toast = (m) => {
    try {
      window.dispatchEvent(new CustomEvent("sj-toast", { detail: m }));
    } catch {
    }
  };
  var DEFAULT_TPL = "أهلا {الاسم}\nفرع أخميم سوبرجيت بيسلم عليك. آخر رحلة ليك كانت {الرحلة}. لو محتاج تحجز رحلتك الجاية ابعتلنا هنا ونحجزلك.";
  var FILE_LIMIT = STANDALONE ? 35e5 : 58e3;
  var SALES_LIM = STANDALONE ? 9e5 : 13500;
  var CUST_LIM = STANDALONE ? 4e5 : 6500;
  var SALES_SHARDS = 3;
  var CUST_SHARDS = 2;
  function norm2(t) {
    return t.replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
  }
  var p2 = (n) => String(n).padStart(2, "0");
  function isoOf(d) {
    return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  }
  function todayIso2() {
    return isoOf(/* @__PURE__ */ new Date());
  }
  function addDays(iso, k) {
    const [y, m, d] = iso.split("-").map(Number);
    return isoOf(new Date(y, m - 1, d + k));
  }
  function fmtDate2(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
    return m ? `${m[3]}/${m[2]}/${m[1]}` : iso;
  }
  var MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  function monthName(ym) {
    const [y, m] = ym.split("-").map(Number);
    return `${MONTHS[m - 1]} ${y}`;
  }
  var money2 = (n) => `${Math.round(n).toLocaleString("en-US")} ج`;
  var bytesOf = (v) => new TextEncoder().encode(JSON.stringify(v)).length;
  var uid = () => Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
  function digits(s) {
    return s.replace(/[\u0660-\u0669]/g, (c) => String(c.charCodeAt(0) - 1632)).replace(/[\u06F0-\u06F9]/g, (c) => String(c.charCodeAt(0) - 1776));
  }
  function toNum(s) {
    const n = parseFloat(digits(s).replace(/[^\d.]/g, ""));
    return Number.isFinite(n) ? n : 0;
  }
  function normPhone2(raw) {
    let d = digits(raw);
    const intl = /^\s*(\+|00)/.test(d);
    d = d.replace(/\D/g, "");
    if (d.startsWith("00")) d = d.slice(2);
    if (!intl && d.startsWith("0")) d = "20" + d.slice(1);
    else if (!intl && /^1[0125]\d{8}$/.test(d)) d = "20" + d;
    if (d.startsWith("20")) return /^201[0125]\d{8}$/.test(d) ? d : null;
    return /^[1-9]\d{9,14}$/.test(d) ? d : null;
  }
  var showPhone = (h) => h.startsWith("20") && h.length === 12 ? `0${h.slice(2)}` : h;
  var waLink = (num, text) => `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
  function useShards(prefix, n, limit) {
    const hooks = [];
    for (let i = 0; i < n; i += 1) {
      hooks.push(useLocalState(`${prefix}.${i}.v1`, []));
    }
    const items = hooks.flatMap((h) => h[0]);
    const ready = hooks.every((h) => h[2].ready);
    const setAll = (next) => {
      const buckets = Array.from({ length: n }, () => []);
      const sizes = new Array(n).fill(2);
      for (const it of next) {
        const sz = bytesOf(it) + 1;
        const k = sizes.findIndex((s) => s + sz <= limit);
        if (k < 0) return false;
        buckets[k].push(it);
        sizes[k] += sz;
      }
      buckets.forEach((b, i) => hooks[i][1](b));
      return true;
    };
    return { items, ready, setAll, bytes: bytesOf(items), message: hooks[0][2].message };
  }
  function downloadText(name, text) {
    const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
    const el = document.createElement("a");
    el.href = url;
    el.download = name;
    document.body.appendChild(el);
    el.click();
    el.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4e3);
  }
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      ta.remove();
      return ok;
    }
  }
  function useCountUp(target) {
    const [v, setV] = (0, import_react5.useState)(target);
    const from = (0, import_react5.useRef)(target);
    (0, import_react5.useEffect)(() => {
      const reduce = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce || from.current === target) {
        setV(target);
        from.current = target;
        return;
      }
      const start = performance.now();
      const a = from.current;
      let raf = 0;
      const step = (t) => {
        const k = Math.min(1, (t - start) / 550);
        const e = 1 - Math.pow(1 - k, 3);
        setV(a + (target - a) * e);
        if (k < 1) raf = requestAnimationFrame(step);
        else from.current = target;
      };
      raf = requestAnimationFrame(step);
      return () => cancelAnimationFrame(raf);
    }, [target]);
    return v;
  }
  function usePopClose(open, ref, close) {
    (0, import_react5.useEffect)(() => {
      if (!open) return;
      const down = (e) => {
        if (ref.current && !ref.current.contains(e.target)) close();
      };
      const key = (e) => {
        if (e.key === "Escape") close();
      };
      document.addEventListener("pointerdown", down);
      document.addEventListener("keydown", key);
      return () => {
        document.removeEventListener("pointerdown", down);
        document.removeEventListener("keydown", key);
      };
    }, [open]);
  }
  function QrSvg() {
    const q = 4;
    const n = QR_ROWS.length;
    let d = "";
    QR_ROWS.forEach((r, y) => {
      const re = /1+/g;
      let m;
      while (m = re.exec(r)) d += `M${m.index + q} ${y + q}h${m[0].length}v1h-${m[0].length}z`;
    });
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("svg", { className: "tk-qrsvg", viewBox: `0 0 ${n + q * 2} ${n + q * 2}`, role: "img", "aria-label": "رمز QR لفتح الصفحة على الموبايل", shapeRendering: "crispEdges", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("rect", { width: "100%", height: "100%", fill: "#fff" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d, fill: "#000" })
    ] });
  }
  function InstallHint() {
    const [open, setOpen] = (0, import_react5.useState)(false);
    const ref = (0, import_react5.useRef)(null);
    usePopClose(open, ref, () => setOpen(false));
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "tk-qrwrap", ref, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: "tk-barbtn", "aria-label": "ثبّتها كبرنامج", "aria-expanded": open, onClick: () => setOpen(!open), children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { n: "download" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "ثبّتها كبرنامج" })
      ] }),
      open ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "tk-qrpop tk-inspop", role: "dialog", "aria-label": "تثبيتها كبرنامج", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("img", { className: "tk-insicon", src: app_icon_default, alt: "أيقونة فرع أخميم" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "tk-institle", children: "فرع أخميم" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "tk-inscap", children: "خلي للصفحة أيقونة على جهازك تفتحها بضغطة واحدة زي أي برنامج." }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "tk-inshead", children: "على الكمبيوتر (جوجل كروم):" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("ol", { className: "tk-inslist", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: "دوس على النقط التلاتة ⋮ اللي فوق." }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: "اختار «المزيد من الأدوات» ثم «إنشاء اختصار»." }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: "اكتب «فرع أخميم» وعلّم «فتح كنافذة»." }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: "دوس «إنشاء» وهتلاقي الأيقونة على سطح المكتب." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "tk-inshead", children: "على الآيفون (سفاري):" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("ol", { className: "tk-inslist", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: "افتح اللينك في سفاري." }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: "دوس زرار المشاركة (المربع اللي فيه سهم لفوق)." }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: "اختار «إضافة إلى الشاشة الرئيسية»." }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: "اكتب «فرع أخميم» ودوس «إضافة»." })
        ] })
      ] }) : null
    ] });
  }
  function Toolbar({ dark, onTheme, extra }) {
    const [open, setOpen] = (0, import_react5.useState)(false);
    const ref = (0, import_react5.useRef)(null);
    usePopClose(open, ref, () => setOpen(false));
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "tk-bar", children: [
      STANDALONE ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "tk-bargroup", children: extra }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "tk-bargroup", children: [
        extra,
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(InstallHint, {}),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "tk-qrwrap", ref, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: "tk-barbtn", "aria-label": "افتح على الموبايل", "aria-expanded": open, onClick: () => setOpen(!open), children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { n: "phone" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "افتح على الموبايل" })
          ] }),
          open ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "tk-qrpop", role: "dialog", "aria-label": "افتح على الموبايل", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(QrSvg, {}),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "tk-qrcap", children: "صوّر الكود بكاميرا موبايلك" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "tk-qrurl", dir: "ltr", children: QR_URL })
          ] }) : null
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: "tk-barbtn", "aria-label": dark ? "الوضع الفاتح" : "الوضع الليلي", "aria-pressed": dark, onClick: onTheme, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { n: dark ? "sun" : "moon" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: dark ? "فاتح" : "ليلي" })
      ] })
    ] });
  }
  function Confirm({ label, ask, onYes }) {
    const [on, setOn] = (0, import_react5.useState)(false);
    return on ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "tk-del", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "tk-delyes", onClick: () => {
        setOn(false);
        onYes();
      }, children: ask }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "tk-delno", onClick: () => setOn(false), children: "لأ" })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "tk-delbtn", style: { marginInlineStart: 0 }, onClick: () => setOn(true), children: label });
  }
  function Toast() {
    const [m, setM] = (0, import_react5.useState)("");
    (0, import_react5.useEffect)(() => {
      let t;
      const h = (e) => {
        setM(String(e.detail || ""));
        clearTimeout(t);
        t = setTimeout(() => setM(""), 2600);
      };
      window.addEventListener("sj-toast", h);
      return () => {
        window.removeEventListener("sj-toast", h);
        clearTimeout(t);
      };
    }, []);
    return m ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sj-toast", role: "status", children: m }) : null;
  }
  function Sum({ label, value, kind }) {
    const v = useCountUp(value);
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: `sj-sum${kind === "paid" ? " is-paid" : kind === "rem" ? " is-rem" : ""}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "sj-sumv", children: kind === "plain" ? Math.round(v) : money2(v) }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "sj-suml", children: label })
    ] });
  }
  var SPLASH_PTS = [[18, 0.3, 4], [27, 0.9, 3], [36, 0.5, 5], [44, 1.2, 3], [52, 0.2, 4], [60, 0.8, 5], [68, 1.4, 3], [76, 0.6, 4], [84, 1.1, 3], [32, 1.7, 3], [58, 1.9, 4], [72, 2, 3]];
  function App() {
    const ctx = useFileContext();
    const isOwner = STANDALONE || !!ctx.isOwnerUser || typeof location !== "undefined" && location.hash === "#admin";
    const [theme, setTheme, themeSaved] = useLocalState("theme.v2", "dark");
    const dark = theme === "dark";
    (0, import_react5.useEffect)(() => {
      const r = document.documentElement;
      r.classList.toggle("tk-dark", dark);
      return () => r.classList.remove("tk-dark");
    }, [dark]);
    const sales = useShards("sales", SALES_SHARDS, SALES_LIM);
    const custs = useShards("cust", CUST_SHARDS, CUST_LIM);
    const [settings, setSettings, settingsSaved] = useLocalState("settings.v1", { wa: "", tpl: DEFAULT_TPL });
    const [arch, setArch, archSaved] = useLocalState("arch.v1", {});
    const [closes, setCloses, closesSaved] = useLocalState("closes.v1", {});
    const [exp, setExp, expSaved] = useLocalState("exp.v1", []);
    const [audit, setAudit, auditSaved] = useLocalState("audit.v1", []);
    const [black, setBlack, blackSaved] = useLocalState("black.v1", {});
    const log = (a, d) => setAudit([{ t: Date.now(), a, d }, ...audit].slice(0, 300));
    const [lastBk, setLastBk] = useLocalState("lastbackup.v1", 0);
    const ready = sales.ready && custs.ready && settingsSaved.ready && archSaved.ready && closesSaved.ready && expSaved.ready && auditSaved.ready && blackSaved.ready && themeSaved.ready;
    const usage = sales.bytes + custs.bytes + bytesOf(settings) + bytesOf(arch) + bytesOf(closes) + bytesOf(exp) + bytesOf(audit) + bytesOf(black);
    const full = usage > FILE_LIMIT;
    const pct = Math.min(100, Math.round(usage / FILE_LIMIT * 100));
    const pctLabel = usage > 0 && usage / FILE_LIMIT < 0.01 ? "أقل من 1%" : `${pct}%`;
    const hasBk = lastBk > 1e12;
    const [tab, setTab] = (0, import_react5.useState)("ticket");
    const lock = useLock();
    const [skipLock, setSkipLock] = (0, import_react5.useState)(false);
    const locked = false; // نسخة العرض: من غير PIN ومن غير شاشة الإعداد
    const [splash, setSplash] = (0, import_react5.useState)(true);
    (0, import_react5.useEffect)(() => {
      const t1 = setTimeout(() => setSplash(false), 7e3);
      return () => clearTimeout(t1);
    }, []);
    const autoLog = (d) => {
      if (!d.from || !d.to) return null;
      if (closes[d.date || todayIso2()]) return null;
      const k = [d.from, d.to, d.date, d.time, d.seat, d.code, normPhone2(d.phone) || ""].map((x) => norm2(x)).join("|");
      const price = toNum(d.price);
      const ex = sales.items.find((e) => e.k === k);
      if (ex) {
        if (price > 0 && price !== ex.a) sales.setAll(sales.items.map((e) => e.i === ex.i ? { ...e, a: price, p: e.p >= e.a ? price : e.p } : e));
        return { id: ex.i, status: "upd" };
      }
      const h = normPhone2(d.phone) || "";
      const sale = { i: uid(), d: d.date || todayIso2(), f: d.from, t: d.to, n: 1, a: price, p: price, c: "", h, k, s: d.seat || void 0, m: d.time || void 0 };
      if (!sales.setAll([...sales.items, sale])) return null;
      log("حجز", `${sale.f} ← ${sale.t} · ${sale.d}${sale.a ? ` · ${Math.round(sale.a)} ج` : ""}`);
      if (h) {
        const route = `${sale.f} ← ${sale.t}`;
        const ec = custs.items.find((c) => c.h === h);
        custs.setAll(ec ? custs.items.map((c) => c === ec ? { ...c, d: sale.d > c.d ? sale.d : c.d, n: c.n + 1, r: sale.d >= c.d ? route : c.r } : c) : [...custs.items, { c: h, h, d: sale.d, n: 1, r: route }]);
      }
      return { id: sale.i, status: "new" };
    };
    const routePrice = (f, t) => {
      const nf = norm2(f);
      const nt = norm2(t);
      const m = sales.items.filter((e) => !e.x && e.a > 0 && norm2(e.f) === nf && norm2(e.t) === nt);
      return m.length ? m[m.length - 1].a : 0;
    };
    const tabs = [
      { k: "ticket", l: "التذكرة" },
      { k: "log", l: "اليومية" },
      { k: "cust", l: "العملاء" }
    ];
    const sp = /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sj-sp-glow" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sj-sp-pts", children: SPLASH_PTS.map((p, k) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("s", { style: { left: p[0] + "%", animationDelay: (p[1] * 1.8).toFixed(2) + "s", width: p[2], height: p[2] } }, k)) }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-sp-logo", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("img", { className: "sj-sp-lt", src: dark ? logo_letters_default : logo_letters_light_default, alt: "" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("img", { className: "sj-sp-gz", src: logo_gazelle_default, alt: "" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", {}),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { className: "sj-sp-br", children: "فرع أخميم" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("em", { className: "sj-sp-tag", children: "سوبرجيت، احجز رحلتك بسهولة" })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: `sj-wrap${locked ? " is-locked" : ""}`, children: [
      locked ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-splash is-split", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sj-sp-stage", "aria-hidden": "true", children: sp }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sj-lside", children: lock.ready ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(LoginCard, { cfg: lock.cfg, setCfg: lock.setCfg, onDone: () => lock.setAuthed(true), onSkip: () => setSkipLock(true) }) : null })
      ] }) : splash ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sj-splash", "aria-hidden": "true", children: sp }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("img", { className: "tk-wm", src: dark ? logo_default : logo_light_default, alt: "", "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(FileCard, { lang: "ar", dir: "rtl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "tk-hero", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Toolbar, { dark, onTheme: () => {
            if (themeSaved.ready) setTheme(dark ? "light" : "dark");
          }, extra: false ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "sj-lockbtn", onClick: () => lock.setAuthed(false), "aria-label": "اقفل الصفحة", children: "🔒 اقفل" }) : null }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h1", { className: "tk-title", children: "فرع أخميم" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "tk-rule", "aria-hidden": "true", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", {}),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", {}),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", {})
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "tk-sub", children: "سوبرجيت، احجز رحلتك بسهولة" })
        ] }),
        isOwner ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sj-tabs", role: "tablist", "aria-label": "أقسام الصفحة", children: tabs.map((t) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", role: "tab", className: "sj-tab", "aria-selected": tab === t.k, onClick: () => setTab(t.k), children: t.l }, t.k)) }) : null,
        false && isOwner && ready && sales.items.length > 0 && (!hasBk || (Date.now() - lastBk) / 864e5 >= 7) ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-note", role: "status", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: hasBk ? `عدّى ${Math.floor((Date.now() - lastBk) / 864e5)} يوم من آخر نسخة احتياطية.` : "لسه ما عملتش نسخة احتياطية." }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "sj-btn sj-sm", onClick: () => setTab("data"), children: "خد نسخة دلوقتي" })
        ] }) : null,
        isOwner ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sj-pane", hidden: tab !== "ticket", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(TicketPane, { custs: custs.items, black, routePrice, onAuto: autoLog, onUndo: (id) => {
          sales.setAll(sales.items.filter((x) => x.i !== id));
        }, onOpenLog: () => setTab("log") }) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-pane", children: [
          !isOwner ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sj-card", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "sj-p", children: "الصفحة دي خاصة بفرع أخميم. افتحها من حساب صاحب الفرع." }) }) : null,
          isOwner && tab === "log" ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(LogPane, { sales, custs, arch, setArch, closes, setCloses, exp, setExp, log, ready, full }) : null,
          false ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(StatsPane, { sales: sales.items, exp, arch, today: todayIso2() }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(LogPane, { part: "rep", sales, custs, arch, setArch, closes, setCloses, exp, setExp, log, ready, full })
          ] }) : null,
          isOwner && tab === "cust" ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CustPane, { custs, tpl: settings.tpl, black, setBlack, log, ready }) : null,
          null,
          isOwner && tab === "data" ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(DataPane, { sales, custs, settings, setSettings, arch, setArch, closes, setCloses, exp, setExp, audit, setAudit, black, setBlack, onBackedUp: () => setLastBk(Date.now()), lastBk: hasBk ? lastBk : 0, ready, pct, pctLabel }) : null
        ] }, isOwner ? tab : "x"),
        isOwner ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-status", style: { marginTop: 18 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: `sj-dot${ready ? "" : " is-off"}`, "aria-hidden": "true" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: ready ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
            "المساحة المستخدمة ",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("bdi", { children: pctLabel }),
            ". ",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("bdi", { dir: "auto", children: settingsSaved.message || "البيانات بتتحفظ على الجهاز ده بس." })
          ] }) : "جاري تحميل البيانات…" })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Toast, {})
      ] })
    ] });
  }
  function sumOf(list) {
    return list.filter((e) => !e.x).reduce((s, e) => ({ n: s.n + e.n, a: s.a + e.a, p: s.p + Math.min(e.p, e.a) }), { n: 0, a: 0, p: 0 });
  }
  function LogPane({ part, sales, custs, arch, setArch, closes, setCloses, exp, setExp, log, ready, full }) {
    const [sub, setSub] = (0, import_react5.useState)("book");
    const [openId, setOpenId] = (0, import_react5.useState)("");
    const [showEx, setShowEx] = (0, import_react5.useState)(false);
    const [day, setDay] = (0, import_react5.useState)(todayIso2());
    const [editId, setEditId] = (0, import_react5.useState)("");
    const [editVal, setEditVal] = (0, import_react5.useState)("");
    const unsettle = (id) => {
      const e0 = sales.items.find((e) => e.i === id);
      sales.setAll(sales.items.map((e) => e.i === id ? { ...e, p: 0 } : e));
      if (e0) log("إلغاء سداد", `${e0.f} ← ${e0.t} · ${fmtDate2(e0.d)}`);
    };
    const setPriceOf = (id, v) => {
      const e0 = sales.items.find((e) => e.i === id);
      if (v > 0) {
        sales.setAll(sales.items.map((e) => e.i === id ? { ...e, a: v, p: e.p >= e.a ? v : e.p } : e));
        if (e0) log("تعديل سعر", `${e0.f} ← ${e0.t}: ${Math.round(e0.a)} إلى ${Math.round(v)} ج`);
        toast("اتحفظ السعر");
      }
      setEditId("");
    };
    const settle = (id) => {
      const e0 = sales.items.find((e) => e.i === id);
      sales.setAll(sales.items.map((e) => e.i === id ? { ...e, p: e.a } : e));
      if (e0) log("سداد", `${e0.f} ← ${e0.t} · ${Math.round(e0.a)} ج`);
      toast("تم السداد");
    };
    const remove = (e) => {
      sales.setAll(sales.items.filter((x) => x.i !== e.i));
      log("حذف نهائي", `${e.f} ← ${e.t} · ${fmtDate2(e.d)}`);
      toast("اتحذف");
    };
    const live = sales.items.filter((e) => !e.x);
    const [q, setQ] = (0, import_react5.useState)("");
    const [flt, setFlt] = (0, import_react5.useState)("all");
    const [cnt, setCnt] = (0, import_react5.useState)("");
    const qq = q.trim();
    const hit = (e) => norm2(`${e.c} ${e.f} ${e.t} ${e.s || ""}`).includes(norm2(qq)) || digits(qq).length >= 3 && digits(e.h).includes(digits(qq));
    const base = qq ? sales.items.filter(hit).sort((x, y) => x.d < y.d ? 1 : -1).slice(0, 100) : sales.items.filter((e) => e.d === day).slice().reverse();
    const shown = base.filter((e) => flt === "all" ? true : flt === "paid" ? !e.x && e.a > 0 && e.p >= e.a : flt === "unpaid" ? !e.x && e.p < e.a : !!e.x);
    const cancel = (e) => {
      sales.setAll(sales.items.map((x) => x.i === e.i ? { ...x, x: 1 } : x));
      log("إلغاء حجز", `${e.f} ← ${e.t} · ${fmtDate2(e.d)} · ${Math.round(e.a)} ج`);
      toast("اتلغى الحجز، تقدر ترجّعه");
    };
    const restore = (e) => {
      sales.setAll(sales.items.map((x) => {
        if (x.i !== e.i) return x;
        const { x: _x, ...rest } = x;
        return rest;
      }));
      log("استرجاع حجز", `${e.f} ← ${e.t} · ${fmtDate2(e.d)}`);
      toast("اترجّع الحجز");
    };
    const closeRec = closes[day];
    const dayExp = exp.filter((x) => x.d === day);
    const expSum = dayExp.reduce((s, x) => s + x.a, 0);
    const [exA, setExA] = (0, import_react5.useState)("");
    const [exN, setExN] = (0, import_react5.useState)("");
    const addExp = () => {
      const v = toNum(exA);
      if (v <= 0) return;
      setExp([...exp, { i: uid(), d: day, a: v, n: exN.trim() }]);
      log("مصروف", `${exN.trim() || "مصروف"}: ${Math.round(v)} ج · ${fmtDate2(day)}`);
      toast("اتضاف المصروف");
      setExA("");
      setExN("");
    };
    const dayList = live.filter((e) => e.d === day);
    const week = live.filter((e) => e.d >= addDays(day, -6) && e.d <= day);
    const ym = day.slice(0, 7);
    const monthList = live.filter((e) => e.d.slice(0, 7) === ym);
    const ms = sumOf(monthList);
    const am = arch[ym];
    const monthTotals = { n: ms.n + (am ? am[0] : 0), a: ms.a + (am ? am[1] : 0), p: ms.p + (am ? am[2] : 0) };
    const ds = sumOf(dayList);
    const cashExp = ds.p - expSum;
    const ws = sumOf(week);
    const byDay = Array.from(new Set(monthList.map((e) => e.d))).sort().reverse().map((d) => ({ d, ...sumOf(monthList.filter((e) => e.d === d)) }));
    const allMonths = {};
    live.forEach((e) => {
      const k = e.d.slice(0, 7);
      const o = allMonths[k] || { n: 0, a: 0, p: 0 };
      o.n += e.n;
      o.a += e.a;
      o.p += Math.min(e.p, e.a);
      allMonths[k] = o;
    });
    Object.entries(arch).forEach(([k, v]) => {
      const o = allMonths[k] || { n: 0, a: 0, p: 0 };
      o.n += v[0];
      o.a += v[1];
      o.p += v[2];
      allMonths[k] = o;
    });
    const monthRows = Object.keys(allMonths).sort().reverse();
    const reportText = (label, s) => `تقرير فرع أخميم
${label}
التذاكر: ${s.n}
الإجمالي: ${Math.round(s.a)} ج
المدفوع: ${Math.round(s.p)} ج
المتبقي: ${Math.round(s.a - s.p)} ج`;
    if (part === "rep") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sj-cols sj-wide", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { display: "grid", gap: 14 }, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("details", { className: "sj-card sj-fold", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("summary", { className: "sj-h", children: "تفاصيل الشهور السابقة" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("h2", { className: "sj-h", children: [
        "التقرير الشهري: ",
        monthName(ym)
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-sums", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Sum, { label: "تذاكر", value: monthTotals.n, kind: "plain" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Sum, { label: "الإجمالي", value: monthTotals.a }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Sum, { label: "المدفوع", value: monthTotals.p, kind: "paid" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Sum, { label: "المتبقي", value: monthTotals.a - monthTotals.p, kind: "rem" })
      ] }),
      am ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "sj-p", children: "الشهر ده فيه جزء مؤرشف (أرقامه محسوبة فوق من غير التفاصيل)." }) : null,
      byDay.length ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-tbl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-tr is-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "اليوم" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "تذاكر" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "الإجمالي" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "المتبقي" })
        ] }),
        byDay.map((r) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-tr", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: fmtDate2(r.d) }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: r.n }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: money2(r.a) }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: r.a - r.p > 0 ? "sj-rem" : "sj-ok", children: money2(r.a - r.p) })
        ] }, r.d))
      ] }) : null,
      monthRows.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h3", { className: "sj-h", style: { fontSize: 17 }, children: "كل الشهور" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-tbl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-tr is-head", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "الشهر" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "تذاكر" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "الإجمالي" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "المتبقي" })
          ] }),
          monthRows.map((k) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-tr", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: monthName(k) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: allMonths[k].n }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: money2(allMonths[k].a) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: allMonths[k].a - allMonths[k].p > 0 ? "sj-rem" : "sj-ok", children: money2(allMonths[k].a - allMonths[k].p) })
          ] }, k))
        ] })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CopyButton, { text: reportText(monthName(ym), monthTotals), label: "نسخ التقرير الشهري", variant: "secondary", compact: true })
    ] }) }) });
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-log", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-daybar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { className: "tk-input", type: "date", "aria-label": "اليوم", value: day, onChange: (e) => setDay(e.target.value || todayIso2()) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "sj-imeta", children: [
          fmtDate2(day),
          closeRec ? " · مقفول" : ""
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-stick", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { children: money2(ds.a) }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "الإجمالي" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { className: "sj-ok", children: money2(ds.p) }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "مدفوع" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { className: "sj-rem", children: money2(ds.a - ds.p) }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "متبقي" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { children: money2(ds.p - expSum) }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "صافي" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sj-seg", role: "tablist", children: [["book", "الحجوزات"], ["exp", "المصاريف"], ["close", "قفل اليوم"]].map(([k, l]) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", role: "tab", "aria-selected": sub === k, onClick: () => setSub(k), children: l }, k)) }),
      sub === "book" ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-booktab", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { className: "tk-input", value: q, onChange: (x) => setQ(x.target.value), placeholder: "ابحث بالاسم أو الرقم أو المحطة", "aria-label": "بحث في اليومية" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "tk-chips", role: "group", "aria-label": "فلتر", children: [["all", "الكل"], ["paid", "مدفوع"], ["unpaid", "غير مدفوع"], ["canceled", "ملغي"]].map(([k, l]) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "tk-chip", "aria-pressed": flt === k, onClick: () => setFlt(k), children: l }, k)) }),
          qq ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "sj-p", children: [
            "نتايج البحث في كل الأيام: ",
            shown.length,
            base.length >= 100 ? " (أول 100)" : ""
          ] }) : null,
          shown.length ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sj-list", children: shown.map((e, i) => {
            const lk = !!closes[e.d];
            return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: `sj-item${e.x ? " is-x" : e.p >= e.a && e.a > 0 ? " is-paid" : ""}`, style: { animationDelay: `${Math.min(i, 10) * 40}ms` }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-itop", onClick: () => setOpenId(openId === e.i ? "" : e.i), style: { cursor: "pointer" }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "sj-iname", children: e.c || "من غير اسم" }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "sj-iamt", children: money2(e.a) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-imeta", children: [
                qq ? `${fmtDate2(e.d)} · ` : "",
                e.f,
                " ← ",
                e.t,
                " · ",
                e.n,
                " كرسي",
                e.s ? ` · مقعد ${e.s}` : "",
                e.m ? ` · ${e.m}` : "",
                e.h ? " · " : "",
                e.h ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("bdi", { children: showPhone(e.h) }) : null
              ] }),
              openId === e.i || editId === e.i ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sj-iact", children: e.x ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "sj-badge is-x", children: "ملغي" }),
                lk ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "sj-imeta", children: "اليوم مقفول" }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "tk-delbtn", style: { marginInlineStart: 0, color: "var(--tk-greent)" }, onClick: () => restore(e), children: "استرجاع" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Confirm, { label: "حذف نهائي", ask: "تأكيد الحذف", onYes: () => remove(e) })
                ] })
              ] }) : lk ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "sj-badge", children: e.a > 0 && e.p >= e.a ? "مدفوع" : "مقفول" }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "sj-imeta", children: "اليوم مقفول" })
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
                editId === e.i ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { className: "tk-input", style: { maxWidth: 110 }, inputMode: "numeric", value: editVal, onChange: (x) => setEditVal(x.target.value), placeholder: "السعر" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "tk-delbtn", style: { marginInlineStart: 0 }, onClick: () => setPriceOf(e.i, toNum(editVal)), children: "حفظ" })
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "tk-delbtn", style: { marginInlineStart: 0 }, onClick: () => {
                  setEditId(e.i);
                  setEditVal(e.a ? String(e.a) : "");
                }, children: e.a > 0 ? "تعديل السعر" : "حط السعر" }),
                e.a <= 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "sj-imeta sj-rem", children: "من غير سعر" }) : e.p >= e.a ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "sj-badge", children: "مدفوع" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "tk-delbtn", style: { marginInlineStart: 0 }, onClick: () => unsettle(e.i), children: "لسه ما دفعش" })
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "sj-imeta sj-rem", children: [
                    "متبقي ",
                    money2(e.a - e.p)
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "tk-delbtn", style: { marginInlineStart: 0, color: "var(--tk-greent)" }, onClick: () => settle(e.i), children: "تم السداد" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Confirm, { label: "إلغاء الحجز", ask: "تأكيد الإلغاء", onYes: () => cancel(e) })
              ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-imeta sj-tap", children: [
                e.x ? "ملغي" : lk ? "مقفول" : e.a <= 0 ? "من غير سعر" : e.p >= e.a ? "مدفوع" : `متبقي ${money2(e.a - e.p)}`,
                " · اضغط للتفاصيل"
              ] })
            ] }, e.i);
          }) }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sj-empty", children: qq ? "مفيش نتيجة بالبحث ده." : flt !== "all" ? "مفيش حجوزات بالفلتر ده." : "مفيش حجوزات في اليوم ده. اعمل حجز من تبويب «التذكرة»." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { className: "sj-h", children: "تصدير" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-btns", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CopyButton, { text: reportText(`يوم ${fmtDate2(day)}`, ds), label: "نسخ ملخص اليوم", variant: "secondary", compact: true }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ReportActions, { sales: sales.items, exp, day, closed: closeRec, standalone: STANDALONE }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "sj-btn is-ghost sj-sm", onClick: () => {
              if (!printManifest(sales.items, day)) toast("الطباعة اتمنعت من المتصفح");
            }, children: "طباعة كشف الركاب" })
          ] })
        ] })
      ] }) : null,
      sub === "book" && !closeRec ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "sj-fab", onClick: () => {
        setSub("exp");
        setShowEx(true);
      }, children: "+ مصروف" }) : null,
      sub === "exp" ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        "            ",
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("h2", { className: "sj-h", children: [
            "مصاريف اليوم: ",
            money2(expSum)
          ] }),
          dayExp.length ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sj-list", children: dayExp.map((x) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-item", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-itop", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "sj-iname", children: x.n || "مصروف" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "sj-iamt", children: money2(x.a) })
            ] }),
            closeRec ? null : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sj-iact", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Confirm, { label: "حذف", ask: "تأكيد الحذف", onYes: () => {
              setExp(exp.filter((y) => y.i !== x.i));
              log("حذف مصروف", `${x.n || "مصروف"}: ${Math.round(x.a)} ج`);
            } }) })
          ] }, x.i)) }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sj-empty", children: "مفيش مصاريف النهاردة." }),
          closeRec ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "sj-p", children: "اليوم مقفول، المصاريف متقفلة." }) : !showEx ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "sj-btn", onClick: () => setShowEx(true), children: "+ إضافة مصروف" }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-form", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "tk-field", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "tk-label", children: "المبلغ" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { className: "tk-input", inputMode: "numeric", value: exA, onChange: (x) => setExA(x.target.value), placeholder: "مثال: 50" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "tk-field", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "tk-label", children: "البيان (اختياري)" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { className: "tk-input", value: exN, onChange: (x) => setExN(x.target.value), placeholder: "بنزين، شاي، ..." })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "sj-btn", disabled: !ready || toNum(exA) <= 0, onClick: addExp, children: "أضف المصروف" })
          ] })
        ] })
      ] }) : null,
      sub === "close" ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        "            ",
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: `sj-card${closeRec ? " is-locked" : ""}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { className: "sj-h", children: "قفل اليوم" }),
          closeRec ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "sj-p sj-ok", children: [
              "اليوم ده مقفول (",
              fmtDate2(day),
              "). المتوقع ",
              money2(closeRec.e),
              "، الفعلي ",
              money2(closeRec.c),
              "، ",
              closeRec.c - closeRec.e === 0 ? "مطابق" : closeRec.c > closeRec.e ? `زيادة ${money2(closeRec.c - closeRec.e)}` : `عجز ${money2(closeRec.e - closeRec.c)}`,
              ". (",
              closeRec.n,
              " تذكرة)"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Confirm, { label: "افتح اليوم", ask: "تأكيد فتح اليوم", onYes: () => {
              const n = { ...closes };
              delete n[day];
              setCloses(n);
              log("فتح يوم", fmtDate2(day));
              toast("اتفتح اليوم");
            } })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "sj-p", children: [
              "المتوقع في الدرج النهاردة (المدفوع ناقص المصاريف): ",
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: money2(cashExp) }),
              ds.a - cashExp > 0 ? `، ومتبقي ${money2(ds.a - cashExp)} لسه ما اتسددش` : "",
              ". اكتب الفلوس اللي عدّيتها فعلًا وبعدين اقفل اليوم: التعديل والحذف بيتقفلوا على اليوم ده."
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "tk-field", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "tk-label", children: "الفلوس الفعلية في الدرج" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { className: "tk-input", inputMode: "numeric", value: cnt, onChange: (x) => setCnt(x.target.value), placeholder: "مثال: 1850" })
            ] }),
            cnt.trim() ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: `sj-p ${toNum(cnt) === cashExp ? "sj-ok" : "sj-rem"}`, role: "status", children: toNum(cnt) === cashExp ? "مطابق للمتوقع." : toNum(cnt) > cashExp ? `زيادة ${money2(toNum(cnt) - cashExp)}` : `عجز ${money2(cashExp - toNum(cnt))}` }) : null,
            cnt.trim() ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Confirm, { label: "اقفل اليوم", ask: "تأكيد قفل اليوم", onYes: () => {
              setCloses({ ...closes, [day]: { e: cashExp, c: toNum(cnt), n: ds.n, at: Date.now() } });
              log("قفل يوم", `${fmtDate2(day)} · متوقع ${Math.round(cashExp)} فعلي ${Math.round(toNum(cnt))}`);
              toast("اتقفل اليوم");
              setCnt("");
            } }) : null
          ] })
        ] })
      ] }) : null
    ] });
  }
  function CustPane({ custs, tpl, black, setBlack, log, ready }) {
    const [q, setQ] = (0, import_react5.useState)("");
    const [name, setName] = (0, import_react5.useState)("");
    const [phone, setPhone] = (0, import_react5.useState)("");
    const [err, setErr] = (0, import_react5.useState)("");
    const [cf, setCf] = (0, import_react5.useState)("all");
    const [openC, setOpenC] = (0, import_react5.useState)("");
    const [showAdd, setShowAdd] = (0, import_react5.useState)(false);
    const list = custs.items.slice().sort((a, b) => a.d < b.d ? 1 : -1).filter((c) => cf === "all" ? true : cf === "rep" ? c.n >= 2 : !!c.h && black[c.h] !== void 0).filter((c) => !q.trim() || norm2(c.c).includes(norm2(q)) || digits(c.h).includes(digits(q.trim())));
    const add = () => {
      const num = normPhone2(phone);
      if (!name.trim()) {
        setErr("اكتب اسم العميل.");
        return;
      }
      if (!num) {
        setErr("رقم الموبايل مش صحيح. اكتبه كده: 01012345678");
        return;
      }
      if (custs.items.some((c) => c.h === num)) {
        setErr("العميل ده موجود بنفس الرقم.");
        return;
      }
      if (!custs.setAll([...custs.items, { c: name.trim(), h: num, d: "", n: 0, r: "" }])) {
        setErr("الذاكرة اتملت.");
        return;
      }
      setName("");
      setPhone("");
      setErr("");
      setShowAdd(false);
      toast("اتضاف العميل");
    };
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-cl", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("h2", { className: "sj-h", children: [
          "العملاء (",
          custs.items.length,
          ")"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { className: "tk-input", value: q, onChange: (e) => setQ(e.target.value), placeholder: "ابحث بالاسم أو الرقم", "aria-label": "بحث في العملاء" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "tk-chips", role: "group", "aria-label": "فلتر", children: [["all", "الكل"], ["rep", "متكررين"], ["bl", "القائمة السوداء"]].map(([k, l]) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "tk-chip", "aria-pressed": cf === k, onClick: () => setCf(k), children: l }, k)) }),
        list.length ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sj-list", children: list.map((c, i) => {
          const num = c.h ? normPhone2(c.h) : null;
          const text = tpl.replace(/\{الاسم\}/g, c.c).replace(/\{الرحلة\}/g, c.r || "رحلتك");
          return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-item", style: { animationDelay: `${Math.min(i, 10) * 40}ms` }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-itop", style: { cursor: "pointer" }, onClick: () => setOpenC(openC === `${c.h}-${c.c}` ? "" : `${c.h}-${c.c}`), children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "sj-iname", children: [
                c.c,
                c.h && black[c.h] !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "sj-badge is-x", children: "قائمة سوداء" }) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "sj-imeta", children: [
                c.n,
                " رحلة"
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-imeta", children: [
              c.h ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("bdi", { children: showPhone(c.h) }) : "من غير رقم",
              c.d ? ` · آخر رحلة ${fmtDate2(c.d)} (${c.r})` : " · لسه ما سافرش"
            ] }),
            openC === `${c.h}-${c.c}` ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-iact", children: [
              num ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("a", { className: "sj-btn is-green sj-sm", href: waLink(num, text), target: "_blank", rel: "noopener noreferrer", children: "ذكّره على واتساب" }) : null,
              c.h ? black[c.h] !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "sj-btn is-ghost sj-sm", onClick: () => {
                const n = { ...black };
                delete n[c.h];
                setBlack(n);
                log("شال من القائمة السوداء", c.c);
                toast("اتشال من القائمة السوداء");
              }, children: "شيله من السوداء" }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Confirm, { label: "قائمة سوداء", ask: "تأكيد", onYes: () => {
                setBlack({ ...black, [c.h]: "" });
                log("قائمة سوداء", c.c);
                toast("اتضاف للقائمة السوداء، هيظهرلك تحذير عند الحجز");
              } }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Confirm, { label: "حذف", ask: "تأكيد الحذف", onYes: () => custs.setAll(custs.items.filter((x) => x !== c)) })
            ] }) : null
          ] }, `${c.h}-${c.c}`);
        }) }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sj-empty", children: custs.items.length ? "مفيش نتيجة بالبحث ده." : "لسه مفيش عملاء. سجّل حجز باسم ورقم وهيظهروا هنا." })
      ] }),
      !showAdd ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "sj-fab", onClick: () => setShowAdd(true), children: "+ عميل" }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { className: "sj-h", children: "إضافة عميل" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-form", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "tk-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "tk-label", children: "الاسم" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { className: "tk-input", value: name, onChange: (e) => setName(e.target.value) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "tk-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "tk-label", children: "رقم الموبايل" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { className: "tk-input", inputMode: "tel", dir: "ltr", value: phone, onChange: (e) => setPhone(e.target.value), placeholder: "01012345678" })
          ] })
        ] }),
        err ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "sj-p sj-rem", role: "status", children: err }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "sj-btn", disabled: !ready, onClick: add, children: "أضف العميل" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "sj-btn is-ghost", onClick: () => {
          setShowAdd(false);
          setErr("");
        }, children: "إلغاء" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "sj-p", children: "نص رسالة التذكير ثابت في نسخة العرض." })
      ] })
    ] });
  }
  function DataPane(p) {
    const [imp, setImp] = (0, import_react5.useState)("");
    const [msg, setMsg] = (0, import_react5.useState)(null);
    const backup = JSON.stringify({ v: 2, at: (/* @__PURE__ */ new Date()).toISOString(), sales: p.sales.items, custs: p.custs.items, settings: p.settings, arch: p.arch, closes: p.closes, exp: p.exp, audit: p.audit, black: p.black });
    const cur = todayIso2().slice(0, 7);
    const old = p.sales.items.filter((e) => e.d.slice(0, 7) < cur);
    const doArchive = () => {
      const next = { ...p.arch };
      old.forEach((e) => {
        const k = e.d.slice(0, 7);
        const o = next[k] || [0, 0, 0];
        next[k] = [o[0] + e.n, o[1] + e.a, o[2] + Math.min(e.p, e.a)];
      });
      p.sales.setAll(p.sales.items.filter((e) => e.d.slice(0, 7) >= cur));
      p.setArch(next);
      setMsg({ ok: true, text: `اتأرشف ${old.length} حجز من الشهور السابقة. الأرقام الشهرية فضلت.` });
    };
    const doImport = () => {
      try {
        const j = JSON.parse(imp);
        if (j.v !== 1 && j.v !== 2 || !Array.isArray(j.sales) || !Array.isArray(j.custs)) throw new Error("shape");
        try {
          localStorage.setItem("akhmim.prerestore", backup);
        } catch {
        }
        if (!p.sales.setAll(j.sales) || !p.custs.setAll(j.custs)) {
          setMsg({ ok: false, text: "النسخة أكبر من مساحة الجهاز. ماتغيرش حاجة." });
          return;
        }
        if (j.settings) p.setSettings({ wa: String(j.settings.wa || ""), tpl: String(j.settings.tpl || DEFAULT_TPL) });
        p.setArch(j.arch || {});
        p.setCloses(j.closes || {});
        p.setExp(Array.isArray(j.exp) ? j.exp : []);
        p.setAudit(Array.isArray(j.audit) ? j.audit : []);
        p.setBlack(j.black && typeof j.black === "object" ? j.black : {});
        setImp("");
        setMsg({ ok: true, text: "اتسترجعت النسخة." });
      } catch {
        setMsg({ ok: false, text: "النص مش نسخة صحيحة. انسخ النسخة كاملة من الأول للآخر. ماتغيرش حاجة." });
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-cols", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { display: "grid", gap: 14 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { className: "sj-h", children: "المساحة" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: `sj-meter${p.pct > 85 ? " is-hot" : ""}`, role: "img", "aria-label": `المساحة المستخدمة ${p.pct} بالمية`, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", { style: { width: `${p.pct}%` } }) }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "sj-p", children: [
            "مستخدم ",
            p.pctLabel,
            " من مساحة الصفحة على جهازك (حوالي ",
            p.sales.items.length,
            " حجز و",
            p.custs.items.length,
            " عميل). لما تقرب تتملي: انسخ نسخة احتياطية وبعدين أرشف الشهور القديمة، وبتفضل أرقامها الشهرية."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: "sj-btn is-ghost", disabled: !p.ready || !old.length, onClick: doArchive, children: [
            "أرشف الشهور السابقة (",
            old.length,
            " حجز)"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { className: "sj-h", children: "سجل التعديلات" }),
          p.audit.length ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sj-audit", children: p.audit.slice(0, 40).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-au", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: x.a }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: x.d }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", { children: new Date(x.t).toLocaleString("ar-EG", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }) })
          ] }, `${x.t}-${i}`)) }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sj-empty", children: "لسه مفيش تعديلات. أي حجز أو إلغاء أو تعديل سعر أو قفل يوم هيتسجل هنا." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { className: "sj-h", children: "إعدادات" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "tk-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "tk-label", children: "رسالة تذكير العميل" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("textarea", { className: "sj-area", value: p.settings.tpl, onChange: (e) => p.setSettings({ ...p.settings, tpl: e.target.value }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "sj-p", children: [
            "اكتب ",
            "{الاسم}",
            " و",
            "{الرحلة}",
            " وهيتبدلوا باسم العميل وآخر رحلة له."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "sj-btn is-ghost", onClick: () => p.setSettings({ ...p.settings, tpl: DEFAULT_TPL }), children: "رجّع الرسالة الأصلية" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "sj-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { className: "sj-h", children: "نسخة احتياطية" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "sj-p", children: "كل بياناتك على الجهاز ده بس، ومش بتتنقل لجهاز تاني لوحدها. انسخ النسخة واحفظها في ملاحظات أو ابعتها لنفسك على واتساب، وسترجعها على أي جهاز." }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "sj-p", children: [
          p.lastBk ? `آخر نسخة احتياطية: ${fmtDate2(isoOf(new Date(p.lastBk)))}${Math.floor((Date.now() - p.lastBk) / 864e5) > 0 ? ` (من ${Math.floor((Date.now() - p.lastBk) / 864e5)} يوم)` : " (النهاردة)"}.` : "لسه ما عملتش نسخة احتياطية.",
          " التذكير بيظهر لو عدّى أسبوع."
        ] }),
        STANDALONE ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "sj-btn", disabled: !p.ready, onClick: () => {
          downloadText(`akhmim-backup-${todayIso2()}.json`, backup);
          p.onBackedUp();
          setMsg({ ok: true, text: "نزل ملف النسخة الاحتياطية في فولدر التنزيلات. احفظه في مكان تاني كمان." });
        }, children: "نزّل ملف النسخة الاحتياطية" }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "sj-btn is-ghost", disabled: !p.ready, onClick: () => {
          void copyText(backup).then((ok) => {
            if (ok) p.onBackedUp();
            setMsg({ ok, text: ok ? "اتنسخت النسخة. الصقها في ملاحظات أو ابعتها لنفسك على واتساب." : "النسخ اتمنع من المتصفح." });
          });
        }, children: "نسخ النسخة كنص" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "tk-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "tk-label", children: "استرجاع من ملف" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { className: "tk-input", type: "file", accept: ".json,application/json,text/plain", onChange: (ev) => {
            const f = ev.target.files && ev.target.files[0];
            if (!f) return;
            const fr = new FileReader();
            fr.onload = () => {
              setImp(String(fr.result || ""));
              setMsg({ ok: true, text: "الملف اتقرا. دوس «استرجع النسخة» تحت لو متأكد." });
            };
            fr.readAsText(f);
          } })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "tk-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "tk-label", children: "استرجاع نسخة" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("textarea", { className: "sj-area", dir: "ltr", value: imp, onChange: (e) => setImp(e.target.value), placeholder: "الصق النسخة هنا" })
        ] }),
        msg ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: `sj-p ${msg.ok ? "sj-ok" : "sj-rem"}`, role: "status", children: msg.text }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "sj-p sj-rem", children: "الاسترجاع بيستبدل كل اللي على الجهاز ده." }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Confirm, { label: "استرجع النسخة", ask: "تأكيد الاسترجاع", onYes: doImport })
      ] })
    ] });
  }

  // src/entry.tsx
  var import_jsx_runtime6 = __toESM(require_jsx_runtime());
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime6.jsx)(App, {}));
})();
