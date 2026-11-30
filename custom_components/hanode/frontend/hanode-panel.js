var uE = Object.defineProperty;
var hy = (e) => {
  throw TypeError(e);
};
var dE = (e, t, r) => t in e ? uE(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var fc = (e, t, r) => dE(e, typeof t != "symbol" ? t + "" : t, r), my = (e, t, r) => t.has(e) || hy("Cannot " + r);
var It = (e, t, r) => (my(e, t, "read from private field"), r ? r.call(e) : t.get(e)), gy = (e, t, r) => t.has(e) ? hy("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), Uf = (e, t, r, i) => (my(e, t, "write to private field"), i ? i.call(e, r) : t.set(e, r), r);
function fE(e, t) {
  for (var r = 0; r < t.length; r++) {
    const i = t[r];
    if (typeof i != "string" && !Array.isArray(i)) {
      for (const s in i)
        if (s !== "default" && !(s in e)) {
          const a = Object.getOwnPropertyDescriptor(i, s);
          a && Object.defineProperty(e, s, a.get ? a : {
            enumerable: !0,
            get: () => i[s]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }));
}
function Ix(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Yf = { exports: {} }, ua = {}, Gf = { exports: {} }, Le = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var yy;
function pE() {
  if (yy) return Le;
  yy = 1;
  var e = Symbol.for("react.element"), t = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), a = Symbol.for("react.provider"), c = Symbol.for("react.context"), u = Symbol.for("react.forward_ref"), f = Symbol.for("react.suspense"), p = Symbol.for("react.memo"), m = Symbol.for("react.lazy"), h = Symbol.iterator;
  function g(T) {
    return T === null || typeof T != "object" ? null : (T = h && T[h] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var x = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, b = Object.assign, _ = {};
  function S(T, R, X) {
    this.props = T, this.context = R, this.refs = _, this.updater = X || x;
  }
  S.prototype.isReactComponent = {}, S.prototype.setState = function(T, R) {
    if (typeof T != "object" && typeof T != "function" && T != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, T, R, "setState");
  }, S.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function C() {
  }
  C.prototype = S.prototype;
  function N(T, R, X) {
    this.props = T, this.context = R, this.refs = _, this.updater = X || x;
  }
  var E = N.prototype = new C();
  E.constructor = N, b(E, S.prototype), E.isPureReactComponent = !0;
  var M = Array.isArray, A = Object.prototype.hasOwnProperty, j = { current: null }, O = { key: !0, ref: !0, __self: !0, __source: !0 };
  function L(T, R, X) {
    var te, J = {}, G = null, ie = null;
    if (R != null) for (te in R.ref !== void 0 && (ie = R.ref), R.key !== void 0 && (G = "" + R.key), R) A.call(R, te) && !O.hasOwnProperty(te) && (J[te] = R[te]);
    var Q = arguments.length - 2;
    if (Q === 1) J.children = X;
    else if (1 < Q) {
      for (var re = Array(Q), ae = 0; ae < Q; ae++) re[ae] = arguments[ae + 2];
      J.children = re;
    }
    if (T && T.defaultProps) for (te in Q = T.defaultProps, Q) J[te] === void 0 && (J[te] = Q[te]);
    return { $$typeof: e, type: T, key: G, ref: ie, props: J, _owner: j.current };
  }
  function V(T, R) {
    return { $$typeof: e, type: T.type, key: R, ref: T.ref, props: T.props, _owner: T._owner };
  }
  function q(T) {
    return typeof T == "object" && T !== null && T.$$typeof === e;
  }
  function U(T) {
    var R = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(X) {
      return R[X];
    });
  }
  var ee = /\/+/g;
  function K(T, R) {
    return typeof T == "object" && T !== null && T.key != null ? U("" + T.key) : R.toString(36);
  }
  function I(T, R, X, te, J) {
    var G = typeof T;
    (G === "undefined" || G === "boolean") && (T = null);
    var ie = !1;
    if (T === null) ie = !0;
    else switch (G) {
      case "string":
      case "number":
        ie = !0;
        break;
      case "object":
        switch (T.$$typeof) {
          case e:
          case t:
            ie = !0;
        }
    }
    if (ie) return ie = T, J = J(ie), T = te === "" ? "." + K(ie, 0) : te, M(J) ? (X = "", T != null && (X = T.replace(ee, "$&/") + "/"), I(J, R, X, "", function(ae) {
      return ae;
    })) : J != null && (q(J) && (J = V(J, X + (!J.key || ie && ie.key === J.key ? "" : ("" + J.key).replace(ee, "$&/") + "/") + T)), R.push(J)), 1;
    if (ie = 0, te = te === "" ? "." : te + ":", M(T)) for (var Q = 0; Q < T.length; Q++) {
      G = T[Q];
      var re = te + K(G, Q);
      ie += I(G, R, X, re, J);
    }
    else if (re = g(T), typeof re == "function") for (T = re.call(T), Q = 0; !(G = T.next()).done; ) G = G.value, re = te + K(G, Q++), ie += I(G, R, X, re, J);
    else if (G === "object") throw R = String(T), Error("Objects are not valid as a React child (found: " + (R === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : R) + "). If you meant to render a collection of children, use an array instead.");
    return ie;
  }
  function H(T, R, X) {
    if (T == null) return T;
    var te = [], J = 0;
    return I(T, te, "", "", function(G) {
      return R.call(X, G, J++);
    }), te;
  }
  function F(T) {
    if (T._status === -1) {
      var R = T._result;
      R = R(), R.then(function(X) {
        (T._status === 0 || T._status === -1) && (T._status = 1, T._result = X);
      }, function(X) {
        (T._status === 0 || T._status === -1) && (T._status = 2, T._result = X);
      }), T._status === -1 && (T._status = 0, T._result = R);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var B = { current: null }, D = { transition: null }, $ = { ReactCurrentDispatcher: B, ReactCurrentBatchConfig: D, ReactCurrentOwner: j };
  function z() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Le.Children = { map: H, forEach: function(T, R, X) {
    H(T, function() {
      R.apply(this, arguments);
    }, X);
  }, count: function(T) {
    var R = 0;
    return H(T, function() {
      R++;
    }), R;
  }, toArray: function(T) {
    return H(T, function(R) {
      return R;
    }) || [];
  }, only: function(T) {
    if (!q(T)) throw Error("React.Children.only expected to receive a single React element child.");
    return T;
  } }, Le.Component = S, Le.Fragment = r, Le.Profiler = s, Le.PureComponent = N, Le.StrictMode = i, Le.Suspense = f, Le.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = $, Le.act = z, Le.cloneElement = function(T, R, X) {
    if (T == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + T + ".");
    var te = b({}, T.props), J = T.key, G = T.ref, ie = T._owner;
    if (R != null) {
      if (R.ref !== void 0 && (G = R.ref, ie = j.current), R.key !== void 0 && (J = "" + R.key), T.type && T.type.defaultProps) var Q = T.type.defaultProps;
      for (re in R) A.call(R, re) && !O.hasOwnProperty(re) && (te[re] = R[re] === void 0 && Q !== void 0 ? Q[re] : R[re]);
    }
    var re = arguments.length - 2;
    if (re === 1) te.children = X;
    else if (1 < re) {
      Q = Array(re);
      for (var ae = 0; ae < re; ae++) Q[ae] = arguments[ae + 2];
      te.children = Q;
    }
    return { $$typeof: e, type: T.type, key: J, ref: G, props: te, _owner: ie };
  }, Le.createContext = function(T) {
    return T = { $$typeof: c, _currentValue: T, _currentValue2: T, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, T.Provider = { $$typeof: a, _context: T }, T.Consumer = T;
  }, Le.createElement = L, Le.createFactory = function(T) {
    var R = L.bind(null, T);
    return R.type = T, R;
  }, Le.createRef = function() {
    return { current: null };
  }, Le.forwardRef = function(T) {
    return { $$typeof: u, render: T };
  }, Le.isValidElement = q, Le.lazy = function(T) {
    return { $$typeof: m, _payload: { _status: -1, _result: T }, _init: F };
  }, Le.memo = function(T, R) {
    return { $$typeof: p, type: T, compare: R === void 0 ? null : R };
  }, Le.startTransition = function(T) {
    var R = D.transition;
    D.transition = {};
    try {
      T();
    } finally {
      D.transition = R;
    }
  }, Le.unstable_act = z, Le.useCallback = function(T, R) {
    return B.current.useCallback(T, R);
  }, Le.useContext = function(T) {
    return B.current.useContext(T);
  }, Le.useDebugValue = function() {
  }, Le.useDeferredValue = function(T) {
    return B.current.useDeferredValue(T);
  }, Le.useEffect = function(T, R) {
    return B.current.useEffect(T, R);
  }, Le.useId = function() {
    return B.current.useId();
  }, Le.useImperativeHandle = function(T, R, X) {
    return B.current.useImperativeHandle(T, R, X);
  }, Le.useInsertionEffect = function(T, R) {
    return B.current.useInsertionEffect(T, R);
  }, Le.useLayoutEffect = function(T, R) {
    return B.current.useLayoutEffect(T, R);
  }, Le.useMemo = function(T, R) {
    return B.current.useMemo(T, R);
  }, Le.useReducer = function(T, R, X) {
    return B.current.useReducer(T, R, X);
  }, Le.useRef = function(T) {
    return B.current.useRef(T);
  }, Le.useState = function(T) {
    return B.current.useState(T);
  }, Le.useSyncExternalStore = function(T, R, X) {
    return B.current.useSyncExternalStore(T, R, X);
  }, Le.useTransition = function() {
    return B.current.useTransition();
  }, Le.version = "18.3.1", Le;
}
var vy;
function La() {
  return vy || (vy = 1, Gf.exports = pE()), Gf.exports;
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xy;
function hE() {
  if (xy) return ua;
  xy = 1;
  var e = La(), t = Symbol.for("react.element"), r = Symbol.for("react.fragment"), i = Object.prototype.hasOwnProperty, s = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, a = { key: !0, ref: !0, __self: !0, __source: !0 };
  function c(u, f, p) {
    var m, h = {}, g = null, x = null;
    p !== void 0 && (g = "" + p), f.key !== void 0 && (g = "" + f.key), f.ref !== void 0 && (x = f.ref);
    for (m in f) i.call(f, m) && !a.hasOwnProperty(m) && (h[m] = f[m]);
    if (u && u.defaultProps) for (m in f = u.defaultProps, f) h[m] === void 0 && (h[m] = f[m]);
    return { $$typeof: t, type: u, key: g, ref: x, props: h, _owner: s.current };
  }
  return ua.Fragment = r, ua.jsx = c, ua.jsxs = c, ua;
}
var wy;
function mE() {
  return wy || (wy = 1, Yf.exports = hE()), Yf.exports;
}
var y = mE();
const gE = ".react-flow{direction:ltr;--xy-edge-stroke-default: #b1b1b7;--xy-edge-stroke-width-default: 1;--xy-edge-stroke-selected-default: #555;--xy-connectionline-stroke-default: #b1b1b7;--xy-connectionline-stroke-width-default: 1;--xy-attribution-background-color-default: rgba(255, 255, 255, .5);--xy-minimap-background-color-default: #fff;--xy-minimap-mask-background-color-default: rgba(240, 240, 240, .6);--xy-minimap-mask-stroke-color-default: transparent;--xy-minimap-mask-stroke-width-default: 1;--xy-minimap-node-background-color-default: #e2e2e2;--xy-minimap-node-stroke-color-default: transparent;--xy-minimap-node-stroke-width-default: 2;--xy-background-color-default: transparent;--xy-background-pattern-dots-color-default: #91919a;--xy-background-pattern-lines-color-default: #eee;--xy-background-pattern-cross-color-default: #e2e2e2;background-color:var(--xy-background-color, var(--xy-background-color-default));--xy-node-color-default: inherit;--xy-node-border-default: 1px solid #1a192b;--xy-node-background-color-default: #fff;--xy-node-group-background-color-default: rgba(240, 240, 240, .25);--xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(0, 0, 0, .08);--xy-node-boxshadow-selected-default: 0 0 0 .5px #1a192b;--xy-node-border-radius-default: 3px;--xy-handle-background-color-default: #1a192b;--xy-handle-border-color-default: #fff;--xy-selection-background-color-default: rgba(0, 89, 220, .08);--xy-selection-border-default: 1px dotted rgba(0, 89, 220, .8);--xy-controls-button-background-color-default: #fefefe;--xy-controls-button-background-color-hover-default: #f4f4f4;--xy-controls-button-color-default: inherit;--xy-controls-button-color-hover-default: inherit;--xy-controls-button-border-color-default: #eee;--xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, .08);--xy-edge-label-background-color-default: #ffffff;--xy-edge-label-color-default: inherit;--xy-resize-background-color-default: #3367d9}.react-flow.dark{--xy-edge-stroke-default: #3e3e3e;--xy-edge-stroke-width-default: 1;--xy-edge-stroke-selected-default: #727272;--xy-connectionline-stroke-default: #b1b1b7;--xy-connectionline-stroke-width-default: 1;--xy-attribution-background-color-default: rgba(150, 150, 150, .25);--xy-minimap-background-color-default: #141414;--xy-minimap-mask-background-color-default: rgba(60, 60, 60, .6);--xy-minimap-mask-stroke-color-default: transparent;--xy-minimap-mask-stroke-width-default: 1;--xy-minimap-node-background-color-default: #2b2b2b;--xy-minimap-node-stroke-color-default: transparent;--xy-minimap-node-stroke-width-default: 2;--xy-background-color-default: #141414;--xy-background-pattern-dots-color-default: #555;--xy-background-pattern-lines-color-default: #333;--xy-background-pattern-cross-color-default: #333;--xy-node-color-default: #f8f8f8;--xy-node-border-default: 1px solid #3c3c3c;--xy-node-background-color-default: #1e1e1e;--xy-node-group-background-color-default: rgba(240, 240, 240, .25);--xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(255, 255, 255, .08);--xy-node-boxshadow-selected-default: 0 0 0 .5px #999;--xy-handle-background-color-default: #bebebe;--xy-handle-border-color-default: #1e1e1e;--xy-selection-background-color-default: rgba(200, 200, 220, .08);--xy-selection-border-default: 1px dotted rgba(200, 200, 220, .8);--xy-controls-button-background-color-default: #2b2b2b;--xy-controls-button-background-color-hover-default: #3e3e3e;--xy-controls-button-color-default: #f8f8f8;--xy-controls-button-color-hover-default: #fff;--xy-controls-button-border-color-default: #5b5b5b;--xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, .08);--xy-edge-label-background-color-default: #141414;--xy-edge-label-color-default: #f8f8f8}.react-flow__background{background-color:var(--xy-background-color-props, var(--xy-background-color, var(--xy-background-color-default)));pointer-events:none;z-index:-1}.react-flow__container{position:absolute;width:100%;height:100%;top:0;left:0}.react-flow__pane{z-index:1;touch-action:none}.react-flow__pane.draggable{cursor:grab}.react-flow__pane.dragging{cursor:grabbing}.react-flow__pane.selection{cursor:pointer}.react-flow__viewport{transform-origin:0 0;z-index:2;pointer-events:none}.react-flow__renderer{z-index:4}.react-flow__selection{z-index:6}.react-flow__nodesselection-rect:focus,.react-flow__nodesselection-rect:focus-visible{outline:none}.react-flow__edge-path{stroke:var(--xy-edge-stroke, var(--xy-edge-stroke-default));stroke-width:var(--xy-edge-stroke-width, var(--xy-edge-stroke-width-default));fill:none}.react-flow__connection-path{stroke:var(--xy-connectionline-stroke, var(--xy-connectionline-stroke-default));stroke-width:var(--xy-connectionline-stroke-width, var(--xy-connectionline-stroke-width-default));fill:none}.react-flow .react-flow__edges{position:absolute}.react-flow .react-flow__edges svg{overflow:visible;position:absolute;pointer-events:none}.react-flow__edge{pointer-events:visibleStroke}.react-flow__edge.selectable{cursor:pointer}.react-flow__edge.animated path{stroke-dasharray:5;animation:dashdraw .5s linear infinite}.react-flow__edge.animated path.react-flow__edge-interaction{stroke-dasharray:none;animation:none}.react-flow__edge.inactive{pointer-events:none}.react-flow__edge.selected,.react-flow__edge:focus,.react-flow__edge:focus-visible{outline:none}.react-flow__edge.selected .react-flow__edge-path,.react-flow__edge.selectable:focus .react-flow__edge-path,.react-flow__edge.selectable:focus-visible .react-flow__edge-path{stroke:var(--xy-edge-stroke-selected, var(--xy-edge-stroke-selected-default))}.react-flow__edge-textwrapper{pointer-events:all}.react-flow__edge .react-flow__edge-text{pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__arrowhead polyline{stroke:var(--xy-edge-stroke, var(--xy-edge-stroke-default))}.react-flow__arrowhead polyline.arrowclosed{fill:var(--xy-edge-stroke, var(--xy-edge-stroke-default))}.react-flow__connection{pointer-events:none}.react-flow__connection .animated{stroke-dasharray:5;animation:dashdraw .5s linear infinite}svg.react-flow__connectionline{z-index:1001;overflow:visible;position:absolute}.react-flow__nodes{pointer-events:none;transform-origin:0 0}.react-flow__node{position:absolute;-webkit-user-select:none;-moz-user-select:none;user-select:none;pointer-events:all;transform-origin:0 0;box-sizing:border-box;cursor:default}.react-flow__node.selectable{cursor:pointer}.react-flow__node.draggable{cursor:grab;pointer-events:all}.react-flow__node.draggable.dragging{cursor:grabbing}.react-flow__nodesselection{z-index:3;transform-origin:left top;pointer-events:none}.react-flow__nodesselection-rect{position:absolute;pointer-events:all;cursor:grab}.react-flow__handle{position:absolute;pointer-events:none;min-width:5px;min-height:5px;width:6px;height:6px;background-color:var(--xy-handle-background-color, var(--xy-handle-background-color-default));border:1px solid var(--xy-handle-border-color, var(--xy-handle-border-color-default));border-radius:100%}.react-flow__handle.connectingfrom{pointer-events:all}.react-flow__handle.connectionindicator{pointer-events:all;cursor:crosshair}.react-flow__handle-bottom{top:auto;left:50%;bottom:0;transform:translate(-50%,50%)}.react-flow__handle-top{top:0;left:50%;transform:translate(-50%,-50%)}.react-flow__handle-left{top:50%;left:0;transform:translate(-50%,-50%)}.react-flow__handle-right{top:50%;right:0;transform:translate(50%,-50%)}.react-flow__edgeupdater{cursor:move;pointer-events:all}.react-flow__pane.selection .react-flow__panel{pointer-events:none}.react-flow__panel{position:absolute;z-index:5;margin:15px}.react-flow__panel.top{top:0}.react-flow__panel.bottom{bottom:0}.react-flow__panel.top.center,.react-flow__panel.bottom.center{left:50%;transform:translate(-15px) translate(-50%)}.react-flow__panel.left{left:0}.react-flow__panel.right{right:0}.react-flow__panel.left.center,.react-flow__panel.right.center{top:50%;transform:translateY(-15px) translateY(-50%)}.react-flow__attribution{font-size:10px;background:var(--xy-attribution-background-color, var(--xy-attribution-background-color-default));padding:2px 3px;margin:0}.react-flow__attribution a{text-decoration:none;color:#999}@keyframes dashdraw{0%{stroke-dashoffset:10}}.react-flow__edgelabel-renderer{position:absolute;width:100%;height:100%;pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;left:0;top:0}.react-flow__viewport-portal{position:absolute;width:100%;height:100%;left:0;top:0;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__minimap{background:var( --xy-minimap-background-color-props, var(--xy-minimap-background-color, var(--xy-minimap-background-color-default)) )}.react-flow__minimap-svg{display:block}.react-flow__minimap-mask{fill:var( --xy-minimap-mask-background-color-props, var(--xy-minimap-mask-background-color, var(--xy-minimap-mask-background-color-default)) );stroke:var( --xy-minimap-mask-stroke-color-props, var(--xy-minimap-mask-stroke-color, var(--xy-minimap-mask-stroke-color-default)) );stroke-width:var( --xy-minimap-mask-stroke-width-props, var(--xy-minimap-mask-stroke-width, var(--xy-minimap-mask-stroke-width-default)) )}.react-flow__minimap-node{fill:var( --xy-minimap-node-background-color-props, var(--xy-minimap-node-background-color, var(--xy-minimap-node-background-color-default)) );stroke:var( --xy-minimap-node-stroke-color-props, var(--xy-minimap-node-stroke-color, var(--xy-minimap-node-stroke-color-default)) );stroke-width:var( --xy-minimap-node-stroke-width-props, var(--xy-minimap-node-stroke-width, var(--xy-minimap-node-stroke-width-default)) )}.react-flow__background-pattern.dots{fill:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-dots-color-default)) )}.react-flow__background-pattern.lines{stroke:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-lines-color-default)) )}.react-flow__background-pattern.cross{stroke:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-cross-color-default)) )}.react-flow__controls{display:flex;flex-direction:column;box-shadow:var(--xy-controls-box-shadow, var(--xy-controls-box-shadow-default))}.react-flow__controls.horizontal{flex-direction:row}.react-flow__controls-button{display:flex;justify-content:center;align-items:center;height:26px;width:26px;padding:4px;border:none;background:var(--xy-controls-button-background-color, var(--xy-controls-button-background-color-default));border-bottom:1px solid var( --xy-controls-button-border-color-props, var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default)) );color:var( --xy-controls-button-color-props, var(--xy-controls-button-color, var(--xy-controls-button-color-default)) );cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__controls-button svg{width:100%;max-width:12px;max-height:12px;fill:currentColor}.react-flow__edge.updating .react-flow__edge-path{stroke:#777}.react-flow__edge-text{font-size:10px}.react-flow__node.selectable:focus,.react-flow__node.selectable:focus-visible{outline:none}.react-flow__node-input,.react-flow__node-default,.react-flow__node-output,.react-flow__node-group{padding:10px;border-radius:var(--xy-node-border-radius, var(--xy-node-border-radius-default));width:150px;font-size:12px;color:var(--xy-node-color, var(--xy-node-color-default));text-align:center;border:var(--xy-node-border, var(--xy-node-border-default));background-color:var(--xy-node-background-color, var(--xy-node-background-color-default))}.react-flow__node-input.selectable:hover,.react-flow__node-default.selectable:hover,.react-flow__node-output.selectable:hover,.react-flow__node-group.selectable:hover{box-shadow:var(--xy-node-boxshadow-hover, var(--xy-node-boxshadow-hover-default))}.react-flow__node-input.selectable.selected,.react-flow__node-input.selectable:focus,.react-flow__node-input.selectable:focus-visible,.react-flow__node-default.selectable.selected,.react-flow__node-default.selectable:focus,.react-flow__node-default.selectable:focus-visible,.react-flow__node-output.selectable.selected,.react-flow__node-output.selectable:focus,.react-flow__node-output.selectable:focus-visible,.react-flow__node-group.selectable.selected,.react-flow__node-group.selectable:focus,.react-flow__node-group.selectable:focus-visible{box-shadow:var(--xy-node-boxshadow-selected, var(--xy-node-boxshadow-selected-default))}.react-flow__node-group{background-color:var(--xy-node-group-background-color, var(--xy-node-group-background-color-default))}.react-flow__nodesselection-rect,.react-flow__selection{background:var(--xy-selection-background-color, var(--xy-selection-background-color-default));border:var(--xy-selection-border, var(--xy-selection-border-default))}.react-flow__nodesselection-rect:focus,.react-flow__nodesselection-rect:focus-visible,.react-flow__selection:focus,.react-flow__selection:focus-visible{outline:none}.react-flow__controls-button:hover{background:var( --xy-controls-button-background-color-hover-props, var(--xy-controls-button-background-color-hover, var(--xy-controls-button-background-color-hover-default)) );color:var( --xy-controls-button-color-hover-props, var(--xy-controls-button-color-hover, var(--xy-controls-button-color-hover-default)) )}.react-flow__controls-button:disabled{pointer-events:none}.react-flow__controls-button:disabled svg{fill-opacity:.4}.react-flow__controls-button:last-child{border-bottom:none}.react-flow__controls.horizontal .react-flow__controls-button{border-bottom:none;border-right:1px solid var( --xy-controls-button-border-color-props, var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default)) )}.react-flow__controls.horizontal .react-flow__controls-button:last-child{border-right:none}.react-flow__resize-control{position:absolute}.react-flow__resize-control.left,.react-flow__resize-control.right{cursor:ew-resize}.react-flow__resize-control.top,.react-flow__resize-control.bottom{cursor:ns-resize}.react-flow__resize-control.top.left,.react-flow__resize-control.bottom.right{cursor:nwse-resize}.react-flow__resize-control.bottom.left,.react-flow__resize-control.top.right{cursor:nesw-resize}.react-flow__resize-control.handle{width:5px;height:5px;border:1px solid #fff;border-radius:1px;background-color:var(--xy-resize-background-color, var(--xy-resize-background-color-default));translate:-50% -50%}.react-flow__resize-control.handle.left{left:0;top:50%}.react-flow__resize-control.handle.right{left:100%;top:50%}.react-flow__resize-control.handle.top{left:50%;top:0}.react-flow__resize-control.handle.bottom{left:50%;top:100%}.react-flow__resize-control.handle.top.left,.react-flow__resize-control.handle.bottom.left{left:0}.react-flow__resize-control.handle.top.right,.react-flow__resize-control.handle.bottom.right{left:100%}.react-flow__resize-control.line{border-color:var(--xy-resize-background-color, var(--xy-resize-background-color-default));border-width:0;border-style:solid}.react-flow__resize-control.line.left,.react-flow__resize-control.line.right{width:1px;transform:translate(-50%);top:0;height:100%}.react-flow__resize-control.line.left{left:0;border-left-width:1px}.react-flow__resize-control.line.right{left:100%;border-right-width:1px}.react-flow__resize-control.line.top,.react-flow__resize-control.line.bottom{height:1px;transform:translateY(-50%);left:0;width:100%}.react-flow__resize-control.line.top{top:0;border-top-width:1px}.react-flow__resize-control.line.bottom{border-bottom-width:1px;top:100%}.react-flow__edge-textbg{fill:var(--xy-edge-label-background-color, var(--xy-edge-label-background-color-default))}.react-flow__edge-text{fill:var(--xy-edge-label-color, var(--xy-edge-label-color-default))}";
var pc = {}, Xf = { exports: {} }, Zt = {}, Kf = { exports: {} }, qf = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var by;
function yE() {
  return by || (by = 1, (function(e) {
    function t(D, $) {
      var z = D.length;
      D.push($);
      e: for (; 0 < z; ) {
        var T = z - 1 >>> 1, R = D[T];
        if (0 < s(R, $)) D[T] = $, D[z] = R, z = T;
        else break e;
      }
    }
    function r(D) {
      return D.length === 0 ? null : D[0];
    }
    function i(D) {
      if (D.length === 0) return null;
      var $ = D[0], z = D.pop();
      if (z !== $) {
        D[0] = z;
        e: for (var T = 0, R = D.length, X = R >>> 1; T < X; ) {
          var te = 2 * (T + 1) - 1, J = D[te], G = te + 1, ie = D[G];
          if (0 > s(J, z)) G < R && 0 > s(ie, J) ? (D[T] = ie, D[G] = z, T = G) : (D[T] = J, D[te] = z, T = te);
          else if (G < R && 0 > s(ie, z)) D[T] = ie, D[G] = z, T = G;
          else break e;
        }
      }
      return $;
    }
    function s(D, $) {
      var z = D.sortIndex - $.sortIndex;
      return z !== 0 ? z : D.id - $.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var a = performance;
      e.unstable_now = function() {
        return a.now();
      };
    } else {
      var c = Date, u = c.now();
      e.unstable_now = function() {
        return c.now() - u;
      };
    }
    var f = [], p = [], m = 1, h = null, g = 3, x = !1, b = !1, _ = !1, S = typeof setTimeout == "function" ? setTimeout : null, C = typeof clearTimeout == "function" ? clearTimeout : null, N = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function E(D) {
      for (var $ = r(p); $ !== null; ) {
        if ($.callback === null) i(p);
        else if ($.startTime <= D) i(p), $.sortIndex = $.expirationTime, t(f, $);
        else break;
        $ = r(p);
      }
    }
    function M(D) {
      if (_ = !1, E(D), !b) if (r(f) !== null) b = !0, F(A);
      else {
        var $ = r(p);
        $ !== null && B(M, $.startTime - D);
      }
    }
    function A(D, $) {
      b = !1, _ && (_ = !1, C(L), L = -1), x = !0;
      var z = g;
      try {
        for (E($), h = r(f); h !== null && (!(h.expirationTime > $) || D && !U()); ) {
          var T = h.callback;
          if (typeof T == "function") {
            h.callback = null, g = h.priorityLevel;
            var R = T(h.expirationTime <= $);
            $ = e.unstable_now(), typeof R == "function" ? h.callback = R : h === r(f) && i(f), E($);
          } else i(f);
          h = r(f);
        }
        if (h !== null) var X = !0;
        else {
          var te = r(p);
          te !== null && B(M, te.startTime - $), X = !1;
        }
        return X;
      } finally {
        h = null, g = z, x = !1;
      }
    }
    var j = !1, O = null, L = -1, V = 5, q = -1;
    function U() {
      return !(e.unstable_now() - q < V);
    }
    function ee() {
      if (O !== null) {
        var D = e.unstable_now();
        q = D;
        var $ = !0;
        try {
          $ = O(!0, D);
        } finally {
          $ ? K() : (j = !1, O = null);
        }
      } else j = !1;
    }
    var K;
    if (typeof N == "function") K = function() {
      N(ee);
    };
    else if (typeof MessageChannel < "u") {
      var I = new MessageChannel(), H = I.port2;
      I.port1.onmessage = ee, K = function() {
        H.postMessage(null);
      };
    } else K = function() {
      S(ee, 0);
    };
    function F(D) {
      O = D, j || (j = !0, K());
    }
    function B(D, $) {
      L = S(function() {
        D(e.unstable_now());
      }, $);
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(D) {
      D.callback = null;
    }, e.unstable_continueExecution = function() {
      b || x || (b = !0, F(A));
    }, e.unstable_forceFrameRate = function(D) {
      0 > D || 125 < D ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : V = 0 < D ? Math.floor(1e3 / D) : 5;
    }, e.unstable_getCurrentPriorityLevel = function() {
      return g;
    }, e.unstable_getFirstCallbackNode = function() {
      return r(f);
    }, e.unstable_next = function(D) {
      switch (g) {
        case 1:
        case 2:
        case 3:
          var $ = 3;
          break;
        default:
          $ = g;
      }
      var z = g;
      g = $;
      try {
        return D();
      } finally {
        g = z;
      }
    }, e.unstable_pauseExecution = function() {
    }, e.unstable_requestPaint = function() {
    }, e.unstable_runWithPriority = function(D, $) {
      switch (D) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          D = 3;
      }
      var z = g;
      g = D;
      try {
        return $();
      } finally {
        g = z;
      }
    }, e.unstable_scheduleCallback = function(D, $, z) {
      var T = e.unstable_now();
      switch (typeof z == "object" && z !== null ? (z = z.delay, z = typeof z == "number" && 0 < z ? T + z : T) : z = T, D) {
        case 1:
          var R = -1;
          break;
        case 2:
          R = 250;
          break;
        case 5:
          R = 1073741823;
          break;
        case 4:
          R = 1e4;
          break;
        default:
          R = 5e3;
      }
      return R = z + R, D = { id: m++, callback: $, priorityLevel: D, startTime: z, expirationTime: R, sortIndex: -1 }, z > T ? (D.sortIndex = z, t(p, D), r(f) === null && D === r(p) && (_ ? (C(L), L = -1) : _ = !0, B(M, z - T))) : (D.sortIndex = R, t(f, D), b || x || (b = !0, F(A))), D;
    }, e.unstable_shouldYield = U, e.unstable_wrapCallback = function(D) {
      var $ = g;
      return function() {
        var z = g;
        g = $;
        try {
          return D.apply(this, arguments);
        } finally {
          g = z;
        }
      };
    };
  })(qf)), qf;
}
var ky;
function vE() {
  return ky || (ky = 1, Kf.exports = yE()), Kf.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var _y;
function xE() {
  if (_y) return Zt;
  _y = 1;
  var e = La(), t = vE();
  function r(n) {
    for (var o = "https://reactjs.org/docs/error-decoder.html?invariant=" + n, l = 1; l < arguments.length; l++) o += "&args[]=" + encodeURIComponent(arguments[l]);
    return "Minified React error #" + n + "; visit " + o + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var i = /* @__PURE__ */ new Set(), s = {};
  function a(n, o) {
    c(n, o), c(n + "Capture", o);
  }
  function c(n, o) {
    for (s[n] = o, n = 0; n < o.length; n++) i.add(o[n]);
  }
  var u = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), f = Object.prototype.hasOwnProperty, p = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, m = {}, h = {};
  function g(n) {
    return f.call(h, n) ? !0 : f.call(m, n) ? !1 : p.test(n) ? h[n] = !0 : (m[n] = !0, !1);
  }
  function x(n, o, l, d) {
    if (l !== null && l.type === 0) return !1;
    switch (typeof o) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return d ? !1 : l !== null ? !l.acceptsBooleans : (n = n.toLowerCase().slice(0, 5), n !== "data-" && n !== "aria-");
      default:
        return !1;
    }
  }
  function b(n, o, l, d) {
    if (o === null || typeof o > "u" || x(n, o, l, d)) return !0;
    if (d) return !1;
    if (l !== null) switch (l.type) {
      case 3:
        return !o;
      case 4:
        return o === !1;
      case 5:
        return isNaN(o);
      case 6:
        return isNaN(o) || 1 > o;
    }
    return !1;
  }
  function _(n, o, l, d, v, k, P) {
    this.acceptsBooleans = o === 2 || o === 3 || o === 4, this.attributeName = d, this.attributeNamespace = v, this.mustUseProperty = l, this.propertyName = n, this.type = o, this.sanitizeURL = k, this.removeEmptyString = P;
  }
  var S = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n) {
    S[n] = new _(n, 0, !1, n, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(n) {
    var o = n[0];
    S[o] = new _(o, 1, !1, n[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(n) {
    S[n] = new _(n, 2, !1, n.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(n) {
    S[n] = new _(n, 2, !1, n, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n) {
    S[n] = new _(n, 3, !1, n.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(n) {
    S[n] = new _(n, 3, !0, n, null, !1, !1);
  }), ["capture", "download"].forEach(function(n) {
    S[n] = new _(n, 4, !1, n, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(n) {
    S[n] = new _(n, 6, !1, n, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(n) {
    S[n] = new _(n, 5, !1, n.toLowerCase(), null, !1, !1);
  });
  var C = /[\-:]([a-z])/g;
  function N(n) {
    return n[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n) {
    var o = n.replace(
      C,
      N
    );
    S[o] = new _(o, 1, !1, n, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n) {
    var o = n.replace(C, N);
    S[o] = new _(o, 1, !1, n, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(n) {
    var o = n.replace(C, N);
    S[o] = new _(o, 1, !1, n, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(n) {
    S[n] = new _(n, 1, !1, n.toLowerCase(), null, !1, !1);
  }), S.xlinkHref = new _("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(n) {
    S[n] = new _(n, 1, !1, n.toLowerCase(), null, !0, !0);
  });
  function E(n, o, l, d) {
    var v = S.hasOwnProperty(o) ? S[o] : null;
    (v !== null ? v.type !== 0 : d || !(2 < o.length) || o[0] !== "o" && o[0] !== "O" || o[1] !== "n" && o[1] !== "N") && (b(o, l, v, d) && (l = null), d || v === null ? g(o) && (l === null ? n.removeAttribute(o) : n.setAttribute(o, "" + l)) : v.mustUseProperty ? n[v.propertyName] = l === null ? v.type === 3 ? !1 : "" : l : (o = v.attributeName, d = v.attributeNamespace, l === null ? n.removeAttribute(o) : (v = v.type, l = v === 3 || v === 4 && l === !0 ? "" : "" + l, d ? n.setAttributeNS(d, o, l) : n.setAttribute(o, l))));
  }
  var M = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, A = Symbol.for("react.element"), j = Symbol.for("react.portal"), O = Symbol.for("react.fragment"), L = Symbol.for("react.strict_mode"), V = Symbol.for("react.profiler"), q = Symbol.for("react.provider"), U = Symbol.for("react.context"), ee = Symbol.for("react.forward_ref"), K = Symbol.for("react.suspense"), I = Symbol.for("react.suspense_list"), H = Symbol.for("react.memo"), F = Symbol.for("react.lazy"), B = Symbol.for("react.offscreen"), D = Symbol.iterator;
  function $(n) {
    return n === null || typeof n != "object" ? null : (n = D && n[D] || n["@@iterator"], typeof n == "function" ? n : null);
  }
  var z = Object.assign, T;
  function R(n) {
    if (T === void 0) try {
      throw Error();
    } catch (l) {
      var o = l.stack.trim().match(/\n( *(at )?)/);
      T = o && o[1] || "";
    }
    return `
` + T + n;
  }
  var X = !1;
  function te(n, o) {
    if (!n || X) return "";
    X = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (o) if (o = function() {
        throw Error();
      }, Object.defineProperty(o.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(o, []);
        } catch (se) {
          var d = se;
        }
        Reflect.construct(n, [], o);
      } else {
        try {
          o.call();
        } catch (se) {
          d = se;
        }
        n.call(o.prototype);
      }
      else {
        try {
          throw Error();
        } catch (se) {
          d = se;
        }
        n();
      }
    } catch (se) {
      if (se && d && typeof se.stack == "string") {
        for (var v = se.stack.split(`
`), k = d.stack.split(`
`), P = v.length - 1, W = k.length - 1; 1 <= P && 0 <= W && v[P] !== k[W]; ) W--;
        for (; 1 <= P && 0 <= W; P--, W--) if (v[P] !== k[W]) {
          if (P !== 1 || W !== 1)
            do
              if (P--, W--, 0 > W || v[P] !== k[W]) {
                var Y = `
` + v[P].replace(" at new ", " at ");
                return n.displayName && Y.includes("<anonymous>") && (Y = Y.replace("<anonymous>", n.displayName)), Y;
              }
            while (1 <= P && 0 <= W);
          break;
        }
      }
    } finally {
      X = !1, Error.prepareStackTrace = l;
    }
    return (n = n ? n.displayName || n.name : "") ? R(n) : "";
  }
  function J(n) {
    switch (n.tag) {
      case 5:
        return R(n.type);
      case 16:
        return R("Lazy");
      case 13:
        return R("Suspense");
      case 19:
        return R("SuspenseList");
      case 0:
      case 2:
      case 15:
        return n = te(n.type, !1), n;
      case 11:
        return n = te(n.type.render, !1), n;
      case 1:
        return n = te(n.type, !0), n;
      default:
        return "";
    }
  }
  function G(n) {
    if (n == null) return null;
    if (typeof n == "function") return n.displayName || n.name || null;
    if (typeof n == "string") return n;
    switch (n) {
      case O:
        return "Fragment";
      case j:
        return "Portal";
      case V:
        return "Profiler";
      case L:
        return "StrictMode";
      case K:
        return "Suspense";
      case I:
        return "SuspenseList";
    }
    if (typeof n == "object") switch (n.$$typeof) {
      case U:
        return (n.displayName || "Context") + ".Consumer";
      case q:
        return (n._context.displayName || "Context") + ".Provider";
      case ee:
        var o = n.render;
        return n = n.displayName, n || (n = o.displayName || o.name || "", n = n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef"), n;
      case H:
        return o = n.displayName || null, o !== null ? o : G(n.type) || "Memo";
      case F:
        o = n._payload, n = n._init;
        try {
          return G(n(o));
        } catch {
        }
    }
    return null;
  }
  function ie(n) {
    var o = n.type;
    switch (n.tag) {
      case 24:
        return "Cache";
      case 9:
        return (o.displayName || "Context") + ".Consumer";
      case 10:
        return (o._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return n = o.render, n = n.displayName || n.name || "", o.displayName || (n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return o;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return G(o);
      case 8:
        return o === L ? "StrictMode" : "Mode";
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
        if (typeof o == "function") return o.displayName || o.name || null;
        if (typeof o == "string") return o;
    }
    return null;
  }
  function Q(n) {
    switch (typeof n) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return n;
      case "object":
        return n;
      default:
        return "";
    }
  }
  function re(n) {
    var o = n.type;
    return (n = n.nodeName) && n.toLowerCase() === "input" && (o === "checkbox" || o === "radio");
  }
  function ae(n) {
    var o = re(n) ? "checked" : "value", l = Object.getOwnPropertyDescriptor(n.constructor.prototype, o), d = "" + n[o];
    if (!n.hasOwnProperty(o) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var v = l.get, k = l.set;
      return Object.defineProperty(n, o, { configurable: !0, get: function() {
        return v.call(this);
      }, set: function(P) {
        d = "" + P, k.call(this, P);
      } }), Object.defineProperty(n, o, { enumerable: l.enumerable }), { getValue: function() {
        return d;
      }, setValue: function(P) {
        d = "" + P;
      }, stopTracking: function() {
        n._valueTracker = null, delete n[o];
      } };
    }
  }
  function pe(n) {
    n._valueTracker || (n._valueTracker = ae(n));
  }
  function ge(n) {
    if (!n) return !1;
    var o = n._valueTracker;
    if (!o) return !0;
    var l = o.getValue(), d = "";
    return n && (d = re(n) ? n.checked ? "true" : "false" : n.value), n = d, n !== l ? (o.setValue(n), !0) : !1;
  }
  function ce(n) {
    if (n = n || (typeof document < "u" ? document : void 0), typeof n > "u") return null;
    try {
      return n.activeElement || n.body;
    } catch {
      return n.body;
    }
  }
  function he(n, o) {
    var l = o.checked;
    return z({}, o, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: l ?? n._wrapperState.initialChecked });
  }
  function xe(n, o) {
    var l = o.defaultValue == null ? "" : o.defaultValue, d = o.checked != null ? o.checked : o.defaultChecked;
    l = Q(o.value != null ? o.value : l), n._wrapperState = { initialChecked: d, initialValue: l, controlled: o.type === "checkbox" || o.type === "radio" ? o.checked != null : o.value != null };
  }
  function De(n, o) {
    o = o.checked, o != null && E(n, "checked", o, !1);
  }
  function je(n, o) {
    De(n, o);
    var l = Q(o.value), d = o.type;
    if (l != null) d === "number" ? (l === 0 && n.value === "" || n.value != l) && (n.value = "" + l) : n.value !== "" + l && (n.value = "" + l);
    else if (d === "submit" || d === "reset") {
      n.removeAttribute("value");
      return;
    }
    o.hasOwnProperty("value") ? _t(n, o.type, l) : o.hasOwnProperty("defaultValue") && _t(n, o.type, Q(o.defaultValue)), o.checked == null && o.defaultChecked != null && (n.defaultChecked = !!o.defaultChecked);
  }
  function Qe(n, o, l) {
    if (o.hasOwnProperty("value") || o.hasOwnProperty("defaultValue")) {
      var d = o.type;
      if (!(d !== "submit" && d !== "reset" || o.value !== void 0 && o.value !== null)) return;
      o = "" + n._wrapperState.initialValue, l || o === n.value || (n.value = o), n.defaultValue = o;
    }
    l = n.name, l !== "" && (n.name = ""), n.defaultChecked = !!n._wrapperState.initialChecked, l !== "" && (n.name = l);
  }
  function _t(n, o, l) {
    (o !== "number" || ce(n.ownerDocument) !== n) && (l == null ? n.defaultValue = "" + n._wrapperState.initialValue : n.defaultValue !== "" + l && (n.defaultValue = "" + l));
  }
  var at = Array.isArray;
  function lt(n, o, l, d) {
    if (n = n.options, o) {
      o = {};
      for (var v = 0; v < l.length; v++) o["$" + l[v]] = !0;
      for (l = 0; l < n.length; l++) v = o.hasOwnProperty("$" + n[l].value), n[l].selected !== v && (n[l].selected = v), v && d && (n[l].defaultSelected = !0);
    } else {
      for (l = "" + Q(l), o = null, v = 0; v < n.length; v++) {
        if (n[v].value === l) {
          n[v].selected = !0, d && (n[v].defaultSelected = !0);
          return;
        }
        o !== null || n[v].disabled || (o = n[v]);
      }
      o !== null && (o.selected = !0);
    }
  }
  function Dt(n, o) {
    if (o.dangerouslySetInnerHTML != null) throw Error(r(91));
    return z({}, o, { value: void 0, defaultValue: void 0, children: "" + n._wrapperState.initialValue });
  }
  function en(n, o) {
    var l = o.value;
    if (l == null) {
      if (l = o.children, o = o.defaultValue, l != null) {
        if (o != null) throw Error(r(92));
        if (at(l)) {
          if (1 < l.length) throw Error(r(93));
          l = l[0];
        }
        o = l;
      }
      o == null && (o = ""), l = o;
    }
    n._wrapperState = { initialValue: Q(l) };
  }
  function tn(n, o) {
    var l = Q(o.value), d = Q(o.defaultValue);
    l != null && (l = "" + l, l !== n.value && (n.value = l), o.defaultValue == null && n.defaultValue !== l && (n.defaultValue = l)), d != null && (n.defaultValue = "" + d);
  }
  function At(n) {
    var o = n.textContent;
    o === n._wrapperState.initialValue && o !== "" && o !== null && (n.value = o);
  }
  function Yt(n) {
    switch (n) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Vt(n, o) {
    return n == null || n === "http://www.w3.org/1999/xhtml" ? Yt(o) : n === "http://www.w3.org/2000/svg" && o === "foreignObject" ? "http://www.w3.org/1999/xhtml" : n;
  }
  var zt, $r = (function(n) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(o, l, d, v) {
      MSApp.execUnsafeLocalFunction(function() {
        return n(o, l, d, v);
      });
    } : n;
  })(function(n, o) {
    if (n.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in n) n.innerHTML = o;
    else {
      for (zt = zt || document.createElement("div"), zt.innerHTML = "<svg>" + o.valueOf().toString() + "</svg>", o = zt.firstChild; n.firstChild; ) n.removeChild(n.firstChild);
      for (; o.firstChild; ) n.appendChild(o.firstChild);
    }
  });
  function mn(n, o) {
    if (o) {
      var l = n.firstChild;
      if (l && l === n.lastChild && l.nodeType === 3) {
        l.nodeValue = o;
        return;
      }
    }
    n.textContent = o;
  }
  var nn = {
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
    strokeWidth: !0
  }, dr = ["Webkit", "ms", "Moz", "O"];
  Object.keys(nn).forEach(function(n) {
    dr.forEach(function(o) {
      o = o + n.charAt(0).toUpperCase() + n.substring(1), nn[o] = nn[n];
    });
  });
  function Co(n, o, l) {
    return o == null || typeof o == "boolean" || o === "" ? "" : l || typeof o != "number" || o === 0 || nn.hasOwnProperty(n) && nn[n] ? ("" + o).trim() : o + "px";
  }
  function Eo(n, o) {
    n = n.style;
    for (var l in o) if (o.hasOwnProperty(l)) {
      var d = l.indexOf("--") === 0, v = Co(l, o[l], d);
      l === "float" && (l = "cssFloat"), d ? n.setProperty(l, v) : n[l] = v;
    }
  }
  var yi = z({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function le(n, o) {
    if (o) {
      if (yi[n] && (o.children != null || o.dangerouslySetInnerHTML != null)) throw Error(r(137, n));
      if (o.dangerouslySetInnerHTML != null) {
        if (o.children != null) throw Error(r(60));
        if (typeof o.dangerouslySetInnerHTML != "object" || !("__html" in o.dangerouslySetInnerHTML)) throw Error(r(61));
      }
      if (o.style != null && typeof o.style != "object") throw Error(r(62));
    }
  }
  function ve(n, o) {
    if (n.indexOf("-") === -1) return typeof o.is == "string";
    switch (n) {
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
  var be = null;
  function Ne(n) {
    return n = n.target || n.srcElement || window, n.correspondingUseElement && (n = n.correspondingUseElement), n.nodeType === 3 ? n.parentNode : n;
  }
  var ze = null, $e = null, Pt = null;
  function gn(n) {
    if (n = Ks(n)) {
      if (typeof ze != "function") throw Error(r(280));
      var o = n.stateNode;
      o && (o = Ml(o), ze(n.stateNode, n.type, o));
    }
  }
  function yn(n) {
    $e ? Pt ? Pt.push(n) : Pt = [n] : $e = n;
  }
  function Rn() {
    if ($e) {
      var n = $e, o = Pt;
      if (Pt = $e = null, gn(n), o) for (n = 0; n < o.length; n++) gn(o[n]);
    }
  }
  function Yn(n, o) {
    return n(o);
  }
  function Ot() {
  }
  var vn = !1;
  function Mo(n, o, l) {
    if (vn) return n(o, l);
    vn = !0;
    try {
      return Yn(n, o, l);
    } finally {
      vn = !1, ($e !== null || Pt !== null) && (Ot(), Rn());
    }
  }
  function mt(n, o) {
    var l = n.stateNode;
    if (l === null) return null;
    var d = Ml(l);
    if (d === null) return null;
    l = d[o];
    e: switch (o) {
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
        (d = !d.disabled) || (n = n.type, d = !(n === "button" || n === "input" || n === "select" || n === "textarea")), n = !d;
        break e;
      default:
        n = !1;
    }
    if (n) return null;
    if (l && typeof l != "function") throw Error(r(231, o, typeof l));
    return l;
  }
  var No = !1;
  if (u) try {
    var Po = {};
    Object.defineProperty(Po, "passive", { get: function() {
      No = !0;
    } }), window.addEventListener("test", Po, Po), window.removeEventListener("test", Po, Po);
  } catch {
    No = !1;
  }
  function ed(n, o, l, d, v, k, P, W, Y) {
    var se = Array.prototype.slice.call(arguments, 3);
    try {
      o.apply(l, se);
    } catch (de) {
      this.onError(de);
    }
  }
  var Ro = !1, vi = null, xi = !1, Ns = null, td = { onError: function(n) {
    Ro = !0, vi = n;
  } };
  function nd(n, o, l, d, v, k, P, W, Y) {
    Ro = !1, vi = null, ed.apply(td, arguments);
  }
  function rd(n, o, l, d, v, k, P, W, Y) {
    if (nd.apply(this, arguments), Ro) {
      if (Ro) {
        var se = vi;
        Ro = !1, vi = null;
      } else throw Error(r(198));
      xi || (xi = !0, Ns = se);
    }
  }
  function Gn(n) {
    var o = n, l = n;
    if (n.alternate) for (; o.return; ) o = o.return;
    else {
      n = o;
      do
        o = n, (o.flags & 4098) !== 0 && (l = o.return), n = o.return;
      while (n);
    }
    return o.tag === 3 ? l : null;
  }
  function Ps(n) {
    if (n.tag === 13) {
      var o = n.memoizedState;
      if (o === null && (n = n.alternate, n !== null && (o = n.memoizedState)), o !== null) return o.dehydrated;
    }
    return null;
  }
  function Rs(n) {
    if (Gn(n) !== n) throw Error(r(188));
  }
  function od(n) {
    var o = n.alternate;
    if (!o) {
      if (o = Gn(n), o === null) throw Error(r(188));
      return o !== n ? null : n;
    }
    for (var l = n, d = o; ; ) {
      var v = l.return;
      if (v === null) break;
      var k = v.alternate;
      if (k === null) {
        if (d = v.return, d !== null) {
          l = d;
          continue;
        }
        break;
      }
      if (v.child === k.child) {
        for (k = v.child; k; ) {
          if (k === l) return Rs(v), n;
          if (k === d) return Rs(v), o;
          k = k.sibling;
        }
        throw Error(r(188));
      }
      if (l.return !== d.return) l = v, d = k;
      else {
        for (var P = !1, W = v.child; W; ) {
          if (W === l) {
            P = !0, l = v, d = k;
            break;
          }
          if (W === d) {
            P = !0, d = v, l = k;
            break;
          }
          W = W.sibling;
        }
        if (!P) {
          for (W = k.child; W; ) {
            if (W === l) {
              P = !0, l = k, d = v;
              break;
            }
            if (W === d) {
              P = !0, d = k, l = v;
              break;
            }
            W = W.sibling;
          }
          if (!P) throw Error(r(189));
        }
      }
      if (l.alternate !== d) throw Error(r(190));
    }
    if (l.tag !== 3) throw Error(r(188));
    return l.stateNode.current === l ? n : o;
  }
  function rl(n) {
    return n = od(n), n !== null ? ol(n) : null;
  }
  function ol(n) {
    if (n.tag === 5 || n.tag === 6) return n;
    for (n = n.child; n !== null; ) {
      var o = ol(n);
      if (o !== null) return o;
      n = n.sibling;
    }
    return null;
  }
  var il = t.unstable_scheduleCallback, sl = t.unstable_cancelCallback, id = t.unstable_shouldYield, al = t.unstable_requestPaint, nt = t.unstable_now, sd = t.unstable_getCurrentPriorityLevel, js = t.unstable_ImmediatePriority, ll = t.unstable_UserBlockingPriority, wi = t.unstable_NormalPriority, ad = t.unstable_LowPriority, cl = t.unstable_IdlePriority, bi = null, rn = null;
  function ld(n) {
    if (rn && typeof rn.onCommitFiberRoot == "function") try {
      rn.onCommitFiberRoot(bi, n, void 0, (n.current.flags & 128) === 128);
    } catch {
    }
  }
  var on = Math.clz32 ? Math.clz32 : dd, cd = Math.log, ud = Math.LN2;
  function dd(n) {
    return n >>>= 0, n === 0 ? 32 : 31 - (cd(n) / ud | 0) | 0;
  }
  var ki = 64, _i = 4194304;
  function jo(n) {
    switch (n & -n) {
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
        return n & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return n & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return n;
    }
  }
  function fr(n, o) {
    var l = n.pendingLanes;
    if (l === 0) return 0;
    var d = 0, v = n.suspendedLanes, k = n.pingedLanes, P = l & 268435455;
    if (P !== 0) {
      var W = P & ~v;
      W !== 0 ? d = jo(W) : (k &= P, k !== 0 && (d = jo(k)));
    } else P = l & ~v, P !== 0 ? d = jo(P) : k !== 0 && (d = jo(k));
    if (d === 0) return 0;
    if (o !== 0 && o !== d && (o & v) === 0 && (v = d & -d, k = o & -o, v >= k || v === 16 && (k & 4194240) !== 0)) return o;
    if ((d & 4) !== 0 && (d |= l & 16), o = n.entangledLanes, o !== 0) for (n = n.entanglements, o &= d; 0 < o; ) l = 31 - on(o), v = 1 << l, d |= n[l], o &= ~v;
    return d;
  }
  function fd(n, o) {
    switch (n) {
      case 1:
      case 2:
      case 4:
        return o + 250;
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
        return o + 5e3;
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
  function ul(n, o) {
    for (var l = n.suspendedLanes, d = n.pingedLanes, v = n.expirationTimes, k = n.pendingLanes; 0 < k; ) {
      var P = 31 - on(k), W = 1 << P, Y = v[P];
      Y === -1 ? ((W & l) === 0 || (W & d) !== 0) && (v[P] = fd(W, o)) : Y <= o && (n.expiredLanes |= W), k &= ~W;
    }
  }
  function Is(n) {
    return n = n.pendingLanes & -1073741825, n !== 0 ? n : n & 1073741824 ? 1073741824 : 0;
  }
  function dl() {
    var n = ki;
    return ki <<= 1, (ki & 4194240) === 0 && (ki = 64), n;
  }
  function Io(n) {
    for (var o = [], l = 0; 31 > l; l++) o.push(n);
    return o;
  }
  function To(n, o, l) {
    n.pendingLanes |= o, o !== 536870912 && (n.suspendedLanes = 0, n.pingedLanes = 0), n = n.eventTimes, o = 31 - on(o), n[o] = l;
  }
  function pd(n, o) {
    var l = n.pendingLanes & ~o;
    n.pendingLanes = o, n.suspendedLanes = 0, n.pingedLanes = 0, n.expiredLanes &= o, n.mutableReadLanes &= o, n.entangledLanes &= o, o = n.entanglements;
    var d = n.eventTimes;
    for (n = n.expirationTimes; 0 < l; ) {
      var v = 31 - on(l), k = 1 << v;
      o[v] = 0, d[v] = -1, n[v] = -1, l &= ~k;
    }
  }
  function Si(n, o) {
    var l = n.entangledLanes |= o;
    for (n = n.entanglements; l; ) {
      var d = 31 - on(l), v = 1 << d;
      v & o | n[d] & o && (n[d] |= o), l &= ~v;
    }
  }
  var Ge = 0;
  function Ym(n) {
    return n &= -n, 1 < n ? 4 < n ? (n & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Gm, hd, Xm, Km, qm, md = !1, fl = [], Fr = null, Hr = null, Vr = null, Ts = /* @__PURE__ */ new Map(), Ds = /* @__PURE__ */ new Map(), Br = [], IS = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Qm(n, o) {
    switch (n) {
      case "focusin":
      case "focusout":
        Fr = null;
        break;
      case "dragenter":
      case "dragleave":
        Hr = null;
        break;
      case "mouseover":
      case "mouseout":
        Vr = null;
        break;
      case "pointerover":
      case "pointerout":
        Ts.delete(o.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ds.delete(o.pointerId);
    }
  }
  function As(n, o, l, d, v, k) {
    return n === null || n.nativeEvent !== k ? (n = { blockedOn: o, domEventName: l, eventSystemFlags: d, nativeEvent: k, targetContainers: [v] }, o !== null && (o = Ks(o), o !== null && hd(o)), n) : (n.eventSystemFlags |= d, o = n.targetContainers, v !== null && o.indexOf(v) === -1 && o.push(v), n);
  }
  function TS(n, o, l, d, v) {
    switch (o) {
      case "focusin":
        return Fr = As(Fr, n, o, l, d, v), !0;
      case "dragenter":
        return Hr = As(Hr, n, o, l, d, v), !0;
      case "mouseover":
        return Vr = As(Vr, n, o, l, d, v), !0;
      case "pointerover":
        var k = v.pointerId;
        return Ts.set(k, As(Ts.get(k) || null, n, o, l, d, v)), !0;
      case "gotpointercapture":
        return k = v.pointerId, Ds.set(k, As(Ds.get(k) || null, n, o, l, d, v)), !0;
    }
    return !1;
  }
  function Zm(n) {
    var o = Do(n.target);
    if (o !== null) {
      var l = Gn(o);
      if (l !== null) {
        if (o = l.tag, o === 13) {
          if (o = Ps(l), o !== null) {
            n.blockedOn = o, qm(n.priority, function() {
              Xm(l);
            });
            return;
          }
        } else if (o === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          n.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    n.blockedOn = null;
  }
  function pl(n) {
    if (n.blockedOn !== null) return !1;
    for (var o = n.targetContainers; 0 < o.length; ) {
      var l = yd(n.domEventName, n.eventSystemFlags, o[0], n.nativeEvent);
      if (l === null) {
        l = n.nativeEvent;
        var d = new l.constructor(l.type, l);
        be = d, l.target.dispatchEvent(d), be = null;
      } else return o = Ks(l), o !== null && hd(o), n.blockedOn = l, !1;
      o.shift();
    }
    return !0;
  }
  function Jm(n, o, l) {
    pl(n) && l.delete(o);
  }
  function DS() {
    md = !1, Fr !== null && pl(Fr) && (Fr = null), Hr !== null && pl(Hr) && (Hr = null), Vr !== null && pl(Vr) && (Vr = null), Ts.forEach(Jm), Ds.forEach(Jm);
  }
  function zs(n, o) {
    n.blockedOn === o && (n.blockedOn = null, md || (md = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, DS)));
  }
  function Os(n) {
    function o(v) {
      return zs(v, n);
    }
    if (0 < fl.length) {
      zs(fl[0], n);
      for (var l = 1; l < fl.length; l++) {
        var d = fl[l];
        d.blockedOn === n && (d.blockedOn = null);
      }
    }
    for (Fr !== null && zs(Fr, n), Hr !== null && zs(Hr, n), Vr !== null && zs(Vr, n), Ts.forEach(o), Ds.forEach(o), l = 0; l < Br.length; l++) d = Br[l], d.blockedOn === n && (d.blockedOn = null);
    for (; 0 < Br.length && (l = Br[0], l.blockedOn === null); ) Zm(l), l.blockedOn === null && Br.shift();
  }
  var Ci = M.ReactCurrentBatchConfig, hl = !0;
  function AS(n, o, l, d) {
    var v = Ge, k = Ci.transition;
    Ci.transition = null;
    try {
      Ge = 1, gd(n, o, l, d);
    } finally {
      Ge = v, Ci.transition = k;
    }
  }
  function zS(n, o, l, d) {
    var v = Ge, k = Ci.transition;
    Ci.transition = null;
    try {
      Ge = 4, gd(n, o, l, d);
    } finally {
      Ge = v, Ci.transition = k;
    }
  }
  function gd(n, o, l, d) {
    if (hl) {
      var v = yd(n, o, l, d);
      if (v === null) Dd(n, o, d, ml, l), Qm(n, d);
      else if (TS(v, n, o, l, d)) d.stopPropagation();
      else if (Qm(n, d), o & 4 && -1 < IS.indexOf(n)) {
        for (; v !== null; ) {
          var k = Ks(v);
          if (k !== null && Gm(k), k = yd(n, o, l, d), k === null && Dd(n, o, d, ml, l), k === v) break;
          v = k;
        }
        v !== null && d.stopPropagation();
      } else Dd(n, o, d, null, l);
    }
  }
  var ml = null;
  function yd(n, o, l, d) {
    if (ml = null, n = Ne(d), n = Do(n), n !== null) if (o = Gn(n), o === null) n = null;
    else if (l = o.tag, l === 13) {
      if (n = Ps(o), n !== null) return n;
      n = null;
    } else if (l === 3) {
      if (o.stateNode.current.memoizedState.isDehydrated) return o.tag === 3 ? o.stateNode.containerInfo : null;
      n = null;
    } else o !== n && (n = null);
    return ml = n, null;
  }
  function eg(n) {
    switch (n) {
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
        switch (sd()) {
          case js:
            return 1;
          case ll:
            return 4;
          case wi:
          case ad:
            return 16;
          case cl:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Wr = null, vd = null, gl = null;
  function tg() {
    if (gl) return gl;
    var n, o = vd, l = o.length, d, v = "value" in Wr ? Wr.value : Wr.textContent, k = v.length;
    for (n = 0; n < l && o[n] === v[n]; n++) ;
    var P = l - n;
    for (d = 1; d <= P && o[l - d] === v[k - d]; d++) ;
    return gl = v.slice(n, 1 < d ? 1 - d : void 0);
  }
  function yl(n) {
    var o = n.keyCode;
    return "charCode" in n ? (n = n.charCode, n === 0 && o === 13 && (n = 13)) : n = o, n === 10 && (n = 13), 32 <= n || n === 13 ? n : 0;
  }
  function vl() {
    return !0;
  }
  function ng() {
    return !1;
  }
  function sn(n) {
    function o(l, d, v, k, P) {
      this._reactName = l, this._targetInst = v, this.type = d, this.nativeEvent = k, this.target = P, this.currentTarget = null;
      for (var W in n) n.hasOwnProperty(W) && (l = n[W], this[W] = l ? l(k) : k[W]);
      return this.isDefaultPrevented = (k.defaultPrevented != null ? k.defaultPrevented : k.returnValue === !1) ? vl : ng, this.isPropagationStopped = ng, this;
    }
    return z(o.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var l = this.nativeEvent;
      l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = vl);
    }, stopPropagation: function() {
      var l = this.nativeEvent;
      l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = vl);
    }, persist: function() {
    }, isPersistent: vl }), o;
  }
  var Ei = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(n) {
    return n.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, xd = sn(Ei), Ls = z({}, Ei, { view: 0, detail: 0 }), OS = sn(Ls), wd, bd, $s, xl = z({}, Ls, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: _d, button: 0, buttons: 0, relatedTarget: function(n) {
    return n.relatedTarget === void 0 ? n.fromElement === n.srcElement ? n.toElement : n.fromElement : n.relatedTarget;
  }, movementX: function(n) {
    return "movementX" in n ? n.movementX : (n !== $s && ($s && n.type === "mousemove" ? (wd = n.screenX - $s.screenX, bd = n.screenY - $s.screenY) : bd = wd = 0, $s = n), wd);
  }, movementY: function(n) {
    return "movementY" in n ? n.movementY : bd;
  } }), rg = sn(xl), LS = z({}, xl, { dataTransfer: 0 }), $S = sn(LS), FS = z({}, Ls, { relatedTarget: 0 }), kd = sn(FS), HS = z({}, Ei, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), VS = sn(HS), BS = z({}, Ei, { clipboardData: function(n) {
    return "clipboardData" in n ? n.clipboardData : window.clipboardData;
  } }), WS = sn(BS), US = z({}, Ei, { data: 0 }), og = sn(US), YS = {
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
  }, GS = {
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
  }, XS = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function KS(n) {
    var o = this.nativeEvent;
    return o.getModifierState ? o.getModifierState(n) : (n = XS[n]) ? !!o[n] : !1;
  }
  function _d() {
    return KS;
  }
  var qS = z({}, Ls, { key: function(n) {
    if (n.key) {
      var o = YS[n.key] || n.key;
      if (o !== "Unidentified") return o;
    }
    return n.type === "keypress" ? (n = yl(n), n === 13 ? "Enter" : String.fromCharCode(n)) : n.type === "keydown" || n.type === "keyup" ? GS[n.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: _d, charCode: function(n) {
    return n.type === "keypress" ? yl(n) : 0;
  }, keyCode: function(n) {
    return n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  }, which: function(n) {
    return n.type === "keypress" ? yl(n) : n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  } }), QS = sn(qS), ZS = z({}, xl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), ig = sn(ZS), JS = z({}, Ls, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: _d }), eC = sn(JS), tC = z({}, Ei, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), nC = sn(tC), rC = z({}, xl, {
    deltaX: function(n) {
      return "deltaX" in n ? n.deltaX : "wheelDeltaX" in n ? -n.wheelDeltaX : 0;
    },
    deltaY: function(n) {
      return "deltaY" in n ? n.deltaY : "wheelDeltaY" in n ? -n.wheelDeltaY : "wheelDelta" in n ? -n.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), oC = sn(rC), iC = [9, 13, 27, 32], Sd = u && "CompositionEvent" in window, Fs = null;
  u && "documentMode" in document && (Fs = document.documentMode);
  var sC = u && "TextEvent" in window && !Fs, sg = u && (!Sd || Fs && 8 < Fs && 11 >= Fs), ag = " ", lg = !1;
  function cg(n, o) {
    switch (n) {
      case "keyup":
        return iC.indexOf(o.keyCode) !== -1;
      case "keydown":
        return o.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function ug(n) {
    return n = n.detail, typeof n == "object" && "data" in n ? n.data : null;
  }
  var Mi = !1;
  function aC(n, o) {
    switch (n) {
      case "compositionend":
        return ug(o);
      case "keypress":
        return o.which !== 32 ? null : (lg = !0, ag);
      case "textInput":
        return n = o.data, n === ag && lg ? null : n;
      default:
        return null;
    }
  }
  function lC(n, o) {
    if (Mi) return n === "compositionend" || !Sd && cg(n, o) ? (n = tg(), gl = vd = Wr = null, Mi = !1, n) : null;
    switch (n) {
      case "paste":
        return null;
      case "keypress":
        if (!(o.ctrlKey || o.altKey || o.metaKey) || o.ctrlKey && o.altKey) {
          if (o.char && 1 < o.char.length) return o.char;
          if (o.which) return String.fromCharCode(o.which);
        }
        return null;
      case "compositionend":
        return sg && o.locale !== "ko" ? null : o.data;
      default:
        return null;
    }
  }
  var cC = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function dg(n) {
    var o = n && n.nodeName && n.nodeName.toLowerCase();
    return o === "input" ? !!cC[n.type] : o === "textarea";
  }
  function fg(n, o, l, d) {
    yn(d), o = Sl(o, "onChange"), 0 < o.length && (l = new xd("onChange", "change", null, l, d), n.push({ event: l, listeners: o }));
  }
  var Hs = null, Vs = null;
  function uC(n) {
    Rg(n, 0);
  }
  function wl(n) {
    var o = Ii(n);
    if (ge(o)) return n;
  }
  function dC(n, o) {
    if (n === "change") return o;
  }
  var pg = !1;
  if (u) {
    var Cd;
    if (u) {
      var Ed = "oninput" in document;
      if (!Ed) {
        var hg = document.createElement("div");
        hg.setAttribute("oninput", "return;"), Ed = typeof hg.oninput == "function";
      }
      Cd = Ed;
    } else Cd = !1;
    pg = Cd && (!document.documentMode || 9 < document.documentMode);
  }
  function mg() {
    Hs && (Hs.detachEvent("onpropertychange", gg), Vs = Hs = null);
  }
  function gg(n) {
    if (n.propertyName === "value" && wl(Vs)) {
      var o = [];
      fg(o, Vs, n, Ne(n)), Mo(uC, o);
    }
  }
  function fC(n, o, l) {
    n === "focusin" ? (mg(), Hs = o, Vs = l, Hs.attachEvent("onpropertychange", gg)) : n === "focusout" && mg();
  }
  function pC(n) {
    if (n === "selectionchange" || n === "keyup" || n === "keydown") return wl(Vs);
  }
  function hC(n, o) {
    if (n === "click") return wl(o);
  }
  function mC(n, o) {
    if (n === "input" || n === "change") return wl(o);
  }
  function gC(n, o) {
    return n === o && (n !== 0 || 1 / n === 1 / o) || n !== n && o !== o;
  }
  var jn = typeof Object.is == "function" ? Object.is : gC;
  function Bs(n, o) {
    if (jn(n, o)) return !0;
    if (typeof n != "object" || n === null || typeof o != "object" || o === null) return !1;
    var l = Object.keys(n), d = Object.keys(o);
    if (l.length !== d.length) return !1;
    for (d = 0; d < l.length; d++) {
      var v = l[d];
      if (!f.call(o, v) || !jn(n[v], o[v])) return !1;
    }
    return !0;
  }
  function yg(n) {
    for (; n && n.firstChild; ) n = n.firstChild;
    return n;
  }
  function vg(n, o) {
    var l = yg(n);
    n = 0;
    for (var d; l; ) {
      if (l.nodeType === 3) {
        if (d = n + l.textContent.length, n <= o && d >= o) return { node: l, offset: o - n };
        n = d;
      }
      e: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = yg(l);
    }
  }
  function xg(n, o) {
    return n && o ? n === o ? !0 : n && n.nodeType === 3 ? !1 : o && o.nodeType === 3 ? xg(n, o.parentNode) : "contains" in n ? n.contains(o) : n.compareDocumentPosition ? !!(n.compareDocumentPosition(o) & 16) : !1 : !1;
  }
  function wg() {
    for (var n = window, o = ce(); o instanceof n.HTMLIFrameElement; ) {
      try {
        var l = typeof o.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) n = o.contentWindow;
      else break;
      o = ce(n.document);
    }
    return o;
  }
  function Md(n) {
    var o = n && n.nodeName && n.nodeName.toLowerCase();
    return o && (o === "input" && (n.type === "text" || n.type === "search" || n.type === "tel" || n.type === "url" || n.type === "password") || o === "textarea" || n.contentEditable === "true");
  }
  function yC(n) {
    var o = wg(), l = n.focusedElem, d = n.selectionRange;
    if (o !== l && l && l.ownerDocument && xg(l.ownerDocument.documentElement, l)) {
      if (d !== null && Md(l)) {
        if (o = d.start, n = d.end, n === void 0 && (n = o), "selectionStart" in l) l.selectionStart = o, l.selectionEnd = Math.min(n, l.value.length);
        else if (n = (o = l.ownerDocument || document) && o.defaultView || window, n.getSelection) {
          n = n.getSelection();
          var v = l.textContent.length, k = Math.min(d.start, v);
          d = d.end === void 0 ? k : Math.min(d.end, v), !n.extend && k > d && (v = d, d = k, k = v), v = vg(l, k);
          var P = vg(
            l,
            d
          );
          v && P && (n.rangeCount !== 1 || n.anchorNode !== v.node || n.anchorOffset !== v.offset || n.focusNode !== P.node || n.focusOffset !== P.offset) && (o = o.createRange(), o.setStart(v.node, v.offset), n.removeAllRanges(), k > d ? (n.addRange(o), n.extend(P.node, P.offset)) : (o.setEnd(P.node, P.offset), n.addRange(o)));
        }
      }
      for (o = [], n = l; n = n.parentNode; ) n.nodeType === 1 && o.push({ element: n, left: n.scrollLeft, top: n.scrollTop });
      for (typeof l.focus == "function" && l.focus(), l = 0; l < o.length; l++) n = o[l], n.element.scrollLeft = n.left, n.element.scrollTop = n.top;
    }
  }
  var vC = u && "documentMode" in document && 11 >= document.documentMode, Ni = null, Nd = null, Ws = null, Pd = !1;
  function bg(n, o, l) {
    var d = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Pd || Ni == null || Ni !== ce(d) || (d = Ni, "selectionStart" in d && Md(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Ws && Bs(Ws, d) || (Ws = d, d = Sl(Nd, "onSelect"), 0 < d.length && (o = new xd("onSelect", "select", null, o, l), n.push({ event: o, listeners: d }), o.target = Ni)));
  }
  function bl(n, o) {
    var l = {};
    return l[n.toLowerCase()] = o.toLowerCase(), l["Webkit" + n] = "webkit" + o, l["Moz" + n] = "moz" + o, l;
  }
  var Pi = { animationend: bl("Animation", "AnimationEnd"), animationiteration: bl("Animation", "AnimationIteration"), animationstart: bl("Animation", "AnimationStart"), transitionend: bl("Transition", "TransitionEnd") }, Rd = {}, kg = {};
  u && (kg = document.createElement("div").style, "AnimationEvent" in window || (delete Pi.animationend.animation, delete Pi.animationiteration.animation, delete Pi.animationstart.animation), "TransitionEvent" in window || delete Pi.transitionend.transition);
  function kl(n) {
    if (Rd[n]) return Rd[n];
    if (!Pi[n]) return n;
    var o = Pi[n], l;
    for (l in o) if (o.hasOwnProperty(l) && l in kg) return Rd[n] = o[l];
    return n;
  }
  var _g = kl("animationend"), Sg = kl("animationiteration"), Cg = kl("animationstart"), Eg = kl("transitionend"), Mg = /* @__PURE__ */ new Map(), Ng = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Ur(n, o) {
    Mg.set(n, o), a(o, [n]);
  }
  for (var jd = 0; jd < Ng.length; jd++) {
    var Id = Ng[jd], xC = Id.toLowerCase(), wC = Id[0].toUpperCase() + Id.slice(1);
    Ur(xC, "on" + wC);
  }
  Ur(_g, "onAnimationEnd"), Ur(Sg, "onAnimationIteration"), Ur(Cg, "onAnimationStart"), Ur("dblclick", "onDoubleClick"), Ur("focusin", "onFocus"), Ur("focusout", "onBlur"), Ur(Eg, "onTransitionEnd"), c("onMouseEnter", ["mouseout", "mouseover"]), c("onMouseLeave", ["mouseout", "mouseover"]), c("onPointerEnter", ["pointerout", "pointerover"]), c("onPointerLeave", ["pointerout", "pointerover"]), a("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), a("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), a("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), a("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), a("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), a("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Us = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), bC = new Set("cancel close invalid load scroll toggle".split(" ").concat(Us));
  function Pg(n, o, l) {
    var d = n.type || "unknown-event";
    n.currentTarget = l, rd(d, o, void 0, n), n.currentTarget = null;
  }
  function Rg(n, o) {
    o = (o & 4) !== 0;
    for (var l = 0; l < n.length; l++) {
      var d = n[l], v = d.event;
      d = d.listeners;
      e: {
        var k = void 0;
        if (o) for (var P = d.length - 1; 0 <= P; P--) {
          var W = d[P], Y = W.instance, se = W.currentTarget;
          if (W = W.listener, Y !== k && v.isPropagationStopped()) break e;
          Pg(v, W, se), k = Y;
        }
        else for (P = 0; P < d.length; P++) {
          if (W = d[P], Y = W.instance, se = W.currentTarget, W = W.listener, Y !== k && v.isPropagationStopped()) break e;
          Pg(v, W, se), k = Y;
        }
      }
    }
    if (xi) throw n = Ns, xi = !1, Ns = null, n;
  }
  function Ze(n, o) {
    var l = o[Fd];
    l === void 0 && (l = o[Fd] = /* @__PURE__ */ new Set());
    var d = n + "__bubble";
    l.has(d) || (jg(o, n, 2, !1), l.add(d));
  }
  function Td(n, o, l) {
    var d = 0;
    o && (d |= 4), jg(l, n, d, o);
  }
  var _l = "_reactListening" + Math.random().toString(36).slice(2);
  function Ys(n) {
    if (!n[_l]) {
      n[_l] = !0, i.forEach(function(l) {
        l !== "selectionchange" && (bC.has(l) || Td(l, !1, n), Td(l, !0, n));
      });
      var o = n.nodeType === 9 ? n : n.ownerDocument;
      o === null || o[_l] || (o[_l] = !0, Td("selectionchange", !1, o));
    }
  }
  function jg(n, o, l, d) {
    switch (eg(o)) {
      case 1:
        var v = AS;
        break;
      case 4:
        v = zS;
        break;
      default:
        v = gd;
    }
    l = v.bind(null, o, l, n), v = void 0, !No || o !== "touchstart" && o !== "touchmove" && o !== "wheel" || (v = !0), d ? v !== void 0 ? n.addEventListener(o, l, { capture: !0, passive: v }) : n.addEventListener(o, l, !0) : v !== void 0 ? n.addEventListener(o, l, { passive: v }) : n.addEventListener(o, l, !1);
  }
  function Dd(n, o, l, d, v) {
    var k = d;
    if ((o & 1) === 0 && (o & 2) === 0 && d !== null) e: for (; ; ) {
      if (d === null) return;
      var P = d.tag;
      if (P === 3 || P === 4) {
        var W = d.stateNode.containerInfo;
        if (W === v || W.nodeType === 8 && W.parentNode === v) break;
        if (P === 4) for (P = d.return; P !== null; ) {
          var Y = P.tag;
          if ((Y === 3 || Y === 4) && (Y = P.stateNode.containerInfo, Y === v || Y.nodeType === 8 && Y.parentNode === v)) return;
          P = P.return;
        }
        for (; W !== null; ) {
          if (P = Do(W), P === null) return;
          if (Y = P.tag, Y === 5 || Y === 6) {
            d = k = P;
            continue e;
          }
          W = W.parentNode;
        }
      }
      d = d.return;
    }
    Mo(function() {
      var se = k, de = Ne(l), me = [];
      e: {
        var ue = Mg.get(n);
        if (ue !== void 0) {
          var we = xd, Ce = n;
          switch (n) {
            case "keypress":
              if (yl(l) === 0) break e;
            case "keydown":
            case "keyup":
              we = QS;
              break;
            case "focusin":
              Ce = "focus", we = kd;
              break;
            case "focusout":
              Ce = "blur", we = kd;
              break;
            case "beforeblur":
            case "afterblur":
              we = kd;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              we = rg;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              we = $S;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              we = eC;
              break;
            case _g:
            case Sg:
            case Cg:
              we = VS;
              break;
            case Eg:
              we = nC;
              break;
            case "scroll":
              we = OS;
              break;
            case "wheel":
              we = oC;
              break;
            case "copy":
            case "cut":
            case "paste":
              we = WS;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              we = ig;
          }
          var Ee = (o & 4) !== 0, ct = !Ee && n === "scroll", ne = Ee ? ue !== null ? ue + "Capture" : null : ue;
          Ee = [];
          for (var Z = se, oe; Z !== null; ) {
            oe = Z;
            var ye = oe.stateNode;
            if (oe.tag === 5 && ye !== null && (oe = ye, ne !== null && (ye = mt(Z, ne), ye != null && Ee.push(Gs(Z, ye, oe)))), ct) break;
            Z = Z.return;
          }
          0 < Ee.length && (ue = new we(ue, Ce, null, l, de), me.push({ event: ue, listeners: Ee }));
        }
      }
      if ((o & 7) === 0) {
        e: {
          if (ue = n === "mouseover" || n === "pointerover", we = n === "mouseout" || n === "pointerout", ue && l !== be && (Ce = l.relatedTarget || l.fromElement) && (Do(Ce) || Ce[pr])) break e;
          if ((we || ue) && (ue = de.window === de ? de : (ue = de.ownerDocument) ? ue.defaultView || ue.parentWindow : window, we ? (Ce = l.relatedTarget || l.toElement, we = se, Ce = Ce ? Do(Ce) : null, Ce !== null && (ct = Gn(Ce), Ce !== ct || Ce.tag !== 5 && Ce.tag !== 6) && (Ce = null)) : (we = null, Ce = se), we !== Ce)) {
            if (Ee = rg, ye = "onMouseLeave", ne = "onMouseEnter", Z = "mouse", (n === "pointerout" || n === "pointerover") && (Ee = ig, ye = "onPointerLeave", ne = "onPointerEnter", Z = "pointer"), ct = we == null ? ue : Ii(we), oe = Ce == null ? ue : Ii(Ce), ue = new Ee(ye, Z + "leave", we, l, de), ue.target = ct, ue.relatedTarget = oe, ye = null, Do(de) === se && (Ee = new Ee(ne, Z + "enter", Ce, l, de), Ee.target = oe, Ee.relatedTarget = ct, ye = Ee), ct = ye, we && Ce) t: {
              for (Ee = we, ne = Ce, Z = 0, oe = Ee; oe; oe = Ri(oe)) Z++;
              for (oe = 0, ye = ne; ye; ye = Ri(ye)) oe++;
              for (; 0 < Z - oe; ) Ee = Ri(Ee), Z--;
              for (; 0 < oe - Z; ) ne = Ri(ne), oe--;
              for (; Z--; ) {
                if (Ee === ne || ne !== null && Ee === ne.alternate) break t;
                Ee = Ri(Ee), ne = Ri(ne);
              }
              Ee = null;
            }
            else Ee = null;
            we !== null && Ig(me, ue, we, Ee, !1), Ce !== null && ct !== null && Ig(me, ct, Ce, Ee, !0);
          }
        }
        e: {
          if (ue = se ? Ii(se) : window, we = ue.nodeName && ue.nodeName.toLowerCase(), we === "select" || we === "input" && ue.type === "file") var Me = dC;
          else if (dg(ue)) if (pg) Me = mC;
          else {
            Me = pC;
            var Ie = fC;
          }
          else (we = ue.nodeName) && we.toLowerCase() === "input" && (ue.type === "checkbox" || ue.type === "radio") && (Me = hC);
          if (Me && (Me = Me(n, se))) {
            fg(me, Me, l, de);
            break e;
          }
          Ie && Ie(n, ue, se), n === "focusout" && (Ie = ue._wrapperState) && Ie.controlled && ue.type === "number" && _t(ue, "number", ue.value);
        }
        switch (Ie = se ? Ii(se) : window, n) {
          case "focusin":
            (dg(Ie) || Ie.contentEditable === "true") && (Ni = Ie, Nd = se, Ws = null);
            break;
          case "focusout":
            Ws = Nd = Ni = null;
            break;
          case "mousedown":
            Pd = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Pd = !1, bg(me, l, de);
            break;
          case "selectionchange":
            if (vC) break;
          case "keydown":
          case "keyup":
            bg(me, l, de);
        }
        var Te;
        if (Sd) e: {
          switch (n) {
            case "compositionstart":
              var Ae = "onCompositionStart";
              break e;
            case "compositionend":
              Ae = "onCompositionEnd";
              break e;
            case "compositionupdate":
              Ae = "onCompositionUpdate";
              break e;
          }
          Ae = void 0;
        }
        else Mi ? cg(n, l) && (Ae = "onCompositionEnd") : n === "keydown" && l.keyCode === 229 && (Ae = "onCompositionStart");
        Ae && (sg && l.locale !== "ko" && (Mi || Ae !== "onCompositionStart" ? Ae === "onCompositionEnd" && Mi && (Te = tg()) : (Wr = de, vd = "value" in Wr ? Wr.value : Wr.textContent, Mi = !0)), Ie = Sl(se, Ae), 0 < Ie.length && (Ae = new og(Ae, n, null, l, de), me.push({ event: Ae, listeners: Ie }), Te ? Ae.data = Te : (Te = ug(l), Te !== null && (Ae.data = Te)))), (Te = sC ? aC(n, l) : lC(n, l)) && (se = Sl(se, "onBeforeInput"), 0 < se.length && (de = new og("onBeforeInput", "beforeinput", null, l, de), me.push({ event: de, listeners: se }), de.data = Te));
      }
      Rg(me, o);
    });
  }
  function Gs(n, o, l) {
    return { instance: n, listener: o, currentTarget: l };
  }
  function Sl(n, o) {
    for (var l = o + "Capture", d = []; n !== null; ) {
      var v = n, k = v.stateNode;
      v.tag === 5 && k !== null && (v = k, k = mt(n, l), k != null && d.unshift(Gs(n, k, v)), k = mt(n, o), k != null && d.push(Gs(n, k, v))), n = n.return;
    }
    return d;
  }
  function Ri(n) {
    if (n === null) return null;
    do
      n = n.return;
    while (n && n.tag !== 5);
    return n || null;
  }
  function Ig(n, o, l, d, v) {
    for (var k = o._reactName, P = []; l !== null && l !== d; ) {
      var W = l, Y = W.alternate, se = W.stateNode;
      if (Y !== null && Y === d) break;
      W.tag === 5 && se !== null && (W = se, v ? (Y = mt(l, k), Y != null && P.unshift(Gs(l, Y, W))) : v || (Y = mt(l, k), Y != null && P.push(Gs(l, Y, W)))), l = l.return;
    }
    P.length !== 0 && n.push({ event: o, listeners: P });
  }
  var kC = /\r\n?/g, _C = /\u0000|\uFFFD/g;
  function Tg(n) {
    return (typeof n == "string" ? n : "" + n).replace(kC, `
`).replace(_C, "");
  }
  function Cl(n, o, l) {
    if (o = Tg(o), Tg(n) !== o && l) throw Error(r(425));
  }
  function El() {
  }
  var Ad = null, zd = null;
  function Od(n, o) {
    return n === "textarea" || n === "noscript" || typeof o.children == "string" || typeof o.children == "number" || typeof o.dangerouslySetInnerHTML == "object" && o.dangerouslySetInnerHTML !== null && o.dangerouslySetInnerHTML.__html != null;
  }
  var Ld = typeof setTimeout == "function" ? setTimeout : void 0, SC = typeof clearTimeout == "function" ? clearTimeout : void 0, Dg = typeof Promise == "function" ? Promise : void 0, CC = typeof queueMicrotask == "function" ? queueMicrotask : typeof Dg < "u" ? function(n) {
    return Dg.resolve(null).then(n).catch(EC);
  } : Ld;
  function EC(n) {
    setTimeout(function() {
      throw n;
    });
  }
  function $d(n, o) {
    var l = o, d = 0;
    do {
      var v = l.nextSibling;
      if (n.removeChild(l), v && v.nodeType === 8) if (l = v.data, l === "/$") {
        if (d === 0) {
          n.removeChild(v), Os(o);
          return;
        }
        d--;
      } else l !== "$" && l !== "$?" && l !== "$!" || d++;
      l = v;
    } while (l);
    Os(o);
  }
  function Yr(n) {
    for (; n != null; n = n.nextSibling) {
      var o = n.nodeType;
      if (o === 1 || o === 3) break;
      if (o === 8) {
        if (o = n.data, o === "$" || o === "$!" || o === "$?") break;
        if (o === "/$") return null;
      }
    }
    return n;
  }
  function Ag(n) {
    n = n.previousSibling;
    for (var o = 0; n; ) {
      if (n.nodeType === 8) {
        var l = n.data;
        if (l === "$" || l === "$!" || l === "$?") {
          if (o === 0) return n;
          o--;
        } else l === "/$" && o++;
      }
      n = n.previousSibling;
    }
    return null;
  }
  var ji = Math.random().toString(36).slice(2), Xn = "__reactFiber$" + ji, Xs = "__reactProps$" + ji, pr = "__reactContainer$" + ji, Fd = "__reactEvents$" + ji, MC = "__reactListeners$" + ji, NC = "__reactHandles$" + ji;
  function Do(n) {
    var o = n[Xn];
    if (o) return o;
    for (var l = n.parentNode; l; ) {
      if (o = l[pr] || l[Xn]) {
        if (l = o.alternate, o.child !== null || l !== null && l.child !== null) for (n = Ag(n); n !== null; ) {
          if (l = n[Xn]) return l;
          n = Ag(n);
        }
        return o;
      }
      n = l, l = n.parentNode;
    }
    return null;
  }
  function Ks(n) {
    return n = n[Xn] || n[pr], !n || n.tag !== 5 && n.tag !== 6 && n.tag !== 13 && n.tag !== 3 ? null : n;
  }
  function Ii(n) {
    if (n.tag === 5 || n.tag === 6) return n.stateNode;
    throw Error(r(33));
  }
  function Ml(n) {
    return n[Xs] || null;
  }
  var Hd = [], Ti = -1;
  function Gr(n) {
    return { current: n };
  }
  function Je(n) {
    0 > Ti || (n.current = Hd[Ti], Hd[Ti] = null, Ti--);
  }
  function Ke(n, o) {
    Ti++, Hd[Ti] = n.current, n.current = o;
  }
  var Xr = {}, Lt = Gr(Xr), Gt = Gr(!1), Ao = Xr;
  function Di(n, o) {
    var l = n.type.contextTypes;
    if (!l) return Xr;
    var d = n.stateNode;
    if (d && d.__reactInternalMemoizedUnmaskedChildContext === o) return d.__reactInternalMemoizedMaskedChildContext;
    var v = {}, k;
    for (k in l) v[k] = o[k];
    return d && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = o, n.__reactInternalMemoizedMaskedChildContext = v), v;
  }
  function Xt(n) {
    return n = n.childContextTypes, n != null;
  }
  function Nl() {
    Je(Gt), Je(Lt);
  }
  function zg(n, o, l) {
    if (Lt.current !== Xr) throw Error(r(168));
    Ke(Lt, o), Ke(Gt, l);
  }
  function Og(n, o, l) {
    var d = n.stateNode;
    if (o = o.childContextTypes, typeof d.getChildContext != "function") return l;
    d = d.getChildContext();
    for (var v in d) if (!(v in o)) throw Error(r(108, ie(n) || "Unknown", v));
    return z({}, l, d);
  }
  function Pl(n) {
    return n = (n = n.stateNode) && n.__reactInternalMemoizedMergedChildContext || Xr, Ao = Lt.current, Ke(Lt, n), Ke(Gt, Gt.current), !0;
  }
  function Lg(n, o, l) {
    var d = n.stateNode;
    if (!d) throw Error(r(169));
    l ? (n = Og(n, o, Ao), d.__reactInternalMemoizedMergedChildContext = n, Je(Gt), Je(Lt), Ke(Lt, n)) : Je(Gt), Ke(Gt, l);
  }
  var hr = null, Rl = !1, Vd = !1;
  function $g(n) {
    hr === null ? hr = [n] : hr.push(n);
  }
  function PC(n) {
    Rl = !0, $g(n);
  }
  function Kr() {
    if (!Vd && hr !== null) {
      Vd = !0;
      var n = 0, o = Ge;
      try {
        var l = hr;
        for (Ge = 1; n < l.length; n++) {
          var d = l[n];
          do
            d = d(!0);
          while (d !== null);
        }
        hr = null, Rl = !1;
      } catch (v) {
        throw hr !== null && (hr = hr.slice(n + 1)), il(js, Kr), v;
      } finally {
        Ge = o, Vd = !1;
      }
    }
    return null;
  }
  var Ai = [], zi = 0, jl = null, Il = 0, xn = [], wn = 0, zo = null, mr = 1, gr = "";
  function Oo(n, o) {
    Ai[zi++] = Il, Ai[zi++] = jl, jl = n, Il = o;
  }
  function Fg(n, o, l) {
    xn[wn++] = mr, xn[wn++] = gr, xn[wn++] = zo, zo = n;
    var d = mr;
    n = gr;
    var v = 32 - on(d) - 1;
    d &= ~(1 << v), l += 1;
    var k = 32 - on(o) + v;
    if (30 < k) {
      var P = v - v % 5;
      k = (d & (1 << P) - 1).toString(32), d >>= P, v -= P, mr = 1 << 32 - on(o) + v | l << v | d, gr = k + n;
    } else mr = 1 << k | l << v | d, gr = n;
  }
  function Bd(n) {
    n.return !== null && (Oo(n, 1), Fg(n, 1, 0));
  }
  function Wd(n) {
    for (; n === jl; ) jl = Ai[--zi], Ai[zi] = null, Il = Ai[--zi], Ai[zi] = null;
    for (; n === zo; ) zo = xn[--wn], xn[wn] = null, gr = xn[--wn], xn[wn] = null, mr = xn[--wn], xn[wn] = null;
  }
  var an = null, ln = null, tt = !1, In = null;
  function Hg(n, o) {
    var l = Sn(5, null, null, 0);
    l.elementType = "DELETED", l.stateNode = o, l.return = n, o = n.deletions, o === null ? (n.deletions = [l], n.flags |= 16) : o.push(l);
  }
  function Vg(n, o) {
    switch (n.tag) {
      case 5:
        var l = n.type;
        return o = o.nodeType !== 1 || l.toLowerCase() !== o.nodeName.toLowerCase() ? null : o, o !== null ? (n.stateNode = o, an = n, ln = Yr(o.firstChild), !0) : !1;
      case 6:
        return o = n.pendingProps === "" || o.nodeType !== 3 ? null : o, o !== null ? (n.stateNode = o, an = n, ln = null, !0) : !1;
      case 13:
        return o = o.nodeType !== 8 ? null : o, o !== null ? (l = zo !== null ? { id: mr, overflow: gr } : null, n.memoizedState = { dehydrated: o, treeContext: l, retryLane: 1073741824 }, l = Sn(18, null, null, 0), l.stateNode = o, l.return = n, n.child = l, an = n, ln = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Ud(n) {
    return (n.mode & 1) !== 0 && (n.flags & 128) === 0;
  }
  function Yd(n) {
    if (tt) {
      var o = ln;
      if (o) {
        var l = o;
        if (!Vg(n, o)) {
          if (Ud(n)) throw Error(r(418));
          o = Yr(l.nextSibling);
          var d = an;
          o && Vg(n, o) ? Hg(d, l) : (n.flags = n.flags & -4097 | 2, tt = !1, an = n);
        }
      } else {
        if (Ud(n)) throw Error(r(418));
        n.flags = n.flags & -4097 | 2, tt = !1, an = n;
      }
    }
  }
  function Bg(n) {
    for (n = n.return; n !== null && n.tag !== 5 && n.tag !== 3 && n.tag !== 13; ) n = n.return;
    an = n;
  }
  function Tl(n) {
    if (n !== an) return !1;
    if (!tt) return Bg(n), tt = !0, !1;
    var o;
    if ((o = n.tag !== 3) && !(o = n.tag !== 5) && (o = n.type, o = o !== "head" && o !== "body" && !Od(n.type, n.memoizedProps)), o && (o = ln)) {
      if (Ud(n)) throw Wg(), Error(r(418));
      for (; o; ) Hg(n, o), o = Yr(o.nextSibling);
    }
    if (Bg(n), n.tag === 13) {
      if (n = n.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(r(317));
      e: {
        for (n = n.nextSibling, o = 0; n; ) {
          if (n.nodeType === 8) {
            var l = n.data;
            if (l === "/$") {
              if (o === 0) {
                ln = Yr(n.nextSibling);
                break e;
              }
              o--;
            } else l !== "$" && l !== "$!" && l !== "$?" || o++;
          }
          n = n.nextSibling;
        }
        ln = null;
      }
    } else ln = an ? Yr(n.stateNode.nextSibling) : null;
    return !0;
  }
  function Wg() {
    for (var n = ln; n; ) n = Yr(n.nextSibling);
  }
  function Oi() {
    ln = an = null, tt = !1;
  }
  function Gd(n) {
    In === null ? In = [n] : In.push(n);
  }
  var RC = M.ReactCurrentBatchConfig;
  function qs(n, o, l) {
    if (n = l.ref, n !== null && typeof n != "function" && typeof n != "object") {
      if (l._owner) {
        if (l = l._owner, l) {
          if (l.tag !== 1) throw Error(r(309));
          var d = l.stateNode;
        }
        if (!d) throw Error(r(147, n));
        var v = d, k = "" + n;
        return o !== null && o.ref !== null && typeof o.ref == "function" && o.ref._stringRef === k ? o.ref : (o = function(P) {
          var W = v.refs;
          P === null ? delete W[k] : W[k] = P;
        }, o._stringRef = k, o);
      }
      if (typeof n != "string") throw Error(r(284));
      if (!l._owner) throw Error(r(290, n));
    }
    return n;
  }
  function Dl(n, o) {
    throw n = Object.prototype.toString.call(o), Error(r(31, n === "[object Object]" ? "object with keys {" + Object.keys(o).join(", ") + "}" : n));
  }
  function Ug(n) {
    var o = n._init;
    return o(n._payload);
  }
  function Yg(n) {
    function o(ne, Z) {
      if (n) {
        var oe = ne.deletions;
        oe === null ? (ne.deletions = [Z], ne.flags |= 16) : oe.push(Z);
      }
    }
    function l(ne, Z) {
      if (!n) return null;
      for (; Z !== null; ) o(ne, Z), Z = Z.sibling;
      return null;
    }
    function d(ne, Z) {
      for (ne = /* @__PURE__ */ new Map(); Z !== null; ) Z.key !== null ? ne.set(Z.key, Z) : ne.set(Z.index, Z), Z = Z.sibling;
      return ne;
    }
    function v(ne, Z) {
      return ne = ro(ne, Z), ne.index = 0, ne.sibling = null, ne;
    }
    function k(ne, Z, oe) {
      return ne.index = oe, n ? (oe = ne.alternate, oe !== null ? (oe = oe.index, oe < Z ? (ne.flags |= 2, Z) : oe) : (ne.flags |= 2, Z)) : (ne.flags |= 1048576, Z);
    }
    function P(ne) {
      return n && ne.alternate === null && (ne.flags |= 2), ne;
    }
    function W(ne, Z, oe, ye) {
      return Z === null || Z.tag !== 6 ? (Z = $f(oe, ne.mode, ye), Z.return = ne, Z) : (Z = v(Z, oe), Z.return = ne, Z);
    }
    function Y(ne, Z, oe, ye) {
      var Me = oe.type;
      return Me === O ? de(ne, Z, oe.props.children, ye, oe.key) : Z !== null && (Z.elementType === Me || typeof Me == "object" && Me !== null && Me.$$typeof === F && Ug(Me) === Z.type) ? (ye = v(Z, oe.props), ye.ref = qs(ne, Z, oe), ye.return = ne, ye) : (ye = oc(oe.type, oe.key, oe.props, null, ne.mode, ye), ye.ref = qs(ne, Z, oe), ye.return = ne, ye);
    }
    function se(ne, Z, oe, ye) {
      return Z === null || Z.tag !== 4 || Z.stateNode.containerInfo !== oe.containerInfo || Z.stateNode.implementation !== oe.implementation ? (Z = Ff(oe, ne.mode, ye), Z.return = ne, Z) : (Z = v(Z, oe.children || []), Z.return = ne, Z);
    }
    function de(ne, Z, oe, ye, Me) {
      return Z === null || Z.tag !== 7 ? (Z = Uo(oe, ne.mode, ye, Me), Z.return = ne, Z) : (Z = v(Z, oe), Z.return = ne, Z);
    }
    function me(ne, Z, oe) {
      if (typeof Z == "string" && Z !== "" || typeof Z == "number") return Z = $f("" + Z, ne.mode, oe), Z.return = ne, Z;
      if (typeof Z == "object" && Z !== null) {
        switch (Z.$$typeof) {
          case A:
            return oe = oc(Z.type, Z.key, Z.props, null, ne.mode, oe), oe.ref = qs(ne, null, Z), oe.return = ne, oe;
          case j:
            return Z = Ff(Z, ne.mode, oe), Z.return = ne, Z;
          case F:
            var ye = Z._init;
            return me(ne, ye(Z._payload), oe);
        }
        if (at(Z) || $(Z)) return Z = Uo(Z, ne.mode, oe, null), Z.return = ne, Z;
        Dl(ne, Z);
      }
      return null;
    }
    function ue(ne, Z, oe, ye) {
      var Me = Z !== null ? Z.key : null;
      if (typeof oe == "string" && oe !== "" || typeof oe == "number") return Me !== null ? null : W(ne, Z, "" + oe, ye);
      if (typeof oe == "object" && oe !== null) {
        switch (oe.$$typeof) {
          case A:
            return oe.key === Me ? Y(ne, Z, oe, ye) : null;
          case j:
            return oe.key === Me ? se(ne, Z, oe, ye) : null;
          case F:
            return Me = oe._init, ue(
              ne,
              Z,
              Me(oe._payload),
              ye
            );
        }
        if (at(oe) || $(oe)) return Me !== null ? null : de(ne, Z, oe, ye, null);
        Dl(ne, oe);
      }
      return null;
    }
    function we(ne, Z, oe, ye, Me) {
      if (typeof ye == "string" && ye !== "" || typeof ye == "number") return ne = ne.get(oe) || null, W(Z, ne, "" + ye, Me);
      if (typeof ye == "object" && ye !== null) {
        switch (ye.$$typeof) {
          case A:
            return ne = ne.get(ye.key === null ? oe : ye.key) || null, Y(Z, ne, ye, Me);
          case j:
            return ne = ne.get(ye.key === null ? oe : ye.key) || null, se(Z, ne, ye, Me);
          case F:
            var Ie = ye._init;
            return we(ne, Z, oe, Ie(ye._payload), Me);
        }
        if (at(ye) || $(ye)) return ne = ne.get(oe) || null, de(Z, ne, ye, Me, null);
        Dl(Z, ye);
      }
      return null;
    }
    function Ce(ne, Z, oe, ye) {
      for (var Me = null, Ie = null, Te = Z, Ae = Z = 0, Et = null; Te !== null && Ae < oe.length; Ae++) {
        Te.index > Ae ? (Et = Te, Te = null) : Et = Te.sibling;
        var Ye = ue(ne, Te, oe[Ae], ye);
        if (Ye === null) {
          Te === null && (Te = Et);
          break;
        }
        n && Te && Ye.alternate === null && o(ne, Te), Z = k(Ye, Z, Ae), Ie === null ? Me = Ye : Ie.sibling = Ye, Ie = Ye, Te = Et;
      }
      if (Ae === oe.length) return l(ne, Te), tt && Oo(ne, Ae), Me;
      if (Te === null) {
        for (; Ae < oe.length; Ae++) Te = me(ne, oe[Ae], ye), Te !== null && (Z = k(Te, Z, Ae), Ie === null ? Me = Te : Ie.sibling = Te, Ie = Te);
        return tt && Oo(ne, Ae), Me;
      }
      for (Te = d(ne, Te); Ae < oe.length; Ae++) Et = we(Te, ne, Ae, oe[Ae], ye), Et !== null && (n && Et.alternate !== null && Te.delete(Et.key === null ? Ae : Et.key), Z = k(Et, Z, Ae), Ie === null ? Me = Et : Ie.sibling = Et, Ie = Et);
      return n && Te.forEach(function(oo) {
        return o(ne, oo);
      }), tt && Oo(ne, Ae), Me;
    }
    function Ee(ne, Z, oe, ye) {
      var Me = $(oe);
      if (typeof Me != "function") throw Error(r(150));
      if (oe = Me.call(oe), oe == null) throw Error(r(151));
      for (var Ie = Me = null, Te = Z, Ae = Z = 0, Et = null, Ye = oe.next(); Te !== null && !Ye.done; Ae++, Ye = oe.next()) {
        Te.index > Ae ? (Et = Te, Te = null) : Et = Te.sibling;
        var oo = ue(ne, Te, Ye.value, ye);
        if (oo === null) {
          Te === null && (Te = Et);
          break;
        }
        n && Te && oo.alternate === null && o(ne, Te), Z = k(oo, Z, Ae), Ie === null ? Me = oo : Ie.sibling = oo, Ie = oo, Te = Et;
      }
      if (Ye.done) return l(
        ne,
        Te
      ), tt && Oo(ne, Ae), Me;
      if (Te === null) {
        for (; !Ye.done; Ae++, Ye = oe.next()) Ye = me(ne, Ye.value, ye), Ye !== null && (Z = k(Ye, Z, Ae), Ie === null ? Me = Ye : Ie.sibling = Ye, Ie = Ye);
        return tt && Oo(ne, Ae), Me;
      }
      for (Te = d(ne, Te); !Ye.done; Ae++, Ye = oe.next()) Ye = we(Te, ne, Ae, Ye.value, ye), Ye !== null && (n && Ye.alternate !== null && Te.delete(Ye.key === null ? Ae : Ye.key), Z = k(Ye, Z, Ae), Ie === null ? Me = Ye : Ie.sibling = Ye, Ie = Ye);
      return n && Te.forEach(function(cE) {
        return o(ne, cE);
      }), tt && Oo(ne, Ae), Me;
    }
    function ct(ne, Z, oe, ye) {
      if (typeof oe == "object" && oe !== null && oe.type === O && oe.key === null && (oe = oe.props.children), typeof oe == "object" && oe !== null) {
        switch (oe.$$typeof) {
          case A:
            e: {
              for (var Me = oe.key, Ie = Z; Ie !== null; ) {
                if (Ie.key === Me) {
                  if (Me = oe.type, Me === O) {
                    if (Ie.tag === 7) {
                      l(ne, Ie.sibling), Z = v(Ie, oe.props.children), Z.return = ne, ne = Z;
                      break e;
                    }
                  } else if (Ie.elementType === Me || typeof Me == "object" && Me !== null && Me.$$typeof === F && Ug(Me) === Ie.type) {
                    l(ne, Ie.sibling), Z = v(Ie, oe.props), Z.ref = qs(ne, Ie, oe), Z.return = ne, ne = Z;
                    break e;
                  }
                  l(ne, Ie);
                  break;
                } else o(ne, Ie);
                Ie = Ie.sibling;
              }
              oe.type === O ? (Z = Uo(oe.props.children, ne.mode, ye, oe.key), Z.return = ne, ne = Z) : (ye = oc(oe.type, oe.key, oe.props, null, ne.mode, ye), ye.ref = qs(ne, Z, oe), ye.return = ne, ne = ye);
            }
            return P(ne);
          case j:
            e: {
              for (Ie = oe.key; Z !== null; ) {
                if (Z.key === Ie) if (Z.tag === 4 && Z.stateNode.containerInfo === oe.containerInfo && Z.stateNode.implementation === oe.implementation) {
                  l(ne, Z.sibling), Z = v(Z, oe.children || []), Z.return = ne, ne = Z;
                  break e;
                } else {
                  l(ne, Z);
                  break;
                }
                else o(ne, Z);
                Z = Z.sibling;
              }
              Z = Ff(oe, ne.mode, ye), Z.return = ne, ne = Z;
            }
            return P(ne);
          case F:
            return Ie = oe._init, ct(ne, Z, Ie(oe._payload), ye);
        }
        if (at(oe)) return Ce(ne, Z, oe, ye);
        if ($(oe)) return Ee(ne, Z, oe, ye);
        Dl(ne, oe);
      }
      return typeof oe == "string" && oe !== "" || typeof oe == "number" ? (oe = "" + oe, Z !== null && Z.tag === 6 ? (l(ne, Z.sibling), Z = v(Z, oe), Z.return = ne, ne = Z) : (l(ne, Z), Z = $f(oe, ne.mode, ye), Z.return = ne, ne = Z), P(ne)) : l(ne, Z);
    }
    return ct;
  }
  var Li = Yg(!0), Gg = Yg(!1), Al = Gr(null), zl = null, $i = null, Xd = null;
  function Kd() {
    Xd = $i = zl = null;
  }
  function qd(n) {
    var o = Al.current;
    Je(Al), n._currentValue = o;
  }
  function Qd(n, o, l) {
    for (; n !== null; ) {
      var d = n.alternate;
      if ((n.childLanes & o) !== o ? (n.childLanes |= o, d !== null && (d.childLanes |= o)) : d !== null && (d.childLanes & o) !== o && (d.childLanes |= o), n === l) break;
      n = n.return;
    }
  }
  function Fi(n, o) {
    zl = n, Xd = $i = null, n = n.dependencies, n !== null && n.firstContext !== null && ((n.lanes & o) !== 0 && (Kt = !0), n.firstContext = null);
  }
  function bn(n) {
    var o = n._currentValue;
    if (Xd !== n) if (n = { context: n, memoizedValue: o, next: null }, $i === null) {
      if (zl === null) throw Error(r(308));
      $i = n, zl.dependencies = { lanes: 0, firstContext: n };
    } else $i = $i.next = n;
    return o;
  }
  var Lo = null;
  function Zd(n) {
    Lo === null ? Lo = [n] : Lo.push(n);
  }
  function Xg(n, o, l, d) {
    var v = o.interleaved;
    return v === null ? (l.next = l, Zd(o)) : (l.next = v.next, v.next = l), o.interleaved = l, yr(n, d);
  }
  function yr(n, o) {
    n.lanes |= o;
    var l = n.alternate;
    for (l !== null && (l.lanes |= o), l = n, n = n.return; n !== null; ) n.childLanes |= o, l = n.alternate, l !== null && (l.childLanes |= o), l = n, n = n.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var qr = !1;
  function Jd(n) {
    n.updateQueue = { baseState: n.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Kg(n, o) {
    n = n.updateQueue, o.updateQueue === n && (o.updateQueue = { baseState: n.baseState, firstBaseUpdate: n.firstBaseUpdate, lastBaseUpdate: n.lastBaseUpdate, shared: n.shared, effects: n.effects });
  }
  function vr(n, o) {
    return { eventTime: n, lane: o, tag: 0, payload: null, callback: null, next: null };
  }
  function Qr(n, o, l) {
    var d = n.updateQueue;
    if (d === null) return null;
    if (d = d.shared, (Ue & 2) !== 0) {
      var v = d.pending;
      return v === null ? o.next = o : (o.next = v.next, v.next = o), d.pending = o, yr(n, l);
    }
    return v = d.interleaved, v === null ? (o.next = o, Zd(d)) : (o.next = v.next, v.next = o), d.interleaved = o, yr(n, l);
  }
  function Ol(n, o, l) {
    if (o = o.updateQueue, o !== null && (o = o.shared, (l & 4194240) !== 0)) {
      var d = o.lanes;
      d &= n.pendingLanes, l |= d, o.lanes = l, Si(n, l);
    }
  }
  function qg(n, o) {
    var l = n.updateQueue, d = n.alternate;
    if (d !== null && (d = d.updateQueue, l === d)) {
      var v = null, k = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var P = { eventTime: l.eventTime, lane: l.lane, tag: l.tag, payload: l.payload, callback: l.callback, next: null };
          k === null ? v = k = P : k = k.next = P, l = l.next;
        } while (l !== null);
        k === null ? v = k = o : k = k.next = o;
      } else v = k = o;
      l = { baseState: d.baseState, firstBaseUpdate: v, lastBaseUpdate: k, shared: d.shared, effects: d.effects }, n.updateQueue = l;
      return;
    }
    n = l.lastBaseUpdate, n === null ? l.firstBaseUpdate = o : n.next = o, l.lastBaseUpdate = o;
  }
  function Ll(n, o, l, d) {
    var v = n.updateQueue;
    qr = !1;
    var k = v.firstBaseUpdate, P = v.lastBaseUpdate, W = v.shared.pending;
    if (W !== null) {
      v.shared.pending = null;
      var Y = W, se = Y.next;
      Y.next = null, P === null ? k = se : P.next = se, P = Y;
      var de = n.alternate;
      de !== null && (de = de.updateQueue, W = de.lastBaseUpdate, W !== P && (W === null ? de.firstBaseUpdate = se : W.next = se, de.lastBaseUpdate = Y));
    }
    if (k !== null) {
      var me = v.baseState;
      P = 0, de = se = Y = null, W = k;
      do {
        var ue = W.lane, we = W.eventTime;
        if ((d & ue) === ue) {
          de !== null && (de = de.next = {
            eventTime: we,
            lane: 0,
            tag: W.tag,
            payload: W.payload,
            callback: W.callback,
            next: null
          });
          e: {
            var Ce = n, Ee = W;
            switch (ue = o, we = l, Ee.tag) {
              case 1:
                if (Ce = Ee.payload, typeof Ce == "function") {
                  me = Ce.call(we, me, ue);
                  break e;
                }
                me = Ce;
                break e;
              case 3:
                Ce.flags = Ce.flags & -65537 | 128;
              case 0:
                if (Ce = Ee.payload, ue = typeof Ce == "function" ? Ce.call(we, me, ue) : Ce, ue == null) break e;
                me = z({}, me, ue);
                break e;
              case 2:
                qr = !0;
            }
          }
          W.callback !== null && W.lane !== 0 && (n.flags |= 64, ue = v.effects, ue === null ? v.effects = [W] : ue.push(W));
        } else we = { eventTime: we, lane: ue, tag: W.tag, payload: W.payload, callback: W.callback, next: null }, de === null ? (se = de = we, Y = me) : de = de.next = we, P |= ue;
        if (W = W.next, W === null) {
          if (W = v.shared.pending, W === null) break;
          ue = W, W = ue.next, ue.next = null, v.lastBaseUpdate = ue, v.shared.pending = null;
        }
      } while (!0);
      if (de === null && (Y = me), v.baseState = Y, v.firstBaseUpdate = se, v.lastBaseUpdate = de, o = v.shared.interleaved, o !== null) {
        v = o;
        do
          P |= v.lane, v = v.next;
        while (v !== o);
      } else k === null && (v.shared.lanes = 0);
      Ho |= P, n.lanes = P, n.memoizedState = me;
    }
  }
  function Qg(n, o, l) {
    if (n = o.effects, o.effects = null, n !== null) for (o = 0; o < n.length; o++) {
      var d = n[o], v = d.callback;
      if (v !== null) {
        if (d.callback = null, d = l, typeof v != "function") throw Error(r(191, v));
        v.call(d);
      }
    }
  }
  var Qs = {}, Kn = Gr(Qs), Zs = Gr(Qs), Js = Gr(Qs);
  function $o(n) {
    if (n === Qs) throw Error(r(174));
    return n;
  }
  function ef(n, o) {
    switch (Ke(Js, o), Ke(Zs, n), Ke(Kn, Qs), n = o.nodeType, n) {
      case 9:
      case 11:
        o = (o = o.documentElement) ? o.namespaceURI : Vt(null, "");
        break;
      default:
        n = n === 8 ? o.parentNode : o, o = n.namespaceURI || null, n = n.tagName, o = Vt(o, n);
    }
    Je(Kn), Ke(Kn, o);
  }
  function Hi() {
    Je(Kn), Je(Zs), Je(Js);
  }
  function Zg(n) {
    $o(Js.current);
    var o = $o(Kn.current), l = Vt(o, n.type);
    o !== l && (Ke(Zs, n), Ke(Kn, l));
  }
  function tf(n) {
    Zs.current === n && (Je(Kn), Je(Zs));
  }
  var rt = Gr(0);
  function $l(n) {
    for (var o = n; o !== null; ) {
      if (o.tag === 13) {
        var l = o.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || l.data === "$?" || l.data === "$!")) return o;
      } else if (o.tag === 19 && o.memoizedProps.revealOrder !== void 0) {
        if ((o.flags & 128) !== 0) return o;
      } else if (o.child !== null) {
        o.child.return = o, o = o.child;
        continue;
      }
      if (o === n) break;
      for (; o.sibling === null; ) {
        if (o.return === null || o.return === n) return null;
        o = o.return;
      }
      o.sibling.return = o.return, o = o.sibling;
    }
    return null;
  }
  var nf = [];
  function rf() {
    for (var n = 0; n < nf.length; n++) nf[n]._workInProgressVersionPrimary = null;
    nf.length = 0;
  }
  var Fl = M.ReactCurrentDispatcher, of = M.ReactCurrentBatchConfig, Fo = 0, ot = null, gt = null, St = null, Hl = !1, ea = !1, ta = 0, jC = 0;
  function $t() {
    throw Error(r(321));
  }
  function sf(n, o) {
    if (o === null) return !1;
    for (var l = 0; l < o.length && l < n.length; l++) if (!jn(n[l], o[l])) return !1;
    return !0;
  }
  function af(n, o, l, d, v, k) {
    if (Fo = k, ot = o, o.memoizedState = null, o.updateQueue = null, o.lanes = 0, Fl.current = n === null || n.memoizedState === null ? AC : zC, n = l(d, v), ea) {
      k = 0;
      do {
        if (ea = !1, ta = 0, 25 <= k) throw Error(r(301));
        k += 1, St = gt = null, o.updateQueue = null, Fl.current = OC, n = l(d, v);
      } while (ea);
    }
    if (Fl.current = Wl, o = gt !== null && gt.next !== null, Fo = 0, St = gt = ot = null, Hl = !1, o) throw Error(r(300));
    return n;
  }
  function lf() {
    var n = ta !== 0;
    return ta = 0, n;
  }
  function qn() {
    var n = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return St === null ? ot.memoizedState = St = n : St = St.next = n, St;
  }
  function kn() {
    if (gt === null) {
      var n = ot.alternate;
      n = n !== null ? n.memoizedState : null;
    } else n = gt.next;
    var o = St === null ? ot.memoizedState : St.next;
    if (o !== null) St = o, gt = n;
    else {
      if (n === null) throw Error(r(310));
      gt = n, n = { memoizedState: gt.memoizedState, baseState: gt.baseState, baseQueue: gt.baseQueue, queue: gt.queue, next: null }, St === null ? ot.memoizedState = St = n : St = St.next = n;
    }
    return St;
  }
  function na(n, o) {
    return typeof o == "function" ? o(n) : o;
  }
  function cf(n) {
    var o = kn(), l = o.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = n;
    var d = gt, v = d.baseQueue, k = l.pending;
    if (k !== null) {
      if (v !== null) {
        var P = v.next;
        v.next = k.next, k.next = P;
      }
      d.baseQueue = v = k, l.pending = null;
    }
    if (v !== null) {
      k = v.next, d = d.baseState;
      var W = P = null, Y = null, se = k;
      do {
        var de = se.lane;
        if ((Fo & de) === de) Y !== null && (Y = Y.next = { lane: 0, action: se.action, hasEagerState: se.hasEagerState, eagerState: se.eagerState, next: null }), d = se.hasEagerState ? se.eagerState : n(d, se.action);
        else {
          var me = {
            lane: de,
            action: se.action,
            hasEagerState: se.hasEagerState,
            eagerState: se.eagerState,
            next: null
          };
          Y === null ? (W = Y = me, P = d) : Y = Y.next = me, ot.lanes |= de, Ho |= de;
        }
        se = se.next;
      } while (se !== null && se !== k);
      Y === null ? P = d : Y.next = W, jn(d, o.memoizedState) || (Kt = !0), o.memoizedState = d, o.baseState = P, o.baseQueue = Y, l.lastRenderedState = d;
    }
    if (n = l.interleaved, n !== null) {
      v = n;
      do
        k = v.lane, ot.lanes |= k, Ho |= k, v = v.next;
      while (v !== n);
    } else v === null && (l.lanes = 0);
    return [o.memoizedState, l.dispatch];
  }
  function uf(n) {
    var o = kn(), l = o.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = n;
    var d = l.dispatch, v = l.pending, k = o.memoizedState;
    if (v !== null) {
      l.pending = null;
      var P = v = v.next;
      do
        k = n(k, P.action), P = P.next;
      while (P !== v);
      jn(k, o.memoizedState) || (Kt = !0), o.memoizedState = k, o.baseQueue === null && (o.baseState = k), l.lastRenderedState = k;
    }
    return [k, d];
  }
  function Jg() {
  }
  function e0(n, o) {
    var l = ot, d = kn(), v = o(), k = !jn(d.memoizedState, v);
    if (k && (d.memoizedState = v, Kt = !0), d = d.queue, df(r0.bind(null, l, d, n), [n]), d.getSnapshot !== o || k || St !== null && St.memoizedState.tag & 1) {
      if (l.flags |= 2048, ra(9, n0.bind(null, l, d, v, o), void 0, null), Ct === null) throw Error(r(349));
      (Fo & 30) !== 0 || t0(l, o, v);
    }
    return v;
  }
  function t0(n, o, l) {
    n.flags |= 16384, n = { getSnapshot: o, value: l }, o = ot.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, ot.updateQueue = o, o.stores = [n]) : (l = o.stores, l === null ? o.stores = [n] : l.push(n));
  }
  function n0(n, o, l, d) {
    o.value = l, o.getSnapshot = d, o0(o) && i0(n);
  }
  function r0(n, o, l) {
    return l(function() {
      o0(o) && i0(n);
    });
  }
  function o0(n) {
    var o = n.getSnapshot;
    n = n.value;
    try {
      var l = o();
      return !jn(n, l);
    } catch {
      return !0;
    }
  }
  function i0(n) {
    var o = yr(n, 1);
    o !== null && zn(o, n, 1, -1);
  }
  function s0(n) {
    var o = qn();
    return typeof n == "function" && (n = n()), o.memoizedState = o.baseState = n, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: na, lastRenderedState: n }, o.queue = n, n = n.dispatch = DC.bind(null, ot, n), [o.memoizedState, n];
  }
  function ra(n, o, l, d) {
    return n = { tag: n, create: o, destroy: l, deps: d, next: null }, o = ot.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, ot.updateQueue = o, o.lastEffect = n.next = n) : (l = o.lastEffect, l === null ? o.lastEffect = n.next = n : (d = l.next, l.next = n, n.next = d, o.lastEffect = n)), n;
  }
  function a0() {
    return kn().memoizedState;
  }
  function Vl(n, o, l, d) {
    var v = qn();
    ot.flags |= n, v.memoizedState = ra(1 | o, l, void 0, d === void 0 ? null : d);
  }
  function Bl(n, o, l, d) {
    var v = kn();
    d = d === void 0 ? null : d;
    var k = void 0;
    if (gt !== null) {
      var P = gt.memoizedState;
      if (k = P.destroy, d !== null && sf(d, P.deps)) {
        v.memoizedState = ra(o, l, k, d);
        return;
      }
    }
    ot.flags |= n, v.memoizedState = ra(1 | o, l, k, d);
  }
  function l0(n, o) {
    return Vl(8390656, 8, n, o);
  }
  function df(n, o) {
    return Bl(2048, 8, n, o);
  }
  function c0(n, o) {
    return Bl(4, 2, n, o);
  }
  function u0(n, o) {
    return Bl(4, 4, n, o);
  }
  function d0(n, o) {
    if (typeof o == "function") return n = n(), o(n), function() {
      o(null);
    };
    if (o != null) return n = n(), o.current = n, function() {
      o.current = null;
    };
  }
  function f0(n, o, l) {
    return l = l != null ? l.concat([n]) : null, Bl(4, 4, d0.bind(null, o, n), l);
  }
  function ff() {
  }
  function p0(n, o) {
    var l = kn();
    o = o === void 0 ? null : o;
    var d = l.memoizedState;
    return d !== null && o !== null && sf(o, d[1]) ? d[0] : (l.memoizedState = [n, o], n);
  }
  function h0(n, o) {
    var l = kn();
    o = o === void 0 ? null : o;
    var d = l.memoizedState;
    return d !== null && o !== null && sf(o, d[1]) ? d[0] : (n = n(), l.memoizedState = [n, o], n);
  }
  function m0(n, o, l) {
    return (Fo & 21) === 0 ? (n.baseState && (n.baseState = !1, Kt = !0), n.memoizedState = l) : (jn(l, o) || (l = dl(), ot.lanes |= l, Ho |= l, n.baseState = !0), o);
  }
  function IC(n, o) {
    var l = Ge;
    Ge = l !== 0 && 4 > l ? l : 4, n(!0);
    var d = of.transition;
    of.transition = {};
    try {
      n(!1), o();
    } finally {
      Ge = l, of.transition = d;
    }
  }
  function g0() {
    return kn().memoizedState;
  }
  function TC(n, o, l) {
    var d = to(n);
    if (l = { lane: d, action: l, hasEagerState: !1, eagerState: null, next: null }, y0(n)) v0(o, l);
    else if (l = Xg(n, o, l, d), l !== null) {
      var v = Wt();
      zn(l, n, d, v), x0(l, o, d);
    }
  }
  function DC(n, o, l) {
    var d = to(n), v = { lane: d, action: l, hasEagerState: !1, eagerState: null, next: null };
    if (y0(n)) v0(o, v);
    else {
      var k = n.alternate;
      if (n.lanes === 0 && (k === null || k.lanes === 0) && (k = o.lastRenderedReducer, k !== null)) try {
        var P = o.lastRenderedState, W = k(P, l);
        if (v.hasEagerState = !0, v.eagerState = W, jn(W, P)) {
          var Y = o.interleaved;
          Y === null ? (v.next = v, Zd(o)) : (v.next = Y.next, Y.next = v), o.interleaved = v;
          return;
        }
      } catch {
      } finally {
      }
      l = Xg(n, o, v, d), l !== null && (v = Wt(), zn(l, n, d, v), x0(l, o, d));
    }
  }
  function y0(n) {
    var o = n.alternate;
    return n === ot || o !== null && o === ot;
  }
  function v0(n, o) {
    ea = Hl = !0;
    var l = n.pending;
    l === null ? o.next = o : (o.next = l.next, l.next = o), n.pending = o;
  }
  function x0(n, o, l) {
    if ((l & 4194240) !== 0) {
      var d = o.lanes;
      d &= n.pendingLanes, l |= d, o.lanes = l, Si(n, l);
    }
  }
  var Wl = { readContext: bn, useCallback: $t, useContext: $t, useEffect: $t, useImperativeHandle: $t, useInsertionEffect: $t, useLayoutEffect: $t, useMemo: $t, useReducer: $t, useRef: $t, useState: $t, useDebugValue: $t, useDeferredValue: $t, useTransition: $t, useMutableSource: $t, useSyncExternalStore: $t, useId: $t, unstable_isNewReconciler: !1 }, AC = { readContext: bn, useCallback: function(n, o) {
    return qn().memoizedState = [n, o === void 0 ? null : o], n;
  }, useContext: bn, useEffect: l0, useImperativeHandle: function(n, o, l) {
    return l = l != null ? l.concat([n]) : null, Vl(
      4194308,
      4,
      d0.bind(null, o, n),
      l
    );
  }, useLayoutEffect: function(n, o) {
    return Vl(4194308, 4, n, o);
  }, useInsertionEffect: function(n, o) {
    return Vl(4, 2, n, o);
  }, useMemo: function(n, o) {
    var l = qn();
    return o = o === void 0 ? null : o, n = n(), l.memoizedState = [n, o], n;
  }, useReducer: function(n, o, l) {
    var d = qn();
    return o = l !== void 0 ? l(o) : o, d.memoizedState = d.baseState = o, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: n, lastRenderedState: o }, d.queue = n, n = n.dispatch = TC.bind(null, ot, n), [d.memoizedState, n];
  }, useRef: function(n) {
    var o = qn();
    return n = { current: n }, o.memoizedState = n;
  }, useState: s0, useDebugValue: ff, useDeferredValue: function(n) {
    return qn().memoizedState = n;
  }, useTransition: function() {
    var n = s0(!1), o = n[0];
    return n = IC.bind(null, n[1]), qn().memoizedState = n, [o, n];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(n, o, l) {
    var d = ot, v = qn();
    if (tt) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else {
      if (l = o(), Ct === null) throw Error(r(349));
      (Fo & 30) !== 0 || t0(d, o, l);
    }
    v.memoizedState = l;
    var k = { value: l, getSnapshot: o };
    return v.queue = k, l0(r0.bind(
      null,
      d,
      k,
      n
    ), [n]), d.flags |= 2048, ra(9, n0.bind(null, d, k, l, o), void 0, null), l;
  }, useId: function() {
    var n = qn(), o = Ct.identifierPrefix;
    if (tt) {
      var l = gr, d = mr;
      l = (d & ~(1 << 32 - on(d) - 1)).toString(32) + l, o = ":" + o + "R" + l, l = ta++, 0 < l && (o += "H" + l.toString(32)), o += ":";
    } else l = jC++, o = ":" + o + "r" + l.toString(32) + ":";
    return n.memoizedState = o;
  }, unstable_isNewReconciler: !1 }, zC = {
    readContext: bn,
    useCallback: p0,
    useContext: bn,
    useEffect: df,
    useImperativeHandle: f0,
    useInsertionEffect: c0,
    useLayoutEffect: u0,
    useMemo: h0,
    useReducer: cf,
    useRef: a0,
    useState: function() {
      return cf(na);
    },
    useDebugValue: ff,
    useDeferredValue: function(n) {
      var o = kn();
      return m0(o, gt.memoizedState, n);
    },
    useTransition: function() {
      var n = cf(na)[0], o = kn().memoizedState;
      return [n, o];
    },
    useMutableSource: Jg,
    useSyncExternalStore: e0,
    useId: g0,
    unstable_isNewReconciler: !1
  }, OC = { readContext: bn, useCallback: p0, useContext: bn, useEffect: df, useImperativeHandle: f0, useInsertionEffect: c0, useLayoutEffect: u0, useMemo: h0, useReducer: uf, useRef: a0, useState: function() {
    return uf(na);
  }, useDebugValue: ff, useDeferredValue: function(n) {
    var o = kn();
    return gt === null ? o.memoizedState = n : m0(o, gt.memoizedState, n);
  }, useTransition: function() {
    var n = uf(na)[0], o = kn().memoizedState;
    return [n, o];
  }, useMutableSource: Jg, useSyncExternalStore: e0, useId: g0, unstable_isNewReconciler: !1 };
  function Tn(n, o) {
    if (n && n.defaultProps) {
      o = z({}, o), n = n.defaultProps;
      for (var l in n) o[l] === void 0 && (o[l] = n[l]);
      return o;
    }
    return o;
  }
  function pf(n, o, l, d) {
    o = n.memoizedState, l = l(d, o), l = l == null ? o : z({}, o, l), n.memoizedState = l, n.lanes === 0 && (n.updateQueue.baseState = l);
  }
  var Ul = { isMounted: function(n) {
    return (n = n._reactInternals) ? Gn(n) === n : !1;
  }, enqueueSetState: function(n, o, l) {
    n = n._reactInternals;
    var d = Wt(), v = to(n), k = vr(d, v);
    k.payload = o, l != null && (k.callback = l), o = Qr(n, k, v), o !== null && (zn(o, n, v, d), Ol(o, n, v));
  }, enqueueReplaceState: function(n, o, l) {
    n = n._reactInternals;
    var d = Wt(), v = to(n), k = vr(d, v);
    k.tag = 1, k.payload = o, l != null && (k.callback = l), o = Qr(n, k, v), o !== null && (zn(o, n, v, d), Ol(o, n, v));
  }, enqueueForceUpdate: function(n, o) {
    n = n._reactInternals;
    var l = Wt(), d = to(n), v = vr(l, d);
    v.tag = 2, o != null && (v.callback = o), o = Qr(n, v, d), o !== null && (zn(o, n, d, l), Ol(o, n, d));
  } };
  function w0(n, o, l, d, v, k, P) {
    return n = n.stateNode, typeof n.shouldComponentUpdate == "function" ? n.shouldComponentUpdate(d, k, P) : o.prototype && o.prototype.isPureReactComponent ? !Bs(l, d) || !Bs(v, k) : !0;
  }
  function b0(n, o, l) {
    var d = !1, v = Xr, k = o.contextType;
    return typeof k == "object" && k !== null ? k = bn(k) : (v = Xt(o) ? Ao : Lt.current, d = o.contextTypes, k = (d = d != null) ? Di(n, v) : Xr), o = new o(l, k), n.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = Ul, n.stateNode = o, o._reactInternals = n, d && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = v, n.__reactInternalMemoizedMaskedChildContext = k), o;
  }
  function k0(n, o, l, d) {
    n = o.state, typeof o.componentWillReceiveProps == "function" && o.componentWillReceiveProps(l, d), typeof o.UNSAFE_componentWillReceiveProps == "function" && o.UNSAFE_componentWillReceiveProps(l, d), o.state !== n && Ul.enqueueReplaceState(o, o.state, null);
  }
  function hf(n, o, l, d) {
    var v = n.stateNode;
    v.props = l, v.state = n.memoizedState, v.refs = {}, Jd(n);
    var k = o.contextType;
    typeof k == "object" && k !== null ? v.context = bn(k) : (k = Xt(o) ? Ao : Lt.current, v.context = Di(n, k)), v.state = n.memoizedState, k = o.getDerivedStateFromProps, typeof k == "function" && (pf(n, o, k, l), v.state = n.memoizedState), typeof o.getDerivedStateFromProps == "function" || typeof v.getSnapshotBeforeUpdate == "function" || typeof v.UNSAFE_componentWillMount != "function" && typeof v.componentWillMount != "function" || (o = v.state, typeof v.componentWillMount == "function" && v.componentWillMount(), typeof v.UNSAFE_componentWillMount == "function" && v.UNSAFE_componentWillMount(), o !== v.state && Ul.enqueueReplaceState(v, v.state, null), Ll(n, l, v, d), v.state = n.memoizedState), typeof v.componentDidMount == "function" && (n.flags |= 4194308);
  }
  function Vi(n, o) {
    try {
      var l = "", d = o;
      do
        l += J(d), d = d.return;
      while (d);
      var v = l;
    } catch (k) {
      v = `
Error generating stack: ` + k.message + `
` + k.stack;
    }
    return { value: n, source: o, stack: v, digest: null };
  }
  function mf(n, o, l) {
    return { value: n, source: null, stack: l ?? null, digest: o ?? null };
  }
  function gf(n, o) {
    try {
      console.error(o.value);
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  var LC = typeof WeakMap == "function" ? WeakMap : Map;
  function _0(n, o, l) {
    l = vr(-1, l), l.tag = 3, l.payload = { element: null };
    var d = o.value;
    return l.callback = function() {
      Zl || (Zl = !0, jf = d), gf(n, o);
    }, l;
  }
  function S0(n, o, l) {
    l = vr(-1, l), l.tag = 3;
    var d = n.type.getDerivedStateFromError;
    if (typeof d == "function") {
      var v = o.value;
      l.payload = function() {
        return d(v);
      }, l.callback = function() {
        gf(n, o);
      };
    }
    var k = n.stateNode;
    return k !== null && typeof k.componentDidCatch == "function" && (l.callback = function() {
      gf(n, o), typeof d != "function" && (Jr === null ? Jr = /* @__PURE__ */ new Set([this]) : Jr.add(this));
      var P = o.stack;
      this.componentDidCatch(o.value, { componentStack: P !== null ? P : "" });
    }), l;
  }
  function C0(n, o, l) {
    var d = n.pingCache;
    if (d === null) {
      d = n.pingCache = new LC();
      var v = /* @__PURE__ */ new Set();
      d.set(o, v);
    } else v = d.get(o), v === void 0 && (v = /* @__PURE__ */ new Set(), d.set(o, v));
    v.has(l) || (v.add(l), n = ZC.bind(null, n, o, l), o.then(n, n));
  }
  function E0(n) {
    do {
      var o;
      if ((o = n.tag === 13) && (o = n.memoizedState, o = o !== null ? o.dehydrated !== null : !0), o) return n;
      n = n.return;
    } while (n !== null);
    return null;
  }
  function M0(n, o, l, d, v) {
    return (n.mode & 1) === 0 ? (n === o ? n.flags |= 65536 : (n.flags |= 128, l.flags |= 131072, l.flags &= -52805, l.tag === 1 && (l.alternate === null ? l.tag = 17 : (o = vr(-1, 1), o.tag = 2, Qr(l, o, 1))), l.lanes |= 1), n) : (n.flags |= 65536, n.lanes = v, n);
  }
  var $C = M.ReactCurrentOwner, Kt = !1;
  function Bt(n, o, l, d) {
    o.child = n === null ? Gg(o, null, l, d) : Li(o, n.child, l, d);
  }
  function N0(n, o, l, d, v) {
    l = l.render;
    var k = o.ref;
    return Fi(o, v), d = af(n, o, l, d, k, v), l = lf(), n !== null && !Kt ? (o.updateQueue = n.updateQueue, o.flags &= -2053, n.lanes &= ~v, xr(n, o, v)) : (tt && l && Bd(o), o.flags |= 1, Bt(n, o, d, v), o.child);
  }
  function P0(n, o, l, d, v) {
    if (n === null) {
      var k = l.type;
      return typeof k == "function" && !Lf(k) && k.defaultProps === void 0 && l.compare === null && l.defaultProps === void 0 ? (o.tag = 15, o.type = k, R0(n, o, k, d, v)) : (n = oc(l.type, null, d, o, o.mode, v), n.ref = o.ref, n.return = o, o.child = n);
    }
    if (k = n.child, (n.lanes & v) === 0) {
      var P = k.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Bs, l(P, d) && n.ref === o.ref) return xr(n, o, v);
    }
    return o.flags |= 1, n = ro(k, d), n.ref = o.ref, n.return = o, o.child = n;
  }
  function R0(n, o, l, d, v) {
    if (n !== null) {
      var k = n.memoizedProps;
      if (Bs(k, d) && n.ref === o.ref) if (Kt = !1, o.pendingProps = d = k, (n.lanes & v) !== 0) (n.flags & 131072) !== 0 && (Kt = !0);
      else return o.lanes = n.lanes, xr(n, o, v);
    }
    return yf(n, o, l, d, v);
  }
  function j0(n, o, l) {
    var d = o.pendingProps, v = d.children, k = n !== null ? n.memoizedState : null;
    if (d.mode === "hidden") if ((o.mode & 1) === 0) o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Ke(Wi, cn), cn |= l;
    else {
      if ((l & 1073741824) === 0) return n = k !== null ? k.baseLanes | l : l, o.lanes = o.childLanes = 1073741824, o.memoizedState = { baseLanes: n, cachePool: null, transitions: null }, o.updateQueue = null, Ke(Wi, cn), cn |= n, null;
      o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, d = k !== null ? k.baseLanes : l, Ke(Wi, cn), cn |= d;
    }
    else k !== null ? (d = k.baseLanes | l, o.memoizedState = null) : d = l, Ke(Wi, cn), cn |= d;
    return Bt(n, o, v, l), o.child;
  }
  function I0(n, o) {
    var l = o.ref;
    (n === null && l !== null || n !== null && n.ref !== l) && (o.flags |= 512, o.flags |= 2097152);
  }
  function yf(n, o, l, d, v) {
    var k = Xt(l) ? Ao : Lt.current;
    return k = Di(o, k), Fi(o, v), l = af(n, o, l, d, k, v), d = lf(), n !== null && !Kt ? (o.updateQueue = n.updateQueue, o.flags &= -2053, n.lanes &= ~v, xr(n, o, v)) : (tt && d && Bd(o), o.flags |= 1, Bt(n, o, l, v), o.child);
  }
  function T0(n, o, l, d, v) {
    if (Xt(l)) {
      var k = !0;
      Pl(o);
    } else k = !1;
    if (Fi(o, v), o.stateNode === null) Gl(n, o), b0(o, l, d), hf(o, l, d, v), d = !0;
    else if (n === null) {
      var P = o.stateNode, W = o.memoizedProps;
      P.props = W;
      var Y = P.context, se = l.contextType;
      typeof se == "object" && se !== null ? se = bn(se) : (se = Xt(l) ? Ao : Lt.current, se = Di(o, se));
      var de = l.getDerivedStateFromProps, me = typeof de == "function" || typeof P.getSnapshotBeforeUpdate == "function";
      me || typeof P.UNSAFE_componentWillReceiveProps != "function" && typeof P.componentWillReceiveProps != "function" || (W !== d || Y !== se) && k0(o, P, d, se), qr = !1;
      var ue = o.memoizedState;
      P.state = ue, Ll(o, d, P, v), Y = o.memoizedState, W !== d || ue !== Y || Gt.current || qr ? (typeof de == "function" && (pf(o, l, de, d), Y = o.memoizedState), (W = qr || w0(o, l, W, d, ue, Y, se)) ? (me || typeof P.UNSAFE_componentWillMount != "function" && typeof P.componentWillMount != "function" || (typeof P.componentWillMount == "function" && P.componentWillMount(), typeof P.UNSAFE_componentWillMount == "function" && P.UNSAFE_componentWillMount()), typeof P.componentDidMount == "function" && (o.flags |= 4194308)) : (typeof P.componentDidMount == "function" && (o.flags |= 4194308), o.memoizedProps = d, o.memoizedState = Y), P.props = d, P.state = Y, P.context = se, d = W) : (typeof P.componentDidMount == "function" && (o.flags |= 4194308), d = !1);
    } else {
      P = o.stateNode, Kg(n, o), W = o.memoizedProps, se = o.type === o.elementType ? W : Tn(o.type, W), P.props = se, me = o.pendingProps, ue = P.context, Y = l.contextType, typeof Y == "object" && Y !== null ? Y = bn(Y) : (Y = Xt(l) ? Ao : Lt.current, Y = Di(o, Y));
      var we = l.getDerivedStateFromProps;
      (de = typeof we == "function" || typeof P.getSnapshotBeforeUpdate == "function") || typeof P.UNSAFE_componentWillReceiveProps != "function" && typeof P.componentWillReceiveProps != "function" || (W !== me || ue !== Y) && k0(o, P, d, Y), qr = !1, ue = o.memoizedState, P.state = ue, Ll(o, d, P, v);
      var Ce = o.memoizedState;
      W !== me || ue !== Ce || Gt.current || qr ? (typeof we == "function" && (pf(o, l, we, d), Ce = o.memoizedState), (se = qr || w0(o, l, se, d, ue, Ce, Y) || !1) ? (de || typeof P.UNSAFE_componentWillUpdate != "function" && typeof P.componentWillUpdate != "function" || (typeof P.componentWillUpdate == "function" && P.componentWillUpdate(d, Ce, Y), typeof P.UNSAFE_componentWillUpdate == "function" && P.UNSAFE_componentWillUpdate(d, Ce, Y)), typeof P.componentDidUpdate == "function" && (o.flags |= 4), typeof P.getSnapshotBeforeUpdate == "function" && (o.flags |= 1024)) : (typeof P.componentDidUpdate != "function" || W === n.memoizedProps && ue === n.memoizedState || (o.flags |= 4), typeof P.getSnapshotBeforeUpdate != "function" || W === n.memoizedProps && ue === n.memoizedState || (o.flags |= 1024), o.memoizedProps = d, o.memoizedState = Ce), P.props = d, P.state = Ce, P.context = Y, d = se) : (typeof P.componentDidUpdate != "function" || W === n.memoizedProps && ue === n.memoizedState || (o.flags |= 4), typeof P.getSnapshotBeforeUpdate != "function" || W === n.memoizedProps && ue === n.memoizedState || (o.flags |= 1024), d = !1);
    }
    return vf(n, o, l, d, k, v);
  }
  function vf(n, o, l, d, v, k) {
    I0(n, o);
    var P = (o.flags & 128) !== 0;
    if (!d && !P) return v && Lg(o, l, !1), xr(n, o, k);
    d = o.stateNode, $C.current = o;
    var W = P && typeof l.getDerivedStateFromError != "function" ? null : d.render();
    return o.flags |= 1, n !== null && P ? (o.child = Li(o, n.child, null, k), o.child = Li(o, null, W, k)) : Bt(n, o, W, k), o.memoizedState = d.state, v && Lg(o, l, !0), o.child;
  }
  function D0(n) {
    var o = n.stateNode;
    o.pendingContext ? zg(n, o.pendingContext, o.pendingContext !== o.context) : o.context && zg(n, o.context, !1), ef(n, o.containerInfo);
  }
  function A0(n, o, l, d, v) {
    return Oi(), Gd(v), o.flags |= 256, Bt(n, o, l, d), o.child;
  }
  var xf = { dehydrated: null, treeContext: null, retryLane: 0 };
  function wf(n) {
    return { baseLanes: n, cachePool: null, transitions: null };
  }
  function z0(n, o, l) {
    var d = o.pendingProps, v = rt.current, k = !1, P = (o.flags & 128) !== 0, W;
    if ((W = P) || (W = n !== null && n.memoizedState === null ? !1 : (v & 2) !== 0), W ? (k = !0, o.flags &= -129) : (n === null || n.memoizedState !== null) && (v |= 1), Ke(rt, v & 1), n === null)
      return Yd(o), n = o.memoizedState, n !== null && (n = n.dehydrated, n !== null) ? ((o.mode & 1) === 0 ? o.lanes = 1 : n.data === "$!" ? o.lanes = 8 : o.lanes = 1073741824, null) : (P = d.children, n = d.fallback, k ? (d = o.mode, k = o.child, P = { mode: "hidden", children: P }, (d & 1) === 0 && k !== null ? (k.childLanes = 0, k.pendingProps = P) : k = ic(P, d, 0, null), n = Uo(n, d, l, null), k.return = o, n.return = o, k.sibling = n, o.child = k, o.child.memoizedState = wf(l), o.memoizedState = xf, n) : bf(o, P));
    if (v = n.memoizedState, v !== null && (W = v.dehydrated, W !== null)) return FC(n, o, P, d, W, v, l);
    if (k) {
      k = d.fallback, P = o.mode, v = n.child, W = v.sibling;
      var Y = { mode: "hidden", children: d.children };
      return (P & 1) === 0 && o.child !== v ? (d = o.child, d.childLanes = 0, d.pendingProps = Y, o.deletions = null) : (d = ro(v, Y), d.subtreeFlags = v.subtreeFlags & 14680064), W !== null ? k = ro(W, k) : (k = Uo(k, P, l, null), k.flags |= 2), k.return = o, d.return = o, d.sibling = k, o.child = d, d = k, k = o.child, P = n.child.memoizedState, P = P === null ? wf(l) : { baseLanes: P.baseLanes | l, cachePool: null, transitions: P.transitions }, k.memoizedState = P, k.childLanes = n.childLanes & ~l, o.memoizedState = xf, d;
    }
    return k = n.child, n = k.sibling, d = ro(k, { mode: "visible", children: d.children }), (o.mode & 1) === 0 && (d.lanes = l), d.return = o, d.sibling = null, n !== null && (l = o.deletions, l === null ? (o.deletions = [n], o.flags |= 16) : l.push(n)), o.child = d, o.memoizedState = null, d;
  }
  function bf(n, o) {
    return o = ic({ mode: "visible", children: o }, n.mode, 0, null), o.return = n, n.child = o;
  }
  function Yl(n, o, l, d) {
    return d !== null && Gd(d), Li(o, n.child, null, l), n = bf(o, o.pendingProps.children), n.flags |= 2, o.memoizedState = null, n;
  }
  function FC(n, o, l, d, v, k, P) {
    if (l)
      return o.flags & 256 ? (o.flags &= -257, d = mf(Error(r(422))), Yl(n, o, P, d)) : o.memoizedState !== null ? (o.child = n.child, o.flags |= 128, null) : (k = d.fallback, v = o.mode, d = ic({ mode: "visible", children: d.children }, v, 0, null), k = Uo(k, v, P, null), k.flags |= 2, d.return = o, k.return = o, d.sibling = k, o.child = d, (o.mode & 1) !== 0 && Li(o, n.child, null, P), o.child.memoizedState = wf(P), o.memoizedState = xf, k);
    if ((o.mode & 1) === 0) return Yl(n, o, P, null);
    if (v.data === "$!") {
      if (d = v.nextSibling && v.nextSibling.dataset, d) var W = d.dgst;
      return d = W, k = Error(r(419)), d = mf(k, d, void 0), Yl(n, o, P, d);
    }
    if (W = (P & n.childLanes) !== 0, Kt || W) {
      if (d = Ct, d !== null) {
        switch (P & -P) {
          case 4:
            v = 2;
            break;
          case 16:
            v = 8;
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
            v = 32;
            break;
          case 536870912:
            v = 268435456;
            break;
          default:
            v = 0;
        }
        v = (v & (d.suspendedLanes | P)) !== 0 ? 0 : v, v !== 0 && v !== k.retryLane && (k.retryLane = v, yr(n, v), zn(d, n, v, -1));
      }
      return Of(), d = mf(Error(r(421))), Yl(n, o, P, d);
    }
    return v.data === "$?" ? (o.flags |= 128, o.child = n.child, o = JC.bind(null, n), v._reactRetry = o, null) : (n = k.treeContext, ln = Yr(v.nextSibling), an = o, tt = !0, In = null, n !== null && (xn[wn++] = mr, xn[wn++] = gr, xn[wn++] = zo, mr = n.id, gr = n.overflow, zo = o), o = bf(o, d.children), o.flags |= 4096, o);
  }
  function O0(n, o, l) {
    n.lanes |= o;
    var d = n.alternate;
    d !== null && (d.lanes |= o), Qd(n.return, o, l);
  }
  function kf(n, o, l, d, v) {
    var k = n.memoizedState;
    k === null ? n.memoizedState = { isBackwards: o, rendering: null, renderingStartTime: 0, last: d, tail: l, tailMode: v } : (k.isBackwards = o, k.rendering = null, k.renderingStartTime = 0, k.last = d, k.tail = l, k.tailMode = v);
  }
  function L0(n, o, l) {
    var d = o.pendingProps, v = d.revealOrder, k = d.tail;
    if (Bt(n, o, d.children, l), d = rt.current, (d & 2) !== 0) d = d & 1 | 2, o.flags |= 128;
    else {
      if (n !== null && (n.flags & 128) !== 0) e: for (n = o.child; n !== null; ) {
        if (n.tag === 13) n.memoizedState !== null && O0(n, l, o);
        else if (n.tag === 19) O0(n, l, o);
        else if (n.child !== null) {
          n.child.return = n, n = n.child;
          continue;
        }
        if (n === o) break e;
        for (; n.sibling === null; ) {
          if (n.return === null || n.return === o) break e;
          n = n.return;
        }
        n.sibling.return = n.return, n = n.sibling;
      }
      d &= 1;
    }
    if (Ke(rt, d), (o.mode & 1) === 0) o.memoizedState = null;
    else switch (v) {
      case "forwards":
        for (l = o.child, v = null; l !== null; ) n = l.alternate, n !== null && $l(n) === null && (v = l), l = l.sibling;
        l = v, l === null ? (v = o.child, o.child = null) : (v = l.sibling, l.sibling = null), kf(o, !1, v, l, k);
        break;
      case "backwards":
        for (l = null, v = o.child, o.child = null; v !== null; ) {
          if (n = v.alternate, n !== null && $l(n) === null) {
            o.child = v;
            break;
          }
          n = v.sibling, v.sibling = l, l = v, v = n;
        }
        kf(o, !0, l, null, k);
        break;
      case "together":
        kf(o, !1, null, null, void 0);
        break;
      default:
        o.memoizedState = null;
    }
    return o.child;
  }
  function Gl(n, o) {
    (o.mode & 1) === 0 && n !== null && (n.alternate = null, o.alternate = null, o.flags |= 2);
  }
  function xr(n, o, l) {
    if (n !== null && (o.dependencies = n.dependencies), Ho |= o.lanes, (l & o.childLanes) === 0) return null;
    if (n !== null && o.child !== n.child) throw Error(r(153));
    if (o.child !== null) {
      for (n = o.child, l = ro(n, n.pendingProps), o.child = l, l.return = o; n.sibling !== null; ) n = n.sibling, l = l.sibling = ro(n, n.pendingProps), l.return = o;
      l.sibling = null;
    }
    return o.child;
  }
  function HC(n, o, l) {
    switch (o.tag) {
      case 3:
        D0(o), Oi();
        break;
      case 5:
        Zg(o);
        break;
      case 1:
        Xt(o.type) && Pl(o);
        break;
      case 4:
        ef(o, o.stateNode.containerInfo);
        break;
      case 10:
        var d = o.type._context, v = o.memoizedProps.value;
        Ke(Al, d._currentValue), d._currentValue = v;
        break;
      case 13:
        if (d = o.memoizedState, d !== null)
          return d.dehydrated !== null ? (Ke(rt, rt.current & 1), o.flags |= 128, null) : (l & o.child.childLanes) !== 0 ? z0(n, o, l) : (Ke(rt, rt.current & 1), n = xr(n, o, l), n !== null ? n.sibling : null);
        Ke(rt, rt.current & 1);
        break;
      case 19:
        if (d = (l & o.childLanes) !== 0, (n.flags & 128) !== 0) {
          if (d) return L0(n, o, l);
          o.flags |= 128;
        }
        if (v = o.memoizedState, v !== null && (v.rendering = null, v.tail = null, v.lastEffect = null), Ke(rt, rt.current), d) break;
        return null;
      case 22:
      case 23:
        return o.lanes = 0, j0(n, o, l);
    }
    return xr(n, o, l);
  }
  var $0, _f, F0, H0;
  $0 = function(n, o) {
    for (var l = o.child; l !== null; ) {
      if (l.tag === 5 || l.tag === 6) n.appendChild(l.stateNode);
      else if (l.tag !== 4 && l.child !== null) {
        l.child.return = l, l = l.child;
        continue;
      }
      if (l === o) break;
      for (; l.sibling === null; ) {
        if (l.return === null || l.return === o) return;
        l = l.return;
      }
      l.sibling.return = l.return, l = l.sibling;
    }
  }, _f = function() {
  }, F0 = function(n, o, l, d) {
    var v = n.memoizedProps;
    if (v !== d) {
      n = o.stateNode, $o(Kn.current);
      var k = null;
      switch (l) {
        case "input":
          v = he(n, v), d = he(n, d), k = [];
          break;
        case "select":
          v = z({}, v, { value: void 0 }), d = z({}, d, { value: void 0 }), k = [];
          break;
        case "textarea":
          v = Dt(n, v), d = Dt(n, d), k = [];
          break;
        default:
          typeof v.onClick != "function" && typeof d.onClick == "function" && (n.onclick = El);
      }
      le(l, d);
      var P;
      l = null;
      for (se in v) if (!d.hasOwnProperty(se) && v.hasOwnProperty(se) && v[se] != null) if (se === "style") {
        var W = v[se];
        for (P in W) W.hasOwnProperty(P) && (l || (l = {}), l[P] = "");
      } else se !== "dangerouslySetInnerHTML" && se !== "children" && se !== "suppressContentEditableWarning" && se !== "suppressHydrationWarning" && se !== "autoFocus" && (s.hasOwnProperty(se) ? k || (k = []) : (k = k || []).push(se, null));
      for (se in d) {
        var Y = d[se];
        if (W = v != null ? v[se] : void 0, d.hasOwnProperty(se) && Y !== W && (Y != null || W != null)) if (se === "style") if (W) {
          for (P in W) !W.hasOwnProperty(P) || Y && Y.hasOwnProperty(P) || (l || (l = {}), l[P] = "");
          for (P in Y) Y.hasOwnProperty(P) && W[P] !== Y[P] && (l || (l = {}), l[P] = Y[P]);
        } else l || (k || (k = []), k.push(
          se,
          l
        )), l = Y;
        else se === "dangerouslySetInnerHTML" ? (Y = Y ? Y.__html : void 0, W = W ? W.__html : void 0, Y != null && W !== Y && (k = k || []).push(se, Y)) : se === "children" ? typeof Y != "string" && typeof Y != "number" || (k = k || []).push(se, "" + Y) : se !== "suppressContentEditableWarning" && se !== "suppressHydrationWarning" && (s.hasOwnProperty(se) ? (Y != null && se === "onScroll" && Ze("scroll", n), k || W === Y || (k = [])) : (k = k || []).push(se, Y));
      }
      l && (k = k || []).push("style", l);
      var se = k;
      (o.updateQueue = se) && (o.flags |= 4);
    }
  }, H0 = function(n, o, l, d) {
    l !== d && (o.flags |= 4);
  };
  function oa(n, o) {
    if (!tt) switch (n.tailMode) {
      case "hidden":
        o = n.tail;
        for (var l = null; o !== null; ) o.alternate !== null && (l = o), o = o.sibling;
        l === null ? n.tail = null : l.sibling = null;
        break;
      case "collapsed":
        l = n.tail;
        for (var d = null; l !== null; ) l.alternate !== null && (d = l), l = l.sibling;
        d === null ? o || n.tail === null ? n.tail = null : n.tail.sibling = null : d.sibling = null;
    }
  }
  function Ft(n) {
    var o = n.alternate !== null && n.alternate.child === n.child, l = 0, d = 0;
    if (o) for (var v = n.child; v !== null; ) l |= v.lanes | v.childLanes, d |= v.subtreeFlags & 14680064, d |= v.flags & 14680064, v.return = n, v = v.sibling;
    else for (v = n.child; v !== null; ) l |= v.lanes | v.childLanes, d |= v.subtreeFlags, d |= v.flags, v.return = n, v = v.sibling;
    return n.subtreeFlags |= d, n.childLanes = l, o;
  }
  function VC(n, o, l) {
    var d = o.pendingProps;
    switch (Wd(o), o.tag) {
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
        return Ft(o), null;
      case 1:
        return Xt(o.type) && Nl(), Ft(o), null;
      case 3:
        return d = o.stateNode, Hi(), Je(Gt), Je(Lt), rf(), d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null), (n === null || n.child === null) && (Tl(o) ? o.flags |= 4 : n === null || n.memoizedState.isDehydrated && (o.flags & 256) === 0 || (o.flags |= 1024, In !== null && (Df(In), In = null))), _f(n, o), Ft(o), null;
      case 5:
        tf(o);
        var v = $o(Js.current);
        if (l = o.type, n !== null && o.stateNode != null) F0(n, o, l, d, v), n.ref !== o.ref && (o.flags |= 512, o.flags |= 2097152);
        else {
          if (!d) {
            if (o.stateNode === null) throw Error(r(166));
            return Ft(o), null;
          }
          if (n = $o(Kn.current), Tl(o)) {
            d = o.stateNode, l = o.type;
            var k = o.memoizedProps;
            switch (d[Xn] = o, d[Xs] = k, n = (o.mode & 1) !== 0, l) {
              case "dialog":
                Ze("cancel", d), Ze("close", d);
                break;
              case "iframe":
              case "object":
              case "embed":
                Ze("load", d);
                break;
              case "video":
              case "audio":
                for (v = 0; v < Us.length; v++) Ze(Us[v], d);
                break;
              case "source":
                Ze("error", d);
                break;
              case "img":
              case "image":
              case "link":
                Ze(
                  "error",
                  d
                ), Ze("load", d);
                break;
              case "details":
                Ze("toggle", d);
                break;
              case "input":
                xe(d, k), Ze("invalid", d);
                break;
              case "select":
                d._wrapperState = { wasMultiple: !!k.multiple }, Ze("invalid", d);
                break;
              case "textarea":
                en(d, k), Ze("invalid", d);
            }
            le(l, k), v = null;
            for (var P in k) if (k.hasOwnProperty(P)) {
              var W = k[P];
              P === "children" ? typeof W == "string" ? d.textContent !== W && (k.suppressHydrationWarning !== !0 && Cl(d.textContent, W, n), v = ["children", W]) : typeof W == "number" && d.textContent !== "" + W && (k.suppressHydrationWarning !== !0 && Cl(
                d.textContent,
                W,
                n
              ), v = ["children", "" + W]) : s.hasOwnProperty(P) && W != null && P === "onScroll" && Ze("scroll", d);
            }
            switch (l) {
              case "input":
                pe(d), Qe(d, k, !0);
                break;
              case "textarea":
                pe(d), At(d);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof k.onClick == "function" && (d.onclick = El);
            }
            d = v, o.updateQueue = d, d !== null && (o.flags |= 4);
          } else {
            P = v.nodeType === 9 ? v : v.ownerDocument, n === "http://www.w3.org/1999/xhtml" && (n = Yt(l)), n === "http://www.w3.org/1999/xhtml" ? l === "script" ? (n = P.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(n.firstChild)) : typeof d.is == "string" ? n = P.createElement(l, { is: d.is }) : (n = P.createElement(l), l === "select" && (P = n, d.multiple ? P.multiple = !0 : d.size && (P.size = d.size))) : n = P.createElementNS(n, l), n[Xn] = o, n[Xs] = d, $0(n, o, !1, !1), o.stateNode = n;
            e: {
              switch (P = ve(l, d), l) {
                case "dialog":
                  Ze("cancel", n), Ze("close", n), v = d;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Ze("load", n), v = d;
                  break;
                case "video":
                case "audio":
                  for (v = 0; v < Us.length; v++) Ze(Us[v], n);
                  v = d;
                  break;
                case "source":
                  Ze("error", n), v = d;
                  break;
                case "img":
                case "image":
                case "link":
                  Ze(
                    "error",
                    n
                  ), Ze("load", n), v = d;
                  break;
                case "details":
                  Ze("toggle", n), v = d;
                  break;
                case "input":
                  xe(n, d), v = he(n, d), Ze("invalid", n);
                  break;
                case "option":
                  v = d;
                  break;
                case "select":
                  n._wrapperState = { wasMultiple: !!d.multiple }, v = z({}, d, { value: void 0 }), Ze("invalid", n);
                  break;
                case "textarea":
                  en(n, d), v = Dt(n, d), Ze("invalid", n);
                  break;
                default:
                  v = d;
              }
              le(l, v), W = v;
              for (k in W) if (W.hasOwnProperty(k)) {
                var Y = W[k];
                k === "style" ? Eo(n, Y) : k === "dangerouslySetInnerHTML" ? (Y = Y ? Y.__html : void 0, Y != null && $r(n, Y)) : k === "children" ? typeof Y == "string" ? (l !== "textarea" || Y !== "") && mn(n, Y) : typeof Y == "number" && mn(n, "" + Y) : k !== "suppressContentEditableWarning" && k !== "suppressHydrationWarning" && k !== "autoFocus" && (s.hasOwnProperty(k) ? Y != null && k === "onScroll" && Ze("scroll", n) : Y != null && E(n, k, Y, P));
              }
              switch (l) {
                case "input":
                  pe(n), Qe(n, d, !1);
                  break;
                case "textarea":
                  pe(n), At(n);
                  break;
                case "option":
                  d.value != null && n.setAttribute("value", "" + Q(d.value));
                  break;
                case "select":
                  n.multiple = !!d.multiple, k = d.value, k != null ? lt(n, !!d.multiple, k, !1) : d.defaultValue != null && lt(
                    n,
                    !!d.multiple,
                    d.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof v.onClick == "function" && (n.onclick = El);
              }
              switch (l) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  d = !!d.autoFocus;
                  break e;
                case "img":
                  d = !0;
                  break e;
                default:
                  d = !1;
              }
            }
            d && (o.flags |= 4);
          }
          o.ref !== null && (o.flags |= 512, o.flags |= 2097152);
        }
        return Ft(o), null;
      case 6:
        if (n && o.stateNode != null) H0(n, o, n.memoizedProps, d);
        else {
          if (typeof d != "string" && o.stateNode === null) throw Error(r(166));
          if (l = $o(Js.current), $o(Kn.current), Tl(o)) {
            if (d = o.stateNode, l = o.memoizedProps, d[Xn] = o, (k = d.nodeValue !== l) && (n = an, n !== null)) switch (n.tag) {
              case 3:
                Cl(d.nodeValue, l, (n.mode & 1) !== 0);
                break;
              case 5:
                n.memoizedProps.suppressHydrationWarning !== !0 && Cl(d.nodeValue, l, (n.mode & 1) !== 0);
            }
            k && (o.flags |= 4);
          } else d = (l.nodeType === 9 ? l : l.ownerDocument).createTextNode(d), d[Xn] = o, o.stateNode = d;
        }
        return Ft(o), null;
      case 13:
        if (Je(rt), d = o.memoizedState, n === null || n.memoizedState !== null && n.memoizedState.dehydrated !== null) {
          if (tt && ln !== null && (o.mode & 1) !== 0 && (o.flags & 128) === 0) Wg(), Oi(), o.flags |= 98560, k = !1;
          else if (k = Tl(o), d !== null && d.dehydrated !== null) {
            if (n === null) {
              if (!k) throw Error(r(318));
              if (k = o.memoizedState, k = k !== null ? k.dehydrated : null, !k) throw Error(r(317));
              k[Xn] = o;
            } else Oi(), (o.flags & 128) === 0 && (o.memoizedState = null), o.flags |= 4;
            Ft(o), k = !1;
          } else In !== null && (Df(In), In = null), k = !0;
          if (!k) return o.flags & 65536 ? o : null;
        }
        return (o.flags & 128) !== 0 ? (o.lanes = l, o) : (d = d !== null, d !== (n !== null && n.memoizedState !== null) && d && (o.child.flags |= 8192, (o.mode & 1) !== 0 && (n === null || (rt.current & 1) !== 0 ? yt === 0 && (yt = 3) : Of())), o.updateQueue !== null && (o.flags |= 4), Ft(o), null);
      case 4:
        return Hi(), _f(n, o), n === null && Ys(o.stateNode.containerInfo), Ft(o), null;
      case 10:
        return qd(o.type._context), Ft(o), null;
      case 17:
        return Xt(o.type) && Nl(), Ft(o), null;
      case 19:
        if (Je(rt), k = o.memoizedState, k === null) return Ft(o), null;
        if (d = (o.flags & 128) !== 0, P = k.rendering, P === null) if (d) oa(k, !1);
        else {
          if (yt !== 0 || n !== null && (n.flags & 128) !== 0) for (n = o.child; n !== null; ) {
            if (P = $l(n), P !== null) {
              for (o.flags |= 128, oa(k, !1), d = P.updateQueue, d !== null && (o.updateQueue = d, o.flags |= 4), o.subtreeFlags = 0, d = l, l = o.child; l !== null; ) k = l, n = d, k.flags &= 14680066, P = k.alternate, P === null ? (k.childLanes = 0, k.lanes = n, k.child = null, k.subtreeFlags = 0, k.memoizedProps = null, k.memoizedState = null, k.updateQueue = null, k.dependencies = null, k.stateNode = null) : (k.childLanes = P.childLanes, k.lanes = P.lanes, k.child = P.child, k.subtreeFlags = 0, k.deletions = null, k.memoizedProps = P.memoizedProps, k.memoizedState = P.memoizedState, k.updateQueue = P.updateQueue, k.type = P.type, n = P.dependencies, k.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }), l = l.sibling;
              return Ke(rt, rt.current & 1 | 2), o.child;
            }
            n = n.sibling;
          }
          k.tail !== null && nt() > Ui && (o.flags |= 128, d = !0, oa(k, !1), o.lanes = 4194304);
        }
        else {
          if (!d) if (n = $l(P), n !== null) {
            if (o.flags |= 128, d = !0, l = n.updateQueue, l !== null && (o.updateQueue = l, o.flags |= 4), oa(k, !0), k.tail === null && k.tailMode === "hidden" && !P.alternate && !tt) return Ft(o), null;
          } else 2 * nt() - k.renderingStartTime > Ui && l !== 1073741824 && (o.flags |= 128, d = !0, oa(k, !1), o.lanes = 4194304);
          k.isBackwards ? (P.sibling = o.child, o.child = P) : (l = k.last, l !== null ? l.sibling = P : o.child = P, k.last = P);
        }
        return k.tail !== null ? (o = k.tail, k.rendering = o, k.tail = o.sibling, k.renderingStartTime = nt(), o.sibling = null, l = rt.current, Ke(rt, d ? l & 1 | 2 : l & 1), o) : (Ft(o), null);
      case 22:
      case 23:
        return zf(), d = o.memoizedState !== null, n !== null && n.memoizedState !== null !== d && (o.flags |= 8192), d && (o.mode & 1) !== 0 ? (cn & 1073741824) !== 0 && (Ft(o), o.subtreeFlags & 6 && (o.flags |= 8192)) : Ft(o), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(r(156, o.tag));
  }
  function BC(n, o) {
    switch (Wd(o), o.tag) {
      case 1:
        return Xt(o.type) && Nl(), n = o.flags, n & 65536 ? (o.flags = n & -65537 | 128, o) : null;
      case 3:
        return Hi(), Je(Gt), Je(Lt), rf(), n = o.flags, (n & 65536) !== 0 && (n & 128) === 0 ? (o.flags = n & -65537 | 128, o) : null;
      case 5:
        return tf(o), null;
      case 13:
        if (Je(rt), n = o.memoizedState, n !== null && n.dehydrated !== null) {
          if (o.alternate === null) throw Error(r(340));
          Oi();
        }
        return n = o.flags, n & 65536 ? (o.flags = n & -65537 | 128, o) : null;
      case 19:
        return Je(rt), null;
      case 4:
        return Hi(), null;
      case 10:
        return qd(o.type._context), null;
      case 22:
      case 23:
        return zf(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Xl = !1, Ht = !1, WC = typeof WeakSet == "function" ? WeakSet : Set, _e = null;
  function Bi(n, o) {
    var l = n.ref;
    if (l !== null) if (typeof l == "function") try {
      l(null);
    } catch (d) {
      st(n, o, d);
    }
    else l.current = null;
  }
  function Sf(n, o, l) {
    try {
      l();
    } catch (d) {
      st(n, o, d);
    }
  }
  var V0 = !1;
  function UC(n, o) {
    if (Ad = hl, n = wg(), Md(n)) {
      if ("selectionStart" in n) var l = { start: n.selectionStart, end: n.selectionEnd };
      else e: {
        l = (l = n.ownerDocument) && l.defaultView || window;
        var d = l.getSelection && l.getSelection();
        if (d && d.rangeCount !== 0) {
          l = d.anchorNode;
          var v = d.anchorOffset, k = d.focusNode;
          d = d.focusOffset;
          try {
            l.nodeType, k.nodeType;
          } catch {
            l = null;
            break e;
          }
          var P = 0, W = -1, Y = -1, se = 0, de = 0, me = n, ue = null;
          t: for (; ; ) {
            for (var we; me !== l || v !== 0 && me.nodeType !== 3 || (W = P + v), me !== k || d !== 0 && me.nodeType !== 3 || (Y = P + d), me.nodeType === 3 && (P += me.nodeValue.length), (we = me.firstChild) !== null; )
              ue = me, me = we;
            for (; ; ) {
              if (me === n) break t;
              if (ue === l && ++se === v && (W = P), ue === k && ++de === d && (Y = P), (we = me.nextSibling) !== null) break;
              me = ue, ue = me.parentNode;
            }
            me = we;
          }
          l = W === -1 || Y === -1 ? null : { start: W, end: Y };
        } else l = null;
      }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (zd = { focusedElem: n, selectionRange: l }, hl = !1, _e = o; _e !== null; ) if (o = _e, n = o.child, (o.subtreeFlags & 1028) !== 0 && n !== null) n.return = o, _e = n;
    else for (; _e !== null; ) {
      o = _e;
      try {
        var Ce = o.alternate;
        if ((o.flags & 1024) !== 0) switch (o.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Ce !== null) {
              var Ee = Ce.memoizedProps, ct = Ce.memoizedState, ne = o.stateNode, Z = ne.getSnapshotBeforeUpdate(o.elementType === o.type ? Ee : Tn(o.type, Ee), ct);
              ne.__reactInternalSnapshotBeforeUpdate = Z;
            }
            break;
          case 3:
            var oe = o.stateNode.containerInfo;
            oe.nodeType === 1 ? oe.textContent = "" : oe.nodeType === 9 && oe.documentElement && oe.removeChild(oe.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(r(163));
        }
      } catch (ye) {
        st(o, o.return, ye);
      }
      if (n = o.sibling, n !== null) {
        n.return = o.return, _e = n;
        break;
      }
      _e = o.return;
    }
    return Ce = V0, V0 = !1, Ce;
  }
  function ia(n, o, l) {
    var d = o.updateQueue;
    if (d = d !== null ? d.lastEffect : null, d !== null) {
      var v = d = d.next;
      do {
        if ((v.tag & n) === n) {
          var k = v.destroy;
          v.destroy = void 0, k !== void 0 && Sf(o, l, k);
        }
        v = v.next;
      } while (v !== d);
    }
  }
  function Kl(n, o) {
    if (o = o.updateQueue, o = o !== null ? o.lastEffect : null, o !== null) {
      var l = o = o.next;
      do {
        if ((l.tag & n) === n) {
          var d = l.create;
          l.destroy = d();
        }
        l = l.next;
      } while (l !== o);
    }
  }
  function Cf(n) {
    var o = n.ref;
    if (o !== null) {
      var l = n.stateNode;
      switch (n.tag) {
        case 5:
          n = l;
          break;
        default:
          n = l;
      }
      typeof o == "function" ? o(n) : o.current = n;
    }
  }
  function B0(n) {
    var o = n.alternate;
    o !== null && (n.alternate = null, B0(o)), n.child = null, n.deletions = null, n.sibling = null, n.tag === 5 && (o = n.stateNode, o !== null && (delete o[Xn], delete o[Xs], delete o[Fd], delete o[MC], delete o[NC])), n.stateNode = null, n.return = null, n.dependencies = null, n.memoizedProps = null, n.memoizedState = null, n.pendingProps = null, n.stateNode = null, n.updateQueue = null;
  }
  function W0(n) {
    return n.tag === 5 || n.tag === 3 || n.tag === 4;
  }
  function U0(n) {
    e: for (; ; ) {
      for (; n.sibling === null; ) {
        if (n.return === null || W0(n.return)) return null;
        n = n.return;
      }
      for (n.sibling.return = n.return, n = n.sibling; n.tag !== 5 && n.tag !== 6 && n.tag !== 18; ) {
        if (n.flags & 2 || n.child === null || n.tag === 4) continue e;
        n.child.return = n, n = n.child;
      }
      if (!(n.flags & 2)) return n.stateNode;
    }
  }
  function Ef(n, o, l) {
    var d = n.tag;
    if (d === 5 || d === 6) n = n.stateNode, o ? l.nodeType === 8 ? l.parentNode.insertBefore(n, o) : l.insertBefore(n, o) : (l.nodeType === 8 ? (o = l.parentNode, o.insertBefore(n, l)) : (o = l, o.appendChild(n)), l = l._reactRootContainer, l != null || o.onclick !== null || (o.onclick = El));
    else if (d !== 4 && (n = n.child, n !== null)) for (Ef(n, o, l), n = n.sibling; n !== null; ) Ef(n, o, l), n = n.sibling;
  }
  function Mf(n, o, l) {
    var d = n.tag;
    if (d === 5 || d === 6) n = n.stateNode, o ? l.insertBefore(n, o) : l.appendChild(n);
    else if (d !== 4 && (n = n.child, n !== null)) for (Mf(n, o, l), n = n.sibling; n !== null; ) Mf(n, o, l), n = n.sibling;
  }
  var Rt = null, Dn = !1;
  function Zr(n, o, l) {
    for (l = l.child; l !== null; ) Y0(n, o, l), l = l.sibling;
  }
  function Y0(n, o, l) {
    if (rn && typeof rn.onCommitFiberUnmount == "function") try {
      rn.onCommitFiberUnmount(bi, l);
    } catch {
    }
    switch (l.tag) {
      case 5:
        Ht || Bi(l, o);
      case 6:
        var d = Rt, v = Dn;
        Rt = null, Zr(n, o, l), Rt = d, Dn = v, Rt !== null && (Dn ? (n = Rt, l = l.stateNode, n.nodeType === 8 ? n.parentNode.removeChild(l) : n.removeChild(l)) : Rt.removeChild(l.stateNode));
        break;
      case 18:
        Rt !== null && (Dn ? (n = Rt, l = l.stateNode, n.nodeType === 8 ? $d(n.parentNode, l) : n.nodeType === 1 && $d(n, l), Os(n)) : $d(Rt, l.stateNode));
        break;
      case 4:
        d = Rt, v = Dn, Rt = l.stateNode.containerInfo, Dn = !0, Zr(n, o, l), Rt = d, Dn = v;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Ht && (d = l.updateQueue, d !== null && (d = d.lastEffect, d !== null))) {
          v = d = d.next;
          do {
            var k = v, P = k.destroy;
            k = k.tag, P !== void 0 && ((k & 2) !== 0 || (k & 4) !== 0) && Sf(l, o, P), v = v.next;
          } while (v !== d);
        }
        Zr(n, o, l);
        break;
      case 1:
        if (!Ht && (Bi(l, o), d = l.stateNode, typeof d.componentWillUnmount == "function")) try {
          d.props = l.memoizedProps, d.state = l.memoizedState, d.componentWillUnmount();
        } catch (W) {
          st(l, o, W);
        }
        Zr(n, o, l);
        break;
      case 21:
        Zr(n, o, l);
        break;
      case 22:
        l.mode & 1 ? (Ht = (d = Ht) || l.memoizedState !== null, Zr(n, o, l), Ht = d) : Zr(n, o, l);
        break;
      default:
        Zr(n, o, l);
    }
  }
  function G0(n) {
    var o = n.updateQueue;
    if (o !== null) {
      n.updateQueue = null;
      var l = n.stateNode;
      l === null && (l = n.stateNode = new WC()), o.forEach(function(d) {
        var v = eE.bind(null, n, d);
        l.has(d) || (l.add(d), d.then(v, v));
      });
    }
  }
  function An(n, o) {
    var l = o.deletions;
    if (l !== null) for (var d = 0; d < l.length; d++) {
      var v = l[d];
      try {
        var k = n, P = o, W = P;
        e: for (; W !== null; ) {
          switch (W.tag) {
            case 5:
              Rt = W.stateNode, Dn = !1;
              break e;
            case 3:
              Rt = W.stateNode.containerInfo, Dn = !0;
              break e;
            case 4:
              Rt = W.stateNode.containerInfo, Dn = !0;
              break e;
          }
          W = W.return;
        }
        if (Rt === null) throw Error(r(160));
        Y0(k, P, v), Rt = null, Dn = !1;
        var Y = v.alternate;
        Y !== null && (Y.return = null), v.return = null;
      } catch (se) {
        st(v, o, se);
      }
    }
    if (o.subtreeFlags & 12854) for (o = o.child; o !== null; ) X0(o, n), o = o.sibling;
  }
  function X0(n, o) {
    var l = n.alternate, d = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (An(o, n), Qn(n), d & 4) {
          try {
            ia(3, n, n.return), Kl(3, n);
          } catch (Ee) {
            st(n, n.return, Ee);
          }
          try {
            ia(5, n, n.return);
          } catch (Ee) {
            st(n, n.return, Ee);
          }
        }
        break;
      case 1:
        An(o, n), Qn(n), d & 512 && l !== null && Bi(l, l.return);
        break;
      case 5:
        if (An(o, n), Qn(n), d & 512 && l !== null && Bi(l, l.return), n.flags & 32) {
          var v = n.stateNode;
          try {
            mn(v, "");
          } catch (Ee) {
            st(n, n.return, Ee);
          }
        }
        if (d & 4 && (v = n.stateNode, v != null)) {
          var k = n.memoizedProps, P = l !== null ? l.memoizedProps : k, W = n.type, Y = n.updateQueue;
          if (n.updateQueue = null, Y !== null) try {
            W === "input" && k.type === "radio" && k.name != null && De(v, k), ve(W, P);
            var se = ve(W, k);
            for (P = 0; P < Y.length; P += 2) {
              var de = Y[P], me = Y[P + 1];
              de === "style" ? Eo(v, me) : de === "dangerouslySetInnerHTML" ? $r(v, me) : de === "children" ? mn(v, me) : E(v, de, me, se);
            }
            switch (W) {
              case "input":
                je(v, k);
                break;
              case "textarea":
                tn(v, k);
                break;
              case "select":
                var ue = v._wrapperState.wasMultiple;
                v._wrapperState.wasMultiple = !!k.multiple;
                var we = k.value;
                we != null ? lt(v, !!k.multiple, we, !1) : ue !== !!k.multiple && (k.defaultValue != null ? lt(
                  v,
                  !!k.multiple,
                  k.defaultValue,
                  !0
                ) : lt(v, !!k.multiple, k.multiple ? [] : "", !1));
            }
            v[Xs] = k;
          } catch (Ee) {
            st(n, n.return, Ee);
          }
        }
        break;
      case 6:
        if (An(o, n), Qn(n), d & 4) {
          if (n.stateNode === null) throw Error(r(162));
          v = n.stateNode, k = n.memoizedProps;
          try {
            v.nodeValue = k;
          } catch (Ee) {
            st(n, n.return, Ee);
          }
        }
        break;
      case 3:
        if (An(o, n), Qn(n), d & 4 && l !== null && l.memoizedState.isDehydrated) try {
          Os(o.containerInfo);
        } catch (Ee) {
          st(n, n.return, Ee);
        }
        break;
      case 4:
        An(o, n), Qn(n);
        break;
      case 13:
        An(o, n), Qn(n), v = n.child, v.flags & 8192 && (k = v.memoizedState !== null, v.stateNode.isHidden = k, !k || v.alternate !== null && v.alternate.memoizedState !== null || (Rf = nt())), d & 4 && G0(n);
        break;
      case 22:
        if (de = l !== null && l.memoizedState !== null, n.mode & 1 ? (Ht = (se = Ht) || de, An(o, n), Ht = se) : An(o, n), Qn(n), d & 8192) {
          if (se = n.memoizedState !== null, (n.stateNode.isHidden = se) && !de && (n.mode & 1) !== 0) for (_e = n, de = n.child; de !== null; ) {
            for (me = _e = de; _e !== null; ) {
              switch (ue = _e, we = ue.child, ue.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  ia(4, ue, ue.return);
                  break;
                case 1:
                  Bi(ue, ue.return);
                  var Ce = ue.stateNode;
                  if (typeof Ce.componentWillUnmount == "function") {
                    d = ue, l = ue.return;
                    try {
                      o = d, Ce.props = o.memoizedProps, Ce.state = o.memoizedState, Ce.componentWillUnmount();
                    } catch (Ee) {
                      st(d, l, Ee);
                    }
                  }
                  break;
                case 5:
                  Bi(ue, ue.return);
                  break;
                case 22:
                  if (ue.memoizedState !== null) {
                    Q0(me);
                    continue;
                  }
              }
              we !== null ? (we.return = ue, _e = we) : Q0(me);
            }
            de = de.sibling;
          }
          e: for (de = null, me = n; ; ) {
            if (me.tag === 5) {
              if (de === null) {
                de = me;
                try {
                  v = me.stateNode, se ? (k = v.style, typeof k.setProperty == "function" ? k.setProperty("display", "none", "important") : k.display = "none") : (W = me.stateNode, Y = me.memoizedProps.style, P = Y != null && Y.hasOwnProperty("display") ? Y.display : null, W.style.display = Co("display", P));
                } catch (Ee) {
                  st(n, n.return, Ee);
                }
              }
            } else if (me.tag === 6) {
              if (de === null) try {
                me.stateNode.nodeValue = se ? "" : me.memoizedProps;
              } catch (Ee) {
                st(n, n.return, Ee);
              }
            } else if ((me.tag !== 22 && me.tag !== 23 || me.memoizedState === null || me === n) && me.child !== null) {
              me.child.return = me, me = me.child;
              continue;
            }
            if (me === n) break e;
            for (; me.sibling === null; ) {
              if (me.return === null || me.return === n) break e;
              de === me && (de = null), me = me.return;
            }
            de === me && (de = null), me.sibling.return = me.return, me = me.sibling;
          }
        }
        break;
      case 19:
        An(o, n), Qn(n), d & 4 && G0(n);
        break;
      case 21:
        break;
      default:
        An(
          o,
          n
        ), Qn(n);
    }
  }
  function Qn(n) {
    var o = n.flags;
    if (o & 2) {
      try {
        e: {
          for (var l = n.return; l !== null; ) {
            if (W0(l)) {
              var d = l;
              break e;
            }
            l = l.return;
          }
          throw Error(r(160));
        }
        switch (d.tag) {
          case 5:
            var v = d.stateNode;
            d.flags & 32 && (mn(v, ""), d.flags &= -33);
            var k = U0(n);
            Mf(n, k, v);
            break;
          case 3:
          case 4:
            var P = d.stateNode.containerInfo, W = U0(n);
            Ef(n, W, P);
            break;
          default:
            throw Error(r(161));
        }
      } catch (Y) {
        st(n, n.return, Y);
      }
      n.flags &= -3;
    }
    o & 4096 && (n.flags &= -4097);
  }
  function YC(n, o, l) {
    _e = n, K0(n);
  }
  function K0(n, o, l) {
    for (var d = (n.mode & 1) !== 0; _e !== null; ) {
      var v = _e, k = v.child;
      if (v.tag === 22 && d) {
        var P = v.memoizedState !== null || Xl;
        if (!P) {
          var W = v.alternate, Y = W !== null && W.memoizedState !== null || Ht;
          W = Xl;
          var se = Ht;
          if (Xl = P, (Ht = Y) && !se) for (_e = v; _e !== null; ) P = _e, Y = P.child, P.tag === 22 && P.memoizedState !== null ? Z0(v) : Y !== null ? (Y.return = P, _e = Y) : Z0(v);
          for (; k !== null; ) _e = k, K0(k), k = k.sibling;
          _e = v, Xl = W, Ht = se;
        }
        q0(n);
      } else (v.subtreeFlags & 8772) !== 0 && k !== null ? (k.return = v, _e = k) : q0(n);
    }
  }
  function q0(n) {
    for (; _e !== null; ) {
      var o = _e;
      if ((o.flags & 8772) !== 0) {
        var l = o.alternate;
        try {
          if ((o.flags & 8772) !== 0) switch (o.tag) {
            case 0:
            case 11:
            case 15:
              Ht || Kl(5, o);
              break;
            case 1:
              var d = o.stateNode;
              if (o.flags & 4 && !Ht) if (l === null) d.componentDidMount();
              else {
                var v = o.elementType === o.type ? l.memoizedProps : Tn(o.type, l.memoizedProps);
                d.componentDidUpdate(v, l.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
              }
              var k = o.updateQueue;
              k !== null && Qg(o, k, d);
              break;
            case 3:
              var P = o.updateQueue;
              if (P !== null) {
                if (l = null, o.child !== null) switch (o.child.tag) {
                  case 5:
                    l = o.child.stateNode;
                    break;
                  case 1:
                    l = o.child.stateNode;
                }
                Qg(o, P, l);
              }
              break;
            case 5:
              var W = o.stateNode;
              if (l === null && o.flags & 4) {
                l = W;
                var Y = o.memoizedProps;
                switch (o.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    Y.autoFocus && l.focus();
                    break;
                  case "img":
                    Y.src && (l.src = Y.src);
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
              if (o.memoizedState === null) {
                var se = o.alternate;
                if (se !== null) {
                  var de = se.memoizedState;
                  if (de !== null) {
                    var me = de.dehydrated;
                    me !== null && Os(me);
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
              throw Error(r(163));
          }
          Ht || o.flags & 512 && Cf(o);
        } catch (ue) {
          st(o, o.return, ue);
        }
      }
      if (o === n) {
        _e = null;
        break;
      }
      if (l = o.sibling, l !== null) {
        l.return = o.return, _e = l;
        break;
      }
      _e = o.return;
    }
  }
  function Q0(n) {
    for (; _e !== null; ) {
      var o = _e;
      if (o === n) {
        _e = null;
        break;
      }
      var l = o.sibling;
      if (l !== null) {
        l.return = o.return, _e = l;
        break;
      }
      _e = o.return;
    }
  }
  function Z0(n) {
    for (; _e !== null; ) {
      var o = _e;
      try {
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            var l = o.return;
            try {
              Kl(4, o);
            } catch (Y) {
              st(o, l, Y);
            }
            break;
          case 1:
            var d = o.stateNode;
            if (typeof d.componentDidMount == "function") {
              var v = o.return;
              try {
                d.componentDidMount();
              } catch (Y) {
                st(o, v, Y);
              }
            }
            var k = o.return;
            try {
              Cf(o);
            } catch (Y) {
              st(o, k, Y);
            }
            break;
          case 5:
            var P = o.return;
            try {
              Cf(o);
            } catch (Y) {
              st(o, P, Y);
            }
        }
      } catch (Y) {
        st(o, o.return, Y);
      }
      if (o === n) {
        _e = null;
        break;
      }
      var W = o.sibling;
      if (W !== null) {
        W.return = o.return, _e = W;
        break;
      }
      _e = o.return;
    }
  }
  var GC = Math.ceil, ql = M.ReactCurrentDispatcher, Nf = M.ReactCurrentOwner, _n = M.ReactCurrentBatchConfig, Ue = 0, Ct = null, ft = null, jt = 0, cn = 0, Wi = Gr(0), yt = 0, sa = null, Ho = 0, Ql = 0, Pf = 0, aa = null, qt = null, Rf = 0, Ui = 1 / 0, wr = null, Zl = !1, jf = null, Jr = null, Jl = !1, eo = null, ec = 0, la = 0, If = null, tc = -1, nc = 0;
  function Wt() {
    return (Ue & 6) !== 0 ? nt() : tc !== -1 ? tc : tc = nt();
  }
  function to(n) {
    return (n.mode & 1) === 0 ? 1 : (Ue & 2) !== 0 && jt !== 0 ? jt & -jt : RC.transition !== null ? (nc === 0 && (nc = dl()), nc) : (n = Ge, n !== 0 || (n = window.event, n = n === void 0 ? 16 : eg(n.type)), n);
  }
  function zn(n, o, l, d) {
    if (50 < la) throw la = 0, If = null, Error(r(185));
    To(n, l, d), ((Ue & 2) === 0 || n !== Ct) && (n === Ct && ((Ue & 2) === 0 && (Ql |= l), yt === 4 && no(n, jt)), Qt(n, d), l === 1 && Ue === 0 && (o.mode & 1) === 0 && (Ui = nt() + 500, Rl && Kr()));
  }
  function Qt(n, o) {
    var l = n.callbackNode;
    ul(n, o);
    var d = fr(n, n === Ct ? jt : 0);
    if (d === 0) l !== null && sl(l), n.callbackNode = null, n.callbackPriority = 0;
    else if (o = d & -d, n.callbackPriority !== o) {
      if (l != null && sl(l), o === 1) n.tag === 0 ? PC(ey.bind(null, n)) : $g(ey.bind(null, n)), CC(function() {
        (Ue & 6) === 0 && Kr();
      }), l = null;
      else {
        switch (Ym(d)) {
          case 1:
            l = js;
            break;
          case 4:
            l = ll;
            break;
          case 16:
            l = wi;
            break;
          case 536870912:
            l = cl;
            break;
          default:
            l = wi;
        }
        l = ly(l, J0.bind(null, n));
      }
      n.callbackPriority = o, n.callbackNode = l;
    }
  }
  function J0(n, o) {
    if (tc = -1, nc = 0, (Ue & 6) !== 0) throw Error(r(327));
    var l = n.callbackNode;
    if (Yi() && n.callbackNode !== l) return null;
    var d = fr(n, n === Ct ? jt : 0);
    if (d === 0) return null;
    if ((d & 30) !== 0 || (d & n.expiredLanes) !== 0 || o) o = rc(n, d);
    else {
      o = d;
      var v = Ue;
      Ue |= 2;
      var k = ny();
      (Ct !== n || jt !== o) && (wr = null, Ui = nt() + 500, Bo(n, o));
      do
        try {
          qC();
          break;
        } catch (W) {
          ty(n, W);
        }
      while (!0);
      Kd(), ql.current = k, Ue = v, ft !== null ? o = 0 : (Ct = null, jt = 0, o = yt);
    }
    if (o !== 0) {
      if (o === 2 && (v = Is(n), v !== 0 && (d = v, o = Tf(n, v))), o === 1) throw l = sa, Bo(n, 0), no(n, d), Qt(n, nt()), l;
      if (o === 6) no(n, d);
      else {
        if (v = n.current.alternate, (d & 30) === 0 && !XC(v) && (o = rc(n, d), o === 2 && (k = Is(n), k !== 0 && (d = k, o = Tf(n, k))), o === 1)) throw l = sa, Bo(n, 0), no(n, d), Qt(n, nt()), l;
        switch (n.finishedWork = v, n.finishedLanes = d, o) {
          case 0:
          case 1:
            throw Error(r(345));
          case 2:
            Wo(n, qt, wr);
            break;
          case 3:
            if (no(n, d), (d & 130023424) === d && (o = Rf + 500 - nt(), 10 < o)) {
              if (fr(n, 0) !== 0) break;
              if (v = n.suspendedLanes, (v & d) !== d) {
                Wt(), n.pingedLanes |= n.suspendedLanes & v;
                break;
              }
              n.timeoutHandle = Ld(Wo.bind(null, n, qt, wr), o);
              break;
            }
            Wo(n, qt, wr);
            break;
          case 4:
            if (no(n, d), (d & 4194240) === d) break;
            for (o = n.eventTimes, v = -1; 0 < d; ) {
              var P = 31 - on(d);
              k = 1 << P, P = o[P], P > v && (v = P), d &= ~k;
            }
            if (d = v, d = nt() - d, d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * GC(d / 1960)) - d, 10 < d) {
              n.timeoutHandle = Ld(Wo.bind(null, n, qt, wr), d);
              break;
            }
            Wo(n, qt, wr);
            break;
          case 5:
            Wo(n, qt, wr);
            break;
          default:
            throw Error(r(329));
        }
      }
    }
    return Qt(n, nt()), n.callbackNode === l ? J0.bind(null, n) : null;
  }
  function Tf(n, o) {
    var l = aa;
    return n.current.memoizedState.isDehydrated && (Bo(n, o).flags |= 256), n = rc(n, o), n !== 2 && (o = qt, qt = l, o !== null && Df(o)), n;
  }
  function Df(n) {
    qt === null ? qt = n : qt.push.apply(qt, n);
  }
  function XC(n) {
    for (var o = n; ; ) {
      if (o.flags & 16384) {
        var l = o.updateQueue;
        if (l !== null && (l = l.stores, l !== null)) for (var d = 0; d < l.length; d++) {
          var v = l[d], k = v.getSnapshot;
          v = v.value;
          try {
            if (!jn(k(), v)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (l = o.child, o.subtreeFlags & 16384 && l !== null) l.return = o, o = l;
      else {
        if (o === n) break;
        for (; o.sibling === null; ) {
          if (o.return === null || o.return === n) return !0;
          o = o.return;
        }
        o.sibling.return = o.return, o = o.sibling;
      }
    }
    return !0;
  }
  function no(n, o) {
    for (o &= ~Pf, o &= ~Ql, n.suspendedLanes |= o, n.pingedLanes &= ~o, n = n.expirationTimes; 0 < o; ) {
      var l = 31 - on(o), d = 1 << l;
      n[l] = -1, o &= ~d;
    }
  }
  function ey(n) {
    if ((Ue & 6) !== 0) throw Error(r(327));
    Yi();
    var o = fr(n, 0);
    if ((o & 1) === 0) return Qt(n, nt()), null;
    var l = rc(n, o);
    if (n.tag !== 0 && l === 2) {
      var d = Is(n);
      d !== 0 && (o = d, l = Tf(n, d));
    }
    if (l === 1) throw l = sa, Bo(n, 0), no(n, o), Qt(n, nt()), l;
    if (l === 6) throw Error(r(345));
    return n.finishedWork = n.current.alternate, n.finishedLanes = o, Wo(n, qt, wr), Qt(n, nt()), null;
  }
  function Af(n, o) {
    var l = Ue;
    Ue |= 1;
    try {
      return n(o);
    } finally {
      Ue = l, Ue === 0 && (Ui = nt() + 500, Rl && Kr());
    }
  }
  function Vo(n) {
    eo !== null && eo.tag === 0 && (Ue & 6) === 0 && Yi();
    var o = Ue;
    Ue |= 1;
    var l = _n.transition, d = Ge;
    try {
      if (_n.transition = null, Ge = 1, n) return n();
    } finally {
      Ge = d, _n.transition = l, Ue = o, (Ue & 6) === 0 && Kr();
    }
  }
  function zf() {
    cn = Wi.current, Je(Wi);
  }
  function Bo(n, o) {
    n.finishedWork = null, n.finishedLanes = 0;
    var l = n.timeoutHandle;
    if (l !== -1 && (n.timeoutHandle = -1, SC(l)), ft !== null) for (l = ft.return; l !== null; ) {
      var d = l;
      switch (Wd(d), d.tag) {
        case 1:
          d = d.type.childContextTypes, d != null && Nl();
          break;
        case 3:
          Hi(), Je(Gt), Je(Lt), rf();
          break;
        case 5:
          tf(d);
          break;
        case 4:
          Hi();
          break;
        case 13:
          Je(rt);
          break;
        case 19:
          Je(rt);
          break;
        case 10:
          qd(d.type._context);
          break;
        case 22:
        case 23:
          zf();
      }
      l = l.return;
    }
    if (Ct = n, ft = n = ro(n.current, null), jt = cn = o, yt = 0, sa = null, Pf = Ql = Ho = 0, qt = aa = null, Lo !== null) {
      for (o = 0; o < Lo.length; o++) if (l = Lo[o], d = l.interleaved, d !== null) {
        l.interleaved = null;
        var v = d.next, k = l.pending;
        if (k !== null) {
          var P = k.next;
          k.next = v, d.next = P;
        }
        l.pending = d;
      }
      Lo = null;
    }
    return n;
  }
  function ty(n, o) {
    do {
      var l = ft;
      try {
        if (Kd(), Fl.current = Wl, Hl) {
          for (var d = ot.memoizedState; d !== null; ) {
            var v = d.queue;
            v !== null && (v.pending = null), d = d.next;
          }
          Hl = !1;
        }
        if (Fo = 0, St = gt = ot = null, ea = !1, ta = 0, Nf.current = null, l === null || l.return === null) {
          yt = 1, sa = o, ft = null;
          break;
        }
        e: {
          var k = n, P = l.return, W = l, Y = o;
          if (o = jt, W.flags |= 32768, Y !== null && typeof Y == "object" && typeof Y.then == "function") {
            var se = Y, de = W, me = de.tag;
            if ((de.mode & 1) === 0 && (me === 0 || me === 11 || me === 15)) {
              var ue = de.alternate;
              ue ? (de.updateQueue = ue.updateQueue, de.memoizedState = ue.memoizedState, de.lanes = ue.lanes) : (de.updateQueue = null, de.memoizedState = null);
            }
            var we = E0(P);
            if (we !== null) {
              we.flags &= -257, M0(we, P, W, k, o), we.mode & 1 && C0(k, se, o), o = we, Y = se;
              var Ce = o.updateQueue;
              if (Ce === null) {
                var Ee = /* @__PURE__ */ new Set();
                Ee.add(Y), o.updateQueue = Ee;
              } else Ce.add(Y);
              break e;
            } else {
              if ((o & 1) === 0) {
                C0(k, se, o), Of();
                break e;
              }
              Y = Error(r(426));
            }
          } else if (tt && W.mode & 1) {
            var ct = E0(P);
            if (ct !== null) {
              (ct.flags & 65536) === 0 && (ct.flags |= 256), M0(ct, P, W, k, o), Gd(Vi(Y, W));
              break e;
            }
          }
          k = Y = Vi(Y, W), yt !== 4 && (yt = 2), aa === null ? aa = [k] : aa.push(k), k = P;
          do {
            switch (k.tag) {
              case 3:
                k.flags |= 65536, o &= -o, k.lanes |= o;
                var ne = _0(k, Y, o);
                qg(k, ne);
                break e;
              case 1:
                W = Y;
                var Z = k.type, oe = k.stateNode;
                if ((k.flags & 128) === 0 && (typeof Z.getDerivedStateFromError == "function" || oe !== null && typeof oe.componentDidCatch == "function" && (Jr === null || !Jr.has(oe)))) {
                  k.flags |= 65536, o &= -o, k.lanes |= o;
                  var ye = S0(k, W, o);
                  qg(k, ye);
                  break e;
                }
            }
            k = k.return;
          } while (k !== null);
        }
        oy(l);
      } catch (Me) {
        o = Me, ft === l && l !== null && (ft = l = l.return);
        continue;
      }
      break;
    } while (!0);
  }
  function ny() {
    var n = ql.current;
    return ql.current = Wl, n === null ? Wl : n;
  }
  function Of() {
    (yt === 0 || yt === 3 || yt === 2) && (yt = 4), Ct === null || (Ho & 268435455) === 0 && (Ql & 268435455) === 0 || no(Ct, jt);
  }
  function rc(n, o) {
    var l = Ue;
    Ue |= 2;
    var d = ny();
    (Ct !== n || jt !== o) && (wr = null, Bo(n, o));
    do
      try {
        KC();
        break;
      } catch (v) {
        ty(n, v);
      }
    while (!0);
    if (Kd(), Ue = l, ql.current = d, ft !== null) throw Error(r(261));
    return Ct = null, jt = 0, yt;
  }
  function KC() {
    for (; ft !== null; ) ry(ft);
  }
  function qC() {
    for (; ft !== null && !id(); ) ry(ft);
  }
  function ry(n) {
    var o = ay(n.alternate, n, cn);
    n.memoizedProps = n.pendingProps, o === null ? oy(n) : ft = o, Nf.current = null;
  }
  function oy(n) {
    var o = n;
    do {
      var l = o.alternate;
      if (n = o.return, (o.flags & 32768) === 0) {
        if (l = VC(l, o, cn), l !== null) {
          ft = l;
          return;
        }
      } else {
        if (l = BC(l, o), l !== null) {
          l.flags &= 32767, ft = l;
          return;
        }
        if (n !== null) n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null;
        else {
          yt = 6, ft = null;
          return;
        }
      }
      if (o = o.sibling, o !== null) {
        ft = o;
        return;
      }
      ft = o = n;
    } while (o !== null);
    yt === 0 && (yt = 5);
  }
  function Wo(n, o, l) {
    var d = Ge, v = _n.transition;
    try {
      _n.transition = null, Ge = 1, QC(n, o, l, d);
    } finally {
      _n.transition = v, Ge = d;
    }
    return null;
  }
  function QC(n, o, l, d) {
    do
      Yi();
    while (eo !== null);
    if ((Ue & 6) !== 0) throw Error(r(327));
    l = n.finishedWork;
    var v = n.finishedLanes;
    if (l === null) return null;
    if (n.finishedWork = null, n.finishedLanes = 0, l === n.current) throw Error(r(177));
    n.callbackNode = null, n.callbackPriority = 0;
    var k = l.lanes | l.childLanes;
    if (pd(n, k), n === Ct && (ft = Ct = null, jt = 0), (l.subtreeFlags & 2064) === 0 && (l.flags & 2064) === 0 || Jl || (Jl = !0, ly(wi, function() {
      return Yi(), null;
    })), k = (l.flags & 15990) !== 0, (l.subtreeFlags & 15990) !== 0 || k) {
      k = _n.transition, _n.transition = null;
      var P = Ge;
      Ge = 1;
      var W = Ue;
      Ue |= 4, Nf.current = null, UC(n, l), X0(l, n), yC(zd), hl = !!Ad, zd = Ad = null, n.current = l, YC(l), al(), Ue = W, Ge = P, _n.transition = k;
    } else n.current = l;
    if (Jl && (Jl = !1, eo = n, ec = v), k = n.pendingLanes, k === 0 && (Jr = null), ld(l.stateNode), Qt(n, nt()), o !== null) for (d = n.onRecoverableError, l = 0; l < o.length; l++) v = o[l], d(v.value, { componentStack: v.stack, digest: v.digest });
    if (Zl) throw Zl = !1, n = jf, jf = null, n;
    return (ec & 1) !== 0 && n.tag !== 0 && Yi(), k = n.pendingLanes, (k & 1) !== 0 ? n === If ? la++ : (la = 0, If = n) : la = 0, Kr(), null;
  }
  function Yi() {
    if (eo !== null) {
      var n = Ym(ec), o = _n.transition, l = Ge;
      try {
        if (_n.transition = null, Ge = 16 > n ? 16 : n, eo === null) var d = !1;
        else {
          if (n = eo, eo = null, ec = 0, (Ue & 6) !== 0) throw Error(r(331));
          var v = Ue;
          for (Ue |= 4, _e = n.current; _e !== null; ) {
            var k = _e, P = k.child;
            if ((_e.flags & 16) !== 0) {
              var W = k.deletions;
              if (W !== null) {
                for (var Y = 0; Y < W.length; Y++) {
                  var se = W[Y];
                  for (_e = se; _e !== null; ) {
                    var de = _e;
                    switch (de.tag) {
                      case 0:
                      case 11:
                      case 15:
                        ia(8, de, k);
                    }
                    var me = de.child;
                    if (me !== null) me.return = de, _e = me;
                    else for (; _e !== null; ) {
                      de = _e;
                      var ue = de.sibling, we = de.return;
                      if (B0(de), de === se) {
                        _e = null;
                        break;
                      }
                      if (ue !== null) {
                        ue.return = we, _e = ue;
                        break;
                      }
                      _e = we;
                    }
                  }
                }
                var Ce = k.alternate;
                if (Ce !== null) {
                  var Ee = Ce.child;
                  if (Ee !== null) {
                    Ce.child = null;
                    do {
                      var ct = Ee.sibling;
                      Ee.sibling = null, Ee = ct;
                    } while (Ee !== null);
                  }
                }
                _e = k;
              }
            }
            if ((k.subtreeFlags & 2064) !== 0 && P !== null) P.return = k, _e = P;
            else e: for (; _e !== null; ) {
              if (k = _e, (k.flags & 2048) !== 0) switch (k.tag) {
                case 0:
                case 11:
                case 15:
                  ia(9, k, k.return);
              }
              var ne = k.sibling;
              if (ne !== null) {
                ne.return = k.return, _e = ne;
                break e;
              }
              _e = k.return;
            }
          }
          var Z = n.current;
          for (_e = Z; _e !== null; ) {
            P = _e;
            var oe = P.child;
            if ((P.subtreeFlags & 2064) !== 0 && oe !== null) oe.return = P, _e = oe;
            else e: for (P = Z; _e !== null; ) {
              if (W = _e, (W.flags & 2048) !== 0) try {
                switch (W.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Kl(9, W);
                }
              } catch (Me) {
                st(W, W.return, Me);
              }
              if (W === P) {
                _e = null;
                break e;
              }
              var ye = W.sibling;
              if (ye !== null) {
                ye.return = W.return, _e = ye;
                break e;
              }
              _e = W.return;
            }
          }
          if (Ue = v, Kr(), rn && typeof rn.onPostCommitFiberRoot == "function") try {
            rn.onPostCommitFiberRoot(bi, n);
          } catch {
          }
          d = !0;
        }
        return d;
      } finally {
        Ge = l, _n.transition = o;
      }
    }
    return !1;
  }
  function iy(n, o, l) {
    o = Vi(l, o), o = _0(n, o, 1), n = Qr(n, o, 1), o = Wt(), n !== null && (To(n, 1, o), Qt(n, o));
  }
  function st(n, o, l) {
    if (n.tag === 3) iy(n, n, l);
    else for (; o !== null; ) {
      if (o.tag === 3) {
        iy(o, n, l);
        break;
      } else if (o.tag === 1) {
        var d = o.stateNode;
        if (typeof o.type.getDerivedStateFromError == "function" || typeof d.componentDidCatch == "function" && (Jr === null || !Jr.has(d))) {
          n = Vi(l, n), n = S0(o, n, 1), o = Qr(o, n, 1), n = Wt(), o !== null && (To(o, 1, n), Qt(o, n));
          break;
        }
      }
      o = o.return;
    }
  }
  function ZC(n, o, l) {
    var d = n.pingCache;
    d !== null && d.delete(o), o = Wt(), n.pingedLanes |= n.suspendedLanes & l, Ct === n && (jt & l) === l && (yt === 4 || yt === 3 && (jt & 130023424) === jt && 500 > nt() - Rf ? Bo(n, 0) : Pf |= l), Qt(n, o);
  }
  function sy(n, o) {
    o === 0 && ((n.mode & 1) === 0 ? o = 1 : (o = _i, _i <<= 1, (_i & 130023424) === 0 && (_i = 4194304)));
    var l = Wt();
    n = yr(n, o), n !== null && (To(n, o, l), Qt(n, l));
  }
  function JC(n) {
    var o = n.memoizedState, l = 0;
    o !== null && (l = o.retryLane), sy(n, l);
  }
  function eE(n, o) {
    var l = 0;
    switch (n.tag) {
      case 13:
        var d = n.stateNode, v = n.memoizedState;
        v !== null && (l = v.retryLane);
        break;
      case 19:
        d = n.stateNode;
        break;
      default:
        throw Error(r(314));
    }
    d !== null && d.delete(o), sy(n, l);
  }
  var ay;
  ay = function(n, o, l) {
    if (n !== null) if (n.memoizedProps !== o.pendingProps || Gt.current) Kt = !0;
    else {
      if ((n.lanes & l) === 0 && (o.flags & 128) === 0) return Kt = !1, HC(n, o, l);
      Kt = (n.flags & 131072) !== 0;
    }
    else Kt = !1, tt && (o.flags & 1048576) !== 0 && Fg(o, Il, o.index);
    switch (o.lanes = 0, o.tag) {
      case 2:
        var d = o.type;
        Gl(n, o), n = o.pendingProps;
        var v = Di(o, Lt.current);
        Fi(o, l), v = af(null, o, d, n, v, l);
        var k = lf();
        return o.flags |= 1, typeof v == "object" && v !== null && typeof v.render == "function" && v.$$typeof === void 0 ? (o.tag = 1, o.memoizedState = null, o.updateQueue = null, Xt(d) ? (k = !0, Pl(o)) : k = !1, o.memoizedState = v.state !== null && v.state !== void 0 ? v.state : null, Jd(o), v.updater = Ul, o.stateNode = v, v._reactInternals = o, hf(o, d, n, l), o = vf(null, o, d, !0, k, l)) : (o.tag = 0, tt && k && Bd(o), Bt(null, o, v, l), o = o.child), o;
      case 16:
        d = o.elementType;
        e: {
          switch (Gl(n, o), n = o.pendingProps, v = d._init, d = v(d._payload), o.type = d, v = o.tag = nE(d), n = Tn(d, n), v) {
            case 0:
              o = yf(null, o, d, n, l);
              break e;
            case 1:
              o = T0(null, o, d, n, l);
              break e;
            case 11:
              o = N0(null, o, d, n, l);
              break e;
            case 14:
              o = P0(null, o, d, Tn(d.type, n), l);
              break e;
          }
          throw Error(r(
            306,
            d,
            ""
          ));
        }
        return o;
      case 0:
        return d = o.type, v = o.pendingProps, v = o.elementType === d ? v : Tn(d, v), yf(n, o, d, v, l);
      case 1:
        return d = o.type, v = o.pendingProps, v = o.elementType === d ? v : Tn(d, v), T0(n, o, d, v, l);
      case 3:
        e: {
          if (D0(o), n === null) throw Error(r(387));
          d = o.pendingProps, k = o.memoizedState, v = k.element, Kg(n, o), Ll(o, d, null, l);
          var P = o.memoizedState;
          if (d = P.element, k.isDehydrated) if (k = { element: d, isDehydrated: !1, cache: P.cache, pendingSuspenseBoundaries: P.pendingSuspenseBoundaries, transitions: P.transitions }, o.updateQueue.baseState = k, o.memoizedState = k, o.flags & 256) {
            v = Vi(Error(r(423)), o), o = A0(n, o, d, l, v);
            break e;
          } else if (d !== v) {
            v = Vi(Error(r(424)), o), o = A0(n, o, d, l, v);
            break e;
          } else for (ln = Yr(o.stateNode.containerInfo.firstChild), an = o, tt = !0, In = null, l = Gg(o, null, d, l), o.child = l; l; ) l.flags = l.flags & -3 | 4096, l = l.sibling;
          else {
            if (Oi(), d === v) {
              o = xr(n, o, l);
              break e;
            }
            Bt(n, o, d, l);
          }
          o = o.child;
        }
        return o;
      case 5:
        return Zg(o), n === null && Yd(o), d = o.type, v = o.pendingProps, k = n !== null ? n.memoizedProps : null, P = v.children, Od(d, v) ? P = null : k !== null && Od(d, k) && (o.flags |= 32), I0(n, o), Bt(n, o, P, l), o.child;
      case 6:
        return n === null && Yd(o), null;
      case 13:
        return z0(n, o, l);
      case 4:
        return ef(o, o.stateNode.containerInfo), d = o.pendingProps, n === null ? o.child = Li(o, null, d, l) : Bt(n, o, d, l), o.child;
      case 11:
        return d = o.type, v = o.pendingProps, v = o.elementType === d ? v : Tn(d, v), N0(n, o, d, v, l);
      case 7:
        return Bt(n, o, o.pendingProps, l), o.child;
      case 8:
        return Bt(n, o, o.pendingProps.children, l), o.child;
      case 12:
        return Bt(n, o, o.pendingProps.children, l), o.child;
      case 10:
        e: {
          if (d = o.type._context, v = o.pendingProps, k = o.memoizedProps, P = v.value, Ke(Al, d._currentValue), d._currentValue = P, k !== null) if (jn(k.value, P)) {
            if (k.children === v.children && !Gt.current) {
              o = xr(n, o, l);
              break e;
            }
          } else for (k = o.child, k !== null && (k.return = o); k !== null; ) {
            var W = k.dependencies;
            if (W !== null) {
              P = k.child;
              for (var Y = W.firstContext; Y !== null; ) {
                if (Y.context === d) {
                  if (k.tag === 1) {
                    Y = vr(-1, l & -l), Y.tag = 2;
                    var se = k.updateQueue;
                    if (se !== null) {
                      se = se.shared;
                      var de = se.pending;
                      de === null ? Y.next = Y : (Y.next = de.next, de.next = Y), se.pending = Y;
                    }
                  }
                  k.lanes |= l, Y = k.alternate, Y !== null && (Y.lanes |= l), Qd(
                    k.return,
                    l,
                    o
                  ), W.lanes |= l;
                  break;
                }
                Y = Y.next;
              }
            } else if (k.tag === 10) P = k.type === o.type ? null : k.child;
            else if (k.tag === 18) {
              if (P = k.return, P === null) throw Error(r(341));
              P.lanes |= l, W = P.alternate, W !== null && (W.lanes |= l), Qd(P, l, o), P = k.sibling;
            } else P = k.child;
            if (P !== null) P.return = k;
            else for (P = k; P !== null; ) {
              if (P === o) {
                P = null;
                break;
              }
              if (k = P.sibling, k !== null) {
                k.return = P.return, P = k;
                break;
              }
              P = P.return;
            }
            k = P;
          }
          Bt(n, o, v.children, l), o = o.child;
        }
        return o;
      case 9:
        return v = o.type, d = o.pendingProps.children, Fi(o, l), v = bn(v), d = d(v), o.flags |= 1, Bt(n, o, d, l), o.child;
      case 14:
        return d = o.type, v = Tn(d, o.pendingProps), v = Tn(d.type, v), P0(n, o, d, v, l);
      case 15:
        return R0(n, o, o.type, o.pendingProps, l);
      case 17:
        return d = o.type, v = o.pendingProps, v = o.elementType === d ? v : Tn(d, v), Gl(n, o), o.tag = 1, Xt(d) ? (n = !0, Pl(o)) : n = !1, Fi(o, l), b0(o, d, v), hf(o, d, v, l), vf(null, o, d, !0, n, l);
      case 19:
        return L0(n, o, l);
      case 22:
        return j0(n, o, l);
    }
    throw Error(r(156, o.tag));
  };
  function ly(n, o) {
    return il(n, o);
  }
  function tE(n, o, l, d) {
    this.tag = n, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = o, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = d, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Sn(n, o, l, d) {
    return new tE(n, o, l, d);
  }
  function Lf(n) {
    return n = n.prototype, !(!n || !n.isReactComponent);
  }
  function nE(n) {
    if (typeof n == "function") return Lf(n) ? 1 : 0;
    if (n != null) {
      if (n = n.$$typeof, n === ee) return 11;
      if (n === H) return 14;
    }
    return 2;
  }
  function ro(n, o) {
    var l = n.alternate;
    return l === null ? (l = Sn(n.tag, o, n.key, n.mode), l.elementType = n.elementType, l.type = n.type, l.stateNode = n.stateNode, l.alternate = n, n.alternate = l) : (l.pendingProps = o, l.type = n.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = n.flags & 14680064, l.childLanes = n.childLanes, l.lanes = n.lanes, l.child = n.child, l.memoizedProps = n.memoizedProps, l.memoizedState = n.memoizedState, l.updateQueue = n.updateQueue, o = n.dependencies, l.dependencies = o === null ? null : { lanes: o.lanes, firstContext: o.firstContext }, l.sibling = n.sibling, l.index = n.index, l.ref = n.ref, l;
  }
  function oc(n, o, l, d, v, k) {
    var P = 2;
    if (d = n, typeof n == "function") Lf(n) && (P = 1);
    else if (typeof n == "string") P = 5;
    else e: switch (n) {
      case O:
        return Uo(l.children, v, k, o);
      case L:
        P = 8, v |= 8;
        break;
      case V:
        return n = Sn(12, l, o, v | 2), n.elementType = V, n.lanes = k, n;
      case K:
        return n = Sn(13, l, o, v), n.elementType = K, n.lanes = k, n;
      case I:
        return n = Sn(19, l, o, v), n.elementType = I, n.lanes = k, n;
      case B:
        return ic(l, v, k, o);
      default:
        if (typeof n == "object" && n !== null) switch (n.$$typeof) {
          case q:
            P = 10;
            break e;
          case U:
            P = 9;
            break e;
          case ee:
            P = 11;
            break e;
          case H:
            P = 14;
            break e;
          case F:
            P = 16, d = null;
            break e;
        }
        throw Error(r(130, n == null ? n : typeof n, ""));
    }
    return o = Sn(P, l, o, v), o.elementType = n, o.type = d, o.lanes = k, o;
  }
  function Uo(n, o, l, d) {
    return n = Sn(7, n, d, o), n.lanes = l, n;
  }
  function ic(n, o, l, d) {
    return n = Sn(22, n, d, o), n.elementType = B, n.lanes = l, n.stateNode = { isHidden: !1 }, n;
  }
  function $f(n, o, l) {
    return n = Sn(6, n, null, o), n.lanes = l, n;
  }
  function Ff(n, o, l) {
    return o = Sn(4, n.children !== null ? n.children : [], n.key, o), o.lanes = l, o.stateNode = { containerInfo: n.containerInfo, pendingChildren: null, implementation: n.implementation }, o;
  }
  function rE(n, o, l, d, v) {
    this.tag = o, this.containerInfo = n, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Io(0), this.expirationTimes = Io(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Io(0), this.identifierPrefix = d, this.onRecoverableError = v, this.mutableSourceEagerHydrationData = null;
  }
  function Hf(n, o, l, d, v, k, P, W, Y) {
    return n = new rE(n, o, l, W, Y), o === 1 ? (o = 1, k === !0 && (o |= 8)) : o = 0, k = Sn(3, null, null, o), n.current = k, k.stateNode = n, k.memoizedState = { element: d, isDehydrated: l, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Jd(k), n;
  }
  function oE(n, o, l) {
    var d = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: j, key: d == null ? null : "" + d, children: n, containerInfo: o, implementation: l };
  }
  function cy(n) {
    if (!n) return Xr;
    n = n._reactInternals;
    e: {
      if (Gn(n) !== n || n.tag !== 1) throw Error(r(170));
      var o = n;
      do {
        switch (o.tag) {
          case 3:
            o = o.stateNode.context;
            break e;
          case 1:
            if (Xt(o.type)) {
              o = o.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        o = o.return;
      } while (o !== null);
      throw Error(r(171));
    }
    if (n.tag === 1) {
      var l = n.type;
      if (Xt(l)) return Og(n, l, o);
    }
    return o;
  }
  function uy(n, o, l, d, v, k, P, W, Y) {
    return n = Hf(l, d, !0, n, v, k, P, W, Y), n.context = cy(null), l = n.current, d = Wt(), v = to(l), k = vr(d, v), k.callback = o ?? null, Qr(l, k, v), n.current.lanes = v, To(n, v, d), Qt(n, d), n;
  }
  function sc(n, o, l, d) {
    var v = o.current, k = Wt(), P = to(v);
    return l = cy(l), o.context === null ? o.context = l : o.pendingContext = l, o = vr(k, P), o.payload = { element: n }, d = d === void 0 ? null : d, d !== null && (o.callback = d), n = Qr(v, o, P), n !== null && (zn(n, v, P, k), Ol(n, v, P)), P;
  }
  function ac(n) {
    if (n = n.current, !n.child) return null;
    switch (n.child.tag) {
      case 5:
        return n.child.stateNode;
      default:
        return n.child.stateNode;
    }
  }
  function dy(n, o) {
    if (n = n.memoizedState, n !== null && n.dehydrated !== null) {
      var l = n.retryLane;
      n.retryLane = l !== 0 && l < o ? l : o;
    }
  }
  function Vf(n, o) {
    dy(n, o), (n = n.alternate) && dy(n, o);
  }
  function iE() {
    return null;
  }
  var fy = typeof reportError == "function" ? reportError : function(n) {
    console.error(n);
  };
  function Bf(n) {
    this._internalRoot = n;
  }
  lc.prototype.render = Bf.prototype.render = function(n) {
    var o = this._internalRoot;
    if (o === null) throw Error(r(409));
    sc(n, o, null, null);
  }, lc.prototype.unmount = Bf.prototype.unmount = function() {
    var n = this._internalRoot;
    if (n !== null) {
      this._internalRoot = null;
      var o = n.containerInfo;
      Vo(function() {
        sc(null, n, null, null);
      }), o[pr] = null;
    }
  };
  function lc(n) {
    this._internalRoot = n;
  }
  lc.prototype.unstable_scheduleHydration = function(n) {
    if (n) {
      var o = Km();
      n = { blockedOn: null, target: n, priority: o };
      for (var l = 0; l < Br.length && o !== 0 && o < Br[l].priority; l++) ;
      Br.splice(l, 0, n), l === 0 && Zm(n);
    }
  };
  function Wf(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11);
  }
  function cc(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11 && (n.nodeType !== 8 || n.nodeValue !== " react-mount-point-unstable "));
  }
  function py() {
  }
  function sE(n, o, l, d, v) {
    if (v) {
      if (typeof d == "function") {
        var k = d;
        d = function() {
          var se = ac(P);
          k.call(se);
        };
      }
      var P = uy(o, d, n, 0, null, !1, !1, "", py);
      return n._reactRootContainer = P, n[pr] = P.current, Ys(n.nodeType === 8 ? n.parentNode : n), Vo(), P;
    }
    for (; v = n.lastChild; ) n.removeChild(v);
    if (typeof d == "function") {
      var W = d;
      d = function() {
        var se = ac(Y);
        W.call(se);
      };
    }
    var Y = Hf(n, 0, !1, null, null, !1, !1, "", py);
    return n._reactRootContainer = Y, n[pr] = Y.current, Ys(n.nodeType === 8 ? n.parentNode : n), Vo(function() {
      sc(o, Y, l, d);
    }), Y;
  }
  function uc(n, o, l, d, v) {
    var k = l._reactRootContainer;
    if (k) {
      var P = k;
      if (typeof v == "function") {
        var W = v;
        v = function() {
          var Y = ac(P);
          W.call(Y);
        };
      }
      sc(o, P, n, v);
    } else P = sE(l, o, n, v, d);
    return ac(P);
  }
  Gm = function(n) {
    switch (n.tag) {
      case 3:
        var o = n.stateNode;
        if (o.current.memoizedState.isDehydrated) {
          var l = jo(o.pendingLanes);
          l !== 0 && (Si(o, l | 1), Qt(o, nt()), (Ue & 6) === 0 && (Ui = nt() + 500, Kr()));
        }
        break;
      case 13:
        Vo(function() {
          var d = yr(n, 1);
          if (d !== null) {
            var v = Wt();
            zn(d, n, 1, v);
          }
        }), Vf(n, 1);
    }
  }, hd = function(n) {
    if (n.tag === 13) {
      var o = yr(n, 134217728);
      if (o !== null) {
        var l = Wt();
        zn(o, n, 134217728, l);
      }
      Vf(n, 134217728);
    }
  }, Xm = function(n) {
    if (n.tag === 13) {
      var o = to(n), l = yr(n, o);
      if (l !== null) {
        var d = Wt();
        zn(l, n, o, d);
      }
      Vf(n, o);
    }
  }, Km = function() {
    return Ge;
  }, qm = function(n, o) {
    var l = Ge;
    try {
      return Ge = n, o();
    } finally {
      Ge = l;
    }
  }, ze = function(n, o, l) {
    switch (o) {
      case "input":
        if (je(n, l), o = l.name, l.type === "radio" && o != null) {
          for (l = n; l.parentNode; ) l = l.parentNode;
          for (l = l.querySelectorAll("input[name=" + JSON.stringify("" + o) + '][type="radio"]'), o = 0; o < l.length; o++) {
            var d = l[o];
            if (d !== n && d.form === n.form) {
              var v = Ml(d);
              if (!v) throw Error(r(90));
              ge(d), je(d, v);
            }
          }
        }
        break;
      case "textarea":
        tn(n, l);
        break;
      case "select":
        o = l.value, o != null && lt(n, !!l.multiple, o, !1);
    }
  }, Yn = Af, Ot = Vo;
  var aE = { usingClientEntryPoint: !1, Events: [Ks, Ii, Ml, yn, Rn, Af] }, ca = { findFiberByHostInstance: Do, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, lE = { bundleType: ca.bundleType, version: ca.version, rendererPackageName: ca.rendererPackageName, rendererConfig: ca.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: M.ReactCurrentDispatcher, findHostInstanceByFiber: function(n) {
    return n = rl(n), n === null ? null : n.stateNode;
  }, findFiberByHostInstance: ca.findFiberByHostInstance || iE, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var dc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!dc.isDisabled && dc.supportsFiber) try {
      bi = dc.inject(lE), rn = dc;
    } catch {
    }
  }
  return Zt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = aE, Zt.createPortal = function(n, o) {
    var l = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Wf(o)) throw Error(r(200));
    return oE(n, o, null, l);
  }, Zt.createRoot = function(n, o) {
    if (!Wf(n)) throw Error(r(299));
    var l = !1, d = "", v = fy;
    return o != null && (o.unstable_strictMode === !0 && (l = !0), o.identifierPrefix !== void 0 && (d = o.identifierPrefix), o.onRecoverableError !== void 0 && (v = o.onRecoverableError)), o = Hf(n, 1, !1, null, null, l, !1, d, v), n[pr] = o.current, Ys(n.nodeType === 8 ? n.parentNode : n), new Bf(o);
  }, Zt.findDOMNode = function(n) {
    if (n == null) return null;
    if (n.nodeType === 1) return n;
    var o = n._reactInternals;
    if (o === void 0)
      throw typeof n.render == "function" ? Error(r(188)) : (n = Object.keys(n).join(","), Error(r(268, n)));
    return n = rl(o), n = n === null ? null : n.stateNode, n;
  }, Zt.flushSync = function(n) {
    return Vo(n);
  }, Zt.hydrate = function(n, o, l) {
    if (!cc(o)) throw Error(r(200));
    return uc(null, n, o, !0, l);
  }, Zt.hydrateRoot = function(n, o, l) {
    if (!Wf(n)) throw Error(r(405));
    var d = l != null && l.hydratedSources || null, v = !1, k = "", P = fy;
    if (l != null && (l.unstable_strictMode === !0 && (v = !0), l.identifierPrefix !== void 0 && (k = l.identifierPrefix), l.onRecoverableError !== void 0 && (P = l.onRecoverableError)), o = uy(o, null, n, 1, l ?? null, v, !1, k, P), n[pr] = o.current, Ys(n), d) for (n = 0; n < d.length; n++) l = d[n], v = l._getVersion, v = v(l._source), o.mutableSourceEagerHydrationData == null ? o.mutableSourceEagerHydrationData = [l, v] : o.mutableSourceEagerHydrationData.push(
      l,
      v
    );
    return new lc(o);
  }, Zt.render = function(n, o, l) {
    if (!cc(o)) throw Error(r(200));
    return uc(null, n, o, !1, l);
  }, Zt.unmountComponentAtNode = function(n) {
    if (!cc(n)) throw Error(r(40));
    return n._reactRootContainer ? (Vo(function() {
      uc(null, null, n, !1, function() {
        n._reactRootContainer = null, n[pr] = null;
      });
    }), !0) : !1;
  }, Zt.unstable_batchedUpdates = Af, Zt.unstable_renderSubtreeIntoContainer = function(n, o, l, d) {
    if (!cc(l)) throw Error(r(200));
    if (n == null || n._reactInternals === void 0) throw Error(r(38));
    return uc(n, o, l, !1, d);
  }, Zt.version = "18.3.1-next-f1338f8080-20240426", Zt;
}
var Sy;
function Tx() {
  if (Sy) return Xf.exports;
  Sy = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (t) {
        console.error(t);
      }
  }
  return e(), Xf.exports = xE(), Xf.exports;
}
var Cy;
function wE() {
  if (Cy) return pc;
  Cy = 1;
  var e = Tx();
  return pc.createRoot = e.createRoot, pc.hydrateRoot = e.hydrateRoot, pc;
}
var bE = wE(), w = La();
const Dx = /* @__PURE__ */ Ix(w), fi = /* @__PURE__ */ fE({
  __proto__: null,
  default: Dx
}, [w]), kE = (e) => (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
function _E(e, t, r = []) {
  if (t == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: kE(e),
    size: 24,
    node: t,
    ...r.length > 0 ? { aliases: r } : {}
  };
}
const SE = (e) => {
  let t = "", r = !1;
  for (const i of e) {
    if (i === "-" || i === "_" || i <= " ") {
      r = t.length > 0;
      continue;
    }
    t.length === 0 ? t += i.toLowerCase() : t += r ? i.toUpperCase() : i, r = !1;
  }
  return t;
}, CE = (e) => {
  const t = SE(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, Ap = (...e) => {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of r.split(/\s+/))
        i && t.add(i);
  return [...t].join(" ");
}, Gi = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
function Qf(e) {
  return e != null;
}
function EE(e, t = {}) {
  var g, x;
  const r = t.attributeNames ?? {}, i = (b) => r[b] ?? b, s = e.size ?? e.width ?? Gi.width, a = e.size ?? e.height ?? Gi.height, c = ((g = e.aliases) == null ? void 0 : g.filter((b) => typeof b == "string" && b.trim() !== "").map((b) => `lucide-${b}`)) ?? [], u = [...e.name ? [`lucide-${e.name}`] : [], ...c], f = ((x = t.className) == null ? void 0 : x.split(" ").filter(Boolean)) ?? [], p = t.includeDefaultClasses === !1 ? Ap(...f) : Ap("lucide", ...u, ...f);
  let m = t.strokeWidth ?? Gi["stroke-width"];
  if (t.absoluteStrokeWidth) {
    const b = Number(m) * Number(e.size ?? e.width ?? Gi.width) / Number(t.size ?? t.width ?? Gi.width);
    Number.isFinite(b) && (m = b);
  }
  return [
    "svg",
    {
      ...Object.entries(Gi).reduce((b, [_, S]) => (b[i(_)] = S, b), {}),
      ..."color" in t && t.color && {
        [i("stroke")]: t.color
      },
      ..."size" in t && Qf(t.size) && {
        [i("width")]: t.size,
        [i("height")]: t.size
      },
      ..."width" in t && Qf(t.width) && {
        [i("width")]: t.width
      },
      ..."height" in t && Qf(t.height) && {
        [i("height")]: t.height
      },
      [i("stroke-width")]: m,
      ...p && {
        [i("class")]: p
      },
      [i("viewBox")]: `0 0 ${s} ${a}`,
      ...t.hasA11yProp === !1 ? {
        [i("aria-hidden")]: "true"
      } : {},
      ..."attributes" in t && t.attributes
    },
    e.node.map((b) => {
      const [_, S, C] = b, N = t.nonScalingStroke ? { [i("vector-effect")]: "non-scaling-stroke", ...S } : S;
      return C ? [_, N, C] : [_, N];
    })
  ];
}
function ME(e, t = {}) {
  return EE(e, {
    ...t,
    attributeNames: {
      ...t.attributeNames,
      class: "className",
      "stroke-width": "strokeWidth",
      "stroke-linecap": "strokeLinecap",
      "stroke-linejoin": "strokeLinejoin",
      "vector-effect": "vectorEffect"
    }
  });
}
const NE = (e) => {
  if (e == null || typeof e != "object")
    return !1;
  for (const t in e)
    if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null)
      return !0;
  return !1;
}, PE = w.createContext({}), RE = () => w.useContext(PE), jE = w.forwardRef(
  ({
    color: e,
    size: t,
    width: r,
    height: i,
    strokeWidth: s,
    absoluteStrokeWidth: a,
    nonScalingStroke: c,
    className: u = "",
    children: f,
    iconNode: p = [],
    icon: m = {
      node: p,
      aliases: [],
      size: 24
    },
    ...h
  }, g) => {
    const {
      size: x = 24,
      strokeWidth: b = 2,
      absoluteStrokeWidth: _ = !1,
      nonScalingStroke: S = !1,
      color: C = "currentColor",
      className: N = ""
    } = RE() ?? {}, E = !!f || NE(h), [M, A, j = []] = ME(m, {
      color: e ?? C,
      width: r ?? t ?? x,
      height: i ?? t ?? x,
      strokeWidth: s ?? b,
      absoluteStrokeWidth: a ?? _,
      nonScalingStroke: c ?? S,
      className: Ap(N, u),
      hasA11yProp: E,
      attributes: h
    });
    return w.createElement(
      M,
      {
        ref: g,
        ...A
      },
      [
        ...j.map(([O, L]) => w.createElement(O, L)),
        ...Array.isArray(f) ? f : [f]
      ]
    );
  }
);
function fe(e, t = [], r = []) {
  const i = typeof e == "string" ? _E(e, t, r) : e, s = w.forwardRef(
    ({ className: a, ...c }, u) => w.createElement(jE, {
      ref: u,
      icon: i,
      className: a,
      ...c
    })
  );
  return i.name && (s.displayName = CE(i.name)), s;
}
const Ax = {
  name: "activity",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
        key: "169zse"
      }
    ]
  ]
};
Ax.node;
const mu = fe(Ax), zx = {
  name: "alarm-clock",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "13", r: "8", key: "3y4lt7" }],
    ["path", { d: "M12 9v4l2 2", key: "1c63tq" }],
    ["path", { d: "M5 3 2 6", key: "18tl5t" }],
    ["path", { d: "m22 6-3-3", key: "1opdir" }],
    ["path", { d: "M6.38 18.7 4 21", key: "17xu3x" }],
    ["path", { d: "M17.64 18.67 20 21", key: "kv2oe2" }]
  ]
};
zx.node;
const IE = fe(zx), Ox = {
  name: "ampersand",
  size: 24,
  node: [
    ["path", { d: "M16 12h3", key: "4uvgyw" }],
    [
      "path",
      {
        d: "M17.5 12a8 8 0 0 1-8 8A4.5 4.5 0 0 1 5 15.5c0-6 8-4 8-8.5a3 3 0 1 0-6 0c0 3 2.5 8.5 12 13",
        key: "nfoe1t"
      }
    ]
  ]
};
Ox.node;
const TE = fe(Ox), Lx = {
  name: "arrow-down-to-line",
  size: 24,
  node: [
    ["path", { d: "M12 17V3", key: "1cwfxf" }],
    ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
    ["path", { d: "M19 21H5", key: "150jfl" }]
  ]
};
Lx.node;
const DE = fe(Lx), $x = {
  name: "arrow-up-down",
  size: 24,
  node: [
    ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
    ["path", { d: "M17 20V4", key: "1ejh1v" }],
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }]
  ]
};
$x.node;
const AE = fe($x), Fx = {
  name: "arrow-up-to-line",
  size: 24,
  node: [
    ["path", { d: "M5 3h14", key: "7usisc" }],
    ["path", { d: "m18 13-6-6-6 6", key: "1kf1n9" }],
    ["path", { d: "M12 7v14", key: "1akyts" }]
  ]
};
Fx.node;
const zE = fe(Fx), Hx = {
  name: "arrows-from-axis-dashed-horizontal",
  size: 24,
  node: [
    ["path", { d: "M10 12H8", key: "s88cx1" }],
    ["path", { d: "M12 16v6", key: "c8a4gj" }],
    ["path", { d: "M12 2v6", key: "fhb6o6" }],
    ["path", { d: "M16 12h-2", key: "10asgb" }],
    ["path", { d: "M22 12h-2", key: "14jgyd" }],
    ["path", { d: "M4 12H2", key: "rhcxmi" }],
    ["path", { d: "m9 19 3 3 3-3", key: "1fhphp" }],
    ["path", { d: "m9 5 3-3 3 3", key: "l8vdw6" }]
  ],
  aliases: ["unfold-vertical"]
};
Hx.node;
const OE = fe(Hx), Vx = {
  name: "arrows-to-axis-dashed-horizontal",
  size: 24,
  node: [
    ["path", { d: "M10 12H8", key: "s88cx1" }],
    ["path", { d: "M12 22v-6", key: "6o8u61" }],
    ["path", { d: "M12 8V2", key: "1wkif3" }],
    ["path", { d: "m15 19-3-3-3 3", key: "e37ymu" }],
    ["path", { d: "m15 5-3 3-3-3", key: "19d6lf" }],
    ["path", { d: "M16 12h-2", key: "10asgb" }],
    ["path", { d: "M22 12h-2", key: "14jgyd" }],
    ["path", { d: "M4 12H2", key: "rhcxmi" }]
  ],
  aliases: ["fold-vertical"]
};
Vx.node;
const LE = fe(Vx), Bx = {
  name: "ban",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M4.929 4.929 19.07 19.071", key: "196cmz" }]
  ]
};
Bx.node;
const $E = fe(Bx), Wx = {
  name: "bell",
  size: 24,
  node: [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
    [
      "path",
      {
        d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
        key: "11g9vi"
      }
    ]
  ]
};
Wx.node;
const FE = fe(Wx), Ux = {
  name: "between-horizontal-start",
  size: 24,
  node: [
    ["rect", { width: "13", height: "7", x: "8", y: "3", rx: "1", key: "pkso9a" }],
    ["path", { d: "m2 9 3 3-3 3", key: "1agib5" }],
    ["rect", { width: "13", height: "7", x: "8", y: "14", rx: "1", key: "1q5fc1" }]
  ],
  aliases: ["between-horizonal-start"]
};
Ux.node;
const HE = fe(Ux), Yx = {
  name: "binary",
  size: 24,
  node: [
    ["rect", { x: "14", y: "14", width: "4", height: "6", rx: "2", key: "p02svl" }],
    ["rect", { x: "6", y: "4", width: "4", height: "6", rx: "2", key: "xm4xkj" }],
    ["path", { d: "M6 20h4", key: "1i6q5t" }],
    ["path", { d: "M14 10h4", key: "ru81e7" }],
    ["path", { d: "M6 14h2v6", key: "16z9wg" }],
    ["path", { d: "M14 4h2v6", key: "1idq9u" }]
  ]
};
Yx.node;
const VE = fe(Yx), Gx = {
  name: "box",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",
        key: "hh9hay"
      }
    ],
    ["path", { d: "m3.3 7 8.7 5 8.7-5", key: "g66t2b" }],
    ["path", { d: "M12 22V12", key: "d0xqtd" }]
  ]
};
Gx.node;
const Ch = fe(Gx), Xx = {
  name: "boxes",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",
        key: "lc1i9w"
      }
    ],
    ["path", { d: "m7 16.5-4.74-2.85", key: "1o9zyk" }],
    ["path", { d: "m7 16.5 5-3", key: "va8pkn" }],
    ["path", { d: "M7 16.5v5.17", key: "jnp8gn" }],
    [
      "path",
      {
        d: "M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",
        key: "8zsnat"
      }
    ],
    ["path", { d: "m17 16.5-5-3", key: "8arw3v" }],
    ["path", { d: "m17 16.5 4.74-2.85", key: "8rfmw" }],
    ["path", { d: "M17 16.5v5.17", key: "k6z78m" }],
    [
      "path",
      {
        d: "M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",
        key: "1xygjf"
      }
    ],
    ["path", { d: "M12 8 7.26 5.15", key: "1vbdud" }],
    ["path", { d: "m12 8 4.74-2.85", key: "3rx089" }],
    ["path", { d: "M12 13.5V8", key: "1io7kd" }]
  ]
};
Xx.node;
const BE = fe(Xx), Kx = {
  name: "braces",
  size: 24,
  node: [
    [
      "path",
      { d: "M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1", key: "ezmyqa" }
    ],
    [
      "path",
      {
        d: "M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1",
        key: "e1hn23"
      }
    ]
  ],
  aliases: ["curly-braces"]
};
Kx.node;
const WE = fe(Kx), qx = {
  name: "calculator",
  size: 24,
  node: [
    ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", key: "1nb95v" }],
    ["line", { x1: "8", x2: "16", y1: "6", y2: "6", key: "x4nwl0" }],
    ["line", { x1: "16", x2: "16", y1: "14", y2: "18", key: "wjye3r" }],
    ["path", { d: "M16 10h.01", key: "1m94wz" }],
    ["path", { d: "M12 10h.01", key: "1nrarc" }],
    ["path", { d: "M8 10h.01", key: "19clt8" }],
    ["path", { d: "M12 14h.01", key: "1etili" }],
    ["path", { d: "M8 14h.01", key: "6423bh" }],
    ["path", { d: "M12 18h.01", key: "mhygvu" }],
    ["path", { d: "M8 18h.01", key: "lrp35t" }]
  ]
};
qx.node;
const UE = fe(qx), Qx = {
  name: "calendar-clock",
  size: 24,
  node: [
    ["path", { d: "M16 2v3", key: "otl347" }],
    ["path", { d: "M17 15.5v1.7l1 .625", key: "100ewj" }],
    ["path", { d: "M21 8.936V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h3.935", key: "g2sirp" }],
    ["path", { d: "M3 9h9.873", key: "7y8bi6" }],
    ["path", { d: "M8 2v3", key: "1ioesn" }],
    ["circle", { cx: "17", cy: "17", r: "5", key: "1op1d2" }]
  ]
};
Qx.node;
const Zx = fe(Qx), Jx = {
  name: "camera",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",
        key: "18u6gg"
      }
    ],
    ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
  ]
};
Jx.node;
const YE = fe(Jx), ew = {
  name: "case-sensitive",
  size: 24,
  node: [
    ["path", { d: "m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16", key: "d5nyq2" }],
    ["path", { d: "M22 9v7", key: "pvm9v3" }],
    ["path", { d: "M3.304 13h6.392", key: "1q3zxz" }],
    ["circle", { cx: "18.5", cy: "12.5", r: "3.5", key: "z97x68" }]
  ]
};
ew.node;
const GE = fe(ew), tw = {
  name: "chart-area",
  size: 24,
  node: [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    [
      "path",
      {
        d: "M7 11.207a.5.5 0 0 1 .146-.353l2-2a.5.5 0 0 1 .708 0l3.292 3.292a.5.5 0 0 0 .708 0l4.292-4.292a.5.5 0 0 1 .854.353V16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z",
        key: "q0gr47"
      }
    ]
  ],
  aliases: ["area-chart"]
};
tw.node;
const XE = fe(tw), nw = {
  name: "chart-column",
  size: 24,
  node: [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "M18 17V9", key: "2bz60n" }],
    ["path", { d: "M13 17V5", key: "1frdt8" }],
    ["path", { d: "M8 17v-3", key: "17ska0" }]
  ],
  aliases: ["bar-chart-3"]
};
nw.node;
const KE = fe(nw), rw = {
  name: "chart-line",
  size: 24,
  node: [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "m19 9-5 5-4-4-3 3", key: "2osh9i" }]
  ],
  aliases: ["line-chart"]
};
rw.node;
const qE = fe(rw), ow = {
  name: "chart-scatter",
  size: 24,
  node: [
    ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }],
    ["circle", { cx: "18.5", cy: "5.5", r: ".5", fill: "currentColor", key: "lysivs" }],
    ["circle", { cx: "11.5", cy: "11.5", r: ".5", fill: "currentColor", key: "byv1b8" }],
    ["circle", { cx: "7.5", cy: "16.5", r: ".5", fill: "currentColor", key: "nkw3mc" }],
    ["circle", { cx: "17.5", cy: "14.5", r: ".5", fill: "currentColor", key: "1gjh6j" }],
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }]
  ],
  aliases: ["scatter-chart"]
};
ow.node;
const QE = fe(ow), iw = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
iw.node;
const sw = fe(iw), aw = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
aw.node;
const ZE = fe(aw), lw = {
  name: "chevron-left",
  size: 24,
  node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
};
lw.node;
const JE = fe(lw), cw = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
cw.node;
const eM = fe(cw), uw = {
  name: "chevrons-left-right",
  size: 24,
  node: [
    ["path", { d: "m9 7-5 5 5 5", key: "j5w590" }],
    ["path", { d: "m15 7 5 5-5 5", key: "1bl6da" }]
  ]
};
uw.node;
const tM = fe(uw), dw = {
  name: "chevrons-up-down",
  size: 24,
  node: [
    ["path", { d: "m7 15 5 5 5-5", key: "1hf1tw" }],
    ["path", { d: "m7 9 5-5 5 5", key: "sgt6xg" }]
  ]
};
dw.node;
const Eh = fe(dw), fw = {
  name: "circle-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
  ],
  aliases: ["check-circle-2"]
};
fw.node;
const nM = fe(fw), pw = {
  name: "circle-dot",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ]
};
pw.node;
const Mh = fe(pw), hw = {
  name: "clock",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
  ]
};
hw.node;
const rM = fe(hw), mw = {
  name: "code-xml",
  size: 24,
  node: [
    ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
    ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
    ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
  ],
  aliases: ["code-2"]
};
mw.node;
const oM = fe(mw), gw = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
gw.node;
const Nh = fe(gw), yw = {
  name: "diff",
  size: 24,
  node: [
    ["path", { d: "M12 3v14", key: "7cf3v8" }],
    ["path", { d: "M5 10h14", key: "elsbfy" }],
    ["path", { d: "M5 21h14", key: "11awu3" }]
  ]
};
yw.node;
const iM = fe(yw), vw = {
  name: "divide",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "6", r: "1", key: "1bh7o1" }],
    ["line", { x1: "5", x2: "19", y1: "12", y2: "12", key: "13b5wn" }],
    ["circle", { cx: "12", cy: "18", r: "1", key: "lqb9t5" }]
  ]
};
vw.node;
const sM = fe(vw), xw = {
  name: "download",
  size: 24,
  node: [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ]
};
xw.node;
const aM = fe(xw), ww = {
  name: "ellipsis-vertical",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
    ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
  ],
  aliases: ["more-vertical"]
};
ww.node;
const lM = fe(ww), bw = {
  name: "euro",
  size: 24,
  node: [
    ["path", { d: "M4 10h12", key: "1y6xl8" }],
    ["path", { d: "M4 14h9", key: "1loblj" }],
    [
      "path",
      {
        d: "M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2",
        key: "1j6lzo"
      }
    ]
  ]
};
bw.node;
const cM = fe(bw), kw = {
  name: "fan",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z",
        key: "484a7f"
      }
    ],
    ["path", { d: "M12 12v.01", key: "u5ubse" }]
  ]
};
kw.node;
const uM = fe(kw), _w = {
  name: "git-branch",
  size: 24,
  node: [
    ["path", { d: "M15 6a9 9 0 0 0-9 9V3", key: "1cii5b" }],
    ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
    ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }]
  ]
};
_w.node;
const dM = fe(_w), Sw = {
  name: "git-merge",
  size: 24,
  node: [
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M6 21V9a9 9 0 0 0 9 9", key: "7kw0sc" }]
  ]
};
Sw.node;
const fM = fe(Sw), Cw = {
  name: "hash",
  size: 24,
  node: [
    ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
    ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
    ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
    ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
  ]
};
Cw.node;
const Gc = fe(Cw), Ew = {
  name: "hourglass",
  size: 24,
  node: [
    ["path", { d: "M5 22h14", key: "ehvnwv" }],
    ["path", { d: "M5 2h14", key: "pdyrp9" }],
    [
      "path",
      {
        d: "M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22",
        key: "1d314k"
      }
    ],
    [
      "path",
      {
        d: "M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2",
        key: "1vvvr6"
      }
    ]
  ]
};
Ew.node;
const pM = fe(Ew), Mw = {
  name: "info",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 16v-4", key: "1dtifu" }],
    ["path", { d: "M12 8h.01", key: "e9boi3" }]
  ]
};
Mw.node;
const hM = fe(Mw), Nw = {
  name: "layout-grid",
  size: 24,
  node: [
    ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
    ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
    ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
    ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
  ]
};
Nw.node;
const mM = fe(Nw), Pw = {
  name: "life-buoy",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m4.93 4.93 4.24 4.24", key: "1ymg45" }],
    ["path", { d: "m14.83 9.17 4.24-4.24", key: "1cb5xl" }],
    ["path", { d: "m14.83 14.83 4.24 4.24", key: "q42g0n" }],
    ["path", { d: "m9.17 14.83-4.24 4.24", key: "bqpfvv" }],
    ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }]
  ]
};
Pw.node;
const gM = fe(Pw), Rw = {
  name: "lightbulb",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
        key: "1gvzjb"
      }
    ],
    ["path", { d: "M9 18h6", key: "x1upvd" }],
    ["path", { d: "M10 22h4", key: "ceow96" }]
  ]
};
Rw.node;
const yM = fe(Rw), jw = {
  name: "list-checks",
  size: 24,
  node: [
    ["path", { d: "M13 5h8", key: "a7qcls" }],
    ["path", { d: "M13 12h8", key: "h98zly" }],
    ["path", { d: "M13 19h8", key: "c3s6r1" }],
    ["path", { d: "m3 17 2 2 4-4", key: "1jhpwq" }],
    ["path", { d: "m3 7 2 2 4-4", key: "1obspn" }]
  ]
};
jw.node;
const vM = fe(jw), Iw = {
  name: "list-ordered",
  size: 24,
  node: [
    ["path", { d: "M11 5h10", key: "1cz7ny" }],
    ["path", { d: "M11 12h10", key: "1438ji" }],
    ["path", { d: "M11 19h10", key: "11t30w" }],
    ["path", { d: "M4 4h1v5", key: "10yrso" }],
    ["path", { d: "M4 9h2", key: "r1h2o0" }],
    ["path", { d: "M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02", key: "xtkcd5" }]
  ]
};
Iw.node;
const xM = fe(Iw), Tw = {
  name: "list",
  size: 24,
  node: [
    ["path", { d: "M3 5h.01", key: "18ugdj" }],
    ["path", { d: "M3 12h.01", key: "nlz23k" }],
    ["path", { d: "M3 19h.01", key: "noohij" }],
    ["path", { d: "M8 5h13", key: "1pao27" }],
    ["path", { d: "M8 12h13", key: "1za7za" }],
    ["path", { d: "M8 19h13", key: "m83p4d" }]
  ]
};
Tw.node;
const zp = fe(Tw), Dw = {
  name: "lock",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ]
};
Dw.node;
const wM = fe(Dw), Aw = {
  name: "log-out",
  size: 24,
  node: [
    ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
    ["path", { d: "M21 12H9", key: "dn1m92" }],
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
  ]
};
Aw.node;
const zw = fe(Aw), Ow = {
  name: "menu",
  size: 24,
  node: [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }]
  ]
};
Ow.node;
const Lw = fe(Ow), $w = {
  name: "minus",
  size: 24,
  node: [["path", { d: "M5 12h14", key: "1ays0h" }]]
};
$w.node;
const bM = fe($w), Fw = {
  name: "mouse-pointer-click",
  size: 24,
  node: [
    ["path", { d: "M14 4.1 12 6", key: "ita8i4" }],
    ["path", { d: "m5.1 8-2.9-.8", key: "1go3kf" }],
    ["path", { d: "m6 12-1.9 2", key: "mnht97" }],
    ["path", { d: "M7.2 2.2 8 5.1", key: "1cfko1" }],
    [
      "path",
      {
        d: "M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z",
        key: "s0h3yz"
      }
    ]
  ]
};
Fw.node;
const Hw = fe(Fw), Vw = {
  name: "panel-left",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }]
  ],
  aliases: ["sidebar"]
};
Vw.node;
const kM = fe(Vw), Bw = {
  name: "percent",
  size: 24,
  node: [
    ["line", { x1: "19", x2: "5", y1: "5", y2: "19", key: "1x9vlm" }],
    ["circle", { cx: "6.5", cy: "6.5", r: "2.5", key: "4mh3h7" }],
    ["circle", { cx: "17.5", cy: "17.5", r: "2.5", key: "1mdrzq" }]
  ]
};
Bw.node;
const _M = fe(Bw), Ww = {
  name: "pin",
  size: 24,
  node: [
    ["path", { d: "M12 17v5", key: "bb1du9" }],
    [
      "path",
      {
        d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",
        key: "1nkz8b"
      }
    ]
  ]
};
Ww.node;
const SM = fe(Ww), Uw = {
  name: "play",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
        key: "10ikf1"
      }
    ]
  ]
};
Uw.node;
const CM = fe(Uw), Yw = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
Yw.node;
const pi = fe(Yw), Gw = {
  name: "power-off",
  size: 24,
  node: [
    ["path", { d: "M18.36 6.64A9 9 0 0 1 20.77 15", key: "dxknvb" }],
    ["path", { d: "M6.16 6.16a9 9 0 1 0 12.68 12.68", key: "1x7qb5" }],
    ["path", { d: "M12 2v4", key: "3427ic" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]
};
Gw.node;
const EM = fe(Gw), Xw = {
  name: "power",
  size: 24,
  node: [
    ["path", { d: "M12 2v10", key: "mnfbl" }],
    ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]
  ]
};
Xw.node;
const MM = fe(Xw), Kw = {
  name: "radio",
  size: 24,
  node: [
    ["path", { d: "M16.247 7.761a6 6 0 0 1 0 8.478", key: "1fwjs5" }],
    ["path", { d: "M19.075 4.933a10 10 0 0 1 0 14.134", key: "ehdyv1" }],
    ["path", { d: "M4.925 19.067a10 10 0 0 1 0-14.134", key: "1q22gi" }],
    ["path", { d: "M7.753 16.239a6 6 0 0 1 0-8.478", key: "r2q7qm" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
  ]
};
Kw.node;
const NM = fe(Kw), qw = {
  name: "redo-2",
  size: 24,
  node: [
    ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
    ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
  ]
};
qw.node;
const PM = fe(qw), Qw = {
  name: "repeat",
  size: 24,
  node: [
    ["path", { d: "m17 2 4 4-4 4", key: "nntrym" }],
    ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }],
    ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }],
    ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }]
  ]
};
Qw.node;
const RM = fe(Qw), Zw = {
  name: "rotate-ccw-clock",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
    ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
  ],
  aliases: ["history"]
};
Zw.node;
const Jw = fe(Zw), e1 = {
  name: "rotate-ccw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ]
};
e1.node;
const jM = fe(e1), t1 = {
  name: "save",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
        key: "1c8476"
      }
    ],
    ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
    ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
  ]
};
t1.node;
const IM = fe(t1), n1 = {
  name: "scaling",
  size: 24,
  node: [
    ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
    ["path", { d: "M14 15H9v-5", key: "pi4jk9" }],
    ["path", { d: "M16 3h5v5", key: "1806ms" }],
    ["path", { d: "M21 3 9 15", key: "15kdhq" }]
  ]
};
n1.node;
const TM = fe(n1), r1 = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
r1.node;
const Ph = fe(r1), o1 = {
  name: "settings-2",
  size: 24,
  node: [
    ["path", { d: "M14 17H5", key: "gfn3mx" }],
    ["path", { d: "M19 7h-9", key: "6i9tg" }],
    ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
    ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
  ]
};
o1.node;
const DM = fe(o1), i1 = {
  name: "shield",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ]
  ]
};
i1.node;
const AM = fe(i1), s1 = {
  name: "sigma",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2",
        key: "wuwx1p"
      }
    ]
  ]
};
s1.node;
const a1 = fe(s1), l1 = {
  name: "sliders-horizontal",
  size: 24,
  node: [
    ["path", { d: "M10 5H3", key: "1qgfaw" }],
    ["path", { d: "M12 19H3", key: "yhmn1j" }],
    ["path", { d: "M14 3v4", key: "1sua03" }],
    ["path", { d: "M16 17v4", key: "1q0r14" }],
    ["path", { d: "M21 12h-9", key: "1o4lsq" }],
    ["path", { d: "M21 19h-5", key: "1rlt1p" }],
    ["path", { d: "M21 5h-7", key: "1oszz2" }],
    ["path", { d: "M8 10v4", key: "tgpxqk" }],
    ["path", { d: "M8 12H3", key: "a7s4jb" }]
  ]
};
l1.node;
const zM = fe(l1), c1 = {
  name: "split",
  size: 24,
  node: [
    ["path", { d: "M16 3h5v5", key: "1806ms" }],
    ["path", { d: "M8 3H3v5", key: "15dfkv" }],
    ["path", { d: "M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3", key: "1qrqzj" }],
    ["path", { d: "m15 9 6-6", key: "ko1vev" }]
  ]
};
c1.node;
const OM = fe(c1), u1 = {
  name: "square-function",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["path", { d: "M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3", key: "m1af9g" }],
    ["path", { d: "M9 11.2h5.7", key: "3zgcl2" }]
  ],
  aliases: ["function-square"]
};
u1.node;
const LM = fe(u1), d1 = {
  name: "sticky-note",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z",
        key: "1dfntj"
      }
    ],
    ["path", { d: "M15 3v5a1 1 0 0 0 1 1h5", key: "6s6qgf" }]
  ]
};
d1.node;
const f1 = fe(d1), p1 = {
  name: "superscript",
  size: 24,
  node: [
    ["path", { d: "m4 19 8-8", key: "hr47gm" }],
    ["path", { d: "m12 19-8-8", key: "1dhhmo" }],
    [
      "path",
      {
        d: "M20 12h-4c0-1.5.442-2 1.5-2.5S20 8.334 20 7.002c0-.472-.17-.93-.484-1.29a2.105 2.105 0 0 0-2.617-.436c-.42.239-.738.614-.899 1.06",
        key: "1dfcux"
      }
    ]
  ]
};
p1.node;
const $M = fe(p1), h1 = {
  name: "table-properties",
  size: 24,
  node: [
    ["path", { d: "M15 3v18", key: "14nvp0" }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M21 9H3", key: "1338ky" }],
    ["path", { d: "M21 15H3", key: "9uk58r" }]
  ]
};
h1.node;
const FM = fe(h1), m1 = {
  name: "tally-5",
  size: 24,
  node: [
    ["path", { d: "M4 4v16", key: "6qkkli" }],
    ["path", { d: "M9 4v16", key: "81ygyz" }],
    ["path", { d: "M14 4v16", key: "12vmem" }],
    ["path", { d: "M19 4v16", key: "8ij5ei" }],
    ["path", { d: "M22 6 2 18", key: "h9moai" }]
  ]
};
m1.node;
const HM = fe(m1), g1 = {
  name: "target",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
  ]
};
g1.node;
const VM = fe(g1), y1 = {
  name: "text-search",
  size: 24,
  node: [
    ["path", { d: "M21 5H3", key: "1fi0y6" }],
    ["path", { d: "M10 12H3", key: "1ulcyk" }],
    ["path", { d: "M10 19H3", key: "108z41" }],
    ["circle", { cx: "17", cy: "15", r: "3", key: "1upz2a" }],
    ["path", { d: "m21 19-1.9-1.9", key: "dwi7p8" }]
  ]
};
y1.node;
const BM = fe(y1), v1 = {
  name: "thermometer",
  size: 24,
  node: [["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]]
};
v1.node;
const WM = fe(v1), x1 = {
  name: "timer-off",
  size: 24,
  node: [
    ["path", { d: "M10 2h4", key: "n1abiw" }],
    ["path", { d: "M4.6 11a8 8 0 0 0 1.7 8.7 8 8 0 0 0 8.7 1.7", key: "10he05" }],
    ["path", { d: "M7.4 7.4a8 8 0 0 1 10.3 1 8 8 0 0 1 .9 10.2", key: "15f7sh" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M12 12v-2", key: "fwoke6" }]
  ]
};
x1.node;
const UM = fe(x1), w1 = {
  name: "timer",
  size: 24,
  node: [
    ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
    ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
    ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]
  ]
};
w1.node;
const YM = fe(w1), b1 = {
  name: "toggle-left",
  size: 24,
  node: [
    ["circle", { cx: "9", cy: "12", r: "3", key: "u3jwor" }],
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
  ]
};
b1.node;
const GM = fe(b1), k1 = {
  name: "toggle-right",
  size: 24,
  node: [
    ["circle", { cx: "15", cy: "12", r: "3", key: "1afu0r" }],
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
  ]
};
k1.node;
const Xc = fe(k1), _1 = {
  name: "trash",
  size: 24,
  node: [
    ["path", { d: "M10 11v6", key: "nco0om" }],
    ["path", { d: "M14 11v6", key: "outv1u" }],
    ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
  ],
  aliases: ["trash-2"]
};
_1.node;
const XM = fe(_1), S1 = {
  name: "trending-up",
  size: 24,
  node: [
    ["path", { d: "M16 7h6v6", key: "box55l" }],
    ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
  ]
};
S1.node;
const KM = fe(S1), C1 = {
  name: "triangle-exclamation-point",
  size: 24,
  node: [
    [
      "path",
      {
        d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
        key: "wmoenq"
      }
    ],
    ["path", { d: "M12 9v4", key: "juzpu7" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ],
  aliases: ["alert-triangle", "triangle-alert"]
};
C1.node;
const E1 = fe(C1), M1 = {
  name: "triangle",
  size: 24,
  node: [
    [
      "path",
      { d: "M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z", key: "14u9p9" }
    ]
  ]
};
M1.node;
const qM = fe(M1), N1 = {
  name: "type",
  size: 24,
  node: [
    ["path", { d: "M12 4v16", key: "1654pz" }],
    ["path", { d: "M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2", key: "e0r10z" }],
    ["path", { d: "M9 20h6", key: "s66wpe" }]
  ]
};
N1.node;
const ka = fe(N1), P1 = {
  name: "undo-2",
  size: 24,
  node: [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
  ]
};
P1.node;
const QM = fe(P1), R1 = {
  name: "upload",
  size: 24,
  node: [
    ["path", { d: "M12 3v12", key: "1x0j5s" }],
    ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
  ]
};
R1.node;
const ZM = fe(R1), j1 = {
  name: "user",
  size: 24,
  node: [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
    ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
  ]
};
j1.node;
const Ey = fe(j1), I1 = {
  name: "waves-horizontal",
  size: 24,
  node: [
    ["path", { d: "M2 12q2.5 2 5 0t5 0 5 0 5 0", key: "8ddzzs" }],
    ["path", { d: "M2 19q2.5 2 5 0t5 0 5 0 5 0", key: "1wj4st" }],
    ["path", { d: "M2 5q2.5 2 5 0t5 0 5 0 5 0", key: "69x50u" }]
  ],
  aliases: ["waves"]
};
I1.node;
const JM = fe(I1), T1 = {
  name: "workflow",
  size: 24,
  node: [
    ["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" }],
    ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
    ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" }]
  ]
};
T1.node;
const D1 = fe(T1), A1 = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
A1.node;
const Ar = fe(A1), z1 = {
  name: "zap",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z",
        key: "1v7up4"
      }
    ]
  ]
};
z1.node;
const Op = fe(z1);
function ht(e) {
  if (typeof e == "string" || typeof e == "number") return "" + e;
  let t = "";
  if (Array.isArray(e))
    for (let r = 0, i; r < e.length; r++)
      (i = ht(e[r])) !== "" && (t += (t && " ") + i);
  else
    for (let r in e)
      e[r] && (t += (t && " ") + r);
  return t;
}
var eN = { value: () => {
} };
function gu() {
  for (var e = 0, t = arguments.length, r = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in r || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    r[i] = [];
  }
  return new Oc(r);
}
function Oc(e) {
  this._ = e;
}
function tN(e, t) {
  return e.trim().split(/^|\s+/).map(function(r) {
    var i = "", s = r.indexOf(".");
    if (s >= 0 && (i = r.slice(s + 1), r = r.slice(0, s)), r && !t.hasOwnProperty(r)) throw new Error("unknown type: " + r);
    return { type: r, name: i };
  });
}
Oc.prototype = gu.prototype = {
  constructor: Oc,
  on: function(e, t) {
    var r = this._, i = tN(e + "", r), s, a = -1, c = i.length;
    if (arguments.length < 2) {
      for (; ++a < c; ) if ((s = (e = i[a]).type) && (s = nN(r[s], e.name))) return s;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++a < c; )
      if (s = (e = i[a]).type) r[s] = My(r[s], e.name, t);
      else if (t == null) for (s in r) r[s] = My(r[s], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var r in t) e[r] = t[r].slice();
    return new Oc(e);
  },
  call: function(e, t) {
    if ((s = arguments.length - 2) > 0) for (var r = new Array(s), i = 0, s, a; i < s; ++i) r[i] = arguments[i + 2];
    if (!this._.hasOwnProperty(e)) throw new Error("unknown type: " + e);
    for (a = this._[e], i = 0, s = a.length; i < s; ++i) a[i].value.apply(t, r);
  },
  apply: function(e, t, r) {
    if (!this._.hasOwnProperty(e)) throw new Error("unknown type: " + e);
    for (var i = this._[e], s = 0, a = i.length; s < a; ++s) i[s].value.apply(t, r);
  }
};
function nN(e, t) {
  for (var r = 0, i = e.length, s; r < i; ++r)
    if ((s = e[r]).name === t)
      return s.value;
}
function My(e, t, r) {
  for (var i = 0, s = e.length; i < s; ++i)
    if (e[i].name === t) {
      e[i] = eN, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return r != null && e.push({ name: t, value: r }), e;
}
var Lp = "http://www.w3.org/1999/xhtml", Ny = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Lp,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function yu(e) {
  var t = e += "", r = t.indexOf(":");
  return r >= 0 && (t = e.slice(0, r)) !== "xmlns" && (e = e.slice(r + 1)), Ny.hasOwnProperty(t) ? { space: Ny[t], local: e } : e;
}
function rN(e) {
  return function() {
    var t = this.ownerDocument, r = this.namespaceURI;
    return r === Lp && t.documentElement.namespaceURI === Lp ? t.createElement(e) : t.createElementNS(r, e);
  };
}
function oN(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function O1(e) {
  var t = yu(e);
  return (t.local ? oN : rN)(t);
}
function iN() {
}
function Rh(e) {
  return e == null ? iN : function() {
    return this.querySelector(e);
  };
}
function sN(e) {
  typeof e != "function" && (e = Rh(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = new Array(c), f, p, m = 0; m < c; ++m)
      (f = a[m]) && (p = e.call(f, f.__data__, m, a)) && ("__data__" in f && (p.__data__ = f.__data__), u[m] = p);
  return new fn(i, this._parents);
}
function aN(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function lN() {
  return [];
}
function L1(e) {
  return e == null ? lN : function() {
    return this.querySelectorAll(e);
  };
}
function cN(e) {
  return function() {
    return aN(e.apply(this, arguments));
  };
}
function uN(e) {
  typeof e == "function" ? e = cN(e) : e = L1(e);
  for (var t = this._groups, r = t.length, i = [], s = [], a = 0; a < r; ++a)
    for (var c = t[a], u = c.length, f, p = 0; p < u; ++p)
      (f = c[p]) && (i.push(e.call(f, f.__data__, p, c)), s.push(f));
  return new fn(i, s);
}
function $1(e) {
  return function() {
    return this.matches(e);
  };
}
function F1(e) {
  return function(t) {
    return t.matches(e);
  };
}
var dN = Array.prototype.find;
function fN(e) {
  return function() {
    return dN.call(this.children, e);
  };
}
function pN() {
  return this.firstElementChild;
}
function hN(e) {
  return this.select(e == null ? pN : fN(typeof e == "function" ? e : F1(e)));
}
var mN = Array.prototype.filter;
function gN() {
  return Array.from(this.children);
}
function yN(e) {
  return function() {
    return mN.call(this.children, e);
  };
}
function vN(e) {
  return this.selectAll(e == null ? gN : yN(typeof e == "function" ? e : F1(e)));
}
function xN(e) {
  typeof e != "function" && (e = $1(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = [], f, p = 0; p < c; ++p)
      (f = a[p]) && e.call(f, f.__data__, p, a) && u.push(f);
  return new fn(i, this._parents);
}
function H1(e) {
  return new Array(e.length);
}
function wN() {
  return new fn(this._enter || this._groups.map(H1), this._parents);
}
function Kc(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Kc.prototype = {
  constructor: Kc,
  appendChild: function(e) {
    return this._parent.insertBefore(e, this._next);
  },
  insertBefore: function(e, t) {
    return this._parent.insertBefore(e, t);
  },
  querySelector: function(e) {
    return this._parent.querySelector(e);
  },
  querySelectorAll: function(e) {
    return this._parent.querySelectorAll(e);
  }
};
function bN(e) {
  return function() {
    return e;
  };
}
function kN(e, t, r, i, s, a) {
  for (var c = 0, u, f = t.length, p = a.length; c < p; ++c)
    (u = t[c]) ? (u.__data__ = a[c], i[c] = u) : r[c] = new Kc(e, a[c]);
  for (; c < f; ++c)
    (u = t[c]) && (s[c] = u);
}
function _N(e, t, r, i, s, a, c) {
  var u, f, p = /* @__PURE__ */ new Map(), m = t.length, h = a.length, g = new Array(m), x;
  for (u = 0; u < m; ++u)
    (f = t[u]) && (g[u] = x = c.call(f, f.__data__, u, t) + "", p.has(x) ? s[u] = f : p.set(x, f));
  for (u = 0; u < h; ++u)
    x = c.call(e, a[u], u, a) + "", (f = p.get(x)) ? (i[u] = f, f.__data__ = a[u], p.delete(x)) : r[u] = new Kc(e, a[u]);
  for (u = 0; u < m; ++u)
    (f = t[u]) && p.get(g[u]) === f && (s[u] = f);
}
function SN(e) {
  return e.__data__;
}
function CN(e, t) {
  if (!arguments.length) return Array.from(this, SN);
  var r = t ? _N : kN, i = this._parents, s = this._groups;
  typeof e != "function" && (e = bN(e));
  for (var a = s.length, c = new Array(a), u = new Array(a), f = new Array(a), p = 0; p < a; ++p) {
    var m = i[p], h = s[p], g = h.length, x = EN(e.call(m, m && m.__data__, p, i)), b = x.length, _ = u[p] = new Array(b), S = c[p] = new Array(b), C = f[p] = new Array(g);
    r(m, h, _, S, C, x, t);
    for (var N = 0, E = 0, M, A; N < b; ++N)
      if (M = _[N]) {
        for (N >= E && (E = N + 1); !(A = S[E]) && ++E < b; ) ;
        M._next = A || null;
      }
  }
  return c = new fn(c, i), c._enter = u, c._exit = f, c;
}
function EN(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function MN() {
  return new fn(this._exit || this._groups.map(H1), this._parents);
}
function NN(e, t, r) {
  var i = this.enter(), s = this, a = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (s = t(s), s && (s = s.selection())), r == null ? a.remove() : r(a), i && s ? i.merge(s).order() : s;
}
function PN(e) {
  for (var t = e.selection ? e.selection() : e, r = this._groups, i = t._groups, s = r.length, a = i.length, c = Math.min(s, a), u = new Array(s), f = 0; f < c; ++f)
    for (var p = r[f], m = i[f], h = p.length, g = u[f] = new Array(h), x, b = 0; b < h; ++b)
      (x = p[b] || m[b]) && (g[b] = x);
  for (; f < s; ++f)
    u[f] = r[f];
  return new fn(u, this._parents);
}
function RN() {
  for (var e = this._groups, t = -1, r = e.length; ++t < r; )
    for (var i = e[t], s = i.length - 1, a = i[s], c; --s >= 0; )
      (c = i[s]) && (a && c.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(c, a), a = c);
  return this;
}
function jN(e) {
  e || (e = IN);
  function t(h, g) {
    return h && g ? e(h.__data__, g.__data__) : !h - !g;
  }
  for (var r = this._groups, i = r.length, s = new Array(i), a = 0; a < i; ++a) {
    for (var c = r[a], u = c.length, f = s[a] = new Array(u), p, m = 0; m < u; ++m)
      (p = c[m]) && (f[m] = p);
    f.sort(t);
  }
  return new fn(s, this._parents).order();
}
function IN(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function TN() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function DN() {
  return Array.from(this);
}
function AN() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, a = i.length; s < a; ++s) {
      var c = i[s];
      if (c) return c;
    }
  return null;
}
function zN() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function ON() {
  return !this.node();
}
function LN(e) {
  for (var t = this._groups, r = 0, i = t.length; r < i; ++r)
    for (var s = t[r], a = 0, c = s.length, u; a < c; ++a)
      (u = s[a]) && e.call(u, u.__data__, a, s);
  return this;
}
function $N(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function FN(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function HN(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function VN(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function BN(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttribute(e) : this.setAttribute(e, r);
  };
}
function WN(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, r);
  };
}
function UN(e, t) {
  var r = yu(e);
  if (arguments.length < 2) {
    var i = this.node();
    return r.local ? i.getAttributeNS(r.space, r.local) : i.getAttribute(r);
  }
  return this.each((t == null ? r.local ? FN : $N : typeof t == "function" ? r.local ? WN : BN : r.local ? VN : HN)(r, t));
}
function V1(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function YN(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function GN(e, t, r) {
  return function() {
    this.style.setProperty(e, t, r);
  };
}
function XN(e, t, r) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, r);
  };
}
function KN(e, t, r) {
  return arguments.length > 1 ? this.each((t == null ? YN : typeof t == "function" ? XN : GN)(e, t, r ?? "")) : ds(this.node(), e);
}
function ds(e, t) {
  return e.style.getPropertyValue(t) || V1(e).getComputedStyle(e, null).getPropertyValue(t);
}
function qN(e) {
  return function() {
    delete this[e];
  };
}
function QN(e, t) {
  return function() {
    this[e] = t;
  };
}
function ZN(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? delete this[e] : this[e] = r;
  };
}
function JN(e, t) {
  return arguments.length > 1 ? this.each((t == null ? qN : typeof t == "function" ? ZN : QN)(e, t)) : this.node()[e];
}
function B1(e) {
  return e.trim().split(/^|\s+/);
}
function jh(e) {
  return e.classList || new W1(e);
}
function W1(e) {
  this._node = e, this._names = B1(e.getAttribute("class") || "");
}
W1.prototype = {
  add: function(e) {
    var t = this._names.indexOf(e);
    t < 0 && (this._names.push(e), this._node.setAttribute("class", this._names.join(" ")));
  },
  remove: function(e) {
    var t = this._names.indexOf(e);
    t >= 0 && (this._names.splice(t, 1), this._node.setAttribute("class", this._names.join(" ")));
  },
  contains: function(e) {
    return this._names.indexOf(e) >= 0;
  }
};
function U1(e, t) {
  for (var r = jh(e), i = -1, s = t.length; ++i < s; ) r.add(t[i]);
}
function Y1(e, t) {
  for (var r = jh(e), i = -1, s = t.length; ++i < s; ) r.remove(t[i]);
}
function eP(e) {
  return function() {
    U1(this, e);
  };
}
function tP(e) {
  return function() {
    Y1(this, e);
  };
}
function nP(e, t) {
  return function() {
    (t.apply(this, arguments) ? U1 : Y1)(this, e);
  };
}
function rP(e, t) {
  var r = B1(e + "");
  if (arguments.length < 2) {
    for (var i = jh(this.node()), s = -1, a = r.length; ++s < a; ) if (!i.contains(r[s])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? nP : t ? eP : tP)(r, t));
}
function oP() {
  this.textContent = "";
}
function iP(e) {
  return function() {
    this.textContent = e;
  };
}
function sP(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function aP(e) {
  return arguments.length ? this.each(e == null ? oP : (typeof e == "function" ? sP : iP)(e)) : this.node().textContent;
}
function lP() {
  this.innerHTML = "";
}
function cP(e) {
  return function() {
    this.innerHTML = e;
  };
}
function uP(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function dP(e) {
  return arguments.length ? this.each(e == null ? lP : (typeof e == "function" ? uP : cP)(e)) : this.node().innerHTML;
}
function fP() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function pP() {
  return this.each(fP);
}
function hP() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function mP() {
  return this.each(hP);
}
function gP(e) {
  var t = typeof e == "function" ? e : O1(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function yP() {
  return null;
}
function vP(e, t) {
  var r = typeof e == "function" ? e : O1(e), i = t == null ? yP : typeof t == "function" ? t : Rh(t);
  return this.select(function() {
    return this.insertBefore(r.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function xP() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function wP() {
  return this.each(xP);
}
function bP() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function kP() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function _P(e) {
  return this.select(e ? kP : bP);
}
function SP(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function CP(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function EP(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var r = "", i = t.indexOf(".");
    return i >= 0 && (r = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: r };
  });
}
function MP(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var r = 0, i = -1, s = t.length, a; r < s; ++r)
        a = t[r], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++i] = a;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function NP(e, t, r) {
  return function() {
    var i = this.__on, s, a = CP(t);
    if (i) {
      for (var c = 0, u = i.length; c < u; ++c)
        if ((s = i[c]).type === e.type && s.name === e.name) {
          this.removeEventListener(s.type, s.listener, s.options), this.addEventListener(s.type, s.listener = a, s.options = r), s.value = t;
          return;
        }
    }
    this.addEventListener(e.type, a, r), s = { type: e.type, name: e.name, value: t, listener: a, options: r }, i ? i.push(s) : this.__on = [s];
  };
}
function PP(e, t, r) {
  var i = EP(e + ""), s, a = i.length, c;
  if (arguments.length < 2) {
    var u = this.node().__on;
    if (u) {
      for (var f = 0, p = u.length, m; f < p; ++f)
        for (s = 0, m = u[f]; s < a; ++s)
          if ((c = i[s]).type === m.type && c.name === m.name)
            return m.value;
    }
    return;
  }
  for (u = t ? NP : MP, s = 0; s < a; ++s) this.each(u(i[s], t, r));
  return this;
}
function G1(e, t, r) {
  var i = V1(e), s = i.CustomEvent;
  typeof s == "function" ? s = new s(t, r) : (s = i.document.createEvent("Event"), r ? (s.initEvent(t, r.bubbles, r.cancelable), s.detail = r.detail) : s.initEvent(t, !1, !1)), e.dispatchEvent(s);
}
function RP(e, t) {
  return function() {
    return G1(this, e, t);
  };
}
function jP(e, t) {
  return function() {
    return G1(this, e, t.apply(this, arguments));
  };
}
function IP(e, t) {
  return this.each((typeof t == "function" ? jP : RP)(e, t));
}
function* TP() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, a = i.length, c; s < a; ++s)
      (c = i[s]) && (yield c);
}
var X1 = [null];
function fn(e, t) {
  this._groups = e, this._parents = t;
}
function $a() {
  return new fn([[document.documentElement]], X1);
}
function DP() {
  return this;
}
fn.prototype = $a.prototype = {
  constructor: fn,
  select: sN,
  selectAll: uN,
  selectChild: hN,
  selectChildren: vN,
  filter: xN,
  data: CN,
  enter: wN,
  exit: MN,
  join: NN,
  merge: PN,
  selection: DP,
  order: RN,
  sort: jN,
  call: TN,
  nodes: DN,
  node: AN,
  size: zN,
  empty: ON,
  each: LN,
  attr: UN,
  style: KN,
  property: JN,
  classed: rP,
  text: aP,
  html: dP,
  raise: pP,
  lower: mP,
  append: gP,
  insert: vP,
  remove: wP,
  clone: _P,
  datum: SP,
  on: PP,
  dispatch: IP,
  [Symbol.iterator]: TP
};
function dn(e) {
  return typeof e == "string" ? new fn([[document.querySelector(e)]], [document.documentElement]) : new fn([[e]], X1);
}
var AP = 0;
function Py() {
  this._ = "@" + (++AP).toString(36);
}
Py.prototype = {
  constructor: Py,
  get: function(e) {
    for (var t = this._; !(t in e); ) if (!(e = e.parentNode)) return;
    return e[t];
  },
  set: function(e, t) {
    return e[this._] = t;
  },
  remove: function(e) {
    return this._ in e && delete e[this._];
  },
  toString: function() {
    return this._;
  }
};
function zP(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function Ln(e, t) {
  if (e = zP(e), t === void 0 && (t = e.currentTarget), t) {
    var r = t.ownerSVGElement || t;
    if (r.createSVGPoint) {
      var i = r.createSVGPoint();
      return i.x = e.clientX, i.y = e.clientY, i = i.matrixTransform(t.getScreenCTM().inverse()), [i.x, i.y];
    }
    if (t.getBoundingClientRect) {
      var s = t.getBoundingClientRect();
      return [e.clientX - s.left - t.clientLeft, e.clientY - s.top - t.clientTop];
    }
  }
  return [e.pageX, e.pageY];
}
const OP = { passive: !1 }, _a = { capture: !0, passive: !1 };
function Zf(e) {
  e.stopImmediatePropagation();
}
function os(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function K1(e) {
  var t = e.document.documentElement, r = dn(e).on("dragstart.drag", os, _a);
  "onselectstart" in t ? r.on("selectstart.drag", os, _a) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function q1(e, t) {
  var r = e.document.documentElement, i = dn(e).on("dragstart.drag", null);
  t && (i.on("click.drag", os, _a), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in r ? i.on("selectstart.drag", null) : (r.style.MozUserSelect = r.__noselect, delete r.__noselect);
}
var hc = (e) => () => e;
function $p(e, {
  sourceEvent: t,
  subject: r,
  target: i,
  identifier: s,
  active: a,
  x: c,
  y: u,
  dx: f,
  dy: p,
  dispatch: m
}) {
  Object.defineProperties(this, {
    type: { value: e, enumerable: !0, configurable: !0 },
    sourceEvent: { value: t, enumerable: !0, configurable: !0 },
    subject: { value: r, enumerable: !0, configurable: !0 },
    target: { value: i, enumerable: !0, configurable: !0 },
    identifier: { value: s, enumerable: !0, configurable: !0 },
    active: { value: a, enumerable: !0, configurable: !0 },
    x: { value: c, enumerable: !0, configurable: !0 },
    y: { value: u, enumerable: !0, configurable: !0 },
    dx: { value: f, enumerable: !0, configurable: !0 },
    dy: { value: p, enumerable: !0, configurable: !0 },
    _: { value: m }
  });
}
$p.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function LP(e) {
  return !e.ctrlKey && !e.button;
}
function $P() {
  return this.parentNode;
}
function FP(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function HP() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Q1() {
  var e = LP, t = $P, r = FP, i = HP, s = {}, a = gu("start", "drag", "end"), c = 0, u, f, p, m, h = 0;
  function g(M) {
    M.on("mousedown.drag", x).filter(i).on("touchstart.drag", S).on("touchmove.drag", C, OP).on("touchend.drag touchcancel.drag", N).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function x(M, A) {
    if (!(m || !e.call(this, M, A))) {
      var j = E(this, t.call(this, M, A), M, A, "mouse");
      j && (dn(M.view).on("mousemove.drag", b, _a).on("mouseup.drag", _, _a), K1(M.view), Zf(M), p = !1, u = M.clientX, f = M.clientY, j("start", M));
    }
  }
  function b(M) {
    if (os(M), !p) {
      var A = M.clientX - u, j = M.clientY - f;
      p = A * A + j * j > h;
    }
    s.mouse("drag", M);
  }
  function _(M) {
    dn(M.view).on("mousemove.drag mouseup.drag", null), q1(M.view, p), os(M), s.mouse("end", M);
  }
  function S(M, A) {
    if (e.call(this, M, A)) {
      var j = M.changedTouches, O = t.call(this, M, A), L = j.length, V, q;
      for (V = 0; V < L; ++V)
        (q = E(this, O, M, A, j[V].identifier, j[V])) && (Zf(M), q("start", M, j[V]));
    }
  }
  function C(M) {
    var A = M.changedTouches, j = A.length, O, L;
    for (O = 0; O < j; ++O)
      (L = s[A[O].identifier]) && (os(M), L("drag", M, A[O]));
  }
  function N(M) {
    var A = M.changedTouches, j = A.length, O, L;
    for (m && clearTimeout(m), m = setTimeout(function() {
      m = null;
    }, 500), O = 0; O < j; ++O)
      (L = s[A[O].identifier]) && (Zf(M), L("end", M, A[O]));
  }
  function E(M, A, j, O, L, V) {
    var q = a.copy(), U = Ln(V || j, A), ee, K, I;
    if ((I = r.call(M, new $p("beforestart", {
      sourceEvent: j,
      target: g,
      identifier: L,
      active: c,
      x: U[0],
      y: U[1],
      dx: 0,
      dy: 0,
      dispatch: q
    }), O)) != null)
      return ee = I.x - U[0] || 0, K = I.y - U[1] || 0, function H(F, B, D) {
        var $ = U, z;
        switch (F) {
          case "start":
            s[L] = H, z = c++;
            break;
          case "end":
            delete s[L], --c;
          // falls through
          case "drag":
            U = Ln(D || B, A), z = c;
            break;
        }
        q.call(
          F,
          M,
          new $p(F, {
            sourceEvent: B,
            subject: I,
            target: g,
            identifier: L,
            active: z,
            x: U[0] + ee,
            y: U[1] + K,
            dx: U[0] - $[0],
            dy: U[1] - $[1],
            dispatch: q
          }),
          O
        );
      };
  }
  return g.filter = function(M) {
    return arguments.length ? (e = typeof M == "function" ? M : hc(!!M), g) : e;
  }, g.container = function(M) {
    return arguments.length ? (t = typeof M == "function" ? M : hc(M), g) : t;
  }, g.subject = function(M) {
    return arguments.length ? (r = typeof M == "function" ? M : hc(M), g) : r;
  }, g.touchable = function(M) {
    return arguments.length ? (i = typeof M == "function" ? M : hc(!!M), g) : i;
  }, g.on = function() {
    var M = a.on.apply(a, arguments);
    return M === a ? g : M;
  }, g.clickDistance = function(M) {
    return arguments.length ? (h = (M = +M) * M, g) : Math.sqrt(h);
  }, g;
}
function ws(e, t, r) {
  e.prototype = t.prototype = r, r.constructor = e;
}
function Fa(e, t) {
  var r = Object.create(e.prototype);
  for (var i in t) r[i] = t[i];
  return r;
}
function xo() {
}
var Jo = 0.7, fs = 1 / Jo, is = "\\s*([+-]?\\d+)\\s*", Sa = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", rr = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", VP = /^#([0-9a-f]{3,8})$/, BP = new RegExp(`^rgb\\(${is},${is},${is}\\)$`), WP = new RegExp(`^rgb\\(${rr},${rr},${rr}\\)$`), UP = new RegExp(`^rgba\\(${is},${is},${is},${Sa}\\)$`), YP = new RegExp(`^rgba\\(${rr},${rr},${rr},${Sa}\\)$`), GP = new RegExp(`^hsl\\(${Sa},${rr},${rr}\\)$`), XP = new RegExp(`^hsla\\(${Sa},${rr},${rr},${Sa}\\)$`), Ry = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};
ws(xo, ei, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: jy,
  // Deprecated! Use color.formatHex.
  formatHex: jy,
  formatHex8: KP,
  formatHsl: qP,
  formatRgb: Iy,
  toString: Iy
});
function jy() {
  return this.rgb().formatHex();
}
function KP() {
  return this.rgb().formatHex8();
}
function qP() {
  return Z1(this).formatHsl();
}
function Iy() {
  return this.rgb().formatRgb();
}
function ei(e) {
  var t, r;
  return e = (e + "").trim().toLowerCase(), (t = VP.exec(e)) ? (r = t[1].length, t = parseInt(t[1], 16), r === 6 ? Ty(t) : r === 3 ? new Nt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : r === 8 ? mc(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : r === 4 ? mc(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = BP.exec(e)) ? new Nt(t[1], t[2], t[3], 1) : (t = WP.exec(e)) ? new Nt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = UP.exec(e)) ? mc(t[1], t[2], t[3], t[4]) : (t = YP.exec(e)) ? mc(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = GP.exec(e)) ? zy(t[1], t[2] / 100, t[3] / 100, 1) : (t = XP.exec(e)) ? zy(t[1], t[2] / 100, t[3] / 100, t[4]) : Ry.hasOwnProperty(e) ? Ty(Ry[e]) : e === "transparent" ? new Nt(NaN, NaN, NaN, 0) : null;
}
function Ty(e) {
  return new Nt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function mc(e, t, r, i) {
  return i <= 0 && (e = t = r = NaN), new Nt(e, t, r, i);
}
function Ih(e) {
  return e instanceof xo || (e = ei(e)), e ? (e = e.rgb(), new Nt(e.r, e.g, e.b, e.opacity)) : new Nt();
}
function Fp(e, t, r, i) {
  return arguments.length === 1 ? Ih(e) : new Nt(e, t, r, i ?? 1);
}
function Nt(e, t, r, i) {
  this.r = +e, this.g = +t, this.b = +r, this.opacity = +i;
}
ws(Nt, Fp, Fa(xo, {
  brighter(e) {
    return e = e == null ? fs : Math.pow(fs, e), new Nt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Jo : Math.pow(Jo, e), new Nt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Nt(qo(this.r), qo(this.g), qo(this.b), qc(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Dy,
  // Deprecated! Use color.formatHex.
  formatHex: Dy,
  formatHex8: QP,
  formatRgb: Ay,
  toString: Ay
}));
function Dy() {
  return `#${Ko(this.r)}${Ko(this.g)}${Ko(this.b)}`;
}
function QP() {
  return `#${Ko(this.r)}${Ko(this.g)}${Ko(this.b)}${Ko((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Ay() {
  const e = qc(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${qo(this.r)}, ${qo(this.g)}, ${qo(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function qc(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function qo(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Ko(e) {
  return e = qo(e), (e < 16 ? "0" : "") + e.toString(16);
}
function zy(e, t, r, i) {
  return i <= 0 ? e = t = r = NaN : r <= 0 || r >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new $n(e, t, r, i);
}
function Z1(e) {
  if (e instanceof $n) return new $n(e.h, e.s, e.l, e.opacity);
  if (e instanceof xo || (e = ei(e)), !e) return new $n();
  if (e instanceof $n) return e;
  e = e.rgb();
  var t = e.r / 255, r = e.g / 255, i = e.b / 255, s = Math.min(t, r, i), a = Math.max(t, r, i), c = NaN, u = a - s, f = (a + s) / 2;
  return u ? (t === a ? c = (r - i) / u + (r < i) * 6 : r === a ? c = (i - t) / u + 2 : c = (t - r) / u + 4, u /= f < 0.5 ? a + s : 2 - a - s, c *= 60) : u = f > 0 && f < 1 ? 0 : c, new $n(c, u, f, e.opacity);
}
function ZP(e, t, r, i) {
  return arguments.length === 1 ? Z1(e) : new $n(e, t, r, i ?? 1);
}
function $n(e, t, r, i) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +i;
}
ws($n, ZP, Fa(xo, {
  brighter(e) {
    return e = e == null ? fs : Math.pow(fs, e), new $n(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Jo : Math.pow(Jo, e), new $n(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, r = this.l, i = r + (r < 0.5 ? r : 1 - r) * t, s = 2 * r - i;
    return new Nt(
      Jf(e >= 240 ? e - 240 : e + 120, s, i),
      Jf(e, s, i),
      Jf(e < 120 ? e + 240 : e - 120, s, i),
      this.opacity
    );
  },
  clamp() {
    return new $n(Oy(this.h), gc(this.s), gc(this.l), qc(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = qc(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Oy(this.h)}, ${gc(this.s) * 100}%, ${gc(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Oy(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function gc(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Jf(e, t, r) {
  return (e < 60 ? t + (r - t) * e / 60 : e < 180 ? r : e < 240 ? t + (r - t) * (240 - e) / 60 : t) * 255;
}
const J1 = Math.PI / 180, eb = 180 / Math.PI, Qc = 18, tb = 0.96422, nb = 1, rb = 0.82521, ob = 4 / 29, ss = 6 / 29, ib = 3 * ss * ss, JP = ss * ss * ss;
function sb(e) {
  if (e instanceof or) return new or(e.l, e.a, e.b, e.opacity);
  if (e instanceof Cr) return ab(e);
  e instanceof Nt || (e = Ih(e));
  var t = rp(e.r), r = rp(e.g), i = rp(e.b), s = ep((0.2225045 * t + 0.7168786 * r + 0.0606169 * i) / nb), a, c;
  return t === r && r === i ? a = c = s : (a = ep((0.4360747 * t + 0.3850649 * r + 0.1430804 * i) / tb), c = ep((0.0139322 * t + 0.0971045 * r + 0.7141733 * i) / rb)), new or(116 * s - 16, 500 * (a - s), 200 * (s - c), e.opacity);
}
function e4(e, t, r, i) {
  return arguments.length === 1 ? sb(e) : new or(e, t, r, i ?? 1);
}
function or(e, t, r, i) {
  this.l = +e, this.a = +t, this.b = +r, this.opacity = +i;
}
ws(or, e4, Fa(xo, {
  brighter(e) {
    return new or(this.l + Qc * (e ?? 1), this.a, this.b, this.opacity);
  },
  darker(e) {
    return new or(this.l - Qc * (e ?? 1), this.a, this.b, this.opacity);
  },
  rgb() {
    var e = (this.l + 16) / 116, t = isNaN(this.a) ? e : e + this.a / 500, r = isNaN(this.b) ? e : e - this.b / 200;
    return t = tb * tp(t), e = nb * tp(e), r = rb * tp(r), new Nt(
      np(3.1338561 * t - 1.6168667 * e - 0.4906146 * r),
      np(-0.9787684 * t + 1.9161415 * e + 0.033454 * r),
      np(0.0719453 * t - 0.2289914 * e + 1.4052427 * r),
      this.opacity
    );
  }
}));
function ep(e) {
  return e > JP ? Math.pow(e, 1 / 3) : e / ib + ob;
}
function tp(e) {
  return e > ss ? e * e * e : ib * (e - ob);
}
function np(e) {
  return 255 * (e <= 31308e-7 ? 12.92 * e : 1.055 * Math.pow(e, 1 / 2.4) - 0.055);
}
function rp(e) {
  return (e /= 255) <= 0.04045 ? e / 12.92 : Math.pow((e + 0.055) / 1.055, 2.4);
}
function t4(e) {
  if (e instanceof Cr) return new Cr(e.h, e.c, e.l, e.opacity);
  if (e instanceof or || (e = sb(e)), e.a === 0 && e.b === 0) return new Cr(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
  var t = Math.atan2(e.b, e.a) * eb;
  return new Cr(t < 0 ? t + 360 : t, Math.sqrt(e.a * e.a + e.b * e.b), e.l, e.opacity);
}
function n4(e, t, r, i) {
  return arguments.length === 1 ? t4(e) : new Cr(e, t, r, i ?? 1);
}
function Cr(e, t, r, i) {
  this.h = +e, this.c = +t, this.l = +r, this.opacity = +i;
}
function ab(e) {
  if (isNaN(e.h)) return new or(e.l, 0, 0, e.opacity);
  var t = e.h * J1;
  return new or(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
ws(Cr, n4, Fa(xo, {
  brighter(e) {
    return new Cr(this.h, this.c, this.l + Qc * (e ?? 1), this.opacity);
  },
  darker(e) {
    return new Cr(this.h, this.c, this.l - Qc * (e ?? 1), this.opacity);
  },
  rgb() {
    return ab(this).rgb();
  }
}));
var lb = -0.14861, Th = 1.78277, Dh = -0.29227, vu = -0.90649, Ca = 1.97294, Ly = Ca * vu, $y = Ca * Th, Fy = Th * Dh - vu * lb;
function r4(e) {
  if (e instanceof Qo) return new Qo(e.h, e.s, e.l, e.opacity);
  e instanceof Nt || (e = Ih(e));
  var t = e.r / 255, r = e.g / 255, i = e.b / 255, s = (Fy * i + Ly * t - $y * r) / (Fy + Ly - $y), a = i - s, c = (Ca * (r - s) - Dh * a) / vu, u = Math.sqrt(c * c + a * a) / (Ca * s * (1 - s)), f = u ? Math.atan2(c, a) * eb - 120 : NaN;
  return new Qo(f < 0 ? f + 360 : f, u, s, e.opacity);
}
function Hp(e, t, r, i) {
  return arguments.length === 1 ? r4(e) : new Qo(e, t, r, i ?? 1);
}
function Qo(e, t, r, i) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +i;
}
ws(Qo, Hp, Fa(xo, {
  brighter(e) {
    return e = e == null ? fs : Math.pow(fs, e), new Qo(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Jo : Math.pow(Jo, e), new Qo(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = isNaN(this.h) ? 0 : (this.h + 120) * J1, t = +this.l, r = isNaN(this.s) ? 0 : this.s * t * (1 - t), i = Math.cos(e), s = Math.sin(e);
    return new Nt(
      255 * (t + r * (lb * i + Th * s)),
      255 * (t + r * (Dh * i + vu * s)),
      255 * (t + r * (Ca * i)),
      this.opacity
    );
  }
}));
var xu = (e) => () => e;
function cb(e, t) {
  return function(r) {
    return e + r * t;
  };
}
function o4(e, t, r) {
  return e = Math.pow(e, r), t = Math.pow(t, r) - e, r = 1 / r, function(i) {
    return Math.pow(e + i * t, r);
  };
}
function i4(e, t) {
  var r = t - e;
  return r ? cb(e, r > 180 || r < -180 ? r - 360 * Math.round(r / 360) : r) : xu(isNaN(e) ? t : e);
}
function s4(e) {
  return (e = +e) == 1 ? as : function(t, r) {
    return r - t ? o4(t, r, e) : xu(isNaN(t) ? r : t);
  };
}
function as(e, t) {
  var r = t - e;
  return r ? cb(e, r) : xu(isNaN(e) ? t : e);
}
var Zc = (function e(t) {
  var r = s4(t);
  function i(s, a) {
    var c = r((s = Fp(s)).r, (a = Fp(a)).r), u = r(s.g, a.g), f = r(s.b, a.b), p = as(s.opacity, a.opacity);
    return function(m) {
      return s.r = c(m), s.g = u(m), s.b = f(m), s.opacity = p(m), s + "";
    };
  }
  return i.gamma = e, i;
})(1);
function a4(e, t) {
  t || (t = []);
  var r = e ? Math.min(t.length, e.length) : 0, i = t.slice(), s;
  return function(a) {
    for (s = 0; s < r; ++s) i[s] = e[s] * (1 - a) + t[s] * a;
    return i;
  };
}
function l4(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function c4(e, t) {
  var r = t ? t.length : 0, i = e ? Math.min(r, e.length) : 0, s = new Array(i), a = new Array(r), c;
  for (c = 0; c < i; ++c) s[c] = wa(e[c], t[c]);
  for (; c < r; ++c) a[c] = t[c];
  return function(u) {
    for (c = 0; c < i; ++c) a[c] = s[c](u);
    return a;
  };
}
function u4(e, t) {
  var r = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(i) {
    return r.setTime(e * (1 - i) + t * i), r;
  };
}
function er(e, t) {
  return e = +e, t = +t, function(r) {
    return e * (1 - r) + t * r;
  };
}
function d4(e, t) {
  var r = {}, i = {}, s;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (s in t)
    s in e ? r[s] = wa(e[s], t[s]) : i[s] = t[s];
  return function(a) {
    for (s in r) i[s] = r[s](a);
    return i;
  };
}
var Vp = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, op = new RegExp(Vp.source, "g");
function f4(e) {
  return function() {
    return e;
  };
}
function p4(e) {
  return function(t) {
    return e(t) + "";
  };
}
function ub(e, t) {
  var r = Vp.lastIndex = op.lastIndex = 0, i, s, a, c = -1, u = [], f = [];
  for (e = e + "", t = t + ""; (i = Vp.exec(e)) && (s = op.exec(t)); )
    (a = s.index) > r && (a = t.slice(r, a), u[c] ? u[c] += a : u[++c] = a), (i = i[0]) === (s = s[0]) ? u[c] ? u[c] += s : u[++c] = s : (u[++c] = null, f.push({ i: c, x: er(i, s) })), r = op.lastIndex;
  return r < t.length && (a = t.slice(r), u[c] ? u[c] += a : u[++c] = a), u.length < 2 ? f[0] ? p4(f[0].x) : f4(t) : (t = f.length, function(p) {
    for (var m = 0, h; m < t; ++m) u[(h = f[m]).i] = h.x(p);
    return u.join("");
  });
}
function wa(e, t) {
  var r = typeof t, i;
  return t == null || r === "boolean" ? xu(t) : (r === "number" ? er : r === "string" ? (i = ei(t)) ? (t = i, Zc) : ub : t instanceof ei ? Zc : t instanceof Date ? u4 : l4(t) ? a4 : Array.isArray(t) ? c4 : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? d4 : er)(e, t);
}
var Hy = 180 / Math.PI, Bp = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function db(e, t, r, i, s, a) {
  var c, u, f;
  return (c = Math.sqrt(e * e + t * t)) && (e /= c, t /= c), (f = e * r + t * i) && (r -= e * f, i -= t * f), (u = Math.sqrt(r * r + i * i)) && (r /= u, i /= u, f /= u), e * i < t * r && (e = -e, t = -t, f = -f, c = -c), {
    translateX: s,
    translateY: a,
    rotate: Math.atan2(t, e) * Hy,
    skewX: Math.atan(f) * Hy,
    scaleX: c,
    scaleY: u
  };
}
var yc;
function h4(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Bp : db(t.a, t.b, t.c, t.d, t.e, t.f);
}
function m4(e) {
  return e == null || (yc || (yc = document.createElementNS("http://www.w3.org/2000/svg", "g")), yc.setAttribute("transform", e), !(e = yc.transform.baseVal.consolidate())) ? Bp : (e = e.matrix, db(e.a, e.b, e.c, e.d, e.e, e.f));
}
function fb(e, t, r, i) {
  function s(p) {
    return p.length ? p.pop() + " " : "";
  }
  function a(p, m, h, g, x, b) {
    if (p !== h || m !== g) {
      var _ = x.push("translate(", null, t, null, r);
      b.push({ i: _ - 4, x: er(p, h) }, { i: _ - 2, x: er(m, g) });
    } else (h || g) && x.push("translate(" + h + t + g + r);
  }
  function c(p, m, h, g) {
    p !== m ? (p - m > 180 ? m += 360 : m - p > 180 && (p += 360), g.push({ i: h.push(s(h) + "rotate(", null, i) - 2, x: er(p, m) })) : m && h.push(s(h) + "rotate(" + m + i);
  }
  function u(p, m, h, g) {
    p !== m ? g.push({ i: h.push(s(h) + "skewX(", null, i) - 2, x: er(p, m) }) : m && h.push(s(h) + "skewX(" + m + i);
  }
  function f(p, m, h, g, x, b) {
    if (p !== h || m !== g) {
      var _ = x.push(s(x) + "scale(", null, ",", null, ")");
      b.push({ i: _ - 4, x: er(p, h) }, { i: _ - 2, x: er(m, g) });
    } else (h !== 1 || g !== 1) && x.push(s(x) + "scale(" + h + "," + g + ")");
  }
  return function(p, m) {
    var h = [], g = [];
    return p = e(p), m = e(m), a(p.translateX, p.translateY, m.translateX, m.translateY, h, g), c(p.rotate, m.rotate, h, g), u(p.skewX, m.skewX, h, g), f(p.scaleX, p.scaleY, m.scaleX, m.scaleY, h, g), p = m = null, function(x) {
      for (var b = -1, _ = g.length, S; ++b < _; ) h[(S = g[b]).i] = S.x(x);
      return h.join("");
    };
  };
}
var g4 = fb(h4, "px, ", "px)", "deg)"), y4 = fb(m4, ", ", ")", ")"), v4 = 1e-12;
function Vy(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function x4(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function w4(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
var Lc = (function e(t, r, i) {
  function s(a, c) {
    var u = a[0], f = a[1], p = a[2], m = c[0], h = c[1], g = c[2], x = m - u, b = h - f, _ = x * x + b * b, S, C;
    if (_ < v4)
      C = Math.log(g / p) / t, S = function(O) {
        return [
          u + O * x,
          f + O * b,
          p * Math.exp(t * O * C)
        ];
      };
    else {
      var N = Math.sqrt(_), E = (g * g - p * p + i * _) / (2 * p * r * N), M = (g * g - p * p - i * _) / (2 * g * r * N), A = Math.log(Math.sqrt(E * E + 1) - E), j = Math.log(Math.sqrt(M * M + 1) - M);
      C = (j - A) / t, S = function(O) {
        var L = O * C, V = Vy(A), q = p / (r * N) * (V * w4(t * L + A) - x4(A));
        return [
          u + q * x,
          f + q * b,
          p * V / Vy(t * L + A)
        ];
      };
    }
    return S.duration = Math.abs(C) * 1e3 * t / Math.SQRT2, S;
  }
  return s.rho = function(a) {
    var c = Math.max(1e-3, +a), u = c * c, f = u * u;
    return e(c, u, f);
  }, s;
})(Math.SQRT2, 2, 4);
function pb(e) {
  return (function t(r) {
    r = +r;
    function i(s, a) {
      var c = e((s = Hp(s)).h, (a = Hp(a)).h), u = as(s.s, a.s), f = as(s.l, a.l), p = as(s.opacity, a.opacity);
      return function(m) {
        return s.h = c(m), s.s = u(m), s.l = f(Math.pow(m, r)), s.opacity = p(m), s + "";
      };
    }
    return i.gamma = t, i;
  })(1);
}
pb(i4);
pb(as);
var ps = 0, ya = 0, da = 0, hb = 1e3, Jc, va, eu = 0, ti = 0, wu = 0, Ea = typeof performance == "object" && performance.now ? performance : Date, mb = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Ah() {
  return ti || (mb(b4), ti = Ea.now() + wu);
}
function b4() {
  ti = 0;
}
function tu() {
  this._call = this._time = this._next = null;
}
tu.prototype = gb.prototype = {
  constructor: tu,
  restart: function(e, t, r) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    r = (r == null ? Ah() : +r) + (t == null ? 0 : +t), !this._next && va !== this && (va ? va._next = this : Jc = this, va = this), this._call = e, this._time = r, Wp();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Wp());
  }
};
function gb(e, t, r) {
  var i = new tu();
  return i.restart(e, t, r), i;
}
function k4() {
  Ah(), ++ps;
  for (var e = Jc, t; e; )
    (t = ti - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --ps;
}
function By() {
  ti = (eu = Ea.now()) + wu, ps = ya = 0;
  try {
    k4();
  } finally {
    ps = 0, S4(), ti = 0;
  }
}
function _4() {
  var e = Ea.now(), t = e - eu;
  t > hb && (wu -= t, eu = e);
}
function S4() {
  for (var e, t = Jc, r, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (r = t._next, t._next = null, t = e ? e._next = r : Jc = r);
  va = e, Wp(i);
}
function Wp(e) {
  if (!ps) {
    ya && (ya = clearTimeout(ya));
    var t = e - ti;
    t > 24 ? (e < 1 / 0 && (ya = setTimeout(By, Math.ceil(e - Ea.now() - wu) + 1)), da && (da = clearInterval(da))) : (da || (eu = Ea.now(), da = setInterval(_4, hb)), ps = 1, mb(By));
  }
}
function Wy(e, t, r) {
  var i = new tu();
  return t = t == null ? 0 : +t, i.restart((s) => {
    i.stop(), e(s + t);
  }, t, r), i;
}
function C4(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var zh = 3;
(function e(t) {
  t = +t;
  function r(i) {
    return Math.pow(i, t);
  }
  return r.exponent = e, r;
})(zh);
(function e(t) {
  t = +t;
  function r(i) {
    return 1 - Math.pow(1 - i, t);
  }
  return r.exponent = e, r;
})(zh);
(function e(t) {
  t = +t;
  function r(i) {
    return ((i *= 2) <= 1 ? Math.pow(i, t) : 2 - Math.pow(2 - i, t)) / 2;
  }
  return r.exponent = e, r;
})(zh);
function nu(e) {
  return (Math.pow(2, -10 * e) - 9765625e-10) * 1.0009775171065494;
}
var Oh = 1.70158;
(function e(t) {
  t = +t;
  function r(i) {
    return (i = +i) * i * (t * (i - 1) + i);
  }
  return r.overshoot = e, r;
})(Oh);
(function e(t) {
  t = +t;
  function r(i) {
    return --i * i * ((i + 1) * t + i) + 1;
  }
  return r.overshoot = e, r;
})(Oh);
(function e(t) {
  t = +t;
  function r(i) {
    return ((i *= 2) < 1 ? i * i * ((t + 1) * i - t) : (i -= 2) * i * ((t + 1) * i + t) + 2) / 2;
  }
  return r.overshoot = e, r;
})(Oh);
var hs = 2 * Math.PI, Lh = 1, $h = 0.3;
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= hs);
  function s(a) {
    return t * nu(- --a) * Math.sin((i - a) / r);
  }
  return s.amplitude = function(a) {
    return e(a, r * hs);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(Lh, $h);
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= hs);
  function s(a) {
    return 1 - t * nu(a = +a) * Math.sin((a + i) / r);
  }
  return s.amplitude = function(a) {
    return e(a, r * hs);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(Lh, $h);
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= hs);
  function s(a) {
    return ((a = a * 2 - 1) < 0 ? t * nu(-a) * Math.sin((i - a) / r) : 2 - t * nu(a) * Math.sin((i + a) / r)) / 2;
  }
  return s.amplitude = function(a) {
    return e(a, r * hs);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(Lh, $h);
var E4 = gu("start", "end", "cancel", "interrupt"), M4 = [], yb = 0, Uy = 1, Up = 2, $c = 3, Yy = 4, Yp = 5, Fc = 6;
function bu(e, t, r, i, s, a) {
  var c = e.__transition;
  if (!c) e.__transition = {};
  else if (r in c) return;
  N4(e, r, {
    name: t,
    index: i,
    // For context during callback.
    group: s,
    // For context during callback.
    on: E4,
    tween: M4,
    time: a.time,
    delay: a.delay,
    duration: a.duration,
    ease: a.ease,
    timer: null,
    state: yb
  });
}
function Fh(e, t) {
  var r = Wn(e, t);
  if (r.state > yb) throw new Error("too late; already scheduled");
  return r;
}
function lr(e, t) {
  var r = Wn(e, t);
  if (r.state > $c) throw new Error("too late; already running");
  return r;
}
function Wn(e, t) {
  var r = e.__transition;
  if (!r || !(r = r[t])) throw new Error("transition not found");
  return r;
}
function N4(e, t, r) {
  var i = e.__transition, s;
  i[t] = r, r.timer = gb(a, 0, r.time);
  function a(p) {
    r.state = Uy, r.timer.restart(c, r.delay, r.time), r.delay <= p && c(p - r.delay);
  }
  function c(p) {
    var m, h, g, x;
    if (r.state !== Uy) return f();
    for (m in i)
      if (x = i[m], x.name === r.name) {
        if (x.state === $c) return Wy(c);
        x.state === Yy ? (x.state = Fc, x.timer.stop(), x.on.call("interrupt", e, e.__data__, x.index, x.group), delete i[m]) : +m < t && (x.state = Fc, x.timer.stop(), x.on.call("cancel", e, e.__data__, x.index, x.group), delete i[m]);
      }
    if (Wy(function() {
      r.state === $c && (r.state = Yy, r.timer.restart(u, r.delay, r.time), u(p));
    }), r.state = Up, r.on.call("start", e, e.__data__, r.index, r.group), r.state === Up) {
      for (r.state = $c, s = new Array(g = r.tween.length), m = 0, h = -1; m < g; ++m)
        (x = r.tween[m].value.call(e, e.__data__, r.index, r.group)) && (s[++h] = x);
      s.length = h + 1;
    }
  }
  function u(p) {
    for (var m = p < r.duration ? r.ease.call(null, p / r.duration) : (r.timer.restart(f), r.state = Yp, 1), h = -1, g = s.length; ++h < g; )
      s[h].call(e, m);
    r.state === Yp && (r.on.call("end", e, e.__data__, r.index, r.group), f());
  }
  function f() {
    r.state = Fc, r.timer.stop(), delete i[t];
    for (var p in i) return;
    delete e.__transition;
  }
}
function Hc(e, t) {
  var r = e.__transition, i, s, a = !0, c;
  if (r) {
    t = t == null ? null : t + "";
    for (c in r) {
      if ((i = r[c]).name !== t) {
        a = !1;
        continue;
      }
      s = i.state > Up && i.state < Yp, i.state = Fc, i.timer.stop(), i.on.call(s ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete r[c];
    }
    a && delete e.__transition;
  }
}
function P4(e) {
  return this.each(function() {
    Hc(this, e);
  });
}
function R4(e, t) {
  var r, i;
  return function() {
    var s = lr(this, e), a = s.tween;
    if (a !== r) {
      i = r = a;
      for (var c = 0, u = i.length; c < u; ++c)
        if (i[c].name === t) {
          i = i.slice(), i.splice(c, 1);
          break;
        }
    }
    s.tween = i;
  };
}
function j4(e, t, r) {
  var i, s;
  if (typeof r != "function") throw new Error();
  return function() {
    var a = lr(this, e), c = a.tween;
    if (c !== i) {
      s = (i = c).slice();
      for (var u = { name: t, value: r }, f = 0, p = s.length; f < p; ++f)
        if (s[f].name === t) {
          s[f] = u;
          break;
        }
      f === p && s.push(u);
    }
    a.tween = s;
  };
}
function I4(e, t) {
  var r = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = Wn(this.node(), r).tween, s = 0, a = i.length, c; s < a; ++s)
      if ((c = i[s]).name === e)
        return c.value;
    return null;
  }
  return this.each((t == null ? R4 : j4)(r, e, t));
}
function Hh(e, t, r) {
  var i = e._id;
  return e.each(function() {
    var s = lr(this, i);
    (s.value || (s.value = {}))[t] = r.apply(this, arguments);
  }), function(s) {
    return Wn(s, i).value[t];
  };
}
function vb(e, t) {
  var r;
  return (typeof t == "number" ? er : t instanceof ei ? Zc : (r = ei(t)) ? (t = r, Zc) : ub)(e, t);
}
function T4(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function D4(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function A4(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = this.getAttribute(e);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function z4(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = this.getAttributeNS(e.space, e.local);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function O4(e, t, r) {
  var i, s, a;
  return function() {
    var c, u = r(this), f;
    return u == null ? void this.removeAttribute(e) : (c = this.getAttribute(e), f = u + "", c === f ? null : c === i && f === s ? a : (s = f, a = t(i = c, u)));
  };
}
function L4(e, t, r) {
  var i, s, a;
  return function() {
    var c, u = r(this), f;
    return u == null ? void this.removeAttributeNS(e.space, e.local) : (c = this.getAttributeNS(e.space, e.local), f = u + "", c === f ? null : c === i && f === s ? a : (s = f, a = t(i = c, u)));
  };
}
function $4(e, t) {
  var r = yu(e), i = r === "transform" ? y4 : vb;
  return this.attrTween(e, typeof t == "function" ? (r.local ? L4 : O4)(r, i, Hh(this, "attr." + e, t)) : t == null ? (r.local ? D4 : T4)(r) : (r.local ? z4 : A4)(r, i, t));
}
function F4(e, t) {
  return function(r) {
    this.setAttribute(e, t.call(this, r));
  };
}
function H4(e, t) {
  return function(r) {
    this.setAttributeNS(e.space, e.local, t.call(this, r));
  };
}
function V4(e, t) {
  var r, i;
  function s() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && H4(e, a)), r;
  }
  return s._value = t, s;
}
function B4(e, t) {
  var r, i;
  function s() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && F4(e, a)), r;
  }
  return s._value = t, s;
}
function W4(e, t) {
  var r = "attr." + e;
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (t == null) return this.tween(r, null);
  if (typeof t != "function") throw new Error();
  var i = yu(e);
  return this.tween(r, (i.local ? V4 : B4)(i, t));
}
function U4(e, t) {
  return function() {
    Fh(this, e).delay = +t.apply(this, arguments);
  };
}
function Y4(e, t) {
  return t = +t, function() {
    Fh(this, e).delay = t;
  };
}
function G4(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? U4 : Y4)(t, e)) : Wn(this.node(), t).delay;
}
function X4(e, t) {
  return function() {
    lr(this, e).duration = +t.apply(this, arguments);
  };
}
function K4(e, t) {
  return t = +t, function() {
    lr(this, e).duration = t;
  };
}
function q4(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? X4 : K4)(t, e)) : Wn(this.node(), t).duration;
}
function Q4(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    lr(this, e).ease = t;
  };
}
function Z4(e) {
  var t = this._id;
  return arguments.length ? this.each(Q4(t, e)) : Wn(this.node(), t).ease;
}
function J4(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    if (typeof r != "function") throw new Error();
    lr(this, e).ease = r;
  };
}
function eR(e) {
  if (typeof e != "function") throw new Error();
  return this.each(J4(this._id, e));
}
function tR(e) {
  typeof e != "function" && (e = $1(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = [], f, p = 0; p < c; ++p)
      (f = a[p]) && e.call(f, f.__data__, p, a) && u.push(f);
  return new jr(i, this._parents, this._name, this._id);
}
function nR(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, r = e._groups, i = t.length, s = r.length, a = Math.min(i, s), c = new Array(i), u = 0; u < a; ++u)
    for (var f = t[u], p = r[u], m = f.length, h = c[u] = new Array(m), g, x = 0; x < m; ++x)
      (g = f[x] || p[x]) && (h[x] = g);
  for (; u < i; ++u)
    c[u] = t[u];
  return new jr(c, this._parents, this._name, this._id);
}
function rR(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var r = t.indexOf(".");
    return r >= 0 && (t = t.slice(0, r)), !t || t === "start";
  });
}
function oR(e, t, r) {
  var i, s, a = rR(t) ? Fh : lr;
  return function() {
    var c = a(this, e), u = c.on;
    u !== i && (s = (i = u).copy()).on(t, r), c.on = s;
  };
}
function iR(e, t) {
  var r = this._id;
  return arguments.length < 2 ? Wn(this.node(), r).on.on(e) : this.each(oR(r, e, t));
}
function sR(e) {
  return function() {
    var t = this.parentNode;
    for (var r in this.__transition) if (+r !== e) return;
    t && t.removeChild(this);
  };
}
function aR() {
  return this.on("end.remove", sR(this._id));
}
function lR(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = Rh(e));
  for (var i = this._groups, s = i.length, a = new Array(s), c = 0; c < s; ++c)
    for (var u = i[c], f = u.length, p = a[c] = new Array(f), m, h, g = 0; g < f; ++g)
      (m = u[g]) && (h = e.call(m, m.__data__, g, u)) && ("__data__" in m && (h.__data__ = m.__data__), p[g] = h, bu(p[g], t, r, g, p, Wn(m, r)));
  return new jr(a, this._parents, t, r);
}
function cR(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = L1(e));
  for (var i = this._groups, s = i.length, a = [], c = [], u = 0; u < s; ++u)
    for (var f = i[u], p = f.length, m, h = 0; h < p; ++h)
      if (m = f[h]) {
        for (var g = e.call(m, m.__data__, h, f), x, b = Wn(m, r), _ = 0, S = g.length; _ < S; ++_)
          (x = g[_]) && bu(x, t, r, _, g, b);
        a.push(g), c.push(m);
      }
  return new jr(a, c, t, r);
}
var uR = $a.prototype.constructor;
function dR() {
  return new uR(this._groups, this._parents);
}
function fR(e, t) {
  var r, i, s;
  return function() {
    var a = ds(this, e), c = (this.style.removeProperty(e), ds(this, e));
    return a === c ? null : a === r && c === i ? s : s = t(r = a, i = c);
  };
}
function xb(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function pR(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = ds(this, e);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function hR(e, t, r) {
  var i, s, a;
  return function() {
    var c = ds(this, e), u = r(this), f = u + "";
    return u == null && (f = u = (this.style.removeProperty(e), ds(this, e))), c === f ? null : c === i && f === s ? a : (s = f, a = t(i = c, u));
  };
}
function mR(e, t) {
  var r, i, s, a = "style." + t, c = "end." + a, u;
  return function() {
    var f = lr(this, e), p = f.on, m = f.value[a] == null ? u || (u = xb(t)) : void 0;
    (p !== r || s !== m) && (i = (r = p).copy()).on(c, s = m), f.on = i;
  };
}
function gR(e, t, r) {
  var i = (e += "") == "transform" ? g4 : vb;
  return t == null ? this.styleTween(e, fR(e, i)).on("end.style." + e, xb(e)) : typeof t == "function" ? this.styleTween(e, hR(e, i, Hh(this, "style." + e, t))).each(mR(this._id, e)) : this.styleTween(e, pR(e, i, t), r).on("end.style." + e, null);
}
function yR(e, t, r) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), r);
  };
}
function vR(e, t, r) {
  var i, s;
  function a() {
    var c = t.apply(this, arguments);
    return c !== s && (i = (s = c) && yR(e, c, r)), i;
  }
  return a._value = t, a;
}
function xR(e, t, r) {
  var i = "style." + (e += "");
  if (arguments.length < 2) return (i = this.tween(i)) && i._value;
  if (t == null) return this.tween(i, null);
  if (typeof t != "function") throw new Error();
  return this.tween(i, vR(e, t, r ?? ""));
}
function wR(e) {
  return function() {
    this.textContent = e;
  };
}
function bR(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function kR(e) {
  return this.tween("text", typeof e == "function" ? bR(Hh(this, "text", e)) : wR(e == null ? "" : e + ""));
}
function _R(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function SR(e) {
  var t, r;
  function i() {
    var s = e.apply(this, arguments);
    return s !== r && (t = (r = s) && _R(s)), t;
  }
  return i._value = e, i;
}
function CR(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, SR(e));
}
function ER() {
  for (var e = this._name, t = this._id, r = wb(), i = this._groups, s = i.length, a = 0; a < s; ++a)
    for (var c = i[a], u = c.length, f, p = 0; p < u; ++p)
      if (f = c[p]) {
        var m = Wn(f, t);
        bu(f, e, r, p, c, {
          time: m.time + m.delay + m.duration,
          delay: 0,
          duration: m.duration,
          ease: m.ease
        });
      }
  return new jr(i, this._parents, e, r);
}
function MR() {
  var e, t, r = this, i = r._id, s = r.size();
  return new Promise(function(a, c) {
    var u = { value: c }, f = { value: function() {
      --s === 0 && a();
    } };
    r.each(function() {
      var p = lr(this, i), m = p.on;
      m !== e && (t = (e = m).copy(), t._.cancel.push(u), t._.interrupt.push(u), t._.end.push(f)), p.on = t;
    }), s === 0 && a();
  });
}
var NR = 0;
function jr(e, t, r, i) {
  this._groups = e, this._parents = t, this._name = r, this._id = i;
}
function wb() {
  return ++NR;
}
var br = $a.prototype;
jr.prototype = {
  constructor: jr,
  select: lR,
  selectAll: cR,
  selectChild: br.selectChild,
  selectChildren: br.selectChildren,
  filter: tR,
  merge: nR,
  selection: dR,
  transition: ER,
  call: br.call,
  nodes: br.nodes,
  node: br.node,
  size: br.size,
  empty: br.empty,
  each: br.each,
  on: iR,
  attr: $4,
  attrTween: W4,
  style: gR,
  styleTween: xR,
  text: kR,
  textTween: CR,
  remove: aR,
  tween: I4,
  delay: G4,
  duration: q4,
  ease: Z4,
  easeVarying: eR,
  end: MR,
  [Symbol.iterator]: br[Symbol.iterator]
};
var PR = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: C4
};
function RR(e, t) {
  for (var r; !(r = e.__transition) || !(r = r[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return r;
}
function jR(e) {
  var t, r;
  e instanceof jr ? (t = e._id, e = e._name) : (t = wb(), (r = PR).time = Ah(), e = e == null ? null : e + "");
  for (var i = this._groups, s = i.length, a = 0; a < s; ++a)
    for (var c = i[a], u = c.length, f, p = 0; p < u; ++p)
      (f = c[p]) && bu(f, e, t, p, c, r || RR(f, t));
  return new jr(i, this._parents, e, t);
}
$a.prototype.interrupt = P4;
$a.prototype.transition = jR;
var vc = (e) => () => e;
function IR(e, {
  sourceEvent: t,
  target: r,
  transform: i,
  dispatch: s
}) {
  Object.defineProperties(this, {
    type: { value: e, enumerable: !0, configurable: !0 },
    sourceEvent: { value: t, enumerable: !0, configurable: !0 },
    target: { value: r, enumerable: !0, configurable: !0 },
    transform: { value: i, enumerable: !0, configurable: !0 },
    _: { value: s }
  });
}
function Er(e, t, r) {
  this.k = e, this.x = t, this.y = r;
}
Er.prototype = {
  constructor: Er,
  scale: function(e) {
    return e === 1 ? this : new Er(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new Er(this.k, this.x + this.k * e, this.y + this.k * t);
  },
  apply: function(e) {
    return [e[0] * this.k + this.x, e[1] * this.k + this.y];
  },
  applyX: function(e) {
    return e * this.k + this.x;
  },
  applyY: function(e) {
    return e * this.k + this.y;
  },
  invert: function(e) {
    return [(e[0] - this.x) / this.k, (e[1] - this.y) / this.k];
  },
  invertX: function(e) {
    return (e - this.x) / this.k;
  },
  invertY: function(e) {
    return (e - this.y) / this.k;
  },
  rescaleX: function(e) {
    return e.copy().domain(e.range().map(this.invertX, this).map(e.invert, e));
  },
  rescaleY: function(e) {
    return e.copy().domain(e.range().map(this.invertY, this).map(e.invert, e));
  },
  toString: function() {
    return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
  }
};
var ku = new Er(1, 0, 0);
bb.prototype = Er.prototype;
function bb(e) {
  for (; !e.__zoom; ) if (!(e = e.parentNode)) return ku;
  return e.__zoom;
}
function ip(e) {
  e.stopImmediatePropagation();
}
function fa(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function TR(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function DR() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Gy() {
  return this.__zoom || ku;
}
function AR(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function zR() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function OR(e, t, r) {
  var i = e.invertX(t[0][0]) - r[0][0], s = e.invertX(t[1][0]) - r[1][0], a = e.invertY(t[0][1]) - r[0][1], c = e.invertY(t[1][1]) - r[1][1];
  return e.translate(
    s > i ? (i + s) / 2 : Math.min(0, i) || Math.max(0, s),
    c > a ? (a + c) / 2 : Math.min(0, a) || Math.max(0, c)
  );
}
function kb() {
  var e = TR, t = DR, r = OR, i = AR, s = zR, a = [0, 1 / 0], c = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], u = 250, f = Lc, p = gu("start", "zoom", "end"), m, h, g, x = 500, b = 150, _ = 0, S = 10;
  function C(I) {
    I.property("__zoom", Gy).on("wheel.zoom", L, { passive: !1 }).on("mousedown.zoom", V).on("dblclick.zoom", q).filter(s).on("touchstart.zoom", U).on("touchmove.zoom", ee).on("touchend.zoom touchcancel.zoom", K).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  C.transform = function(I, H, F, B) {
    var D = I.selection ? I.selection() : I;
    D.property("__zoom", Gy), I !== D ? A(I, H, F, B) : D.interrupt().each(function() {
      j(this, arguments).event(B).start().zoom(null, typeof H == "function" ? H.apply(this, arguments) : H).end();
    });
  }, C.scaleBy = function(I, H, F, B) {
    C.scaleTo(I, function() {
      var D = this.__zoom.k, $ = typeof H == "function" ? H.apply(this, arguments) : H;
      return D * $;
    }, F, B);
  }, C.scaleTo = function(I, H, F, B) {
    C.transform(I, function() {
      var D = t.apply(this, arguments), $ = this.__zoom, z = F == null ? M(D) : typeof F == "function" ? F.apply(this, arguments) : F, T = $.invert(z), R = typeof H == "function" ? H.apply(this, arguments) : H;
      return r(E(N($, R), z, T), D, c);
    }, F, B);
  }, C.translateBy = function(I, H, F, B) {
    C.transform(I, function() {
      return r(this.__zoom.translate(
        typeof H == "function" ? H.apply(this, arguments) : H,
        typeof F == "function" ? F.apply(this, arguments) : F
      ), t.apply(this, arguments), c);
    }, null, B);
  }, C.translateTo = function(I, H, F, B, D) {
    C.transform(I, function() {
      var $ = t.apply(this, arguments), z = this.__zoom, T = B == null ? M($) : typeof B == "function" ? B.apply(this, arguments) : B;
      return r(ku.translate(T[0], T[1]).scale(z.k).translate(
        typeof H == "function" ? -H.apply(this, arguments) : -H,
        typeof F == "function" ? -F.apply(this, arguments) : -F
      ), $, c);
    }, B, D);
  };
  function N(I, H) {
    return H = Math.max(a[0], Math.min(a[1], H)), H === I.k ? I : new Er(H, I.x, I.y);
  }
  function E(I, H, F) {
    var B = H[0] - F[0] * I.k, D = H[1] - F[1] * I.k;
    return B === I.x && D === I.y ? I : new Er(I.k, B, D);
  }
  function M(I) {
    return [(+I[0][0] + +I[1][0]) / 2, (+I[0][1] + +I[1][1]) / 2];
  }
  function A(I, H, F, B) {
    I.on("start.zoom", function() {
      j(this, arguments).event(B).start();
    }).on("interrupt.zoom end.zoom", function() {
      j(this, arguments).event(B).end();
    }).tween("zoom", function() {
      var D = this, $ = arguments, z = j(D, $).event(B), T = t.apply(D, $), R = F == null ? M(T) : typeof F == "function" ? F.apply(D, $) : F, X = Math.max(T[1][0] - T[0][0], T[1][1] - T[0][1]), te = D.__zoom, J = typeof H == "function" ? H.apply(D, $) : H, G = f(te.invert(R).concat(X / te.k), J.invert(R).concat(X / J.k));
      return function(ie) {
        if (ie === 1) ie = J;
        else {
          var Q = G(ie), re = X / Q[2];
          ie = new Er(re, R[0] - Q[0] * re, R[1] - Q[1] * re);
        }
        z.zoom(null, ie);
      };
    });
  }
  function j(I, H, F) {
    return !F && I.__zooming || new O(I, H);
  }
  function O(I, H) {
    this.that = I, this.args = H, this.active = 0, this.sourceEvent = null, this.extent = t.apply(I, H), this.taps = 0;
  }
  O.prototype = {
    event: function(I) {
      return I && (this.sourceEvent = I), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(I, H) {
      return this.mouse && I !== "mouse" && (this.mouse[1] = H.invert(this.mouse[0])), this.touch0 && I !== "touch" && (this.touch0[1] = H.invert(this.touch0[0])), this.touch1 && I !== "touch" && (this.touch1[1] = H.invert(this.touch1[0])), this.that.__zoom = H, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(I) {
      var H = dn(this.that).datum();
      p.call(
        I,
        this.that,
        new IR(I, {
          sourceEvent: this.sourceEvent,
          target: C,
          transform: this.that.__zoom,
          dispatch: p
        }),
        H
      );
    }
  };
  function L(I, ...H) {
    if (!e.apply(this, arguments)) return;
    var F = j(this, H).event(I), B = this.__zoom, D = Math.max(a[0], Math.min(a[1], B.k * Math.pow(2, i.apply(this, arguments)))), $ = Ln(I);
    if (F.wheel)
      (F.mouse[0][0] !== $[0] || F.mouse[0][1] !== $[1]) && (F.mouse[1] = B.invert(F.mouse[0] = $)), clearTimeout(F.wheel);
    else {
      if (B.k === D) return;
      F.mouse = [$, B.invert($)], Hc(this), F.start();
    }
    fa(I), F.wheel = setTimeout(z, b), F.zoom("mouse", r(E(N(B, D), F.mouse[0], F.mouse[1]), F.extent, c));
    function z() {
      F.wheel = null, F.end();
    }
  }
  function V(I, ...H) {
    if (g || !e.apply(this, arguments)) return;
    var F = I.currentTarget, B = j(this, H, !0).event(I), D = dn(I.view).on("mousemove.zoom", R, !0).on("mouseup.zoom", X, !0), $ = Ln(I, F), z = I.clientX, T = I.clientY;
    K1(I.view), ip(I), B.mouse = [$, this.__zoom.invert($)], Hc(this), B.start();
    function R(te) {
      if (fa(te), !B.moved) {
        var J = te.clientX - z, G = te.clientY - T;
        B.moved = J * J + G * G > _;
      }
      B.event(te).zoom("mouse", r(E(B.that.__zoom, B.mouse[0] = Ln(te, F), B.mouse[1]), B.extent, c));
    }
    function X(te) {
      D.on("mousemove.zoom mouseup.zoom", null), q1(te.view, B.moved), fa(te), B.event(te).end();
    }
  }
  function q(I, ...H) {
    if (e.apply(this, arguments)) {
      var F = this.__zoom, B = Ln(I.changedTouches ? I.changedTouches[0] : I, this), D = F.invert(B), $ = F.k * (I.shiftKey ? 0.5 : 2), z = r(E(N(F, $), B, D), t.apply(this, H), c);
      fa(I), u > 0 ? dn(this).transition().duration(u).call(A, z, B, I) : dn(this).call(C.transform, z, B, I);
    }
  }
  function U(I, ...H) {
    if (e.apply(this, arguments)) {
      var F = I.touches, B = F.length, D = j(this, H, I.changedTouches.length === B).event(I), $, z, T, R;
      for (ip(I), z = 0; z < B; ++z)
        T = F[z], R = Ln(T, this), R = [R, this.__zoom.invert(R), T.identifier], D.touch0 ? !D.touch1 && D.touch0[2] !== R[2] && (D.touch1 = R, D.taps = 0) : (D.touch0 = R, $ = !0, D.taps = 1 + !!m);
      m && (m = clearTimeout(m)), $ && (D.taps < 2 && (h = R[0], m = setTimeout(function() {
        m = null;
      }, x)), Hc(this), D.start());
    }
  }
  function ee(I, ...H) {
    if (this.__zooming) {
      var F = j(this, H).event(I), B = I.changedTouches, D = B.length, $, z, T, R;
      for (fa(I), $ = 0; $ < D; ++$)
        z = B[$], T = Ln(z, this), F.touch0 && F.touch0[2] === z.identifier ? F.touch0[0] = T : F.touch1 && F.touch1[2] === z.identifier && (F.touch1[0] = T);
      if (z = F.that.__zoom, F.touch1) {
        var X = F.touch0[0], te = F.touch0[1], J = F.touch1[0], G = F.touch1[1], ie = (ie = J[0] - X[0]) * ie + (ie = J[1] - X[1]) * ie, Q = (Q = G[0] - te[0]) * Q + (Q = G[1] - te[1]) * Q;
        z = N(z, Math.sqrt(ie / Q)), T = [(X[0] + J[0]) / 2, (X[1] + J[1]) / 2], R = [(te[0] + G[0]) / 2, (te[1] + G[1]) / 2];
      } else if (F.touch0) T = F.touch0[0], R = F.touch0[1];
      else return;
      F.zoom("touch", r(E(z, T, R), F.extent, c));
    }
  }
  function K(I, ...H) {
    if (this.__zooming) {
      var F = j(this, H).event(I), B = I.changedTouches, D = B.length, $, z;
      for (ip(I), g && clearTimeout(g), g = setTimeout(function() {
        g = null;
      }, x), $ = 0; $ < D; ++$)
        z = B[$], F.touch0 && F.touch0[2] === z.identifier ? delete F.touch0 : F.touch1 && F.touch1[2] === z.identifier && delete F.touch1;
      if (F.touch1 && !F.touch0 && (F.touch0 = F.touch1, delete F.touch1), F.touch0) F.touch0[1] = this.__zoom.invert(F.touch0[0]);
      else if (F.end(), F.taps === 2 && (z = Ln(z, this), Math.hypot(h[0] - z[0], h[1] - z[1]) < S)) {
        var T = dn(this).on("dblclick.zoom");
        T && T.apply(this, arguments);
      }
    }
  }
  return C.wheelDelta = function(I) {
    return arguments.length ? (i = typeof I == "function" ? I : vc(+I), C) : i;
  }, C.filter = function(I) {
    return arguments.length ? (e = typeof I == "function" ? I : vc(!!I), C) : e;
  }, C.touchable = function(I) {
    return arguments.length ? (s = typeof I == "function" ? I : vc(!!I), C) : s;
  }, C.extent = function(I) {
    return arguments.length ? (t = typeof I == "function" ? I : vc([[+I[0][0], +I[0][1]], [+I[1][0], +I[1][1]]]), C) : t;
  }, C.scaleExtent = function(I) {
    return arguments.length ? (a[0] = +I[0], a[1] = +I[1], C) : [a[0], a[1]];
  }, C.translateExtent = function(I) {
    return arguments.length ? (c[0][0] = +I[0][0], c[1][0] = +I[1][0], c[0][1] = +I[0][1], c[1][1] = +I[1][1], C) : [[c[0][0], c[0][1]], [c[1][0], c[1][1]]];
  }, C.constrain = function(I) {
    return arguments.length ? (r = I, C) : r;
  }, C.duration = function(I) {
    return arguments.length ? (u = +I, C) : u;
  }, C.interpolate = function(I) {
    return arguments.length ? (f = I, C) : f;
  }, C.on = function() {
    var I = p.on.apply(p, arguments);
    return I === p ? C : I;
  }, C.clickDistance = function(I) {
    return arguments.length ? (_ = (I = +I) * I, C) : Math.sqrt(_);
  }, C.tapDistance = function(I) {
    return arguments.length ? (S = +I, C) : S;
  }, C;
}
const Vn = {
  error001: (e = "react") => `Seems like you have not used ${e === "svelte" ? "SvelteFlowProvider" : "ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,
  error002: () => "It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",
  error003: (e) => `Node type "${e}" not found. Using fallback type "default".`,
  error004: () => "The parent container needs a width and a height to render the graph.",
  error005: () => "Only child nodes can use a parent extent.",
  error006: () => "Can't create edge. An edge needs a source and a target.",
  error007: (e) => `The old edge with id=${e} does not exist.`,
  error009: (e) => `Marker type "${e}" doesn't exist.`,
  error008: (e, { id: t, sourceHandle: r, targetHandle: i }) => `Couldn't create edge for ${e} handle id: "${e === "source" ? r : i}", edge id: ${t}.`,
  error010: () => "Handle: No node id found. Make sure to only use a Handle inside a custom Node.",
  error011: (e) => `Edge type "${e}" not found. Using fallback type "default".`,
  error012: (e) => `Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,
  error013: (e = "react") => `It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,
  error014: () => "useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",
  error015: () => "It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",
  error016: (e) => `Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`
}, Ma = [
  [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
  [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
], _b = ["Enter", " ", "Escape"], Sb = {
  "node.a11yDescription.default": "Press enter or space to select a node. Press delete to remove it and escape to cancel.",
  "node.a11yDescription.keyboardDisabled": "Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.",
  "node.a11yDescription.ariaLiveMessage": ({ direction: e, x: t, y: r }) => `Moved selected node ${e}. New position, x: ${t}, y: ${r}`,
  "edge.a11yDescription.default": "Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.",
  // Control elements
  "controls.ariaLabel": "Control Panel",
  "controls.zoomIn.ariaLabel": "Zoom In",
  "controls.zoomOut.ariaLabel": "Zoom Out",
  "controls.fitView.ariaLabel": "Fit View",
  "controls.interactive.ariaLabel": "Toggle Interactivity",
  // Mini map
  "minimap.ariaLabel": "Mini Map",
  // Handle
  "handle.ariaLabel": "Handle"
};
var ms;
(function(e) {
  e.Strict = "strict", e.Loose = "loose";
})(ms || (ms = {}));
var Zo;
(function(e) {
  e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal";
})(Zo || (Zo = {}));
var Na;
(function(e) {
  e.Partial = "partial", e.Full = "full";
})(Na || (Na = {}));
const Cb = {
  inProgress: !1,
  isValid: null,
  from: null,
  fromHandle: null,
  fromPosition: null,
  fromNode: null,
  to: null,
  toHandle: null,
  toPosition: null,
  toNode: null,
  pointer: null
};
var fo;
(function(e) {
  e.Bezier = "default", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e.SimpleBezier = "simplebezier";
})(fo || (fo = {}));
var ru;
(function(e) {
  e.Arrow = "arrow", e.ArrowClosed = "arrowclosed";
})(ru || (ru = {}));
var Re;
(function(e) {
  e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom";
})(Re || (Re = {}));
const Xy = {
  [Re.Left]: Re.Right,
  [Re.Right]: Re.Left,
  [Re.Top]: Re.Bottom,
  [Re.Bottom]: Re.Top
}, Eb = (e) => !!e && typeof e == "object" && "id" in e && "source" in e && "target" in e, LR = (e) => !!e && typeof e == "object" && "id" in e && "position" in e && !("source" in e) && !("target" in e), Vh = (e) => !!e && typeof e == "object" && "id" in e && "internals" in e && !("source" in e) && !("target" in e), Ha = (e, t = [0, 0]) => {
  const { width: r, height: i } = Un(e), s = e.origin ?? t, a = r * s[0], c = i * s[1];
  return {
    x: e.position.x - a,
    y: e.position.y - c
  };
}, $R = (e, t = { nodeOrigin: [0, 0] }) => {
  if (e.length === 0)
    return { x: 0, y: 0, width: 0, height: 0 };
  let r = !1;
  const i = e.reduce((s, a) => {
    const c = typeof a == "string";
    let u = !t.nodeLookup && !c ? a : void 0;
    return t.nodeLookup && (u = c ? t.nodeLookup.get(a) : Vh(a) ? a : t.nodeLookup.get(a.id)), u ? (r = !0, _u(s, ou(u, t.nodeOrigin))) : s;
  }, { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 });
  return r ? Su(i) : { x: 0, y: 0, width: 0, height: 0 };
}, Va = (e, t = {}) => {
  let r = { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 }, i = !1;
  return e.forEach((s) => {
    (t.filter === void 0 || t.filter(s)) && (r = _u(r, ou(s)), i = !0);
  }), i ? Su(r) : { x: 0, y: 0, width: 0, height: 0 };
}, Bh = (e, t, [r, i, s] = [0, 0, 1], a = !1, c = !1) => {
  const u = (t.x - r) / s, f = (t.y - i) / s, p = t.width / s, m = t.height / s, h = [];
  for (const g of e.values()) {
    const { measured: x, selectable: b = !0, hidden: _ = !1 } = g;
    if (c && !b || _)
      continue;
    const S = x.width ?? g.width ?? g.initialWidth ?? 0, C = x.height ?? g.height ?? g.initialHeight ?? 0, { x: N, y: E } = g.internals.positionAbsolute, M = Rb(u, f, p, m, N, E, S, C), A = S * C, j = a && M > 0;
    (!g.internals.handleBounds || j || M >= A || g.dragging) && h.push(g);
  }
  return h;
}, FR = (e, t) => {
  const r = /* @__PURE__ */ new Set();
  return e.forEach((i) => {
    r.add(i.id);
  }), t.filter((i) => r.has(i.source) || r.has(i.target));
};
function HR(e, t) {
  const r = /* @__PURE__ */ new Map(), i = t != null && t.nodes ? new Set(t.nodes.map((s) => s.id)) : null;
  return e.forEach((s) => {
    let a;
    if (t != null && t.includeHiddenNodes) {
      const { width: c, height: u } = Un(s);
      a = c > 0 && u > 0;
    } else
      a = !!(s.measured.width && s.measured.height && !s.hidden);
    a && (!i || i.has(s.id)) && r.set(s.id, s);
  }), r;
}
async function VR({ nodes: e, width: t, height: r, panZoom: i, minZoom: s, maxZoom: a }, c) {
  if (e.size === 0)
    return !0;
  const u = HR(e, c), f = Va(u), p = Uh(f, t, r, (c == null ? void 0 : c.minZoom) ?? s, (c == null ? void 0 : c.maxZoom) ?? a, (c == null ? void 0 : c.padding) ?? 0.1);
  return await i.setViewport(p, {
    duration: c == null ? void 0 : c.duration,
    ease: c == null ? void 0 : c.ease,
    interpolate: c == null ? void 0 : c.interpolate
  }), !0;
}
function Mb({ nodeId: e, nextPosition: t, nodeLookup: r, nodeOrigin: i = [0, 0], nodeExtent: s, onError: a }) {
  const c = r.get(e), u = c.parentId ? r.get(c.parentId) : void 0, { x: f, y: p } = u ? u.internals.positionAbsolute : { x: 0, y: 0 }, m = c.origin ?? i;
  let h = c.extent || s;
  if (c.extent === "parent" && !c.expandParent)
    if (!u)
      a == null || a("005", Vn.error005());
    else {
      const { width: x, height: b } = Un(u);
      x && b && (h = [
        [f, p],
        [f + x, p + b]
      ]);
    }
  else u && ri(c.extent) && (h = [
    [c.extent[0][0] + f, c.extent[0][1] + p],
    [c.extent[1][0] + f, c.extent[1][1] + p]
  ]);
  const g = ri(h) ? ni(t, h, c.measured) : t;
  return (c.measured.width === void 0 || c.measured.height === void 0) && (a == null || a("015", Vn.error015())), {
    position: {
      x: g.x - f + (c.measured.width ?? 0) * m[0],
      y: g.y - p + (c.measured.height ?? 0) * m[1]
    },
    positionAbsolute: g
  };
}
async function BR({ nodesToRemove: e = [], edgesToRemove: t = [], nodes: r, edges: i, onBeforeDelete: s }) {
  const a = new Set(e.map((g) => g.id)), c = [];
  for (const g of r) {
    if (g.deletable === !1)
      continue;
    const x = a.has(g.id), b = !x && g.parentId && c.find((_) => _.id === g.parentId);
    (x || b) && c.push(g);
  }
  const u = new Set(t.map((g) => g.id)), f = i.filter((g) => g.deletable !== !1), m = FR(c, f);
  for (const g of f)
    u.has(g.id) && !m.find((b) => b.id === g.id) && m.push(g);
  if (!s)
    return {
      edges: m,
      nodes: c
    };
  const h = await s({
    nodes: c,
    edges: m
  });
  return typeof h == "boolean" ? h ? { edges: m, nodes: c } : { edges: [], nodes: [] } : h;
}
const gs = (e, t = 0, r = 1) => Math.min(Math.max(e, t), r), ni = (e = { x: 0, y: 0 }, t, r) => ({
  x: gs(e.x, t[0][0], t[1][0] - ((r == null ? void 0 : r.width) ?? 0)),
  y: gs(e.y, t[0][1], t[1][1] - ((r == null ? void 0 : r.height) ?? 0))
});
function Nb(e, t, r) {
  const { width: i, height: s } = Un(r), { x: a, y: c } = r.internals.positionAbsolute;
  return ni(e, [
    [a, c],
    [a + i, c + s]
  ], t);
}
const Ky = (e, t, r) => e < t ? gs(Math.abs(e - t), 1, t) / t : e > r ? -gs(Math.abs(e - r), 1, t) / t : 0, Wh = (e, t, r = 15, i = 40) => {
  const s = Ky(e.x, i, t.width - i) * r, a = Ky(e.y, i, t.height - i) * r;
  return [s, a];
}, _u = (e, t) => ({
  x: Math.min(e.x, t.x),
  y: Math.min(e.y, t.y),
  x2: Math.max(e.x2, t.x2),
  y2: Math.max(e.y2, t.y2)
}), Gp = ({ x: e, y: t, width: r, height: i }) => ({
  x: e,
  y: t,
  x2: e + r,
  y2: t + i
}), Su = ({ x: e, y: t, x2: r, y2: i }) => ({
  x: e,
  y: t,
  width: r - e,
  height: i - t
}), Pa = (e, t = [0, 0]) => {
  var s, a;
  const { x: r, y: i } = Vh(e) ? e.internals.positionAbsolute : Ha(e, t);
  return {
    x: r,
    y: i,
    width: ((s = e.measured) == null ? void 0 : s.width) ?? e.width ?? e.initialWidth ?? 0,
    height: ((a = e.measured) == null ? void 0 : a.height) ?? e.height ?? e.initialHeight ?? 0
  };
}, ou = (e, t = [0, 0]) => {
  var s, a;
  const { x: r, y: i } = Vh(e) ? e.internals.positionAbsolute : Ha(e, t);
  return {
    x: r,
    y: i,
    x2: r + (((s = e.measured) == null ? void 0 : s.width) ?? e.width ?? e.initialWidth ?? 0),
    y2: i + (((a = e.measured) == null ? void 0 : a.height) ?? e.height ?? e.initialHeight ?? 0)
  };
}, Pb = (e, t) => Su(_u(Gp(e), Gp(t))), Rb = (e, t, r, i, s, a, c, u) => {
  const f = Math.max(0, Math.min(e + r, s + c) - Math.max(e, s)), p = Math.max(0, Math.min(t + i, a + u) - Math.max(t, a));
  return Math.ceil(f * p);
}, iu = (e, t) => Rb(e.x, e.y, e.width, e.height, t.x, t.y, t.width, t.height), qy = (e) => Fn(e.width) && Fn(e.height) && Fn(e.x) && Fn(e.y), Fn = (e) => !isNaN(e) && isFinite(e), jb = (e, t) => (r, i) => {
}, Ba = (e, t = [1, 1]) => ({
  x: t[0] * Math.round(e.x / t[0]),
  y: t[1] * Math.round(e.y / t[1])
}), Wa = ({ x: e, y: t }, [r, i, s], a = !1, c = [1, 1]) => {
  const u = {
    x: (e - r) / s,
    y: (t - i) / s
  };
  return a ? Ba(u, c) : u;
}, ys = ({ x: e, y: t }, [r, i, s]) => ({
  x: e * s + r,
  y: t * s + i
});
function Xi(e, t) {
  if (typeof e == "number")
    return Math.floor((t - t / (1 + e)) * 0.5);
  if (typeof e == "string" && e.endsWith("px")) {
    const r = parseFloat(e);
    if (!Number.isNaN(r))
      return Math.floor(r);
  }
  if (typeof e == "string" && e.endsWith("%")) {
    const r = parseFloat(e);
    if (!Number.isNaN(r))
      return Math.floor(t * r * 0.01);
  }
  return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`), 0;
}
function WR(e, t, r) {
  if (typeof e == "string" || typeof e == "number") {
    const i = Xi(e, r), s = Xi(e, t);
    return {
      top: i,
      right: s,
      bottom: i,
      left: s,
      x: s * 2,
      y: i * 2
    };
  }
  if (typeof e == "object") {
    const i = Xi(e.top ?? e.y ?? 0, r), s = Xi(e.bottom ?? e.y ?? 0, r), a = Xi(e.left ?? e.x ?? 0, t), c = Xi(e.right ?? e.x ?? 0, t);
    return { top: i, right: c, bottom: s, left: a, x: a + c, y: i + s };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function UR(e, t, r, i, s, a) {
  const { x: c, y: u } = ys(e, [t, r, i]), { x: f, y: p } = ys({ x: e.x + e.width, y: e.y + e.height }, [t, r, i]), m = s - f, h = a - p;
  return {
    left: Math.floor(c),
    top: Math.floor(u),
    right: Math.floor(m),
    bottom: Math.floor(h)
  };
}
const Uh = (e, t, r, i, s, a) => {
  const c = WR(a, t, r), u = (t - c.x) / e.width, f = (r - c.y) / e.height, p = Math.min(u, f), m = gs(p, i, s), h = e.x + e.width / 2, g = e.y + e.height / 2, x = t / 2 - h * m, b = r / 2 - g * m, _ = UR(e, x, b, m, t, r), S = {
    left: Math.min(_.left - c.left, 0),
    top: Math.min(_.top - c.top, 0),
    right: Math.min(_.right - c.right, 0),
    bottom: Math.min(_.bottom - c.bottom, 0)
  };
  return {
    x: x - S.left + S.right,
    y: b - S.top + S.bottom,
    zoom: m
  };
}, Ra = () => {
  var e;
  return typeof navigator < "u" && ((e = navigator == null ? void 0 : navigator.userAgent) == null ? void 0 : e.indexOf("Mac")) >= 0;
};
function ri(e) {
  return e != null && e !== "parent";
}
function Un(e) {
  var t, r;
  return {
    width: ((t = e.measured) == null ? void 0 : t.width) ?? e.width ?? e.initialWidth ?? 0,
    height: ((r = e.measured) == null ? void 0 : r.height) ?? e.height ?? e.initialHeight ?? 0
  };
}
function Ib(e) {
  var t, r;
  return (((t = e.measured) == null ? void 0 : t.width) ?? e.width ?? e.initialWidth) !== void 0 && (((r = e.measured) == null ? void 0 : r.height) ?? e.height ?? e.initialHeight) !== void 0;
}
function Tb(e, t = { width: 0, height: 0 }, r, i, s) {
  const a = { ...e }, c = i.get(r);
  if (c) {
    const u = c.origin || s;
    a.x += c.internals.positionAbsolute.x - (t.width ?? 0) * u[0], a.y += c.internals.positionAbsolute.y - (t.height ?? 0) * u[1];
  }
  return a;
}
function Qy(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const r of e)
    if (!t.has(r))
      return !1;
  return !0;
}
function YR() {
  let e, t;
  return { promise: new Promise((i, s) => {
    e = i, t = s;
  }), resolve: e, reject: t };
}
function GR(e) {
  return { ...Sb, ...e || {} };
}
function Db(e) {
  return e === null ? null : e ? "valid" : "invalid";
}
function ba(e, { snapGrid: t = [0, 0], snapToGrid: r = !1, transform: i, containerBounds: s }) {
  const { x: a, y: c } = Hn(e), u = Wa({ x: a - ((s == null ? void 0 : s.left) ?? 0), y: c - ((s == null ? void 0 : s.top) ?? 0) }, i), { x: f, y: p } = r ? Ba(u, t) : u;
  return {
    xSnapped: f,
    ySnapped: p,
    ...u
  };
}
const Yh = (e) => ({
  width: e.offsetWidth,
  height: e.offsetHeight
}), Ab = (e) => {
  var t;
  return ((t = e == null ? void 0 : e.getRootNode) == null ? void 0 : t.call(e)) || (window == null ? void 0 : window.document);
}, XR = ["INPUT", "SELECT", "TEXTAREA"];
function zb(e) {
  var i, s;
  const t = ((s = (i = e.composedPath) == null ? void 0 : i.call(e)) == null ? void 0 : s[0]) || e.target;
  return (t == null ? void 0 : t.nodeType) !== 1 ? !1 : XR.includes(t.nodeName) || t.hasAttribute("contenteditable") || !!t.closest(".nokey");
}
const Ob = (e) => "clientX" in e, Hn = (e, t) => {
  var a, c;
  const r = Ob(e), i = r ? e.clientX : (a = e.touches) == null ? void 0 : a[0].clientX, s = r ? e.clientY : (c = e.touches) == null ? void 0 : c[0].clientY;
  return {
    x: i - ((t == null ? void 0 : t.left) ?? 0),
    y: s - ((t == null ? void 0 : t.top) ?? 0)
  };
}, Zy = (e, t, r, i, s) => {
  const a = t.querySelectorAll(`.${e}`);
  return !a || !a.length ? null : Array.from(a).map((c) => {
    const u = c.getBoundingClientRect();
    return {
      id: c.getAttribute("data-handleid"),
      type: e,
      nodeId: s,
      position: c.getAttribute("data-handlepos"),
      x: (u.left - r.left) / i,
      y: (u.top - r.top) / i,
      ...Yh(c)
    };
  });
};
function Lb({ sourceX: e, sourceY: t, targetX: r, targetY: i, sourceControlX: s, sourceControlY: a, targetControlX: c, targetControlY: u }) {
  const f = e * 0.125 + s * 0.375 + c * 0.375 + r * 0.125, p = t * 0.125 + a * 0.375 + u * 0.375 + i * 0.125, m = Math.abs(f - e), h = Math.abs(p - t);
  return [f, p, m, h];
}
function xc(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function Jy({ pos: e, x1: t, y1: r, x2: i, y2: s, c: a }) {
  switch (e) {
    case Re.Left:
      return [t - xc(t - i, a), r];
    case Re.Right:
      return [t + xc(i - t, a), r];
    case Re.Top:
      return [t, r - xc(r - s, a)];
    case Re.Bottom:
      return [t, r + xc(s - r, a)];
  }
}
function Gh({ sourceX: e, sourceY: t, sourcePosition: r = Re.Bottom, targetX: i, targetY: s, targetPosition: a = Re.Top, curvature: c = 0.25 }) {
  const [u, f] = Jy({
    pos: r,
    x1: e,
    y1: t,
    x2: i,
    y2: s,
    c
  }), [p, m] = Jy({
    pos: a,
    x1: i,
    y1: s,
    x2: e,
    y2: t,
    c
  }), [h, g, x, b] = Lb({
    sourceX: e,
    sourceY: t,
    targetX: i,
    targetY: s,
    sourceControlX: u,
    sourceControlY: f,
    targetControlX: p,
    targetControlY: m
  });
  return [
    `M${e},${t} C${u},${f} ${p},${m} ${i},${s}`,
    h,
    g,
    x,
    b
  ];
}
function $b({ sourceX: e, sourceY: t, targetX: r, targetY: i }) {
  const s = Math.abs(r - e) / 2, a = r < e ? r + s : r - s, c = Math.abs(i - t) / 2, u = i < t ? i + c : i - c;
  return [a, u, s, c];
}
function KR({ sourceNode: e, targetNode: t, selected: r = !1, zIndex: i = 0, elevateOnSelect: s = !1, zIndexMode: a = "basic" }) {
  if (a === "manual")
    return i;
  const c = s && r ? i + 1e3 : i, u = Math.max(e.parentId || s && e.selected ? e.internals.z : 0, t.parentId || s && t.selected ? t.internals.z : 0);
  return c + u;
}
function qR({ sourceNode: e, targetNode: t, width: r, height: i, transform: s }) {
  const a = _u(ou(e), ou(t));
  a.x === a.x2 && (a.x2 += 1), a.y === a.y2 && (a.y2 += 1);
  const c = {
    x: -s[0] / s[2],
    y: -s[1] / s[2],
    width: r / s[2],
    height: i / s[2]
  };
  return iu(c, Su(a)) > 0;
}
const QR = ({ source: e, sourceHandle: t, target: r, targetHandle: i }) => `xy-edge__${e}${t || ""}-${r}${i || ""}`, ZR = (e, t) => t.some((r) => r.source === e.source && r.target === e.target && (r.sourceHandle === e.sourceHandle || !r.sourceHandle && !e.sourceHandle) && (r.targetHandle === e.targetHandle || !r.targetHandle && !e.targetHandle)), JR = (e, t, r = {}) => {
  var a;
  if (!e.source || !e.target)
    return (a = r.onError) == null || a.call(r, "006", Vn.error006()), t;
  const i = r.getEdgeId || QR;
  let s;
  return Eb(e) ? s = { ...e } : s = {
    ...e,
    id: i(e)
  }, ZR(s, t) ? t : (s.sourceHandle === null && delete s.sourceHandle, s.targetHandle === null && delete s.targetHandle, t.concat(s));
};
function Fb({ sourceX: e, sourceY: t, targetX: r, targetY: i }) {
  const [s, a, c, u] = $b({
    sourceX: e,
    sourceY: t,
    targetX: r,
    targetY: i
  });
  return [`M ${e},${t}L ${r},${i}`, s, a, c, u];
}
const ev = {
  [Re.Left]: { x: -1, y: 0 },
  [Re.Right]: { x: 1, y: 0 },
  [Re.Top]: { x: 0, y: -1 },
  [Re.Bottom]: { x: 0, y: 1 }
}, e5 = ({ source: e, sourcePosition: t = Re.Bottom, target: r }) => t === Re.Left || t === Re.Right ? e.x < r.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < r.y ? { x: 0, y: 1 } : { x: 0, y: -1 }, tv = (e, t) => Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2)), t5 = (e, t, r) => e.x === t.x && t.x === r.x && (t.y - e.y) * (r.y - t.y) >= 0 || e.y === t.y && t.y === r.y && (t.x - e.x) * (r.x - t.x) >= 0;
function n5({ source: e, sourcePosition: t = Re.Bottom, target: r, targetPosition: i = Re.Top, center: s, offset: a, stepPosition: c }) {
  const u = ev[t], f = ev[i], p = { x: e.x + u.x * a, y: e.y + u.y * a }, m = { x: r.x + f.x * a, y: r.y + f.y * a }, h = e5({
    source: p,
    sourcePosition: t,
    target: m
  }), g = h.x !== 0 ? "x" : "y", x = h[g];
  let b = [], _, S;
  const C = { x: 0, y: 0 }, N = { x: 0, y: 0 }, [, , E, M] = $b({
    sourceX: e.x,
    sourceY: e.y,
    targetX: r.x,
    targetY: r.y
  });
  if (u[g] * f[g] === -1) {
    g === "x" ? (_ = s.x ?? p.x + (m.x - p.x) * c, S = s.y ?? (p.y + m.y) / 2) : (_ = s.x ?? (p.x + m.x) / 2, S = s.y ?? p.y + (m.y - p.y) * c);
    const L = [
      { x: _, y: p.y },
      { x: _, y: m.y }
    ], V = [
      { x: p.x, y: S },
      { x: m.x, y: S }
    ];
    u[g] === x ? b = g === "x" ? L : V : b = g === "x" ? V : L;
  } else {
    const L = [{ x: p.x, y: m.y }], V = [{ x: m.x, y: p.y }];
    if (g === "x" ? b = u.x === x ? V : L : b = u.y === x ? L : V, t === i) {
      const I = Math.abs(e[g] - r[g]);
      if (I <= a) {
        const H = Math.min(a - 1, a - I);
        u[g] === x ? C[g] = (p[g] > e[g] ? -1 : 1) * H : N[g] = (m[g] > r[g] ? -1 : 1) * H;
      }
    }
    if (t !== i) {
      const I = g === "x" ? "y" : "x", H = u[g] === f[I], F = p[I] > m[I], B = p[I] < m[I];
      (u[g] === 1 && (!H && F || H && B) || u[g] !== 1 && (!H && B || H && F)) && (b = g === "x" ? L : V);
    }
    const q = { x: p.x + C.x, y: p.y + C.y }, U = { x: m.x + N.x, y: m.y + N.y }, ee = Math.max(Math.abs(q.x - b[0].x), Math.abs(U.x - b[0].x)), K = Math.max(Math.abs(q.y - b[0].y), Math.abs(U.y - b[0].y));
    ee >= K ? (_ = (q.x + U.x) / 2, S = b[0].y) : (_ = b[0].x, S = (q.y + U.y) / 2);
  }
  const A = { x: p.x + C.x, y: p.y + C.y }, j = { x: m.x + N.x, y: m.y + N.y }, O = [];
  for (const L of [e, A, ...b, j, r]) {
    const [V, q] = O.slice(-2);
    q && t5(V, q, L) && O.pop(), O.push(L);
  }
  return [O, _, S, E, M];
}
function r5(e, t, r, i) {
  const s = Math.min(tv(e, t) / 2, tv(t, r) / 2, i), { x: a, y: c } = t;
  if (e.x === a && a === r.x || e.y === c && c === r.y)
    return `L${a} ${c}`;
  if (e.y === c) {
    const p = e.x < r.x ? -1 : 1, m = e.y < r.y ? 1 : -1;
    return `L ${a + s * p},${c}Q ${a},${c} ${a},${c + s * m}`;
  }
  const u = e.x < r.x ? 1 : -1, f = e.y < r.y ? -1 : 1;
  return `L ${a},${c + s * f}Q ${a},${c} ${a + s * u},${c}`;
}
function Xp({ sourceX: e, sourceY: t, sourcePosition: r = Re.Bottom, targetX: i, targetY: s, targetPosition: a = Re.Top, borderRadius: c = 5, centerX: u, centerY: f, offset: p = 20, stepPosition: m = 0.5 }) {
  const [h, g, x, b, _] = n5({
    source: { x: e, y: t },
    sourcePosition: r,
    target: { x: i, y: s },
    targetPosition: a,
    center: { x: u, y: f },
    offset: p,
    stepPosition: m
  });
  let S = `M${h[0].x} ${h[0].y}`;
  for (let C = 1; C < h.length - 1; C++)
    S += r5(h[C - 1], h[C], h[C + 1], c);
  return S += `L${h[h.length - 1].x} ${h[h.length - 1].y}`, [S, g, x, b, _];
}
function nv(e) {
  var t;
  return e && !!(e.internals.handleBounds || (t = e.handles) != null && t.length) && !!(e.measured.width || e.width || e.initialWidth);
}
function o5(e) {
  var h;
  const { sourceNode: t, targetNode: r } = e;
  if (!nv(t) || !nv(r))
    return null;
  const i = t.internals.handleBounds || rv(t.handles), s = r.internals.handleBounds || rv(r.handles), a = ov((i == null ? void 0 : i.source) ?? [], e.sourceHandle), c = ov(
    // when connection type is loose we can define all handles as sources and connect source -> source
    e.connectionMode === ms.Strict ? (s == null ? void 0 : s.target) ?? [] : ((s == null ? void 0 : s.target) ?? []).concat((s == null ? void 0 : s.source) ?? []),
    e.targetHandle
  );
  if (!a || !c)
    return (h = e.onError) == null || h.call(e, "008", Vn.error008(a ? "target" : "source", {
      id: e.id,
      sourceHandle: e.sourceHandle,
      targetHandle: e.targetHandle
    })), null;
  const u = (a == null ? void 0 : a.position) || Re.Bottom, f = (c == null ? void 0 : c.position) || Re.Top, p = oi(t, a, u), m = oi(r, c, f);
  return {
    sourceX: p.x,
    sourceY: p.y,
    targetX: m.x,
    targetY: m.y,
    sourcePosition: u,
    targetPosition: f
  };
}
function rv(e) {
  if (!e)
    return null;
  const t = [], r = [];
  for (const i of e)
    i.width = i.width ?? 1, i.height = i.height ?? 1, i.type === "source" ? t.push(i) : i.type === "target" && r.push(i);
  return {
    source: t,
    target: r
  };
}
function oi(e, t, r = Re.Left, i = !1) {
  const s = ((t == null ? void 0 : t.x) ?? 0) + e.internals.positionAbsolute.x, a = ((t == null ? void 0 : t.y) ?? 0) + e.internals.positionAbsolute.y, { width: c, height: u } = t ?? Un(e);
  if (i)
    return { x: s + c / 2, y: a + u / 2 };
  switch ((t == null ? void 0 : t.position) ?? r) {
    case Re.Top:
      return { x: s + c / 2, y: a };
    case Re.Right:
      return { x: s + c, y: a + u / 2 };
    case Re.Bottom:
      return { x: s + c / 2, y: a + u };
    case Re.Left:
      return { x: s, y: a + u / 2 };
  }
}
function ov(e, t) {
  return e && (t ? e.find((r) => r.id === t) : e[0]) || null;
}
function Kp(e, t) {
  return e ? typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((i) => `${i}=${e[i]}`).join("&")}` : "";
}
function i5(e, { id: t, defaultColor: r, defaultMarkerStart: i, defaultMarkerEnd: s }) {
  const a = /* @__PURE__ */ new Set();
  return e.reduce((c, u) => ([u.markerStart || i, u.markerEnd || s].forEach((f) => {
    if (f && typeof f == "object") {
      const p = Kp(f, t);
      a.has(p) || (c.push({ id: p, color: f.color || r, ...f }), a.add(p));
    }
  }), c), []).sort((c, u) => c.id.localeCompare(u.id));
}
const Hb = 1e3, s5 = 10, Xh = {
  nodeOrigin: [0, 0],
  nodeExtent: Ma,
  elevateNodesOnSelect: !0,
  zIndexMode: "basic",
  defaults: {}
}, a5 = {
  ...Xh,
  checkEquality: !0
};
function Kh(e, t) {
  const r = { ...e };
  for (const i in t)
    t[i] !== void 0 && (r[i] = t[i]);
  return r;
}
function l5(e, t, r) {
  const i = Kh(Xh, r);
  for (const s of e.values())
    if (s.parentId)
      Qh(s, e, t, i);
    else {
      const a = Ha(s, i.nodeOrigin), c = ri(s.extent) ? s.extent : i.nodeExtent, u = ni(a, c, Un(s));
      s.internals.positionAbsolute = u;
    }
}
function c5(e, t) {
  if (!e.handles)
    return e.measured ? t == null ? void 0 : t.internals.handleBounds : void 0;
  const r = [], i = [];
  for (const s of e.handles) {
    const a = {
      id: s.id,
      width: s.width ?? 1,
      height: s.height ?? 1,
      nodeId: e.id,
      x: s.x,
      y: s.y,
      position: s.position,
      type: s.type
    };
    s.type === "source" ? r.push(a) : s.type === "target" && i.push(a);
  }
  return {
    source: r,
    target: i
  };
}
function qh(e) {
  return e === "manual";
}
function qp(e, t, r, i = {}) {
  var m, h;
  const s = Kh(a5, i), a = { i: 0 }, c = new Map(t), u = s != null && s.elevateNodesOnSelect && !qh(s.zIndexMode) ? Hb : 0;
  let f = e.length > 0, p = !1;
  t.clear(), r.clear();
  for (const g of e) {
    let x = c.get(g.id);
    if (s.checkEquality && g === (x == null ? void 0 : x.internals.userNode))
      t.set(g.id, x);
    else {
      const b = Ha(g, s.nodeOrigin), _ = ri(g.extent) ? g.extent : s.nodeExtent, S = ni(b, _, Un(g));
      x = {
        ...s.defaults,
        ...g,
        measured: {
          width: (m = g.measured) == null ? void 0 : m.width,
          height: (h = g.measured) == null ? void 0 : h.height
        },
        internals: {
          positionAbsolute: S,
          // if user re-initializes the node or removes `measured` for whatever reason, we reset the handleBounds so that the node gets re-measured
          handleBounds: c5(g, x),
          z: Vb(g, u, s.zIndexMode),
          userNode: g
        }
      }, t.set(g.id, x);
    }
    (x.measured === void 0 || x.measured.width === void 0 || x.measured.height === void 0) && !x.hidden && (f = !1), g.parentId && Qh(x, t, r, i, a), p || (p = g.selected ?? !1);
  }
  return { nodesInitialized: f, hasSelectedNodes: p };
}
function u5(e, t) {
  if (!e.parentId)
    return;
  const r = t.get(e.parentId);
  r ? r.set(e.id, e) : t.set(e.parentId, /* @__PURE__ */ new Map([[e.id, e]]));
}
function Qh(e, t, r, i, s) {
  const { elevateNodesOnSelect: a, nodeOrigin: c, nodeExtent: u, zIndexMode: f } = Kh(Xh, i), p = e.parentId, m = t.get(p);
  if (!m) {
    console.warn(`Parent node ${p} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);
    return;
  }
  u5(e, r), s && !m.parentId && m.internals.rootParentIndex === void 0 && f === "auto" && (m.internals.rootParentIndex = ++s.i, m.internals.z = m.internals.z + s.i * s5), s && m.internals.rootParentIndex !== void 0 && (s.i = m.internals.rootParentIndex);
  const h = a && !qh(f) ? Hb : 0, { x: g, y: x, z: b } = d5(e, m, c, u, h, f), { positionAbsolute: _ } = e.internals, S = g !== _.x || x !== _.y;
  (S || b !== e.internals.z) && t.set(e.id, {
    ...e,
    internals: {
      ...e.internals,
      positionAbsolute: S ? { x: g, y: x } : _,
      z: b
    }
  });
}
function Vb(e, t, r) {
  const i = Fn(e.zIndex) ? e.zIndex : 0;
  return qh(r) ? i : i + (e.selected ? t : 0);
}
function d5(e, t, r, i, s, a) {
  const { x: c, y: u } = t.internals.positionAbsolute, f = Un(e), p = Ha(e, r), m = ri(e.extent) ? ni(p, e.extent, f) : p;
  let h = ni({ x: c + m.x, y: u + m.y }, i, f);
  e.extent === "parent" && (h = Nb(h, f, t));
  const g = Vb(e, s, a), x = t.internals.z ?? 0;
  return {
    x: h.x,
    y: h.y,
    z: x >= g ? x + 1 : g
  };
}
function Zh(e, t, r, i = [0, 0]) {
  var c;
  const s = [], a = /* @__PURE__ */ new Map();
  for (const u of e) {
    const f = t.get(u.parentId);
    if (!f)
      continue;
    const p = ((c = a.get(u.parentId)) == null ? void 0 : c.expandedRect) ?? Pa(f), m = Pb(p, u.rect);
    a.set(u.parentId, { expandedRect: m, parent: f });
  }
  return a.size > 0 && a.forEach(({ expandedRect: u, parent: f }, p) => {
    var E;
    const m = f.internals.positionAbsolute, h = Un(f), g = f.origin ?? i, x = u.x < m.x ? Math.round(Math.abs(m.x - u.x)) : 0, b = u.y < m.y ? Math.round(Math.abs(m.y - u.y)) : 0, _ = Math.max(h.width, Math.round(u.width)), S = Math.max(h.height, Math.round(u.height)), C = (_ - h.width) * g[0], N = (S - h.height) * g[1];
    (x > 0 || b > 0 || C || N) && (s.push({
      id: p,
      type: "position",
      position: {
        x: f.position.x - x + C,
        y: f.position.y - b + N
      }
    }), (E = r.get(p)) == null || E.forEach((M) => {
      e.some((A) => A.id === M.id) || s.push({
        id: M.id,
        type: "position",
        position: {
          x: M.position.x + x,
          y: M.position.y + b
        }
      });
    })), (h.width < u.width || h.height < u.height || x || b) && s.push({
      id: p,
      type: "dimensions",
      setAttributes: !0,
      dimensions: {
        width: _ + (x ? g[0] * x - C : 0),
        height: S + (b ? g[1] * b - N : 0)
      }
    });
  }), s;
}
function f5(e, t, r, i, s, a, c) {
  const u = i == null ? void 0 : i.querySelector(".xyflow__viewport");
  let f = !1;
  if (!u)
    return { changes: [], updatedInternals: f };
  const p = [], m = window.getComputedStyle(u), { m22: h } = new window.DOMMatrixReadOnly(m.transform), g = [];
  for (const x of e.values()) {
    const b = t.get(x.id);
    if (!b)
      continue;
    if (b.hidden) {
      t.set(b.id, {
        ...b,
        internals: {
          ...b.internals,
          handleBounds: void 0
        }
      }), f = !0;
      continue;
    }
    const _ = Yh(x.nodeElement), S = b.measured.width !== _.width || b.measured.height !== _.height;
    if (!!(_.width && _.height && (S || !b.internals.handleBounds || x.force))) {
      const N = x.nodeElement.getBoundingClientRect(), E = ri(b.extent) ? b.extent : a;
      let { positionAbsolute: M } = b.internals;
      if (b.parentId && b.extent === "parent") {
        const j = t.get(b.parentId);
        j && (M = Nb(M, _, j));
      } else E && (M = ni(M, E, _));
      const A = {
        ...b,
        measured: _,
        internals: {
          ...b.internals,
          positionAbsolute: M,
          handleBounds: {
            source: Zy("source", x.nodeElement, N, h, b.id),
            target: Zy("target", x.nodeElement, N, h, b.id)
          }
        }
      };
      t.set(b.id, A), b.parentId && Qh(A, t, r, { nodeOrigin: s, zIndexMode: c }), f = !0, S && (p.push({
        id: b.id,
        type: "dimensions",
        dimensions: _
      }), b.expandParent && b.parentId && g.push({
        id: b.id,
        parentId: b.parentId,
        rect: Pa(A, s)
      }));
    }
  }
  if (g.length > 0) {
    const x = Zh(g, t, r, s);
    p.push(...x);
  }
  return { changes: p, updatedInternals: f };
}
async function p5({ delta: e, panZoom: t, transform: r, translateExtent: i, width: s, height: a }) {
  if (!t || !e.x && !e.y)
    return !1;
  const c = await t.setViewportConstrained({
    x: r[0] + e.x,
    y: r[1] + e.y,
    zoom: r[2]
  }, [
    [0, 0],
    [s, a]
  ], i);
  return !!c && (c.x !== r[0] || c.y !== r[1] || c.k !== r[2]);
}
function iv(e, t, r, i, s, a) {
  let c = s;
  const u = i.get(c) || /* @__PURE__ */ new Map();
  i.set(c, u.set(r, t)), c = `${s}-${e}`;
  const f = i.get(c) || /* @__PURE__ */ new Map();
  if (i.set(c, f.set(r, t)), a) {
    c = `${s}-${e}-${a}`;
    const p = i.get(c) || /* @__PURE__ */ new Map();
    i.set(c, p.set(r, t));
  }
}
function Bb(e, t, r) {
  e.clear(), t.clear();
  for (const i of r) {
    const { source: s, target: a, sourceHandle: c = null, targetHandle: u = null } = i, f = { edgeId: i.id, source: s, target: a, sourceHandle: c, targetHandle: u }, p = `${s}-${c}--${a}-${u}`, m = `${a}-${u}--${s}-${c}`;
    iv("source", f, m, e, s, c), iv("target", f, p, e, a, u), t.set(i.id, i);
  }
}
function Wb(e, t) {
  if (!e.parentId)
    return !1;
  const r = t.get(e.parentId);
  return r ? r.selected ? !0 : Wb(r, t) : !1;
}
function sv(e, t, r) {
  var s;
  let i = e;
  do {
    if ((s = i == null ? void 0 : i.matches) != null && s.call(i, t))
      return !0;
    if (i === r)
      return !1;
    i = i == null ? void 0 : i.parentElement;
  } while (i);
  return !1;
}
function h5(e, t, r, i, s) {
  const a = /* @__PURE__ */ new Map();
  for (const [c, u] of e)
    if ((s ? u.id === i : u.selected || u.id === i) && (s || !u.parentId || !Wb(u, e)) && (u.draggable || t && typeof u.draggable > "u")) {
      const p = e.get(c);
      p && a.set(c, {
        id: c,
        position: p.position || { x: 0, y: 0 },
        distance: {
          x: r.x - p.internals.positionAbsolute.x,
          y: r.y - p.internals.positionAbsolute.y
        },
        extent: p.extent,
        parentId: p.parentId,
        origin: p.origin,
        expandParent: p.expandParent,
        internals: {
          positionAbsolute: p.internals.positionAbsolute || { x: 0, y: 0 }
        },
        measured: {
          width: p.measured.width ?? 0,
          height: p.measured.height ?? 0
        }
      });
    }
  return a;
}
function sp({ nodeId: e, dragItems: t, nodeLookup: r, dragging: i = !0 }) {
  var c, u, f;
  const s = [];
  for (const [p, m] of t) {
    const h = (c = r.get(p)) == null ? void 0 : c.internals.userNode;
    h && s.push({
      ...h,
      position: m.position,
      dragging: i
    });
  }
  if (!e)
    return [s[0], s];
  const a = (u = r.get(e)) == null ? void 0 : u.internals.userNode;
  return [
    a ? {
      ...a,
      position: ((f = t.get(e)) == null ? void 0 : f.position) || a.position,
      dragging: i
    } : s[0],
    s
  ];
}
function m5({ dragItems: e, snapGrid: t, x: r, y: i }) {
  const s = e.values().next().value;
  if (!s)
    return null;
  const a = {
    x: r - s.distance.x,
    y: i - s.distance.y
  }, c = Ba(a, t);
  return {
    x: c.x - a.x,
    y: c.y - a.y
  };
}
function g5({ onNodeMouseDown: e, getStoreItems: t, onDragStart: r, onDrag: i, onDragStop: s }) {
  let a = { x: null, y: null }, c = 0, u = /* @__PURE__ */ new Map(), f = !1, p = { x: 0, y: 0 }, m = null, h = !1, g = null, x = !1, b = !1, _ = null;
  function S({ noDragClassName: N, handleSelector: E, domNode: M, isSelectable: A, nodeId: j, nodeClickDistance: O = 0 }) {
    g = dn(M);
    function L({ x: ee, y: K }) {
      const { nodeLookup: I, nodeExtent: H, snapGrid: F, snapToGrid: B, nodeOrigin: D, onNodeDrag: $, onSelectionDrag: z, onError: T, updateNodePositions: R } = t();
      a = { x: ee, y: K };
      let X = !1;
      const te = u.size > 1, J = te && H ? Gp(Va(u)) : null, G = te && B ? m5({
        dragItems: u,
        snapGrid: F,
        x: ee,
        y: K
      }) : null;
      for (const [ie, Q] of u) {
        if (!I.has(ie))
          continue;
        let re = { x: ee - Q.distance.x, y: K - Q.distance.y };
        B && (re = G ? {
          x: Math.round(re.x + G.x),
          y: Math.round(re.y + G.y)
        } : Ba(re, F));
        let ae = null;
        if (te && H && !Q.extent && J) {
          const { positionAbsolute: ce } = Q.internals, he = ce.x - J.x + H[0][0], xe = ce.x + Q.measured.width - J.x2 + H[1][0], De = ce.y - J.y + H[0][1], je = ce.y + Q.measured.height - J.y2 + H[1][1];
          ae = [
            [he, De],
            [xe, je]
          ];
        }
        const { position: pe, positionAbsolute: ge } = Mb({
          nodeId: ie,
          nextPosition: re,
          nodeLookup: I,
          nodeExtent: ae || H,
          nodeOrigin: D,
          onError: T
        });
        X = X || Q.position.x !== pe.x || Q.position.y !== pe.y, Q.position = pe, Q.internals.positionAbsolute = ge;
      }
      if (b = b || X, !!X && (R(u, !0), _ && (i || $ || !j && z))) {
        const [ie, Q] = sp({
          nodeId: j,
          dragItems: u,
          nodeLookup: I
        });
        i == null || i(_, u, ie, Q), $ == null || $(_, ie, Q), j || z == null || z(_, Q);
      }
    }
    async function V() {
      if (!m)
        return;
      const { transform: ee, panBy: K, autoPanSpeed: I, autoPanOnNodeDrag: H } = t();
      if (!H) {
        f = !1, cancelAnimationFrame(c);
        return;
      }
      const [F, B] = Wh(p, m, I);
      (F !== 0 || B !== 0) && (a.x = (a.x ?? 0) - F / ee[2], a.y = (a.y ?? 0) - B / ee[2], await K({ x: F, y: B }) && L(a)), c = requestAnimationFrame(V);
    }
    function q(ee) {
      var J, G;
      const { nodeLookup: K, multiSelectionActive: I, nodesDraggable: H, transform: F, snapGrid: B, snapToGrid: D, selectNodesOnDrag: $, onNodeDragStart: z, onSelectionDragStart: T, unselectNodesAndEdges: R } = t();
      h = !0;
      const X = !!j && !I && !((J = K.get(j)) != null && J.selected);
      (!$ || !A) && !I && j && ((G = K.get(j)) != null && G.selected || R()), A && $ && j && (e == null || e(j));
      const te = ba(ee.sourceEvent, { transform: F, snapGrid: B, snapToGrid: D, containerBounds: m });
      if (a = te, u = h5(K, H, te, j, X), u.size > 0 && (r || z || !j && T)) {
        const [ie, Q] = sp({
          nodeId: j,
          dragItems: u,
          nodeLookup: K
        });
        r == null || r(ee.sourceEvent, u, ie, Q), z == null || z(ee.sourceEvent, ie, Q), j || T == null || T(ee.sourceEvent, Q);
      }
    }
    const U = Q1().clickDistance(O).on("start", (ee) => {
      const { domNode: K, nodeDragThreshold: I, transform: H, snapGrid: F, snapToGrid: B } = t();
      m = (K == null ? void 0 : K.getBoundingClientRect()) || null, x = !1, b = !1, _ = ee.sourceEvent, I === 0 && q(ee), a = ba(ee.sourceEvent, { transform: H, snapGrid: F, snapToGrid: B, containerBounds: m }), p = Hn(ee.sourceEvent, m);
    }).on("drag", (ee) => {
      const { autoPanOnNodeDrag: K, transform: I, snapGrid: H, snapToGrid: F, nodeDragThreshold: B, nodeLookup: D } = t(), $ = ba(ee.sourceEvent, { transform: I, snapGrid: H, snapToGrid: F, containerBounds: m });
      if (_ = ee.sourceEvent, (ee.sourceEvent.type === "touchmove" && ee.sourceEvent.touches.length > 1 || // if user deletes a node while dragging, we need to abort the drag to prevent errors
      j && !D.has(j)) && (x = !0), !x) {
        if (!f && K && h && (f = !0, V()), !h) {
          const z = Hn(ee.sourceEvent, m), T = z.x - p.x, R = z.y - p.y;
          Math.sqrt(T * T + R * R) > B && q(ee);
        }
        (a.x !== $.xSnapped || a.y !== $.ySnapped) && u && h && (p = Hn(ee.sourceEvent, m), L($));
      }
    }).on("end", (ee) => {
      if (!h || x) {
        x && u.size > 0 && t().updateNodePositions(u, !1);
        return;
      }
      if (f = !1, h = !1, cancelAnimationFrame(c), u.size > 0) {
        const { nodeLookup: K, updateNodePositions: I, onNodeDragStop: H, onSelectionDragStop: F } = t();
        if (b && (I(u, !1), b = !1), s || H || !j && F) {
          const [B, D] = sp({
            nodeId: j,
            dragItems: u,
            nodeLookup: K,
            dragging: !1
          });
          s == null || s(ee.sourceEvent, u, B, D), H == null || H(ee.sourceEvent, B, D), j || F == null || F(ee.sourceEvent, D);
        }
      }
    }).filter((ee) => {
      const K = ee.target;
      return !ee.button && (!N || !sv(K, `.${N}`, M)) && (!E || sv(K, E, M));
    });
    g.call(U);
  }
  function C() {
    g == null || g.on(".drag", null);
  }
  return {
    update: S,
    destroy: C
  };
}
function y5(e, t, r) {
  const i = [], s = {
    x: e.x - r,
    y: e.y - r,
    width: r * 2,
    height: r * 2
  };
  for (const a of t.values())
    iu(s, Pa(a)) > 0 && i.push(a);
  return i;
}
const v5 = 250;
function x5(e, t, r, i) {
  var u, f;
  let s = [], a = 1 / 0;
  const c = y5(e, r, t + v5);
  for (const p of c) {
    const m = [...((u = p.internals.handleBounds) == null ? void 0 : u.source) ?? [], ...((f = p.internals.handleBounds) == null ? void 0 : f.target) ?? []];
    for (const h of m) {
      if (i.nodeId === h.nodeId && i.type === h.type && i.id === h.id)
        continue;
      const { x: g, y: x } = oi(p, h, h.position, !0), b = Math.sqrt(Math.pow(g - e.x, 2) + Math.pow(x - e.y, 2));
      b > t || (b < a ? (s = [{ ...h, x: g, y: x }], a = b) : b === a && s.push({ ...h, x: g, y: x }));
    }
  }
  if (!s.length)
    return null;
  if (s.length > 1) {
    const p = i.type === "source" ? "target" : "source";
    return s.find((m) => m.type === p) ?? s[0];
  }
  return s[0];
}
function Ub(e, t, r, i, s, a = !1) {
  var p, m, h;
  const c = i.get(e);
  if (!c)
    return null;
  const u = s === "strict" ? (p = c.internals.handleBounds) == null ? void 0 : p[t] : [...((m = c.internals.handleBounds) == null ? void 0 : m.source) ?? [], ...((h = c.internals.handleBounds) == null ? void 0 : h.target) ?? []], f = (r ? u == null ? void 0 : u.find((g) => g.id === r) : u == null ? void 0 : u[0]) ?? null;
  return f && a ? { ...f, ...oi(c, f, f.position, !0) } : f;
}
function Yb(e, t) {
  return e || (t != null && t.classList.contains("target") ? "target" : t != null && t.classList.contains("source") ? "source" : null);
}
function w5(e, t) {
  let r = null;
  return t ? r = !0 : e && !t && (r = !1), r;
}
const Gb = () => !0;
function b5(e, { connectionMode: t, connectionRadius: r, handleId: i, nodeId: s, edgeUpdaterType: a, isTarget: c, domNode: u, nodeLookup: f, lib: p, autoPanOnConnect: m, flowId: h, panBy: g, cancelConnection: x, onConnectStart: b, onConnect: _, onConnectEnd: S, isValidConnection: C = Gb, onReconnectEnd: N, updateConnection: E, getTransform: M, getFromHandle: A, autoPanSpeed: j, dragThreshold: O = 1, handleDomNode: L }) {
  const V = Ab(e.target);
  let q = 0, U;
  const { x: ee, y: K } = Hn(e), I = Yb(a, L), H = u == null ? void 0 : u.getBoundingClientRect();
  let F = !1;
  if (!H || !I)
    return;
  const B = Ub(s, I, i, f, t);
  if (!B)
    return;
  let D = Hn(e, H), $ = !1, z = null, T = !1, R = null;
  function X() {
    if (!m || !H)
      return;
    const [pe, ge] = Wh(D, H, j);
    g({ x: pe, y: ge }), q = requestAnimationFrame(X);
  }
  const te = {
    ...B,
    nodeId: s,
    type: I,
    position: B.position
  }, J = f.get(s);
  let ie = {
    inProgress: !0,
    isValid: null,
    from: oi(J, te, Re.Left, !0),
    fromHandle: te,
    fromPosition: te.position,
    fromNode: J,
    to: D,
    toHandle: null,
    toPosition: Xy[te.position],
    toNode: null,
    pointer: D
  };
  function Q() {
    F = !0, E(ie), b == null || b(e, { nodeId: s, handleId: i, handleType: I });
  }
  O === 0 && Q();
  function re(pe) {
    if (!F) {
      const { x: je, y: Qe } = Hn(pe), _t = je - ee, at = Qe - K;
      if (!(_t * _t + at * at > O * O))
        return;
      Q();
    }
    if (!A() || !te) {
      ae(pe);
      return;
    }
    const ge = M();
    D = Hn(pe, H), U = x5(Wa(D, ge, !1, [1, 1]), r, f, te), $ || (X(), $ = !0);
    const ce = Xb(pe, {
      handle: U,
      connectionMode: t,
      fromNodeId: s,
      fromHandleId: i,
      fromType: c ? "target" : "source",
      isValidConnection: C,
      doc: V,
      lib: p,
      flowId: h,
      nodeLookup: f
    });
    R = ce.handleDomNode, z = ce.connection, T = w5(!!U, ce.isValid);
    const he = f.get(s), xe = he ? oi(he, te, Re.Left, !0) : ie.from, De = {
      ...ie,
      from: xe,
      isValid: T,
      to: ce.toHandle && T ? ys({ x: ce.toHandle.x, y: ce.toHandle.y }, ge) : D,
      toHandle: ce.toHandle,
      toPosition: T && ce.toHandle ? ce.toHandle.position : Xy[te.position],
      toNode: ce.toHandle ? f.get(ce.toHandle.nodeId) : null,
      pointer: D
    };
    E(De), ie = De;
  }
  function ae(pe) {
    if (!("touches" in pe && pe.touches.length > 0)) {
      if (F) {
        (U || R) && z && T && (_ == null || _(z));
        const { inProgress: ge, ...ce } = ie, he = {
          ...ce,
          toPosition: ie.toHandle ? ie.toPosition : null
        };
        S == null || S(pe, he), a && (N == null || N(pe, he));
      }
      x(), cancelAnimationFrame(q), $ = !1, T = !1, z = null, R = null, V.removeEventListener("mousemove", re), V.removeEventListener("mouseup", ae), V.removeEventListener("touchmove", re), V.removeEventListener("touchend", ae);
    }
  }
  V.addEventListener("mousemove", re), V.addEventListener("mouseup", ae), V.addEventListener("touchmove", re), V.addEventListener("touchend", ae);
}
function Xb(e, { handle: t, connectionMode: r, fromNodeId: i, fromHandleId: s, fromType: a, doc: c, lib: u, flowId: f, isValidConnection: p = Gb, nodeLookup: m }) {
  const h = a === "target", g = t ? c.querySelector(`.${u}-flow__handle[data-id="${f}-${t == null ? void 0 : t.nodeId}-${t == null ? void 0 : t.id}-${t == null ? void 0 : t.type}"]`) : null, { x, y: b } = Hn(e), _ = c.elementFromPoint(x, b), S = _ != null && _.classList.contains(`${u}-flow__handle`) ? _ : g, C = {
    handleDomNode: S,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (S) {
    const N = Yb(void 0, S), E = S.getAttribute("data-nodeid"), M = S.getAttribute("data-handleid"), A = S.classList.contains("connectable"), j = S.classList.contains("connectableend");
    if (!E || !N)
      return C;
    const O = {
      source: h ? E : i,
      sourceHandle: h ? M : s,
      target: h ? i : E,
      targetHandle: h ? s : M
    };
    C.connection = O;
    const V = A && j && (r === ms.Strict ? h && N === "source" || !h && N === "target" : E !== i || M !== s);
    C.isValid = V && p(O), C.toHandle = Ub(E, N, M, m, r, !0);
  }
  return C;
}
const Qp = {
  onPointerDown: b5,
  isValid: Xb
};
function k5({ domNode: e, panZoom: t, getTransform: r, getViewScale: i }) {
  const s = dn(e);
  function a({ translateExtent: u, width: f, height: p, zoomStep: m = 1, pannable: h = !0, zoomable: g = !0, inversePan: x = !1 }) {
    const b = (E) => {
      if (E.sourceEvent.type !== "wheel" || !t)
        return;
      const M = r(), A = E.sourceEvent.ctrlKey && Ra() ? 10 : 1, j = -E.sourceEvent.deltaY * (E.sourceEvent.deltaMode === 1 ? 0.05 : E.sourceEvent.deltaMode ? 1 : 2e-3) * m, O = M[2] * Math.pow(2, j * A);
      t.scaleTo(O);
    };
    let _ = [0, 0];
    const S = (E) => {
      (E.sourceEvent.type === "mousedown" || E.sourceEvent.type === "touchstart") && (_ = [
        E.sourceEvent.clientX ?? E.sourceEvent.touches[0].clientX,
        E.sourceEvent.clientY ?? E.sourceEvent.touches[0].clientY
      ]);
    }, C = (E) => {
      const M = r();
      if (E.sourceEvent.type !== "mousemove" && E.sourceEvent.type !== "touchmove" || !t)
        return;
      const A = [
        E.sourceEvent.clientX ?? E.sourceEvent.touches[0].clientX,
        E.sourceEvent.clientY ?? E.sourceEvent.touches[0].clientY
      ], j = [A[0] - _[0], A[1] - _[1]];
      _ = A;
      const O = i() * Math.max(M[2], Math.log(M[2])) * (x ? -1 : 1), L = {
        x: M[0] - j[0] * O,
        y: M[1] - j[1] * O
      }, V = [
        [0, 0],
        [f, p]
      ];
      t.setViewportConstrained({
        x: L.x,
        y: L.y,
        zoom: M[2]
      }, V, u);
    }, N = kb().on("start", S).on("zoom", h ? C : null).on("zoom.wheel", g ? b : null);
    s.call(N, {});
  }
  function c() {
    s.on("zoom", null);
  }
  return {
    update: a,
    destroy: c,
    pointer: Ln
  };
}
const Cu = (e) => ({
  x: e.x,
  y: e.y,
  zoom: e.k
}), ap = ({ x: e, y: t, zoom: r }) => ku.translate(e, t).scale(r), lo = (e, t) => e.target.closest(`.${t}`), Kb = (e, t) => t === 2 && Array.isArray(e) && e.includes(2), _5 = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2, lp = (e, t = 0, r = _5, i = () => {
}) => {
  const s = typeof t == "number" && t > 0;
  return s || i(), s ? e.transition().duration(t).ease(r).on("end", i) : e;
}, qb = (e) => {
  const t = e.ctrlKey && Ra() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
};
function S5({ zoomPanValues: e, noWheelClassName: t, d3Selection: r, d3Zoom: i, panOnScrollMode: s, panOnScrollSpeed: a, zoomOnPinch: c, onPanZoomStart: u, onPanZoom: f, onPanZoomEnd: p }) {
  return (m) => {
    if (lo(m, t))
      return m.ctrlKey && m.preventDefault(), !1;
    m.preventDefault(), m.stopImmediatePropagation();
    const h = r.property("__zoom").k || 1;
    if (m.ctrlKey && c) {
      const S = Ln(m), C = qb(m), N = h * Math.pow(2, C);
      i.scaleTo(r, N, S, m);
      return;
    }
    const g = m.deltaMode === 1 ? 20 : 1;
    let x = s === Zo.Vertical ? 0 : m.deltaX * g, b = s === Zo.Horizontal ? 0 : m.deltaY * g;
    !Ra() && m.shiftKey && s !== Zo.Vertical && (x = m.deltaY * g, b = 0), i.translateBy(
      r,
      -(x / h) * a,
      -(b / h) * a,
      // @ts-ignore
      { internal: !0 }
    );
    const _ = Cu(r.property("__zoom"));
    clearTimeout(e.panScrollTimeout), e.isPanScrolling ? f == null || f(m, _) : (e.isPanScrolling = !0, u == null || u(m, _)), e.panScrollTimeout = setTimeout(() => {
      p == null || p(m, _), e.isPanScrolling = !1;
    }, 150);
  };
}
function C5({ noWheelClassName: e, preventScrolling: t, d3ZoomHandler: r }) {
  return function(i, s) {
    const a = i.type === "wheel", c = !t && a && !i.ctrlKey, u = lo(i, e);
    if (i.ctrlKey && a && u && i.preventDefault(), c || u)
      return null;
    i.preventDefault(), r.call(this, i, s);
  };
}
function E5({ zoomPanValues: e, onDraggingChange: t, onPanZoomStart: r }) {
  return (i) => {
    var a, c, u;
    if ((a = i.sourceEvent) != null && a.internal)
      return;
    const s = Cu(i.transform);
    e.mouseButton = ((c = i.sourceEvent) == null ? void 0 : c.button) || 0, e.isZoomingOrPanning = !0, e.prevViewport = s, ((u = i.sourceEvent) == null ? void 0 : u.type) === "mousedown" && t(!0), r && (r == null || r(i.sourceEvent, s));
  };
}
function M5({ zoomPanValues: e, panOnDrag: t, onPaneContextMenu: r, onTransformChange: i, onPanZoom: s }) {
  return (a) => {
    var c, u;
    e.usedRightMouseButton = !!(r && Kb(t, e.mouseButton ?? 0)), (c = a.sourceEvent) != null && c.sync || i([a.transform.x, a.transform.y, a.transform.k]), s && !((u = a.sourceEvent) != null && u.internal) && (s == null || s(a.sourceEvent, Cu(a.transform)));
  };
}
function N5({ zoomPanValues: e, panOnDrag: t, panOnScroll: r, onDraggingChange: i, onPanZoomEnd: s, onPaneContextMenu: a }) {
  return (c) => {
    var u;
    if (!((u = c.sourceEvent) != null && u.internal) && (e.isZoomingOrPanning = !1, a && Kb(t, e.mouseButton ?? 0) && !e.usedRightMouseButton && c.sourceEvent && a(c.sourceEvent), e.usedRightMouseButton = !1, i(!1), s)) {
      const f = Cu(c.transform);
      e.prevViewport = f, clearTimeout(e.timerId), e.timerId = setTimeout(
        () => {
          s == null || s(c.sourceEvent, f);
        },
        // we need a setTimeout for panOnScroll to suppress multiple end events fired during scroll
        r ? 150 : 0
      );
    }
  };
}
function P5({ panActivationKeyPressed: e, zoomActivationKeyPressed: t, zoomOnScroll: r, zoomOnPinch: i, panOnDrag: s, panOnScroll: a, zoomOnDoubleClick: c, userSelectionActive: u, noWheelClassName: f, noPanClassName: p, lib: m, connectionInProgress: h }) {
  return (g) => {
    var C;
    const x = t || r, b = i && g.ctrlKey, _ = g.type === "wheel";
    if (g.button === 1 && g.type === "mousedown" && (lo(g, `${m}-flow__node`) || lo(g, `${m}-flow__edge`) || lo(g, `${m}-flow__selection`) || lo(g, `${m}-flow__nodesselection`)))
      return !0;
    if (!s && !x && !a && !c && !i || u || h && !_ || lo(g, f) && _ || lo(g, p) && (!_ || a && _ && !t) || !i && g.ctrlKey && _)
      return !1;
    if (!i && g.type === "touchstart" && ((C = g.touches) == null ? void 0 : C.length) > 1)
      return g.preventDefault(), !1;
    if (!x && !a && !b && _ || !s && (g.type === "mousedown" || g.type === "touchstart") || Array.isArray(s) && !s.includes(g.button) && g.type === "mousedown")
      return !1;
    const S = Array.isArray(s) && s.includes(g.button) || !g.button || g.button <= 1;
    return (!g.ctrlKey || _ || e) && S;
  };
}
function R5({ domNode: e, minZoom: t, maxZoom: r, translateExtent: i, viewport: s, onPanZoom: a, onPanZoomStart: c, onPanZoomEnd: u, onDraggingChange: f }) {
  const p = {
    isZoomingOrPanning: !1,
    usedRightMouseButton: !1,
    prevViewport: {},
    mouseButton: 0,
    timerId: void 0,
    panScrollTimeout: void 0,
    isPanScrolling: !1
  }, m = e.getBoundingClientRect();
  let h = [
    [0, 0],
    [m.width, m.height]
  ];
  const g = typeof ResizeObserver < "u" ? new ResizeObserver((K) => {
    const I = K[0];
    I != null && I.contentRect && (h = [
      [0, 0],
      [I.contentRect.width, I.contentRect.height]
    ]);
  }) : null;
  g == null || g.observe(e);
  const x = kb().extent(() => h).scaleExtent([t, r]).translateExtent(i), b = dn(e).call(x);
  M({
    x: s.x,
    y: s.y,
    zoom: gs(s.zoom, t, r)
  }, [
    [0, 0],
    [m.width, m.height]
  ], i);
  const _ = b.on("wheel.zoom"), S = b.on("dblclick.zoom");
  x.wheelDelta(qb);
  async function C(K, I) {
    return b ? new Promise((H) => {
      x == null || x.interpolate((I == null ? void 0 : I.interpolate) === "linear" ? wa : Lc).transform(lp(b, I == null ? void 0 : I.duration, I == null ? void 0 : I.ease, () => H(!0)), K);
    }) : !1;
  }
  function N({ noWheelClassName: K, noPanClassName: I, onPaneContextMenu: H, userSelectionActive: F, panOnScroll: B, panOnDrag: D, panOnScrollMode: $, panOnScrollSpeed: z, preventScrolling: T, zoomOnPinch: R, zoomOnScroll: X, zoomOnDoubleClick: te, panActivationKeyPressed: J = !1, zoomActivationKeyPressed: G, lib: ie, onTransformChange: Q, connectionInProgress: re, paneClickDistance: ae, selectionOnDrag: pe }) {
    F && !p.isZoomingOrPanning && x.on("zoom", null);
    const ge = B && !G && !F;
    x.clickDistance(pe ? 1 / 0 : !Fn(ae) || ae < 0 ? 0 : ae);
    const ce = ge ? S5({
      zoomPanValues: p,
      noWheelClassName: K,
      d3Selection: b,
      d3Zoom: x,
      panOnScrollMode: $,
      panOnScrollSpeed: z,
      zoomOnPinch: R,
      onPanZoomStart: c,
      onPanZoom: a,
      onPanZoomEnd: u
    }) : C5({
      noWheelClassName: K,
      preventScrolling: T,
      d3ZoomHandler: _
    });
    b.on("wheel.zoom", ce, { passive: !1 });
    const he = E5({
      zoomPanValues: p,
      onDraggingChange: f,
      onPanZoomStart: c
    });
    x.on("start", he);
    const xe = M5({
      zoomPanValues: p,
      panOnDrag: D,
      onPaneContextMenu: !!H,
      onPanZoom: a,
      onTransformChange: Q
    });
    x.on("zoom", xe);
    const De = N5({
      zoomPanValues: p,
      panOnDrag: D,
      panOnScroll: B,
      onPaneContextMenu: H,
      onPanZoomEnd: u,
      onDraggingChange: f
    });
    x.on("end", De);
    const je = P5({
      panActivationKeyPressed: J,
      zoomActivationKeyPressed: G,
      panOnDrag: D,
      zoomOnScroll: X,
      panOnScroll: B,
      zoomOnDoubleClick: te,
      zoomOnPinch: R,
      userSelectionActive: F,
      noPanClassName: I,
      noWheelClassName: K,
      lib: ie,
      connectionInProgress: re
    });
    x.filter(je), te ? b.on("dblclick.zoom", S) : b.on("dblclick.zoom", null);
  }
  function E() {
    x.on("zoom", null), g == null || g.disconnect();
  }
  async function M(K, I, H) {
    const F = ap(K), B = x == null ? void 0 : x.constrain()(F, I, H);
    return B && await C(B), B;
  }
  async function A(K, I) {
    const H = ap(K);
    return await C(H, I), H;
  }
  function j(K) {
    if (b) {
      const I = ap(K), H = b.property("__zoom");
      (H.k !== K.zoom || H.x !== K.x || H.y !== K.y) && (x == null || x.transform(b, I, null, { sync: !0 }));
    }
  }
  function O() {
    const K = b ? bb(b.node()) : { x: 0, y: 0, k: 1 };
    return { x: K.x, y: K.y, zoom: K.k };
  }
  async function L(K, I) {
    return b ? new Promise((H) => {
      x == null || x.interpolate((I == null ? void 0 : I.interpolate) === "linear" ? wa : Lc).scaleTo(lp(b, I == null ? void 0 : I.duration, I == null ? void 0 : I.ease, () => H(!0)), K);
    }) : !1;
  }
  async function V(K, I) {
    return b ? new Promise((H) => {
      x == null || x.interpolate((I == null ? void 0 : I.interpolate) === "linear" ? wa : Lc).scaleBy(lp(b, I == null ? void 0 : I.duration, I == null ? void 0 : I.ease, () => H(!0)), K);
    }) : !1;
  }
  function q(K) {
    x == null || x.scaleExtent(K);
  }
  function U(K) {
    x == null || x.translateExtent(K);
  }
  function ee(K) {
    const I = !Fn(K) || K < 0 ? 0 : K;
    x == null || x.clickDistance(I);
  }
  return {
    update: N,
    destroy: E,
    setViewport: A,
    setViewportConstrained: M,
    getViewport: O,
    scaleTo: L,
    scaleBy: V,
    setScaleExtent: q,
    setTranslateExtent: U,
    syncViewport: j,
    setClickDistance: ee
  };
}
var ii;
(function(e) {
  e.Line = "line", e.Handle = "handle";
})(ii || (ii = {}));
const j5 = ["top-left", "top-right", "bottom-left", "bottom-right"], I5 = ["top", "right", "bottom", "left"];
function T5({ width: e, prevWidth: t, height: r, prevHeight: i, affectsX: s, affectsY: a }) {
  const c = e - t, u = r - i, f = [c > 0 ? 1 : c < 0 ? -1 : 0, u > 0 ? 1 : u < 0 ? -1 : 0];
  return c && s && (f[0] = f[0] * -1), u && a && (f[1] = f[1] * -1), f;
}
function av(e) {
  const t = e.includes("right") || e.includes("left"), r = e.includes("bottom") || e.includes("top"), i = e.includes("left"), s = e.includes("top");
  return {
    isHorizontal: t,
    isVertical: r,
    affectsX: i,
    affectsY: s
  };
}
function io(e, t) {
  return Math.max(0, t - e);
}
function so(e, t) {
  return Math.max(0, e - t);
}
function wc(e, t, r) {
  return Math.max(0, t - e, e - r);
}
function lv(e, t) {
  return e ? !t : t;
}
function D5(e, t, r, i, s, a, c, u) {
  let { affectsX: f, affectsY: p } = t;
  const { isHorizontal: m, isVertical: h } = t, g = m && h, { xSnapped: x, ySnapped: b } = r, { minWidth: _, maxWidth: S, minHeight: C, maxHeight: N } = i, { x: E, y: M, width: A, height: j, aspectRatio: O } = e;
  let L = Math.floor(m ? x - e.pointerX : 0), V = Math.floor(h ? b - e.pointerY : 0);
  const q = A + (f ? -L : L), U = j + (p ? -V : V), ee = -a[0] * A, K = -a[1] * j;
  let I = wc(q, _, S), H = wc(U, C, N);
  if (c) {
    let D = 0, $ = 0;
    f && L < 0 ? D = io(E + L + ee, c[0][0]) : !f && L > 0 && (D = so(E + q + ee, c[1][0])), p && V < 0 ? $ = io(M + V + K, c[0][1]) : !p && V > 0 && ($ = so(M + U + K, c[1][1])), I = Math.max(I, D), H = Math.max(H, $);
  }
  if (u) {
    let D = 0, $ = 0;
    f && L > 0 ? D = so(E + L, u[0][0]) : !f && L < 0 && (D = io(E + q, u[1][0])), p && V > 0 ? $ = so(M + V, u[0][1]) : !p && V < 0 && ($ = io(M + U, u[1][1])), I = Math.max(I, D), H = Math.max(H, $);
  }
  if (s) {
    if (m) {
      const D = wc(q / O, C, N) * O;
      if (I = Math.max(I, D), c) {
        let $ = 0;
        !f && !p || f && !p && g ? $ = so(M + K + q / O, c[1][1]) * O : $ = io(M + K + (f ? L : -L) / O, c[0][1]) * O, I = Math.max(I, $);
      }
      if (u) {
        let $ = 0;
        !f && !p || f && !p && g ? $ = io(M + q / O, u[1][1]) * O : $ = so(M + (f ? L : -L) / O, u[0][1]) * O, I = Math.max(I, $);
      }
    }
    if (h) {
      const D = wc(U * O, _, S) / O;
      if (H = Math.max(H, D), c) {
        let $ = 0;
        !f && !p || p && !f && g ? $ = so(E + U * O + ee, c[1][0]) / O : $ = io(E + (p ? V : -V) * O + ee, c[0][0]) / O, H = Math.max(H, $);
      }
      if (u) {
        let $ = 0;
        !f && !p || p && !f && g ? $ = io(E + U * O, u[1][0]) / O : $ = so(E + (p ? V : -V) * O, u[0][0]) / O, H = Math.max(H, $);
      }
    }
  }
  V = V + (V < 0 ? H : -H), L = L + (L < 0 ? I : -I), s && (g ? q > U * O ? V = (lv(f, p) ? -L : L) / O : L = (lv(f, p) ? -V : V) * O : m ? (V = L / O, p = f) : (L = V * O, f = p));
  const F = f ? E + L : E, B = p ? M + V : M;
  return {
    width: A + (f ? -L : L),
    height: j + (p ? -V : V),
    x: a[0] * L * (f ? -1 : 1) + F,
    y: a[1] * V * (p ? -1 : 1) + B
  };
}
const Qb = { width: 0, height: 0, x: 0, y: 0 }, A5 = {
  ...Qb,
  pointerX: 0,
  pointerY: 0,
  aspectRatio: 1
};
function z5(e, t, r) {
  const i = t.position.x + e.position.x, s = t.position.y + e.position.y, a = e.measured.width ?? 0, c = e.measured.height ?? 0, u = r[0] * a, f = r[1] * c;
  return [
    [i - u, s - f],
    [i + a - u, s + c - f]
  ];
}
function O5({ domNode: e, nodeId: t, getStoreItems: r, onChange: i, onEnd: s }) {
  const a = dn(e);
  let c = {
    controlDirection: av("bottom-right"),
    boundaries: {
      minWidth: 0,
      minHeight: 0,
      maxWidth: Number.MAX_VALUE,
      maxHeight: Number.MAX_VALUE
    },
    resizeDirection: void 0,
    keepAspectRatio: !1
  };
  function u({ controlPosition: p, boundaries: m, keepAspectRatio: h, resizeDirection: g, onResizeStart: x, onResize: b, onResizeEnd: _, shouldResize: S }) {
    let C = { ...Qb }, N = { ...A5 };
    c = {
      boundaries: m,
      resizeDirection: g,
      keepAspectRatio: h,
      controlDirection: av(p)
    };
    let E, M = null, A = [], j, O, L;
    const V = Q1().on("start", (q) => {
      const { nodeLookup: U, transform: ee, snapGrid: K, snapToGrid: I, nodeOrigin: H, paneDomNode: F } = r();
      if (E = U.get(t), !E)
        return;
      M = (F == null ? void 0 : F.getBoundingClientRect()) ?? null;
      const { xSnapped: B, ySnapped: D } = ba(q.sourceEvent, {
        transform: ee,
        snapGrid: K,
        snapToGrid: I,
        containerBounds: M
      });
      C = {
        width: E.measured.width ?? 0,
        height: E.measured.height ?? 0,
        x: E.position.x ?? 0,
        y: E.position.y ?? 0
      }, N = {
        ...C,
        pointerX: B,
        pointerY: D,
        aspectRatio: C.width / C.height
      }, j = void 0, O = ri(E.extent) ? E.extent : void 0, E.parentId && (E.extent === "parent" || E.expandParent) && (j = U.get(E.parentId)), j && E.extent === "parent" && (O = [
        [0, 0],
        [j.measured.width, j.measured.height]
      ]), A = [], L = void 0;
      for (const [$, z] of U)
        if (z.parentId === t && (A.push({
          id: $,
          position: { ...z.position },
          extent: z.extent
        }), z.extent === "parent" || z.expandParent)) {
          const T = z5(z, E, z.origin ?? H);
          L ? L = [
            [Math.min(T[0][0], L[0][0]), Math.min(T[0][1], L[0][1])],
            [Math.max(T[1][0], L[1][0]), Math.max(T[1][1], L[1][1])]
          ] : L = T;
        }
      x == null || x(q, { ...C });
    }).on("drag", (q) => {
      const { transform: U, snapGrid: ee, snapToGrid: K, nodeOrigin: I } = r(), H = ba(q.sourceEvent, {
        transform: U,
        snapGrid: ee,
        snapToGrid: K,
        containerBounds: M
      }), F = [];
      if (!E)
        return;
      const { x: B, y: D, width: $, height: z } = C, T = {}, R = E.origin ?? I, { width: X, height: te, x: J, y: G } = D5(N, c.controlDirection, H, c.boundaries, c.keepAspectRatio, R, O, L), ie = X !== $, Q = te !== z, re = J !== B && ie, ae = G !== D && Q;
      if (!re && !ae && !ie && !Q)
        return;
      const pe = {
        prevValues: { ...C },
        startX: N.x,
        startY: N.y,
        childNodes: A.map((xe) => ({
          ...xe,
          position: { ...xe.position }
        }))
      };
      if ((re || ae || R[0] === 1 || R[1] === 1) && (T.x = re ? J : C.x, T.y = ae ? G : C.y, C.x = T.x, C.y = T.y, A.length > 0)) {
        const xe = J - B, De = G - D;
        for (const je of A)
          je.position = {
            x: je.position.x - xe + R[0] * (X - $),
            y: je.position.y - De + R[1] * (te - z)
          }, F.push(je);
      }
      if ((ie || Q) && (T.width = ie && (!c.resizeDirection || c.resizeDirection === "horizontal") ? X : C.width, T.height = Q && (!c.resizeDirection || c.resizeDirection === "vertical") ? te : C.height, C.width = T.width, C.height = T.height), j && E.expandParent) {
        const xe = R[0] * (T.width ?? 0);
        T.x && T.x < xe && (C.x = xe, N.x = N.x - (T.x - xe));
        const De = R[1] * (T.height ?? 0);
        T.y && T.y < De && (C.y = De, N.y = N.y - (T.y - De));
      }
      const ge = T5({
        width: C.width,
        prevWidth: $,
        height: C.height,
        prevHeight: z,
        affectsX: c.controlDirection.affectsX,
        affectsY: c.controlDirection.affectsY
      }), ce = { ...C, direction: ge };
      if ((S == null ? void 0 : S(q, ce)) === !1) {
        C = pe.prevValues, N.x = pe.startX, N.y = pe.startY, A.forEach((xe, De) => {
          xe.position = pe.childNodes[De].position;
        });
        return;
      }
      b == null || b(q, ce), i(T, F);
    }).on("end", (q) => {
      _ == null || _(q, { ...C }), s == null || s({ ...C });
    });
    a.call(V);
  }
  function f() {
    a.on(".drag", null);
  }
  return {
    update: u,
    destroy: f
  };
}
var cp = { exports: {} }, up = {}, dp = { exports: {} }, fp = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var cv;
function L5() {
  if (cv) return fp;
  cv = 1;
  var e = La();
  function t(h, g) {
    return h === g && (h !== 0 || 1 / h === 1 / g) || h !== h && g !== g;
  }
  var r = typeof Object.is == "function" ? Object.is : t, i = e.useState, s = e.useEffect, a = e.useLayoutEffect, c = e.useDebugValue;
  function u(h, g) {
    var x = g(), b = i({ inst: { value: x, getSnapshot: g } }), _ = b[0].inst, S = b[1];
    return a(
      function() {
        _.value = x, _.getSnapshot = g, f(_) && S({ inst: _ });
      },
      [h, x, g]
    ), s(
      function() {
        return f(_) && S({ inst: _ }), h(function() {
          f(_) && S({ inst: _ });
        });
      },
      [h]
    ), c(x), x;
  }
  function f(h) {
    var g = h.getSnapshot;
    h = h.value;
    try {
      var x = g();
      return !r(h, x);
    } catch {
      return !0;
    }
  }
  function p(h, g) {
    return g();
  }
  var m = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? p : u;
  return fp.useSyncExternalStore = e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : m, fp;
}
var uv;
function $5() {
  return uv || (uv = 1, dp.exports = L5()), dp.exports;
}
/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var dv;
function F5() {
  if (dv) return up;
  dv = 1;
  var e = La(), t = $5();
  function r(p, m) {
    return p === m && (p !== 0 || 1 / p === 1 / m) || p !== p && m !== m;
  }
  var i = typeof Object.is == "function" ? Object.is : r, s = t.useSyncExternalStore, a = e.useRef, c = e.useEffect, u = e.useMemo, f = e.useDebugValue;
  return up.useSyncExternalStoreWithSelector = function(p, m, h, g, x) {
    var b = a(null);
    if (b.current === null) {
      var _ = { hasValue: !1, value: null };
      b.current = _;
    } else _ = b.current;
    b = u(
      function() {
        function C(j) {
          if (!N) {
            if (N = !0, E = j, j = g(j), x !== void 0 && _.hasValue) {
              var O = _.value;
              if (x(O, j))
                return M = O;
            }
            return M = j;
          }
          if (O = M, i(E, j)) return O;
          var L = g(j);
          return x !== void 0 && x(O, L) ? (E = j, O) : (E = j, M = L);
        }
        var N = !1, E, M, A = h === void 0 ? null : h;
        return [
          function() {
            return C(m());
          },
          A === null ? void 0 : function() {
            return C(A());
          }
        ];
      },
      [m, h, g, x]
    );
    var S = s(p, b[0], b[1]);
    return c(
      function() {
        _.hasValue = !0, _.value = S;
      },
      [S]
    ), f(S), S;
  }, up;
}
var fv;
function H5() {
  return fv || (fv = 1, cp.exports = F5()), cp.exports;
}
var V5 = H5();
const B5 = /* @__PURE__ */ Ix(V5), W5 = {}, pv = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), i = (m, h) => {
    const g = typeof m == "function" ? m(t) : m;
    if (!Object.is(g, t)) {
      const x = t;
      t = h ?? (typeof g != "object" || g === null) ? g : Object.assign({}, t, g), r.forEach((b) => b(t, x));
    }
  }, s = () => t, f = { setState: i, getState: s, getInitialState: () => p, subscribe: (m) => (r.add(m), () => r.delete(m)), destroy: () => {
    (W5 ? "production" : void 0) !== "production" && console.warn(
      "[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."
    ), r.clear();
  } }, p = t = e(i, s, f);
  return f;
}, U5 = (e) => e ? pv(e) : pv, { useDebugValue: Y5 } = Dx, { useSyncExternalStoreWithSelector: G5 } = B5, X5 = (e) => e;
function Zb(e, t = X5, r) {
  const i = G5(
    e.subscribe,
    e.getState,
    e.getServerState || e.getInitialState,
    t,
    r
  );
  return Y5(i), i;
}
const hv = (e, t) => {
  const r = U5(e), i = (s, a = t) => Zb(r, s, a);
  return Object.assign(i, r), i;
}, K5 = (e, t) => e ? hv(e, t) : hv;
function it(e, t) {
  if (Object.is(e, t))
    return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  if (e instanceof Map && t instanceof Map) {
    if (e.size !== t.size) return !1;
    for (const [i, s] of e)
      if (!Object.is(s, t.get(i)))
        return !1;
    return !0;
  }
  if (e instanceof Set && t instanceof Set) {
    if (e.size !== t.size) return !1;
    for (const i of e)
      if (!t.has(i))
        return !1;
    return !0;
  }
  const r = Object.keys(e);
  if (r.length !== Object.keys(t).length)
    return !1;
  for (const i of r)
    if (!Object.prototype.hasOwnProperty.call(t, i) || !Object.is(e[i], t[i]))
      return !1;
  return !0;
}
var bs = Tx();
const Eu = w.createContext(null), q5 = Eu.Provider, Jb = Vn.error001("react");
function Ve(e, t) {
  const r = w.useContext(Eu);
  if (r === null)
    throw new Error(Jb);
  return Zb(r, e, t);
}
function qe() {
  const e = w.useContext(Eu);
  if (e === null)
    throw new Error(Jb);
  return w.useMemo(() => ({
    getState: e.getState,
    setState: e.setState,
    subscribe: e.subscribe
  }), [e]);
}
const mv = { display: "none" }, Q5 = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  border: 0,
  padding: 0,
  overflow: "hidden",
  clip: "rect(0px, 0px, 0px, 0px)",
  clipPath: "inset(100%)"
}, e2 = "react-flow__node-desc", t2 = "react-flow__edge-desc", Z5 = "react-flow__aria-live", J5 = (e) => e.ariaLiveMessage, ej = (e) => e.ariaLabelConfig;
function tj({ rfId: e }) {
  const t = Ve(J5);
  return y.jsx("div", { id: `${Z5}-${e}`, "aria-live": "assertive", "aria-atomic": "true", style: Q5, children: t });
}
function nj({ rfId: e, disableKeyboardA11y: t }) {
  const r = Ve(ej);
  return y.jsxs(y.Fragment, { children: [y.jsx("div", { id: `${e2}-${e}`, style: mv, children: t ? r["node.a11yDescription.default"] : r["node.a11yDescription.keyboardDisabled"] }), y.jsx("div", { id: `${t2}-${e}`, style: mv, children: r["edge.a11yDescription.default"] }), !t && y.jsx(tj, { rfId: e })] });
}
const Mu = w.forwardRef(({ position: e = "top-left", children: t, className: r, style: i, ...s }, a) => {
  const c = `${e}`.split("-");
  return y.jsx("div", { className: ht(["react-flow__panel", r, ...c]), style: i, ref: a, ...s, children: t });
});
Mu.displayName = "Panel";
const gv = "https://reactflow.dev?utm_source=attribution";
function rj({ proOptions: e, position: t = "bottom-right" }) {
  return w.useEffect(() => {
  }, []), e != null && e.hideAttribution ? null : y.jsx(Mu, { position: t, className: "react-flow__attribution", "data-message": `Please only hide this attribution when you are subscribed to React Flow Pro: ${gv}`, children: y.jsx("a", { href: gv, target: "_blank", rel: "noopener noreferrer", "aria-label": "React Flow attribution", children: "React Flow" }) });
}
const oj = (e) => {
  const t = [], r = [];
  for (const [, i] of e.nodeLookup)
    i.selected && t.push(i.internals.userNode);
  for (const [, i] of e.edgeLookup)
    i.selected && r.push(i);
  return { selectedNodes: t, selectedEdges: r };
}, bc = (e) => e.id;
function ij(e, t) {
  return it(e.selectedNodes.map(bc), t.selectedNodes.map(bc)) && it(e.selectedEdges.map(bc), t.selectedEdges.map(bc));
}
function sj({ onSelectionChange: e }) {
  const t = qe(), { selectedNodes: r, selectedEdges: i } = Ve(oj, ij);
  return w.useEffect(() => {
    const s = { nodes: r, edges: i };
    e == null || e(s), t.getState().onSelectionChangeHandlers.forEach((a) => a(s));
  }, [r, i, e]), null;
}
const aj = (e) => !!e.onSelectionChangeHandlers;
function lj({ onSelectionChange: e }) {
  const t = Ve(aj);
  return e || t ? y.jsx(sj, { onSelectionChange: e }) : null;
}
const n2 = [0, 0], cj = { x: 0, y: 0, zoom: 1 }, uj = [
  "nodes",
  "edges",
  "defaultNodes",
  "defaultEdges",
  "onConnect",
  "onConnectStart",
  "onConnectEnd",
  "onClickConnectStart",
  "onClickConnectEnd",
  "nodesDraggable",
  "autoPanOnNodeFocus",
  "nodesConnectable",
  "nodesFocusable",
  "edgesFocusable",
  "edgesReconnectable",
  "elevateNodesOnSelect",
  "elevateEdgesOnSelect",
  "minZoom",
  "maxZoom",
  "nodeExtent",
  "onNodesChange",
  "onEdgesChange",
  "elementsSelectable",
  "connectionMode",
  "snapGrid",
  "snapToGrid",
  "translateExtent",
  "connectOnClick",
  "defaultEdgeOptions",
  "fitView",
  "fitViewOptions",
  "onNodesDelete",
  "onEdgesDelete",
  "onDelete",
  "onNodeDrag",
  "onNodeDragStart",
  "onNodeDragStop",
  "onSelectionDrag",
  "onSelectionDragStart",
  "onSelectionDragStop",
  "onMoveStart",
  "onMove",
  "onMoveEnd",
  "noPanClassName",
  "nodeOrigin",
  "autoPanOnConnect",
  "autoPanOnNodeDrag",
  "onError",
  "connectionRadius",
  "isValidConnection",
  "selectNodesOnDrag",
  "nodeDragThreshold",
  "connectionDragThreshold",
  "onBeforeDelete",
  "debug",
  "autoPanSpeed",
  "ariaLabelConfig",
  "zIndexMode"
], yv = [...uj, "rfId"], dj = (e) => ({
  setNodes: e.setNodes,
  setEdges: e.setEdges,
  setMinZoom: e.setMinZoom,
  setMaxZoom: e.setMaxZoom,
  setTranslateExtent: e.setTranslateExtent,
  setNodeExtent: e.setNodeExtent,
  reset: e.reset,
  setDefaultNodesAndEdges: e.setDefaultNodesAndEdges
}), vv = {
  /*
   * these are values that are also passed directly to other components
   * than the StoreUpdater. We can reduce the number of setStore calls
   * by setting the same values here as prev fields.
   */
  translateExtent: Ma,
  nodeOrigin: n2,
  minZoom: 0.5,
  maxZoom: 2,
  elementsSelectable: !0,
  noPanClassName: "nopan",
  rfId: "1"
};
function fj(e) {
  const { setNodes: t, setEdges: r, setMinZoom: i, setMaxZoom: s, setTranslateExtent: a, setNodeExtent: c, reset: u, setDefaultNodesAndEdges: f } = Ve(dj, it), p = qe();
  w.useEffect(() => (f(e.defaultNodes, e.defaultEdges), () => {
    m.current = vv, u();
  }), []);
  const m = w.useRef(vv);
  return w.useEffect(
    () => {
      for (const h of yv) {
        const g = e[h], x = m.current[h];
        g !== x && (typeof e[h] > "u" || (h === "nodes" ? t(g) : h === "edges" ? r(g) : h === "minZoom" ? i(g) : h === "maxZoom" ? s(g) : h === "translateExtent" ? a(g) : h === "nodeExtent" ? c(g) : h === "ariaLabelConfig" ? p.setState({ ariaLabelConfig: GR(g) }) : h === "fitView" ? p.setState({ fitViewQueued: g }) : h === "fitViewOptions" ? p.setState({ fitViewOptions: g }) : p.setState({ [h]: g })));
      }
      m.current = e;
    },
    // Only re-run the effect if one of the fields we track changes
    yv.map((h) => e[h])
  ), null;
}
function xv() {
  return typeof window > "u" || !window.matchMedia ? null : window.matchMedia("(prefers-color-scheme: dark)");
}
function pj(e) {
  var i;
  const [t, r] = w.useState(e === "system" ? null : e);
  return w.useEffect(() => {
    if (e !== "system") {
      r(e);
      return;
    }
    const s = xv(), a = () => r(s != null && s.matches ? "dark" : "light");
    return a(), s == null || s.addEventListener("change", a), () => {
      s == null || s.removeEventListener("change", a);
    };
  }, [e]), t !== null ? t : (i = xv()) != null && i.matches ? "dark" : "light";
}
const wv = typeof document < "u" ? document : null;
function ja(e = null, t = { target: wv, actInsideInputWithModifier: !0 }) {
  const [r, i] = w.useState(!1), s = w.useRef(!1), a = w.useRef(/* @__PURE__ */ new Set([])), [c, u] = w.useMemo(() => {
    if (e !== null) {
      const p = (Array.isArray(e) ? e : [e]).filter((h) => typeof h == "string").map((h) => h.replace(/\+/g, `
`).replace(`

`, `
+`).split(`
`)), m = p.reduce((h, g) => h.concat(...g), []);
      return [p, m];
    }
    return [[], []];
  }, [e]);
  return w.useEffect(() => {
    const f = (t == null ? void 0 : t.target) ?? wv, p = (t == null ? void 0 : t.actInsideInputWithModifier) ?? !0;
    if (e !== null) {
      const m = (x) => {
        var S, C;
        if (s.current = x.ctrlKey || x.metaKey || x.shiftKey || x.altKey, (!s.current || s.current && !p) && zb(x))
          return !1;
        const _ = kv(x.code, u);
        if (a.current.add(x[_]), bv(c, a.current, !1)) {
          const N = ((C = (S = x.composedPath) == null ? void 0 : S.call(x)) == null ? void 0 : C[0]) || x.target, E = (N == null ? void 0 : N.nodeName) === "BUTTON" || (N == null ? void 0 : N.nodeName) === "A";
          t.preventDefault !== !1 && (s.current || !E) && x.preventDefault(), i(!0);
        }
      }, h = (x) => {
        const b = kv(x.code, u);
        bv(c, a.current, !0) ? (i(!1), a.current.clear()) : a.current.delete(x[b]), x.key === "Meta" && a.current.clear(), s.current = !1;
      }, g = () => {
        a.current.clear(), i(!1);
      };
      return f == null || f.addEventListener("keydown", m), f == null || f.addEventListener("keyup", h), window.addEventListener("blur", g), window.addEventListener("contextmenu", g), () => {
        f == null || f.removeEventListener("keydown", m), f == null || f.removeEventListener("keyup", h), window.removeEventListener("blur", g), window.removeEventListener("contextmenu", g);
      };
    }
  }, [e, i]), r;
}
function bv(e, t, r) {
  return e.filter((i) => r || i.length === t.size).some((i) => i.every((s) => t.has(s)));
}
function kv(e, t) {
  return t.includes(e) ? "code" : "key";
}
const hj = () => {
  const e = qe();
  return w.useMemo(() => ({
    zoomIn: async (t) => {
      const { panZoom: r } = e.getState();
      return r ? r.scaleBy(1.2, t) : !1;
    },
    zoomOut: async (t) => {
      const { panZoom: r } = e.getState();
      return r ? r.scaleBy(1 / 1.2, t) : !1;
    },
    zoomTo: async (t, r) => {
      const { panZoom: i } = e.getState();
      return i ? i.scaleTo(t, r) : !1;
    },
    getZoom: () => e.getState().transform[2],
    setViewport: async (t, r) => {
      const { transform: [i, s, a], panZoom: c } = e.getState();
      return c ? (await c.setViewport({
        x: t.x ?? i,
        y: t.y ?? s,
        zoom: t.zoom ?? a
      }, r), !0) : !1;
    },
    getViewport: () => {
      const [t, r, i] = e.getState().transform;
      return { x: t, y: r, zoom: i };
    },
    setCenter: async (t, r, i) => e.getState().setCenter(t, r, i),
    fitBounds: async (t, r) => {
      const { width: i, height: s, minZoom: a, maxZoom: c, panZoom: u } = e.getState(), f = Uh(t, i, s, a, c, (r == null ? void 0 : r.padding) ?? 0.1);
      return u ? (await u.setViewport(f, {
        duration: r == null ? void 0 : r.duration,
        ease: r == null ? void 0 : r.ease,
        interpolate: r == null ? void 0 : r.interpolate
      }), !0) : !1;
    },
    screenToFlowPosition: (t, r = {}) => {
      const { transform: i, snapGrid: s, snapToGrid: a, domNode: c } = e.getState();
      if (!c)
        return t;
      const { x: u, y: f } = c.getBoundingClientRect(), p = {
        x: t.x - u,
        y: t.y - f
      }, m = r.snapGrid ?? s, h = r.snapToGrid ?? a;
      return Wa(p, i, h, m);
    },
    flowToScreenPosition: (t) => {
      const { transform: r, domNode: i } = e.getState();
      if (!i)
        return t;
      const { x: s, y: a } = i.getBoundingClientRect(), c = ys(t, r);
      return {
        x: c.x + s,
        y: c.y + a
      };
    }
  }), []);
};
function r2(e, t) {
  const r = [], i = /* @__PURE__ */ new Map(), s = [];
  for (const a of e)
    if (a.type === "add") {
      s.push(a);
      continue;
    } else if (a.type === "remove" || a.type === "replace")
      i.set(a.id, [a]);
    else {
      const c = i.get(a.id);
      c ? c.push(a) : i.set(a.id, [a]);
    }
  for (const a of t) {
    const c = i.get(a.id);
    if (!c) {
      r.push(a);
      continue;
    }
    if (c[0].type === "remove")
      continue;
    if (c[0].type === "replace") {
      r.push({ ...c[0].item });
      continue;
    }
    const u = { ...a };
    for (const f of c)
      mj(f, u);
    r.push(u);
  }
  return s.length && s.forEach((a) => {
    a.index !== void 0 ? r.splice(a.index, 0, { ...a.item }) : r.push({ ...a.item });
  }), r;
}
function mj(e, t) {
  switch (e.type) {
    case "select": {
      t.selected = e.selected;
      break;
    }
    case "position": {
      typeof e.position < "u" && (t.position = e.position), typeof e.dragging < "u" && (t.dragging = e.dragging);
      break;
    }
    case "dimensions": {
      typeof e.dimensions < "u" && (t.measured = {
        ...e.dimensions
      }, e.setAttributes && ((e.setAttributes === !0 || e.setAttributes === "width") && (t.width = e.dimensions.width), (e.setAttributes === !0 || e.setAttributes === "height") && (t.height = e.dimensions.height))), typeof e.resizing == "boolean" && (t.resizing = e.resizing);
      break;
    }
  }
}
function o2(e, t) {
  return r2(e, t);
}
function i2(e, t) {
  return r2(e, t);
}
function Xo(e, t) {
  return {
    id: e,
    type: "select",
    selected: t
  };
}
function ns(e, t = /* @__PURE__ */ new Set()) {
  const r = [];
  for (const [i, s] of e) {
    const a = t.has(i);
    !(s.selected === void 0 && !a) && s.selected !== a && r.push(Xo(s.id, a));
  }
  return r;
}
function _v({ items: e = [], lookup: t }) {
  var s;
  const r = [], i = new Map(e.map((a) => [a.id, a]));
  for (const [a, c] of e.entries()) {
    const u = t.get(c.id), f = ((s = u == null ? void 0 : u.internals) == null ? void 0 : s.userNode) ?? u;
    f !== void 0 && f !== c && r.push({ id: c.id, item: c, type: "replace" }), f === void 0 && r.push({ item: c, type: "add", index: a });
  }
  for (const [a] of t)
    i.get(a) === void 0 && r.push({ id: a, type: "remove" });
  return r;
}
function Sv(e) {
  return {
    id: e.id,
    type: "remove"
  };
}
const gj = jb();
function s2(e, t, r = {}) {
  return JR(e, t, {
    ...r,
    onError: r.onError ?? gj
  });
}
const Cv = (e) => LR(e), yj = (e) => Eb(e);
function a2(e) {
  return w.forwardRef(e);
}
const l2 = typeof window < "u" ? w.useLayoutEffect : w.useEffect;
function Ev(e) {
  const [t, r] = w.useState(BigInt(0)), [i] = w.useState(() => vj(() => r((s) => s + BigInt(1))));
  return l2(() => {
    const s = i.get();
    s.length && (e(s), i.reset());
  }, [t]), i;
}
function vj(e) {
  let t = [];
  return {
    get: () => t,
    reset: () => {
      t = [];
    },
    push: (r) => {
      t.push(r), e();
    }
  };
}
const c2 = w.createContext(null);
function xj({ children: e }) {
  const t = qe(), r = w.useCallback((u) => {
    const { nodes: f = [], setNodes: p, hasDefaultNodes: m, onNodesChange: h, nodeLookup: g, fitViewQueued: x, onNodesChangeMiddlewareMap: b } = t.getState();
    let _ = f;
    for (const C of u)
      _ = typeof C == "function" ? C(_) : C;
    let S = _v({
      items: _,
      lookup: g
    });
    for (const C of b.values())
      S = C(S);
    m && p(_), S.length > 0 ? h == null || h(S) : x && window.requestAnimationFrame(() => {
      const { fitViewQueued: C, nodes: N, setNodes: E } = t.getState();
      C && E(N);
    });
  }, []), i = Ev(r), s = w.useCallback((u) => {
    const { edges: f = [], setEdges: p, hasDefaultEdges: m, onEdgesChange: h, edgeLookup: g } = t.getState();
    let x = f;
    for (const b of u)
      x = typeof b == "function" ? b(x) : b;
    m ? p(x) : h && h(_v({
      items: x,
      lookup: g
    }));
  }, []), a = Ev(s), c = w.useMemo(() => ({ nodeQueue: i, edgeQueue: a }), []);
  return y.jsx(c2.Provider, { value: c, children: e });
}
function wj() {
  const e = w.useContext(c2);
  if (!e)
    throw new Error("useBatchContext must be used within a BatchProvider");
  return e;
}
const bj = (e) => !!e.panZoom;
function wo() {
  const e = hj(), t = qe(), r = wj(), i = Ve(bj), s = w.useMemo(() => {
    const a = (h) => t.getState().nodeLookup.get(h), c = (h) => {
      r.nodeQueue.push(h);
    }, u = (h) => {
      r.edgeQueue.push(h);
    }, f = (h) => {
      var C, N;
      const { nodeLookup: g, nodeOrigin: x } = t.getState(), b = Cv(h) ? h : g.get(h.id), _ = b.parentId ? Tb(b.position, b.measured, b.parentId, g, x) : b.position, S = {
        ...b,
        position: _,
        width: ((C = b.measured) == null ? void 0 : C.width) ?? b.width,
        height: ((N = b.measured) == null ? void 0 : N.height) ?? b.height
      };
      return Pa(S, b.parentId ? void 0 : x);
    }, p = (h, g, x = { replace: !1 }) => {
      c((b) => b.map((_) => {
        if (_.id === h) {
          const S = typeof g == "function" ? g(_) : g;
          return x.replace && Cv(S) ? S : { ..._, ...S };
        }
        return _;
      }));
    }, m = (h, g, x = { replace: !1 }) => {
      u((b) => b.map((_) => {
        if (_.id === h) {
          const S = typeof g == "function" ? g(_) : g;
          return x.replace && yj(S) ? S : { ..._, ...S };
        }
        return _;
      }));
    };
    return {
      getNodes: () => t.getState().nodes.map((h) => ({ ...h })),
      getNode: (h) => {
        var g;
        return (g = a(h)) == null ? void 0 : g.internals.userNode;
      },
      getInternalNode: a,
      getEdges: () => {
        const { edges: h = [] } = t.getState();
        return h.map((g) => ({ ...g }));
      },
      getEdge: (h) => t.getState().edgeLookup.get(h),
      setNodes: c,
      setEdges: u,
      addNodes: (h) => {
        const g = Array.isArray(h) ? h : [h];
        r.nodeQueue.push((x) => [...x, ...g]);
      },
      addEdges: (h) => {
        const g = Array.isArray(h) ? h : [h];
        r.edgeQueue.push((x) => [...x, ...g]);
      },
      toObject: () => {
        const { nodes: h = [], edges: g = [], transform: x } = t.getState(), [b, _, S] = x;
        return {
          nodes: h.map((C) => ({ ...C })),
          edges: g.map((C) => ({ ...C })),
          viewport: {
            x: b,
            y: _,
            zoom: S
          }
        };
      },
      deleteElements: async ({ nodes: h = [], edges: g = [] }) => {
        const { nodes: x, edges: b, onNodesDelete: _, onEdgesDelete: S, triggerNodeChanges: C, triggerEdgeChanges: N, onDelete: E, onBeforeDelete: M } = t.getState(), { nodes: A, edges: j } = await BR({
          nodesToRemove: h,
          edgesToRemove: g,
          nodes: x,
          edges: b,
          onBeforeDelete: M
        }), O = j.length > 0, L = A.length > 0;
        if (O) {
          const V = j.map(Sv);
          S == null || S(j), N(V);
        }
        if (L) {
          const V = A.map(Sv);
          _ == null || _(A), C(V);
        }
        return (L || O) && (E == null || E({ nodes: A, edges: j })), { deletedNodes: A, deletedEdges: j };
      },
      /**
       * Partial is defined as "the 2 nodes/areas are intersecting partially".
       * If a is contained in b or b is contained in a, they are both
       * considered fully intersecting.
       */
      getIntersectingNodes: (h, g = !0, x) => {
        const b = qy(h), _ = b ? h : f(h), S = x !== void 0;
        if (!_)
          return [];
        const { nodeOrigin: C } = t.getState();
        return (x || t.getState().nodes).filter((N) => {
          const E = t.getState().nodeLookup.get(N.id);
          if (E && !b && (N.id === h.id || !E.internals.positionAbsolute))
            return !1;
          const M = Pa(S ? N : E, C), A = iu(M, _);
          return g && A > 0 || A >= M.width * M.height || A >= _.width * _.height;
        });
      },
      isNodeIntersecting: (h, g, x = !0) => {
        const _ = qy(h) ? h : f(h);
        if (!_)
          return !1;
        const S = iu(_, g);
        return x && S > 0 || S >= g.width * g.height || S >= _.width * _.height;
      },
      updateNode: p,
      updateNodeData: (h, g, x = { replace: !1 }) => {
        p(h, (b) => {
          const _ = typeof g == "function" ? g(b) : g;
          return x.replace ? { ...b, data: _ } : { ...b, data: { ...b.data, ..._ } };
        }, x);
      },
      updateEdge: m,
      updateEdgeData: (h, g, x = { replace: !1 }) => {
        m(h, (b) => {
          const _ = typeof g == "function" ? g(b) : g;
          return x.replace ? { ...b, data: _ } : { ...b, data: { ...b.data, ..._ } };
        }, x);
      },
      getNodesBounds: (h) => {
        const { nodeLookup: g, nodeOrigin: x } = t.getState();
        return $R(h, { nodeLookup: g, nodeOrigin: x });
      },
      getHandleConnections: ({ type: h, id: g, nodeId: x }) => {
        var b;
        return Array.from(((b = t.getState().connectionLookup.get(`${x}-${h}${g ? `-${g}` : ""}`)) == null ? void 0 : b.values()) ?? []);
      },
      getNodeConnections: ({ type: h, handleId: g, nodeId: x }) => {
        var b;
        return Array.from(((b = t.getState().connectionLookup.get(`${x}${h ? g ? `-${h}-${g}` : `-${h}` : ""}`)) == null ? void 0 : b.values()) ?? []);
      },
      fitView: async (h) => {
        const g = t.getState().fitViewResolver ?? YR();
        return t.setState({ fitViewQueued: !0, fitViewOptions: h, fitViewResolver: g }), r.nodeQueue.push((x) => [...x]), g.promise;
      }
    };
  }, []);
  return w.useMemo(() => ({
    ...s,
    ...e,
    viewportInitialized: i
  }), [i]);
}
const Mv = (e) => e.selected, kj = typeof window < "u" ? window : void 0;
function _j({ deleteKeyCode: e, multiSelectionKeyCode: t }) {
  const r = qe(), { deleteElements: i } = wo(), s = ja(e, { actInsideInputWithModifier: !1 }), a = ja(t, { target: kj });
  w.useEffect(() => {
    if (s) {
      const { edges: c, nodes: u } = r.getState();
      i({ nodes: u.filter(Mv), edges: c.filter(Mv) }), r.setState({ nodesSelectionActive: !1 });
    }
  }, [s]), w.useEffect(() => {
    r.setState({ multiSelectionActive: a });
  }, [a]);
}
function Sj(e) {
  const t = qe();
  w.useEffect(() => {
    const r = () => {
      var s, a, c, u;
      if (!e.current || !(((a = (s = e.current).checkVisibility) == null ? void 0 : a.call(s)) ?? !0))
        return !1;
      const i = Yh(e.current);
      (i.height === 0 || i.width === 0) && ((u = (c = t.getState()).onError) == null || u.call(c, "004", Vn.error004())), t.setState({ width: i.width || 500, height: i.height || 500 });
    };
    if (e.current) {
      r(), window.addEventListener("resize", r);
      const i = new ResizeObserver(() => r());
      return i.observe(e.current), () => {
        window.removeEventListener("resize", r), i.disconnect();
      };
    }
  }, []);
}
const Nu = {
  position: "absolute",
  width: "100%",
  height: "100%",
  top: 0,
  left: 0
}, Cj = (e) => ({
  userSelectionActive: e.userSelectionActive,
  lib: e.lib,
  connectionInProgress: e.connection.inProgress
});
function Ej({ onPaneContextMenu: e, zoomOnScroll: t = !0, zoomOnPinch: r = !0, panOnScroll: i = !1, panActivationKeyPressed: s, panOnScrollSpeed: a = 0.5, panOnScrollMode: c = Zo.Free, zoomOnDoubleClick: u = !0, panOnDrag: f = !0, defaultViewport: p, translateExtent: m, minZoom: h, maxZoom: g, zoomActivationKeyCode: x, preventScrolling: b = !0, children: _, noWheelClassName: S, noPanClassName: C, onViewportChange: N, isControlledViewport: E, paneClickDistance: M, selectionOnDrag: A }) {
  const j = qe(), O = w.useRef(null), { userSelectionActive: L, lib: V, connectionInProgress: q } = Ve(Cj, it), U = ja(x), ee = w.useRef();
  Sj(O);
  const K = w.useCallback((I) => {
    N == null || N({ x: I[0], y: I[1], zoom: I[2] }), E || j.setState({ transform: I });
  }, [N, E]);
  return w.useEffect(() => {
    if (O.current) {
      ee.current = R5({
        domNode: O.current,
        minZoom: h,
        maxZoom: g,
        translateExtent: m,
        viewport: p,
        onDraggingChange: (B) => j.setState((D) => D.paneDragging === B ? D : { paneDragging: B }),
        onPanZoomStart: (B, D) => {
          const { onViewportChangeStart: $, onMoveStart: z } = j.getState();
          z == null || z(B, D), $ == null || $(D);
        },
        onPanZoom: (B, D) => {
          const { onViewportChange: $, onMove: z } = j.getState();
          z == null || z(B, D), $ == null || $(D);
        },
        onPanZoomEnd: (B, D) => {
          const { onViewportChangeEnd: $, onMoveEnd: z } = j.getState();
          z == null || z(B, D), $ == null || $(D);
        }
      });
      const { x: I, y: H, zoom: F } = ee.current.getViewport();
      return j.setState({
        panZoom: ee.current,
        transform: [I, H, F],
        domNode: O.current.closest(".react-flow")
      }), () => {
        var B;
        (B = ee.current) == null || B.destroy();
      };
    }
  }, []), w.useEffect(() => {
    var I;
    (I = ee.current) == null || I.update({
      onPaneContextMenu: e,
      zoomOnScroll: t,
      zoomOnPinch: r,
      panOnScroll: i,
      panActivationKeyPressed: s,
      panOnScrollSpeed: a,
      panOnScrollMode: c,
      zoomOnDoubleClick: u,
      panOnDrag: f,
      zoomActivationKeyPressed: U,
      preventScrolling: b,
      noPanClassName: C,
      userSelectionActive: L,
      noWheelClassName: S,
      lib: V,
      onTransformChange: K,
      connectionInProgress: q,
      selectionOnDrag: A,
      paneClickDistance: M
    });
  }, [
    e,
    t,
    r,
    i,
    s,
    a,
    c,
    u,
    f,
    U,
    b,
    C,
    L,
    S,
    V,
    K,
    q,
    A,
    M
  ]), y.jsx("div", { className: "react-flow__renderer", ref: O, style: Nu, children: _ });
}
const Mj = (e) => ({
  userSelectionActive: e.userSelectionActive,
  userSelectionRect: e.userSelectionRect
});
function Nj() {
  const { userSelectionActive: e, userSelectionRect: t } = Ve(Mj, it);
  return e && t ? y.jsx("div", { className: "react-flow__selection react-flow__container", style: {
    width: t.width,
    height: t.height,
    transform: `translate(${t.x}px, ${t.y}px)`
  } }) : null;
}
const pp = (e, t) => (r) => {
  r.target === t.current && (e == null || e(r));
}, Pj = (e) => ({
  userSelectionActive: e.userSelectionActive,
  elementsSelectable: e.elementsSelectable,
  dragging: e.paneDragging,
  panBy: e.panBy,
  autoPanSpeed: e.autoPanSpeed
});
function Rj({ isSelecting: e, selectionKeyPressed: t, selectionMode: r = Na.Full, panOnDrag: i, autoPanOnSelection: s, paneClickDistance: a, selectionOnDrag: c, onSelectionStart: u, onSelectionEnd: f, onPaneClick: p, onPaneContextMenu: m, onPaneScroll: h, onPaneMouseEnter: g, onPaneMouseMove: x, onPaneMouseLeave: b, children: _ }) {
  const S = w.useRef(0), C = qe(), { userSelectionActive: N, elementsSelectable: E, dragging: M, panBy: A, autoPanSpeed: j } = Ve(Pj, it), O = E && (e || N), L = w.useRef(null), V = w.useRef(), q = w.useRef(/* @__PURE__ */ new Set()), U = w.useRef(/* @__PURE__ */ new Set()), ee = w.useRef(!1), K = w.useRef(!1), I = w.useRef({ x: 0, y: 0 }), H = w.useRef(!1), F = (Q) => {
    if (K.current || ee.current || C.getState().connection.inProgress) {
      K.current = !1, ee.current = !1;
      return;
    }
    const { connectionClickStartHandle: re, connection: ae, onClickConnectEnd: pe, resetSelectedElements: ge } = C.getState();
    if (re) {
      const ce = structuredClone(ae);
      delete ce.inProgress, ce.toPosition = ce.toHandle ? ce.toHandle.position : null, pe == null || pe(Q.nativeEvent, ce), C.setState({ connectionClickStartHandle: null });
    }
    p == null || p(Q), ge(), C.setState({ nodesSelectionActive: !1 });
  }, B = (Q) => {
    if (Array.isArray(i) && (i != null && i.includes(2))) {
      Q.preventDefault();
      return;
    }
    m == null || m(Q);
  }, D = h ? (Q) => h(Q) : void 0, $ = (Q) => {
    K.current && (Q.stopPropagation(), K.current = !1);
  }, z = (Q) => {
    var je, Qe;
    if (Q.pointerType === "touch" && i !== !1 && !t)
      return;
    const { domNode: re, transform: ae } = C.getState();
    if (V.current = re == null ? void 0 : re.getBoundingClientRect(), !V.current)
      return;
    const pe = Q.target === L.current;
    if (!pe && !!Q.target.closest(".nokey") || !e || !(c && pe || t) || Q.button !== 0 || !Q.isPrimary)
      return;
    (Qe = (je = Q.target) == null ? void 0 : je.setPointerCapture) == null || Qe.call(je, Q.pointerId), K.current = !1;
    const { x: he, y: xe } = Hn(Q.nativeEvent, V.current), De = Wa({ x: he, y: xe }, ae);
    C.setState({
      userSelectionRect: {
        width: 0,
        height: 0,
        startX: De.x,
        startY: De.y,
        x: he,
        y: xe
      }
    }), pe || (Q.stopPropagation(), Q.preventDefault());
  };
  function T(Q, re) {
    const { userSelectionRect: ae } = C.getState();
    if (!ae)
      return;
    const { transform: pe, nodeLookup: ge, edgeLookup: ce, connectionLookup: he, triggerNodeChanges: xe, triggerEdgeChanges: De, defaultEdgeOptions: je } = C.getState(), Qe = { x: ae.startX, y: ae.startY }, { x: _t, y: at } = ys(Qe, pe), lt = {
      startX: Qe.x,
      startY: Qe.y,
      x: Q < _t ? Q : _t,
      y: re < at ? re : at,
      width: Math.abs(Q - _t),
      height: Math.abs(re - at)
    }, Dt = q.current, en = U.current;
    q.current = new Set(Bh(ge, lt, pe, r === Na.Partial, !0).map((At) => At.id)), U.current = /* @__PURE__ */ new Set();
    const tn = (je == null ? void 0 : je.selectable) ?? !0;
    for (const At of q.current) {
      const Yt = he.get(At);
      if (Yt)
        for (const { edgeId: Vt } of Yt.values()) {
          const zt = ce.get(Vt);
          zt && (zt.selectable ?? tn) && U.current.add(Vt);
        }
    }
    if (!Qy(Dt, q.current)) {
      const At = ns(ge, q.current);
      xe(At);
    }
    if (!Qy(en, U.current)) {
      const At = ns(ce, U.current);
      De(At);
    }
    C.setState({
      userSelectionRect: lt,
      userSelectionActive: !0,
      nodesSelectionActive: !1
    });
  }
  function R() {
    if (!s || !V.current)
      return;
    const [Q, re] = Wh(I.current, V.current, j);
    A({ x: Q, y: re }).then((ae) => {
      if (!K.current || !ae) {
        S.current = requestAnimationFrame(R);
        return;
      }
      const { x: pe, y: ge } = I.current;
      T(pe, ge), S.current = requestAnimationFrame(R);
    });
  }
  const X = () => {
    cancelAnimationFrame(S.current), S.current = 0, H.current = !1;
  };
  w.useEffect(() => () => X(), []);
  const te = (Q) => {
    const { userSelectionRect: re, transform: ae, resetSelectedElements: pe } = C.getState();
    if (!V.current || !re)
      return;
    const { x: ge, y: ce } = Hn(Q.nativeEvent, V.current);
    I.current = { x: ge, y: ce };
    const he = ys({ x: re.startX, y: re.startY }, ae);
    if (!K.current) {
      const xe = t ? 0 : a;
      if (Math.hypot(ge - he.x, ce - he.y) <= xe)
        return;
      pe(), u == null || u(Q);
    }
    K.current = !0, H.current || (R(), H.current = !0), T(ge, ce);
  }, J = (Q) => {
    var re, ae;
    if (!O) {
      Q.target === L.current && C.getState().connection.inProgress && (ee.current = !0);
      return;
    }
    Q.button === 0 && ((ae = (re = Q.target) == null ? void 0 : re.releasePointerCapture) == null || ae.call(re, Q.pointerId), !N && Q.target === L.current && C.getState().userSelectionRect && (F == null || F(Q)), C.setState({
      userSelectionActive: !1,
      userSelectionRect: null
    }), K.current && (f == null || f(Q), C.setState({
      nodesSelectionActive: q.current.size > 0
    })), X());
  }, G = (Q) => {
    var re, ae;
    (ae = (re = Q.target) == null ? void 0 : re.releasePointerCapture) == null || ae.call(re, Q.pointerId), X();
  }, ie = i === !0 || Array.isArray(i) && i.includes(0);
  return y.jsxs("div", { className: ht(["react-flow__pane", { draggable: ie, dragging: M, selection: e }]), onClick: O ? void 0 : pp(F, L), onContextMenu: pp(B, L), onWheel: pp(D, L), onPointerEnter: O ? void 0 : g, onPointerMove: O ? te : x, onPointerUp: J, onPointerCancel: O ? G : void 0, onPointerDownCapture: O ? z : void 0, onClickCapture: O ? $ : void 0, onPointerLeave: b, ref: L, style: Nu, children: [_, y.jsx(Nj, {})] });
}
function Zp({ id: e, store: t, unselect: r = !1, nodeRef: i }) {
  const { addSelectedNodes: s, unselectNodesAndEdges: a, multiSelectionActive: c, nodeLookup: u, onError: f } = t.getState(), p = u.get(e);
  if (!p) {
    f == null || f("012", Vn.error012(e));
    return;
  }
  t.setState({ nodesSelectionActive: !1 }), p.selected ? (r || p.selected && c) && (a({ nodes: [p], edges: [] }), requestAnimationFrame(() => {
    var m;
    return (m = i == null ? void 0 : i.current) == null ? void 0 : m.blur();
  })) : s([e]);
}
function u2({ nodeRef: e, disabled: t = !1, noDragClassName: r, handleSelector: i, nodeId: s, isSelectable: a, nodeClickDistance: c }) {
  const u = qe(), [f, p] = w.useState(!1), m = w.useRef();
  return w.useEffect(() => {
    if (!t)
      return m.current = g5({
        getStoreItems: () => u.getState(),
        onNodeMouseDown: (h) => {
          Zp({
            id: h,
            store: u,
            nodeRef: e
          });
        },
        onDragStart: () => {
          p(!0);
        },
        onDragStop: () => {
          p(!1);
        }
      }), () => {
        var h;
        (h = m.current) == null || h.destroy(), m.current = void 0;
      };
  }, [t, u, e]), w.useEffect(() => {
    t || !e.current || !m.current || m.current.update({
      noDragClassName: r,
      handleSelector: i,
      domNode: e.current,
      isSelectable: a,
      nodeId: s,
      nodeClickDistance: c
    });
  }, [r, i, t, a, e, s, c]), f;
}
const jj = (e) => (t) => t.selected && (t.draggable || e && typeof t.draggable > "u");
function d2() {
  const e = qe();
  return w.useCallback((r) => {
    const { nodeExtent: i, snapToGrid: s, snapGrid: a, nodesDraggable: c, onError: u, updateNodePositions: f, nodeLookup: p, nodeOrigin: m } = e.getState(), h = /* @__PURE__ */ new Map(), g = jj(c), x = s ? a[0] : 5, b = s ? a[1] : 5, _ = r.direction.x * x * r.factor, S = r.direction.y * b * r.factor;
    for (const [, C] of p) {
      if (!g(C))
        continue;
      let N = {
        x: C.internals.positionAbsolute.x + _,
        y: C.internals.positionAbsolute.y + S
      };
      s && (N = Ba(N, a));
      const { position: E, positionAbsolute: M } = Mb({
        nodeId: C.id,
        nextPosition: N,
        nodeLookup: p,
        nodeExtent: i,
        nodeOrigin: m,
        onError: u
      });
      C.position = E, C.internals.positionAbsolute = M, h.set(C.id, C);
    }
    f(h);
  }, []);
}
const Jh = w.createContext(null), Ij = Jh.Provider;
Jh.Consumer;
const f2 = () => w.useContext(Jh), Tj = (e) => ({
  connectOnClick: e.connectOnClick,
  noPanClassName: e.noPanClassName,
  rfId: e.rfId
}), p2 = w.createContext(null);
function Dj({ children: e }) {
  const t = Ve(Tj, it);
  return y.jsx(p2.Provider, { value: t, children: e });
}
function Aj() {
  const e = w.useContext(p2);
  if (!e)
    throw new Error("useHandleConfig must be used within a HandleConfigProvider");
  return e;
}
const zj = {
  connectingFrom: !1,
  connectingTo: !1,
  clickConnecting: !1,
  isPossibleEndHandle: !0,
  connectionInProcess: !1,
  clickConnectionInProcess: !1,
  valid: !1
}, Oj = (e, t, r) => (i) => {
  const { connectionClickStartHandle: s, connectionMode: a, connection: c } = i, { fromHandle: u, toHandle: f, isValid: p } = c;
  if (!u && !s)
    return zj;
  const m = (f == null ? void 0 : f.nodeId) === e && (f == null ? void 0 : f.id) === t && (f == null ? void 0 : f.type) === r;
  return {
    connectingFrom: (u == null ? void 0 : u.nodeId) === e && (u == null ? void 0 : u.id) === t && (u == null ? void 0 : u.type) === r,
    connectingTo: m,
    clickConnecting: (s == null ? void 0 : s.nodeId) === e && (s == null ? void 0 : s.id) === t && (s == null ? void 0 : s.type) === r,
    isPossibleEndHandle: a === ms.Strict ? (u == null ? void 0 : u.type) !== r : e !== (u == null ? void 0 : u.nodeId) || t !== (u == null ? void 0 : u.id),
    connectionInProcess: !!u,
    clickConnectionInProcess: !!s,
    valid: m && p
  };
};
function Lj({ type: e = "source", position: t = Re.Top, isValidConnection: r, isConnectable: i = !0, isConnectableStart: s = !0, isConnectableEnd: a = !0, id: c, onConnect: u, children: f, className: p, onMouseDown: m, onTouchStart: h, ...g }, x) {
  var H, F;
  const b = c || null, _ = e === "target", S = qe(), C = f2(), { connectOnClick: N, noPanClassName: E, rfId: M } = Aj(), { connectingFrom: A, connectingTo: j, clickConnecting: O, isPossibleEndHandle: L, connectionInProcess: V, clickConnectionInProcess: q, valid: U } = Ve(Oj(C, b, e), it);
  C || (F = (H = S.getState()).onError) == null || F.call(H, "010", Vn.error010());
  const ee = (B) => {
    const { defaultEdgeOptions: D, onConnect: $, hasDefaultEdges: z } = S.getState(), T = {
      ...D,
      ...B
    };
    if (z) {
      const { edges: R, setEdges: X, onError: te } = S.getState();
      X(s2(T, R, { onError: te }));
    }
    $ == null || $(T), u == null || u(T);
  }, K = (B) => {
    if (!C)
      return;
    const D = Ob(B.nativeEvent);
    if (s && (D && B.button === 0 || !D)) {
      const $ = S.getState();
      Qp.onPointerDown(B.nativeEvent, {
        handleDomNode: B.currentTarget,
        autoPanOnConnect: $.autoPanOnConnect,
        connectionMode: $.connectionMode,
        connectionRadius: $.connectionRadius,
        domNode: $.domNode,
        nodeLookup: $.nodeLookup,
        lib: $.lib,
        isTarget: _,
        handleId: b,
        nodeId: C,
        flowId: $.rfId,
        panBy: $.panBy,
        cancelConnection: $.cancelConnection,
        onConnectStart: $.onConnectStart,
        onConnectEnd: (...z) => {
          var T, R;
          return (R = (T = S.getState()).onConnectEnd) == null ? void 0 : R.call(T, ...z);
        },
        updateConnection: $.updateConnection,
        onConnect: ee,
        isValidConnection: r || ((...z) => {
          var T, R;
          return ((R = (T = S.getState()).isValidConnection) == null ? void 0 : R.call(T, ...z)) ?? !0;
        }),
        getTransform: () => S.getState().transform,
        getFromHandle: () => S.getState().connection.fromHandle,
        autoPanSpeed: $.autoPanSpeed,
        dragThreshold: $.connectionDragThreshold
      });
    }
    D ? m == null || m(B) : h == null || h(B);
  }, I = (B) => {
    const { onClickConnectStart: D, onClickConnectEnd: $, connectionClickStartHandle: z, connectionMode: T, isValidConnection: R, lib: X, rfId: te, nodeLookup: J, connection: G } = S.getState();
    if (!C || !z && !s)
      return;
    if (!z) {
      D == null || D(B.nativeEvent, { nodeId: C, handleId: b, handleType: e }), S.setState({ connectionClickStartHandle: { nodeId: C, type: e, id: b } });
      return;
    }
    const ie = Ab(B.target), Q = r || R, { connection: re, isValid: ae } = Qp.isValid(B.nativeEvent, {
      handle: {
        nodeId: C,
        id: b,
        type: e
      },
      connectionMode: T,
      fromNodeId: z.nodeId,
      fromHandleId: z.id || null,
      fromType: z.type,
      isValidConnection: Q,
      flowId: te,
      doc: ie,
      lib: X,
      nodeLookup: J
    });
    ae && re && ee(re);
    const pe = structuredClone(G);
    delete pe.inProgress, pe.toPosition = pe.toHandle ? pe.toHandle.position : null, $ == null || $(B, pe), S.setState({ connectionClickStartHandle: null });
  };
  return y.jsx("div", { "data-handleid": b, "data-nodeid": C, "data-handlepos": t, "data-id": `${M}-${C}-${b}-${e}`, className: ht([
    "react-flow__handle",
    `react-flow__handle-${t}`,
    "nodrag",
    E,
    p,
    {
      source: !_,
      target: _,
      connectable: i,
      connectablestart: s,
      connectableend: a,
      clickconnecting: O,
      connectingfrom: A,
      connectingto: j,
      valid: U,
      /*
       * shows where you can start a connection from
       * and where you can end it while connecting
       */
      connectionindicator: i && (!V || L) && (V || q ? a : s)
    }
  ]), onMouseDown: K, onTouchStart: K, onClick: N ? I : void 0, ref: x, ...g, children: f });
}
const Ia = w.memo(a2(Lj));
function $j({ data: e, isConnectable: t, sourcePosition: r = Re.Bottom }) {
  return y.jsxs(y.Fragment, { children: [e == null ? void 0 : e.label, y.jsx(Ia, { type: "source", position: r, isConnectable: t })] });
}
function Fj({ data: e, isConnectable: t, targetPosition: r = Re.Top, sourcePosition: i = Re.Bottom }) {
  return y.jsxs(y.Fragment, { children: [y.jsx(Ia, { type: "target", position: r, isConnectable: t }), e == null ? void 0 : e.label, y.jsx(Ia, { type: "source", position: i, isConnectable: t })] });
}
function Hj() {
  return null;
}
function Vj({ data: e, isConnectable: t, targetPosition: r = Re.Top }) {
  return y.jsxs(y.Fragment, { children: [y.jsx(Ia, { type: "target", position: r, isConnectable: t }), e == null ? void 0 : e.label] });
}
const su = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
}, Nv = {
  input: $j,
  default: Fj,
  output: Vj,
  group: Hj
};
function Bj(e) {
  var t, r, i, s;
  return e.internals.handleBounds === void 0 ? {
    width: e.width ?? e.initialWidth ?? ((t = e.style) == null ? void 0 : t.width),
    height: e.height ?? e.initialHeight ?? ((r = e.style) == null ? void 0 : r.height)
  } : {
    width: e.width ?? ((i = e.style) == null ? void 0 : i.width),
    height: e.height ?? ((s = e.style) == null ? void 0 : s.height)
  };
}
const Wj = (e) => {
  const { width: t, height: r, x: i, y: s } = Va(e.nodeLookup, {
    filter: (a) => !!a.selected
  });
  return {
    width: Fn(t) ? t : null,
    height: Fn(r) ? r : null,
    userSelectionActive: e.userSelectionActive,
    transformString: `translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${i}px,${s}px)`
  };
};
function Uj({ onSelectionContextMenu: e, noPanClassName: t, disableKeyboardA11y: r }) {
  const i = qe(), { width: s, height: a, transformString: c, userSelectionActive: u } = Ve(Wj, it), f = d2(), p = w.useRef(null);
  w.useEffect(() => {
    var x;
    r || (x = p.current) == null || x.focus({
      preventScroll: !0
    });
  }, [r]);
  const m = !u && s !== null && a !== null;
  if (u2({
    nodeRef: p,
    disabled: !m
  }), !m)
    return null;
  const h = e ? (x) => {
    const b = i.getState().nodes.filter((_) => _.selected);
    e(x, b);
  } : void 0, g = (x) => {
    Object.prototype.hasOwnProperty.call(su, x.key) && (x.preventDefault(), f({
      direction: su[x.key],
      factor: x.shiftKey ? 4 : 1
    }));
  };
  return y.jsx("div", { className: ht(["react-flow__nodesselection", "react-flow__container", t]), style: {
    transform: c
  }, children: y.jsx("div", { ref: p, className: "react-flow__nodesselection-rect", onContextMenu: h, tabIndex: r ? void 0 : -1, onKeyDown: r ? void 0 : g, style: {
    width: s,
    height: a
  } }) });
}
const Pv = typeof window < "u" ? window : void 0, Yj = (e) => ({ nodesSelectionActive: e.nodesSelectionActive, userSelectionActive: e.userSelectionActive });
function h2({ children: e, onPaneClick: t, onPaneMouseEnter: r, onPaneMouseMove: i, onPaneMouseLeave: s, onPaneContextMenu: a, onPaneScroll: c, paneClickDistance: u, deleteKeyCode: f, selectionKeyCode: p, selectionOnDrag: m, selectionMode: h, onSelectionStart: g, onSelectionEnd: x, multiSelectionKeyCode: b, panActivationKeyCode: _, zoomActivationKeyCode: S, elementsSelectable: C, zoomOnScroll: N, zoomOnPinch: E, panOnScroll: M, panOnScrollSpeed: A, panOnScrollMode: j, zoomOnDoubleClick: O, panOnDrag: L, autoPanOnSelection: V, defaultViewport: q, translateExtent: U, minZoom: ee, maxZoom: K, preventScrolling: I, onSelectionContextMenu: H, noWheelClassName: F, noPanClassName: B, disableKeyboardA11y: D, onViewportChange: $, isControlledViewport: z }) {
  const { nodesSelectionActive: T, userSelectionActive: R } = Ve(Yj, it), X = ja(p, { target: Pv }), te = ja(_, { target: Pv }), J = te || L, G = te || M, ie = m && J !== !0, Q = X || R || ie;
  return _j({ deleteKeyCode: f, multiSelectionKeyCode: b }), y.jsx(Ej, { onPaneContextMenu: a, elementsSelectable: C, zoomOnScroll: N, zoomOnPinch: E, panOnScroll: G, panActivationKeyPressed: te, panOnScrollSpeed: A, panOnScrollMode: j, zoomOnDoubleClick: O, panOnDrag: !X && J, defaultViewport: q, translateExtent: U, minZoom: ee, maxZoom: K, zoomActivationKeyCode: S, preventScrolling: I, noWheelClassName: F, noPanClassName: B, onViewportChange: $, isControlledViewport: z, paneClickDistance: u, selectionOnDrag: ie, children: y.jsxs(Rj, { onSelectionStart: g, onSelectionEnd: x, onPaneClick: t, onPaneMouseEnter: r, onPaneMouseMove: i, onPaneMouseLeave: s, onPaneContextMenu: a, onPaneScroll: c, panOnDrag: J, autoPanOnSelection: V, isSelecting: !!Q, selectionMode: h, selectionKeyPressed: X, paneClickDistance: u, selectionOnDrag: ie, children: [e, T && y.jsx(Uj, { onSelectionContextMenu: H, noPanClassName: B, disableKeyboardA11y: D })] }) });
}
h2.displayName = "FlowRenderer";
const Gj = w.memo(h2), Xj = (e) => (t) => e ? Bh(t.nodeLookup, { x: 0, y: 0, width: t.width, height: t.height }, t.transform, !0).map((r) => r.id) : Array.from(t.nodeLookup.keys());
function Kj(e) {
  return Ve(w.useCallback(Xj(e), [e]), it);
}
const qj = (e) => e.updateNodeInternals;
function Qj() {
  const e = Ve(qj), [t] = w.useState(() => typeof ResizeObserver > "u" ? null : new ResizeObserver((r) => {
    const i = /* @__PURE__ */ new Map();
    r.forEach((s) => {
      const a = s.target.getAttribute("data-id");
      i.set(a, {
        id: a,
        nodeElement: s.target,
        force: !0
      });
    }), e(i);
  }));
  return w.useEffect(() => () => {
    t == null || t.disconnect();
  }, [t]), t;
}
function Zj({ node: e, nodeType: t, hasDimensions: r, resizeObserver: i }) {
  const s = qe(), a = w.useRef(null), c = w.useRef(null), u = w.useRef(e.sourcePosition), f = w.useRef(e.targetPosition), p = w.useRef(t), m = r && !!e.internals.handleBounds;
  return w.useEffect(() => {
    a.current && !e.hidden && (!m || c.current !== a.current) && (c.current && (i == null || i.unobserve(c.current)), i == null || i.observe(a.current), c.current = a.current);
  }, [m, e.hidden]), w.useEffect(() => () => {
    c.current && (i == null || i.unobserve(c.current), c.current = null);
  }, []), w.useEffect(() => {
    if (a.current) {
      const h = p.current !== t, g = u.current !== e.sourcePosition, x = f.current !== e.targetPosition;
      (h || g || x) && (p.current = t, u.current = e.sourcePosition, f.current = e.targetPosition, s.getState().updateNodeInternals(/* @__PURE__ */ new Map([[e.id, { id: e.id, nodeElement: a.current, force: !0 }]])));
    }
  }, [e.id, t, e.sourcePosition, e.targetPosition]), a;
}
function Jj({ id: e, onClick: t, onMouseEnter: r, onMouseMove: i, onMouseLeave: s, onContextMenu: a, onDoubleClick: c, nodesDraggable: u, elementsSelectable: f, nodesConnectable: p, nodesFocusable: m, resizeObserver: h, noDragClassName: g, noPanClassName: x, disableKeyboardA11y: b, rfId: _, nodeTypes: S, nodeClickDistance: C, onError: N }) {
  const { node: E, internals: M, isParent: A } = Ve((Q) => {
    const re = Q.nodeLookup.get(e), ae = Q.parentLookup.has(e);
    return {
      node: re,
      internals: re.internals,
      isParent: ae
    };
  }, it);
  let j = E.type || "default", O = (S == null ? void 0 : S[j]) || Nv[j];
  O === void 0 && (N == null || N("003", Vn.error003(j)), j = "default", O = (S == null ? void 0 : S.default) || Nv.default);
  const L = !!(E.draggable || u && typeof E.draggable > "u"), V = !!(E.selectable || f && typeof E.selectable > "u"), q = !!(E.connectable || p && typeof E.connectable > "u"), U = !!(E.focusable || m && typeof E.focusable > "u"), ee = qe(), K = Ib(E), I = Zj({ node: E, nodeType: j, hasDimensions: K, resizeObserver: h }), H = u2({
    nodeRef: I,
    disabled: E.hidden || !L,
    noDragClassName: g,
    handleSelector: E.dragHandle,
    nodeId: e,
    isSelectable: V,
    nodeClickDistance: C
  }), F = d2();
  if (E.hidden)
    return null;
  const B = Un(E), D = Bj(E), $ = V || L || t || r || i || s, z = r ? (Q) => r(Q, { ...M.userNode }) : void 0, T = i ? (Q) => i(Q, { ...M.userNode }) : void 0, R = s ? (Q) => s(Q, { ...M.userNode }) : void 0, X = a ? (Q) => a(Q, { ...M.userNode }) : void 0, te = c ? (Q) => c(Q, { ...M.userNode }) : void 0, J = (Q) => {
    const { selectNodesOnDrag: re, nodeDragThreshold: ae } = ee.getState();
    V && (!re || !L || ae > 0) && Zp({
      id: e,
      store: ee,
      nodeRef: I
    }), t && t(Q, { ...M.userNode });
  }, G = (Q) => {
    if (!(zb(Q.nativeEvent) || b)) {
      if (_b.includes(Q.key) && V) {
        const re = Q.key === "Escape";
        Zp({
          id: e,
          store: ee,
          unselect: re,
          nodeRef: I
        });
      } else if (L && E.selected && Object.prototype.hasOwnProperty.call(su, Q.key)) {
        Q.preventDefault();
        const { ariaLabelConfig: re } = ee.getState();
        ee.setState({
          ariaLiveMessage: re["node.a11yDescription.ariaLiveMessage"]({
            direction: Q.key.replace("Arrow", "").toLowerCase(),
            x: ~~M.positionAbsolute.x,
            y: ~~M.positionAbsolute.y
          })
        }), F({
          direction: su[Q.key],
          factor: Q.shiftKey ? 4 : 1
        });
      }
    }
  }, ie = () => {
    var he;
    if (b || !((he = I.current) != null && he.matches(":focus-visible")))
      return;
    const { transform: Q, width: re, height: ae, autoPanOnNodeFocus: pe, setCenter: ge } = ee.getState();
    if (!pe)
      return;
    Bh(/* @__PURE__ */ new Map([[e, E]]), { x: 0, y: 0, width: re, height: ae }, Q, !0).length > 0 || ge(E.position.x + B.width / 2, E.position.y + B.height / 2, {
      zoom: Q[2]
    });
  };
  return y.jsx("div", { className: ht([
    "react-flow__node",
    `react-flow__node-${j}`,
    {
      // this is overwritable by passing `nopan` as a class name
      [x]: L
    },
    E.className,
    {
      selected: E.selected,
      selectable: V,
      parent: A,
      draggable: L,
      dragging: H
    }
  ]), ref: I, style: {
    zIndex: M.z,
    transform: `translate(${M.positionAbsolute.x}px,${M.positionAbsolute.y}px)`,
    pointerEvents: $ ? "all" : "none",
    visibility: K ? "visible" : "hidden",
    ...E.style,
    ...D
  }, "data-id": e, "data-testid": `rf__node-${e}`, onMouseEnter: z, onMouseMove: T, onMouseLeave: R, onContextMenu: X, onClick: J, onDoubleClick: te, onKeyDown: U ? G : void 0, tabIndex: U ? 0 : void 0, onFocus: U ? ie : void 0, role: E.ariaRole ?? (U ? "group" : void 0), "aria-roledescription": "node", "aria-describedby": b ? void 0 : `${e2}-${_}`, "aria-label": E.ariaLabel, ...E.domAttributes, children: y.jsx(Ij, { value: e, children: y.jsx(O, { id: e, data: E.data, type: j, positionAbsoluteX: M.positionAbsolute.x, positionAbsoluteY: M.positionAbsolute.y, selected: E.selected ?? !1, selectable: V, draggable: L, deletable: E.deletable ?? !0, isConnectable: q, sourcePosition: E.sourcePosition, targetPosition: E.targetPosition, dragging: H, dragHandle: E.dragHandle, zIndex: M.z, parentId: E.parentId, ...B }) }) });
}
var eI = w.memo(Jj);
const tI = (e) => ({
  nodesConnectable: e.nodesConnectable,
  nodesFocusable: e.nodesFocusable,
  elementsSelectable: e.elementsSelectable,
  onError: e.onError
});
function m2(e) {
  const { nodesConnectable: t, nodesFocusable: r, elementsSelectable: i, onError: s } = Ve(tI, it), a = Kj(e.onlyRenderVisibleElements), c = Qj();
  return y.jsx("div", { className: "react-flow__nodes", style: Nu, children: a.map((u) => (
    /*
     * The split of responsibilities between NodeRenderer and
     * NodeComponentWrapper may appear weird. However, it’s designed to
     * minimize the cost of updates when individual nodes change.
     *
     * For example, when you’re dragging a single node, that node gets
     * updated multiple times per second. If `NodeRenderer` were to update
     * every time, it would have to re-run the `nodes.map()` loop every
     * time. This gets pricey with hundreds of nodes, especially if every
     * loop cycle does more than just rendering a JSX element!
     *
     * As a result of this choice, we took the following implementation
     * decisions:
     * - NodeRenderer subscribes *only* to node IDs – and therefore
     *   rerender *only* when visible nodes are added or removed.
     * - NodeRenderer performs all operations the result of which can be
     *   shared between nodes (such as creating the `ResizeObserver`
     *   instance, or subscribing to `selector`). This means extra prop
     *   drilling into `NodeComponentWrapper`, but it means we need to run
     *   these operations only once – instead of once per node.
     * - Any operations that you’d normally write inside `nodes.map` are
     *   moved into `NodeComponentWrapper`. This ensures they are
     *   memorized – so if `NodeRenderer` *has* to rerender, it only
     *   needs to regenerate the list of nodes, nothing else.
     */
    y.jsx(eI, { id: u, nodeTypes: e.nodeTypes, nodeExtent: e.nodeExtent, onClick: e.onNodeClick, onMouseEnter: e.onNodeMouseEnter, onMouseMove: e.onNodeMouseMove, onMouseLeave: e.onNodeMouseLeave, onContextMenu: e.onNodeContextMenu, onDoubleClick: e.onNodeDoubleClick, noDragClassName: e.noDragClassName, noPanClassName: e.noPanClassName, rfId: e.rfId, disableKeyboardA11y: e.disableKeyboardA11y, resizeObserver: c, nodesDraggable: e.nodesDraggable ?? !0, nodesConnectable: t, nodesFocusable: r, elementsSelectable: i, nodeClickDistance: e.nodeClickDistance, onError: s }, u)
  )) });
}
m2.displayName = "NodeRenderer";
const nI = w.memo(m2);
function rI(e) {
  return Ve(w.useCallback((r) => {
    if (!e)
      return r.edges.map((s) => s.id);
    const i = [];
    if (r.width && r.height)
      for (const s of r.edges) {
        const a = r.nodeLookup.get(s.source), c = r.nodeLookup.get(s.target);
        a && c && qR({
          sourceNode: a,
          targetNode: c,
          width: r.width,
          height: r.height,
          transform: r.transform
        }) && i.push(s.id);
      }
    return i;
  }, [e]), it);
}
const oI = ({ color: e = "none", strokeWidth: t = 1 }) => {
  const r = {
    strokeWidth: t,
    ...e && { stroke: e }
  };
  return y.jsx("polyline", { className: "arrow", style: r, strokeLinecap: "round", fill: "none", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4" });
}, iI = ({ color: e = "none", strokeWidth: t = 1 }) => {
  const r = {
    strokeWidth: t,
    ...e && { stroke: e, fill: e }
  };
  return y.jsx("polyline", { className: "arrowclosed", style: r, strokeLinecap: "round", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4 -5,-4" });
}, Rv = {
  [ru.Arrow]: oI,
  [ru.ArrowClosed]: iI
};
function sI(e) {
  const t = qe();
  return w.useMemo(() => {
    var s, a;
    return Object.prototype.hasOwnProperty.call(Rv, e) ? Rv[e] : ((a = (s = t.getState()).onError) == null || a.call(s, "009", Vn.error009(e)), null);
  }, [e]);
}
const aI = ({ id: e, type: t, color: r, width: i = 12.5, height: s = 12.5, markerUnits: a = "strokeWidth", strokeWidth: c, orient: u = "auto-start-reverse" }) => {
  const f = sI(t);
  return f ? y.jsx("marker", { className: "react-flow__arrowhead", id: e, markerWidth: `${i}`, markerHeight: `${s}`, viewBox: "-10 -10 20 20", markerUnits: a, orient: u, refX: "0", refY: "0", children: y.jsx(f, { color: r, strokeWidth: c }) }) : null;
}, g2 = ({ defaultColor: e, rfId: t }) => {
  const r = Ve((a) => a.edges), i = Ve((a) => a.defaultEdgeOptions), s = w.useMemo(() => i5(r, {
    id: t,
    defaultColor: e,
    defaultMarkerStart: i == null ? void 0 : i.markerStart,
    defaultMarkerEnd: i == null ? void 0 : i.markerEnd
  }), [r, i, t, e]);
  return s.length ? y.jsx("svg", { className: "react-flow__marker", "aria-hidden": "true", children: y.jsx("defs", { children: s.map((a) => y.jsx(aI, { id: a.id, type: a.type, color: a.color, width: a.width, height: a.height, markerUnits: a.markerUnits, strokeWidth: a.strokeWidth, orient: a.orient }, a.id)) }) }) : null;
};
g2.displayName = "MarkerDefinitions";
var lI = w.memo(g2);
function y2({ x: e, y: t, label: r, labelStyle: i, labelShowBg: s = !0, labelBgStyle: a, labelBgPadding: c = [2, 4], labelBgBorderRadius: u = 2, children: f, className: p, ...m }) {
  const [h, g] = w.useState({ x: 1, y: 0, width: 0, height: 0 }), x = ht(["react-flow__edge-textwrapper", p]), b = w.useRef(null);
  return w.useEffect(() => {
    if (b.current) {
      const _ = b.current.getBBox();
      g({
        x: _.x,
        y: _.y,
        width: _.width,
        height: _.height
      });
    }
  }, [r]), r ? y.jsxs("g", { transform: `translate(${e - h.width / 2} ${t - h.height / 2})`, className: x, visibility: h.width ? "visible" : "hidden", ...m, children: [s && y.jsx("rect", { width: h.width + 2 * c[0], x: -c[0], y: -c[1], height: h.height + 2 * c[1], className: "react-flow__edge-textbg", style: a, rx: u, ry: u }), y.jsx("text", { className: "react-flow__edge-text", y: h.height / 2, dy: "0.3em", ref: b, style: i, children: r }), f] }) : null;
}
y2.displayName = "EdgeText";
const cI = w.memo(y2);
function Ua({ path: e, labelX: t, labelY: r, label: i, labelStyle: s, labelShowBg: a, labelBgStyle: c, labelBgPadding: u, labelBgBorderRadius: f, interactionWidth: p = 20, ...m }) {
  return y.jsxs(y.Fragment, { children: [y.jsx("path", { ...m, d: e, fill: "none", className: ht(["react-flow__edge-path", m.className]) }), p ? y.jsx("path", { d: e, fill: "none", strokeOpacity: 0, strokeWidth: p, className: "react-flow__edge-interaction" }) : null, i && Fn(t) && Fn(r) ? y.jsx(cI, { x: t, y: r, label: i, labelStyle: s, labelShowBg: a, labelBgStyle: c, labelBgPadding: u, labelBgBorderRadius: f }) : null] });
}
function jv({ pos: e, x1: t, y1: r, x2: i, y2: s }) {
  return e === Re.Left || e === Re.Right ? [0.5 * (t + i), r] : [t, 0.5 * (r + s)];
}
function v2({ sourceX: e, sourceY: t, sourcePosition: r = Re.Bottom, targetX: i, targetY: s, targetPosition: a = Re.Top }) {
  const [c, u] = jv({
    pos: r,
    x1: e,
    y1: t,
    x2: i,
    y2: s
  }), [f, p] = jv({
    pos: a,
    x1: i,
    y1: s,
    x2: e,
    y2: t
  }), [m, h, g, x] = Lb({
    sourceX: e,
    sourceY: t,
    targetX: i,
    targetY: s,
    sourceControlX: c,
    sourceControlY: u,
    targetControlX: f,
    targetControlY: p
  });
  return [
    `M${e},${t} C${c},${u} ${f},${p} ${i},${s}`,
    m,
    h,
    g,
    x
  ];
}
function x2(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, sourcePosition: c, targetPosition: u, label: f, labelStyle: p, labelShowBg: m, labelBgStyle: h, labelBgPadding: g, labelBgBorderRadius: x, style: b, markerEnd: _, markerStart: S, interactionWidth: C }) => {
    const [N, E, M] = v2({
      sourceX: r,
      sourceY: i,
      sourcePosition: c,
      targetX: s,
      targetY: a,
      targetPosition: u
    }), A = e.isInternal ? void 0 : t;
    return y.jsx(Ua, { id: A, path: N, labelX: E, labelY: M, label: f, labelStyle: p, labelShowBg: m, labelBgStyle: h, labelBgPadding: g, labelBgBorderRadius: x, style: b, markerEnd: _, markerStart: S, interactionWidth: C });
  });
}
const uI = x2({ isInternal: !1 }), w2 = x2({ isInternal: !0 });
uI.displayName = "SimpleBezierEdge";
w2.displayName = "SimpleBezierEdgeInternal";
function b2(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, label: c, labelStyle: u, labelShowBg: f, labelBgStyle: p, labelBgPadding: m, labelBgBorderRadius: h, style: g, sourcePosition: x = Re.Bottom, targetPosition: b = Re.Top, markerEnd: _, markerStart: S, pathOptions: C, interactionWidth: N }) => {
    const [E, M, A] = Xp({
      sourceX: r,
      sourceY: i,
      sourcePosition: x,
      targetX: s,
      targetY: a,
      targetPosition: b,
      borderRadius: C == null ? void 0 : C.borderRadius,
      offset: C == null ? void 0 : C.offset,
      stepPosition: C == null ? void 0 : C.stepPosition
    }), j = e.isInternal ? void 0 : t;
    return y.jsx(Ua, { id: j, path: E, labelX: M, labelY: A, label: c, labelStyle: u, labelShowBg: f, labelBgStyle: p, labelBgPadding: m, labelBgBorderRadius: h, style: g, markerEnd: _, markerStart: S, interactionWidth: N });
  });
}
const k2 = b2({ isInternal: !1 }), _2 = b2({ isInternal: !0 });
k2.displayName = "SmoothStepEdge";
_2.displayName = "SmoothStepEdgeInternal";
function S2(e) {
  return w.memo(({ id: t, ...r }) => {
    var s;
    const i = e.isInternal ? void 0 : t;
    return y.jsx(k2, { ...r, id: i, pathOptions: w.useMemo(() => {
      var a;
      return { borderRadius: 0, offset: (a = r.pathOptions) == null ? void 0 : a.offset };
    }, [(s = r.pathOptions) == null ? void 0 : s.offset]) });
  });
}
const dI = S2({ isInternal: !1 }), C2 = S2({ isInternal: !0 });
dI.displayName = "StepEdge";
C2.displayName = "StepEdgeInternal";
function E2(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, label: c, labelStyle: u, labelShowBg: f, labelBgStyle: p, labelBgPadding: m, labelBgBorderRadius: h, style: g, markerEnd: x, markerStart: b, interactionWidth: _ }) => {
    const [S, C, N] = Fb({ sourceX: r, sourceY: i, targetX: s, targetY: a }), E = e.isInternal ? void 0 : t;
    return y.jsx(Ua, { id: E, path: S, labelX: C, labelY: N, label: c, labelStyle: u, labelShowBg: f, labelBgStyle: p, labelBgPadding: m, labelBgBorderRadius: h, style: g, markerEnd: x, markerStart: b, interactionWidth: _ });
  });
}
const fI = E2({ isInternal: !1 }), M2 = E2({ isInternal: !0 });
fI.displayName = "StraightEdge";
M2.displayName = "StraightEdgeInternal";
function N2(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, sourcePosition: c = Re.Bottom, targetPosition: u = Re.Top, label: f, labelStyle: p, labelShowBg: m, labelBgStyle: h, labelBgPadding: g, labelBgBorderRadius: x, style: b, markerEnd: _, markerStart: S, pathOptions: C, interactionWidth: N }) => {
    const [E, M, A] = Gh({
      sourceX: r,
      sourceY: i,
      sourcePosition: c,
      targetX: s,
      targetY: a,
      targetPosition: u,
      curvature: C == null ? void 0 : C.curvature
    }), j = e.isInternal ? void 0 : t;
    return y.jsx(Ua, { id: j, path: E, labelX: M, labelY: A, label: f, labelStyle: p, labelShowBg: m, labelBgStyle: h, labelBgPadding: g, labelBgBorderRadius: x, style: b, markerEnd: _, markerStart: S, interactionWidth: N });
  });
}
const pI = N2({ isInternal: !1 }), P2 = N2({ isInternal: !0 });
pI.displayName = "BezierEdge";
P2.displayName = "BezierEdgeInternal";
const Iv = {
  default: P2,
  straight: M2,
  step: C2,
  smoothstep: _2,
  simplebezier: w2
}, Tv = {
  sourceX: null,
  sourceY: null,
  targetX: null,
  targetY: null,
  sourcePosition: null,
  targetPosition: null,
  zIndex: void 0
}, hI = (e, t, r) => r === Re.Left ? e - t : r === Re.Right ? e + t : e, mI = (e, t, r) => r === Re.Top ? e - t : r === Re.Bottom ? e + t : e, Dv = "react-flow__edgeupdater";
function Av({ position: e, centerX: t, centerY: r, radius: i = 10, onMouseDown: s, onMouseEnter: a, onMouseOut: c, type: u }) {
  return y.jsx("circle", { onMouseDown: s, onMouseEnter: a, onMouseOut: c, className: ht([Dv, `${Dv}-${u}`]), cx: hI(t, i, e), cy: mI(r, i, e), r: i, stroke: "transparent", fill: "transparent" });
}
function gI({ isReconnectable: e, reconnectRadius: t, edge: r, sourceX: i, sourceY: s, targetX: a, targetY: c, sourcePosition: u, targetPosition: f, onReconnect: p, onReconnectStart: m, onReconnectEnd: h, setReconnecting: g, setUpdateHover: x }) {
  const b = qe(), _ = (M, A) => {
    if (M.button !== 0)
      return;
    const { autoPanOnConnect: j, domNode: O, connectionMode: L, connectionRadius: V, lib: q, onConnectStart: U, cancelConnection: ee, nodeLookup: K, rfId: I, panBy: H, updateConnection: F } = b.getState(), B = A.type === "target", D = (T, R) => {
      g(!1), h == null || h(T, r, A.type, R);
    }, $ = (T) => p == null ? void 0 : p(r, T), z = (T, R) => {
      g(!0), m == null || m(M, r, A.type), U == null || U(T, R);
    };
    Qp.onPointerDown(M.nativeEvent, {
      autoPanOnConnect: j,
      connectionMode: L,
      connectionRadius: V,
      domNode: O,
      handleId: A.id,
      nodeId: A.nodeId,
      nodeLookup: K,
      isTarget: B,
      edgeUpdaterType: A.type,
      lib: q,
      flowId: I,
      cancelConnection: ee,
      panBy: H,
      isValidConnection: (...T) => {
        var R, X;
        return ((X = (R = b.getState()).isValidConnection) == null ? void 0 : X.call(R, ...T)) ?? !0;
      },
      onConnect: $,
      onConnectStart: z,
      onConnectEnd: (...T) => {
        var R, X;
        return (X = (R = b.getState()).onConnectEnd) == null ? void 0 : X.call(R, ...T);
      },
      onReconnectEnd: D,
      updateConnection: F,
      getTransform: () => b.getState().transform,
      getFromHandle: () => b.getState().connection.fromHandle,
      dragThreshold: b.getState().connectionDragThreshold,
      handleDomNode: M.currentTarget
    });
  }, S = (M) => _(M, { nodeId: r.target, id: r.targetHandle ?? null, type: "target" }), C = (M) => _(M, { nodeId: r.source, id: r.sourceHandle ?? null, type: "source" }), N = () => x(!0), E = () => x(!1);
  return y.jsxs(y.Fragment, { children: [(e === !0 || e === "source") && y.jsx(Av, { position: u, centerX: i, centerY: s, radius: t, onMouseDown: S, onMouseEnter: N, onMouseOut: E, type: "source" }), (e === !0 || e === "target") && y.jsx(Av, { position: f, centerX: a, centerY: c, radius: t, onMouseDown: C, onMouseEnter: N, onMouseOut: E, type: "target" })] });
}
function yI({ id: e, edgesFocusable: t, edgesReconnectable: r, elementsSelectable: i, onClick: s, onDoubleClick: a, onContextMenu: c, onMouseEnter: u, onMouseMove: f, onMouseLeave: p, reconnectRadius: m, onReconnect: h, onReconnectStart: g, onReconnectEnd: x, rfId: b, edgeTypes: _, noPanClassName: S, onError: C, disableKeyboardA11y: N }) {
  let E = Ve((ge) => ge.edgeLookup.get(e));
  const M = Ve((ge) => ge.defaultEdgeOptions);
  E = M ? { ...M, ...E } : E;
  let A = E.type || "default", j = (_ == null ? void 0 : _[A]) || Iv[A];
  j === void 0 && (C == null || C("011", Vn.error011(A)), A = "default", j = (_ == null ? void 0 : _.default) || Iv.default);
  const O = !!(E.focusable || t && typeof E.focusable > "u"), L = typeof h < "u" && (E.reconnectable || r && typeof E.reconnectable > "u"), V = !!(E.selectable || i && typeof E.selectable > "u"), q = w.useRef(null), [U, ee] = w.useState(!1), [K, I] = w.useState(!1), H = qe(), { zIndex: F = E.zIndex, sourceX: B, sourceY: D, targetX: $, targetY: z, sourcePosition: T, targetPosition: R } = Ve(w.useCallback((ge) => {
    const ce = ge.nodeLookup.get(E.source), he = ge.nodeLookup.get(E.target);
    if (!ce || !he)
      return Tv;
    const xe = o5({
      id: e,
      sourceNode: ce,
      targetNode: he,
      sourceHandle: E.sourceHandle || null,
      targetHandle: E.targetHandle || null,
      connectionMode: ge.connectionMode,
      onError: C
    }), De = KR({
      selected: E.selected,
      zIndex: E.zIndex,
      sourceNode: ce,
      targetNode: he,
      elevateOnSelect: ge.elevateEdgesOnSelect,
      zIndexMode: ge.zIndexMode
    });
    return {
      ...xe || Tv,
      zIndex: De
    };
  }, [E.source, E.target, E.sourceHandle, E.targetHandle, E.selected, E.zIndex, C]), it), X = w.useMemo(() => E.markerStart ? `url('#${Kp(E.markerStart, b)}')` : void 0, [E.markerStart, b]), te = w.useMemo(() => E.markerEnd ? `url('#${Kp(E.markerEnd, b)}')` : void 0, [E.markerEnd, b]);
  if (E.hidden || B === null || D === null || $ === null || z === null)
    return null;
  const J = (ge) => {
    var De;
    const { addSelectedEdges: ce, unselectNodesAndEdges: he, multiSelectionActive: xe } = H.getState();
    V && (H.setState({ nodesSelectionActive: !1 }), E.selected && xe ? (he({ nodes: [], edges: [E] }), (De = q.current) == null || De.blur()) : ce([e])), s && s(ge, E);
  }, G = a ? (ge) => {
    a(ge, { ...E });
  } : void 0, ie = c ? (ge) => {
    c(ge, { ...E });
  } : void 0, Q = u ? (ge) => {
    u(ge, { ...E });
  } : void 0, re = f ? (ge) => {
    f(ge, { ...E });
  } : void 0, ae = p ? (ge) => {
    p(ge, { ...E });
  } : void 0, pe = (ge) => {
    var ce;
    if (!N && _b.includes(ge.key) && V) {
      const { unselectNodesAndEdges: he, addSelectedEdges: xe } = H.getState();
      ge.key === "Escape" ? ((ce = q.current) == null || ce.blur(), he({ edges: [E] })) : xe([e]);
    }
  };
  return y.jsx("svg", { style: { zIndex: F }, children: y.jsxs("g", { className: ht([
    "react-flow__edge",
    `react-flow__edge-${A}`,
    E.className,
    S,
    {
      selected: E.selected,
      animated: E.animated,
      inactive: !V && !s,
      updating: U,
      selectable: V
    }
  ]), onClick: J, onDoubleClick: G, onContextMenu: ie, onMouseEnter: Q, onMouseMove: re, onMouseLeave: ae, onKeyDown: O ? pe : void 0, tabIndex: O ? 0 : void 0, role: E.ariaRole ?? (O ? "group" : "img"), "aria-roledescription": "edge", "data-id": e, "data-testid": `rf__edge-${e}`, "aria-label": E.ariaLabel === null ? void 0 : E.ariaLabel || `Edge from ${E.source} to ${E.target}`, "aria-describedby": O ? `${t2}-${b}` : void 0, ref: q, ...E.domAttributes, children: [!K && y.jsx(j, { id: e, source: E.source, target: E.target, type: E.type, selected: E.selected, animated: E.animated, selectable: V, deletable: E.deletable ?? !0, label: E.label, labelStyle: E.labelStyle, labelShowBg: E.labelShowBg, labelBgStyle: E.labelBgStyle, labelBgPadding: E.labelBgPadding, labelBgBorderRadius: E.labelBgBorderRadius, sourceX: B, sourceY: D, targetX: $, targetY: z, sourcePosition: T, targetPosition: R, data: E.data, style: E.style, sourceHandleId: E.sourceHandle, targetHandleId: E.targetHandle, markerStart: X, markerEnd: te, pathOptions: "pathOptions" in E ? E.pathOptions : void 0, interactionWidth: E.interactionWidth }), L && y.jsx(gI, { edge: E, isReconnectable: L, reconnectRadius: m, onReconnect: h, onReconnectStart: g, onReconnectEnd: x, sourceX: B, sourceY: D, targetX: $, targetY: z, sourcePosition: T, targetPosition: R, setUpdateHover: ee, setReconnecting: I })] }) });
}
var vI = w.memo(yI);
const xI = (e) => ({
  edgesFocusable: e.edgesFocusable,
  edgesReconnectable: e.edgesReconnectable,
  elementsSelectable: e.elementsSelectable,
  connectionMode: e.connectionMode,
  onError: e.onError
});
function R2({ defaultMarkerColor: e, onlyRenderVisibleElements: t, rfId: r, edgeTypes: i, noPanClassName: s, onReconnect: a, onEdgeContextMenu: c, onEdgeMouseEnter: u, onEdgeMouseMove: f, onEdgeMouseLeave: p, onEdgeClick: m, reconnectRadius: h, onEdgeDoubleClick: g, onReconnectStart: x, onReconnectEnd: b, disableKeyboardA11y: _ }) {
  const { edgesFocusable: S, edgesReconnectable: C, elementsSelectable: N, onError: E } = Ve(xI, it), M = rI(t);
  return y.jsxs("div", { className: "react-flow__edges", children: [y.jsx(lI, { defaultColor: e, rfId: r }), M.map((A) => y.jsx(vI, { id: A, edgesFocusable: S, edgesReconnectable: C, elementsSelectable: N, noPanClassName: s, onReconnect: a, onContextMenu: c, onMouseEnter: u, onMouseMove: f, onMouseLeave: p, onClick: m, reconnectRadius: h, onDoubleClick: g, onReconnectStart: x, onReconnectEnd: b, rfId: r, onError: E, edgeTypes: i, disableKeyboardA11y: _ }, A))] });
}
R2.displayName = "EdgeRenderer";
const wI = w.memo(R2), zv = (e) => `translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;
function bI({ children: e }) {
  const t = qe(), r = w.useRef(null), [i] = w.useState(() => t.getState().transform);
  return l2(() => {
    let s = null;
    const a = () => {
      const c = t.getState().transform;
      s && c[0] === s[0] && c[1] === s[1] && c[2] === s[2] || (s = c, r.current && (r.current.style.transform = zv(c)));
    };
    return a(), t.subscribe(a);
  }, [t]), y.jsx("div", { ref: r, className: "react-flow__viewport xyflow__viewport react-flow__container", style: { transform: zv(i) }, children: e });
}
function kI(e) {
  const t = wo(), r = w.useRef(!1);
  w.useEffect(() => {
    !r.current && t.viewportInitialized && e && (setTimeout(() => e(t), 1), r.current = !0);
  }, [e, t.viewportInitialized]);
}
const _I = (e) => {
  var t;
  return (t = e.panZoom) == null ? void 0 : t.syncViewport;
};
function SI(e) {
  const t = Ve(_I), r = qe();
  return w.useEffect(() => {
    e && (t == null || t(e), r.setState({ transform: [e.x, e.y, e.zoom] }));
  }, [e, t]), null;
}
function CI(e) {
  return e.connection.inProgress ? { ...e.connection, to: Wa(e.connection.to, e.transform) } : { ...e.connection };
}
function EI(e) {
  return CI;
}
function MI(e) {
  const t = EI();
  return Ve(t, it);
}
const NI = (e) => ({
  nodesConnectable: e.nodesConnectable,
  isValid: e.connection.isValid,
  inProgress: e.connection.inProgress,
  width: e.width,
  height: e.height
});
function PI({ containerStyle: e, style: t, type: r, component: i }) {
  const { nodesConnectable: s, width: a, height: c, isValid: u, inProgress: f } = Ve(NI, it);
  return !(a && s && f) ? null : y.jsx("svg", { style: e, width: a, height: c, className: "react-flow__connectionline react-flow__container", children: y.jsx("g", { className: ht(["react-flow__connection", Db(u)]), children: y.jsx(j2, { style: t, type: r, CustomComponent: i, isValid: u }) }) });
}
const j2 = ({ style: e, type: t = fo.Bezier, CustomComponent: r, isValid: i }) => {
  const { inProgress: s, from: a, fromNode: c, fromHandle: u, fromPosition: f, to: p, toNode: m, toHandle: h, toPosition: g, pointer: x } = MI();
  if (!s)
    return;
  if (r)
    return y.jsx(r, { connectionLineType: t, connectionLineStyle: e, fromNode: c, fromHandle: u, fromX: a.x, fromY: a.y, toX: p.x, toY: p.y, fromPosition: f, toPosition: g, connectionStatus: Db(i), toNode: m, toHandle: h, pointer: x });
  let b = "";
  const _ = {
    sourceX: a.x,
    sourceY: a.y,
    sourcePosition: f,
    targetX: p.x,
    targetY: p.y,
    targetPosition: g
  };
  switch (t) {
    case fo.Bezier:
      [b] = Gh(_);
      break;
    case fo.SimpleBezier:
      [b] = v2(_);
      break;
    case fo.Step:
      [b] = Xp({
        ..._,
        borderRadius: 0
      });
      break;
    case fo.SmoothStep:
      [b] = Xp(_);
      break;
    default:
      [b] = Fb(_);
  }
  return y.jsx("path", { d: b, fill: "none", className: "react-flow__connection-path", style: e });
};
j2.displayName = "ConnectionLine";
const RI = {};
function Ov(e = RI) {
  w.useRef(e), qe(), w.useEffect(() => {
  }, [e]);
}
function jI() {
  qe(), w.useRef(!1), w.useEffect(() => {
  }, []);
}
function I2({ nodeTypes: e, edgeTypes: t, onInit: r, onNodeClick: i, onEdgeClick: s, onNodeDoubleClick: a, onEdgeDoubleClick: c, onNodeMouseEnter: u, onNodeMouseMove: f, onNodeMouseLeave: p, onNodeContextMenu: m, onSelectionContextMenu: h, onSelectionStart: g, onSelectionEnd: x, connectionLineType: b, connectionLineStyle: _, connectionLineComponent: S, connectionLineContainerStyle: C, selectionKeyCode: N, selectionOnDrag: E, selectionMode: M, multiSelectionKeyCode: A, panActivationKeyCode: j, zoomActivationKeyCode: O, deleteKeyCode: L, onlyRenderVisibleElements: V, elementsSelectable: q, defaultViewport: U, translateExtent: ee, minZoom: K, maxZoom: I, preventScrolling: H, defaultMarkerColor: F, zoomOnScroll: B, zoomOnPinch: D, panOnScroll: $, panOnScrollSpeed: z, panOnScrollMode: T, zoomOnDoubleClick: R, panOnDrag: X, autoPanOnSelection: te, onPaneClick: J, onPaneMouseEnter: G, onPaneMouseMove: ie, onPaneMouseLeave: Q, onPaneScroll: re, onPaneContextMenu: ae, paneClickDistance: pe, nodeClickDistance: ge, onEdgeContextMenu: ce, onEdgeMouseEnter: he, onEdgeMouseMove: xe, onEdgeMouseLeave: De, reconnectRadius: je, onReconnect: Qe, onReconnectStart: _t, onReconnectEnd: at, noDragClassName: lt, noWheelClassName: Dt, noPanClassName: en, disableKeyboardA11y: tn, nodeExtent: At, rfId: Yt, viewport: Vt, onViewportChange: zt, nodesDraggable: $r }) {
  return Ov(e), Ov(t), jI(), kI(r), SI(Vt), y.jsx(Gj, { onPaneClick: J, onPaneMouseEnter: G, onPaneMouseMove: ie, onPaneMouseLeave: Q, onPaneContextMenu: ae, onPaneScroll: re, paneClickDistance: pe, deleteKeyCode: L, selectionKeyCode: N, selectionOnDrag: E, selectionMode: M, onSelectionStart: g, onSelectionEnd: x, multiSelectionKeyCode: A, panActivationKeyCode: j, zoomActivationKeyCode: O, elementsSelectable: q, zoomOnScroll: B, zoomOnPinch: D, zoomOnDoubleClick: R, panOnScroll: $, panOnScrollSpeed: z, panOnScrollMode: T, panOnDrag: X, autoPanOnSelection: te, defaultViewport: U, translateExtent: ee, minZoom: K, maxZoom: I, onSelectionContextMenu: h, preventScrolling: H, noDragClassName: lt, noWheelClassName: Dt, noPanClassName: en, disableKeyboardA11y: tn, onViewportChange: zt, isControlledViewport: !!Vt, children: y.jsxs(bI, { children: [y.jsx(wI, { edgeTypes: t, onEdgeClick: s, onEdgeDoubleClick: c, onReconnect: Qe, onReconnectStart: _t, onReconnectEnd: at, onlyRenderVisibleElements: V, onEdgeContextMenu: ce, onEdgeMouseEnter: he, onEdgeMouseMove: xe, onEdgeMouseLeave: De, reconnectRadius: je, defaultMarkerColor: F, noPanClassName: en, disableKeyboardA11y: tn, rfId: Yt }), y.jsx(PI, { style: _, type: b, component: S, containerStyle: C }), y.jsx("div", { className: "react-flow__edgelabel-renderer" }), y.jsx(nI, { nodeTypes: e, onNodeClick: i, onNodeDoubleClick: a, onNodeMouseEnter: u, onNodeMouseMove: f, onNodeMouseLeave: p, onNodeContextMenu: m, nodeClickDistance: ge, onlyRenderVisibleElements: V, noPanClassName: en, noDragClassName: lt, disableKeyboardA11y: tn, nodeExtent: At, rfId: Yt, nodesDraggable: $r }), y.jsx("div", { className: "react-flow__viewport-portal" })] }) });
}
I2.displayName = "GraphView";
const II = w.memo(I2), TI = jb(), Lv = ({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, width: s, height: a, fitView: c, fitViewOptions: u, minZoom: f = 0.5, maxZoom: p = 2, nodeOrigin: m, nodeExtent: h, zIndexMode: g = "basic" } = {}) => {
  const x = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map(), C = i ?? t ?? [], N = r ?? e ?? [], E = m ?? [0, 0], M = h ?? Ma;
  Bb(_, S, C);
  const { nodesInitialized: A } = qp(N, x, b, {
    nodeOrigin: E,
    nodeExtent: M,
    zIndexMode: g
  });
  let j = [0, 0, 1];
  if (c && s && a) {
    const O = Va(x, {
      filter: (U) => !!((U.width || U.initialWidth) && (U.height || U.initialHeight))
    }), { x: L, y: V, zoom: q } = Uh(O, s, a, f, p, (u == null ? void 0 : u.padding) ?? 0.1);
    j = [L, V, q];
  }
  return {
    rfId: "1",
    width: s ?? 0,
    height: a ?? 0,
    transform: j,
    nodes: N,
    nodesInitialized: A,
    nodeLookup: x,
    parentLookup: b,
    edges: C,
    edgeLookup: S,
    connectionLookup: _,
    onNodesChange: null,
    onEdgesChange: null,
    hasDefaultNodes: r !== void 0,
    hasDefaultEdges: i !== void 0,
    panZoom: null,
    minZoom: f,
    maxZoom: p,
    translateExtent: Ma,
    nodeExtent: M,
    nodesSelectionActive: !1,
    userSelectionActive: !1,
    userSelectionRect: null,
    connectionMode: ms.Strict,
    domNode: null,
    paneDragging: !1,
    noPanClassName: "nopan",
    nodeOrigin: E,
    nodeDragThreshold: 1,
    connectionDragThreshold: 1,
    snapGrid: [15, 15],
    snapToGrid: !1,
    nodesDraggable: !0,
    nodesConnectable: !0,
    nodesFocusable: !0,
    edgesFocusable: !0,
    edgesReconnectable: !0,
    elementsSelectable: !0,
    elevateNodesOnSelect: !0,
    elevateEdgesOnSelect: !0,
    selectNodesOnDrag: !0,
    multiSelectionActive: !1,
    fitViewQueued: c ?? !1,
    fitViewOptions: u,
    fitViewResolver: null,
    connection: { ...Cb },
    connectionClickStartHandle: null,
    connectOnClick: !0,
    ariaLiveMessage: "",
    autoPanOnConnect: !0,
    autoPanOnNodeDrag: !0,
    autoPanOnNodeFocus: !0,
    autoPanSpeed: 15,
    connectionRadius: 20,
    onError: TI,
    isValidConnection: void 0,
    onSelectionChangeHandlers: [],
    lib: "react",
    debug: !1,
    ariaLabelConfig: Sb,
    zIndexMode: g,
    defaultEdgeOptions: void 0,
    onNodesChangeMiddlewareMap: /* @__PURE__ */ new Map(),
    onEdgesChangeMiddlewareMap: /* @__PURE__ */ new Map(),
    onNodesDelete: void 0,
    onEdgesDelete: void 0,
    onDelete: void 0,
    onBeforeDelete: void 0,
    onViewportChangeStart: void 0,
    onViewportChange: void 0,
    onViewportChangeEnd: void 0,
    onNodeDragStart: void 0,
    onNodeDrag: void 0,
    onNodeDragStop: void 0,
    onSelectionDragStart: void 0,
    onSelectionDrag: void 0,
    onSelectionDragStop: void 0,
    onMoveStart: void 0,
    onMove: void 0,
    onMoveEnd: void 0,
    onConnect: void 0,
    onConnectStart: void 0,
    onConnectEnd: void 0,
    onClickConnectStart: void 0,
    onClickConnectEnd: void 0
  };
}, DI = ({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, width: s, height: a, fitView: c, fitViewOptions: u, minZoom: f, maxZoom: p, nodeOrigin: m, nodeExtent: h, zIndexMode: g }) => K5((x, b) => {
  async function _() {
    const { nodeLookup: S, panZoom: C, fitViewOptions: N, fitViewResolver: E, width: M, height: A, minZoom: j, maxZoom: O } = b();
    C && (await VR({
      nodes: S,
      width: M,
      height: A,
      panZoom: C,
      minZoom: j,
      maxZoom: O
    }, N), E == null || E.resolve(!0), x({ fitViewResolver: null }));
  }
  return {
    ...Lv({
      nodes: e,
      edges: t,
      width: s,
      height: a,
      fitView: c,
      fitViewOptions: u,
      minZoom: f,
      maxZoom: p,
      nodeOrigin: m,
      nodeExtent: h,
      defaultNodes: r,
      defaultEdges: i,
      zIndexMode: g
    }),
    setNodes: (S) => {
      const { nodeLookup: C, parentLookup: N, nodeOrigin: E, nodeExtent: M, elevateNodesOnSelect: A, fitViewQueued: j, zIndexMode: O, nodesSelectionActive: L } = b(), { nodesInitialized: V, hasSelectedNodes: q } = qp(S, C, N, {
        nodeOrigin: E,
        nodeExtent: M,
        elevateNodesOnSelect: A,
        checkEquality: !0,
        zIndexMode: O
      }), U = L && q;
      j && V ? (_(), x({
        nodes: S,
        nodesInitialized: V,
        fitViewQueued: !1,
        fitViewOptions: void 0,
        nodesSelectionActive: U
      })) : x({ nodes: S, nodesInitialized: V, nodesSelectionActive: U });
    },
    setEdges: (S) => {
      const { connectionLookup: C, edgeLookup: N } = b();
      Bb(C, N, S), x({ edges: S });
    },
    setDefaultNodesAndEdges: (S, C) => {
      if (S) {
        const { setNodes: N } = b();
        N(S), x({ hasDefaultNodes: !0 });
      }
      if (C) {
        const { setEdges: N } = b();
        N(C), x({ hasDefaultEdges: !0 });
      }
    },
    /*
     * Every node gets registered at a ResizeObserver. Whenever a node
     * changes its dimensions, this function is called to measure the
     * new dimensions and update the nodes.
     */
    updateNodeInternals: (S) => {
      const { triggerNodeChanges: C, nodeLookup: N, parentLookup: E, domNode: M, nodeOrigin: A, nodeExtent: j, debug: O, fitViewQueued: L, zIndexMode: V } = b(), { changes: q, updatedInternals: U } = f5(S, N, E, M, A, j, V);
      U && (l5(N, E, { nodeOrigin: A, nodeExtent: j, zIndexMode: V }), L ? (_(), x({ fitViewQueued: !1, fitViewOptions: void 0 })) : x({}), (q == null ? void 0 : q.length) > 0 && (O && console.log("React Flow: trigger node changes", q), C == null || C(q)));
    },
    updateNodePositions: (S, C = !1) => {
      const N = [];
      let E = [];
      const { nodeLookup: M, triggerNodeChanges: A, connection: j, updateConnection: O, onNodesChangeMiddlewareMap: L } = b();
      for (const [V, q] of S) {
        const U = M.get(V), ee = !!(U != null && U.expandParent && (U != null && U.parentId) && (q != null && q.position)), K = {
          id: V,
          type: "position",
          position: ee ? {
            x: Math.max(0, q.position.x),
            y: Math.max(0, q.position.y)
          } : q.position,
          dragging: C
        };
        if (U && j.inProgress && j.fromNode.id === U.id) {
          const I = oi(U, j.fromHandle, Re.Left, !0);
          O({ ...j, from: I });
        }
        ee && U.parentId && N.push({
          id: V,
          parentId: U.parentId,
          rect: {
            ...q.internals.positionAbsolute,
            width: q.measured.width ?? 0,
            height: q.measured.height ?? 0
          }
        }), E.push(K);
      }
      if (N.length > 0) {
        const { parentLookup: V, nodeOrigin: q } = b(), U = Zh(N, M, V, q);
        E.push(...U);
      }
      for (const V of L.values())
        E = V(E);
      A(E);
    },
    triggerNodeChanges: (S) => {
      const { onNodesChange: C, setNodes: N, nodes: E, hasDefaultNodes: M, debug: A } = b();
      if (S != null && S.length) {
        if (M) {
          const j = o2(S, E);
          N(j);
        }
        A && console.log("React Flow: trigger node changes", S), C == null || C(S);
      }
    },
    triggerEdgeChanges: (S) => {
      const { onEdgesChange: C, setEdges: N, edges: E, hasDefaultEdges: M, debug: A } = b();
      if (S != null && S.length) {
        if (M) {
          const j = i2(S, E);
          N(j);
        }
        A && console.log("React Flow: trigger edge changes", S), C == null || C(S);
      }
    },
    addSelectedNodes: (S) => {
      const { multiSelectionActive: C, edgeLookup: N, nodeLookup: E, triggerNodeChanges: M, triggerEdgeChanges: A } = b();
      if (C) {
        const j = S.map((O) => Xo(O, !0));
        M(j);
        return;
      }
      M(ns(E, /* @__PURE__ */ new Set([...S]))), A(ns(N));
    },
    addSelectedEdges: (S) => {
      const { multiSelectionActive: C, edgeLookup: N, nodeLookup: E, triggerNodeChanges: M, triggerEdgeChanges: A } = b();
      if (C) {
        const j = S.map((O) => Xo(O, !0));
        A(j);
        return;
      }
      A(ns(N, /* @__PURE__ */ new Set([...S]))), M(ns(E, /* @__PURE__ */ new Set()));
    },
    unselectNodesAndEdges: ({ nodes: S, edges: C } = {}) => {
      const { edges: N, nodes: E, nodeLookup: M, triggerNodeChanges: A, triggerEdgeChanges: j } = b(), O = S || E, L = C || N, V = [];
      for (const U of O)
        U.selected && V.push(Xo(U.id, !1));
      const q = [];
      for (const U of L)
        U.selected && q.push(Xo(U.id, !1));
      A(V), j(q);
    },
    setMinZoom: (S) => {
      const { panZoom: C, maxZoom: N } = b();
      C == null || C.setScaleExtent([S, N]), x({ minZoom: S });
    },
    setMaxZoom: (S) => {
      const { panZoom: C, minZoom: N } = b();
      C == null || C.setScaleExtent([N, S]), x({ maxZoom: S });
    },
    setTranslateExtent: (S) => {
      var C;
      (C = b().panZoom) == null || C.setTranslateExtent(S), x({ translateExtent: S });
    },
    resetSelectedElements: () => {
      const { edges: S, nodes: C, triggerNodeChanges: N, triggerEdgeChanges: E, elementsSelectable: M } = b();
      if (!M)
        return;
      const A = C.reduce((O, L) => L.selected ? [...O, Xo(L.id, !1)] : O, []), j = S.reduce((O, L) => L.selected ? [...O, Xo(L.id, !1)] : O, []);
      N(A), E(j);
    },
    setNodeExtent: (S) => {
      const { nodes: C, nodeLookup: N, parentLookup: E, nodeOrigin: M, elevateNodesOnSelect: A, nodeExtent: j, zIndexMode: O } = b();
      S[0][0] === j[0][0] && S[0][1] === j[0][1] && S[1][0] === j[1][0] && S[1][1] === j[1][1] || (qp(C, N, E, {
        nodeOrigin: M,
        nodeExtent: S,
        elevateNodesOnSelect: A,
        checkEquality: !1,
        zIndexMode: O
      }), x({ nodeExtent: S }));
    },
    panBy: (S) => {
      const { transform: C, width: N, height: E, panZoom: M, translateExtent: A } = b();
      return p5({ delta: S, panZoom: M, transform: C, translateExtent: A, width: N, height: E });
    },
    setCenter: async (S, C, N) => {
      const { width: E, height: M, maxZoom: A, panZoom: j } = b();
      if (!j)
        return !1;
      const O = typeof (N == null ? void 0 : N.zoom) < "u" ? N.zoom : A;
      return await j.setViewport({
        x: E / 2 - S * O,
        y: M / 2 - C * O,
        zoom: O
      }, { duration: N == null ? void 0 : N.duration, ease: N == null ? void 0 : N.ease, interpolate: N == null ? void 0 : N.interpolate }), !0;
    },
    cancelConnection: () => {
      x({
        connection: { ...Cb }
      });
    },
    updateConnection: (S) => {
      x({ connection: S });
    },
    reset: () => x({ ...Lv() })
  };
}, Object.is);
function T2({ initialNodes: e, initialEdges: t, defaultNodes: r, defaultEdges: i, initialWidth: s, initialHeight: a, initialMinZoom: c, initialMaxZoom: u, initialFitViewOptions: f, fitView: p, nodeOrigin: m, nodeExtent: h, zIndexMode: g, children: x }) {
  const [b] = w.useState(() => DI({
    nodes: e,
    edges: t,
    defaultNodes: r,
    defaultEdges: i,
    width: s,
    height: a,
    fitView: p,
    minZoom: c,
    maxZoom: u,
    fitViewOptions: f,
    nodeOrigin: m,
    nodeExtent: h,
    zIndexMode: g
  }));
  return y.jsx(q5, { value: b, children: y.jsx(xj, { children: y.jsx(Dj, { children: x }) }) });
}
function AI({ children: e, nodes: t, edges: r, defaultNodes: i, defaultEdges: s, width: a, height: c, fitView: u, fitViewOptions: f, minZoom: p, maxZoom: m, nodeOrigin: h, nodeExtent: g, zIndexMode: x }) {
  return w.useContext(Eu) ? y.jsx(y.Fragment, { children: e }) : y.jsx(T2, { initialNodes: t, initialEdges: r, defaultNodes: i, defaultEdges: s, initialWidth: a, initialHeight: c, fitView: u, initialFitViewOptions: f, initialMinZoom: p, initialMaxZoom: m, nodeOrigin: h, nodeExtent: g, zIndexMode: x, children: e });
}
const zI = {
  width: "100%",
  height: "100%",
  overflow: "hidden",
  position: "relative",
  zIndex: 0
};
function OI({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, className: s, nodeTypes: a, edgeTypes: c, onNodeClick: u, onEdgeClick: f, onInit: p, onMove: m, onMoveStart: h, onMoveEnd: g, onConnect: x, onConnectStart: b, onConnectEnd: _, onClickConnectStart: S, onClickConnectEnd: C, onNodeMouseEnter: N, onNodeMouseMove: E, onNodeMouseLeave: M, onNodeContextMenu: A, onNodeDoubleClick: j, onNodeDragStart: O, onNodeDrag: L, onNodeDragStop: V, onNodesDelete: q, onEdgesDelete: U, onDelete: ee, onSelectionChange: K, onSelectionDragStart: I, onSelectionDrag: H, onSelectionDragStop: F, onSelectionContextMenu: B, onSelectionStart: D, onSelectionEnd: $, onBeforeDelete: z, connectionMode: T, connectionLineType: R = fo.Bezier, connectionLineStyle: X, connectionLineComponent: te, connectionLineContainerStyle: J, deleteKeyCode: G = "Backspace", selectionKeyCode: ie = "Shift", selectionOnDrag: Q = !1, selectionMode: re = Na.Full, panActivationKeyCode: ae = "Space", multiSelectionKeyCode: pe = Ra() ? "Meta" : "Control", zoomActivationKeyCode: ge = Ra() ? "Meta" : "Control", snapToGrid: ce, snapGrid: he, onlyRenderVisibleElements: xe = !1, selectNodesOnDrag: De, nodesDraggable: je, autoPanOnNodeFocus: Qe, nodesConnectable: _t, nodesFocusable: at, nodeOrigin: lt = n2, edgesFocusable: Dt, edgesReconnectable: en, elementsSelectable: tn = !0, defaultViewport: At = cj, minZoom: Yt = 0.5, maxZoom: Vt = 2, translateExtent: zt = Ma, preventScrolling: $r = !0, nodeExtent: mn, defaultMarkerColor: nn = "#b1b1b7", zoomOnScroll: dr = !0, zoomOnPinch: Co = !0, panOnScroll: Eo = !1, panOnScrollSpeed: yi = 0.5, panOnScrollMode: le = Zo.Free, zoomOnDoubleClick: ve = !0, panOnDrag: be = !0, onPaneClick: Ne, onPaneMouseEnter: ze, onPaneMouseMove: $e, onPaneMouseLeave: Pt, onPaneScroll: gn, onPaneContextMenu: yn, paneClickDistance: Rn = 1, nodeClickDistance: Yn = 0, children: Ot, onReconnect: vn, onReconnectStart: Mo, onReconnectEnd: mt, onEdgeContextMenu: No, onEdgeDoubleClick: Po, onEdgeMouseEnter: ed, onEdgeMouseMove: Ro, onEdgeMouseLeave: vi, reconnectRadius: xi = 10, onNodesChange: Ns, onEdgesChange: td, noDragClassName: nd = "nodrag", noWheelClassName: rd = "nowheel", noPanClassName: Gn = "nopan", fitView: Ps, fitViewOptions: Rs, connectOnClick: od, attributionPosition: rl, proOptions: ol, defaultEdgeOptions: il, elevateNodesOnSelect: sl = !0, elevateEdgesOnSelect: id = !1, disableKeyboardA11y: al = !1, autoPanOnConnect: nt, autoPanOnNodeDrag: sd, autoPanOnSelection: js = !0, autoPanSpeed: ll, connectionRadius: wi, isValidConnection: ad, onError: cl, style: bi, id: rn, nodeDragThreshold: ld, connectionDragThreshold: on, viewport: cd, onViewportChange: ud, width: dd, height: ki, colorMode: _i = "light", debug: jo, onScroll: fr, ariaLabelConfig: fd, zIndexMode: ul = "basic", ...Is }, dl) {
  const Io = rn || "1", To = pj(_i), pd = w.useCallback((Si) => {
    Si.currentTarget.scrollTo({ top: 0, left: 0, behavior: "instant" }), fr == null || fr(Si);
  }, [fr]);
  return y.jsx("div", { "data-testid": "rf__wrapper", ...Is, onScroll: pd, style: { ...bi, ...zI }, ref: dl, className: ht(["react-flow", s, To]), id: rn, role: "application", children: y.jsxs(AI, { nodes: e, edges: t, width: dd, height: ki, fitView: Ps, fitViewOptions: Rs, minZoom: Yt, maxZoom: Vt, nodeOrigin: lt, nodeExtent: mn, zIndexMode: ul, children: [y.jsx(fj, { nodes: e, edges: t, defaultNodes: r, defaultEdges: i, onConnect: x, onConnectStart: b, onConnectEnd: _, onClickConnectStart: S, onClickConnectEnd: C, nodesDraggable: je, autoPanOnNodeFocus: Qe, nodesConnectable: _t, nodesFocusable: at, edgesFocusable: Dt, edgesReconnectable: en, elementsSelectable: tn, elevateNodesOnSelect: sl, elevateEdgesOnSelect: id, minZoom: Yt, maxZoom: Vt, nodeExtent: mn, onNodesChange: Ns, onEdgesChange: td, snapToGrid: ce, snapGrid: he, connectionMode: T, translateExtent: zt, connectOnClick: od, defaultEdgeOptions: il, fitView: Ps, fitViewOptions: Rs, onNodesDelete: q, onEdgesDelete: U, onDelete: ee, onNodeDragStart: O, onNodeDrag: L, onNodeDragStop: V, onSelectionDrag: H, onSelectionDragStart: I, onSelectionDragStop: F, onMove: m, onMoveStart: h, onMoveEnd: g, noPanClassName: Gn, nodeOrigin: lt, rfId: Io, autoPanOnConnect: nt, autoPanOnNodeDrag: sd, autoPanSpeed: ll, onError: cl, connectionRadius: wi, isValidConnection: ad, selectNodesOnDrag: De, nodeDragThreshold: ld, connectionDragThreshold: on, onBeforeDelete: z, debug: jo, ariaLabelConfig: fd, zIndexMode: ul }), y.jsx(II, { onInit: p, onNodeClick: u, onEdgeClick: f, onNodeMouseEnter: N, onNodeMouseMove: E, onNodeMouseLeave: M, onNodeContextMenu: A, onNodeDoubleClick: j, nodeTypes: a, edgeTypes: c, connectionLineType: R, connectionLineStyle: X, connectionLineComponent: te, connectionLineContainerStyle: J, selectionKeyCode: ie, selectionOnDrag: Q, selectionMode: re, deleteKeyCode: G, multiSelectionKeyCode: pe, panActivationKeyCode: ae, zoomActivationKeyCode: ge, onlyRenderVisibleElements: xe, defaultViewport: At, translateExtent: zt, minZoom: Yt, maxZoom: Vt, preventScrolling: $r, zoomOnScroll: dr, zoomOnPinch: Co, zoomOnDoubleClick: ve, panOnScroll: Eo, panOnScrollSpeed: yi, panOnScrollMode: le, panOnDrag: be, autoPanOnSelection: js, onPaneClick: Ne, onPaneMouseEnter: ze, onPaneMouseMove: $e, onPaneMouseLeave: Pt, onPaneScroll: gn, onPaneContextMenu: yn, paneClickDistance: Rn, nodeClickDistance: Yn, onSelectionContextMenu: B, onSelectionStart: D, onSelectionEnd: $, onReconnect: vn, onReconnectStart: Mo, onReconnectEnd: mt, onEdgeContextMenu: No, onEdgeDoubleClick: Po, onEdgeMouseEnter: ed, onEdgeMouseMove: Ro, onEdgeMouseLeave: vi, reconnectRadius: xi, defaultMarkerColor: nn, noDragClassName: nd, noWheelClassName: rd, noPanClassName: Gn, rfId: Io, disableKeyboardA11y: al, nodeExtent: mn, viewport: cd, onViewportChange: ud, nodesDraggable: je }), y.jsx(lj, { onSelectionChange: K }), Ot, y.jsx(rj, { proOptions: ol, position: rl }), y.jsx(nj, { rfId: Io, disableKeyboardA11y: al })] }) });
}
var LI = a2(OI);
const $I = (e) => {
  var t;
  return (t = e.domNode) == null ? void 0 : t.querySelector(".react-flow__edgelabel-renderer");
};
function FI({ children: e }) {
  const t = Ve($I);
  return t ? bs.createPortal(e, t) : null;
}
function HI() {
  const e = qe();
  return w.useCallback((t) => {
    const { domNode: r, updateNodeInternals: i } = e.getState(), s = Array.isArray(t) ? t : [t], a = /* @__PURE__ */ new Map();
    s.forEach((c) => {
      const u = r == null ? void 0 : r.querySelector(`.react-flow__node[data-id="${c}"]`);
      u && a.set(c, { id: c, nodeElement: u, force: !0 });
    }), requestAnimationFrame(() => i(a, { triggerFitView: !1 }));
  }, []);
}
function VI(e) {
  const [t, r] = w.useState(e), i = w.useCallback((s) => r((a) => o2(s, a)), []);
  return [t, r, i];
}
function BI(e) {
  const [t, r] = w.useState(e), i = w.useCallback((s) => r((a) => i2(s, a)), []);
  return [t, r, i];
}
function WI({ dimensions: e, lineWidth: t, variant: r, className: i }) {
  return y.jsx("path", { strokeWidth: t, d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`, className: ht(["react-flow__background-pattern", r, i]) });
}
function UI({ radius: e, className: t }) {
  return y.jsx("circle", { cx: e, cy: e, r: e, className: ht(["react-flow__background-pattern", "dots", t]) });
}
var Nr;
(function(e) {
  e.Lines = "lines", e.Dots = "dots", e.Cross = "cross";
})(Nr || (Nr = {}));
const YI = {
  [Nr.Dots]: 1,
  [Nr.Lines]: 1,
  [Nr.Cross]: 6
}, GI = (e) => ({ transform: e.transform, patternId: `pattern-${e.rfId}` });
function D2({
  id: e,
  variant: t = Nr.Dots,
  // only used for dots and cross
  gap: r = 20,
  // only used for lines and cross
  size: i,
  lineWidth: s = 1,
  offset: a = 0,
  color: c,
  bgColor: u,
  style: f,
  className: p,
  patternClassName: m
}) {
  const h = w.useRef(null), { transform: g, patternId: x } = Ve(GI, it), b = i || YI[t], _ = t === Nr.Dots, S = t === Nr.Cross, C = Array.isArray(r) ? r : [r, r], N = [C[0] * g[2] || 1, C[1] * g[2] || 1], E = b * g[2], M = Array.isArray(a) ? a : [a, a], A = S ? [E, E] : N, j = [
    M[0] * g[2] + A[0] / 2,
    M[1] * g[2] + A[1] / 2
  ], O = `${x}${e || ""}`;
  return y.jsxs("svg", { className: ht(["react-flow__background", p]), style: {
    ...f,
    ...Nu,
    "--xy-background-color-props": u,
    "--xy-background-pattern-color-props": c
  }, ref: h, "data-testid": "rf__background", children: [y.jsx("pattern", { id: O, x: g[0] % N[0], y: g[1] % N[1], width: N[0], height: N[1], patternUnits: "userSpaceOnUse", patternTransform: `translate(-${j[0]},-${j[1]})`, children: _ ? y.jsx(UI, { radius: E / 2, className: m }) : y.jsx(WI, { dimensions: A, lineWidth: s, variant: t, className: m }) }), y.jsx("rect", { x: "0", y: "0", width: "100%", height: "100%", fill: `url(#${O})` })] });
}
D2.displayName = "Background";
const XI = w.memo(D2);
function KI() {
  return y.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 32", children: y.jsx("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }) });
}
function qI() {
  return y.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 5", children: y.jsx("path", { d: "M0 0h32v4.2H0z" }) });
}
function QI() {
  return y.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 30", children: y.jsx("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }) });
}
function ZI() {
  return y.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: y.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }) });
}
function JI() {
  return y.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: y.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z" }) });
}
function kc({ children: e, className: t, ...r }) {
  return y.jsx("button", { type: "button", className: ht(["react-flow__controls-button", t]), ...r, children: e });
}
const e3 = (e) => ({
  isInteractive: e.nodesDraggable || e.nodesConnectable || e.elementsSelectable,
  minZoomReached: e.transform[2] <= e.minZoom,
  maxZoomReached: e.transform[2] >= e.maxZoom,
  ariaLabelConfig: e.ariaLabelConfig
});
function A2({ style: e, showZoom: t = !0, showFitView: r = !0, showInteractive: i = !0, fitViewOptions: s, onZoomIn: a, onZoomOut: c, onFitView: u, onInteractiveChange: f, className: p, children: m, position: h = "bottom-left", orientation: g = "vertical", "aria-label": x }) {
  const b = qe(), { isInteractive: _, minZoomReached: S, maxZoomReached: C, ariaLabelConfig: N } = Ve(e3, it), { zoomIn: E, zoomOut: M, fitView: A } = wo(), j = () => {
    E(), a == null || a();
  }, O = () => {
    M(), c == null || c();
  }, L = () => {
    A(s), u == null || u();
  }, V = () => {
    b.setState({
      nodesDraggable: !_,
      nodesConnectable: !_,
      elementsSelectable: !_
    }), f == null || f(!_);
  }, q = g === "horizontal" ? "horizontal" : "vertical";
  return y.jsxs(Mu, { className: ht(["react-flow__controls", q, p]), position: h, style: e, "data-testid": "rf__controls", "aria-label": x ?? N["controls.ariaLabel"], children: [t && y.jsxs(y.Fragment, { children: [y.jsx(kc, { onClick: j, className: "react-flow__controls-zoomin", title: N["controls.zoomIn.ariaLabel"], "aria-label": N["controls.zoomIn.ariaLabel"], disabled: C, children: y.jsx(KI, {}) }), y.jsx(kc, { onClick: O, className: "react-flow__controls-zoomout", title: N["controls.zoomOut.ariaLabel"], "aria-label": N["controls.zoomOut.ariaLabel"], disabled: S, children: y.jsx(qI, {}) })] }), r && y.jsx(kc, { className: "react-flow__controls-fitview", onClick: L, title: N["controls.fitView.ariaLabel"], "aria-label": N["controls.fitView.ariaLabel"], children: y.jsx(QI, {}) }), i && y.jsx(kc, { className: "react-flow__controls-interactive", onClick: V, title: N["controls.interactive.ariaLabel"], "aria-label": N["controls.interactive.ariaLabel"], children: _ ? y.jsx(JI, {}) : y.jsx(ZI, {}) }), m] });
}
A2.displayName = "Controls";
const t3 = w.memo(A2);
function n3({ id: e, x: t, y: r, width: i, height: s, style: a, color: c, strokeColor: u, strokeWidth: f, className: p, borderRadius: m, shapeRendering: h, selected: g, onClick: x }) {
  const { background: b, backgroundColor: _ } = a || {}, S = c || b || _;
  return y.jsx("rect", { className: ht(["react-flow__minimap-node", { selected: g }, p]), x: t, y: r, rx: m, ry: m, width: i, height: s, style: {
    fill: S,
    stroke: u,
    strokeWidth: f
  }, shapeRendering: h, onClick: x ? (C) => x(C, e) : void 0 });
}
const r3 = w.memo(n3), o3 = (e) => e.nodes.map((t) => t.id), hp = (e) => e instanceof Function ? e : () => e;
function i3({
  nodeStrokeColor: e,
  nodeColor: t,
  nodeClassName: r = "",
  nodeBorderRadius: i = 5,
  nodeStrokeWidth: s,
  /*
   * We need to rename the prop to be `CapitalCase` so that JSX will render it as
   * a component properly.
   */
  nodeComponent: a = r3,
  onClick: c
}) {
  const u = Ve(o3, it), f = hp(t), p = hp(e), m = hp(r), h = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision";
  return y.jsx(y.Fragment, { children: u.map((g) => (
    /*
     * The split of responsibilities between MiniMapNodes and
     * NodeComponentWrapper may appear weird. However, it’s designed to
     * minimize the cost of updates when individual nodes change.
     *
     * For more details, see a similar commit in `NodeRenderer/index.tsx`.
     */
    y.jsx(a3, { id: g, nodeColorFunc: f, nodeStrokeColorFunc: p, nodeClassNameFunc: m, nodeBorderRadius: i, nodeStrokeWidth: s, NodeComponent: a, onClick: c, shapeRendering: h }, g)
  )) });
}
function s3({ id: e, nodeColorFunc: t, nodeStrokeColorFunc: r, nodeClassNameFunc: i, nodeBorderRadius: s, nodeStrokeWidth: a, shapeRendering: c, NodeComponent: u, onClick: f }) {
  const { node: p, x: m, y: h, width: g, height: x } = Ve((b) => {
    const _ = b.nodeLookup.get(e);
    if (!_)
      return { node: void 0, x: 0, y: 0, width: 0, height: 0 };
    const S = _.internals.userNode, { x: C, y: N } = _.internals.positionAbsolute, { width: E, height: M } = Un(S);
    return {
      node: S,
      x: C,
      y: N,
      width: E,
      height: M
    };
  }, it);
  return !p || p.hidden || !Ib(p) ? null : y.jsx(u, { x: m, y: h, width: g, height: x, style: p.style, selected: !!p.selected, className: i(p), color: t(p), borderRadius: s, strokeColor: r(p), strokeWidth: a, shapeRendering: c, onClick: f, id: p.id });
}
const a3 = w.memo(s3);
var l3 = w.memo(i3);
const c3 = 200, u3 = 150, d3 = (e) => !e.hidden, f3 = (e) => {
  const t = {
    x: -e.transform[0] / e.transform[2],
    y: -e.transform[1] / e.transform[2],
    width: e.width / e.transform[2],
    height: e.height / e.transform[2]
  };
  let r = !1;
  for (const i of e.nodeLookup.values())
    if (!i.hidden) {
      r = !0;
      break;
    }
  return {
    viewBB: t,
    boundingRect: r ? Pb(Va(e.nodeLookup, { filter: d3 }), t) : t,
    rfId: e.rfId,
    panZoom: e.panZoom,
    translateExtent: e.translateExtent,
    flowWidth: e.width,
    flowHeight: e.height,
    ariaLabelConfig: e.ariaLabelConfig
  };
}, $v = (e, t) => e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height, p3 = (e, t) => $v(e.viewBB, t.viewBB) && $v(e.boundingRect, t.boundingRect) && e.rfId === t.rfId && e.panZoom === t.panZoom && e.translateExtent === t.translateExtent && e.flowWidth === t.flowWidth && e.flowHeight === t.flowHeight && e.ariaLabelConfig === t.ariaLabelConfig, h3 = "react-flow__minimap-desc";
function z2({
  style: e,
  className: t,
  nodeStrokeColor: r,
  nodeColor: i,
  nodeClassName: s = "",
  nodeBorderRadius: a = 5,
  nodeStrokeWidth: c,
  /*
   * We need to rename the prop to be `CapitalCase` so that JSX will render it as
   * a component properly.
   */
  nodeComponent: u,
  bgColor: f,
  maskColor: p,
  maskStrokeColor: m,
  maskStrokeWidth: h,
  position: g = "bottom-right",
  onClick: x,
  onNodeClick: b,
  pannable: _ = !1,
  zoomable: S = !1,
  ariaLabel: C,
  inversePan: N,
  zoomStep: E = 1,
  offsetScale: M = 5
}) {
  const A = qe(), j = w.useRef(null), { boundingRect: O, panZoom: L, viewBB: V, rfId: q, translateExtent: U, flowWidth: ee, flowHeight: K, ariaLabelConfig: I } = Ve(f3, p3), H = (e == null ? void 0 : e.width) ?? c3, F = (e == null ? void 0 : e.height) ?? u3, B = O.width / H, D = O.height / F, $ = Math.max(B, D), z = $ * H, T = $ * F, R = M * $, X = O.x - (z - O.width) / 2 - R, te = O.y - (T - O.height) / 2 - R, J = z + R * 2, G = T + R * 2, ie = `${h3}-${q}`, Q = w.useRef(0), re = w.useRef();
  Q.current = $, w.useEffect(() => {
    const he = A.getState().panZoom;
    if (j.current && he)
      return re.current = k5({
        domNode: j.current,
        panZoom: he,
        getTransform: () => A.getState().transform,
        getViewScale: () => Q.current
      }), () => {
        var xe;
        (xe = re.current) == null || xe.destroy();
      };
  }, [L]), w.useEffect(() => {
    var he;
    (he = re.current) == null || he.update({
      translateExtent: U,
      width: ee,
      height: K,
      inversePan: N,
      pannable: _,
      zoomStep: E,
      zoomable: S
    });
  }, [_, S, N, E, U, ee, K]);
  const ae = x ? (he) => {
    var je;
    const [xe, De] = ((je = re.current) == null ? void 0 : je.pointer(he)) || [0, 0];
    x(he, { x: xe, y: De });
  } : void 0, pe = w.useCallback((he, xe) => {
    const De = A.getState().nodeLookup.get(xe).internals.userNode;
    b == null || b(he, De);
  }, [b]), ge = b ? pe : void 0, ce = C ?? I["minimap.ariaLabel"];
  return y.jsx(Mu, { position: g, style: {
    ...e,
    "--xy-minimap-background-color-props": typeof f == "string" ? f : void 0,
    "--xy-minimap-mask-background-color-props": typeof p == "string" ? p : void 0,
    "--xy-minimap-mask-stroke-color-props": typeof m == "string" ? m : void 0,
    "--xy-minimap-mask-stroke-width-props": typeof h == "number" ? h * $ : void 0,
    "--xy-minimap-node-background-color-props": typeof i == "string" ? i : void 0,
    "--xy-minimap-node-stroke-color-props": typeof r == "string" ? r : void 0,
    "--xy-minimap-node-stroke-width-props": typeof c == "number" ? c : void 0
  }, className: ht(["react-flow__minimap", t]), "data-testid": "rf__minimap", children: y.jsxs("svg", { width: H, height: F, viewBox: `${X} ${te} ${J} ${G}`, className: "react-flow__minimap-svg", role: "img", "aria-labelledby": ie, ref: j, onClick: ae, children: [ce && y.jsx("title", { id: ie, children: ce }), y.jsx(l3, { onClick: ge, nodeColor: i, nodeStrokeColor: r, nodeBorderRadius: a, nodeClassName: s, nodeStrokeWidth: c, nodeComponent: u }), y.jsx("path", { className: "react-flow__minimap-mask", d: `M${X - R},${te - R}h${J + R * 2}v${G + R * 2}h${-J - R * 2}z
        M${V.x},${V.y}h${V.width}v${V.height}h${-V.width}z`, fillRule: "evenodd", pointerEvents: "none" })] }) });
}
z2.displayName = "MiniMap";
const m3 = w.memo(z2), g3 = (e) => (t) => e ? `${Math.max(1 / t.transform[2], 1)}` : void 0, y3 = {
  [ii.Line]: "right",
  [ii.Handle]: "bottom-right"
};
function v3({ nodeId: e, position: t, variant: r = ii.Handle, className: i, style: s = void 0, children: a, color: c, minWidth: u = 10, minHeight: f = 10, maxWidth: p = Number.MAX_VALUE, maxHeight: m = Number.MAX_VALUE, keepAspectRatio: h = !1, resizeDirection: g, autoScale: x = !0, shouldResize: b, onResizeStart: _, onResize: S, onResizeEnd: C }) {
  const N = f2(), E = typeof e == "string" ? e : N, M = qe(), A = w.useRef(null), j = r === ii.Handle, O = Ve(w.useCallback(g3(j && x), [j, x]), it), L = w.useRef(null), V = t ?? y3[r];
  w.useEffect(() => {
    if (!(!A.current || !E))
      return L.current || (L.current = O5({
        domNode: A.current,
        nodeId: E,
        getStoreItems: () => {
          const { nodeLookup: U, transform: ee, snapGrid: K, snapToGrid: I, nodeOrigin: H, domNode: F } = M.getState();
          return {
            nodeLookup: U,
            transform: ee,
            snapGrid: K,
            snapToGrid: I,
            nodeOrigin: H,
            paneDomNode: F
          };
        },
        onChange: (U, ee) => {
          const { triggerNodeChanges: K, nodeLookup: I, parentLookup: H, nodeOrigin: F } = M.getState(), B = [], D = { x: U.x, y: U.y }, $ = I.get(E);
          if ($ && $.expandParent && $.parentId) {
            const z = $.origin ?? F, T = U.width ?? $.measured.width ?? 0, R = U.height ?? $.measured.height ?? 0, X = {
              id: $.id,
              parentId: $.parentId,
              rect: {
                width: T,
                height: R,
                ...Tb({
                  x: U.x ?? $.position.x,
                  y: U.y ?? $.position.y
                }, { width: T, height: R }, $.parentId, I, z)
              }
            }, te = Zh([X], I, H, F);
            B.push(...te), D.x = U.x ? Math.max(z[0] * T, U.x) : void 0, D.y = U.y ? Math.max(z[1] * R, U.y) : void 0;
          }
          if (D.x !== void 0 && D.y !== void 0) {
            const z = {
              id: E,
              type: "position",
              position: { ...D }
            };
            B.push(z);
          }
          if (U.width !== void 0 && U.height !== void 0) {
            const T = {
              id: E,
              type: "dimensions",
              resizing: !0,
              setAttributes: g ? g === "horizontal" ? "width" : "height" : !0,
              dimensions: {
                width: U.width,
                height: U.height
              }
            };
            B.push(T);
          }
          for (const z of ee) {
            const T = {
              ...z,
              type: "position"
            };
            B.push(T);
          }
          K(B);
        },
        onEnd: ({ width: U, height: ee }) => {
          const K = {
            id: E,
            type: "dimensions",
            resizing: !1,
            dimensions: {
              width: U,
              height: ee
            }
          };
          M.getState().triggerNodeChanges([K]);
        }
      })), L.current.update({
        controlPosition: V,
        boundaries: {
          minWidth: u,
          minHeight: f,
          maxWidth: p,
          maxHeight: m
        },
        keepAspectRatio: h,
        resizeDirection: g,
        onResizeStart: _,
        onResize: S,
        onResizeEnd: C,
        shouldResize: b
      }), () => {
        var U;
        (U = L.current) == null || U.destroy();
      };
  }, [
    V,
    u,
    f,
    p,
    m,
    h,
    _,
    S,
    C,
    b
  ]);
  const q = V.split("-");
  return y.jsx("div", { className: ht(["react-flow__resize-control", "nodrag", ...q, r, i]), ref: A, style: {
    ...s,
    scale: O,
    ...c && { [j ? "backgroundColor" : "borderColor"]: c }
  }, children: a });
}
const Fv = w.memo(v3);
function x3({ nodeId: e, isVisible: t = !0, handleClassName: r, handleStyle: i, lineClassName: s, lineStyle: a, color: c, minWidth: u = 10, minHeight: f = 10, maxWidth: p = Number.MAX_VALUE, maxHeight: m = Number.MAX_VALUE, keepAspectRatio: h = !1, autoScale: g = !0, shouldResize: x, onResizeStart: b, onResize: _, onResizeEnd: S }) {
  return t ? y.jsxs(y.Fragment, { children: [I5.map((C) => y.jsx(Fv, { className: s, style: a, nodeId: e, position: C, variant: ii.Line, color: c, minWidth: u, minHeight: f, maxWidth: p, maxHeight: m, onResizeStart: b, keepAspectRatio: h, autoScale: g, shouldResize: x, onResize: _, onResizeEnd: S }, C)), j5.map((C) => y.jsx(Fv, { className: r, style: i, nodeId: e, position: C, color: c, minWidth: u, minHeight: f, maxWidth: p, maxHeight: m, onResizeStart: b, keepAspectRatio: h, autoScale: g, shouldResize: x, onResize: _, onResizeEnd: S }, C))] }) : null;
}
function O2(e) {
  var t, r, i = "";
  if (typeof e == "string" || typeof e == "number") i += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = O2(e[t])) && (i && (i += " "), i += r);
  } else for (r in e) e[r] && (i && (i += " "), i += r);
  return i;
}
function L2() {
  for (var e, t, r = 0, i = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = O2(e)) && (i && (i += " "), i += t);
  return i;
}
const w3 = (e, t) => {
  const r = new Array(e.length + t.length);
  for (let i = 0; i < e.length; i++)
    r[i] = e[i];
  for (let i = 0; i < t.length; i++)
    r[e.length + i] = t[i];
  return r;
}, b3 = (e, t) => ({
  classGroupId: e,
  validator: t
}), $2 = (e = /* @__PURE__ */ new Map(), t = null, r) => ({
  nextPart: e,
  validators: t,
  classGroupId: r
}), au = "-", Hv = [], k3 = "arbitrary..", _3 = (e) => {
  const t = C3(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: i
  } = e;
  return {
    getClassGroupId: (c) => {
      if (c.startsWith("[") && c.endsWith("]"))
        return S3(c);
      const u = c.split(au), f = u[0] === "" && u.length > 1 ? 1 : 0;
      return F2(u, f, t);
    },
    getConflictingClassGroupIds: (c, u) => {
      if (u) {
        const f = i[c], p = r[c];
        return f ? p ? w3(p, f) : f : p || Hv;
      }
      return r[c] || Hv;
    }
  };
}, F2 = (e, t, r) => {
  if (e.length - t === 0)
    return r.classGroupId;
  const s = e[t], a = r.nextPart.get(s);
  if (a) {
    const p = F2(e, t + 1, a);
    if (p) return p;
  }
  const c = r.validators;
  if (c === null)
    return;
  const u = t === 0 ? e.join(au) : e.slice(t).join(au), f = c.length;
  for (let p = 0; p < f; p++) {
    const m = c[p];
    if (m.validator(u))
      return m.classGroupId;
  }
}, S3 = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const t = e.slice(1, -1), r = t.indexOf(":"), i = t.slice(0, r);
  return i ? k3 + i : void 0;
})(), C3 = (e) => {
  const {
    theme: t,
    classGroups: r
  } = e;
  return E3(r, t);
}, E3 = (e, t) => {
  const r = $2();
  for (const i in e) {
    const s = e[i];
    em(s, r, i, t);
  }
  return r;
}, em = (e, t, r, i) => {
  const s = e.length;
  for (let a = 0; a < s; a++) {
    const c = e[a];
    M3(c, t, r, i);
  }
}, M3 = (e, t, r, i) => {
  if (typeof e == "string") {
    N3(e, t, r);
    return;
  }
  if (typeof e == "function") {
    P3(e, t, r, i);
    return;
  }
  R3(e, t, r, i);
}, N3 = (e, t, r) => {
  const i = e === "" ? t : H2(t, e);
  i.classGroupId = r;
}, P3 = (e, t, r, i) => {
  if (j3(e)) {
    em(e(i), t, r, i);
    return;
  }
  t.validators === null && (t.validators = []), t.validators.push(b3(r, e));
}, R3 = (e, t, r, i) => {
  const s = Object.entries(e), a = s.length;
  for (let c = 0; c < a; c++) {
    const [u, f] = s[c];
    em(f, H2(t, u), r, i);
  }
}, H2 = (e, t) => {
  let r = e;
  const i = t.split(au), s = i.length;
  for (let a = 0; a < s; a++) {
    const c = i[a];
    let u = r.nextPart.get(c);
    u || (u = $2(), r.nextPart.set(c, u)), r = u;
  }
  return r;
}, j3 = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, I3 = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, r = /* @__PURE__ */ Object.create(null), i = /* @__PURE__ */ Object.create(null);
  const s = (a, c) => {
    r[a] = c, t++, t > e && (t = 0, i = r, r = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(a) {
      let c = r[a];
      if (c !== void 0)
        return c;
      if ((c = i[a]) !== void 0)
        return s(a, c), c;
    },
    set(a, c) {
      a in r ? r[a] = c : s(a, c);
    }
  };
}, xa = "!", Vv = ":", T3 = [], Bv = (e, t, r, i, s) => ({
  modifiers: e,
  hasImportantModifier: t,
  baseClassName: r,
  maybePostfixModifierPosition: i,
  isExternal: s
}), D3 = (e) => {
  const {
    prefix: t,
    experimentalParseClassName: r
  } = e;
  let i = (s) => {
    const a = [];
    let c = 0, u = 0, f = 0, p;
    const m = s.length;
    for (let S = 0; S < m; S++) {
      const C = s[S];
      if (c === 0 && u === 0) {
        if (C === Vv) {
          a.push(s.slice(f, S)), f = S + 1;
          continue;
        }
        if (C === "/") {
          p = S;
          continue;
        }
      }
      if (C === "[") c++;
      else if (C === "]") c--;
      else if (C === "(") u++;
      else if (C === ")") u--;
      else if (C === "\\") S++;
      else if (C === '"' || C === "'")
        for (; ++S < m; ) {
          const N = s[S];
          if (N === "\\") S++;
          else if (N === C) break;
        }
    }
    const h = a.length === 0 ? s : s.slice(f);
    let g = h, x = !1;
    h.endsWith(xa) ? (g = h.slice(0, -1), x = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      h.startsWith(xa) && (g = h.slice(1), x = !0)
    );
    const b = x && h.startsWith(xa) ? xa.length : 0, _ = p && p > f ? p - f - b : void 0;
    return Bv(a, x, g, _);
  };
  if (t) {
    const s = t + Vv, a = i;
    i = (c) => c.startsWith(s) ? a(c.slice(s.length)) : Bv(T3, !1, c, void 0, !0);
  }
  if (r) {
    const s = i;
    i = (a) => r({
      className: a,
      parseClassName: s
    });
  }
  return i;
}, A3 = (e) => {
  const t = /* @__PURE__ */ new Map();
  return e.orderSensitiveModifiers.forEach((r, i) => {
    t.set(r, 1e6 + i);
  }), (r) => {
    const i = [];
    let s = [];
    for (let a = 0; a < r.length; a++) {
      const c = r[a], u = c[0] === "[", f = t.has(c);
      u || f ? (s.length > 0 && (s.sort(), i.push(...s), s = []), i.push(c)) : s.push(c);
    }
    return s.length > 0 && (s.sort(), i.push(...s)), i;
  };
}, z3 = (e) => ({
  cache: I3(e.cacheSize),
  parseClassName: D3(e),
  sortModifiers: A3(e),
  postfixLookupClassGroupIds: O3(e),
  ..._3(e)
}), O3 = (e) => {
  const t = /* @__PURE__ */ Object.create(null), r = e.postfixLookupClassGroups;
  if (r)
    for (let i = 0; i < r.length; i++)
      t[r[i]] = !0;
  return t;
}, L3 = /\s+/, $3 = (e, t) => {
  const {
    parseClassName: r,
    getClassGroupId: i,
    getConflictingClassGroupIds: s,
    sortModifiers: a,
    postfixLookupClassGroupIds: c
  } = t, u = [], f = e.trim().split(L3);
  let p = "";
  for (let m = f.length - 1; m >= 0; m -= 1) {
    const h = f[m], {
      isExternal: g,
      modifiers: x,
      hasImportantModifier: b,
      baseClassName: _,
      maybePostfixModifierPosition: S
    } = r(h);
    if (g) {
      p = h + (p.length > 0 ? " " + p : p);
      continue;
    }
    let C = !!S, N;
    if (C) {
      const O = _.substring(0, S);
      N = i(O);
      const L = N && c[N] ? i(_) : void 0;
      L && L !== N && (N = L, C = !1);
    } else
      N = i(_);
    if (!N) {
      if (!C) {
        p = h + (p.length > 0 ? " " + p : p);
        continue;
      }
      if (N = i(_), !N) {
        p = h + (p.length > 0 ? " " + p : p);
        continue;
      }
      C = !1;
    }
    const E = x.length === 0 ? "" : x.length === 1 ? x[0] : a(x).join(":"), M = b ? E + xa : E, A = M + N;
    if (u.indexOf(A) > -1)
      continue;
    u.push(A);
    const j = s(N, C);
    for (let O = 0; O < j.length; ++O) {
      const L = j[O];
      u.push(M + L);
    }
    p = h + (p.length > 0 ? " " + p : p);
  }
  return p;
}, F3 = (...e) => {
  let t = 0, r, i, s = "";
  for (; t < e.length; )
    (r = e[t++]) && (i = V2(r)) && (s && (s += " "), s += i);
  return s;
}, V2 = (e) => {
  if (typeof e == "string")
    return e;
  let t, r = "";
  for (let i = 0; i < e.length; i++)
    e[i] && (t = V2(e[i])) && (r && (r += " "), r += t);
  return r;
}, H3 = (e, ...t) => {
  let r, i, s, a;
  const c = (f) => {
    const p = t.reduce((m, h) => h(m), e());
    return r = z3(p), i = r.cache.get, s = r.cache.set, a = u, u(f);
  }, u = (f) => {
    const p = i(f);
    if (p)
      return p;
    const m = $3(f, r);
    return s(f, m), m;
  };
  return a = c, (...f) => a(F3(...f));
}, V3 = [], vt = (e) => {
  const t = (r) => r[e] || V3;
  return t.isThemeGetter = !0, t.themeKey = e, t;
}, B2 = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, W2 = /^\((?:(\w[\w-]*):)?(.+)\)$/i, B3 = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, W3 = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, U3 = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, U2 = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, Y3 = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, G3 = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, X3 = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, ao = (e) => B3.test(e), Oe = (e) => !!e && !Number.isNaN(Number(e)), Zn = (e) => !!e && Number.isInteger(Number(e)), mp = (e) => e.endsWith("%") && Oe(e.slice(0, -1)), kr = (e) => W3.test(e), Y2 = () => !0, K3 = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  U3.test(e) && !U2.test(e)
), q3 = (e) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  Y3.test(e) && !U2.test(e)
), tm = () => !1, Q3 = (e) => G3.test(e), Z3 = (e) => X3.test(e), J3 = (e) => !ke(e) && !Se(e), eT = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), tT = (e) => zr(e, K2, tm), ke = (e) => B2.test(e), Yo = (e) => zr(e, q2, K3), nT = (e) => zr(e, Q2, q3), rT = (e) => zr(e, pT, Oe), oT = (e) => zr(e, J2, Y2), iT = (e) => zr(e, Z2, tm), sT = (e) => zr(e, G2, tm), aT = (e) => zr(e, X2, Z3), _c = (e) => zr(e, ek, Q3), Se = (e) => W2.test(e), Ki = (e) => bo(e, q2), lT = (e) => bo(e, Q2, !0), cT = (e) => bo(e, Z2), Wv = (e) => bo(e, G2), uT = (e) => bo(e, K2), dT = (e) => bo(e, X2), Sc = (e) => bo(e, ek, !0), fT = (e) => bo(e, J2, !0), zr = (e, t, r) => {
  const i = B2.exec(e);
  return i ? i[1] ? t(i[1]) : r(i[2]) : !1;
}, bo = (e, t, r = !1) => {
  const i = W2.exec(e);
  return i ? i[1] ? t(i[1]) : r : !1;
}, G2 = (e) => e === "position" || e === "percentage", X2 = (e) => e === "image" || e === "url", K2 = (e) => e === "length" || e === "size" || e === "bg-size", q2 = (e) => e === "length", Q2 = (e) => e !== "color", pT = (e) => e === "number", Z2 = (e) => e === "family-name", J2 = (e) => e === "number" || e === "weight", ek = (e) => e === "shadow", hT = () => {
  const e = vt("color"), t = vt("font"), r = vt("text"), i = vt("font-weight"), s = vt("tracking"), a = vt("leading"), c = vt("breakpoint"), u = vt("container"), f = vt("spacing"), p = vt("radius"), m = vt("shadow"), h = vt("inset-shadow"), g = vt("text-shadow"), x = vt("drop-shadow"), b = vt("blur"), _ = vt("perspective"), S = vt("aspect"), C = vt("ease"), N = vt("animate"), E = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], M = () => [
    "center",
    "top",
    "bottom",
    "left",
    "right",
    "top-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-top",
    "top-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-top",
    "bottom-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-bottom",
    "bottom-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-bottom"
  ], A = () => [...M(), Se, ke], j = () => ["auto", "hidden", "clip", "visible", "scroll"], O = () => ["auto", "contain", "none"], L = () => [Se, ke, f], V = () => [ao, "full", "auto", ...L()], q = () => [Zn, "none", "subgrid", Se, ke], U = () => ["auto", {
    span: ["full", Zn, Se, ke]
  }, Zn, Se, ke], ee = () => [Zn, "auto", Se, ke], K = () => ["auto", "min", "max", "fr", Se, ke], I = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], H = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], F = () => ["auto", ...L()], B = () => [ao, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...L()], D = () => [u, ao, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...L()], $ = () => [ao, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...L()], z = () => [e, Se, ke], T = () => [...M(), Wv, sT, {
    position: [Se, ke]
  }], R = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], X = () => ["auto", "cover", "contain", uT, tT, {
    size: [Se, ke]
  }], te = () => [mp, Ki, Yo], J = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    p,
    Se,
    ke
  ], G = () => ["", Oe, Ki, Yo], ie = () => ["solid", "dashed", "dotted", "double"], Q = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], re = () => [Oe, mp, lT, nT], ae = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    b,
    Se,
    ke
  ], pe = () => ["none", Oe, Se, ke], ge = () => ["none", Oe, Se, ke], ce = () => [Oe, Se, ke], he = () => [ao, "full", ...L()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [kr],
      breakpoint: [kr],
      color: [Y2],
      container: [kr],
      "drop-shadow": [kr],
      ease: ["in", "out", "in-out"],
      font: [J3],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [kr],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [kr],
      shadow: [kr],
      spacing: ["px", Oe],
      text: [kr],
      "text-shadow": [kr],
      tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
    },
    classGroups: {
      // --------------
      // --- Layout ---
      // --------------
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", ao, ke, Se, S]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       * @deprecated since Tailwind CSS v4.0.0
       */
      container: ["container"],
      /**
       * Container Type
       * @see https://tailwindcss.com/docs/responsive-design#container-queries
       */
      "container-type": [{
        "@container": ["", "normal", "size", Se, ke]
      }],
      /**
       * Container Name
       * @see https://tailwindcss.com/docs/responsive-design#named-containers
       */
      "container-named": [eT],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [Oe, "auto", ke, Se, u]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": E()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": E()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      sr: ["sr-only"],
      /**
       * Not Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      "not-sr": ["not-sr-only"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: A()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: j()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": j()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": j()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: O()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": O()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": O()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Inset
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: V()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": V()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": V()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": V(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: V()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": V(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: V()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": V()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": V()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: V()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: V()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: V()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: V()
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: [Zn, "auto", Se, ke]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [ao, "full", "auto", u, ...L()]
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["nowrap", "wrap", "wrap-reverse"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: [Oe, ao, "auto", "initial", "none", Se, ke]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", Oe, Se, ke]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", Oe, Se, ke]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [Zn, "first", "last", "none", Se, ke]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": q()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: U()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": ee()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": ee()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": q()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: U()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": ee()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": ee()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": K()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": K()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: L()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": L()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": L()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...I(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...H(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...H()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...I()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...H(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...H(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": I()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...H(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...H()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: L()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: L()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: L()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: L()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: L()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: L()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: L()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: L()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: L()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: L()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: L()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: F()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: F()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: F()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: F()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: F()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: F()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: F()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: F()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: F()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: F()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: F()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": L()
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y": [{
        "space-y": L()
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y-reverse": ["space-y-reverse"],
      // --------------
      // --- Sizing ---
      // --------------
      /**
       * Size
       * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
       */
      size: [{
        size: B()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/inline-size
       */
      "inline-size": [{
        inline: ["auto", ...D()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-inline-size
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...D()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-inline-size
       */
      "max-inline-size": [{
        "max-inline": ["none", ...D()]
      }],
      /**
       * Block Size
       * @see https://tailwindcss.com/docs/block-size
       */
      "block-size": [{
        block: ["auto", ...$()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-block-size
       */
      "min-block-size": [{
        "min-block": ["auto", ...$()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-block-size
       */
      "max-block-size": [{
        "max-block": ["none", ...$()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [u, "screen", ...B()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          u,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...B()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          u,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [c]
          },
          ...B()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...B()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...B()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", "none", ...B()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", r, Ki, Yo]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: [i, fT, oT]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", mp, ke]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [cT, iT, t]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [ke]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: [s, Se, ke]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [Oe, "none", Se, ke]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          a,
          ...L()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", Se, ke]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["disc", "decimal", "none", Se, ke]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://v3.tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: z()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: z()
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...ie(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [Oe, "from-font", "auto", Ki, Wv, Yo]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: z()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [Oe, "auto", Se, ke]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: L()
      }],
      /**
       * Tab Size
       * @see https://tailwindcss.com/docs/tab-size
       */
      "tab-size": [{
        tab: [Zn, Se, ke]
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", Se, ke]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Overflow Wrap
       * @see https://tailwindcss.com/docs/overflow-wrap
       */
      wrap: [{
        wrap: ["break-word", "anywhere", "normal"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", Se, ke]
      }],
      // -------------------
      // --- Backgrounds ---
      // -------------------
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: T()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: R()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: X()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, Zn, Se, ke],
          radial: ["", Se, ke],
          conic: ["", Zn, Se, ke]
        }, dT, aT]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: z()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: te()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: te()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: te()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: z()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: z()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: z()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: J()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": J()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": J()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": J()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": J()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": J()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": J()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": J()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": J()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": J()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": J()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": J()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": J()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": J()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": J()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: G()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": G()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": G()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": G()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": G()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": G()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": G()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": G()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": G()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": G()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": G()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": G()
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y": [{
        "divide-y": G()
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...ie(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...ie(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: z()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": z()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": z()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": z()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": z()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": z()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": z()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": z()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": z()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": z()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": z()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: z()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...ie(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [Oe, Se, ke]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", Oe, Ki, Yo]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: z()
      }],
      // ---------------
      // --- Effects ---
      // ---------------
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          // Deprecated since Tailwind CSS v4.0.0
          "inner",
          "none",
          m,
          Sc,
          _c
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: z()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", h, Sc, _c]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": z()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: G()
      }],
      /**
       * Ring Width Inset
       * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
       */
      "ring-color": [{
        ring: z()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [Oe, Yo]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": z()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": G()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": z()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", g, Sc, _c]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": z()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [Oe, Se, ke]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...Q(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": Q()
      }],
      /**
       * Mask Clip
       * @see https://tailwindcss.com/docs/mask-clip
       */
      "mask-clip": [{
        "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
      }, "mask-no-clip"],
      /**
       * Mask Composite
       * @see https://tailwindcss.com/docs/mask-composite
       */
      "mask-composite": [{
        mask: ["add", "subtract", "intersect", "exclude"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image-linear-pos": [{
        "mask-linear": [Oe]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": re()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": re()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": z()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": z()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": re()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": re()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": z()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": z()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": re()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": re()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": z()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": z()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": re()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": re()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": z()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": z()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": re()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": re()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": z()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": z()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": re()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": re()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": z()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": z()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": re()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": re()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": z()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": z()
      }],
      "mask-image-radial": [{
        "mask-radial": [Se, ke]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": re()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": re()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": z()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": z()
      }],
      "mask-image-radial-shape": [{
        mask: ["circle", "ellipse"]
      }],
      "mask-image-radial-size": [{
        "mask-radial": [{
          closest: ["side", "corner"],
          farthest: ["side", "corner"]
        }]
      }],
      "mask-image-radial-pos": [{
        "mask-radial-at": M()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [Oe]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": re()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": re()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": z()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": z()
      }],
      /**
       * Mask Mode
       * @see https://tailwindcss.com/docs/mask-mode
       */
      "mask-mode": [{
        mask: ["alpha", "luminance", "match"]
      }],
      /**
       * Mask Origin
       * @see https://tailwindcss.com/docs/mask-origin
       */
      "mask-origin": [{
        "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
      }],
      /**
       * Mask Position
       * @see https://tailwindcss.com/docs/mask-position
       */
      "mask-position": [{
        mask: T()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: R()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: X()
      }],
      /**
       * Mask Type
       * @see https://tailwindcss.com/docs/mask-type
       */
      "mask-type": [{
        "mask-type": ["alpha", "luminance"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image": [{
        mask: ["none", Se, ke]
      }],
      // ---------------
      // --- Filters ---
      // ---------------
      /**
       * Filter
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          Se,
          ke
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: ae()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [Oe, Se, ke]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [Oe, Se, ke]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          x,
          Sc,
          _c
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": z()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", Oe, Se, ke]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [Oe, Se, ke]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", Oe, Se, ke]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [Oe, Se, ke]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", Oe, Se, ke]
      }],
      /**
       * Backdrop Filter
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          Se,
          ke
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": ae()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [Oe, Se, ke]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [Oe, Se, ke]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", Oe, Se, ke]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [Oe, Se, ke]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", Oe, Se, ke]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [Oe, Se, ke]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [Oe, Se, ke]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", Oe, Se, ke]
      }],
      // --------------
      // --- Tables ---
      // --------------
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": L()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": L()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": L()
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // ---------------------------------
      // --- Transitions and Animation ---
      // ---------------------------------
      /**
       * Transition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", Se, ke]
      }],
      /**
       * Transition Behavior
       * @see https://tailwindcss.com/docs/transition-behavior
       */
      "transition-behavior": [{
        transition: ["normal", "discrete"]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: [Oe, "initial", Se, ke]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", C, Se, ke]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [Oe, Se, ke]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", N, Se, ke]
      }],
      // ------------------
      // --- Transforms ---
      // ------------------
      /**
       * Backface Visibility
       * @see https://tailwindcss.com/docs/backface-visibility
       */
      backface: [{
        backface: ["hidden", "visible"]
      }],
      /**
       * Perspective
       * @see https://tailwindcss.com/docs/perspective
       */
      perspective: [{
        perspective: [_, Se, ke]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": A()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: pe()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": pe()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": pe()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": pe()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: ge()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": ge()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": ge()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": ge()
      }],
      /**
       * Scale 3D
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-3d": ["scale-3d"],
      /**
       * Skew
       * @see https://tailwindcss.com/docs/skew
       */
      skew: [{
        skew: ce()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": ce()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": ce()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [Se, ke, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: A()
      }],
      /**
       * Transform Style
       * @see https://tailwindcss.com/docs/transform-style
       */
      "transform-style": [{
        transform: ["3d", "flat"]
      }],
      /**
       * Translate
       * @see https://tailwindcss.com/docs/translate
       */
      translate: [{
        translate: he()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": he()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": he()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": he()
      }],
      /**
       * Translate None
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-none": ["translate-none"],
      /**
       * Zoom
       * @see https://tailwindcss.com/docs/zoom
       */
      zoom: [{
        zoom: [Zn, Se, ke]
      }],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: z()
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: z()
      }],
      /**
       * Color Scheme
       * @see https://tailwindcss.com/docs/color-scheme
       */
      "color-scheme": [{
        scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", Se, ke]
      }],
      /**
       * Field Sizing
       * @see https://tailwindcss.com/docs/field-sizing
       */
      "field-sizing": [{
        "field-sizing": ["fixed", "content"]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["auto", "none"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "", "y", "x"]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scrollbar Thumb Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-thumb-color": [{
        "scrollbar-thumb": z()
      }],
      /**
       * Scrollbar Track Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-track-color": [{
        "scrollbar-track": z()
      }],
      /**
       * Scrollbar Gutter
       * @see https://tailwindcss.com/docs/scrollbar-gutter
       */
      "scrollbar-gutter": [{
        "scrollbar-gutter": ["auto", "stable", "both"]
      }],
      /**
       * Scrollbar Width
       * @see https://tailwindcss.com/docs/scrollbar-width
       */
      "scrollbar-w": [{
        scrollbar: ["auto", "thin", "none"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": L()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": L()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": L()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": L()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": L()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": L()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": L()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": L()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": L()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": L()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": L()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": L()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": L()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": L()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": L()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": L()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": L()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": L()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": L()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": L()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": L()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": L()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", Se, ke]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...z()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [Oe, Ki, Yo, rT]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...z()]
      }],
      // ---------------------
      // --- Accessibility ---
      // ---------------------
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      "container-named": ["container-type"],
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["start", "end", "right", "left"],
      "inset-y": ["inset-bs", "inset-be", "top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      "place-content": ["align-content", "justify-content"],
      "place-items": ["align-items", "justify-items"],
      "place-self": ["align-self", "justify-self"],
      p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
      px: ["ps", "pe", "pr", "pl"],
      py: ["pbs", "pbe", "pt", "pb"],
      m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
      mx: ["ms", "me", "mr", "ml"],
      my: ["mbs", "mbe", "mt", "mb"],
      size: ["w", "h"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      // Tailwind emits these utilities after `sr-only`, so keeping an earlier `relative` or `p-4` undoes the hide. Removing them is safe because `not-sr-only` resets the same properties when the element is revealed.
      // Border width and min/max sizes stay independent because `not-sr-only` doesn't reset them, so they still apply once the element is revealed. While hidden they don't undo the hide: the element is absolutely positioned and clipped away.
      // `not-sr-only` only conflicts with `sr-only`: Tailwind emits these utilities after it too, so an earlier `relative` or `p-4` is meant to apply once the element is visible.
      sr: ["not-sr", "position", "size", "w", "h", "p", "px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl", "m", "mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml", "overflow", "overflow-x", "overflow-y", "whitespace"],
      "not-sr": ["sr"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-s", "border-w-e", "border-w-r", "border-w-l"],
      "border-w-y": ["border-w-bs", "border-w-be", "border-w-t", "border-w-b"],
      "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-s", "border-color-e", "border-color-r", "border-color-l"],
      "border-color-y": ["border-color-bs", "border-color-be", "border-color-t", "border-color-b"],
      "mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"],
      "mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
      "mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"],
      "mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"],
      "mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"],
      "mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
      "mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"],
      "mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"],
      translate: ["translate-x", "translate-y", "translate-none"],
      "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-ms", "scroll-me", "scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-ps", "scroll-pe", "scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pb"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      // Only a font size with a line-height modifier like `text-lg/7` sets `line-height` directly. Without a modifier, font sizes don't conflict with `leading-*`: arbitrary ones only set `font-size`, and the theme ones set `line-height: var(--tw-leading, …)`, so an earlier `leading-*` keeps applying in Tailwind's CSS.
      "font-size": ["leading"]
    },
    postfixLookupClassGroups: ["container-type"],
    orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
  };
}, mT = /* @__PURE__ */ H3(hT), Fe = (...e) => mT(L2(e)), Mr = () => Math.random().toString(36).slice(2, 10);
let nm = null;
const Jp = /* @__PURE__ */ new Set();
function gT(e) {
  nm = e, Jp.forEach((t) => t());
}
const yT = (e) => (Jp.add(e), () => void Jp.delete(e));
function Mn(e) {
  return w.useSyncExternalStore(yT, () => e(nm));
}
const co = (e) => nm.callWS(e), uo = (e) => (e == null ? void 0 : e.message) ?? String(e), si = {
  sensor: { label: "Capteur", description: "Une valeur calculée : nombre ou texte.", icon: mu },
  binary_sensor: { label: "Capteur binaire", description: "Vrai ou faux selon vos conditions.", icon: Mh },
  number: { label: "Nombre", description: "Un réglage numérique qui peut agir.", icon: Gc },
  switch: { label: "Interrupteur", description: "Marche / arrêt avec vos actions.", icon: Xc },
  button: { label: "Bouton", description: "Lance des actions à l'appui.", icon: Hw },
  select: { label: "Liste", description: "Un choix parmi des options.", icon: zp },
  text: { label: "Texte", description: "Un champ texte modifiable.", icon: ka }
}, tk = {
  number: "#3b82f6",
  bool: "#10b981",
  text: "#f59e0b",
  list: "#8b5cf6",
  any: "#94a3b8",
  exec: "#f43f5e"
}, rm = {
  input: "#0ea5e9",
  math: "#3b82f6",
  stats: "#8b5cf6",
  time: "#d946ef",
  schedule: "#14b8a6",
  logic: "#10b981",
  text: "#f59e0b",
  event: "#f43f5e",
  action: "#f97316",
  output: "#64748b",
  note: "#f59e0b"
};
function En(e) {
  return e == null ? "indisponible" : typeof e == "boolean" ? e ? "vrai" : "faux" : typeof e == "number" ? String(Math.round(e * 1e4) / 1e4) : Array.isArray(e) ? `[${e.map(En).join(", ")}]` : String(e);
}
const nk = { µs: 1e-6, ms: 1e-3, s: 1, min: 60, h: 3600, d: 86400, j: 86400, w: 604800 }, om = (e) => !!e && Object.prototype.hasOwnProperty.call(nk, e);
function rk(e, t) {
  const r = Math.abs(e) * nk[t], i = e < 0 && r > 0 ? "−" : "", s = (p) => String(Math.round(p * 10) / 10).replace(".", ",");
  if (r === 0) return `0 ${t === "j" ? "j" : t}`;
  if (r < 1) return `${i}${s(r * 1e3)} ms`;
  if (Math.round(r * 10) < 600) return `${i}${s(r)} s`;
  const a = Math.round(r), c = [
    [Math.floor(a / 86400), "j"],
    [Math.floor(a / 3600) % 24, "h"],
    [Math.floor(a / 60) % 60, "min"],
    [a % 60, "s"]
  ], u = c.findIndex(([p]) => p > 0);
  let f = c.slice(u, u === 0 ? 3 : 4);
  for (; f.length > 1 && f[f.length - 1][0] === 0; ) f = f.slice(0, -1);
  return i + f.map(([p, m], h) => `${h ? String(p).padStart(2, "0") : p} ${m}`).join(" ");
}
function ok(e, t) {
  const r = typeof e == "number" ? e : typeof e == "string" && e.trim() ? Number(e) : NaN;
  if (!Number.isFinite(r)) return En(e);
  if (om(t)) return rk(r, t);
  const i = En(r);
  return t ? `${i} ${t}` : i;
}
function Ya(e, t) {
  const r = Number(e);
  return !e.trim() || !Number.isFinite(r) ? e : ok(Math.round(r * 100) / 100, t);
}
function vT(e, t) {
  const r = URL.createObjectURL(new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }));
  Object.assign(document.createElement("a"), { href: r, download: `${e}.json` }).click(), URL.revokeObjectURL(r);
}
var xT = Object.defineProperty, ks = (e, t) => xT(e, "name", { value: t, configurable: !0 }), ik = !!(typeof window < "u" && window.document && window.document.createElement);
function Pe(e, t, { checkForDefaultPrevented: r = !0 } = {}) {
  return /* @__PURE__ */ ks(function(s) {
    if (e == null || e(s), r === !1 || !s || !s.defaultPrevented)
      return t == null ? void 0 : t(s);
  }, "handleEvent");
}
ks(Pe, "composeEventHandlers");
function wT(e) {
  var t;
  if (!ik)
    throw new Error("Cannot access window outside of the DOM");
  return ((t = e == null ? void 0 : e.ownerDocument) == null ? void 0 : t.defaultView) ?? window;
}
ks(wT, "getOwnerWindow");
function eh(e) {
  if (!ik)
    throw new Error("Cannot access document outside of the DOM");
  return (e == null ? void 0 : e.ownerDocument) ?? document;
}
ks(eh, "getOwnerDocument");
function sk(e, t = !1) {
  const { activeElement: r } = eh(e);
  if (!(r != null && r.nodeName))
    return null;
  if (ak(r) && r.contentDocument)
    return sk(r.contentDocument.body, t);
  if (t) {
    const i = r.getAttribute("aria-activedescendant");
    if (i) {
      const s = eh(r).getElementById(i);
      if (s)
        return s;
    }
  }
  return r;
}
ks(sk, "getActiveElement");
function ak(e) {
  return e.tagName === "IFRAME";
}
ks(ak, "isFrame");
var bT = Object.defineProperty, im = (e, t) => bT(e, "name", { value: t, configurable: !0 });
function th(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
im(th, "setRef");
function ai(...e) {
  return (t) => {
    let r = !1;
    const i = e.map((s) => {
      const a = th(s, t);
      return !r && typeof a == "function" && (r = !0), a;
    });
    if (r)
      return () => {
        for (let s = 0; s < i.length; s++) {
          const a = i[s];
          typeof a == "function" ? a() : th(e[s], null);
        }
      };
  };
}
im(ai, "composeRefs");
function Be(...e) {
  return w.useCallback(ai(...e), e);
}
im(Be, "useComposedRefs");
var kT = Object.defineProperty, Cn = (e, t) => kT(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function _T(e, t) {
  const r = w.createContext(t);
  r.displayName = e + "Context";
  const i = /* @__PURE__ */ Cn((a) => {
    const { children: c, ...u } = a, f = w.useMemo(() => u, Object.values(u));
    return /* @__PURE__ */ y.jsx(r.Provider, { value: f, children: c });
  }, "Provider");
  i.displayName = e + "Provider";
  function s(a, c = {}) {
    const { optional: u = !1 } = c, f = w.useContext(r);
    if (f) return f;
    if (t !== void 0) return t;
    if (!u)
      throw new Error(`\`${a}\` must be used within \`${e}\``);
  }
  return Cn(s, "useContext"), [i, s];
}
Cn(_T, "createContext");
// @__NO_SIDE_EFFECTS__
function Pn(e, t = []) {
  let r = [];
  function i(a, c) {
    const u = w.createContext(c);
    u.displayName = a + "Context";
    const f = r.length;
    r = [...r, c];
    const p = /* @__PURE__ */ Cn((h) => {
      var C;
      const { scope: g, children: x, ...b } = h, _ = ((C = g == null ? void 0 : g[e]) == null ? void 0 : C[f]) || u, S = w.useMemo(() => b, Object.values(b));
      return /* @__PURE__ */ y.jsx(_.Provider, { value: S, children: x });
    }, "Provider");
    p.displayName = a + "Provider";
    function m(h, g, x = {}) {
      var C;
      const { optional: b = !1 } = x, _ = ((C = g == null ? void 0 : g[e]) == null ? void 0 : C[f]) || u, S = w.useContext(_);
      if (S) return S;
      if (c !== void 0) return c;
      if (!b)
        throw new Error(`\`${h}\` must be used within \`${a}\``);
    }
    return Cn(m, "useContext"), [p, m];
  }
  Cn(i, "createContext");
  const s = /* @__PURE__ */ Cn(() => {
    const a = r.map((c) => w.createContext(c));
    return /* @__PURE__ */ Cn(function(u) {
      const f = (u == null ? void 0 : u[e]) || a;
      return w.useMemo(
        () => ({ [`__scope${e}`]: { ...u, [e]: f } }),
        [u, f]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = e, [i, lk(s, ...t)];
}
Cn(Pn, "createContextScope");
function lk(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const r = /* @__PURE__ */ Cn(() => {
    const i = e.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ Cn(function(a) {
      const c = i.reduce((u, { useScope: f, scopeName: p }) => {
        const h = f(a)[`__scope${p}`];
        return { ...u, ...h };
      }, {});
      return w.useMemo(() => ({ [`__scope${t.scopeName}`]: c }), [c]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = t.scopeName, r;
}
Cn(lk, "composeContextScopes");
var dt = globalThis != null && globalThis.document ? w.useLayoutEffect : () => {
}, ST = Object.defineProperty, CT = (e, t) => ST(e, "name", { value: t, configurable: !0 }), ET = fi[" useId ".trim().toString()] || (() => {
}), MT = 0;
function kt(e) {
  const [t, r] = w.useState(ET());
  return dt(() => {
    e || r((i) => i ?? String(MT++));
  }, [e]), e || (t ? `radix-${t}` : "");
}
CT(kt, "useId");
var NT = Object.defineProperty, PT = (e, t) => NT(e, "name", { value: t, configurable: !0 }), Uv = fi[" useEffectEvent ".trim().toString()], Yv = fi[" useInsertionEffect ".trim().toString()];
function ck(e) {
  if (typeof Uv == "function")
    return Uv(e);
  const t = w.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof Yv == "function" ? Yv(() => {
    t.current = e;
  }) : dt(() => {
    t.current = e;
  }), w.useMemo(() => ((...r) => {
    var i;
    return (i = t.current) == null ? void 0 : i.call(t, ...r);
  }), []);
}
PT(ck, "useEffectEvent");
var RT = Object.defineProperty, Ga = (e, t) => RT(e, "name", { value: t, configurable: !0 }), jT = fi[" useInsertionEffect ".trim().toString()] || dt;
function Ir({
  prop: e,
  defaultProp: t,
  onChange: r = /* @__PURE__ */ Ga(() => {
  }, "onChange"),
  caller: i
}) {
  const [s, a, c] = uk({
    defaultProp: t,
    onChange: r
  }), u = e !== void 0, f = u ? e : s, p = w.useCallback(
    (m) => {
      var h;
      if (u) {
        const g = dk(m) ? m(e) : m;
        g !== e && ((h = c.current) == null || h.call(c, g));
      } else
        a(m);
    },
    [u, e, a, c]
  );
  return [f, p];
}
Ga(Ir, "useControllableState");
function uk({
  defaultProp: e,
  onChange: t
}) {
  const [r, i] = w.useState(e), s = w.useRef(r), a = w.useRef(t);
  return jT(() => {
    a.current = t;
  }, [t]), w.useEffect(() => {
    var c;
    s.current !== r && ((c = a.current) == null || c.call(a, r), s.current = r);
  }, [r, s]), [r, i, a];
}
Ga(uk, "useUncontrolledState");
function dk(e) {
  return typeof e == "function";
}
Ga(dk, "isFunction");
var Gv = Symbol("RADIX:SYNC_STATE");
function IT(e, t, r, i) {
  const { prop: s, defaultProp: a, onChange: c, caller: u } = t, f = s !== void 0, p = ck(c), m = [{ ...r, state: a }];
  i && m.push(i);
  const [h, g] = w.useReducer(
    (S, C) => {
      if (C.type === Gv)
        return { ...S, state: C.state };
      const N = e(S, C);
      return f && !Object.is(N.state, S.state) && p(N.state), N;
    },
    ...m
  ), x = h.state, b = w.useRef(x);
  w.useEffect(() => {
    b.current !== x && (b.current = x, f || p(x));
  }, [x, b, f]);
  const _ = w.useMemo(() => s !== void 0 ? { ...h, state: s } : h, [h, s]);
  return w.useEffect(() => {
    f && !Object.is(s, h.state) && g({ type: Gv, state: s });
  }, [s, h.state, f]), [_, g];
}
Ga(IT, "useControllableStateReducer");
var TT = Object.defineProperty, pn = (e, t) => TT(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Bn(e) {
  const t = w.forwardRef((r, i) => {
    let { children: s, ...a } = r, c = null, u = !1;
    const f = [];
    s = vk(s), w.Children.forEach(s, (g) => {
      var x;
      if (gk(g)) {
        u = !0;
        const b = g;
        let _ = "child" in b.props ? b.props.child : b.props.children;
        for (; sm(_) && typeof lu == "function"; )
          _ = lu(_._payload);
        c = AT(b, _), f.push((x = c == null ? void 0 : c.props) == null ? void 0 : x.children);
      } else
        f.push(g);
    }), c ? c = w.cloneElement(c, void 0, f) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !u && w.Children.count(s) === 1 && w.isValidElement(s) && (c = s)
    );
    const p = c ? mk(c) : void 0, m = Be(i, p);
    if (!c) {
      if (s || s === 0)
        throw new Error(
          u ? LT(e) : OT(e)
        );
      return s;
    }
    const h = hk(a, c.props ?? {});
    return c.type !== w.Fragment && (h.ref = i ? m : p), w.cloneElement(c, h);
  });
  return t.displayName = `${e}.Slot`, t;
}
pn(Bn, "createSlot");
var DT = /* @__PURE__ */ Bn("Slot"), fk = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function pk(e) {
  const t = /* @__PURE__ */ pn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return t.displayName = `${e}.Slottable`, t.__radixId = fk, t;
}
pn(pk, "createSlottable");
var AT = /* @__PURE__ */ pn((e, t) => "child" in e.props ? w.isValidElement(t) ? w.cloneElement(t, void 0, e.props.children(t.props.children)) : null : w.isValidElement(t) ? t : null, "getSlottableElementFromSlottable");
function hk(e, t) {
  const r = { ...t };
  for (const i in t) {
    const s = e[i], a = t[i];
    /^on[A-Z]/.test(i) ? s && a ? r[i] = (...u) => {
      const f = a(...u);
      return s(...u), f;
    } : s && (r[i] = s) : i === "style" ? r[i] = { ...s, ...a } : i === "className" ? r[i] = [s, a].filter(Boolean).join(" ") : i === "aria-describedby" && (r[i] = xk(a, s));
  }
  return { ...e, ...r };
}
pn(hk, "mergeProps");
function mk(e) {
  var i, s;
  let t = (i = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : i.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
pn(mk, "getElementRef");
function gk(e) {
  return w.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === fk;
}
pn(gk, "isSlottable");
var zT = Symbol.for("react.lazy");
function sm(e) {
  return e != null && typeof e == "object" && "$$typeof" in e && e.$$typeof === zT && "_payload" in e && yk(e._payload);
}
pn(sm, "isLazyComponent");
function yk(e) {
  return typeof e == "object" && e !== null && "then" in e;
}
pn(yk, "isPromiseLike");
function vk(e) {
  let t = e;
  for (; sm(t) && typeof lu == "function"; )
    t = lu(t._payload);
  return t;
}
pn(vk, "useUnwrappedLazy");
function xk(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
pn(xk, "concatAriaDescribedby");
var OT = /* @__PURE__ */ pn((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), LT = /* @__PURE__ */ pn((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), lu = fi[" use ".trim().toString()], $T = Object.defineProperty, FT = (e, t) => $T(e, "name", { value: t, configurable: !0 }), HT = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], We = HT.reduce((e, t) => {
  const r = /* @__PURE__ */ Bn(`Primitive.${t}`), i = w.forwardRef((s, a) => {
    const { asChild: c, ...u } = s, f = c ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ y.jsx(f, { ...u, ref: a });
  });
  return i.displayName = `Primitive.${t}`, { ...e, [t]: i };
}, {});
function am(e, t) {
  e && bs.flushSync(() => e.dispatchEvent(t));
}
FT(am, "dispatchDiscreteCustomEvent");
var VT = Object.defineProperty, BT = (e, t) => VT(e, "name", { value: t, configurable: !0 }), Xv = fi[" useInsertionEffect ".trim().toString()];
function Nn(e) {
  const t = w.useRef(e);
  return typeof Xv == "function" ? Xv(() => {
    t.current = e;
  }) : dt(() => {
    t.current = e;
  }), w.useMemo(() => ((...r) => {
    var i;
    return (i = t.current) == null ? void 0 : i.call(t, ...r);
  }), []);
}
BT(Nn, "useCallbackRef");
var WT = Object.defineProperty, Mt = (e, t) => WT(e, "name", { value: t, configurable: !0 }), nh = "dismissableLayer.update", UT = "dismissableLayer.pointerDownOutside", YT = "dismissableLayer.focusOutside", Kv, wk = w.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), Xa = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Mt(function(t, r) {
    const {
      disableOutsidePointerEvents: i = !1,
      deferPointerDownOutside: s = !1,
      onEscapeKeyDown: a,
      onPointerDownOutside: c,
      onFocusOutside: u,
      onInteractOutside: f,
      onDismiss: p,
      ...m
    } = t, h = w.useContext(wk), [g, x] = w.useState(null), b = (g == null ? void 0 : g.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, _] = w.useState({}), S = Be(r, x), C = Array.from(h.layers), [N] = [
      ...h.layersWithOutsidePointerEventsDisabled
    ].slice(-1), E = N ? C.indexOf(N) : -1, M = g ? C.indexOf(g) : -1, A = h.layersWithOutsidePointerEventsDisabled.size > 0, j = M >= E, O = w.useRef(!1), L = kk(
      (ee) => {
        c == null || c(ee), f == null || f(ee), ee.defaultPrevented || p == null || p();
      },
      {
        ownerDocument: b,
        deferPointerDownOutside: s,
        isDeferredPointerDownOutsideRef: O,
        dismissableSurfaces: h.dismissableSurfaces,
        shouldHandlePointerDownOutside: w.useCallback(
          (ee) => {
            if (!(ee instanceof Node))
              return !1;
            const K = [...h.branches].some(
              (I) => I.contains(ee)
            );
            return j && !K;
          },
          [h.branches, j]
        )
      }
    ), V = _k((ee) => {
      if (s && O.current)
        return;
      const K = ee.target;
      [...h.branches].some((H) => H.contains(K)) || (u == null || u(ee), f == null || f(ee), ee.defaultPrevented || p == null || p());
    }, b), q = g ? M === C.length - 1 : !1, U = Nn((ee) => {
      ee.key === "Escape" && (a == null || a(ee), !ee.defaultPrevented && p && (ee.preventDefault(), p()));
    });
    return w.useEffect(() => {
      if (q)
        return b.addEventListener("keydown", U, { capture: !0 }), () => b.removeEventListener("keydown", U, { capture: !0 });
    }, [b, q, U]), w.useEffect(() => {
      if (g)
        return i && (h.layersWithOutsidePointerEventsDisabled.size === 0 && (Kv = b.body.style.pointerEvents, b.body.style.pointerEvents = "none"), h.layersWithOutsidePointerEventsDisabled.add(g)), h.layers.add(g), rh(), () => {
          i && (h.layersWithOutsidePointerEventsDisabled.delete(g), h.layersWithOutsidePointerEventsDisabled.size === 0 && (b.body.style.pointerEvents = Kv));
        };
    }, [g, b, i, h]), w.useEffect(() => () => {
      g && (h.layers.delete(g), h.layersWithOutsidePointerEventsDisabled.delete(g), rh());
    }, [g, h]), w.useEffect(() => {
      const ee = /* @__PURE__ */ Mt(() => _({}), "handleUpdate");
      return document.addEventListener(nh, ee), () => document.removeEventListener(nh, ee);
    }, []), /* @__PURE__ */ y.jsx(
      We.div,
      {
        ...m,
        ref: S,
        style: {
          pointerEvents: A ? j ? "auto" : "none" : void 0,
          ...t.style
        },
        onFocusCapture: Pe(t.onFocusCapture, V.onFocusCapture),
        onBlurCapture: Pe(t.onBlurCapture, V.onBlurCapture),
        onPointerDownCapture: Pe(
          t.onPointerDownCapture,
          L.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
);
function bk() {
  const e = w.useContext(wk), [t, r] = w.useState(null);
  return w.useEffect(() => {
    if (t)
      return e.dismissableSurfaces.add(t), () => {
        e.dismissableSurfaces.delete(t);
      };
  }, [t, e.dismissableSurfaces]), r;
}
Mt(bk, "useDismissableLayerSurface");
var GT = /* @__PURE__ */ Mt(() => !0, "IS_TRUE");
function kk(e, t) {
  const {
    ownerDocument: r = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: i = !1,
    isDeferredPointerDownOutsideRef: s,
    dismissableSurfaces: a,
    shouldHandlePointerDownOutside: c = GT
  } = t, u = Nn(e), f = w.useRef(!1), p = w.useRef(!1), m = w.useRef(/* @__PURE__ */ new Map()), h = w.useRef(() => {
  });
  return w.useEffect(() => {
    function g() {
      p.current = !1, s.current = !1, m.current.clear();
    }
    Mt(g, "resetOutsideInteraction");
    function x() {
      return Array.from(m.current.values()).some(Boolean);
    }
    Mt(x, "isOutsideInteractionIntercepted");
    function b(E) {
      if (!p.current)
        return;
      const M = E.target;
      M instanceof Node && [...a].some((j) => j.contains(M)) || m.current.set(E.type, !0), E.type === "click" && window.setTimeout(() => {
        p.current && h.current();
      }, 0);
    }
    Mt(b, "handleInteractionCapture");
    function _(E) {
      p.current && m.current.set(E.type, !1);
    }
    Mt(_, "handleInteractionBubble");
    const S = /* @__PURE__ */ Mt((E) => {
      if (E.target && !f.current) {
        let M = function() {
          r.removeEventListener("click", h.current);
          const j = x();
          g(), j || lm(
            UT,
            u,
            A,
            { discrete: !0 }
          );
        };
        if (Mt(M, "handleAndDispatchPointerDownOutsideEvent"), !c(E.target)) {
          r.removeEventListener("click", h.current), g(), f.current = !1;
          return;
        }
        const A = { originalEvent: E };
        p.current = !0, s.current = i && E.button === 0, m.current.clear(), !i || E.button !== 0 ? M() : (r.removeEventListener("click", h.current), h.current = M, r.addEventListener("click", h.current, { once: !0 }));
      } else
        r.removeEventListener("click", h.current), g();
      f.current = !1;
    }, "handlePointerDown"), C = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const E of C)
      r.addEventListener(E, b, !0), r.addEventListener(E, _);
    const N = window.setTimeout(() => {
      r.addEventListener("pointerdown", S);
    }, 0);
    return () => {
      window.clearTimeout(N), r.removeEventListener("pointerdown", S), r.removeEventListener("click", h.current);
      for (const E of C)
        r.removeEventListener(E, b, !0), r.removeEventListener(E, _);
    };
  }, [
    r,
    u,
    i,
    s,
    a,
    c
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ Mt(() => f.current = !0, "onPointerDownCapture")
  };
}
Mt(kk, "usePointerDownOutside");
function _k(e, t = globalThis == null ? void 0 : globalThis.document) {
  const r = Nn(e), i = w.useRef(!1);
  return w.useEffect(() => {
    const s = /* @__PURE__ */ Mt((a) => {
      a.target && !i.current && lm(YT, r, { originalEvent: a }, {
        discrete: !1
      });
    }, "handleFocus");
    return t.addEventListener("focusin", s), () => t.removeEventListener("focusin", s);
  }, [t, r]), {
    onFocusCapture: /* @__PURE__ */ Mt(() => i.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ Mt(() => i.current = !1, "onBlurCapture")
  };
}
Mt(_k, "useFocusOutside");
function rh() {
  const e = new CustomEvent(nh);
  document.dispatchEvent(e);
}
Mt(rh, "dispatchUpdate");
function lm(e, t, r, { discrete: i }) {
  const s = r.originalEvent.target, a = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: r });
  t && s.addEventListener(e, t, { once: !0 }), i ? am(s, a) : s.dispatchEvent(a);
}
Mt(lm, "handleAndDispatchCustomEvent");
var XT = Object.defineProperty, pt = (e, t) => XT(e, "name", { value: t, configurable: !0 }), gp = "focusScope.autoFocusOnMount", yp = "focusScope.autoFocusOnUnmount", qv = { bubbles: !1, cancelable: !0 }, Pu = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ pt(function(t, r) {
    const {
      loop: i = !1,
      trapped: s = !1,
      branches: a,
      onMountAutoFocus: c,
      onUnmountAutoFocus: u,
      ...f
    } = t, [p, m] = w.useState(null), h = Nn(c), g = Nn(u), x = w.useRef(null), b = Be(r, m), _ = w.useRef(a);
    w.useEffect(() => {
      _.current = a;
    });
    const S = w.useCallback(
      (E) => {
        var M;
        return E ? p != null && p.contains(E) ? !0 : !!((M = _.current) != null && M.some((A) => A.contains(E))) : !1;
      },
      [p]
    ), C = w.useRef({
      paused: !1,
      pause() {
        this.paused = !0;
      },
      resume() {
        this.paused = !1;
      }
    }).current;
    w.useEffect(() => {
      if (s) {
        let E = function(O) {
          if (C.paused || !p) return;
          const L = O.target;
          S(L) ? x.current = L : _r(x.current, { select: !0 });
        }, M = function(O) {
          if (C.paused || !p) return;
          const L = O.relatedTarget;
          L !== null && (S(L) || _r(x.current, { select: !0 }));
        }, A = function(O) {
          if (document.activeElement === document.body)
            for (const V of O)
              V.removedNodes.length > 0 && _r(p);
        };
        pt(E, "handleFocusIn"), pt(M, "handleFocusOut"), pt(A, "handleMutations"), document.addEventListener("focusin", E), document.addEventListener("focusout", M);
        const j = new MutationObserver(A);
        return p && j.observe(p, { childList: !0, subtree: !0 }), () => {
          document.removeEventListener("focusin", E), document.removeEventListener("focusout", M), j.disconnect();
        };
      }
    }, [s, p, C.paused, S]), w.useEffect(() => {
      if (p) {
        Qv.add(C);
        const E = document.activeElement;
        if (!p.contains(E)) {
          const A = new CustomEvent(gp, qv);
          p.addEventListener(gp, h), p.dispatchEvent(A), A.defaultPrevented || (Ck(Rk(cm(p)), { select: !0 }), document.activeElement === E && _r(p));
        }
        return () => {
          p.removeEventListener(gp, h);
          const A = p.ownerDocument, j = CustomEvent;
          setTimeout(() => {
            const O = new j(yp, qv);
            p.addEventListener(yp, g), p.dispatchEvent(O), O.defaultPrevented || _r(E ?? A.body, { select: !0 }), p.removeEventListener(yp, g), Qv.remove(C);
          }, 0);
        };
      }
    }, [p, h, g, C]);
    const N = w.useCallback(
      (E) => {
        if (!i && !s || C.paused) return;
        const M = E.key === "Tab" && !E.altKey && !E.ctrlKey && !E.metaKey, A = document.activeElement;
        if (M && A) {
          const j = E.currentTarget, [O, L] = Ek(j);
          O && L ? !E.shiftKey && A === L ? (E.preventDefault(), i && _r(O, { select: !0 })) : E.shiftKey && A === O && (E.preventDefault(), i && _r(L, { select: !0 })) : A === j && E.preventDefault();
        }
      },
      [i, s, C.paused]
    );
    return /* @__PURE__ */ y.jsx(We.div, { tabIndex: -1, ...f, ref: b, onKeyDown: N });
  }, "FocusScope")
), Sk = w.createContext(null);
function Ru({ registry: e, children: t }) {
  return e ? /* @__PURE__ */ y.jsx(Sk.Provider, { value: e, children: t }) : t;
}
pt(Ru, "FocusScopeBranchProvider");
function ju() {
  const [e, t] = w.useState([]), r = w.useMemo(
    () => ({
      add: /* @__PURE__ */ pt((i) => t((s) => s.includes(i) ? s : [...s, i]), "add"),
      remove: /* @__PURE__ */ pt((i) => t((s) => s.filter((a) => a !== i)), "remove")
    }),
    []
  );
  return { nodes: e, registry: r };
}
pt(ju, "useFocusScopeBranchRegistry");
function Iu(e) {
  const t = w.useContext(Sk);
  w.useEffect(() => {
    if (!(!e || !t))
      return t.add(e), () => t.remove(e);
  }, [e, t]);
}
pt(Iu, "useFocusScopeBranch");
function Ck(e, { select: t = !1 } = {}) {
  const r = document.activeElement;
  for (const i of e)
    if (_r(i, { select: t }), document.activeElement !== r) return;
}
pt(Ck, "focusFirst");
function Ek(e) {
  const t = cm(e), r = oh(t, e), i = oh(t.reverse(), e);
  return [r, i];
}
pt(Ek, "getTabbableEdges");
function cm(e) {
  const t = [], i = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ pt((s) => {
      const a = s.tagName === "INPUT" && s.type === "hidden";
      return s.disabled || s.hidden || a ? NodeFilter.FILTER_SKIP : s.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; i.nextNode(); )
    t.push(i.currentNode);
  return t;
}
pt(cm, "getTabbableCandidates");
function oh(e, t) {
  const r = typeof t.checkVisibility == "function" && t.checkVisibility({ checkVisibilityCSS: !0 });
  for (const i of e)
    if (!(r ? !i.checkVisibility({ checkVisibilityCSS: !0 }) : Mk(i, { upTo: t })))
      return i;
}
pt(oh, "findVisible");
function Mk(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
pt(Mk, "isHidden");
function Nk(e) {
  return e.tagName === "INPUT" && typeof e.select == "function";
}
pt(Nk, "isSelectableInput");
function _r(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const i = (e.ownerDocument ?? document).activeElement;
    e.focus({ preventScroll: !0 }), e !== i && Nk(e) && t && e.select();
  }
}
pt(_r, "focus");
var Qv = Pk();
function Pk() {
  let e = [];
  return {
    add(t) {
      const r = e[0];
      t !== r && (r == null || r.pause()), e = ih(e, t), e.unshift(t);
    },
    remove(t) {
      var r;
      e = ih(e, t), (r = e[0]) == null || r.resume();
    }
  };
}
pt(Pk, "createFocusScopesStack");
function ih(e, t) {
  const r = [...e], i = r.indexOf(t);
  return i !== -1 && r.splice(i, 1), r;
}
pt(ih, "arrayRemove");
function Rk(e) {
  return e.filter((t) => t.tagName !== "A");
}
pt(Rk, "removeLinks");
var KT = Object.defineProperty, qT = (e, t) => KT(e, "name", { value: t, configurable: !0 }), Ka = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ qT(function(t, r) {
    var f;
    const { container: i, ...s } = t, [a, c] = w.useState(!1);
    dt(() => c(!0), []);
    const u = i || a && ((f = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : f.body);
    return u ? bs.createPortal(/* @__PURE__ */ y.jsx(We.div, { ...s, ref: r }), u) : null;
  }, "Portal")
), QT = Object.defineProperty, Tr = (e, t) => QT(e, "name", { value: t, configurable: !0 });
function jk(e, t) {
  return w.useReducer((r, i) => t[r][i] ?? r, e);
}
Tr(jk, "useStateMachine");
var cr = /* @__PURE__ */ Tr((e) => {
  const { present: t, children: r } = e, i = Ik(t), s = typeof r == "function" ? r({ present: i.isPresent }) : w.Children.only(r), a = Tk(i.ref, Dk(s));
  return typeof r == "function" || i.isPresent ? w.cloneElement(s, { ref: a }) : null;
}, "Presence");
function Ik(e) {
  const [t, r] = w.useState(), i = w.useRef(null), s = w.useRef(e), a = w.useRef("none"), c = w.useRef(void 0), u = e ? "mounted" : "unmounted", [f, p] = jk(u, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: {
      MOUNT: "mounted"
    }
  });
  return w.useEffect(() => {
    f === "mounted" ? (a.current = c.current ?? Ji(i.current), c.current = void 0) : a.current = "none";
  }, [f]), dt(() => {
    const m = i.current, h = s.current;
    if (h !== e) {
      const x = a.current, b = Ji(m);
      e ? (c.current = b, p("MOUNT")) : b === "none" || (m == null ? void 0 : m.display) === "none" ? p("UNMOUNT") : p(h && x !== b ? "ANIMATION_OUT" : "UNMOUNT"), s.current = e;
    }
  }, [e, p]), dt(() => {
    if (t) {
      let m;
      const h = t.ownerDocument.defaultView ?? window, g = /* @__PURE__ */ Tr((b) => {
        const S = Ji(i.current).includes(CSS.escape(b.animationName));
        if (b.target === t && S && (p("ANIMATION_END"), !s.current)) {
          const C = t.style.animationFillMode;
          t.style.animationFillMode = "forwards", m = h.setTimeout(() => {
            t.style.animationFillMode === "forwards" && (t.style.animationFillMode = C);
          });
        }
      }, "handleAnimationEnd"), x = /* @__PURE__ */ Tr((b) => {
        b.target === t && (a.current = Ji(i.current));
      }, "handleAnimationStart");
      return t.addEventListener("animationstart", x), t.addEventListener("animationcancel", g), t.addEventListener("animationend", g), () => {
        h.clearTimeout(m), t.removeEventListener("animationstart", x), t.removeEventListener("animationcancel", g), t.removeEventListener("animationend", g);
      };
    } else
      p("ANIMATION_END");
  }, [t, p]), {
    isPresent: ["mounted", "unmountSuspended"].includes(f),
    ref: w.useCallback((m) => {
      if (m) {
        const h = getComputedStyle(m);
        i.current = h, c.current = Ji(h);
      } else
        i.current = null;
      r(m);
    }, [])
  };
}
Tr(Ik, "usePresence");
function sh(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
Tr(sh, "setRef");
function Tk(...e) {
  const t = w.useRef(e);
  return t.current = e, w.useCallback((r) => {
    const i = t.current;
    let s = !1;
    const a = i.map((c) => {
      const u = sh(c, r);
      return !s && typeof u == "function" && (s = !0), u;
    });
    if (s)
      return () => {
        for (let c = 0; c < a.length; c++) {
          const u = a[c];
          typeof u == "function" ? u() : sh(i[c], null);
        }
      };
  }, []);
}
Tr(Tk, "useStableComposedRefs");
function Ji(e) {
  return (e == null ? void 0 : e.animationName) || "none";
}
Tr(Ji, "getAnimationName");
function Dk(e) {
  var i, s;
  let t = (i = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : i.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
Tr(Dk, "getElementRef");
var ZT = Object.defineProperty, um = (e, t) => ZT(e, "name", { value: t, configurable: !0 }), Cc = 0, Jn = null;
function JT(e) {
  return _s(), e.children;
}
um(JT, "FocusGuards");
function _s() {
  w.useEffect(() => {
    Jn || (Jn = { start: ah(), end: ah() });
    const { start: e, end: t } = Jn;
    return document.body.firstElementChild !== e && document.body.insertAdjacentElement("afterbegin", e), document.body.lastElementChild !== t && document.body.insertAdjacentElement("beforeend", t), Cc++, () => {
      Cc === 1 && (Jn == null || Jn.start.remove(), Jn == null || Jn.end.remove(), Jn = null), Cc = Math.max(0, Cc - 1);
    };
  }, []);
}
um(_s, "useFocusGuards");
function ah() {
  const e = document.createElement("span");
  return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
um(ah, "createFocusGuard");
var tr = function() {
  return tr = Object.assign || function(t) {
    for (var r, i = 1, s = arguments.length; i < s; i++) {
      r = arguments[i];
      for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, tr.apply(this, arguments);
};
function Ak(e, t) {
  var r = {};
  for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (r[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, i = Object.getOwnPropertySymbols(e); s < i.length; s++)
      t.indexOf(i[s]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[s]) && (r[i[s]] = e[i[s]]);
  return r;
}
function eD(e, t, r) {
  if (r || arguments.length === 2) for (var i = 0, s = t.length, a; i < s; i++)
    (a || !(i in t)) && (a || (a = Array.prototype.slice.call(t, 0, i)), a[i] = t[i]);
  return e.concat(a || Array.prototype.slice.call(t));
}
var Vc = "right-scroll-bar-position", Bc = "width-before-scroll-bar", tD = "with-scroll-bars-hidden", nD = "--removed-body-scroll-bar-size";
function vp(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function rD(e, t) {
  var r = w.useState(function() {
    return {
      // value
      value: e,
      // last callback
      callback: t,
      // "memoized" public interface
      facade: {
        get current() {
          return r.value;
        },
        set current(i) {
          var s = r.value;
          s !== i && (r.value = i, r.callback(i, s));
        }
      }
    };
  })[0];
  return r.callback = t, r.facade;
}
var oD = typeof window < "u" ? w.useLayoutEffect : w.useEffect, Zv = /* @__PURE__ */ new WeakMap();
function iD(e, t) {
  var r = rD(null, function(i) {
    return e.forEach(function(s) {
      return vp(s, i);
    });
  });
  return oD(function() {
    var i = Zv.get(r);
    if (i) {
      var s = new Set(i), a = new Set(e), c = r.current;
      s.forEach(function(u) {
        a.has(u) || vp(u, null);
      }), a.forEach(function(u) {
        s.has(u) || vp(u, c);
      });
    }
    Zv.set(r, e);
  }, [e]), r;
}
function sD(e) {
  return e;
}
function aD(e, t) {
  t === void 0 && (t = sD);
  var r = [], i = !1, s = {
    read: function() {
      if (i)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return r.length ? r[r.length - 1] : e;
    },
    useMedium: function(a) {
      var c = t(a, i);
      return r.push(c), function() {
        r = r.filter(function(u) {
          return u !== c;
        });
      };
    },
    assignSyncMedium: function(a) {
      for (i = !0; r.length; ) {
        var c = r;
        r = [], c.forEach(a);
      }
      r = {
        push: function(u) {
          return a(u);
        },
        filter: function() {
          return r;
        }
      };
    },
    assignMedium: function(a) {
      i = !0;
      var c = [];
      if (r.length) {
        var u = r;
        r = [], u.forEach(a), c = r;
      }
      var f = function() {
        var m = c;
        c = [], m.forEach(a);
      }, p = function() {
        return Promise.resolve().then(f);
      };
      p(), r = {
        push: function(m) {
          c.push(m), p();
        },
        filter: function(m) {
          return c = c.filter(m), r;
        }
      };
    }
  };
  return s;
}
function lD(e) {
  e === void 0 && (e = {});
  var t = aD(null);
  return t.options = tr({ async: !0, ssr: !1 }, e), t;
}
var zk = function(e) {
  var t = e.sideCar, r = Ak(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var i = t.read();
  if (!i)
    throw new Error("Sidecar medium not found");
  return w.createElement(i, tr({}, r));
};
zk.isSideCarExport = !0;
function cD(e, t) {
  return e.useMedium(t), zk;
}
var Ok = lD(), xp = function() {
}, Tu = w.forwardRef(function(e, t) {
  var r = w.useRef(null), i = w.useState({
    onScrollCapture: xp,
    onWheelCapture: xp,
    onTouchMoveCapture: xp
  }), s = i[0], a = i[1], c = e.forwardProps, u = e.children, f = e.className, p = e.removeScrollBar, m = e.enabled, h = e.shards, g = e.sideCar, x = e.noRelative, b = e.noIsolation, _ = e.inert, S = e.allowPinchZoom, C = e.as, N = C === void 0 ? "div" : C, E = e.gapMode, M = Ak(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), A = g, j = iD([r, t]), O = tr(tr({}, M), s);
  return w.createElement(
    w.Fragment,
    null,
    m && w.createElement(A, { sideCar: Ok, removeScrollBar: p, shards: h, noRelative: x, noIsolation: b, inert: _, setCallbacks: a, allowPinchZoom: !!S, lockRef: r, gapMode: E }),
    c ? w.cloneElement(w.Children.only(u), tr(tr({}, O), { ref: j })) : w.createElement(N, tr({}, O, { className: f, ref: j }), u)
  );
});
Tu.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Tu.classNames = {
  fullWidth: Bc,
  zeroRight: Vc
};
var uD = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function dD() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = uD();
  return t && e.setAttribute("nonce", t), e;
}
function fD(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function pD(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var hD = function() {
  var e = 0, t = null;
  return {
    add: function(r) {
      e == 0 && (t = dD()) && (fD(t, r), pD(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, mD = function() {
  var e = hD();
  return function(t, r) {
    w.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && r]);
  };
}, Lk = function() {
  var e = mD(), t = function(r) {
    var i = r.styles, s = r.dynamic;
    return e(i, s), null;
  };
  return t;
}, gD = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, wp = function(e) {
  return parseInt(e || "", 10) || 0;
}, yD = function(e) {
  var t = window.getComputedStyle(document.body), r = t[e === "padding" ? "paddingLeft" : "marginLeft"], i = t[e === "padding" ? "paddingTop" : "marginTop"], s = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [wp(r), wp(i), wp(s)];
}, vD = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return gD;
  var t = yD(e), r = document.documentElement.clientWidth, i = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, i - r + t[2] - t[0])
  };
}, xD = Lk(), ls = "data-scroll-locked", wD = function(e, t, r, i) {
  var s = e.left, a = e.top, c = e.right, u = e.gap;
  return r === void 0 && (r = "margin"), `
  .`.concat(tD, ` {
   overflow: hidden `).concat(i, `;
   padding-right: `).concat(u, "px ").concat(i, `;
  }
  body[`).concat(ls, `] {
    overflow: hidden `).concat(i, `;
    overscroll-behavior: contain;
    `).concat([
    t && "position: relative ".concat(i, ";"),
    r === "margin" && `
    padding-left: `.concat(s, `px;
    padding-top: `).concat(a, `px;
    padding-right: `).concat(c, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(u, "px ").concat(i, `;
    `),
    r === "padding" && "padding-right: ".concat(u, "px ").concat(i, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(Vc, ` {
    right: `).concat(u, "px ").concat(i, `;
  }
  
  .`).concat(Bc, ` {
    margin-right: `).concat(u, "px ").concat(i, `;
  }
  
  .`).concat(Vc, " .").concat(Vc, ` {
    right: 0 `).concat(i, `;
  }
  
  .`).concat(Bc, " .").concat(Bc, ` {
    margin-right: 0 `).concat(i, `;
  }
  
  body[`).concat(ls, `] {
    `).concat(nD, ": ").concat(u, `px;
  }
`);
}, Jv = function() {
  var e = parseInt(document.body.getAttribute(ls) || "0", 10);
  return isFinite(e) ? e : 0;
}, bD = function() {
  w.useEffect(function() {
    return document.body.setAttribute(ls, (Jv() + 1).toString()), function() {
      var e = Jv() - 1;
      e <= 0 ? document.body.removeAttribute(ls) : document.body.setAttribute(ls, e.toString());
    };
  }, []);
}, kD = function(e) {
  var t = e.noRelative, r = e.noImportant, i = e.gapMode, s = i === void 0 ? "margin" : i;
  bD();
  var a = w.useMemo(function() {
    return vD(s);
  }, [s]);
  return w.createElement(xD, { styles: wD(a, !t, s, r ? "" : "!important") });
}, lh = !1;
if (typeof window < "u")
  try {
    var Ec = Object.defineProperty({}, "passive", {
      get: function() {
        return lh = !0, !0;
      }
    });
    window.addEventListener("test", Ec, Ec), window.removeEventListener("test", Ec, Ec);
  } catch {
    lh = !1;
  }
var qi = lh ? { passive: !1 } : !1, _D = function(e) {
  return e.tagName === "TEXTAREA";
}, $k = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var r = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    r[t] !== "hidden" && // contains scroll inside self
    !(r.overflowY === r.overflowX && !_D(e) && r[t] === "visible")
  );
}, SD = function(e) {
  return $k(e, "overflowY");
}, CD = function(e) {
  return $k(e, "overflowX");
}, ex = function(e, t) {
  var r = t.ownerDocument, i = t;
  do {
    typeof ShadowRoot < "u" && i instanceof ShadowRoot && (i = i.host);
    var s = Fk(e, i);
    if (s) {
      var a = Hk(e, i), c = a[1], u = a[2];
      if (c > u)
        return !0;
    }
    i = i.parentNode;
  } while (i && i !== r.body);
  return !1;
}, ED = function(e) {
  var t = e.scrollTop, r = e.scrollHeight, i = e.clientHeight;
  return [
    t,
    r,
    i
  ];
}, MD = function(e) {
  var t = e.scrollLeft, r = e.scrollWidth, i = e.clientWidth;
  return [
    t,
    r,
    i
  ];
}, Fk = function(e, t) {
  return e === "v" ? SD(t) : CD(t);
}, Hk = function(e, t) {
  return e === "v" ? ED(t) : MD(t);
}, ND = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, PD = function(e, t, r, i, s) {
  var a = ND(e, window.getComputedStyle(t).direction), c = a * i, u = r.target, f = t.contains(u), p = !1, m = c > 0, h = 0, g = 0;
  do {
    if (!u)
      break;
    var x = Hk(e, u), b = x[0], _ = x[1], S = x[2], C = _ - S - a * b;
    (b || C) && Fk(e, u) && (h += C, g += b);
    var N = u.parentNode;
    u = N && N.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? N.host : N;
  } while (
    // portaled content
    !f && u !== document.body || // self content
    f && (t.contains(u) || t === u)
  );
  return (m && Math.abs(h) < 1 || !m && Math.abs(g) < 1) && (p = !0), p;
}, Mc = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, tx = function(e) {
  return [e.deltaX, e.deltaY];
}, nx = function(e) {
  return e && "current" in e ? e.current : e;
}, RD = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, jD = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, ID = 0, Qi = [];
function TD(e) {
  var t = w.useRef([]), r = w.useRef([0, 0]), i = w.useRef(), s = w.useState(ID++)[0], a = w.useState(Lk)[0], c = w.useRef(e);
  w.useEffect(function() {
    c.current = e;
  }, [e]), w.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(s));
      var _ = eD([e.lockRef.current], (e.shards || []).map(nx), !0).filter(Boolean);
      return _.forEach(function(S) {
        return S.classList.add("allow-interactivity-".concat(s));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(s)), _.forEach(function(S) {
          return S.classList.remove("allow-interactivity-".concat(s));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var u = w.useCallback(function(_, S) {
    if ("touches" in _ && _.touches.length === 2 || _.type === "wheel" && _.ctrlKey)
      return !c.current.allowPinchZoom;
    var C = Mc(_), N = r.current, E = "deltaX" in _ ? _.deltaX : N[0] - C[0], M = "deltaY" in _ ? _.deltaY : N[1] - C[1], A, j = _.target, O = Math.abs(E) > Math.abs(M) ? "h" : "v";
    if ("touches" in _ && O === "h" && j.type === "range")
      return !1;
    var L = window.getSelection(), V = L && L.anchorNode, q = V ? V === j || V.contains(j) : !1;
    if (q)
      return !1;
    var U = ex(O, j);
    if (!U)
      return !0;
    if (U ? A = O : (A = O === "v" ? "h" : "v", U = ex(O, j)), !U)
      return !1;
    if (!i.current && "changedTouches" in _ && (E || M) && (i.current = A), !A)
      return !0;
    var ee = i.current || A;
    return PD(ee, S, _, ee === "h" ? E : M);
  }, []), f = w.useCallback(function(_) {
    var S = _;
    if (!(!Qi.length || Qi[Qi.length - 1] !== a)) {
      var C = "deltaY" in S ? tx(S) : Mc(S), N = t.current.filter(function(A) {
        return A.name === S.type && (A.target === S.target || S.target === A.shadowParent) && RD(A.delta, C);
      })[0];
      if (N && N.should) {
        S.cancelable && S.preventDefault();
        return;
      }
      if (!N) {
        var E = (c.current.shards || []).map(nx).filter(Boolean).filter(function(A) {
          return A.contains(S.target);
        }), M = E.length > 0 ? u(S, E[0]) : !c.current.noIsolation;
        M && S.cancelable && S.preventDefault();
      }
    }
  }, []), p = w.useCallback(function(_, S, C, N) {
    var E = { name: _, delta: S, target: C, should: N, shadowParent: DD(C) };
    t.current.push(E), setTimeout(function() {
      t.current = t.current.filter(function(M) {
        return M !== E;
      });
    }, 1);
  }, []), m = w.useCallback(function(_) {
    r.current = Mc(_), i.current = void 0;
  }, []), h = w.useCallback(function(_) {
    p(_.type, tx(_), _.target, u(_, e.lockRef.current));
  }, []), g = w.useCallback(function(_) {
    p(_.type, Mc(_), _.target, u(_, e.lockRef.current));
  }, []);
  w.useEffect(function() {
    return Qi.push(a), e.setCallbacks({
      onScrollCapture: h,
      onWheelCapture: h,
      onTouchMoveCapture: g
    }), document.addEventListener("wheel", f, qi), document.addEventListener("touchmove", f, qi), document.addEventListener("touchstart", m, qi), function() {
      Qi = Qi.filter(function(_) {
        return _ !== a;
      }), document.removeEventListener("wheel", f, qi), document.removeEventListener("touchmove", f, qi), document.removeEventListener("touchstart", m, qi);
    };
  }, []);
  var x = e.removeScrollBar, b = e.inert;
  return w.createElement(
    w.Fragment,
    null,
    b ? w.createElement(a, { styles: jD(s) }) : null,
    x ? w.createElement(kD, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function DD(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const AD = cD(Ok, TD);
var qa = w.forwardRef(function(e, t) {
  return w.createElement(Tu, tr({}, e, { ref: t, sideCar: AD }));
});
qa.classNames = Tu.classNames;
var zD = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, Zi = /* @__PURE__ */ new WeakMap(), Nc = /* @__PURE__ */ new WeakMap(), Pc = {}, bp = 0, Vk = function(e) {
  return e && (e.host || Vk(e.parentNode));
}, OD = function(e, t) {
  return t.map(function(r) {
    if (e.contains(r))
      return r;
    var i = Vk(r);
    return i && e.contains(i) ? i : (console.error("aria-hidden", r, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(r) {
    return !!r;
  });
}, LD = function(e, t, r, i) {
  var s = OD(t, Array.isArray(e) ? e : [e]);
  Pc[r] || (Pc[r] = /* @__PURE__ */ new WeakMap());
  var a = Pc[r], c = [], u = /* @__PURE__ */ new Set(), f = new Set(s), p = function(h) {
    !h || u.has(h) || (u.add(h), p(h.parentNode));
  };
  s.forEach(p);
  var m = function(h) {
    !h || f.has(h) || Array.prototype.forEach.call(h.children, function(g) {
      if (u.has(g))
        m(g);
      else
        try {
          var x = g.getAttribute(i), b = x !== null && x !== "false", _ = (Zi.get(g) || 0) + 1, S = (a.get(g) || 0) + 1;
          Zi.set(g, _), a.set(g, S), c.push(g), _ === 1 && b && Nc.set(g, !0), S === 1 && g.setAttribute(r, "true"), b || g.setAttribute(i, "true");
        } catch (C) {
          console.error("aria-hidden: cannot operate on ", g, C);
        }
    });
  };
  return m(t), u.clear(), bp++, function() {
    c.forEach(function(h) {
      var g = Zi.get(h) - 1, x = a.get(h) - 1;
      Zi.set(h, g), a.set(h, x), g || (Nc.has(h) || h.removeAttribute(i), Nc.delete(h)), x || h.removeAttribute(r);
    }), bp--, bp || (Zi = /* @__PURE__ */ new WeakMap(), Zi = /* @__PURE__ */ new WeakMap(), Nc = /* @__PURE__ */ new WeakMap(), Pc = {});
  };
}, Du = function(e, t, r) {
  r === void 0 && (r = "data-aria-hidden");
  var i = Array.from(Array.isArray(e) ? e : [e]), s = zD(e);
  return s ? (i.push.apply(i, Array.from(s.querySelectorAll("[aria-live], script"))), LD(i, s, r, "aria-hidden")) : function() {
    return null;
  };
}, $D = Object.defineProperty, hn = (e, t) => $D(e, "name", { value: t, configurable: !0 }), dm = "Dialog", [Bk, fL] = /* @__PURE__ */ Pn(dm), [FD, ur] = Bk(dm), Wk = /* @__PURE__ */ hn((e) => {
  const {
    __scopeDialog: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    modal: c = !0
  } = e, u = w.useRef(null), f = w.useRef(null), { nodes: p, registry: m } = ju(), [h, g] = Ir({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: dm
  }), [x, b] = w.useState(0), [_, S] = w.useState(0);
  return /* @__PURE__ */ y.jsx(
    FD,
    {
      scope: t,
      triggerRef: u,
      contentRef: f,
      contentId: kt(),
      titleId: kt(),
      descriptionId: kt(),
      titlePresent: x > 0,
      descriptionPresent: _ > 0,
      setTitleCount: b,
      setDescriptionCount: S,
      open: h,
      onOpenChange: g,
      onOpenToggle: w.useCallback(() => g((C) => !C), [g]),
      modal: c,
      branchNodes: p,
      branchRegistry: m,
      children: r
    }
  );
}, "Dialog"), Uk = "DialogPortal", [HD, Yk] = Bk(Uk, {
  forceMount: void 0
}), Gk = /* @__PURE__ */ hn((e) => {
  const { __scopeDialog: t, forceMount: r, children: i, container: s } = e, a = ur(Uk, t);
  return /* @__PURE__ */ y.jsx(HD, { scope: t, forceMount: r, children: w.Children.map(i, (c) => /* @__PURE__ */ y.jsx(cr, { present: r || a.open, children: /* @__PURE__ */ y.jsx(Ka, { asChild: !0, container: s, children: c }) })) });
}, "DialogPortal"), ch = "DialogOverlay", Xk = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ hn(function(t, r) {
    const i = Yk(ch, t.__scopeDialog), { forceMount: s = i.forceMount, ...a } = t, c = ur(ch, t.__scopeDialog);
    return c.modal ? /* @__PURE__ */ y.jsx(cr, { present: s || c.open, children: /* @__PURE__ */ y.jsx(BD, { ...a, ref: r }) }) : null;
  }, "DialogOverlay")
), VD = /* @__PURE__ */ Bn("DialogOverlay.RemoveScroll"), BD = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ hn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = ur(ch, i), c = bk(), u = Be(r, c);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ y.jsx(
        qa,
        {
          as: VD,
          allowPinchZoom: !0,
          shards: w.useMemo(
            () => [a.contentRef, ...a.branchNodes.map((f) => ({ current: f }))],
            [a.contentRef, a.branchNodes]
          ),
          children: /* @__PURE__ */ y.jsx(
            We.div,
            {
              "data-state": fm(a.open),
              ...s,
              ref: u,
              style: { pointerEvents: "auto", ...s.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), Ta = "DialogContent", Kk = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ hn(function(t, r) {
    const i = Yk(Ta, t.__scopeDialog), { forceMount: s = i.forceMount, ...a } = t, c = ur(Ta, t.__scopeDialog);
    return /* @__PURE__ */ y.jsx(cr, { present: s || c.open, children: c.modal ? /* @__PURE__ */ y.jsx(WD, { ...a, ref: r }) : /* @__PURE__ */ y.jsx(UD, { ...a, ref: r }) });
  }, "DialogContent")
), WD = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ hn(function(t, r) {
    const i = ur(Ta, t.__scopeDialog), s = w.useRef(null), a = Be(r, i.contentRef, s);
    return w.useEffect(() => {
      const c = s.current;
      if (c) return Du(c);
    }, []), /* @__PURE__ */ y.jsx(
      qk,
      {
        ...t,
        ref: a,
        trapFocus: i.open,
        disableOutsidePointerEvents: i.open,
        onCloseAutoFocus: Pe(t.onCloseAutoFocus, (c) => {
          var u;
          c.preventDefault(), (u = i.triggerRef.current) == null || u.focus();
        }),
        onPointerDownOutside: Pe(t.onPointerDownOutside, (c) => {
          const u = c.detail.originalEvent, f = u.button === 0 && u.ctrlKey === !0;
          (u.button === 2 || f) && c.preventDefault();
        }),
        onFocusOutside: Pe(
          t.onFocusOutside,
          (c) => c.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), UD = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ hn(function(t, r) {
    const i = ur(Ta, t.__scopeDialog), s = w.useRef(!1), a = w.useRef(!1);
    return /* @__PURE__ */ y.jsx(
      qk,
      {
        ...t,
        ref: r,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (c) => {
          var u, f;
          (u = t.onCloseAutoFocus) == null || u.call(t, c), c.defaultPrevented || (s.current || (f = i.triggerRef.current) == null || f.focus(), c.preventDefault()), s.current = !1, a.current = !1;
        },
        onInteractOutside: (c) => {
          var p, m;
          (p = t.onInteractOutside) == null || p.call(t, c), c.defaultPrevented || (s.current = !0, c.detail.originalEvent.type === "pointerdown" && (a.current = !0));
          const u = c.target;
          ((m = i.triggerRef.current) == null ? void 0 : m.contains(u)) && c.preventDefault(), c.detail.originalEvent.type === "focusin" && a.current && c.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), qk = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ hn(function(t, r) {
    const {
      __scopeDialog: i,
      trapFocus: s,
      onOpenAutoFocus: a,
      onCloseAutoFocus: c,
      "aria-describedby": u,
      children: f,
      ...p
    } = t, m = ur(Ta, i);
    return _s(), /* @__PURE__ */ y.jsx(Ru, { registry: m.branchRegistry, children: /* @__PURE__ */ y.jsx(
      Pu,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: m.branchNodes,
        onMountAutoFocus: a,
        onUnmountAutoFocus: c,
        children: /* @__PURE__ */ y.jsx(
          Xa,
          {
            role: "dialog",
            id: m.contentId,
            "aria-labelledby": m.titlePresent ? m.titleId : void 0,
            "aria-describedby": m.descriptionPresent ? Qk(u, m.descriptionId) : u,
            "data-state": fm(m.open),
            ...p,
            ref: r,
            deferPointerDownOutside: !0,
            onDismiss: () => m.onOpenChange(!1),
            children: f
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), YD = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ hn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = ur("DialogTitle", i), { setTitleCount: c } = a;
    return dt(() => (c((u) => u + 1), () => c((u) => u - 1)), [c]), /* @__PURE__ */ y.jsx(We.h2, { id: a.titleId, ...s, ref: r });
  }, "DialogTitle")
), GD = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ hn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = ur("DialogDescription", i), { setDescriptionCount: c } = a;
    return dt(() => (c((u) => u + 1), () => c((u) => u - 1)), [c]), /* @__PURE__ */ y.jsx(We.p, { id: a.descriptionId, ...s, ref: r });
  }, "DialogDescription")
), XD = "DialogClose", KD = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ hn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = ur(XD, i);
    return /* @__PURE__ */ y.jsx(
      We.button,
      {
        type: "button",
        ...s,
        ref: r,
        onClick: Pe(t.onClick, () => a.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function Qk(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
hn(Qk, "concatAriaDescribedby");
function fm(e) {
  return e ? "open" : "closed";
}
hn(fm, "getState");
var qD = Object.defineProperty, wt = (e, t) => qD(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Au(e) {
  const t = e + "CollectionProvider", [r, i] = /* @__PURE__ */ Pn(t), [s, a] = r(
    t,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), c = /* @__PURE__ */ wt((_) => {
    const { scope: S, children: C } = _, N = w.useRef(null), E = w.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ y.jsx(s, { scope: S, itemMap: E, collectionRef: N, children: C });
  }, "CollectionProvider");
  c.displayName = t;
  const u = e + "CollectionSlot", f = /* @__PURE__ */ Bn(u), p = w.forwardRef(
    (_, S) => {
      const { scope: C, children: N } = _, E = a(u, C), M = Be(S, E.collectionRef);
      return /* @__PURE__ */ y.jsx(f, { ref: M, children: N });
    }
  );
  p.displayName = u;
  const m = e + "CollectionItemSlot", h = "data-radix-collection-item", g = /* @__PURE__ */ Bn(m), x = w.forwardRef(
    (_, S) => {
      const { scope: C, children: N, ...E } = _, M = w.useRef(null), A = Be(S, M), j = a(m, C);
      return w.useEffect(() => (j.itemMap.set(M, { ref: M, ...E }), () => void j.itemMap.delete(M))), /* @__PURE__ */ y.jsx(g, { [h]: "", ref: A, children: N });
    }
  );
  x.displayName = m;
  function b(_) {
    const S = a(e + "CollectionConsumer", _);
    return w.useCallback(() => {
      const N = S.collectionRef.current;
      if (!N) return [];
      const E = Array.from(N.querySelectorAll(`[${h}]`));
      return Array.from(S.itemMap.values()).sort(
        (j, O) => E.indexOf(j.ref.current) - E.indexOf(O.ref.current)
      );
    }, [S.collectionRef, S.itemMap]);
  }
  return wt(b, "useCollection"), [
    { Provider: c, Slot: p, ItemSlot: x },
    b,
    i
  ];
}
wt(Au, "createCollection");
var rx = /* @__PURE__ */ new WeakMap(), ut, un, Rc = (un = class extends Map {
  constructor(r) {
    super(r);
    gy(this, ut);
    Uf(this, ut, [...super.keys()]), rx.set(this, !0);
  }
  set(r, i) {
    return rx.get(this) && !this.has(r) && It(this, ut).push(r), super.set(r, i), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(r, i, s) {
    const a = this.has(i), c = a ? this.size : this.size + 1, u = pm(r), f = u >= 0 ? Math.min(u, c - 1) : Math.max(c + u, 0);
    if (a ? It(this, ut).indexOf(i) === f : f === this.size)
      return this.set(i, s), this;
    const p = It(this, ut).filter((h) => h !== i);
    p.splice(f, 0, i);
    const m = p.map((h) => [
      h,
      h === i ? s : this.get(h)
    ]);
    this.clear();
    for (const [h, g] of m)
      this.set(h, g);
    return this;
  }
  with(r, i, s) {
    const a = new un(this);
    return a.insert(r, i, s), a;
  }
  before(r) {
    const i = It(this, ut).indexOf(r) - 1;
    if (!(i < 0))
      return this.entryAt(i);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(r, i, s) {
    const a = It(this, ut).indexOf(r);
    if (a === -1)
      return this;
    const c = It(this, ut).indexOf(i), u = c !== -1 && c < a ? a - 1 : a;
    return this.insert(u, i, s);
  }
  after(r) {
    let i = It(this, ut).indexOf(r);
    if (i = i === -1 || i === this.size - 1 ? -1 : i + 1, i !== -1)
      return this.entryAt(i);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(r, i, s) {
    const a = It(this, ut).indexOf(r);
    if (a === -1)
      return this;
    const c = It(this, ut).indexOf(i), u = c !== -1 && c <= a ? a : a + 1;
    return this.insert(u, i, s);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return Uf(this, ut, []), super.clear();
  }
  delete(r) {
    const i = super.delete(r);
    return i && It(this, ut).splice(It(this, ut).indexOf(r), 1), i;
  }
  deleteAt(r) {
    const i = this.keyAt(r);
    return i !== void 0 ? this.delete(i) : !1;
  }
  at(r) {
    const i = Wc(It(this, ut), r);
    if (i !== void 0)
      return this.get(i);
  }
  entryAt(r) {
    const i = Wc(It(this, ut), r);
    if (i !== void 0)
      return [i, this.get(i)];
  }
  indexOf(r) {
    return It(this, ut).indexOf(r);
  }
  keyAt(r) {
    return Wc(It(this, ut), r);
  }
  from(r, i) {
    const s = this.indexOf(r);
    if (s === -1)
      return;
    let a = s + i;
    return a < 0 && (a = 0), a >= this.size && (a = this.size - 1), this.at(a);
  }
  keyFrom(r, i) {
    const s = this.indexOf(r);
    if (s === -1)
      return;
    let a = s + i;
    return a < 0 && (a = 0), a >= this.size && (a = this.size - 1), this.keyAt(a);
  }
  find(r, i) {
    let s = 0;
    for (const a of this) {
      if (Reflect.apply(r, i, [a, s, this]))
        return a;
      s++;
    }
  }
  findIndex(r, i) {
    let s = 0;
    for (const a of this) {
      if (Reflect.apply(r, i, [a, s, this]))
        return s;
      s++;
    }
    return -1;
  }
  filter(r, i) {
    const s = [];
    let a = 0;
    for (const c of this)
      Reflect.apply(r, i, [c, a, this]) && s.push(c), a++;
    return new un(s);
  }
  map(r, i) {
    const s = [];
    let a = 0;
    for (const c of this)
      s.push([c[0], Reflect.apply(r, i, [c, a, this])]), a++;
    return new un(s);
  }
  reduce(...r) {
    const [i, s] = r, a = r.length > 1;
    if (!a && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let c = 0, u = s;
    for (const f of this)
      c === 0 && !a ? u = f : u = Reflect.apply(i, this, [u, f, c, this]), c++;
    return u;
  }
  reduceRight(...r) {
    const [i, s] = r, a = r.length > 1;
    if (!a && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let c = s;
    for (let u = this.size - 1; u >= 0; u--) {
      const f = this.entryAt(u);
      u === this.size - 1 && !a ? c = f : c = Reflect.apply(i, this, [c, f, u, this]);
    }
    return c;
  }
  /**
   * Sorts the dictionary in place. This method mutates the dictionary and
   * returns a reference to the same object
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  sort(r) {
    if (typeof r != "function")
      throw new TypeError("OrderedDict.sort requires a compare function");
    const i = [...this.entries()].sort(r);
    this.clear();
    for (const [s, a] of i)
      this.set(s, a);
    return this;
  }
  /**
   * Returns a copy of the dictionary with its elements sorted.
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  toSorted(r) {
    if (typeof r != "function")
      throw new TypeError("OrderedDict.toSorted requires a compare function");
    const i = [...this.entries()].sort(r);
    return new un(i);
  }
  toReversed() {
    const r = new un();
    for (let i = this.size - 1; i >= 0; i--) {
      const s = this.keyAt(i), a = this.get(s);
      r.set(s, a);
    }
    return r;
  }
  toSpliced(...r) {
    const i = [...this.entries()];
    return i.splice(...r), new un(i);
  }
  slice(r, i) {
    const s = new un();
    for (const a of It(this, ut).slice(r, i))
      s.set(a, this.get(a));
    return s;
  }
  every(r, i) {
    let s = 0;
    for (const a of this) {
      if (!Reflect.apply(r, i, [a, s, this]))
        return !1;
      s++;
    }
    return !0;
  }
  some(r, i) {
    let s = 0;
    for (const a of this) {
      if (Reflect.apply(r, i, [a, s, this]))
        return !0;
      s++;
    }
    return !1;
  }
}, ut = new WeakMap(), wt(un, "OrderedDict"), un);
function Wc(e, t) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(e, t);
  const r = Zk(e, t);
  return r === -1 ? void 0 : e[r];
}
wt(Wc, "at");
function Zk(e, t) {
  const r = e.length, i = pm(t), s = i >= 0 ? i : r + i;
  return s < 0 || s >= r ? -1 : s;
}
wt(Zk, "toSafeIndex");
function pm(e) {
  return e !== e || e === 0 ? 0 : Math.trunc(e);
}
wt(pm, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function QD(e) {
  const t = e + "CollectionProvider", [r, i] = /* @__PURE__ */ Pn(t), [s, a] = r(t);
  s.displayName = e + "CollectionStableContextProvider";
  const [c, u] = r(t);
  c.displayName = e + "CollectionStatefulContextProvider";
  const f = /* @__PURE__ */ wt(({ state: j, ...O }) => j ? /* @__PURE__ */ y.jsx(m, { ...O, state: j }) : /* @__PURE__ */ y.jsx(p, { ...O }), "CollectionProvider");
  f.displayName = t;
  const p = /* @__PURE__ */ wt((j) => {
    const O = N();
    return /* @__PURE__ */ y.jsx(m, { ...j, state: O });
  }, "CollectionInit");
  p.displayName = e + "CollectionInit";
  const m = /* @__PURE__ */ wt((j) => {
    const { scope: O, children: L, state: V } = j, q = w.useRef(null), [U, ee] = w.useState(
      null
    ), K = Be(q, ee), [I, H] = V, F = w.useRef(
      new Rc()
    ), B = w.useCallback(() => {
      const D = F.current;
      return t_(D) || D.sort(Uc), D;
    }, []);
    return w.useEffect(() => {
      if (!U)
        return;
      const D = n_(() => {
        H(($) => {
          const z = $.toSorted(Uc);
          return z.some(([R], X) => $.keyAt(X) !== R) ? z : $;
        });
      });
      return D.observe(U, {
        childList: !0,
        subtree: !0
      }), () => {
        D.disconnect();
      };
    }, [U, H]), /* @__PURE__ */ y.jsx(
      s,
      {
        scope: O,
        collectionElementRef: K,
        collectionElementRefObject: q,
        getCollection: B,
        setCollection: H,
        registryRef: F,
        children: /* @__PURE__ */ y.jsx(
          c,
          {
            scope: O,
            collectionElement: U,
            collection: I,
            children: L
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  m.displayName = e + "CollectionProviderImpl";
  const h = e + "CollectionSlot", g = /* @__PURE__ */ Bn(h), x = w.forwardRef(
    (j, O) => {
      const { scope: L, children: V } = j, q = a(h, L), U = Be(O, q.collectionElementRef);
      return /* @__PURE__ */ y.jsx(g, { ref: U, children: V });
    }
  );
  x.displayName = h;
  const b = e + "CollectionItemSlot", _ = "data-radix-collection-item", S = /* @__PURE__ */ Bn(b), C = w.forwardRef(
    (j, O) => {
      const { scope: L, children: V, ...q } = j, U = w.useRef(null), ee = a(b, L), { setCollection: K, registryRef: I } = ee, H = w.useRef(q);
      Jk(H.current, q) || (H.current = q);
      const F = H.current, B = w.useCallback(
        (z) => {
          const T = I.current;
          z ? T.set(z, {
            ...H.current,
            element: z
          }) : U.current && T.delete(U.current);
        },
        [I]
      ), D = Be(O, B, U);
      dt(() => {
        const z = U.current, T = I.current;
        z && T.has(z) && T.set(z, { ...F, element: z });
      }, [F, I]);
      const $ = w.useRef(null);
      return w.useEffect(() => {
        const z = U.current, T = $.current;
        ((T == null ? void 0 : T.element) ?? null) === z && (!z || (T == null ? void 0 : T.itemData) === F) || ($.current = z ? { element: z, itemData: F } : null, K((R) => {
          const X = new Rc(R);
          return T && T.element !== z && X.delete(T.element), z && X.set(z, { ...F, element: z }), X.sort(Uc);
        }));
      }), w.useEffect(() => () => {
        const z = $.current;
        $.current = null, z && K((T) => {
          if (!T.has(z.element))
            return T;
          const R = new Rc(T);
          return R.delete(z.element), R;
        });
      }, [K]), /* @__PURE__ */ y.jsx(S, { [_]: "", ref: D, children: V });
    }
  );
  C.displayName = b;
  function N() {
    return w.useState(new Rc());
  }
  wt(N, "useInitCollection");
  function E(j) {
    const { collection: O } = u(e + "CollectionConsumer", j);
    return O;
  }
  wt(E, "useCollection");
  function M(j) {
    const { getCollection: O } = a(e + "CollectionConsumer", j);
    return O;
  }
  return wt(M, "useGetCollection"), [
    { Provider: f, Slot: x, ItemSlot: C },
    {
      createCollectionScope: i,
      useCollection: E,
      useGetCollection: M,
      useInitCollection: N
    }
  ];
}
wt(QD, "createCollection");
function Jk(e, t) {
  if (e === t) return !0;
  if (typeof e != "object" || typeof t != "object" || e == null || t == null) return !1;
  const r = Object.keys(e), i = Object.keys(t);
  if (r.length !== i.length) return !1;
  for (const s of r)
    if (!Object.prototype.hasOwnProperty.call(t, s) || e[s] !== t[s]) return !1;
  return !0;
}
wt(Jk, "shallowEqual");
function e_(e, t) {
  return !!(t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING);
}
wt(e_, "isElementPreceding");
function t_(e) {
  let t;
  for (const r of e.keys()) {
    if (t) {
      const i = t.compareDocumentPosition(r);
      if (!(i & Node.DOCUMENT_POSITION_DISCONNECTED) && i & Node.DOCUMENT_POSITION_PRECEDING)
        return !1;
    }
    t = r;
  }
  return !0;
}
wt(t_, "isInDocumentOrder");
function Uc(e, t) {
  return !e[1].element || !t[1].element ? 0 : e_(e[1].element, t[1].element) ? -1 : 1;
}
wt(Uc, "sortByDocumentPosition");
function n_(e) {
  return new MutationObserver((r) => {
    for (const i of r)
      if (i.type === "childList") {
        e();
        return;
      }
  });
}
wt(n_, "getChildListObserver");
var ZD = Object.defineProperty, JD = (e, t) => ZD(e, "name", { value: t, configurable: !0 }), eA = {
  LTR: "ltr"
}, tA = w.createContext(void 0);
function zu(e) {
  const t = w.useContext(tA);
  return e || t || eA.LTR;
}
JD(zu, "useDirection");
const nA = ["top", "right", "bottom", "left"], mo = Math.min, Pr = Math.max, cu = Math.round, jc = Math.floor, Rr = (e) => ({
  x: e,
  y: e
}), rA = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function r_(e, t, r) {
  return Pr(e, mo(t, r));
}
function Dr(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function go(e) {
  return e.split("-")[0];
}
function Ss(e) {
  return e.split("-")[1];
}
function hm(e) {
  return e === "x" ? "y" : "x";
}
function mm(e) {
  return e === "y" ? "height" : "width";
}
function nr(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function gm(e) {
  return hm(nr(e));
}
function oA(e, t, r) {
  r === void 0 && (r = !1);
  const i = Ss(e), s = gm(e), a = mm(s);
  let c = s === "x" ? i === (r ? "end" : "start") ? "right" : "left" : i === "start" ? "bottom" : "top";
  return t.reference[a] > t.floating[a] && (c = uu(c)), [c, uu(c)];
}
function iA(e) {
  const t = uu(e);
  return [uh(e), t, uh(t)];
}
function uh(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const ox = ["left", "right"], ix = ["right", "left"], sA = ["top", "bottom"], aA = ["bottom", "top"];
function lA(e, t, r) {
  switch (e) {
    case "top":
    case "bottom":
      return r ? t ? ix : ox : t ? ox : ix;
    case "left":
    case "right":
      return t ? sA : aA;
    default:
      return [];
  }
}
function cA(e, t, r, i) {
  const s = Ss(e);
  let a = lA(go(e), r === "start", i);
  return s && (a = a.map((c) => c + "-" + s), t && (a = a.concat(a.map(uh)))), a;
}
function uu(e) {
  const t = go(e);
  return rA[t] + e.slice(t.length);
}
function uA(e) {
  var t, r, i, s;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (r = e.right) != null ? r : 0,
    bottom: (i = e.bottom) != null ? i : 0,
    left: (s = e.left) != null ? s : 0
  };
}
function o_(e) {
  return typeof e != "number" ? uA(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function du(e) {
  const {
    x: t,
    y: r,
    width: i,
    height: s
  } = e;
  return {
    width: i,
    height: s,
    top: r,
    left: t,
    right: t + i,
    bottom: r + s,
    x: t,
    y: r
  };
}
function sx(e, t, r) {
  let {
    reference: i,
    floating: s
  } = e;
  const a = nr(t), c = gm(t), u = mm(c), f = go(t), p = a === "y", m = i.x + i.width / 2 - s.width / 2, h = i.y + i.height / 2 - s.height / 2, g = i[u] / 2 - s[u] / 2;
  let x;
  switch (f) {
    case "top":
      x = {
        x: m,
        y: i.y - s.height
      };
      break;
    case "bottom":
      x = {
        x: m,
        y: i.y + i.height
      };
      break;
    case "right":
      x = {
        x: i.x + i.width,
        y: h
      };
      break;
    case "left":
      x = {
        x: i.x - s.width,
        y: h
      };
      break;
    default:
      x = {
        x: i.x,
        y: i.y
      };
  }
  const b = Ss(t);
  return b && (x[c] += g * (b === "end" ? 1 : -1) * (r && p ? -1 : 1)), x;
}
async function dA(e, t) {
  var r;
  t === void 0 && (t = {});
  const {
    x: i,
    y: s,
    platform: a,
    rects: c,
    elements: u,
    strategy: f
  } = e, {
    boundary: p = "clippingAncestors",
    rootBoundary: m = "viewport",
    elementContext: h = "floating",
    altBoundary: g = !1,
    padding: x = 0
  } = Dr(t, e), b = o_(x), S = u[g ? h === "floating" ? "reference" : "floating" : h], C = du(await a.getClippingRect({
    element: (r = await (a.isElement == null ? void 0 : a.isElement(S))) == null || r ? S : S.contextElement || await (a.getDocumentElement == null ? void 0 : a.getDocumentElement(u.floating)),
    boundary: p,
    rootBoundary: m,
    strategy: f
  })), N = h === "floating" ? {
    x: i,
    y: s,
    width: c.floating.width,
    height: c.floating.height
  } : c.reference, E = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(u.floating)), M = await (a.isElement == null ? void 0 : a.isElement(E)) && await (a.getScale == null ? void 0 : a.getScale(E)) || {
    x: 1,
    y: 1
  }, A = du(a.convertOffsetParentRelativeRectToViewportRelativeRect ? await a.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: u,
    rect: N,
    offsetParent: E,
    strategy: f
  }) : N);
  return {
    top: (C.top - A.top + b.top) / M.y,
    bottom: (A.bottom - C.bottom + b.bottom) / M.y,
    left: (C.left - A.left + b.left) / M.x,
    right: (A.right - C.right + b.right) / M.x
  };
}
const fA = 50, pA = async (e, t, r) => {
  const {
    placement: i = "bottom",
    strategy: s = "absolute",
    middleware: a = [],
    platform: c
  } = r, u = c.detectOverflow ? c : {
    ...c,
    detectOverflow: dA
  }, f = await (c.isRTL == null ? void 0 : c.isRTL(t));
  let p = await c.getElementRects({
    reference: e,
    floating: t,
    strategy: s
  }), {
    x: m,
    y: h
  } = sx(p, i, f), g = i, x = 0;
  const b = {};
  for (let _ = 0; _ < a.length; _++) {
    const S = a[_];
    if (!S)
      continue;
    const {
      name: C,
      fn: N
    } = S, {
      x: E,
      y: M,
      data: A,
      reset: j
    } = await N({
      x: m,
      y: h,
      initialPlacement: i,
      placement: g,
      strategy: s,
      middlewareData: b,
      rects: p,
      platform: u,
      elements: {
        reference: e,
        floating: t
      }
    });
    m = E ?? m, h = M ?? h, b[C] = {
      ...b[C],
      ...A
    }, j && x < fA && (x++, typeof j == "object" && (j.placement && (g = j.placement), j.rects && (p = j.rects === !0 ? await c.getElementRects({
      reference: e,
      floating: t,
      strategy: s
    }) : j.rects), {
      x: m,
      y: h
    } = sx(p, g, f)), _ = -1);
  }
  return {
    x: m,
    y: h,
    placement: g,
    strategy: s,
    middlewareData: b
  };
}, hA = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      x: r,
      y: i,
      placement: s,
      rects: a,
      platform: c,
      elements: u,
      middlewareData: f
    } = t, {
      element: p,
      padding: m = 0
    } = Dr(e, t) || {};
    if (p == null)
      return {};
    const h = o_(m), g = {
      x: r,
      y: i
    }, x = gm(s), b = mm(x), _ = await c.getDimensions(p), S = x === "y", C = S ? "top" : "left", N = S ? "bottom" : "right", E = S ? "clientHeight" : "clientWidth", M = a.reference[b] + a.reference[x] - g[x] - a.floating[b], A = g[x] - a.reference[x], j = await (c.getOffsetParent == null ? void 0 : c.getOffsetParent(p));
    let O = j ? j[E] : 0;
    (!O || !await (c.isElement == null ? void 0 : c.isElement(j))) && (O = u.floating[E] || a.floating[b]);
    const L = M / 2 - A / 2, V = O / 2 - _[b] / 2 - 1, q = mo(h[C], V), U = mo(h[N], V), ee = O - _[b] - U, K = O / 2 - _[b] / 2 + L, I = r_(q, K, ee), H = !f.arrow && Ss(s) != null && K !== I && a.reference[b] / 2 - (K < q ? q : U) - _[b] / 2 < 0, F = H ? K < q ? K - q : K - ee : 0;
    return {
      [x]: g[x] + F,
      data: {
        [x]: I,
        centerOffset: K - I - F,
        ...H && {
          alignmentOffset: F
        }
      },
      reset: H
    };
  }
}), mA = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var r, i;
      const {
        placement: s,
        middlewareData: a,
        rects: c,
        initialPlacement: u,
        platform: f,
        elements: p
      } = t, {
        mainAxis: m = !0,
        crossAxis: h = !0,
        fallbackPlacements: g,
        fallbackStrategy: x = "bestFit",
        fallbackAxisSideDirection: b = "none",
        flipAlignment: _ = !0,
        ...S
      } = Dr(e, t);
      if ((r = a.arrow) != null && r.alignmentOffset)
        return {};
      const C = go(s), N = nr(u), E = go(u) === u, M = await (f.isRTL == null ? void 0 : f.isRTL(p.floating)), A = g || (E || !_ ? [uu(u)] : iA(u)), j = b !== "none";
      !g && j && A.push(...cA(u, _, b, M));
      const O = [u, ...A], L = await f.detectOverflow(t, S), V = [];
      let q = ((i = a.flip) == null ? void 0 : i.overflows) || [];
      if (m && V.push(L[C]), h) {
        const I = oA(s, c, M);
        V.push(L[I[0]], L[I[1]]);
      }
      if (q = [...q, {
        placement: s,
        overflows: V
      }], !V.every((I) => I <= 0)) {
        var U, ee;
        const I = (((U = a.flip) == null ? void 0 : U.index) || 0) + 1, H = O[I];
        if (H && (!(h === "alignment" ? N !== nr(H) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        q.every((D) => nr(D.placement) === N ? D.overflows[0] > 0 : !0)))
          return {
            data: {
              index: I,
              overflows: q
            },
            reset: {
              placement: H
            }
          };
        let F = (ee = q.filter((B) => B.overflows[0] <= 0).sort((B, D) => B.overflows[1] - D.overflows[1])[0]) == null ? void 0 : ee.placement;
        if (!F)
          switch (x) {
            case "bestFit": {
              var K;
              const B = (K = q.filter((D) => {
                if (j) {
                  const $ = nr(D.placement);
                  return $ === N || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  $ === "y";
                }
                return !0;
              }).map((D) => [D.placement, D.overflows.filter(($) => $ > 0).reduce(($, z) => $ + z, 0)]).sort((D, $) => D[1] - $[1])[0]) == null ? void 0 : K[0];
              B && (F = B);
              break;
            }
            case "initialPlacement":
              F = u;
              break;
          }
        if (s !== F)
          return {
            reset: {
              placement: F
            }
          };
      }
      return {};
    }
  };
};
function ax(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function lx(e) {
  return nA.some((t) => e[t] >= 0);
}
const gA = function(e) {
  return e === void 0 && (e = {}), {
    name: "hide",
    options: e,
    async fn(t) {
      const {
        rects: r,
        platform: i
      } = t, {
        strategy: s = "referenceHidden",
        ...a
      } = Dr(e, t);
      switch (s) {
        case "referenceHidden": {
          const c = await i.detectOverflow(t, {
            ...a,
            elementContext: "reference"
          }), u = ax(c, r.reference);
          return {
            data: {
              referenceHiddenOffsets: u,
              referenceHidden: lx(u)
            }
          };
        }
        case "escaped": {
          const c = await i.detectOverflow(t, {
            ...a,
            altBoundary: !0
          }), u = ax(c, r.floating);
          return {
            data: {
              escapedOffsets: u,
              escaped: lx(u)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, i_ = /* @__PURE__ */ new Set(["left", "top"]);
async function yA(e, t) {
  const {
    placement: r,
    platform: i,
    elements: s
  } = e, a = await (i.isRTL == null ? void 0 : i.isRTL(s.floating)), c = go(r), u = Ss(r), f = nr(r) === "y", p = i_.has(c) ? -1 : 1, m = a && f ? -1 : 1, h = Dr(t, e);
  let {
    mainAxis: g,
    crossAxis: x,
    alignmentAxis: b
  } = typeof h == "number" ? {
    mainAxis: h,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: h.mainAxis || 0,
    crossAxis: h.crossAxis || 0,
    alignmentAxis: h.alignmentAxis
  };
  return u && typeof b == "number" && (x = u === "end" ? b * -1 : b), f ? {
    x: x * m,
    y: g * p
  } : {
    x: g * p,
    y: x * m
  };
}
const vA = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var r, i;
      const {
        x: s,
        y: a,
        placement: c,
        middlewareData: u
      } = t, f = await yA(t, e);
      return c === ((r = u.offset) == null ? void 0 : r.placement) && (i = u.arrow) != null && i.alignmentOffset ? {} : {
        x: s + f.x,
        y: a + f.y,
        data: {
          ...f,
          placement: c
        }
      };
    }
  };
}, xA = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: r,
        y: i,
        placement: s,
        platform: a
      } = t, {
        mainAxis: c = !0,
        crossAxis: u = !1,
        limiter: f = {
          fn: (N) => {
            let {
              x: E,
              y: M
            } = N;
            return {
              x: E,
              y: M
            };
          }
        },
        ...p
      } = Dr(e, t), m = {
        x: r,
        y: i
      }, h = await a.detectOverflow(t, p), g = nr(s), x = hm(g);
      let b = m[x], _ = m[g];
      const S = (N, E) => r_(E + h[N === "y" ? "top" : "left"], E, E - h[N === "y" ? "bottom" : "right"]);
      c && (b = S(x, b)), u && (_ = S(g, _));
      const C = f.fn({
        ...t,
        [x]: b,
        [g]: _
      });
      return {
        ...C,
        data: {
          x: C.x - r,
          y: C.y - i,
          enabled: {
            [x]: c,
            [g]: u
          }
        }
      };
    }
  };
}, wA = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      var r, i;
      const {
        x: s,
        y: a,
        placement: c,
        rects: u,
        middlewareData: f
      } = t, {
        offset: p = 0,
        mainAxis: m = !0,
        crossAxis: h = !0
      } = Dr(e, t), g = {
        x: s,
        y: a
      }, x = nr(c), b = hm(x);
      let _ = g[b], S = g[x];
      const C = Dr(p, t), N = typeof C == "number" ? {
        mainAxis: C,
        crossAxis: 0
      } : {
        mainAxis: (r = C.mainAxis) != null ? r : 0,
        crossAxis: (i = C.crossAxis) != null ? i : 0
      };
      if (m) {
        const A = b === "y" ? "height" : "width", j = u.reference[b] - u.floating[A] + N.mainAxis, O = u.reference[b] + u.reference[A] - N.mainAxis;
        _ < j ? _ = j : _ > O && (_ = O);
      }
      if (h) {
        var E, M;
        const A = b === "y" ? "width" : "height", j = i_.has(go(c)), O = u.reference[x] - u.floating[A] + (j && ((E = f.offset) == null ? void 0 : E[x]) || 0) + (j ? 0 : N.crossAxis), L = u.reference[x] + u.reference[A] + (j ? 0 : ((M = f.offset) == null ? void 0 : M[x]) || 0) - (j ? N.crossAxis : 0);
        S < O ? S = O : S > L && (S = L);
      }
      return {
        [b]: _,
        [x]: S
      };
    }
  };
}, bA = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(t) {
      const {
        placement: r,
        rects: i,
        platform: s,
        elements: a
      } = t, {
        apply: c = () => {
        },
        ...u
      } = Dr(e, t), f = await s.detectOverflow(t, u), p = go(r), m = Ss(r), h = nr(r) === "y", {
        width: g,
        height: x
      } = i.floating;
      let b, _;
      p === "top" || p === "bottom" ? (b = p, _ = m === (await (s.isRTL == null ? void 0 : s.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (_ = p, b = m === "end" ? "top" : "bottom");
      const S = x - f.top - f.bottom, C = g - f.left - f.right, N = mo(x - f[b], S), E = mo(g - f[_], C), M = t.middlewareData.shift, A = !M;
      let j = N, O = E;
      M != null && M.enabled.x && (O = C), M != null && M.enabled.y && (j = S), A && !m && (h ? O = g - 2 * Pr(f.left, f.right) : j = x - 2 * Pr(f.top, f.bottom)), await c({
        ...t,
        availableWidth: O,
        availableHeight: j
      });
      const L = await s.getDimensions(a.floating);
      return g !== L.width || x !== L.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Ou() {
  return typeof window < "u";
}
function Cs(e) {
  return s_(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Jt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Or(e) {
  var t;
  return (t = (s_(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function s_(e) {
  return Ou() ? e instanceof Node || e instanceof Jt(e).Node : !1;
}
function sr(e) {
  return Ou() ? e instanceof Element || e instanceof Jt(e).Element : !1;
}
function ko(e) {
  return Ou() ? e instanceof HTMLElement || e instanceof Jt(e).HTMLElement : !1;
}
function cx(e) {
  return !Ou() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Jt(e).ShadowRoot;
}
function Lu(e) {
  const {
    overflow: t,
    overflowX: r,
    overflowY: i,
    display: s
  } = ar(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + i + r) && s !== "inline" && s !== "contents";
}
function kA(e) {
  return /^(table|td|th)$/.test(Cs(e));
}
function $u(e) {
  try {
    if (e.matches(":popover-open"))
      return !0;
  } catch {
  }
  try {
    return e.matches(":modal");
  } catch {
    return !1;
  }
}
const _A = /transform|translate|scale|rotate|perspective|filter/, SA = /paint|layout|strict|content/, Go = (e) => !!e && e !== "none";
let kp;
function ym(e) {
  const t = sr(e) ? ar(e) : e;
  return Go(t.transform) || Go(t.translate) || Go(t.scale) || Go(t.rotate) || Go(t.perspective) || !vm() && (Go(t.backdropFilter) || Go(t.filter)) || _A.test(t.willChange || "") || SA.test(t.contain || "");
}
function CA(e) {
  let t = li(e);
  for (; ko(t) && !Da(t); ) {
    if (ym(t))
      return t;
    if ($u(t))
      return null;
    t = li(t);
  }
  return null;
}
function vm() {
  return kp == null && (kp = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), kp;
}
function Da(e) {
  return /^(html|body|#document)$/.test(Cs(e));
}
function ar(e) {
  return Jt(e).getComputedStyle(e);
}
function Fu(e) {
  return sr(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function li(e) {
  if (Cs(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    cx(e) && e.host || // Fallback.
    Or(e)
  );
  return cx(t) ? t.host : t;
}
function a_(e) {
  const t = li(e);
  return Da(t) ? (e.ownerDocument || e).body : ko(t) && Lu(t) ? t : a_(t);
}
function Aa(e, t, r) {
  var i;
  t === void 0 && (t = []), r === void 0 && (r = !0);
  const s = a_(e), a = s === ((i = e.ownerDocument) == null ? void 0 : i.body), c = Jt(s);
  if (a) {
    const u = dh(c);
    return t.concat(c, c.visualViewport || [], Lu(s) ? s : [], u && r ? Aa(u) : []);
  } else
    return t.concat(s, Aa(s, [], r));
}
function dh(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function l_(e) {
  const t = ar(e);
  let r = parseFloat(t.width) || 0, i = parseFloat(t.height) || 0;
  const s = ko(e), a = s ? e.offsetWidth : r, c = s ? e.offsetHeight : i, u = cu(r) !== a || cu(i) !== c;
  return u && (r = a, i = c), {
    width: r,
    height: i,
    $: u
  };
}
function xm(e) {
  return sr(e) ? e : e.contextElement;
}
function cs(e) {
  const t = xm(e);
  if (!ko(t))
    return Rr(1);
  const r = t.getBoundingClientRect(), {
    width: i,
    height: s,
    $: a
  } = l_(t);
  let c = (a ? cu(r.width) : r.width) / i, u = (a ? cu(r.height) : r.height) / s;
  return (!c || !Number.isFinite(c)) && (c = 1), (!u || !Number.isFinite(u)) && (u = 1), {
    x: c,
    y: u
  };
}
const EA = /* @__PURE__ */ Rr(0);
function c_(e) {
  const t = Jt(e);
  return !vm() || !t.visualViewport ? EA : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function MA(e, t, r) {
  return t === void 0 && (t = !1), !!r && t && r === Jt(e);
}
function ci(e, t, r, i) {
  t === void 0 && (t = !1), r === void 0 && (r = !1);
  const s = e.getBoundingClientRect(), a = xm(e);
  let c = Rr(1);
  t && (i ? sr(i) && (c = cs(i)) : c = cs(e));
  const u = MA(a, r, i) ? c_(a) : Rr(0);
  let f = (s.left + u.x) / c.x, p = (s.top + u.y) / c.y, m = s.width / c.x, h = s.height / c.y;
  if (a && i) {
    const g = Jt(a), x = sr(i) ? Jt(i) : i;
    let b = g, _ = dh(b);
    for (; _ && x !== b; ) {
      const S = cs(_), C = _.getBoundingClientRect(), N = ar(_), E = C.left + (_.clientLeft + parseFloat(N.paddingLeft)) * S.x, M = C.top + (_.clientTop + parseFloat(N.paddingTop)) * S.y;
      f *= S.x, p *= S.y, m *= S.x, h *= S.y, f += E, p += M, b = Jt(_), _ = dh(b);
    }
  }
  return du({
    width: m,
    height: h,
    x: f,
    y: p
  });
}
function Hu(e, t) {
  const r = Fu(e).scrollLeft;
  return t ? t.left + r : ci(Or(e)).left + r;
}
function u_(e, t) {
  const r = e.getBoundingClientRect(), i = r.left + t.scrollLeft - Hu(e, r), s = r.top + t.scrollTop;
  return {
    x: i,
    y: s
  };
}
function NA(e) {
  let {
    elements: t,
    rect: r,
    offsetParent: i,
    strategy: s
  } = e;
  const a = s === "fixed", c = Or(i), u = t ? $u(t.floating) : !1;
  if (i === c || u && a)
    return r;
  let f = {
    scrollLeft: 0,
    scrollTop: 0
  }, p = Rr(1);
  const m = Rr(0), h = ko(i);
  if ((h || !a) && ((Cs(i) !== "body" || Lu(c)) && (f = Fu(i)), h)) {
    const x = ci(i);
    p = cs(i), m.x = x.x + i.clientLeft, m.y = x.y + i.clientTop;
  }
  const g = c && !h && !a ? u_(c, f) : Rr(0);
  return {
    width: r.width * p.x,
    height: r.height * p.y,
    x: r.x * p.x - f.scrollLeft * p.x + m.x + g.x,
    y: r.y * p.y - f.scrollTop * p.y + m.y + g.y
  };
}
function PA(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function RA(e) {
  const t = Fu(e), r = e.ownerDocument.body, i = Pr(e.scrollWidth, e.clientWidth, r.scrollWidth, r.clientWidth), s = Pr(e.scrollHeight, e.clientHeight, r.scrollHeight, r.clientHeight);
  let a = -t.scrollLeft + Hu(e);
  const c = -t.scrollTop;
  return ar(r).direction === "rtl" && (a += Pr(e.clientWidth, r.clientWidth) - i), {
    width: i,
    height: s,
    x: a,
    y: c
  };
}
const jA = 25;
function IA(e, t, r) {
  r === void 0 && (r = "viewport");
  const i = r === "layoutViewport", s = Jt(e), a = Or(e), c = s.visualViewport;
  let u = a.clientWidth, f = a.clientHeight, p = 0, m = 0;
  if (c) {
    const g = !vm() || t === "fixed";
    i ? g || (p = -c.offsetLeft, m = -c.offsetTop) : (u = c.width, f = c.height, g && (p = c.offsetLeft, m = c.offsetTop));
  }
  if (Hu(a) <= 0) {
    const g = a.ownerDocument, x = g.body, b = getComputedStyle(x), _ = g.compatMode === "CSS1Compat" && parseFloat(b.marginLeft) + parseFloat(b.marginRight) || 0, S = Math.abs(a.clientWidth - x.clientWidth - _), C = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? S / 2 : S;
    C <= jA && (u -= C);
  }
  return {
    width: u,
    height: f,
    x: p,
    y: m
  };
}
function TA(e, t) {
  const r = ci(e, !0, t === "fixed"), i = r.top + e.clientTop, s = r.left + e.clientLeft, a = cs(e), c = e.clientWidth * a.x, u = e.clientHeight * a.y, f = s * a.x, p = i * a.y;
  return {
    width: c,
    height: u,
    x: f,
    y: p
  };
}
function ux(e, t, r) {
  let i;
  if (t === "viewport" || t === "layoutViewport")
    i = IA(e, r, t);
  else if (t === "document")
    i = RA(Or(e));
  else if (sr(t))
    i = TA(t, r);
  else {
    const s = c_(e);
    i = {
      x: t.x - s.x,
      y: t.y - s.y,
      width: t.width,
      height: t.height
    };
  }
  return du(i);
}
function DA(e, t) {
  const r = t.get(e);
  if (r)
    return r;
  let i = Aa(e, [], !1).filter((u) => sr(u) && Cs(u) !== "body"), s = null;
  const a = ar(e).position === "fixed";
  let c = a ? li(e) : e;
  for (; sr(c) && !Da(c); ) {
    const u = ar(c), f = ym(c), p = s ? s.position : a ? "fixed" : "";
    !f && (p === "fixed" || p === "absolute" && u.position === "static") ? i = i.filter((h) => h !== c) : s = u, c = li(c);
  }
  return t.set(e, i), i;
}
function AA(e) {
  let {
    element: t,
    boundary: r,
    rootBoundary: i,
    strategy: s
  } = e;
  const c = [...r === "clippingAncestors" ? $u(t) ? [] : DA(t, this._c) : [].concat(r), i], u = ux(t, c[0], s);
  let f = u.top, p = u.right, m = u.bottom, h = u.left;
  for (let g = 1; g < c.length; g++) {
    const x = ux(t, c[g], s);
    f = Pr(x.top, f), p = mo(x.right, p), m = mo(x.bottom, m), h = Pr(x.left, h);
  }
  return {
    width: p - h,
    height: m - f,
    x: h,
    y: f
  };
}
function zA(e) {
  const {
    width: t,
    height: r
  } = l_(e);
  return {
    width: t,
    height: r
  };
}
function OA(e, t, r) {
  const i = ko(t), s = Or(t), a = r === "fixed", c = ci(e, !0, a, t);
  let u = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const f = Rr(0);
  if ((i || !a) && ((Cs(t) !== "body" || Lu(s)) && (u = Fu(t)), i)) {
    const g = ci(t, !0, a, t);
    f.x = g.x + t.clientLeft, f.y = g.y + t.clientTop;
  }
  !i && s && (f.x = Hu(s));
  const p = s && !i && !a ? u_(s, u) : Rr(0), m = c.left + u.scrollLeft - f.x - p.x, h = c.top + u.scrollTop - f.y - p.y;
  return {
    x: m,
    y: h,
    width: c.width,
    height: c.height
  };
}
function _p(e) {
  return ar(e).position === "static";
}
function dx(e, t) {
  if (!ko(e) || ar(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let r = e.offsetParent;
  return Or(e) === r && (r = r.ownerDocument.body), r;
}
function d_(e, t) {
  const r = Jt(e);
  if ($u(e))
    return r;
  if (!ko(e)) {
    let s = li(e);
    for (; s && !Da(s); ) {
      if (sr(s) && !_p(s))
        return s;
      s = li(s);
    }
    return r;
  }
  let i = dx(e, t);
  for (; i && kA(i) && _p(i); )
    i = dx(i, t);
  return i && Da(i) && _p(i) && !ym(i) ? r : i || CA(e) || r;
}
const LA = async function(e) {
  const t = this.getOffsetParent || d_, r = this.getDimensions, i = await r(e.floating);
  return {
    reference: OA(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: i.width,
      height: i.height
    }
  };
};
function $A(e) {
  return ar(e).direction === "rtl";
}
const FA = {
  convertOffsetParentRelativeRectToViewportRelativeRect: NA,
  getDocumentElement: Or,
  getClippingRect: AA,
  getOffsetParent: d_,
  getElementRects: LA,
  getClientRects: PA,
  getDimensions: zA,
  getScale: cs,
  isElement: sr,
  isRTL: $A
};
function f_(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function HA(e, t, r) {
  let i = null, s;
  const a = Or(e);
  function c() {
    var m;
    clearTimeout(s), (m = i) == null || m.disconnect(), i = null;
  }
  function u(m, h) {
    m === void 0 && (m = !1), h === void 0 && (h = 1), c();
    const g = e.getBoundingClientRect(), {
      left: x,
      top: b,
      width: _,
      height: S
    } = g;
    if (m || t(), !_ || !S)
      return;
    const C = jc(b), N = jc(a.clientWidth - (x + _)), E = jc(a.clientHeight - (b + S)), M = jc(x), j = {
      rootMargin: -C + "px " + -N + "px " + -E + "px " + -M + "px",
      threshold: Pr(0, mo(1, h)) || 1
    };
    let O = !0;
    function L(V) {
      const q = V[0].intersectionRatio;
      if (!f_(g, e.getBoundingClientRect()))
        return u();
      if (q !== h) {
        if (!O)
          return u();
        q ? u(!1, q) : s = setTimeout(() => {
          u(!1, 1e-7);
        }, 1e3);
      }
      O = !1;
    }
    try {
      i = new IntersectionObserver(L, {
        ...j,
        // Handle <iframe>s
        root: a.ownerDocument
      });
    } catch {
      i = new IntersectionObserver(L, j);
    }
    i.observe(e);
  }
  const f = Jt(e), p = () => u(r);
  return f.addEventListener("resize", p), u(!0), () => {
    f.removeEventListener("resize", p), c();
  };
}
function VA(e, t, r, i) {
  i === void 0 && (i = {});
  const {
    ancestorScroll: s = !0,
    ancestorResize: a = !0,
    elementResize: c = typeof ResizeObserver == "function",
    layoutShift: u = typeof IntersectionObserver == "function",
    animationFrame: f = !1
  } = i, p = xm(e), m = s || a ? [...p ? Aa(p) : [], ...t ? Aa(t) : []] : [];
  m.forEach((C) => {
    s && C.addEventListener("scroll", r), a && C.addEventListener("resize", r);
  });
  const h = p && u ? HA(p, r, a) : null;
  let g = -1, x = null;
  c && (x = new ResizeObserver((C) => {
    let [N] = C;
    N && N.target === p && x && t && (x.unobserve(t), cancelAnimationFrame(g), g = requestAnimationFrame(() => {
      var E;
      (E = x) == null || E.observe(t);
    })), r();
  }), p && !f && x.observe(p), t && x.observe(t));
  let b, _ = f ? ci(e) : null;
  f && S();
  function S() {
    const C = ci(e);
    _ && !f_(_, C) && r(), _ = C, b = requestAnimationFrame(S);
  }
  return r(), () => {
    var C;
    m.forEach((N) => {
      s && N.removeEventListener("scroll", r), a && N.removeEventListener("resize", r);
    }), h == null || h(), (C = x) == null || C.disconnect(), x = null, f && cancelAnimationFrame(b);
  };
}
const BA = vA, WA = xA, UA = mA, YA = bA, GA = gA, fx = hA, XA = wA, KA = (e, t, r) => {
  const i = /* @__PURE__ */ new Map(), s = r ?? {}, a = {
    ...FA,
    ...s.platform,
    _c: i
  };
  return pA(e, t, {
    ...s,
    platform: a
  });
};
var qA = typeof document < "u", QA = function() {
}, Yc = qA ? w.useLayoutEffect : QA;
function fu(e, t) {
  if (e === t)
    return !0;
  if (typeof e != typeof t)
    return !1;
  if (typeof e == "function" && e.toString() === t.toString())
    return !0;
  let r, i, s;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (r = e.length, r !== t.length) return !1;
      for (i = r; i-- !== 0; )
        if (!fu(e[i], t[i]))
          return !1;
      return !0;
    }
    if (s = Object.keys(e), r = s.length, r !== Object.keys(t).length)
      return !1;
    for (i = r; i-- !== 0; )
      if (!{}.hasOwnProperty.call(t, s[i]))
        return !1;
    for (i = r; i-- !== 0; ) {
      const a = s[i];
      if (!(a === "_owner" && e.$$typeof) && !fu(e[a], t[a]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function p_(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function px(e, t) {
  const r = p_(e);
  return Math.round(t * r) / r;
}
function Sp(e) {
  const t = w.useRef(e);
  return Yc(() => {
    t.current = e;
  }), t;
}
function ZA(e) {
  e === void 0 && (e = {});
  const {
    placement: t = "bottom",
    strategy: r = "absolute",
    middleware: i = [],
    platform: s,
    elements: {
      reference: a,
      floating: c
    } = {},
    transform: u = !0,
    whileElementsMounted: f,
    open: p
  } = e, [m, h] = w.useState({
    x: 0,
    y: 0,
    strategy: r,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [g, x] = w.useState(i);
  fu(g, i) || x(i);
  const [b, _] = w.useState(null), [S, C] = w.useState(null), N = w.useCallback((D) => {
    D !== j.current && (j.current = D, _(D));
  }, []), E = w.useCallback((D) => {
    D !== O.current && (O.current = D, C(D));
  }, []), M = a || b, A = c || S, j = w.useRef(null), O = w.useRef(null), L = w.useRef(m), V = f != null, q = Sp(f), U = Sp(s), ee = Sp(p), K = w.useCallback(() => {
    if (!j.current || !O.current)
      return;
    const D = {
      placement: t,
      strategy: r,
      middleware: g
    };
    U.current && (D.platform = U.current), KA(j.current, O.current, D).then(($) => {
      const z = {
        ...$,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: ee.current !== !1
      };
      I.current && !fu(L.current, z) && (L.current = z, bs.flushSync(() => {
        h(z);
      }));
    });
  }, [g, t, r, U, ee]);
  Yc(() => {
    p === !1 && L.current.isPositioned && (L.current.isPositioned = !1, h((D) => ({
      ...D,
      isPositioned: !1
    })));
  }, [p]);
  const I = w.useRef(!1);
  Yc(() => (I.current = !0, () => {
    I.current = !1;
  }), []), Yc(() => {
    if (M && (j.current = M), A && (O.current = A), M && A) {
      if (q.current)
        return q.current(M, A, K);
      K();
    }
  }, [M, A, K, q, V]);
  const H = w.useMemo(() => ({
    reference: j,
    floating: O,
    setReference: N,
    setFloating: E
  }), [N, E]), F = w.useMemo(() => ({
    reference: M,
    floating: A
  }), [M, A]), B = w.useMemo(() => {
    const D = {
      position: r,
      left: 0,
      top: 0
    };
    if (!F.floating)
      return D;
    const $ = px(F.floating, m.x), z = px(F.floating, m.y);
    return u ? {
      ...D,
      transform: "translate(" + $ + "px, " + z + "px)",
      ...p_(F.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: r,
      left: $,
      top: z
    };
  }, [r, u, F.floating, m.x, m.y]);
  return w.useMemo(() => ({
    ...m,
    update: K,
    refs: H,
    elements: F,
    floatingStyles: B
  }), [m, K, H, F, B]);
}
const JA = (e) => {
  function t(r) {
    return {}.hasOwnProperty.call(r, "current");
  }
  return {
    name: "arrow",
    options: e,
    fn(r) {
      const {
        element: i,
        padding: s
      } = typeof e == "function" ? e(r) : e;
      return i && t(i) ? i.current != null ? fx({
        element: i.current,
        padding: s
      }).fn(r) : {} : i ? fx({
        element: i,
        padding: s
      }).fn(r) : {};
    }
  };
}, ez = (e, t) => {
  const r = BA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, tz = (e, t) => {
  const r = WA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, nz = (e, t) => ({
  fn: XA(e).fn,
  options: [e, t]
}), rz = (e, t) => {
  const r = UA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, oz = (e, t) => {
  const r = YA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, iz = (e, t) => {
  const r = GA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, sz = (e, t) => {
  const r = JA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
};
var az = Object.defineProperty, lz = (e, t) => az(e, "name", { value: t, configurable: !0 });
function wm(e) {
  const [t, r] = w.useState(void 0);
  return dt(() => {
    if (e) {
      r({ width: e.offsetWidth, height: e.offsetHeight });
      let i = 0;
      const s = new ResizeObserver((a) => {
        if (!Array.isArray(a) || !a.length)
          return;
        const c = a[0];
        window.cancelAnimationFrame(i), i = window.requestAnimationFrame(() => {
          let u, f;
          if ("borderBoxSize" in c) {
            const p = c.borderBoxSize, m = Array.isArray(p) ? p[0] : p;
            u = m.inlineSize, f = m.blockSize;
          } else
            u = e.offsetWidth, f = e.offsetHeight;
          r({ width: u, height: f });
        });
      });
      return s.observe(e, { box: "border-box" }), () => {
        window.cancelAnimationFrame(i), s.unobserve(e);
      };
    } else
      r(void 0);
  }, [e]), t;
}
lz(wm, "useSize");
var cz = Object.defineProperty, po = (e, t) => cz(e, "name", { value: t, configurable: !0 }), hx = {
  Partial: "partial"
}, mx = {
  Optimized: "optimized",
  Always: "always"
}, h_ = "Popper", [m_, _o] = /* @__PURE__ */ Pn(h_), [uz, g_] = m_(h_), Vu = /* @__PURE__ */ po((e) => {
  const { __scopePopper: t, children: r } = e, [i, s] = w.useState(null), [a, c] = w.useState(void 0);
  return /* @__PURE__ */ y.jsx(
    uz,
    {
      scope: t,
      anchor: i,
      onAnchorChange: s,
      placementState: a,
      setPlacementState: c,
      children: r
    }
  );
}, "Popper"), dz = "PopperAnchor", Bu = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ po(function(t, r) {
    const { __scopePopper: i, virtualRef: s, ...a } = t, c = g_(dz, i), u = w.useRef(null), f = c.onAnchorChange, p = w.useCallback(
      (_) => {
        u.current = _, _ && f(_);
      },
      [f]
    ), m = Be(r, p), h = w.useRef(null);
    w.useEffect(() => {
      if (!s)
        return;
      const _ = h.current;
      h.current = s.current, _ !== h.current && f(h.current);
    });
    const g = c.placementState && Uu(c.placementState), x = g == null ? void 0 : g[0], b = g == null ? void 0 : g[1];
    return s ? null : /* @__PURE__ */ y.jsx(
      We.div,
      {
        "data-radix-popper-side": x,
        "data-radix-popper-align": b,
        ...a,
        ref: m
      }
    );
  }, "PopperAnchor")
), y_ = "PopperContent", [fz, pL] = m_(y_), Wu = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ po(function(t, r) {
    var re, ae, pe, ge, ce, he, xe;
    const {
      __scopePopper: i,
      side: s = "bottom",
      sideOffset: a = 0,
      align: c = "center",
      alignOffset: u = 0,
      arrowPadding: f = 0,
      avoidCollisions: p = !0,
      collisionBoundary: m = [],
      collisionPadding: h = 0,
      sticky: g = hx.Partial,
      hideWhenDetached: x = !1,
      updatePositionStrategy: b = mx.Optimized,
      onPlaced: _,
      ...S
    } = t, C = g_(y_, i), [N, E] = w.useState(null), M = Be(r, E), [A, j] = w.useState(null), O = wm(A), L = (O == null ? void 0 : O.width) ?? 0, V = (O == null ? void 0 : O.height) ?? 0, q = s + (c !== "center" ? "-" + c : ""), U = typeof h == "number" ? h : { top: 0, right: 0, bottom: 0, left: 0, ...h }, ee = Array.isArray(m) ? m : [m], K = ee.length > 0, I = {
      padding: U,
      boundary: ee.filter(v_),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: K
    }, { refs: H, floatingStyles: F, placement: B, isPositioned: D, middlewareData: $ } = ZA({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: q,
      whileElementsMounted: /* @__PURE__ */ po((...De) => VA(...De, {
        animationFrame: b === mx.Always
      }), "whileElementsMounted"),
      elements: {
        reference: C.anchor
      },
      middleware: [
        ez({ mainAxis: a + V, alignmentAxis: u }),
        p && tz({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...g === hx.Partial ? { limiter: nz() } : {},
          ...I
        }),
        p && rz({ ...I }),
        oz({
          ...I,
          apply: /* @__PURE__ */ po(({ elements: De, rects: je, availableWidth: Qe, availableHeight: _t }) => {
            const { width: at, height: lt } = je.reference, Dt = De.floating.style;
            Dt.setProperty("--radix-popper-available-width", `${Qe}px`), Dt.setProperty("--radix-popper-available-height", `${_t}px`), Dt.setProperty("--radix-popper-anchor-width", `${at}px`), Dt.setProperty("--radix-popper-anchor-height", `${lt}px`);
          }, "apply")
        }),
        A && sz({ element: A, padding: f }),
        pz({ arrowWidth: L, arrowHeight: V }),
        x && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        iz(
          K ? { strategy: "referenceHidden", ...I } : {
            strategy: "referenceHidden",
            padding: I.padding,
            altBoundary: I.altBoundary
          }
        )
      ]
    }), z = C.setPlacementState;
    dt(() => (z(B), () => {
      z(void 0);
    }), [B, z]);
    const [T, R] = Uu(B), X = Nn(_);
    dt(() => {
      D && (X == null || X());
    }, [D, X]);
    const te = (re = $.arrow) == null ? void 0 : re.x, J = (ae = $.arrow) == null ? void 0 : ae.y, G = ((pe = $.arrow) == null ? void 0 : pe.centerOffset) !== 0, [ie, Q] = w.useState();
    return dt(() => {
      N && Q(window.getComputedStyle(N).zIndex);
    }, [N]), /* @__PURE__ */ y.jsx(
      "div",
      {
        ref: H.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...F,
          transform: D ? F.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: ie,
          "--radix-popper-transform-origin": [
            (ge = $.transformOrigin) == null ? void 0 : ge.x,
            (ce = $.transformOrigin) == null ? void 0 : ce.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((he = $.hide) == null ? void 0 : he.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: t.dir,
        children: /* @__PURE__ */ y.jsx(
          fz,
          {
            scope: i,
            placedSide: T,
            placedAlign: R,
            onArrowChange: j,
            arrowX: te,
            arrowY: J,
            shouldHideArrow: G,
            children: /* @__PURE__ */ y.jsx(
              We.div,
              {
                "data-side": T,
                "data-align": R,
                ...S,
                ref: M,
                style: {
                  ...S.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: D ? (xe = S.style) == null ? void 0 : xe.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function v_(e) {
  return e !== null;
}
po(v_, "isNotNull");
var pz = /* @__PURE__ */ po((e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var S, C, N;
    const { placement: r, rects: i, middlewareData: s } = t, c = ((S = s.arrow) == null ? void 0 : S.centerOffset) !== 0, u = c ? 0 : e.arrowWidth, f = c ? 0 : e.arrowHeight, [p, m] = Uu(r), h = { start: "0%", center: "50%", end: "100%" }[m], g = (((C = s.arrow) == null ? void 0 : C.x) ?? 0) + u / 2, x = (((N = s.arrow) == null ? void 0 : N.y) ?? 0) + f / 2;
    let b = "", _ = "";
    return p === "bottom" ? (b = c ? h : `${g}px`, _ = `${-f}px`) : p === "top" ? (b = c ? h : `${g}px`, _ = `${i.floating.height + f}px`) : p === "right" ? (b = `${-f}px`, _ = c ? h : `${x}px`) : p === "left" && (b = `${i.floating.width + f}px`, _ = c ? h : `${x}px`), { data: { x: b, y: _ } };
  }
}), "transformOrigin");
function Uu(e) {
  const [t, r = "center"] = e.split("-");
  return [t, r];
}
po(Uu, "getSideAndAlignFromPlacement");
var hz = Object.defineProperty, bm = (e, t) => hz(e, "name", { value: t, configurable: !0 }), Cp = !1;
function x_() {
  const [e, t] = w.useState(Cp);
  return w.useEffect(() => {
    Cp || (Cp = !0, t(!0));
  }, []), e;
}
bm(x_, "useIsHydrated");
var w_ = fi[" useSyncExternalStore ".trim().toString()];
function b_() {
  return () => {
  };
}
bm(b_, "subscribe");
function k_() {
  return w_(
    b_,
    () => !0,
    () => !1
  );
}
bm(k_, "useIsHydratedModern");
var mz = typeof w_ == "function" ? k_ : x_, gz = Object.defineProperty, hi = (e, t) => gz(e, "name", { value: t, configurable: !0 }), Ep = "rovingFocusGroup.onEntryFocus", yz = { bubbles: !1, cancelable: !0 }, Yu = "RovingFocusGroup", [fh, __, vz] = /* @__PURE__ */ Au(Yu), [xz, S_] = /* @__PURE__ */ Pn(
  Yu,
  [vz]
), gx = {
  Vertical: "vertical",
  Horizontal: "horizontal"
}, wz = {
  RTL: "rtl"
}, [bz, kz] = xz(Yu), _z = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ hi(function(t, r) {
    return /* @__PURE__ */ y.jsx(fh.Provider, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ y.jsx(fh.Slot, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ y.jsx(Sz, { ...t, ref: r }) }) });
  }, "RovingFocusGroup")
), Sz = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ hi(function(t, r) {
  const {
    __scopeRovingFocusGroup: i,
    orientation: s,
    loop: a = !1,
    dir: c,
    currentTabStopId: u,
    defaultCurrentTabStopId: f,
    onCurrentTabStopIdChange: p,
    onEntryFocus: m,
    preventScrollOnEntryFocus: h = !1,
    ...g
  } = t, x = w.useRef(null), b = Be(r, x), _ = zu(c), [S, C] = Ir({
    prop: u,
    defaultProp: f ?? null,
    onChange: p,
    caller: Yu
  }), [N, E] = w.useState(!1), M = Nn(m), A = __(i), j = w.useRef(!1), [O, L] = w.useState(0);
  return w.useEffect(() => {
    const V = x.current;
    if (V)
      return V.addEventListener(Ep, M), () => V.removeEventListener(Ep, M);
  }, [M]), /* @__PURE__ */ y.jsx(
    bz,
    {
      scope: i,
      orientation: s,
      dir: _,
      loop: a,
      currentTabStopId: S,
      onItemFocus: w.useCallback(
        (V) => C(V),
        [C]
      ),
      onItemShiftTab: w.useCallback(() => E(!0), []),
      onFocusableItemAdd: w.useCallback(
        () => L((V) => V + 1),
        []
      ),
      onFocusableItemRemove: w.useCallback(
        () => L((V) => V - 1),
        []
      ),
      children: /* @__PURE__ */ y.jsx(
        We.div,
        {
          tabIndex: N || O === 0 ? -1 : 0,
          "data-orientation": s,
          ...g,
          ref: b,
          style: { outline: "none", ...t.style },
          onMouseDown: Pe(t.onMouseDown, () => {
            j.current = !0;
          }),
          onFocus: Pe(t.onFocus, (V) => {
            const q = !j.current;
            if (V.target === V.currentTarget && q && !N) {
              const U = new CustomEvent(Ep, yz);
              if (V.currentTarget.dispatchEvent(U), !U.defaultPrevented) {
                const ee = A().filter((B) => B.focusable), K = ee.find((B) => B.active), I = ee.find((B) => B.id === S), F = [K, I, ...ee].filter(
                  Boolean
                ).map((B) => B.ref.current);
                km(F, h);
              }
            }
            j.current = !1;
          }),
          onBlur: Pe(t.onBlur, () => E(!1))
        }
      )
    }
  );
}, "RovingFocusGroupImpl")), Cz = "RovingFocusGroupItem", Ez = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ hi(function(t, r) {
    const {
      __scopeRovingFocusGroup: i,
      focusable: s = !0,
      active: a = !1,
      tabStopId: c,
      children: u,
      ...f
    } = t, p = kt(), m = c || p, h = kz(Cz, i), g = h.currentTabStopId === m, x = __(i), { onFocusableItemAdd: b, onFocusableItemRemove: _, currentTabStopId: S } = h, C = mz();
    return dt(() => {
      if (!(!C || !s))
        return b(), () => _();
    }, [C, s, b, _]), w.useEffect(() => {
      if (!(C || !s))
        return b(), () => _();
    }, [C, s, b, _]), /* @__PURE__ */ y.jsx(
      fh.ItemSlot,
      {
        scope: i,
        id: m,
        focusable: s,
        active: a,
        children: /* @__PURE__ */ y.jsx(
          We.span,
          {
            tabIndex: g ? 0 : -1,
            "data-orientation": h.orientation,
            ...f,
            ref: r,
            onMouseDown: Pe(t.onMouseDown, (N) => {
              s ? h.onItemFocus(m) : N.preventDefault();
            }),
            onFocus: Pe(t.onFocus, () => h.onItemFocus(m)),
            onKeyDown: Pe(t.onKeyDown, (N) => {
              if (N.key === "Tab" && N.shiftKey) {
                h.onItemShiftTab();
                return;
              }
              if (N.target !== N.currentTarget) return;
              const E = E_(N, h.orientation, h.dir);
              if (E !== void 0) {
                if (N.metaKey || N.ctrlKey || N.altKey || N.shiftKey) return;
                N.preventDefault();
                let A = x().filter((j) => j.focusable).map((j) => j.ref.current);
                if (E === "last") A.reverse();
                else if (E === "prev" || E === "next") {
                  E === "prev" && A.reverse();
                  const j = A.indexOf(N.currentTarget);
                  A = h.loop ? M_(A, j + 1) : A.slice(j + 1);
                }
                setTimeout(() => km(A));
              }
            }),
            children: typeof u == "function" ? u({ isCurrentTabStop: g, hasTabStop: S != null }) : u
          }
        )
      }
    );
  }, "RovingFocusGroupItem")
), Mz = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function C_(e, t) {
  return t !== wz.RTL ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
hi(C_, "getDirectionAwareKey");
function E_(e, t, r) {
  const i = C_(e.key, r);
  if (!(t === gx.Vertical && ["ArrowLeft", "ArrowRight"].includes(i)) && !(t === gx.Horizontal && ["ArrowUp", "ArrowDown"].includes(i)))
    return Mz[i];
}
hi(E_, "getFocusIntent");
function km(e, t = !1) {
  const r = document.activeElement;
  for (const i of e)
    if (i === r || (i.focus({ preventScroll: t }), document.activeElement !== r)) return;
}
hi(km, "focusFirst");
function M_(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
hi(M_, "wrapArray");
var Nz = Object.defineProperty, et = (e, t) => Nz(e, "name", { value: t, configurable: !0 }), Pz = ["Enter", " "], Rz = ["ArrowDown", "PageUp", "Home"], N_ = ["ArrowUp", "PageDown", "End"], jz = [...Rz, ...N_], Gu = "Menu", [ph, Iz, Tz] = /* @__PURE__ */ Au(Gu), [mi, P_] = /* @__PURE__ */ Pn(Gu, [
  Tz,
  _o,
  S_
]), _m = _o(), R_ = S_(), [Dz, Qa] = mi(Gu), [Az, Sm] = mi(Gu), zz = /* @__PURE__ */ et((e) => {
  const { __scopeMenu: t, open: r = !1, children: i, dir: s, onOpenChange: a, modal: c = !0 } = e, u = _m(t), [f, p] = w.useState(null), m = w.useRef(!1), h = Nn(a), g = zu(s);
  return w.useEffect(() => {
    const x = /* @__PURE__ */ et(() => {
      m.current = !0, document.addEventListener("pointerdown", b, { capture: !0, once: !0 }), document.addEventListener("pointermove", b, { capture: !0, once: !0 });
    }, "handleKeyDown"), b = /* @__PURE__ */ et(() => m.current = !1, "handlePointer");
    return document.addEventListener("keydown", x, { capture: !0 }), () => {
      document.removeEventListener("keydown", x, { capture: !0 }), document.removeEventListener("pointerdown", b, { capture: !0 }), document.removeEventListener("pointermove", b, { capture: !0 });
    };
  }, []), w.useEffect(() => {
    if (!r)
      return;
    const x = /* @__PURE__ */ et(() => h(!1), "handleBlur");
    return window.addEventListener("blur", x), () => window.removeEventListener("blur", x);
  }, [r, h]), /* @__PURE__ */ y.jsx(Vu, { ...u, children: /* @__PURE__ */ y.jsx(
    Dz,
    {
      scope: t,
      open: r,
      onOpenChange: h,
      content: f,
      onContentChange: p,
      children: /* @__PURE__ */ y.jsx(
        Az,
        {
          scope: t,
          onClose: w.useCallback(() => h(!1), [h]),
          isUsingKeyboardRef: m,
          dir: g,
          modal: c,
          children: i
        }
      )
    }
  ) });
}, "Menu"), Oz = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ et(function(t, r) {
    const { __scopeMenu: i, ...s } = t, a = _m(i);
    return /* @__PURE__ */ y.jsx(Bu, { ...a, ...s, ref: r });
  }, "MenuAnchor")
), j_ = "MenuPortal", [Lz, $z] = mi(j_, {
  forceMount: void 0
}), Fz = /* @__PURE__ */ et((e) => {
  const { __scopeMenu: t, forceMount: r, children: i, container: s } = e, a = Qa(j_, t);
  return /* @__PURE__ */ y.jsx(Lz, { scope: t, forceMount: r, children: /* @__PURE__ */ y.jsx(cr, { present: r || a.open, children: /* @__PURE__ */ y.jsx(Ka, { asChild: !0, container: s, children: i }) }) });
}, "MenuPortal"), ho = "MenuContent", [Hz, I_] = mi(ho), Vz = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ et(function(t, r) {
    const i = $z(ho, t.__scopeMenu), { forceMount: s = i.forceMount, ...a } = t, c = Qa(ho, t.__scopeMenu), u = Sm(ho, t.__scopeMenu);
    return /* @__PURE__ */ y.jsx(ph.Provider, { scope: t.__scopeMenu, children: /* @__PURE__ */ y.jsx(cr, { present: s || c.open, children: /* @__PURE__ */ y.jsx(ph.Slot, { scope: t.__scopeMenu, children: u.modal ? /* @__PURE__ */ y.jsx(Bz, { ...a, ref: r }) : /* @__PURE__ */ y.jsx(Wz, { ...a, ref: r }) }) }) });
  }, "MenuContent")
), Bz = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ et(function(t, r) {
    const i = Qa(ho, t.__scopeMenu), s = w.useRef(null), a = Be(r, s);
    return w.useEffect(() => {
      const c = s.current;
      if (c) return Du(c);
    }, []), /* @__PURE__ */ y.jsx(
      T_,
      {
        ...t,
        ref: a,
        trapFocus: i.open,
        disableOutsidePointerEvents: i.open,
        disableOutsideScroll: !0,
        onFocusOutside: Pe(
          t.onFocusOutside,
          (c) => c.preventDefault(),
          { checkForDefaultPrevented: !1 }
        ),
        onDismiss: () => i.onOpenChange(!1)
      }
    );
  }, "MenuRootContentModal")
), Wz = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ et(function(t, r) {
  const i = Qa(ho, t.__scopeMenu);
  return /* @__PURE__ */ y.jsx(
    T_,
    {
      ...t,
      ref: r,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      disableOutsideScroll: !1,
      onDismiss: () => i.onOpenChange(!1)
    }
  );
}, "MenuRootContentNonModal")), Uz = /* @__PURE__ */ Bn("MenuContent.ScrollLock"), T_ = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ et(function(t, r) {
    const {
      __scopeMenu: i,
      loop: s = !1,
      trapFocus: a,
      onOpenAutoFocus: c,
      onCloseAutoFocus: u,
      disableOutsidePointerEvents: f,
      onEntryFocus: p,
      onEscapeKeyDown: m,
      onPointerDownOutside: h,
      onFocusOutside: g,
      onInteractOutside: x,
      onDismiss: b,
      disableOutsideScroll: _,
      ...S
    } = t, C = Qa(ho, i), N = Sm(ho, i), E = _m(i), M = R_(i), A = Iz(i), [j, O] = w.useState(null), L = w.useRef(null), [V, q] = w.useState(null);
    Iu(V);
    const { nodes: U, registry: ee } = ju(), K = !!(a || _), I = Be(
      r,
      L,
      C.onContentChange,
      q
    ), H = w.useRef(0), F = w.useRef(""), B = w.useRef(0), D = w.useRef(null), $ = w.useRef("right"), z = w.useRef(0), T = w.useMemo(
      () => _ ? [L, ...U.map((G) => ({ current: G }))] : [],
      [L, U, _]
    ), R = _ ? qa : w.Fragment, X = _ ? {
      as: Uz,
      allowPinchZoom: !0,
      shards: T
    } : void 0, te = /* @__PURE__ */ et((G) => {
      var xe, De;
      const ie = F.current + G, Q = A().filter((je) => !je.disabled), re = document.activeElement, ae = (xe = Q.find((je) => je.ref.current === re)) == null ? void 0 : xe.textValue, pe = Q.map((je) => je.textValue), ge = L_(pe, ie, ae), ce = (De = Q.find((je) => je.textValue === ge)) == null ? void 0 : De.ref.current;
      function he(je) {
        F.current = je, window.clearTimeout(H.current), je !== "" && (H.current = window.setTimeout(() => he(""), 1e3));
      }
      et(he, "updateSearch"), he(ie), ce && setTimeout(() => ce.focus());
    }, "handleTypeaheadSearch");
    w.useEffect(() => () => window.clearTimeout(H.current), []), _s();
    const J = w.useCallback((G) => {
      var Q, re;
      return $.current === ((Q = D.current) == null ? void 0 : Q.side) && F_(G, (re = D.current) == null ? void 0 : re.area);
    }, []);
    return /* @__PURE__ */ y.jsx(
      Hz,
      {
        scope: i,
        searchRef: F,
        onItemEnter: w.useCallback(
          (G) => {
            J(G) && G.preventDefault();
          },
          [J]
        ),
        onItemLeave: w.useCallback(
          (G) => {
            var ie;
            J(G) || ((ie = L.current) == null || ie.focus(), O(null));
          },
          [J]
        ),
        onTriggerLeave: w.useCallback(
          (G) => {
            J(G) && G.preventDefault();
          },
          [J]
        ),
        pointerGraceTimerRef: B,
        onPointerGraceIntentChange: w.useCallback((G) => {
          D.current = G;
        }, []),
        children: /* @__PURE__ */ y.jsx(Ru, { registry: K ? ee : null, children: /* @__PURE__ */ y.jsx(R, { ...X, children: /* @__PURE__ */ y.jsx(
          Pu,
          {
            asChild: !0,
            trapped: a,
            branches: U,
            onMountAutoFocus: Pe(c, (G) => {
              var ie;
              G.preventDefault(), (ie = L.current) == null || ie.focus({ preventScroll: !0 });
            }),
            onUnmountAutoFocus: u,
            children: /* @__PURE__ */ y.jsx(
              Xa,
              {
                asChild: !0,
                disableOutsidePointerEvents: f,
                onEscapeKeyDown: m,
                onPointerDownOutside: h,
                onFocusOutside: g,
                onInteractOutside: x,
                onDismiss: b,
                children: /* @__PURE__ */ y.jsx(
                  _z,
                  {
                    asChild: !0,
                    ...M,
                    dir: N.dir,
                    orientation: "vertical",
                    loop: s,
                    currentTabStopId: j,
                    onCurrentTabStopIdChange: O,
                    onEntryFocus: Pe(p, (G) => {
                      N.isUsingKeyboardRef.current || G.preventDefault();
                    }),
                    preventScrollOnEntryFocus: !0,
                    children: /* @__PURE__ */ y.jsx(
                      Wu,
                      {
                        role: "menu",
                        "aria-orientation": "vertical",
                        "data-state": D_(C.open),
                        "data-radix-menu-content": "",
                        dir: N.dir,
                        ...E,
                        ...S,
                        ref: I,
                        style: { outline: "none", ...S.style },
                        onKeyDown: Pe(S.onKeyDown, (G) => {
                          const Q = G.target.closest("[data-radix-menu-content]") === G.currentTarget, re = G.ctrlKey || G.altKey || G.metaKey, ae = G.key.length === 1;
                          Q && (G.key === "Tab" && G.preventDefault(), !re && ae && te(G.key));
                          const pe = L.current;
                          if (G.target !== pe || !jz.includes(G.key)) return;
                          G.preventDefault();
                          const ce = A().filter((he) => !he.disabled).map((he) => he.ref.current);
                          N_.includes(G.key) && ce.reverse(), z_(ce);
                        }),
                        onBlur: Pe(t.onBlur, (G) => {
                          G.currentTarget.contains(G.target) || (window.clearTimeout(H.current), F.current = "");
                        }),
                        onPointerMove: Pe(
                          t.onPointerMove,
                          pu((G) => {
                            const ie = G.target, Q = z.current !== G.clientX;
                            if (G.currentTarget.contains(ie) && Q) {
                              const re = G.clientX > z.current ? "right" : "left";
                              $.current = re, z.current = G.clientX;
                            }
                          })
                        )
                      }
                    )
                  }
                )
              }
            )
          }
        ) }) })
      }
    );
  }, "MenuContentImpl")
), hh = "MenuItem", yx = "menu.itemSelect", Yz = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ et(function(t, r) {
    const { disabled: i = !1, onSelect: s, ...a } = t, c = w.useRef(null), u = Sm(hh, t.__scopeMenu), f = I_(hh, t.__scopeMenu), p = Be(r, c), m = w.useRef(!1), h = /* @__PURE__ */ et(() => {
      const g = c.current;
      if (!i && g) {
        const x = new CustomEvent(yx, { bubbles: !0, cancelable: !0 });
        g.addEventListener(yx, (b) => s == null ? void 0 : s(b), { once: !0 }), am(g, x), x.defaultPrevented ? m.current = !1 : u.onClose();
      }
    }, "handleSelect");
    return /* @__PURE__ */ y.jsx(
      Gz,
      {
        ...a,
        ref: p,
        disabled: i,
        onClick: Pe(t.onClick, h),
        onPointerDown: (g) => {
          var x;
          (x = t.onPointerDown) == null || x.call(t, g), m.current = !0;
        },
        onPointerUp: Pe(t.onPointerUp, (g) => {
          var x;
          m.current || (x = g.currentTarget) == null || x.click();
        }),
        onKeyDown: Pe(t.onKeyDown, (g) => {
          i || g.target !== g.currentTarget || f.searchRef.current !== "" && g.key === " " || Pz.includes(g.key) && (g.currentTarget.click(), g.preventDefault());
        })
      }
    );
  }, "MenuItem")
), Gz = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ et(function(t, r) {
    const { __scopeMenu: i, disabled: s = !1, textValue: a, ...c } = t, u = I_(hh, i), f = R_(i), p = w.useRef(null), m = Be(r, p), [h, g] = w.useState(!1), [x, b] = w.useState("");
    return w.useEffect(() => {
      const _ = p.current;
      _ && b((_.textContent ?? "").trim());
    }, [c.children]), /* @__PURE__ */ y.jsx(
      ph.ItemSlot,
      {
        scope: i,
        disabled: s,
        textValue: a ?? x,
        children: /* @__PURE__ */ y.jsx(Ez, { asChild: !0, ...f, focusable: !s, children: /* @__PURE__ */ y.jsx(
          We.div,
          {
            role: "menuitem",
            "data-highlighted": h ? "" : void 0,
            "aria-disabled": s || void 0,
            "data-disabled": s ? "" : void 0,
            ...c,
            ref: m,
            onPointerMove: Pe(
              t.onPointerMove,
              pu((_) => {
                s ? u.onItemLeave(_) : (u.onItemEnter(_), _.defaultPrevented || _.currentTarget.focus({ preventScroll: !0 }));
              })
            ),
            onPointerLeave: Pe(
              t.onPointerLeave,
              pu((_) => u.onItemLeave(_))
            ),
            onFocus: Pe(t.onFocus, () => g(!0)),
            onBlur: Pe(t.onBlur, () => g(!1))
          }
        ) })
      }
    );
  }, "MenuItemImpl")
), Xz = "MenuRadioGroup", [hL, mL] = mi(
  Xz,
  { value: void 0, onValueChange: /* @__PURE__ */ et(() => {
  }, "onValueChange") }
), Kz = "MenuItemIndicator", [gL, yL] = mi(
  Kz,
  { checked: !1 }
), qz = "MenuSub", [vL, xL] = mi(qz);
function D_(e) {
  return e ? "open" : "closed";
}
et(D_, "getOpenState");
function A_(e) {
  return e === "indeterminate";
}
et(A_, "isIndeterminate");
function Qz(e) {
  return A_(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
et(Qz, "getCheckedState");
function z_(e) {
  const t = document.activeElement;
  for (const r of e)
    if (r === t || (r.focus(), document.activeElement !== t)) return;
}
et(z_, "focusFirst");
function O_(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
et(O_, "wrapArray");
function L_(e, t, r) {
  const s = t.length > 1 && Array.from(t).every((p) => p === t[0]) ? t[0] : t, a = r ? e.indexOf(r) : -1;
  let c = O_(e, Math.max(a, 0));
  s.length === 1 && (c = c.filter((p) => p !== r));
  const f = c.find(
    (p) => p.toLowerCase().startsWith(s.toLowerCase())
  );
  return f !== r ? f : void 0;
}
et(L_, "getNextMatch");
function $_(e, t) {
  const { x: r, y: i } = e;
  let s = !1;
  for (let a = 0, c = t.length - 1; a < t.length; c = a++) {
    const u = t[a], f = t[c], p = u.x, m = u.y, h = f.x, g = f.y;
    m > i != g > i && r < (h - p) * (i - m) / (g - m) + p && (s = !s);
  }
  return s;
}
et($_, "isPointInPolygon");
function F_(e, t) {
  if (!t) return !1;
  const r = { x: e.clientX, y: e.clientY };
  return $_(r, t);
}
et(F_, "isPointerInGraceArea");
function pu(e) {
  return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}
et(pu, "whenMouse");
var Zz = Object.defineProperty, Za = (e, t) => Zz(e, "name", { value: t, configurable: !0 }), Cm = "DropdownMenu", [Jz, wL] = /* @__PURE__ */ Pn(
  Cm,
  [P_]
), Ja = P_(), [eO, H_] = Jz(Cm), tO = /* @__PURE__ */ Za((e) => {
  const {
    __scopeDropdownMenu: t,
    children: r,
    dir: i,
    open: s,
    defaultOpen: a,
    onOpenChange: c,
    modal: u = !0
  } = e, f = Ja(t), p = w.useRef(null), [m, h] = Ir({
    prop: s,
    defaultProp: a ?? !1,
    onChange: c,
    caller: Cm
  });
  return /* @__PURE__ */ y.jsx(
    eO,
    {
      scope: t,
      triggerId: kt(),
      triggerRef: p,
      contentId: kt(),
      open: m,
      onOpenChange: h,
      onOpenToggle: w.useCallback(() => h((g) => !g), [h]),
      modal: u,
      children: /* @__PURE__ */ y.jsx(zz, { ...f, open: m, onOpenChange: h, dir: i, modal: u, children: r })
    }
  );
}, "DropdownMenu"), nO = "DropdownMenuTrigger", rO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Za(function(t, r) {
    const { __scopeDropdownMenu: i, disabled: s = !1, ...a } = t, c = H_(nO, i), u = Ja(i), f = Be(r, c.triggerRef);
    return /* @__PURE__ */ y.jsx(Oz, { asChild: !0, ...u, children: /* @__PURE__ */ y.jsx(
      We.button,
      {
        type: "button",
        id: c.triggerId,
        "aria-haspopup": "menu",
        "aria-expanded": c.open,
        "aria-controls": c.open ? c.contentId : void 0,
        "data-state": c.open ? "open" : "closed",
        "data-disabled": s ? "" : void 0,
        disabled: s,
        ...a,
        ref: f,
        onPointerDown: Pe(t.onPointerDown, (p) => {
          !s && p.button === 0 && p.ctrlKey === !1 && (c.onOpenToggle(), c.open || p.preventDefault());
        }),
        onKeyDown: Pe(t.onKeyDown, (p) => {
          s || (["Enter", " "].includes(p.key) && c.onOpenToggle(), p.key === "ArrowDown" && c.onOpenChange(!0), ["Enter", " ", "ArrowDown"].includes(p.key) && p.preventDefault());
        })
      }
    ) });
  }, "DropdownMenuTrigger")
), oO = /* @__PURE__ */ Za((e) => {
  const { __scopeDropdownMenu: t, ...r } = e, i = Ja(t);
  return /* @__PURE__ */ y.jsx(Fz, { ...i, ...r });
}, "DropdownMenuPortal"), iO = "DropdownMenuContent", sO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Za(function(t, r) {
    const { __scopeDropdownMenu: i, ...s } = t, a = H_(iO, i), c = Ja(i), u = w.useRef(!1);
    return /* @__PURE__ */ y.jsx(
      Vz,
      {
        id: a.contentId,
        "aria-labelledby": a.triggerId,
        ...c,
        ...s,
        ref: r,
        onCloseAutoFocus: Pe(t.onCloseAutoFocus, (f) => {
          var p;
          u.current || (p = a.triggerRef.current) == null || p.focus(), u.current = !1, f.preventDefault();
        }),
        onInteractOutside: Pe(t.onInteractOutside, (f) => {
          const p = f.detail.originalEvent, m = p.button === 0 && p.ctrlKey === !0, h = p.button === 2 || m;
          (!a.modal || h) && (u.current = !0);
        }),
        style: {
          ...t.style,
          "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
          "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
          "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
          "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
          "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
        }
      }
    );
  }, "DropdownMenuContent")
), aO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Za(function(t, r) {
    const { __scopeDropdownMenu: i, ...s } = t, a = Ja(i);
    return /* @__PURE__ */ y.jsx(Yz, { ...a, ...s, ref: r });
  }, "DropdownMenuItem")
), lO = Object.defineProperty, Lr = (e, t) => lO(e, "name", { value: t, configurable: !0 }), Em = "Popover", [V_, bL] = /* @__PURE__ */ Pn(Em, [
  _o
]), Mm = _o(), [cO, Es] = V_(Em), uO = /* @__PURE__ */ Lr((e) => {
  const {
    __scopePopover: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    modal: c = !1
  } = e, u = Mm(t), f = w.useRef(null), [p, m] = w.useState(!1), [h, g] = w.useState(0), [x, b] = w.useState(0), [_, S] = Ir({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: Em
  });
  return /* @__PURE__ */ y.jsx(Vu, { ...u, children: /* @__PURE__ */ y.jsx(
    cO,
    {
      scope: t,
      contentId: kt(),
      titleId: kt(),
      descriptionId: kt(),
      titlePresent: h > 0,
      descriptionPresent: x > 0,
      setTitleCount: g,
      setDescriptionCount: b,
      triggerRef: f,
      open: _,
      onOpenChange: S,
      onOpenToggle: w.useCallback(() => S((C) => !C), [S]),
      hasCustomAnchor: p,
      onCustomAnchorAdd: w.useCallback(() => m(!0), []),
      onCustomAnchorRemove: w.useCallback(() => m(!1), []),
      modal: c,
      children: r
    }
  ) });
}, "Popover"), dO = "PopoverTrigger", fO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Lr(function(t, r) {
    const { __scopePopover: i, ...s } = t, a = Es(dO, i), c = Mm(i), u = Be(r, a.triggerRef), f = /* @__PURE__ */ y.jsx(
      We.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": a.open,
        "aria-controls": a.open ? a.contentId : void 0,
        "data-state": Nm(a.open),
        ...s,
        ref: u,
        onClick: Pe(t.onClick, a.onOpenToggle)
      }
    );
    return a.hasCustomAnchor ? f : /* @__PURE__ */ y.jsx(Bu, { asChild: !0, ...c, children: f });
  }, "PopoverTrigger")
), B_ = "PopoverPortal", [pO, hO] = V_(B_, {
  forceMount: void 0
}), mO = /* @__PURE__ */ Lr((e) => {
  const { __scopePopover: t, forceMount: r, children: i, container: s } = e, a = Es(B_, t);
  return /* @__PURE__ */ y.jsx(pO, { scope: t, forceMount: r, children: /* @__PURE__ */ y.jsx(cr, { present: r || a.open, children: /* @__PURE__ */ y.jsx(Ka, { asChild: !0, container: s, children: i }) }) });
}, "PopoverPortal"), za = "PopoverContent", gO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Lr(function(t, r) {
    const i = hO(za, t.__scopePopover), { forceMount: s = i.forceMount, ...a } = t, c = Es(za, t.__scopePopover);
    return /* @__PURE__ */ y.jsx(cr, { present: s || c.open, children: c.modal ? /* @__PURE__ */ y.jsx(vO, { ...a, ref: r }) : /* @__PURE__ */ y.jsx(xO, { ...a, ref: r }) });
  }, "PopoverContent")
), yO = /* @__PURE__ */ Bn("PopoverContent.RemoveScroll"), vO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Lr(function(t, r) {
    const i = Es(za, t.__scopePopover), s = w.useRef(null), a = Be(r, s), c = w.useRef(!1), { nodes: u, registry: f } = ju();
    return w.useEffect(() => {
      const p = s.current;
      if (p) return Du(p);
    }, []), /* @__PURE__ */ y.jsx(
      qa,
      {
        as: yO,
        allowPinchZoom: !0,
        shards: w.useMemo(
          () => [s, ...u.map((p) => ({ current: p }))],
          [s, u]
        ),
        children: /* @__PURE__ */ y.jsx(
          W_,
          {
            ...t,
            ref: a,
            branchNodes: u,
            branchRegistry: f,
            trapFocus: i.open,
            disableOutsidePointerEvents: !0,
            onCloseAutoFocus: Pe(t.onCloseAutoFocus, (p) => {
              var m;
              p.preventDefault(), c.current || (m = i.triggerRef.current) == null || m.focus();
            }),
            onPointerDownOutside: Pe(
              t.onPointerDownOutside,
              (p) => {
                const m = p.detail.originalEvent, h = m.button === 0 && m.ctrlKey === !0, g = m.button === 2 || h;
                c.current = g;
              },
              { checkForDefaultPrevented: !1 }
            ),
            onFocusOutside: Pe(
              t.onFocusOutside,
              (p) => p.preventDefault(),
              { checkForDefaultPrevented: !1 }
            )
          }
        )
      }
    );
  }, "PopoverContentModal")
), xO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Lr(function(t, r) {
    const i = Es(za, t.__scopePopover), s = w.useRef(!1), a = w.useRef(!1);
    return /* @__PURE__ */ y.jsx(
      W_,
      {
        ...t,
        ref: r,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (c) => {
          var u, f;
          (u = t.onCloseAutoFocus) == null || u.call(t, c), c.defaultPrevented || (s.current || (f = i.triggerRef.current) == null || f.focus(), c.preventDefault()), s.current = !1, a.current = !1;
        },
        onInteractOutside: (c) => {
          var p, m;
          (p = t.onInteractOutside) == null || p.call(t, c), c.defaultPrevented || (s.current = !0, c.detail.originalEvent.type === "pointerdown" && (a.current = !0));
          const u = c.target;
          ((m = i.triggerRef.current) == null ? void 0 : m.contains(u)) && c.preventDefault(), c.detail.originalEvent.type === "focusin" && a.current && c.preventDefault();
        }
      }
    );
  }, "PopoverContentNonModal")
), W_ = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Lr(function(t, r) {
    const {
      __scopePopover: i,
      trapFocus: s,
      onOpenAutoFocus: a,
      onCloseAutoFocus: c,
      disableOutsidePointerEvents: u,
      onEscapeKeyDown: f,
      onPointerDownOutside: p,
      onFocusOutside: m,
      onInteractOutside: h,
      "aria-describedby": g,
      branchNodes: x,
      branchRegistry: b,
      ..._
    } = t, S = Es(za, i), C = Mm(i), [N, E] = w.useState(null), M = Be(r, E);
    return Iu(N), _s(), /* @__PURE__ */ y.jsx(Ru, { registry: b, children: /* @__PURE__ */ y.jsx(
      Pu,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: x,
        onMountAutoFocus: a,
        onUnmountAutoFocus: c,
        children: /* @__PURE__ */ y.jsx(
          Xa,
          {
            asChild: !0,
            disableOutsidePointerEvents: u,
            onInteractOutside: h,
            onEscapeKeyDown: f,
            onPointerDownOutside: p,
            onFocusOutside: m,
            onDismiss: () => S.onOpenChange(!1),
            deferPointerDownOutside: !0,
            children: /* @__PURE__ */ y.jsx(
              Wu,
              {
                "data-state": Nm(S.open),
                role: "dialog",
                id: S.contentId,
                "aria-labelledby": S.titlePresent ? S.titleId : void 0,
                "aria-describedby": S.descriptionPresent ? U_(g, S.descriptionId) : g,
                ...C,
                ..._,
                ref: M,
                style: {
                  ..._.style,
                  "--radix-popover-content-transform-origin": "var(--radix-popper-transform-origin)",
                  "--radix-popover-content-available-width": "var(--radix-popper-available-width)",
                  "--radix-popover-content-available-height": "var(--radix-popper-available-height)",
                  "--radix-popover-trigger-width": "var(--radix-popper-anchor-width)",
                  "--radix-popover-trigger-height": "var(--radix-popper-anchor-height)"
                }
              }
            )
          }
        )
      }
    ) });
  }, "PopoverContentImpl")
);
function Nm(e) {
  return e ? "open" : "closed";
}
Lr(Nm, "getState");
function U_(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
Lr(U_, "concatAriaDescribedby");
var wO = Object.defineProperty, bO = (e, t) => wO(e, "name", { value: t, configurable: !0 });
function mh(e, [t, r]) {
  return Math.min(r, Math.max(t, e));
}
bO(mh, "clamp");
var kO = Object.defineProperty, _O = (e, t) => kO(e, "name", { value: t, configurable: !0 }), Y_ = Object.freeze({
  // See: https://github.com/twbs/bootstrap/blob/main/scss/mixins/_visually-hidden.scss
  position: "absolute",
  border: 0,
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  wordWrap: "normal"
}), SO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ _O(function(t, r) {
    return /* @__PURE__ */ y.jsx(
      We.span,
      {
        ...t,
        ref: r,
        style: { ...Y_, ...t.style }
      }
    );
  }, "VisuallyHidden")
), CO = Object.defineProperty, Xe = (e, t) => CO(e, "name", { value: t, configurable: !0 }), vx = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, EO = {
  RTL: "rtl"
}, MO = [" ", "Enter", "ArrowUp", "ArrowDown"], NO = [" ", "Enter"], vs = "Select", [Xu, Pm, PO] = /* @__PURE__ */ Au(vs), [gi, kL] = /* @__PURE__ */ Pn(vs, [
  PO,
  _o
]), Rm = _o(), [RO, So] = gi(vs), [jO, IO] = gi(vs);
function G_(e) {
  const {
    __scopeSelect: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    value: c,
    defaultValue: u,
    onValueChange: f,
    dir: p,
    name: m,
    autoComplete: h,
    disabled: g,
    required: x,
    form: b,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: _
  } = e, S = Rm(t), [C, N] = w.useState(null), [E, M] = w.useState(null), [A, j] = w.useState(!1), O = zu(p), [L, V] = Ir({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: vs
  }), [q, U] = Ir({
    prop: c,
    defaultProp: u,
    onChange: f,
    caller: vs
  }), ee = w.useRef(null), K = w.useRef(!1), [I, H] = w.useState(null), F = /* @__PURE__ */ Xe((G) => {
    H({
      value: G,
      hasConsumerStoppedPropagation: K.current
    }), U(G);
  }, "handleUserSelect"), B = w.useRef(q);
  w.useEffect(() => {
    const G = b ? C == null ? void 0 : C.ownerDocument.getElementById(b) : C == null ? void 0 : C.form;
    if (G instanceof HTMLFormElement) {
      const ie = /* @__PURE__ */ Xe(() => U(B.current), "reset");
      return G.addEventListener("reset", ie), () => G.removeEventListener("reset", ie);
    }
  }, [b, C, U]);
  const D = C ? !!b || !!C.closest("form") : !0, [$, z] = w.useState(/* @__PURE__ */ new Set()), T = kt(), R = Array.from($).map((G) => G.props.value).join(";"), X = w.useCallback((G) => {
    z((ie) => new Set(ie).add(G));
  }, []), te = w.useCallback((G) => {
    z((ie) => {
      const Q = new Set(ie);
      return Q.delete(G), Q;
    });
  }, []), J = {
    required: x,
    trigger: C,
    onTriggerChange: N,
    valueNode: E,
    onValueNodeChange: M,
    valueNodeHasChildren: A,
    onValueNodeHasChildrenChange: j,
    contentId: T,
    value: q,
    onValueChange: U,
    hasConsumerStoppedPropagationRef: K,
    userSelection: I,
    onUserSelect: F,
    open: L,
    onOpenChange: V,
    dir: O,
    triggerPointerDownPosRef: ee,
    disabled: g,
    name: m,
    autoComplete: h,
    form: b,
    nativeOptions: $,
    nativeSelectKey: R,
    isFormControl: D
  };
  return /* @__PURE__ */ y.jsx(Vu, { ...S, children: /* @__PURE__ */ y.jsx(RO, { scope: t, ...J, children: /* @__PURE__ */ y.jsx(Xu.Provider, { scope: t, children: /* @__PURE__ */ y.jsx(
    jO,
    {
      scope: t,
      onNativeOptionAdd: X,
      onNativeOptionRemove: te,
      children: q_(_) ? _(J) : r
    }
  ) }) }) });
}
Xe(G_, "SelectProvider");
var TO = /* @__PURE__ */ Xe((e) => {
  const { __scopeSelect: t, children: r, ...i } = e;
  return /* @__PURE__ */ y.jsx(
    G_,
    {
      __scopeSelect: t,
      ...i,
      internal_do_not_use_render: ({ isFormControl: s }) => /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
        r,
        s ? /* @__PURE__ */ y.jsx(
          r8,
          {
            __scopeSelect: t
          }
        ) : null
      ] })
    }
  );
}, "Select"), DO = "SelectTrigger", AO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, disabled: s = !1, ...a } = t, c = Rm(i), u = So(DO, i), f = u.disabled || s, p = Be(r, u.onTriggerChange), m = Pm(i), h = w.useRef("touch"), [g, x, b] = jm((S) => {
      const C = m().filter((M) => !M.disabled), N = C.find((M) => M.value === u.value), E = Im(C, S, N);
      E !== void 0 && u.onUserSelect(E.value);
    }), _ = /* @__PURE__ */ Xe((S) => {
      f || (u.onOpenChange(!0), b()), S && (u.triggerPointerDownPosRef.current = {
        x: Math.round(S.pageX),
        y: Math.round(S.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ y.jsx(Bu, { asChild: !0, ...c, children: /* @__PURE__ */ y.jsx(
      We.button,
      {
        type: "button",
        role: "combobox",
        "aria-controls": u.open ? u.contentId : void 0,
        "aria-expanded": u.open,
        "aria-required": u.required,
        "aria-autocomplete": "none",
        dir: u.dir,
        "data-state": u.open ? "open" : "closed",
        disabled: f,
        "data-disabled": f ? "" : void 0,
        "data-placeholder": el(u.value) ? "" : void 0,
        ...a,
        ref: p,
        onClick: Pe(a.onClick, (S) => {
          S.currentTarget.focus(), h.current !== "mouse" && _(S);
        }),
        onPointerDown: Pe(a.onPointerDown, (S) => {
          h.current = S.pointerType;
          const C = S.target;
          C.hasPointerCapture(S.pointerId) && C.releasePointerCapture(S.pointerId), S.button === 0 && S.ctrlKey === !1 && S.pointerType === "mouse" && (_(S), S.preventDefault());
        }),
        onKeyDown: Pe(a.onKeyDown, (S) => {
          const C = g.current !== "";
          !(S.ctrlKey || S.altKey || S.metaKey) && S.key.length === 1 && (u.hasConsumerStoppedPropagationRef.current = S.isPropagationStopped(), x(S.key)), !(C && S.key === " ") && MO.includes(S.key) && (_(), S.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), zO = "SelectValue", OO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, className: s, style: a, children: c, placeholder: u = "", ...f } = t, p = So(zO, i), { onValueNodeHasChildrenChange: m } = p, h = c !== void 0, g = Be(r, p.onValueNodeChange);
    dt(() => {
      m(h);
    }, [m, h]);
    const x = el(p.value);
    return /* @__PURE__ */ y.jsx(
      We.span,
      {
        ...f,
        asChild: x ? !1 : f.asChild,
        ref: g,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ y.jsx(w.Fragment, { children: x ? u : c }, x ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), LO = "SelectPortal", [$O, FO] = gi(LO, {
  forceMount: void 0
}), HO = /* @__PURE__ */ Xe((e) => {
  const { __scopeSelect: t, forceMount: r, ...i } = e;
  return /* @__PURE__ */ y.jsx($O, { scope: e.__scopeSelect, forceMount: r, children: /* @__PURE__ */ y.jsx(Ka, { asChild: !0, ...i }) });
}, "SelectPortal"), ui = "SelectContent", VO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const i = FO(ui, t.__scopeSelect), { forceMount: s = i.forceMount, ...a } = t, c = So(ui, t.__scopeSelect), [u, f] = w.useState();
    return dt(() => {
      f(new DocumentFragment());
    }, []), /* @__PURE__ */ y.jsx(cr, { present: s || c.open, children: ({ present: p }) => p ? /* @__PURE__ */ y.jsx(UO, { ...a, ref: r }) : /* @__PURE__ */ y.jsx(BO, { ...a, fragment: u }) });
  }, "SelectContent")
), BO = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ Xe(function(t, r) {
  const { __scopeSelect: i, children: s, fragment: a } = t;
  return a ? bs.createPortal(
    /* @__PURE__ */ y.jsx(X_, { scope: i, children: /* @__PURE__ */ y.jsx(Xu.Slot, { scope: i, children: /* @__PURE__ */ y.jsx("div", { ref: r, children: s }) }) }),
    a
  ) : null;
}, "SelectContentFragment")), On = 10, [X_, Ku] = gi(ui), WO = /* @__PURE__ */ Bn("SelectContent.RemoveScroll"), UO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i } = t, {
      position: s = vx.ItemAligned,
      onCloseAutoFocus: a,
      onEscapeKeyDown: c,
      onPointerDownOutside: u,
      //
      // PopperContent props
      side: f,
      sideOffset: p,
      align: m,
      alignOffset: h,
      arrowPadding: g,
      collisionBoundary: x,
      collisionPadding: b,
      sticky: _,
      hideWhenDetached: S,
      avoidCollisions: C,
      //
      ...N
    } = t, E = So(ui, i), [M, A] = w.useState(null), [j, O] = w.useState(null), L = Be(r, A), [V, q] = w.useState(null), [U, ee] = w.useState(
      null
    ), K = Pm(i), [I, H] = w.useState(!1), F = w.useRef(!1), B = w.useRef(!1), D = w.useRef(!1);
    w.useEffect(() => {
      if (M) return Du(M);
    }, [M]), _s();
    const $ = w.useCallback(
      (ae) => {
        const [pe, ...ge] = K().map((xe) => xe.ref.current), [ce] = ge.slice(-1), he = document.activeElement;
        for (const xe of ae)
          if (xe === he || (xe == null || xe.scrollIntoView({ block: "nearest" }), xe === pe && j && (j.scrollTop = 0), xe === ce && j && (j.scrollTop = j.scrollHeight), xe == null || xe.focus(), document.activeElement !== he)) return;
      },
      [K, j]
    ), z = w.useCallback(
      () => $([V, M]),
      [$, V, M]
    );
    w.useEffect(() => {
      I && z();
    }, [I, z]);
    const { onOpenChange: T, triggerPointerDownPosRef: R } = E;
    w.useEffect(() => {
      if (M) {
        let ae = { x: 0, y: 0 };
        const pe = /* @__PURE__ */ Xe((ce) => {
          var he, xe;
          ae = {
            x: Math.abs(Math.round(ce.pageX) - (((he = R.current) == null ? void 0 : he.x) ?? 0)),
            y: Math.abs(Math.round(ce.pageY) - (((xe = R.current) == null ? void 0 : xe.y) ?? 0))
          };
        }, "handlePointerMove"), ge = /* @__PURE__ */ Xe((ce) => {
          ae.x <= 10 && ae.y <= 10 ? ce.preventDefault() : ce.composedPath().includes(M) || T(!1), document.removeEventListener("pointermove", pe), R.current = null;
        }, "handlePointerUp");
        return R.current !== null && (document.addEventListener("pointermove", pe), document.addEventListener("pointerup", ge, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", pe), document.removeEventListener("pointerup", ge, { capture: !0 });
        };
      }
    }, [M, T, R]), w.useEffect(() => {
      const ae = /* @__PURE__ */ Xe(() => T(!1), "close");
      return window.addEventListener("blur", ae), window.addEventListener("resize", ae), () => {
        window.removeEventListener("blur", ae), window.removeEventListener("resize", ae);
      };
    }, [T]);
    const [X, te] = jm((ae) => {
      const pe = K().filter((he) => !he.disabled), ge = pe.find((he) => he.ref.current === document.activeElement), ce = Im(pe, ae, ge);
      ce && setTimeout(() => {
        var he;
        return (he = ce.ref.current) == null ? void 0 : he.focus();
      });
    }), J = w.useCallback(
      (ae, pe, ge) => {
        const ce = !B.current;
        ce && (B.current = !0);
        const he = !F.current && !ge;
        E.value !== void 0 && E.value === pe || he ? (q(ae), he && (F.current = !0)) : ce && q(ae);
      },
      [E.value]
    ), G = w.useCallback(() => M == null ? void 0 : M.focus(), [M]), ie = w.useCallback(
      (ae, pe, ge) => {
        if (!ae) return;
        const ce = !D.current;
        ce && (D.current = !0);
        const he = !F.current && !ge;
        (E.value !== void 0 && E.value === pe || he || ce) && ee(ae);
      },
      [E.value]
    ), Q = s === vx.Popper ? xx : YO, re = Q === xx ? {
      side: f,
      sideOffset: p,
      align: m,
      alignOffset: h,
      arrowPadding: g,
      collisionBoundary: x,
      collisionPadding: b,
      sticky: _,
      hideWhenDetached: S,
      avoidCollisions: C
    } : {};
    return /* @__PURE__ */ y.jsx(
      X_,
      {
        scope: i,
        content: M,
        viewport: j,
        onViewportChange: O,
        itemRefCallback: J,
        selectedItem: V,
        onItemLeave: G,
        itemTextRefCallback: ie,
        focusSelectedItem: z,
        selectedItemText: U,
        position: s,
        isPositioned: I,
        searchRef: X,
        children: /* @__PURE__ */ y.jsx(qa, { as: WO, allowPinchZoom: !0, children: /* @__PURE__ */ y.jsx(
          Pu,
          {
            asChild: !0,
            trapped: E.open,
            onMountAutoFocus: (ae) => {
              ae.preventDefault();
            },
            onUnmountAutoFocus: Pe(a, (ae) => {
              var pe;
              (pe = E.trigger) == null || pe.focus({ preventScroll: !0 }), ae.preventDefault();
            }),
            children: /* @__PURE__ */ y.jsx(
              Xa,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: c,
                onPointerDownOutside: u,
                onFocusOutside: (ae) => ae.preventDefault(),
                onDismiss: () => E.onOpenChange(!1),
                children: /* @__PURE__ */ y.jsx(
                  Q,
                  {
                    role: "listbox",
                    id: E.contentId,
                    "data-state": E.open ? "open" : "closed",
                    dir: E.dir,
                    onContextMenu: (ae) => ae.preventDefault(),
                    ...N,
                    ...re,
                    onPlaced: () => H(!0),
                    ref: L,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...N.style
                    },
                    onKeyDown: Pe(N.onKeyDown, (ae) => {
                      const pe = ae.ctrlKey || ae.altKey || ae.metaKey;
                      if (ae.key === "Tab" && ae.preventDefault(), !pe && ae.key.length === 1 && te(ae.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(ae.key)) {
                        let ce = K().filter((he) => !he.disabled).map((he) => he.ref.current);
                        if (["ArrowUp", "End"].includes(ae.key) && (ce = ce.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(ae.key)) {
                          const he = ae.target, xe = ce.indexOf(he);
                          ce = ce.slice(xe + 1);
                        }
                        setTimeout(() => $(ce)), ae.preventDefault();
                      }
                    })
                  }
                )
              }
            )
          }
        ) })
      }
    );
  }, "SelectContentImpl")
), YO = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ Xe(function(t, r) {
  const { __scopeSelect: i, onPlaced: s, ...a } = t, c = So(ui, i), u = Ku(ui, i), [f, p] = w.useState(null), [m, h] = w.useState(null), g = Be(r, h), x = Pm(i), b = w.useRef(!1), _ = w.useRef(!0), { viewport: S, selectedItem: C, selectedItemText: N, focusSelectedItem: E } = u, M = w.useCallback(() => {
    if (c.trigger && c.valueNode && f && m && S && C && N) {
      const L = c.trigger.getBoundingClientRect(), V = m.getBoundingClientRect(), q = c.valueNode.getBoundingClientRect(), U = N.getBoundingClientRect();
      if (c.dir !== EO.RTL) {
        const ge = U.left - V.left, ce = q.left - ge, he = L.left - ce, xe = L.width + he, De = Math.max(xe, V.width), je = window.innerWidth - On, Qe = mh(ce, [
          On,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(On, je - De)
        ]);
        f.style.minWidth = xe + "px", f.style.left = Qe + "px";
      } else {
        const ge = V.right - U.right, ce = window.innerWidth - q.right - ge, he = window.innerWidth - L.right - ce, xe = L.width + he, De = Math.max(xe, V.width), je = window.innerWidth - On, Qe = mh(ce, [
          On,
          Math.max(On, je - De)
        ]);
        f.style.minWidth = xe + "px", f.style.right = Qe + "px";
      }
      const ee = x(), K = window.innerHeight - On * 2, I = S.scrollHeight, H = window.getComputedStyle(m), F = parseInt(H.borderTopWidth, 10), B = parseInt(H.paddingTop, 10), D = parseInt(H.borderBottomWidth, 10), $ = parseInt(H.paddingBottom, 10), z = F + B + I + $ + D, T = Math.min(C.offsetHeight * 5, z), R = window.getComputedStyle(S), X = parseInt(R.paddingTop, 10), te = parseInt(R.paddingBottom, 10), J = L.top + L.height / 2 - On, G = K - J, ie = C.offsetHeight / 2, Q = C.offsetTop + ie, re = F + B + Q, ae = z - re;
      if (re <= J) {
        const ge = ee.length > 0 && C === ee[ee.length - 1].ref.current;
        f.style.bottom = "0px";
        const ce = m.clientHeight - S.offsetTop - S.offsetHeight, he = Math.max(
          G,
          ie + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (ge ? te : 0) + ce + D
        ), xe = re + he;
        f.style.height = xe + "px";
      } else {
        const ge = ee.length > 0 && C === ee[0].ref.current;
        f.style.top = "0px";
        const he = Math.max(
          J,
          F + S.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (ge ? X : 0) + ie
        ) + ae;
        f.style.height = he + "px", S.scrollTop = re - J + S.offsetTop;
      }
      f.style.margin = `${On}px 0`, f.style.minHeight = T + "px", f.style.maxHeight = K + "px", s == null || s(), requestAnimationFrame(() => b.current = !0);
    }
  }, [
    x,
    c.trigger,
    c.valueNode,
    f,
    m,
    S,
    C,
    N,
    c.dir,
    s
  ]);
  dt(() => M(), [M]);
  const [A, j] = w.useState();
  dt(() => {
    m && j(window.getComputedStyle(m).zIndex);
  }, [m]);
  const O = w.useCallback(
    (L) => {
      L && _.current === !0 && (M(), E == null || E(), _.current = !1);
    },
    [M, E]
  );
  return /* @__PURE__ */ y.jsx(
    GO,
    {
      scope: i,
      contentWrapper: f,
      shouldExpandOnScrollRef: b,
      onScrollButtonChange: O,
      children: /* @__PURE__ */ y.jsx(
        "div",
        {
          ref: p,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: A
          },
          children: /* @__PURE__ */ y.jsx(
            We.div,
            {
              ...a,
              ref: g,
              style: {
                // When we get the height of the content, it includes borders. If we were to set
                // the height without having `boxSizing: 'border-box'` it would be too big.
                boxSizing: "border-box",
                // We need to ensure the content doesn't get taller than the wrapper
                maxHeight: "100%",
                ...a.style
              }
            }
          )
        }
      )
    }
  );
}, "SelectItemAlignedPosition")), xx = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ Xe(function(t, r) {
  const {
    __scopeSelect: i,
    align: s = "start",
    collisionPadding: a = On,
    ...c
  } = t, u = Rm(i);
  return /* @__PURE__ */ y.jsx(
    Wu,
    {
      ...u,
      ...c,
      ref: r,
      align: s,
      collisionPadding: a,
      style: {
        // Ensure border-box for floating-ui calculations
        boxSizing: "border-box",
        ...c.style,
        "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-select-content-available-width": "var(--radix-popper-available-width)",
        "--radix-select-content-available-height": "var(--radix-popper-available-height)",
        "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
      }
    }
  );
}, "SelectPopperPosition")), [GO, XO] = gi(ui, {}), wx = "SelectViewport", KO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, nonce: s, ...a } = t, c = Ku(wx, i), u = XO(wx, i), f = Be(r, c.onViewportChange), p = w.useRef(0);
    return /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
      /* @__PURE__ */ y.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: s
        }
      ),
      /* @__PURE__ */ y.jsx(Xu.Slot, { scope: i, children: /* @__PURE__ */ y.jsx(
        We.div,
        {
          "data-radix-select-viewport": "",
          role: "presentation",
          ...a,
          ref: f,
          style: {
            // we use position: 'relative' here on the `viewport` so that when we call
            // `selectedItem.offsetTop` in calculations, the offset is relative to the viewport
            // (independent of the scrollUpButton).
            position: "relative",
            flex: 1,
            // Viewport should only be scrollable in the vertical direction.
            // This won't work in vertical writing modes, so we'll need to
            // revisit this if/when that is supported
            // https://developer.chrome.com/blog/vertical-form-controls
            overflow: "hidden auto",
            ...a.style
          },
          onScroll: Pe(a.onScroll, (m) => {
            const h = m.currentTarget, { contentWrapper: g, shouldExpandOnScrollRef: x } = u;
            if (x != null && x.current && g) {
              const b = Math.abs(p.current - h.scrollTop);
              if (b > 0) {
                const _ = window.innerHeight - On * 2, S = parseFloat(g.style.minHeight), C = parseFloat(g.style.height), N = Math.max(S, C);
                if (N < _) {
                  const E = N + b, M = Math.min(_, E), A = E - M;
                  g.style.height = M + "px", g.style.bottom === "0px" && (h.scrollTop = A > 0 ? A : 0, g.style.justifyContent = "flex-end");
                }
              }
            }
            p.current = h.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), qO = "SelectGroup", [_L, SL] = gi(qO), gh = "SelectItem", [QO, K_] = gi(gh), ZO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const {
      __scopeSelect: i,
      value: s,
      disabled: a = !1,
      textValue: c,
      ...u
    } = t, f = So(gh, i), p = Ku(gh, i), m = f.value === s, [h, g] = w.useState(c ?? ""), [x, b] = w.useState(!1), _ = Nn(
      (M) => {
        var A;
        return (A = p.itemRefCallback) == null ? void 0 : A.call(p, M, s, a);
      }
    ), S = Be(r, _), C = kt(), N = w.useRef("touch");
    function E(M) {
      f.hasConsumerStoppedPropagationRef.current = M.isPropagationStopped(), f.onUserSelect(s), f.onOpenChange(!1);
    }
    return Xe(E, "handleSelect"), /* @__PURE__ */ y.jsx(
      QO,
      {
        scope: i,
        value: s,
        disabled: a,
        textId: C,
        isSelected: m,
        onItemTextChange: w.useCallback((M) => {
          g((A) => A || ((M == null ? void 0 : M.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ y.jsx(
          Xu.ItemSlot,
          {
            scope: i,
            value: s,
            disabled: a,
            textValue: h,
            children: /* @__PURE__ */ y.jsx(
              We.div,
              {
                role: "option",
                "aria-labelledby": C,
                "data-highlighted": x ? "" : void 0,
                "aria-selected": m && x,
                "data-state": m ? "checked" : "unchecked",
                "aria-disabled": a || void 0,
                "data-disabled": a ? "" : void 0,
                tabIndex: a ? void 0 : -1,
                ...u,
                ref: S,
                onFocus: Pe(u.onFocus, () => b(!0)),
                onBlur: Pe(u.onBlur, () => b(!1)),
                onClick: Pe(u.onClick, (M) => {
                  a || N.current !== "mouse" && E(M);
                }),
                onPointerUp: Pe(u.onPointerUp, (M) => {
                  a || N.current === "mouse" && E(M);
                }),
                onPointerDown: Pe(u.onPointerDown, (M) => {
                  N.current = M.pointerType;
                }),
                onPointerMove: Pe(u.onPointerMove, (M) => {
                  var A;
                  N.current = M.pointerType, a ? (A = p.onItemLeave) == null || A.call(p) : N.current === "mouse" && M.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: Pe(u.onPointerLeave, (M) => {
                  var A;
                  M.currentTarget === document.activeElement && ((A = p.onItemLeave) == null || A.call(p));
                }),
                onKeyDown: Pe(u.onKeyDown, (M) => {
                  var j;
                  a || M.target !== M.currentTarget || ((j = p.searchRef) == null ? void 0 : j.current) !== "" && M.key === " " || (NO.includes(M.key) && E(M), M.key === " " && M.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), Ic = "SelectItemText", JO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, className: s, style: a, ...c } = t, u = So(Ic, i), f = Ku(Ic, i), p = K_(Ic, i), m = IO(Ic, i), [h, g] = w.useState(null), x = Nn(
      (E) => {
        var M;
        return (M = f.itemTextRefCallback) == null ? void 0 : M.call(f, E, p.value, p.disabled);
      }
    ), b = Be(
      r,
      g,
      p.onItemTextChange,
      x
    ), _ = h == null ? void 0 : h.textContent, S = w.useMemo(
      () => /* @__PURE__ */ y.jsx("option", { value: p.value, disabled: p.disabled, children: _ }, p.value),
      [p.disabled, p.value, _]
    ), { onNativeOptionAdd: C, onNativeOptionRemove: N } = m;
    return dt(() => (C(S), () => N(S)), [C, N, S]), /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
      /* @__PURE__ */ y.jsx(We.span, { id: p.textId, ...c, ref: b }),
      p.isSelected && u.valueNode && !u.valueNodeHasChildren && !el(u.value) ? bs.createPortal(c.children, u.valueNode) : null
    ] });
  }, "SelectItemText")
), e8 = "SelectItemIndicator", t8 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, ...s } = t;
    return K_(e8, i).isSelected ? /* @__PURE__ */ y.jsx(We.span, { "aria-hidden": !0, ...s, ref: r }) : null;
  }, "SelectItemIndicator")
), n8 = "SelectBubbleInput", r8 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xe(function({ __scopeSelect: t, ...r }, i) {
    const s = So(n8, t), { value: a, onValueChange: c, required: u, disabled: f, name: p, autoComplete: m, form: h, userSelection: g } = s, { nativeOptions: x, nativeSelectKey: b } = s, _ = w.useRef(null), S = Be(i, _), C = a ?? "", N = w.useRef(C), E = w.useRef(g), M = w.useRef(!1), A = Array.from(x).some(
      (j) => (j.props.value ?? "") === ""
    );
    return w.useEffect(() => {
      const j = _.current;
      if (!j) return;
      const O = window.HTMLSelectElement.prototype, V = Object.getOwnPropertyDescriptor(
        O,
        "value"
      ).set, q = g !== null && g !== E.current;
      E.current = g;
      const U = N.current !== C;
      N.current = C;
      const ee = q && U;
      if (q && !U && g.value !== C && !g.hasConsumerStoppedPropagation && V) {
        M.current = !0;
        try {
          V.call(j, g.value), j.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          M.current = !1, V.call(j, C);
        }
        return;
      }
      const K = ee && !g.hasConsumerStoppedPropagation;
      if (U && V) {
        const I = new Event("change", { bubbles: K });
        V.call(j, C), j.dispatchEvent(I);
      }
    }, [C, g]), /* @__PURE__ */ y.jsxs(
      We.select,
      {
        "aria-hidden": !0,
        required: u,
        tabIndex: -1,
        name: p,
        autoComplete: m,
        disabled: f,
        form: h,
        onChange: (j) => {
          M.current || c(j.target.value);
        },
        ...r,
        style: { ...Y_, ...r.style },
        ref: S,
        defaultValue: C,
        children: [
          el(a) && !A ? /* @__PURE__ */ y.jsx("option", { value: "" }) : null,
          Array.from(x)
        ]
      },
      b
    );
  }, "SelectBubbleInput")
);
function q_(e) {
  return typeof e == "function";
}
Xe(q_, "isFunction");
function el(e) {
  return e === "" || e === void 0;
}
Xe(el, "shouldShowPlaceholder");
function jm(e) {
  const t = Nn(e), r = w.useRef(""), i = w.useRef(0), s = w.useCallback(
    (c) => {
      const u = r.current + c;
      t(u);
      function f(p) {
        r.current = p, window.clearTimeout(i.current), p !== "" && (i.current = window.setTimeout(() => f(""), 1e3));
      }
      Xe(f, "updateSearch"), f(u);
    },
    [t]
  ), a = w.useCallback(() => {
    r.current = "", window.clearTimeout(i.current);
  }, []);
  return w.useEffect(() => () => window.clearTimeout(i.current), []), [r, s, a];
}
Xe(jm, "useTypeaheadSearch");
function Im(e, t, r) {
  const s = t.length > 1 && Array.from(t).every((p) => p === t[0]) ? t[0] : t, a = r ? e.indexOf(r) : -1;
  let c = Q_(e, Math.max(a, 0));
  s.length === 1 && (c = c.filter((p) => p !== r));
  const f = c.find(
    (p) => p.textValue.toLowerCase().startsWith(s.toLowerCase())
  );
  return f !== r ? f : void 0;
}
Xe(Im, "findNextItem");
function Q_(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
Xe(Q_, "wrapArray");
var o8 = Object.defineProperty, yo = (e, t) => o8(e, "name", { value: t, configurable: !0 }), Tm = "Switch", [i8, CL] = /* @__PURE__ */ Pn(Tm), [s8, Dm] = i8(Tm);
function Z_(e) {
  const {
    __scopeSwitch: t,
    checked: r,
    children: i,
    defaultChecked: s,
    disabled: a,
    form: c,
    name: u,
    onCheckedChange: f,
    required: p,
    value: m = "on",
    // @ts-expect-error
    internal_do_not_use_render: h
  } = e, [g, x] = Ir({
    prop: r,
    defaultProp: s ?? !1,
    onChange: f,
    caller: Tm
  }), [b, _] = w.useState(null), [S, C] = w.useState(null), [N, E] = w.useState(null), M = b ? !!c || !!b.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !0
  ), A = {
    checked: g,
    setChecked: x,
    disabled: a,
    control: b,
    setControl: _,
    name: u,
    form: c,
    value: m,
    userClick: N,
    onUserClick: E,
    required: p,
    defaultChecked: s,
    isFormControl: M,
    bubbleInput: S,
    setBubbleInput: C
  };
  return /* @__PURE__ */ y.jsx(s8, { scope: t, ...A, children: J_(h) ? h(A) : i });
}
yo(Z_, "SwitchProvider");
var a8 = "SwitchTrigger", l8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ yo(function({ __scopeSwitch: t, onClick: r, ...i }, s) {
    const {
      control: a,
      form: c,
      value: u,
      disabled: f,
      checked: p,
      required: m,
      setControl: h,
      setChecked: g,
      onUserClick: x,
      isFormControl: b,
      bubbleInput: _
    } = Dm(a8, t), S = Be(s, h), C = w.useRef(p);
    return w.useEffect(() => {
      const N = c ? a == null ? void 0 : a.ownerDocument.getElementById(c) : a == null ? void 0 : a.form;
      if (N instanceof HTMLFormElement) {
        const E = /* @__PURE__ */ yo(() => g(C.current), "reset");
        return N.addEventListener("reset", E), () => N.removeEventListener("reset", E);
      }
    }, [a, c, g]), /* @__PURE__ */ y.jsx(
      We.button,
      {
        type: "button",
        role: "switch",
        "aria-checked": p,
        "aria-required": m,
        "data-state": Am(p),
        "data-disabled": f ? "" : void 0,
        disabled: f,
        value: u,
        ...i,
        ref: S,
        onClick: Pe(r, (N) => {
          const E = N.isPropagationStopped();
          x({ requestedChecked: !p, hasConsumerStoppedPropagation: E }), g((M) => !M), _ && b && (E || N.stopPropagation());
        })
      }
    );
  }, "SwitchTrigger")
), c8 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ yo(function(t, r) {
    const {
      __scopeSwitch: i,
      name: s,
      checked: a,
      defaultChecked: c,
      required: u,
      disabled: f,
      value: p,
      onCheckedChange: m,
      form: h,
      ...g
    } = t;
    return /* @__PURE__ */ y.jsx(
      Z_,
      {
        __scopeSwitch: i,
        checked: a,
        defaultChecked: c,
        disabled: f,
        required: u,
        onCheckedChange: m,
        name: s,
        form: h,
        value: p,
        internal_do_not_use_render: ({ isFormControl: x }) => /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
          /* @__PURE__ */ y.jsx(
            l8,
            {
              ...g,
              ref: r,
              __scopeSwitch: i
            }
          ),
          x && /* @__PURE__ */ y.jsx(
            p8,
            {
              __scopeSwitch: i
            }
          )
        ] })
      }
    );
  }, "Switch")
), u8 = "SwitchThumb", d8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ yo(function(t, r) {
    const { __scopeSwitch: i, ...s } = t, a = Dm(u8, i);
    return /* @__PURE__ */ y.jsx(
      We.span,
      {
        "data-state": Am(a.checked),
        "data-disabled": a.disabled ? "" : void 0,
        ...s,
        ref: r
      }
    );
  }, "SwitchThumb")
), f8 = "SwitchBubbleInput", p8 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ yo(function({ __scopeSwitch: t, onClick: r, ...i }, s) {
    const {
      control: a,
      userClick: c,
      checked: u,
      defaultChecked: f,
      required: p,
      disabled: m,
      name: h,
      value: g,
      form: x,
      bubbleInput: b,
      setBubbleInput: _
    } = Dm(f8, t), S = Be(s, _), C = wm(a), N = w.useRef(!1), E = w.useRef(u), M = w.useRef(c), A = w.useRef(null);
    w.useEffect(() => {
      const O = b;
      if (!O) return;
      const L = window.HTMLInputElement.prototype, q = Object.getOwnPropertyDescriptor(
        L,
        "checked"
      ).set;
      if (!q)
        return;
      const U = E.current !== u;
      E.current = u;
      const ee = c !== null && c !== M.current;
      if (M.current = c, ee)
        A.current = U ? null : c, U && q.call(O, u), O.dispatchEvent(
          new Event("click", { bubbles: !c.hasConsumerStoppedPropagation })
        );
      else if (U) {
        const K = A.current;
        A.current = null;
        const I = (K == null ? void 0 : K.requestedChecked) === u;
        N.current = !0, q.call(O, u), O.dispatchEvent(
          new Event("click", {
            bubbles: !(I && K.hasConsumerStoppedPropagation)
          })
        ), N.current = !1;
      }
    }, [b, u, c]);
    const j = w.useRef(u);
    return /* @__PURE__ */ y.jsx(
      We.input,
      {
        type: "checkbox",
        "aria-hidden": !0,
        defaultChecked: f ?? j.current,
        required: p,
        disabled: m,
        name: h,
        value: g,
        form: x,
        ...i,
        tabIndex: -1,
        ref: S,
        onClick: Pe(r, (O) => {
          N.current && O.stopPropagation();
        }),
        style: {
          ...i.style,
          ...C,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0,
          // We transform because the input is absolutely positioned but we have
          // rendered it **after** the button. This pulls it back to sit on top
          // of the button.
          transform: "translateX(-100%)"
        }
      }
    );
  }, "SwitchBubbleInput")
);
function J_(e) {
  return typeof e == "function";
}
yo(J_, "isFunction");
function Am(e) {
  return e ? "checked" : "unchecked";
}
yo(Am, "getState");
var h8 = Object.defineProperty, bt = (e, t) => h8(e, "name", { value: t, configurable: !0 }), [zm, EL] = /* @__PURE__ */ Pn("Tooltip", [
  _o
]), Om = _o(), m8 = "TooltipProvider", g8 = 700, yh = "tooltip.open", [y8, Lm] = zm(m8), v8 = /* @__PURE__ */ bt((e) => {
  const {
    __scopeTooltip: t,
    delayDuration: r = g8,
    skipDelayDuration: i = 300,
    disableHoverableContent: s = !1,
    children: a
  } = e, c = w.useRef(!0), u = w.useRef(!1), f = w.useRef(0);
  return w.useEffect(() => {
    const p = f.current;
    return () => window.clearTimeout(p);
  }, []), /* @__PURE__ */ y.jsx(
    y8,
    {
      scope: t,
      isOpenDelayedRef: c,
      delayDuration: r,
      onOpen: w.useCallback(() => {
        i <= 0 || (window.clearTimeout(f.current), c.current = !1);
      }, [i]),
      onClose: w.useCallback(() => {
        i <= 0 || (window.clearTimeout(f.current), f.current = window.setTimeout(
          () => c.current = !0,
          i
        ));
      }, [i]),
      isPointerInTransitRef: u,
      onPointerInTransitChange: w.useCallback((p) => {
        u.current = p;
      }, []),
      disableHoverableContent: s,
      children: a
    }
  );
}, "TooltipProvider"), vh = "Tooltip", [x8, tl] = zm(vh), w8 = /* @__PURE__ */ bt((e) => {
  const {
    __scopeTooltip: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    disableHoverableContent: c,
    delayDuration: u
  } = e, f = Lm(vh, e.__scopeTooltip), p = Om(t), [m, h] = w.useState(null), [g, x] = w.useState(void 0), b = kt(), _ = w.useRef(0), S = c ?? f.disableHoverableContent, C = u ?? f.delayDuration, N = w.useRef(!1), [E, M] = Ir({
    prop: i,
    defaultProp: s ?? !1,
    onChange: /* @__PURE__ */ bt((q) => {
      q ? (f.onOpen(), document.dispatchEvent(new CustomEvent(yh))) : f.onClose(), a == null || a(q);
    }, "onChange"),
    caller: vh
  }), A = w.useMemo(() => E ? N.current ? "delayed-open" : "instant-open" : "closed", [E]), j = w.useCallback(() => {
    window.clearTimeout(_.current), _.current = 0, N.current = !1, M(!0);
  }, [M]), O = w.useCallback(() => {
    window.clearTimeout(_.current), _.current = 0, M(!1);
  }, [M]), L = w.useCallback(() => {
    window.clearTimeout(_.current), _.current = window.setTimeout(() => {
      N.current = !0, M(!0), _.current = 0;
    }, C);
  }, [C, M]);
  w.useEffect(() => () => {
    _.current && (window.clearTimeout(_.current), _.current = 0);
  }, []);
  const V = g ?? b;
  return /* @__PURE__ */ y.jsx(Vu, { ...p, children: /* @__PURE__ */ y.jsx(
    x8,
    {
      scope: t,
      contentId: V,
      setContentId: x,
      open: E,
      stateAttribute: A,
      trigger: m,
      onTriggerChange: h,
      onTriggerEnter: w.useCallback(() => {
        f.isOpenDelayedRef.current ? L() : j();
      }, [f.isOpenDelayedRef, L, j]),
      onTriggerLeave: w.useCallback(() => {
        S ? O() : (window.clearTimeout(_.current), _.current = 0);
      }, [O, S]),
      onOpen: j,
      onClose: O,
      disableHoverableContent: S,
      children: r
    }
  ) });
}, "Tooltip"), bx = "TooltipTrigger", b8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ bt(function(t, r) {
    const { __scopeTooltip: i, "aria-describedby": s, ...a } = t, c = tl(bx, i), u = Lm(bx, i), f = Om(i), p = w.useRef(null), m = Be(r, p, c.onTriggerChange), h = w.useRef(!1), g = w.useRef(!1), x = w.useCallback(() => h.current = !1, []);
    return w.useEffect(() => () => document.removeEventListener("pointerup", x), [x]), /* @__PURE__ */ y.jsx(Bu, { asChild: !0, ...f, children: /* @__PURE__ */ y.jsx(
      We.button,
      {
        "aria-describedby": c.open ? lS(s, c.contentId) : s,
        "data-state": c.stateAttribute,
        ...a,
        ref: m,
        onPointerMove: Pe(t.onPointerMove, (b) => {
          b.pointerType !== "touch" && !g.current && !u.isPointerInTransitRef.current && (c.onTriggerEnter(), g.current = !0);
        }),
        onPointerLeave: Pe(t.onPointerLeave, () => {
          c.onTriggerLeave(), g.current = !1;
        }),
        onPointerDown: Pe(t.onPointerDown, () => {
          c.open && c.onClose(), h.current = !0, document.addEventListener("pointerup", x, { once: !0 });
        }),
        onFocus: Pe(t.onFocus, () => {
          h.current || c.onOpen();
        }),
        onBlur: Pe(t.onBlur, c.onClose),
        onClick: Pe(t.onClick, c.onClose)
      }
    ) });
  }, "TooltipTrigger")
), eS = "TooltipPortal", [k8, _8] = zm(eS, {
  forceMount: void 0
}), S8 = /* @__PURE__ */ bt((e) => {
  const { __scopeTooltip: t, forceMount: r, children: i, container: s } = e, a = tl(eS, t);
  return /* @__PURE__ */ y.jsx(k8, { scope: t, forceMount: r, children: /* @__PURE__ */ y.jsx(cr, { present: r || a.open, children: /* @__PURE__ */ y.jsx(Ka, { asChild: !0, container: s, children: i }) }) });
}, "TooltipPortal"), Oa = "TooltipContent", C8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ bt(function(t, r) {
    const i = _8(Oa, t.__scopeTooltip), { forceMount: s = i.forceMount, side: a = "top", ...c } = t, u = tl(Oa, t.__scopeTooltip);
    return /* @__PURE__ */ y.jsx(cr, { present: s || u.open, children: u.disableHoverableContent ? /* @__PURE__ */ y.jsx(tS, { side: a, ...c, ref: r }) : /* @__PURE__ */ y.jsx(E8, { side: a, ...c, ref: r }) });
  }, "TooltipContent")
), E8 = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ bt(function(t, r) {
  const i = tl(Oa, t.__scopeTooltip), s = Lm(Oa, t.__scopeTooltip), a = w.useRef(null), c = Be(r, a), [u, f] = w.useState(null), { trigger: p, onClose: m } = i, h = a.current, { onPointerInTransitChange: g } = s, x = w.useCallback(() => {
    f(null), g(!1);
  }, [g]), b = w.useCallback(
    (_, S) => {
      const C = _.currentTarget, N = { x: _.clientX, y: _.clientY }, E = nS(N, C.getBoundingClientRect()), M = rS(N, E), A = oS(S.getBoundingClientRect()), j = sS([...M, ...A]);
      f(j), g(!0);
    },
    [g]
  );
  return w.useEffect(() => () => x(), [x]), w.useEffect(() => {
    if (p && h) {
      const _ = /* @__PURE__ */ bt((C) => b(C, h), "handleTriggerLeave"), S = /* @__PURE__ */ bt((C) => b(C, p), "handleContentLeave");
      return p.addEventListener("pointerleave", _), h.addEventListener("pointerleave", S), () => {
        p.removeEventListener("pointerleave", _), h.removeEventListener("pointerleave", S);
      };
    }
  }, [p, h, b, x]), w.useEffect(() => {
    if (u) {
      const _ = /* @__PURE__ */ bt((S) => {
        const C = S.target, N = { x: S.clientX, y: S.clientY }, E = (p == null ? void 0 : p.contains(C)) || (h == null ? void 0 : h.contains(C)), M = !iS(N, u);
        E ? x() : M && (x(), m());
      }, "handleTrackPointerGrace");
      return document.addEventListener("pointermove", _), () => document.removeEventListener("pointermove", _);
    }
  }, [p, h, u, m, x]), /* @__PURE__ */ y.jsx(tS, { ...t, ref: c });
}, "TooltipContentHoverable")), M8 = /* @__PURE__ */ pk("TooltipContent"), tS = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ bt(function(t, r) {
    const {
      __scopeTooltip: i,
      children: s,
      "aria-label": a,
      id: c,
      onEscapeKeyDown: u,
      onPointerDownOutside: f,
      ...p
    } = t, m = tl(Oa, i), h = Om(i), { onClose: g } = m, [x, b] = w.useState(null), _ = Be(r, b);
    Iu(x), w.useEffect(() => (document.addEventListener(yh, g), () => document.removeEventListener(yh, g)), [g]), w.useEffect(() => {
      if (m.trigger) {
        const C = /* @__PURE__ */ bt((N) => {
          N.target instanceof Node && N.target.contains(m.trigger) && g();
        }, "handleScroll");
        return window.addEventListener("scroll", C, { capture: !0 }), () => window.removeEventListener("scroll", C, { capture: !0 });
      }
    }, [m.trigger, g]);
    const { setContentId: S } = m;
    return dt(() => (S(c), () => {
      S(void 0);
    }), [c, S]), /* @__PURE__ */ y.jsx(
      Xa,
      {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: u,
        onPointerDownOutside: f,
        onFocusOutside: (C) => C.preventDefault(),
        onDismiss: g,
        children: /* @__PURE__ */ y.jsxs(
          Wu,
          {
            "data-state": m.stateAttribute,
            role: a ? void 0 : "tooltip",
            id: a ? void 0 : m.contentId,
            ...h,
            ...p,
            ref: _,
            style: {
              ...p.style,
              "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
              "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
              "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
              "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
              "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
            },
            children: [
              /* @__PURE__ */ y.jsx(M8, { children: s }),
              a ? /* @__PURE__ */ y.jsx(SO, { id: m.contentId, role: "tooltip", children: a }) : null
            ]
          }
        )
      }
    );
  }, "TooltipContentImpl")
);
function nS(e, t) {
  const r = Math.abs(t.top - e.y), i = Math.abs(t.bottom - e.y), s = Math.abs(t.right - e.x), a = Math.abs(t.left - e.x);
  switch (Math.min(r, i, s, a)) {
    case a:
      return "left";
    case s:
      return "right";
    case r:
      return "top";
    case i:
      return "bottom";
    default:
      throw new Error("unreachable");
  }
}
bt(nS, "getExitSideFromRect");
function rS(e, t, r = 5) {
  const i = [];
  switch (t) {
    case "top":
      i.push(
        { x: e.x - r, y: e.y + r },
        { x: e.x + r, y: e.y + r }
      );
      break;
    case "bottom":
      i.push(
        { x: e.x - r, y: e.y - r },
        { x: e.x + r, y: e.y - r }
      );
      break;
    case "left":
      i.push(
        { x: e.x + r, y: e.y - r },
        { x: e.x + r, y: e.y + r }
      );
      break;
    case "right":
      i.push(
        { x: e.x - r, y: e.y - r },
        { x: e.x - r, y: e.y + r }
      );
      break;
  }
  return i;
}
bt(rS, "getPaddedExitPoints");
function oS(e) {
  const { top: t, right: r, bottom: i, left: s } = e;
  return [
    { x: s, y: t },
    { x: r, y: t },
    { x: r, y: i },
    { x: s, y: i }
  ];
}
bt(oS, "getPointsFromRect");
function iS(e, t) {
  const { x: r, y: i } = e;
  let s = !1;
  for (let a = 0, c = t.length - 1; a < t.length; c = a++) {
    const u = t[a], f = t[c], p = u.x, m = u.y, h = f.x, g = f.y;
    m > i != g > i && r < (h - p) * (i - m) / (g - m) + p && (s = !s);
  }
  return s;
}
bt(iS, "isPointInPolygon");
function sS(e) {
  const t = e.slice();
  return t.sort((r, i) => r.x < i.x ? -1 : r.x > i.x ? 1 : r.y < i.y ? -1 : r.y > i.y ? 1 : 0), aS(t);
}
bt(sS, "getHull");
function aS(e) {
  if (e.length <= 1) return e.slice();
  const t = [];
  for (let i = 0; i < e.length; i++) {
    const s = e[i];
    for (; t.length >= 2; ) {
      const a = t[t.length - 1], c = t[t.length - 2];
      if ((a.x - c.x) * (s.y - c.y) >= (a.y - c.y) * (s.x - c.x)) t.pop();
      else break;
    }
    t.push(s);
  }
  t.pop();
  const r = [];
  for (let i = e.length - 1; i >= 0; i--) {
    const s = e[i];
    for (; r.length >= 2; ) {
      const a = r[r.length - 1], c = r[r.length - 2];
      if ((a.x - c.x) * (s.y - c.y) >= (a.y - c.y) * (s.x - c.x)) r.pop();
      else break;
    }
    r.push(s);
  }
  return r.pop(), t.length === 1 && r.length === 1 && t[0].x === r[0].x && t[0].y === r[0].y ? t : t.concat(r);
}
bt(aS, "getHullPresorted");
function lS(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
bt(lS, "concatAriaDescribedby");
const kx = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, _x = L2, N8 = (e, t) => (r) => {
  var i;
  if ((t == null ? void 0 : t.variants) == null) return _x(e, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
  const { variants: s, defaultVariants: a } = t, c = Object.keys(s).map((p) => {
    const m = r == null ? void 0 : r[p], h = a == null ? void 0 : a[p];
    if (m === null) return null;
    const g = kx(m) || kx(h);
    return s[p][g];
  }), u = r && Object.entries(r).reduce((p, m) => {
    let [h, g] = m;
    return g === void 0 || (p[h] = g), p;
  }, {}), f = t == null || (i = t.compoundVariants) === null || i === void 0 ? void 0 : i.reduce((p, m) => {
    let { class: h, className: g, ...x } = m;
    return Object.entries(x).every((b) => {
      let [_, S] = b;
      return Array.isArray(S) ? S.includes({
        ...a,
        ...u
      }[_]) : {
        ...a,
        ...u
      }[_] === S;
    }) ? [
      ...p,
      h,
      g
    ] : p;
  }, []);
  return _x(e, c, f, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
};
var Sx = 1, P8 = 0.9, R8 = 0.8, j8 = 0.17, Mp = 0.1, Np = 0.999, I8 = 0.9999, T8 = 0.99, D8 = /[\\\/_+.#"@\[\(\{&]/, A8 = /[\\\/_+.#"@\[\(\{&]/g, z8 = /[\s-]/, cS = /[\s-]/g;
function xh(e, t, r, i, s, a, c) {
  if (a === t.length) return s === e.length ? Sx : T8;
  var u = `${s},${a}`;
  if (c[u] !== void 0) return c[u];
  for (var f = i.charAt(a), p = r.indexOf(f, s), m = 0, h, g, x, b; p >= 0; ) h = xh(e, t, r, i, p + 1, a + 1, c), h > m && (p === s ? h *= Sx : D8.test(e.charAt(p - 1)) ? (h *= R8, x = e.slice(s, p - 1).match(A8), x && s > 0 && (h *= Math.pow(Np, x.length))) : z8.test(e.charAt(p - 1)) ? (h *= P8, b = e.slice(s, p - 1).match(cS), b && s > 0 && (h *= Math.pow(Np, b.length))) : (h *= j8, s > 0 && (h *= Math.pow(Np, p - s))), e.charAt(p) !== t.charAt(a) && (h *= I8)), (h < Mp && r.charAt(p - 1) === i.charAt(a + 1) || i.charAt(a + 1) === i.charAt(a) && r.charAt(p - 1) !== i.charAt(a)) && (g = xh(e, t, r, i, p + 1, a + 2, c), g * Mp > h && (h = g * Mp)), h > m && (m = h), p = r.indexOf(f, p + 1);
  return c[u] = m, m;
}
function Cx(e) {
  return e.toLowerCase().replace(cS, " ");
}
function O8(e, t, r) {
  return e = r && r.length > 0 ? `${e + " " + r.join(" ")}` : e, xh(e, t, Cx(e), Cx(t), 0, 0, {});
}
var pa = '[cmdk-group=""]', Pp = '[cmdk-group-items=""]', L8 = '[cmdk-group-heading=""]', uS = '[cmdk-item=""]', Ex = `${uS}:not([aria-disabled="true"])`, wh = "cmdk-item-select", es = "data-value", $8 = (e, t, r) => O8(e, t, r), dS = w.createContext(void 0), nl = () => w.useContext(dS), fS = w.createContext(void 0), $m = () => w.useContext(fS), pS = w.createContext(void 0), hS = w.forwardRef((e, t) => {
  let r = ts(() => {
    var R, X;
    return { search: "", value: (X = (R = e.value) != null ? R : e.defaultValue) != null ? X : "", selectedItemId: void 0, filtered: { count: 0, items: /* @__PURE__ */ new Map(), groups: /* @__PURE__ */ new Set() } };
  }), i = ts(() => /* @__PURE__ */ new Set()), s = ts(() => /* @__PURE__ */ new Map()), a = ts(() => /* @__PURE__ */ new Map()), c = ts(() => /* @__PURE__ */ new Set()), u = mS(e), { label: f, children: p, value: m, onValueChange: h, filter: g, shouldFilter: x, loop: b, disablePointerSelection: _ = !1, vimBindings: S = !0, ...C } = e, N = kt(), E = kt(), M = kt(), A = w.useRef(null), j = q8();
  di(() => {
    if (m !== void 0) {
      let R = m.trim();
      r.current.value = R, O.emit();
    }
  }, [m]), di(() => {
    j(6, K);
  }, []);
  let O = w.useMemo(() => ({ subscribe: (R) => (c.current.add(R), () => c.current.delete(R)), snapshot: () => r.current, setState: (R, X, te) => {
    var J, G, ie, Q;
    if (!Object.is(r.current[R], X)) {
      if (r.current[R] = X, R === "search") ee(), q(), j(1, U);
      else if (R === "value") {
        if (document.activeElement.hasAttribute("cmdk-input") || document.activeElement.hasAttribute("cmdk-root")) {
          let re = document.getElementById(M);
          re ? re.focus() : (J = document.getElementById(N)) == null || J.focus();
        }
        if (j(7, () => {
          var re;
          r.current.selectedItemId = (re = I()) == null ? void 0 : re.id, O.emit();
        }), te || j(5, K), ((G = u.current) == null ? void 0 : G.value) !== void 0) {
          let re = X ?? "";
          (Q = (ie = u.current).onValueChange) == null || Q.call(ie, re);
          return;
        }
      }
      O.emit();
    }
  }, emit: () => {
    c.current.forEach((R) => R());
  } }), []), L = w.useMemo(() => ({ value: (R, X, te) => {
    var J;
    X !== ((J = a.current.get(R)) == null ? void 0 : J.value) && (a.current.set(R, { value: X, keywords: te }), r.current.filtered.items.set(R, V(X, te)), j(2, () => {
      q(), O.emit();
    }));
  }, item: (R, X) => (i.current.add(R), X && (s.current.has(X) ? s.current.get(X).add(R) : s.current.set(X, /* @__PURE__ */ new Set([R]))), j(3, () => {
    ee(), q(), r.current.value || U(), O.emit();
  }), () => {
    a.current.delete(R), i.current.delete(R), r.current.filtered.items.delete(R);
    let te = I();
    j(4, () => {
      ee(), (te == null ? void 0 : te.getAttribute("id")) === R && U(), O.emit();
    });
  }), group: (R) => (s.current.has(R) || s.current.set(R, /* @__PURE__ */ new Set()), () => {
    a.current.delete(R), s.current.delete(R);
  }), filter: () => u.current.shouldFilter, label: f || e["aria-label"], getDisablePointerSelection: () => u.current.disablePointerSelection, listId: N, inputId: M, labelId: E, listInnerRef: A }), []);
  function V(R, X) {
    var te, J;
    let G = (J = (te = u.current) == null ? void 0 : te.filter) != null ? J : $8;
    return R ? G(R, r.current.search, X) : 0;
  }
  function q() {
    if (!r.current.search || u.current.shouldFilter === !1) return;
    let R = r.current.filtered.items, X = [];
    r.current.filtered.groups.forEach((J) => {
      let G = s.current.get(J), ie = 0;
      G.forEach((Q) => {
        let re = R.get(Q);
        ie = Math.max(re, ie);
      }), X.push([J, ie]);
    });
    let te = A.current;
    H().sort((J, G) => {
      var ie, Q;
      let re = J.getAttribute("id"), ae = G.getAttribute("id");
      return ((ie = R.get(ae)) != null ? ie : 0) - ((Q = R.get(re)) != null ? Q : 0);
    }).forEach((J) => {
      let G = J.closest(Pp);
      G ? G.appendChild(J.parentElement === G ? J : J.closest(`${Pp} > *`)) : te.appendChild(J.parentElement === te ? J : J.closest(`${Pp} > *`));
    }), X.sort((J, G) => G[1] - J[1]).forEach((J) => {
      var G;
      let ie = (G = A.current) == null ? void 0 : G.querySelector(`${pa}[${es}="${encodeURIComponent(J[0])}"]`);
      ie == null || ie.parentElement.appendChild(ie);
    });
  }
  function U() {
    let R = H().find((te) => te.getAttribute("aria-disabled") !== "true"), X = R == null ? void 0 : R.getAttribute(es);
    O.setState("value", X || void 0);
  }
  function ee() {
    var R, X, te, J;
    if (!r.current.search || u.current.shouldFilter === !1) {
      r.current.filtered.count = i.current.size;
      return;
    }
    r.current.filtered.groups = /* @__PURE__ */ new Set();
    let G = 0;
    for (let ie of i.current) {
      let Q = (X = (R = a.current.get(ie)) == null ? void 0 : R.value) != null ? X : "", re = (J = (te = a.current.get(ie)) == null ? void 0 : te.keywords) != null ? J : [], ae = V(Q, re);
      r.current.filtered.items.set(ie, ae), ae > 0 && G++;
    }
    for (let [ie, Q] of s.current) for (let re of Q) if (r.current.filtered.items.get(re) > 0) {
      r.current.filtered.groups.add(ie);
      break;
    }
    r.current.filtered.count = G;
  }
  function K() {
    var R, X, te;
    let J = I();
    J && (((R = J.parentElement) == null ? void 0 : R.firstChild) === J && ((te = (X = J.closest(pa)) == null ? void 0 : X.querySelector(L8)) == null || te.scrollIntoView({ block: "nearest" })), J.scrollIntoView({ block: "nearest" }));
  }
  function I() {
    var R;
    return (R = A.current) == null ? void 0 : R.querySelector(`${uS}[aria-selected="true"]`);
  }
  function H() {
    var R;
    return Array.from(((R = A.current) == null ? void 0 : R.querySelectorAll(Ex)) || []);
  }
  function F(R) {
    let X = H()[R];
    X && O.setState("value", X.getAttribute(es));
  }
  function B(R) {
    var X;
    let te = I(), J = H(), G = J.findIndex((Q) => Q === te), ie = J[G + R];
    (X = u.current) != null && X.loop && (ie = G + R < 0 ? J[J.length - 1] : G + R === J.length ? J[0] : J[G + R]), ie && O.setState("value", ie.getAttribute(es));
  }
  function D(R) {
    let X = I(), te = X == null ? void 0 : X.closest(pa), J;
    for (; te && !J; ) te = R > 0 ? X8(te, pa) : K8(te, pa), J = te == null ? void 0 : te.querySelector(Ex);
    J ? O.setState("value", J.getAttribute(es)) : B(R);
  }
  let $ = () => F(H().length - 1), z = (R) => {
    R.preventDefault(), R.metaKey ? $() : R.altKey ? D(1) : B(1);
  }, T = (R) => {
    R.preventDefault(), R.metaKey ? F(0) : R.altKey ? D(-1) : B(-1);
  };
  return w.createElement(We.div, { ref: t, tabIndex: -1, ...C, "cmdk-root": "", onKeyDown: (R) => {
    var X;
    (X = C.onKeyDown) == null || X.call(C, R);
    let te = R.nativeEvent.isComposing || R.keyCode === 229;
    if (!(R.defaultPrevented || te)) switch (R.key) {
      case "n":
      case "j": {
        S && R.ctrlKey && z(R);
        break;
      }
      case "ArrowDown": {
        z(R);
        break;
      }
      case "p":
      case "k": {
        S && R.ctrlKey && T(R);
        break;
      }
      case "ArrowUp": {
        T(R);
        break;
      }
      case "Home": {
        R.preventDefault(), F(0);
        break;
      }
      case "End": {
        R.preventDefault(), $();
        break;
      }
      case "Enter": {
        R.preventDefault();
        let J = I();
        if (J) {
          let G = new Event(wh);
          J.dispatchEvent(G);
        }
      }
    }
  } }, w.createElement("label", { "cmdk-label": "", htmlFor: L.inputId, id: L.labelId, style: Z8 }, f), qu(e, (R) => w.createElement(fS.Provider, { value: O }, w.createElement(dS.Provider, { value: L }, R))));
}), F8 = w.forwardRef((e, t) => {
  var r, i;
  let s = kt(), a = w.useRef(null), c = w.useContext(pS), u = nl(), f = mS(e), p = (i = (r = f.current) == null ? void 0 : r.forceMount) != null ? i : c == null ? void 0 : c.forceMount;
  di(() => {
    if (!p) return u.item(s, c == null ? void 0 : c.id);
  }, [p]);
  let m = gS(s, a, [e.value, e.children, a], e.keywords), h = $m(), g = vo((j) => j.value && j.value === m.current), x = vo((j) => p || u.filter() === !1 ? !0 : j.search ? j.filtered.items.get(s) > 0 : !0);
  w.useEffect(() => {
    let j = a.current;
    if (!(!j || e.disabled)) return j.addEventListener(wh, b), () => j.removeEventListener(wh, b);
  }, [x, e.onSelect, e.disabled]);
  function b() {
    var j, O;
    _(), (O = (j = f.current).onSelect) == null || O.call(j, m.current);
  }
  function _() {
    h.setState("value", m.current, !0);
  }
  if (!x) return null;
  let { disabled: S, value: C, onSelect: N, forceMount: E, keywords: M, ...A } = e;
  return w.createElement(We.div, { ref: ai(a, t), ...A, id: s, "cmdk-item": "", role: "option", "aria-disabled": !!S, "aria-selected": !!g, "data-disabled": !!S, "data-selected": !!g, onPointerMove: S || u.getDisablePointerSelection() ? void 0 : _, onClick: S ? void 0 : b }, e.children);
}), H8 = w.forwardRef((e, t) => {
  let { heading: r, children: i, forceMount: s, ...a } = e, c = kt(), u = w.useRef(null), f = w.useRef(null), p = kt(), m = nl(), h = vo((x) => s || m.filter() === !1 ? !0 : x.search ? x.filtered.groups.has(c) : !0);
  di(() => m.group(c), []), gS(c, u, [e.value, e.heading, f]);
  let g = w.useMemo(() => ({ id: c, forceMount: s }), [s]);
  return w.createElement(We.div, { ref: ai(u, t), ...a, "cmdk-group": "", role: "presentation", hidden: h ? void 0 : !0 }, r && w.createElement("div", { ref: f, "cmdk-group-heading": "", "aria-hidden": !0, id: p }, r), qu(e, (x) => w.createElement("div", { "cmdk-group-items": "", role: "group", "aria-labelledby": r ? p : void 0 }, w.createElement(pS.Provider, { value: g }, x))));
}), V8 = w.forwardRef((e, t) => {
  let { alwaysRender: r, ...i } = e, s = w.useRef(null), a = vo((c) => !c.search);
  return !r && !a ? null : w.createElement(We.div, { ref: ai(s, t), ...i, "cmdk-separator": "", role: "separator" });
}), B8 = w.forwardRef((e, t) => {
  let { onValueChange: r, ...i } = e, s = e.value != null, a = $m(), c = vo((p) => p.search), u = vo((p) => p.selectedItemId), f = nl();
  return w.useEffect(() => {
    e.value != null && a.setState("search", e.value);
  }, [e.value]), w.createElement(We.input, { ref: t, ...i, "cmdk-input": "", autoComplete: "off", autoCorrect: "off", spellCheck: !1, "aria-autocomplete": "list", role: "combobox", "aria-expanded": !0, "aria-controls": f.listId, "aria-labelledby": f.labelId, "aria-activedescendant": u, id: f.inputId, type: "text", value: s ? e.value : c, onChange: (p) => {
    s || a.setState("search", p.target.value), r == null || r(p.target.value);
  } });
}), W8 = w.forwardRef((e, t) => {
  let { children: r, label: i = "Suggestions", ...s } = e, a = w.useRef(null), c = w.useRef(null), u = vo((p) => p.selectedItemId), f = nl();
  return w.useEffect(() => {
    if (c.current && a.current) {
      let p = c.current, m = a.current, h, g = new ResizeObserver(() => {
        h = requestAnimationFrame(() => {
          let x = p.offsetHeight;
          m.style.setProperty("--cmdk-list-height", x.toFixed(1) + "px");
        });
      });
      return g.observe(p), () => {
        cancelAnimationFrame(h), g.unobserve(p);
      };
    }
  }, []), w.createElement(We.div, { ref: ai(a, t), ...s, "cmdk-list": "", role: "listbox", tabIndex: -1, "aria-activedescendant": u, "aria-label": i, id: f.listId }, qu(e, (p) => w.createElement("div", { ref: ai(c, f.listInnerRef), "cmdk-list-sizer": "" }, p)));
}), U8 = w.forwardRef((e, t) => {
  let { open: r, onOpenChange: i, overlayClassName: s, contentClassName: a, container: c, ...u } = e;
  return w.createElement(Wk, { open: r, onOpenChange: i }, w.createElement(Gk, { container: c }, w.createElement(Xk, { "cmdk-overlay": "", className: s }), w.createElement(Kk, { "aria-label": e.label, "cmdk-dialog": "", className: a }, w.createElement(hS, { ref: t, ...u }))));
}), Y8 = w.forwardRef((e, t) => vo((r) => r.filtered.count === 0) ? w.createElement(We.div, { ref: t, ...e, "cmdk-empty": "", role: "presentation" }) : null), G8 = w.forwardRef((e, t) => {
  let { progress: r, children: i, label: s = "Loading...", ...a } = e;
  return w.createElement(We.div, { ref: t, ...a, "cmdk-loading": "", role: "progressbar", "aria-valuenow": r, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": s }, qu(e, (c) => w.createElement("div", { "aria-hidden": !0 }, c)));
}), Ms = Object.assign(hS, { List: W8, Item: F8, Input: B8, Group: H8, Separator: V8, Dialog: U8, Empty: Y8, Loading: G8 });
function X8(e, t) {
  let r = e.nextElementSibling;
  for (; r; ) {
    if (r.matches(t)) return r;
    r = r.nextElementSibling;
  }
}
function K8(e, t) {
  let r = e.previousElementSibling;
  for (; r; ) {
    if (r.matches(t)) return r;
    r = r.previousElementSibling;
  }
}
function mS(e) {
  let t = w.useRef(e);
  return di(() => {
    t.current = e;
  }), t;
}
var di = typeof window > "u" ? w.useEffect : w.useLayoutEffect;
function ts(e) {
  let t = w.useRef();
  return t.current === void 0 && (t.current = e()), t;
}
function vo(e) {
  let t = $m(), r = () => e(t.snapshot());
  return w.useSyncExternalStore(t.subscribe, r, r);
}
function gS(e, t, r, i = []) {
  let s = w.useRef(), a = nl();
  return di(() => {
    var c;
    let u = (() => {
      var p;
      for (let m of r) {
        if (typeof m == "string") return m.trim();
        if (typeof m == "object" && "current" in m) return m.current ? (p = m.current.textContent) == null ? void 0 : p.trim() : s.current;
      }
    })(), f = i.map((p) => p.trim());
    a.value(e, u, f), (c = t.current) == null || c.setAttribute(es, u), s.current = u;
  }), s;
}
var q8 = () => {
  let [e, t] = w.useState(), r = ts(() => /* @__PURE__ */ new Map());
  return di(() => {
    r.current.forEach((i) => i()), r.current = /* @__PURE__ */ new Map();
  }, [e]), (i, s) => {
    r.current.set(i, s), t({});
  };
};
function Q8(e) {
  let t = e.type;
  return typeof t == "function" ? t(e.props) : "render" in t ? t.render(e.props) : e;
}
function qu({ asChild: e, children: t }, r) {
  return e && w.isValidElement(t) ? w.cloneElement(Q8(t), { ref: t.ref }, r(t.props.children)) : r(t);
}
var Z8 = { position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", borderWidth: "0" };
const J8 = N8(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
        outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90"
      },
      size: {
        default: "h-9 px-4",
        sm: "h-8 px-3 text-xs",
        icon: "size-9",
        "icon-sm": "size-7"
      }
    },
    defaultVariants: { variant: "default", size: "default" }
  }
), He = w.forwardRef(({ className: e, variant: t, size: r, asChild: i, ...s }, a) => {
  const c = i ? DT : "button";
  return /* @__PURE__ */ y.jsx(c, { ref: a, type: "button", className: Fe(J8({ variant: t, size: r }), e), ...s });
}), Fm = "w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50", Tt = w.forwardRef(
  ({ className: e, ...t }, r) => /* @__PURE__ */ y.jsx("input", { ref: r, className: Fe(Fm, "h-9", e), ...t })
), yS = w.forwardRef(
  ({ className: e, ...t }, r) => /* @__PURE__ */ y.jsx("textarea", { ref: r, className: Fe(Fm, "min-h-16 py-2", e), ...t })
);
function Sr({
  value: e,
  onChange: t,
  ...r
}) {
  const [i, s] = w.useState(null);
  return /* @__PURE__ */ y.jsx(
    Tt,
    {
      ...r,
      inputMode: "decimal",
      value: i ?? e ?? "",
      onChange: (a) => {
        const c = a.target.value;
        s(c);
        const u = Number(c.replace(",", "."));
        c.trim() === "" ? t(null) : Number.isNaN(u) || t(u);
      },
      onBlur: () => s(null)
    }
  );
}
function Ut({ label: e, help: t, children: r }) {
  return /* @__PURE__ */ y.jsxs("label", { className: "flex flex-col gap-1.5", children: [
    /* @__PURE__ */ y.jsx("span", { className: "text-xs font-medium", children: e }),
    r,
    t && /* @__PURE__ */ y.jsx("span", { className: "text-xs text-muted-foreground", children: t })
  ] });
}
function bh({ className: e, ...t }) {
  return /* @__PURE__ */ y.jsx(
    "span",
    {
      className: Fe(
        "inline-flex items-center gap-1 rounded-sm border bg-secondary px-1.5 py-0.5 text-xs font-medium text-secondary-foreground",
        e
      ),
      ...t
    }
  );
}
function e6(e) {
  return /* @__PURE__ */ y.jsx(
    c8,
    {
      className: "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      ...e,
      children: /* @__PURE__ */ y.jsx(d8, { className: "pointer-events-none block size-4 rounded-full bg-background shadow-lg transition-transform data-[state=checked]:translate-x-4" })
    }
  );
}
const Hm = "z-50 rounded-md border bg-popover text-popover-foreground shadow-lg focus:outline-none", Tc = "__none__";
function us({
  value: e,
  onChange: t,
  options: r,
  className: i,
  placeholder: s
}) {
  return /* @__PURE__ */ y.jsxs(TO, { value: e || Tc, onValueChange: (a) => t(a === Tc ? "" : a), children: [
    /* @__PURE__ */ y.jsxs(
      AO,
      {
        className: Fe(Fm, "flex h-9 items-center justify-between gap-2 [&>span]:truncate", i),
        children: [
          /* @__PURE__ */ y.jsx(OO, { placeholder: s }),
          /* @__PURE__ */ y.jsx(ZE, { className: "size-4 shrink-0 opacity-50" })
        ]
      }
    ),
    /* @__PURE__ */ y.jsx(HO, { children: /* @__PURE__ */ y.jsx(
      VO,
      {
        position: "popper",
        sideOffset: 4,
        className: Fe(Hm, "max-h-72 min-w-[var(--radix-select-trigger-width)] overflow-hidden"),
        children: /* @__PURE__ */ y.jsx(KO, { className: "p-1", children: r.map((a) => /* @__PURE__ */ y.jsxs(
          ZO,
          {
            value: a.value || Tc,
            className: "relative flex cursor-pointer select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none data-[highlighted]:bg-accent",
            children: [
              /* @__PURE__ */ y.jsx(JO, { children: a.label }),
              /* @__PURE__ */ y.jsx(t8, { className: "absolute right-2", children: /* @__PURE__ */ y.jsx(sw, { className: "size-4" }) })
            ]
          },
          a.value || Tc
        )) })
      }
    ) })
  ] });
}
const t6 = uO, n6 = fO;
function r6({ className: e, ...t }) {
  return /* @__PURE__ */ y.jsx(mO, { children: /* @__PURE__ */ y.jsx(
    gO,
    {
      sideOffset: 4,
      align: "start",
      collisionPadding: 8,
      className: Fe(Hm, "w-80 overflow-hidden", e),
      ...t
    }
  ) });
}
function vS({ className: e, ...t }) {
  return /* @__PURE__ */ y.jsx(Ms, { className: Fe("flex flex-col overflow-hidden", e), ...t });
}
function xS(e) {
  return /* @__PURE__ */ y.jsxs("div", { className: "flex items-center gap-2 border-b px-3", children: [
    /* @__PURE__ */ y.jsx(Ph, { className: "size-4 shrink-0 opacity-50" }),
    /* @__PURE__ */ y.jsx(
      Ms.Input,
      {
        className: "h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground",
        ...e
      }
    )
  ] });
}
function wS({ className: e, ...t }) {
  return /* @__PURE__ */ y.jsx(Ms.List, { className: Fe("max-h-72 overflow-y-auto p-1", e), ...t });
}
function bS(e) {
  return /* @__PURE__ */ y.jsx(Ms.Empty, { className: "py-6 text-center text-sm text-muted-foreground", ...e });
}
function o6(e) {
  return /* @__PURE__ */ y.jsx(
    Ms.Group,
    {
      className: "[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground",
      ...e
    }
  );
}
function kh({ className: e, ...t }) {
  return /* @__PURE__ */ y.jsx(
    Ms.Item,
    {
      className: Fe(
        "flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm data-[selected=true]:bg-accent [&_svg]:size-4 [&_svg]:shrink-0",
        e
      ),
      ...t
    }
  );
}
function Qu({
  open: e,
  onOpenChange: t,
  title: r,
  description: i,
  children: s,
  side: a,
  className: c
}) {
  return /* @__PURE__ */ y.jsx(Wk, { open: e, onOpenChange: t, children: /* @__PURE__ */ y.jsxs(Gk, { children: [
    /* @__PURE__ */ y.jsx(Xk, { className: "fixed inset-0 z-50 bg-black/60" }),
    /* @__PURE__ */ y.jsxs(
      Kk,
      {
        "aria-describedby": void 0,
        className: Fe(
          "fixed z-50 flex flex-col gap-4 overflow-y-auto border bg-background p-6 shadow-xl focus:outline-none",
          a ? "inset-y-0 right-0 w-full max-w-md" : "left-1/2 top-1/2 max-h-[90vh] w-[calc(100%-32px)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-lg",
          c
        ),
        children: [
          /* @__PURE__ */ y.jsxs("div", { className: "flex flex-col gap-1.5 pr-8", children: [
            /* @__PURE__ */ y.jsx(YD, { className: "text-lg font-semibold leading-none", children: r }),
            i && /* @__PURE__ */ y.jsx(GD, { className: "text-sm text-muted-foreground", children: i })
          ] }),
          s,
          /* @__PURE__ */ y.jsxs(KD, { className: "absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100", children: [
            /* @__PURE__ */ y.jsx(Ar, { className: "size-4" }),
            /* @__PURE__ */ y.jsx("span", { className: "sr-only", children: "Fermer" })
          ] })
        ]
      }
    )
  ] }) });
}
const i6 = tO, s6 = rO;
function a6(e) {
  return /* @__PURE__ */ y.jsx(oO, { children: /* @__PURE__ */ y.jsx(sO, { sideOffset: 4, align: "end", className: Fe(Hm, "min-w-48 p-1"), ...e }) });
}
function ha({ className: e, ...t }) {
  return /* @__PURE__ */ y.jsx(
    aO,
    {
      className: Fe(
        "flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled]:pointer-events-none data-[highlighted]:bg-accent data-[disabled]:opacity-50 [&_svg]:size-4",
        e
      ),
      ...t
    }
  );
}
const l6 = v8;
function xs({ label: e, children: t }) {
  return /* @__PURE__ */ y.jsxs(w8, { children: [
    /* @__PURE__ */ y.jsx(b8, { asChild: !0, children: t }),
    /* @__PURE__ */ y.jsx(S8, { children: /* @__PURE__ */ y.jsx(
      C8,
      {
        sideOffset: 6,
        className: "z-50 max-w-64 rounded-md bg-primary px-2.5 py-1.5 text-xs text-primary-foreground shadow-md",
        children: e
      }
    ) })
  ] });
}
const c6 = {
  entity: Ch,
  entities: BE,
  entity_info: hM,
  number_constant: Gc,
  text_constant: ka,
  bool_constant: GM,
  clock: rM,
  current_value: Jw,
  add: pi,
  multiply: Ar,
  subtract: bM,
  divide: sM,
  modulo: RM,
  power: $M,
  percentage: _M,
  function: LM,
  round: VM,
  clamp: LE,
  map_range: TM,
  agg_sum: a1,
  agg_mean: KE,
  agg_median: Mh,
  agg_min: DE,
  agg_max: zE,
  agg_spread: OE,
  agg_stdev: QE,
  count_true: vM,
  count_available: xM,
  integral: XE,
  window: qE,
  derivative: KM,
  low_pass: JM,
  delta: qM,
  counter: HM,
  on_time: YM,
  on_delay: IE,
  off_delay: UM,
  hysteresis: AE,
  latch: SM,
  sample_hold: YE,
  time_range: Zx,
  tempo: cM,
  compare: tM,
  between: HE,
  and: TE,
  or: fM,
  xor: iM,
  not: $E,
  if: OM,
  lookup: FM,
  default: gM,
  is_available: nM,
  to_number: VE,
  to_bool: Xc,
  format: WE,
  text_transform: GE,
  text_contains: BM,
  jinja: oM,
  trigger_on: MM,
  trigger_off: EM,
  trigger_press: Hw,
  trigger_set: zM,
  call_service: Op,
  branch: dM,
  wait: pM,
  output: zw,
  comment: f1
}, u6 = {
  input: Ch,
  math: UE,
  stats: a1,
  time: mu,
  schedule: Zx,
  logic: AM,
  text: ka,
  event: Op,
  action: Op,
  output: zw
};
function hu({ type: e, category: t, className: r }) {
  const i = c6[e] ?? u6[t] ?? Ch, s = rm[t];
  return /* @__PURE__ */ y.jsx(
    "span",
    {
      className: Fe("flex size-6 shrink-0 items-center justify-center rounded-sm", r),
      style: { background: `${s}26`, color: s },
      children: /* @__PURE__ */ y.jsx(i, { "aria-hidden": !0, style: { width: 14, height: 14 } })
    }
  );
}
const d6 = {
  light: yM,
  switch: Xc,
  input_boolean: Xc,
  binary_sensor: Mh,
  sensor: mu,
  number: Gc,
  input_number: Gc,
  climate: WM,
  fan: uM,
  lock: wM,
  person: Ey,
  device_tracker: Ey,
  select: zp,
  input_select: zp,
  text: ka,
  input_text: ka,
  notify: FE
}, Rp = 80, Mx = (e) => e.toLowerCase().normalize("NFD").replace(new RegExp("\\p{Diacritic}", "gu"), "");
function f6(e, t, r) {
  const i = Mx(t).split(/\s+/).filter(Boolean);
  return i.length ? e.filter((s) => {
    const a = Mx(r(s));
    return i.every((c) => a.includes(c));
  }) : e;
}
const Zu = (e) => String(e.attributes.friendly_name ?? e.entity_id), kS = (e) => Ya(e.state, e.attributes.unit_of_measurement), _S = w.createContext(null);
function SS() {
  const e = w.useContext(_S);
  return (t, r) => {
    if (!e) return r ? kS(r) : "?";
    const i = e[t];
    return i ? Ya(i.state, i.unit ?? void 0) : "sans historique";
  };
}
function Vm({
  trigger: e,
  placeholder: t,
  items: r,
  onPick: i,
  isSelected: s,
  render: a,
  text: c,
  keepOpen: u,
  allowCustom: f
}) {
  const [p, m] = w.useState(!1), [h, g] = w.useState(""), x = w.useMemo(() => p ? r() : [], [p]), b = w.useMemo(() => f6(x, h, c), [x, h]), _ = f && h.trim() && !x.includes(h.trim()) ? h.trim() : null, S = (C) => {
    i(C), u || m(!1);
  };
  return /* @__PURE__ */ y.jsxs(
    t6,
    {
      open: p,
      onOpenChange: (C) => {
        m(C), g("");
      },
      children: [
        /* @__PURE__ */ y.jsx(n6, { asChild: !0, children: e }),
        /* @__PURE__ */ y.jsx(r6, { className: "w-96 max-w-[calc(100vw-16px)]", children: /* @__PURE__ */ y.jsxs(vS, { shouldFilter: !1, children: [
          /* @__PURE__ */ y.jsx(xS, { value: h, onValueChange: g, placeholder: t }),
          /* @__PURE__ */ y.jsxs(wS, { className: "nowheel", children: [
            /* @__PURE__ */ y.jsx(bS, { children: "Aucun résultat" }),
            _ && /* @__PURE__ */ y.jsxs(kh, { value: `custom:${_}`, onSelect: () => S(_), children: [
              "Utiliser « ",
              _,
              " »"
            ] }),
            b.slice(0, Rp).map((C) => /* @__PURE__ */ y.jsxs(kh, { value: C, onSelect: () => S(C), children: [
              a(C),
              /* @__PURE__ */ y.jsx(sw, { className: Fe("ml-auto", s(C) ? "opacity-100" : "opacity-0") })
            ] }, C)),
            b.length > Rp && /* @__PURE__ */ y.jsxs("div", { className: "px-2 py-1.5 text-xs text-muted-foreground", children: [
              b.length - Rp,
              " autres résultats : précisez la recherche"
            ] })
          ] })
        ] }) })
      ]
    }
  );
}
function CS({ entityId: e }) {
  const t = Mn((i) => i.states[e]), r = d6[e.split(".")[0]] ?? mu;
  return /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
    /* @__PURE__ */ y.jsx(r, { className: "text-muted-foreground" }),
    /* @__PURE__ */ y.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ y.jsx("span", { className: "truncate", children: t ? Zu(t) : e }),
      /* @__PURE__ */ y.jsx("span", { className: "truncate text-xs text-muted-foreground", children: e })
    ] }),
    t && /* @__PURE__ */ y.jsx("span", { className: "max-w-24 truncate text-xs text-muted-foreground", children: kS(t) })
  ] });
}
function ES() {
  const e = Mn((t) => t);
  return {
    items: () => Object.keys(e.states).sort(),
    text: (t) => `${t} ${e.states[t] ? Zu(e.states[t]) : ""}`
  };
}
const Bm = "nodrag h-auto min-h-9 w-full justify-between px-2 py-1 font-normal";
function p6({ value: e, onChange: t }) {
  const r = Mn((a) => a.states[e]), i = ES(), s = SS();
  return /* @__PURE__ */ y.jsx(
    Vm,
    {
      ...i,
      placeholder: "Rechercher une entité…",
      onPick: t,
      isSelected: (a) => a === e,
      render: (a) => /* @__PURE__ */ y.jsx(CS, { entityId: a }),
      trigger: /* @__PURE__ */ y.jsxs(He, { variant: "outline", className: Bm, children: [
        e ? /* @__PURE__ */ y.jsxs("span", { className: "flex min-w-0 flex-col items-start", children: [
          /* @__PURE__ */ y.jsx("span", { className: "max-w-full truncate", children: r ? Zu(r) : e }),
          /* @__PURE__ */ y.jsx("span", { className: Fe("max-w-full truncate text-xs", r ? "text-muted-foreground" : "text-destructive"), children: r ? `${e} · ${s(e, r)}` : "entité introuvable" })
        ] }) : /* @__PURE__ */ y.jsx("span", { className: "text-muted-foreground", children: "Choisir une entité…" }),
        /* @__PURE__ */ y.jsx(Eh, { className: "opacity-50" })
      ] })
    }
  );
}
function h6({ value: e, onChange: t }) {
  const r = ES(), i = Mn((c) => c.states), s = SS(), a = (c) => t(e.includes(c) ? e.filter((u) => u !== c) : [...e, c]);
  return /* @__PURE__ */ y.jsxs("div", { className: "flex flex-col gap-1", children: [
    e.map((c) => /* @__PURE__ */ y.jsxs("div", { className: "flex items-center gap-1 rounded-md border bg-secondary/50 py-1 pl-2 pr-1", children: [
      /* @__PURE__ */ y.jsx("span", { className: "min-w-0 flex-1 truncate text-xs", title: c, children: i[c] ? Zu(i[c]) : c }),
      /* @__PURE__ */ y.jsx("span", { className: "max-w-20 truncate text-xs text-muted-foreground", children: s(c, i[c]) }),
      /* @__PURE__ */ y.jsx(He, { variant: "ghost", size: "icon-sm", className: "nodrag size-5", onClick: () => a(c), children: /* @__PURE__ */ y.jsx(Ar, {}) })
    ] }, c)),
    /* @__PURE__ */ y.jsx(
      Vm,
      {
        ...r,
        keepOpen: !0,
        placeholder: "Ajouter des entités…",
        onPick: a,
        isSelected: (c) => e.includes(c),
        render: (c) => /* @__PURE__ */ y.jsx(CS, { entityId: c }),
        trigger: /* @__PURE__ */ y.jsxs(He, { variant: "outline", className: Bm, children: [
          /* @__PURE__ */ y.jsx("span", { className: "text-muted-foreground", children: "Ajouter des entités…" }),
          /* @__PURE__ */ y.jsx(Eh, { className: "opacity-50" })
        ] })
      }
    )
  ] });
}
function m6({
  entityId: e,
  value: t,
  onChange: r
}) {
  const i = Mn((a) => a.states[e]), s = Object.keys((i == null ? void 0 : i.attributes) ?? {});
  return t && !s.includes(t) && s.unshift(t), /* @__PURE__ */ y.jsx(
    us,
    {
      className: "nodrag",
      value: t,
      onChange: r,
      options: [{ value: "", label: "État de l'entité" }, ...s.map((a) => ({ value: a, label: a }))]
    }
  );
}
function g6({ value: e, onChange: t }) {
  const r = Mn((s) => s.services), i = (s) => {
    var u, f;
    const [a, c] = s.split(".");
    return ((f = (u = r[a]) == null ? void 0 : u[c]) == null ? void 0 : f.name) ?? "";
  };
  return /* @__PURE__ */ y.jsx(
    Vm,
    {
      allowCustom: !0,
      placeholder: "Rechercher une action…",
      items: () => Object.entries(r).flatMap(([s, a]) => Object.keys(a).map((c) => `${s}.${c}`)).sort(),
      text: (s) => `${s} ${i(s)}`,
      onPick: t,
      isSelected: (s) => s === e,
      render: (s) => /* @__PURE__ */ y.jsxs("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: [
        /* @__PURE__ */ y.jsx(CM, { className: "text-muted-foreground" }),
        /* @__PURE__ */ y.jsxs("span", { className: "flex min-w-0 flex-col", children: [
          /* @__PURE__ */ y.jsx("span", { className: "truncate", children: i(s) || s }),
          /* @__PURE__ */ y.jsx("span", { className: "truncate text-xs text-muted-foreground", children: s })
        ] })
      ] }),
      trigger: /* @__PURE__ */ y.jsxs(He, { variant: "outline", className: Bm, children: [
        /* @__PURE__ */ y.jsx("span", { className: Fe("truncate", !e && "text-muted-foreground"), children: e || "Choisir une action…" }),
        /* @__PURE__ */ y.jsx(Eh, { className: "opacity-50" })
      ] })
    }
  );
}
const Wm = w.createContext({ defs: {}, preview: null, duplicate: () => {
}, shared: {}, setShared: () => {
} }), MS = (e) => ({
  ...Object.fromEntries(e.params.map((t) => [t.id, structuredClone(t.default)])),
  ...Object.fromEntries(e.inputs.filter((t) => t.default !== null).map((t) => [t.id, t.default]))
});
function Ju({ id: e, type: t, side: r }) {
  return /* @__PURE__ */ y.jsx(
    Ia,
    {
      id: e,
      type: r === "in" ? "target" : "source",
      position: r === "in" ? Re.Left : Re.Right,
      className: Fe(t === "exec" && "exec"),
      style: { background: tk[t] }
    }
  );
}
const ir = "nodrag h-7 px-2 text-xs";
function jp({
  port: e,
  connected: t,
  value: r,
  onChange: i,
  label: s,
  literal: a
}) {
  const c = !t && i && (a || e.default !== null && e.default !== void 0);
  return /* @__PURE__ */ y.jsxs("div", { className: "relative flex min-h-7 items-center gap-2 px-3", children: [
    /* @__PURE__ */ y.jsx(Ju, { id: e.id, type: e.type, side: "in" }),
    /* @__PURE__ */ y.jsx("span", { className: Fe("shrink-0 text-xs", e.optional && "text-muted-foreground"), children: s }),
    c && (e.type === "number" ? /* @__PURE__ */ y.jsx(
      Sr,
      {
        className: Fe(ir, "ml-auto w-24 text-right"),
        placeholder: a ? "valeur" : void 0,
        value: r,
        onChange: (u) => i(u ?? void 0)
      }
    ) : a && e.type === "bool" ? /* @__PURE__ */ y.jsx(
      us,
      {
        className: "nodrag ml-auto h-7 w-24 px-2 text-xs",
        value: r ?? "",
        onChange: (u) => i(u || void 0),
        options: [
          { value: "", label: "—" },
          { value: "true", label: "vrai" },
          { value: "false", label: "faux" }
        ]
      }
    ) : /* @__PURE__ */ y.jsx(
      Tt,
      {
        className: Fe(ir, "ml-auto w-28"),
        placeholder: a ? "valeur" : void 0,
        value: r ?? "",
        onChange: (u) => i(a ? u.target.value || void 0 : u.target.value)
      }
    ))
  ] });
}
function y6({ port: e, value: t, hasPreview: r }) {
  return /* @__PURE__ */ y.jsxs("div", { className: "relative flex min-h-7 items-center justify-end gap-2 px-3", children: [
    e.kind === "value" && r && /* @__PURE__ */ y.jsx(
      "span",
      {
        className: Fe(
          "mr-auto max-w-40 truncate rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[11px]",
          t == null && "italic text-muted-foreground"
        ),
        title: En(t),
        children: En(t)
      }
    ),
    /* @__PURE__ */ y.jsx("span", { className: "text-xs", children: e.label }),
    /* @__PURE__ */ y.jsx(Ju, { id: e.id, type: e.type, side: "out" })
  ] });
}
function NS(e) {
  const { setEdges: t } = wo();
  return (r, i) => t(
    (s) => s.flatMap((a) => a.target !== e || a.targetHandle !== r ? [a] : i ? [{ ...a, targetHandle: i }] : [])
  );
}
function v6({ value: e, onCommit: t }) {
  const [r, i] = w.useState(e);
  return w.useEffect(() => i(e), [e]), /* @__PURE__ */ y.jsx(
    Tt,
    {
      className: ir,
      value: r,
      onChange: (s) => i(s.target.value),
      onBlur: () => t(r.trim()),
      onKeyDown: (s) => s.key === "Enter" && s.currentTarget.blur()
    }
  );
}
function x6({ nodeId: e, config: t, set: r, connected: i }) {
  const s = t.attributes ?? [], a = NS(e);
  return /* @__PURE__ */ y.jsxs("div", { className: "-mx-3 flex flex-col gap-1", children: [
    s.map((c, u) => /* @__PURE__ */ y.jsxs("div", { className: "relative flex items-center gap-1 px-3", children: [
      /* @__PURE__ */ y.jsx(Ju, { id: `attr:${c}`, type: "any", side: "in" }),
      /* @__PURE__ */ y.jsx(
        v6,
        {
          value: c,
          onCommit: (f) => {
            !f || f === c || s.includes(f) || (a(`attr:${c}`, `attr:${f}`), r("attributes", s.map((p, m) => m === u ? f : p)));
          }
        }
      ),
      i.has(`attr:${c}`) && /* @__PURE__ */ y.jsx("span", { className: "size-1.5 shrink-0 rounded-full bg-primary" }),
      /* @__PURE__ */ y.jsx(
        He,
        {
          variant: "ghost",
          size: "icon-sm",
          className: "nodrag",
          onClick: () => {
            a(`attr:${c}`, null), r("attributes", s.filter((f, p) => p !== u));
          },
          children: /* @__PURE__ */ y.jsx(Ar, {})
        }
      )
    ] }, `${u}-${c}`)),
    /* @__PURE__ */ y.jsxs(
      He,
      {
        variant: "ghost",
        size: "sm",
        className: "nodrag mx-3 justify-start text-muted-foreground",
        onClick: () => {
          let c = s.length + 1;
          for (; s.includes(`attribut_${c}`); ) c += 1;
          r("attributes", [...s, `attribut_${c}`]);
        },
        children: [
          /* @__PURE__ */ y.jsx(pi, {}),
          " Ajouter un attribut"
        ]
      }
    )
  ] });
}
function w6({ config: e, set: t, param: r }) {
  const i = e[r.id] ?? [], s = (a, c) => t(r.id, i.map((u, f) => f === a ? { ...u, ...c } : u));
  return /* @__PURE__ */ y.jsxs("div", { className: "flex flex-col gap-1", children: [
    i.map((a, c) => /* @__PURE__ */ y.jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ y.jsx(Tt, { className: ir, placeholder: "Si égal à", value: a.key, onChange: (u) => s(c, { key: u.target.value }) }),
      /* @__PURE__ */ y.jsx("span", { className: "text-muted-foreground", children: "→" }),
      /* @__PURE__ */ y.jsx(Tt, { className: ir, placeholder: "Alors", value: a.value, onChange: (u) => s(c, { value: u.target.value }) }),
      /* @__PURE__ */ y.jsx(He, { variant: "ghost", size: "icon-sm", className: "nodrag", onClick: () => t(r.id, i.filter((u, f) => f !== c)), children: /* @__PURE__ */ y.jsx(Ar, {}) })
    ] }, c)),
    /* @__PURE__ */ y.jsxs(He, { variant: "ghost", size: "sm", className: "nodrag justify-start text-muted-foreground", onClick: () => t(r.id, [...i, { key: "", value: "" }]), children: [
      /* @__PURE__ */ y.jsx(pi, {}),
      " Ajouter un cas"
    ] })
  ] });
}
function b6({ nodeId: e, config: t, set: r, connected: i }) {
  const s = t.data ?? [], a = t.service ?? "", c = Mn((m) => {
    var x, b;
    const [h, g] = a.split(".");
    return (b = (x = m.services[h]) == null ? void 0 : x[g]) == null ? void 0 : b.fields;
  }), u = NS(e), f = `fields-${e}`, p = (m, h) => r("data", s.map((g, x) => x === m ? { ...g, ...h } : g));
  return /* @__PURE__ */ y.jsxs("div", { className: "-mx-3 flex flex-col gap-1", children: [
    /* @__PURE__ */ y.jsx("datalist", { id: f, children: Object.keys(c ?? {}).map((m) => /* @__PURE__ */ y.jsx("option", { value: m }, m)) }),
    s.map((m, h) => /* @__PURE__ */ y.jsxs("div", { className: "relative flex items-center gap-1 px-3", children: [
      m.key && /* @__PURE__ */ y.jsx(Ju, { id: `data:${m.key}`, type: "any", side: "in" }),
      /* @__PURE__ */ y.jsx(
        Tt,
        {
          className: ir,
          list: f,
          placeholder: "champ",
          value: m.key,
          onChange: (g) => {
            const x = g.target.value;
            m.key && u(`data:${m.key}`, x ? `data:${x}` : null), p(h, { key: x });
          }
        }
      ),
      i.has(`data:${m.key}`) ? /* @__PURE__ */ y.jsx("span", { className: "w-full text-xs italic text-muted-foreground", children: "branché" }) : /* @__PURE__ */ y.jsx(Tt, { className: ir, placeholder: "valeur", value: m.value, onChange: (g) => p(h, { value: g.target.value }) }),
      /* @__PURE__ */ y.jsx(
        He,
        {
          variant: "ghost",
          size: "icon-sm",
          className: "nodrag",
          onClick: () => {
            u(`data:${m.key}`, null), r("data", s.filter((g, x) => x !== h));
          },
          children: /* @__PURE__ */ y.jsx(Ar, {})
        }
      )
    ] }, h)),
    /* @__PURE__ */ y.jsxs(He, { variant: "ghost", size: "sm", className: "nodrag mx-3 justify-start text-muted-foreground", onClick: () => r("data", [...s, { key: "", value: "" }]), children: [
      /* @__PURE__ */ y.jsx(pi, {}),
      " Ajouter une donnée"
    ] })
  ] });
}
function k6({ value: e, onChange: t }) {
  return /* @__PURE__ */ y.jsx("div", { className: "nodrag flex gap-1", role: "group", "aria-label": "Jours", children: ["L", "M", "M", "J", "V", "S", "D"].map((r, i) => {
    const s = i + 1, a = e.includes(s);
    return /* @__PURE__ */ y.jsx(
      "button",
      {
        type: "button",
        "aria-pressed": a,
        title: ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"][i],
        onClick: () => t(a ? e.filter((c) => c !== s) : [...e, s].sort()),
        className: Fe(
          "size-7 rounded-md border text-xs",
          a ? "border-primary bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent"
        ),
        children: r
      },
      s
    );
  }) });
}
function _6(e) {
  const { param: t, config: r, set: i } = e, s = r[t.id], a = (c) => i(t.id, c);
  switch (t.kind) {
    case "entity":
      return /* @__PURE__ */ y.jsx(
        p6,
        {
          value: s ?? "",
          onChange: (c) => {
            a(c), "attribute" in r && i("attribute", "");
          }
        }
      );
    case "entities":
      return /* @__PURE__ */ y.jsx(h6, { value: s ?? [], onChange: a });
    case "attribute":
      return /* @__PURE__ */ y.jsx(m6, { entityId: r.entity_id, value: s ?? "", onChange: a });
    case "service":
      return /* @__PURE__ */ y.jsx(g6, { value: s ?? "", onChange: a });
    case "select":
      return /* @__PURE__ */ y.jsx(us, { className: "nodrag h-8 text-xs", value: s, onChange: a, options: t.options ?? [] });
    case "number":
      return /* @__PURE__ */ y.jsx(Sr, { className: ir, value: s, onChange: a });
    case "time":
      return /* @__PURE__ */ y.jsx(Tt, { type: "time", className: ir, value: s ?? "", onChange: (c) => a(c.target.value) });
    case "days":
      return /* @__PURE__ */ y.jsx(k6, { value: s ?? [], onChange: a });
    case "boolean":
      return /* @__PURE__ */ y.jsx("div", { className: "nodrag flex", children: /* @__PURE__ */ y.jsx(e6, { checked: !!s, onCheckedChange: a }) });
    case "textarea":
      return /* @__PURE__ */ y.jsx(
        yS,
        {
          className: "nodrag nowheel min-h-20 resize font-mono text-xs",
          spellCheck: !1,
          value: s ?? "",
          onChange: (c) => a(c.target.value)
        }
      );
    case "mapping":
      return /* @__PURE__ */ y.jsx(w6, { ...e });
    case "ports":
      return /* @__PURE__ */ y.jsx(x6, { ...e });
    case "service_data":
      return /* @__PURE__ */ y.jsx(b6, { ...e });
    default:
      return /* @__PURE__ */ y.jsx(Tt, { className: ir, value: s ?? "", onChange: (c) => a(c.target.value) });
  }
}
const S6 = (e) => e < 26 ? String.fromCharCode(65 + e) : `${e + 1}`;
function C6({ id: e, data: t, selected: r }) {
  var ee, K, I, H;
  const { defs: i, preview: s, duplicate: a, unit: c, shared: u, setShared: f } = w.useContext(Wm), { updateNodeData: p, deleteElements: m } = wo(), h = HI(), g = Ve(
    (F) => F.edges.filter((B) => B.target === e).map((B) => B.targetHandle).sort().join(`
`)
  ), x = new Set(g ? g.split(`
`) : []), b = i[t.type], _ = b ? { ...MS(b), ...t.config } : t.config, S = Object.keys(_).filter((F) => _[F] !== void 0 && _[F] !== ""), C = [...x, ...S].map((F) => {
    var B;
    return (B = /^in(\d+)$/.exec(F)) == null ? void 0 : B[1];
  }).filter(Boolean).map(Number), N = b != null && b.variadic ? Math.max(2, (C.length ? Math.max(...C) + 1 : 0) + 1) : 0, E = `${N}|${JSON.stringify(_.attributes)}|${JSON.stringify((K = (ee = _.data) == null ? void 0 : ee.map) == null ? void 0 : K.call(ee, (F) => F.key))}`, M = w.useRef(E);
  if (w.useEffect(() => {
    M.current !== E && (M.current = E, h(e));
  }, [E]), !b)
    return /* @__PURE__ */ y.jsxs("div", { className: "rounded-lg border border-destructive bg-card p-3 text-sm", children: [
      "Nœud inconnu : ",
      t.type
    ] });
  const A = (F, B) => p(e, (D) => ({ config: { ...D.data.config, [F]: B } })), j = rm[b.category], O = (s == null ? void 0 : s.errors[e]) ?? ((I = s == null ? void 0 : s.runtime_errors) == null ? void 0 : I[e]), L = s == null ? void 0 : s.outputs[e], V = b.inputs.filter((F) => F.kind === "exec"), q = b.inputs.filter((F) => F.kind === "value"), U = t.type === "output" && ((H = s == null ? void 0 : s.result) != null && H.has_value) ? s.result : null;
  return /* @__PURE__ */ y.jsxs(
    "div",
    {
      className: Fe(
        "w-64 rounded-lg border bg-card text-card-foreground shadow-md transition-shadow",
        r && "border-ring ring-2 ring-ring/40",
        O && "border-destructive",
        t.type === "output" && "w-72"
      ),
      children: [
        /* @__PURE__ */ y.jsxs("div", { className: "group flex items-center gap-2 rounded-t-lg border-b px-3 py-2", style: { background: `${j}14` }, children: [
          /* @__PURE__ */ y.jsx(hu, { type: b.type, category: b.category }),
          /* @__PURE__ */ y.jsx(xs, { label: b.description, children: /* @__PURE__ */ y.jsx("span", { className: "min-w-0 flex-1 truncate text-sm font-semibold", children: b.label }) }),
          O && /* @__PURE__ */ y.jsx(xs, { label: O, children: /* @__PURE__ */ y.jsx("span", { className: "text-destructive", children: /* @__PURE__ */ y.jsx(E1, { className: "size-4" }) }) }),
          /* @__PURE__ */ y.jsxs("span", { className: Fe("flex opacity-0 transition-opacity group-hover:opacity-100", r && "opacity-100"), children: [
            t.type !== "output" && /* @__PURE__ */ y.jsx(He, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Dupliquer", onClick: () => a(e), children: /* @__PURE__ */ y.jsx(Nh, {}) }),
            /* @__PURE__ */ y.jsx(He, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Supprimer", onClick: () => m({ nodes: [{ id: e }] }), children: /* @__PURE__ */ y.jsx(Ar, {}) })
          ] })
        ] }),
        /* @__PURE__ */ y.jsxs("div", { className: "flex flex-col gap-1 py-2", children: [
          V.map((F) => /* @__PURE__ */ y.jsx(jp, { port: F, connected: !0, label: F.label || "Exécuter", value: null }, F.id)),
          q.map((F) => /* @__PURE__ */ y.jsx(
            jp,
            {
              port: F,
              connected: x.has(F.id),
              label: F.label,
              value: _[F.id],
              onChange: (B) => A(F.id, B)
            },
            F.id
          )),
          Array.from({ length: N }, (F, B) => /* @__PURE__ */ y.jsx(
            jp,
            {
              port: { id: `in${B}`, type: b.variadic, default: null, optional: !x.has(`in${B}`) },
              connected: x.has(`in${B}`),
              label: S6(B),
              literal: !0,
              value: _[`in${B}`],
              onChange: (D) => A(`in${B}`, D)
            },
            `in${B}`
          )),
          b.params.length > 0 && /* @__PURE__ */ y.jsx("div", { className: "flex flex-col gap-2 px-3 py-1", children: b.params.map((F, B) => {
            const D = F.shared, $ = D ? u[D] : void 0;
            return /* @__PURE__ */ y.jsxs("div", { className: "flex flex-col gap-1", children: [
              D && b.params.findIndex((z) => z.shared === D) === B && /* @__PURE__ */ y.jsxs("span", { className: "rounded-sm bg-muted px-2 py-1 text-[11px] text-muted-foreground", children: [
                "Réglages communs à toutes les cartes « ",
                b.label,
                " », enregistrés immédiatement."
              ] }),
              /* @__PURE__ */ y.jsx("span", { className: "text-[11px] font-medium text-muted-foreground", children: F.label }),
              /* @__PURE__ */ y.jsx(
                _6,
                {
                  nodeId: e,
                  param: F,
                  config: $ && F.id in $ ? { ..._, [F.id]: $[F.id] } : _,
                  set: D ? (z, T) => f(D, z, T) : A,
                  connected: x
                }
              ),
              F.help && /* @__PURE__ */ y.jsx("span", { className: "text-[11px] text-muted-foreground", children: F.help })
            ] }, F.id);
          }) }),
          b.outputs.length > 0 && t.type !== "output" && /* @__PURE__ */ y.jsx("div", { className: Fe("flex flex-col gap-1", (b.params.length > 0 || q.length > 0 || N > 0) && "mt-1 border-t pt-2"), children: b.outputs.map((F) => /* @__PURE__ */ y.jsx(y6, { port: F, value: L == null ? void 0 : L[F.id], hasPreview: !!L }, F.id)) }),
          U && /* @__PURE__ */ y.jsxs("div", { className: "mx-3 mt-1 rounded-md bg-muted px-3 py-2", children: [
            /* @__PURE__ */ y.jsx("div", { className: "text-[11px] text-muted-foreground", children: "Résultat" }),
            /* @__PURE__ */ y.jsx("div", { className: "truncate font-mono text-lg font-semibold", title: En(U.value), children: U.available === !1 ? "indisponible" : ok(U.value, c) }),
            om(c) && U.available !== !1 && typeof U.value == "number" && /* @__PURE__ */ y.jsxs("div", { className: "font-mono text-[11px] text-muted-foreground", children: [
              En(U.value),
              " ",
              c
            ] })
          ] }),
          O && /* @__PURE__ */ y.jsx("div", { className: "px-3 text-xs text-destructive", children: O })
        ] })
      ]
    }
  );
}
const E6 = w.memo(C6);
function M6(e) {
  return Object.fromEntries(
    e.nodes.filter((t) => t.type !== "comment").map((t) => {
      const r = e.edges.filter((i) => i.target === t.id).map((i) => `${i.targetHandle}<${i.source}.${i.sourceHandle}`).sort();
      return [t.id, JSON.stringify([t.type, t.config, r])];
    })
  );
}
function N6(e, t, r) {
  var a;
  const i = Object.keys(r).filter((c) => r[c] !== t[c]), s = /* @__PURE__ */ new Set();
  for (; i.length; ) {
    const c = i.pop();
    s.has(c) || (s.add(c), e.edges.filter((u) => u.source === c).forEach((u) => i.push(u.target)), ((a = e.nodes.find((u) => u.id === c)) == null ? void 0 : a.type) === "output" && e.nodes.filter((u) => u.type === "current_value").forEach((u) => i.push(u.id)));
  }
  return [...s];
}
const ma = (e, t) => Object.fromEntries(Object.entries(e).filter(([r]) => !t(r)));
function Nx(e, t, r) {
  var g;
  if (t && (t.frames.length !== e.frames.length || t.frames.some((x, b) => Math.abs(x.t - e.frames[b].t) > 0.01)))
    return null;
  const i = new Set(r.nodes.map((x) => x.id)), s = new Set((t == null ? void 0 : t.nodes) ?? []), a = (g = r.nodes.find((x) => x.type === "output")) == null ? void 0 : g.id, c = (x) => !i.has(x) || s.has(x), u = !a || s.has(a), f = new Set(
    r.nodes.flatMap((x) => [x.config.entity_id, ...x.config.entity_ids ?? []]).filter(Boolean)
  ), p = e.frames.map((x, b) => {
    const _ = t == null ? void 0 : t.frames[b], S = ma(x.ranges, (N) => N === "result" ? u : c(N.slice(0, N.lastIndexOf(".")))), C = _ ? ma(_.ranges, (N) => N === "result" && !u) : {};
    return {
      t: x.t,
      outputs: { ...ma(x.outputs, c), ..._ == null ? void 0 : _.outputs },
      errors: { ...ma(x.errors, c), ..._ == null ? void 0 : _.errors },
      result: u ? a ? (_ == null ? void 0 : _.result) ?? null : null : x.result,
      ranges: { ...S, ...C },
      states: ma({ ...x.states, ..._ == null ? void 0 : _.states }, (N) => !f.has(N))
    };
  }), m = r.nodes.some((x) => x.type === "jinja"), h = [...e.warnings, ...(t == null ? void 0 : t.warnings) ?? []].filter(
    (x) => x.startsWith("Les templates") ? m : [...f].some((b) => x.endsWith(` ${b}`))
  );
  return { ...e, frames: p, warnings: [...new Set(h)] };
}
const Dc = "#3b82f6", xt = { left: 52, right: 14, top: 18, bottom: 24 }, Ip = [60, 120, 300, 600, 900, 1800, 3600, 7200, 10800, 14400, 21600, 43200, 86400, 172800], _h = (e) => e.toLocaleString("fr-FR", { maximumFractionDigits: 2 }), PS = (e, t) => om(t) ? rk(e, t) : t ? `${_h(e)} ${t}` : _h(e), ga = (e, t) => typeof e == "number" ? PS(e, t) : En(e);
function P6(e, t, r) {
  e === t && (e -= 1, t += 1), e >= 0 && e <= t - e && (e = 0);
  const i = (t - e) / r, s = 10 ** Math.floor(Math.log10(i)), a = s * ([1, 2, 2.5, 5, 10].find((f) => f * s >= i) ?? 10), c = Math.floor(e / a), u = Math.ceil(t / a);
  return Array.from({ length: u - c + 1 }, (f, p) => Number(((c + p) * a).toPrecision(12)));
}
function R6(e, t, r, i = 72) {
  const s = Ip.find((u) => u / (t - e) * r >= i) ?? Ip[Ip.length - 1], a = new Date(t * 1e3).getTimezoneOffset() * 60, c = [];
  for (let u = Math.ceil((e - a) / s) * s + a; u <= t; u += s) {
    const f = new Date(u * 1e3), p = f.getHours() === 0 && f.getMinutes() === 0;
    c.push({
      t: u,
      day: p,
      label: p ? f.toLocaleDateString("fr-FR", { day: "numeric", month: "short" }) : f.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
    });
  }
  return c;
}
function j6() {
  const e = w.useRef(null), [t, r] = w.useState(0);
  return w.useLayoutEffect(() => {
    const i = e.current, s = new ResizeObserver(() => r(i.clientWidth));
    return s.observe(i), r(i.clientWidth), () => s.disconnect();
  }, []), [e, t];
}
function I6({
  points: e,
  index: t,
  onSeek: r,
  unit: i,
  label: s,
  formatTime: a
}) {
  var F, B;
  const [c, u] = j6(), [f, p] = w.useState(null), m = u < 500 ? 140 : 190, h = Math.max(1, u - xt.left - xt.right), g = m - xt.top - xt.bottom, x = xt.top + g, b = ((F = e[0]) == null ? void 0 : F.t) ?? 0, _ = ((B = e[e.length - 1]) == null ? void 0 : B.t) ?? 1, S = (D) => xt.left + (D - b) / Math.max(1, _ - b) * h, C = e.filter((D) => D.value !== null && D.value !== void 0), N = e.some((D) => D.range || typeof D.value == "number") && C.every((D) => typeof D.value == "number"), E = e.map(
    (D) => D.range ?? (typeof D.value == "number" ? [D.value, D.value, D.value] : null)
  ), M = E.filter((D) => D !== null), A = N && M.length ? P6(Math.min(...M.map((D) => D[1])), Math.max(...M.map((D) => D[2])), m < 160 ? 3 : 5) : [], j = A[0] ?? 0, O = A[A.length - 1] ?? 1, L = (D) => x - (D - j) / (O - j || 1) * g;
  let V = "", q = "";
  if (N) {
    let D = [];
    const $ = () => {
      if (D.length) {
        const z = (T, R) => `${S(e[T].t).toFixed(1)},${L(E[T][R]).toFixed(1)}`;
        V += `M${D.map((T) => z(T, 0)).join("L")}`, q += `M${D.map((T) => z(T, 2)).join("L")}L${[...D].reverse().map((T) => z(T, 1)).join("L")}Z`;
      }
      D = [];
    };
    E.forEach((z, T) => z ? D.push(T) : $()), $();
  }
  const U = [];
  N || e.forEach((D, $) => {
    const z = U[U.length - 1];
    z && En(z.value) === En(D.value) ? z.to = $ : U.push({ from: $, to: $, value: D.value });
  });
  const ee = (D) => {
    const $ = D.currentTarget.getBoundingClientRect(), z = b + (D.clientX - $.left - xt.left) / h * (_ - b);
    let T = 0;
    return e.forEach((R, X) => {
      Math.abs(R.t - z) < Math.abs(e[T].t - z) && (T = X);
    }), T;
  }, K = (D) => {
    const $ = D.shiftKey ? 10 : 1, z = {
      ArrowLeft: t - $,
      ArrowRight: t + $,
      Home: 0,
      End: e.length - 1
    }[D.key];
    z !== void 0 && (D.preventDefault(), r(Math.max(0, Math.min(e.length - 1, z))));
  }, I = e[t], H = f === null ? null : e[f];
  return /* @__PURE__ */ y.jsxs("div", { ref: c, className: "relative w-full select-none", style: { height: m }, children: [
    u > 0 && e.length > 0 && /* @__PURE__ */ y.jsxs(
      "svg",
      {
        width: u,
        height: m,
        tabIndex: 0,
        role: "slider",
        "aria-label": `${s} : instant affiché`,
        "aria-valuemin": 0,
        "aria-valuemax": e.length - 1,
        "aria-valuenow": t,
        "aria-valuetext": I && `${a(I.t)} : ${ga(I.value, i)}`,
        className: "cursor-crosshair touch-none rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
        onKeyDown: K,
        onPointerDown: (D) => {
          D.currentTarget.focus(), D.currentTarget.setPointerCapture(D.pointerId), r(ee(D));
        },
        onPointerMove: (D) => {
          const $ = ee(D);
          p($), D.buttons === 1 && r($);
        },
        onPointerLeave: () => p(null),
        children: [
          i && /* @__PURE__ */ y.jsx("text", { x: xt.left - 8, y: 10, textAnchor: "end", className: "fill-muted-foreground text-[11px]", children: i }),
          A.map((D) => /* @__PURE__ */ y.jsxs("g", { children: [
            /* @__PURE__ */ y.jsx("line", { x1: xt.left, x2: u - xt.right, y1: L(D), y2: L(D), stroke: "hsl(var(--border))" }),
            /* @__PURE__ */ y.jsx("text", { x: xt.left - 8, y: L(D), dy: "0.32em", textAnchor: "end", className: "fill-muted-foreground text-[11px]", children: _h(D) })
          ] }, D)),
          R6(b, _, h).map((D) => /* @__PURE__ */ y.jsxs("g", { children: [
            /* @__PURE__ */ y.jsx("line", { x1: S(D.t), x2: S(D.t), y1: xt.top, y2: x, stroke: "hsl(var(--border))" }),
            /* @__PURE__ */ y.jsx(
              "text",
              {
                x: S(D.t),
                y: x + 16,
                textAnchor: "middle",
                className: D.day ? "fill-foreground text-[11px] font-semibold" : "fill-muted-foreground text-[11px]",
                children: D.label
              }
            )
          ] }, D.t)),
          /* @__PURE__ */ y.jsx("line", { x1: xt.left, x2: u - xt.right, y1: x, y2: x, stroke: "hsl(var(--muted-foreground) / 0.5)" }),
          N ? /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
            /* @__PURE__ */ y.jsx("path", { d: q, fill: Dc, opacity: 0.18 }),
            /* @__PURE__ */ y.jsx("path", { d: V, fill: "none", stroke: Dc, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" })
          ] }) : U.map((D, $) => {
            if (D.value === null || D.value === void 0) return null;
            const z = S(e[D.from].t), T = S(e[Math.min(D.to + 1, e.length - 1)].t), R = Math.max(1, T - z - 2), X = D.value === !1;
            return /* @__PURE__ */ y.jsxs("g", { children: [
              /* @__PURE__ */ y.jsx(
                "rect",
                {
                  x: z,
                  y: xt.top + g * 0.2,
                  width: R,
                  height: g * 0.6,
                  rx: Math.min(4, R / 2),
                  fill: X ? "hsl(var(--muted-foreground))" : Dc,
                  opacity: X ? 0.25 : D.value === !0 || $ % 2 === 0 ? 0.85 : 0.55
                }
              ),
              R > 48 && /* @__PURE__ */ y.jsx("text", { x: z + R / 2, y: xt.top + g / 2, dy: "0.32em", textAnchor: "middle", className: "fill-foreground text-[11px] font-medium", children: En(D.value).slice(0, Math.floor(R / 7)) })
            ] }, D.from);
          }),
          H && /* @__PURE__ */ y.jsx("line", { x1: S(H.t), x2: S(H.t), y1: xt.top, y2: x, stroke: "hsl(var(--muted-foreground))", strokeDasharray: "3 3" }),
          I && /* @__PURE__ */ y.jsxs("g", { children: [
            /* @__PURE__ */ y.jsx("line", { x1: S(I.t), x2: S(I.t), y1: xt.top - 4, y2: x, stroke: "hsl(var(--foreground))", strokeWidth: 1.5 }),
            /* @__PURE__ */ y.jsx("path", { d: `M${S(I.t) - 5},${xt.top - 10}h10l-5,7z`, fill: "hsl(var(--foreground))" })
          ] })
        ]
      }
    ),
    H && /* @__PURE__ */ y.jsxs(
      "div",
      {
        className: "pointer-events-none absolute top-1 whitespace-nowrap rounded-md border bg-popover px-2.5 py-1.5 text-xs shadow-lg",
        style: S(H.t) > u / 2 ? { right: u - S(H.t) + 10 } : { left: S(H.t) + 10 },
        children: [
          /* @__PURE__ */ y.jsx("div", { className: "text-muted-foreground", children: a(H.t) }),
          /* @__PURE__ */ y.jsxs("div", { className: "flex items-center gap-1.5 font-semibold", children: [
            /* @__PURE__ */ y.jsx("span", { className: "size-2 rounded-full", style: { background: Dc } }),
            ga(H.value, i)
          ] }),
          H.range && H.range[1] !== H.range[2] && /* @__PURE__ */ y.jsxs("div", { className: "text-muted-foreground", children: [
            "min ",
            ga(H.range[1], i),
            " · moy. ",
            ga(H.range[0], i),
            " · max ",
            ga(H.range[2], i)
          ] })
        ]
      }
    )
  ] });
}
const T6 = [
  { hours: 1, label: "1 h" },
  { hours: 6, label: "6 h" },
  { hours: 24, label: "24 h" },
  { hours: 72, label: "3 j" },
  { hours: 168, label: "7 j" }
], rs = () => Date.now() / 1e3;
function D6(e, t, r = 0) {
  const [i, s] = w.useState(null), [a, c] = w.useState(null), [u, f] = w.useState(0), [p, m] = w.useState(!1), [h, g] = w.useState(null), x = w.useRef(null);
  w.useEffect(() => {
    if (!i) return;
    let _ = !1;
    const S = setTimeout(async () => {
      const { id: C, platform: N, options: E, graph: M } = e(), A = M6(M), j = JSON.stringify([E, r]), O = x.current, L = O && O.query === i && O.options === j ? O : null, V = L ? N6(M, L.nodes, A) : null, q = (K) => {
        x.current = { query: i, options: j, nodes: A, data: K }, c(K), g(null);
      }, U = (K, I) => co({
        type: "hanode/history",
        flow: { id: C ?? null, platform: N, options: E, graph: M },
        ...I,
        ...i.at ? { at: i.at } : {},
        ...K ? { only: K } : {}
      }), ee = { start: i.end - i.hours * 3600, end: i.end };
      if (L && V && !V.length) {
        q(Nx(L.data, null, M)), m(!1);
        return;
      }
      m(!0);
      try {
        let K = null;
        if (L && V) {
          const I = await U(V, { start: L.data.start, end: L.data.end });
          K = Nx(L.data, I, M);
        }
        if (K ?? (K = await U(null, ee)), _) return;
        q(K);
      } catch (K) {
        _ || g(uo(K));
      }
      _ || m(!1);
    }, 200);
    return () => {
      _ = !0, clearTimeout(S);
    };
  }, [i, t]);
  const b = w.useMemo(() => {
    const _ = (a == null ? void 0 : a.frames) ?? [];
    let S = 0;
    return _.forEach((C, N) => {
      Math.abs(C.t - u) < Math.abs(_[S].t - u) && (S = N);
    }), S;
  }, [a, u]);
  return {
    active: i !== null,
    hours: (i == null ? void 0 : i.hours) ?? 24,
    data: a,
    index: b,
    frame: i ? (a == null ? void 0 : a.frames[b]) ?? null : null,
    cursor: u,
    loading: p,
    error: h,
    open() {
      const _ = rs();
      f(_), s({ hours: 24, end: _ });
    },
    close() {
      x.current = null, s(null), c(null), g(null);
    },
    setRange(_) {
      const S = rs(), C = Math.max(S - _ * 3600, u);
      f(C), s({ hours: _, end: S, at: C });
    },
    seek(_) {
      const S = a == null ? void 0 : a.frames[Math.max(0, Math.min(_, a.frames.length - 1))];
      S && f(S.t);
    },
    goTo(_) {
      if (!i) return;
      const S = Math.min(_, rs()), N = S >= i.end - i.hours * 3600 && S <= i.end ? i.end : Math.min(rs(), S + i.hours * 1800);
      f(S), s({ hours: i.hours, end: N, at: S });
    }
  };
}
const Ac = (e) => String(e).padStart(2, "0"), Px = (e) => {
  const t = new Date(e * 1e3);
  return `${t.getFullYear()}-${Ac(t.getMonth() + 1)}-${Ac(t.getDate())}T${Ac(t.getHours())}:${Ac(t.getMinutes())}`;
}, RS = (e) => new Date(e * 1e3).toLocaleString("fr-FR", {
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit"
});
function A6({
  timeline: e,
  series: t
}) {
  const { data: r, index: i, frame: s, cursor: a, hours: c } = e, u = Mn((b) => b.states), [f, p] = w.useState(null), m = ((r == null ? void 0 : r.frames) ?? []).map((b) => ({
    t: b.t,
    value: t.pick(b) ?? null,
    range: b.ranges[t.key]
  })), h = (s == null ? void 0 : s.t) ?? a, g = s ? t.pick(s) : void 0, x = t.unit || void 0;
  return /* @__PURE__ */ y.jsxs("section", { className: "flex shrink-0 flex-col gap-2 border-t bg-card px-3 py-2", "aria-label": "Historique", children: [
    /* @__PURE__ */ y.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ y.jsx("div", { className: "flex rounded-md border p-0.5", role: "group", "aria-label": "Période", children: T6.map((b) => /* @__PURE__ */ y.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": b.hours === c,
          onClick: () => e.setRange(b.hours),
          className: Fe("rounded-sm px-2 py-0.5 text-xs", b.hours === c ? "bg-accent font-medium" : "text-muted-foreground"),
          children: b.label
        },
        b.hours
      )) }),
      /* @__PURE__ */ y.jsx(He, { variant: "outline", size: "icon-sm", title: "Instant précédent", onClick: () => e.seek(i - 1), children: /* @__PURE__ */ y.jsx(JE, {}) }),
      /* @__PURE__ */ y.jsx(
        Tt,
        {
          type: "datetime-local",
          "aria-label": "Aller à la date et l'heure",
          className: "h-7 w-48 px-2 text-xs",
          value: f ?? Px(h),
          max: Px(rs()),
          onChange: (b) => {
            p(b.target.value);
            const _ = new Date(b.target.value).getTime() / 1e3;
            _ > rs() - 400 * 86400 && e.goTo(_);
          },
          onBlur: () => p(null)
        }
      ),
      /* @__PURE__ */ y.jsx(He, { variant: "outline", size: "icon-sm", title: "Instant suivant", onClick: () => e.seek(i + 1), children: /* @__PURE__ */ y.jsx(eM, {}) }),
      /* @__PURE__ */ y.jsxs("span", { className: "min-w-0 truncate text-xs", children: [
        /* @__PURE__ */ y.jsxs("span", { className: "text-muted-foreground", children: [
          t.label,
          " : "
        ] }),
        /* @__PURE__ */ y.jsx("span", { className: "font-mono font-semibold", children: s ? typeof g == "number" ? PS(g, x) : En(g) : "…" })
      ] }),
      e.loading && /* @__PURE__ */ y.jsx("span", { className: "text-xs text-muted-foreground", children: "Calcul…" }),
      !!(r != null && r.warnings.length) && /* @__PURE__ */ y.jsx(xs, { label: r.warnings.map((b) => /* @__PURE__ */ y.jsx("div", { children: b }, b)), children: /* @__PURE__ */ y.jsx("span", { className: "text-amber-500", "aria-label": r.warnings.join(". "), children: /* @__PURE__ */ y.jsx(E1, { className: "size-4" }) }) }),
      /* @__PURE__ */ y.jsxs(He, { size: "sm", className: "ml-auto h-7", onClick: e.close, children: [
        /* @__PURE__ */ y.jsx(NM, {}),
        " Retour au direct"
      ] })
    ] }),
    e.error ? /* @__PURE__ */ y.jsx("p", { className: "text-xs text-destructive", children: e.error }) : /* @__PURE__ */ y.jsx(I6, { points: m, index: i, onSeek: e.seek, unit: x, label: t.label, formatTime: RS }),
    s && Object.keys(s.states).length > 0 && /* @__PURE__ */ y.jsx("div", { className: "flex max-h-14 flex-wrap gap-1 overflow-y-auto", children: Object.entries(s.states).map(([b, _]) => {
      var S;
      return /* @__PURE__ */ y.jsxs("span", { title: b, className: "rounded-sm border px-1.5 py-0.5 text-xs", children: [
        /* @__PURE__ */ y.jsxs("span", { className: "text-muted-foreground", children: [
          ((S = u[b]) == null ? void 0 : S.attributes.friendly_name) ?? b,
          " "
        ] }),
        /* @__PURE__ */ y.jsx("span", { className: "font-mono font-medium", children: Ya(_.state, _.unit ?? void 0) })
      ] }, b);
    }) })
  ] });
}
const z6 = 5;
function O6(e) {
  const [t, r] = w.useState(null), i = w.useRef(!1), s = w.useRef();
  return w.useEffect(() => () => {
    var u;
    return (u = s.current) == null ? void 0 : u.call(s);
  }, []), { ghost: t, start: (u, f) => {
    var g;
    if (f.button !== 0) return;
    (g = s.current) == null || g.call(s), i.current = !1, f.pointerType === "mouse" && f.preventDefault();
    const p = (x) => {
      !i.current && Math.hypot(x.clientX - f.clientX, x.clientY - f.clientY) < z6 || (i.current = !0, r({ def: u, x: x.clientX, y: x.clientY }));
    }, m = () => {
      window.removeEventListener("pointermove", p), window.removeEventListener("pointerup", h), window.removeEventListener("pointercancel", m), r(null);
    }, h = (x) => {
      m(), i.current && e(u.type, x.clientX, x.clientY);
    };
    window.addEventListener("pointermove", p), window.addEventListener("pointerup", h), window.addEventListener("pointercancel", m), s.current = m;
  }, wasDragged: (u) => u > 0 && i.current };
}
const L6 = (e, t) => `${e.label} ${e.description} ${e.type}`.toLowerCase().includes(t.toLowerCase());
function $6({
  info: e,
  nodes: t,
  onAdd: r,
  onDrop: i,
  className: s
}) {
  const [a, c] = w.useState(""), u = O6(i);
  return /* @__PURE__ */ y.jsxs("aside", { className: Fe("flex w-52 shrink-0 flex-col border-r bg-background", s), children: [
    /* @__PURE__ */ y.jsxs("div", { className: "relative border-b p-2", children: [
      /* @__PURE__ */ y.jsx(Ph, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
      /* @__PURE__ */ y.jsx(Tt, { className: "h-8 pl-8 text-xs", placeholder: "Chercher un nœud…", value: a, onChange: (f) => c(f.target.value) })
    ] }),
    /* @__PURE__ */ y.jsx("div", { className: "flex-1 overflow-y-auto p-2", children: e.catalog.categories.map((f) => {
      const p = t.filter((m) => m.category === f.id && L6(m, a));
      return p.length ? /* @__PURE__ */ y.jsxs("div", { className: "mb-3", children: [
        /* @__PURE__ */ y.jsx("div", { className: "px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: f.label }),
        p.map((m) => /* @__PURE__ */ y.jsx(xs, { label: m.description, children: /* @__PURE__ */ y.jsxs(
          "button",
          {
            type: "button",
            onPointerDown: (h) => u.start(m, h),
            onClick: (h) => !u.wasDragged(h.detail) && r(m.type),
            className: "flex w-full cursor-grab touch-pan-y select-none items-center gap-2 rounded-md px-2 py-1 text-left text-[13px] hover:bg-accent",
            children: [
              /* @__PURE__ */ y.jsx(hu, { type: m.type, category: m.category }),
              /* @__PURE__ */ y.jsx("span", { className: "truncate", children: m.label })
            ]
          }
        ) }, m.type))
      ] }, f.id) : null;
    }) }),
    u.ghost && /* @__PURE__ */ y.jsxs(
      "div",
      {
        className: "pointer-events-none fixed z-50 flex items-center gap-2 rounded-md border bg-popover px-2 py-1.5 text-[13px] shadow-lg",
        style: { left: u.ghost.x + 8, top: u.ghost.y + 8 },
        children: [
          /* @__PURE__ */ y.jsx(hu, { type: u.ghost.def.type, category: u.ghost.def.category }),
          u.ghost.def.label
        ]
      }
    )
  ] });
}
function F6({
  open: e,
  onClose: t,
  info: r,
  nodes: i,
  onAdd: s
}) {
  return /* @__PURE__ */ y.jsx(Qu, { open: e, onOpenChange: (a) => !a && t(), title: "Ajouter un nœud", children: /* @__PURE__ */ y.jsxs(
    vS,
    {
      className: "-mx-2 rounded-md border",
      filter: (a, c, u) => `${a} ${u == null ? void 0 : u.join(" ")}`.toLowerCase().includes(c.toLowerCase()) ? 1 : 0,
      children: [
        /* @__PURE__ */ y.jsx(xS, { autoFocus: !0, placeholder: "Addition, intégrale, comparer…" }),
        /* @__PURE__ */ y.jsxs(wS, { className: "max-h-[50vh]", children: [
          /* @__PURE__ */ y.jsx(bS, { children: "Aucun nœud" }),
          r.catalog.categories.map((a) => {
            const c = i.filter((u) => u.category === a.id);
            return c.length ? /* @__PURE__ */ y.jsx(o6, { heading: a.label, children: c.map((u) => /* @__PURE__ */ y.jsxs(
              kh,
              {
                value: u.type,
                keywords: [u.label, u.description, a.label],
                onSelect: () => s(u.type),
                children: [
                  /* @__PURE__ */ y.jsx(hu, { type: u.type, category: u.category }),
                  /* @__PURE__ */ y.jsx("span", { className: "shrink-0", children: u.label }),
                  /* @__PURE__ */ y.jsx("span", { className: "truncate text-xs text-muted-foreground", children: u.description })
                ]
              },
              u.type
            )) }, a.id) : null;
          })
        ] })
      ]
    }
  ) });
}
function H6(e) {
  const [t, r, i] = Gh(e), { deleteElements: s } = wo(), [a, c] = w.useState(!1), u = w.useRef();
  w.useEffect(() => () => clearTimeout(u.current), []);
  const f = () => {
    clearTimeout(u.current), c(!0);
  }, p = () => {
    u.current = setTimeout(() => c(!1), 400);
  };
  return /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
    /* @__PURE__ */ y.jsx("g", { onMouseEnter: f, onMouseLeave: p, children: /* @__PURE__ */ y.jsx(
      Ua,
      {
        id: e.id,
        path: t,
        interactionWidth: 24,
        style: { ...e.style, ...(a || e.selected) && { strokeWidth: 3.5 } }
      }
    ) }),
    (a || e.selected) && /* @__PURE__ */ y.jsx(FI, { children: /* @__PURE__ */ y.jsx(
      "button",
      {
        type: "button",
        title: "Supprimer le fil",
        "aria-label": "Supprimer le fil",
        className: "nodrag nopan pointer-events-auto absolute flex size-6 items-center justify-center rounded-full border bg-card text-foreground shadow-md hover:border-destructive hover:bg-destructive hover:text-destructive-foreground",
        style: { transform: `translate(-50%, -50%) translate(${r}px, ${i}px)`, zIndex: 1001 },
        onMouseEnter: f,
        onMouseLeave: p,
        onClick: () => s({ edges: [{ id: e.id }] }),
        children: /* @__PURE__ */ y.jsx(Ar, { className: "size-3.5" })
      }
    ) })
  ] });
}
const V6 = 80, B6 = 24, W6 = 64;
function U6(e, t) {
  if (!e.length) return {};
  const r = new Map(e.map((m) => [m.id, m])), i = new Map(e.map((m) => [m.id, []])), s = new Map(e.map((m) => [m.id, []]));
  for (const m of t)
    !r.has(m.source) || !r.has(m.target) || (i.get(m.target).push(m), s.get(m.source).push(m));
  const a = /* @__PURE__ */ new Set(), c = [];
  for (const m of [...e].sort((h, g) => h.y - g.y || h.x - g.x)) {
    if (a.has(m.id)) continue;
    const h = [], g = [m.id];
    for (a.add(m.id); g.length; ) {
      const x = g.pop();
      h.push(r.get(x));
      for (const b of [...i.get(x).map((_) => _.source), ...s.get(x).map((_) => _.target)])
        a.has(b) || (a.add(b), g.push(b));
    }
    c.push(h);
  }
  c.sort((m, h) => +(m.length === 1) - +(h.length === 1));
  const u = Math.min(...e.map((m) => m.x));
  let f = Math.min(...e.map((m) => m.y));
  const p = {};
  for (const m of c) {
    const h = /* @__PURE__ */ new Map(), g = (N) => (h.has(N) || h.set(N, Math.max(0, ...i.get(N).map((E) => g(E.source) + 1))), h.get(N));
    m.forEach((N) => g(N.id));
    for (const N of [...m].sort((E, M) => h.get(M.id) - h.get(E.id))) {
      const E = s.get(N.id).map((M) => h.get(M.target));
      E.length && h.set(N.id, Math.min(...E) - 1);
    }
    const x = Array.from({ length: Math.max(...h.values()) + 1 }, () => []);
    m.forEach((N) => x[h.get(N.id)].push(N));
    const b = /* @__PURE__ */ new Map();
    for (let N = x.length - 1; N >= 0; N--) {
      const E = (M) => {
        const A = s.get(M.id).map((j) => b.get(j.target) * 1e4 + (r.get(j.target).ports[j.targetHandle] ?? 0));
        return A.length ? Math.min(...A) : 1e9 + M.y;
      };
      x[N].sort((M, A) => E(M) - E(A)), x[N].forEach((M, A) => b.set(M.id, A));
    }
    let _ = u, S = f;
    const C = {};
    for (const N of x) {
      let E = f;
      for (const M of N) {
        const A = i.get(M.id).map((O) => C[O.source] + (r.get(O.source).ports[O.sourceHandle] ?? 0) - (M.ports[O.targetHandle] ?? 0)), j = Math.max(E, A.length ? A.reduce((O, L) => O + L) / A.length : E);
        C[M.id] = j, p[M.id] = { x: Math.round(_), y: Math.round(j) }, E = j + M.height + B6, S = Math.max(S, j + M.height);
      }
      _ += Math.max(0, ...N.map((M) => M.width)) + V6;
    }
    f = S + W6;
  }
  return p;
}
const Rx = { width: 260, height: 140 };
function Y6({ id: e, data: t, selected: r }) {
  const { duplicate: i } = w.useContext(Wm), { updateNodeData: s, deleteElements: a } = wo();
  return /* @__PURE__ */ y.jsxs(
    "div",
    {
      className: Fe(
        "group flex h-full w-full flex-col rounded-lg border border-amber-500/50 bg-amber-500/10 text-foreground shadow-sm",
        r && "border-amber-500 ring-2 ring-amber-500/30"
      ),
      children: [
        /* @__PURE__ */ y.jsx(x3, { isVisible: r, minWidth: 160, minHeight: 80, color: "#f59e0b" }),
        /* @__PURE__ */ y.jsxs("div", { className: "flex h-7 shrink-0 items-center gap-1.5 pl-2 pr-1 text-[11px] font-medium text-muted-foreground", children: [
          /* @__PURE__ */ y.jsx(f1, { className: "size-3.5 text-amber-500" }),
          /* @__PURE__ */ y.jsx("span", { className: "flex-1", children: "Commentaire" }),
          /* @__PURE__ */ y.jsxs("span", { className: Fe("flex opacity-0 transition-opacity group-hover:opacity-100", r && "opacity-100"), children: [
            /* @__PURE__ */ y.jsx(He, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Dupliquer", onClick: () => i(e), children: /* @__PURE__ */ y.jsx(Nh, {}) }),
            /* @__PURE__ */ y.jsx(He, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Supprimer", onClick: () => a({ nodes: [{ id: e }] }), children: /* @__PURE__ */ y.jsx(Ar, {}) })
          ] })
        ] }),
        /* @__PURE__ */ y.jsx(
          "textarea",
          {
            "aria-label": "Texte du commentaire",
            className: "nodrag nowheel min-h-0 flex-1 resize-none bg-transparent px-2 pb-2 text-sm outline-none placeholder:text-muted-foreground",
            placeholder: "Écrire un commentaire…",
            value: t.config.text ?? "",
            onChange: (c) => s(e, { config: { ...t.config, text: c.target.value } })
          }
        )
      ]
    }
  );
}
const G6 = w.memo(Y6), X6 = ["W", "kW", "Wh", "kWh", "V", "A", "°C", "°F", "%", "lx", "ppm", "hPa", "m", "km", "km/h", "L", "m³", "€", "ms", "s", "min", "h", "d"];
function K6({
  open: e,
  onClose: t,
  flow: r,
  info: i,
  onChange: s
}) {
  const { platform: a, options: c } = r, u = (h) => s({ options: { ...c, ...h } }), f = i.device_classes[a], p = (h) => [{ value: "", label: "Aucune" }, ...h.map((g) => ({ value: g, label: g }))], m = a === "sensor" || a === "number";
  return /* @__PURE__ */ y.jsxs(
    Qu,
    {
      side: !0,
      open: e,
      onOpenChange: (h) => !h && t(),
      title: "Réglages de l'entité",
      description: `${si[a].label} · enregistrez pour appliquer.`,
      children: [
        /* @__PURE__ */ y.jsx(Ut, { label: "Nom", children: /* @__PURE__ */ y.jsx(Tt, { value: r.name, onChange: (h) => s({ name: h.target.value }) }) }),
        /* @__PURE__ */ y.jsx(Ut, { label: "Icône", help: "Nom Material Design, ex. mdi:flash", children: /* @__PURE__ */ y.jsx(Tt, { value: c.icon ?? "", placeholder: "mdi:…", onChange: (h) => u({ icon: h.target.value }) }) }),
        f && /* @__PURE__ */ y.jsx(Ut, { label: "Classe d'appareil", children: /* @__PURE__ */ y.jsx(us, { value: c.device_class ?? "", onChange: (h) => u({ device_class: h || null }), options: p(f) }) }),
        m && /* @__PURE__ */ y.jsxs(Ut, { label: "Unité", children: [
          /* @__PURE__ */ y.jsx(Tt, { list: "hanode-units", value: c.unit_of_measurement ?? "", onChange: (h) => u({ unit_of_measurement: h.target.value }) }),
          /* @__PURE__ */ y.jsx("datalist", { id: "hanode-units", children: X6.map((h) => /* @__PURE__ */ y.jsx("option", { value: h }, h)) })
        ] }),
        a === "sensor" && /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
          /* @__PURE__ */ y.jsx(Ut, { label: "Classe d'état", help: "« measurement » ou « total » activent les statistiques long terme.", children: /* @__PURE__ */ y.jsx(us, { value: c.state_class ?? "", onChange: (h) => u({ state_class: h || null }), options: p(i.state_classes) }) }),
          /* @__PURE__ */ y.jsx(Ut, { label: "Décimales affichées", children: /* @__PURE__ */ y.jsx(Sr, { value: c.precision, onChange: (h) => u({ precision: h === null ? null : Math.max(0, Math.min(10, Math.round(h))) }) }) })
        ] }),
        a === "number" && /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
          /* @__PURE__ */ y.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
            /* @__PURE__ */ y.jsx(Ut, { label: "Minimum", children: /* @__PURE__ */ y.jsx(Sr, { value: c.min, placeholder: "0", onChange: (h) => u({ min: h }) }) }),
            /* @__PURE__ */ y.jsx(Ut, { label: "Maximum", children: /* @__PURE__ */ y.jsx(Sr, { value: c.max, placeholder: "100", onChange: (h) => u({ max: h }) }) }),
            /* @__PURE__ */ y.jsx(Ut, { label: "Pas", children: /* @__PURE__ */ y.jsx(Sr, { value: c.step, placeholder: "1", onChange: (h) => u({ step: h }) }) })
          ] }),
          /* @__PURE__ */ y.jsx(Ut, { label: "Affichage", children: /* @__PURE__ */ y.jsx(
            us,
            {
              value: c.mode ?? "auto",
              onChange: (h) => u({ mode: h }),
              options: [
                { value: "auto", label: "Automatique" },
                { value: "box", label: "Champ de saisie" },
                { value: "slider", label: "Curseur" }
              ]
            }
          ) })
        ] }),
        a === "select" && /* @__PURE__ */ y.jsx(Ut, { label: "Options", help: "Une option par ligne.", children: /* @__PURE__ */ y.jsx(
          yS,
          {
            className: "min-h-32",
            value: (c.options ?? []).join(`
`),
            onChange: (h) => u({ options: h.target.value.split(`
`) })
          }
        ) }),
        a === "text" && /* @__PURE__ */ y.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
          /* @__PURE__ */ y.jsx(Ut, { label: "Longueur min.", children: /* @__PURE__ */ y.jsx(Sr, { value: c.min_length, placeholder: "0", onChange: (h) => u({ min_length: h }) }) }),
          /* @__PURE__ */ y.jsx(Ut, { label: "Longueur max.", children: /* @__PURE__ */ y.jsx(Sr, { value: c.max_length, placeholder: "255", onChange: (h) => u({ max_length: h }) }) })
        ] }),
        /* @__PURE__ */ y.jsx(Ut, { label: "Intervalle de recalcul (s)", help: "Pour les nœuds liés au temps (intégrale, fenêtre glissante…).", children: /* @__PURE__ */ y.jsx(Sr, { value: c.update_interval, placeholder: "10", onChange: (h) => u({ update_interval: h }) }) }),
        /* @__PURE__ */ y.jsx(He, { className: "mt-auto", onClick: t, children: "Fermer" })
      ]
    }
  );
}
const q6 = { hanode: E6, comment: G6 }, jS = (e, t = {}) => e === "comment" ? { type: "comment", width: t.width ?? Rx.width, height: t.height ?? Rx.height } : { type: "hanode" }, Q6 = { removable: H6 }, Tp = (e) => e.nodes.map((t) => ({
  id: t.id,
  ...jS(t.type, t.config),
  position: t.position,
  data: { type: t.type, config: t.config }
})), Z6 = (e, t) => ({
  nodes: e.map((r) => ({
    id: r.id,
    type: r.data.type,
    position: { x: Math.round(r.position.x), y: Math.round(r.position.y) },
    config: r.data.type === "comment" ? { ...r.data.config, width: Math.round(r.width), height: Math.round(r.height) } : r.data.config
  })),
  edges: t.map((r) => ({
    id: r.id,
    source: r.source,
    sourceHandle: r.sourceHandle,
    target: r.target,
    targetHandle: r.targetHandle
  }))
}), Um = (e) => JSON.stringify([e.name, e.options, e.graph]);
function J6(e) {
  const t = new Set(Object.values(e ?? {}).map((r) => r.unit));
  return t.size === 1 ? [...t][0] ?? void 0 : void 0;
}
let Dp = null;
function eL(e, t, r, i) {
  var a, c;
  const s = t.find((u) => u.id === r);
  return ((c = (a = e[(s == null ? void 0 : s.data.type) ?? ""]) == null ? void 0 : a.outputs.find((u) => u.id === i)) == null ? void 0 : c.type) ?? "any";
}
function tL(e) {
  var Eo, yi;
  const { info: t, flow: r, dirty: i, saving: s, onChange: a, onSave: c, narrow: u } = e, f = w.useMemo(() => Object.fromEntries(t.catalog.nodes.map((le) => [le.type, le])), [t]), p = w.useMemo(
    () => t.catalog.nodes.filter((le) => !le.platforms || le.platforms.includes(r.platform)),
    [t, r.platform]
  ), [m, h, g] = VI(Tp(r.graph)), [x, b, _] = BI(r.graph.edges), { screenToFlowPosition: S, getInternalNode: C, fitView: N } = wo(), E = w.useRef(null), [M, A] = w.useState(!1), [j, O] = w.useState(!1), [L, V] = w.useState(null), [q, U] = w.useState(null), [ee, K] = w.useState(null), I = w.useMemo(() => Z6(m, x), [m, x]), H = JSON.stringify(I);
  w.useEffect(() => {
    H !== JSON.stringify(r.graph) && a({ ...r, graph: I });
  }, [H]);
  const F = w.useRef(r);
  F.current = { ...r, graph: I };
  const B = w.useCallback(async () => {
    const { id: le, platform: ve, options: be, graph: Ne } = F.current;
    try {
      U(await co({ type: "hanode/preview", flow: { id: le ?? null, platform: ve, options: be, graph: Ne } })), K(null);
    } catch (ze) {
      U(null), K(uo(ze));
    }
  }, []), D = JSON.stringify([
    I.nodes.filter((le) => le.type !== "comment").map((le) => [le.id, le.type, le.config]),
    I.edges,
    r.options,
    e.sharedVersion
  ]);
  w.useEffect(() => {
    const le = setTimeout(B, 200);
    return () => clearTimeout(le);
  }, [D]), w.useEffect(() => {
    const le = setInterval(() => document.visibilityState === "visible" && B(), 2e3);
    return () => clearInterval(le);
  }, []);
  const $ = D6(() => F.current, D, e.sharedVersion), z = $.frame, T = w.useMemo(
    () => $.active ? z && { ...z, action_error: null } : q,
    [$.active, z, q]
  ), R = m.find((le) => le.selected && le.data.type !== "output"), X = (Eo = f[(R == null ? void 0 : R.data.type) ?? ""]) == null ? void 0 : Eo.outputs.find((le) => le.kind === "value"), te = R && X ? {
    label: `${f[R.data.type].label} (${X.label.toLowerCase()})`,
    key: `${R.id}.${X.id}`,
    // Seule la lecture d'une entité a une unité connue.
    unit: R.data.type === "entity" ? ((yi = z == null ? void 0 : z.states[R.data.config.entity_id]) == null ? void 0 : yi.unit) ?? void 0 : void 0,
    pick: (le) => {
      var ve;
      return (ve = le.outputs[R.id]) == null ? void 0 : ve[X.id];
    }
  } : {
    label: "Résultat",
    key: "result",
    // À défaut d'unité réglée, celle commune à toutes les entrées.
    unit: r.options.unit_of_measurement || J6(z == null ? void 0 : z.states),
    pick: (le) => {
      var ve;
      return (ve = le.result) == null ? void 0 : ve.value;
    }
  }, J = w.useRef({ past: [], future: [], current: H }), [, G] = w.useState(0);
  w.useEffect(() => {
    const le = setTimeout(() => {
      const ve = J.current;
      ve.current !== H && (ve.past = [...ve.past.slice(-99), ve.current], ve.future = [], ve.current = H, G((be) => be + 1));
    }, 350);
    return () => clearTimeout(le);
  }, [H]);
  const ie = w.useCallback((le) => {
    const ve = J.current, Ne = (le === "undo" ? ve.past : ve.future).pop();
    if (Ne === void 0) return;
    (le === "undo" ? ve.future : ve.past).push(ve.current), ve.current = Ne;
    const ze = JSON.parse(Ne);
    h(Tp(ze)), b(ze.edges), G(($e) => $e + 1);
  }, []), Q = () => {
    const le = E.current.getBoundingClientRect();
    return S({ x: le.x + le.width / 2, y: le.y + le.height / 2 });
  }, re = (le, ve, be) => {
    var Yn, Ot, vn, Mo;
    const Ne = f[le];
    if (le === "output" && m.some((mt) => mt.data.type === "output")) return;
    const ze = ve ?? Q(), $e = ve ? 0 : m.length % 6 * 24, Pt = {
      id: Mr(),
      ...jS(le),
      position: { x: ze.x - (ve ? 0 : 128) + $e, y: ze.y - (ve ? 20 : 80) + $e },
      data: { type: le, config: MS(Ne) },
      selected: !0
    };
    if (h((mt) => [...mt.map((No) => ({ ...No, selected: !1 })), Pt]), !be) return;
    const gn = m.find((mt) => mt.id === be.node), yn = be.handle === "exec" || ((Ot = (Yn = f[(gn == null ? void 0 : gn.data.type) ?? ""]) == null ? void 0 : Yn.outputs.find((mt) => mt.id === be.handle)) == null ? void 0 : Ot.kind) === "exec", Rn = be.side === "source" ? ((vn = Ne.inputs.find((mt) => mt.kind === "exec" === yn)) == null ? void 0 : vn.id) ?? (!yn && Ne.variadic ? "in0" : void 0) : (Mo = Ne.outputs.find((mt) => mt.kind === "exec" === yn)) == null ? void 0 : Mo.id;
    Rn && pe(
      be.side === "source" ? { source: be.node, sourceHandle: be.handle, target: Pt.id, targetHandle: Rn } : { source: Pt.id, sourceHandle: Rn, target: be.node, targetHandle: be.handle },
      yn
    );
  }, ae = (le, ve) => {
    var be, Ne, ze;
    return ((ze = (Ne = f[((be = m.find(($e) => $e.id === le)) == null ? void 0 : be.data.type) ?? ""]) == null ? void 0 : Ne.outputs.find(($e) => $e.id === ve)) == null ? void 0 : ze.kind) === "exec";
  }, pe = (le, ve = ae(le.source, le.sourceHandle)) => b(
    (be) => s2(
      { ...le, id: Mr() },
      // Une entrée de valeur n'accepte qu'un lien : le nouveau remplace l'ancien.
      ve ? be : be.filter((Ne) => !(Ne.target === le.target && Ne.targetHandle === le.targetHandle))
    )
  ), ge = (le) => {
    var Rn, Yn;
    const { source: ve, target: be, sourceHandle: Ne, targetHandle: ze } = le;
    if (!ve || !be || !Ne || !ze || ve === be) return !1;
    const $e = f[((Rn = m.find((Ot) => Ot.id === be)) == null ? void 0 : Rn.data.type) ?? ""], Pt = ((Yn = $e == null ? void 0 : $e.inputs.find((Ot) => Ot.id === ze)) == null ? void 0 : Yn.kind) === "exec";
    if (!!ae(ve, Ne) !== Pt) return !1;
    const gn = [be], yn = /* @__PURE__ */ new Set();
    for (; gn.length; ) {
      const Ot = gn.pop();
      if (Ot === ve) return !1;
      yn.has(Ot) || (yn.add(Ot), x.filter((vn) => vn.source === Ot).forEach((vn) => gn.push(vn.target)));
    }
    return !0;
  }, ce = w.useRef(null), he = (le, ve) => {
    ce.current && (ce.current.done = !0), b((be) => be.filter((Ne) => Ne.id !== le.id)), pe(ve);
  }, xe = (le, ve) => {
    ce.current && !ce.current.done && b((be) => be.filter((Ne) => Ne.id !== ve.id)), ce.current = null;
  }, De = (le, ve) => {
    if (ce.current || ve.isValid || ve.toNode || !ve.fromNode || !ve.fromHandle) return;
    const be = "changedTouches" in le ? le.changedTouches[0] : le;
    V({
      position: S({ x: be.clientX, y: be.clientY }),
      from: { node: ve.fromNode.id, handle: ve.fromHandle.id, side: ve.fromHandle.type }
    });
  }, je = (le) => {
    const ve = I.nodes.filter((Ne) => le.includes(Ne.id) && Ne.type !== "output"), be = new Set(ve.map((Ne) => Ne.id));
    return structuredClone({ nodes: ve, edges: I.edges.filter((Ne) => be.has(Ne.source) && be.has(Ne.target)) });
  }, Qe = (le) => {
    const ve = le.nodes.filter((ze) => p.some(($e) => $e.type === ze.type)), be = new Map(ve.map((ze) => [ze.id, Mr()])), Ne = ve.map((ze) => ({
      ...structuredClone(ze),
      id: be.get(ze.id),
      position: { x: ze.position.x + 32, y: ze.position.y + 32 }
    }));
    h((ze) => [
      ...ze.map(($e) => ({ ...$e, selected: !1 })),
      ...Tp({ nodes: Ne }).map(($e) => ({ ...$e, selected: !0 }))
    ]), b((ze) => [
      ...ze,
      ...le.edges.filter(($e) => be.has($e.source) && be.has($e.target)).map(($e) => ({ ...$e, id: Mr(), source: be.get($e.source), target: be.get($e.target) }))
    ]);
  }, _t = () => {
    const le = m.filter((be) => be.data.type !== "comment").map((be) => {
      const Ne = C(be.id), ze = Ne == null ? void 0 : Ne.internals.handleBounds, $e = [...(ze == null ? void 0 : ze.source) ?? [], ...(ze == null ? void 0 : ze.target) ?? []];
      return {
        id: be.id,
        ...be.position,
        width: (Ne == null ? void 0 : Ne.measured.width) ?? 256,
        height: (Ne == null ? void 0 : Ne.measured.height) ?? 150,
        ports: Object.fromEntries($e.map((Pt) => [Pt.id, Pt.y]))
      };
    }), ve = U6(le, I.edges);
    h((be) => be.map((Ne) => ({ ...Ne, position: ve[Ne.id] ?? Ne.position }))), setTimeout(() => N({ maxZoom: 1, padding: 0.2, duration: 300 }), 50);
  }, at = () => m.filter((le) => le.selected).map((le) => le.id), lt = w.useRef(() => {
  });
  lt.current = (le) => {
    const ve = le.ctrlKey || le.metaKey, be = le.key.toLowerCase();
    if (ve && be === "s") {
      le.preventDefault(), i && c();
      return;
    }
    const Ne = le.target;
    if (!Ne.closest("input, textarea, select, [role=dialog], [role=menu], [role=listbox]")) {
      if (ve && be === "z") ie(le.shiftKey ? "redo" : "undo");
      else if (ve && be === "y") ie("redo");
      else if (ve && be === "c") Dp = je(at());
      else if (ve && be === "v" && Dp) Qe(Dp);
      else if (ve && be === "d") Qe(je(at()));
      else if (le.key === "Tab" && Ne === document.body) V({});
      else return;
      le.preventDefault();
    }
  }, w.useEffect(() => {
    const le = (ve) => lt.current(ve);
    return window.addEventListener("keydown", le), () => window.removeEventListener("keydown", le);
  }, []);
  const Dt = (le, ve, be) => {
    var ze;
    if (!((ze = E.current) != null && ze.contains(document.elementFromPoint(ve, be)))) return;
    const Ne = S({ x: ve, y: be });
    re(le, { x: Ne.x - 128, y: Ne.y - 20 });
  }, en = w.useCallback((le) => Qe(je([le])), [H]), tn = r.platform === "sensor" || r.platform === "number" ? r.options.unit_of_measurement : null, At = w.useMemo(
    () => ({ defs: f, preview: T, duplicate: en, unit: tn, shared: e.shared, setShared: e.onShared }),
    [f, T, en, tn, e.shared]
  ), Yt = w.useMemo(
    () => x.map((le) => {
      const ve = eL(f, m, le.source, le.sourceHandle);
      return { ...le, type: "removable", animated: ve === "exec", style: { stroke: tk[ve] } };
    }),
    [x, f, m.map((le) => le.id).join()]
  ), Vt = Mn((le) => {
    var ve;
    return !!((ve = le.themes) != null && ve.darkMode);
  }), zt = Mn((le) => r.entity_id ? le.states[r.entity_id] : void 0), $r = si[r.platform].icon, mn = w.useRef(null), [nn, dr] = w.useState(null), Co = ee ?? (q == null ? void 0 : q.action_error);
  return /* @__PURE__ */ y.jsx(Wm.Provider, { value: At, children: /* @__PURE__ */ y.jsxs(_S.Provider, { value: $.active ? (z == null ? void 0 : z.states) ?? {} : null, children: [
    /* @__PURE__ */ y.jsxs("div", { className: "flex h-full min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ y.jsxs("header", { className: "flex h-14 shrink-0 items-center gap-2 border-b px-2 sm:px-3", children: [
        u && /* @__PURE__ */ y.jsx(He, { variant: "ghost", size: "icon", onClick: e.onMenu, title: "Menu Home Assistant", children: /* @__PURE__ */ y.jsx(Lw, {}) }),
        /* @__PURE__ */ y.jsx(He, { variant: "ghost", size: "icon", onClick: e.onToggleList, title: "Liste des entités", children: /* @__PURE__ */ y.jsx(kM, {}) }),
        /* @__PURE__ */ y.jsx($r, { className: "hidden size-4 shrink-0 text-muted-foreground sm:block" }),
        /* @__PURE__ */ y.jsx(
          Tt,
          {
            className: "h-8 w-32 min-w-0 shrink border-transparent px-2 text-base font-semibold shadow-none hover:border-input sm:w-64",
            value: r.name,
            onChange: (le) => a({ ...r, name: le.target.value })
          }
        ),
        /* @__PURE__ */ y.jsx("div", { className: "hidden min-w-0 items-center gap-2 lg:flex", children: r.entity_id ? /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
          /* @__PURE__ */ y.jsx(bh, { className: "truncate font-mono", children: r.entity_id }),
          /* @__PURE__ */ y.jsx("span", { className: "truncate text-sm text-muted-foreground", children: zt ? Ya(zt.state, zt.attributes.unit_of_measurement) : "désactivée" })
        ] }) : /* @__PURE__ */ y.jsx(bh, { children: "brouillon" }) }),
        /* @__PURE__ */ y.jsxs("div", { className: "ml-auto flex items-center gap-1", children: [
          /* @__PURE__ */ y.jsx(xs, { label: "Annuler (Ctrl+Z)", children: /* @__PURE__ */ y.jsx(He, { variant: "ghost", size: "icon", className: "hidden sm:inline-flex", disabled: !J.current.past.length, onClick: () => ie("undo"), children: /* @__PURE__ */ y.jsx(QM, {}) }) }),
          /* @__PURE__ */ y.jsx(xs, { label: "Rétablir (Ctrl+Y)", children: /* @__PURE__ */ y.jsx(He, { variant: "ghost", size: "icon", className: "hidden sm:inline-flex", disabled: !J.current.future.length, onClick: () => ie("redo"), children: /* @__PURE__ */ y.jsx(PM, {}) }) }),
          /* @__PURE__ */ y.jsxs(He, { variant: "outline", size: "sm", onClick: () => A(!0), children: [
            /* @__PURE__ */ y.jsx(DM, {}),
            /* @__PURE__ */ y.jsx("span", { className: "hidden md:inline", children: "Réglages" })
          ] }),
          /* @__PURE__ */ y.jsxs(i6, { children: [
            /* @__PURE__ */ y.jsx(s6, { asChild: !0, children: /* @__PURE__ */ y.jsx(He, { variant: "ghost", size: "icon", children: /* @__PURE__ */ y.jsx(lM, {}) }) }),
            /* @__PURE__ */ y.jsxs(a6, { children: [
              /* @__PURE__ */ y.jsxs(ha, { onSelect: e.onDuplicate, children: [
                /* @__PURE__ */ y.jsx(Nh, {}),
                " Dupliquer l'entité"
              ] }),
              /* @__PURE__ */ y.jsxs(ha, { onSelect: () => vT(r.name, { name: r.name, platform: r.platform, options: r.options, graph: I }), children: [
                /* @__PURE__ */ y.jsx(aM, {}),
                " Exporter en JSON"
              ] }),
              /* @__PURE__ */ y.jsxs(ha, { onSelect: () => {
                var le;
                return (le = mn.current) == null ? void 0 : le.click();
              }, children: [
                /* @__PURE__ */ y.jsx(ZM, {}),
                " Importer un JSON"
              ] }),
              /* @__PURE__ */ y.jsxs(ha, { disabled: !r.id, onSelect: () => dr("reset"), children: [
                /* @__PURE__ */ y.jsx(jM, {}),
                " Vider la mémoire"
              ] }),
              /* @__PURE__ */ y.jsxs(ha, { className: "text-destructive", onSelect: () => dr("delete"), children: [
                /* @__PURE__ */ y.jsx(XM, {}),
                " Supprimer"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ y.jsxs(He, { size: "sm", disabled: !i || s, onClick: c, title: "Ctrl+S", children: [
            /* @__PURE__ */ y.jsx(IM, {}),
            /* @__PURE__ */ y.jsx("span", { className: "hidden sm:inline", children: s ? "Enregistrement…" : r.id ? "Enregistrer" : "Créer" })
          ] })
        ] }),
        /* @__PURE__ */ y.jsx(
          "input",
          {
            ref: mn,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            onChange: async (le) => {
              var be;
              const ve = (be = le.target.files) == null ? void 0 : be[0];
              le.target.value = "", ve && e.onImport(await ve.text());
            }
          }
        )
      ] }),
      /* @__PURE__ */ y.jsxs("div", { className: "flex min-h-0 flex-1", children: [
        /* @__PURE__ */ y.jsx($6, { info: t, nodes: p, onAdd: (le) => re(le), onDrop: Dt, className: Fe("hidden md:flex", j && "flex") }),
        /* @__PURE__ */ y.jsxs("div", { ref: E, className: "relative min-w-0 flex-1", children: [
          /* @__PURE__ */ y.jsxs(
            LI,
            {
              nodes: m,
              edges: Yt,
              nodeTypes: q6,
              onNodesChange: g,
              onEdgesChange: _,
              onConnect: (le) => pe(le),
              onConnectEnd: De,
              edgeTypes: Q6,
              onReconnect: he,
              reconnectRadius: 22,
              onReconnectStart: () => ce.current = { done: !1 },
              onReconnectEnd: xe,
              isValidConnection: ge,
              fitView: !0,
              fitViewOptions: { maxZoom: 1, padding: 0.2 },
              deleteKeyCode: ["Backspace", "Delete"],
              colorMode: Vt ? "dark" : "light",
              minZoom: 0.2,
              maxZoom: 1.75,
              children: [
                /* @__PURE__ */ y.jsx(XI, { variant: Nr.Dots, gap: 20, size: 1.5, color: "hsl(var(--dot))" }),
                /* @__PURE__ */ y.jsx(t3, { showInteractive: !1 }),
                !u && !$.active && /* @__PURE__ */ y.jsx(m3, { pannable: !0, zoomable: !0, nodeColor: (le) => {
                  var ve;
                  return rm[(ve = f[le.data.type]) == null ? void 0 : ve.category] ?? "#888";
                } })
              ]
            }
          ),
          /* @__PURE__ */ y.jsxs("div", { className: "absolute left-3 top-3 flex gap-2", children: [
            /* @__PURE__ */ y.jsxs(He, { variant: "outline", size: "sm", onClick: () => V({}), children: [
              /* @__PURE__ */ y.jsx(pi, {}),
              " Nœud"
            ] }),
            /* @__PURE__ */ y.jsx(He, { variant: "outline", size: "sm", className: "md:hidden", onClick: () => O((le) => !le), children: "Palette" }),
            /* @__PURE__ */ y.jsxs(
              He,
              {
                variant: $.active ? "default" : "outline",
                size: "sm",
                "aria-pressed": $.active,
                onClick: $.active ? $.close : $.open,
                children: [
                  /* @__PURE__ */ y.jsx(Jw, {}),
                  " ",
                  /* @__PURE__ */ y.jsx("span", { className: "hidden sm:inline", children: "Historique" })
                ]
              }
            ),
            /* @__PURE__ */ y.jsxs(He, { variant: "outline", size: "sm", title: "Ranger les nœuds automatiquement", onClick: _t, children: [
              /* @__PURE__ */ y.jsx(mM, {}),
              " ",
              /* @__PURE__ */ y.jsx("span", { className: "hidden sm:inline", children: "Ranger" })
            ] })
          ] }),
          $.active && /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
            /* @__PURE__ */ y.jsx("div", { className: "pointer-events-none absolute inset-0 border-2 border-amber-500" }),
            /* @__PURE__ */ y.jsxs("div", { className: "pointer-events-none absolute right-3 top-14 rounded-md sm:top-3 bg-amber-500 px-2 py-1 text-xs font-medium text-black", children: [
              "Passé · ",
              RS((z == null ? void 0 : z.t) ?? $.cursor)
            ] })
          ] }),
          Co && /* @__PURE__ */ y.jsx("div", { className: "absolute bottom-3 left-1/2 max-w-[80%] -translate-x-1/2 rounded-md border border-destructive bg-card px-3 py-2 text-xs text-destructive shadow-md", children: Co })
        ] })
      ] }),
      $.active && /* @__PURE__ */ y.jsx(A6, { timeline: $, series: te })
    ] }),
    /* @__PURE__ */ y.jsx(
      F6,
      {
        open: L !== null,
        onClose: () => V(null),
        info: t,
        nodes: p,
        onAdd: (le) => {
          re(le, L == null ? void 0 : L.position, L == null ? void 0 : L.from), V(null);
        }
      }
    ),
    /* @__PURE__ */ y.jsx(K6, { open: M, onClose: () => A(!1), flow: r, info: t, onChange: (le) => a({ ...r, graph: I, ...le }) }),
    /* @__PURE__ */ y.jsx(
      Qu,
      {
        open: nn !== null,
        onOpenChange: (le) => !le && dr(null),
        title: nn === "delete" ? `Supprimer « ${r.name} » ?` : "Vider la mémoire ?",
        description: nn === "delete" ? "L'entité et son graphe seront définitivement supprimés." : "Intégrales, compteurs et valeurs mémorisées repartiront de zéro.",
        children: /* @__PURE__ */ y.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ y.jsx(He, { variant: "outline", onClick: () => dr(null), children: "Annuler" }),
          /* @__PURE__ */ y.jsx(
            He,
            {
              variant: "destructive",
              onClick: () => {
                (nn === "delete" ? e.onDelete : e.onReset)(), dr(null);
              },
              children: nn === "delete" ? "Supprimer" : "Vider"
            }
          )
        ] })
      }
    )
  ] }) });
}
function nL(e) {
  return /* @__PURE__ */ y.jsx(T2, { children: /* @__PURE__ */ y.jsx(tL, { ...e }) });
}
const zc = (e, t, r, i) => ({ id: e, type: t, position: { x: r, y: i }, config: {} }), jx = (e, t, r, i) => ({
  id: Mr(),
  source: e,
  sourceHandle: t,
  target: r,
  targetHandle: i
});
function rL(e) {
  const t = zc("output", "output", 420, 80), r = (a, c) => {
    const u = zc(Mr(), a, 40, c), f = zc(Mr(), "call_service", 420, c);
    return { nodes: [u, f], edges: [jx(u.id, "exec", f.id, "exec")] };
  }, i = (...a) => ({
    nodes: a.flatMap((c) => c.nodes),
    edges: a.flatMap((c) => c.edges)
  }), s = { nodes: [t], edges: [] };
  switch (e) {
    case "button":
      return r("trigger_press", 80);
    case "switch":
      return i(s, r("trigger_on", 320), r("trigger_off", 720));
    case "number":
    case "select":
    case "text":
      return i(s, r("trigger_set", 320));
    default: {
      const a = zc(Mr(), "entity", 40, 80);
      return { nodes: [a, t], edges: [jx(a.id, "value", "output", "value")] };
    }
  }
}
const oL = (e) => ({ key: e.id, flow: e, saved: Um(e) }), Sh = (e) => e.saved !== Um(e.flow);
function iL({
  open: e,
  onClose: t,
  onCreate: r
}) {
  return /* @__PURE__ */ y.jsx(Qu, { open: e, onOpenChange: (i) => !i && t(), title: "Nouvelle entité", description: "Chaque entité possède son propre graphe.", children: /* @__PURE__ */ y.jsx(sL, { onCreate: r }) });
}
function sL({ onCreate: e }) {
  const [t, r] = w.useState(""), [i, s] = w.useState("sensor");
  return /* @__PURE__ */ y.jsxs(
    "form",
    {
      className: "flex flex-col gap-4",
      onSubmit: (a) => {
        a.preventDefault(), t.trim() && e(t.trim(), i);
      },
      children: [
        /* @__PURE__ */ y.jsx(Ut, { label: "Nom", children: /* @__PURE__ */ y.jsx(Tt, { autoFocus: !0, value: t, onChange: (a) => r(a.target.value), placeholder: "Puissance totale" }) }),
        /* @__PURE__ */ y.jsx("div", { className: "grid grid-cols-1 gap-2 sm:grid-cols-2", children: Object.keys(si).map((a) => {
          const { label: c, description: u, icon: f } = si[a];
          return /* @__PURE__ */ y.jsxs(
            "button",
            {
              type: "button",
              onClick: () => s(a),
              className: Fe(
                "flex items-start gap-3 rounded-lg border p-3 text-left transition-colors hover:bg-accent",
                i === a && "border-primary ring-1 ring-primary"
              ),
              children: [
                /* @__PURE__ */ y.jsx(f, { className: "mt-0.5 size-4 shrink-0" }),
                /* @__PURE__ */ y.jsxs("span", { className: "flex flex-col gap-0.5", children: [
                  /* @__PURE__ */ y.jsx("span", { className: "text-sm font-medium", children: c }),
                  /* @__PURE__ */ y.jsx("span", { className: "text-xs text-muted-foreground", children: u })
                ] })
              ]
            },
            a
          );
        }) }),
        /* @__PURE__ */ y.jsx(He, { type: "submit", disabled: !t.trim(), children: "Continuer" })
      ]
    }
  );
}
function aL({
  drafts: e,
  selected: t,
  onSelect: r,
  onCreate: i,
  className: s,
  narrow: a,
  onMenu: c
}) {
  const [u, f] = w.useState(""), p = Mn((h) => h.states), m = e.filter((h) => `${h.flow.name} ${h.flow.entity_id ?? ""}`.toLowerCase().includes(u.toLowerCase())).sort((h, g) => h.flow.name.localeCompare(g.flow.name));
  return /* @__PURE__ */ y.jsxs("nav", { className: Fe("flex w-64 shrink-0 flex-col border-r bg-card", s), children: [
    /* @__PURE__ */ y.jsxs("div", { className: "flex h-14 shrink-0 items-center gap-2 border-b px-3", children: [
      a && /* @__PURE__ */ y.jsx(He, { variant: "ghost", size: "icon", onClick: c, title: "Menu Home Assistant", children: /* @__PURE__ */ y.jsx(Lw, {}) }),
      /* @__PURE__ */ y.jsx(D1, { className: "size-5" }),
      /* @__PURE__ */ y.jsx("span", { className: "font-semibold", children: "HANode" }),
      /* @__PURE__ */ y.jsxs(He, { size: "sm", className: "ml-auto", onClick: i, children: [
        /* @__PURE__ */ y.jsx(pi, {}),
        " Entité"
      ] })
    ] }),
    /* @__PURE__ */ y.jsxs("div", { className: "relative p-2", children: [
      /* @__PURE__ */ y.jsx(Ph, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
      /* @__PURE__ */ y.jsx(Tt, { className: "h-8 pl-8 text-xs", placeholder: "Filtrer…", value: u, onChange: (h) => f(h.target.value) })
    ] }),
    /* @__PURE__ */ y.jsxs("div", { className: "flex-1 overflow-y-auto px-2 pb-2", children: [
      Object.keys(si).map((h) => {
        const g = m.filter((_) => _.flow.platform === h);
        if (!g.length) return null;
        const { label: x, icon: b } = si[h];
        return /* @__PURE__ */ y.jsxs("div", { className: "mb-3", children: [
          /* @__PURE__ */ y.jsx("div", { className: "px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: x }),
          g.map((_) => {
            const S = _.flow.entity_id ? p[_.flow.entity_id] : void 0;
            return /* @__PURE__ */ y.jsxs(
              "button",
              {
                type: "button",
                onClick: () => r(_.key),
                className: Fe(
                  "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-accent",
                  _.key === t && "bg-accent font-medium"
                ),
                children: [
                  /* @__PURE__ */ y.jsx(b, { className: "size-4 shrink-0 text-muted-foreground" }),
                  /* @__PURE__ */ y.jsx("span", { className: "min-w-0 flex-1 truncate", children: _.flow.name }),
                  _.flow.id ? Sh(_) ? /* @__PURE__ */ y.jsx("span", { className: "size-2 shrink-0 rounded-full bg-amber-500", title: "Modifications non enregistrées" }) : h !== "button" && /* @__PURE__ */ y.jsx("span", { className: "max-w-28 truncate text-xs text-muted-foreground", children: S ? Ya(S.state, S.attributes.unit_of_measurement) : "" }) : /* @__PURE__ */ y.jsx(bh, { children: "brouillon" })
                ]
              },
              _.key
            );
          })
        ] }, h);
      }),
      !e.length && /* @__PURE__ */ y.jsx("p", { className: "px-2 py-4 text-center text-xs text-muted-foreground", children: "Aucune entité pour l'instant." })
    ] })
  ] });
}
function lL({ narrow: e, onMenu: t }) {
  const [r, i] = w.useState(null), [s, a] = w.useState({}), [c, u] = w.useState(0), f = w.useRef({}), [p, m] = w.useState([]), [h, g] = w.useState(null), [x, b] = w.useState(!1), [_, S] = w.useState(!1), [C, N] = w.useState(!0), [E, M] = w.useState(null), [A, j] = w.useState(null), [O, L] = w.useState(0), V = w.useRef(), q = Mn((R) => {
    var X;
    return !!((X = R.themes) != null && X.darkMode);
  }), U = (R, X = !1) => {
    j({ text: R, error: X }), clearTimeout(V.current), V.current = setTimeout(() => j(null), X ? 7e3 : 3e3);
  };
  w.useEffect(() => {
    document.documentElement.classList.toggle("dark", q);
  }, [q]), w.useEffect(() => {
    (async () => {
      var R;
      try {
        const [X, te] = await Promise.all([
          co({ type: "hanode/info" }),
          co({ type: "hanode/flows/list" })
        ]);
        i(X), a(X.shared), m(te.map(oL)), g(((R = te[0]) == null ? void 0 : R.id) ?? null);
      } catch (X) {
        M(uo(X));
      }
    })();
  }, []);
  const ee = p.some(Sh);
  w.useEffect(() => {
    if (!ee) return;
    const R = (X) => X.preventDefault();
    return window.addEventListener("beforeunload", R), () => window.removeEventListener("beforeunload", R);
  }, [ee]);
  const K = (R, X, te) => {
    var G;
    a((ie) => ({ ...ie, [R]: { ...ie[R], [X]: te } }));
    const J = (G = f.current)[R] ?? (G[R] = { values: {} });
    J.values[X] = te, clearTimeout(J.timer), J.timer = setTimeout(async () => {
      const ie = J.values;
      J.values = {};
      try {
        await co({ type: "hanode/settings/save", group: R, values: ie }), u((Q) => Q + 1);
      } catch (Q) {
        U(uo(Q), !0);
      }
    }, 400);
  }, I = p.find((R) => R.key === h) ?? null, H = (R) => {
    const X = `draft-${Mr()}`;
    m((te) => [...te, { key: X, flow: R, saved: null }]), g(X), e && N(!1);
  }, F = (R, X) => {
    H({ name: R, platform: X, options: X === "select" ? { options: ["Option 1", "Option 2"] } : {}, graph: rL(X) }), b(!1);
  }, B = (R, X) => m((te) => te.map((J) => J.key === R ? { ...J, flow: X } : J)), D = async (R) => {
    S(!0);
    const { id: X, name: te, platform: J, options: G, graph: ie } = R.flow, Q = G.options ? { ...G, options: G.options.map((re) => re.trim()).filter(Boolean) } : G;
    try {
      const re = await co({
        type: "hanode/flows/save",
        flow: { id: X ?? null, name: te, platform: J, options: Q, graph: ie }
      });
      m(
        (ae) => ae.map((pe) => {
          if (pe.key !== R.key) return pe;
          const ge = { ...pe.flow, id: re.id, entity_id: re.entity_id, name: pe.flow.name.trim() };
          return { key: pe.key, flow: ge, saved: Um({ ...R.flow, name: R.flow.name.trim() }) };
        })
      ), U(X ? "Entité mise à jour" : `Entité créée : ${re.entity_id ?? re.name}`);
    } catch (re) {
      U(uo(re), !0);
    } finally {
      S(!1);
    }
  }, $ = async (R) => {
    var X;
    try {
      R.flow.id && await co({ type: "hanode/flows/delete", flow_id: R.flow.id });
      const te = p.filter((J) => J.key !== R.key);
      m(te), g(((X = te[0]) == null ? void 0 : X.key) ?? null), U("Entité supprimée");
    } catch (te) {
      U(uo(te), !0);
    }
  }, z = (R, X) => {
    var te, J;
    try {
      const G = JSON.parse(String(X));
      if (!Array.isArray((te = G == null ? void 0 : G.graph) == null ? void 0 : te.nodes) || !Array.isArray((J = G == null ? void 0 : G.graph) == null ? void 0 : J.edges)) throw new Error("graphe manquant");
      G.platform !== R.flow.platform ? H({
        name: G.name ?? "Import",
        platform: G.platform in si ? G.platform : "sensor",
        options: G.options ?? {},
        graph: G.graph
      }) : (B(R.key, { ...R.flow, options: G.options ?? {}, graph: G.graph }), L((ie) => ie + 1)), U("Graphe importé : vérifiez puis enregistrez");
    } catch (G) {
      U(`Fichier invalide : ${uo(G)}`, !0);
    }
  };
  if (E) return /* @__PURE__ */ y.jsxs("div", { className: "p-6 text-destructive", children: [
    "Impossible de charger HANode : ",
    E
  ] });
  if (!r) return /* @__PURE__ */ y.jsx("div", { className: "flex h-full items-center justify-center text-muted-foreground", children: "Chargement…" });
  const T = C || !I;
  return /* @__PURE__ */ y.jsxs(l6, { delayDuration: 400, children: [
    /* @__PURE__ */ y.jsxs("div", { className: "flex h-full", children: [
      T && /* @__PURE__ */ y.jsx(
        aL,
        {
          className: Fe(e && "w-full"),
          drafts: p,
          selected: h,
          narrow: e,
          onMenu: t,
          onSelect: (R) => {
            g(R), e && N(!1);
          },
          onCreate: () => b(!0)
        }
      ),
      e && T ? null : I ? /* @__PURE__ */ y.jsx(
        nL,
        {
          info: r,
          shared: s,
          sharedVersion: c,
          onShared: K,
          flow: I.flow,
          dirty: Sh(I),
          saving: _,
          narrow: e,
          onMenu: t,
          onToggleList: () => N((R) => !R),
          onChange: (R) => B(I.key, R),
          onSave: () => D(I),
          onDelete: () => $(I),
          onDuplicate: () => {
            const { name: R, platform: X, options: te, graph: J } = I.flow;
            H(structuredClone({ name: `${R} (copie)`, platform: X, options: te, graph: J }));
          },
          onImport: (R) => z(I, R),
          onReset: async () => {
            try {
              await co({ type: "hanode/flows/reset", flow_id: I.flow.id }), U("Mémoire vidée");
            } catch (R) {
              U(uo(R), !0);
            }
          }
        },
        `${I.key}-${O}`
      ) : /* @__PURE__ */ y.jsxs("main", { className: "flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center", children: [
        /* @__PURE__ */ y.jsx(D1, { className: "size-10 text-muted-foreground" }),
        /* @__PURE__ */ y.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ y.jsx("h1", { className: "text-lg font-semibold", children: "Créez votre première entité" }),
          /* @__PURE__ */ y.jsx("p", { className: "max-w-sm text-sm text-muted-foreground", children: "Reliez des entités à des calculs, de la logique ou des actions, et publiez le résultat dans Home Assistant." })
        ] }),
        /* @__PURE__ */ y.jsxs(He, { onClick: () => b(!0), children: [
          /* @__PURE__ */ y.jsx(pi, {}),
          " Nouvelle entité"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ y.jsx(iL, { open: x, onClose: () => b(!1), onCreate: F }),
    A && /* @__PURE__ */ y.jsx(
      "div",
      {
        role: "status",
        className: Fe(
          "fixed bottom-4 right-4 z-50 max-w-sm rounded-lg border bg-popover px-4 py-3 text-sm shadow-lg",
          A.error && "border-destructive text-destructive"
        ),
        children: A.text
      }
    )
  ] });
}
const cL = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}:root{--background: 0 0% 100%;--foreground: 240 10% 3.9%;--card: 0 0% 100%;--card-foreground: 240 10% 3.9%;--popover: 0 0% 100%;--popover-foreground: 240 10% 3.9%;--primary: 240 5.9% 10%;--primary-foreground: 0 0% 98%;--secondary: 240 4.8% 95.9%;--secondary-foreground: 240 5.9% 10%;--muted: 240 4.8% 95.9%;--muted-foreground: 240 3.8% 46.1%;--accent: 240 4.8% 95.9%;--accent-foreground: 240 5.9% 10%;--destructive: 0 72% 51%;--destructive-foreground: 0 0% 98%;--border: 240 5.9% 90%;--input: 240 5.9% 90%;--ring: 240 5% 64.9%;--canvas: 240 5% 97.5%;--dot: 240 5% 82%;color-scheme:light}.dark{--background: 240 10% 3.9%;--foreground: 0 0% 98%;--card: 240 8% 7.5%;--card-foreground: 0 0% 98%;--popover: 240 8% 7.5%;--popover-foreground: 0 0% 98%;--primary: 0 0% 98%;--primary-foreground: 240 5.9% 10%;--secondary: 240 3.7% 15.9%;--secondary-foreground: 0 0% 98%;--muted: 240 3.7% 15.9%;--muted-foreground: 240 5% 64.9%;--accent: 240 3.7% 15.9%;--accent-foreground: 0 0% 98%;--destructive: 0 70% 55%;--destructive-foreground: 0 0% 98%;--border: 240 3.7% 17%;--input: 240 3.7% 19%;--ring: 240 4.9% 50%;--canvas: 240 10% 3.9%;--dot: 240 4% 22%;color-scheme:dark}*{--tw-border-opacity: 1;border-color:hsl(var(--border) / var(--tw-border-opacity, 1))}html,body{margin:0;height:100%;overflow:hidden}body{--tw-bg-opacity: 1;background-color:hsl(var(--background) / var(--tw-bg-opacity, 1));--tw-text-opacity: 1;color:hsl(var(--foreground) / var(--tw-text-opacity, 1));-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:14px}hanode-panel{display:block;height:100vh;height:100dvh}input::-webkit-outer-spin-button,input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-thumb{background:hsl(var(--border));border-radius:8px;border:2px solid transparent;background-clip:content-box}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.pointer-events-auto{pointer-events:auto}.visible{visibility:visible}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{top:0;right:0;bottom:0;left:0}.inset-y-0{top:0;bottom:0}.bottom-3{bottom:12px}.bottom-4{bottom:16px}.left-1\\/2{left:50%}.left-3{left:12px}.left-4{left:16px}.right-0{right:0}.right-2{right:8px}.right-3{right:12px}.right-4{right:16px}.top-1{top:4px}.top-1\\/2{top:50%}.top-14{top:56px}.top-3{top:12px}.top-4{top:16px}.z-50{z-index:50}.-mx-2{margin-left:-8px;margin-right:-8px}.-mx-3{margin-left:-12px;margin-right:-12px}.mx-3{margin-left:12px;margin-right:12px}.mb-3{margin-bottom:12px}.ml-auto{margin-left:auto}.mr-auto{margin-right:auto}.mt-0\\.5{margin-top:2px}.mt-1{margin-top:4px}.mt-auto{margin-top:auto}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.size-1\\.5{width:6px;height:6px}.size-10{width:40px;height:40px}.size-2{width:8px;height:8px}.size-3\\.5{width:14px;height:14px}.size-4{width:16px;height:16px}.size-5{width:20px;height:20px}.size-6{width:24px;height:24px}.size-7{width:28px;height:28px}.size-9{width:36px;height:36px}.h-10{height:40px}.h-14{height:56px}.h-5{height:20px}.h-7{height:28px}.h-8{height:32px}.h-9{height:36px}.h-auto{height:auto}.h-full{height:100%}.max-h-14{max-height:56px}.max-h-72{max-height:288px}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[90vh\\]{max-height:90vh}.min-h-0{min-height:0px}.min-h-16{min-height:64px}.min-h-20{min-height:80px}.min-h-32{min-height:128px}.min-h-7{min-height:28px}.min-h-9{min-height:36px}.w-24{width:96px}.w-28{width:112px}.w-32{width:128px}.w-48{width:192px}.w-52{width:208px}.w-64{width:256px}.w-72{width:288px}.w-80{width:320px}.w-9{width:36px}.w-96{width:384px}.w-\\[calc\\(100\\%-32px\\)\\]{width:calc(100% - 32px)}.w-full{width:100%}.min-w-0{min-width:0px}.min-w-48{min-width:192px}.min-w-\\[var\\(--radix-select-trigger-width\\)\\]{min-width:var(--radix-select-trigger-width)}.max-w-20{max-width:80px}.max-w-24{max-width:96px}.max-w-28{max-width:112px}.max-w-40{max-width:160px}.max-w-64{max-width:256px}.max-w-\\[80\\%\\]{max-width:80%}.max-w-\\[calc\\(100vw-16px\\)\\]{max-width:calc(100vw - 16px)}.max-w-full{max-width:100%}.max-w-lg{max-width:512px}.max-w-md{max-width:448px}.max-w-sm{max-width:384px}.flex-1{flex:1 1 0%}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.transform{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.cursor-crosshair{cursor:crosshair}.cursor-grab{cursor:grab}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.touch-pan-y{--tw-pan-y: pan-y;touch-action:var(--tw-pan-x) var(--tw-pan-y) var(--tw-pinch-zoom)}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.resize-none{resize:none}.resize{resize:both}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.justify-start{justify-content:flex-start}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-0\\.5{gap:2px}.gap-1{gap:4px}.gap-1\\.5{gap:6px}.gap-2{gap:8px}.gap-3{gap:12px}.gap-4{gap:16px}.overflow-hidden{overflow:hidden}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:10px}.rounded-md{border-radius:8px}.rounded-sm{border-radius:6px}.rounded-t-lg{border-top-left-radius:10px;border-top-right-radius:10px}.border{border-width:1px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-r{border-right-width:1px}.border-t{border-top-width:1px}.border-amber-500{--tw-border-opacity: 1;border-color:rgb(245 158 11 / var(--tw-border-opacity, 1))}.border-amber-500\\/50{border-color:#f59e0b80}.border-destructive{--tw-border-opacity: 1;border-color:hsl(var(--destructive) / var(--tw-border-opacity, 1))}.border-input{--tw-border-opacity: 1;border-color:hsl(var(--input) / var(--tw-border-opacity, 1))}.border-primary{--tw-border-opacity: 1;border-color:hsl(var(--primary) / var(--tw-border-opacity, 1))}.border-ring{--tw-border-opacity: 1;border-color:hsl(var(--ring) / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.bg-accent{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-background{--tw-bg-opacity: 1;background-color:hsl(var(--background) / var(--tw-bg-opacity, 1))}.bg-black\\/60{background-color:#0009}.bg-card{--tw-bg-opacity: 1;background-color:hsl(var(--card) / var(--tw-bg-opacity, 1))}.bg-destructive{--tw-bg-opacity: 1;background-color:hsl(var(--destructive) / var(--tw-bg-opacity, 1))}.bg-muted{--tw-bg-opacity: 1;background-color:hsl(var(--muted) / var(--tw-bg-opacity, 1))}.bg-popover{--tw-bg-opacity: 1;background-color:hsl(var(--popover) / var(--tw-bg-opacity, 1))}.bg-primary{--tw-bg-opacity: 1;background-color:hsl(var(--primary) / var(--tw-bg-opacity, 1))}.bg-secondary{--tw-bg-opacity: 1;background-color:hsl(var(--secondary) / var(--tw-bg-opacity, 1))}.bg-secondary\\/50{background-color:hsl(var(--secondary) / .5)}.bg-transparent{background-color:transparent}.fill-foreground{fill:hsl(var(--foreground) / 1)}.fill-muted-foreground{fill:hsl(var(--muted-foreground) / 1)}.p-0\\.5{padding:2px}.p-1{padding:4px}.p-2{padding:8px}.p-3{padding:12px}.p-6{padding:24px}.px-1\\.5{padding-left:6px;padding-right:6px}.px-2{padding-left:8px;padding-right:8px}.px-2\\.5{padding-left:10px;padding-right:10px}.px-3{padding-left:12px;padding-right:12px}.px-4{padding-left:16px;padding-right:16px}.py-0\\.5{padding-top:2px;padding-bottom:2px}.py-1{padding-top:4px;padding-bottom:4px}.py-1\\.5{padding-top:6px;padding-bottom:6px}.py-2{padding-top:8px;padding-bottom:8px}.py-3{padding-top:12px;padding-bottom:12px}.py-4{padding-top:16px;padding-bottom:16px}.py-6{padding-top:24px;padding-bottom:24px}.pb-1{padding-bottom:4px}.pb-2{padding-bottom:8px}.pl-2{padding-left:8px}.pl-8{padding-left:32px}.pr-1{padding-right:4px}.pr-8{padding-right:32px}.pt-2{padding-top:8px}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.text-\\[11px\\]{font-size:11px}.text-\\[13px\\]{font-size:13px}.text-base{font-size:16px;line-height:24px}.text-lg{font-size:18px;line-height:28px}.text-sm{font-size:14px;line-height:20px}.text-xs{font-size:12px;line-height:16px}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.italic{font-style:italic}.leading-none{line-height:1}.tracking-wide{letter-spacing:.025em}.text-amber-500{--tw-text-opacity: 1;color:rgb(245 158 11 / var(--tw-text-opacity, 1))}.text-black{--tw-text-opacity: 1;color:rgb(0 0 0 / var(--tw-text-opacity, 1))}.text-card-foreground{--tw-text-opacity: 1;color:hsl(var(--card-foreground) / var(--tw-text-opacity, 1))}.text-destructive{--tw-text-opacity: 1;color:hsl(var(--destructive) / var(--tw-text-opacity, 1))}.text-destructive-foreground{--tw-text-opacity: 1;color:hsl(var(--destructive-foreground) / var(--tw-text-opacity, 1))}.text-foreground{--tw-text-opacity: 1;color:hsl(var(--foreground) / var(--tw-text-opacity, 1))}.text-muted-foreground{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.text-popover-foreground{--tw-text-opacity: 1;color:hsl(var(--popover-foreground) / var(--tw-text-opacity, 1))}.text-primary-foreground{--tw-text-opacity: 1;color:hsl(var(--primary-foreground) / var(--tw-text-opacity, 1))}.text-secondary-foreground{--tw-text-opacity: 1;color:hsl(var(--secondary-foreground) / var(--tw-text-opacity, 1))}.opacity-0{opacity:0}.opacity-100{opacity:1}.opacity-50{opacity:.5}.opacity-70{opacity:.7}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-none{--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-1{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-amber-500\\/30{--tw-ring-color: rgb(245 158 11 / .3)}.ring-primary{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--primary) / var(--tw-ring-opacity, 1))}.ring-ring\\/40{--tw-ring-color: hsl(var(--ring) / .4)}.blur{--tw-blur: blur(8px);filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-shadow{transition-property:box-shadow;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.react-flow{background:hsl(var(--canvas));--xy-edge-stroke-width: 2;--xy-selection-background-color: hsl(var(--ring) / .1)}.react-flow .react-flow__handle{width:11px;height:11px;min-width:0;min-height:0;border:2px solid hsl(var(--card))}.react-flow .react-flow__handle.exec{border-radius:2px;width:10px;height:10px}.react-flow .react-flow__handle:after{content:"";position:absolute;top:-7px;right:-7px;bottom:-7px;left:-7px}.react-flow__edge.selected .react-flow__edge-path{stroke-width:3.5}.react-flow__controls{overflow:hidden;border-radius:8px;border-width:1px;--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.react-flow__controls-button{background:hsl(var(--card));border-bottom-color:hsl(var(--border));color:hsl(var(--foreground));fill:currentColor}.react-flow__controls-button:hover{background:hsl(var(--accent))}.react-flow__minimap{overflow:hidden;border-radius:8px;border-width:1px;--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow);background:hsl(var(--card))}.react-flow__attribution{background:transparent}.react-flow__attribution a{color:hsl(var(--muted-foreground))}.placeholder\\:text-muted-foreground::-moz-placeholder{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.placeholder\\:text-muted-foreground::placeholder{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.hover\\:border-destructive:hover{--tw-border-opacity: 1;border-color:hsl(var(--destructive) / var(--tw-border-opacity, 1))}.hover\\:border-input:hover{--tw-border-opacity: 1;border-color:hsl(var(--input) / var(--tw-border-opacity, 1))}.hover\\:bg-accent:hover{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive:hover{--tw-bg-opacity: 1;background-color:hsl(var(--destructive) / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:text-accent-foreground:hover{--tw-text-opacity: 1;color:hsl(var(--accent-foreground) / var(--tw-text-opacity, 1))}.hover\\:text-destructive-foreground:hover{--tw-text-opacity: 1;color:hsl(var(--destructive-foreground) / var(--tw-text-opacity, 1))}.hover\\:opacity-100:hover{opacity:1}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--ring) / var(--tw-ring-opacity, 1))}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:opacity-50:disabled{opacity:.5}.group:hover .group-hover\\:opacity-100{opacity:1}.data-\\[disabled\\]\\:pointer-events-none[data-disabled]{pointer-events:none}.data-\\[state\\=checked\\]\\:translate-x-4[data-state=checked]{--tw-translate-x: 16px;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[highlighted\\]\\:bg-accent[data-highlighted],.data-\\[selected\\=true\\]\\:bg-accent[data-selected=true]{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.data-\\[state\\=checked\\]\\:bg-primary[data-state=checked]{--tw-bg-opacity: 1;background-color:hsl(var(--primary) / var(--tw-bg-opacity, 1))}.data-\\[state\\=unchecked\\]\\:bg-input[data-state=unchecked]{--tw-bg-opacity: 1;background-color:hsl(var(--input) / var(--tw-bg-opacity, 1))}.data-\\[disabled\\]\\:opacity-50[data-disabled]{opacity:.5}@media(min-width:640px){.sm\\:top-3{top:12px}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:inline-flex{display:inline-flex}.sm\\:w-64{width:256px}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:px-3{padding-left:12px;padding-right:12px}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}}@media(min-width:1024px){.lg\\:flex{display:flex}}.\\[\\&\\>span\\]\\:truncate>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:px-2 [cmdk-group-heading]{padding-left:8px;padding-right:8px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:py-1\\.5 [cmdk-group-heading]{padding-top:6px;padding-bottom:6px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:text-xs [cmdk-group-heading]{font-size:12px;line-height:16px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:font-medium [cmdk-group-heading]{font-weight:500}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:text-muted-foreground [cmdk-group-heading]{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.\\[\\&_svg\\]\\:size-4 svg{width:16px;height:16px}.\\[\\&_svg\\]\\:shrink-0 svg{flex-shrink:0}';
class uL extends HTMLElement {
  constructor() {
    super(...arguments);
    fc(this, "root", null);
    fc(this, "ready", !1);
    fc(this, "isNarrow", !1);
  }
  set hass(r) {
    gT(r), this.ready || (this.ready = !0, this.render());
  }
  set narrow(r) {
    r !== this.isNarrow && (this.isNarrow = r, this.render());
  }
  connectedCallback() {
    if (!document.getElementById("hanode-styles")) {
      const r = document.createElement("style");
      r.id = "hanode-styles", r.textContent = gE + cL, document.head.appendChild(r);
    }
    this.root ?? (this.root = bE.createRoot(this)), this.render();
  }
  disconnectedCallback() {
    setTimeout(() => {
      var r;
      this.isConnected || ((r = this.root) == null || r.unmount(), this.root = null);
    });
  }
  render() {
    !this.ready || !this.root || this.root.render(
      /* @__PURE__ */ y.jsx(
        lL,
        {
          narrow: this.isNarrow,
          onMenu: () => this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 }))
        }
      )
    );
  }
}
customElements.get("hanode-panel") || customElements.define("hanode-panel", uL);
