var TE = Object.defineProperty;
var vy = (e) => {
  throw TypeError(e);
};
var DE = (e, t, r) => t in e ? TE(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var yc = (e, t, r) => DE(e, typeof t != "symbol" ? t + "" : t, r), xy = (e, t, r) => t.has(e) || vy("Cannot " + r);
var Dt = (e, t, r) => (xy(e, t, "read from private field"), r ? r.call(e) : t.get(e)), wy = (e, t, r) => t.has(e) ? vy("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), Gf = (e, t, r, i) => (xy(e, t, "write to private field"), i ? i.call(e, r) : t.set(e, r), r);
function AE(e, t) {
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
function Ox(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Xf = { exports: {} }, pa = {}, qf = { exports: {} }, Le = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var by;
function zE() {
  if (by) return Le;
  by = 1;
  var e = Symbol.for("react.element"), t = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), a = Symbol.for("react.provider"), c = Symbol.for("react.context"), u = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), f = Symbol.for("react.memo"), h = Symbol.for("react.lazy"), m = Symbol.iterator;
  function y(T) {
    return T === null || typeof T != "object" ? null : (T = m && T[m] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var v = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, b = Object.assign, k = {};
  function S(T, A, ee) {
    this.props = T, this.context = A, this.refs = k, this.updater = ee || v;
  }
  S.prototype.isReactComponent = {}, S.prototype.setState = function(T, A) {
    if (typeof T != "object" && typeof T != "function" && T != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, T, A, "setState");
  }, S.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function C() {
  }
  C.prototype = S.prototype;
  function N(T, A, ee) {
    this.props = T, this.context = A, this.refs = k, this.updater = ee || v;
  }
  var E = N.prototype = new C();
  E.constructor = N, b(E, S.prototype), E.isPureReactComponent = !0;
  var M = Array.isArray, D = Object.prototype.hasOwnProperty, R = { current: null }, z = { key: !0, ref: !0, __self: !0, __source: !0 };
  function L(T, A, ee) {
    var ie, te = {}, J = null, le = null;
    if (A != null) for (ie in A.ref !== void 0 && (le = A.ref), A.key !== void 0 && (J = "" + A.key), A) D.call(A, ie) && !z.hasOwnProperty(ie) && (te[ie] = A[ie]);
    var q = arguments.length - 2;
    if (q === 1) te.children = ee;
    else if (1 < q) {
      for (var oe = Array(q), K = 0; K < q; K++) oe[K] = arguments[K + 2];
      te.children = oe;
    }
    if (T && T.defaultProps) for (ie in q = T.defaultProps, q) te[ie] === void 0 && (te[ie] = q[ie]);
    return { $$typeof: e, type: T, key: J, ref: le, props: te, _owner: R.current };
  }
  function H(T, A) {
    return { $$typeof: e, type: T.type, key: A, ref: T.ref, props: T.props, _owner: T._owner };
  }
  function X(T) {
    return typeof T == "object" && T !== null && T.$$typeof === e;
  }
  function U(T) {
    var A = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(ee) {
      return A[ee];
    });
  }
  var Q = /\/+/g;
  function Y(T, A) {
    return typeof T == "object" && T !== null && T.key != null ? U("" + T.key) : A.toString(36);
  }
  function I(T, A, ee, ie, te) {
    var J = typeof T;
    (J === "undefined" || J === "boolean") && (T = null);
    var le = !1;
    if (T === null) le = !0;
    else switch (J) {
      case "string":
      case "number":
        le = !0;
        break;
      case "object":
        switch (T.$$typeof) {
          case e:
          case t:
            le = !0;
        }
    }
    if (le) return le = T, te = te(le), T = ie === "" ? "." + Y(le, 0) : ie, M(te) ? (ee = "", T != null && (ee = T.replace(Q, "$&/") + "/"), I(te, A, ee, "", function(K) {
      return K;
    })) : te != null && (X(te) && (te = H(te, ee + (!te.key || le && le.key === te.key ? "" : ("" + te.key).replace(Q, "$&/") + "/") + T)), A.push(te)), 1;
    if (le = 0, ie = ie === "" ? "." : ie + ":", M(T)) for (var q = 0; q < T.length; q++) {
      J = T[q];
      var oe = ie + Y(J, q);
      le += I(J, A, ee, oe, te);
    }
    else if (oe = y(T), typeof oe == "function") for (T = oe.call(T), q = 0; !(J = T.next()).done; ) J = J.value, oe = ie + Y(J, q++), le += I(J, A, ee, oe, te);
    else if (J === "object") throw A = String(T), Error("Objects are not valid as a React child (found: " + (A === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : A) + "). If you meant to render a collection of children, use an array instead.");
    return le;
  }
  function W(T, A, ee) {
    if (T == null) return T;
    var ie = [], te = 0;
    return I(T, ie, "", "", function(J) {
      return A.call(ee, J, te++);
    }), ie;
  }
  function V(T) {
    if (T._status === -1) {
      var A = T._result;
      A = A(), A.then(function(ee) {
        (T._status === 0 || T._status === -1) && (T._status = 1, T._result = ee);
      }, function(ee) {
        (T._status === 0 || T._status === -1) && (T._status = 2, T._result = ee);
      }), T._status === -1 && (T._status = 0, T._result = A);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var F = { current: null }, j = { transition: null }, $ = { ReactCurrentDispatcher: F, ReactCurrentBatchConfig: j, ReactCurrentOwner: R };
  function O() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Le.Children = { map: W, forEach: function(T, A, ee) {
    W(T, function() {
      A.apply(this, arguments);
    }, ee);
  }, count: function(T) {
    var A = 0;
    return W(T, function() {
      A++;
    }), A;
  }, toArray: function(T) {
    return W(T, function(A) {
      return A;
    }) || [];
  }, only: function(T) {
    if (!X(T)) throw Error("React.Children.only expected to receive a single React element child.");
    return T;
  } }, Le.Component = S, Le.Fragment = r, Le.Profiler = s, Le.PureComponent = N, Le.StrictMode = i, Le.Suspense = p, Le.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = $, Le.act = O, Le.cloneElement = function(T, A, ee) {
    if (T == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + T + ".");
    var ie = b({}, T.props), te = T.key, J = T.ref, le = T._owner;
    if (A != null) {
      if (A.ref !== void 0 && (J = A.ref, le = R.current), A.key !== void 0 && (te = "" + A.key), T.type && T.type.defaultProps) var q = T.type.defaultProps;
      for (oe in A) D.call(A, oe) && !z.hasOwnProperty(oe) && (ie[oe] = A[oe] === void 0 && q !== void 0 ? q[oe] : A[oe]);
    }
    var oe = arguments.length - 2;
    if (oe === 1) ie.children = ee;
    else if (1 < oe) {
      q = Array(oe);
      for (var K = 0; K < oe; K++) q[K] = arguments[K + 2];
      ie.children = q;
    }
    return { $$typeof: e, type: T.type, key: te, ref: J, props: ie, _owner: le };
  }, Le.createContext = function(T) {
    return T = { $$typeof: c, _currentValue: T, _currentValue2: T, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, T.Provider = { $$typeof: a, _context: T }, T.Consumer = T;
  }, Le.createElement = L, Le.createFactory = function(T) {
    var A = L.bind(null, T);
    return A.type = T, A;
  }, Le.createRef = function() {
    return { current: null };
  }, Le.forwardRef = function(T) {
    return { $$typeof: u, render: T };
  }, Le.isValidElement = X, Le.lazy = function(T) {
    return { $$typeof: h, _payload: { _status: -1, _result: T }, _init: V };
  }, Le.memo = function(T, A) {
    return { $$typeof: f, type: T, compare: A === void 0 ? null : A };
  }, Le.startTransition = function(T) {
    var A = j.transition;
    j.transition = {};
    try {
      T();
    } finally {
      j.transition = A;
    }
  }, Le.unstable_act = O, Le.useCallback = function(T, A) {
    return F.current.useCallback(T, A);
  }, Le.useContext = function(T) {
    return F.current.useContext(T);
  }, Le.useDebugValue = function() {
  }, Le.useDeferredValue = function(T) {
    return F.current.useDeferredValue(T);
  }, Le.useEffect = function(T, A) {
    return F.current.useEffect(T, A);
  }, Le.useId = function() {
    return F.current.useId();
  }, Le.useImperativeHandle = function(T, A, ee) {
    return F.current.useImperativeHandle(T, A, ee);
  }, Le.useInsertionEffect = function(T, A) {
    return F.current.useInsertionEffect(T, A);
  }, Le.useLayoutEffect = function(T, A) {
    return F.current.useLayoutEffect(T, A);
  }, Le.useMemo = function(T, A) {
    return F.current.useMemo(T, A);
  }, Le.useReducer = function(T, A, ee) {
    return F.current.useReducer(T, A, ee);
  }, Le.useRef = function(T) {
    return F.current.useRef(T);
  }, Le.useState = function(T) {
    return F.current.useState(T);
  }, Le.useSyncExternalStore = function(T, A, ee) {
    return F.current.useSyncExternalStore(T, A, ee);
  }, Le.useTransition = function() {
    return F.current.useTransition();
  }, Le.version = "18.3.1", Le;
}
var ky;
function Va() {
  return ky || (ky = 1, qf.exports = zE()), qf.exports;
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
var _y;
function OE() {
  if (_y) return pa;
  _y = 1;
  var e = Va(), t = Symbol.for("react.element"), r = Symbol.for("react.fragment"), i = Object.prototype.hasOwnProperty, s = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, a = { key: !0, ref: !0, __self: !0, __source: !0 };
  function c(u, p, f) {
    var h, m = {}, y = null, v = null;
    f !== void 0 && (y = "" + f), p.key !== void 0 && (y = "" + p.key), p.ref !== void 0 && (v = p.ref);
    for (h in p) i.call(p, h) && !a.hasOwnProperty(h) && (m[h] = p[h]);
    if (u && u.defaultProps) for (h in p = u.defaultProps, p) m[h] === void 0 && (m[h] = p[h]);
    return { $$typeof: t, type: u, key: y, ref: v, props: m, _owner: s.current };
  }
  return pa.Fragment = r, pa.jsx = c, pa.jsxs = c, pa;
}
var Sy;
function LE() {
  return Sy || (Sy = 1, Xf.exports = OE()), Xf.exports;
}
var g = LE();
const $E = ".react-flow{direction:ltr;--xy-edge-stroke-default: #b1b1b7;--xy-edge-stroke-width-default: 1;--xy-edge-stroke-selected-default: #555;--xy-connectionline-stroke-default: #b1b1b7;--xy-connectionline-stroke-width-default: 1;--xy-attribution-background-color-default: rgba(255, 255, 255, .5);--xy-minimap-background-color-default: #fff;--xy-minimap-mask-background-color-default: rgba(240, 240, 240, .6);--xy-minimap-mask-stroke-color-default: transparent;--xy-minimap-mask-stroke-width-default: 1;--xy-minimap-node-background-color-default: #e2e2e2;--xy-minimap-node-stroke-color-default: transparent;--xy-minimap-node-stroke-width-default: 2;--xy-background-color-default: transparent;--xy-background-pattern-dots-color-default: #91919a;--xy-background-pattern-lines-color-default: #eee;--xy-background-pattern-cross-color-default: #e2e2e2;background-color:var(--xy-background-color, var(--xy-background-color-default));--xy-node-color-default: inherit;--xy-node-border-default: 1px solid #1a192b;--xy-node-background-color-default: #fff;--xy-node-group-background-color-default: rgba(240, 240, 240, .25);--xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(0, 0, 0, .08);--xy-node-boxshadow-selected-default: 0 0 0 .5px #1a192b;--xy-node-border-radius-default: 3px;--xy-handle-background-color-default: #1a192b;--xy-handle-border-color-default: #fff;--xy-selection-background-color-default: rgba(0, 89, 220, .08);--xy-selection-border-default: 1px dotted rgba(0, 89, 220, .8);--xy-controls-button-background-color-default: #fefefe;--xy-controls-button-background-color-hover-default: #f4f4f4;--xy-controls-button-color-default: inherit;--xy-controls-button-color-hover-default: inherit;--xy-controls-button-border-color-default: #eee;--xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, .08);--xy-edge-label-background-color-default: #ffffff;--xy-edge-label-color-default: inherit;--xy-resize-background-color-default: #3367d9}.react-flow.dark{--xy-edge-stroke-default: #3e3e3e;--xy-edge-stroke-width-default: 1;--xy-edge-stroke-selected-default: #727272;--xy-connectionline-stroke-default: #b1b1b7;--xy-connectionline-stroke-width-default: 1;--xy-attribution-background-color-default: rgba(150, 150, 150, .25);--xy-minimap-background-color-default: #141414;--xy-minimap-mask-background-color-default: rgba(60, 60, 60, .6);--xy-minimap-mask-stroke-color-default: transparent;--xy-minimap-mask-stroke-width-default: 1;--xy-minimap-node-background-color-default: #2b2b2b;--xy-minimap-node-stroke-color-default: transparent;--xy-minimap-node-stroke-width-default: 2;--xy-background-color-default: #141414;--xy-background-pattern-dots-color-default: #555;--xy-background-pattern-lines-color-default: #333;--xy-background-pattern-cross-color-default: #333;--xy-node-color-default: #f8f8f8;--xy-node-border-default: 1px solid #3c3c3c;--xy-node-background-color-default: #1e1e1e;--xy-node-group-background-color-default: rgba(240, 240, 240, .25);--xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(255, 255, 255, .08);--xy-node-boxshadow-selected-default: 0 0 0 .5px #999;--xy-handle-background-color-default: #bebebe;--xy-handle-border-color-default: #1e1e1e;--xy-selection-background-color-default: rgba(200, 200, 220, .08);--xy-selection-border-default: 1px dotted rgba(200, 200, 220, .8);--xy-controls-button-background-color-default: #2b2b2b;--xy-controls-button-background-color-hover-default: #3e3e3e;--xy-controls-button-color-default: #f8f8f8;--xy-controls-button-color-hover-default: #fff;--xy-controls-button-border-color-default: #5b5b5b;--xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, .08);--xy-edge-label-background-color-default: #141414;--xy-edge-label-color-default: #f8f8f8}.react-flow__background{background-color:var(--xy-background-color-props, var(--xy-background-color, var(--xy-background-color-default)));pointer-events:none;z-index:-1}.react-flow__container{position:absolute;width:100%;height:100%;top:0;left:0}.react-flow__pane{z-index:1;touch-action:none}.react-flow__pane.draggable{cursor:grab}.react-flow__pane.dragging{cursor:grabbing}.react-flow__pane.selection{cursor:pointer}.react-flow__viewport{transform-origin:0 0;z-index:2;pointer-events:none}.react-flow__renderer{z-index:4}.react-flow__selection{z-index:6}.react-flow__nodesselection-rect:focus,.react-flow__nodesselection-rect:focus-visible{outline:none}.react-flow__edge-path{stroke:var(--xy-edge-stroke, var(--xy-edge-stroke-default));stroke-width:var(--xy-edge-stroke-width, var(--xy-edge-stroke-width-default));fill:none}.react-flow__connection-path{stroke:var(--xy-connectionline-stroke, var(--xy-connectionline-stroke-default));stroke-width:var(--xy-connectionline-stroke-width, var(--xy-connectionline-stroke-width-default));fill:none}.react-flow .react-flow__edges{position:absolute}.react-flow .react-flow__edges svg{overflow:visible;position:absolute;pointer-events:none}.react-flow__edge{pointer-events:visibleStroke}.react-flow__edge.selectable{cursor:pointer}.react-flow__edge.animated path{stroke-dasharray:5;animation:dashdraw .5s linear infinite}.react-flow__edge.animated path.react-flow__edge-interaction{stroke-dasharray:none;animation:none}.react-flow__edge.inactive{pointer-events:none}.react-flow__edge.selected,.react-flow__edge:focus,.react-flow__edge:focus-visible{outline:none}.react-flow__edge.selected .react-flow__edge-path,.react-flow__edge.selectable:focus .react-flow__edge-path,.react-flow__edge.selectable:focus-visible .react-flow__edge-path{stroke:var(--xy-edge-stroke-selected, var(--xy-edge-stroke-selected-default))}.react-flow__edge-textwrapper{pointer-events:all}.react-flow__edge .react-flow__edge-text{pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__arrowhead polyline{stroke:var(--xy-edge-stroke, var(--xy-edge-stroke-default))}.react-flow__arrowhead polyline.arrowclosed{fill:var(--xy-edge-stroke, var(--xy-edge-stroke-default))}.react-flow__connection{pointer-events:none}.react-flow__connection .animated{stroke-dasharray:5;animation:dashdraw .5s linear infinite}svg.react-flow__connectionline{z-index:1001;overflow:visible;position:absolute}.react-flow__nodes{pointer-events:none;transform-origin:0 0}.react-flow__node{position:absolute;-webkit-user-select:none;-moz-user-select:none;user-select:none;pointer-events:all;transform-origin:0 0;box-sizing:border-box;cursor:default}.react-flow__node.selectable{cursor:pointer}.react-flow__node.draggable{cursor:grab;pointer-events:all}.react-flow__node.draggable.dragging{cursor:grabbing}.react-flow__nodesselection{z-index:3;transform-origin:left top;pointer-events:none}.react-flow__nodesselection-rect{position:absolute;pointer-events:all;cursor:grab}.react-flow__handle{position:absolute;pointer-events:none;min-width:5px;min-height:5px;width:6px;height:6px;background-color:var(--xy-handle-background-color, var(--xy-handle-background-color-default));border:1px solid var(--xy-handle-border-color, var(--xy-handle-border-color-default));border-radius:100%}.react-flow__handle.connectingfrom{pointer-events:all}.react-flow__handle.connectionindicator{pointer-events:all;cursor:crosshair}.react-flow__handle-bottom{top:auto;left:50%;bottom:0;transform:translate(-50%,50%)}.react-flow__handle-top{top:0;left:50%;transform:translate(-50%,-50%)}.react-flow__handle-left{top:50%;left:0;transform:translate(-50%,-50%)}.react-flow__handle-right{top:50%;right:0;transform:translate(50%,-50%)}.react-flow__edgeupdater{cursor:move;pointer-events:all}.react-flow__pane.selection .react-flow__panel{pointer-events:none}.react-flow__panel{position:absolute;z-index:5;margin:15px}.react-flow__panel.top{top:0}.react-flow__panel.bottom{bottom:0}.react-flow__panel.top.center,.react-flow__panel.bottom.center{left:50%;transform:translate(-15px) translate(-50%)}.react-flow__panel.left{left:0}.react-flow__panel.right{right:0}.react-flow__panel.left.center,.react-flow__panel.right.center{top:50%;transform:translateY(-15px) translateY(-50%)}.react-flow__attribution{font-size:10px;background:var(--xy-attribution-background-color, var(--xy-attribution-background-color-default));padding:2px 3px;margin:0}.react-flow__attribution a{text-decoration:none;color:#999}@keyframes dashdraw{0%{stroke-dashoffset:10}}.react-flow__edgelabel-renderer{position:absolute;width:100%;height:100%;pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;left:0;top:0}.react-flow__viewport-portal{position:absolute;width:100%;height:100%;left:0;top:0;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__minimap{background:var( --xy-minimap-background-color-props, var(--xy-minimap-background-color, var(--xy-minimap-background-color-default)) )}.react-flow__minimap-svg{display:block}.react-flow__minimap-mask{fill:var( --xy-minimap-mask-background-color-props, var(--xy-minimap-mask-background-color, var(--xy-minimap-mask-background-color-default)) );stroke:var( --xy-minimap-mask-stroke-color-props, var(--xy-minimap-mask-stroke-color, var(--xy-minimap-mask-stroke-color-default)) );stroke-width:var( --xy-minimap-mask-stroke-width-props, var(--xy-minimap-mask-stroke-width, var(--xy-minimap-mask-stroke-width-default)) )}.react-flow__minimap-node{fill:var( --xy-minimap-node-background-color-props, var(--xy-minimap-node-background-color, var(--xy-minimap-node-background-color-default)) );stroke:var( --xy-minimap-node-stroke-color-props, var(--xy-minimap-node-stroke-color, var(--xy-minimap-node-stroke-color-default)) );stroke-width:var( --xy-minimap-node-stroke-width-props, var(--xy-minimap-node-stroke-width, var(--xy-minimap-node-stroke-width-default)) )}.react-flow__background-pattern.dots{fill:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-dots-color-default)) )}.react-flow__background-pattern.lines{stroke:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-lines-color-default)) )}.react-flow__background-pattern.cross{stroke:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-cross-color-default)) )}.react-flow__controls{display:flex;flex-direction:column;box-shadow:var(--xy-controls-box-shadow, var(--xy-controls-box-shadow-default))}.react-flow__controls.horizontal{flex-direction:row}.react-flow__controls-button{display:flex;justify-content:center;align-items:center;height:26px;width:26px;padding:4px;border:none;background:var(--xy-controls-button-background-color, var(--xy-controls-button-background-color-default));border-bottom:1px solid var( --xy-controls-button-border-color-props, var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default)) );color:var( --xy-controls-button-color-props, var(--xy-controls-button-color, var(--xy-controls-button-color-default)) );cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__controls-button svg{width:100%;max-width:12px;max-height:12px;fill:currentColor}.react-flow__edge.updating .react-flow__edge-path{stroke:#777}.react-flow__edge-text{font-size:10px}.react-flow__node.selectable:focus,.react-flow__node.selectable:focus-visible{outline:none}.react-flow__node-input,.react-flow__node-default,.react-flow__node-output,.react-flow__node-group{padding:10px;border-radius:var(--xy-node-border-radius, var(--xy-node-border-radius-default));width:150px;font-size:12px;color:var(--xy-node-color, var(--xy-node-color-default));text-align:center;border:var(--xy-node-border, var(--xy-node-border-default));background-color:var(--xy-node-background-color, var(--xy-node-background-color-default))}.react-flow__node-input.selectable:hover,.react-flow__node-default.selectable:hover,.react-flow__node-output.selectable:hover,.react-flow__node-group.selectable:hover{box-shadow:var(--xy-node-boxshadow-hover, var(--xy-node-boxshadow-hover-default))}.react-flow__node-input.selectable.selected,.react-flow__node-input.selectable:focus,.react-flow__node-input.selectable:focus-visible,.react-flow__node-default.selectable.selected,.react-flow__node-default.selectable:focus,.react-flow__node-default.selectable:focus-visible,.react-flow__node-output.selectable.selected,.react-flow__node-output.selectable:focus,.react-flow__node-output.selectable:focus-visible,.react-flow__node-group.selectable.selected,.react-flow__node-group.selectable:focus,.react-flow__node-group.selectable:focus-visible{box-shadow:var(--xy-node-boxshadow-selected, var(--xy-node-boxshadow-selected-default))}.react-flow__node-group{background-color:var(--xy-node-group-background-color, var(--xy-node-group-background-color-default))}.react-flow__nodesselection-rect,.react-flow__selection{background:var(--xy-selection-background-color, var(--xy-selection-background-color-default));border:var(--xy-selection-border, var(--xy-selection-border-default))}.react-flow__nodesselection-rect:focus,.react-flow__nodesselection-rect:focus-visible,.react-flow__selection:focus,.react-flow__selection:focus-visible{outline:none}.react-flow__controls-button:hover{background:var( --xy-controls-button-background-color-hover-props, var(--xy-controls-button-background-color-hover, var(--xy-controls-button-background-color-hover-default)) );color:var( --xy-controls-button-color-hover-props, var(--xy-controls-button-color-hover, var(--xy-controls-button-color-hover-default)) )}.react-flow__controls-button:disabled{pointer-events:none}.react-flow__controls-button:disabled svg{fill-opacity:.4}.react-flow__controls-button:last-child{border-bottom:none}.react-flow__controls.horizontal .react-flow__controls-button{border-bottom:none;border-right:1px solid var( --xy-controls-button-border-color-props, var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default)) )}.react-flow__controls.horizontal .react-flow__controls-button:last-child{border-right:none}.react-flow__resize-control{position:absolute}.react-flow__resize-control.left,.react-flow__resize-control.right{cursor:ew-resize}.react-flow__resize-control.top,.react-flow__resize-control.bottom{cursor:ns-resize}.react-flow__resize-control.top.left,.react-flow__resize-control.bottom.right{cursor:nwse-resize}.react-flow__resize-control.bottom.left,.react-flow__resize-control.top.right{cursor:nesw-resize}.react-flow__resize-control.handle{width:5px;height:5px;border:1px solid #fff;border-radius:1px;background-color:var(--xy-resize-background-color, var(--xy-resize-background-color-default));translate:-50% -50%}.react-flow__resize-control.handle.left{left:0;top:50%}.react-flow__resize-control.handle.right{left:100%;top:50%}.react-flow__resize-control.handle.top{left:50%;top:0}.react-flow__resize-control.handle.bottom{left:50%;top:100%}.react-flow__resize-control.handle.top.left,.react-flow__resize-control.handle.bottom.left{left:0}.react-flow__resize-control.handle.top.right,.react-flow__resize-control.handle.bottom.right{left:100%}.react-flow__resize-control.line{border-color:var(--xy-resize-background-color, var(--xy-resize-background-color-default));border-width:0;border-style:solid}.react-flow__resize-control.line.left,.react-flow__resize-control.line.right{width:1px;transform:translate(-50%);top:0;height:100%}.react-flow__resize-control.line.left{left:0;border-left-width:1px}.react-flow__resize-control.line.right{left:100%;border-right-width:1px}.react-flow__resize-control.line.top,.react-flow__resize-control.line.bottom{height:1px;transform:translateY(-50%);left:0;width:100%}.react-flow__resize-control.line.top{top:0;border-top-width:1px}.react-flow__resize-control.line.bottom{border-bottom-width:1px;top:100%}.react-flow__edge-textbg{fill:var(--xy-edge-label-background-color, var(--xy-edge-label-background-color-default))}.react-flow__edge-text{fill:var(--xy-edge-label-color, var(--xy-edge-label-color-default))}";
var vc = {}, Kf = { exports: {} }, Zt = {}, Qf = { exports: {} }, Zf = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Cy;
function FE() {
  return Cy || (Cy = 1, (function(e) {
    function t(j, $) {
      var O = j.length;
      j.push($);
      e: for (; 0 < O; ) {
        var T = O - 1 >>> 1, A = j[T];
        if (0 < s(A, $)) j[T] = $, j[O] = A, O = T;
        else break e;
      }
    }
    function r(j) {
      return j.length === 0 ? null : j[0];
    }
    function i(j) {
      if (j.length === 0) return null;
      var $ = j[0], O = j.pop();
      if (O !== $) {
        j[0] = O;
        e: for (var T = 0, A = j.length, ee = A >>> 1; T < ee; ) {
          var ie = 2 * (T + 1) - 1, te = j[ie], J = ie + 1, le = j[J];
          if (0 > s(te, O)) J < A && 0 > s(le, te) ? (j[T] = le, j[J] = O, T = J) : (j[T] = te, j[ie] = O, T = ie);
          else if (J < A && 0 > s(le, O)) j[T] = le, j[J] = O, T = J;
          else break e;
        }
      }
      return $;
    }
    function s(j, $) {
      var O = j.sortIndex - $.sortIndex;
      return O !== 0 ? O : j.id - $.id;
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
    var p = [], f = [], h = 1, m = null, y = 3, v = !1, b = !1, k = !1, S = typeof setTimeout == "function" ? setTimeout : null, C = typeof clearTimeout == "function" ? clearTimeout : null, N = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function E(j) {
      for (var $ = r(f); $ !== null; ) {
        if ($.callback === null) i(f);
        else if ($.startTime <= j) i(f), $.sortIndex = $.expirationTime, t(p, $);
        else break;
        $ = r(f);
      }
    }
    function M(j) {
      if (k = !1, E(j), !b) if (r(p) !== null) b = !0, V(D);
      else {
        var $ = r(f);
        $ !== null && F(M, $.startTime - j);
      }
    }
    function D(j, $) {
      b = !1, k && (k = !1, C(L), L = -1), v = !0;
      var O = y;
      try {
        for (E($), m = r(p); m !== null && (!(m.expirationTime > $) || j && !U()); ) {
          var T = m.callback;
          if (typeof T == "function") {
            m.callback = null, y = m.priorityLevel;
            var A = T(m.expirationTime <= $);
            $ = e.unstable_now(), typeof A == "function" ? m.callback = A : m === r(p) && i(p), E($);
          } else i(p);
          m = r(p);
        }
        if (m !== null) var ee = !0;
        else {
          var ie = r(f);
          ie !== null && F(M, ie.startTime - $), ee = !1;
        }
        return ee;
      } finally {
        m = null, y = O, v = !1;
      }
    }
    var R = !1, z = null, L = -1, H = 5, X = -1;
    function U() {
      return !(e.unstable_now() - X < H);
    }
    function Q() {
      if (z !== null) {
        var j = e.unstable_now();
        X = j;
        var $ = !0;
        try {
          $ = z(!0, j);
        } finally {
          $ ? Y() : (R = !1, z = null);
        }
      } else R = !1;
    }
    var Y;
    if (typeof N == "function") Y = function() {
      N(Q);
    };
    else if (typeof MessageChannel < "u") {
      var I = new MessageChannel(), W = I.port2;
      I.port1.onmessage = Q, Y = function() {
        W.postMessage(null);
      };
    } else Y = function() {
      S(Q, 0);
    };
    function V(j) {
      z = j, R || (R = !0, Y());
    }
    function F(j, $) {
      L = S(function() {
        j(e.unstable_now());
      }, $);
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(j) {
      j.callback = null;
    }, e.unstable_continueExecution = function() {
      b || v || (b = !0, V(D));
    }, e.unstable_forceFrameRate = function(j) {
      0 > j || 125 < j ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : H = 0 < j ? Math.floor(1e3 / j) : 5;
    }, e.unstable_getCurrentPriorityLevel = function() {
      return y;
    }, e.unstable_getFirstCallbackNode = function() {
      return r(p);
    }, e.unstable_next = function(j) {
      switch (y) {
        case 1:
        case 2:
        case 3:
          var $ = 3;
          break;
        default:
          $ = y;
      }
      var O = y;
      y = $;
      try {
        return j();
      } finally {
        y = O;
      }
    }, e.unstable_pauseExecution = function() {
    }, e.unstable_requestPaint = function() {
    }, e.unstable_runWithPriority = function(j, $) {
      switch (j) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          j = 3;
      }
      var O = y;
      y = j;
      try {
        return $();
      } finally {
        y = O;
      }
    }, e.unstable_scheduleCallback = function(j, $, O) {
      var T = e.unstable_now();
      switch (typeof O == "object" && O !== null ? (O = O.delay, O = typeof O == "number" && 0 < O ? T + O : T) : O = T, j) {
        case 1:
          var A = -1;
          break;
        case 2:
          A = 250;
          break;
        case 5:
          A = 1073741823;
          break;
        case 4:
          A = 1e4;
          break;
        default:
          A = 5e3;
      }
      return A = O + A, j = { id: h++, callback: $, priorityLevel: j, startTime: O, expirationTime: A, sortIndex: -1 }, O > T ? (j.sortIndex = O, t(f, j), r(p) === null && j === r(f) && (k ? (C(L), L = -1) : k = !0, F(M, O - T))) : (j.sortIndex = A, t(p, j), b || v || (b = !0, V(D))), j;
    }, e.unstable_shouldYield = U, e.unstable_wrapCallback = function(j) {
      var $ = y;
      return function() {
        var O = y;
        y = $;
        try {
          return j.apply(this, arguments);
        } finally {
          y = O;
        }
      };
    };
  })(Zf)), Zf;
}
var Ey;
function HE() {
  return Ey || (Ey = 1, Qf.exports = FE()), Qf.exports;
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
var My;
function VE() {
  if (My) return Zt;
  My = 1;
  var e = Va(), t = HE();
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
  var u = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), p = Object.prototype.hasOwnProperty, f = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, h = {}, m = {};
  function y(n) {
    return p.call(m, n) ? !0 : p.call(h, n) ? !1 : f.test(n) ? m[n] = !0 : (h[n] = !0, !1);
  }
  function v(n, o, l, d) {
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
    if (o === null || typeof o > "u" || v(n, o, l, d)) return !0;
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
  function k(n, o, l, d, x, _, P) {
    this.acceptsBooleans = o === 2 || o === 3 || o === 4, this.attributeName = d, this.attributeNamespace = x, this.mustUseProperty = l, this.propertyName = n, this.type = o, this.sanitizeURL = _, this.removeEmptyString = P;
  }
  var S = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n) {
    S[n] = new k(n, 0, !1, n, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(n) {
    var o = n[0];
    S[o] = new k(o, 1, !1, n[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(n) {
    S[n] = new k(n, 2, !1, n.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(n) {
    S[n] = new k(n, 2, !1, n, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n) {
    S[n] = new k(n, 3, !1, n.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(n) {
    S[n] = new k(n, 3, !0, n, null, !1, !1);
  }), ["capture", "download"].forEach(function(n) {
    S[n] = new k(n, 4, !1, n, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(n) {
    S[n] = new k(n, 6, !1, n, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(n) {
    S[n] = new k(n, 5, !1, n.toLowerCase(), null, !1, !1);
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
    S[o] = new k(o, 1, !1, n, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n) {
    var o = n.replace(C, N);
    S[o] = new k(o, 1, !1, n, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(n) {
    var o = n.replace(C, N);
    S[o] = new k(o, 1, !1, n, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(n) {
    S[n] = new k(n, 1, !1, n.toLowerCase(), null, !1, !1);
  }), S.xlinkHref = new k("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(n) {
    S[n] = new k(n, 1, !1, n.toLowerCase(), null, !0, !0);
  });
  function E(n, o, l, d) {
    var x = S.hasOwnProperty(o) ? S[o] : null;
    (x !== null ? x.type !== 0 : d || !(2 < o.length) || o[0] !== "o" && o[0] !== "O" || o[1] !== "n" && o[1] !== "N") && (b(o, l, x, d) && (l = null), d || x === null ? y(o) && (l === null ? n.removeAttribute(o) : n.setAttribute(o, "" + l)) : x.mustUseProperty ? n[x.propertyName] = l === null ? x.type === 3 ? !1 : "" : l : (o = x.attributeName, d = x.attributeNamespace, l === null ? n.removeAttribute(o) : (x = x.type, l = x === 3 || x === 4 && l === !0 ? "" : "" + l, d ? n.setAttributeNS(d, o, l) : n.setAttribute(o, l))));
  }
  var M = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, D = Symbol.for("react.element"), R = Symbol.for("react.portal"), z = Symbol.for("react.fragment"), L = Symbol.for("react.strict_mode"), H = Symbol.for("react.profiler"), X = Symbol.for("react.provider"), U = Symbol.for("react.context"), Q = Symbol.for("react.forward_ref"), Y = Symbol.for("react.suspense"), I = Symbol.for("react.suspense_list"), W = Symbol.for("react.memo"), V = Symbol.for("react.lazy"), F = Symbol.for("react.offscreen"), j = Symbol.iterator;
  function $(n) {
    return n === null || typeof n != "object" ? null : (n = j && n[j] || n["@@iterator"], typeof n == "function" ? n : null);
  }
  var O = Object.assign, T;
  function A(n) {
    if (T === void 0) try {
      throw Error();
    } catch (l) {
      var o = l.stack.trim().match(/\n( *(at )?)/);
      T = o && o[1] || "";
    }
    return `
` + T + n;
  }
  var ee = !1;
  function ie(n, o) {
    if (!n || ee) return "";
    ee = !0;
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
        } catch (ae) {
          var d = ae;
        }
        Reflect.construct(n, [], o);
      } else {
        try {
          o.call();
        } catch (ae) {
          d = ae;
        }
        n.call(o.prototype);
      }
      else {
        try {
          throw Error();
        } catch (ae) {
          d = ae;
        }
        n();
      }
    } catch (ae) {
      if (ae && d && typeof ae.stack == "string") {
        for (var x = ae.stack.split(`
`), _ = d.stack.split(`
`), P = x.length - 1, B = _.length - 1; 1 <= P && 0 <= B && x[P] !== _[B]; ) B--;
        for (; 1 <= P && 0 <= B; P--, B--) if (x[P] !== _[B]) {
          if (P !== 1 || B !== 1)
            do
              if (P--, B--, 0 > B || x[P] !== _[B]) {
                var G = `
` + x[P].replace(" at new ", " at ");
                return n.displayName && G.includes("<anonymous>") && (G = G.replace("<anonymous>", n.displayName)), G;
              }
            while (1 <= P && 0 <= B);
          break;
        }
      }
    } finally {
      ee = !1, Error.prepareStackTrace = l;
    }
    return (n = n ? n.displayName || n.name : "") ? A(n) : "";
  }
  function te(n) {
    switch (n.tag) {
      case 5:
        return A(n.type);
      case 16:
        return A("Lazy");
      case 13:
        return A("Suspense");
      case 19:
        return A("SuspenseList");
      case 0:
      case 2:
      case 15:
        return n = ie(n.type, !1), n;
      case 11:
        return n = ie(n.type.render, !1), n;
      case 1:
        return n = ie(n.type, !0), n;
      default:
        return "";
    }
  }
  function J(n) {
    if (n == null) return null;
    if (typeof n == "function") return n.displayName || n.name || null;
    if (typeof n == "string") return n;
    switch (n) {
      case z:
        return "Fragment";
      case R:
        return "Portal";
      case H:
        return "Profiler";
      case L:
        return "StrictMode";
      case Y:
        return "Suspense";
      case I:
        return "SuspenseList";
    }
    if (typeof n == "object") switch (n.$$typeof) {
      case U:
        return (n.displayName || "Context") + ".Consumer";
      case X:
        return (n._context.displayName || "Context") + ".Provider";
      case Q:
        var o = n.render;
        return n = n.displayName, n || (n = o.displayName || o.name || "", n = n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef"), n;
      case W:
        return o = n.displayName || null, o !== null ? o : J(n.type) || "Memo";
      case V:
        o = n._payload, n = n._init;
        try {
          return J(n(o));
        } catch {
        }
    }
    return null;
  }
  function le(n) {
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
        return J(o);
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
  function q(n) {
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
  function oe(n) {
    var o = n.type;
    return (n = n.nodeName) && n.toLowerCase() === "input" && (o === "checkbox" || o === "radio");
  }
  function K(n) {
    var o = oe(n) ? "checked" : "value", l = Object.getOwnPropertyDescriptor(n.constructor.prototype, o), d = "" + n[o];
    if (!n.hasOwnProperty(o) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var x = l.get, _ = l.set;
      return Object.defineProperty(n, o, { configurable: !0, get: function() {
        return x.call(this);
      }, set: function(P) {
        d = "" + P, _.call(this, P);
      } }), Object.defineProperty(n, o, { enumerable: l.enumerable }), { getValue: function() {
        return d;
      }, setValue: function(P) {
        d = "" + P;
      }, stopTracking: function() {
        n._valueTracker = null, delete n[o];
      } };
    }
  }
  function de(n) {
    n._valueTracker || (n._valueTracker = K(n));
  }
  function ue(n) {
    if (!n) return !1;
    var o = n._valueTracker;
    if (!o) return !0;
    var l = o.getValue(), d = "";
    return n && (d = oe(n) ? n.checked ? "true" : "false" : n.value), n = d, n !== l ? (o.setValue(n), !0) : !1;
  }
  function ce(n) {
    if (n = n || (typeof document < "u" ? document : void 0), typeof n > "u") return null;
    try {
      return n.activeElement || n.body;
    } catch {
      return n.body;
    }
  }
  function se(n, o) {
    var l = o.checked;
    return O({}, o, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: l ?? n._wrapperState.initialChecked });
  }
  function ve(n, o) {
    var l = o.defaultValue == null ? "" : o.defaultValue, d = o.checked != null ? o.checked : o.defaultChecked;
    l = q(o.value != null ? o.value : l), n._wrapperState = { initialChecked: d, initialValue: l, controlled: o.type === "checkbox" || o.type === "radio" ? o.checked != null : o.value != null };
  }
  function Ee(n, o) {
    o = o.checked, o != null && E(n, "checked", o, !1);
  }
  function Ie(n, o) {
    Ee(n, o);
    var l = q(o.value), d = o.type;
    if (l != null) d === "number" ? (l === 0 && n.value === "" || n.value != l) && (n.value = "" + l) : n.value !== "" + l && (n.value = "" + l);
    else if (d === "submit" || d === "reset") {
      n.removeAttribute("value");
      return;
    }
    o.hasOwnProperty("value") ? Xe(n, o.type, l) : o.hasOwnProperty("defaultValue") && Xe(n, o.type, q(o.defaultValue)), o.checked == null && o.defaultChecked != null && (n.defaultChecked = !!o.defaultChecked);
  }
  function Je(n, o, l) {
    if (o.hasOwnProperty("value") || o.hasOwnProperty("defaultValue")) {
      var d = o.type;
      if (!(d !== "submit" && d !== "reset" || o.value !== void 0 && o.value !== null)) return;
      o = "" + n._wrapperState.initialValue, l || o === n.value || (n.value = o), n.defaultValue = o;
    }
    l = n.name, l !== "" && (n.name = ""), n.defaultChecked = !!n._wrapperState.initialChecked, l !== "" && (n.name = l);
  }
  function Xe(n, o, l) {
    (o !== "number" || ce(n.ownerDocument) !== n) && (l == null ? n.defaultValue = "" + n._wrapperState.initialValue : n.defaultValue !== "" + l && (n.defaultValue = "" + l));
  }
  var rt = Array.isArray;
  function qe(n, o, l, d) {
    if (n = n.options, o) {
      o = {};
      for (var x = 0; x < l.length; x++) o["$" + l[x]] = !0;
      for (l = 0; l < n.length; l++) x = o.hasOwnProperty("$" + n[l].value), n[l].selected !== x && (n[l].selected = x), x && d && (n[l].defaultSelected = !0);
    } else {
      for (l = "" + q(l), o = null, x = 0; x < n.length; x++) {
        if (n[x].value === l) {
          n[x].selected = !0, d && (n[x].defaultSelected = !0);
          return;
        }
        o !== null || n[x].disabled || (o = n[x]);
      }
      o !== null && (o.selected = !0);
    }
  }
  function St(n, o) {
    if (o.dangerouslySetInnerHTML != null) throw Error(r(91));
    return O({}, o, { value: void 0, defaultValue: void 0, children: "" + n._wrapperState.initialValue });
  }
  function en(n, o) {
    var l = o.value;
    if (l == null) {
      if (l = o.children, o = o.defaultValue, l != null) {
        if (o != null) throw Error(r(92));
        if (rt(l)) {
          if (1 < l.length) throw Error(r(93));
          l = l[0];
        }
        o = l;
      }
      o == null && (o = ""), l = o;
    }
    n._wrapperState = { initialValue: q(l) };
  }
  function tn(n, o) {
    var l = q(o.value), d = q(o.defaultValue);
    l != null && (l = "" + l, l !== n.value && (n.value = l), o.defaultValue == null && n.defaultValue !== l && (n.defaultValue = l)), d != null && (n.defaultValue = "" + d);
  }
  function At(n) {
    var o = n.textContent;
    o === n._wrapperState.initialValue && o !== "" && o !== null && (n.value = o);
  }
  function Vt(n) {
    switch (n) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function zt(n, o) {
    return n == null || n === "http://www.w3.org/1999/xhtml" ? Vt(o) : n === "http://www.w3.org/2000/svg" && o === "foreignObject" ? "http://www.w3.org/1999/xhtml" : n;
  }
  var Bt, Vr = (function(n) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(o, l, d, x) {
      MSApp.execUnsafeLocalFunction(function() {
        return n(o, l, d, x);
      });
    } : n;
  })(function(n, o) {
    if (n.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in n) n.innerHTML = o;
    else {
      for (Bt = Bt || document.createElement("div"), Bt.innerHTML = "<svg>" + o.valueOf().toString() + "</svg>", o = Bt.firstChild; n.firstChild; ) n.removeChild(n.firstChild);
      for (; o.firstChild; ) n.appendChild(o.firstChild);
    }
  });
  function Rn(n, o) {
    if (o) {
      var l = n.firstChild;
      if (l && l === n.lastChild && l.nodeType === 3) {
        l.nodeValue = o;
        return;
      }
    }
    n.textContent = o;
  }
  var hr = {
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
  }, Ro = ["Webkit", "ms", "Moz", "O"];
  Object.keys(hr).forEach(function(n) {
    Ro.forEach(function(o) {
      o = o + n.charAt(0).toUpperCase() + n.substring(1), hr[o] = hr[n];
    });
  });
  function xi(n, o, l) {
    return o == null || typeof o == "boolean" || o === "" ? "" : l || typeof o != "number" || o === 0 || hr.hasOwnProperty(n) && hr[n] ? ("" + o).trim() : o + "px";
  }
  function jo(n, o) {
    n = n.style;
    for (var l in o) if (o.hasOwnProperty(l)) {
      var d = l.indexOf("--") === 0, x = xi(l, o[l], d);
      l === "float" && (l = "cssFloat"), d ? n.setProperty(l, x) : n[l] = x;
    }
  }
  var mr = O({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function jn(n, o) {
    if (o) {
      if (mr[n] && (o.children != null || o.dangerouslySetInnerHTML != null)) throw Error(r(137, n));
      if (o.dangerouslySetInnerHTML != null) {
        if (o.children != null) throw Error(r(60));
        if (typeof o.dangerouslySetInnerHTML != "object" || !("__html" in o.dangerouslySetInnerHTML)) throw Error(r(61));
      }
      if (o.style != null && typeof o.style != "object") throw Error(r(62));
    }
  }
  function Br(n, o) {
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
  var Wr = null;
  function Ur(n) {
    return n = n.target || n.srcElement || window, n.correspondingUseElement && (n = n.correspondingUseElement), n.nodeType === 3 ? n.parentNode : n;
  }
  var fe = null, xe = null, we = null;
  function Pe(n) {
    if (n = Zs(n)) {
      if (typeof fe != "function") throw Error(r(280));
      var o = n.stateNode;
      o && (o = Il(o), fe(n.stateNode, n.type, o));
    }
  }
  function ze(n) {
    xe ? we ? we.push(n) : we = [n] : xe = n;
  }
  function Ue() {
    if (xe) {
      var n = xe, o = we;
      if (we = xe = null, Pe(n), o) for (n = 0; n < o.length; n++) Pe(o[n]);
    }
  }
  function nn(n, o) {
    return n(o);
  }
  function yn() {
  }
  var rn = !1;
  function In(n, o, l) {
    if (rn) return n(o, l);
    rn = !0;
    try {
      return nn(n, o, l);
    } finally {
      rn = !1, (xe !== null || we !== null) && (yn(), Ue());
    }
  }
  function on(n, o) {
    var l = n.stateNode;
    if (l === null) return null;
    var d = Il(l);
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
  var jt = !1;
  if (u) try {
    var Yt = {};
    Object.defineProperty(Yt, "passive", { get: function() {
      jt = !0;
    } }), window.addEventListener("test", Yt, Yt), window.removeEventListener("test", Yt, Yt);
  } catch {
    jt = !1;
  }
  function wi(n, o, l, d, x, _, P, B, G) {
    var ae = Array.prototype.slice.call(arguments, 3);
    try {
      o.apply(l, ae);
    } catch (me) {
      this.onError(me);
    }
  }
  var gt = !1, Yr = null, bi = !1, js = null, rd = { onError: function(n) {
    gt = !0, Yr = n;
  } };
  function od(n, o, l, d, x, _, P, B, G) {
    gt = !1, Yr = null, wi.apply(rd, arguments);
  }
  function id(n, o, l, d, x, _, P, B, G) {
    if (od.apply(this, arguments), gt) {
      if (gt) {
        var ae = Yr;
        gt = !1, Yr = null;
      } else throw Error(r(198));
      bi || (bi = !0, js = ae);
    }
  }
  function Qn(n) {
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
  function Is(n) {
    if (n.tag === 13) {
      var o = n.memoizedState;
      if (o === null && (n = n.alternate, n !== null && (o = n.memoizedState)), o !== null) return o.dehydrated;
    }
    return null;
  }
  function Ts(n) {
    if (Qn(n) !== n) throw Error(r(188));
  }
  function sd(n) {
    var o = n.alternate;
    if (!o) {
      if (o = Qn(n), o === null) throw Error(r(188));
      return o !== n ? null : n;
    }
    for (var l = n, d = o; ; ) {
      var x = l.return;
      if (x === null) break;
      var _ = x.alternate;
      if (_ === null) {
        if (d = x.return, d !== null) {
          l = d;
          continue;
        }
        break;
      }
      if (x.child === _.child) {
        for (_ = x.child; _; ) {
          if (_ === l) return Ts(x), n;
          if (_ === d) return Ts(x), o;
          _ = _.sibling;
        }
        throw Error(r(188));
      }
      if (l.return !== d.return) l = x, d = _;
      else {
        for (var P = !1, B = x.child; B; ) {
          if (B === l) {
            P = !0, l = x, d = _;
            break;
          }
          if (B === d) {
            P = !0, d = x, l = _;
            break;
          }
          B = B.sibling;
        }
        if (!P) {
          for (B = _.child; B; ) {
            if (B === l) {
              P = !0, l = _, d = x;
              break;
            }
            if (B === d) {
              P = !0, d = _, l = x;
              break;
            }
            B = B.sibling;
          }
          if (!P) throw Error(r(189));
        }
      }
      if (l.alternate !== d) throw Error(r(190));
    }
    if (l.tag !== 3) throw Error(r(188));
    return l.stateNode.current === l ? n : o;
  }
  function ll(n) {
    return n = sd(n), n !== null ? cl(n) : null;
  }
  function cl(n) {
    if (n.tag === 5 || n.tag === 6) return n;
    for (n = n.child; n !== null; ) {
      var o = cl(n);
      if (o !== null) return o;
      n = n.sibling;
    }
    return null;
  }
  var ul = t.unstable_scheduleCallback, dl = t.unstable_cancelCallback, ad = t.unstable_shouldYield, fl = t.unstable_requestPaint, it = t.unstable_now, ld = t.unstable_getCurrentPriorityLevel, Ds = t.unstable_ImmediatePriority, pl = t.unstable_UserBlockingPriority, ki = t.unstable_NormalPriority, cd = t.unstable_LowPriority, hl = t.unstable_IdlePriority, _i = null, sn = null;
  function ud(n) {
    if (sn && typeof sn.onCommitFiberRoot == "function") try {
      sn.onCommitFiberRoot(_i, n, void 0, (n.current.flags & 128) === 128);
    } catch {
    }
  }
  var an = Math.clz32 ? Math.clz32 : pd, dd = Math.log, fd = Math.LN2;
  function pd(n) {
    return n >>>= 0, n === 0 ? 32 : 31 - (dd(n) / fd | 0) | 0;
  }
  var Si = 64, Ci = 4194304;
  function Io(n) {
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
  function gr(n, o) {
    var l = n.pendingLanes;
    if (l === 0) return 0;
    var d = 0, x = n.suspendedLanes, _ = n.pingedLanes, P = l & 268435455;
    if (P !== 0) {
      var B = P & ~x;
      B !== 0 ? d = Io(B) : (_ &= P, _ !== 0 && (d = Io(_)));
    } else P = l & ~x, P !== 0 ? d = Io(P) : _ !== 0 && (d = Io(_));
    if (d === 0) return 0;
    if (o !== 0 && o !== d && (o & x) === 0 && (x = d & -d, _ = o & -o, x >= _ || x === 16 && (_ & 4194240) !== 0)) return o;
    if ((d & 4) !== 0 && (d |= l & 16), o = n.entangledLanes, o !== 0) for (n = n.entanglements, o &= d; 0 < o; ) l = 31 - an(o), x = 1 << l, d |= n[l], o &= ~x;
    return d;
  }
  function hd(n, o) {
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
  function ml(n, o) {
    for (var l = n.suspendedLanes, d = n.pingedLanes, x = n.expirationTimes, _ = n.pendingLanes; 0 < _; ) {
      var P = 31 - an(_), B = 1 << P, G = x[P];
      G === -1 ? ((B & l) === 0 || (B & d) !== 0) && (x[P] = hd(B, o)) : G <= o && (n.expiredLanes |= B), _ &= ~B;
    }
  }
  function As(n) {
    return n = n.pendingLanes & -1073741825, n !== 0 ? n : n & 1073741824 ? 1073741824 : 0;
  }
  function gl() {
    var n = Si;
    return Si <<= 1, (Si & 4194240) === 0 && (Si = 64), n;
  }
  function To(n) {
    for (var o = [], l = 0; 31 > l; l++) o.push(n);
    return o;
  }
  function Do(n, o, l) {
    n.pendingLanes |= o, o !== 536870912 && (n.suspendedLanes = 0, n.pingedLanes = 0), n = n.eventTimes, o = 31 - an(o), n[o] = l;
  }
  function md(n, o) {
    var l = n.pendingLanes & ~o;
    n.pendingLanes = o, n.suspendedLanes = 0, n.pingedLanes = 0, n.expiredLanes &= o, n.mutableReadLanes &= o, n.entangledLanes &= o, o = n.entanglements;
    var d = n.eventTimes;
    for (n = n.expirationTimes; 0 < l; ) {
      var x = 31 - an(l), _ = 1 << x;
      o[x] = 0, d[x] = -1, n[x] = -1, l &= ~_;
    }
  }
  function Ei(n, o) {
    var l = n.entangledLanes |= o;
    for (n = n.entanglements; l; ) {
      var d = 31 - an(l), x = 1 << d;
      x & o | n[d] & o && (n[d] |= o), l &= ~x;
    }
  }
  var Ge = 0;
  function Km(n) {
    return n &= -n, 1 < n ? 4 < n ? (n & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Qm, gd, Zm, Jm, eg, yd = !1, yl = [], Gr = null, Xr = null, qr = null, zs = /* @__PURE__ */ new Map(), Os = /* @__PURE__ */ new Map(), Kr = [], tC = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function tg(n, o) {
    switch (n) {
      case "focusin":
      case "focusout":
        Gr = null;
        break;
      case "dragenter":
      case "dragleave":
        Xr = null;
        break;
      case "mouseover":
      case "mouseout":
        qr = null;
        break;
      case "pointerover":
      case "pointerout":
        zs.delete(o.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Os.delete(o.pointerId);
    }
  }
  function Ls(n, o, l, d, x, _) {
    return n === null || n.nativeEvent !== _ ? (n = { blockedOn: o, domEventName: l, eventSystemFlags: d, nativeEvent: _, targetContainers: [x] }, o !== null && (o = Zs(o), o !== null && gd(o)), n) : (n.eventSystemFlags |= d, o = n.targetContainers, x !== null && o.indexOf(x) === -1 && o.push(x), n);
  }
  function nC(n, o, l, d, x) {
    switch (o) {
      case "focusin":
        return Gr = Ls(Gr, n, o, l, d, x), !0;
      case "dragenter":
        return Xr = Ls(Xr, n, o, l, d, x), !0;
      case "mouseover":
        return qr = Ls(qr, n, o, l, d, x), !0;
      case "pointerover":
        var _ = x.pointerId;
        return zs.set(_, Ls(zs.get(_) || null, n, o, l, d, x)), !0;
      case "gotpointercapture":
        return _ = x.pointerId, Os.set(_, Ls(Os.get(_) || null, n, o, l, d, x)), !0;
    }
    return !1;
  }
  function ng(n) {
    var o = Ao(n.target);
    if (o !== null) {
      var l = Qn(o);
      if (l !== null) {
        if (o = l.tag, o === 13) {
          if (o = Is(l), o !== null) {
            n.blockedOn = o, eg(n.priority, function() {
              Zm(l);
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
  function vl(n) {
    if (n.blockedOn !== null) return !1;
    for (var o = n.targetContainers; 0 < o.length; ) {
      var l = xd(n.domEventName, n.eventSystemFlags, o[0], n.nativeEvent);
      if (l === null) {
        l = n.nativeEvent;
        var d = new l.constructor(l.type, l);
        Wr = d, l.target.dispatchEvent(d), Wr = null;
      } else return o = Zs(l), o !== null && gd(o), n.blockedOn = l, !1;
      o.shift();
    }
    return !0;
  }
  function rg(n, o, l) {
    vl(n) && l.delete(o);
  }
  function rC() {
    yd = !1, Gr !== null && vl(Gr) && (Gr = null), Xr !== null && vl(Xr) && (Xr = null), qr !== null && vl(qr) && (qr = null), zs.forEach(rg), Os.forEach(rg);
  }
  function $s(n, o) {
    n.blockedOn === o && (n.blockedOn = null, yd || (yd = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, rC)));
  }
  function Fs(n) {
    function o(x) {
      return $s(x, n);
    }
    if (0 < yl.length) {
      $s(yl[0], n);
      for (var l = 1; l < yl.length; l++) {
        var d = yl[l];
        d.blockedOn === n && (d.blockedOn = null);
      }
    }
    for (Gr !== null && $s(Gr, n), Xr !== null && $s(Xr, n), qr !== null && $s(qr, n), zs.forEach(o), Os.forEach(o), l = 0; l < Kr.length; l++) d = Kr[l], d.blockedOn === n && (d.blockedOn = null);
    for (; 0 < Kr.length && (l = Kr[0], l.blockedOn === null); ) ng(l), l.blockedOn === null && Kr.shift();
  }
  var Mi = M.ReactCurrentBatchConfig, xl = !0;
  function oC(n, o, l, d) {
    var x = Ge, _ = Mi.transition;
    Mi.transition = null;
    try {
      Ge = 1, vd(n, o, l, d);
    } finally {
      Ge = x, Mi.transition = _;
    }
  }
  function iC(n, o, l, d) {
    var x = Ge, _ = Mi.transition;
    Mi.transition = null;
    try {
      Ge = 4, vd(n, o, l, d);
    } finally {
      Ge = x, Mi.transition = _;
    }
  }
  function vd(n, o, l, d) {
    if (xl) {
      var x = xd(n, o, l, d);
      if (x === null) zd(n, o, d, wl, l), tg(n, d);
      else if (nC(x, n, o, l, d)) d.stopPropagation();
      else if (tg(n, d), o & 4 && -1 < tC.indexOf(n)) {
        for (; x !== null; ) {
          var _ = Zs(x);
          if (_ !== null && Qm(_), _ = xd(n, o, l, d), _ === null && zd(n, o, d, wl, l), _ === x) break;
          x = _;
        }
        x !== null && d.stopPropagation();
      } else zd(n, o, d, null, l);
    }
  }
  var wl = null;
  function xd(n, o, l, d) {
    if (wl = null, n = Ur(d), n = Ao(n), n !== null) if (o = Qn(n), o === null) n = null;
    else if (l = o.tag, l === 13) {
      if (n = Is(o), n !== null) return n;
      n = null;
    } else if (l === 3) {
      if (o.stateNode.current.memoizedState.isDehydrated) return o.tag === 3 ? o.stateNode.containerInfo : null;
      n = null;
    } else o !== n && (n = null);
    return wl = n, null;
  }
  function og(n) {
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
        switch (ld()) {
          case Ds:
            return 1;
          case pl:
            return 4;
          case ki:
          case cd:
            return 16;
          case hl:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Qr = null, wd = null, bl = null;
  function ig() {
    if (bl) return bl;
    var n, o = wd, l = o.length, d, x = "value" in Qr ? Qr.value : Qr.textContent, _ = x.length;
    for (n = 0; n < l && o[n] === x[n]; n++) ;
    var P = l - n;
    for (d = 1; d <= P && o[l - d] === x[_ - d]; d++) ;
    return bl = x.slice(n, 1 < d ? 1 - d : void 0);
  }
  function kl(n) {
    var o = n.keyCode;
    return "charCode" in n ? (n = n.charCode, n === 0 && o === 13 && (n = 13)) : n = o, n === 10 && (n = 13), 32 <= n || n === 13 ? n : 0;
  }
  function _l() {
    return !0;
  }
  function sg() {
    return !1;
  }
  function ln(n) {
    function o(l, d, x, _, P) {
      this._reactName = l, this._targetInst = x, this.type = d, this.nativeEvent = _, this.target = P, this.currentTarget = null;
      for (var B in n) n.hasOwnProperty(B) && (l = n[B], this[B] = l ? l(_) : _[B]);
      return this.isDefaultPrevented = (_.defaultPrevented != null ? _.defaultPrevented : _.returnValue === !1) ? _l : sg, this.isPropagationStopped = sg, this;
    }
    return O(o.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var l = this.nativeEvent;
      l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = _l);
    }, stopPropagation: function() {
      var l = this.nativeEvent;
      l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = _l);
    }, persist: function() {
    }, isPersistent: _l }), o;
  }
  var Ni = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(n) {
    return n.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, bd = ln(Ni), Hs = O({}, Ni, { view: 0, detail: 0 }), sC = ln(Hs), kd, _d, Vs, Sl = O({}, Hs, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Cd, button: 0, buttons: 0, relatedTarget: function(n) {
    return n.relatedTarget === void 0 ? n.fromElement === n.srcElement ? n.toElement : n.fromElement : n.relatedTarget;
  }, movementX: function(n) {
    return "movementX" in n ? n.movementX : (n !== Vs && (Vs && n.type === "mousemove" ? (kd = n.screenX - Vs.screenX, _d = n.screenY - Vs.screenY) : _d = kd = 0, Vs = n), kd);
  }, movementY: function(n) {
    return "movementY" in n ? n.movementY : _d;
  } }), ag = ln(Sl), aC = O({}, Sl, { dataTransfer: 0 }), lC = ln(aC), cC = O({}, Hs, { relatedTarget: 0 }), Sd = ln(cC), uC = O({}, Ni, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), dC = ln(uC), fC = O({}, Ni, { clipboardData: function(n) {
    return "clipboardData" in n ? n.clipboardData : window.clipboardData;
  } }), pC = ln(fC), hC = O({}, Ni, { data: 0 }), lg = ln(hC), mC = {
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
  }, gC = {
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
  }, yC = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function vC(n) {
    var o = this.nativeEvent;
    return o.getModifierState ? o.getModifierState(n) : (n = yC[n]) ? !!o[n] : !1;
  }
  function Cd() {
    return vC;
  }
  var xC = O({}, Hs, { key: function(n) {
    if (n.key) {
      var o = mC[n.key] || n.key;
      if (o !== "Unidentified") return o;
    }
    return n.type === "keypress" ? (n = kl(n), n === 13 ? "Enter" : String.fromCharCode(n)) : n.type === "keydown" || n.type === "keyup" ? gC[n.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Cd, charCode: function(n) {
    return n.type === "keypress" ? kl(n) : 0;
  }, keyCode: function(n) {
    return n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  }, which: function(n) {
    return n.type === "keypress" ? kl(n) : n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  } }), wC = ln(xC), bC = O({}, Sl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), cg = ln(bC), kC = O({}, Hs, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Cd }), _C = ln(kC), SC = O({}, Ni, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), CC = ln(SC), EC = O({}, Sl, {
    deltaX: function(n) {
      return "deltaX" in n ? n.deltaX : "wheelDeltaX" in n ? -n.wheelDeltaX : 0;
    },
    deltaY: function(n) {
      return "deltaY" in n ? n.deltaY : "wheelDeltaY" in n ? -n.wheelDeltaY : "wheelDelta" in n ? -n.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), MC = ln(EC), NC = [9, 13, 27, 32], Ed = u && "CompositionEvent" in window, Bs = null;
  u && "documentMode" in document && (Bs = document.documentMode);
  var PC = u && "TextEvent" in window && !Bs, ug = u && (!Ed || Bs && 8 < Bs && 11 >= Bs), dg = " ", fg = !1;
  function pg(n, o) {
    switch (n) {
      case "keyup":
        return NC.indexOf(o.keyCode) !== -1;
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
  function hg(n) {
    return n = n.detail, typeof n == "object" && "data" in n ? n.data : null;
  }
  var Pi = !1;
  function RC(n, o) {
    switch (n) {
      case "compositionend":
        return hg(o);
      case "keypress":
        return o.which !== 32 ? null : (fg = !0, dg);
      case "textInput":
        return n = o.data, n === dg && fg ? null : n;
      default:
        return null;
    }
  }
  function jC(n, o) {
    if (Pi) return n === "compositionend" || !Ed && pg(n, o) ? (n = ig(), bl = wd = Qr = null, Pi = !1, n) : null;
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
        return ug && o.locale !== "ko" ? null : o.data;
      default:
        return null;
    }
  }
  var IC = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function mg(n) {
    var o = n && n.nodeName && n.nodeName.toLowerCase();
    return o === "input" ? !!IC[n.type] : o === "textarea";
  }
  function gg(n, o, l, d) {
    ze(d), o = Pl(o, "onChange"), 0 < o.length && (l = new bd("onChange", "change", null, l, d), n.push({ event: l, listeners: o }));
  }
  var Ws = null, Us = null;
  function TC(n) {
    Dg(n, 0);
  }
  function Cl(n) {
    var o = Di(n);
    if (ue(o)) return n;
  }
  function DC(n, o) {
    if (n === "change") return o;
  }
  var yg = !1;
  if (u) {
    var Md;
    if (u) {
      var Nd = "oninput" in document;
      if (!Nd) {
        var vg = document.createElement("div");
        vg.setAttribute("oninput", "return;"), Nd = typeof vg.oninput == "function";
      }
      Md = Nd;
    } else Md = !1;
    yg = Md && (!document.documentMode || 9 < document.documentMode);
  }
  function xg() {
    Ws && (Ws.detachEvent("onpropertychange", wg), Us = Ws = null);
  }
  function wg(n) {
    if (n.propertyName === "value" && Cl(Us)) {
      var o = [];
      gg(o, Us, n, Ur(n)), In(TC, o);
    }
  }
  function AC(n, o, l) {
    n === "focusin" ? (xg(), Ws = o, Us = l, Ws.attachEvent("onpropertychange", wg)) : n === "focusout" && xg();
  }
  function zC(n) {
    if (n === "selectionchange" || n === "keyup" || n === "keydown") return Cl(Us);
  }
  function OC(n, o) {
    if (n === "click") return Cl(o);
  }
  function LC(n, o) {
    if (n === "input" || n === "change") return Cl(o);
  }
  function $C(n, o) {
    return n === o && (n !== 0 || 1 / n === 1 / o) || n !== n && o !== o;
  }
  var Tn = typeof Object.is == "function" ? Object.is : $C;
  function Ys(n, o) {
    if (Tn(n, o)) return !0;
    if (typeof n != "object" || n === null || typeof o != "object" || o === null) return !1;
    var l = Object.keys(n), d = Object.keys(o);
    if (l.length !== d.length) return !1;
    for (d = 0; d < l.length; d++) {
      var x = l[d];
      if (!p.call(o, x) || !Tn(n[x], o[x])) return !1;
    }
    return !0;
  }
  function bg(n) {
    for (; n && n.firstChild; ) n = n.firstChild;
    return n;
  }
  function kg(n, o) {
    var l = bg(n);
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
      l = bg(l);
    }
  }
  function _g(n, o) {
    return n && o ? n === o ? !0 : n && n.nodeType === 3 ? !1 : o && o.nodeType === 3 ? _g(n, o.parentNode) : "contains" in n ? n.contains(o) : n.compareDocumentPosition ? !!(n.compareDocumentPosition(o) & 16) : !1 : !1;
  }
  function Sg() {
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
  function Pd(n) {
    var o = n && n.nodeName && n.nodeName.toLowerCase();
    return o && (o === "input" && (n.type === "text" || n.type === "search" || n.type === "tel" || n.type === "url" || n.type === "password") || o === "textarea" || n.contentEditable === "true");
  }
  function FC(n) {
    var o = Sg(), l = n.focusedElem, d = n.selectionRange;
    if (o !== l && l && l.ownerDocument && _g(l.ownerDocument.documentElement, l)) {
      if (d !== null && Pd(l)) {
        if (o = d.start, n = d.end, n === void 0 && (n = o), "selectionStart" in l) l.selectionStart = o, l.selectionEnd = Math.min(n, l.value.length);
        else if (n = (o = l.ownerDocument || document) && o.defaultView || window, n.getSelection) {
          n = n.getSelection();
          var x = l.textContent.length, _ = Math.min(d.start, x);
          d = d.end === void 0 ? _ : Math.min(d.end, x), !n.extend && _ > d && (x = d, d = _, _ = x), x = kg(l, _);
          var P = kg(
            l,
            d
          );
          x && P && (n.rangeCount !== 1 || n.anchorNode !== x.node || n.anchorOffset !== x.offset || n.focusNode !== P.node || n.focusOffset !== P.offset) && (o = o.createRange(), o.setStart(x.node, x.offset), n.removeAllRanges(), _ > d ? (n.addRange(o), n.extend(P.node, P.offset)) : (o.setEnd(P.node, P.offset), n.addRange(o)));
        }
      }
      for (o = [], n = l; n = n.parentNode; ) n.nodeType === 1 && o.push({ element: n, left: n.scrollLeft, top: n.scrollTop });
      for (typeof l.focus == "function" && l.focus(), l = 0; l < o.length; l++) n = o[l], n.element.scrollLeft = n.left, n.element.scrollTop = n.top;
    }
  }
  var HC = u && "documentMode" in document && 11 >= document.documentMode, Ri = null, Rd = null, Gs = null, jd = !1;
  function Cg(n, o, l) {
    var d = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    jd || Ri == null || Ri !== ce(d) || (d = Ri, "selectionStart" in d && Pd(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Gs && Ys(Gs, d) || (Gs = d, d = Pl(Rd, "onSelect"), 0 < d.length && (o = new bd("onSelect", "select", null, o, l), n.push({ event: o, listeners: d }), o.target = Ri)));
  }
  function El(n, o) {
    var l = {};
    return l[n.toLowerCase()] = o.toLowerCase(), l["Webkit" + n] = "webkit" + o, l["Moz" + n] = "moz" + o, l;
  }
  var ji = { animationend: El("Animation", "AnimationEnd"), animationiteration: El("Animation", "AnimationIteration"), animationstart: El("Animation", "AnimationStart"), transitionend: El("Transition", "TransitionEnd") }, Id = {}, Eg = {};
  u && (Eg = document.createElement("div").style, "AnimationEvent" in window || (delete ji.animationend.animation, delete ji.animationiteration.animation, delete ji.animationstart.animation), "TransitionEvent" in window || delete ji.transitionend.transition);
  function Ml(n) {
    if (Id[n]) return Id[n];
    if (!ji[n]) return n;
    var o = ji[n], l;
    for (l in o) if (o.hasOwnProperty(l) && l in Eg) return Id[n] = o[l];
    return n;
  }
  var Mg = Ml("animationend"), Ng = Ml("animationiteration"), Pg = Ml("animationstart"), Rg = Ml("transitionend"), jg = /* @__PURE__ */ new Map(), Ig = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Zr(n, o) {
    jg.set(n, o), a(o, [n]);
  }
  for (var Td = 0; Td < Ig.length; Td++) {
    var Dd = Ig[Td], VC = Dd.toLowerCase(), BC = Dd[0].toUpperCase() + Dd.slice(1);
    Zr(VC, "on" + BC);
  }
  Zr(Mg, "onAnimationEnd"), Zr(Ng, "onAnimationIteration"), Zr(Pg, "onAnimationStart"), Zr("dblclick", "onDoubleClick"), Zr("focusin", "onFocus"), Zr("focusout", "onBlur"), Zr(Rg, "onTransitionEnd"), c("onMouseEnter", ["mouseout", "mouseover"]), c("onMouseLeave", ["mouseout", "mouseover"]), c("onPointerEnter", ["pointerout", "pointerover"]), c("onPointerLeave", ["pointerout", "pointerover"]), a("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), a("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), a("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), a("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), a("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), a("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Xs = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), WC = new Set("cancel close invalid load scroll toggle".split(" ").concat(Xs));
  function Tg(n, o, l) {
    var d = n.type || "unknown-event";
    n.currentTarget = l, id(d, o, void 0, n), n.currentTarget = null;
  }
  function Dg(n, o) {
    o = (o & 4) !== 0;
    for (var l = 0; l < n.length; l++) {
      var d = n[l], x = d.event;
      d = d.listeners;
      e: {
        var _ = void 0;
        if (o) for (var P = d.length - 1; 0 <= P; P--) {
          var B = d[P], G = B.instance, ae = B.currentTarget;
          if (B = B.listener, G !== _ && x.isPropagationStopped()) break e;
          Tg(x, B, ae), _ = G;
        }
        else for (P = 0; P < d.length; P++) {
          if (B = d[P], G = B.instance, ae = B.currentTarget, B = B.listener, G !== _ && x.isPropagationStopped()) break e;
          Tg(x, B, ae), _ = G;
        }
      }
    }
    if (bi) throw n = js, bi = !1, js = null, n;
  }
  function et(n, o) {
    var l = o[Vd];
    l === void 0 && (l = o[Vd] = /* @__PURE__ */ new Set());
    var d = n + "__bubble";
    l.has(d) || (Ag(o, n, 2, !1), l.add(d));
  }
  function Ad(n, o, l) {
    var d = 0;
    o && (d |= 4), Ag(l, n, d, o);
  }
  var Nl = "_reactListening" + Math.random().toString(36).slice(2);
  function qs(n) {
    if (!n[Nl]) {
      n[Nl] = !0, i.forEach(function(l) {
        l !== "selectionchange" && (WC.has(l) || Ad(l, !1, n), Ad(l, !0, n));
      });
      var o = n.nodeType === 9 ? n : n.ownerDocument;
      o === null || o[Nl] || (o[Nl] = !0, Ad("selectionchange", !1, o));
    }
  }
  function Ag(n, o, l, d) {
    switch (og(o)) {
      case 1:
        var x = oC;
        break;
      case 4:
        x = iC;
        break;
      default:
        x = vd;
    }
    l = x.bind(null, o, l, n), x = void 0, !jt || o !== "touchstart" && o !== "touchmove" && o !== "wheel" || (x = !0), d ? x !== void 0 ? n.addEventListener(o, l, { capture: !0, passive: x }) : n.addEventListener(o, l, !0) : x !== void 0 ? n.addEventListener(o, l, { passive: x }) : n.addEventListener(o, l, !1);
  }
  function zd(n, o, l, d, x) {
    var _ = d;
    if ((o & 1) === 0 && (o & 2) === 0 && d !== null) e: for (; ; ) {
      if (d === null) return;
      var P = d.tag;
      if (P === 3 || P === 4) {
        var B = d.stateNode.containerInfo;
        if (B === x || B.nodeType === 8 && B.parentNode === x) break;
        if (P === 4) for (P = d.return; P !== null; ) {
          var G = P.tag;
          if ((G === 3 || G === 4) && (G = P.stateNode.containerInfo, G === x || G.nodeType === 8 && G.parentNode === x)) return;
          P = P.return;
        }
        for (; B !== null; ) {
          if (P = Ao(B), P === null) return;
          if (G = P.tag, G === 5 || G === 6) {
            d = _ = P;
            continue e;
          }
          B = B.parentNode;
        }
      }
      d = d.return;
    }
    In(function() {
      var ae = _, me = Ur(l), ge = [];
      e: {
        var he = jg.get(n);
        if (he !== void 0) {
          var be = bd, Ce = n;
          switch (n) {
            case "keypress":
              if (kl(l) === 0) break e;
            case "keydown":
            case "keyup":
              be = wC;
              break;
            case "focusin":
              Ce = "focus", be = Sd;
              break;
            case "focusout":
              Ce = "blur", be = Sd;
              break;
            case "beforeblur":
            case "afterblur":
              be = Sd;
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
              be = ag;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              be = lC;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              be = _C;
              break;
            case Mg:
            case Ng:
            case Pg:
              be = dC;
              break;
            case Rg:
              be = CC;
              break;
            case "scroll":
              be = sC;
              break;
            case "wheel":
              be = MC;
              break;
            case "copy":
            case "cut":
            case "paste":
              be = pC;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              be = cg;
          }
          var Me = (o & 4) !== 0, ut = !Me && n === "scroll", ne = Me ? he !== null ? he + "Capture" : null : he;
          Me = [];
          for (var Z = ae, re; Z !== null; ) {
            re = Z;
            var ye = re.stateNode;
            if (re.tag === 5 && ye !== null && (re = ye, ne !== null && (ye = on(Z, ne), ye != null && Me.push(Ks(Z, ye, re)))), ut) break;
            Z = Z.return;
          }
          0 < Me.length && (he = new be(he, Ce, null, l, me), ge.push({ event: he, listeners: Me }));
        }
      }
      if ((o & 7) === 0) {
        e: {
          if (he = n === "mouseover" || n === "pointerover", be = n === "mouseout" || n === "pointerout", he && l !== Wr && (Ce = l.relatedTarget || l.fromElement) && (Ao(Ce) || Ce[yr])) break e;
          if ((be || he) && (he = me.window === me ? me : (he = me.ownerDocument) ? he.defaultView || he.parentWindow : window, be ? (Ce = l.relatedTarget || l.toElement, be = ae, Ce = Ce ? Ao(Ce) : null, Ce !== null && (ut = Qn(Ce), Ce !== ut || Ce.tag !== 5 && Ce.tag !== 6) && (Ce = null)) : (be = null, Ce = ae), be !== Ce)) {
            if (Me = ag, ye = "onMouseLeave", ne = "onMouseEnter", Z = "mouse", (n === "pointerout" || n === "pointerover") && (Me = cg, ye = "onPointerLeave", ne = "onPointerEnter", Z = "pointer"), ut = be == null ? he : Di(be), re = Ce == null ? he : Di(Ce), he = new Me(ye, Z + "leave", be, l, me), he.target = ut, he.relatedTarget = re, ye = null, Ao(me) === ae && (Me = new Me(ne, Z + "enter", Ce, l, me), Me.target = re, Me.relatedTarget = ut, ye = Me), ut = ye, be && Ce) t: {
              for (Me = be, ne = Ce, Z = 0, re = Me; re; re = Ii(re)) Z++;
              for (re = 0, ye = ne; ye; ye = Ii(ye)) re++;
              for (; 0 < Z - re; ) Me = Ii(Me), Z--;
              for (; 0 < re - Z; ) ne = Ii(ne), re--;
              for (; Z--; ) {
                if (Me === ne || ne !== null && Me === ne.alternate) break t;
                Me = Ii(Me), ne = Ii(ne);
              }
              Me = null;
            }
            else Me = null;
            be !== null && zg(ge, he, be, Me, !1), Ce !== null && ut !== null && zg(ge, ut, Ce, Me, !0);
          }
        }
        e: {
          if (he = ae ? Di(ae) : window, be = he.nodeName && he.nodeName.toLowerCase(), be === "select" || be === "input" && he.type === "file") var Ne = DC;
          else if (mg(he)) if (yg) Ne = LC;
          else {
            Ne = zC;
            var Te = AC;
          }
          else (be = he.nodeName) && be.toLowerCase() === "input" && (he.type === "checkbox" || he.type === "radio") && (Ne = OC);
          if (Ne && (Ne = Ne(n, ae))) {
            gg(ge, Ne, l, me);
            break e;
          }
          Te && Te(n, he, ae), n === "focusout" && (Te = he._wrapperState) && Te.controlled && he.type === "number" && Xe(he, "number", he.value);
        }
        switch (Te = ae ? Di(ae) : window, n) {
          case "focusin":
            (mg(Te) || Te.contentEditable === "true") && (Ri = Te, Rd = ae, Gs = null);
            break;
          case "focusout":
            Gs = Rd = Ri = null;
            break;
          case "mousedown":
            jd = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            jd = !1, Cg(ge, l, me);
            break;
          case "selectionchange":
            if (HC) break;
          case "keydown":
          case "keyup":
            Cg(ge, l, me);
        }
        var De;
        if (Ed) e: {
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
        else Pi ? pg(n, l) && (Ae = "onCompositionEnd") : n === "keydown" && l.keyCode === 229 && (Ae = "onCompositionStart");
        Ae && (ug && l.locale !== "ko" && (Pi || Ae !== "onCompositionStart" ? Ae === "onCompositionEnd" && Pi && (De = ig()) : (Qr = me, wd = "value" in Qr ? Qr.value : Qr.textContent, Pi = !0)), Te = Pl(ae, Ae), 0 < Te.length && (Ae = new lg(Ae, n, null, l, me), ge.push({ event: Ae, listeners: Te }), De ? Ae.data = De : (De = hg(l), De !== null && (Ae.data = De)))), (De = PC ? RC(n, l) : jC(n, l)) && (ae = Pl(ae, "onBeforeInput"), 0 < ae.length && (me = new lg("onBeforeInput", "beforeinput", null, l, me), ge.push({ event: me, listeners: ae }), me.data = De));
      }
      Dg(ge, o);
    });
  }
  function Ks(n, o, l) {
    return { instance: n, listener: o, currentTarget: l };
  }
  function Pl(n, o) {
    for (var l = o + "Capture", d = []; n !== null; ) {
      var x = n, _ = x.stateNode;
      x.tag === 5 && _ !== null && (x = _, _ = on(n, l), _ != null && d.unshift(Ks(n, _, x)), _ = on(n, o), _ != null && d.push(Ks(n, _, x))), n = n.return;
    }
    return d;
  }
  function Ii(n) {
    if (n === null) return null;
    do
      n = n.return;
    while (n && n.tag !== 5);
    return n || null;
  }
  function zg(n, o, l, d, x) {
    for (var _ = o._reactName, P = []; l !== null && l !== d; ) {
      var B = l, G = B.alternate, ae = B.stateNode;
      if (G !== null && G === d) break;
      B.tag === 5 && ae !== null && (B = ae, x ? (G = on(l, _), G != null && P.unshift(Ks(l, G, B))) : x || (G = on(l, _), G != null && P.push(Ks(l, G, B)))), l = l.return;
    }
    P.length !== 0 && n.push({ event: o, listeners: P });
  }
  var UC = /\r\n?/g, YC = /\u0000|\uFFFD/g;
  function Og(n) {
    return (typeof n == "string" ? n : "" + n).replace(UC, `
`).replace(YC, "");
  }
  function Rl(n, o, l) {
    if (o = Og(o), Og(n) !== o && l) throw Error(r(425));
  }
  function jl() {
  }
  var Od = null, Ld = null;
  function $d(n, o) {
    return n === "textarea" || n === "noscript" || typeof o.children == "string" || typeof o.children == "number" || typeof o.dangerouslySetInnerHTML == "object" && o.dangerouslySetInnerHTML !== null && o.dangerouslySetInnerHTML.__html != null;
  }
  var Fd = typeof setTimeout == "function" ? setTimeout : void 0, GC = typeof clearTimeout == "function" ? clearTimeout : void 0, Lg = typeof Promise == "function" ? Promise : void 0, XC = typeof queueMicrotask == "function" ? queueMicrotask : typeof Lg < "u" ? function(n) {
    return Lg.resolve(null).then(n).catch(qC);
  } : Fd;
  function qC(n) {
    setTimeout(function() {
      throw n;
    });
  }
  function Hd(n, o) {
    var l = o, d = 0;
    do {
      var x = l.nextSibling;
      if (n.removeChild(l), x && x.nodeType === 8) if (l = x.data, l === "/$") {
        if (d === 0) {
          n.removeChild(x), Fs(o);
          return;
        }
        d--;
      } else l !== "$" && l !== "$?" && l !== "$!" || d++;
      l = x;
    } while (l);
    Fs(o);
  }
  function Jr(n) {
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
  function $g(n) {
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
  var Ti = Math.random().toString(36).slice(2), Zn = "__reactFiber$" + Ti, Qs = "__reactProps$" + Ti, yr = "__reactContainer$" + Ti, Vd = "__reactEvents$" + Ti, KC = "__reactListeners$" + Ti, QC = "__reactHandles$" + Ti;
  function Ao(n) {
    var o = n[Zn];
    if (o) return o;
    for (var l = n.parentNode; l; ) {
      if (o = l[yr] || l[Zn]) {
        if (l = o.alternate, o.child !== null || l !== null && l.child !== null) for (n = $g(n); n !== null; ) {
          if (l = n[Zn]) return l;
          n = $g(n);
        }
        return o;
      }
      n = l, l = n.parentNode;
    }
    return null;
  }
  function Zs(n) {
    return n = n[Zn] || n[yr], !n || n.tag !== 5 && n.tag !== 6 && n.tag !== 13 && n.tag !== 3 ? null : n;
  }
  function Di(n) {
    if (n.tag === 5 || n.tag === 6) return n.stateNode;
    throw Error(r(33));
  }
  function Il(n) {
    return n[Qs] || null;
  }
  var Bd = [], Ai = -1;
  function eo(n) {
    return { current: n };
  }
  function tt(n) {
    0 > Ai || (n.current = Bd[Ai], Bd[Ai] = null, Ai--);
  }
  function Qe(n, o) {
    Ai++, Bd[Ai] = n.current, n.current = o;
  }
  var to = {}, Ot = eo(to), Gt = eo(!1), zo = to;
  function zi(n, o) {
    var l = n.type.contextTypes;
    if (!l) return to;
    var d = n.stateNode;
    if (d && d.__reactInternalMemoizedUnmaskedChildContext === o) return d.__reactInternalMemoizedMaskedChildContext;
    var x = {}, _;
    for (_ in l) x[_] = o[_];
    return d && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = o, n.__reactInternalMemoizedMaskedChildContext = x), x;
  }
  function Xt(n) {
    return n = n.childContextTypes, n != null;
  }
  function Tl() {
    tt(Gt), tt(Ot);
  }
  function Fg(n, o, l) {
    if (Ot.current !== to) throw Error(r(168));
    Qe(Ot, o), Qe(Gt, l);
  }
  function Hg(n, o, l) {
    var d = n.stateNode;
    if (o = o.childContextTypes, typeof d.getChildContext != "function") return l;
    d = d.getChildContext();
    for (var x in d) if (!(x in o)) throw Error(r(108, le(n) || "Unknown", x));
    return O({}, l, d);
  }
  function Dl(n) {
    return n = (n = n.stateNode) && n.__reactInternalMemoizedMergedChildContext || to, zo = Ot.current, Qe(Ot, n), Qe(Gt, Gt.current), !0;
  }
  function Vg(n, o, l) {
    var d = n.stateNode;
    if (!d) throw Error(r(169));
    l ? (n = Hg(n, o, zo), d.__reactInternalMemoizedMergedChildContext = n, tt(Gt), tt(Ot), Qe(Ot, n)) : tt(Gt), Qe(Gt, l);
  }
  var vr = null, Al = !1, Wd = !1;
  function Bg(n) {
    vr === null ? vr = [n] : vr.push(n);
  }
  function ZC(n) {
    Al = !0, Bg(n);
  }
  function no() {
    if (!Wd && vr !== null) {
      Wd = !0;
      var n = 0, o = Ge;
      try {
        var l = vr;
        for (Ge = 1; n < l.length; n++) {
          var d = l[n];
          do
            d = d(!0);
          while (d !== null);
        }
        vr = null, Al = !1;
      } catch (x) {
        throw vr !== null && (vr = vr.slice(n + 1)), ul(Ds, no), x;
      } finally {
        Ge = o, Wd = !1;
      }
    }
    return null;
  }
  var Oi = [], Li = 0, zl = null, Ol = 0, vn = [], xn = 0, Oo = null, xr = 1, wr = "";
  function Lo(n, o) {
    Oi[Li++] = Ol, Oi[Li++] = zl, zl = n, Ol = o;
  }
  function Wg(n, o, l) {
    vn[xn++] = xr, vn[xn++] = wr, vn[xn++] = Oo, Oo = n;
    var d = xr;
    n = wr;
    var x = 32 - an(d) - 1;
    d &= ~(1 << x), l += 1;
    var _ = 32 - an(o) + x;
    if (30 < _) {
      var P = x - x % 5;
      _ = (d & (1 << P) - 1).toString(32), d >>= P, x -= P, xr = 1 << 32 - an(o) + x | l << x | d, wr = _ + n;
    } else xr = 1 << _ | l << x | d, wr = n;
  }
  function Ud(n) {
    n.return !== null && (Lo(n, 1), Wg(n, 1, 0));
  }
  function Yd(n) {
    for (; n === zl; ) zl = Oi[--Li], Oi[Li] = null, Ol = Oi[--Li], Oi[Li] = null;
    for (; n === Oo; ) Oo = vn[--xn], vn[xn] = null, wr = vn[--xn], vn[xn] = null, xr = vn[--xn], vn[xn] = null;
  }
  var cn = null, un = null, ot = !1, Dn = null;
  function Ug(n, o) {
    var l = _n(5, null, null, 0);
    l.elementType = "DELETED", l.stateNode = o, l.return = n, o = n.deletions, o === null ? (n.deletions = [l], n.flags |= 16) : o.push(l);
  }
  function Yg(n, o) {
    switch (n.tag) {
      case 5:
        var l = n.type;
        return o = o.nodeType !== 1 || l.toLowerCase() !== o.nodeName.toLowerCase() ? null : o, o !== null ? (n.stateNode = o, cn = n, un = Jr(o.firstChild), !0) : !1;
      case 6:
        return o = n.pendingProps === "" || o.nodeType !== 3 ? null : o, o !== null ? (n.stateNode = o, cn = n, un = null, !0) : !1;
      case 13:
        return o = o.nodeType !== 8 ? null : o, o !== null ? (l = Oo !== null ? { id: xr, overflow: wr } : null, n.memoizedState = { dehydrated: o, treeContext: l, retryLane: 1073741824 }, l = _n(18, null, null, 0), l.stateNode = o, l.return = n, n.child = l, cn = n, un = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Gd(n) {
    return (n.mode & 1) !== 0 && (n.flags & 128) === 0;
  }
  function Xd(n) {
    if (ot) {
      var o = un;
      if (o) {
        var l = o;
        if (!Yg(n, o)) {
          if (Gd(n)) throw Error(r(418));
          o = Jr(l.nextSibling);
          var d = cn;
          o && Yg(n, o) ? Ug(d, l) : (n.flags = n.flags & -4097 | 2, ot = !1, cn = n);
        }
      } else {
        if (Gd(n)) throw Error(r(418));
        n.flags = n.flags & -4097 | 2, ot = !1, cn = n;
      }
    }
  }
  function Gg(n) {
    for (n = n.return; n !== null && n.tag !== 5 && n.tag !== 3 && n.tag !== 13; ) n = n.return;
    cn = n;
  }
  function Ll(n) {
    if (n !== cn) return !1;
    if (!ot) return Gg(n), ot = !0, !1;
    var o;
    if ((o = n.tag !== 3) && !(o = n.tag !== 5) && (o = n.type, o = o !== "head" && o !== "body" && !$d(n.type, n.memoizedProps)), o && (o = un)) {
      if (Gd(n)) throw Xg(), Error(r(418));
      for (; o; ) Ug(n, o), o = Jr(o.nextSibling);
    }
    if (Gg(n), n.tag === 13) {
      if (n = n.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(r(317));
      e: {
        for (n = n.nextSibling, o = 0; n; ) {
          if (n.nodeType === 8) {
            var l = n.data;
            if (l === "/$") {
              if (o === 0) {
                un = Jr(n.nextSibling);
                break e;
              }
              o--;
            } else l !== "$" && l !== "$!" && l !== "$?" || o++;
          }
          n = n.nextSibling;
        }
        un = null;
      }
    } else un = cn ? Jr(n.stateNode.nextSibling) : null;
    return !0;
  }
  function Xg() {
    for (var n = un; n; ) n = Jr(n.nextSibling);
  }
  function $i() {
    un = cn = null, ot = !1;
  }
  function qd(n) {
    Dn === null ? Dn = [n] : Dn.push(n);
  }
  var JC = M.ReactCurrentBatchConfig;
  function Js(n, o, l) {
    if (n = l.ref, n !== null && typeof n != "function" && typeof n != "object") {
      if (l._owner) {
        if (l = l._owner, l) {
          if (l.tag !== 1) throw Error(r(309));
          var d = l.stateNode;
        }
        if (!d) throw Error(r(147, n));
        var x = d, _ = "" + n;
        return o !== null && o.ref !== null && typeof o.ref == "function" && o.ref._stringRef === _ ? o.ref : (o = function(P) {
          var B = x.refs;
          P === null ? delete B[_] : B[_] = P;
        }, o._stringRef = _, o);
      }
      if (typeof n != "string") throw Error(r(284));
      if (!l._owner) throw Error(r(290, n));
    }
    return n;
  }
  function $l(n, o) {
    throw n = Object.prototype.toString.call(o), Error(r(31, n === "[object Object]" ? "object with keys {" + Object.keys(o).join(", ") + "}" : n));
  }
  function qg(n) {
    var o = n._init;
    return o(n._payload);
  }
  function Kg(n) {
    function o(ne, Z) {
      if (n) {
        var re = ne.deletions;
        re === null ? (ne.deletions = [Z], ne.flags |= 16) : re.push(Z);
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
    function x(ne, Z) {
      return ne = uo(ne, Z), ne.index = 0, ne.sibling = null, ne;
    }
    function _(ne, Z, re) {
      return ne.index = re, n ? (re = ne.alternate, re !== null ? (re = re.index, re < Z ? (ne.flags |= 2, Z) : re) : (ne.flags |= 2, Z)) : (ne.flags |= 1048576, Z);
    }
    function P(ne) {
      return n && ne.alternate === null && (ne.flags |= 2), ne;
    }
    function B(ne, Z, re, ye) {
      return Z === null || Z.tag !== 6 ? (Z = Hf(re, ne.mode, ye), Z.return = ne, Z) : (Z = x(Z, re), Z.return = ne, Z);
    }
    function G(ne, Z, re, ye) {
      var Ne = re.type;
      return Ne === z ? me(ne, Z, re.props.children, ye, re.key) : Z !== null && (Z.elementType === Ne || typeof Ne == "object" && Ne !== null && Ne.$$typeof === V && qg(Ne) === Z.type) ? (ye = x(Z, re.props), ye.ref = Js(ne, Z, re), ye.return = ne, ye) : (ye = cc(re.type, re.key, re.props, null, ne.mode, ye), ye.ref = Js(ne, Z, re), ye.return = ne, ye);
    }
    function ae(ne, Z, re, ye) {
      return Z === null || Z.tag !== 4 || Z.stateNode.containerInfo !== re.containerInfo || Z.stateNode.implementation !== re.implementation ? (Z = Vf(re, ne.mode, ye), Z.return = ne, Z) : (Z = x(Z, re.children || []), Z.return = ne, Z);
    }
    function me(ne, Z, re, ye, Ne) {
      return Z === null || Z.tag !== 7 ? (Z = Yo(re, ne.mode, ye, Ne), Z.return = ne, Z) : (Z = x(Z, re), Z.return = ne, Z);
    }
    function ge(ne, Z, re) {
      if (typeof Z == "string" && Z !== "" || typeof Z == "number") return Z = Hf("" + Z, ne.mode, re), Z.return = ne, Z;
      if (typeof Z == "object" && Z !== null) {
        switch (Z.$$typeof) {
          case D:
            return re = cc(Z.type, Z.key, Z.props, null, ne.mode, re), re.ref = Js(ne, null, Z), re.return = ne, re;
          case R:
            return Z = Vf(Z, ne.mode, re), Z.return = ne, Z;
          case V:
            var ye = Z._init;
            return ge(ne, ye(Z._payload), re);
        }
        if (rt(Z) || $(Z)) return Z = Yo(Z, ne.mode, re, null), Z.return = ne, Z;
        $l(ne, Z);
      }
      return null;
    }
    function he(ne, Z, re, ye) {
      var Ne = Z !== null ? Z.key : null;
      if (typeof re == "string" && re !== "" || typeof re == "number") return Ne !== null ? null : B(ne, Z, "" + re, ye);
      if (typeof re == "object" && re !== null) {
        switch (re.$$typeof) {
          case D:
            return re.key === Ne ? G(ne, Z, re, ye) : null;
          case R:
            return re.key === Ne ? ae(ne, Z, re, ye) : null;
          case V:
            return Ne = re._init, he(
              ne,
              Z,
              Ne(re._payload),
              ye
            );
        }
        if (rt(re) || $(re)) return Ne !== null ? null : me(ne, Z, re, ye, null);
        $l(ne, re);
      }
      return null;
    }
    function be(ne, Z, re, ye, Ne) {
      if (typeof ye == "string" && ye !== "" || typeof ye == "number") return ne = ne.get(re) || null, B(Z, ne, "" + ye, Ne);
      if (typeof ye == "object" && ye !== null) {
        switch (ye.$$typeof) {
          case D:
            return ne = ne.get(ye.key === null ? re : ye.key) || null, G(Z, ne, ye, Ne);
          case R:
            return ne = ne.get(ye.key === null ? re : ye.key) || null, ae(Z, ne, ye, Ne);
          case V:
            var Te = ye._init;
            return be(ne, Z, re, Te(ye._payload), Ne);
        }
        if (rt(ye) || $(ye)) return ne = ne.get(re) || null, me(Z, ne, ye, Ne, null);
        $l(Z, ye);
      }
      return null;
    }
    function Ce(ne, Z, re, ye) {
      for (var Ne = null, Te = null, De = Z, Ae = Z = 0, Mt = null; De !== null && Ae < re.length; Ae++) {
        De.index > Ae ? (Mt = De, De = null) : Mt = De.sibling;
        var Ye = he(ne, De, re[Ae], ye);
        if (Ye === null) {
          De === null && (De = Mt);
          break;
        }
        n && De && Ye.alternate === null && o(ne, De), Z = _(Ye, Z, Ae), Te === null ? Ne = Ye : Te.sibling = Ye, Te = Ye, De = Mt;
      }
      if (Ae === re.length) return l(ne, De), ot && Lo(ne, Ae), Ne;
      if (De === null) {
        for (; Ae < re.length; Ae++) De = ge(ne, re[Ae], ye), De !== null && (Z = _(De, Z, Ae), Te === null ? Ne = De : Te.sibling = De, Te = De);
        return ot && Lo(ne, Ae), Ne;
      }
      for (De = d(ne, De); Ae < re.length; Ae++) Mt = be(De, ne, Ae, re[Ae], ye), Mt !== null && (n && Mt.alternate !== null && De.delete(Mt.key === null ? Ae : Mt.key), Z = _(Mt, Z, Ae), Te === null ? Ne = Mt : Te.sibling = Mt, Te = Mt);
      return n && De.forEach(function(fo) {
        return o(ne, fo);
      }), ot && Lo(ne, Ae), Ne;
    }
    function Me(ne, Z, re, ye) {
      var Ne = $(re);
      if (typeof Ne != "function") throw Error(r(150));
      if (re = Ne.call(re), re == null) throw Error(r(151));
      for (var Te = Ne = null, De = Z, Ae = Z = 0, Mt = null, Ye = re.next(); De !== null && !Ye.done; Ae++, Ye = re.next()) {
        De.index > Ae ? (Mt = De, De = null) : Mt = De.sibling;
        var fo = he(ne, De, Ye.value, ye);
        if (fo === null) {
          De === null && (De = Mt);
          break;
        }
        n && De && fo.alternate === null && o(ne, De), Z = _(fo, Z, Ae), Te === null ? Ne = fo : Te.sibling = fo, Te = fo, De = Mt;
      }
      if (Ye.done) return l(
        ne,
        De
      ), ot && Lo(ne, Ae), Ne;
      if (De === null) {
        for (; !Ye.done; Ae++, Ye = re.next()) Ye = ge(ne, Ye.value, ye), Ye !== null && (Z = _(Ye, Z, Ae), Te === null ? Ne = Ye : Te.sibling = Ye, Te = Ye);
        return ot && Lo(ne, Ae), Ne;
      }
      for (De = d(ne, De); !Ye.done; Ae++, Ye = re.next()) Ye = be(De, ne, Ae, Ye.value, ye), Ye !== null && (n && Ye.alternate !== null && De.delete(Ye.key === null ? Ae : Ye.key), Z = _(Ye, Z, Ae), Te === null ? Ne = Ye : Te.sibling = Ye, Te = Ye);
      return n && De.forEach(function(IE) {
        return o(ne, IE);
      }), ot && Lo(ne, Ae), Ne;
    }
    function ut(ne, Z, re, ye) {
      if (typeof re == "object" && re !== null && re.type === z && re.key === null && (re = re.props.children), typeof re == "object" && re !== null) {
        switch (re.$$typeof) {
          case D:
            e: {
              for (var Ne = re.key, Te = Z; Te !== null; ) {
                if (Te.key === Ne) {
                  if (Ne = re.type, Ne === z) {
                    if (Te.tag === 7) {
                      l(ne, Te.sibling), Z = x(Te, re.props.children), Z.return = ne, ne = Z;
                      break e;
                    }
                  } else if (Te.elementType === Ne || typeof Ne == "object" && Ne !== null && Ne.$$typeof === V && qg(Ne) === Te.type) {
                    l(ne, Te.sibling), Z = x(Te, re.props), Z.ref = Js(ne, Te, re), Z.return = ne, ne = Z;
                    break e;
                  }
                  l(ne, Te);
                  break;
                } else o(ne, Te);
                Te = Te.sibling;
              }
              re.type === z ? (Z = Yo(re.props.children, ne.mode, ye, re.key), Z.return = ne, ne = Z) : (ye = cc(re.type, re.key, re.props, null, ne.mode, ye), ye.ref = Js(ne, Z, re), ye.return = ne, ne = ye);
            }
            return P(ne);
          case R:
            e: {
              for (Te = re.key; Z !== null; ) {
                if (Z.key === Te) if (Z.tag === 4 && Z.stateNode.containerInfo === re.containerInfo && Z.stateNode.implementation === re.implementation) {
                  l(ne, Z.sibling), Z = x(Z, re.children || []), Z.return = ne, ne = Z;
                  break e;
                } else {
                  l(ne, Z);
                  break;
                }
                else o(ne, Z);
                Z = Z.sibling;
              }
              Z = Vf(re, ne.mode, ye), Z.return = ne, ne = Z;
            }
            return P(ne);
          case V:
            return Te = re._init, ut(ne, Z, Te(re._payload), ye);
        }
        if (rt(re)) return Ce(ne, Z, re, ye);
        if ($(re)) return Me(ne, Z, re, ye);
        $l(ne, re);
      }
      return typeof re == "string" && re !== "" || typeof re == "number" ? (re = "" + re, Z !== null && Z.tag === 6 ? (l(ne, Z.sibling), Z = x(Z, re), Z.return = ne, ne = Z) : (l(ne, Z), Z = Hf(re, ne.mode, ye), Z.return = ne, ne = Z), P(ne)) : l(ne, Z);
    }
    return ut;
  }
  var Fi = Kg(!0), Qg = Kg(!1), Fl = eo(null), Hl = null, Hi = null, Kd = null;
  function Qd() {
    Kd = Hi = Hl = null;
  }
  function Zd(n) {
    var o = Fl.current;
    tt(Fl), n._currentValue = o;
  }
  function Jd(n, o, l) {
    for (; n !== null; ) {
      var d = n.alternate;
      if ((n.childLanes & o) !== o ? (n.childLanes |= o, d !== null && (d.childLanes |= o)) : d !== null && (d.childLanes & o) !== o && (d.childLanes |= o), n === l) break;
      n = n.return;
    }
  }
  function Vi(n, o) {
    Hl = n, Kd = Hi = null, n = n.dependencies, n !== null && n.firstContext !== null && ((n.lanes & o) !== 0 && (qt = !0), n.firstContext = null);
  }
  function wn(n) {
    var o = n._currentValue;
    if (Kd !== n) if (n = { context: n, memoizedValue: o, next: null }, Hi === null) {
      if (Hl === null) throw Error(r(308));
      Hi = n, Hl.dependencies = { lanes: 0, firstContext: n };
    } else Hi = Hi.next = n;
    return o;
  }
  var $o = null;
  function ef(n) {
    $o === null ? $o = [n] : $o.push(n);
  }
  function Zg(n, o, l, d) {
    var x = o.interleaved;
    return x === null ? (l.next = l, ef(o)) : (l.next = x.next, x.next = l), o.interleaved = l, br(n, d);
  }
  function br(n, o) {
    n.lanes |= o;
    var l = n.alternate;
    for (l !== null && (l.lanes |= o), l = n, n = n.return; n !== null; ) n.childLanes |= o, l = n.alternate, l !== null && (l.childLanes |= o), l = n, n = n.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var ro = !1;
  function tf(n) {
    n.updateQueue = { baseState: n.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Jg(n, o) {
    n = n.updateQueue, o.updateQueue === n && (o.updateQueue = { baseState: n.baseState, firstBaseUpdate: n.firstBaseUpdate, lastBaseUpdate: n.lastBaseUpdate, shared: n.shared, effects: n.effects });
  }
  function kr(n, o) {
    return { eventTime: n, lane: o, tag: 0, payload: null, callback: null, next: null };
  }
  function oo(n, o, l) {
    var d = n.updateQueue;
    if (d === null) return null;
    if (d = d.shared, (We & 2) !== 0) {
      var x = d.pending;
      return x === null ? o.next = o : (o.next = x.next, x.next = o), d.pending = o, br(n, l);
    }
    return x = d.interleaved, x === null ? (o.next = o, ef(d)) : (o.next = x.next, x.next = o), d.interleaved = o, br(n, l);
  }
  function Vl(n, o, l) {
    if (o = o.updateQueue, o !== null && (o = o.shared, (l & 4194240) !== 0)) {
      var d = o.lanes;
      d &= n.pendingLanes, l |= d, o.lanes = l, Ei(n, l);
    }
  }
  function e0(n, o) {
    var l = n.updateQueue, d = n.alternate;
    if (d !== null && (d = d.updateQueue, l === d)) {
      var x = null, _ = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var P = { eventTime: l.eventTime, lane: l.lane, tag: l.tag, payload: l.payload, callback: l.callback, next: null };
          _ === null ? x = _ = P : _ = _.next = P, l = l.next;
        } while (l !== null);
        _ === null ? x = _ = o : _ = _.next = o;
      } else x = _ = o;
      l = { baseState: d.baseState, firstBaseUpdate: x, lastBaseUpdate: _, shared: d.shared, effects: d.effects }, n.updateQueue = l;
      return;
    }
    n = l.lastBaseUpdate, n === null ? l.firstBaseUpdate = o : n.next = o, l.lastBaseUpdate = o;
  }
  function Bl(n, o, l, d) {
    var x = n.updateQueue;
    ro = !1;
    var _ = x.firstBaseUpdate, P = x.lastBaseUpdate, B = x.shared.pending;
    if (B !== null) {
      x.shared.pending = null;
      var G = B, ae = G.next;
      G.next = null, P === null ? _ = ae : P.next = ae, P = G;
      var me = n.alternate;
      me !== null && (me = me.updateQueue, B = me.lastBaseUpdate, B !== P && (B === null ? me.firstBaseUpdate = ae : B.next = ae, me.lastBaseUpdate = G));
    }
    if (_ !== null) {
      var ge = x.baseState;
      P = 0, me = ae = G = null, B = _;
      do {
        var he = B.lane, be = B.eventTime;
        if ((d & he) === he) {
          me !== null && (me = me.next = {
            eventTime: be,
            lane: 0,
            tag: B.tag,
            payload: B.payload,
            callback: B.callback,
            next: null
          });
          e: {
            var Ce = n, Me = B;
            switch (he = o, be = l, Me.tag) {
              case 1:
                if (Ce = Me.payload, typeof Ce == "function") {
                  ge = Ce.call(be, ge, he);
                  break e;
                }
                ge = Ce;
                break e;
              case 3:
                Ce.flags = Ce.flags & -65537 | 128;
              case 0:
                if (Ce = Me.payload, he = typeof Ce == "function" ? Ce.call(be, ge, he) : Ce, he == null) break e;
                ge = O({}, ge, he);
                break e;
              case 2:
                ro = !0;
            }
          }
          B.callback !== null && B.lane !== 0 && (n.flags |= 64, he = x.effects, he === null ? x.effects = [B] : he.push(B));
        } else be = { eventTime: be, lane: he, tag: B.tag, payload: B.payload, callback: B.callback, next: null }, me === null ? (ae = me = be, G = ge) : me = me.next = be, P |= he;
        if (B = B.next, B === null) {
          if (B = x.shared.pending, B === null) break;
          he = B, B = he.next, he.next = null, x.lastBaseUpdate = he, x.shared.pending = null;
        }
      } while (!0);
      if (me === null && (G = ge), x.baseState = G, x.firstBaseUpdate = ae, x.lastBaseUpdate = me, o = x.shared.interleaved, o !== null) {
        x = o;
        do
          P |= x.lane, x = x.next;
        while (x !== o);
      } else _ === null && (x.shared.lanes = 0);
      Vo |= P, n.lanes = P, n.memoizedState = ge;
    }
  }
  function t0(n, o, l) {
    if (n = o.effects, o.effects = null, n !== null) for (o = 0; o < n.length; o++) {
      var d = n[o], x = d.callback;
      if (x !== null) {
        if (d.callback = null, d = l, typeof x != "function") throw Error(r(191, x));
        x.call(d);
      }
    }
  }
  var ea = {}, Jn = eo(ea), ta = eo(ea), na = eo(ea);
  function Fo(n) {
    if (n === ea) throw Error(r(174));
    return n;
  }
  function nf(n, o) {
    switch (Qe(na, o), Qe(ta, n), Qe(Jn, ea), n = o.nodeType, n) {
      case 9:
      case 11:
        o = (o = o.documentElement) ? o.namespaceURI : zt(null, "");
        break;
      default:
        n = n === 8 ? o.parentNode : o, o = n.namespaceURI || null, n = n.tagName, o = zt(o, n);
    }
    tt(Jn), Qe(Jn, o);
  }
  function Bi() {
    tt(Jn), tt(ta), tt(na);
  }
  function n0(n) {
    Fo(na.current);
    var o = Fo(Jn.current), l = zt(o, n.type);
    o !== l && (Qe(ta, n), Qe(Jn, l));
  }
  function rf(n) {
    ta.current === n && (tt(Jn), tt(ta));
  }
  var st = eo(0);
  function Wl(n) {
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
  var of = [];
  function sf() {
    for (var n = 0; n < of.length; n++) of[n]._workInProgressVersionPrimary = null;
    of.length = 0;
  }
  var Ul = M.ReactCurrentDispatcher, af = M.ReactCurrentBatchConfig, Ho = 0, at = null, yt = null, Ct = null, Yl = !1, ra = !1, oa = 0, eE = 0;
  function Lt() {
    throw Error(r(321));
  }
  function lf(n, o) {
    if (o === null) return !1;
    for (var l = 0; l < o.length && l < n.length; l++) if (!Tn(n[l], o[l])) return !1;
    return !0;
  }
  function cf(n, o, l, d, x, _) {
    if (Ho = _, at = o, o.memoizedState = null, o.updateQueue = null, o.lanes = 0, Ul.current = n === null || n.memoizedState === null ? oE : iE, n = l(d, x), ra) {
      _ = 0;
      do {
        if (ra = !1, oa = 0, 25 <= _) throw Error(r(301));
        _ += 1, Ct = yt = null, o.updateQueue = null, Ul.current = sE, n = l(d, x);
      } while (ra);
    }
    if (Ul.current = ql, o = yt !== null && yt.next !== null, Ho = 0, Ct = yt = at = null, Yl = !1, o) throw Error(r(300));
    return n;
  }
  function uf() {
    var n = oa !== 0;
    return oa = 0, n;
  }
  function er() {
    var n = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Ct === null ? at.memoizedState = Ct = n : Ct = Ct.next = n, Ct;
  }
  function bn() {
    if (yt === null) {
      var n = at.alternate;
      n = n !== null ? n.memoizedState : null;
    } else n = yt.next;
    var o = Ct === null ? at.memoizedState : Ct.next;
    if (o !== null) Ct = o, yt = n;
    else {
      if (n === null) throw Error(r(310));
      yt = n, n = { memoizedState: yt.memoizedState, baseState: yt.baseState, baseQueue: yt.baseQueue, queue: yt.queue, next: null }, Ct === null ? at.memoizedState = Ct = n : Ct = Ct.next = n;
    }
    return Ct;
  }
  function ia(n, o) {
    return typeof o == "function" ? o(n) : o;
  }
  function df(n) {
    var o = bn(), l = o.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = n;
    var d = yt, x = d.baseQueue, _ = l.pending;
    if (_ !== null) {
      if (x !== null) {
        var P = x.next;
        x.next = _.next, _.next = P;
      }
      d.baseQueue = x = _, l.pending = null;
    }
    if (x !== null) {
      _ = x.next, d = d.baseState;
      var B = P = null, G = null, ae = _;
      do {
        var me = ae.lane;
        if ((Ho & me) === me) G !== null && (G = G.next = { lane: 0, action: ae.action, hasEagerState: ae.hasEagerState, eagerState: ae.eagerState, next: null }), d = ae.hasEagerState ? ae.eagerState : n(d, ae.action);
        else {
          var ge = {
            lane: me,
            action: ae.action,
            hasEagerState: ae.hasEagerState,
            eagerState: ae.eagerState,
            next: null
          };
          G === null ? (B = G = ge, P = d) : G = G.next = ge, at.lanes |= me, Vo |= me;
        }
        ae = ae.next;
      } while (ae !== null && ae !== _);
      G === null ? P = d : G.next = B, Tn(d, o.memoizedState) || (qt = !0), o.memoizedState = d, o.baseState = P, o.baseQueue = G, l.lastRenderedState = d;
    }
    if (n = l.interleaved, n !== null) {
      x = n;
      do
        _ = x.lane, at.lanes |= _, Vo |= _, x = x.next;
      while (x !== n);
    } else x === null && (l.lanes = 0);
    return [o.memoizedState, l.dispatch];
  }
  function ff(n) {
    var o = bn(), l = o.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = n;
    var d = l.dispatch, x = l.pending, _ = o.memoizedState;
    if (x !== null) {
      l.pending = null;
      var P = x = x.next;
      do
        _ = n(_, P.action), P = P.next;
      while (P !== x);
      Tn(_, o.memoizedState) || (qt = !0), o.memoizedState = _, o.baseQueue === null && (o.baseState = _), l.lastRenderedState = _;
    }
    return [_, d];
  }
  function r0() {
  }
  function o0(n, o) {
    var l = at, d = bn(), x = o(), _ = !Tn(d.memoizedState, x);
    if (_ && (d.memoizedState = x, qt = !0), d = d.queue, pf(a0.bind(null, l, d, n), [n]), d.getSnapshot !== o || _ || Ct !== null && Ct.memoizedState.tag & 1) {
      if (l.flags |= 2048, sa(9, s0.bind(null, l, d, x, o), void 0, null), Et === null) throw Error(r(349));
      (Ho & 30) !== 0 || i0(l, o, x);
    }
    return x;
  }
  function i0(n, o, l) {
    n.flags |= 16384, n = { getSnapshot: o, value: l }, o = at.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, at.updateQueue = o, o.stores = [n]) : (l = o.stores, l === null ? o.stores = [n] : l.push(n));
  }
  function s0(n, o, l, d) {
    o.value = l, o.getSnapshot = d, l0(o) && c0(n);
  }
  function a0(n, o, l) {
    return l(function() {
      l0(o) && c0(n);
    });
  }
  function l0(n) {
    var o = n.getSnapshot;
    n = n.value;
    try {
      var l = o();
      return !Tn(n, l);
    } catch {
      return !0;
    }
  }
  function c0(n) {
    var o = br(n, 1);
    o !== null && Ln(o, n, 1, -1);
  }
  function u0(n) {
    var o = er();
    return typeof n == "function" && (n = n()), o.memoizedState = o.baseState = n, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: ia, lastRenderedState: n }, o.queue = n, n = n.dispatch = rE.bind(null, at, n), [o.memoizedState, n];
  }
  function sa(n, o, l, d) {
    return n = { tag: n, create: o, destroy: l, deps: d, next: null }, o = at.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, at.updateQueue = o, o.lastEffect = n.next = n) : (l = o.lastEffect, l === null ? o.lastEffect = n.next = n : (d = l.next, l.next = n, n.next = d, o.lastEffect = n)), n;
  }
  function d0() {
    return bn().memoizedState;
  }
  function Gl(n, o, l, d) {
    var x = er();
    at.flags |= n, x.memoizedState = sa(1 | o, l, void 0, d === void 0 ? null : d);
  }
  function Xl(n, o, l, d) {
    var x = bn();
    d = d === void 0 ? null : d;
    var _ = void 0;
    if (yt !== null) {
      var P = yt.memoizedState;
      if (_ = P.destroy, d !== null && lf(d, P.deps)) {
        x.memoizedState = sa(o, l, _, d);
        return;
      }
    }
    at.flags |= n, x.memoizedState = sa(1 | o, l, _, d);
  }
  function f0(n, o) {
    return Gl(8390656, 8, n, o);
  }
  function pf(n, o) {
    return Xl(2048, 8, n, o);
  }
  function p0(n, o) {
    return Xl(4, 2, n, o);
  }
  function h0(n, o) {
    return Xl(4, 4, n, o);
  }
  function m0(n, o) {
    if (typeof o == "function") return n = n(), o(n), function() {
      o(null);
    };
    if (o != null) return n = n(), o.current = n, function() {
      o.current = null;
    };
  }
  function g0(n, o, l) {
    return l = l != null ? l.concat([n]) : null, Xl(4, 4, m0.bind(null, o, n), l);
  }
  function hf() {
  }
  function y0(n, o) {
    var l = bn();
    o = o === void 0 ? null : o;
    var d = l.memoizedState;
    return d !== null && o !== null && lf(o, d[1]) ? d[0] : (l.memoizedState = [n, o], n);
  }
  function v0(n, o) {
    var l = bn();
    o = o === void 0 ? null : o;
    var d = l.memoizedState;
    return d !== null && o !== null && lf(o, d[1]) ? d[0] : (n = n(), l.memoizedState = [n, o], n);
  }
  function x0(n, o, l) {
    return (Ho & 21) === 0 ? (n.baseState && (n.baseState = !1, qt = !0), n.memoizedState = l) : (Tn(l, o) || (l = gl(), at.lanes |= l, Vo |= l, n.baseState = !0), o);
  }
  function tE(n, o) {
    var l = Ge;
    Ge = l !== 0 && 4 > l ? l : 4, n(!0);
    var d = af.transition;
    af.transition = {};
    try {
      n(!1), o();
    } finally {
      Ge = l, af.transition = d;
    }
  }
  function w0() {
    return bn().memoizedState;
  }
  function nE(n, o, l) {
    var d = lo(n);
    if (l = { lane: d, action: l, hasEagerState: !1, eagerState: null, next: null }, b0(n)) k0(o, l);
    else if (l = Zg(n, o, l, d), l !== null) {
      var x = Ut();
      Ln(l, n, d, x), _0(l, o, d);
    }
  }
  function rE(n, o, l) {
    var d = lo(n), x = { lane: d, action: l, hasEagerState: !1, eagerState: null, next: null };
    if (b0(n)) k0(o, x);
    else {
      var _ = n.alternate;
      if (n.lanes === 0 && (_ === null || _.lanes === 0) && (_ = o.lastRenderedReducer, _ !== null)) try {
        var P = o.lastRenderedState, B = _(P, l);
        if (x.hasEagerState = !0, x.eagerState = B, Tn(B, P)) {
          var G = o.interleaved;
          G === null ? (x.next = x, ef(o)) : (x.next = G.next, G.next = x), o.interleaved = x;
          return;
        }
      } catch {
      } finally {
      }
      l = Zg(n, o, x, d), l !== null && (x = Ut(), Ln(l, n, d, x), _0(l, o, d));
    }
  }
  function b0(n) {
    var o = n.alternate;
    return n === at || o !== null && o === at;
  }
  function k0(n, o) {
    ra = Yl = !0;
    var l = n.pending;
    l === null ? o.next = o : (o.next = l.next, l.next = o), n.pending = o;
  }
  function _0(n, o, l) {
    if ((l & 4194240) !== 0) {
      var d = o.lanes;
      d &= n.pendingLanes, l |= d, o.lanes = l, Ei(n, l);
    }
  }
  var ql = { readContext: wn, useCallback: Lt, useContext: Lt, useEffect: Lt, useImperativeHandle: Lt, useInsertionEffect: Lt, useLayoutEffect: Lt, useMemo: Lt, useReducer: Lt, useRef: Lt, useState: Lt, useDebugValue: Lt, useDeferredValue: Lt, useTransition: Lt, useMutableSource: Lt, useSyncExternalStore: Lt, useId: Lt, unstable_isNewReconciler: !1 }, oE = { readContext: wn, useCallback: function(n, o) {
    return er().memoizedState = [n, o === void 0 ? null : o], n;
  }, useContext: wn, useEffect: f0, useImperativeHandle: function(n, o, l) {
    return l = l != null ? l.concat([n]) : null, Gl(
      4194308,
      4,
      m0.bind(null, o, n),
      l
    );
  }, useLayoutEffect: function(n, o) {
    return Gl(4194308, 4, n, o);
  }, useInsertionEffect: function(n, o) {
    return Gl(4, 2, n, o);
  }, useMemo: function(n, o) {
    var l = er();
    return o = o === void 0 ? null : o, n = n(), l.memoizedState = [n, o], n;
  }, useReducer: function(n, o, l) {
    var d = er();
    return o = l !== void 0 ? l(o) : o, d.memoizedState = d.baseState = o, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: n, lastRenderedState: o }, d.queue = n, n = n.dispatch = nE.bind(null, at, n), [d.memoizedState, n];
  }, useRef: function(n) {
    var o = er();
    return n = { current: n }, o.memoizedState = n;
  }, useState: u0, useDebugValue: hf, useDeferredValue: function(n) {
    return er().memoizedState = n;
  }, useTransition: function() {
    var n = u0(!1), o = n[0];
    return n = tE.bind(null, n[1]), er().memoizedState = n, [o, n];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(n, o, l) {
    var d = at, x = er();
    if (ot) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else {
      if (l = o(), Et === null) throw Error(r(349));
      (Ho & 30) !== 0 || i0(d, o, l);
    }
    x.memoizedState = l;
    var _ = { value: l, getSnapshot: o };
    return x.queue = _, f0(a0.bind(
      null,
      d,
      _,
      n
    ), [n]), d.flags |= 2048, sa(9, s0.bind(null, d, _, l, o), void 0, null), l;
  }, useId: function() {
    var n = er(), o = Et.identifierPrefix;
    if (ot) {
      var l = wr, d = xr;
      l = (d & ~(1 << 32 - an(d) - 1)).toString(32) + l, o = ":" + o + "R" + l, l = oa++, 0 < l && (o += "H" + l.toString(32)), o += ":";
    } else l = eE++, o = ":" + o + "r" + l.toString(32) + ":";
    return n.memoizedState = o;
  }, unstable_isNewReconciler: !1 }, iE = {
    readContext: wn,
    useCallback: y0,
    useContext: wn,
    useEffect: pf,
    useImperativeHandle: g0,
    useInsertionEffect: p0,
    useLayoutEffect: h0,
    useMemo: v0,
    useReducer: df,
    useRef: d0,
    useState: function() {
      return df(ia);
    },
    useDebugValue: hf,
    useDeferredValue: function(n) {
      var o = bn();
      return x0(o, yt.memoizedState, n);
    },
    useTransition: function() {
      var n = df(ia)[0], o = bn().memoizedState;
      return [n, o];
    },
    useMutableSource: r0,
    useSyncExternalStore: o0,
    useId: w0,
    unstable_isNewReconciler: !1
  }, sE = { readContext: wn, useCallback: y0, useContext: wn, useEffect: pf, useImperativeHandle: g0, useInsertionEffect: p0, useLayoutEffect: h0, useMemo: v0, useReducer: ff, useRef: d0, useState: function() {
    return ff(ia);
  }, useDebugValue: hf, useDeferredValue: function(n) {
    var o = bn();
    return yt === null ? o.memoizedState = n : x0(o, yt.memoizedState, n);
  }, useTransition: function() {
    var n = ff(ia)[0], o = bn().memoizedState;
    return [n, o];
  }, useMutableSource: r0, useSyncExternalStore: o0, useId: w0, unstable_isNewReconciler: !1 };
  function An(n, o) {
    if (n && n.defaultProps) {
      o = O({}, o), n = n.defaultProps;
      for (var l in n) o[l] === void 0 && (o[l] = n[l]);
      return o;
    }
    return o;
  }
  function mf(n, o, l, d) {
    o = n.memoizedState, l = l(d, o), l = l == null ? o : O({}, o, l), n.memoizedState = l, n.lanes === 0 && (n.updateQueue.baseState = l);
  }
  var Kl = { isMounted: function(n) {
    return (n = n._reactInternals) ? Qn(n) === n : !1;
  }, enqueueSetState: function(n, o, l) {
    n = n._reactInternals;
    var d = Ut(), x = lo(n), _ = kr(d, x);
    _.payload = o, l != null && (_.callback = l), o = oo(n, _, x), o !== null && (Ln(o, n, x, d), Vl(o, n, x));
  }, enqueueReplaceState: function(n, o, l) {
    n = n._reactInternals;
    var d = Ut(), x = lo(n), _ = kr(d, x);
    _.tag = 1, _.payload = o, l != null && (_.callback = l), o = oo(n, _, x), o !== null && (Ln(o, n, x, d), Vl(o, n, x));
  }, enqueueForceUpdate: function(n, o) {
    n = n._reactInternals;
    var l = Ut(), d = lo(n), x = kr(l, d);
    x.tag = 2, o != null && (x.callback = o), o = oo(n, x, d), o !== null && (Ln(o, n, d, l), Vl(o, n, d));
  } };
  function S0(n, o, l, d, x, _, P) {
    return n = n.stateNode, typeof n.shouldComponentUpdate == "function" ? n.shouldComponentUpdate(d, _, P) : o.prototype && o.prototype.isPureReactComponent ? !Ys(l, d) || !Ys(x, _) : !0;
  }
  function C0(n, o, l) {
    var d = !1, x = to, _ = o.contextType;
    return typeof _ == "object" && _ !== null ? _ = wn(_) : (x = Xt(o) ? zo : Ot.current, d = o.contextTypes, _ = (d = d != null) ? zi(n, x) : to), o = new o(l, _), n.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = Kl, n.stateNode = o, o._reactInternals = n, d && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = x, n.__reactInternalMemoizedMaskedChildContext = _), o;
  }
  function E0(n, o, l, d) {
    n = o.state, typeof o.componentWillReceiveProps == "function" && o.componentWillReceiveProps(l, d), typeof o.UNSAFE_componentWillReceiveProps == "function" && o.UNSAFE_componentWillReceiveProps(l, d), o.state !== n && Kl.enqueueReplaceState(o, o.state, null);
  }
  function gf(n, o, l, d) {
    var x = n.stateNode;
    x.props = l, x.state = n.memoizedState, x.refs = {}, tf(n);
    var _ = o.contextType;
    typeof _ == "object" && _ !== null ? x.context = wn(_) : (_ = Xt(o) ? zo : Ot.current, x.context = zi(n, _)), x.state = n.memoizedState, _ = o.getDerivedStateFromProps, typeof _ == "function" && (mf(n, o, _, l), x.state = n.memoizedState), typeof o.getDerivedStateFromProps == "function" || typeof x.getSnapshotBeforeUpdate == "function" || typeof x.UNSAFE_componentWillMount != "function" && typeof x.componentWillMount != "function" || (o = x.state, typeof x.componentWillMount == "function" && x.componentWillMount(), typeof x.UNSAFE_componentWillMount == "function" && x.UNSAFE_componentWillMount(), o !== x.state && Kl.enqueueReplaceState(x, x.state, null), Bl(n, l, x, d), x.state = n.memoizedState), typeof x.componentDidMount == "function" && (n.flags |= 4194308);
  }
  function Wi(n, o) {
    try {
      var l = "", d = o;
      do
        l += te(d), d = d.return;
      while (d);
      var x = l;
    } catch (_) {
      x = `
Error generating stack: ` + _.message + `
` + _.stack;
    }
    return { value: n, source: o, stack: x, digest: null };
  }
  function yf(n, o, l) {
    return { value: n, source: null, stack: l ?? null, digest: o ?? null };
  }
  function vf(n, o) {
    try {
      console.error(o.value);
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  var aE = typeof WeakMap == "function" ? WeakMap : Map;
  function M0(n, o, l) {
    l = kr(-1, l), l.tag = 3, l.payload = { element: null };
    var d = o.value;
    return l.callback = function() {
      rc || (rc = !0, Tf = d), vf(n, o);
    }, l;
  }
  function N0(n, o, l) {
    l = kr(-1, l), l.tag = 3;
    var d = n.type.getDerivedStateFromError;
    if (typeof d == "function") {
      var x = o.value;
      l.payload = function() {
        return d(x);
      }, l.callback = function() {
        vf(n, o);
      };
    }
    var _ = n.stateNode;
    return _ !== null && typeof _.componentDidCatch == "function" && (l.callback = function() {
      vf(n, o), typeof d != "function" && (so === null ? so = /* @__PURE__ */ new Set([this]) : so.add(this));
      var P = o.stack;
      this.componentDidCatch(o.value, { componentStack: P !== null ? P : "" });
    }), l;
  }
  function P0(n, o, l) {
    var d = n.pingCache;
    if (d === null) {
      d = n.pingCache = new aE();
      var x = /* @__PURE__ */ new Set();
      d.set(o, x);
    } else x = d.get(o), x === void 0 && (x = /* @__PURE__ */ new Set(), d.set(o, x));
    x.has(l) || (x.add(l), n = bE.bind(null, n, o, l), o.then(n, n));
  }
  function R0(n) {
    do {
      var o;
      if ((o = n.tag === 13) && (o = n.memoizedState, o = o !== null ? o.dehydrated !== null : !0), o) return n;
      n = n.return;
    } while (n !== null);
    return null;
  }
  function j0(n, o, l, d, x) {
    return (n.mode & 1) === 0 ? (n === o ? n.flags |= 65536 : (n.flags |= 128, l.flags |= 131072, l.flags &= -52805, l.tag === 1 && (l.alternate === null ? l.tag = 17 : (o = kr(-1, 1), o.tag = 2, oo(l, o, 1))), l.lanes |= 1), n) : (n.flags |= 65536, n.lanes = x, n);
  }
  var lE = M.ReactCurrentOwner, qt = !1;
  function Wt(n, o, l, d) {
    o.child = n === null ? Qg(o, null, l, d) : Fi(o, n.child, l, d);
  }
  function I0(n, o, l, d, x) {
    l = l.render;
    var _ = o.ref;
    return Vi(o, x), d = cf(n, o, l, d, _, x), l = uf(), n !== null && !qt ? (o.updateQueue = n.updateQueue, o.flags &= -2053, n.lanes &= ~x, _r(n, o, x)) : (ot && l && Ud(o), o.flags |= 1, Wt(n, o, d, x), o.child);
  }
  function T0(n, o, l, d, x) {
    if (n === null) {
      var _ = l.type;
      return typeof _ == "function" && !Ff(_) && _.defaultProps === void 0 && l.compare === null && l.defaultProps === void 0 ? (o.tag = 15, o.type = _, D0(n, o, _, d, x)) : (n = cc(l.type, null, d, o, o.mode, x), n.ref = o.ref, n.return = o, o.child = n);
    }
    if (_ = n.child, (n.lanes & x) === 0) {
      var P = _.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Ys, l(P, d) && n.ref === o.ref) return _r(n, o, x);
    }
    return o.flags |= 1, n = uo(_, d), n.ref = o.ref, n.return = o, o.child = n;
  }
  function D0(n, o, l, d, x) {
    if (n !== null) {
      var _ = n.memoizedProps;
      if (Ys(_, d) && n.ref === o.ref) if (qt = !1, o.pendingProps = d = _, (n.lanes & x) !== 0) (n.flags & 131072) !== 0 && (qt = !0);
      else return o.lanes = n.lanes, _r(n, o, x);
    }
    return xf(n, o, l, d, x);
  }
  function A0(n, o, l) {
    var d = o.pendingProps, x = d.children, _ = n !== null ? n.memoizedState : null;
    if (d.mode === "hidden") if ((o.mode & 1) === 0) o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Qe(Yi, dn), dn |= l;
    else {
      if ((l & 1073741824) === 0) return n = _ !== null ? _.baseLanes | l : l, o.lanes = o.childLanes = 1073741824, o.memoizedState = { baseLanes: n, cachePool: null, transitions: null }, o.updateQueue = null, Qe(Yi, dn), dn |= n, null;
      o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, d = _ !== null ? _.baseLanes : l, Qe(Yi, dn), dn |= d;
    }
    else _ !== null ? (d = _.baseLanes | l, o.memoizedState = null) : d = l, Qe(Yi, dn), dn |= d;
    return Wt(n, o, x, l), o.child;
  }
  function z0(n, o) {
    var l = o.ref;
    (n === null && l !== null || n !== null && n.ref !== l) && (o.flags |= 512, o.flags |= 2097152);
  }
  function xf(n, o, l, d, x) {
    var _ = Xt(l) ? zo : Ot.current;
    return _ = zi(o, _), Vi(o, x), l = cf(n, o, l, d, _, x), d = uf(), n !== null && !qt ? (o.updateQueue = n.updateQueue, o.flags &= -2053, n.lanes &= ~x, _r(n, o, x)) : (ot && d && Ud(o), o.flags |= 1, Wt(n, o, l, x), o.child);
  }
  function O0(n, o, l, d, x) {
    if (Xt(l)) {
      var _ = !0;
      Dl(o);
    } else _ = !1;
    if (Vi(o, x), o.stateNode === null) Zl(n, o), C0(o, l, d), gf(o, l, d, x), d = !0;
    else if (n === null) {
      var P = o.stateNode, B = o.memoizedProps;
      P.props = B;
      var G = P.context, ae = l.contextType;
      typeof ae == "object" && ae !== null ? ae = wn(ae) : (ae = Xt(l) ? zo : Ot.current, ae = zi(o, ae));
      var me = l.getDerivedStateFromProps, ge = typeof me == "function" || typeof P.getSnapshotBeforeUpdate == "function";
      ge || typeof P.UNSAFE_componentWillReceiveProps != "function" && typeof P.componentWillReceiveProps != "function" || (B !== d || G !== ae) && E0(o, P, d, ae), ro = !1;
      var he = o.memoizedState;
      P.state = he, Bl(o, d, P, x), G = o.memoizedState, B !== d || he !== G || Gt.current || ro ? (typeof me == "function" && (mf(o, l, me, d), G = o.memoizedState), (B = ro || S0(o, l, B, d, he, G, ae)) ? (ge || typeof P.UNSAFE_componentWillMount != "function" && typeof P.componentWillMount != "function" || (typeof P.componentWillMount == "function" && P.componentWillMount(), typeof P.UNSAFE_componentWillMount == "function" && P.UNSAFE_componentWillMount()), typeof P.componentDidMount == "function" && (o.flags |= 4194308)) : (typeof P.componentDidMount == "function" && (o.flags |= 4194308), o.memoizedProps = d, o.memoizedState = G), P.props = d, P.state = G, P.context = ae, d = B) : (typeof P.componentDidMount == "function" && (o.flags |= 4194308), d = !1);
    } else {
      P = o.stateNode, Jg(n, o), B = o.memoizedProps, ae = o.type === o.elementType ? B : An(o.type, B), P.props = ae, ge = o.pendingProps, he = P.context, G = l.contextType, typeof G == "object" && G !== null ? G = wn(G) : (G = Xt(l) ? zo : Ot.current, G = zi(o, G));
      var be = l.getDerivedStateFromProps;
      (me = typeof be == "function" || typeof P.getSnapshotBeforeUpdate == "function") || typeof P.UNSAFE_componentWillReceiveProps != "function" && typeof P.componentWillReceiveProps != "function" || (B !== ge || he !== G) && E0(o, P, d, G), ro = !1, he = o.memoizedState, P.state = he, Bl(o, d, P, x);
      var Ce = o.memoizedState;
      B !== ge || he !== Ce || Gt.current || ro ? (typeof be == "function" && (mf(o, l, be, d), Ce = o.memoizedState), (ae = ro || S0(o, l, ae, d, he, Ce, G) || !1) ? (me || typeof P.UNSAFE_componentWillUpdate != "function" && typeof P.componentWillUpdate != "function" || (typeof P.componentWillUpdate == "function" && P.componentWillUpdate(d, Ce, G), typeof P.UNSAFE_componentWillUpdate == "function" && P.UNSAFE_componentWillUpdate(d, Ce, G)), typeof P.componentDidUpdate == "function" && (o.flags |= 4), typeof P.getSnapshotBeforeUpdate == "function" && (o.flags |= 1024)) : (typeof P.componentDidUpdate != "function" || B === n.memoizedProps && he === n.memoizedState || (o.flags |= 4), typeof P.getSnapshotBeforeUpdate != "function" || B === n.memoizedProps && he === n.memoizedState || (o.flags |= 1024), o.memoizedProps = d, o.memoizedState = Ce), P.props = d, P.state = Ce, P.context = G, d = ae) : (typeof P.componentDidUpdate != "function" || B === n.memoizedProps && he === n.memoizedState || (o.flags |= 4), typeof P.getSnapshotBeforeUpdate != "function" || B === n.memoizedProps && he === n.memoizedState || (o.flags |= 1024), d = !1);
    }
    return wf(n, o, l, d, _, x);
  }
  function wf(n, o, l, d, x, _) {
    z0(n, o);
    var P = (o.flags & 128) !== 0;
    if (!d && !P) return x && Vg(o, l, !1), _r(n, o, _);
    d = o.stateNode, lE.current = o;
    var B = P && typeof l.getDerivedStateFromError != "function" ? null : d.render();
    return o.flags |= 1, n !== null && P ? (o.child = Fi(o, n.child, null, _), o.child = Fi(o, null, B, _)) : Wt(n, o, B, _), o.memoizedState = d.state, x && Vg(o, l, !0), o.child;
  }
  function L0(n) {
    var o = n.stateNode;
    o.pendingContext ? Fg(n, o.pendingContext, o.pendingContext !== o.context) : o.context && Fg(n, o.context, !1), nf(n, o.containerInfo);
  }
  function $0(n, o, l, d, x) {
    return $i(), qd(x), o.flags |= 256, Wt(n, o, l, d), o.child;
  }
  var bf = { dehydrated: null, treeContext: null, retryLane: 0 };
  function kf(n) {
    return { baseLanes: n, cachePool: null, transitions: null };
  }
  function F0(n, o, l) {
    var d = o.pendingProps, x = st.current, _ = !1, P = (o.flags & 128) !== 0, B;
    if ((B = P) || (B = n !== null && n.memoizedState === null ? !1 : (x & 2) !== 0), B ? (_ = !0, o.flags &= -129) : (n === null || n.memoizedState !== null) && (x |= 1), Qe(st, x & 1), n === null)
      return Xd(o), n = o.memoizedState, n !== null && (n = n.dehydrated, n !== null) ? ((o.mode & 1) === 0 ? o.lanes = 1 : n.data === "$!" ? o.lanes = 8 : o.lanes = 1073741824, null) : (P = d.children, n = d.fallback, _ ? (d = o.mode, _ = o.child, P = { mode: "hidden", children: P }, (d & 1) === 0 && _ !== null ? (_.childLanes = 0, _.pendingProps = P) : _ = uc(P, d, 0, null), n = Yo(n, d, l, null), _.return = o, n.return = o, _.sibling = n, o.child = _, o.child.memoizedState = kf(l), o.memoizedState = bf, n) : _f(o, P));
    if (x = n.memoizedState, x !== null && (B = x.dehydrated, B !== null)) return cE(n, o, P, d, B, x, l);
    if (_) {
      _ = d.fallback, P = o.mode, x = n.child, B = x.sibling;
      var G = { mode: "hidden", children: d.children };
      return (P & 1) === 0 && o.child !== x ? (d = o.child, d.childLanes = 0, d.pendingProps = G, o.deletions = null) : (d = uo(x, G), d.subtreeFlags = x.subtreeFlags & 14680064), B !== null ? _ = uo(B, _) : (_ = Yo(_, P, l, null), _.flags |= 2), _.return = o, d.return = o, d.sibling = _, o.child = d, d = _, _ = o.child, P = n.child.memoizedState, P = P === null ? kf(l) : { baseLanes: P.baseLanes | l, cachePool: null, transitions: P.transitions }, _.memoizedState = P, _.childLanes = n.childLanes & ~l, o.memoizedState = bf, d;
    }
    return _ = n.child, n = _.sibling, d = uo(_, { mode: "visible", children: d.children }), (o.mode & 1) === 0 && (d.lanes = l), d.return = o, d.sibling = null, n !== null && (l = o.deletions, l === null ? (o.deletions = [n], o.flags |= 16) : l.push(n)), o.child = d, o.memoizedState = null, d;
  }
  function _f(n, o) {
    return o = uc({ mode: "visible", children: o }, n.mode, 0, null), o.return = n, n.child = o;
  }
  function Ql(n, o, l, d) {
    return d !== null && qd(d), Fi(o, n.child, null, l), n = _f(o, o.pendingProps.children), n.flags |= 2, o.memoizedState = null, n;
  }
  function cE(n, o, l, d, x, _, P) {
    if (l)
      return o.flags & 256 ? (o.flags &= -257, d = yf(Error(r(422))), Ql(n, o, P, d)) : o.memoizedState !== null ? (o.child = n.child, o.flags |= 128, null) : (_ = d.fallback, x = o.mode, d = uc({ mode: "visible", children: d.children }, x, 0, null), _ = Yo(_, x, P, null), _.flags |= 2, d.return = o, _.return = o, d.sibling = _, o.child = d, (o.mode & 1) !== 0 && Fi(o, n.child, null, P), o.child.memoizedState = kf(P), o.memoizedState = bf, _);
    if ((o.mode & 1) === 0) return Ql(n, o, P, null);
    if (x.data === "$!") {
      if (d = x.nextSibling && x.nextSibling.dataset, d) var B = d.dgst;
      return d = B, _ = Error(r(419)), d = yf(_, d, void 0), Ql(n, o, P, d);
    }
    if (B = (P & n.childLanes) !== 0, qt || B) {
      if (d = Et, d !== null) {
        switch (P & -P) {
          case 4:
            x = 2;
            break;
          case 16:
            x = 8;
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
            x = 32;
            break;
          case 536870912:
            x = 268435456;
            break;
          default:
            x = 0;
        }
        x = (x & (d.suspendedLanes | P)) !== 0 ? 0 : x, x !== 0 && x !== _.retryLane && (_.retryLane = x, br(n, x), Ln(d, n, x, -1));
      }
      return $f(), d = yf(Error(r(421))), Ql(n, o, P, d);
    }
    return x.data === "$?" ? (o.flags |= 128, o.child = n.child, o = kE.bind(null, n), x._reactRetry = o, null) : (n = _.treeContext, un = Jr(x.nextSibling), cn = o, ot = !0, Dn = null, n !== null && (vn[xn++] = xr, vn[xn++] = wr, vn[xn++] = Oo, xr = n.id, wr = n.overflow, Oo = o), o = _f(o, d.children), o.flags |= 4096, o);
  }
  function H0(n, o, l) {
    n.lanes |= o;
    var d = n.alternate;
    d !== null && (d.lanes |= o), Jd(n.return, o, l);
  }
  function Sf(n, o, l, d, x) {
    var _ = n.memoizedState;
    _ === null ? n.memoizedState = { isBackwards: o, rendering: null, renderingStartTime: 0, last: d, tail: l, tailMode: x } : (_.isBackwards = o, _.rendering = null, _.renderingStartTime = 0, _.last = d, _.tail = l, _.tailMode = x);
  }
  function V0(n, o, l) {
    var d = o.pendingProps, x = d.revealOrder, _ = d.tail;
    if (Wt(n, o, d.children, l), d = st.current, (d & 2) !== 0) d = d & 1 | 2, o.flags |= 128;
    else {
      if (n !== null && (n.flags & 128) !== 0) e: for (n = o.child; n !== null; ) {
        if (n.tag === 13) n.memoizedState !== null && H0(n, l, o);
        else if (n.tag === 19) H0(n, l, o);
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
    if (Qe(st, d), (o.mode & 1) === 0) o.memoizedState = null;
    else switch (x) {
      case "forwards":
        for (l = o.child, x = null; l !== null; ) n = l.alternate, n !== null && Wl(n) === null && (x = l), l = l.sibling;
        l = x, l === null ? (x = o.child, o.child = null) : (x = l.sibling, l.sibling = null), Sf(o, !1, x, l, _);
        break;
      case "backwards":
        for (l = null, x = o.child, o.child = null; x !== null; ) {
          if (n = x.alternate, n !== null && Wl(n) === null) {
            o.child = x;
            break;
          }
          n = x.sibling, x.sibling = l, l = x, x = n;
        }
        Sf(o, !0, l, null, _);
        break;
      case "together":
        Sf(o, !1, null, null, void 0);
        break;
      default:
        o.memoizedState = null;
    }
    return o.child;
  }
  function Zl(n, o) {
    (o.mode & 1) === 0 && n !== null && (n.alternate = null, o.alternate = null, o.flags |= 2);
  }
  function _r(n, o, l) {
    if (n !== null && (o.dependencies = n.dependencies), Vo |= o.lanes, (l & o.childLanes) === 0) return null;
    if (n !== null && o.child !== n.child) throw Error(r(153));
    if (o.child !== null) {
      for (n = o.child, l = uo(n, n.pendingProps), o.child = l, l.return = o; n.sibling !== null; ) n = n.sibling, l = l.sibling = uo(n, n.pendingProps), l.return = o;
      l.sibling = null;
    }
    return o.child;
  }
  function uE(n, o, l) {
    switch (o.tag) {
      case 3:
        L0(o), $i();
        break;
      case 5:
        n0(o);
        break;
      case 1:
        Xt(o.type) && Dl(o);
        break;
      case 4:
        nf(o, o.stateNode.containerInfo);
        break;
      case 10:
        var d = o.type._context, x = o.memoizedProps.value;
        Qe(Fl, d._currentValue), d._currentValue = x;
        break;
      case 13:
        if (d = o.memoizedState, d !== null)
          return d.dehydrated !== null ? (Qe(st, st.current & 1), o.flags |= 128, null) : (l & o.child.childLanes) !== 0 ? F0(n, o, l) : (Qe(st, st.current & 1), n = _r(n, o, l), n !== null ? n.sibling : null);
        Qe(st, st.current & 1);
        break;
      case 19:
        if (d = (l & o.childLanes) !== 0, (n.flags & 128) !== 0) {
          if (d) return V0(n, o, l);
          o.flags |= 128;
        }
        if (x = o.memoizedState, x !== null && (x.rendering = null, x.tail = null, x.lastEffect = null), Qe(st, st.current), d) break;
        return null;
      case 22:
      case 23:
        return o.lanes = 0, A0(n, o, l);
    }
    return _r(n, o, l);
  }
  var B0, Cf, W0, U0;
  B0 = function(n, o) {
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
  }, Cf = function() {
  }, W0 = function(n, o, l, d) {
    var x = n.memoizedProps;
    if (x !== d) {
      n = o.stateNode, Fo(Jn.current);
      var _ = null;
      switch (l) {
        case "input":
          x = se(n, x), d = se(n, d), _ = [];
          break;
        case "select":
          x = O({}, x, { value: void 0 }), d = O({}, d, { value: void 0 }), _ = [];
          break;
        case "textarea":
          x = St(n, x), d = St(n, d), _ = [];
          break;
        default:
          typeof x.onClick != "function" && typeof d.onClick == "function" && (n.onclick = jl);
      }
      jn(l, d);
      var P;
      l = null;
      for (ae in x) if (!d.hasOwnProperty(ae) && x.hasOwnProperty(ae) && x[ae] != null) if (ae === "style") {
        var B = x[ae];
        for (P in B) B.hasOwnProperty(P) && (l || (l = {}), l[P] = "");
      } else ae !== "dangerouslySetInnerHTML" && ae !== "children" && ae !== "suppressContentEditableWarning" && ae !== "suppressHydrationWarning" && ae !== "autoFocus" && (s.hasOwnProperty(ae) ? _ || (_ = []) : (_ = _ || []).push(ae, null));
      for (ae in d) {
        var G = d[ae];
        if (B = x != null ? x[ae] : void 0, d.hasOwnProperty(ae) && G !== B && (G != null || B != null)) if (ae === "style") if (B) {
          for (P in B) !B.hasOwnProperty(P) || G && G.hasOwnProperty(P) || (l || (l = {}), l[P] = "");
          for (P in G) G.hasOwnProperty(P) && B[P] !== G[P] && (l || (l = {}), l[P] = G[P]);
        } else l || (_ || (_ = []), _.push(
          ae,
          l
        )), l = G;
        else ae === "dangerouslySetInnerHTML" ? (G = G ? G.__html : void 0, B = B ? B.__html : void 0, G != null && B !== G && (_ = _ || []).push(ae, G)) : ae === "children" ? typeof G != "string" && typeof G != "number" || (_ = _ || []).push(ae, "" + G) : ae !== "suppressContentEditableWarning" && ae !== "suppressHydrationWarning" && (s.hasOwnProperty(ae) ? (G != null && ae === "onScroll" && et("scroll", n), _ || B === G || (_ = [])) : (_ = _ || []).push(ae, G));
      }
      l && (_ = _ || []).push("style", l);
      var ae = _;
      (o.updateQueue = ae) && (o.flags |= 4);
    }
  }, U0 = function(n, o, l, d) {
    l !== d && (o.flags |= 4);
  };
  function aa(n, o) {
    if (!ot) switch (n.tailMode) {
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
  function $t(n) {
    var o = n.alternate !== null && n.alternate.child === n.child, l = 0, d = 0;
    if (o) for (var x = n.child; x !== null; ) l |= x.lanes | x.childLanes, d |= x.subtreeFlags & 14680064, d |= x.flags & 14680064, x.return = n, x = x.sibling;
    else for (x = n.child; x !== null; ) l |= x.lanes | x.childLanes, d |= x.subtreeFlags, d |= x.flags, x.return = n, x = x.sibling;
    return n.subtreeFlags |= d, n.childLanes = l, o;
  }
  function dE(n, o, l) {
    var d = o.pendingProps;
    switch (Yd(o), o.tag) {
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
        return $t(o), null;
      case 1:
        return Xt(o.type) && Tl(), $t(o), null;
      case 3:
        return d = o.stateNode, Bi(), tt(Gt), tt(Ot), sf(), d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null), (n === null || n.child === null) && (Ll(o) ? o.flags |= 4 : n === null || n.memoizedState.isDehydrated && (o.flags & 256) === 0 || (o.flags |= 1024, Dn !== null && (zf(Dn), Dn = null))), Cf(n, o), $t(o), null;
      case 5:
        rf(o);
        var x = Fo(na.current);
        if (l = o.type, n !== null && o.stateNode != null) W0(n, o, l, d, x), n.ref !== o.ref && (o.flags |= 512, o.flags |= 2097152);
        else {
          if (!d) {
            if (o.stateNode === null) throw Error(r(166));
            return $t(o), null;
          }
          if (n = Fo(Jn.current), Ll(o)) {
            d = o.stateNode, l = o.type;
            var _ = o.memoizedProps;
            switch (d[Zn] = o, d[Qs] = _, n = (o.mode & 1) !== 0, l) {
              case "dialog":
                et("cancel", d), et("close", d);
                break;
              case "iframe":
              case "object":
              case "embed":
                et("load", d);
                break;
              case "video":
              case "audio":
                for (x = 0; x < Xs.length; x++) et(Xs[x], d);
                break;
              case "source":
                et("error", d);
                break;
              case "img":
              case "image":
              case "link":
                et(
                  "error",
                  d
                ), et("load", d);
                break;
              case "details":
                et("toggle", d);
                break;
              case "input":
                ve(d, _), et("invalid", d);
                break;
              case "select":
                d._wrapperState = { wasMultiple: !!_.multiple }, et("invalid", d);
                break;
              case "textarea":
                en(d, _), et("invalid", d);
            }
            jn(l, _), x = null;
            for (var P in _) if (_.hasOwnProperty(P)) {
              var B = _[P];
              P === "children" ? typeof B == "string" ? d.textContent !== B && (_.suppressHydrationWarning !== !0 && Rl(d.textContent, B, n), x = ["children", B]) : typeof B == "number" && d.textContent !== "" + B && (_.suppressHydrationWarning !== !0 && Rl(
                d.textContent,
                B,
                n
              ), x = ["children", "" + B]) : s.hasOwnProperty(P) && B != null && P === "onScroll" && et("scroll", d);
            }
            switch (l) {
              case "input":
                de(d), Je(d, _, !0);
                break;
              case "textarea":
                de(d), At(d);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof _.onClick == "function" && (d.onclick = jl);
            }
            d = x, o.updateQueue = d, d !== null && (o.flags |= 4);
          } else {
            P = x.nodeType === 9 ? x : x.ownerDocument, n === "http://www.w3.org/1999/xhtml" && (n = Vt(l)), n === "http://www.w3.org/1999/xhtml" ? l === "script" ? (n = P.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(n.firstChild)) : typeof d.is == "string" ? n = P.createElement(l, { is: d.is }) : (n = P.createElement(l), l === "select" && (P = n, d.multiple ? P.multiple = !0 : d.size && (P.size = d.size))) : n = P.createElementNS(n, l), n[Zn] = o, n[Qs] = d, B0(n, o, !1, !1), o.stateNode = n;
            e: {
              switch (P = Br(l, d), l) {
                case "dialog":
                  et("cancel", n), et("close", n), x = d;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  et("load", n), x = d;
                  break;
                case "video":
                case "audio":
                  for (x = 0; x < Xs.length; x++) et(Xs[x], n);
                  x = d;
                  break;
                case "source":
                  et("error", n), x = d;
                  break;
                case "img":
                case "image":
                case "link":
                  et(
                    "error",
                    n
                  ), et("load", n), x = d;
                  break;
                case "details":
                  et("toggle", n), x = d;
                  break;
                case "input":
                  ve(n, d), x = se(n, d), et("invalid", n);
                  break;
                case "option":
                  x = d;
                  break;
                case "select":
                  n._wrapperState = { wasMultiple: !!d.multiple }, x = O({}, d, { value: void 0 }), et("invalid", n);
                  break;
                case "textarea":
                  en(n, d), x = St(n, d), et("invalid", n);
                  break;
                default:
                  x = d;
              }
              jn(l, x), B = x;
              for (_ in B) if (B.hasOwnProperty(_)) {
                var G = B[_];
                _ === "style" ? jo(n, G) : _ === "dangerouslySetInnerHTML" ? (G = G ? G.__html : void 0, G != null && Vr(n, G)) : _ === "children" ? typeof G == "string" ? (l !== "textarea" || G !== "") && Rn(n, G) : typeof G == "number" && Rn(n, "" + G) : _ !== "suppressContentEditableWarning" && _ !== "suppressHydrationWarning" && _ !== "autoFocus" && (s.hasOwnProperty(_) ? G != null && _ === "onScroll" && et("scroll", n) : G != null && E(n, _, G, P));
              }
              switch (l) {
                case "input":
                  de(n), Je(n, d, !1);
                  break;
                case "textarea":
                  de(n), At(n);
                  break;
                case "option":
                  d.value != null && n.setAttribute("value", "" + q(d.value));
                  break;
                case "select":
                  n.multiple = !!d.multiple, _ = d.value, _ != null ? qe(n, !!d.multiple, _, !1) : d.defaultValue != null && qe(
                    n,
                    !!d.multiple,
                    d.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof x.onClick == "function" && (n.onclick = jl);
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
        return $t(o), null;
      case 6:
        if (n && o.stateNode != null) U0(n, o, n.memoizedProps, d);
        else {
          if (typeof d != "string" && o.stateNode === null) throw Error(r(166));
          if (l = Fo(na.current), Fo(Jn.current), Ll(o)) {
            if (d = o.stateNode, l = o.memoizedProps, d[Zn] = o, (_ = d.nodeValue !== l) && (n = cn, n !== null)) switch (n.tag) {
              case 3:
                Rl(d.nodeValue, l, (n.mode & 1) !== 0);
                break;
              case 5:
                n.memoizedProps.suppressHydrationWarning !== !0 && Rl(d.nodeValue, l, (n.mode & 1) !== 0);
            }
            _ && (o.flags |= 4);
          } else d = (l.nodeType === 9 ? l : l.ownerDocument).createTextNode(d), d[Zn] = o, o.stateNode = d;
        }
        return $t(o), null;
      case 13:
        if (tt(st), d = o.memoizedState, n === null || n.memoizedState !== null && n.memoizedState.dehydrated !== null) {
          if (ot && un !== null && (o.mode & 1) !== 0 && (o.flags & 128) === 0) Xg(), $i(), o.flags |= 98560, _ = !1;
          else if (_ = Ll(o), d !== null && d.dehydrated !== null) {
            if (n === null) {
              if (!_) throw Error(r(318));
              if (_ = o.memoizedState, _ = _ !== null ? _.dehydrated : null, !_) throw Error(r(317));
              _[Zn] = o;
            } else $i(), (o.flags & 128) === 0 && (o.memoizedState = null), o.flags |= 4;
            $t(o), _ = !1;
          } else Dn !== null && (zf(Dn), Dn = null), _ = !0;
          if (!_) return o.flags & 65536 ? o : null;
        }
        return (o.flags & 128) !== 0 ? (o.lanes = l, o) : (d = d !== null, d !== (n !== null && n.memoizedState !== null) && d && (o.child.flags |= 8192, (o.mode & 1) !== 0 && (n === null || (st.current & 1) !== 0 ? vt === 0 && (vt = 3) : $f())), o.updateQueue !== null && (o.flags |= 4), $t(o), null);
      case 4:
        return Bi(), Cf(n, o), n === null && qs(o.stateNode.containerInfo), $t(o), null;
      case 10:
        return Zd(o.type._context), $t(o), null;
      case 17:
        return Xt(o.type) && Tl(), $t(o), null;
      case 19:
        if (tt(st), _ = o.memoizedState, _ === null) return $t(o), null;
        if (d = (o.flags & 128) !== 0, P = _.rendering, P === null) if (d) aa(_, !1);
        else {
          if (vt !== 0 || n !== null && (n.flags & 128) !== 0) for (n = o.child; n !== null; ) {
            if (P = Wl(n), P !== null) {
              for (o.flags |= 128, aa(_, !1), d = P.updateQueue, d !== null && (o.updateQueue = d, o.flags |= 4), o.subtreeFlags = 0, d = l, l = o.child; l !== null; ) _ = l, n = d, _.flags &= 14680066, P = _.alternate, P === null ? (_.childLanes = 0, _.lanes = n, _.child = null, _.subtreeFlags = 0, _.memoizedProps = null, _.memoizedState = null, _.updateQueue = null, _.dependencies = null, _.stateNode = null) : (_.childLanes = P.childLanes, _.lanes = P.lanes, _.child = P.child, _.subtreeFlags = 0, _.deletions = null, _.memoizedProps = P.memoizedProps, _.memoizedState = P.memoizedState, _.updateQueue = P.updateQueue, _.type = P.type, n = P.dependencies, _.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }), l = l.sibling;
              return Qe(st, st.current & 1 | 2), o.child;
            }
            n = n.sibling;
          }
          _.tail !== null && it() > Gi && (o.flags |= 128, d = !0, aa(_, !1), o.lanes = 4194304);
        }
        else {
          if (!d) if (n = Wl(P), n !== null) {
            if (o.flags |= 128, d = !0, l = n.updateQueue, l !== null && (o.updateQueue = l, o.flags |= 4), aa(_, !0), _.tail === null && _.tailMode === "hidden" && !P.alternate && !ot) return $t(o), null;
          } else 2 * it() - _.renderingStartTime > Gi && l !== 1073741824 && (o.flags |= 128, d = !0, aa(_, !1), o.lanes = 4194304);
          _.isBackwards ? (P.sibling = o.child, o.child = P) : (l = _.last, l !== null ? l.sibling = P : o.child = P, _.last = P);
        }
        return _.tail !== null ? (o = _.tail, _.rendering = o, _.tail = o.sibling, _.renderingStartTime = it(), o.sibling = null, l = st.current, Qe(st, d ? l & 1 | 2 : l & 1), o) : ($t(o), null);
      case 22:
      case 23:
        return Lf(), d = o.memoizedState !== null, n !== null && n.memoizedState !== null !== d && (o.flags |= 8192), d && (o.mode & 1) !== 0 ? (dn & 1073741824) !== 0 && ($t(o), o.subtreeFlags & 6 && (o.flags |= 8192)) : $t(o), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(r(156, o.tag));
  }
  function fE(n, o) {
    switch (Yd(o), o.tag) {
      case 1:
        return Xt(o.type) && Tl(), n = o.flags, n & 65536 ? (o.flags = n & -65537 | 128, o) : null;
      case 3:
        return Bi(), tt(Gt), tt(Ot), sf(), n = o.flags, (n & 65536) !== 0 && (n & 128) === 0 ? (o.flags = n & -65537 | 128, o) : null;
      case 5:
        return rf(o), null;
      case 13:
        if (tt(st), n = o.memoizedState, n !== null && n.dehydrated !== null) {
          if (o.alternate === null) throw Error(r(340));
          $i();
        }
        return n = o.flags, n & 65536 ? (o.flags = n & -65537 | 128, o) : null;
      case 19:
        return tt(st), null;
      case 4:
        return Bi(), null;
      case 10:
        return Zd(o.type._context), null;
      case 22:
      case 23:
        return Lf(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Jl = !1, Ft = !1, pE = typeof WeakSet == "function" ? WeakSet : Set, _e = null;
  function Ui(n, o) {
    var l = n.ref;
    if (l !== null) if (typeof l == "function") try {
      l(null);
    } catch (d) {
      ct(n, o, d);
    }
    else l.current = null;
  }
  function Ef(n, o, l) {
    try {
      l();
    } catch (d) {
      ct(n, o, d);
    }
  }
  var Y0 = !1;
  function hE(n, o) {
    if (Od = xl, n = Sg(), Pd(n)) {
      if ("selectionStart" in n) var l = { start: n.selectionStart, end: n.selectionEnd };
      else e: {
        l = (l = n.ownerDocument) && l.defaultView || window;
        var d = l.getSelection && l.getSelection();
        if (d && d.rangeCount !== 0) {
          l = d.anchorNode;
          var x = d.anchorOffset, _ = d.focusNode;
          d = d.focusOffset;
          try {
            l.nodeType, _.nodeType;
          } catch {
            l = null;
            break e;
          }
          var P = 0, B = -1, G = -1, ae = 0, me = 0, ge = n, he = null;
          t: for (; ; ) {
            for (var be; ge !== l || x !== 0 && ge.nodeType !== 3 || (B = P + x), ge !== _ || d !== 0 && ge.nodeType !== 3 || (G = P + d), ge.nodeType === 3 && (P += ge.nodeValue.length), (be = ge.firstChild) !== null; )
              he = ge, ge = be;
            for (; ; ) {
              if (ge === n) break t;
              if (he === l && ++ae === x && (B = P), he === _ && ++me === d && (G = P), (be = ge.nextSibling) !== null) break;
              ge = he, he = ge.parentNode;
            }
            ge = be;
          }
          l = B === -1 || G === -1 ? null : { start: B, end: G };
        } else l = null;
      }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (Ld = { focusedElem: n, selectionRange: l }, xl = !1, _e = o; _e !== null; ) if (o = _e, n = o.child, (o.subtreeFlags & 1028) !== 0 && n !== null) n.return = o, _e = n;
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
              var Me = Ce.memoizedProps, ut = Ce.memoizedState, ne = o.stateNode, Z = ne.getSnapshotBeforeUpdate(o.elementType === o.type ? Me : An(o.type, Me), ut);
              ne.__reactInternalSnapshotBeforeUpdate = Z;
            }
            break;
          case 3:
            var re = o.stateNode.containerInfo;
            re.nodeType === 1 ? re.textContent = "" : re.nodeType === 9 && re.documentElement && re.removeChild(re.documentElement);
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
        ct(o, o.return, ye);
      }
      if (n = o.sibling, n !== null) {
        n.return = o.return, _e = n;
        break;
      }
      _e = o.return;
    }
    return Ce = Y0, Y0 = !1, Ce;
  }
  function la(n, o, l) {
    var d = o.updateQueue;
    if (d = d !== null ? d.lastEffect : null, d !== null) {
      var x = d = d.next;
      do {
        if ((x.tag & n) === n) {
          var _ = x.destroy;
          x.destroy = void 0, _ !== void 0 && Ef(o, l, _);
        }
        x = x.next;
      } while (x !== d);
    }
  }
  function ec(n, o) {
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
  function Mf(n) {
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
  function G0(n) {
    var o = n.alternate;
    o !== null && (n.alternate = null, G0(o)), n.child = null, n.deletions = null, n.sibling = null, n.tag === 5 && (o = n.stateNode, o !== null && (delete o[Zn], delete o[Qs], delete o[Vd], delete o[KC], delete o[QC])), n.stateNode = null, n.return = null, n.dependencies = null, n.memoizedProps = null, n.memoizedState = null, n.pendingProps = null, n.stateNode = null, n.updateQueue = null;
  }
  function X0(n) {
    return n.tag === 5 || n.tag === 3 || n.tag === 4;
  }
  function q0(n) {
    e: for (; ; ) {
      for (; n.sibling === null; ) {
        if (n.return === null || X0(n.return)) return null;
        n = n.return;
      }
      for (n.sibling.return = n.return, n = n.sibling; n.tag !== 5 && n.tag !== 6 && n.tag !== 18; ) {
        if (n.flags & 2 || n.child === null || n.tag === 4) continue e;
        n.child.return = n, n = n.child;
      }
      if (!(n.flags & 2)) return n.stateNode;
    }
  }
  function Nf(n, o, l) {
    var d = n.tag;
    if (d === 5 || d === 6) n = n.stateNode, o ? l.nodeType === 8 ? l.parentNode.insertBefore(n, o) : l.insertBefore(n, o) : (l.nodeType === 8 ? (o = l.parentNode, o.insertBefore(n, l)) : (o = l, o.appendChild(n)), l = l._reactRootContainer, l != null || o.onclick !== null || (o.onclick = jl));
    else if (d !== 4 && (n = n.child, n !== null)) for (Nf(n, o, l), n = n.sibling; n !== null; ) Nf(n, o, l), n = n.sibling;
  }
  function Pf(n, o, l) {
    var d = n.tag;
    if (d === 5 || d === 6) n = n.stateNode, o ? l.insertBefore(n, o) : l.appendChild(n);
    else if (d !== 4 && (n = n.child, n !== null)) for (Pf(n, o, l), n = n.sibling; n !== null; ) Pf(n, o, l), n = n.sibling;
  }
  var It = null, zn = !1;
  function io(n, o, l) {
    for (l = l.child; l !== null; ) K0(n, o, l), l = l.sibling;
  }
  function K0(n, o, l) {
    if (sn && typeof sn.onCommitFiberUnmount == "function") try {
      sn.onCommitFiberUnmount(_i, l);
    } catch {
    }
    switch (l.tag) {
      case 5:
        Ft || Ui(l, o);
      case 6:
        var d = It, x = zn;
        It = null, io(n, o, l), It = d, zn = x, It !== null && (zn ? (n = It, l = l.stateNode, n.nodeType === 8 ? n.parentNode.removeChild(l) : n.removeChild(l)) : It.removeChild(l.stateNode));
        break;
      case 18:
        It !== null && (zn ? (n = It, l = l.stateNode, n.nodeType === 8 ? Hd(n.parentNode, l) : n.nodeType === 1 && Hd(n, l), Fs(n)) : Hd(It, l.stateNode));
        break;
      case 4:
        d = It, x = zn, It = l.stateNode.containerInfo, zn = !0, io(n, o, l), It = d, zn = x;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Ft && (d = l.updateQueue, d !== null && (d = d.lastEffect, d !== null))) {
          x = d = d.next;
          do {
            var _ = x, P = _.destroy;
            _ = _.tag, P !== void 0 && ((_ & 2) !== 0 || (_ & 4) !== 0) && Ef(l, o, P), x = x.next;
          } while (x !== d);
        }
        io(n, o, l);
        break;
      case 1:
        if (!Ft && (Ui(l, o), d = l.stateNode, typeof d.componentWillUnmount == "function")) try {
          d.props = l.memoizedProps, d.state = l.memoizedState, d.componentWillUnmount();
        } catch (B) {
          ct(l, o, B);
        }
        io(n, o, l);
        break;
      case 21:
        io(n, o, l);
        break;
      case 22:
        l.mode & 1 ? (Ft = (d = Ft) || l.memoizedState !== null, io(n, o, l), Ft = d) : io(n, o, l);
        break;
      default:
        io(n, o, l);
    }
  }
  function Q0(n) {
    var o = n.updateQueue;
    if (o !== null) {
      n.updateQueue = null;
      var l = n.stateNode;
      l === null && (l = n.stateNode = new pE()), o.forEach(function(d) {
        var x = _E.bind(null, n, d);
        l.has(d) || (l.add(d), d.then(x, x));
      });
    }
  }
  function On(n, o) {
    var l = o.deletions;
    if (l !== null) for (var d = 0; d < l.length; d++) {
      var x = l[d];
      try {
        var _ = n, P = o, B = P;
        e: for (; B !== null; ) {
          switch (B.tag) {
            case 5:
              It = B.stateNode, zn = !1;
              break e;
            case 3:
              It = B.stateNode.containerInfo, zn = !0;
              break e;
            case 4:
              It = B.stateNode.containerInfo, zn = !0;
              break e;
          }
          B = B.return;
        }
        if (It === null) throw Error(r(160));
        K0(_, P, x), It = null, zn = !1;
        var G = x.alternate;
        G !== null && (G.return = null), x.return = null;
      } catch (ae) {
        ct(x, o, ae);
      }
    }
    if (o.subtreeFlags & 12854) for (o = o.child; o !== null; ) Z0(o, n), o = o.sibling;
  }
  function Z0(n, o) {
    var l = n.alternate, d = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (On(o, n), tr(n), d & 4) {
          try {
            la(3, n, n.return), ec(3, n);
          } catch (Me) {
            ct(n, n.return, Me);
          }
          try {
            la(5, n, n.return);
          } catch (Me) {
            ct(n, n.return, Me);
          }
        }
        break;
      case 1:
        On(o, n), tr(n), d & 512 && l !== null && Ui(l, l.return);
        break;
      case 5:
        if (On(o, n), tr(n), d & 512 && l !== null && Ui(l, l.return), n.flags & 32) {
          var x = n.stateNode;
          try {
            Rn(x, "");
          } catch (Me) {
            ct(n, n.return, Me);
          }
        }
        if (d & 4 && (x = n.stateNode, x != null)) {
          var _ = n.memoizedProps, P = l !== null ? l.memoizedProps : _, B = n.type, G = n.updateQueue;
          if (n.updateQueue = null, G !== null) try {
            B === "input" && _.type === "radio" && _.name != null && Ee(x, _), Br(B, P);
            var ae = Br(B, _);
            for (P = 0; P < G.length; P += 2) {
              var me = G[P], ge = G[P + 1];
              me === "style" ? jo(x, ge) : me === "dangerouslySetInnerHTML" ? Vr(x, ge) : me === "children" ? Rn(x, ge) : E(x, me, ge, ae);
            }
            switch (B) {
              case "input":
                Ie(x, _);
                break;
              case "textarea":
                tn(x, _);
                break;
              case "select":
                var he = x._wrapperState.wasMultiple;
                x._wrapperState.wasMultiple = !!_.multiple;
                var be = _.value;
                be != null ? qe(x, !!_.multiple, be, !1) : he !== !!_.multiple && (_.defaultValue != null ? qe(
                  x,
                  !!_.multiple,
                  _.defaultValue,
                  !0
                ) : qe(x, !!_.multiple, _.multiple ? [] : "", !1));
            }
            x[Qs] = _;
          } catch (Me) {
            ct(n, n.return, Me);
          }
        }
        break;
      case 6:
        if (On(o, n), tr(n), d & 4) {
          if (n.stateNode === null) throw Error(r(162));
          x = n.stateNode, _ = n.memoizedProps;
          try {
            x.nodeValue = _;
          } catch (Me) {
            ct(n, n.return, Me);
          }
        }
        break;
      case 3:
        if (On(o, n), tr(n), d & 4 && l !== null && l.memoizedState.isDehydrated) try {
          Fs(o.containerInfo);
        } catch (Me) {
          ct(n, n.return, Me);
        }
        break;
      case 4:
        On(o, n), tr(n);
        break;
      case 13:
        On(o, n), tr(n), x = n.child, x.flags & 8192 && (_ = x.memoizedState !== null, x.stateNode.isHidden = _, !_ || x.alternate !== null && x.alternate.memoizedState !== null || (If = it())), d & 4 && Q0(n);
        break;
      case 22:
        if (me = l !== null && l.memoizedState !== null, n.mode & 1 ? (Ft = (ae = Ft) || me, On(o, n), Ft = ae) : On(o, n), tr(n), d & 8192) {
          if (ae = n.memoizedState !== null, (n.stateNode.isHidden = ae) && !me && (n.mode & 1) !== 0) for (_e = n, me = n.child; me !== null; ) {
            for (ge = _e = me; _e !== null; ) {
              switch (he = _e, be = he.child, he.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  la(4, he, he.return);
                  break;
                case 1:
                  Ui(he, he.return);
                  var Ce = he.stateNode;
                  if (typeof Ce.componentWillUnmount == "function") {
                    d = he, l = he.return;
                    try {
                      o = d, Ce.props = o.memoizedProps, Ce.state = o.memoizedState, Ce.componentWillUnmount();
                    } catch (Me) {
                      ct(d, l, Me);
                    }
                  }
                  break;
                case 5:
                  Ui(he, he.return);
                  break;
                case 22:
                  if (he.memoizedState !== null) {
                    ty(ge);
                    continue;
                  }
              }
              be !== null ? (be.return = he, _e = be) : ty(ge);
            }
            me = me.sibling;
          }
          e: for (me = null, ge = n; ; ) {
            if (ge.tag === 5) {
              if (me === null) {
                me = ge;
                try {
                  x = ge.stateNode, ae ? (_ = x.style, typeof _.setProperty == "function" ? _.setProperty("display", "none", "important") : _.display = "none") : (B = ge.stateNode, G = ge.memoizedProps.style, P = G != null && G.hasOwnProperty("display") ? G.display : null, B.style.display = xi("display", P));
                } catch (Me) {
                  ct(n, n.return, Me);
                }
              }
            } else if (ge.tag === 6) {
              if (me === null) try {
                ge.stateNode.nodeValue = ae ? "" : ge.memoizedProps;
              } catch (Me) {
                ct(n, n.return, Me);
              }
            } else if ((ge.tag !== 22 && ge.tag !== 23 || ge.memoizedState === null || ge === n) && ge.child !== null) {
              ge.child.return = ge, ge = ge.child;
              continue;
            }
            if (ge === n) break e;
            for (; ge.sibling === null; ) {
              if (ge.return === null || ge.return === n) break e;
              me === ge && (me = null), ge = ge.return;
            }
            me === ge && (me = null), ge.sibling.return = ge.return, ge = ge.sibling;
          }
        }
        break;
      case 19:
        On(o, n), tr(n), d & 4 && Q0(n);
        break;
      case 21:
        break;
      default:
        On(
          o,
          n
        ), tr(n);
    }
  }
  function tr(n) {
    var o = n.flags;
    if (o & 2) {
      try {
        e: {
          for (var l = n.return; l !== null; ) {
            if (X0(l)) {
              var d = l;
              break e;
            }
            l = l.return;
          }
          throw Error(r(160));
        }
        switch (d.tag) {
          case 5:
            var x = d.stateNode;
            d.flags & 32 && (Rn(x, ""), d.flags &= -33);
            var _ = q0(n);
            Pf(n, _, x);
            break;
          case 3:
          case 4:
            var P = d.stateNode.containerInfo, B = q0(n);
            Nf(n, B, P);
            break;
          default:
            throw Error(r(161));
        }
      } catch (G) {
        ct(n, n.return, G);
      }
      n.flags &= -3;
    }
    o & 4096 && (n.flags &= -4097);
  }
  function mE(n, o, l) {
    _e = n, J0(n);
  }
  function J0(n, o, l) {
    for (var d = (n.mode & 1) !== 0; _e !== null; ) {
      var x = _e, _ = x.child;
      if (x.tag === 22 && d) {
        var P = x.memoizedState !== null || Jl;
        if (!P) {
          var B = x.alternate, G = B !== null && B.memoizedState !== null || Ft;
          B = Jl;
          var ae = Ft;
          if (Jl = P, (Ft = G) && !ae) for (_e = x; _e !== null; ) P = _e, G = P.child, P.tag === 22 && P.memoizedState !== null ? ny(x) : G !== null ? (G.return = P, _e = G) : ny(x);
          for (; _ !== null; ) _e = _, J0(_), _ = _.sibling;
          _e = x, Jl = B, Ft = ae;
        }
        ey(n);
      } else (x.subtreeFlags & 8772) !== 0 && _ !== null ? (_.return = x, _e = _) : ey(n);
    }
  }
  function ey(n) {
    for (; _e !== null; ) {
      var o = _e;
      if ((o.flags & 8772) !== 0) {
        var l = o.alternate;
        try {
          if ((o.flags & 8772) !== 0) switch (o.tag) {
            case 0:
            case 11:
            case 15:
              Ft || ec(5, o);
              break;
            case 1:
              var d = o.stateNode;
              if (o.flags & 4 && !Ft) if (l === null) d.componentDidMount();
              else {
                var x = o.elementType === o.type ? l.memoizedProps : An(o.type, l.memoizedProps);
                d.componentDidUpdate(x, l.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
              }
              var _ = o.updateQueue;
              _ !== null && t0(o, _, d);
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
                t0(o, P, l);
              }
              break;
            case 5:
              var B = o.stateNode;
              if (l === null && o.flags & 4) {
                l = B;
                var G = o.memoizedProps;
                switch (o.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    G.autoFocus && l.focus();
                    break;
                  case "img":
                    G.src && (l.src = G.src);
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
                var ae = o.alternate;
                if (ae !== null) {
                  var me = ae.memoizedState;
                  if (me !== null) {
                    var ge = me.dehydrated;
                    ge !== null && Fs(ge);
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
          Ft || o.flags & 512 && Mf(o);
        } catch (he) {
          ct(o, o.return, he);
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
  function ty(n) {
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
  function ny(n) {
    for (; _e !== null; ) {
      var o = _e;
      try {
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            var l = o.return;
            try {
              ec(4, o);
            } catch (G) {
              ct(o, l, G);
            }
            break;
          case 1:
            var d = o.stateNode;
            if (typeof d.componentDidMount == "function") {
              var x = o.return;
              try {
                d.componentDidMount();
              } catch (G) {
                ct(o, x, G);
              }
            }
            var _ = o.return;
            try {
              Mf(o);
            } catch (G) {
              ct(o, _, G);
            }
            break;
          case 5:
            var P = o.return;
            try {
              Mf(o);
            } catch (G) {
              ct(o, P, G);
            }
        }
      } catch (G) {
        ct(o, o.return, G);
      }
      if (o === n) {
        _e = null;
        break;
      }
      var B = o.sibling;
      if (B !== null) {
        B.return = o.return, _e = B;
        break;
      }
      _e = o.return;
    }
  }
  var gE = Math.ceil, tc = M.ReactCurrentDispatcher, Rf = M.ReactCurrentOwner, kn = M.ReactCurrentBatchConfig, We = 0, Et = null, pt = null, Tt = 0, dn = 0, Yi = eo(0), vt = 0, ca = null, Vo = 0, nc = 0, jf = 0, ua = null, Kt = null, If = 0, Gi = 1 / 0, Sr = null, rc = !1, Tf = null, so = null, oc = !1, ao = null, ic = 0, da = 0, Df = null, sc = -1, ac = 0;
  function Ut() {
    return (We & 6) !== 0 ? it() : sc !== -1 ? sc : sc = it();
  }
  function lo(n) {
    return (n.mode & 1) === 0 ? 1 : (We & 2) !== 0 && Tt !== 0 ? Tt & -Tt : JC.transition !== null ? (ac === 0 && (ac = gl()), ac) : (n = Ge, n !== 0 || (n = window.event, n = n === void 0 ? 16 : og(n.type)), n);
  }
  function Ln(n, o, l, d) {
    if (50 < da) throw da = 0, Df = null, Error(r(185));
    Do(n, l, d), ((We & 2) === 0 || n !== Et) && (n === Et && ((We & 2) === 0 && (nc |= l), vt === 4 && co(n, Tt)), Qt(n, d), l === 1 && We === 0 && (o.mode & 1) === 0 && (Gi = it() + 500, Al && no()));
  }
  function Qt(n, o) {
    var l = n.callbackNode;
    ml(n, o);
    var d = gr(n, n === Et ? Tt : 0);
    if (d === 0) l !== null && dl(l), n.callbackNode = null, n.callbackPriority = 0;
    else if (o = d & -d, n.callbackPriority !== o) {
      if (l != null && dl(l), o === 1) n.tag === 0 ? ZC(oy.bind(null, n)) : Bg(oy.bind(null, n)), XC(function() {
        (We & 6) === 0 && no();
      }), l = null;
      else {
        switch (Km(d)) {
          case 1:
            l = Ds;
            break;
          case 4:
            l = pl;
            break;
          case 16:
            l = ki;
            break;
          case 536870912:
            l = hl;
            break;
          default:
            l = ki;
        }
        l = fy(l, ry.bind(null, n));
      }
      n.callbackPriority = o, n.callbackNode = l;
    }
  }
  function ry(n, o) {
    if (sc = -1, ac = 0, (We & 6) !== 0) throw Error(r(327));
    var l = n.callbackNode;
    if (Xi() && n.callbackNode !== l) return null;
    var d = gr(n, n === Et ? Tt : 0);
    if (d === 0) return null;
    if ((d & 30) !== 0 || (d & n.expiredLanes) !== 0 || o) o = lc(n, d);
    else {
      o = d;
      var x = We;
      We |= 2;
      var _ = sy();
      (Et !== n || Tt !== o) && (Sr = null, Gi = it() + 500, Wo(n, o));
      do
        try {
          xE();
          break;
        } catch (B) {
          iy(n, B);
        }
      while (!0);
      Qd(), tc.current = _, We = x, pt !== null ? o = 0 : (Et = null, Tt = 0, o = vt);
    }
    if (o !== 0) {
      if (o === 2 && (x = As(n), x !== 0 && (d = x, o = Af(n, x))), o === 1) throw l = ca, Wo(n, 0), co(n, d), Qt(n, it()), l;
      if (o === 6) co(n, d);
      else {
        if (x = n.current.alternate, (d & 30) === 0 && !yE(x) && (o = lc(n, d), o === 2 && (_ = As(n), _ !== 0 && (d = _, o = Af(n, _))), o === 1)) throw l = ca, Wo(n, 0), co(n, d), Qt(n, it()), l;
        switch (n.finishedWork = x, n.finishedLanes = d, o) {
          case 0:
          case 1:
            throw Error(r(345));
          case 2:
            Uo(n, Kt, Sr);
            break;
          case 3:
            if (co(n, d), (d & 130023424) === d && (o = If + 500 - it(), 10 < o)) {
              if (gr(n, 0) !== 0) break;
              if (x = n.suspendedLanes, (x & d) !== d) {
                Ut(), n.pingedLanes |= n.suspendedLanes & x;
                break;
              }
              n.timeoutHandle = Fd(Uo.bind(null, n, Kt, Sr), o);
              break;
            }
            Uo(n, Kt, Sr);
            break;
          case 4:
            if (co(n, d), (d & 4194240) === d) break;
            for (o = n.eventTimes, x = -1; 0 < d; ) {
              var P = 31 - an(d);
              _ = 1 << P, P = o[P], P > x && (x = P), d &= ~_;
            }
            if (d = x, d = it() - d, d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * gE(d / 1960)) - d, 10 < d) {
              n.timeoutHandle = Fd(Uo.bind(null, n, Kt, Sr), d);
              break;
            }
            Uo(n, Kt, Sr);
            break;
          case 5:
            Uo(n, Kt, Sr);
            break;
          default:
            throw Error(r(329));
        }
      }
    }
    return Qt(n, it()), n.callbackNode === l ? ry.bind(null, n) : null;
  }
  function Af(n, o) {
    var l = ua;
    return n.current.memoizedState.isDehydrated && (Wo(n, o).flags |= 256), n = lc(n, o), n !== 2 && (o = Kt, Kt = l, o !== null && zf(o)), n;
  }
  function zf(n) {
    Kt === null ? Kt = n : Kt.push.apply(Kt, n);
  }
  function yE(n) {
    for (var o = n; ; ) {
      if (o.flags & 16384) {
        var l = o.updateQueue;
        if (l !== null && (l = l.stores, l !== null)) for (var d = 0; d < l.length; d++) {
          var x = l[d], _ = x.getSnapshot;
          x = x.value;
          try {
            if (!Tn(_(), x)) return !1;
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
  function co(n, o) {
    for (o &= ~jf, o &= ~nc, n.suspendedLanes |= o, n.pingedLanes &= ~o, n = n.expirationTimes; 0 < o; ) {
      var l = 31 - an(o), d = 1 << l;
      n[l] = -1, o &= ~d;
    }
  }
  function oy(n) {
    if ((We & 6) !== 0) throw Error(r(327));
    Xi();
    var o = gr(n, 0);
    if ((o & 1) === 0) return Qt(n, it()), null;
    var l = lc(n, o);
    if (n.tag !== 0 && l === 2) {
      var d = As(n);
      d !== 0 && (o = d, l = Af(n, d));
    }
    if (l === 1) throw l = ca, Wo(n, 0), co(n, o), Qt(n, it()), l;
    if (l === 6) throw Error(r(345));
    return n.finishedWork = n.current.alternate, n.finishedLanes = o, Uo(n, Kt, Sr), Qt(n, it()), null;
  }
  function Of(n, o) {
    var l = We;
    We |= 1;
    try {
      return n(o);
    } finally {
      We = l, We === 0 && (Gi = it() + 500, Al && no());
    }
  }
  function Bo(n) {
    ao !== null && ao.tag === 0 && (We & 6) === 0 && Xi();
    var o = We;
    We |= 1;
    var l = kn.transition, d = Ge;
    try {
      if (kn.transition = null, Ge = 1, n) return n();
    } finally {
      Ge = d, kn.transition = l, We = o, (We & 6) === 0 && no();
    }
  }
  function Lf() {
    dn = Yi.current, tt(Yi);
  }
  function Wo(n, o) {
    n.finishedWork = null, n.finishedLanes = 0;
    var l = n.timeoutHandle;
    if (l !== -1 && (n.timeoutHandle = -1, GC(l)), pt !== null) for (l = pt.return; l !== null; ) {
      var d = l;
      switch (Yd(d), d.tag) {
        case 1:
          d = d.type.childContextTypes, d != null && Tl();
          break;
        case 3:
          Bi(), tt(Gt), tt(Ot), sf();
          break;
        case 5:
          rf(d);
          break;
        case 4:
          Bi();
          break;
        case 13:
          tt(st);
          break;
        case 19:
          tt(st);
          break;
        case 10:
          Zd(d.type._context);
          break;
        case 22:
        case 23:
          Lf();
      }
      l = l.return;
    }
    if (Et = n, pt = n = uo(n.current, null), Tt = dn = o, vt = 0, ca = null, jf = nc = Vo = 0, Kt = ua = null, $o !== null) {
      for (o = 0; o < $o.length; o++) if (l = $o[o], d = l.interleaved, d !== null) {
        l.interleaved = null;
        var x = d.next, _ = l.pending;
        if (_ !== null) {
          var P = _.next;
          _.next = x, d.next = P;
        }
        l.pending = d;
      }
      $o = null;
    }
    return n;
  }
  function iy(n, o) {
    do {
      var l = pt;
      try {
        if (Qd(), Ul.current = ql, Yl) {
          for (var d = at.memoizedState; d !== null; ) {
            var x = d.queue;
            x !== null && (x.pending = null), d = d.next;
          }
          Yl = !1;
        }
        if (Ho = 0, Ct = yt = at = null, ra = !1, oa = 0, Rf.current = null, l === null || l.return === null) {
          vt = 1, ca = o, pt = null;
          break;
        }
        e: {
          var _ = n, P = l.return, B = l, G = o;
          if (o = Tt, B.flags |= 32768, G !== null && typeof G == "object" && typeof G.then == "function") {
            var ae = G, me = B, ge = me.tag;
            if ((me.mode & 1) === 0 && (ge === 0 || ge === 11 || ge === 15)) {
              var he = me.alternate;
              he ? (me.updateQueue = he.updateQueue, me.memoizedState = he.memoizedState, me.lanes = he.lanes) : (me.updateQueue = null, me.memoizedState = null);
            }
            var be = R0(P);
            if (be !== null) {
              be.flags &= -257, j0(be, P, B, _, o), be.mode & 1 && P0(_, ae, o), o = be, G = ae;
              var Ce = o.updateQueue;
              if (Ce === null) {
                var Me = /* @__PURE__ */ new Set();
                Me.add(G), o.updateQueue = Me;
              } else Ce.add(G);
              break e;
            } else {
              if ((o & 1) === 0) {
                P0(_, ae, o), $f();
                break e;
              }
              G = Error(r(426));
            }
          } else if (ot && B.mode & 1) {
            var ut = R0(P);
            if (ut !== null) {
              (ut.flags & 65536) === 0 && (ut.flags |= 256), j0(ut, P, B, _, o), qd(Wi(G, B));
              break e;
            }
          }
          _ = G = Wi(G, B), vt !== 4 && (vt = 2), ua === null ? ua = [_] : ua.push(_), _ = P;
          do {
            switch (_.tag) {
              case 3:
                _.flags |= 65536, o &= -o, _.lanes |= o;
                var ne = M0(_, G, o);
                e0(_, ne);
                break e;
              case 1:
                B = G;
                var Z = _.type, re = _.stateNode;
                if ((_.flags & 128) === 0 && (typeof Z.getDerivedStateFromError == "function" || re !== null && typeof re.componentDidCatch == "function" && (so === null || !so.has(re)))) {
                  _.flags |= 65536, o &= -o, _.lanes |= o;
                  var ye = N0(_, B, o);
                  e0(_, ye);
                  break e;
                }
            }
            _ = _.return;
          } while (_ !== null);
        }
        ly(l);
      } catch (Ne) {
        o = Ne, pt === l && l !== null && (pt = l = l.return);
        continue;
      }
      break;
    } while (!0);
  }
  function sy() {
    var n = tc.current;
    return tc.current = ql, n === null ? ql : n;
  }
  function $f() {
    (vt === 0 || vt === 3 || vt === 2) && (vt = 4), Et === null || (Vo & 268435455) === 0 && (nc & 268435455) === 0 || co(Et, Tt);
  }
  function lc(n, o) {
    var l = We;
    We |= 2;
    var d = sy();
    (Et !== n || Tt !== o) && (Sr = null, Wo(n, o));
    do
      try {
        vE();
        break;
      } catch (x) {
        iy(n, x);
      }
    while (!0);
    if (Qd(), We = l, tc.current = d, pt !== null) throw Error(r(261));
    return Et = null, Tt = 0, vt;
  }
  function vE() {
    for (; pt !== null; ) ay(pt);
  }
  function xE() {
    for (; pt !== null && !ad(); ) ay(pt);
  }
  function ay(n) {
    var o = dy(n.alternate, n, dn);
    n.memoizedProps = n.pendingProps, o === null ? ly(n) : pt = o, Rf.current = null;
  }
  function ly(n) {
    var o = n;
    do {
      var l = o.alternate;
      if (n = o.return, (o.flags & 32768) === 0) {
        if (l = dE(l, o, dn), l !== null) {
          pt = l;
          return;
        }
      } else {
        if (l = fE(l, o), l !== null) {
          l.flags &= 32767, pt = l;
          return;
        }
        if (n !== null) n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null;
        else {
          vt = 6, pt = null;
          return;
        }
      }
      if (o = o.sibling, o !== null) {
        pt = o;
        return;
      }
      pt = o = n;
    } while (o !== null);
    vt === 0 && (vt = 5);
  }
  function Uo(n, o, l) {
    var d = Ge, x = kn.transition;
    try {
      kn.transition = null, Ge = 1, wE(n, o, l, d);
    } finally {
      kn.transition = x, Ge = d;
    }
    return null;
  }
  function wE(n, o, l, d) {
    do
      Xi();
    while (ao !== null);
    if ((We & 6) !== 0) throw Error(r(327));
    l = n.finishedWork;
    var x = n.finishedLanes;
    if (l === null) return null;
    if (n.finishedWork = null, n.finishedLanes = 0, l === n.current) throw Error(r(177));
    n.callbackNode = null, n.callbackPriority = 0;
    var _ = l.lanes | l.childLanes;
    if (md(n, _), n === Et && (pt = Et = null, Tt = 0), (l.subtreeFlags & 2064) === 0 && (l.flags & 2064) === 0 || oc || (oc = !0, fy(ki, function() {
      return Xi(), null;
    })), _ = (l.flags & 15990) !== 0, (l.subtreeFlags & 15990) !== 0 || _) {
      _ = kn.transition, kn.transition = null;
      var P = Ge;
      Ge = 1;
      var B = We;
      We |= 4, Rf.current = null, hE(n, l), Z0(l, n), FC(Ld), xl = !!Od, Ld = Od = null, n.current = l, mE(l), fl(), We = B, Ge = P, kn.transition = _;
    } else n.current = l;
    if (oc && (oc = !1, ao = n, ic = x), _ = n.pendingLanes, _ === 0 && (so = null), ud(l.stateNode), Qt(n, it()), o !== null) for (d = n.onRecoverableError, l = 0; l < o.length; l++) x = o[l], d(x.value, { componentStack: x.stack, digest: x.digest });
    if (rc) throw rc = !1, n = Tf, Tf = null, n;
    return (ic & 1) !== 0 && n.tag !== 0 && Xi(), _ = n.pendingLanes, (_ & 1) !== 0 ? n === Df ? da++ : (da = 0, Df = n) : da = 0, no(), null;
  }
  function Xi() {
    if (ao !== null) {
      var n = Km(ic), o = kn.transition, l = Ge;
      try {
        if (kn.transition = null, Ge = 16 > n ? 16 : n, ao === null) var d = !1;
        else {
          if (n = ao, ao = null, ic = 0, (We & 6) !== 0) throw Error(r(331));
          var x = We;
          for (We |= 4, _e = n.current; _e !== null; ) {
            var _ = _e, P = _.child;
            if ((_e.flags & 16) !== 0) {
              var B = _.deletions;
              if (B !== null) {
                for (var G = 0; G < B.length; G++) {
                  var ae = B[G];
                  for (_e = ae; _e !== null; ) {
                    var me = _e;
                    switch (me.tag) {
                      case 0:
                      case 11:
                      case 15:
                        la(8, me, _);
                    }
                    var ge = me.child;
                    if (ge !== null) ge.return = me, _e = ge;
                    else for (; _e !== null; ) {
                      me = _e;
                      var he = me.sibling, be = me.return;
                      if (G0(me), me === ae) {
                        _e = null;
                        break;
                      }
                      if (he !== null) {
                        he.return = be, _e = he;
                        break;
                      }
                      _e = be;
                    }
                  }
                }
                var Ce = _.alternate;
                if (Ce !== null) {
                  var Me = Ce.child;
                  if (Me !== null) {
                    Ce.child = null;
                    do {
                      var ut = Me.sibling;
                      Me.sibling = null, Me = ut;
                    } while (Me !== null);
                  }
                }
                _e = _;
              }
            }
            if ((_.subtreeFlags & 2064) !== 0 && P !== null) P.return = _, _e = P;
            else e: for (; _e !== null; ) {
              if (_ = _e, (_.flags & 2048) !== 0) switch (_.tag) {
                case 0:
                case 11:
                case 15:
                  la(9, _, _.return);
              }
              var ne = _.sibling;
              if (ne !== null) {
                ne.return = _.return, _e = ne;
                break e;
              }
              _e = _.return;
            }
          }
          var Z = n.current;
          for (_e = Z; _e !== null; ) {
            P = _e;
            var re = P.child;
            if ((P.subtreeFlags & 2064) !== 0 && re !== null) re.return = P, _e = re;
            else e: for (P = Z; _e !== null; ) {
              if (B = _e, (B.flags & 2048) !== 0) try {
                switch (B.tag) {
                  case 0:
                  case 11:
                  case 15:
                    ec(9, B);
                }
              } catch (Ne) {
                ct(B, B.return, Ne);
              }
              if (B === P) {
                _e = null;
                break e;
              }
              var ye = B.sibling;
              if (ye !== null) {
                ye.return = B.return, _e = ye;
                break e;
              }
              _e = B.return;
            }
          }
          if (We = x, no(), sn && typeof sn.onPostCommitFiberRoot == "function") try {
            sn.onPostCommitFiberRoot(_i, n);
          } catch {
          }
          d = !0;
        }
        return d;
      } finally {
        Ge = l, kn.transition = o;
      }
    }
    return !1;
  }
  function cy(n, o, l) {
    o = Wi(l, o), o = M0(n, o, 1), n = oo(n, o, 1), o = Ut(), n !== null && (Do(n, 1, o), Qt(n, o));
  }
  function ct(n, o, l) {
    if (n.tag === 3) cy(n, n, l);
    else for (; o !== null; ) {
      if (o.tag === 3) {
        cy(o, n, l);
        break;
      } else if (o.tag === 1) {
        var d = o.stateNode;
        if (typeof o.type.getDerivedStateFromError == "function" || typeof d.componentDidCatch == "function" && (so === null || !so.has(d))) {
          n = Wi(l, n), n = N0(o, n, 1), o = oo(o, n, 1), n = Ut(), o !== null && (Do(o, 1, n), Qt(o, n));
          break;
        }
      }
      o = o.return;
    }
  }
  function bE(n, o, l) {
    var d = n.pingCache;
    d !== null && d.delete(o), o = Ut(), n.pingedLanes |= n.suspendedLanes & l, Et === n && (Tt & l) === l && (vt === 4 || vt === 3 && (Tt & 130023424) === Tt && 500 > it() - If ? Wo(n, 0) : jf |= l), Qt(n, o);
  }
  function uy(n, o) {
    o === 0 && ((n.mode & 1) === 0 ? o = 1 : (o = Ci, Ci <<= 1, (Ci & 130023424) === 0 && (Ci = 4194304)));
    var l = Ut();
    n = br(n, o), n !== null && (Do(n, o, l), Qt(n, l));
  }
  function kE(n) {
    var o = n.memoizedState, l = 0;
    o !== null && (l = o.retryLane), uy(n, l);
  }
  function _E(n, o) {
    var l = 0;
    switch (n.tag) {
      case 13:
        var d = n.stateNode, x = n.memoizedState;
        x !== null && (l = x.retryLane);
        break;
      case 19:
        d = n.stateNode;
        break;
      default:
        throw Error(r(314));
    }
    d !== null && d.delete(o), uy(n, l);
  }
  var dy;
  dy = function(n, o, l) {
    if (n !== null) if (n.memoizedProps !== o.pendingProps || Gt.current) qt = !0;
    else {
      if ((n.lanes & l) === 0 && (o.flags & 128) === 0) return qt = !1, uE(n, o, l);
      qt = (n.flags & 131072) !== 0;
    }
    else qt = !1, ot && (o.flags & 1048576) !== 0 && Wg(o, Ol, o.index);
    switch (o.lanes = 0, o.tag) {
      case 2:
        var d = o.type;
        Zl(n, o), n = o.pendingProps;
        var x = zi(o, Ot.current);
        Vi(o, l), x = cf(null, o, d, n, x, l);
        var _ = uf();
        return o.flags |= 1, typeof x == "object" && x !== null && typeof x.render == "function" && x.$$typeof === void 0 ? (o.tag = 1, o.memoizedState = null, o.updateQueue = null, Xt(d) ? (_ = !0, Dl(o)) : _ = !1, o.memoizedState = x.state !== null && x.state !== void 0 ? x.state : null, tf(o), x.updater = Kl, o.stateNode = x, x._reactInternals = o, gf(o, d, n, l), o = wf(null, o, d, !0, _, l)) : (o.tag = 0, ot && _ && Ud(o), Wt(null, o, x, l), o = o.child), o;
      case 16:
        d = o.elementType;
        e: {
          switch (Zl(n, o), n = o.pendingProps, x = d._init, d = x(d._payload), o.type = d, x = o.tag = CE(d), n = An(d, n), x) {
            case 0:
              o = xf(null, o, d, n, l);
              break e;
            case 1:
              o = O0(null, o, d, n, l);
              break e;
            case 11:
              o = I0(null, o, d, n, l);
              break e;
            case 14:
              o = T0(null, o, d, An(d.type, n), l);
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
        return d = o.type, x = o.pendingProps, x = o.elementType === d ? x : An(d, x), xf(n, o, d, x, l);
      case 1:
        return d = o.type, x = o.pendingProps, x = o.elementType === d ? x : An(d, x), O0(n, o, d, x, l);
      case 3:
        e: {
          if (L0(o), n === null) throw Error(r(387));
          d = o.pendingProps, _ = o.memoizedState, x = _.element, Jg(n, o), Bl(o, d, null, l);
          var P = o.memoizedState;
          if (d = P.element, _.isDehydrated) if (_ = { element: d, isDehydrated: !1, cache: P.cache, pendingSuspenseBoundaries: P.pendingSuspenseBoundaries, transitions: P.transitions }, o.updateQueue.baseState = _, o.memoizedState = _, o.flags & 256) {
            x = Wi(Error(r(423)), o), o = $0(n, o, d, l, x);
            break e;
          } else if (d !== x) {
            x = Wi(Error(r(424)), o), o = $0(n, o, d, l, x);
            break e;
          } else for (un = Jr(o.stateNode.containerInfo.firstChild), cn = o, ot = !0, Dn = null, l = Qg(o, null, d, l), o.child = l; l; ) l.flags = l.flags & -3 | 4096, l = l.sibling;
          else {
            if ($i(), d === x) {
              o = _r(n, o, l);
              break e;
            }
            Wt(n, o, d, l);
          }
          o = o.child;
        }
        return o;
      case 5:
        return n0(o), n === null && Xd(o), d = o.type, x = o.pendingProps, _ = n !== null ? n.memoizedProps : null, P = x.children, $d(d, x) ? P = null : _ !== null && $d(d, _) && (o.flags |= 32), z0(n, o), Wt(n, o, P, l), o.child;
      case 6:
        return n === null && Xd(o), null;
      case 13:
        return F0(n, o, l);
      case 4:
        return nf(o, o.stateNode.containerInfo), d = o.pendingProps, n === null ? o.child = Fi(o, null, d, l) : Wt(n, o, d, l), o.child;
      case 11:
        return d = o.type, x = o.pendingProps, x = o.elementType === d ? x : An(d, x), I0(n, o, d, x, l);
      case 7:
        return Wt(n, o, o.pendingProps, l), o.child;
      case 8:
        return Wt(n, o, o.pendingProps.children, l), o.child;
      case 12:
        return Wt(n, o, o.pendingProps.children, l), o.child;
      case 10:
        e: {
          if (d = o.type._context, x = o.pendingProps, _ = o.memoizedProps, P = x.value, Qe(Fl, d._currentValue), d._currentValue = P, _ !== null) if (Tn(_.value, P)) {
            if (_.children === x.children && !Gt.current) {
              o = _r(n, o, l);
              break e;
            }
          } else for (_ = o.child, _ !== null && (_.return = o); _ !== null; ) {
            var B = _.dependencies;
            if (B !== null) {
              P = _.child;
              for (var G = B.firstContext; G !== null; ) {
                if (G.context === d) {
                  if (_.tag === 1) {
                    G = kr(-1, l & -l), G.tag = 2;
                    var ae = _.updateQueue;
                    if (ae !== null) {
                      ae = ae.shared;
                      var me = ae.pending;
                      me === null ? G.next = G : (G.next = me.next, me.next = G), ae.pending = G;
                    }
                  }
                  _.lanes |= l, G = _.alternate, G !== null && (G.lanes |= l), Jd(
                    _.return,
                    l,
                    o
                  ), B.lanes |= l;
                  break;
                }
                G = G.next;
              }
            } else if (_.tag === 10) P = _.type === o.type ? null : _.child;
            else if (_.tag === 18) {
              if (P = _.return, P === null) throw Error(r(341));
              P.lanes |= l, B = P.alternate, B !== null && (B.lanes |= l), Jd(P, l, o), P = _.sibling;
            } else P = _.child;
            if (P !== null) P.return = _;
            else for (P = _; P !== null; ) {
              if (P === o) {
                P = null;
                break;
              }
              if (_ = P.sibling, _ !== null) {
                _.return = P.return, P = _;
                break;
              }
              P = P.return;
            }
            _ = P;
          }
          Wt(n, o, x.children, l), o = o.child;
        }
        return o;
      case 9:
        return x = o.type, d = o.pendingProps.children, Vi(o, l), x = wn(x), d = d(x), o.flags |= 1, Wt(n, o, d, l), o.child;
      case 14:
        return d = o.type, x = An(d, o.pendingProps), x = An(d.type, x), T0(n, o, d, x, l);
      case 15:
        return D0(n, o, o.type, o.pendingProps, l);
      case 17:
        return d = o.type, x = o.pendingProps, x = o.elementType === d ? x : An(d, x), Zl(n, o), o.tag = 1, Xt(d) ? (n = !0, Dl(o)) : n = !1, Vi(o, l), C0(o, d, x), gf(o, d, x, l), wf(null, o, d, !0, n, l);
      case 19:
        return V0(n, o, l);
      case 22:
        return A0(n, o, l);
    }
    throw Error(r(156, o.tag));
  };
  function fy(n, o) {
    return ul(n, o);
  }
  function SE(n, o, l, d) {
    this.tag = n, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = o, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = d, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function _n(n, o, l, d) {
    return new SE(n, o, l, d);
  }
  function Ff(n) {
    return n = n.prototype, !(!n || !n.isReactComponent);
  }
  function CE(n) {
    if (typeof n == "function") return Ff(n) ? 1 : 0;
    if (n != null) {
      if (n = n.$$typeof, n === Q) return 11;
      if (n === W) return 14;
    }
    return 2;
  }
  function uo(n, o) {
    var l = n.alternate;
    return l === null ? (l = _n(n.tag, o, n.key, n.mode), l.elementType = n.elementType, l.type = n.type, l.stateNode = n.stateNode, l.alternate = n, n.alternate = l) : (l.pendingProps = o, l.type = n.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = n.flags & 14680064, l.childLanes = n.childLanes, l.lanes = n.lanes, l.child = n.child, l.memoizedProps = n.memoizedProps, l.memoizedState = n.memoizedState, l.updateQueue = n.updateQueue, o = n.dependencies, l.dependencies = o === null ? null : { lanes: o.lanes, firstContext: o.firstContext }, l.sibling = n.sibling, l.index = n.index, l.ref = n.ref, l;
  }
  function cc(n, o, l, d, x, _) {
    var P = 2;
    if (d = n, typeof n == "function") Ff(n) && (P = 1);
    else if (typeof n == "string") P = 5;
    else e: switch (n) {
      case z:
        return Yo(l.children, x, _, o);
      case L:
        P = 8, x |= 8;
        break;
      case H:
        return n = _n(12, l, o, x | 2), n.elementType = H, n.lanes = _, n;
      case Y:
        return n = _n(13, l, o, x), n.elementType = Y, n.lanes = _, n;
      case I:
        return n = _n(19, l, o, x), n.elementType = I, n.lanes = _, n;
      case F:
        return uc(l, x, _, o);
      default:
        if (typeof n == "object" && n !== null) switch (n.$$typeof) {
          case X:
            P = 10;
            break e;
          case U:
            P = 9;
            break e;
          case Q:
            P = 11;
            break e;
          case W:
            P = 14;
            break e;
          case V:
            P = 16, d = null;
            break e;
        }
        throw Error(r(130, n == null ? n : typeof n, ""));
    }
    return o = _n(P, l, o, x), o.elementType = n, o.type = d, o.lanes = _, o;
  }
  function Yo(n, o, l, d) {
    return n = _n(7, n, d, o), n.lanes = l, n;
  }
  function uc(n, o, l, d) {
    return n = _n(22, n, d, o), n.elementType = F, n.lanes = l, n.stateNode = { isHidden: !1 }, n;
  }
  function Hf(n, o, l) {
    return n = _n(6, n, null, o), n.lanes = l, n;
  }
  function Vf(n, o, l) {
    return o = _n(4, n.children !== null ? n.children : [], n.key, o), o.lanes = l, o.stateNode = { containerInfo: n.containerInfo, pendingChildren: null, implementation: n.implementation }, o;
  }
  function EE(n, o, l, d, x) {
    this.tag = o, this.containerInfo = n, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = To(0), this.expirationTimes = To(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = To(0), this.identifierPrefix = d, this.onRecoverableError = x, this.mutableSourceEagerHydrationData = null;
  }
  function Bf(n, o, l, d, x, _, P, B, G) {
    return n = new EE(n, o, l, B, G), o === 1 ? (o = 1, _ === !0 && (o |= 8)) : o = 0, _ = _n(3, null, null, o), n.current = _, _.stateNode = n, _.memoizedState = { element: d, isDehydrated: l, cache: null, transitions: null, pendingSuspenseBoundaries: null }, tf(_), n;
  }
  function ME(n, o, l) {
    var d = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: R, key: d == null ? null : "" + d, children: n, containerInfo: o, implementation: l };
  }
  function py(n) {
    if (!n) return to;
    n = n._reactInternals;
    e: {
      if (Qn(n) !== n || n.tag !== 1) throw Error(r(170));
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
      if (Xt(l)) return Hg(n, l, o);
    }
    return o;
  }
  function hy(n, o, l, d, x, _, P, B, G) {
    return n = Bf(l, d, !0, n, x, _, P, B, G), n.context = py(null), l = n.current, d = Ut(), x = lo(l), _ = kr(d, x), _.callback = o ?? null, oo(l, _, x), n.current.lanes = x, Do(n, x, d), Qt(n, d), n;
  }
  function dc(n, o, l, d) {
    var x = o.current, _ = Ut(), P = lo(x);
    return l = py(l), o.context === null ? o.context = l : o.pendingContext = l, o = kr(_, P), o.payload = { element: n }, d = d === void 0 ? null : d, d !== null && (o.callback = d), n = oo(x, o, P), n !== null && (Ln(n, x, P, _), Vl(n, x, P)), P;
  }
  function fc(n) {
    if (n = n.current, !n.child) return null;
    switch (n.child.tag) {
      case 5:
        return n.child.stateNode;
      default:
        return n.child.stateNode;
    }
  }
  function my(n, o) {
    if (n = n.memoizedState, n !== null && n.dehydrated !== null) {
      var l = n.retryLane;
      n.retryLane = l !== 0 && l < o ? l : o;
    }
  }
  function Wf(n, o) {
    my(n, o), (n = n.alternate) && my(n, o);
  }
  function NE() {
    return null;
  }
  var gy = typeof reportError == "function" ? reportError : function(n) {
    console.error(n);
  };
  function Uf(n) {
    this._internalRoot = n;
  }
  pc.prototype.render = Uf.prototype.render = function(n) {
    var o = this._internalRoot;
    if (o === null) throw Error(r(409));
    dc(n, o, null, null);
  }, pc.prototype.unmount = Uf.prototype.unmount = function() {
    var n = this._internalRoot;
    if (n !== null) {
      this._internalRoot = null;
      var o = n.containerInfo;
      Bo(function() {
        dc(null, n, null, null);
      }), o[yr] = null;
    }
  };
  function pc(n) {
    this._internalRoot = n;
  }
  pc.prototype.unstable_scheduleHydration = function(n) {
    if (n) {
      var o = Jm();
      n = { blockedOn: null, target: n, priority: o };
      for (var l = 0; l < Kr.length && o !== 0 && o < Kr[l].priority; l++) ;
      Kr.splice(l, 0, n), l === 0 && ng(n);
    }
  };
  function Yf(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11);
  }
  function hc(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11 && (n.nodeType !== 8 || n.nodeValue !== " react-mount-point-unstable "));
  }
  function yy() {
  }
  function PE(n, o, l, d, x) {
    if (x) {
      if (typeof d == "function") {
        var _ = d;
        d = function() {
          var ae = fc(P);
          _.call(ae);
        };
      }
      var P = hy(o, d, n, 0, null, !1, !1, "", yy);
      return n._reactRootContainer = P, n[yr] = P.current, qs(n.nodeType === 8 ? n.parentNode : n), Bo(), P;
    }
    for (; x = n.lastChild; ) n.removeChild(x);
    if (typeof d == "function") {
      var B = d;
      d = function() {
        var ae = fc(G);
        B.call(ae);
      };
    }
    var G = Bf(n, 0, !1, null, null, !1, !1, "", yy);
    return n._reactRootContainer = G, n[yr] = G.current, qs(n.nodeType === 8 ? n.parentNode : n), Bo(function() {
      dc(o, G, l, d);
    }), G;
  }
  function mc(n, o, l, d, x) {
    var _ = l._reactRootContainer;
    if (_) {
      var P = _;
      if (typeof x == "function") {
        var B = x;
        x = function() {
          var G = fc(P);
          B.call(G);
        };
      }
      dc(o, P, n, x);
    } else P = PE(l, o, n, x, d);
    return fc(P);
  }
  Qm = function(n) {
    switch (n.tag) {
      case 3:
        var o = n.stateNode;
        if (o.current.memoizedState.isDehydrated) {
          var l = Io(o.pendingLanes);
          l !== 0 && (Ei(o, l | 1), Qt(o, it()), (We & 6) === 0 && (Gi = it() + 500, no()));
        }
        break;
      case 13:
        Bo(function() {
          var d = br(n, 1);
          if (d !== null) {
            var x = Ut();
            Ln(d, n, 1, x);
          }
        }), Wf(n, 1);
    }
  }, gd = function(n) {
    if (n.tag === 13) {
      var o = br(n, 134217728);
      if (o !== null) {
        var l = Ut();
        Ln(o, n, 134217728, l);
      }
      Wf(n, 134217728);
    }
  }, Zm = function(n) {
    if (n.tag === 13) {
      var o = lo(n), l = br(n, o);
      if (l !== null) {
        var d = Ut();
        Ln(l, n, o, d);
      }
      Wf(n, o);
    }
  }, Jm = function() {
    return Ge;
  }, eg = function(n, o) {
    var l = Ge;
    try {
      return Ge = n, o();
    } finally {
      Ge = l;
    }
  }, fe = function(n, o, l) {
    switch (o) {
      case "input":
        if (Ie(n, l), o = l.name, l.type === "radio" && o != null) {
          for (l = n; l.parentNode; ) l = l.parentNode;
          for (l = l.querySelectorAll("input[name=" + JSON.stringify("" + o) + '][type="radio"]'), o = 0; o < l.length; o++) {
            var d = l[o];
            if (d !== n && d.form === n.form) {
              var x = Il(d);
              if (!x) throw Error(r(90));
              ue(d), Ie(d, x);
            }
          }
        }
        break;
      case "textarea":
        tn(n, l);
        break;
      case "select":
        o = l.value, o != null && qe(n, !!l.multiple, o, !1);
    }
  }, nn = Of, yn = Bo;
  var RE = { usingClientEntryPoint: !1, Events: [Zs, Di, Il, ze, Ue, Of] }, fa = { findFiberByHostInstance: Ao, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, jE = { bundleType: fa.bundleType, version: fa.version, rendererPackageName: fa.rendererPackageName, rendererConfig: fa.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: M.ReactCurrentDispatcher, findHostInstanceByFiber: function(n) {
    return n = ll(n), n === null ? null : n.stateNode;
  }, findFiberByHostInstance: fa.findFiberByHostInstance || NE, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var gc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!gc.isDisabled && gc.supportsFiber) try {
      _i = gc.inject(jE), sn = gc;
    } catch {
    }
  }
  return Zt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = RE, Zt.createPortal = function(n, o) {
    var l = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Yf(o)) throw Error(r(200));
    return ME(n, o, null, l);
  }, Zt.createRoot = function(n, o) {
    if (!Yf(n)) throw Error(r(299));
    var l = !1, d = "", x = gy;
    return o != null && (o.unstable_strictMode === !0 && (l = !0), o.identifierPrefix !== void 0 && (d = o.identifierPrefix), o.onRecoverableError !== void 0 && (x = o.onRecoverableError)), o = Bf(n, 1, !1, null, null, l, !1, d, x), n[yr] = o.current, qs(n.nodeType === 8 ? n.parentNode : n), new Uf(o);
  }, Zt.findDOMNode = function(n) {
    if (n == null) return null;
    if (n.nodeType === 1) return n;
    var o = n._reactInternals;
    if (o === void 0)
      throw typeof n.render == "function" ? Error(r(188)) : (n = Object.keys(n).join(","), Error(r(268, n)));
    return n = ll(o), n = n === null ? null : n.stateNode, n;
  }, Zt.flushSync = function(n) {
    return Bo(n);
  }, Zt.hydrate = function(n, o, l) {
    if (!hc(o)) throw Error(r(200));
    return mc(null, n, o, !0, l);
  }, Zt.hydrateRoot = function(n, o, l) {
    if (!Yf(n)) throw Error(r(405));
    var d = l != null && l.hydratedSources || null, x = !1, _ = "", P = gy;
    if (l != null && (l.unstable_strictMode === !0 && (x = !0), l.identifierPrefix !== void 0 && (_ = l.identifierPrefix), l.onRecoverableError !== void 0 && (P = l.onRecoverableError)), o = hy(o, null, n, 1, l ?? null, x, !1, _, P), n[yr] = o.current, qs(n), d) for (n = 0; n < d.length; n++) l = d[n], x = l._getVersion, x = x(l._source), o.mutableSourceEagerHydrationData == null ? o.mutableSourceEagerHydrationData = [l, x] : o.mutableSourceEagerHydrationData.push(
      l,
      x
    );
    return new pc(o);
  }, Zt.render = function(n, o, l) {
    if (!hc(o)) throw Error(r(200));
    return mc(null, n, o, !1, l);
  }, Zt.unmountComponentAtNode = function(n) {
    if (!hc(n)) throw Error(r(40));
    return n._reactRootContainer ? (Bo(function() {
      mc(null, null, n, !1, function() {
        n._reactRootContainer = null, n[yr] = null;
      });
    }), !0) : !1;
  }, Zt.unstable_batchedUpdates = Of, Zt.unstable_renderSubtreeIntoContainer = function(n, o, l, d) {
    if (!hc(l)) throw Error(r(200));
    if (n == null || n._reactInternals === void 0) throw Error(r(38));
    return mc(n, o, l, !1, d);
  }, Zt.version = "18.3.1-next-f1338f8080-20240426", Zt;
}
var Ny;
function Lx() {
  if (Ny) return Kf.exports;
  Ny = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (t) {
        console.error(t);
      }
  }
  return e(), Kf.exports = VE(), Kf.exports;
}
var Py;
function BE() {
  if (Py) return vc;
  Py = 1;
  var e = Lx();
  return vc.createRoot = e.createRoot, vc.hydrateRoot = e.hydrateRoot, vc;
}
var WE = BE(), w = Va();
const $x = /* @__PURE__ */ Ox(w), hi = /* @__PURE__ */ AE({
  __proto__: null,
  default: $x
}, [w]), UE = (e) => (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
function YE(e, t, r = []) {
  if (t == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: UE(e),
    size: 24,
    node: t,
    ...r.length > 0 ? { aliases: r } : {}
  };
}
const GE = (e) => {
  let t = "", r = !1;
  for (const i of e) {
    if (i === "-" || i === "_" || i <= " ") {
      r = t.length > 0;
      continue;
    }
    t.length === 0 ? t += i.toLowerCase() : t += r ? i.toUpperCase() : i, r = !1;
  }
  return t;
}, XE = (e) => {
  const t = GE(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, Op = (...e) => {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of r.split(/\s+/))
        i && t.add(i);
  return [...t].join(" ");
}, qi = {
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
function Jf(e) {
  return e != null;
}
function qE(e, t = {}) {
  var y, v;
  const r = t.attributeNames ?? {}, i = (b) => r[b] ?? b, s = e.size ?? e.width ?? qi.width, a = e.size ?? e.height ?? qi.height, c = ((y = e.aliases) == null ? void 0 : y.filter((b) => typeof b == "string" && b.trim() !== "").map((b) => `lucide-${b}`)) ?? [], u = [...e.name ? [`lucide-${e.name}`] : [], ...c], p = ((v = t.className) == null ? void 0 : v.split(" ").filter(Boolean)) ?? [], f = t.includeDefaultClasses === !1 ? Op(...p) : Op("lucide", ...u, ...p);
  let h = t.strokeWidth ?? qi["stroke-width"];
  if (t.absoluteStrokeWidth) {
    const b = Number(h) * Number(e.size ?? e.width ?? qi.width) / Number(t.size ?? t.width ?? qi.width);
    Number.isFinite(b) && (h = b);
  }
  return [
    "svg",
    {
      ...Object.entries(qi).reduce((b, [k, S]) => (b[i(k)] = S, b), {}),
      ..."color" in t && t.color && {
        [i("stroke")]: t.color
      },
      ..."size" in t && Jf(t.size) && {
        [i("width")]: t.size,
        [i("height")]: t.size
      },
      ..."width" in t && Jf(t.width) && {
        [i("width")]: t.width
      },
      ..."height" in t && Jf(t.height) && {
        [i("height")]: t.height
      },
      [i("stroke-width")]: h,
      ...f && {
        [i("class")]: f
      },
      [i("viewBox")]: `0 0 ${s} ${a}`,
      ...t.hasA11yProp === !1 ? {
        [i("aria-hidden")]: "true"
      } : {},
      ..."attributes" in t && t.attributes
    },
    e.node.map((b) => {
      const [k, S, C] = b, N = t.nonScalingStroke ? { [i("vector-effect")]: "non-scaling-stroke", ...S } : S;
      return C ? [k, N, C] : [k, N];
    })
  ];
}
function KE(e, t = {}) {
  return qE(e, {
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
const QE = (e) => {
  if (e == null || typeof e != "object")
    return !1;
  for (const t in e)
    if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null)
      return !0;
  return !1;
}, ZE = w.createContext({}), JE = () => w.useContext(ZE), eM = w.forwardRef(
  ({
    color: e,
    size: t,
    width: r,
    height: i,
    strokeWidth: s,
    absoluteStrokeWidth: a,
    nonScalingStroke: c,
    className: u = "",
    children: p,
    iconNode: f = [],
    icon: h = {
      node: f,
      aliases: [],
      size: 24
    },
    ...m
  }, y) => {
    const {
      size: v = 24,
      strokeWidth: b = 2,
      absoluteStrokeWidth: k = !1,
      nonScalingStroke: S = !1,
      color: C = "currentColor",
      className: N = ""
    } = JE() ?? {}, E = !!p || QE(m), [M, D, R = []] = KE(h, {
      color: e ?? C,
      width: r ?? t ?? v,
      height: i ?? t ?? v,
      strokeWidth: s ?? b,
      absoluteStrokeWidth: a ?? k,
      nonScalingStroke: c ?? S,
      className: Op(N, u),
      hasA11yProp: E,
      attributes: m
    });
    return w.createElement(
      M,
      {
        ref: y,
        ...D
      },
      [
        ...R.map(([z, L]) => w.createElement(z, L)),
        ...Array.isArray(p) ? p : [p]
      ]
    );
  }
);
function pe(e, t = [], r = []) {
  const i = typeof e == "string" ? YE(e, t, r) : e, s = w.forwardRef(
    ({ className: a, ...c }, u) => w.createElement(eM, {
      ref: u,
      icon: i,
      className: a,
      ...c
    })
  );
  return i.name && (s.displayName = XE(i.name)), s;
}
const Fx = {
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
Fx.node;
const xu = pe(Fx), Hx = {
  name: "alarm-clock-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "13", r: "8", key: "3y4lt7" }],
    ["path", { d: "M5 3 2 6", key: "18tl5t" }],
    ["path", { d: "m22 6-3-3", key: "1opdir" }],
    ["path", { d: "M6.38 18.7 4 21", key: "17xu3x" }],
    ["path", { d: "M17.64 18.67 20 21", key: "kv2oe2" }],
    ["path", { d: "m9 13 2 2 4-4", key: "6343dt" }]
  ],
  aliases: ["alarm-check"]
};
Hx.node;
const tM = pe(Hx), Vx = {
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
Vx.node;
const nM = pe(Vx), Bx = {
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
Bx.node;
const rM = pe(Bx), Wx = {
  name: "arrow-down-to-line",
  size: 24,
  node: [
    ["path", { d: "M12 17V3", key: "1cwfxf" }],
    ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
    ["path", { d: "M19 21H5", key: "150jfl" }]
  ]
};
Wx.node;
const oM = pe(Wx), Ux = {
  name: "arrow-up-down",
  size: 24,
  node: [
    ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
    ["path", { d: "M17 20V4", key: "1ejh1v" }],
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }]
  ]
};
Ux.node;
const iM = pe(Ux), Yx = {
  name: "arrow-up-to-line",
  size: 24,
  node: [
    ["path", { d: "M5 3h14", key: "7usisc" }],
    ["path", { d: "m18 13-6-6-6 6", key: "1kf1n9" }],
    ["path", { d: "M12 7v14", key: "1akyts" }]
  ]
};
Yx.node;
const sM = pe(Yx), Gx = {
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
Gx.node;
const aM = pe(Gx), Xx = {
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
Xx.node;
const lM = pe(Xx), qx = {
  name: "ban",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M4.929 4.929 19.07 19.071", key: "196cmz" }]
  ]
};
qx.node;
const cM = pe(qx), Kx = {
  name: "bell-ring",
  size: 24,
  node: [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
    ["path", { d: "M22 8c0-2.3-.8-4.3-2-6", key: "5bb3ad" }],
    [
      "path",
      {
        d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
        key: "11g9vi"
      }
    ],
    ["path", { d: "M4 2C2.8 3.7 2 5.7 2 8", key: "tap9e0" }]
  ]
};
Kx.node;
const uM = pe(Kx), Qx = {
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
Qx.node;
const Zx = pe(Qx), Jx = {
  name: "between-horizontal-start",
  size: 24,
  node: [
    ["rect", { width: "13", height: "7", x: "8", y: "3", rx: "1", key: "pkso9a" }],
    ["path", { d: "m2 9 3 3-3 3", key: "1agib5" }],
    ["rect", { width: "13", height: "7", x: "8", y: "14", rx: "1", key: "1q5fc1" }]
  ],
  aliases: ["between-horizonal-start"]
};
Jx.node;
const dM = pe(Jx), ew = {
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
ew.node;
const fM = pe(ew), tw = {
  name: "bot",
  size: 24,
  node: [
    ["path", { d: "M12 8V4H8", key: "hb8ula" }],
    ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
    ["path", { d: "M2 14h2", key: "vft8re" }],
    ["path", { d: "M20 14h2", key: "4cs60a" }],
    ["path", { d: "M15 13v2", key: "1xurst" }],
    ["path", { d: "M9 13v2", key: "rq6x2g" }]
  ]
};
tw.node;
const pM = pe(tw), nw = {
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
nw.node;
const Mh = pe(nw), rw = {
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
rw.node;
const hM = pe(rw), ow = {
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
ow.node;
const mM = pe(ow), iw = {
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
iw.node;
const gM = pe(iw), sw = {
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
sw.node;
const aw = pe(sw), lw = {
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
lw.node;
const yM = pe(lw), cw = {
  name: "case-sensitive",
  size: 24,
  node: [
    ["path", { d: "m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16", key: "d5nyq2" }],
    ["path", { d: "M22 9v7", key: "pvm9v3" }],
    ["path", { d: "M3.304 13h6.392", key: "1q3zxz" }],
    ["circle", { cx: "18.5", cy: "12.5", r: "3.5", key: "z97x68" }]
  ]
};
cw.node;
const vM = pe(cw), uw = {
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
uw.node;
const xM = pe(uw), dw = {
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
dw.node;
const wM = pe(dw), fw = {
  name: "chart-line",
  size: 24,
  node: [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "m19 9-5 5-4-4-3 3", key: "2osh9i" }]
  ],
  aliases: ["line-chart"]
};
fw.node;
const bM = pe(fw), pw = {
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
pw.node;
const kM = pe(pw), hw = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
hw.node;
const mw = pe(hw), gw = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
gw.node;
const _M = pe(gw), yw = {
  name: "chevron-left",
  size: 24,
  node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
};
yw.node;
const SM = pe(yw), vw = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
vw.node;
const CM = pe(vw), xw = {
  name: "chevrons-left-right",
  size: 24,
  node: [
    ["path", { d: "m9 7-5 5 5 5", key: "j5w590" }],
    ["path", { d: "m15 7 5 5-5 5", key: "1bl6da" }]
  ]
};
xw.node;
const EM = pe(xw), ww = {
  name: "chevrons-up-down",
  size: 24,
  node: [
    ["path", { d: "m7 15 5 5 5-5", key: "1hf1tw" }],
    ["path", { d: "m7 9 5-5 5 5", key: "sgt6xg" }]
  ]
};
ww.node;
const Nh = pe(ww), bw = {
  name: "circle-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
  ],
  aliases: ["check-circle-2"]
};
bw.node;
const kw = pe(bw), _w = {
  name: "circle-dot",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ]
};
_w.node;
const Ph = pe(_w), Sw = {
  name: "circle-exclamation-point",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ],
  aliases: ["alert-circle", "circle-alert"]
};
Sw.node;
const MM = pe(Sw), Cw = {
  name: "circle-slash",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "9", x2: "15", y1: "15", y2: "9", key: "1dfufj" }]
  ]
};
Cw.node;
const NM = pe(Cw), Ew = {
  name: "clock",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
  ]
};
Ew.node;
const PM = pe(Ew), Mw = {
  name: "code-xml",
  size: 24,
  node: [
    ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
    ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
    ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
  ],
  aliases: ["code-2"]
};
Mw.node;
const RM = pe(Mw), Nw = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
Nw.node;
const Rh = pe(Nw), Pw = {
  name: "diff",
  size: 24,
  node: [
    ["path", { d: "M12 3v14", key: "7cf3v8" }],
    ["path", { d: "M5 10h14", key: "elsbfy" }],
    ["path", { d: "M5 21h14", key: "11awu3" }]
  ]
};
Pw.node;
const jM = pe(Pw), Rw = {
  name: "divide",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "6", r: "1", key: "1bh7o1" }],
    ["line", { x1: "5", x2: "19", y1: "12", y2: "12", key: "13b5wn" }],
    ["circle", { cx: "12", cy: "18", r: "1", key: "lqb9t5" }]
  ]
};
Rw.node;
const IM = pe(Rw), jw = {
  name: "download",
  size: 24,
  node: [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ]
};
jw.node;
const TM = pe(jw), Iw = {
  name: "ellipsis-vertical",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
    ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
  ],
  aliases: ["more-vertical"]
};
Iw.node;
const DM = pe(Iw), Tw = {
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
Tw.node;
const AM = pe(Tw), Dw = {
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
Dw.node;
const zM = pe(Dw), Aw = {
  name: "funnel",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
        key: "sc7q7i"
      }
    ]
  ],
  aliases: ["filter"]
};
Aw.node;
const OM = pe(Aw), zw = {
  name: "gauge",
  size: 24,
  node: [
    ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
    ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
  ]
};
zw.node;
const LM = pe(zw), Ow = {
  name: "git-branch",
  size: 24,
  node: [
    ["path", { d: "M15 6a9 9 0 0 0-9 9V3", key: "1cii5b" }],
    ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
    ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }]
  ]
};
Ow.node;
const $M = pe(Ow), Lw = {
  name: "git-merge",
  size: 24,
  node: [
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M6 21V9a9 9 0 0 0 9 9", key: "7kw0sc" }]
  ]
};
Lw.node;
const FM = pe(Lw), $w = {
  name: "hash",
  size: 24,
  node: [
    ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
    ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
    ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
    ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
  ]
};
$w.node;
const Qc = pe($w), Fw = {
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
Fw.node;
const HM = pe(Fw), Hw = {
  name: "info",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 16v-4", key: "1dtifu" }],
    ["path", { d: "M12 8h.01", key: "e9boi3" }]
  ]
};
Hw.node;
const VM = pe(Hw), Vw = {
  name: "layout-grid",
  size: 24,
  node: [
    ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
    ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
    ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
    ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
  ]
};
Vw.node;
const BM = pe(Vw), Bw = {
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
Bw.node;
const WM = pe(Bw), Ww = {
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
Ww.node;
const UM = pe(Ww), Uw = {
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
Uw.node;
const YM = pe(Uw), Yw = {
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
Yw.node;
const GM = pe(Yw), Gw = {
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
Gw.node;
const Lp = pe(Gw), Xw = {
  name: "loader",
  size: 24,
  node: [
    ["path", { d: "M12 2v4", key: "3427ic" }],
    ["path", { d: "m16.2 7.8 2.9-2.9", key: "r700ao" }],
    ["path", { d: "M18 12h4", key: "wj9ykh" }],
    ["path", { d: "m16.2 16.2 2.9 2.9", key: "1bxg5t" }],
    ["path", { d: "M12 18v4", key: "jadmvz" }],
    ["path", { d: "m4.9 19.1 2.9-2.9", key: "bwix9q" }],
    ["path", { d: "M2 12h4", key: "j09sii" }],
    ["path", { d: "m4.9 4.9 2.9 2.9", key: "giyufr" }]
  ]
};
Xw.node;
const XM = pe(Xw), qw = {
  name: "lock",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ]
};
qw.node;
const qM = pe(qw), Kw = {
  name: "log-out",
  size: 24,
  node: [
    ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
    ["path", { d: "M21 12H9", key: "dn1m92" }],
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
  ]
};
Kw.node;
const Qw = pe(Kw), Zw = {
  name: "menu",
  size: 24,
  node: [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }]
  ]
};
Zw.node;
const Jw = pe(Zw), e1 = {
  name: "minus",
  size: 24,
  node: [["path", { d: "M5 12h14", key: "1ays0h" }]]
};
e1.node;
const KM = pe(e1), t1 = {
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
t1.node;
const n1 = pe(t1), r1 = {
  name: "panel-left",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }]
  ],
  aliases: ["sidebar"]
};
r1.node;
const QM = pe(r1), o1 = {
  name: "percent",
  size: 24,
  node: [
    ["line", { x1: "19", x2: "5", y1: "5", y2: "19", key: "1x9vlm" }],
    ["circle", { cx: "6.5", cy: "6.5", r: "2.5", key: "4mh3h7" }],
    ["circle", { cx: "17.5", cy: "17.5", r: "2.5", key: "1mdrzq" }]
  ]
};
o1.node;
const ZM = pe(o1), i1 = {
  name: "piggy-bank",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z",
        key: "1piglc"
      }
    ],
    ["path", { d: "M16 10h.01", key: "1m94wz" }],
    ["path", { d: "M2 8v1a2 2 0 0 0 2 2h1", key: "1env43" }]
  ]
};
i1.node;
const JM = pe(i1), s1 = {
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
s1.node;
const eN = pe(s1), a1 = {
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
a1.node;
const l1 = pe(a1), c1 = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
c1.node;
const mi = pe(c1), u1 = {
  name: "power-off",
  size: 24,
  node: [
    ["path", { d: "M18.36 6.64A9 9 0 0 1 20.77 15", key: "dxknvb" }],
    ["path", { d: "M6.16 6.16a9 9 0 1 0 12.68 12.68", key: "1x7qb5" }],
    ["path", { d: "M12 2v4", key: "3427ic" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]
};
u1.node;
const tN = pe(u1), d1 = {
  name: "power",
  size: 24,
  node: [
    ["path", { d: "M12 2v10", key: "mnfbl" }],
    ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]
  ]
};
d1.node;
const nN = pe(d1), f1 = {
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
f1.node;
const rN = pe(f1), p1 = {
  name: "redo-2",
  size: 24,
  node: [
    ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
    ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
  ]
};
p1.node;
const oN = pe(p1), h1 = {
  name: "repeat",
  size: 24,
  node: [
    ["path", { d: "m17 2 4 4-4 4", key: "nntrym" }],
    ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }],
    ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }],
    ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }]
  ]
};
h1.node;
const iN = pe(h1), m1 = {
  name: "rotate-ccw-clock",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
    ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
  ],
  aliases: ["history"]
};
m1.node;
const g1 = pe(m1), y1 = {
  name: "rotate-ccw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ]
};
y1.node;
const v1 = pe(y1), x1 = {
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
x1.node;
const sN = pe(x1), w1 = {
  name: "scaling",
  size: 24,
  node: [
    ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
    ["path", { d: "M14 15H9v-5", key: "pi4jk9" }],
    ["path", { d: "M16 3h5v5", key: "1806ms" }],
    ["path", { d: "M21 3 9 15", key: "15kdhq" }]
  ]
};
w1.node;
const aN = pe(w1), b1 = {
  name: "scroll-text",
  size: 24,
  node: [
    ["path", { d: "M15 12h-5", key: "r7krc0" }],
    ["path", { d: "M15 8h-5", key: "1khuty" }],
    ["path", { d: "M19 17V5a2 2 0 0 0-2-2H4", key: "zz82l3" }],
    [
      "path",
      {
        d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3",
        key: "1ph1d7"
      }
    ]
  ]
};
b1.node;
const lN = pe(b1), k1 = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
k1.node;
const jh = pe(k1), _1 = {
  name: "settings-2",
  size: 24,
  node: [
    ["path", { d: "M14 17H5", key: "gfn3mx" }],
    ["path", { d: "M19 7h-9", key: "6i9tg" }],
    ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
    ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
  ]
};
_1.node;
const cN = pe(_1), S1 = {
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
S1.node;
const uN = pe(S1), C1 = {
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
C1.node;
const E1 = pe(C1), M1 = {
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
M1.node;
const dN = pe(M1), N1 = {
  name: "split",
  size: 24,
  node: [
    ["path", { d: "M16 3h5v5", key: "1806ms" }],
    ["path", { d: "M8 3H3v5", key: "15dfkv" }],
    ["path", { d: "M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3", key: "1qrqzj" }],
    ["path", { d: "m15 9 6-6", key: "ko1vev" }]
  ]
};
N1.node;
const fN = pe(N1), P1 = {
  name: "square-function",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["path", { d: "M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3", key: "m1af9g" }],
    ["path", { d: "M9 11.2h5.7", key: "3zgcl2" }]
  ],
  aliases: ["function-square"]
};
P1.node;
const pN = pe(P1), R1 = {
  name: "square",
  size: 24,
  node: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]]
};
R1.node;
const hN = pe(R1), j1 = {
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
j1.node;
const I1 = pe(j1), T1 = {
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
T1.node;
const mN = pe(T1), D1 = {
  name: "table-properties",
  size: 24,
  node: [
    ["path", { d: "M15 3v18", key: "14nvp0" }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M21 9H3", key: "1338ky" }],
    ["path", { d: "M21 15H3", key: "9uk58r" }]
  ]
};
D1.node;
const gN = pe(D1), A1 = {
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
A1.node;
const yN = pe(A1), z1 = {
  name: "target",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
  ]
};
z1.node;
const vN = pe(z1), O1 = {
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
O1.node;
const xN = pe(O1), L1 = {
  name: "thermometer",
  size: 24,
  node: [["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]]
};
L1.node;
const wN = pe(L1), $1 = {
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
$1.node;
const bN = pe($1), F1 = {
  name: "timer",
  size: 24,
  node: [
    ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
    ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
    ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]
  ]
};
F1.node;
const kN = pe(F1), H1 = {
  name: "toggle-left",
  size: 24,
  node: [
    ["circle", { cx: "9", cy: "12", r: "3", key: "u3jwor" }],
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
  ]
};
H1.node;
const _N = pe(H1), V1 = {
  name: "toggle-right",
  size: 24,
  node: [
    ["circle", { cx: "15", cy: "12", r: "3", key: "1afu0r" }],
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
  ]
};
V1.node;
const Zc = pe(V1), B1 = {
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
B1.node;
const SN = pe(B1), W1 = {
  name: "trending-up",
  size: 24,
  node: [
    ["path", { d: "M16 7h6v6", key: "box55l" }],
    ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
  ]
};
W1.node;
const CN = pe(W1), U1 = {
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
U1.node;
const Y1 = pe(U1), G1 = {
  name: "triangle",
  size: 24,
  node: [
    [
      "path",
      { d: "M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z", key: "14u9p9" }
    ]
  ]
};
G1.node;
const EN = pe(G1), X1 = {
  name: "type",
  size: 24,
  node: [
    ["path", { d: "M12 4v16", key: "1654pz" }],
    ["path", { d: "M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2", key: "e0r10z" }],
    ["path", { d: "M9 20h6", key: "s66wpe" }]
  ]
};
X1.node;
const Ea = pe(X1), q1 = {
  name: "undo-2",
  size: 24,
  node: [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
  ]
};
q1.node;
const MN = pe(q1), K1 = {
  name: "upload",
  size: 24,
  node: [
    ["path", { d: "M12 3v12", key: "1x0j5s" }],
    ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
  ]
};
K1.node;
const NN = pe(K1), Q1 = {
  name: "user",
  size: 24,
  node: [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
    ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
  ]
};
Q1.node;
const Ry = pe(Q1), Z1 = {
  name: "waves-horizontal",
  size: 24,
  node: [
    ["path", { d: "M2 12q2.5 2 5 0t5 0 5 0 5 0", key: "8ddzzs" }],
    ["path", { d: "M2 19q2.5 2 5 0t5 0 5 0 5 0", key: "1wj4st" }],
    ["path", { d: "M2 5q2.5 2 5 0t5 0 5 0 5 0", key: "69x50u" }]
  ],
  aliases: ["waves"]
};
Z1.node;
const PN = pe(Z1), J1 = {
  name: "workflow",
  size: 24,
  node: [
    ["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" }],
    ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
    ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" }]
  ]
};
J1.node;
const eb = pe(J1), tb = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
tb.node;
const Lr = pe(tb), nb = {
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
nb.node;
const $p = pe(nb);
function mt(e) {
  if (typeof e == "string" || typeof e == "number") return "" + e;
  let t = "";
  if (Array.isArray(e))
    for (let r = 0, i; r < e.length; r++)
      (i = mt(e[r])) !== "" && (t += (t && " ") + i);
  else
    for (let r in e)
      e[r] && (t += (t && " ") + r);
  return t;
}
var RN = { value: () => {
} };
function wu() {
  for (var e = 0, t = arguments.length, r = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in r || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    r[i] = [];
  }
  return new Hc(r);
}
function Hc(e) {
  this._ = e;
}
function jN(e, t) {
  return e.trim().split(/^|\s+/).map(function(r) {
    var i = "", s = r.indexOf(".");
    if (s >= 0 && (i = r.slice(s + 1), r = r.slice(0, s)), r && !t.hasOwnProperty(r)) throw new Error("unknown type: " + r);
    return { type: r, name: i };
  });
}
Hc.prototype = wu.prototype = {
  constructor: Hc,
  on: function(e, t) {
    var r = this._, i = jN(e + "", r), s, a = -1, c = i.length;
    if (arguments.length < 2) {
      for (; ++a < c; ) if ((s = (e = i[a]).type) && (s = IN(r[s], e.name))) return s;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++a < c; )
      if (s = (e = i[a]).type) r[s] = jy(r[s], e.name, t);
      else if (t == null) for (s in r) r[s] = jy(r[s], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var r in t) e[r] = t[r].slice();
    return new Hc(e);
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
function IN(e, t) {
  for (var r = 0, i = e.length, s; r < i; ++r)
    if ((s = e[r]).name === t)
      return s.value;
}
function jy(e, t, r) {
  for (var i = 0, s = e.length; i < s; ++i)
    if (e[i].name === t) {
      e[i] = RN, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return r != null && e.push({ name: t, value: r }), e;
}
var Fp = "http://www.w3.org/1999/xhtml", Iy = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Fp,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function bu(e) {
  var t = e += "", r = t.indexOf(":");
  return r >= 0 && (t = e.slice(0, r)) !== "xmlns" && (e = e.slice(r + 1)), Iy.hasOwnProperty(t) ? { space: Iy[t], local: e } : e;
}
function TN(e) {
  return function() {
    var t = this.ownerDocument, r = this.namespaceURI;
    return r === Fp && t.documentElement.namespaceURI === Fp ? t.createElement(e) : t.createElementNS(r, e);
  };
}
function DN(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function rb(e) {
  var t = bu(e);
  return (t.local ? DN : TN)(t);
}
function AN() {
}
function Ih(e) {
  return e == null ? AN : function() {
    return this.querySelector(e);
  };
}
function zN(e) {
  typeof e != "function" && (e = Ih(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = new Array(c), p, f, h = 0; h < c; ++h)
      (p = a[h]) && (f = e.call(p, p.__data__, h, a)) && ("__data__" in p && (f.__data__ = p.__data__), u[h] = f);
  return new hn(i, this._parents);
}
function ON(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function LN() {
  return [];
}
function ob(e) {
  return e == null ? LN : function() {
    return this.querySelectorAll(e);
  };
}
function $N(e) {
  return function() {
    return ON(e.apply(this, arguments));
  };
}
function FN(e) {
  typeof e == "function" ? e = $N(e) : e = ob(e);
  for (var t = this._groups, r = t.length, i = [], s = [], a = 0; a < r; ++a)
    for (var c = t[a], u = c.length, p, f = 0; f < u; ++f)
      (p = c[f]) && (i.push(e.call(p, p.__data__, f, c)), s.push(p));
  return new hn(i, s);
}
function ib(e) {
  return function() {
    return this.matches(e);
  };
}
function sb(e) {
  return function(t) {
    return t.matches(e);
  };
}
var HN = Array.prototype.find;
function VN(e) {
  return function() {
    return HN.call(this.children, e);
  };
}
function BN() {
  return this.firstElementChild;
}
function WN(e) {
  return this.select(e == null ? BN : VN(typeof e == "function" ? e : sb(e)));
}
var UN = Array.prototype.filter;
function YN() {
  return Array.from(this.children);
}
function GN(e) {
  return function() {
    return UN.call(this.children, e);
  };
}
function XN(e) {
  return this.selectAll(e == null ? YN : GN(typeof e == "function" ? e : sb(e)));
}
function qN(e) {
  typeof e != "function" && (e = ib(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = [], p, f = 0; f < c; ++f)
      (p = a[f]) && e.call(p, p.__data__, f, a) && u.push(p);
  return new hn(i, this._parents);
}
function ab(e) {
  return new Array(e.length);
}
function KN() {
  return new hn(this._enter || this._groups.map(ab), this._parents);
}
function Jc(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Jc.prototype = {
  constructor: Jc,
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
function QN(e) {
  return function() {
    return e;
  };
}
function ZN(e, t, r, i, s, a) {
  for (var c = 0, u, p = t.length, f = a.length; c < f; ++c)
    (u = t[c]) ? (u.__data__ = a[c], i[c] = u) : r[c] = new Jc(e, a[c]);
  for (; c < p; ++c)
    (u = t[c]) && (s[c] = u);
}
function JN(e, t, r, i, s, a, c) {
  var u, p, f = /* @__PURE__ */ new Map(), h = t.length, m = a.length, y = new Array(h), v;
  for (u = 0; u < h; ++u)
    (p = t[u]) && (y[u] = v = c.call(p, p.__data__, u, t) + "", f.has(v) ? s[u] = p : f.set(v, p));
  for (u = 0; u < m; ++u)
    v = c.call(e, a[u], u, a) + "", (p = f.get(v)) ? (i[u] = p, p.__data__ = a[u], f.delete(v)) : r[u] = new Jc(e, a[u]);
  for (u = 0; u < h; ++u)
    (p = t[u]) && f.get(y[u]) === p && (s[u] = p);
}
function e4(e) {
  return e.__data__;
}
function t4(e, t) {
  if (!arguments.length) return Array.from(this, e4);
  var r = t ? JN : ZN, i = this._parents, s = this._groups;
  typeof e != "function" && (e = QN(e));
  for (var a = s.length, c = new Array(a), u = new Array(a), p = new Array(a), f = 0; f < a; ++f) {
    var h = i[f], m = s[f], y = m.length, v = n4(e.call(h, h && h.__data__, f, i)), b = v.length, k = u[f] = new Array(b), S = c[f] = new Array(b), C = p[f] = new Array(y);
    r(h, m, k, S, C, v, t);
    for (var N = 0, E = 0, M, D; N < b; ++N)
      if (M = k[N]) {
        for (N >= E && (E = N + 1); !(D = S[E]) && ++E < b; ) ;
        M._next = D || null;
      }
  }
  return c = new hn(c, i), c._enter = u, c._exit = p, c;
}
function n4(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function r4() {
  return new hn(this._exit || this._groups.map(ab), this._parents);
}
function o4(e, t, r) {
  var i = this.enter(), s = this, a = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (s = t(s), s && (s = s.selection())), r == null ? a.remove() : r(a), i && s ? i.merge(s).order() : s;
}
function i4(e) {
  for (var t = e.selection ? e.selection() : e, r = this._groups, i = t._groups, s = r.length, a = i.length, c = Math.min(s, a), u = new Array(s), p = 0; p < c; ++p)
    for (var f = r[p], h = i[p], m = f.length, y = u[p] = new Array(m), v, b = 0; b < m; ++b)
      (v = f[b] || h[b]) && (y[b] = v);
  for (; p < s; ++p)
    u[p] = r[p];
  return new hn(u, this._parents);
}
function s4() {
  for (var e = this._groups, t = -1, r = e.length; ++t < r; )
    for (var i = e[t], s = i.length - 1, a = i[s], c; --s >= 0; )
      (c = i[s]) && (a && c.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(c, a), a = c);
  return this;
}
function a4(e) {
  e || (e = l4);
  function t(m, y) {
    return m && y ? e(m.__data__, y.__data__) : !m - !y;
  }
  for (var r = this._groups, i = r.length, s = new Array(i), a = 0; a < i; ++a) {
    for (var c = r[a], u = c.length, p = s[a] = new Array(u), f, h = 0; h < u; ++h)
      (f = c[h]) && (p[h] = f);
    p.sort(t);
  }
  return new hn(s, this._parents).order();
}
function l4(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function c4() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function u4() {
  return Array.from(this);
}
function d4() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, a = i.length; s < a; ++s) {
      var c = i[s];
      if (c) return c;
    }
  return null;
}
function f4() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function p4() {
  return !this.node();
}
function h4(e) {
  for (var t = this._groups, r = 0, i = t.length; r < i; ++r)
    for (var s = t[r], a = 0, c = s.length, u; a < c; ++a)
      (u = s[a]) && e.call(u, u.__data__, a, s);
  return this;
}
function m4(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function g4(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function y4(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function v4(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function x4(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttribute(e) : this.setAttribute(e, r);
  };
}
function w4(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, r);
  };
}
function b4(e, t) {
  var r = bu(e);
  if (arguments.length < 2) {
    var i = this.node();
    return r.local ? i.getAttributeNS(r.space, r.local) : i.getAttribute(r);
  }
  return this.each((t == null ? r.local ? g4 : m4 : typeof t == "function" ? r.local ? w4 : x4 : r.local ? v4 : y4)(r, t));
}
function lb(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function k4(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function _4(e, t, r) {
  return function() {
    this.style.setProperty(e, t, r);
  };
}
function S4(e, t, r) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, r);
  };
}
function C4(e, t, r) {
  return arguments.length > 1 ? this.each((t == null ? k4 : typeof t == "function" ? S4 : _4)(e, t, r ?? "")) : hs(this.node(), e);
}
function hs(e, t) {
  return e.style.getPropertyValue(t) || lb(e).getComputedStyle(e, null).getPropertyValue(t);
}
function E4(e) {
  return function() {
    delete this[e];
  };
}
function M4(e, t) {
  return function() {
    this[e] = t;
  };
}
function N4(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? delete this[e] : this[e] = r;
  };
}
function P4(e, t) {
  return arguments.length > 1 ? this.each((t == null ? E4 : typeof t == "function" ? N4 : M4)(e, t)) : this.node()[e];
}
function cb(e) {
  return e.trim().split(/^|\s+/);
}
function Th(e) {
  return e.classList || new ub(e);
}
function ub(e) {
  this._node = e, this._names = cb(e.getAttribute("class") || "");
}
ub.prototype = {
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
function db(e, t) {
  for (var r = Th(e), i = -1, s = t.length; ++i < s; ) r.add(t[i]);
}
function fb(e, t) {
  for (var r = Th(e), i = -1, s = t.length; ++i < s; ) r.remove(t[i]);
}
function R4(e) {
  return function() {
    db(this, e);
  };
}
function j4(e) {
  return function() {
    fb(this, e);
  };
}
function I4(e, t) {
  return function() {
    (t.apply(this, arguments) ? db : fb)(this, e);
  };
}
function T4(e, t) {
  var r = cb(e + "");
  if (arguments.length < 2) {
    for (var i = Th(this.node()), s = -1, a = r.length; ++s < a; ) if (!i.contains(r[s])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? I4 : t ? R4 : j4)(r, t));
}
function D4() {
  this.textContent = "";
}
function A4(e) {
  return function() {
    this.textContent = e;
  };
}
function z4(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function O4(e) {
  return arguments.length ? this.each(e == null ? D4 : (typeof e == "function" ? z4 : A4)(e)) : this.node().textContent;
}
function L4() {
  this.innerHTML = "";
}
function $4(e) {
  return function() {
    this.innerHTML = e;
  };
}
function F4(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function H4(e) {
  return arguments.length ? this.each(e == null ? L4 : (typeof e == "function" ? F4 : $4)(e)) : this.node().innerHTML;
}
function V4() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function B4() {
  return this.each(V4);
}
function W4() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function U4() {
  return this.each(W4);
}
function Y4(e) {
  var t = typeof e == "function" ? e : rb(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function G4() {
  return null;
}
function X4(e, t) {
  var r = typeof e == "function" ? e : rb(e), i = t == null ? G4 : typeof t == "function" ? t : Ih(t);
  return this.select(function() {
    return this.insertBefore(r.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function q4() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function K4() {
  return this.each(q4);
}
function Q4() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function Z4() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function J4(e) {
  return this.select(e ? Z4 : Q4);
}
function eP(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function tP(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function nP(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var r = "", i = t.indexOf(".");
    return i >= 0 && (r = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: r };
  });
}
function rP(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var r = 0, i = -1, s = t.length, a; r < s; ++r)
        a = t[r], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++i] = a;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function oP(e, t, r) {
  return function() {
    var i = this.__on, s, a = tP(t);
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
function iP(e, t, r) {
  var i = nP(e + ""), s, a = i.length, c;
  if (arguments.length < 2) {
    var u = this.node().__on;
    if (u) {
      for (var p = 0, f = u.length, h; p < f; ++p)
        for (s = 0, h = u[p]; s < a; ++s)
          if ((c = i[s]).type === h.type && c.name === h.name)
            return h.value;
    }
    return;
  }
  for (u = t ? oP : rP, s = 0; s < a; ++s) this.each(u(i[s], t, r));
  return this;
}
function pb(e, t, r) {
  var i = lb(e), s = i.CustomEvent;
  typeof s == "function" ? s = new s(t, r) : (s = i.document.createEvent("Event"), r ? (s.initEvent(t, r.bubbles, r.cancelable), s.detail = r.detail) : s.initEvent(t, !1, !1)), e.dispatchEvent(s);
}
function sP(e, t) {
  return function() {
    return pb(this, e, t);
  };
}
function aP(e, t) {
  return function() {
    return pb(this, e, t.apply(this, arguments));
  };
}
function lP(e, t) {
  return this.each((typeof t == "function" ? aP : sP)(e, t));
}
function* cP() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, a = i.length, c; s < a; ++s)
      (c = i[s]) && (yield c);
}
var hb = [null];
function hn(e, t) {
  this._groups = e, this._parents = t;
}
function Ba() {
  return new hn([[document.documentElement]], hb);
}
function uP() {
  return this;
}
hn.prototype = Ba.prototype = {
  constructor: hn,
  select: zN,
  selectAll: FN,
  selectChild: WN,
  selectChildren: XN,
  filter: qN,
  data: t4,
  enter: KN,
  exit: r4,
  join: o4,
  merge: i4,
  selection: uP,
  order: s4,
  sort: a4,
  call: c4,
  nodes: u4,
  node: d4,
  size: f4,
  empty: p4,
  each: h4,
  attr: b4,
  style: C4,
  property: P4,
  classed: T4,
  text: O4,
  html: H4,
  raise: B4,
  lower: U4,
  append: Y4,
  insert: X4,
  remove: K4,
  clone: J4,
  datum: eP,
  on: iP,
  dispatch: lP,
  [Symbol.iterator]: cP
};
function pn(e) {
  return typeof e == "string" ? new hn([[document.querySelector(e)]], [document.documentElement]) : new hn([[e]], hb);
}
var dP = 0;
function Ty() {
  this._ = "@" + (++dP).toString(36);
}
Ty.prototype = {
  constructor: Ty,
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
function fP(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function Hn(e, t) {
  if (e = fP(e), t === void 0 && (t = e.currentTarget), t) {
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
const pP = { passive: !1 }, Ma = { capture: !0, passive: !1 };
function ep(e) {
  e.stopImmediatePropagation();
}
function ls(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function mb(e) {
  var t = e.document.documentElement, r = pn(e).on("dragstart.drag", ls, Ma);
  "onselectstart" in t ? r.on("selectstart.drag", ls, Ma) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function gb(e, t) {
  var r = e.document.documentElement, i = pn(e).on("dragstart.drag", null);
  t && (i.on("click.drag", ls, Ma), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in r ? i.on("selectstart.drag", null) : (r.style.MozUserSelect = r.__noselect, delete r.__noselect);
}
var xc = (e) => () => e;
function Hp(e, {
  sourceEvent: t,
  subject: r,
  target: i,
  identifier: s,
  active: a,
  x: c,
  y: u,
  dx: p,
  dy: f,
  dispatch: h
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
    dx: { value: p, enumerable: !0, configurable: !0 },
    dy: { value: f, enumerable: !0, configurable: !0 },
    _: { value: h }
  });
}
Hp.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function hP(e) {
  return !e.ctrlKey && !e.button;
}
function mP() {
  return this.parentNode;
}
function gP(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function yP() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function yb() {
  var e = hP, t = mP, r = gP, i = yP, s = {}, a = wu("start", "drag", "end"), c = 0, u, p, f, h, m = 0;
  function y(M) {
    M.on("mousedown.drag", v).filter(i).on("touchstart.drag", S).on("touchmove.drag", C, pP).on("touchend.drag touchcancel.drag", N).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function v(M, D) {
    if (!(h || !e.call(this, M, D))) {
      var R = E(this, t.call(this, M, D), M, D, "mouse");
      R && (pn(M.view).on("mousemove.drag", b, Ma).on("mouseup.drag", k, Ma), mb(M.view), ep(M), f = !1, u = M.clientX, p = M.clientY, R("start", M));
    }
  }
  function b(M) {
    if (ls(M), !f) {
      var D = M.clientX - u, R = M.clientY - p;
      f = D * D + R * R > m;
    }
    s.mouse("drag", M);
  }
  function k(M) {
    pn(M.view).on("mousemove.drag mouseup.drag", null), gb(M.view, f), ls(M), s.mouse("end", M);
  }
  function S(M, D) {
    if (e.call(this, M, D)) {
      var R = M.changedTouches, z = t.call(this, M, D), L = R.length, H, X;
      for (H = 0; H < L; ++H)
        (X = E(this, z, M, D, R[H].identifier, R[H])) && (ep(M), X("start", M, R[H]));
    }
  }
  function C(M) {
    var D = M.changedTouches, R = D.length, z, L;
    for (z = 0; z < R; ++z)
      (L = s[D[z].identifier]) && (ls(M), L("drag", M, D[z]));
  }
  function N(M) {
    var D = M.changedTouches, R = D.length, z, L;
    for (h && clearTimeout(h), h = setTimeout(function() {
      h = null;
    }, 500), z = 0; z < R; ++z)
      (L = s[D[z].identifier]) && (ep(M), L("end", M, D[z]));
  }
  function E(M, D, R, z, L, H) {
    var X = a.copy(), U = Hn(H || R, D), Q, Y, I;
    if ((I = r.call(M, new Hp("beforestart", {
      sourceEvent: R,
      target: y,
      identifier: L,
      active: c,
      x: U[0],
      y: U[1],
      dx: 0,
      dy: 0,
      dispatch: X
    }), z)) != null)
      return Q = I.x - U[0] || 0, Y = I.y - U[1] || 0, function W(V, F, j) {
        var $ = U, O;
        switch (V) {
          case "start":
            s[L] = W, O = c++;
            break;
          case "end":
            delete s[L], --c;
          // falls through
          case "drag":
            U = Hn(j || F, D), O = c;
            break;
        }
        X.call(
          V,
          M,
          new Hp(V, {
            sourceEvent: F,
            subject: I,
            target: y,
            identifier: L,
            active: O,
            x: U[0] + Q,
            y: U[1] + Y,
            dx: U[0] - $[0],
            dy: U[1] - $[1],
            dispatch: X
          }),
          z
        );
      };
  }
  return y.filter = function(M) {
    return arguments.length ? (e = typeof M == "function" ? M : xc(!!M), y) : e;
  }, y.container = function(M) {
    return arguments.length ? (t = typeof M == "function" ? M : xc(M), y) : t;
  }, y.subject = function(M) {
    return arguments.length ? (r = typeof M == "function" ? M : xc(M), y) : r;
  }, y.touchable = function(M) {
    return arguments.length ? (i = typeof M == "function" ? M : xc(!!M), y) : i;
  }, y.on = function() {
    var M = a.on.apply(a, arguments);
    return M === a ? y : M;
  }, y.clickDistance = function(M) {
    return arguments.length ? (m = (M = +M) * M, y) : Math.sqrt(m);
  }, y;
}
function _s(e, t, r) {
  e.prototype = t.prototype = r, r.constructor = e;
}
function Wa(e, t) {
  var r = Object.create(e.prototype);
  for (var i in t) r[i] = t[i];
  return r;
}
function So() {
}
var ni = 0.7, ms = 1 / ni, cs = "\\s*([+-]?\\d+)\\s*", Na = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", ar = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", vP = /^#([0-9a-f]{3,8})$/, xP = new RegExp(`^rgb\\(${cs},${cs},${cs}\\)$`), wP = new RegExp(`^rgb\\(${ar},${ar},${ar}\\)$`), bP = new RegExp(`^rgba\\(${cs},${cs},${cs},${Na}\\)$`), kP = new RegExp(`^rgba\\(${ar},${ar},${ar},${Na}\\)$`), _P = new RegExp(`^hsl\\(${Na},${ar},${ar}\\)$`), SP = new RegExp(`^hsla\\(${Na},${ar},${ar},${Na}\\)$`), Dy = {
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
_s(So, ri, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Ay,
  // Deprecated! Use color.formatHex.
  formatHex: Ay,
  formatHex8: CP,
  formatHsl: EP,
  formatRgb: zy,
  toString: zy
});
function Ay() {
  return this.rgb().formatHex();
}
function CP() {
  return this.rgb().formatHex8();
}
function EP() {
  return vb(this).formatHsl();
}
function zy() {
  return this.rgb().formatRgb();
}
function ri(e) {
  var t, r;
  return e = (e + "").trim().toLowerCase(), (t = vP.exec(e)) ? (r = t[1].length, t = parseInt(t[1], 16), r === 6 ? Oy(t) : r === 3 ? new Pt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : r === 8 ? wc(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : r === 4 ? wc(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = xP.exec(e)) ? new Pt(t[1], t[2], t[3], 1) : (t = wP.exec(e)) ? new Pt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = bP.exec(e)) ? wc(t[1], t[2], t[3], t[4]) : (t = kP.exec(e)) ? wc(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = _P.exec(e)) ? Fy(t[1], t[2] / 100, t[3] / 100, 1) : (t = SP.exec(e)) ? Fy(t[1], t[2] / 100, t[3] / 100, t[4]) : Dy.hasOwnProperty(e) ? Oy(Dy[e]) : e === "transparent" ? new Pt(NaN, NaN, NaN, 0) : null;
}
function Oy(e) {
  return new Pt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function wc(e, t, r, i) {
  return i <= 0 && (e = t = r = NaN), new Pt(e, t, r, i);
}
function Dh(e) {
  return e instanceof So || (e = ri(e)), e ? (e = e.rgb(), new Pt(e.r, e.g, e.b, e.opacity)) : new Pt();
}
function Vp(e, t, r, i) {
  return arguments.length === 1 ? Dh(e) : new Pt(e, t, r, i ?? 1);
}
function Pt(e, t, r, i) {
  this.r = +e, this.g = +t, this.b = +r, this.opacity = +i;
}
_s(Pt, Vp, Wa(So, {
  brighter(e) {
    return e = e == null ? ms : Math.pow(ms, e), new Pt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ni : Math.pow(ni, e), new Pt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Pt(Zo(this.r), Zo(this.g), Zo(this.b), eu(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Ly,
  // Deprecated! Use color.formatHex.
  formatHex: Ly,
  formatHex8: MP,
  formatRgb: $y,
  toString: $y
}));
function Ly() {
  return `#${Ko(this.r)}${Ko(this.g)}${Ko(this.b)}`;
}
function MP() {
  return `#${Ko(this.r)}${Ko(this.g)}${Ko(this.b)}${Ko((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function $y() {
  const e = eu(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Zo(this.r)}, ${Zo(this.g)}, ${Zo(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function eu(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Zo(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Ko(e) {
  return e = Zo(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Fy(e, t, r, i) {
  return i <= 0 ? e = t = r = NaN : r <= 0 || r >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Vn(e, t, r, i);
}
function vb(e) {
  if (e instanceof Vn) return new Vn(e.h, e.s, e.l, e.opacity);
  if (e instanceof So || (e = ri(e)), !e) return new Vn();
  if (e instanceof Vn) return e;
  e = e.rgb();
  var t = e.r / 255, r = e.g / 255, i = e.b / 255, s = Math.min(t, r, i), a = Math.max(t, r, i), c = NaN, u = a - s, p = (a + s) / 2;
  return u ? (t === a ? c = (r - i) / u + (r < i) * 6 : r === a ? c = (i - t) / u + 2 : c = (t - r) / u + 4, u /= p < 0.5 ? a + s : 2 - a - s, c *= 60) : u = p > 0 && p < 1 ? 0 : c, new Vn(c, u, p, e.opacity);
}
function NP(e, t, r, i) {
  return arguments.length === 1 ? vb(e) : new Vn(e, t, r, i ?? 1);
}
function Vn(e, t, r, i) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +i;
}
_s(Vn, NP, Wa(So, {
  brighter(e) {
    return e = e == null ? ms : Math.pow(ms, e), new Vn(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ni : Math.pow(ni, e), new Vn(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, r = this.l, i = r + (r < 0.5 ? r : 1 - r) * t, s = 2 * r - i;
    return new Pt(
      tp(e >= 240 ? e - 240 : e + 120, s, i),
      tp(e, s, i),
      tp(e < 120 ? e + 240 : e - 120, s, i),
      this.opacity
    );
  },
  clamp() {
    return new Vn(Hy(this.h), bc(this.s), bc(this.l), eu(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = eu(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Hy(this.h)}, ${bc(this.s) * 100}%, ${bc(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Hy(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function bc(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function tp(e, t, r) {
  return (e < 60 ? t + (r - t) * e / 60 : e < 180 ? r : e < 240 ? t + (r - t) * (240 - e) / 60 : t) * 255;
}
const xb = Math.PI / 180, wb = 180 / Math.PI, tu = 18, bb = 0.96422, kb = 1, _b = 0.82521, Sb = 4 / 29, us = 6 / 29, Cb = 3 * us * us, PP = us * us * us;
function Eb(e) {
  if (e instanceof lr) return new lr(e.l, e.a, e.b, e.opacity);
  if (e instanceof Pr) return Mb(e);
  e instanceof Pt || (e = Dh(e));
  var t = ip(e.r), r = ip(e.g), i = ip(e.b), s = np((0.2225045 * t + 0.7168786 * r + 0.0606169 * i) / kb), a, c;
  return t === r && r === i ? a = c = s : (a = np((0.4360747 * t + 0.3850649 * r + 0.1430804 * i) / bb), c = np((0.0139322 * t + 0.0971045 * r + 0.7141733 * i) / _b)), new lr(116 * s - 16, 500 * (a - s), 200 * (s - c), e.opacity);
}
function RP(e, t, r, i) {
  return arguments.length === 1 ? Eb(e) : new lr(e, t, r, i ?? 1);
}
function lr(e, t, r, i) {
  this.l = +e, this.a = +t, this.b = +r, this.opacity = +i;
}
_s(lr, RP, Wa(So, {
  brighter(e) {
    return new lr(this.l + tu * (e ?? 1), this.a, this.b, this.opacity);
  },
  darker(e) {
    return new lr(this.l - tu * (e ?? 1), this.a, this.b, this.opacity);
  },
  rgb() {
    var e = (this.l + 16) / 116, t = isNaN(this.a) ? e : e + this.a / 500, r = isNaN(this.b) ? e : e - this.b / 200;
    return t = bb * rp(t), e = kb * rp(e), r = _b * rp(r), new Pt(
      op(3.1338561 * t - 1.6168667 * e - 0.4906146 * r),
      op(-0.9787684 * t + 1.9161415 * e + 0.033454 * r),
      op(0.0719453 * t - 0.2289914 * e + 1.4052427 * r),
      this.opacity
    );
  }
}));
function np(e) {
  return e > PP ? Math.pow(e, 1 / 3) : e / Cb + Sb;
}
function rp(e) {
  return e > us ? e * e * e : Cb * (e - Sb);
}
function op(e) {
  return 255 * (e <= 31308e-7 ? 12.92 * e : 1.055 * Math.pow(e, 1 / 2.4) - 0.055);
}
function ip(e) {
  return (e /= 255) <= 0.04045 ? e / 12.92 : Math.pow((e + 0.055) / 1.055, 2.4);
}
function jP(e) {
  if (e instanceof Pr) return new Pr(e.h, e.c, e.l, e.opacity);
  if (e instanceof lr || (e = Eb(e)), e.a === 0 && e.b === 0) return new Pr(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
  var t = Math.atan2(e.b, e.a) * wb;
  return new Pr(t < 0 ? t + 360 : t, Math.sqrt(e.a * e.a + e.b * e.b), e.l, e.opacity);
}
function IP(e, t, r, i) {
  return arguments.length === 1 ? jP(e) : new Pr(e, t, r, i ?? 1);
}
function Pr(e, t, r, i) {
  this.h = +e, this.c = +t, this.l = +r, this.opacity = +i;
}
function Mb(e) {
  if (isNaN(e.h)) return new lr(e.l, 0, 0, e.opacity);
  var t = e.h * xb;
  return new lr(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
_s(Pr, IP, Wa(So, {
  brighter(e) {
    return new Pr(this.h, this.c, this.l + tu * (e ?? 1), this.opacity);
  },
  darker(e) {
    return new Pr(this.h, this.c, this.l - tu * (e ?? 1), this.opacity);
  },
  rgb() {
    return Mb(this).rgb();
  }
}));
var Nb = -0.14861, Ah = 1.78277, zh = -0.29227, ku = -0.90649, Pa = 1.97294, Vy = Pa * ku, By = Pa * Ah, Wy = Ah * zh - ku * Nb;
function TP(e) {
  if (e instanceof Jo) return new Jo(e.h, e.s, e.l, e.opacity);
  e instanceof Pt || (e = Dh(e));
  var t = e.r / 255, r = e.g / 255, i = e.b / 255, s = (Wy * i + Vy * t - By * r) / (Wy + Vy - By), a = i - s, c = (Pa * (r - s) - zh * a) / ku, u = Math.sqrt(c * c + a * a) / (Pa * s * (1 - s)), p = u ? Math.atan2(c, a) * wb - 120 : NaN;
  return new Jo(p < 0 ? p + 360 : p, u, s, e.opacity);
}
function Bp(e, t, r, i) {
  return arguments.length === 1 ? TP(e) : new Jo(e, t, r, i ?? 1);
}
function Jo(e, t, r, i) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +i;
}
_s(Jo, Bp, Wa(So, {
  brighter(e) {
    return e = e == null ? ms : Math.pow(ms, e), new Jo(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ni : Math.pow(ni, e), new Jo(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = isNaN(this.h) ? 0 : (this.h + 120) * xb, t = +this.l, r = isNaN(this.s) ? 0 : this.s * t * (1 - t), i = Math.cos(e), s = Math.sin(e);
    return new Pt(
      255 * (t + r * (Nb * i + Ah * s)),
      255 * (t + r * (zh * i + ku * s)),
      255 * (t + r * (Pa * i)),
      this.opacity
    );
  }
}));
var _u = (e) => () => e;
function Pb(e, t) {
  return function(r) {
    return e + r * t;
  };
}
function DP(e, t, r) {
  return e = Math.pow(e, r), t = Math.pow(t, r) - e, r = 1 / r, function(i) {
    return Math.pow(e + i * t, r);
  };
}
function AP(e, t) {
  var r = t - e;
  return r ? Pb(e, r > 180 || r < -180 ? r - 360 * Math.round(r / 360) : r) : _u(isNaN(e) ? t : e);
}
function zP(e) {
  return (e = +e) == 1 ? ds : function(t, r) {
    return r - t ? DP(t, r, e) : _u(isNaN(t) ? r : t);
  };
}
function ds(e, t) {
  var r = t - e;
  return r ? Pb(e, r) : _u(isNaN(e) ? t : e);
}
var nu = (function e(t) {
  var r = zP(t);
  function i(s, a) {
    var c = r((s = Vp(s)).r, (a = Vp(a)).r), u = r(s.g, a.g), p = r(s.b, a.b), f = ds(s.opacity, a.opacity);
    return function(h) {
      return s.r = c(h), s.g = u(h), s.b = p(h), s.opacity = f(h), s + "";
    };
  }
  return i.gamma = e, i;
})(1);
function OP(e, t) {
  t || (t = []);
  var r = e ? Math.min(t.length, e.length) : 0, i = t.slice(), s;
  return function(a) {
    for (s = 0; s < r; ++s) i[s] = e[s] * (1 - a) + t[s] * a;
    return i;
  };
}
function LP(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function $P(e, t) {
  var r = t ? t.length : 0, i = e ? Math.min(r, e.length) : 0, s = new Array(i), a = new Array(r), c;
  for (c = 0; c < i; ++c) s[c] = _a(e[c], t[c]);
  for (; c < r; ++c) a[c] = t[c];
  return function(u) {
    for (c = 0; c < i; ++c) a[c] = s[c](u);
    return a;
  };
}
function FP(e, t) {
  var r = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(i) {
    return r.setTime(e * (1 - i) + t * i), r;
  };
}
function or(e, t) {
  return e = +e, t = +t, function(r) {
    return e * (1 - r) + t * r;
  };
}
function HP(e, t) {
  var r = {}, i = {}, s;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (s in t)
    s in e ? r[s] = _a(e[s], t[s]) : i[s] = t[s];
  return function(a) {
    for (s in r) i[s] = r[s](a);
    return i;
  };
}
var Wp = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, sp = new RegExp(Wp.source, "g");
function VP(e) {
  return function() {
    return e;
  };
}
function BP(e) {
  return function(t) {
    return e(t) + "";
  };
}
function Rb(e, t) {
  var r = Wp.lastIndex = sp.lastIndex = 0, i, s, a, c = -1, u = [], p = [];
  for (e = e + "", t = t + ""; (i = Wp.exec(e)) && (s = sp.exec(t)); )
    (a = s.index) > r && (a = t.slice(r, a), u[c] ? u[c] += a : u[++c] = a), (i = i[0]) === (s = s[0]) ? u[c] ? u[c] += s : u[++c] = s : (u[++c] = null, p.push({ i: c, x: or(i, s) })), r = sp.lastIndex;
  return r < t.length && (a = t.slice(r), u[c] ? u[c] += a : u[++c] = a), u.length < 2 ? p[0] ? BP(p[0].x) : VP(t) : (t = p.length, function(f) {
    for (var h = 0, m; h < t; ++h) u[(m = p[h]).i] = m.x(f);
    return u.join("");
  });
}
function _a(e, t) {
  var r = typeof t, i;
  return t == null || r === "boolean" ? _u(t) : (r === "number" ? or : r === "string" ? (i = ri(t)) ? (t = i, nu) : Rb : t instanceof ri ? nu : t instanceof Date ? FP : LP(t) ? OP : Array.isArray(t) ? $P : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? HP : or)(e, t);
}
var Uy = 180 / Math.PI, Up = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function jb(e, t, r, i, s, a) {
  var c, u, p;
  return (c = Math.sqrt(e * e + t * t)) && (e /= c, t /= c), (p = e * r + t * i) && (r -= e * p, i -= t * p), (u = Math.sqrt(r * r + i * i)) && (r /= u, i /= u, p /= u), e * i < t * r && (e = -e, t = -t, p = -p, c = -c), {
    translateX: s,
    translateY: a,
    rotate: Math.atan2(t, e) * Uy,
    skewX: Math.atan(p) * Uy,
    scaleX: c,
    scaleY: u
  };
}
var kc;
function WP(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Up : jb(t.a, t.b, t.c, t.d, t.e, t.f);
}
function UP(e) {
  return e == null || (kc || (kc = document.createElementNS("http://www.w3.org/2000/svg", "g")), kc.setAttribute("transform", e), !(e = kc.transform.baseVal.consolidate())) ? Up : (e = e.matrix, jb(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Ib(e, t, r, i) {
  function s(f) {
    return f.length ? f.pop() + " " : "";
  }
  function a(f, h, m, y, v, b) {
    if (f !== m || h !== y) {
      var k = v.push("translate(", null, t, null, r);
      b.push({ i: k - 4, x: or(f, m) }, { i: k - 2, x: or(h, y) });
    } else (m || y) && v.push("translate(" + m + t + y + r);
  }
  function c(f, h, m, y) {
    f !== h ? (f - h > 180 ? h += 360 : h - f > 180 && (f += 360), y.push({ i: m.push(s(m) + "rotate(", null, i) - 2, x: or(f, h) })) : h && m.push(s(m) + "rotate(" + h + i);
  }
  function u(f, h, m, y) {
    f !== h ? y.push({ i: m.push(s(m) + "skewX(", null, i) - 2, x: or(f, h) }) : h && m.push(s(m) + "skewX(" + h + i);
  }
  function p(f, h, m, y, v, b) {
    if (f !== m || h !== y) {
      var k = v.push(s(v) + "scale(", null, ",", null, ")");
      b.push({ i: k - 4, x: or(f, m) }, { i: k - 2, x: or(h, y) });
    } else (m !== 1 || y !== 1) && v.push(s(v) + "scale(" + m + "," + y + ")");
  }
  return function(f, h) {
    var m = [], y = [];
    return f = e(f), h = e(h), a(f.translateX, f.translateY, h.translateX, h.translateY, m, y), c(f.rotate, h.rotate, m, y), u(f.skewX, h.skewX, m, y), p(f.scaleX, f.scaleY, h.scaleX, h.scaleY, m, y), f = h = null, function(v) {
      for (var b = -1, k = y.length, S; ++b < k; ) m[(S = y[b]).i] = S.x(v);
      return m.join("");
    };
  };
}
var YP = Ib(WP, "px, ", "px)", "deg)"), GP = Ib(UP, ", ", ")", ")"), XP = 1e-12;
function Yy(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function qP(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function KP(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
var Vc = (function e(t, r, i) {
  function s(a, c) {
    var u = a[0], p = a[1], f = a[2], h = c[0], m = c[1], y = c[2], v = h - u, b = m - p, k = v * v + b * b, S, C;
    if (k < XP)
      C = Math.log(y / f) / t, S = function(z) {
        return [
          u + z * v,
          p + z * b,
          f * Math.exp(t * z * C)
        ];
      };
    else {
      var N = Math.sqrt(k), E = (y * y - f * f + i * k) / (2 * f * r * N), M = (y * y - f * f - i * k) / (2 * y * r * N), D = Math.log(Math.sqrt(E * E + 1) - E), R = Math.log(Math.sqrt(M * M + 1) - M);
      C = (R - D) / t, S = function(z) {
        var L = z * C, H = Yy(D), X = f / (r * N) * (H * KP(t * L + D) - qP(D));
        return [
          u + X * v,
          p + X * b,
          f * H / Yy(t * L + D)
        ];
      };
    }
    return S.duration = Math.abs(C) * 1e3 * t / Math.SQRT2, S;
  }
  return s.rho = function(a) {
    var c = Math.max(1e-3, +a), u = c * c, p = u * u;
    return e(c, u, p);
  }, s;
})(Math.SQRT2, 2, 4);
function Tb(e) {
  return (function t(r) {
    r = +r;
    function i(s, a) {
      var c = e((s = Bp(s)).h, (a = Bp(a)).h), u = ds(s.s, a.s), p = ds(s.l, a.l), f = ds(s.opacity, a.opacity);
      return function(h) {
        return s.h = c(h), s.s = u(h), s.l = p(Math.pow(h, r)), s.opacity = f(h), s + "";
      };
    }
    return i.gamma = t, i;
  })(1);
}
Tb(AP);
Tb(ds);
var gs = 0, wa = 0, ha = 0, Db = 1e3, ru, ba, ou = 0, oi = 0, Su = 0, Ra = typeof performance == "object" && performance.now ? performance : Date, Ab = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Oh() {
  return oi || (Ab(QP), oi = Ra.now() + Su);
}
function QP() {
  oi = 0;
}
function iu() {
  this._call = this._time = this._next = null;
}
iu.prototype = zb.prototype = {
  constructor: iu,
  restart: function(e, t, r) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    r = (r == null ? Oh() : +r) + (t == null ? 0 : +t), !this._next && ba !== this && (ba ? ba._next = this : ru = this, ba = this), this._call = e, this._time = r, Yp();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Yp());
  }
};
function zb(e, t, r) {
  var i = new iu();
  return i.restart(e, t, r), i;
}
function ZP() {
  Oh(), ++gs;
  for (var e = ru, t; e; )
    (t = oi - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --gs;
}
function Gy() {
  oi = (ou = Ra.now()) + Su, gs = wa = 0;
  try {
    ZP();
  } finally {
    gs = 0, e5(), oi = 0;
  }
}
function JP() {
  var e = Ra.now(), t = e - ou;
  t > Db && (Su -= t, ou = e);
}
function e5() {
  for (var e, t = ru, r, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (r = t._next, t._next = null, t = e ? e._next = r : ru = r);
  ba = e, Yp(i);
}
function Yp(e) {
  if (!gs) {
    wa && (wa = clearTimeout(wa));
    var t = e - oi;
    t > 24 ? (e < 1 / 0 && (wa = setTimeout(Gy, Math.ceil(e - Ra.now() - Su) + 1)), ha && (ha = clearInterval(ha))) : (ha || (ou = Ra.now(), ha = setInterval(JP, Db)), gs = 1, Ab(Gy));
  }
}
function Xy(e, t, r) {
  var i = new iu();
  return t = t == null ? 0 : +t, i.restart((s) => {
    i.stop(), e(s + t);
  }, t, r), i;
}
function t5(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var Lh = 3;
(function e(t) {
  t = +t;
  function r(i) {
    return Math.pow(i, t);
  }
  return r.exponent = e, r;
})(Lh);
(function e(t) {
  t = +t;
  function r(i) {
    return 1 - Math.pow(1 - i, t);
  }
  return r.exponent = e, r;
})(Lh);
(function e(t) {
  t = +t;
  function r(i) {
    return ((i *= 2) <= 1 ? Math.pow(i, t) : 2 - Math.pow(2 - i, t)) / 2;
  }
  return r.exponent = e, r;
})(Lh);
function su(e) {
  return (Math.pow(2, -10 * e) - 9765625e-10) * 1.0009775171065494;
}
var $h = 1.70158;
(function e(t) {
  t = +t;
  function r(i) {
    return (i = +i) * i * (t * (i - 1) + i);
  }
  return r.overshoot = e, r;
})($h);
(function e(t) {
  t = +t;
  function r(i) {
    return --i * i * ((i + 1) * t + i) + 1;
  }
  return r.overshoot = e, r;
})($h);
(function e(t) {
  t = +t;
  function r(i) {
    return ((i *= 2) < 1 ? i * i * ((t + 1) * i - t) : (i -= 2) * i * ((t + 1) * i + t) + 2) / 2;
  }
  return r.overshoot = e, r;
})($h);
var ys = 2 * Math.PI, Fh = 1, Hh = 0.3;
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= ys);
  function s(a) {
    return t * su(- --a) * Math.sin((i - a) / r);
  }
  return s.amplitude = function(a) {
    return e(a, r * ys);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(Fh, Hh);
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= ys);
  function s(a) {
    return 1 - t * su(a = +a) * Math.sin((a + i) / r);
  }
  return s.amplitude = function(a) {
    return e(a, r * ys);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(Fh, Hh);
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= ys);
  function s(a) {
    return ((a = a * 2 - 1) < 0 ? t * su(-a) * Math.sin((i - a) / r) : 2 - t * su(a) * Math.sin((i + a) / r)) / 2;
  }
  return s.amplitude = function(a) {
    return e(a, r * ys);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(Fh, Hh);
var n5 = wu("start", "end", "cancel", "interrupt"), r5 = [], Ob = 0, qy = 1, Gp = 2, Bc = 3, Ky = 4, Xp = 5, Wc = 6;
function Cu(e, t, r, i, s, a) {
  var c = e.__transition;
  if (!c) e.__transition = {};
  else if (r in c) return;
  o5(e, r, {
    name: t,
    index: i,
    // For context during callback.
    group: s,
    // For context during callback.
    on: n5,
    tween: r5,
    time: a.time,
    delay: a.delay,
    duration: a.duration,
    ease: a.ease,
    timer: null,
    state: Ob
  });
}
function Vh(e, t) {
  var r = qn(e, t);
  if (r.state > Ob) throw new Error("too late; already scheduled");
  return r;
}
function dr(e, t) {
  var r = qn(e, t);
  if (r.state > Bc) throw new Error("too late; already running");
  return r;
}
function qn(e, t) {
  var r = e.__transition;
  if (!r || !(r = r[t])) throw new Error("transition not found");
  return r;
}
function o5(e, t, r) {
  var i = e.__transition, s;
  i[t] = r, r.timer = zb(a, 0, r.time);
  function a(f) {
    r.state = qy, r.timer.restart(c, r.delay, r.time), r.delay <= f && c(f - r.delay);
  }
  function c(f) {
    var h, m, y, v;
    if (r.state !== qy) return p();
    for (h in i)
      if (v = i[h], v.name === r.name) {
        if (v.state === Bc) return Xy(c);
        v.state === Ky ? (v.state = Wc, v.timer.stop(), v.on.call("interrupt", e, e.__data__, v.index, v.group), delete i[h]) : +h < t && (v.state = Wc, v.timer.stop(), v.on.call("cancel", e, e.__data__, v.index, v.group), delete i[h]);
      }
    if (Xy(function() {
      r.state === Bc && (r.state = Ky, r.timer.restart(u, r.delay, r.time), u(f));
    }), r.state = Gp, r.on.call("start", e, e.__data__, r.index, r.group), r.state === Gp) {
      for (r.state = Bc, s = new Array(y = r.tween.length), h = 0, m = -1; h < y; ++h)
        (v = r.tween[h].value.call(e, e.__data__, r.index, r.group)) && (s[++m] = v);
      s.length = m + 1;
    }
  }
  function u(f) {
    for (var h = f < r.duration ? r.ease.call(null, f / r.duration) : (r.timer.restart(p), r.state = Xp, 1), m = -1, y = s.length; ++m < y; )
      s[m].call(e, h);
    r.state === Xp && (r.on.call("end", e, e.__data__, r.index, r.group), p());
  }
  function p() {
    r.state = Wc, r.timer.stop(), delete i[t];
    for (var f in i) return;
    delete e.__transition;
  }
}
function Uc(e, t) {
  var r = e.__transition, i, s, a = !0, c;
  if (r) {
    t = t == null ? null : t + "";
    for (c in r) {
      if ((i = r[c]).name !== t) {
        a = !1;
        continue;
      }
      s = i.state > Gp && i.state < Xp, i.state = Wc, i.timer.stop(), i.on.call(s ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete r[c];
    }
    a && delete e.__transition;
  }
}
function i5(e) {
  return this.each(function() {
    Uc(this, e);
  });
}
function s5(e, t) {
  var r, i;
  return function() {
    var s = dr(this, e), a = s.tween;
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
function a5(e, t, r) {
  var i, s;
  if (typeof r != "function") throw new Error();
  return function() {
    var a = dr(this, e), c = a.tween;
    if (c !== i) {
      s = (i = c).slice();
      for (var u = { name: t, value: r }, p = 0, f = s.length; p < f; ++p)
        if (s[p].name === t) {
          s[p] = u;
          break;
        }
      p === f && s.push(u);
    }
    a.tween = s;
  };
}
function l5(e, t) {
  var r = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = qn(this.node(), r).tween, s = 0, a = i.length, c; s < a; ++s)
      if ((c = i[s]).name === e)
        return c.value;
    return null;
  }
  return this.each((t == null ? s5 : a5)(r, e, t));
}
function Bh(e, t, r) {
  var i = e._id;
  return e.each(function() {
    var s = dr(this, i);
    (s.value || (s.value = {}))[t] = r.apply(this, arguments);
  }), function(s) {
    return qn(s, i).value[t];
  };
}
function Lb(e, t) {
  var r;
  return (typeof t == "number" ? or : t instanceof ri ? nu : (r = ri(t)) ? (t = r, nu) : Rb)(e, t);
}
function c5(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function u5(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function d5(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = this.getAttribute(e);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function f5(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = this.getAttributeNS(e.space, e.local);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function p5(e, t, r) {
  var i, s, a;
  return function() {
    var c, u = r(this), p;
    return u == null ? void this.removeAttribute(e) : (c = this.getAttribute(e), p = u + "", c === p ? null : c === i && p === s ? a : (s = p, a = t(i = c, u)));
  };
}
function h5(e, t, r) {
  var i, s, a;
  return function() {
    var c, u = r(this), p;
    return u == null ? void this.removeAttributeNS(e.space, e.local) : (c = this.getAttributeNS(e.space, e.local), p = u + "", c === p ? null : c === i && p === s ? a : (s = p, a = t(i = c, u)));
  };
}
function m5(e, t) {
  var r = bu(e), i = r === "transform" ? GP : Lb;
  return this.attrTween(e, typeof t == "function" ? (r.local ? h5 : p5)(r, i, Bh(this, "attr." + e, t)) : t == null ? (r.local ? u5 : c5)(r) : (r.local ? f5 : d5)(r, i, t));
}
function g5(e, t) {
  return function(r) {
    this.setAttribute(e, t.call(this, r));
  };
}
function y5(e, t) {
  return function(r) {
    this.setAttributeNS(e.space, e.local, t.call(this, r));
  };
}
function v5(e, t) {
  var r, i;
  function s() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && y5(e, a)), r;
  }
  return s._value = t, s;
}
function x5(e, t) {
  var r, i;
  function s() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && g5(e, a)), r;
  }
  return s._value = t, s;
}
function w5(e, t) {
  var r = "attr." + e;
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (t == null) return this.tween(r, null);
  if (typeof t != "function") throw new Error();
  var i = bu(e);
  return this.tween(r, (i.local ? v5 : x5)(i, t));
}
function b5(e, t) {
  return function() {
    Vh(this, e).delay = +t.apply(this, arguments);
  };
}
function k5(e, t) {
  return t = +t, function() {
    Vh(this, e).delay = t;
  };
}
function _5(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? b5 : k5)(t, e)) : qn(this.node(), t).delay;
}
function S5(e, t) {
  return function() {
    dr(this, e).duration = +t.apply(this, arguments);
  };
}
function C5(e, t) {
  return t = +t, function() {
    dr(this, e).duration = t;
  };
}
function E5(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? S5 : C5)(t, e)) : qn(this.node(), t).duration;
}
function M5(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    dr(this, e).ease = t;
  };
}
function N5(e) {
  var t = this._id;
  return arguments.length ? this.each(M5(t, e)) : qn(this.node(), t).ease;
}
function P5(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    if (typeof r != "function") throw new Error();
    dr(this, e).ease = r;
  };
}
function R5(e) {
  if (typeof e != "function") throw new Error();
  return this.each(P5(this._id, e));
}
function j5(e) {
  typeof e != "function" && (e = ib(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = [], p, f = 0; f < c; ++f)
      (p = a[f]) && e.call(p, p.__data__, f, a) && u.push(p);
  return new Dr(i, this._parents, this._name, this._id);
}
function I5(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, r = e._groups, i = t.length, s = r.length, a = Math.min(i, s), c = new Array(i), u = 0; u < a; ++u)
    for (var p = t[u], f = r[u], h = p.length, m = c[u] = new Array(h), y, v = 0; v < h; ++v)
      (y = p[v] || f[v]) && (m[v] = y);
  for (; u < i; ++u)
    c[u] = t[u];
  return new Dr(c, this._parents, this._name, this._id);
}
function T5(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var r = t.indexOf(".");
    return r >= 0 && (t = t.slice(0, r)), !t || t === "start";
  });
}
function D5(e, t, r) {
  var i, s, a = T5(t) ? Vh : dr;
  return function() {
    var c = a(this, e), u = c.on;
    u !== i && (s = (i = u).copy()).on(t, r), c.on = s;
  };
}
function A5(e, t) {
  var r = this._id;
  return arguments.length < 2 ? qn(this.node(), r).on.on(e) : this.each(D5(r, e, t));
}
function z5(e) {
  return function() {
    var t = this.parentNode;
    for (var r in this.__transition) if (+r !== e) return;
    t && t.removeChild(this);
  };
}
function O5() {
  return this.on("end.remove", z5(this._id));
}
function L5(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = Ih(e));
  for (var i = this._groups, s = i.length, a = new Array(s), c = 0; c < s; ++c)
    for (var u = i[c], p = u.length, f = a[c] = new Array(p), h, m, y = 0; y < p; ++y)
      (h = u[y]) && (m = e.call(h, h.__data__, y, u)) && ("__data__" in h && (m.__data__ = h.__data__), f[y] = m, Cu(f[y], t, r, y, f, qn(h, r)));
  return new Dr(a, this._parents, t, r);
}
function $5(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = ob(e));
  for (var i = this._groups, s = i.length, a = [], c = [], u = 0; u < s; ++u)
    for (var p = i[u], f = p.length, h, m = 0; m < f; ++m)
      if (h = p[m]) {
        for (var y = e.call(h, h.__data__, m, p), v, b = qn(h, r), k = 0, S = y.length; k < S; ++k)
          (v = y[k]) && Cu(v, t, r, k, y, b);
        a.push(y), c.push(h);
      }
  return new Dr(a, c, t, r);
}
var F5 = Ba.prototype.constructor;
function H5() {
  return new F5(this._groups, this._parents);
}
function V5(e, t) {
  var r, i, s;
  return function() {
    var a = hs(this, e), c = (this.style.removeProperty(e), hs(this, e));
    return a === c ? null : a === r && c === i ? s : s = t(r = a, i = c);
  };
}
function $b(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function B5(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = hs(this, e);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function W5(e, t, r) {
  var i, s, a;
  return function() {
    var c = hs(this, e), u = r(this), p = u + "";
    return u == null && (p = u = (this.style.removeProperty(e), hs(this, e))), c === p ? null : c === i && p === s ? a : (s = p, a = t(i = c, u));
  };
}
function U5(e, t) {
  var r, i, s, a = "style." + t, c = "end." + a, u;
  return function() {
    var p = dr(this, e), f = p.on, h = p.value[a] == null ? u || (u = $b(t)) : void 0;
    (f !== r || s !== h) && (i = (r = f).copy()).on(c, s = h), p.on = i;
  };
}
function Y5(e, t, r) {
  var i = (e += "") == "transform" ? YP : Lb;
  return t == null ? this.styleTween(e, V5(e, i)).on("end.style." + e, $b(e)) : typeof t == "function" ? this.styleTween(e, W5(e, i, Bh(this, "style." + e, t))).each(U5(this._id, e)) : this.styleTween(e, B5(e, i, t), r).on("end.style." + e, null);
}
function G5(e, t, r) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), r);
  };
}
function X5(e, t, r) {
  var i, s;
  function a() {
    var c = t.apply(this, arguments);
    return c !== s && (i = (s = c) && G5(e, c, r)), i;
  }
  return a._value = t, a;
}
function q5(e, t, r) {
  var i = "style." + (e += "");
  if (arguments.length < 2) return (i = this.tween(i)) && i._value;
  if (t == null) return this.tween(i, null);
  if (typeof t != "function") throw new Error();
  return this.tween(i, X5(e, t, r ?? ""));
}
function K5(e) {
  return function() {
    this.textContent = e;
  };
}
function Q5(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function Z5(e) {
  return this.tween("text", typeof e == "function" ? Q5(Bh(this, "text", e)) : K5(e == null ? "" : e + ""));
}
function J5(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function eR(e) {
  var t, r;
  function i() {
    var s = e.apply(this, arguments);
    return s !== r && (t = (r = s) && J5(s)), t;
  }
  return i._value = e, i;
}
function tR(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, eR(e));
}
function nR() {
  for (var e = this._name, t = this._id, r = Fb(), i = this._groups, s = i.length, a = 0; a < s; ++a)
    for (var c = i[a], u = c.length, p, f = 0; f < u; ++f)
      if (p = c[f]) {
        var h = qn(p, t);
        Cu(p, e, r, f, c, {
          time: h.time + h.delay + h.duration,
          delay: 0,
          duration: h.duration,
          ease: h.ease
        });
      }
  return new Dr(i, this._parents, e, r);
}
function rR() {
  var e, t, r = this, i = r._id, s = r.size();
  return new Promise(function(a, c) {
    var u = { value: c }, p = { value: function() {
      --s === 0 && a();
    } };
    r.each(function() {
      var f = dr(this, i), h = f.on;
      h !== e && (t = (e = h).copy(), t._.cancel.push(u), t._.interrupt.push(u), t._.end.push(p)), f.on = t;
    }), s === 0 && a();
  });
}
var oR = 0;
function Dr(e, t, r, i) {
  this._groups = e, this._parents = t, this._name = r, this._id = i;
}
function Fb() {
  return ++oR;
}
var Cr = Ba.prototype;
Dr.prototype = {
  constructor: Dr,
  select: L5,
  selectAll: $5,
  selectChild: Cr.selectChild,
  selectChildren: Cr.selectChildren,
  filter: j5,
  merge: I5,
  selection: H5,
  transition: nR,
  call: Cr.call,
  nodes: Cr.nodes,
  node: Cr.node,
  size: Cr.size,
  empty: Cr.empty,
  each: Cr.each,
  on: A5,
  attr: m5,
  attrTween: w5,
  style: Y5,
  styleTween: q5,
  text: Z5,
  textTween: tR,
  remove: O5,
  tween: l5,
  delay: _5,
  duration: E5,
  ease: N5,
  easeVarying: R5,
  end: rR,
  [Symbol.iterator]: Cr[Symbol.iterator]
};
var iR = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: t5
};
function sR(e, t) {
  for (var r; !(r = e.__transition) || !(r = r[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return r;
}
function aR(e) {
  var t, r;
  e instanceof Dr ? (t = e._id, e = e._name) : (t = Fb(), (r = iR).time = Oh(), e = e == null ? null : e + "");
  for (var i = this._groups, s = i.length, a = 0; a < s; ++a)
    for (var c = i[a], u = c.length, p, f = 0; f < u; ++f)
      (p = c[f]) && Cu(p, e, t, f, c, r || sR(p, t));
  return new Dr(i, this._parents, e, t);
}
Ba.prototype.interrupt = i5;
Ba.prototype.transition = aR;
var _c = (e) => () => e;
function lR(e, {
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
function Rr(e, t, r) {
  this.k = e, this.x = t, this.y = r;
}
Rr.prototype = {
  constructor: Rr,
  scale: function(e) {
    return e === 1 ? this : new Rr(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new Rr(this.k, this.x + this.k * e, this.y + this.k * t);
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
var Eu = new Rr(1, 0, 0);
Hb.prototype = Rr.prototype;
function Hb(e) {
  for (; !e.__zoom; ) if (!(e = e.parentNode)) return Eu;
  return e.__zoom;
}
function ap(e) {
  e.stopImmediatePropagation();
}
function ma(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function cR(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function uR() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Qy() {
  return this.__zoom || Eu;
}
function dR(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function fR() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function pR(e, t, r) {
  var i = e.invertX(t[0][0]) - r[0][0], s = e.invertX(t[1][0]) - r[1][0], a = e.invertY(t[0][1]) - r[0][1], c = e.invertY(t[1][1]) - r[1][1];
  return e.translate(
    s > i ? (i + s) / 2 : Math.min(0, i) || Math.max(0, s),
    c > a ? (a + c) / 2 : Math.min(0, a) || Math.max(0, c)
  );
}
function Vb() {
  var e = cR, t = uR, r = pR, i = dR, s = fR, a = [0, 1 / 0], c = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], u = 250, p = Vc, f = wu("start", "zoom", "end"), h, m, y, v = 500, b = 150, k = 0, S = 10;
  function C(I) {
    I.property("__zoom", Qy).on("wheel.zoom", L, { passive: !1 }).on("mousedown.zoom", H).on("dblclick.zoom", X).filter(s).on("touchstart.zoom", U).on("touchmove.zoom", Q).on("touchend.zoom touchcancel.zoom", Y).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  C.transform = function(I, W, V, F) {
    var j = I.selection ? I.selection() : I;
    j.property("__zoom", Qy), I !== j ? D(I, W, V, F) : j.interrupt().each(function() {
      R(this, arguments).event(F).start().zoom(null, typeof W == "function" ? W.apply(this, arguments) : W).end();
    });
  }, C.scaleBy = function(I, W, V, F) {
    C.scaleTo(I, function() {
      var j = this.__zoom.k, $ = typeof W == "function" ? W.apply(this, arguments) : W;
      return j * $;
    }, V, F);
  }, C.scaleTo = function(I, W, V, F) {
    C.transform(I, function() {
      var j = t.apply(this, arguments), $ = this.__zoom, O = V == null ? M(j) : typeof V == "function" ? V.apply(this, arguments) : V, T = $.invert(O), A = typeof W == "function" ? W.apply(this, arguments) : W;
      return r(E(N($, A), O, T), j, c);
    }, V, F);
  }, C.translateBy = function(I, W, V, F) {
    C.transform(I, function() {
      return r(this.__zoom.translate(
        typeof W == "function" ? W.apply(this, arguments) : W,
        typeof V == "function" ? V.apply(this, arguments) : V
      ), t.apply(this, arguments), c);
    }, null, F);
  }, C.translateTo = function(I, W, V, F, j) {
    C.transform(I, function() {
      var $ = t.apply(this, arguments), O = this.__zoom, T = F == null ? M($) : typeof F == "function" ? F.apply(this, arguments) : F;
      return r(Eu.translate(T[0], T[1]).scale(O.k).translate(
        typeof W == "function" ? -W.apply(this, arguments) : -W,
        typeof V == "function" ? -V.apply(this, arguments) : -V
      ), $, c);
    }, F, j);
  };
  function N(I, W) {
    return W = Math.max(a[0], Math.min(a[1], W)), W === I.k ? I : new Rr(W, I.x, I.y);
  }
  function E(I, W, V) {
    var F = W[0] - V[0] * I.k, j = W[1] - V[1] * I.k;
    return F === I.x && j === I.y ? I : new Rr(I.k, F, j);
  }
  function M(I) {
    return [(+I[0][0] + +I[1][0]) / 2, (+I[0][1] + +I[1][1]) / 2];
  }
  function D(I, W, V, F) {
    I.on("start.zoom", function() {
      R(this, arguments).event(F).start();
    }).on("interrupt.zoom end.zoom", function() {
      R(this, arguments).event(F).end();
    }).tween("zoom", function() {
      var j = this, $ = arguments, O = R(j, $).event(F), T = t.apply(j, $), A = V == null ? M(T) : typeof V == "function" ? V.apply(j, $) : V, ee = Math.max(T[1][0] - T[0][0], T[1][1] - T[0][1]), ie = j.__zoom, te = typeof W == "function" ? W.apply(j, $) : W, J = p(ie.invert(A).concat(ee / ie.k), te.invert(A).concat(ee / te.k));
      return function(le) {
        if (le === 1) le = te;
        else {
          var q = J(le), oe = ee / q[2];
          le = new Rr(oe, A[0] - q[0] * oe, A[1] - q[1] * oe);
        }
        O.zoom(null, le);
      };
    });
  }
  function R(I, W, V) {
    return !V && I.__zooming || new z(I, W);
  }
  function z(I, W) {
    this.that = I, this.args = W, this.active = 0, this.sourceEvent = null, this.extent = t.apply(I, W), this.taps = 0;
  }
  z.prototype = {
    event: function(I) {
      return I && (this.sourceEvent = I), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(I, W) {
      return this.mouse && I !== "mouse" && (this.mouse[1] = W.invert(this.mouse[0])), this.touch0 && I !== "touch" && (this.touch0[1] = W.invert(this.touch0[0])), this.touch1 && I !== "touch" && (this.touch1[1] = W.invert(this.touch1[0])), this.that.__zoom = W, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(I) {
      var W = pn(this.that).datum();
      f.call(
        I,
        this.that,
        new lR(I, {
          sourceEvent: this.sourceEvent,
          target: C,
          transform: this.that.__zoom,
          dispatch: f
        }),
        W
      );
    }
  };
  function L(I, ...W) {
    if (!e.apply(this, arguments)) return;
    var V = R(this, W).event(I), F = this.__zoom, j = Math.max(a[0], Math.min(a[1], F.k * Math.pow(2, i.apply(this, arguments)))), $ = Hn(I);
    if (V.wheel)
      (V.mouse[0][0] !== $[0] || V.mouse[0][1] !== $[1]) && (V.mouse[1] = F.invert(V.mouse[0] = $)), clearTimeout(V.wheel);
    else {
      if (F.k === j) return;
      V.mouse = [$, F.invert($)], Uc(this), V.start();
    }
    ma(I), V.wheel = setTimeout(O, b), V.zoom("mouse", r(E(N(F, j), V.mouse[0], V.mouse[1]), V.extent, c));
    function O() {
      V.wheel = null, V.end();
    }
  }
  function H(I, ...W) {
    if (y || !e.apply(this, arguments)) return;
    var V = I.currentTarget, F = R(this, W, !0).event(I), j = pn(I.view).on("mousemove.zoom", A, !0).on("mouseup.zoom", ee, !0), $ = Hn(I, V), O = I.clientX, T = I.clientY;
    mb(I.view), ap(I), F.mouse = [$, this.__zoom.invert($)], Uc(this), F.start();
    function A(ie) {
      if (ma(ie), !F.moved) {
        var te = ie.clientX - O, J = ie.clientY - T;
        F.moved = te * te + J * J > k;
      }
      F.event(ie).zoom("mouse", r(E(F.that.__zoom, F.mouse[0] = Hn(ie, V), F.mouse[1]), F.extent, c));
    }
    function ee(ie) {
      j.on("mousemove.zoom mouseup.zoom", null), gb(ie.view, F.moved), ma(ie), F.event(ie).end();
    }
  }
  function X(I, ...W) {
    if (e.apply(this, arguments)) {
      var V = this.__zoom, F = Hn(I.changedTouches ? I.changedTouches[0] : I, this), j = V.invert(F), $ = V.k * (I.shiftKey ? 0.5 : 2), O = r(E(N(V, $), F, j), t.apply(this, W), c);
      ma(I), u > 0 ? pn(this).transition().duration(u).call(D, O, F, I) : pn(this).call(C.transform, O, F, I);
    }
  }
  function U(I, ...W) {
    if (e.apply(this, arguments)) {
      var V = I.touches, F = V.length, j = R(this, W, I.changedTouches.length === F).event(I), $, O, T, A;
      for (ap(I), O = 0; O < F; ++O)
        T = V[O], A = Hn(T, this), A = [A, this.__zoom.invert(A), T.identifier], j.touch0 ? !j.touch1 && j.touch0[2] !== A[2] && (j.touch1 = A, j.taps = 0) : (j.touch0 = A, $ = !0, j.taps = 1 + !!h);
      h && (h = clearTimeout(h)), $ && (j.taps < 2 && (m = A[0], h = setTimeout(function() {
        h = null;
      }, v)), Uc(this), j.start());
    }
  }
  function Q(I, ...W) {
    if (this.__zooming) {
      var V = R(this, W).event(I), F = I.changedTouches, j = F.length, $, O, T, A;
      for (ma(I), $ = 0; $ < j; ++$)
        O = F[$], T = Hn(O, this), V.touch0 && V.touch0[2] === O.identifier ? V.touch0[0] = T : V.touch1 && V.touch1[2] === O.identifier && (V.touch1[0] = T);
      if (O = V.that.__zoom, V.touch1) {
        var ee = V.touch0[0], ie = V.touch0[1], te = V.touch1[0], J = V.touch1[1], le = (le = te[0] - ee[0]) * le + (le = te[1] - ee[1]) * le, q = (q = J[0] - ie[0]) * q + (q = J[1] - ie[1]) * q;
        O = N(O, Math.sqrt(le / q)), T = [(ee[0] + te[0]) / 2, (ee[1] + te[1]) / 2], A = [(ie[0] + J[0]) / 2, (ie[1] + J[1]) / 2];
      } else if (V.touch0) T = V.touch0[0], A = V.touch0[1];
      else return;
      V.zoom("touch", r(E(O, T, A), V.extent, c));
    }
  }
  function Y(I, ...W) {
    if (this.__zooming) {
      var V = R(this, W).event(I), F = I.changedTouches, j = F.length, $, O;
      for (ap(I), y && clearTimeout(y), y = setTimeout(function() {
        y = null;
      }, v), $ = 0; $ < j; ++$)
        O = F[$], V.touch0 && V.touch0[2] === O.identifier ? delete V.touch0 : V.touch1 && V.touch1[2] === O.identifier && delete V.touch1;
      if (V.touch1 && !V.touch0 && (V.touch0 = V.touch1, delete V.touch1), V.touch0) V.touch0[1] = this.__zoom.invert(V.touch0[0]);
      else if (V.end(), V.taps === 2 && (O = Hn(O, this), Math.hypot(m[0] - O[0], m[1] - O[1]) < S)) {
        var T = pn(this).on("dblclick.zoom");
        T && T.apply(this, arguments);
      }
    }
  }
  return C.wheelDelta = function(I) {
    return arguments.length ? (i = typeof I == "function" ? I : _c(+I), C) : i;
  }, C.filter = function(I) {
    return arguments.length ? (e = typeof I == "function" ? I : _c(!!I), C) : e;
  }, C.touchable = function(I) {
    return arguments.length ? (s = typeof I == "function" ? I : _c(!!I), C) : s;
  }, C.extent = function(I) {
    return arguments.length ? (t = typeof I == "function" ? I : _c([[+I[0][0], +I[0][1]], [+I[1][0], +I[1][1]]]), C) : t;
  }, C.scaleExtent = function(I) {
    return arguments.length ? (a[0] = +I[0], a[1] = +I[1], C) : [a[0], a[1]];
  }, C.translateExtent = function(I) {
    return arguments.length ? (c[0][0] = +I[0][0], c[1][0] = +I[1][0], c[0][1] = +I[0][1], c[1][1] = +I[1][1], C) : [[c[0][0], c[0][1]], [c[1][0], c[1][1]]];
  }, C.constrain = function(I) {
    return arguments.length ? (r = I, C) : r;
  }, C.duration = function(I) {
    return arguments.length ? (u = +I, C) : u;
  }, C.interpolate = function(I) {
    return arguments.length ? (p = I, C) : p;
  }, C.on = function() {
    var I = f.on.apply(f, arguments);
    return I === f ? C : I;
  }, C.clickDistance = function(I) {
    return arguments.length ? (k = (I = +I) * I, C) : Math.sqrt(k);
  }, C.tapDistance = function(I) {
    return arguments.length ? (S = +I, C) : S;
  }, C;
}
const Gn = {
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
}, ja = [
  [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
  [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
], Bb = ["Enter", " ", "Escape"], Wb = {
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
var vs;
(function(e) {
  e.Strict = "strict", e.Loose = "loose";
})(vs || (vs = {}));
var ei;
(function(e) {
  e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal";
})(ei || (ei = {}));
var Ia;
(function(e) {
  e.Partial = "partial", e.Full = "full";
})(Ia || (Ia = {}));
const Ub = {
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
var yo;
(function(e) {
  e.Bezier = "default", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e.SimpleBezier = "simplebezier";
})(yo || (yo = {}));
var au;
(function(e) {
  e.Arrow = "arrow", e.ArrowClosed = "arrowclosed";
})(au || (au = {}));
var je;
(function(e) {
  e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom";
})(je || (je = {}));
const Zy = {
  [je.Left]: je.Right,
  [je.Right]: je.Left,
  [je.Top]: je.Bottom,
  [je.Bottom]: je.Top
}, Yb = (e) => !!e && typeof e == "object" && "id" in e && "source" in e && "target" in e, hR = (e) => !!e && typeof e == "object" && "id" in e && "position" in e && !("source" in e) && !("target" in e), Wh = (e) => !!e && typeof e == "object" && "id" in e && "internals" in e && !("source" in e) && !("target" in e), Ua = (e, t = [0, 0]) => {
  const { width: r, height: i } = Kn(e), s = e.origin ?? t, a = r * s[0], c = i * s[1];
  return {
    x: e.position.x - a,
    y: e.position.y - c
  };
}, mR = (e, t = { nodeOrigin: [0, 0] }) => {
  if (e.length === 0)
    return { x: 0, y: 0, width: 0, height: 0 };
  let r = !1;
  const i = e.reduce((s, a) => {
    const c = typeof a == "string";
    let u = !t.nodeLookup && !c ? a : void 0;
    return t.nodeLookup && (u = c ? t.nodeLookup.get(a) : Wh(a) ? a : t.nodeLookup.get(a.id)), u ? (r = !0, Mu(s, lu(u, t.nodeOrigin))) : s;
  }, { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 });
  return r ? Nu(i) : { x: 0, y: 0, width: 0, height: 0 };
}, Ya = (e, t = {}) => {
  let r = { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 }, i = !1;
  return e.forEach((s) => {
    (t.filter === void 0 || t.filter(s)) && (r = Mu(r, lu(s)), i = !0);
  }), i ? Nu(r) : { x: 0, y: 0, width: 0, height: 0 };
}, Uh = (e, t, [r, i, s] = [0, 0, 1], a = !1, c = !1) => {
  const u = (t.x - r) / s, p = (t.y - i) / s, f = t.width / s, h = t.height / s, m = [];
  for (const y of e.values()) {
    const { measured: v, selectable: b = !0, hidden: k = !1 } = y;
    if (c && !b || k)
      continue;
    const S = v.width ?? y.width ?? y.initialWidth ?? 0, C = v.height ?? y.height ?? y.initialHeight ?? 0, { x: N, y: E } = y.internals.positionAbsolute, M = Kb(u, p, f, h, N, E, S, C), D = S * C, R = a && M > 0;
    (!y.internals.handleBounds || R || M >= D || y.dragging) && m.push(y);
  }
  return m;
}, gR = (e, t) => {
  const r = /* @__PURE__ */ new Set();
  return e.forEach((i) => {
    r.add(i.id);
  }), t.filter((i) => r.has(i.source) || r.has(i.target));
};
function yR(e, t) {
  const r = /* @__PURE__ */ new Map(), i = t != null && t.nodes ? new Set(t.nodes.map((s) => s.id)) : null;
  return e.forEach((s) => {
    let a;
    if (t != null && t.includeHiddenNodes) {
      const { width: c, height: u } = Kn(s);
      a = c > 0 && u > 0;
    } else
      a = !!(s.measured.width && s.measured.height && !s.hidden);
    a && (!i || i.has(s.id)) && r.set(s.id, s);
  }), r;
}
async function vR({ nodes: e, width: t, height: r, panZoom: i, minZoom: s, maxZoom: a }, c) {
  if (e.size === 0)
    return !0;
  const u = yR(e, c), p = Ya(u), f = Gh(p, t, r, (c == null ? void 0 : c.minZoom) ?? s, (c == null ? void 0 : c.maxZoom) ?? a, (c == null ? void 0 : c.padding) ?? 0.1);
  return await i.setViewport(f, {
    duration: c == null ? void 0 : c.duration,
    ease: c == null ? void 0 : c.ease,
    interpolate: c == null ? void 0 : c.interpolate
  }), !0;
}
function Gb({ nodeId: e, nextPosition: t, nodeLookup: r, nodeOrigin: i = [0, 0], nodeExtent: s, onError: a }) {
  const c = r.get(e), u = c.parentId ? r.get(c.parentId) : void 0, { x: p, y: f } = u ? u.internals.positionAbsolute : { x: 0, y: 0 }, h = c.origin ?? i;
  let m = c.extent || s;
  if (c.extent === "parent" && !c.expandParent)
    if (!u)
      a == null || a("005", Gn.error005());
    else {
      const { width: v, height: b } = Kn(u);
      v && b && (m = [
        [p, f],
        [p + v, f + b]
      ]);
    }
  else u && si(c.extent) && (m = [
    [c.extent[0][0] + p, c.extent[0][1] + f],
    [c.extent[1][0] + p, c.extent[1][1] + f]
  ]);
  const y = si(m) ? ii(t, m, c.measured) : t;
  return (c.measured.width === void 0 || c.measured.height === void 0) && (a == null || a("015", Gn.error015())), {
    position: {
      x: y.x - p + (c.measured.width ?? 0) * h[0],
      y: y.y - f + (c.measured.height ?? 0) * h[1]
    },
    positionAbsolute: y
  };
}
async function xR({ nodesToRemove: e = [], edgesToRemove: t = [], nodes: r, edges: i, onBeforeDelete: s }) {
  const a = new Set(e.map((y) => y.id)), c = [];
  for (const y of r) {
    if (y.deletable === !1)
      continue;
    const v = a.has(y.id), b = !v && y.parentId && c.find((k) => k.id === y.parentId);
    (v || b) && c.push(y);
  }
  const u = new Set(t.map((y) => y.id)), p = i.filter((y) => y.deletable !== !1), h = gR(c, p);
  for (const y of p)
    u.has(y.id) && !h.find((b) => b.id === y.id) && h.push(y);
  if (!s)
    return {
      edges: h,
      nodes: c
    };
  const m = await s({
    nodes: c,
    edges: h
  });
  return typeof m == "boolean" ? m ? { edges: h, nodes: c } : { edges: [], nodes: [] } : m;
}
const xs = (e, t = 0, r = 1) => Math.min(Math.max(e, t), r), ii = (e = { x: 0, y: 0 }, t, r) => ({
  x: xs(e.x, t[0][0], t[1][0] - ((r == null ? void 0 : r.width) ?? 0)),
  y: xs(e.y, t[0][1], t[1][1] - ((r == null ? void 0 : r.height) ?? 0))
});
function Xb(e, t, r) {
  const { width: i, height: s } = Kn(r), { x: a, y: c } = r.internals.positionAbsolute;
  return ii(e, [
    [a, c],
    [a + i, c + s]
  ], t);
}
const Jy = (e, t, r) => e < t ? xs(Math.abs(e - t), 1, t) / t : e > r ? -xs(Math.abs(e - r), 1, t) / t : 0, Yh = (e, t, r = 15, i = 40) => {
  const s = Jy(e.x, i, t.width - i) * r, a = Jy(e.y, i, t.height - i) * r;
  return [s, a];
}, Mu = (e, t) => ({
  x: Math.min(e.x, t.x),
  y: Math.min(e.y, t.y),
  x2: Math.max(e.x2, t.x2),
  y2: Math.max(e.y2, t.y2)
}), qp = ({ x: e, y: t, width: r, height: i }) => ({
  x: e,
  y: t,
  x2: e + r,
  y2: t + i
}), Nu = ({ x: e, y: t, x2: r, y2: i }) => ({
  x: e,
  y: t,
  width: r - e,
  height: i - t
}), Ta = (e, t = [0, 0]) => {
  var s, a;
  const { x: r, y: i } = Wh(e) ? e.internals.positionAbsolute : Ua(e, t);
  return {
    x: r,
    y: i,
    width: ((s = e.measured) == null ? void 0 : s.width) ?? e.width ?? e.initialWidth ?? 0,
    height: ((a = e.measured) == null ? void 0 : a.height) ?? e.height ?? e.initialHeight ?? 0
  };
}, lu = (e, t = [0, 0]) => {
  var s, a;
  const { x: r, y: i } = Wh(e) ? e.internals.positionAbsolute : Ua(e, t);
  return {
    x: r,
    y: i,
    x2: r + (((s = e.measured) == null ? void 0 : s.width) ?? e.width ?? e.initialWidth ?? 0),
    y2: i + (((a = e.measured) == null ? void 0 : a.height) ?? e.height ?? e.initialHeight ?? 0)
  };
}, qb = (e, t) => Nu(Mu(qp(e), qp(t))), Kb = (e, t, r, i, s, a, c, u) => {
  const p = Math.max(0, Math.min(e + r, s + c) - Math.max(e, s)), f = Math.max(0, Math.min(t + i, a + u) - Math.max(t, a));
  return Math.ceil(p * f);
}, cu = (e, t) => Kb(e.x, e.y, e.width, e.height, t.x, t.y, t.width, t.height), ev = (e) => Bn(e.width) && Bn(e.height) && Bn(e.x) && Bn(e.y), Bn = (e) => !isNaN(e) && isFinite(e), Qb = (e, t) => (r, i) => {
}, Ga = (e, t = [1, 1]) => ({
  x: t[0] * Math.round(e.x / t[0]),
  y: t[1] * Math.round(e.y / t[1])
}), Xa = ({ x: e, y: t }, [r, i, s], a = !1, c = [1, 1]) => {
  const u = {
    x: (e - r) / s,
    y: (t - i) / s
  };
  return a ? Ga(u, c) : u;
}, ws = ({ x: e, y: t }, [r, i, s]) => ({
  x: e * s + r,
  y: t * s + i
});
function Ki(e, t) {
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
function wR(e, t, r) {
  if (typeof e == "string" || typeof e == "number") {
    const i = Ki(e, r), s = Ki(e, t);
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
    const i = Ki(e.top ?? e.y ?? 0, r), s = Ki(e.bottom ?? e.y ?? 0, r), a = Ki(e.left ?? e.x ?? 0, t), c = Ki(e.right ?? e.x ?? 0, t);
    return { top: i, right: c, bottom: s, left: a, x: a + c, y: i + s };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function bR(e, t, r, i, s, a) {
  const { x: c, y: u } = ws(e, [t, r, i]), { x: p, y: f } = ws({ x: e.x + e.width, y: e.y + e.height }, [t, r, i]), h = s - p, m = a - f;
  return {
    left: Math.floor(c),
    top: Math.floor(u),
    right: Math.floor(h),
    bottom: Math.floor(m)
  };
}
const Gh = (e, t, r, i, s, a) => {
  const c = wR(a, t, r), u = (t - c.x) / e.width, p = (r - c.y) / e.height, f = Math.min(u, p), h = xs(f, i, s), m = e.x + e.width / 2, y = e.y + e.height / 2, v = t / 2 - m * h, b = r / 2 - y * h, k = bR(e, v, b, h, t, r), S = {
    left: Math.min(k.left - c.left, 0),
    top: Math.min(k.top - c.top, 0),
    right: Math.min(k.right - c.right, 0),
    bottom: Math.min(k.bottom - c.bottom, 0)
  };
  return {
    x: v - S.left + S.right,
    y: b - S.top + S.bottom,
    zoom: h
  };
}, Da = () => {
  var e;
  return typeof navigator < "u" && ((e = navigator == null ? void 0 : navigator.userAgent) == null ? void 0 : e.indexOf("Mac")) >= 0;
};
function si(e) {
  return e != null && e !== "parent";
}
function Kn(e) {
  var t, r;
  return {
    width: ((t = e.measured) == null ? void 0 : t.width) ?? e.width ?? e.initialWidth ?? 0,
    height: ((r = e.measured) == null ? void 0 : r.height) ?? e.height ?? e.initialHeight ?? 0
  };
}
function Zb(e) {
  var t, r;
  return (((t = e.measured) == null ? void 0 : t.width) ?? e.width ?? e.initialWidth) !== void 0 && (((r = e.measured) == null ? void 0 : r.height) ?? e.height ?? e.initialHeight) !== void 0;
}
function Jb(e, t = { width: 0, height: 0 }, r, i, s) {
  const a = { ...e }, c = i.get(r);
  if (c) {
    const u = c.origin || s;
    a.x += c.internals.positionAbsolute.x - (t.width ?? 0) * u[0], a.y += c.internals.positionAbsolute.y - (t.height ?? 0) * u[1];
  }
  return a;
}
function tv(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const r of e)
    if (!t.has(r))
      return !1;
  return !0;
}
function kR() {
  let e, t;
  return { promise: new Promise((i, s) => {
    e = i, t = s;
  }), resolve: e, reject: t };
}
function _R(e) {
  return { ...Wb, ...e || {} };
}
function e2(e) {
  return e === null ? null : e ? "valid" : "invalid";
}
function Sa(e, { snapGrid: t = [0, 0], snapToGrid: r = !1, transform: i, containerBounds: s }) {
  const { x: a, y: c } = Wn(e), u = Xa({ x: a - ((s == null ? void 0 : s.left) ?? 0), y: c - ((s == null ? void 0 : s.top) ?? 0) }, i), { x: p, y: f } = r ? Ga(u, t) : u;
  return {
    xSnapped: p,
    ySnapped: f,
    ...u
  };
}
const Xh = (e) => ({
  width: e.offsetWidth,
  height: e.offsetHeight
}), t2 = (e) => {
  var t;
  return ((t = e == null ? void 0 : e.getRootNode) == null ? void 0 : t.call(e)) || (window == null ? void 0 : window.document);
}, SR = ["INPUT", "SELECT", "TEXTAREA"];
function n2(e) {
  var i, s;
  const t = ((s = (i = e.composedPath) == null ? void 0 : i.call(e)) == null ? void 0 : s[0]) || e.target;
  return (t == null ? void 0 : t.nodeType) !== 1 ? !1 : SR.includes(t.nodeName) || t.hasAttribute("contenteditable") || !!t.closest(".nokey");
}
const r2 = (e) => "clientX" in e, Wn = (e, t) => {
  var a, c;
  const r = r2(e), i = r ? e.clientX : (a = e.touches) == null ? void 0 : a[0].clientX, s = r ? e.clientY : (c = e.touches) == null ? void 0 : c[0].clientY;
  return {
    x: i - ((t == null ? void 0 : t.left) ?? 0),
    y: s - ((t == null ? void 0 : t.top) ?? 0)
  };
}, nv = (e, t, r, i, s) => {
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
      ...Xh(c)
    };
  });
};
function o2({ sourceX: e, sourceY: t, targetX: r, targetY: i, sourceControlX: s, sourceControlY: a, targetControlX: c, targetControlY: u }) {
  const p = e * 0.125 + s * 0.375 + c * 0.375 + r * 0.125, f = t * 0.125 + a * 0.375 + u * 0.375 + i * 0.125, h = Math.abs(p - e), m = Math.abs(f - t);
  return [p, f, h, m];
}
function Sc(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function rv({ pos: e, x1: t, y1: r, x2: i, y2: s, c: a }) {
  switch (e) {
    case je.Left:
      return [t - Sc(t - i, a), r];
    case je.Right:
      return [t + Sc(i - t, a), r];
    case je.Top:
      return [t, r - Sc(r - s, a)];
    case je.Bottom:
      return [t, r + Sc(s - r, a)];
  }
}
function qh({ sourceX: e, sourceY: t, sourcePosition: r = je.Bottom, targetX: i, targetY: s, targetPosition: a = je.Top, curvature: c = 0.25 }) {
  const [u, p] = rv({
    pos: r,
    x1: e,
    y1: t,
    x2: i,
    y2: s,
    c
  }), [f, h] = rv({
    pos: a,
    x1: i,
    y1: s,
    x2: e,
    y2: t,
    c
  }), [m, y, v, b] = o2({
    sourceX: e,
    sourceY: t,
    targetX: i,
    targetY: s,
    sourceControlX: u,
    sourceControlY: p,
    targetControlX: f,
    targetControlY: h
  });
  return [
    `M${e},${t} C${u},${p} ${f},${h} ${i},${s}`,
    m,
    y,
    v,
    b
  ];
}
function i2({ sourceX: e, sourceY: t, targetX: r, targetY: i }) {
  const s = Math.abs(r - e) / 2, a = r < e ? r + s : r - s, c = Math.abs(i - t) / 2, u = i < t ? i + c : i - c;
  return [a, u, s, c];
}
function CR({ sourceNode: e, targetNode: t, selected: r = !1, zIndex: i = 0, elevateOnSelect: s = !1, zIndexMode: a = "basic" }) {
  if (a === "manual")
    return i;
  const c = s && r ? i + 1e3 : i, u = Math.max(e.parentId || s && e.selected ? e.internals.z : 0, t.parentId || s && t.selected ? t.internals.z : 0);
  return c + u;
}
function ER({ sourceNode: e, targetNode: t, width: r, height: i, transform: s }) {
  const a = Mu(lu(e), lu(t));
  a.x === a.x2 && (a.x2 += 1), a.y === a.y2 && (a.y2 += 1);
  const c = {
    x: -s[0] / s[2],
    y: -s[1] / s[2],
    width: r / s[2],
    height: i / s[2]
  };
  return cu(c, Nu(a)) > 0;
}
const MR = ({ source: e, sourceHandle: t, target: r, targetHandle: i }) => `xy-edge__${e}${t || ""}-${r}${i || ""}`, NR = (e, t) => t.some((r) => r.source === e.source && r.target === e.target && (r.sourceHandle === e.sourceHandle || !r.sourceHandle && !e.sourceHandle) && (r.targetHandle === e.targetHandle || !r.targetHandle && !e.targetHandle)), PR = (e, t, r = {}) => {
  var a;
  if (!e.source || !e.target)
    return (a = r.onError) == null || a.call(r, "006", Gn.error006()), t;
  const i = r.getEdgeId || MR;
  let s;
  return Yb(e) ? s = { ...e } : s = {
    ...e,
    id: i(e)
  }, NR(s, t) ? t : (s.sourceHandle === null && delete s.sourceHandle, s.targetHandle === null && delete s.targetHandle, t.concat(s));
};
function s2({ sourceX: e, sourceY: t, targetX: r, targetY: i }) {
  const [s, a, c, u] = i2({
    sourceX: e,
    sourceY: t,
    targetX: r,
    targetY: i
  });
  return [`M ${e},${t}L ${r},${i}`, s, a, c, u];
}
const ov = {
  [je.Left]: { x: -1, y: 0 },
  [je.Right]: { x: 1, y: 0 },
  [je.Top]: { x: 0, y: -1 },
  [je.Bottom]: { x: 0, y: 1 }
}, RR = ({ source: e, sourcePosition: t = je.Bottom, target: r }) => t === je.Left || t === je.Right ? e.x < r.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < r.y ? { x: 0, y: 1 } : { x: 0, y: -1 }, iv = (e, t) => Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2)), jR = (e, t, r) => e.x === t.x && t.x === r.x && (t.y - e.y) * (r.y - t.y) >= 0 || e.y === t.y && t.y === r.y && (t.x - e.x) * (r.x - t.x) >= 0;
function IR({ source: e, sourcePosition: t = je.Bottom, target: r, targetPosition: i = je.Top, center: s, offset: a, stepPosition: c }) {
  const u = ov[t], p = ov[i], f = { x: e.x + u.x * a, y: e.y + u.y * a }, h = { x: r.x + p.x * a, y: r.y + p.y * a }, m = RR({
    source: f,
    sourcePosition: t,
    target: h
  }), y = m.x !== 0 ? "x" : "y", v = m[y];
  let b = [], k, S;
  const C = { x: 0, y: 0 }, N = { x: 0, y: 0 }, [, , E, M] = i2({
    sourceX: e.x,
    sourceY: e.y,
    targetX: r.x,
    targetY: r.y
  });
  if (u[y] * p[y] === -1) {
    y === "x" ? (k = s.x ?? f.x + (h.x - f.x) * c, S = s.y ?? (f.y + h.y) / 2) : (k = s.x ?? (f.x + h.x) / 2, S = s.y ?? f.y + (h.y - f.y) * c);
    const L = [
      { x: k, y: f.y },
      { x: k, y: h.y }
    ], H = [
      { x: f.x, y: S },
      { x: h.x, y: S }
    ];
    u[y] === v ? b = y === "x" ? L : H : b = y === "x" ? H : L;
  } else {
    const L = [{ x: f.x, y: h.y }], H = [{ x: h.x, y: f.y }];
    if (y === "x" ? b = u.x === v ? H : L : b = u.y === v ? L : H, t === i) {
      const I = Math.abs(e[y] - r[y]);
      if (I <= a) {
        const W = Math.min(a - 1, a - I);
        u[y] === v ? C[y] = (f[y] > e[y] ? -1 : 1) * W : N[y] = (h[y] > r[y] ? -1 : 1) * W;
      }
    }
    if (t !== i) {
      const I = y === "x" ? "y" : "x", W = u[y] === p[I], V = f[I] > h[I], F = f[I] < h[I];
      (u[y] === 1 && (!W && V || W && F) || u[y] !== 1 && (!W && F || W && V)) && (b = y === "x" ? L : H);
    }
    const X = { x: f.x + C.x, y: f.y + C.y }, U = { x: h.x + N.x, y: h.y + N.y }, Q = Math.max(Math.abs(X.x - b[0].x), Math.abs(U.x - b[0].x)), Y = Math.max(Math.abs(X.y - b[0].y), Math.abs(U.y - b[0].y));
    Q >= Y ? (k = (X.x + U.x) / 2, S = b[0].y) : (k = b[0].x, S = (X.y + U.y) / 2);
  }
  const D = { x: f.x + C.x, y: f.y + C.y }, R = { x: h.x + N.x, y: h.y + N.y }, z = [];
  for (const L of [e, D, ...b, R, r]) {
    const [H, X] = z.slice(-2);
    X && jR(H, X, L) && z.pop(), z.push(L);
  }
  return [z, k, S, E, M];
}
function TR(e, t, r, i) {
  const s = Math.min(iv(e, t) / 2, iv(t, r) / 2, i), { x: a, y: c } = t;
  if (e.x === a && a === r.x || e.y === c && c === r.y)
    return `L${a} ${c}`;
  if (e.y === c) {
    const f = e.x < r.x ? -1 : 1, h = e.y < r.y ? 1 : -1;
    return `L ${a + s * f},${c}Q ${a},${c} ${a},${c + s * h}`;
  }
  const u = e.x < r.x ? 1 : -1, p = e.y < r.y ? -1 : 1;
  return `L ${a},${c + s * p}Q ${a},${c} ${a + s * u},${c}`;
}
function Kp({ sourceX: e, sourceY: t, sourcePosition: r = je.Bottom, targetX: i, targetY: s, targetPosition: a = je.Top, borderRadius: c = 5, centerX: u, centerY: p, offset: f = 20, stepPosition: h = 0.5 }) {
  const [m, y, v, b, k] = IR({
    source: { x: e, y: t },
    sourcePosition: r,
    target: { x: i, y: s },
    targetPosition: a,
    center: { x: u, y: p },
    offset: f,
    stepPosition: h
  });
  let S = `M${m[0].x} ${m[0].y}`;
  for (let C = 1; C < m.length - 1; C++)
    S += TR(m[C - 1], m[C], m[C + 1], c);
  return S += `L${m[m.length - 1].x} ${m[m.length - 1].y}`, [S, y, v, b, k];
}
function sv(e) {
  var t;
  return e && !!(e.internals.handleBounds || (t = e.handles) != null && t.length) && !!(e.measured.width || e.width || e.initialWidth);
}
function DR(e) {
  var m;
  const { sourceNode: t, targetNode: r } = e;
  if (!sv(t) || !sv(r))
    return null;
  const i = t.internals.handleBounds || av(t.handles), s = r.internals.handleBounds || av(r.handles), a = lv((i == null ? void 0 : i.source) ?? [], e.sourceHandle), c = lv(
    // when connection type is loose we can define all handles as sources and connect source -> source
    e.connectionMode === vs.Strict ? (s == null ? void 0 : s.target) ?? [] : ((s == null ? void 0 : s.target) ?? []).concat((s == null ? void 0 : s.source) ?? []),
    e.targetHandle
  );
  if (!a || !c)
    return (m = e.onError) == null || m.call(e, "008", Gn.error008(a ? "target" : "source", {
      id: e.id,
      sourceHandle: e.sourceHandle,
      targetHandle: e.targetHandle
    })), null;
  const u = (a == null ? void 0 : a.position) || je.Bottom, p = (c == null ? void 0 : c.position) || je.Top, f = ai(t, a, u), h = ai(r, c, p);
  return {
    sourceX: f.x,
    sourceY: f.y,
    targetX: h.x,
    targetY: h.y,
    sourcePosition: u,
    targetPosition: p
  };
}
function av(e) {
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
function ai(e, t, r = je.Left, i = !1) {
  const s = ((t == null ? void 0 : t.x) ?? 0) + e.internals.positionAbsolute.x, a = ((t == null ? void 0 : t.y) ?? 0) + e.internals.positionAbsolute.y, { width: c, height: u } = t ?? Kn(e);
  if (i)
    return { x: s + c / 2, y: a + u / 2 };
  switch ((t == null ? void 0 : t.position) ?? r) {
    case je.Top:
      return { x: s + c / 2, y: a };
    case je.Right:
      return { x: s + c, y: a + u / 2 };
    case je.Bottom:
      return { x: s + c / 2, y: a + u };
    case je.Left:
      return { x: s, y: a + u / 2 };
  }
}
function lv(e, t) {
  return e && (t ? e.find((r) => r.id === t) : e[0]) || null;
}
function Qp(e, t) {
  return e ? typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((i) => `${i}=${e[i]}`).join("&")}` : "";
}
function AR(e, { id: t, defaultColor: r, defaultMarkerStart: i, defaultMarkerEnd: s }) {
  const a = /* @__PURE__ */ new Set();
  return e.reduce((c, u) => ([u.markerStart || i, u.markerEnd || s].forEach((p) => {
    if (p && typeof p == "object") {
      const f = Qp(p, t);
      a.has(f) || (c.push({ id: f, color: p.color || r, ...p }), a.add(f));
    }
  }), c), []).sort((c, u) => c.id.localeCompare(u.id));
}
const a2 = 1e3, zR = 10, Kh = {
  nodeOrigin: [0, 0],
  nodeExtent: ja,
  elevateNodesOnSelect: !0,
  zIndexMode: "basic",
  defaults: {}
}, OR = {
  ...Kh,
  checkEquality: !0
};
function Qh(e, t) {
  const r = { ...e };
  for (const i in t)
    t[i] !== void 0 && (r[i] = t[i]);
  return r;
}
function LR(e, t, r) {
  const i = Qh(Kh, r);
  for (const s of e.values())
    if (s.parentId)
      Jh(s, e, t, i);
    else {
      const a = Ua(s, i.nodeOrigin), c = si(s.extent) ? s.extent : i.nodeExtent, u = ii(a, c, Kn(s));
      s.internals.positionAbsolute = u;
    }
}
function $R(e, t) {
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
function Zh(e) {
  return e === "manual";
}
function Zp(e, t, r, i = {}) {
  var h, m;
  const s = Qh(OR, i), a = { i: 0 }, c = new Map(t), u = s != null && s.elevateNodesOnSelect && !Zh(s.zIndexMode) ? a2 : 0;
  let p = e.length > 0, f = !1;
  t.clear(), r.clear();
  for (const y of e) {
    let v = c.get(y.id);
    if (s.checkEquality && y === (v == null ? void 0 : v.internals.userNode))
      t.set(y.id, v);
    else {
      const b = Ua(y, s.nodeOrigin), k = si(y.extent) ? y.extent : s.nodeExtent, S = ii(b, k, Kn(y));
      v = {
        ...s.defaults,
        ...y,
        measured: {
          width: (h = y.measured) == null ? void 0 : h.width,
          height: (m = y.measured) == null ? void 0 : m.height
        },
        internals: {
          positionAbsolute: S,
          // if user re-initializes the node or removes `measured` for whatever reason, we reset the handleBounds so that the node gets re-measured
          handleBounds: $R(y, v),
          z: l2(y, u, s.zIndexMode),
          userNode: y
        }
      }, t.set(y.id, v);
    }
    (v.measured === void 0 || v.measured.width === void 0 || v.measured.height === void 0) && !v.hidden && (p = !1), y.parentId && Jh(v, t, r, i, a), f || (f = y.selected ?? !1);
  }
  return { nodesInitialized: p, hasSelectedNodes: f };
}
function FR(e, t) {
  if (!e.parentId)
    return;
  const r = t.get(e.parentId);
  r ? r.set(e.id, e) : t.set(e.parentId, /* @__PURE__ */ new Map([[e.id, e]]));
}
function Jh(e, t, r, i, s) {
  const { elevateNodesOnSelect: a, nodeOrigin: c, nodeExtent: u, zIndexMode: p } = Qh(Kh, i), f = e.parentId, h = t.get(f);
  if (!h) {
    console.warn(`Parent node ${f} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);
    return;
  }
  FR(e, r), s && !h.parentId && h.internals.rootParentIndex === void 0 && p === "auto" && (h.internals.rootParentIndex = ++s.i, h.internals.z = h.internals.z + s.i * zR), s && h.internals.rootParentIndex !== void 0 && (s.i = h.internals.rootParentIndex);
  const m = a && !Zh(p) ? a2 : 0, { x: y, y: v, z: b } = HR(e, h, c, u, m, p), { positionAbsolute: k } = e.internals, S = y !== k.x || v !== k.y;
  (S || b !== e.internals.z) && t.set(e.id, {
    ...e,
    internals: {
      ...e.internals,
      positionAbsolute: S ? { x: y, y: v } : k,
      z: b
    }
  });
}
function l2(e, t, r) {
  const i = Bn(e.zIndex) ? e.zIndex : 0;
  return Zh(r) ? i : i + (e.selected ? t : 0);
}
function HR(e, t, r, i, s, a) {
  const { x: c, y: u } = t.internals.positionAbsolute, p = Kn(e), f = Ua(e, r), h = si(e.extent) ? ii(f, e.extent, p) : f;
  let m = ii({ x: c + h.x, y: u + h.y }, i, p);
  e.extent === "parent" && (m = Xb(m, p, t));
  const y = l2(e, s, a), v = t.internals.z ?? 0;
  return {
    x: m.x,
    y: m.y,
    z: v >= y ? v + 1 : y
  };
}
function em(e, t, r, i = [0, 0]) {
  var c;
  const s = [], a = /* @__PURE__ */ new Map();
  for (const u of e) {
    const p = t.get(u.parentId);
    if (!p)
      continue;
    const f = ((c = a.get(u.parentId)) == null ? void 0 : c.expandedRect) ?? Ta(p), h = qb(f, u.rect);
    a.set(u.parentId, { expandedRect: h, parent: p });
  }
  return a.size > 0 && a.forEach(({ expandedRect: u, parent: p }, f) => {
    var E;
    const h = p.internals.positionAbsolute, m = Kn(p), y = p.origin ?? i, v = u.x < h.x ? Math.round(Math.abs(h.x - u.x)) : 0, b = u.y < h.y ? Math.round(Math.abs(h.y - u.y)) : 0, k = Math.max(m.width, Math.round(u.width)), S = Math.max(m.height, Math.round(u.height)), C = (k - m.width) * y[0], N = (S - m.height) * y[1];
    (v > 0 || b > 0 || C || N) && (s.push({
      id: f,
      type: "position",
      position: {
        x: p.position.x - v + C,
        y: p.position.y - b + N
      }
    }), (E = r.get(f)) == null || E.forEach((M) => {
      e.some((D) => D.id === M.id) || s.push({
        id: M.id,
        type: "position",
        position: {
          x: M.position.x + v,
          y: M.position.y + b
        }
      });
    })), (m.width < u.width || m.height < u.height || v || b) && s.push({
      id: f,
      type: "dimensions",
      setAttributes: !0,
      dimensions: {
        width: k + (v ? y[0] * v - C : 0),
        height: S + (b ? y[1] * b - N : 0)
      }
    });
  }), s;
}
function VR(e, t, r, i, s, a, c) {
  const u = i == null ? void 0 : i.querySelector(".xyflow__viewport");
  let p = !1;
  if (!u)
    return { changes: [], updatedInternals: p };
  const f = [], h = window.getComputedStyle(u), { m22: m } = new window.DOMMatrixReadOnly(h.transform), y = [];
  for (const v of e.values()) {
    const b = t.get(v.id);
    if (!b)
      continue;
    if (b.hidden) {
      t.set(b.id, {
        ...b,
        internals: {
          ...b.internals,
          handleBounds: void 0
        }
      }), p = !0;
      continue;
    }
    const k = Xh(v.nodeElement), S = b.measured.width !== k.width || b.measured.height !== k.height;
    if (!!(k.width && k.height && (S || !b.internals.handleBounds || v.force))) {
      const N = v.nodeElement.getBoundingClientRect(), E = si(b.extent) ? b.extent : a;
      let { positionAbsolute: M } = b.internals;
      if (b.parentId && b.extent === "parent") {
        const R = t.get(b.parentId);
        R && (M = Xb(M, k, R));
      } else E && (M = ii(M, E, k));
      const D = {
        ...b,
        measured: k,
        internals: {
          ...b.internals,
          positionAbsolute: M,
          handleBounds: {
            source: nv("source", v.nodeElement, N, m, b.id),
            target: nv("target", v.nodeElement, N, m, b.id)
          }
        }
      };
      t.set(b.id, D), b.parentId && Jh(D, t, r, { nodeOrigin: s, zIndexMode: c }), p = !0, S && (f.push({
        id: b.id,
        type: "dimensions",
        dimensions: k
      }), b.expandParent && b.parentId && y.push({
        id: b.id,
        parentId: b.parentId,
        rect: Ta(D, s)
      }));
    }
  }
  if (y.length > 0) {
    const v = em(y, t, r, s);
    f.push(...v);
  }
  return { changes: f, updatedInternals: p };
}
async function BR({ delta: e, panZoom: t, transform: r, translateExtent: i, width: s, height: a }) {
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
function cv(e, t, r, i, s, a) {
  let c = s;
  const u = i.get(c) || /* @__PURE__ */ new Map();
  i.set(c, u.set(r, t)), c = `${s}-${e}`;
  const p = i.get(c) || /* @__PURE__ */ new Map();
  if (i.set(c, p.set(r, t)), a) {
    c = `${s}-${e}-${a}`;
    const f = i.get(c) || /* @__PURE__ */ new Map();
    i.set(c, f.set(r, t));
  }
}
function c2(e, t, r) {
  e.clear(), t.clear();
  for (const i of r) {
    const { source: s, target: a, sourceHandle: c = null, targetHandle: u = null } = i, p = { edgeId: i.id, source: s, target: a, sourceHandle: c, targetHandle: u }, f = `${s}-${c}--${a}-${u}`, h = `${a}-${u}--${s}-${c}`;
    cv("source", p, h, e, s, c), cv("target", p, f, e, a, u), t.set(i.id, i);
  }
}
function u2(e, t) {
  if (!e.parentId)
    return !1;
  const r = t.get(e.parentId);
  return r ? r.selected ? !0 : u2(r, t) : !1;
}
function uv(e, t, r) {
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
function WR(e, t, r, i, s) {
  const a = /* @__PURE__ */ new Map();
  for (const [c, u] of e)
    if ((s ? u.id === i : u.selected || u.id === i) && (s || !u.parentId || !u2(u, e)) && (u.draggable || t && typeof u.draggable > "u")) {
      const f = e.get(c);
      f && a.set(c, {
        id: c,
        position: f.position || { x: 0, y: 0 },
        distance: {
          x: r.x - f.internals.positionAbsolute.x,
          y: r.y - f.internals.positionAbsolute.y
        },
        extent: f.extent,
        parentId: f.parentId,
        origin: f.origin,
        expandParent: f.expandParent,
        internals: {
          positionAbsolute: f.internals.positionAbsolute || { x: 0, y: 0 }
        },
        measured: {
          width: f.measured.width ?? 0,
          height: f.measured.height ?? 0
        }
      });
    }
  return a;
}
function lp({ nodeId: e, dragItems: t, nodeLookup: r, dragging: i = !0 }) {
  var c, u, p;
  const s = [];
  for (const [f, h] of t) {
    const m = (c = r.get(f)) == null ? void 0 : c.internals.userNode;
    m && s.push({
      ...m,
      position: h.position,
      dragging: i
    });
  }
  if (!e)
    return [s[0], s];
  const a = (u = r.get(e)) == null ? void 0 : u.internals.userNode;
  return [
    a ? {
      ...a,
      position: ((p = t.get(e)) == null ? void 0 : p.position) || a.position,
      dragging: i
    } : s[0],
    s
  ];
}
function UR({ dragItems: e, snapGrid: t, x: r, y: i }) {
  const s = e.values().next().value;
  if (!s)
    return null;
  const a = {
    x: r - s.distance.x,
    y: i - s.distance.y
  }, c = Ga(a, t);
  return {
    x: c.x - a.x,
    y: c.y - a.y
  };
}
function YR({ onNodeMouseDown: e, getStoreItems: t, onDragStart: r, onDrag: i, onDragStop: s }) {
  let a = { x: null, y: null }, c = 0, u = /* @__PURE__ */ new Map(), p = !1, f = { x: 0, y: 0 }, h = null, m = !1, y = null, v = !1, b = !1, k = null;
  function S({ noDragClassName: N, handleSelector: E, domNode: M, isSelectable: D, nodeId: R, nodeClickDistance: z = 0 }) {
    y = pn(M);
    function L({ x: Q, y: Y }) {
      const { nodeLookup: I, nodeExtent: W, snapGrid: V, snapToGrid: F, nodeOrigin: j, onNodeDrag: $, onSelectionDrag: O, onError: T, updateNodePositions: A } = t();
      a = { x: Q, y: Y };
      let ee = !1;
      const ie = u.size > 1, te = ie && W ? qp(Ya(u)) : null, J = ie && F ? UR({
        dragItems: u,
        snapGrid: V,
        x: Q,
        y: Y
      }) : null;
      for (const [le, q] of u) {
        if (!I.has(le))
          continue;
        let oe = { x: Q - q.distance.x, y: Y - q.distance.y };
        F && (oe = J ? {
          x: Math.round(oe.x + J.x),
          y: Math.round(oe.y + J.y)
        } : Ga(oe, V));
        let K = null;
        if (ie && W && !q.extent && te) {
          const { positionAbsolute: ce } = q.internals, se = ce.x - te.x + W[0][0], ve = ce.x + q.measured.width - te.x2 + W[1][0], Ee = ce.y - te.y + W[0][1], Ie = ce.y + q.measured.height - te.y2 + W[1][1];
          K = [
            [se, Ee],
            [ve, Ie]
          ];
        }
        const { position: de, positionAbsolute: ue } = Gb({
          nodeId: le,
          nextPosition: oe,
          nodeLookup: I,
          nodeExtent: K || W,
          nodeOrigin: j,
          onError: T
        });
        ee = ee || q.position.x !== de.x || q.position.y !== de.y, q.position = de, q.internals.positionAbsolute = ue;
      }
      if (b = b || ee, !!ee && (A(u, !0), k && (i || $ || !R && O))) {
        const [le, q] = lp({
          nodeId: R,
          dragItems: u,
          nodeLookup: I
        });
        i == null || i(k, u, le, q), $ == null || $(k, le, q), R || O == null || O(k, q);
      }
    }
    async function H() {
      if (!h)
        return;
      const { transform: Q, panBy: Y, autoPanSpeed: I, autoPanOnNodeDrag: W } = t();
      if (!W) {
        p = !1, cancelAnimationFrame(c);
        return;
      }
      const [V, F] = Yh(f, h, I);
      (V !== 0 || F !== 0) && (a.x = (a.x ?? 0) - V / Q[2], a.y = (a.y ?? 0) - F / Q[2], await Y({ x: V, y: F }) && L(a)), c = requestAnimationFrame(H);
    }
    function X(Q) {
      var te, J;
      const { nodeLookup: Y, multiSelectionActive: I, nodesDraggable: W, transform: V, snapGrid: F, snapToGrid: j, selectNodesOnDrag: $, onNodeDragStart: O, onSelectionDragStart: T, unselectNodesAndEdges: A } = t();
      m = !0;
      const ee = !!R && !I && !((te = Y.get(R)) != null && te.selected);
      (!$ || !D) && !I && R && ((J = Y.get(R)) != null && J.selected || A()), D && $ && R && (e == null || e(R));
      const ie = Sa(Q.sourceEvent, { transform: V, snapGrid: F, snapToGrid: j, containerBounds: h });
      if (a = ie, u = WR(Y, W, ie, R, ee), u.size > 0 && (r || O || !R && T)) {
        const [le, q] = lp({
          nodeId: R,
          dragItems: u,
          nodeLookup: Y
        });
        r == null || r(Q.sourceEvent, u, le, q), O == null || O(Q.sourceEvent, le, q), R || T == null || T(Q.sourceEvent, q);
      }
    }
    const U = yb().clickDistance(z).on("start", (Q) => {
      const { domNode: Y, nodeDragThreshold: I, transform: W, snapGrid: V, snapToGrid: F } = t();
      h = (Y == null ? void 0 : Y.getBoundingClientRect()) || null, v = !1, b = !1, k = Q.sourceEvent, I === 0 && X(Q), a = Sa(Q.sourceEvent, { transform: W, snapGrid: V, snapToGrid: F, containerBounds: h }), f = Wn(Q.sourceEvent, h);
    }).on("drag", (Q) => {
      const { autoPanOnNodeDrag: Y, transform: I, snapGrid: W, snapToGrid: V, nodeDragThreshold: F, nodeLookup: j } = t(), $ = Sa(Q.sourceEvent, { transform: I, snapGrid: W, snapToGrid: V, containerBounds: h });
      if (k = Q.sourceEvent, (Q.sourceEvent.type === "touchmove" && Q.sourceEvent.touches.length > 1 || // if user deletes a node while dragging, we need to abort the drag to prevent errors
      R && !j.has(R)) && (v = !0), !v) {
        if (!p && Y && m && (p = !0, H()), !m) {
          const O = Wn(Q.sourceEvent, h), T = O.x - f.x, A = O.y - f.y;
          Math.sqrt(T * T + A * A) > F && X(Q);
        }
        (a.x !== $.xSnapped || a.y !== $.ySnapped) && u && m && (f = Wn(Q.sourceEvent, h), L($));
      }
    }).on("end", (Q) => {
      if (!m || v) {
        v && u.size > 0 && t().updateNodePositions(u, !1);
        return;
      }
      if (p = !1, m = !1, cancelAnimationFrame(c), u.size > 0) {
        const { nodeLookup: Y, updateNodePositions: I, onNodeDragStop: W, onSelectionDragStop: V } = t();
        if (b && (I(u, !1), b = !1), s || W || !R && V) {
          const [F, j] = lp({
            nodeId: R,
            dragItems: u,
            nodeLookup: Y,
            dragging: !1
          });
          s == null || s(Q.sourceEvent, u, F, j), W == null || W(Q.sourceEvent, F, j), R || V == null || V(Q.sourceEvent, j);
        }
      }
    }).filter((Q) => {
      const Y = Q.target;
      return !Q.button && (!N || !uv(Y, `.${N}`, M)) && (!E || uv(Y, E, M));
    });
    y.call(U);
  }
  function C() {
    y == null || y.on(".drag", null);
  }
  return {
    update: S,
    destroy: C
  };
}
function GR(e, t, r) {
  const i = [], s = {
    x: e.x - r,
    y: e.y - r,
    width: r * 2,
    height: r * 2
  };
  for (const a of t.values())
    cu(s, Ta(a)) > 0 && i.push(a);
  return i;
}
const XR = 250;
function qR(e, t, r, i) {
  var u, p;
  let s = [], a = 1 / 0;
  const c = GR(e, r, t + XR);
  for (const f of c) {
    const h = [...((u = f.internals.handleBounds) == null ? void 0 : u.source) ?? [], ...((p = f.internals.handleBounds) == null ? void 0 : p.target) ?? []];
    for (const m of h) {
      if (i.nodeId === m.nodeId && i.type === m.type && i.id === m.id)
        continue;
      const { x: y, y: v } = ai(f, m, m.position, !0), b = Math.sqrt(Math.pow(y - e.x, 2) + Math.pow(v - e.y, 2));
      b > t || (b < a ? (s = [{ ...m, x: y, y: v }], a = b) : b === a && s.push({ ...m, x: y, y: v }));
    }
  }
  if (!s.length)
    return null;
  if (s.length > 1) {
    const f = i.type === "source" ? "target" : "source";
    return s.find((h) => h.type === f) ?? s[0];
  }
  return s[0];
}
function d2(e, t, r, i, s, a = !1) {
  var f, h, m;
  const c = i.get(e);
  if (!c)
    return null;
  const u = s === "strict" ? (f = c.internals.handleBounds) == null ? void 0 : f[t] : [...((h = c.internals.handleBounds) == null ? void 0 : h.source) ?? [], ...((m = c.internals.handleBounds) == null ? void 0 : m.target) ?? []], p = (r ? u == null ? void 0 : u.find((y) => y.id === r) : u == null ? void 0 : u[0]) ?? null;
  return p && a ? { ...p, ...ai(c, p, p.position, !0) } : p;
}
function f2(e, t) {
  return e || (t != null && t.classList.contains("target") ? "target" : t != null && t.classList.contains("source") ? "source" : null);
}
function KR(e, t) {
  let r = null;
  return t ? r = !0 : e && !t && (r = !1), r;
}
const p2 = () => !0;
function QR(e, { connectionMode: t, connectionRadius: r, handleId: i, nodeId: s, edgeUpdaterType: a, isTarget: c, domNode: u, nodeLookup: p, lib: f, autoPanOnConnect: h, flowId: m, panBy: y, cancelConnection: v, onConnectStart: b, onConnect: k, onConnectEnd: S, isValidConnection: C = p2, onReconnectEnd: N, updateConnection: E, getTransform: M, getFromHandle: D, autoPanSpeed: R, dragThreshold: z = 1, handleDomNode: L }) {
  const H = t2(e.target);
  let X = 0, U;
  const { x: Q, y: Y } = Wn(e), I = f2(a, L), W = u == null ? void 0 : u.getBoundingClientRect();
  let V = !1;
  if (!W || !I)
    return;
  const F = d2(s, I, i, p, t);
  if (!F)
    return;
  let j = Wn(e, W), $ = !1, O = null, T = !1, A = null;
  function ee() {
    if (!h || !W)
      return;
    const [de, ue] = Yh(j, W, R);
    y({ x: de, y: ue }), X = requestAnimationFrame(ee);
  }
  const ie = {
    ...F,
    nodeId: s,
    type: I,
    position: F.position
  }, te = p.get(s);
  let le = {
    inProgress: !0,
    isValid: null,
    from: ai(te, ie, je.Left, !0),
    fromHandle: ie,
    fromPosition: ie.position,
    fromNode: te,
    to: j,
    toHandle: null,
    toPosition: Zy[ie.position],
    toNode: null,
    pointer: j
  };
  function q() {
    V = !0, E(le), b == null || b(e, { nodeId: s, handleId: i, handleType: I });
  }
  z === 0 && q();
  function oe(de) {
    if (!V) {
      const { x: Ie, y: Je } = Wn(de), Xe = Ie - Q, rt = Je - Y;
      if (!(Xe * Xe + rt * rt > z * z))
        return;
      q();
    }
    if (!D() || !ie) {
      K(de);
      return;
    }
    const ue = M();
    j = Wn(de, W), U = qR(Xa(j, ue, !1, [1, 1]), r, p, ie), $ || (ee(), $ = !0);
    const ce = h2(de, {
      handle: U,
      connectionMode: t,
      fromNodeId: s,
      fromHandleId: i,
      fromType: c ? "target" : "source",
      isValidConnection: C,
      doc: H,
      lib: f,
      flowId: m,
      nodeLookup: p
    });
    A = ce.handleDomNode, O = ce.connection, T = KR(!!U, ce.isValid);
    const se = p.get(s), ve = se ? ai(se, ie, je.Left, !0) : le.from, Ee = {
      ...le,
      from: ve,
      isValid: T,
      to: ce.toHandle && T ? ws({ x: ce.toHandle.x, y: ce.toHandle.y }, ue) : j,
      toHandle: ce.toHandle,
      toPosition: T && ce.toHandle ? ce.toHandle.position : Zy[ie.position],
      toNode: ce.toHandle ? p.get(ce.toHandle.nodeId) : null,
      pointer: j
    };
    E(Ee), le = Ee;
  }
  function K(de) {
    if (!("touches" in de && de.touches.length > 0)) {
      if (V) {
        (U || A) && O && T && (k == null || k(O));
        const { inProgress: ue, ...ce } = le, se = {
          ...ce,
          toPosition: le.toHandle ? le.toPosition : null
        };
        S == null || S(de, se), a && (N == null || N(de, se));
      }
      v(), cancelAnimationFrame(X), $ = !1, T = !1, O = null, A = null, H.removeEventListener("mousemove", oe), H.removeEventListener("mouseup", K), H.removeEventListener("touchmove", oe), H.removeEventListener("touchend", K);
    }
  }
  H.addEventListener("mousemove", oe), H.addEventListener("mouseup", K), H.addEventListener("touchmove", oe), H.addEventListener("touchend", K);
}
function h2(e, { handle: t, connectionMode: r, fromNodeId: i, fromHandleId: s, fromType: a, doc: c, lib: u, flowId: p, isValidConnection: f = p2, nodeLookup: h }) {
  const m = a === "target", y = t ? c.querySelector(`.${u}-flow__handle[data-id="${p}-${t == null ? void 0 : t.nodeId}-${t == null ? void 0 : t.id}-${t == null ? void 0 : t.type}"]`) : null, { x: v, y: b } = Wn(e), k = c.elementFromPoint(v, b), S = k != null && k.classList.contains(`${u}-flow__handle`) ? k : y, C = {
    handleDomNode: S,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (S) {
    const N = f2(void 0, S), E = S.getAttribute("data-nodeid"), M = S.getAttribute("data-handleid"), D = S.classList.contains("connectable"), R = S.classList.contains("connectableend");
    if (!E || !N)
      return C;
    const z = {
      source: m ? E : i,
      sourceHandle: m ? M : s,
      target: m ? i : E,
      targetHandle: m ? s : M
    };
    C.connection = z;
    const H = D && R && (r === vs.Strict ? m && N === "source" || !m && N === "target" : E !== i || M !== s);
    C.isValid = H && f(z), C.toHandle = d2(E, N, M, h, r, !0);
  }
  return C;
}
const Jp = {
  onPointerDown: QR,
  isValid: h2
};
function ZR({ domNode: e, panZoom: t, getTransform: r, getViewScale: i }) {
  const s = pn(e);
  function a({ translateExtent: u, width: p, height: f, zoomStep: h = 1, pannable: m = !0, zoomable: y = !0, inversePan: v = !1 }) {
    const b = (E) => {
      if (E.sourceEvent.type !== "wheel" || !t)
        return;
      const M = r(), D = E.sourceEvent.ctrlKey && Da() ? 10 : 1, R = -E.sourceEvent.deltaY * (E.sourceEvent.deltaMode === 1 ? 0.05 : E.sourceEvent.deltaMode ? 1 : 2e-3) * h, z = M[2] * Math.pow(2, R * D);
      t.scaleTo(z);
    };
    let k = [0, 0];
    const S = (E) => {
      (E.sourceEvent.type === "mousedown" || E.sourceEvent.type === "touchstart") && (k = [
        E.sourceEvent.clientX ?? E.sourceEvent.touches[0].clientX,
        E.sourceEvent.clientY ?? E.sourceEvent.touches[0].clientY
      ]);
    }, C = (E) => {
      const M = r();
      if (E.sourceEvent.type !== "mousemove" && E.sourceEvent.type !== "touchmove" || !t)
        return;
      const D = [
        E.sourceEvent.clientX ?? E.sourceEvent.touches[0].clientX,
        E.sourceEvent.clientY ?? E.sourceEvent.touches[0].clientY
      ], R = [D[0] - k[0], D[1] - k[1]];
      k = D;
      const z = i() * Math.max(M[2], Math.log(M[2])) * (v ? -1 : 1), L = {
        x: M[0] - R[0] * z,
        y: M[1] - R[1] * z
      }, H = [
        [0, 0],
        [p, f]
      ];
      t.setViewportConstrained({
        x: L.x,
        y: L.y,
        zoom: M[2]
      }, H, u);
    }, N = Vb().on("start", S).on("zoom", m ? C : null).on("zoom.wheel", y ? b : null);
    s.call(N, {});
  }
  function c() {
    s.on("zoom", null);
  }
  return {
    update: a,
    destroy: c,
    pointer: Hn
  };
}
const Pu = (e) => ({
  x: e.x,
  y: e.y,
  zoom: e.k
}), cp = ({ x: e, y: t, zoom: r }) => Eu.translate(e, t).scale(r), go = (e, t) => e.target.closest(`.${t}`), m2 = (e, t) => t === 2 && Array.isArray(e) && e.includes(2), JR = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2, up = (e, t = 0, r = JR, i = () => {
}) => {
  const s = typeof t == "number" && t > 0;
  return s || i(), s ? e.transition().duration(t).ease(r).on("end", i) : e;
}, g2 = (e) => {
  const t = e.ctrlKey && Da() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
};
function ej({ zoomPanValues: e, noWheelClassName: t, d3Selection: r, d3Zoom: i, panOnScrollMode: s, panOnScrollSpeed: a, zoomOnPinch: c, onPanZoomStart: u, onPanZoom: p, onPanZoomEnd: f }) {
  return (h) => {
    if (go(h, t))
      return h.ctrlKey && h.preventDefault(), !1;
    h.preventDefault(), h.stopImmediatePropagation();
    const m = r.property("__zoom").k || 1;
    if (h.ctrlKey && c) {
      const S = Hn(h), C = g2(h), N = m * Math.pow(2, C);
      i.scaleTo(r, N, S, h);
      return;
    }
    const y = h.deltaMode === 1 ? 20 : 1;
    let v = s === ei.Vertical ? 0 : h.deltaX * y, b = s === ei.Horizontal ? 0 : h.deltaY * y;
    !Da() && h.shiftKey && s !== ei.Vertical && (v = h.deltaY * y, b = 0), i.translateBy(
      r,
      -(v / m) * a,
      -(b / m) * a,
      // @ts-ignore
      { internal: !0 }
    );
    const k = Pu(r.property("__zoom"));
    clearTimeout(e.panScrollTimeout), e.isPanScrolling ? p == null || p(h, k) : (e.isPanScrolling = !0, u == null || u(h, k)), e.panScrollTimeout = setTimeout(() => {
      f == null || f(h, k), e.isPanScrolling = !1;
    }, 150);
  };
}
function tj({ noWheelClassName: e, preventScrolling: t, d3ZoomHandler: r }) {
  return function(i, s) {
    const a = i.type === "wheel", c = !t && a && !i.ctrlKey, u = go(i, e);
    if (i.ctrlKey && a && u && i.preventDefault(), c || u)
      return null;
    i.preventDefault(), r.call(this, i, s);
  };
}
function nj({ zoomPanValues: e, onDraggingChange: t, onPanZoomStart: r }) {
  return (i) => {
    var a, c, u;
    if ((a = i.sourceEvent) != null && a.internal)
      return;
    const s = Pu(i.transform);
    e.mouseButton = ((c = i.sourceEvent) == null ? void 0 : c.button) || 0, e.isZoomingOrPanning = !0, e.prevViewport = s, ((u = i.sourceEvent) == null ? void 0 : u.type) === "mousedown" && t(!0), r && (r == null || r(i.sourceEvent, s));
  };
}
function rj({ zoomPanValues: e, panOnDrag: t, onPaneContextMenu: r, onTransformChange: i, onPanZoom: s }) {
  return (a) => {
    var c, u;
    e.usedRightMouseButton = !!(r && m2(t, e.mouseButton ?? 0)), (c = a.sourceEvent) != null && c.sync || i([a.transform.x, a.transform.y, a.transform.k]), s && !((u = a.sourceEvent) != null && u.internal) && (s == null || s(a.sourceEvent, Pu(a.transform)));
  };
}
function oj({ zoomPanValues: e, panOnDrag: t, panOnScroll: r, onDraggingChange: i, onPanZoomEnd: s, onPaneContextMenu: a }) {
  return (c) => {
    var u;
    if (!((u = c.sourceEvent) != null && u.internal) && (e.isZoomingOrPanning = !1, a && m2(t, e.mouseButton ?? 0) && !e.usedRightMouseButton && c.sourceEvent && a(c.sourceEvent), e.usedRightMouseButton = !1, i(!1), s)) {
      const p = Pu(c.transform);
      e.prevViewport = p, clearTimeout(e.timerId), e.timerId = setTimeout(
        () => {
          s == null || s(c.sourceEvent, p);
        },
        // we need a setTimeout for panOnScroll to suppress multiple end events fired during scroll
        r ? 150 : 0
      );
    }
  };
}
function ij({ panActivationKeyPressed: e, zoomActivationKeyPressed: t, zoomOnScroll: r, zoomOnPinch: i, panOnDrag: s, panOnScroll: a, zoomOnDoubleClick: c, userSelectionActive: u, noWheelClassName: p, noPanClassName: f, lib: h, connectionInProgress: m }) {
  return (y) => {
    var C;
    const v = t || r, b = i && y.ctrlKey, k = y.type === "wheel";
    if (y.button === 1 && y.type === "mousedown" && (go(y, `${h}-flow__node`) || go(y, `${h}-flow__edge`) || go(y, `${h}-flow__selection`) || go(y, `${h}-flow__nodesselection`)))
      return !0;
    if (!s && !v && !a && !c && !i || u || m && !k || go(y, p) && k || go(y, f) && (!k || a && k && !t) || !i && y.ctrlKey && k)
      return !1;
    if (!i && y.type === "touchstart" && ((C = y.touches) == null ? void 0 : C.length) > 1)
      return y.preventDefault(), !1;
    if (!v && !a && !b && k || !s && (y.type === "mousedown" || y.type === "touchstart") || Array.isArray(s) && !s.includes(y.button) && y.type === "mousedown")
      return !1;
    const S = Array.isArray(s) && s.includes(y.button) || !y.button || y.button <= 1;
    return (!y.ctrlKey || k || e) && S;
  };
}
function sj({ domNode: e, minZoom: t, maxZoom: r, translateExtent: i, viewport: s, onPanZoom: a, onPanZoomStart: c, onPanZoomEnd: u, onDraggingChange: p }) {
  const f = {
    isZoomingOrPanning: !1,
    usedRightMouseButton: !1,
    prevViewport: {},
    mouseButton: 0,
    timerId: void 0,
    panScrollTimeout: void 0,
    isPanScrolling: !1
  }, h = e.getBoundingClientRect();
  let m = [
    [0, 0],
    [h.width, h.height]
  ];
  const y = typeof ResizeObserver < "u" ? new ResizeObserver((Y) => {
    const I = Y[0];
    I != null && I.contentRect && (m = [
      [0, 0],
      [I.contentRect.width, I.contentRect.height]
    ]);
  }) : null;
  y == null || y.observe(e);
  const v = Vb().extent(() => m).scaleExtent([t, r]).translateExtent(i), b = pn(e).call(v);
  M({
    x: s.x,
    y: s.y,
    zoom: xs(s.zoom, t, r)
  }, [
    [0, 0],
    [h.width, h.height]
  ], i);
  const k = b.on("wheel.zoom"), S = b.on("dblclick.zoom");
  v.wheelDelta(g2);
  async function C(Y, I) {
    return b ? new Promise((W) => {
      v == null || v.interpolate((I == null ? void 0 : I.interpolate) === "linear" ? _a : Vc).transform(up(b, I == null ? void 0 : I.duration, I == null ? void 0 : I.ease, () => W(!0)), Y);
    }) : !1;
  }
  function N({ noWheelClassName: Y, noPanClassName: I, onPaneContextMenu: W, userSelectionActive: V, panOnScroll: F, panOnDrag: j, panOnScrollMode: $, panOnScrollSpeed: O, preventScrolling: T, zoomOnPinch: A, zoomOnScroll: ee, zoomOnDoubleClick: ie, panActivationKeyPressed: te = !1, zoomActivationKeyPressed: J, lib: le, onTransformChange: q, connectionInProgress: oe, paneClickDistance: K, selectionOnDrag: de }) {
    V && !f.isZoomingOrPanning && v.on("zoom", null);
    const ue = F && !J && !V;
    v.clickDistance(de ? 1 / 0 : !Bn(K) || K < 0 ? 0 : K);
    const ce = ue ? ej({
      zoomPanValues: f,
      noWheelClassName: Y,
      d3Selection: b,
      d3Zoom: v,
      panOnScrollMode: $,
      panOnScrollSpeed: O,
      zoomOnPinch: A,
      onPanZoomStart: c,
      onPanZoom: a,
      onPanZoomEnd: u
    }) : tj({
      noWheelClassName: Y,
      preventScrolling: T,
      d3ZoomHandler: k
    });
    b.on("wheel.zoom", ce, { passive: !1 });
    const se = nj({
      zoomPanValues: f,
      onDraggingChange: p,
      onPanZoomStart: c
    });
    v.on("start", se);
    const ve = rj({
      zoomPanValues: f,
      panOnDrag: j,
      onPaneContextMenu: !!W,
      onPanZoom: a,
      onTransformChange: q
    });
    v.on("zoom", ve);
    const Ee = oj({
      zoomPanValues: f,
      panOnDrag: j,
      panOnScroll: F,
      onPaneContextMenu: W,
      onPanZoomEnd: u,
      onDraggingChange: p
    });
    v.on("end", Ee);
    const Ie = ij({
      panActivationKeyPressed: te,
      zoomActivationKeyPressed: J,
      panOnDrag: j,
      zoomOnScroll: ee,
      panOnScroll: F,
      zoomOnDoubleClick: ie,
      zoomOnPinch: A,
      userSelectionActive: V,
      noPanClassName: I,
      noWheelClassName: Y,
      lib: le,
      connectionInProgress: oe
    });
    v.filter(Ie), ie ? b.on("dblclick.zoom", S) : b.on("dblclick.zoom", null);
  }
  function E() {
    v.on("zoom", null), y == null || y.disconnect();
  }
  async function M(Y, I, W) {
    const V = cp(Y), F = v == null ? void 0 : v.constrain()(V, I, W);
    return F && await C(F), F;
  }
  async function D(Y, I) {
    const W = cp(Y);
    return await C(W, I), W;
  }
  function R(Y) {
    if (b) {
      const I = cp(Y), W = b.property("__zoom");
      (W.k !== Y.zoom || W.x !== Y.x || W.y !== Y.y) && (v == null || v.transform(b, I, null, { sync: !0 }));
    }
  }
  function z() {
    const Y = b ? Hb(b.node()) : { x: 0, y: 0, k: 1 };
    return { x: Y.x, y: Y.y, zoom: Y.k };
  }
  async function L(Y, I) {
    return b ? new Promise((W) => {
      v == null || v.interpolate((I == null ? void 0 : I.interpolate) === "linear" ? _a : Vc).scaleTo(up(b, I == null ? void 0 : I.duration, I == null ? void 0 : I.ease, () => W(!0)), Y);
    }) : !1;
  }
  async function H(Y, I) {
    return b ? new Promise((W) => {
      v == null || v.interpolate((I == null ? void 0 : I.interpolate) === "linear" ? _a : Vc).scaleBy(up(b, I == null ? void 0 : I.duration, I == null ? void 0 : I.ease, () => W(!0)), Y);
    }) : !1;
  }
  function X(Y) {
    v == null || v.scaleExtent(Y);
  }
  function U(Y) {
    v == null || v.translateExtent(Y);
  }
  function Q(Y) {
    const I = !Bn(Y) || Y < 0 ? 0 : Y;
    v == null || v.clickDistance(I);
  }
  return {
    update: N,
    destroy: E,
    setViewport: D,
    setViewportConstrained: M,
    getViewport: z,
    scaleTo: L,
    scaleBy: H,
    setScaleExtent: X,
    setTranslateExtent: U,
    syncViewport: R,
    setClickDistance: Q
  };
}
var li;
(function(e) {
  e.Line = "line", e.Handle = "handle";
})(li || (li = {}));
const aj = ["top-left", "top-right", "bottom-left", "bottom-right"], lj = ["top", "right", "bottom", "left"];
function cj({ width: e, prevWidth: t, height: r, prevHeight: i, affectsX: s, affectsY: a }) {
  const c = e - t, u = r - i, p = [c > 0 ? 1 : c < 0 ? -1 : 0, u > 0 ? 1 : u < 0 ? -1 : 0];
  return c && s && (p[0] = p[0] * -1), u && a && (p[1] = p[1] * -1), p;
}
function dv(e) {
  const t = e.includes("right") || e.includes("left"), r = e.includes("bottom") || e.includes("top"), i = e.includes("left"), s = e.includes("top");
  return {
    isHorizontal: t,
    isVertical: r,
    affectsX: i,
    affectsY: s
  };
}
function po(e, t) {
  return Math.max(0, t - e);
}
function ho(e, t) {
  return Math.max(0, e - t);
}
function Cc(e, t, r) {
  return Math.max(0, t - e, e - r);
}
function fv(e, t) {
  return e ? !t : t;
}
function uj(e, t, r, i, s, a, c, u) {
  let { affectsX: p, affectsY: f } = t;
  const { isHorizontal: h, isVertical: m } = t, y = h && m, { xSnapped: v, ySnapped: b } = r, { minWidth: k, maxWidth: S, minHeight: C, maxHeight: N } = i, { x: E, y: M, width: D, height: R, aspectRatio: z } = e;
  let L = Math.floor(h ? v - e.pointerX : 0), H = Math.floor(m ? b - e.pointerY : 0);
  const X = D + (p ? -L : L), U = R + (f ? -H : H), Q = -a[0] * D, Y = -a[1] * R;
  let I = Cc(X, k, S), W = Cc(U, C, N);
  if (c) {
    let j = 0, $ = 0;
    p && L < 0 ? j = po(E + L + Q, c[0][0]) : !p && L > 0 && (j = ho(E + X + Q, c[1][0])), f && H < 0 ? $ = po(M + H + Y, c[0][1]) : !f && H > 0 && ($ = ho(M + U + Y, c[1][1])), I = Math.max(I, j), W = Math.max(W, $);
  }
  if (u) {
    let j = 0, $ = 0;
    p && L > 0 ? j = ho(E + L, u[0][0]) : !p && L < 0 && (j = po(E + X, u[1][0])), f && H > 0 ? $ = ho(M + H, u[0][1]) : !f && H < 0 && ($ = po(M + U, u[1][1])), I = Math.max(I, j), W = Math.max(W, $);
  }
  if (s) {
    if (h) {
      const j = Cc(X / z, C, N) * z;
      if (I = Math.max(I, j), c) {
        let $ = 0;
        !p && !f || p && !f && y ? $ = ho(M + Y + X / z, c[1][1]) * z : $ = po(M + Y + (p ? L : -L) / z, c[0][1]) * z, I = Math.max(I, $);
      }
      if (u) {
        let $ = 0;
        !p && !f || p && !f && y ? $ = po(M + X / z, u[1][1]) * z : $ = ho(M + (p ? L : -L) / z, u[0][1]) * z, I = Math.max(I, $);
      }
    }
    if (m) {
      const j = Cc(U * z, k, S) / z;
      if (W = Math.max(W, j), c) {
        let $ = 0;
        !p && !f || f && !p && y ? $ = ho(E + U * z + Q, c[1][0]) / z : $ = po(E + (f ? H : -H) * z + Q, c[0][0]) / z, W = Math.max(W, $);
      }
      if (u) {
        let $ = 0;
        !p && !f || f && !p && y ? $ = po(E + U * z, u[1][0]) / z : $ = ho(E + (f ? H : -H) * z, u[0][0]) / z, W = Math.max(W, $);
      }
    }
  }
  H = H + (H < 0 ? W : -W), L = L + (L < 0 ? I : -I), s && (y ? X > U * z ? H = (fv(p, f) ? -L : L) / z : L = (fv(p, f) ? -H : H) * z : h ? (H = L / z, f = p) : (L = H * z, p = f));
  const V = p ? E + L : E, F = f ? M + H : M;
  return {
    width: D + (p ? -L : L),
    height: R + (f ? -H : H),
    x: a[0] * L * (p ? -1 : 1) + V,
    y: a[1] * H * (f ? -1 : 1) + F
  };
}
const y2 = { width: 0, height: 0, x: 0, y: 0 }, dj = {
  ...y2,
  pointerX: 0,
  pointerY: 0,
  aspectRatio: 1
};
function fj(e, t, r) {
  const i = t.position.x + e.position.x, s = t.position.y + e.position.y, a = e.measured.width ?? 0, c = e.measured.height ?? 0, u = r[0] * a, p = r[1] * c;
  return [
    [i - u, s - p],
    [i + a - u, s + c - p]
  ];
}
function pj({ domNode: e, nodeId: t, getStoreItems: r, onChange: i, onEnd: s }) {
  const a = pn(e);
  let c = {
    controlDirection: dv("bottom-right"),
    boundaries: {
      minWidth: 0,
      minHeight: 0,
      maxWidth: Number.MAX_VALUE,
      maxHeight: Number.MAX_VALUE
    },
    resizeDirection: void 0,
    keepAspectRatio: !1
  };
  function u({ controlPosition: f, boundaries: h, keepAspectRatio: m, resizeDirection: y, onResizeStart: v, onResize: b, onResizeEnd: k, shouldResize: S }) {
    let C = { ...y2 }, N = { ...dj };
    c = {
      boundaries: h,
      resizeDirection: y,
      keepAspectRatio: m,
      controlDirection: dv(f)
    };
    let E, M = null, D = [], R, z, L;
    const H = yb().on("start", (X) => {
      const { nodeLookup: U, transform: Q, snapGrid: Y, snapToGrid: I, nodeOrigin: W, paneDomNode: V } = r();
      if (E = U.get(t), !E)
        return;
      M = (V == null ? void 0 : V.getBoundingClientRect()) ?? null;
      const { xSnapped: F, ySnapped: j } = Sa(X.sourceEvent, {
        transform: Q,
        snapGrid: Y,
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
        pointerX: F,
        pointerY: j,
        aspectRatio: C.width / C.height
      }, R = void 0, z = si(E.extent) ? E.extent : void 0, E.parentId && (E.extent === "parent" || E.expandParent) && (R = U.get(E.parentId)), R && E.extent === "parent" && (z = [
        [0, 0],
        [R.measured.width, R.measured.height]
      ]), D = [], L = void 0;
      for (const [$, O] of U)
        if (O.parentId === t && (D.push({
          id: $,
          position: { ...O.position },
          extent: O.extent
        }), O.extent === "parent" || O.expandParent)) {
          const T = fj(O, E, O.origin ?? W);
          L ? L = [
            [Math.min(T[0][0], L[0][0]), Math.min(T[0][1], L[0][1])],
            [Math.max(T[1][0], L[1][0]), Math.max(T[1][1], L[1][1])]
          ] : L = T;
        }
      v == null || v(X, { ...C });
    }).on("drag", (X) => {
      const { transform: U, snapGrid: Q, snapToGrid: Y, nodeOrigin: I } = r(), W = Sa(X.sourceEvent, {
        transform: U,
        snapGrid: Q,
        snapToGrid: Y,
        containerBounds: M
      }), V = [];
      if (!E)
        return;
      const { x: F, y: j, width: $, height: O } = C, T = {}, A = E.origin ?? I, { width: ee, height: ie, x: te, y: J } = uj(N, c.controlDirection, W, c.boundaries, c.keepAspectRatio, A, z, L), le = ee !== $, q = ie !== O, oe = te !== F && le, K = J !== j && q;
      if (!oe && !K && !le && !q)
        return;
      const de = {
        prevValues: { ...C },
        startX: N.x,
        startY: N.y,
        childNodes: D.map((ve) => ({
          ...ve,
          position: { ...ve.position }
        }))
      };
      if ((oe || K || A[0] === 1 || A[1] === 1) && (T.x = oe ? te : C.x, T.y = K ? J : C.y, C.x = T.x, C.y = T.y, D.length > 0)) {
        const ve = te - F, Ee = J - j;
        for (const Ie of D)
          Ie.position = {
            x: Ie.position.x - ve + A[0] * (ee - $),
            y: Ie.position.y - Ee + A[1] * (ie - O)
          }, V.push(Ie);
      }
      if ((le || q) && (T.width = le && (!c.resizeDirection || c.resizeDirection === "horizontal") ? ee : C.width, T.height = q && (!c.resizeDirection || c.resizeDirection === "vertical") ? ie : C.height, C.width = T.width, C.height = T.height), R && E.expandParent) {
        const ve = A[0] * (T.width ?? 0);
        T.x && T.x < ve && (C.x = ve, N.x = N.x - (T.x - ve));
        const Ee = A[1] * (T.height ?? 0);
        T.y && T.y < Ee && (C.y = Ee, N.y = N.y - (T.y - Ee));
      }
      const ue = cj({
        width: C.width,
        prevWidth: $,
        height: C.height,
        prevHeight: O,
        affectsX: c.controlDirection.affectsX,
        affectsY: c.controlDirection.affectsY
      }), ce = { ...C, direction: ue };
      if ((S == null ? void 0 : S(X, ce)) === !1) {
        C = de.prevValues, N.x = de.startX, N.y = de.startY, D.forEach((ve, Ee) => {
          ve.position = de.childNodes[Ee].position;
        });
        return;
      }
      b == null || b(X, ce), i(T, V);
    }).on("end", (X) => {
      k == null || k(X, { ...C }), s == null || s({ ...C });
    });
    a.call(H);
  }
  function p() {
    a.on(".drag", null);
  }
  return {
    update: u,
    destroy: p
  };
}
var dp = { exports: {} }, fp = {}, pp = { exports: {} }, hp = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var pv;
function hj() {
  if (pv) return hp;
  pv = 1;
  var e = Va();
  function t(m, y) {
    return m === y && (m !== 0 || 1 / m === 1 / y) || m !== m && y !== y;
  }
  var r = typeof Object.is == "function" ? Object.is : t, i = e.useState, s = e.useEffect, a = e.useLayoutEffect, c = e.useDebugValue;
  function u(m, y) {
    var v = y(), b = i({ inst: { value: v, getSnapshot: y } }), k = b[0].inst, S = b[1];
    return a(
      function() {
        k.value = v, k.getSnapshot = y, p(k) && S({ inst: k });
      },
      [m, v, y]
    ), s(
      function() {
        return p(k) && S({ inst: k }), m(function() {
          p(k) && S({ inst: k });
        });
      },
      [m]
    ), c(v), v;
  }
  function p(m) {
    var y = m.getSnapshot;
    m = m.value;
    try {
      var v = y();
      return !r(m, v);
    } catch {
      return !0;
    }
  }
  function f(m, y) {
    return y();
  }
  var h = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? f : u;
  return hp.useSyncExternalStore = e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : h, hp;
}
var hv;
function mj() {
  return hv || (hv = 1, pp.exports = hj()), pp.exports;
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
var mv;
function gj() {
  if (mv) return fp;
  mv = 1;
  var e = Va(), t = mj();
  function r(f, h) {
    return f === h && (f !== 0 || 1 / f === 1 / h) || f !== f && h !== h;
  }
  var i = typeof Object.is == "function" ? Object.is : r, s = t.useSyncExternalStore, a = e.useRef, c = e.useEffect, u = e.useMemo, p = e.useDebugValue;
  return fp.useSyncExternalStoreWithSelector = function(f, h, m, y, v) {
    var b = a(null);
    if (b.current === null) {
      var k = { hasValue: !1, value: null };
      b.current = k;
    } else k = b.current;
    b = u(
      function() {
        function C(R) {
          if (!N) {
            if (N = !0, E = R, R = y(R), v !== void 0 && k.hasValue) {
              var z = k.value;
              if (v(z, R))
                return M = z;
            }
            return M = R;
          }
          if (z = M, i(E, R)) return z;
          var L = y(R);
          return v !== void 0 && v(z, L) ? (E = R, z) : (E = R, M = L);
        }
        var N = !1, E, M, D = m === void 0 ? null : m;
        return [
          function() {
            return C(h());
          },
          D === null ? void 0 : function() {
            return C(D());
          }
        ];
      },
      [h, m, y, v]
    );
    var S = s(f, b[0], b[1]);
    return c(
      function() {
        k.hasValue = !0, k.value = S;
      },
      [S]
    ), p(S), S;
  }, fp;
}
var gv;
function yj() {
  return gv || (gv = 1, dp.exports = gj()), dp.exports;
}
var vj = yj();
const xj = /* @__PURE__ */ Ox(vj), wj = {}, yv = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), i = (h, m) => {
    const y = typeof h == "function" ? h(t) : h;
    if (!Object.is(y, t)) {
      const v = t;
      t = m ?? (typeof y != "object" || y === null) ? y : Object.assign({}, t, y), r.forEach((b) => b(t, v));
    }
  }, s = () => t, p = { setState: i, getState: s, getInitialState: () => f, subscribe: (h) => (r.add(h), () => r.delete(h)), destroy: () => {
    (wj ? "production" : void 0) !== "production" && console.warn(
      "[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."
    ), r.clear();
  } }, f = t = e(i, s, p);
  return p;
}, bj = (e) => e ? yv(e) : yv, { useDebugValue: kj } = $x, { useSyncExternalStoreWithSelector: _j } = xj, Sj = (e) => e;
function v2(e, t = Sj, r) {
  const i = _j(
    e.subscribe,
    e.getState,
    e.getServerState || e.getInitialState,
    t,
    r
  );
  return kj(i), i;
}
const vv = (e, t) => {
  const r = bj(e), i = (s, a = t) => v2(r, s, a);
  return Object.assign(i, r), i;
}, Cj = (e, t) => e ? vv(e, t) : vv;
function lt(e, t) {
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
var Ss = Lx();
const Ru = w.createContext(null), Ej = Ru.Provider, x2 = Gn.error001("react");
function He(e, t) {
  const r = w.useContext(Ru);
  if (r === null)
    throw new Error(x2);
  return v2(r, e, t);
}
function Ze() {
  const e = w.useContext(Ru);
  if (e === null)
    throw new Error(x2);
  return w.useMemo(() => ({
    getState: e.getState,
    setState: e.setState,
    subscribe: e.subscribe
  }), [e]);
}
const xv = { display: "none" }, Mj = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  border: 0,
  padding: 0,
  overflow: "hidden",
  clip: "rect(0px, 0px, 0px, 0px)",
  clipPath: "inset(100%)"
}, w2 = "react-flow__node-desc", b2 = "react-flow__edge-desc", Nj = "react-flow__aria-live", Pj = (e) => e.ariaLiveMessage, Rj = (e) => e.ariaLabelConfig;
function jj({ rfId: e }) {
  const t = He(Pj);
  return g.jsx("div", { id: `${Nj}-${e}`, "aria-live": "assertive", "aria-atomic": "true", style: Mj, children: t });
}
function Ij({ rfId: e, disableKeyboardA11y: t }) {
  const r = He(Rj);
  return g.jsxs(g.Fragment, { children: [g.jsx("div", { id: `${w2}-${e}`, style: xv, children: t ? r["node.a11yDescription.default"] : r["node.a11yDescription.keyboardDisabled"] }), g.jsx("div", { id: `${b2}-${e}`, style: xv, children: r["edge.a11yDescription.default"] }), !t && g.jsx(jj, { rfId: e })] });
}
const ju = w.forwardRef(({ position: e = "top-left", children: t, className: r, style: i, ...s }, a) => {
  const c = `${e}`.split("-");
  return g.jsx("div", { className: mt(["react-flow__panel", r, ...c]), style: i, ref: a, ...s, children: t });
});
ju.displayName = "Panel";
const wv = "https://reactflow.dev?utm_source=attribution";
function Tj({ proOptions: e, position: t = "bottom-right" }) {
  return w.useEffect(() => {
  }, []), e != null && e.hideAttribution ? null : g.jsx(ju, { position: t, className: "react-flow__attribution", "data-message": `Please only hide this attribution when you are subscribed to React Flow Pro: ${wv}`, children: g.jsx("a", { href: wv, target: "_blank", rel: "noopener noreferrer", "aria-label": "React Flow attribution", children: "React Flow" }) });
}
const Dj = (e) => {
  const t = [], r = [];
  for (const [, i] of e.nodeLookup)
    i.selected && t.push(i.internals.userNode);
  for (const [, i] of e.edgeLookup)
    i.selected && r.push(i);
  return { selectedNodes: t, selectedEdges: r };
}, Ec = (e) => e.id;
function Aj(e, t) {
  return lt(e.selectedNodes.map(Ec), t.selectedNodes.map(Ec)) && lt(e.selectedEdges.map(Ec), t.selectedEdges.map(Ec));
}
function zj({ onSelectionChange: e }) {
  const t = Ze(), { selectedNodes: r, selectedEdges: i } = He(Dj, Aj);
  return w.useEffect(() => {
    const s = { nodes: r, edges: i };
    e == null || e(s), t.getState().onSelectionChangeHandlers.forEach((a) => a(s));
  }, [r, i, e]), null;
}
const Oj = (e) => !!e.onSelectionChangeHandlers;
function Lj({ onSelectionChange: e }) {
  const t = He(Oj);
  return e || t ? g.jsx(zj, { onSelectionChange: e }) : null;
}
const k2 = [0, 0], $j = { x: 0, y: 0, zoom: 1 }, Fj = [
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
], bv = [...Fj, "rfId"], Hj = (e) => ({
  setNodes: e.setNodes,
  setEdges: e.setEdges,
  setMinZoom: e.setMinZoom,
  setMaxZoom: e.setMaxZoom,
  setTranslateExtent: e.setTranslateExtent,
  setNodeExtent: e.setNodeExtent,
  reset: e.reset,
  setDefaultNodesAndEdges: e.setDefaultNodesAndEdges
}), kv = {
  /*
   * these are values that are also passed directly to other components
   * than the StoreUpdater. We can reduce the number of setStore calls
   * by setting the same values here as prev fields.
   */
  translateExtent: ja,
  nodeOrigin: k2,
  minZoom: 0.5,
  maxZoom: 2,
  elementsSelectable: !0,
  noPanClassName: "nopan",
  rfId: "1"
};
function Vj(e) {
  const { setNodes: t, setEdges: r, setMinZoom: i, setMaxZoom: s, setTranslateExtent: a, setNodeExtent: c, reset: u, setDefaultNodesAndEdges: p } = He(Hj, lt), f = Ze();
  w.useEffect(() => (p(e.defaultNodes, e.defaultEdges), () => {
    h.current = kv, u();
  }), []);
  const h = w.useRef(kv);
  return w.useEffect(
    () => {
      for (const m of bv) {
        const y = e[m], v = h.current[m];
        y !== v && (typeof e[m] > "u" || (m === "nodes" ? t(y) : m === "edges" ? r(y) : m === "minZoom" ? i(y) : m === "maxZoom" ? s(y) : m === "translateExtent" ? a(y) : m === "nodeExtent" ? c(y) : m === "ariaLabelConfig" ? f.setState({ ariaLabelConfig: _R(y) }) : m === "fitView" ? f.setState({ fitViewQueued: y }) : m === "fitViewOptions" ? f.setState({ fitViewOptions: y }) : f.setState({ [m]: y })));
      }
      h.current = e;
    },
    // Only re-run the effect if one of the fields we track changes
    bv.map((m) => e[m])
  ), null;
}
function _v() {
  return typeof window > "u" || !window.matchMedia ? null : window.matchMedia("(prefers-color-scheme: dark)");
}
function Bj(e) {
  var i;
  const [t, r] = w.useState(e === "system" ? null : e);
  return w.useEffect(() => {
    if (e !== "system") {
      r(e);
      return;
    }
    const s = _v(), a = () => r(s != null && s.matches ? "dark" : "light");
    return a(), s == null || s.addEventListener("change", a), () => {
      s == null || s.removeEventListener("change", a);
    };
  }, [e]), t !== null ? t : (i = _v()) != null && i.matches ? "dark" : "light";
}
const Sv = typeof document < "u" ? document : null;
function Aa(e = null, t = { target: Sv, actInsideInputWithModifier: !0 }) {
  const [r, i] = w.useState(!1), s = w.useRef(!1), a = w.useRef(/* @__PURE__ */ new Set([])), [c, u] = w.useMemo(() => {
    if (e !== null) {
      const f = (Array.isArray(e) ? e : [e]).filter((m) => typeof m == "string").map((m) => m.replace(/\+/g, `
`).replace(`

`, `
+`).split(`
`)), h = f.reduce((m, y) => m.concat(...y), []);
      return [f, h];
    }
    return [[], []];
  }, [e]);
  return w.useEffect(() => {
    const p = (t == null ? void 0 : t.target) ?? Sv, f = (t == null ? void 0 : t.actInsideInputWithModifier) ?? !0;
    if (e !== null) {
      const h = (v) => {
        var S, C;
        if (s.current = v.ctrlKey || v.metaKey || v.shiftKey || v.altKey, (!s.current || s.current && !f) && n2(v))
          return !1;
        const k = Ev(v.code, u);
        if (a.current.add(v[k]), Cv(c, a.current, !1)) {
          const N = ((C = (S = v.composedPath) == null ? void 0 : S.call(v)) == null ? void 0 : C[0]) || v.target, E = (N == null ? void 0 : N.nodeName) === "BUTTON" || (N == null ? void 0 : N.nodeName) === "A";
          t.preventDefault !== !1 && (s.current || !E) && v.preventDefault(), i(!0);
        }
      }, m = (v) => {
        const b = Ev(v.code, u);
        Cv(c, a.current, !0) ? (i(!1), a.current.clear()) : a.current.delete(v[b]), v.key === "Meta" && a.current.clear(), s.current = !1;
      }, y = () => {
        a.current.clear(), i(!1);
      };
      return p == null || p.addEventListener("keydown", h), p == null || p.addEventListener("keyup", m), window.addEventListener("blur", y), window.addEventListener("contextmenu", y), () => {
        p == null || p.removeEventListener("keydown", h), p == null || p.removeEventListener("keyup", m), window.removeEventListener("blur", y), window.removeEventListener("contextmenu", y);
      };
    }
  }, [e, i]), r;
}
function Cv(e, t, r) {
  return e.filter((i) => r || i.length === t.size).some((i) => i.every((s) => t.has(s)));
}
function Ev(e, t) {
  return t.includes(e) ? "code" : "key";
}
const Wj = () => {
  const e = Ze();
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
      const { width: i, height: s, minZoom: a, maxZoom: c, panZoom: u } = e.getState(), p = Gh(t, i, s, a, c, (r == null ? void 0 : r.padding) ?? 0.1);
      return u ? (await u.setViewport(p, {
        duration: r == null ? void 0 : r.duration,
        ease: r == null ? void 0 : r.ease,
        interpolate: r == null ? void 0 : r.interpolate
      }), !0) : !1;
    },
    screenToFlowPosition: (t, r = {}) => {
      const { transform: i, snapGrid: s, snapToGrid: a, domNode: c } = e.getState();
      if (!c)
        return t;
      const { x: u, y: p } = c.getBoundingClientRect(), f = {
        x: t.x - u,
        y: t.y - p
      }, h = r.snapGrid ?? s, m = r.snapToGrid ?? a;
      return Xa(f, i, m, h);
    },
    flowToScreenPosition: (t) => {
      const { transform: r, domNode: i } = e.getState();
      if (!i)
        return t;
      const { x: s, y: a } = i.getBoundingClientRect(), c = ws(t, r);
      return {
        x: c.x + s,
        y: c.y + a
      };
    }
  }), []);
};
function _2(e, t) {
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
    for (const p of c)
      Uj(p, u);
    r.push(u);
  }
  return s.length && s.forEach((a) => {
    a.index !== void 0 ? r.splice(a.index, 0, { ...a.item }) : r.push({ ...a.item });
  }), r;
}
function Uj(e, t) {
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
function S2(e, t) {
  return _2(e, t);
}
function C2(e, t) {
  return _2(e, t);
}
function qo(e, t) {
  return {
    id: e,
    type: "select",
    selected: t
  };
}
function os(e, t = /* @__PURE__ */ new Set()) {
  const r = [];
  for (const [i, s] of e) {
    const a = t.has(i);
    !(s.selected === void 0 && !a) && s.selected !== a && r.push(qo(s.id, a));
  }
  return r;
}
function Mv({ items: e = [], lookup: t }) {
  var s;
  const r = [], i = new Map(e.map((a) => [a.id, a]));
  for (const [a, c] of e.entries()) {
    const u = t.get(c.id), p = ((s = u == null ? void 0 : u.internals) == null ? void 0 : s.userNode) ?? u;
    p !== void 0 && p !== c && r.push({ id: c.id, item: c, type: "replace" }), p === void 0 && r.push({ item: c, type: "add", index: a });
  }
  for (const [a] of t)
    i.get(a) === void 0 && r.push({ id: a, type: "remove" });
  return r;
}
function Nv(e) {
  return {
    id: e.id,
    type: "remove"
  };
}
const Yj = Qb();
function E2(e, t, r = {}) {
  return PR(e, t, {
    ...r,
    onError: r.onError ?? Yj
  });
}
const Pv = (e) => hR(e), Gj = (e) => Yb(e);
function M2(e) {
  return w.forwardRef(e);
}
const N2 = typeof window < "u" ? w.useLayoutEffect : w.useEffect;
function Rv(e) {
  const [t, r] = w.useState(BigInt(0)), [i] = w.useState(() => Xj(() => r((s) => s + BigInt(1))));
  return N2(() => {
    const s = i.get();
    s.length && (e(s), i.reset());
  }, [t]), i;
}
function Xj(e) {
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
const P2 = w.createContext(null);
function qj({ children: e }) {
  const t = Ze(), r = w.useCallback((u) => {
    const { nodes: p = [], setNodes: f, hasDefaultNodes: h, onNodesChange: m, nodeLookup: y, fitViewQueued: v, onNodesChangeMiddlewareMap: b } = t.getState();
    let k = p;
    for (const C of u)
      k = typeof C == "function" ? C(k) : C;
    let S = Mv({
      items: k,
      lookup: y
    });
    for (const C of b.values())
      S = C(S);
    h && f(k), S.length > 0 ? m == null || m(S) : v && window.requestAnimationFrame(() => {
      const { fitViewQueued: C, nodes: N, setNodes: E } = t.getState();
      C && E(N);
    });
  }, []), i = Rv(r), s = w.useCallback((u) => {
    const { edges: p = [], setEdges: f, hasDefaultEdges: h, onEdgesChange: m, edgeLookup: y } = t.getState();
    let v = p;
    for (const b of u)
      v = typeof b == "function" ? b(v) : b;
    h ? f(v) : m && m(Mv({
      items: v,
      lookup: y
    }));
  }, []), a = Rv(s), c = w.useMemo(() => ({ nodeQueue: i, edgeQueue: a }), []);
  return g.jsx(P2.Provider, { value: c, children: e });
}
function Kj() {
  const e = w.useContext(P2);
  if (!e)
    throw new Error("useBatchContext must be used within a BatchProvider");
  return e;
}
const Qj = (e) => !!e.panZoom;
function Co() {
  const e = Wj(), t = Ze(), r = Kj(), i = He(Qj), s = w.useMemo(() => {
    const a = (m) => t.getState().nodeLookup.get(m), c = (m) => {
      r.nodeQueue.push(m);
    }, u = (m) => {
      r.edgeQueue.push(m);
    }, p = (m) => {
      var C, N;
      const { nodeLookup: y, nodeOrigin: v } = t.getState(), b = Pv(m) ? m : y.get(m.id), k = b.parentId ? Jb(b.position, b.measured, b.parentId, y, v) : b.position, S = {
        ...b,
        position: k,
        width: ((C = b.measured) == null ? void 0 : C.width) ?? b.width,
        height: ((N = b.measured) == null ? void 0 : N.height) ?? b.height
      };
      return Ta(S, b.parentId ? void 0 : v);
    }, f = (m, y, v = { replace: !1 }) => {
      c((b) => b.map((k) => {
        if (k.id === m) {
          const S = typeof y == "function" ? y(k) : y;
          return v.replace && Pv(S) ? S : { ...k, ...S };
        }
        return k;
      }));
    }, h = (m, y, v = { replace: !1 }) => {
      u((b) => b.map((k) => {
        if (k.id === m) {
          const S = typeof y == "function" ? y(k) : y;
          return v.replace && Gj(S) ? S : { ...k, ...S };
        }
        return k;
      }));
    };
    return {
      getNodes: () => t.getState().nodes.map((m) => ({ ...m })),
      getNode: (m) => {
        var y;
        return (y = a(m)) == null ? void 0 : y.internals.userNode;
      },
      getInternalNode: a,
      getEdges: () => {
        const { edges: m = [] } = t.getState();
        return m.map((y) => ({ ...y }));
      },
      getEdge: (m) => t.getState().edgeLookup.get(m),
      setNodes: c,
      setEdges: u,
      addNodes: (m) => {
        const y = Array.isArray(m) ? m : [m];
        r.nodeQueue.push((v) => [...v, ...y]);
      },
      addEdges: (m) => {
        const y = Array.isArray(m) ? m : [m];
        r.edgeQueue.push((v) => [...v, ...y]);
      },
      toObject: () => {
        const { nodes: m = [], edges: y = [], transform: v } = t.getState(), [b, k, S] = v;
        return {
          nodes: m.map((C) => ({ ...C })),
          edges: y.map((C) => ({ ...C })),
          viewport: {
            x: b,
            y: k,
            zoom: S
          }
        };
      },
      deleteElements: async ({ nodes: m = [], edges: y = [] }) => {
        const { nodes: v, edges: b, onNodesDelete: k, onEdgesDelete: S, triggerNodeChanges: C, triggerEdgeChanges: N, onDelete: E, onBeforeDelete: M } = t.getState(), { nodes: D, edges: R } = await xR({
          nodesToRemove: m,
          edgesToRemove: y,
          nodes: v,
          edges: b,
          onBeforeDelete: M
        }), z = R.length > 0, L = D.length > 0;
        if (z) {
          const H = R.map(Nv);
          S == null || S(R), N(H);
        }
        if (L) {
          const H = D.map(Nv);
          k == null || k(D), C(H);
        }
        return (L || z) && (E == null || E({ nodes: D, edges: R })), { deletedNodes: D, deletedEdges: R };
      },
      /**
       * Partial is defined as "the 2 nodes/areas are intersecting partially".
       * If a is contained in b or b is contained in a, they are both
       * considered fully intersecting.
       */
      getIntersectingNodes: (m, y = !0, v) => {
        const b = ev(m), k = b ? m : p(m), S = v !== void 0;
        if (!k)
          return [];
        const { nodeOrigin: C } = t.getState();
        return (v || t.getState().nodes).filter((N) => {
          const E = t.getState().nodeLookup.get(N.id);
          if (E && !b && (N.id === m.id || !E.internals.positionAbsolute))
            return !1;
          const M = Ta(S ? N : E, C), D = cu(M, k);
          return y && D > 0 || D >= M.width * M.height || D >= k.width * k.height;
        });
      },
      isNodeIntersecting: (m, y, v = !0) => {
        const k = ev(m) ? m : p(m);
        if (!k)
          return !1;
        const S = cu(k, y);
        return v && S > 0 || S >= y.width * y.height || S >= k.width * k.height;
      },
      updateNode: f,
      updateNodeData: (m, y, v = { replace: !1 }) => {
        f(m, (b) => {
          const k = typeof y == "function" ? y(b) : y;
          return v.replace ? { ...b, data: k } : { ...b, data: { ...b.data, ...k } };
        }, v);
      },
      updateEdge: h,
      updateEdgeData: (m, y, v = { replace: !1 }) => {
        h(m, (b) => {
          const k = typeof y == "function" ? y(b) : y;
          return v.replace ? { ...b, data: k } : { ...b, data: { ...b.data, ...k } };
        }, v);
      },
      getNodesBounds: (m) => {
        const { nodeLookup: y, nodeOrigin: v } = t.getState();
        return mR(m, { nodeLookup: y, nodeOrigin: v });
      },
      getHandleConnections: ({ type: m, id: y, nodeId: v }) => {
        var b;
        return Array.from(((b = t.getState().connectionLookup.get(`${v}-${m}${y ? `-${y}` : ""}`)) == null ? void 0 : b.values()) ?? []);
      },
      getNodeConnections: ({ type: m, handleId: y, nodeId: v }) => {
        var b;
        return Array.from(((b = t.getState().connectionLookup.get(`${v}${m ? y ? `-${m}-${y}` : `-${m}` : ""}`)) == null ? void 0 : b.values()) ?? []);
      },
      fitView: async (m) => {
        const y = t.getState().fitViewResolver ?? kR();
        return t.setState({ fitViewQueued: !0, fitViewOptions: m, fitViewResolver: y }), r.nodeQueue.push((v) => [...v]), y.promise;
      }
    };
  }, []);
  return w.useMemo(() => ({
    ...s,
    ...e,
    viewportInitialized: i
  }), [i]);
}
const jv = (e) => e.selected, Zj = typeof window < "u" ? window : void 0;
function Jj({ deleteKeyCode: e, multiSelectionKeyCode: t }) {
  const r = Ze(), { deleteElements: i } = Co(), s = Aa(e, { actInsideInputWithModifier: !1 }), a = Aa(t, { target: Zj });
  w.useEffect(() => {
    if (s) {
      const { edges: c, nodes: u } = r.getState();
      i({ nodes: u.filter(jv), edges: c.filter(jv) }), r.setState({ nodesSelectionActive: !1 });
    }
  }, [s]), w.useEffect(() => {
    r.setState({ multiSelectionActive: a });
  }, [a]);
}
function e3(e) {
  const t = Ze();
  w.useEffect(() => {
    const r = () => {
      var s, a, c, u;
      if (!e.current || !(((a = (s = e.current).checkVisibility) == null ? void 0 : a.call(s)) ?? !0))
        return !1;
      const i = Xh(e.current);
      (i.height === 0 || i.width === 0) && ((u = (c = t.getState()).onError) == null || u.call(c, "004", Gn.error004())), t.setState({ width: i.width || 500, height: i.height || 500 });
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
const Iu = {
  position: "absolute",
  width: "100%",
  height: "100%",
  top: 0,
  left: 0
}, t3 = (e) => ({
  userSelectionActive: e.userSelectionActive,
  lib: e.lib,
  connectionInProgress: e.connection.inProgress
});
function n3({ onPaneContextMenu: e, zoomOnScroll: t = !0, zoomOnPinch: r = !0, panOnScroll: i = !1, panActivationKeyPressed: s, panOnScrollSpeed: a = 0.5, panOnScrollMode: c = ei.Free, zoomOnDoubleClick: u = !0, panOnDrag: p = !0, defaultViewport: f, translateExtent: h, minZoom: m, maxZoom: y, zoomActivationKeyCode: v, preventScrolling: b = !0, children: k, noWheelClassName: S, noPanClassName: C, onViewportChange: N, isControlledViewport: E, paneClickDistance: M, selectionOnDrag: D }) {
  const R = Ze(), z = w.useRef(null), { userSelectionActive: L, lib: H, connectionInProgress: X } = He(t3, lt), U = Aa(v), Q = w.useRef();
  e3(z);
  const Y = w.useCallback((I) => {
    N == null || N({ x: I[0], y: I[1], zoom: I[2] }), E || R.setState({ transform: I });
  }, [N, E]);
  return w.useEffect(() => {
    if (z.current) {
      Q.current = sj({
        domNode: z.current,
        minZoom: m,
        maxZoom: y,
        translateExtent: h,
        viewport: f,
        onDraggingChange: (F) => R.setState((j) => j.paneDragging === F ? j : { paneDragging: F }),
        onPanZoomStart: (F, j) => {
          const { onViewportChangeStart: $, onMoveStart: O } = R.getState();
          O == null || O(F, j), $ == null || $(j);
        },
        onPanZoom: (F, j) => {
          const { onViewportChange: $, onMove: O } = R.getState();
          O == null || O(F, j), $ == null || $(j);
        },
        onPanZoomEnd: (F, j) => {
          const { onViewportChangeEnd: $, onMoveEnd: O } = R.getState();
          O == null || O(F, j), $ == null || $(j);
        }
      });
      const { x: I, y: W, zoom: V } = Q.current.getViewport();
      return R.setState({
        panZoom: Q.current,
        transform: [I, W, V],
        domNode: z.current.closest(".react-flow")
      }), () => {
        var F;
        (F = Q.current) == null || F.destroy();
      };
    }
  }, []), w.useEffect(() => {
    var I;
    (I = Q.current) == null || I.update({
      onPaneContextMenu: e,
      zoomOnScroll: t,
      zoomOnPinch: r,
      panOnScroll: i,
      panActivationKeyPressed: s,
      panOnScrollSpeed: a,
      panOnScrollMode: c,
      zoomOnDoubleClick: u,
      panOnDrag: p,
      zoomActivationKeyPressed: U,
      preventScrolling: b,
      noPanClassName: C,
      userSelectionActive: L,
      noWheelClassName: S,
      lib: H,
      onTransformChange: Y,
      connectionInProgress: X,
      selectionOnDrag: D,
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
    p,
    U,
    b,
    C,
    L,
    S,
    H,
    Y,
    X,
    D,
    M
  ]), g.jsx("div", { className: "react-flow__renderer", ref: z, style: Iu, children: k });
}
const r3 = (e) => ({
  userSelectionActive: e.userSelectionActive,
  userSelectionRect: e.userSelectionRect
});
function o3() {
  const { userSelectionActive: e, userSelectionRect: t } = He(r3, lt);
  return e && t ? g.jsx("div", { className: "react-flow__selection react-flow__container", style: {
    width: t.width,
    height: t.height,
    transform: `translate(${t.x}px, ${t.y}px)`
  } }) : null;
}
const mp = (e, t) => (r) => {
  r.target === t.current && (e == null || e(r));
}, i3 = (e) => ({
  userSelectionActive: e.userSelectionActive,
  elementsSelectable: e.elementsSelectable,
  dragging: e.paneDragging,
  panBy: e.panBy,
  autoPanSpeed: e.autoPanSpeed
});
function s3({ isSelecting: e, selectionKeyPressed: t, selectionMode: r = Ia.Full, panOnDrag: i, autoPanOnSelection: s, paneClickDistance: a, selectionOnDrag: c, onSelectionStart: u, onSelectionEnd: p, onPaneClick: f, onPaneContextMenu: h, onPaneScroll: m, onPaneMouseEnter: y, onPaneMouseMove: v, onPaneMouseLeave: b, children: k }) {
  const S = w.useRef(0), C = Ze(), { userSelectionActive: N, elementsSelectable: E, dragging: M, panBy: D, autoPanSpeed: R } = He(i3, lt), z = E && (e || N), L = w.useRef(null), H = w.useRef(), X = w.useRef(/* @__PURE__ */ new Set()), U = w.useRef(/* @__PURE__ */ new Set()), Q = w.useRef(!1), Y = w.useRef(!1), I = w.useRef({ x: 0, y: 0 }), W = w.useRef(!1), V = (q) => {
    if (Y.current || Q.current || C.getState().connection.inProgress) {
      Y.current = !1, Q.current = !1;
      return;
    }
    const { connectionClickStartHandle: oe, connection: K, onClickConnectEnd: de, resetSelectedElements: ue } = C.getState();
    if (oe) {
      const ce = structuredClone(K);
      delete ce.inProgress, ce.toPosition = ce.toHandle ? ce.toHandle.position : null, de == null || de(q.nativeEvent, ce), C.setState({ connectionClickStartHandle: null });
    }
    f == null || f(q), ue(), C.setState({ nodesSelectionActive: !1 });
  }, F = (q) => {
    if (Array.isArray(i) && (i != null && i.includes(2))) {
      q.preventDefault();
      return;
    }
    h == null || h(q);
  }, j = m ? (q) => m(q) : void 0, $ = (q) => {
    Y.current && (q.stopPropagation(), Y.current = !1);
  }, O = (q) => {
    var Ie, Je;
    if (q.pointerType === "touch" && i !== !1 && !t)
      return;
    const { domNode: oe, transform: K } = C.getState();
    if (H.current = oe == null ? void 0 : oe.getBoundingClientRect(), !H.current)
      return;
    const de = q.target === L.current;
    if (!de && !!q.target.closest(".nokey") || !e || !(c && de || t) || q.button !== 0 || !q.isPrimary)
      return;
    (Je = (Ie = q.target) == null ? void 0 : Ie.setPointerCapture) == null || Je.call(Ie, q.pointerId), Y.current = !1;
    const { x: se, y: ve } = Wn(q.nativeEvent, H.current), Ee = Xa({ x: se, y: ve }, K);
    C.setState({
      userSelectionRect: {
        width: 0,
        height: 0,
        startX: Ee.x,
        startY: Ee.y,
        x: se,
        y: ve
      }
    }), de || (q.stopPropagation(), q.preventDefault());
  };
  function T(q, oe) {
    const { userSelectionRect: K } = C.getState();
    if (!K)
      return;
    const { transform: de, nodeLookup: ue, edgeLookup: ce, connectionLookup: se, triggerNodeChanges: ve, triggerEdgeChanges: Ee, defaultEdgeOptions: Ie } = C.getState(), Je = { x: K.startX, y: K.startY }, { x: Xe, y: rt } = ws(Je, de), qe = {
      startX: Je.x,
      startY: Je.y,
      x: q < Xe ? q : Xe,
      y: oe < rt ? oe : rt,
      width: Math.abs(q - Xe),
      height: Math.abs(oe - rt)
    }, St = X.current, en = U.current;
    X.current = new Set(Uh(ue, qe, de, r === Ia.Partial, !0).map((At) => At.id)), U.current = /* @__PURE__ */ new Set();
    const tn = (Ie == null ? void 0 : Ie.selectable) ?? !0;
    for (const At of X.current) {
      const Vt = se.get(At);
      if (Vt)
        for (const { edgeId: zt } of Vt.values()) {
          const Bt = ce.get(zt);
          Bt && (Bt.selectable ?? tn) && U.current.add(zt);
        }
    }
    if (!tv(St, X.current)) {
      const At = os(ue, X.current);
      ve(At);
    }
    if (!tv(en, U.current)) {
      const At = os(ce, U.current);
      Ee(At);
    }
    C.setState({
      userSelectionRect: qe,
      userSelectionActive: !0,
      nodesSelectionActive: !1
    });
  }
  function A() {
    if (!s || !H.current)
      return;
    const [q, oe] = Yh(I.current, H.current, R);
    D({ x: q, y: oe }).then((K) => {
      if (!Y.current || !K) {
        S.current = requestAnimationFrame(A);
        return;
      }
      const { x: de, y: ue } = I.current;
      T(de, ue), S.current = requestAnimationFrame(A);
    });
  }
  const ee = () => {
    cancelAnimationFrame(S.current), S.current = 0, W.current = !1;
  };
  w.useEffect(() => () => ee(), []);
  const ie = (q) => {
    const { userSelectionRect: oe, transform: K, resetSelectedElements: de } = C.getState();
    if (!H.current || !oe)
      return;
    const { x: ue, y: ce } = Wn(q.nativeEvent, H.current);
    I.current = { x: ue, y: ce };
    const se = ws({ x: oe.startX, y: oe.startY }, K);
    if (!Y.current) {
      const ve = t ? 0 : a;
      if (Math.hypot(ue - se.x, ce - se.y) <= ve)
        return;
      de(), u == null || u(q);
    }
    Y.current = !0, W.current || (A(), W.current = !0), T(ue, ce);
  }, te = (q) => {
    var oe, K;
    if (!z) {
      q.target === L.current && C.getState().connection.inProgress && (Q.current = !0);
      return;
    }
    q.button === 0 && ((K = (oe = q.target) == null ? void 0 : oe.releasePointerCapture) == null || K.call(oe, q.pointerId), !N && q.target === L.current && C.getState().userSelectionRect && (V == null || V(q)), C.setState({
      userSelectionActive: !1,
      userSelectionRect: null
    }), Y.current && (p == null || p(q), C.setState({
      nodesSelectionActive: X.current.size > 0
    })), ee());
  }, J = (q) => {
    var oe, K;
    (K = (oe = q.target) == null ? void 0 : oe.releasePointerCapture) == null || K.call(oe, q.pointerId), ee();
  }, le = i === !0 || Array.isArray(i) && i.includes(0);
  return g.jsxs("div", { className: mt(["react-flow__pane", { draggable: le, dragging: M, selection: e }]), onClick: z ? void 0 : mp(V, L), onContextMenu: mp(F, L), onWheel: mp(j, L), onPointerEnter: z ? void 0 : y, onPointerMove: z ? ie : v, onPointerUp: te, onPointerCancel: z ? J : void 0, onPointerDownCapture: z ? O : void 0, onClickCapture: z ? $ : void 0, onPointerLeave: b, ref: L, style: Iu, children: [k, g.jsx(o3, {})] });
}
function eh({ id: e, store: t, unselect: r = !1, nodeRef: i }) {
  const { addSelectedNodes: s, unselectNodesAndEdges: a, multiSelectionActive: c, nodeLookup: u, onError: p } = t.getState(), f = u.get(e);
  if (!f) {
    p == null || p("012", Gn.error012(e));
    return;
  }
  t.setState({ nodesSelectionActive: !1 }), f.selected ? (r || f.selected && c) && (a({ nodes: [f], edges: [] }), requestAnimationFrame(() => {
    var h;
    return (h = i == null ? void 0 : i.current) == null ? void 0 : h.blur();
  })) : s([e]);
}
function R2({ nodeRef: e, disabled: t = !1, noDragClassName: r, handleSelector: i, nodeId: s, isSelectable: a, nodeClickDistance: c }) {
  const u = Ze(), [p, f] = w.useState(!1), h = w.useRef();
  return w.useEffect(() => {
    if (!t)
      return h.current = YR({
        getStoreItems: () => u.getState(),
        onNodeMouseDown: (m) => {
          eh({
            id: m,
            store: u,
            nodeRef: e
          });
        },
        onDragStart: () => {
          f(!0);
        },
        onDragStop: () => {
          f(!1);
        }
      }), () => {
        var m;
        (m = h.current) == null || m.destroy(), h.current = void 0;
      };
  }, [t, u, e]), w.useEffect(() => {
    t || !e.current || !h.current || h.current.update({
      noDragClassName: r,
      handleSelector: i,
      domNode: e.current,
      isSelectable: a,
      nodeId: s,
      nodeClickDistance: c
    });
  }, [r, i, t, a, e, s, c]), p;
}
const a3 = (e) => (t) => t.selected && (t.draggable || e && typeof t.draggable > "u");
function j2() {
  const e = Ze();
  return w.useCallback((r) => {
    const { nodeExtent: i, snapToGrid: s, snapGrid: a, nodesDraggable: c, onError: u, updateNodePositions: p, nodeLookup: f, nodeOrigin: h } = e.getState(), m = /* @__PURE__ */ new Map(), y = a3(c), v = s ? a[0] : 5, b = s ? a[1] : 5, k = r.direction.x * v * r.factor, S = r.direction.y * b * r.factor;
    for (const [, C] of f) {
      if (!y(C))
        continue;
      let N = {
        x: C.internals.positionAbsolute.x + k,
        y: C.internals.positionAbsolute.y + S
      };
      s && (N = Ga(N, a));
      const { position: E, positionAbsolute: M } = Gb({
        nodeId: C.id,
        nextPosition: N,
        nodeLookup: f,
        nodeExtent: i,
        nodeOrigin: h,
        onError: u
      });
      C.position = E, C.internals.positionAbsolute = M, m.set(C.id, C);
    }
    p(m);
  }, []);
}
const tm = w.createContext(null), l3 = tm.Provider;
tm.Consumer;
const I2 = () => w.useContext(tm), c3 = (e) => ({
  connectOnClick: e.connectOnClick,
  noPanClassName: e.noPanClassName,
  rfId: e.rfId
}), T2 = w.createContext(null);
function u3({ children: e }) {
  const t = He(c3, lt);
  return g.jsx(T2.Provider, { value: t, children: e });
}
function d3() {
  const e = w.useContext(T2);
  if (!e)
    throw new Error("useHandleConfig must be used within a HandleConfigProvider");
  return e;
}
const f3 = {
  connectingFrom: !1,
  connectingTo: !1,
  clickConnecting: !1,
  isPossibleEndHandle: !0,
  connectionInProcess: !1,
  clickConnectionInProcess: !1,
  valid: !1
}, p3 = (e, t, r) => (i) => {
  const { connectionClickStartHandle: s, connectionMode: a, connection: c } = i, { fromHandle: u, toHandle: p, isValid: f } = c;
  if (!u && !s)
    return f3;
  const h = (p == null ? void 0 : p.nodeId) === e && (p == null ? void 0 : p.id) === t && (p == null ? void 0 : p.type) === r;
  return {
    connectingFrom: (u == null ? void 0 : u.nodeId) === e && (u == null ? void 0 : u.id) === t && (u == null ? void 0 : u.type) === r,
    connectingTo: h,
    clickConnecting: (s == null ? void 0 : s.nodeId) === e && (s == null ? void 0 : s.id) === t && (s == null ? void 0 : s.type) === r,
    isPossibleEndHandle: a === vs.Strict ? (u == null ? void 0 : u.type) !== r : e !== (u == null ? void 0 : u.nodeId) || t !== (u == null ? void 0 : u.id),
    connectionInProcess: !!u,
    clickConnectionInProcess: !!s,
    valid: h && f
  };
};
function h3({ type: e = "source", position: t = je.Top, isValidConnection: r, isConnectable: i = !0, isConnectableStart: s = !0, isConnectableEnd: a = !0, id: c, onConnect: u, children: p, className: f, onMouseDown: h, onTouchStart: m, ...y }, v) {
  var W, V;
  const b = c || null, k = e === "target", S = Ze(), C = I2(), { connectOnClick: N, noPanClassName: E, rfId: M } = d3(), { connectingFrom: D, connectingTo: R, clickConnecting: z, isPossibleEndHandle: L, connectionInProcess: H, clickConnectionInProcess: X, valid: U } = He(p3(C, b, e), lt);
  C || (V = (W = S.getState()).onError) == null || V.call(W, "010", Gn.error010());
  const Q = (F) => {
    const { defaultEdgeOptions: j, onConnect: $, hasDefaultEdges: O } = S.getState(), T = {
      ...j,
      ...F
    };
    if (O) {
      const { edges: A, setEdges: ee, onError: ie } = S.getState();
      ee(E2(T, A, { onError: ie }));
    }
    $ == null || $(T), u == null || u(T);
  }, Y = (F) => {
    if (!C)
      return;
    const j = r2(F.nativeEvent);
    if (s && (j && F.button === 0 || !j)) {
      const $ = S.getState();
      Jp.onPointerDown(F.nativeEvent, {
        handleDomNode: F.currentTarget,
        autoPanOnConnect: $.autoPanOnConnect,
        connectionMode: $.connectionMode,
        connectionRadius: $.connectionRadius,
        domNode: $.domNode,
        nodeLookup: $.nodeLookup,
        lib: $.lib,
        isTarget: k,
        handleId: b,
        nodeId: C,
        flowId: $.rfId,
        panBy: $.panBy,
        cancelConnection: $.cancelConnection,
        onConnectStart: $.onConnectStart,
        onConnectEnd: (...O) => {
          var T, A;
          return (A = (T = S.getState()).onConnectEnd) == null ? void 0 : A.call(T, ...O);
        },
        updateConnection: $.updateConnection,
        onConnect: Q,
        isValidConnection: r || ((...O) => {
          var T, A;
          return ((A = (T = S.getState()).isValidConnection) == null ? void 0 : A.call(T, ...O)) ?? !0;
        }),
        getTransform: () => S.getState().transform,
        getFromHandle: () => S.getState().connection.fromHandle,
        autoPanSpeed: $.autoPanSpeed,
        dragThreshold: $.connectionDragThreshold
      });
    }
    j ? h == null || h(F) : m == null || m(F);
  }, I = (F) => {
    const { onClickConnectStart: j, onClickConnectEnd: $, connectionClickStartHandle: O, connectionMode: T, isValidConnection: A, lib: ee, rfId: ie, nodeLookup: te, connection: J } = S.getState();
    if (!C || !O && !s)
      return;
    if (!O) {
      j == null || j(F.nativeEvent, { nodeId: C, handleId: b, handleType: e }), S.setState({ connectionClickStartHandle: { nodeId: C, type: e, id: b } });
      return;
    }
    const le = t2(F.target), q = r || A, { connection: oe, isValid: K } = Jp.isValid(F.nativeEvent, {
      handle: {
        nodeId: C,
        id: b,
        type: e
      },
      connectionMode: T,
      fromNodeId: O.nodeId,
      fromHandleId: O.id || null,
      fromType: O.type,
      isValidConnection: q,
      flowId: ie,
      doc: le,
      lib: ee,
      nodeLookup: te
    });
    K && oe && Q(oe);
    const de = structuredClone(J);
    delete de.inProgress, de.toPosition = de.toHandle ? de.toHandle.position : null, $ == null || $(F, de), S.setState({ connectionClickStartHandle: null });
  };
  return g.jsx("div", { "data-handleid": b, "data-nodeid": C, "data-handlepos": t, "data-id": `${M}-${C}-${b}-${e}`, className: mt([
    "react-flow__handle",
    `react-flow__handle-${t}`,
    "nodrag",
    E,
    f,
    {
      source: !k,
      target: k,
      connectable: i,
      connectablestart: s,
      connectableend: a,
      clickconnecting: z,
      connectingfrom: D,
      connectingto: R,
      valid: U,
      /*
       * shows where you can start a connection from
       * and where you can end it while connecting
       */
      connectionindicator: i && (!H || L) && (H || X ? a : s)
    }
  ]), onMouseDown: Y, onTouchStart: Y, onClick: N ? I : void 0, ref: v, ...y, children: p });
}
const za = w.memo(M2(h3));
function m3({ data: e, isConnectable: t, sourcePosition: r = je.Bottom }) {
  return g.jsxs(g.Fragment, { children: [e == null ? void 0 : e.label, g.jsx(za, { type: "source", position: r, isConnectable: t })] });
}
function g3({ data: e, isConnectable: t, targetPosition: r = je.Top, sourcePosition: i = je.Bottom }) {
  return g.jsxs(g.Fragment, { children: [g.jsx(za, { type: "target", position: r, isConnectable: t }), e == null ? void 0 : e.label, g.jsx(za, { type: "source", position: i, isConnectable: t })] });
}
function y3() {
  return null;
}
function v3({ data: e, isConnectable: t, targetPosition: r = je.Top }) {
  return g.jsxs(g.Fragment, { children: [g.jsx(za, { type: "target", position: r, isConnectable: t }), e == null ? void 0 : e.label] });
}
const uu = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
}, Iv = {
  input: m3,
  default: g3,
  output: v3,
  group: y3
};
function x3(e) {
  var t, r, i, s;
  return e.internals.handleBounds === void 0 ? {
    width: e.width ?? e.initialWidth ?? ((t = e.style) == null ? void 0 : t.width),
    height: e.height ?? e.initialHeight ?? ((r = e.style) == null ? void 0 : r.height)
  } : {
    width: e.width ?? ((i = e.style) == null ? void 0 : i.width),
    height: e.height ?? ((s = e.style) == null ? void 0 : s.height)
  };
}
const w3 = (e) => {
  const { width: t, height: r, x: i, y: s } = Ya(e.nodeLookup, {
    filter: (a) => !!a.selected
  });
  return {
    width: Bn(t) ? t : null,
    height: Bn(r) ? r : null,
    userSelectionActive: e.userSelectionActive,
    transformString: `translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${i}px,${s}px)`
  };
};
function b3({ onSelectionContextMenu: e, noPanClassName: t, disableKeyboardA11y: r }) {
  const i = Ze(), { width: s, height: a, transformString: c, userSelectionActive: u } = He(w3, lt), p = j2(), f = w.useRef(null);
  w.useEffect(() => {
    var v;
    r || (v = f.current) == null || v.focus({
      preventScroll: !0
    });
  }, [r]);
  const h = !u && s !== null && a !== null;
  if (R2({
    nodeRef: f,
    disabled: !h
  }), !h)
    return null;
  const m = e ? (v) => {
    const b = i.getState().nodes.filter((k) => k.selected);
    e(v, b);
  } : void 0, y = (v) => {
    Object.prototype.hasOwnProperty.call(uu, v.key) && (v.preventDefault(), p({
      direction: uu[v.key],
      factor: v.shiftKey ? 4 : 1
    }));
  };
  return g.jsx("div", { className: mt(["react-flow__nodesselection", "react-flow__container", t]), style: {
    transform: c
  }, children: g.jsx("div", { ref: f, className: "react-flow__nodesselection-rect", onContextMenu: m, tabIndex: r ? void 0 : -1, onKeyDown: r ? void 0 : y, style: {
    width: s,
    height: a
  } }) });
}
const Tv = typeof window < "u" ? window : void 0, k3 = (e) => ({ nodesSelectionActive: e.nodesSelectionActive, userSelectionActive: e.userSelectionActive });
function D2({ children: e, onPaneClick: t, onPaneMouseEnter: r, onPaneMouseMove: i, onPaneMouseLeave: s, onPaneContextMenu: a, onPaneScroll: c, paneClickDistance: u, deleteKeyCode: p, selectionKeyCode: f, selectionOnDrag: h, selectionMode: m, onSelectionStart: y, onSelectionEnd: v, multiSelectionKeyCode: b, panActivationKeyCode: k, zoomActivationKeyCode: S, elementsSelectable: C, zoomOnScroll: N, zoomOnPinch: E, panOnScroll: M, panOnScrollSpeed: D, panOnScrollMode: R, zoomOnDoubleClick: z, panOnDrag: L, autoPanOnSelection: H, defaultViewport: X, translateExtent: U, minZoom: Q, maxZoom: Y, preventScrolling: I, onSelectionContextMenu: W, noWheelClassName: V, noPanClassName: F, disableKeyboardA11y: j, onViewportChange: $, isControlledViewport: O }) {
  const { nodesSelectionActive: T, userSelectionActive: A } = He(k3, lt), ee = Aa(f, { target: Tv }), ie = Aa(k, { target: Tv }), te = ie || L, J = ie || M, le = h && te !== !0, q = ee || A || le;
  return Jj({ deleteKeyCode: p, multiSelectionKeyCode: b }), g.jsx(n3, { onPaneContextMenu: a, elementsSelectable: C, zoomOnScroll: N, zoomOnPinch: E, panOnScroll: J, panActivationKeyPressed: ie, panOnScrollSpeed: D, panOnScrollMode: R, zoomOnDoubleClick: z, panOnDrag: !ee && te, defaultViewport: X, translateExtent: U, minZoom: Q, maxZoom: Y, zoomActivationKeyCode: S, preventScrolling: I, noWheelClassName: V, noPanClassName: F, onViewportChange: $, isControlledViewport: O, paneClickDistance: u, selectionOnDrag: le, children: g.jsxs(s3, { onSelectionStart: y, onSelectionEnd: v, onPaneClick: t, onPaneMouseEnter: r, onPaneMouseMove: i, onPaneMouseLeave: s, onPaneContextMenu: a, onPaneScroll: c, panOnDrag: te, autoPanOnSelection: H, isSelecting: !!q, selectionMode: m, selectionKeyPressed: ee, paneClickDistance: u, selectionOnDrag: le, children: [e, T && g.jsx(b3, { onSelectionContextMenu: W, noPanClassName: F, disableKeyboardA11y: j })] }) });
}
D2.displayName = "FlowRenderer";
const _3 = w.memo(D2), S3 = (e) => (t) => e ? Uh(t.nodeLookup, { x: 0, y: 0, width: t.width, height: t.height }, t.transform, !0).map((r) => r.id) : Array.from(t.nodeLookup.keys());
function C3(e) {
  return He(w.useCallback(S3(e), [e]), lt);
}
const E3 = (e) => e.updateNodeInternals;
function M3() {
  const e = He(E3), [t] = w.useState(() => typeof ResizeObserver > "u" ? null : new ResizeObserver((r) => {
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
function N3({ node: e, nodeType: t, hasDimensions: r, resizeObserver: i }) {
  const s = Ze(), a = w.useRef(null), c = w.useRef(null), u = w.useRef(e.sourcePosition), p = w.useRef(e.targetPosition), f = w.useRef(t), h = r && !!e.internals.handleBounds;
  return w.useEffect(() => {
    a.current && !e.hidden && (!h || c.current !== a.current) && (c.current && (i == null || i.unobserve(c.current)), i == null || i.observe(a.current), c.current = a.current);
  }, [h, e.hidden]), w.useEffect(() => () => {
    c.current && (i == null || i.unobserve(c.current), c.current = null);
  }, []), w.useEffect(() => {
    if (a.current) {
      const m = f.current !== t, y = u.current !== e.sourcePosition, v = p.current !== e.targetPosition;
      (m || y || v) && (f.current = t, u.current = e.sourcePosition, p.current = e.targetPosition, s.getState().updateNodeInternals(/* @__PURE__ */ new Map([[e.id, { id: e.id, nodeElement: a.current, force: !0 }]])));
    }
  }, [e.id, t, e.sourcePosition, e.targetPosition]), a;
}
function P3({ id: e, onClick: t, onMouseEnter: r, onMouseMove: i, onMouseLeave: s, onContextMenu: a, onDoubleClick: c, nodesDraggable: u, elementsSelectable: p, nodesConnectable: f, nodesFocusable: h, resizeObserver: m, noDragClassName: y, noPanClassName: v, disableKeyboardA11y: b, rfId: k, nodeTypes: S, nodeClickDistance: C, onError: N }) {
  const { node: E, internals: M, isParent: D } = He((q) => {
    const oe = q.nodeLookup.get(e), K = q.parentLookup.has(e);
    return {
      node: oe,
      internals: oe.internals,
      isParent: K
    };
  }, lt);
  let R = E.type || "default", z = (S == null ? void 0 : S[R]) || Iv[R];
  z === void 0 && (N == null || N("003", Gn.error003(R)), R = "default", z = (S == null ? void 0 : S.default) || Iv.default);
  const L = !!(E.draggable || u && typeof E.draggable > "u"), H = !!(E.selectable || p && typeof E.selectable > "u"), X = !!(E.connectable || f && typeof E.connectable > "u"), U = !!(E.focusable || h && typeof E.focusable > "u"), Q = Ze(), Y = Zb(E), I = N3({ node: E, nodeType: R, hasDimensions: Y, resizeObserver: m }), W = R2({
    nodeRef: I,
    disabled: E.hidden || !L,
    noDragClassName: y,
    handleSelector: E.dragHandle,
    nodeId: e,
    isSelectable: H,
    nodeClickDistance: C
  }), V = j2();
  if (E.hidden)
    return null;
  const F = Kn(E), j = x3(E), $ = H || L || t || r || i || s, O = r ? (q) => r(q, { ...M.userNode }) : void 0, T = i ? (q) => i(q, { ...M.userNode }) : void 0, A = s ? (q) => s(q, { ...M.userNode }) : void 0, ee = a ? (q) => a(q, { ...M.userNode }) : void 0, ie = c ? (q) => c(q, { ...M.userNode }) : void 0, te = (q) => {
    const { selectNodesOnDrag: oe, nodeDragThreshold: K } = Q.getState();
    H && (!oe || !L || K > 0) && eh({
      id: e,
      store: Q,
      nodeRef: I
    }), t && t(q, { ...M.userNode });
  }, J = (q) => {
    if (!(n2(q.nativeEvent) || b)) {
      if (Bb.includes(q.key) && H) {
        const oe = q.key === "Escape";
        eh({
          id: e,
          store: Q,
          unselect: oe,
          nodeRef: I
        });
      } else if (L && E.selected && Object.prototype.hasOwnProperty.call(uu, q.key)) {
        q.preventDefault();
        const { ariaLabelConfig: oe } = Q.getState();
        Q.setState({
          ariaLiveMessage: oe["node.a11yDescription.ariaLiveMessage"]({
            direction: q.key.replace("Arrow", "").toLowerCase(),
            x: ~~M.positionAbsolute.x,
            y: ~~M.positionAbsolute.y
          })
        }), V({
          direction: uu[q.key],
          factor: q.shiftKey ? 4 : 1
        });
      }
    }
  }, le = () => {
    var se;
    if (b || !((se = I.current) != null && se.matches(":focus-visible")))
      return;
    const { transform: q, width: oe, height: K, autoPanOnNodeFocus: de, setCenter: ue } = Q.getState();
    if (!de)
      return;
    Uh(/* @__PURE__ */ new Map([[e, E]]), { x: 0, y: 0, width: oe, height: K }, q, !0).length > 0 || ue(E.position.x + F.width / 2, E.position.y + F.height / 2, {
      zoom: q[2]
    });
  };
  return g.jsx("div", { className: mt([
    "react-flow__node",
    `react-flow__node-${R}`,
    {
      // this is overwritable by passing `nopan` as a class name
      [v]: L
    },
    E.className,
    {
      selected: E.selected,
      selectable: H,
      parent: D,
      draggable: L,
      dragging: W
    }
  ]), ref: I, style: {
    zIndex: M.z,
    transform: `translate(${M.positionAbsolute.x}px,${M.positionAbsolute.y}px)`,
    pointerEvents: $ ? "all" : "none",
    visibility: Y ? "visible" : "hidden",
    ...E.style,
    ...j
  }, "data-id": e, "data-testid": `rf__node-${e}`, onMouseEnter: O, onMouseMove: T, onMouseLeave: A, onContextMenu: ee, onClick: te, onDoubleClick: ie, onKeyDown: U ? J : void 0, tabIndex: U ? 0 : void 0, onFocus: U ? le : void 0, role: E.ariaRole ?? (U ? "group" : void 0), "aria-roledescription": "node", "aria-describedby": b ? void 0 : `${w2}-${k}`, "aria-label": E.ariaLabel, ...E.domAttributes, children: g.jsx(l3, { value: e, children: g.jsx(z, { id: e, data: E.data, type: R, positionAbsoluteX: M.positionAbsolute.x, positionAbsoluteY: M.positionAbsolute.y, selected: E.selected ?? !1, selectable: H, draggable: L, deletable: E.deletable ?? !0, isConnectable: X, sourcePosition: E.sourcePosition, targetPosition: E.targetPosition, dragging: W, dragHandle: E.dragHandle, zIndex: M.z, parentId: E.parentId, ...F }) }) });
}
var R3 = w.memo(P3);
const j3 = (e) => ({
  nodesConnectable: e.nodesConnectable,
  nodesFocusable: e.nodesFocusable,
  elementsSelectable: e.elementsSelectable,
  onError: e.onError
});
function A2(e) {
  const { nodesConnectable: t, nodesFocusable: r, elementsSelectable: i, onError: s } = He(j3, lt), a = C3(e.onlyRenderVisibleElements), c = M3();
  return g.jsx("div", { className: "react-flow__nodes", style: Iu, children: a.map((u) => (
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
    g.jsx(R3, { id: u, nodeTypes: e.nodeTypes, nodeExtent: e.nodeExtent, onClick: e.onNodeClick, onMouseEnter: e.onNodeMouseEnter, onMouseMove: e.onNodeMouseMove, onMouseLeave: e.onNodeMouseLeave, onContextMenu: e.onNodeContextMenu, onDoubleClick: e.onNodeDoubleClick, noDragClassName: e.noDragClassName, noPanClassName: e.noPanClassName, rfId: e.rfId, disableKeyboardA11y: e.disableKeyboardA11y, resizeObserver: c, nodesDraggable: e.nodesDraggable ?? !0, nodesConnectable: t, nodesFocusable: r, elementsSelectable: i, nodeClickDistance: e.nodeClickDistance, onError: s }, u)
  )) });
}
A2.displayName = "NodeRenderer";
const I3 = w.memo(A2);
function T3(e) {
  return He(w.useCallback((r) => {
    if (!e)
      return r.edges.map((s) => s.id);
    const i = [];
    if (r.width && r.height)
      for (const s of r.edges) {
        const a = r.nodeLookup.get(s.source), c = r.nodeLookup.get(s.target);
        a && c && ER({
          sourceNode: a,
          targetNode: c,
          width: r.width,
          height: r.height,
          transform: r.transform
        }) && i.push(s.id);
      }
    return i;
  }, [e]), lt);
}
const D3 = ({ color: e = "none", strokeWidth: t = 1 }) => {
  const r = {
    strokeWidth: t,
    ...e && { stroke: e }
  };
  return g.jsx("polyline", { className: "arrow", style: r, strokeLinecap: "round", fill: "none", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4" });
}, A3 = ({ color: e = "none", strokeWidth: t = 1 }) => {
  const r = {
    strokeWidth: t,
    ...e && { stroke: e, fill: e }
  };
  return g.jsx("polyline", { className: "arrowclosed", style: r, strokeLinecap: "round", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4 -5,-4" });
}, Dv = {
  [au.Arrow]: D3,
  [au.ArrowClosed]: A3
};
function z3(e) {
  const t = Ze();
  return w.useMemo(() => {
    var s, a;
    return Object.prototype.hasOwnProperty.call(Dv, e) ? Dv[e] : ((a = (s = t.getState()).onError) == null || a.call(s, "009", Gn.error009(e)), null);
  }, [e]);
}
const O3 = ({ id: e, type: t, color: r, width: i = 12.5, height: s = 12.5, markerUnits: a = "strokeWidth", strokeWidth: c, orient: u = "auto-start-reverse" }) => {
  const p = z3(t);
  return p ? g.jsx("marker", { className: "react-flow__arrowhead", id: e, markerWidth: `${i}`, markerHeight: `${s}`, viewBox: "-10 -10 20 20", markerUnits: a, orient: u, refX: "0", refY: "0", children: g.jsx(p, { color: r, strokeWidth: c }) }) : null;
}, z2 = ({ defaultColor: e, rfId: t }) => {
  const r = He((a) => a.edges), i = He((a) => a.defaultEdgeOptions), s = w.useMemo(() => AR(r, {
    id: t,
    defaultColor: e,
    defaultMarkerStart: i == null ? void 0 : i.markerStart,
    defaultMarkerEnd: i == null ? void 0 : i.markerEnd
  }), [r, i, t, e]);
  return s.length ? g.jsx("svg", { className: "react-flow__marker", "aria-hidden": "true", children: g.jsx("defs", { children: s.map((a) => g.jsx(O3, { id: a.id, type: a.type, color: a.color, width: a.width, height: a.height, markerUnits: a.markerUnits, strokeWidth: a.strokeWidth, orient: a.orient }, a.id)) }) }) : null;
};
z2.displayName = "MarkerDefinitions";
var L3 = w.memo(z2);
function O2({ x: e, y: t, label: r, labelStyle: i, labelShowBg: s = !0, labelBgStyle: a, labelBgPadding: c = [2, 4], labelBgBorderRadius: u = 2, children: p, className: f, ...h }) {
  const [m, y] = w.useState({ x: 1, y: 0, width: 0, height: 0 }), v = mt(["react-flow__edge-textwrapper", f]), b = w.useRef(null);
  return w.useEffect(() => {
    if (b.current) {
      const k = b.current.getBBox();
      y({
        x: k.x,
        y: k.y,
        width: k.width,
        height: k.height
      });
    }
  }, [r]), r ? g.jsxs("g", { transform: `translate(${e - m.width / 2} ${t - m.height / 2})`, className: v, visibility: m.width ? "visible" : "hidden", ...h, children: [s && g.jsx("rect", { width: m.width + 2 * c[0], x: -c[0], y: -c[1], height: m.height + 2 * c[1], className: "react-flow__edge-textbg", style: a, rx: u, ry: u }), g.jsx("text", { className: "react-flow__edge-text", y: m.height / 2, dy: "0.3em", ref: b, style: i, children: r }), p] }) : null;
}
O2.displayName = "EdgeText";
const $3 = w.memo(O2);
function qa({ path: e, labelX: t, labelY: r, label: i, labelStyle: s, labelShowBg: a, labelBgStyle: c, labelBgPadding: u, labelBgBorderRadius: p, interactionWidth: f = 20, ...h }) {
  return g.jsxs(g.Fragment, { children: [g.jsx("path", { ...h, d: e, fill: "none", className: mt(["react-flow__edge-path", h.className]) }), f ? g.jsx("path", { d: e, fill: "none", strokeOpacity: 0, strokeWidth: f, className: "react-flow__edge-interaction" }) : null, i && Bn(t) && Bn(r) ? g.jsx($3, { x: t, y: r, label: i, labelStyle: s, labelShowBg: a, labelBgStyle: c, labelBgPadding: u, labelBgBorderRadius: p }) : null] });
}
function Av({ pos: e, x1: t, y1: r, x2: i, y2: s }) {
  return e === je.Left || e === je.Right ? [0.5 * (t + i), r] : [t, 0.5 * (r + s)];
}
function L2({ sourceX: e, sourceY: t, sourcePosition: r = je.Bottom, targetX: i, targetY: s, targetPosition: a = je.Top }) {
  const [c, u] = Av({
    pos: r,
    x1: e,
    y1: t,
    x2: i,
    y2: s
  }), [p, f] = Av({
    pos: a,
    x1: i,
    y1: s,
    x2: e,
    y2: t
  }), [h, m, y, v] = o2({
    sourceX: e,
    sourceY: t,
    targetX: i,
    targetY: s,
    sourceControlX: c,
    sourceControlY: u,
    targetControlX: p,
    targetControlY: f
  });
  return [
    `M${e},${t} C${c},${u} ${p},${f} ${i},${s}`,
    h,
    m,
    y,
    v
  ];
}
function $2(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, sourcePosition: c, targetPosition: u, label: p, labelStyle: f, labelShowBg: h, labelBgStyle: m, labelBgPadding: y, labelBgBorderRadius: v, style: b, markerEnd: k, markerStart: S, interactionWidth: C }) => {
    const [N, E, M] = L2({
      sourceX: r,
      sourceY: i,
      sourcePosition: c,
      targetX: s,
      targetY: a,
      targetPosition: u
    }), D = e.isInternal ? void 0 : t;
    return g.jsx(qa, { id: D, path: N, labelX: E, labelY: M, label: p, labelStyle: f, labelShowBg: h, labelBgStyle: m, labelBgPadding: y, labelBgBorderRadius: v, style: b, markerEnd: k, markerStart: S, interactionWidth: C });
  });
}
const F3 = $2({ isInternal: !1 }), F2 = $2({ isInternal: !0 });
F3.displayName = "SimpleBezierEdge";
F2.displayName = "SimpleBezierEdgeInternal";
function H2(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: h, labelBgBorderRadius: m, style: y, sourcePosition: v = je.Bottom, targetPosition: b = je.Top, markerEnd: k, markerStart: S, pathOptions: C, interactionWidth: N }) => {
    const [E, M, D] = Kp({
      sourceX: r,
      sourceY: i,
      sourcePosition: v,
      targetX: s,
      targetY: a,
      targetPosition: b,
      borderRadius: C == null ? void 0 : C.borderRadius,
      offset: C == null ? void 0 : C.offset,
      stepPosition: C == null ? void 0 : C.stepPosition
    }), R = e.isInternal ? void 0 : t;
    return g.jsx(qa, { id: R, path: E, labelX: M, labelY: D, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: h, labelBgBorderRadius: m, style: y, markerEnd: k, markerStart: S, interactionWidth: N });
  });
}
const V2 = H2({ isInternal: !1 }), B2 = H2({ isInternal: !0 });
V2.displayName = "SmoothStepEdge";
B2.displayName = "SmoothStepEdgeInternal";
function W2(e) {
  return w.memo(({ id: t, ...r }) => {
    var s;
    const i = e.isInternal ? void 0 : t;
    return g.jsx(V2, { ...r, id: i, pathOptions: w.useMemo(() => {
      var a;
      return { borderRadius: 0, offset: (a = r.pathOptions) == null ? void 0 : a.offset };
    }, [(s = r.pathOptions) == null ? void 0 : s.offset]) });
  });
}
const H3 = W2({ isInternal: !1 }), U2 = W2({ isInternal: !0 });
H3.displayName = "StepEdge";
U2.displayName = "StepEdgeInternal";
function Y2(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: h, labelBgBorderRadius: m, style: y, markerEnd: v, markerStart: b, interactionWidth: k }) => {
    const [S, C, N] = s2({ sourceX: r, sourceY: i, targetX: s, targetY: a }), E = e.isInternal ? void 0 : t;
    return g.jsx(qa, { id: E, path: S, labelX: C, labelY: N, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: h, labelBgBorderRadius: m, style: y, markerEnd: v, markerStart: b, interactionWidth: k });
  });
}
const V3 = Y2({ isInternal: !1 }), G2 = Y2({ isInternal: !0 });
V3.displayName = "StraightEdge";
G2.displayName = "StraightEdgeInternal";
function X2(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, sourcePosition: c = je.Bottom, targetPosition: u = je.Top, label: p, labelStyle: f, labelShowBg: h, labelBgStyle: m, labelBgPadding: y, labelBgBorderRadius: v, style: b, markerEnd: k, markerStart: S, pathOptions: C, interactionWidth: N }) => {
    const [E, M, D] = qh({
      sourceX: r,
      sourceY: i,
      sourcePosition: c,
      targetX: s,
      targetY: a,
      targetPosition: u,
      curvature: C == null ? void 0 : C.curvature
    }), R = e.isInternal ? void 0 : t;
    return g.jsx(qa, { id: R, path: E, labelX: M, labelY: D, label: p, labelStyle: f, labelShowBg: h, labelBgStyle: m, labelBgPadding: y, labelBgBorderRadius: v, style: b, markerEnd: k, markerStart: S, interactionWidth: N });
  });
}
const B3 = X2({ isInternal: !1 }), q2 = X2({ isInternal: !0 });
B3.displayName = "BezierEdge";
q2.displayName = "BezierEdgeInternal";
const zv = {
  default: q2,
  straight: G2,
  step: U2,
  smoothstep: B2,
  simplebezier: F2
}, Ov = {
  sourceX: null,
  sourceY: null,
  targetX: null,
  targetY: null,
  sourcePosition: null,
  targetPosition: null,
  zIndex: void 0
}, W3 = (e, t, r) => r === je.Left ? e - t : r === je.Right ? e + t : e, U3 = (e, t, r) => r === je.Top ? e - t : r === je.Bottom ? e + t : e, Lv = "react-flow__edgeupdater";
function $v({ position: e, centerX: t, centerY: r, radius: i = 10, onMouseDown: s, onMouseEnter: a, onMouseOut: c, type: u }) {
  return g.jsx("circle", { onMouseDown: s, onMouseEnter: a, onMouseOut: c, className: mt([Lv, `${Lv}-${u}`]), cx: W3(t, i, e), cy: U3(r, i, e), r: i, stroke: "transparent", fill: "transparent" });
}
function Y3({ isReconnectable: e, reconnectRadius: t, edge: r, sourceX: i, sourceY: s, targetX: a, targetY: c, sourcePosition: u, targetPosition: p, onReconnect: f, onReconnectStart: h, onReconnectEnd: m, setReconnecting: y, setUpdateHover: v }) {
  const b = Ze(), k = (M, D) => {
    if (M.button !== 0)
      return;
    const { autoPanOnConnect: R, domNode: z, connectionMode: L, connectionRadius: H, lib: X, onConnectStart: U, cancelConnection: Q, nodeLookup: Y, rfId: I, panBy: W, updateConnection: V } = b.getState(), F = D.type === "target", j = (T, A) => {
      y(!1), m == null || m(T, r, D.type, A);
    }, $ = (T) => f == null ? void 0 : f(r, T), O = (T, A) => {
      y(!0), h == null || h(M, r, D.type), U == null || U(T, A);
    };
    Jp.onPointerDown(M.nativeEvent, {
      autoPanOnConnect: R,
      connectionMode: L,
      connectionRadius: H,
      domNode: z,
      handleId: D.id,
      nodeId: D.nodeId,
      nodeLookup: Y,
      isTarget: F,
      edgeUpdaterType: D.type,
      lib: X,
      flowId: I,
      cancelConnection: Q,
      panBy: W,
      isValidConnection: (...T) => {
        var A, ee;
        return ((ee = (A = b.getState()).isValidConnection) == null ? void 0 : ee.call(A, ...T)) ?? !0;
      },
      onConnect: $,
      onConnectStart: O,
      onConnectEnd: (...T) => {
        var A, ee;
        return (ee = (A = b.getState()).onConnectEnd) == null ? void 0 : ee.call(A, ...T);
      },
      onReconnectEnd: j,
      updateConnection: V,
      getTransform: () => b.getState().transform,
      getFromHandle: () => b.getState().connection.fromHandle,
      dragThreshold: b.getState().connectionDragThreshold,
      handleDomNode: M.currentTarget
    });
  }, S = (M) => k(M, { nodeId: r.target, id: r.targetHandle ?? null, type: "target" }), C = (M) => k(M, { nodeId: r.source, id: r.sourceHandle ?? null, type: "source" }), N = () => v(!0), E = () => v(!1);
  return g.jsxs(g.Fragment, { children: [(e === !0 || e === "source") && g.jsx($v, { position: u, centerX: i, centerY: s, radius: t, onMouseDown: S, onMouseEnter: N, onMouseOut: E, type: "source" }), (e === !0 || e === "target") && g.jsx($v, { position: p, centerX: a, centerY: c, radius: t, onMouseDown: C, onMouseEnter: N, onMouseOut: E, type: "target" })] });
}
function G3({ id: e, edgesFocusable: t, edgesReconnectable: r, elementsSelectable: i, onClick: s, onDoubleClick: a, onContextMenu: c, onMouseEnter: u, onMouseMove: p, onMouseLeave: f, reconnectRadius: h, onReconnect: m, onReconnectStart: y, onReconnectEnd: v, rfId: b, edgeTypes: k, noPanClassName: S, onError: C, disableKeyboardA11y: N }) {
  let E = He((ue) => ue.edgeLookup.get(e));
  const M = He((ue) => ue.defaultEdgeOptions);
  E = M ? { ...M, ...E } : E;
  let D = E.type || "default", R = (k == null ? void 0 : k[D]) || zv[D];
  R === void 0 && (C == null || C("011", Gn.error011(D)), D = "default", R = (k == null ? void 0 : k.default) || zv.default);
  const z = !!(E.focusable || t && typeof E.focusable > "u"), L = typeof m < "u" && (E.reconnectable || r && typeof E.reconnectable > "u"), H = !!(E.selectable || i && typeof E.selectable > "u"), X = w.useRef(null), [U, Q] = w.useState(!1), [Y, I] = w.useState(!1), W = Ze(), { zIndex: V = E.zIndex, sourceX: F, sourceY: j, targetX: $, targetY: O, sourcePosition: T, targetPosition: A } = He(w.useCallback((ue) => {
    const ce = ue.nodeLookup.get(E.source), se = ue.nodeLookup.get(E.target);
    if (!ce || !se)
      return Ov;
    const ve = DR({
      id: e,
      sourceNode: ce,
      targetNode: se,
      sourceHandle: E.sourceHandle || null,
      targetHandle: E.targetHandle || null,
      connectionMode: ue.connectionMode,
      onError: C
    }), Ee = CR({
      selected: E.selected,
      zIndex: E.zIndex,
      sourceNode: ce,
      targetNode: se,
      elevateOnSelect: ue.elevateEdgesOnSelect,
      zIndexMode: ue.zIndexMode
    });
    return {
      ...ve || Ov,
      zIndex: Ee
    };
  }, [E.source, E.target, E.sourceHandle, E.targetHandle, E.selected, E.zIndex, C]), lt), ee = w.useMemo(() => E.markerStart ? `url('#${Qp(E.markerStart, b)}')` : void 0, [E.markerStart, b]), ie = w.useMemo(() => E.markerEnd ? `url('#${Qp(E.markerEnd, b)}')` : void 0, [E.markerEnd, b]);
  if (E.hidden || F === null || j === null || $ === null || O === null)
    return null;
  const te = (ue) => {
    var Ee;
    const { addSelectedEdges: ce, unselectNodesAndEdges: se, multiSelectionActive: ve } = W.getState();
    H && (W.setState({ nodesSelectionActive: !1 }), E.selected && ve ? (se({ nodes: [], edges: [E] }), (Ee = X.current) == null || Ee.blur()) : ce([e])), s && s(ue, E);
  }, J = a ? (ue) => {
    a(ue, { ...E });
  } : void 0, le = c ? (ue) => {
    c(ue, { ...E });
  } : void 0, q = u ? (ue) => {
    u(ue, { ...E });
  } : void 0, oe = p ? (ue) => {
    p(ue, { ...E });
  } : void 0, K = f ? (ue) => {
    f(ue, { ...E });
  } : void 0, de = (ue) => {
    var ce;
    if (!N && Bb.includes(ue.key) && H) {
      const { unselectNodesAndEdges: se, addSelectedEdges: ve } = W.getState();
      ue.key === "Escape" ? ((ce = X.current) == null || ce.blur(), se({ edges: [E] })) : ve([e]);
    }
  };
  return g.jsx("svg", { style: { zIndex: V }, children: g.jsxs("g", { className: mt([
    "react-flow__edge",
    `react-flow__edge-${D}`,
    E.className,
    S,
    {
      selected: E.selected,
      animated: E.animated,
      inactive: !H && !s,
      updating: U,
      selectable: H
    }
  ]), onClick: te, onDoubleClick: J, onContextMenu: le, onMouseEnter: q, onMouseMove: oe, onMouseLeave: K, onKeyDown: z ? de : void 0, tabIndex: z ? 0 : void 0, role: E.ariaRole ?? (z ? "group" : "img"), "aria-roledescription": "edge", "data-id": e, "data-testid": `rf__edge-${e}`, "aria-label": E.ariaLabel === null ? void 0 : E.ariaLabel || `Edge from ${E.source} to ${E.target}`, "aria-describedby": z ? `${b2}-${b}` : void 0, ref: X, ...E.domAttributes, children: [!Y && g.jsx(R, { id: e, source: E.source, target: E.target, type: E.type, selected: E.selected, animated: E.animated, selectable: H, deletable: E.deletable ?? !0, label: E.label, labelStyle: E.labelStyle, labelShowBg: E.labelShowBg, labelBgStyle: E.labelBgStyle, labelBgPadding: E.labelBgPadding, labelBgBorderRadius: E.labelBgBorderRadius, sourceX: F, sourceY: j, targetX: $, targetY: O, sourcePosition: T, targetPosition: A, data: E.data, style: E.style, sourceHandleId: E.sourceHandle, targetHandleId: E.targetHandle, markerStart: ee, markerEnd: ie, pathOptions: "pathOptions" in E ? E.pathOptions : void 0, interactionWidth: E.interactionWidth }), L && g.jsx(Y3, { edge: E, isReconnectable: L, reconnectRadius: h, onReconnect: m, onReconnectStart: y, onReconnectEnd: v, sourceX: F, sourceY: j, targetX: $, targetY: O, sourcePosition: T, targetPosition: A, setUpdateHover: Q, setReconnecting: I })] }) });
}
var X3 = w.memo(G3);
const q3 = (e) => ({
  edgesFocusable: e.edgesFocusable,
  edgesReconnectable: e.edgesReconnectable,
  elementsSelectable: e.elementsSelectable,
  connectionMode: e.connectionMode,
  onError: e.onError
});
function K2({ defaultMarkerColor: e, onlyRenderVisibleElements: t, rfId: r, edgeTypes: i, noPanClassName: s, onReconnect: a, onEdgeContextMenu: c, onEdgeMouseEnter: u, onEdgeMouseMove: p, onEdgeMouseLeave: f, onEdgeClick: h, reconnectRadius: m, onEdgeDoubleClick: y, onReconnectStart: v, onReconnectEnd: b, disableKeyboardA11y: k }) {
  const { edgesFocusable: S, edgesReconnectable: C, elementsSelectable: N, onError: E } = He(q3, lt), M = T3(t);
  return g.jsxs("div", { className: "react-flow__edges", children: [g.jsx(L3, { defaultColor: e, rfId: r }), M.map((D) => g.jsx(X3, { id: D, edgesFocusable: S, edgesReconnectable: C, elementsSelectable: N, noPanClassName: s, onReconnect: a, onContextMenu: c, onMouseEnter: u, onMouseMove: p, onMouseLeave: f, onClick: h, reconnectRadius: m, onDoubleClick: y, onReconnectStart: v, onReconnectEnd: b, rfId: r, onError: E, edgeTypes: i, disableKeyboardA11y: k }, D))] });
}
K2.displayName = "EdgeRenderer";
const K3 = w.memo(K2), Fv = (e) => `translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;
function Q3({ children: e }) {
  const t = Ze(), r = w.useRef(null), [i] = w.useState(() => t.getState().transform);
  return N2(() => {
    let s = null;
    const a = () => {
      const c = t.getState().transform;
      s && c[0] === s[0] && c[1] === s[1] && c[2] === s[2] || (s = c, r.current && (r.current.style.transform = Fv(c)));
    };
    return a(), t.subscribe(a);
  }, [t]), g.jsx("div", { ref: r, className: "react-flow__viewport xyflow__viewport react-flow__container", style: { transform: Fv(i) }, children: e });
}
function Z3(e) {
  const t = Co(), r = w.useRef(!1);
  w.useEffect(() => {
    !r.current && t.viewportInitialized && e && (setTimeout(() => e(t), 1), r.current = !0);
  }, [e, t.viewportInitialized]);
}
const J3 = (e) => {
  var t;
  return (t = e.panZoom) == null ? void 0 : t.syncViewport;
};
function eI(e) {
  const t = He(J3), r = Ze();
  return w.useEffect(() => {
    e && (t == null || t(e), r.setState({ transform: [e.x, e.y, e.zoom] }));
  }, [e, t]), null;
}
function tI(e) {
  return e.connection.inProgress ? { ...e.connection, to: Xa(e.connection.to, e.transform) } : { ...e.connection };
}
function nI(e) {
  return tI;
}
function rI(e) {
  const t = nI();
  return He(t, lt);
}
const oI = (e) => ({
  nodesConnectable: e.nodesConnectable,
  isValid: e.connection.isValid,
  inProgress: e.connection.inProgress,
  width: e.width,
  height: e.height
});
function iI({ containerStyle: e, style: t, type: r, component: i }) {
  const { nodesConnectable: s, width: a, height: c, isValid: u, inProgress: p } = He(oI, lt);
  return !(a && s && p) ? null : g.jsx("svg", { style: e, width: a, height: c, className: "react-flow__connectionline react-flow__container", children: g.jsx("g", { className: mt(["react-flow__connection", e2(u)]), children: g.jsx(Q2, { style: t, type: r, CustomComponent: i, isValid: u }) }) });
}
const Q2 = ({ style: e, type: t = yo.Bezier, CustomComponent: r, isValid: i }) => {
  const { inProgress: s, from: a, fromNode: c, fromHandle: u, fromPosition: p, to: f, toNode: h, toHandle: m, toPosition: y, pointer: v } = rI();
  if (!s)
    return;
  if (r)
    return g.jsx(r, { connectionLineType: t, connectionLineStyle: e, fromNode: c, fromHandle: u, fromX: a.x, fromY: a.y, toX: f.x, toY: f.y, fromPosition: p, toPosition: y, connectionStatus: e2(i), toNode: h, toHandle: m, pointer: v });
  let b = "";
  const k = {
    sourceX: a.x,
    sourceY: a.y,
    sourcePosition: p,
    targetX: f.x,
    targetY: f.y,
    targetPosition: y
  };
  switch (t) {
    case yo.Bezier:
      [b] = qh(k);
      break;
    case yo.SimpleBezier:
      [b] = L2(k);
      break;
    case yo.Step:
      [b] = Kp({
        ...k,
        borderRadius: 0
      });
      break;
    case yo.SmoothStep:
      [b] = Kp(k);
      break;
    default:
      [b] = s2(k);
  }
  return g.jsx("path", { d: b, fill: "none", className: "react-flow__connection-path", style: e });
};
Q2.displayName = "ConnectionLine";
const sI = {};
function Hv(e = sI) {
  w.useRef(e), Ze(), w.useEffect(() => {
  }, [e]);
}
function aI() {
  Ze(), w.useRef(!1), w.useEffect(() => {
  }, []);
}
function Z2({ nodeTypes: e, edgeTypes: t, onInit: r, onNodeClick: i, onEdgeClick: s, onNodeDoubleClick: a, onEdgeDoubleClick: c, onNodeMouseEnter: u, onNodeMouseMove: p, onNodeMouseLeave: f, onNodeContextMenu: h, onSelectionContextMenu: m, onSelectionStart: y, onSelectionEnd: v, connectionLineType: b, connectionLineStyle: k, connectionLineComponent: S, connectionLineContainerStyle: C, selectionKeyCode: N, selectionOnDrag: E, selectionMode: M, multiSelectionKeyCode: D, panActivationKeyCode: R, zoomActivationKeyCode: z, deleteKeyCode: L, onlyRenderVisibleElements: H, elementsSelectable: X, defaultViewport: U, translateExtent: Q, minZoom: Y, maxZoom: I, preventScrolling: W, defaultMarkerColor: V, zoomOnScroll: F, zoomOnPinch: j, panOnScroll: $, panOnScrollSpeed: O, panOnScrollMode: T, zoomOnDoubleClick: A, panOnDrag: ee, autoPanOnSelection: ie, onPaneClick: te, onPaneMouseEnter: J, onPaneMouseMove: le, onPaneMouseLeave: q, onPaneScroll: oe, onPaneContextMenu: K, paneClickDistance: de, nodeClickDistance: ue, onEdgeContextMenu: ce, onEdgeMouseEnter: se, onEdgeMouseMove: ve, onEdgeMouseLeave: Ee, reconnectRadius: Ie, onReconnect: Je, onReconnectStart: Xe, onReconnectEnd: rt, noDragClassName: qe, noWheelClassName: St, noPanClassName: en, disableKeyboardA11y: tn, nodeExtent: At, rfId: Vt, viewport: zt, onViewportChange: Bt, nodesDraggable: Vr }) {
  return Hv(e), Hv(t), aI(), Z3(r), eI(zt), g.jsx(_3, { onPaneClick: te, onPaneMouseEnter: J, onPaneMouseMove: le, onPaneMouseLeave: q, onPaneContextMenu: K, onPaneScroll: oe, paneClickDistance: de, deleteKeyCode: L, selectionKeyCode: N, selectionOnDrag: E, selectionMode: M, onSelectionStart: y, onSelectionEnd: v, multiSelectionKeyCode: D, panActivationKeyCode: R, zoomActivationKeyCode: z, elementsSelectable: X, zoomOnScroll: F, zoomOnPinch: j, zoomOnDoubleClick: A, panOnScroll: $, panOnScrollSpeed: O, panOnScrollMode: T, panOnDrag: ee, autoPanOnSelection: ie, defaultViewport: U, translateExtent: Q, minZoom: Y, maxZoom: I, onSelectionContextMenu: m, preventScrolling: W, noDragClassName: qe, noWheelClassName: St, noPanClassName: en, disableKeyboardA11y: tn, onViewportChange: Bt, isControlledViewport: !!zt, children: g.jsxs(Q3, { children: [g.jsx(K3, { edgeTypes: t, onEdgeClick: s, onEdgeDoubleClick: c, onReconnect: Je, onReconnectStart: Xe, onReconnectEnd: rt, onlyRenderVisibleElements: H, onEdgeContextMenu: ce, onEdgeMouseEnter: se, onEdgeMouseMove: ve, onEdgeMouseLeave: Ee, reconnectRadius: Ie, defaultMarkerColor: V, noPanClassName: en, disableKeyboardA11y: tn, rfId: Vt }), g.jsx(iI, { style: k, type: b, component: S, containerStyle: C }), g.jsx("div", { className: "react-flow__edgelabel-renderer" }), g.jsx(I3, { nodeTypes: e, onNodeClick: i, onNodeDoubleClick: a, onNodeMouseEnter: u, onNodeMouseMove: p, onNodeMouseLeave: f, onNodeContextMenu: h, nodeClickDistance: ue, onlyRenderVisibleElements: H, noPanClassName: en, noDragClassName: qe, disableKeyboardA11y: tn, nodeExtent: At, rfId: Vt, nodesDraggable: Vr }), g.jsx("div", { className: "react-flow__viewport-portal" })] }) });
}
Z2.displayName = "GraphView";
const lI = w.memo(Z2), cI = Qb(), Vv = ({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, width: s, height: a, fitView: c, fitViewOptions: u, minZoom: p = 0.5, maxZoom: f = 2, nodeOrigin: h, nodeExtent: m, zIndexMode: y = "basic" } = {}) => {
  const v = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map(), C = i ?? t ?? [], N = r ?? e ?? [], E = h ?? [0, 0], M = m ?? ja;
  c2(k, S, C);
  const { nodesInitialized: D } = Zp(N, v, b, {
    nodeOrigin: E,
    nodeExtent: M,
    zIndexMode: y
  });
  let R = [0, 0, 1];
  if (c && s && a) {
    const z = Ya(v, {
      filter: (U) => !!((U.width || U.initialWidth) && (U.height || U.initialHeight))
    }), { x: L, y: H, zoom: X } = Gh(z, s, a, p, f, (u == null ? void 0 : u.padding) ?? 0.1);
    R = [L, H, X];
  }
  return {
    rfId: "1",
    width: s ?? 0,
    height: a ?? 0,
    transform: R,
    nodes: N,
    nodesInitialized: D,
    nodeLookup: v,
    parentLookup: b,
    edges: C,
    edgeLookup: S,
    connectionLookup: k,
    onNodesChange: null,
    onEdgesChange: null,
    hasDefaultNodes: r !== void 0,
    hasDefaultEdges: i !== void 0,
    panZoom: null,
    minZoom: p,
    maxZoom: f,
    translateExtent: ja,
    nodeExtent: M,
    nodesSelectionActive: !1,
    userSelectionActive: !1,
    userSelectionRect: null,
    connectionMode: vs.Strict,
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
    connection: { ...Ub },
    connectionClickStartHandle: null,
    connectOnClick: !0,
    ariaLiveMessage: "",
    autoPanOnConnect: !0,
    autoPanOnNodeDrag: !0,
    autoPanOnNodeFocus: !0,
    autoPanSpeed: 15,
    connectionRadius: 20,
    onError: cI,
    isValidConnection: void 0,
    onSelectionChangeHandlers: [],
    lib: "react",
    debug: !1,
    ariaLabelConfig: Wb,
    zIndexMode: y,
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
}, uI = ({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, width: s, height: a, fitView: c, fitViewOptions: u, minZoom: p, maxZoom: f, nodeOrigin: h, nodeExtent: m, zIndexMode: y }) => Cj((v, b) => {
  async function k() {
    const { nodeLookup: S, panZoom: C, fitViewOptions: N, fitViewResolver: E, width: M, height: D, minZoom: R, maxZoom: z } = b();
    C && (await vR({
      nodes: S,
      width: M,
      height: D,
      panZoom: C,
      minZoom: R,
      maxZoom: z
    }, N), E == null || E.resolve(!0), v({ fitViewResolver: null }));
  }
  return {
    ...Vv({
      nodes: e,
      edges: t,
      width: s,
      height: a,
      fitView: c,
      fitViewOptions: u,
      minZoom: p,
      maxZoom: f,
      nodeOrigin: h,
      nodeExtent: m,
      defaultNodes: r,
      defaultEdges: i,
      zIndexMode: y
    }),
    setNodes: (S) => {
      const { nodeLookup: C, parentLookup: N, nodeOrigin: E, nodeExtent: M, elevateNodesOnSelect: D, fitViewQueued: R, zIndexMode: z, nodesSelectionActive: L } = b(), { nodesInitialized: H, hasSelectedNodes: X } = Zp(S, C, N, {
        nodeOrigin: E,
        nodeExtent: M,
        elevateNodesOnSelect: D,
        checkEquality: !0,
        zIndexMode: z
      }), U = L && X;
      R && H ? (k(), v({
        nodes: S,
        nodesInitialized: H,
        fitViewQueued: !1,
        fitViewOptions: void 0,
        nodesSelectionActive: U
      })) : v({ nodes: S, nodesInitialized: H, nodesSelectionActive: U });
    },
    setEdges: (S) => {
      const { connectionLookup: C, edgeLookup: N } = b();
      c2(C, N, S), v({ edges: S });
    },
    setDefaultNodesAndEdges: (S, C) => {
      if (S) {
        const { setNodes: N } = b();
        N(S), v({ hasDefaultNodes: !0 });
      }
      if (C) {
        const { setEdges: N } = b();
        N(C), v({ hasDefaultEdges: !0 });
      }
    },
    /*
     * Every node gets registered at a ResizeObserver. Whenever a node
     * changes its dimensions, this function is called to measure the
     * new dimensions and update the nodes.
     */
    updateNodeInternals: (S) => {
      const { triggerNodeChanges: C, nodeLookup: N, parentLookup: E, domNode: M, nodeOrigin: D, nodeExtent: R, debug: z, fitViewQueued: L, zIndexMode: H } = b(), { changes: X, updatedInternals: U } = VR(S, N, E, M, D, R, H);
      U && (LR(N, E, { nodeOrigin: D, nodeExtent: R, zIndexMode: H }), L ? (k(), v({ fitViewQueued: !1, fitViewOptions: void 0 })) : v({}), (X == null ? void 0 : X.length) > 0 && (z && console.log("React Flow: trigger node changes", X), C == null || C(X)));
    },
    updateNodePositions: (S, C = !1) => {
      const N = [];
      let E = [];
      const { nodeLookup: M, triggerNodeChanges: D, connection: R, updateConnection: z, onNodesChangeMiddlewareMap: L } = b();
      for (const [H, X] of S) {
        const U = M.get(H), Q = !!(U != null && U.expandParent && (U != null && U.parentId) && (X != null && X.position)), Y = {
          id: H,
          type: "position",
          position: Q ? {
            x: Math.max(0, X.position.x),
            y: Math.max(0, X.position.y)
          } : X.position,
          dragging: C
        };
        if (U && R.inProgress && R.fromNode.id === U.id) {
          const I = ai(U, R.fromHandle, je.Left, !0);
          z({ ...R, from: I });
        }
        Q && U.parentId && N.push({
          id: H,
          parentId: U.parentId,
          rect: {
            ...X.internals.positionAbsolute,
            width: X.measured.width ?? 0,
            height: X.measured.height ?? 0
          }
        }), E.push(Y);
      }
      if (N.length > 0) {
        const { parentLookup: H, nodeOrigin: X } = b(), U = em(N, M, H, X);
        E.push(...U);
      }
      for (const H of L.values())
        E = H(E);
      D(E);
    },
    triggerNodeChanges: (S) => {
      const { onNodesChange: C, setNodes: N, nodes: E, hasDefaultNodes: M, debug: D } = b();
      if (S != null && S.length) {
        if (M) {
          const R = S2(S, E);
          N(R);
        }
        D && console.log("React Flow: trigger node changes", S), C == null || C(S);
      }
    },
    triggerEdgeChanges: (S) => {
      const { onEdgesChange: C, setEdges: N, edges: E, hasDefaultEdges: M, debug: D } = b();
      if (S != null && S.length) {
        if (M) {
          const R = C2(S, E);
          N(R);
        }
        D && console.log("React Flow: trigger edge changes", S), C == null || C(S);
      }
    },
    addSelectedNodes: (S) => {
      const { multiSelectionActive: C, edgeLookup: N, nodeLookup: E, triggerNodeChanges: M, triggerEdgeChanges: D } = b();
      if (C) {
        const R = S.map((z) => qo(z, !0));
        M(R);
        return;
      }
      M(os(E, /* @__PURE__ */ new Set([...S]))), D(os(N));
    },
    addSelectedEdges: (S) => {
      const { multiSelectionActive: C, edgeLookup: N, nodeLookup: E, triggerNodeChanges: M, triggerEdgeChanges: D } = b();
      if (C) {
        const R = S.map((z) => qo(z, !0));
        D(R);
        return;
      }
      D(os(N, /* @__PURE__ */ new Set([...S]))), M(os(E, /* @__PURE__ */ new Set()));
    },
    unselectNodesAndEdges: ({ nodes: S, edges: C } = {}) => {
      const { edges: N, nodes: E, nodeLookup: M, triggerNodeChanges: D, triggerEdgeChanges: R } = b(), z = S || E, L = C || N, H = [];
      for (const U of z)
        U.selected && H.push(qo(U.id, !1));
      const X = [];
      for (const U of L)
        U.selected && X.push(qo(U.id, !1));
      D(H), R(X);
    },
    setMinZoom: (S) => {
      const { panZoom: C, maxZoom: N } = b();
      C == null || C.setScaleExtent([S, N]), v({ minZoom: S });
    },
    setMaxZoom: (S) => {
      const { panZoom: C, minZoom: N } = b();
      C == null || C.setScaleExtent([N, S]), v({ maxZoom: S });
    },
    setTranslateExtent: (S) => {
      var C;
      (C = b().panZoom) == null || C.setTranslateExtent(S), v({ translateExtent: S });
    },
    resetSelectedElements: () => {
      const { edges: S, nodes: C, triggerNodeChanges: N, triggerEdgeChanges: E, elementsSelectable: M } = b();
      if (!M)
        return;
      const D = C.reduce((z, L) => L.selected ? [...z, qo(L.id, !1)] : z, []), R = S.reduce((z, L) => L.selected ? [...z, qo(L.id, !1)] : z, []);
      N(D), E(R);
    },
    setNodeExtent: (S) => {
      const { nodes: C, nodeLookup: N, parentLookup: E, nodeOrigin: M, elevateNodesOnSelect: D, nodeExtent: R, zIndexMode: z } = b();
      S[0][0] === R[0][0] && S[0][1] === R[0][1] && S[1][0] === R[1][0] && S[1][1] === R[1][1] || (Zp(C, N, E, {
        nodeOrigin: M,
        nodeExtent: S,
        elevateNodesOnSelect: D,
        checkEquality: !1,
        zIndexMode: z
      }), v({ nodeExtent: S }));
    },
    panBy: (S) => {
      const { transform: C, width: N, height: E, panZoom: M, translateExtent: D } = b();
      return BR({ delta: S, panZoom: M, transform: C, translateExtent: D, width: N, height: E });
    },
    setCenter: async (S, C, N) => {
      const { width: E, height: M, maxZoom: D, panZoom: R } = b();
      if (!R)
        return !1;
      const z = typeof (N == null ? void 0 : N.zoom) < "u" ? N.zoom : D;
      return await R.setViewport({
        x: E / 2 - S * z,
        y: M / 2 - C * z,
        zoom: z
      }, { duration: N == null ? void 0 : N.duration, ease: N == null ? void 0 : N.ease, interpolate: N == null ? void 0 : N.interpolate }), !0;
    },
    cancelConnection: () => {
      v({
        connection: { ...Ub }
      });
    },
    updateConnection: (S) => {
      v({ connection: S });
    },
    reset: () => v({ ...Vv() })
  };
}, Object.is);
function J2({ initialNodes: e, initialEdges: t, defaultNodes: r, defaultEdges: i, initialWidth: s, initialHeight: a, initialMinZoom: c, initialMaxZoom: u, initialFitViewOptions: p, fitView: f, nodeOrigin: h, nodeExtent: m, zIndexMode: y, children: v }) {
  const [b] = w.useState(() => uI({
    nodes: e,
    edges: t,
    defaultNodes: r,
    defaultEdges: i,
    width: s,
    height: a,
    fitView: f,
    minZoom: c,
    maxZoom: u,
    fitViewOptions: p,
    nodeOrigin: h,
    nodeExtent: m,
    zIndexMode: y
  }));
  return g.jsx(Ej, { value: b, children: g.jsx(qj, { children: g.jsx(u3, { children: v }) }) });
}
function dI({ children: e, nodes: t, edges: r, defaultNodes: i, defaultEdges: s, width: a, height: c, fitView: u, fitViewOptions: p, minZoom: f, maxZoom: h, nodeOrigin: m, nodeExtent: y, zIndexMode: v }) {
  return w.useContext(Ru) ? g.jsx(g.Fragment, { children: e }) : g.jsx(J2, { initialNodes: t, initialEdges: r, defaultNodes: i, defaultEdges: s, initialWidth: a, initialHeight: c, fitView: u, initialFitViewOptions: p, initialMinZoom: f, initialMaxZoom: h, nodeOrigin: m, nodeExtent: y, zIndexMode: v, children: e });
}
const fI = {
  width: "100%",
  height: "100%",
  overflow: "hidden",
  position: "relative",
  zIndex: 0
};
function pI({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, className: s, nodeTypes: a, edgeTypes: c, onNodeClick: u, onEdgeClick: p, onInit: f, onMove: h, onMoveStart: m, onMoveEnd: y, onConnect: v, onConnectStart: b, onConnectEnd: k, onClickConnectStart: S, onClickConnectEnd: C, onNodeMouseEnter: N, onNodeMouseMove: E, onNodeMouseLeave: M, onNodeContextMenu: D, onNodeDoubleClick: R, onNodeDragStart: z, onNodeDrag: L, onNodeDragStop: H, onNodesDelete: X, onEdgesDelete: U, onDelete: Q, onSelectionChange: Y, onSelectionDragStart: I, onSelectionDrag: W, onSelectionDragStop: V, onSelectionContextMenu: F, onSelectionStart: j, onSelectionEnd: $, onBeforeDelete: O, connectionMode: T, connectionLineType: A = yo.Bezier, connectionLineStyle: ee, connectionLineComponent: ie, connectionLineContainerStyle: te, deleteKeyCode: J = "Backspace", selectionKeyCode: le = "Shift", selectionOnDrag: q = !1, selectionMode: oe = Ia.Full, panActivationKeyCode: K = "Space", multiSelectionKeyCode: de = Da() ? "Meta" : "Control", zoomActivationKeyCode: ue = Da() ? "Meta" : "Control", snapToGrid: ce, snapGrid: se, onlyRenderVisibleElements: ve = !1, selectNodesOnDrag: Ee, nodesDraggable: Ie, autoPanOnNodeFocus: Je, nodesConnectable: Xe, nodesFocusable: rt, nodeOrigin: qe = k2, edgesFocusable: St, edgesReconnectable: en, elementsSelectable: tn = !0, defaultViewport: At = $j, minZoom: Vt = 0.5, maxZoom: zt = 2, translateExtent: Bt = ja, preventScrolling: Vr = !0, nodeExtent: Rn, defaultMarkerColor: hr = "#b1b1b7", zoomOnScroll: Ro = !0, zoomOnPinch: xi = !0, panOnScroll: jo = !1, panOnScrollSpeed: mr = 0.5, panOnScrollMode: jn = ei.Free, zoomOnDoubleClick: Br = !0, panOnDrag: Wr = !0, onPaneClick: Ur, onPaneMouseEnter: fe, onPaneMouseMove: xe, onPaneMouseLeave: we, onPaneScroll: Pe, onPaneContextMenu: ze, paneClickDistance: Ue = 1, nodeClickDistance: nn = 0, children: yn, onReconnect: rn, onReconnectStart: In, onReconnectEnd: on, onEdgeContextMenu: jt, onEdgeDoubleClick: Yt, onEdgeMouseEnter: wi, onEdgeMouseMove: gt, onEdgeMouseLeave: Yr, reconnectRadius: bi = 10, onNodesChange: js, onEdgesChange: rd, noDragClassName: od = "nodrag", noWheelClassName: id = "nowheel", noPanClassName: Qn = "nopan", fitView: Is, fitViewOptions: Ts, connectOnClick: sd, attributionPosition: ll, proOptions: cl, defaultEdgeOptions: ul, elevateNodesOnSelect: dl = !0, elevateEdgesOnSelect: ad = !1, disableKeyboardA11y: fl = !1, autoPanOnConnect: it, autoPanOnNodeDrag: ld, autoPanOnSelection: Ds = !0, autoPanSpeed: pl, connectionRadius: ki, isValidConnection: cd, onError: hl, style: _i, id: sn, nodeDragThreshold: ud, connectionDragThreshold: an, viewport: dd, onViewportChange: fd, width: pd, height: Si, colorMode: Ci = "light", debug: Io, onScroll: gr, ariaLabelConfig: hd, zIndexMode: ml = "basic", ...As }, gl) {
  const To = sn || "1", Do = Bj(Ci), md = w.useCallback((Ei) => {
    Ei.currentTarget.scrollTo({ top: 0, left: 0, behavior: "instant" }), gr == null || gr(Ei);
  }, [gr]);
  return g.jsx("div", { "data-testid": "rf__wrapper", ...As, onScroll: md, style: { ..._i, ...fI }, ref: gl, className: mt(["react-flow", s, Do]), id: sn, role: "application", children: g.jsxs(dI, { nodes: e, edges: t, width: pd, height: Si, fitView: Is, fitViewOptions: Ts, minZoom: Vt, maxZoom: zt, nodeOrigin: qe, nodeExtent: Rn, zIndexMode: ml, children: [g.jsx(Vj, { nodes: e, edges: t, defaultNodes: r, defaultEdges: i, onConnect: v, onConnectStart: b, onConnectEnd: k, onClickConnectStart: S, onClickConnectEnd: C, nodesDraggable: Ie, autoPanOnNodeFocus: Je, nodesConnectable: Xe, nodesFocusable: rt, edgesFocusable: St, edgesReconnectable: en, elementsSelectable: tn, elevateNodesOnSelect: dl, elevateEdgesOnSelect: ad, minZoom: Vt, maxZoom: zt, nodeExtent: Rn, onNodesChange: js, onEdgesChange: rd, snapToGrid: ce, snapGrid: se, connectionMode: T, translateExtent: Bt, connectOnClick: sd, defaultEdgeOptions: ul, fitView: Is, fitViewOptions: Ts, onNodesDelete: X, onEdgesDelete: U, onDelete: Q, onNodeDragStart: z, onNodeDrag: L, onNodeDragStop: H, onSelectionDrag: W, onSelectionDragStart: I, onSelectionDragStop: V, onMove: h, onMoveStart: m, onMoveEnd: y, noPanClassName: Qn, nodeOrigin: qe, rfId: To, autoPanOnConnect: it, autoPanOnNodeDrag: ld, autoPanSpeed: pl, onError: hl, connectionRadius: ki, isValidConnection: cd, selectNodesOnDrag: Ee, nodeDragThreshold: ud, connectionDragThreshold: an, onBeforeDelete: O, debug: Io, ariaLabelConfig: hd, zIndexMode: ml }), g.jsx(lI, { onInit: f, onNodeClick: u, onEdgeClick: p, onNodeMouseEnter: N, onNodeMouseMove: E, onNodeMouseLeave: M, onNodeContextMenu: D, onNodeDoubleClick: R, nodeTypes: a, edgeTypes: c, connectionLineType: A, connectionLineStyle: ee, connectionLineComponent: ie, connectionLineContainerStyle: te, selectionKeyCode: le, selectionOnDrag: q, selectionMode: oe, deleteKeyCode: J, multiSelectionKeyCode: de, panActivationKeyCode: K, zoomActivationKeyCode: ue, onlyRenderVisibleElements: ve, defaultViewport: At, translateExtent: Bt, minZoom: Vt, maxZoom: zt, preventScrolling: Vr, zoomOnScroll: Ro, zoomOnPinch: xi, zoomOnDoubleClick: Br, panOnScroll: jo, panOnScrollSpeed: mr, panOnScrollMode: jn, panOnDrag: Wr, autoPanOnSelection: Ds, onPaneClick: Ur, onPaneMouseEnter: fe, onPaneMouseMove: xe, onPaneMouseLeave: we, onPaneScroll: Pe, onPaneContextMenu: ze, paneClickDistance: Ue, nodeClickDistance: nn, onSelectionContextMenu: F, onSelectionStart: j, onSelectionEnd: $, onReconnect: rn, onReconnectStart: In, onReconnectEnd: on, onEdgeContextMenu: jt, onEdgeDoubleClick: Yt, onEdgeMouseEnter: wi, onEdgeMouseMove: gt, onEdgeMouseLeave: Yr, reconnectRadius: bi, defaultMarkerColor: hr, noDragClassName: od, noWheelClassName: id, noPanClassName: Qn, rfId: To, disableKeyboardA11y: fl, nodeExtent: Rn, viewport: dd, onViewportChange: fd, nodesDraggable: Ie }), g.jsx(Lj, { onSelectionChange: Y }), yn, g.jsx(Tj, { proOptions: cl, position: ll }), g.jsx(Ij, { rfId: To, disableKeyboardA11y: fl })] }) });
}
var hI = M2(pI);
const mI = (e) => {
  var t;
  return (t = e.domNode) == null ? void 0 : t.querySelector(".react-flow__edgelabel-renderer");
};
function gI({ children: e }) {
  const t = He(mI);
  return t ? Ss.createPortal(e, t) : null;
}
function yI() {
  const e = Ze();
  return w.useCallback((t) => {
    const { domNode: r, updateNodeInternals: i } = e.getState(), s = Array.isArray(t) ? t : [t], a = /* @__PURE__ */ new Map();
    s.forEach((c) => {
      const u = r == null ? void 0 : r.querySelector(`.react-flow__node[data-id="${c}"]`);
      u && a.set(c, { id: c, nodeElement: u, force: !0 });
    }), requestAnimationFrame(() => i(a, { triggerFitView: !1 }));
  }, []);
}
function vI(e) {
  const [t, r] = w.useState(e), i = w.useCallback((s) => r((a) => S2(s, a)), []);
  return [t, r, i];
}
function xI(e) {
  const [t, r] = w.useState(e), i = w.useCallback((s) => r((a) => C2(s, a)), []);
  return [t, r, i];
}
function wI({ dimensions: e, lineWidth: t, variant: r, className: i }) {
  return g.jsx("path", { strokeWidth: t, d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`, className: mt(["react-flow__background-pattern", r, i]) });
}
function bI({ radius: e, className: t }) {
  return g.jsx("circle", { cx: e, cy: e, r: e, className: mt(["react-flow__background-pattern", "dots", t]) });
}
var jr;
(function(e) {
  e.Lines = "lines", e.Dots = "dots", e.Cross = "cross";
})(jr || (jr = {}));
const kI = {
  [jr.Dots]: 1,
  [jr.Lines]: 1,
  [jr.Cross]: 6
}, _I = (e) => ({ transform: e.transform, patternId: `pattern-${e.rfId}` });
function ek({
  id: e,
  variant: t = jr.Dots,
  // only used for dots and cross
  gap: r = 20,
  // only used for lines and cross
  size: i,
  lineWidth: s = 1,
  offset: a = 0,
  color: c,
  bgColor: u,
  style: p,
  className: f,
  patternClassName: h
}) {
  const m = w.useRef(null), { transform: y, patternId: v } = He(_I, lt), b = i || kI[t], k = t === jr.Dots, S = t === jr.Cross, C = Array.isArray(r) ? r : [r, r], N = [C[0] * y[2] || 1, C[1] * y[2] || 1], E = b * y[2], M = Array.isArray(a) ? a : [a, a], D = S ? [E, E] : N, R = [
    M[0] * y[2] + D[0] / 2,
    M[1] * y[2] + D[1] / 2
  ], z = `${v}${e || ""}`;
  return g.jsxs("svg", { className: mt(["react-flow__background", f]), style: {
    ...p,
    ...Iu,
    "--xy-background-color-props": u,
    "--xy-background-pattern-color-props": c
  }, ref: m, "data-testid": "rf__background", children: [g.jsx("pattern", { id: z, x: y[0] % N[0], y: y[1] % N[1], width: N[0], height: N[1], patternUnits: "userSpaceOnUse", patternTransform: `translate(-${R[0]},-${R[1]})`, children: k ? g.jsx(bI, { radius: E / 2, className: h }) : g.jsx(wI, { dimensions: D, lineWidth: s, variant: t, className: h }) }), g.jsx("rect", { x: "0", y: "0", width: "100%", height: "100%", fill: `url(#${z})` })] });
}
ek.displayName = "Background";
const SI = w.memo(ek);
function CI() {
  return g.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 32", children: g.jsx("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }) });
}
function EI() {
  return g.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 5", children: g.jsx("path", { d: "M0 0h32v4.2H0z" }) });
}
function MI() {
  return g.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 30", children: g.jsx("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }) });
}
function NI() {
  return g.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: g.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }) });
}
function PI() {
  return g.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: g.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z" }) });
}
function Mc({ children: e, className: t, ...r }) {
  return g.jsx("button", { type: "button", className: mt(["react-flow__controls-button", t]), ...r, children: e });
}
const RI = (e) => ({
  isInteractive: e.nodesDraggable || e.nodesConnectable || e.elementsSelectable,
  minZoomReached: e.transform[2] <= e.minZoom,
  maxZoomReached: e.transform[2] >= e.maxZoom,
  ariaLabelConfig: e.ariaLabelConfig
});
function tk({ style: e, showZoom: t = !0, showFitView: r = !0, showInteractive: i = !0, fitViewOptions: s, onZoomIn: a, onZoomOut: c, onFitView: u, onInteractiveChange: p, className: f, children: h, position: m = "bottom-left", orientation: y = "vertical", "aria-label": v }) {
  const b = Ze(), { isInteractive: k, minZoomReached: S, maxZoomReached: C, ariaLabelConfig: N } = He(RI, lt), { zoomIn: E, zoomOut: M, fitView: D } = Co(), R = () => {
    E(), a == null || a();
  }, z = () => {
    M(), c == null || c();
  }, L = () => {
    D(s), u == null || u();
  }, H = () => {
    b.setState({
      nodesDraggable: !k,
      nodesConnectable: !k,
      elementsSelectable: !k
    }), p == null || p(!k);
  }, X = y === "horizontal" ? "horizontal" : "vertical";
  return g.jsxs(ju, { className: mt(["react-flow__controls", X, f]), position: m, style: e, "data-testid": "rf__controls", "aria-label": v ?? N["controls.ariaLabel"], children: [t && g.jsxs(g.Fragment, { children: [g.jsx(Mc, { onClick: R, className: "react-flow__controls-zoomin", title: N["controls.zoomIn.ariaLabel"], "aria-label": N["controls.zoomIn.ariaLabel"], disabled: C, children: g.jsx(CI, {}) }), g.jsx(Mc, { onClick: z, className: "react-flow__controls-zoomout", title: N["controls.zoomOut.ariaLabel"], "aria-label": N["controls.zoomOut.ariaLabel"], disabled: S, children: g.jsx(EI, {}) })] }), r && g.jsx(Mc, { className: "react-flow__controls-fitview", onClick: L, title: N["controls.fitView.ariaLabel"], "aria-label": N["controls.fitView.ariaLabel"], children: g.jsx(MI, {}) }), i && g.jsx(Mc, { className: "react-flow__controls-interactive", onClick: H, title: N["controls.interactive.ariaLabel"], "aria-label": N["controls.interactive.ariaLabel"], children: k ? g.jsx(PI, {}) : g.jsx(NI, {}) }), h] });
}
tk.displayName = "Controls";
const jI = w.memo(tk);
function II({ id: e, x: t, y: r, width: i, height: s, style: a, color: c, strokeColor: u, strokeWidth: p, className: f, borderRadius: h, shapeRendering: m, selected: y, onClick: v }) {
  const { background: b, backgroundColor: k } = a || {}, S = c || b || k;
  return g.jsx("rect", { className: mt(["react-flow__minimap-node", { selected: y }, f]), x: t, y: r, rx: h, ry: h, width: i, height: s, style: {
    fill: S,
    stroke: u,
    strokeWidth: p
  }, shapeRendering: m, onClick: v ? (C) => v(C, e) : void 0 });
}
const TI = w.memo(II), DI = (e) => e.nodes.map((t) => t.id), gp = (e) => e instanceof Function ? e : () => e;
function AI({
  nodeStrokeColor: e,
  nodeColor: t,
  nodeClassName: r = "",
  nodeBorderRadius: i = 5,
  nodeStrokeWidth: s,
  /*
   * We need to rename the prop to be `CapitalCase` so that JSX will render it as
   * a component properly.
   */
  nodeComponent: a = TI,
  onClick: c
}) {
  const u = He(DI, lt), p = gp(t), f = gp(e), h = gp(r), m = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision";
  return g.jsx(g.Fragment, { children: u.map((y) => (
    /*
     * The split of responsibilities between MiniMapNodes and
     * NodeComponentWrapper may appear weird. However, it’s designed to
     * minimize the cost of updates when individual nodes change.
     *
     * For more details, see a similar commit in `NodeRenderer/index.tsx`.
     */
    g.jsx(OI, { id: y, nodeColorFunc: p, nodeStrokeColorFunc: f, nodeClassNameFunc: h, nodeBorderRadius: i, nodeStrokeWidth: s, NodeComponent: a, onClick: c, shapeRendering: m }, y)
  )) });
}
function zI({ id: e, nodeColorFunc: t, nodeStrokeColorFunc: r, nodeClassNameFunc: i, nodeBorderRadius: s, nodeStrokeWidth: a, shapeRendering: c, NodeComponent: u, onClick: p }) {
  const { node: f, x: h, y: m, width: y, height: v } = He((b) => {
    const k = b.nodeLookup.get(e);
    if (!k)
      return { node: void 0, x: 0, y: 0, width: 0, height: 0 };
    const S = k.internals.userNode, { x: C, y: N } = k.internals.positionAbsolute, { width: E, height: M } = Kn(S);
    return {
      node: S,
      x: C,
      y: N,
      width: E,
      height: M
    };
  }, lt);
  return !f || f.hidden || !Zb(f) ? null : g.jsx(u, { x: h, y: m, width: y, height: v, style: f.style, selected: !!f.selected, className: i(f), color: t(f), borderRadius: s, strokeColor: r(f), strokeWidth: a, shapeRendering: c, onClick: p, id: f.id });
}
const OI = w.memo(zI);
var LI = w.memo(AI);
const $I = 200, FI = 150, HI = (e) => !e.hidden, VI = (e) => {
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
    boundingRect: r ? qb(Ya(e.nodeLookup, { filter: HI }), t) : t,
    rfId: e.rfId,
    panZoom: e.panZoom,
    translateExtent: e.translateExtent,
    flowWidth: e.width,
    flowHeight: e.height,
    ariaLabelConfig: e.ariaLabelConfig
  };
}, Bv = (e, t) => e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height, BI = (e, t) => Bv(e.viewBB, t.viewBB) && Bv(e.boundingRect, t.boundingRect) && e.rfId === t.rfId && e.panZoom === t.panZoom && e.translateExtent === t.translateExtent && e.flowWidth === t.flowWidth && e.flowHeight === t.flowHeight && e.ariaLabelConfig === t.ariaLabelConfig, WI = "react-flow__minimap-desc";
function nk({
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
  bgColor: p,
  maskColor: f,
  maskStrokeColor: h,
  maskStrokeWidth: m,
  position: y = "bottom-right",
  onClick: v,
  onNodeClick: b,
  pannable: k = !1,
  zoomable: S = !1,
  ariaLabel: C,
  inversePan: N,
  zoomStep: E = 1,
  offsetScale: M = 5
}) {
  const D = Ze(), R = w.useRef(null), { boundingRect: z, panZoom: L, viewBB: H, rfId: X, translateExtent: U, flowWidth: Q, flowHeight: Y, ariaLabelConfig: I } = He(VI, BI), W = (e == null ? void 0 : e.width) ?? $I, V = (e == null ? void 0 : e.height) ?? FI, F = z.width / W, j = z.height / V, $ = Math.max(F, j), O = $ * W, T = $ * V, A = M * $, ee = z.x - (O - z.width) / 2 - A, ie = z.y - (T - z.height) / 2 - A, te = O + A * 2, J = T + A * 2, le = `${WI}-${X}`, q = w.useRef(0), oe = w.useRef();
  q.current = $, w.useEffect(() => {
    const se = D.getState().panZoom;
    if (R.current && se)
      return oe.current = ZR({
        domNode: R.current,
        panZoom: se,
        getTransform: () => D.getState().transform,
        getViewScale: () => q.current
      }), () => {
        var ve;
        (ve = oe.current) == null || ve.destroy();
      };
  }, [L]), w.useEffect(() => {
    var se;
    (se = oe.current) == null || se.update({
      translateExtent: U,
      width: Q,
      height: Y,
      inversePan: N,
      pannable: k,
      zoomStep: E,
      zoomable: S
    });
  }, [k, S, N, E, U, Q, Y]);
  const K = v ? (se) => {
    var Ie;
    const [ve, Ee] = ((Ie = oe.current) == null ? void 0 : Ie.pointer(se)) || [0, 0];
    v(se, { x: ve, y: Ee });
  } : void 0, de = w.useCallback((se, ve) => {
    const Ee = D.getState().nodeLookup.get(ve).internals.userNode;
    b == null || b(se, Ee);
  }, [b]), ue = b ? de : void 0, ce = C ?? I["minimap.ariaLabel"];
  return g.jsx(ju, { position: y, style: {
    ...e,
    "--xy-minimap-background-color-props": typeof p == "string" ? p : void 0,
    "--xy-minimap-mask-background-color-props": typeof f == "string" ? f : void 0,
    "--xy-minimap-mask-stroke-color-props": typeof h == "string" ? h : void 0,
    "--xy-minimap-mask-stroke-width-props": typeof m == "number" ? m * $ : void 0,
    "--xy-minimap-node-background-color-props": typeof i == "string" ? i : void 0,
    "--xy-minimap-node-stroke-color-props": typeof r == "string" ? r : void 0,
    "--xy-minimap-node-stroke-width-props": typeof c == "number" ? c : void 0
  }, className: mt(["react-flow__minimap", t]), "data-testid": "rf__minimap", children: g.jsxs("svg", { width: W, height: V, viewBox: `${ee} ${ie} ${te} ${J}`, className: "react-flow__minimap-svg", role: "img", "aria-labelledby": le, ref: R, onClick: K, children: [ce && g.jsx("title", { id: le, children: ce }), g.jsx(LI, { onClick: ue, nodeColor: i, nodeStrokeColor: r, nodeBorderRadius: a, nodeClassName: s, nodeStrokeWidth: c, nodeComponent: u }), g.jsx("path", { className: "react-flow__minimap-mask", d: `M${ee - A},${ie - A}h${te + A * 2}v${J + A * 2}h${-te - A * 2}z
        M${H.x},${H.y}h${H.width}v${H.height}h${-H.width}z`, fillRule: "evenodd", pointerEvents: "none" })] }) });
}
nk.displayName = "MiniMap";
const UI = w.memo(nk), YI = (e) => (t) => e ? `${Math.max(1 / t.transform[2], 1)}` : void 0, GI = {
  [li.Line]: "right",
  [li.Handle]: "bottom-right"
};
function XI({ nodeId: e, position: t, variant: r = li.Handle, className: i, style: s = void 0, children: a, color: c, minWidth: u = 10, minHeight: p = 10, maxWidth: f = Number.MAX_VALUE, maxHeight: h = Number.MAX_VALUE, keepAspectRatio: m = !1, resizeDirection: y, autoScale: v = !0, shouldResize: b, onResizeStart: k, onResize: S, onResizeEnd: C }) {
  const N = I2(), E = typeof e == "string" ? e : N, M = Ze(), D = w.useRef(null), R = r === li.Handle, z = He(w.useCallback(YI(R && v), [R, v]), lt), L = w.useRef(null), H = t ?? GI[r];
  w.useEffect(() => {
    if (!(!D.current || !E))
      return L.current || (L.current = pj({
        domNode: D.current,
        nodeId: E,
        getStoreItems: () => {
          const { nodeLookup: U, transform: Q, snapGrid: Y, snapToGrid: I, nodeOrigin: W, domNode: V } = M.getState();
          return {
            nodeLookup: U,
            transform: Q,
            snapGrid: Y,
            snapToGrid: I,
            nodeOrigin: W,
            paneDomNode: V
          };
        },
        onChange: (U, Q) => {
          const { triggerNodeChanges: Y, nodeLookup: I, parentLookup: W, nodeOrigin: V } = M.getState(), F = [], j = { x: U.x, y: U.y }, $ = I.get(E);
          if ($ && $.expandParent && $.parentId) {
            const O = $.origin ?? V, T = U.width ?? $.measured.width ?? 0, A = U.height ?? $.measured.height ?? 0, ee = {
              id: $.id,
              parentId: $.parentId,
              rect: {
                width: T,
                height: A,
                ...Jb({
                  x: U.x ?? $.position.x,
                  y: U.y ?? $.position.y
                }, { width: T, height: A }, $.parentId, I, O)
              }
            }, ie = em([ee], I, W, V);
            F.push(...ie), j.x = U.x ? Math.max(O[0] * T, U.x) : void 0, j.y = U.y ? Math.max(O[1] * A, U.y) : void 0;
          }
          if (j.x !== void 0 && j.y !== void 0) {
            const O = {
              id: E,
              type: "position",
              position: { ...j }
            };
            F.push(O);
          }
          if (U.width !== void 0 && U.height !== void 0) {
            const T = {
              id: E,
              type: "dimensions",
              resizing: !0,
              setAttributes: y ? y === "horizontal" ? "width" : "height" : !0,
              dimensions: {
                width: U.width,
                height: U.height
              }
            };
            F.push(T);
          }
          for (const O of Q) {
            const T = {
              ...O,
              type: "position"
            };
            F.push(T);
          }
          Y(F);
        },
        onEnd: ({ width: U, height: Q }) => {
          const Y = {
            id: E,
            type: "dimensions",
            resizing: !1,
            dimensions: {
              width: U,
              height: Q
            }
          };
          M.getState().triggerNodeChanges([Y]);
        }
      })), L.current.update({
        controlPosition: H,
        boundaries: {
          minWidth: u,
          minHeight: p,
          maxWidth: f,
          maxHeight: h
        },
        keepAspectRatio: m,
        resizeDirection: y,
        onResizeStart: k,
        onResize: S,
        onResizeEnd: C,
        shouldResize: b
      }), () => {
        var U;
        (U = L.current) == null || U.destroy();
      };
  }, [
    H,
    u,
    p,
    f,
    h,
    m,
    k,
    S,
    C,
    b
  ]);
  const X = H.split("-");
  return g.jsx("div", { className: mt(["react-flow__resize-control", "nodrag", ...X, r, i]), ref: D, style: {
    ...s,
    scale: z,
    ...c && { [R ? "backgroundColor" : "borderColor"]: c }
  }, children: a });
}
const Wv = w.memo(XI);
function qI({ nodeId: e, isVisible: t = !0, handleClassName: r, handleStyle: i, lineClassName: s, lineStyle: a, color: c, minWidth: u = 10, minHeight: p = 10, maxWidth: f = Number.MAX_VALUE, maxHeight: h = Number.MAX_VALUE, keepAspectRatio: m = !1, autoScale: y = !0, shouldResize: v, onResizeStart: b, onResize: k, onResizeEnd: S }) {
  return t ? g.jsxs(g.Fragment, { children: [lj.map((C) => g.jsx(Wv, { className: s, style: a, nodeId: e, position: C, variant: li.Line, color: c, minWidth: u, minHeight: p, maxWidth: f, maxHeight: h, onResizeStart: b, keepAspectRatio: m, autoScale: y, shouldResize: v, onResize: k, onResizeEnd: S }, C)), aj.map((C) => g.jsx(Wv, { className: r, style: i, nodeId: e, position: C, color: c, minWidth: u, minHeight: p, maxWidth: f, maxHeight: h, onResizeStart: b, keepAspectRatio: m, autoScale: y, shouldResize: v, onResize: k, onResizeEnd: S }, C))] }) : null;
}
function rk(e) {
  var t, r, i = "";
  if (typeof e == "string" || typeof e == "number") i += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = rk(e[t])) && (i && (i += " "), i += r);
  } else for (r in e) e[r] && (i && (i += " "), i += r);
  return i;
}
function ok() {
  for (var e, t, r = 0, i = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = rk(e)) && (i && (i += " "), i += t);
  return i;
}
const KI = (e, t) => {
  const r = new Array(e.length + t.length);
  for (let i = 0; i < e.length; i++)
    r[i] = e[i];
  for (let i = 0; i < t.length; i++)
    r[e.length + i] = t[i];
  return r;
}, QI = (e, t) => ({
  classGroupId: e,
  validator: t
}), ik = (e = /* @__PURE__ */ new Map(), t = null, r) => ({
  nextPart: e,
  validators: t,
  classGroupId: r
}), du = "-", Uv = [], ZI = "arbitrary..", JI = (e) => {
  const t = tT(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: i
  } = e;
  return {
    getClassGroupId: (c) => {
      if (c.startsWith("[") && c.endsWith("]"))
        return eT(c);
      const u = c.split(du), p = u[0] === "" && u.length > 1 ? 1 : 0;
      return sk(u, p, t);
    },
    getConflictingClassGroupIds: (c, u) => {
      if (u) {
        const p = i[c], f = r[c];
        return p ? f ? KI(f, p) : p : f || Uv;
      }
      return r[c] || Uv;
    }
  };
}, sk = (e, t, r) => {
  if (e.length - t === 0)
    return r.classGroupId;
  const s = e[t], a = r.nextPart.get(s);
  if (a) {
    const f = sk(e, t + 1, a);
    if (f) return f;
  }
  const c = r.validators;
  if (c === null)
    return;
  const u = t === 0 ? e.join(du) : e.slice(t).join(du), p = c.length;
  for (let f = 0; f < p; f++) {
    const h = c[f];
    if (h.validator(u))
      return h.classGroupId;
  }
}, eT = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const t = e.slice(1, -1), r = t.indexOf(":"), i = t.slice(0, r);
  return i ? ZI + i : void 0;
})(), tT = (e) => {
  const {
    theme: t,
    classGroups: r
  } = e;
  return nT(r, t);
}, nT = (e, t) => {
  const r = ik();
  for (const i in e) {
    const s = e[i];
    nm(s, r, i, t);
  }
  return r;
}, nm = (e, t, r, i) => {
  const s = e.length;
  for (let a = 0; a < s; a++) {
    const c = e[a];
    rT(c, t, r, i);
  }
}, rT = (e, t, r, i) => {
  if (typeof e == "string") {
    oT(e, t, r);
    return;
  }
  if (typeof e == "function") {
    iT(e, t, r, i);
    return;
  }
  sT(e, t, r, i);
}, oT = (e, t, r) => {
  const i = e === "" ? t : ak(t, e);
  i.classGroupId = r;
}, iT = (e, t, r, i) => {
  if (aT(e)) {
    nm(e(i), t, r, i);
    return;
  }
  t.validators === null && (t.validators = []), t.validators.push(QI(r, e));
}, sT = (e, t, r, i) => {
  const s = Object.entries(e), a = s.length;
  for (let c = 0; c < a; c++) {
    const [u, p] = s[c];
    nm(p, ak(t, u), r, i);
  }
}, ak = (e, t) => {
  let r = e;
  const i = t.split(du), s = i.length;
  for (let a = 0; a < s; a++) {
    const c = i[a];
    let u = r.nextPart.get(c);
    u || (u = ik(), r.nextPart.set(c, u)), r = u;
  }
  return r;
}, aT = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, lT = (e) => {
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
}, ka = "!", Yv = ":", cT = [], Gv = (e, t, r, i, s) => ({
  modifiers: e,
  hasImportantModifier: t,
  baseClassName: r,
  maybePostfixModifierPosition: i,
  isExternal: s
}), uT = (e) => {
  const {
    prefix: t,
    experimentalParseClassName: r
  } = e;
  let i = (s) => {
    const a = [];
    let c = 0, u = 0, p = 0, f;
    const h = s.length;
    for (let S = 0; S < h; S++) {
      const C = s[S];
      if (c === 0 && u === 0) {
        if (C === Yv) {
          a.push(s.slice(p, S)), p = S + 1;
          continue;
        }
        if (C === "/") {
          f = S;
          continue;
        }
      }
      if (C === "[") c++;
      else if (C === "]") c--;
      else if (C === "(") u++;
      else if (C === ")") u--;
      else if (C === "\\") S++;
      else if (C === '"' || C === "'")
        for (; ++S < h; ) {
          const N = s[S];
          if (N === "\\") S++;
          else if (N === C) break;
        }
    }
    const m = a.length === 0 ? s : s.slice(p);
    let y = m, v = !1;
    m.endsWith(ka) ? (y = m.slice(0, -1), v = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      m.startsWith(ka) && (y = m.slice(1), v = !0)
    );
    const b = v && m.startsWith(ka) ? ka.length : 0, k = f && f > p ? f - p - b : void 0;
    return Gv(a, v, y, k);
  };
  if (t) {
    const s = t + Yv, a = i;
    i = (c) => c.startsWith(s) ? a(c.slice(s.length)) : Gv(cT, !1, c, void 0, !0);
  }
  if (r) {
    const s = i;
    i = (a) => r({
      className: a,
      parseClassName: s
    });
  }
  return i;
}, dT = (e) => {
  const t = /* @__PURE__ */ new Map();
  return e.orderSensitiveModifiers.forEach((r, i) => {
    t.set(r, 1e6 + i);
  }), (r) => {
    const i = [];
    let s = [];
    for (let a = 0; a < r.length; a++) {
      const c = r[a], u = c[0] === "[", p = t.has(c);
      u || p ? (s.length > 0 && (s.sort(), i.push(...s), s = []), i.push(c)) : s.push(c);
    }
    return s.length > 0 && (s.sort(), i.push(...s)), i;
  };
}, fT = (e) => ({
  cache: lT(e.cacheSize),
  parseClassName: uT(e),
  sortModifiers: dT(e),
  postfixLookupClassGroupIds: pT(e),
  ...JI(e)
}), pT = (e) => {
  const t = /* @__PURE__ */ Object.create(null), r = e.postfixLookupClassGroups;
  if (r)
    for (let i = 0; i < r.length; i++)
      t[r[i]] = !0;
  return t;
}, hT = /\s+/, mT = (e, t) => {
  const {
    parseClassName: r,
    getClassGroupId: i,
    getConflictingClassGroupIds: s,
    sortModifiers: a,
    postfixLookupClassGroupIds: c
  } = t, u = [], p = e.trim().split(hT);
  let f = "";
  for (let h = p.length - 1; h >= 0; h -= 1) {
    const m = p[h], {
      isExternal: y,
      modifiers: v,
      hasImportantModifier: b,
      baseClassName: k,
      maybePostfixModifierPosition: S
    } = r(m);
    if (y) {
      f = m + (f.length > 0 ? " " + f : f);
      continue;
    }
    let C = !!S, N;
    if (C) {
      const z = k.substring(0, S);
      N = i(z);
      const L = N && c[N] ? i(k) : void 0;
      L && L !== N && (N = L, C = !1);
    } else
      N = i(k);
    if (!N) {
      if (!C) {
        f = m + (f.length > 0 ? " " + f : f);
        continue;
      }
      if (N = i(k), !N) {
        f = m + (f.length > 0 ? " " + f : f);
        continue;
      }
      C = !1;
    }
    const E = v.length === 0 ? "" : v.length === 1 ? v[0] : a(v).join(":"), M = b ? E + ka : E, D = M + N;
    if (u.indexOf(D) > -1)
      continue;
    u.push(D);
    const R = s(N, C);
    for (let z = 0; z < R.length; ++z) {
      const L = R[z];
      u.push(M + L);
    }
    f = m + (f.length > 0 ? " " + f : f);
  }
  return f;
}, gT = (...e) => {
  let t = 0, r, i, s = "";
  for (; t < e.length; )
    (r = e[t++]) && (i = lk(r)) && (s && (s += " "), s += i);
  return s;
}, lk = (e) => {
  if (typeof e == "string")
    return e;
  let t, r = "";
  for (let i = 0; i < e.length; i++)
    e[i] && (t = lk(e[i])) && (r && (r += " "), r += t);
  return r;
}, yT = (e, ...t) => {
  let r, i, s, a;
  const c = (p) => {
    const f = t.reduce((h, m) => m(h), e());
    return r = fT(f), i = r.cache.get, s = r.cache.set, a = u, u(p);
  }, u = (p) => {
    const f = i(p);
    if (f)
      return f;
    const h = mT(p, r);
    return s(p, h), h;
  };
  return a = c, (...p) => a(gT(...p));
}, vT = [], xt = (e) => {
  const t = (r) => r[e] || vT;
  return t.isThemeGetter = !0, t.themeKey = e, t;
}, ck = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, uk = /^\((?:(\w[\w-]*):)?(.+)\)$/i, xT = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, wT = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, bT = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, dk = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, kT = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, _T = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, ST = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, mo = (e) => xT.test(e), Oe = (e) => !!e && !Number.isNaN(Number(e)), nr = (e) => !!e && Number.isInteger(Number(e)), yp = (e) => e.endsWith("%") && Oe(e.slice(0, -1)), Er = (e) => wT.test(e), fk = () => !0, CT = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  bT.test(e) && !dk.test(e)
), ET = (e) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  kT.test(e) && !dk.test(e)
), rm = () => !1, MT = (e) => _T.test(e), NT = (e) => ST.test(e), PT = (e) => !ke(e) && !Se(e), RT = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), jT = (e) => $r(e, mk, rm), ke = (e) => ck.test(e), Go = (e) => $r(e, gk, CT), IT = (e) => $r(e, yk, ET), TT = (e) => $r(e, BT, Oe), DT = (e) => $r(e, xk, fk), AT = (e) => $r(e, vk, rm), zT = (e) => $r(e, pk, rm), OT = (e) => $r(e, hk, NT), Nc = (e) => $r(e, wk, MT), Se = (e) => uk.test(e), Qi = (e) => Eo(e, gk), LT = (e) => Eo(e, yk, !0), $T = (e) => Eo(e, vk), Xv = (e) => Eo(e, pk), FT = (e) => Eo(e, mk), HT = (e) => Eo(e, hk), Pc = (e) => Eo(e, wk, !0), VT = (e) => Eo(e, xk, !0), $r = (e, t, r) => {
  const i = ck.exec(e);
  return i ? i[1] ? t(i[1]) : r(i[2]) : !1;
}, Eo = (e, t, r = !1) => {
  const i = uk.exec(e);
  return i ? i[1] ? t(i[1]) : r : !1;
}, pk = (e) => e === "position" || e === "percentage", hk = (e) => e === "image" || e === "url", mk = (e) => e === "length" || e === "size" || e === "bg-size", gk = (e) => e === "length", yk = (e) => e !== "color", BT = (e) => e === "number", vk = (e) => e === "family-name", xk = (e) => e === "number" || e === "weight", wk = (e) => e === "shadow", WT = () => {
  const e = xt("color"), t = xt("font"), r = xt("text"), i = xt("font-weight"), s = xt("tracking"), a = xt("leading"), c = xt("breakpoint"), u = xt("container"), p = xt("spacing"), f = xt("radius"), h = xt("shadow"), m = xt("inset-shadow"), y = xt("text-shadow"), v = xt("drop-shadow"), b = xt("blur"), k = xt("perspective"), S = xt("aspect"), C = xt("ease"), N = xt("animate"), E = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], M = () => [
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
  ], D = () => [...M(), Se, ke], R = () => ["auto", "hidden", "clip", "visible", "scroll"], z = () => ["auto", "contain", "none"], L = () => [Se, ke, p], H = () => [mo, "full", "auto", ...L()], X = () => [nr, "none", "subgrid", Se, ke], U = () => ["auto", {
    span: ["full", nr, Se, ke]
  }, nr, Se, ke], Q = () => [nr, "auto", Se, ke], Y = () => ["auto", "min", "max", "fr", Se, ke], I = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], W = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], V = () => ["auto", ...L()], F = () => [mo, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...L()], j = () => [u, mo, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...L()], $ = () => [mo, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...L()], O = () => [e, Se, ke], T = () => [...M(), Xv, zT, {
    position: [Se, ke]
  }], A = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], ee = () => ["auto", "cover", "contain", FT, jT, {
    size: [Se, ke]
  }], ie = () => [yp, Qi, Go], te = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    f,
    Se,
    ke
  ], J = () => ["", Oe, Qi, Go], le = () => ["solid", "dashed", "dotted", "double"], q = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], oe = () => [Oe, yp, LT, IT], K = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    b,
    Se,
    ke
  ], de = () => ["none", Oe, Se, ke], ue = () => ["none", Oe, Se, ke], ce = () => [Oe, Se, ke], se = () => [mo, "full", ...L()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [Er],
      breakpoint: [Er],
      color: [fk],
      container: [Er],
      "drop-shadow": [Er],
      ease: ["in", "out", "in-out"],
      font: [PT],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [Er],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [Er],
      shadow: [Er],
      spacing: ["px", Oe],
      text: [Er],
      "text-shadow": [Er],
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
        aspect: ["auto", "square", mo, ke, Se, S]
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
      "container-named": [RT],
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
        object: D()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: R()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": R()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": R()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: z()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": z()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": z()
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
        inset: H()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": H()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": H()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": H(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: H()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": H(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: H()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": H()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": H()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: H()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: H()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: H()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: H()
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
        z: [nr, "auto", Se, ke]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [mo, "full", "auto", u, ...L()]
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
        flex: [Oe, mo, "auto", "initial", "none", Se, ke]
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
        order: [nr, "first", "last", "none", Se, ke]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": X()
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
        "col-start": Q()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": Q()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": X()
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
        "row-start": Q()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": Q()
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
        "auto-cols": Y()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": Y()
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
        "justify-items": [...W(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...W()]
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
        items: [...W(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...W(), {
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
        "place-items": [...W(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...W()]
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
        m: V()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: V()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: V()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: V()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: V()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: V()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: V()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: V()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: V()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: V()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: V()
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
        size: F()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/inline-size
       */
      "inline-size": [{
        inline: ["auto", ...j()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-inline-size
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...j()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-inline-size
       */
      "max-inline-size": [{
        "max-inline": ["none", ...j()]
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
        w: [u, "screen", ...F()]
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
          ...F()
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
          ...F()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...F()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...F()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", "none", ...F()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", r, Qi, Go]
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
        font: [i, VT, DT]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", yp, ke]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [$T, AT, t]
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
        placeholder: O()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: O()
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
        decoration: [...le(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [Oe, "from-font", "auto", Qi, Xv, Go]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: O()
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
        tab: [nr, Se, ke]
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
        bg: A()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: ee()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, nr, Se, ke],
          radial: ["", Se, ke],
          conic: ["", nr, Se, ke]
        }, HT, OT]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: O()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: ie()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: ie()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: ie()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: O()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: O()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: O()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: te()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": te()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": te()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": te()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": te()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": te()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": te()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": te()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": te()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": te()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": te()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": te()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": te()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": te()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": te()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: J()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": J()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": J()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": J()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": J()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": J()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": J()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": J()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": J()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": J()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": J()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": J()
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
        "divide-y": J()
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
        border: [...le(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...le(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: O()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": O()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": O()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": O()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": O()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": O()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": O()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": O()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": O()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": O()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": O()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: O()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...le(), "none", "hidden"]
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
        outline: ["", Oe, Qi, Go]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: O()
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
          h,
          Pc,
          Nc
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: O()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", m, Pc, Nc]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": O()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: J()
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
        ring: O()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [Oe, Go]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": O()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": J()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": O()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", y, Pc, Nc]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": O()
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
        "mix-blend": [...q(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": q()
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
        "mask-linear-from": oe()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": oe()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": O()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": O()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": oe()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": oe()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": O()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": O()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": oe()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": oe()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": O()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": O()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": oe()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": oe()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": O()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": O()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": oe()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": oe()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": O()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": O()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": oe()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": oe()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": O()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": O()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": oe()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": oe()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": O()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": O()
      }],
      "mask-image-radial": [{
        "mask-radial": [Se, ke]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": oe()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": oe()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": O()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": O()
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
        "mask-conic-from": oe()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": oe()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": O()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": O()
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
        mask: A()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: ee()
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
        blur: K()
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
          v,
          Pc,
          Nc
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": O()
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
        "backdrop-blur": K()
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
        perspective: [k, Se, ke]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": D()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: de()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": de()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": de()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": de()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: ue()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": ue()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": ue()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": ue()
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
        origin: D()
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
        translate: se()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": se()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": se()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": se()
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
        zoom: [nr, Se, ke]
      }],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: O()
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
        caret: O()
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
        "scrollbar-thumb": O()
      }],
      /**
       * Scrollbar Track Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-track-color": [{
        "scrollbar-track": O()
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
        fill: ["none", ...O()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [Oe, Qi, Go, TT]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...O()]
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
}, UT = /* @__PURE__ */ yT(WT), Fe = (...e) => UT(ok(e)), Un = () => Math.random().toString(36).slice(2, 10);
let om = null;
const th = /* @__PURE__ */ new Set();
function YT(e) {
  om = e, th.forEach((t) => t());
}
const GT = (e) => (th.add(e), () => void th.delete(e));
function Mn(e) {
  return w.useSyncExternalStore(GT, () => e(om));
}
const Sn = (e) => om.callWS(e), Fn = (e) => (e == null ? void 0 : e.message) ?? String(e), bs = {
  sensor: { label: "Capteur", description: "Une valeur calculée : nombre ou texte.", icon: xu },
  binary_sensor: { label: "Capteur binaire", description: "Vrai ou faux selon vos conditions.", icon: Ph },
  number: { label: "Nombre", description: "Un réglage numérique qui peut agir.", icon: Qc },
  switch: { label: "Interrupteur", description: "Marche / arrêt avec vos actions.", icon: Zc },
  button: { label: "Bouton", description: "Lance des actions à l'appui.", icon: n1 },
  select: { label: "Liste", description: "Un choix parmi des options.", icon: Lp },
  text: { label: "Texte", description: "Un champ texte modifiable.", icon: Ea }
}, bk = {
  label: "Automatisation",
  description: "Réagit à un changement, une heure ou une condition, puis agit.",
  icon: pM
}, im = (e) => e === "automation" ? bk : bs[e], kk = {
  number: "#3b82f6",
  bool: "#10b981",
  text: "#f59e0b",
  list: "#8b5cf6",
  any: "#94a3b8",
  exec: "#f43f5e"
}, sm = {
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
const _k = { µs: 1e-6, ms: 1e-3, s: 1, min: 60, h: 3600, d: 86400, j: 86400, w: 604800 }, am = (e) => !!e && Object.prototype.hasOwnProperty.call(_k, e);
function Sk(e, t) {
  const r = Math.abs(e) * _k[t], i = e < 0 && r > 0 ? "−" : "", s = (f) => String(Math.round(f * 10) / 10).replace(".", ",");
  if (r === 0) return `0 ${t === "j" ? "j" : t}`;
  if (r < 1) return `${i}${s(r * 1e3)} ms`;
  if (Math.round(r * 10) < 600) return `${i}${s(r)} s`;
  const a = Math.round(r), c = [
    [Math.floor(a / 86400), "j"],
    [Math.floor(a / 3600) % 24, "h"],
    [Math.floor(a / 60) % 60, "min"],
    [a % 60, "s"]
  ], u = c.findIndex(([f]) => f > 0);
  let p = c.slice(u, u === 0 ? 3 : 4);
  for (; p.length > 1 && p[p.length - 1][0] === 0; ) p = p.slice(0, -1);
  return i + p.map(([f, h], m) => `${m ? String(f).padStart(2, "0") : f} ${h}`).join(" ");
}
function Ck(e, t) {
  const r = typeof e == "number" ? e : typeof e == "string" && e.trim() ? Number(e) : NaN;
  if (!Number.isFinite(r)) return En(e);
  if (am(t)) return Sk(r, t);
  const i = En(r);
  return t ? `${i} ${t}` : i;
}
function Ka(e, t) {
  const r = Number(e);
  return !e.trim() || !Number.isFinite(r) ? e : Ck(Math.round(r * 100) / 100, t);
}
function XT(e, t) {
  const r = URL.createObjectURL(new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }));
  Object.assign(document.createElement("a"), { href: r, download: `${e}.json` }).click(), URL.revokeObjectURL(r);
}
function lm(e, t = Date.now() / 1e3) {
  const r = Math.max(0, t - e);
  return r < 60 ? "à l'instant" : r < 3600 ? `il y a ${Math.floor(r / 60)} min` : r < 86400 ? `il y a ${Math.floor(r / 3600)} h` : new Date(e * 1e3).toLocaleDateString("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}
const qv = (e) => new Date(e * 1e3).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
var qT = Object.defineProperty, Cs = (e, t) => qT(e, "name", { value: t, configurable: !0 }), Ek = !!(typeof window < "u" && window.document && window.document.createElement);
function Re(e, t, { checkForDefaultPrevented: r = !0 } = {}) {
  return /* @__PURE__ */ Cs(function(s) {
    if (e == null || e(s), r === !1 || !s || !s.defaultPrevented)
      return t == null ? void 0 : t(s);
  }, "handleEvent");
}
Cs(Re, "composeEventHandlers");
function KT(e) {
  var t;
  if (!Ek)
    throw new Error("Cannot access window outside of the DOM");
  return ((t = e == null ? void 0 : e.ownerDocument) == null ? void 0 : t.defaultView) ?? window;
}
Cs(KT, "getOwnerWindow");
function nh(e) {
  if (!Ek)
    throw new Error("Cannot access document outside of the DOM");
  return (e == null ? void 0 : e.ownerDocument) ?? document;
}
Cs(nh, "getOwnerDocument");
function Mk(e, t = !1) {
  const { activeElement: r } = nh(e);
  if (!(r != null && r.nodeName))
    return null;
  if (Nk(r) && r.contentDocument)
    return Mk(r.contentDocument.body, t);
  if (t) {
    const i = r.getAttribute("aria-activedescendant");
    if (i) {
      const s = nh(r).getElementById(i);
      if (s)
        return s;
    }
  }
  return r;
}
Cs(Mk, "getActiveElement");
function Nk(e) {
  return e.tagName === "IFRAME";
}
Cs(Nk, "isFrame");
var QT = Object.defineProperty, cm = (e, t) => QT(e, "name", { value: t, configurable: !0 });
function rh(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
cm(rh, "setRef");
function ci(...e) {
  return (t) => {
    let r = !1;
    const i = e.map((s) => {
      const a = rh(s, t);
      return !r && typeof a == "function" && (r = !0), a;
    });
    if (r)
      return () => {
        for (let s = 0; s < i.length; s++) {
          const a = i[s];
          typeof a == "function" ? a() : rh(e[s], null);
        }
      };
  };
}
cm(ci, "composeRefs");
function Ve(...e) {
  return w.useCallback(ci(...e), e);
}
cm(Ve, "useComposedRefs");
var ZT = Object.defineProperty, Cn = (e, t) => ZT(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function JT(e, t) {
  const r = w.createContext(t);
  r.displayName = e + "Context";
  const i = /* @__PURE__ */ Cn((a) => {
    const { children: c, ...u } = a, p = w.useMemo(() => u, Object.values(u));
    return /* @__PURE__ */ g.jsx(r.Provider, { value: p, children: c });
  }, "Provider");
  i.displayName = e + "Provider";
  function s(a, c = {}) {
    const { optional: u = !1 } = c, p = w.useContext(r);
    if (p) return p;
    if (t !== void 0) return t;
    if (!u)
      throw new Error(`\`${a}\` must be used within \`${e}\``);
  }
  return Cn(s, "useContext"), [i, s];
}
Cn(JT, "createContext");
// @__NO_SIDE_EFFECTS__
function Pn(e, t = []) {
  let r = [];
  function i(a, c) {
    const u = w.createContext(c);
    u.displayName = a + "Context";
    const p = r.length;
    r = [...r, c];
    const f = /* @__PURE__ */ Cn((m) => {
      var C;
      const { scope: y, children: v, ...b } = m, k = ((C = y == null ? void 0 : y[e]) == null ? void 0 : C[p]) || u, S = w.useMemo(() => b, Object.values(b));
      return /* @__PURE__ */ g.jsx(k.Provider, { value: S, children: v });
    }, "Provider");
    f.displayName = a + "Provider";
    function h(m, y, v = {}) {
      var C;
      const { optional: b = !1 } = v, k = ((C = y == null ? void 0 : y[e]) == null ? void 0 : C[p]) || u, S = w.useContext(k);
      if (S) return S;
      if (c !== void 0) return c;
      if (!b)
        throw new Error(`\`${m}\` must be used within \`${a}\``);
    }
    return Cn(h, "useContext"), [f, h];
  }
  Cn(i, "createContext");
  const s = /* @__PURE__ */ Cn(() => {
    const a = r.map((c) => w.createContext(c));
    return /* @__PURE__ */ Cn(function(u) {
      const p = (u == null ? void 0 : u[e]) || a;
      return w.useMemo(
        () => ({ [`__scope${e}`]: { ...u, [e]: p } }),
        [u, p]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = e, [i, Pk(s, ...t)];
}
Cn(Pn, "createContextScope");
function Pk(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const r = /* @__PURE__ */ Cn(() => {
    const i = e.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ Cn(function(a) {
      const c = i.reduce((u, { useScope: p, scopeName: f }) => {
        const m = p(a)[`__scope${f}`];
        return { ...u, ...m };
      }, {});
      return w.useMemo(() => ({ [`__scope${t.scopeName}`]: c }), [c]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = t.scopeName, r;
}
Cn(Pk, "composeContextScopes");
var ft = globalThis != null && globalThis.document ? w.useLayoutEffect : () => {
}, eD = Object.defineProperty, tD = (e, t) => eD(e, "name", { value: t, configurable: !0 }), nD = hi[" useId ".trim().toString()] || (() => {
}), rD = 0;
function _t(e) {
  const [t, r] = w.useState(nD());
  return ft(() => {
    e || r((i) => i ?? String(rD++));
  }, [e]), e || (t ? `radix-${t}` : "");
}
tD(_t, "useId");
var oD = Object.defineProperty, iD = (e, t) => oD(e, "name", { value: t, configurable: !0 }), Kv = hi[" useEffectEvent ".trim().toString()], Qv = hi[" useInsertionEffect ".trim().toString()];
function Rk(e) {
  if (typeof Kv == "function")
    return Kv(e);
  const t = w.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof Qv == "function" ? Qv(() => {
    t.current = e;
  }) : ft(() => {
    t.current = e;
  }), w.useMemo(() => ((...r) => {
    var i;
    return (i = t.current) == null ? void 0 : i.call(t, ...r);
  }), []);
}
iD(Rk, "useEffectEvent");
var sD = Object.defineProperty, Qa = (e, t) => sD(e, "name", { value: t, configurable: !0 }), aD = hi[" useInsertionEffect ".trim().toString()] || ft;
function Ar({
  prop: e,
  defaultProp: t,
  onChange: r = /* @__PURE__ */ Qa(() => {
  }, "onChange"),
  caller: i
}) {
  const [s, a, c] = jk({
    defaultProp: t,
    onChange: r
  }), u = e !== void 0, p = u ? e : s, f = w.useCallback(
    (h) => {
      var m;
      if (u) {
        const y = Ik(h) ? h(e) : h;
        y !== e && ((m = c.current) == null || m.call(c, y));
      } else
        a(h);
    },
    [u, e, a, c]
  );
  return [p, f];
}
Qa(Ar, "useControllableState");
function jk({
  defaultProp: e,
  onChange: t
}) {
  const [r, i] = w.useState(e), s = w.useRef(r), a = w.useRef(t);
  return aD(() => {
    a.current = t;
  }, [t]), w.useEffect(() => {
    var c;
    s.current !== r && ((c = a.current) == null || c.call(a, r), s.current = r);
  }, [r, s]), [r, i, a];
}
Qa(jk, "useUncontrolledState");
function Ik(e) {
  return typeof e == "function";
}
Qa(Ik, "isFunction");
var Zv = Symbol("RADIX:SYNC_STATE");
function lD(e, t, r, i) {
  const { prop: s, defaultProp: a, onChange: c, caller: u } = t, p = s !== void 0, f = Rk(c), h = [{ ...r, state: a }];
  i && h.push(i);
  const [m, y] = w.useReducer(
    (S, C) => {
      if (C.type === Zv)
        return { ...S, state: C.state };
      const N = e(S, C);
      return p && !Object.is(N.state, S.state) && f(N.state), N;
    },
    ...h
  ), v = m.state, b = w.useRef(v);
  w.useEffect(() => {
    b.current !== v && (b.current = v, p || f(v));
  }, [v, b, p]);
  const k = w.useMemo(() => s !== void 0 ? { ...m, state: s } : m, [m, s]);
  return w.useEffect(() => {
    p && !Object.is(s, m.state) && y({ type: Zv, state: s });
  }, [s, m.state, p]), [k, y];
}
Qa(lD, "useControllableStateReducer");
var cD = Object.defineProperty, mn = (e, t) => cD(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Xn(e) {
  const t = w.forwardRef((r, i) => {
    let { children: s, ...a } = r, c = null, u = !1;
    const p = [];
    s = $k(s), w.Children.forEach(s, (y) => {
      var v;
      if (Ok(y)) {
        u = !0;
        const b = y;
        let k = "child" in b.props ? b.props.child : b.props.children;
        for (; um(k) && typeof fu == "function"; )
          k = fu(k._payload);
        c = dD(b, k), p.push((v = c == null ? void 0 : c.props) == null ? void 0 : v.children);
      } else
        p.push(y);
    }), c ? c = w.cloneElement(c, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !u && w.Children.count(s) === 1 && w.isValidElement(s) && (c = s)
    );
    const f = c ? zk(c) : void 0, h = Ve(i, f);
    if (!c) {
      if (s || s === 0)
        throw new Error(
          u ? hD(e) : pD(e)
        );
      return s;
    }
    const m = Ak(a, c.props ?? {});
    return c.type !== w.Fragment && (m.ref = i ? h : f), w.cloneElement(c, m);
  });
  return t.displayName = `${e}.Slot`, t;
}
mn(Xn, "createSlot");
var uD = /* @__PURE__ */ Xn("Slot"), Tk = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function Dk(e) {
  const t = /* @__PURE__ */ mn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return t.displayName = `${e}.Slottable`, t.__radixId = Tk, t;
}
mn(Dk, "createSlottable");
var dD = /* @__PURE__ */ mn((e, t) => "child" in e.props ? w.isValidElement(t) ? w.cloneElement(t, void 0, e.props.children(t.props.children)) : null : w.isValidElement(t) ? t : null, "getSlottableElementFromSlottable");
function Ak(e, t) {
  const r = { ...t };
  for (const i in t) {
    const s = e[i], a = t[i];
    /^on[A-Z]/.test(i) ? s && a ? r[i] = (...u) => {
      const p = a(...u);
      return s(...u), p;
    } : s && (r[i] = s) : i === "style" ? r[i] = { ...s, ...a } : i === "className" ? r[i] = [s, a].filter(Boolean).join(" ") : i === "aria-describedby" && (r[i] = Fk(a, s));
  }
  return { ...e, ...r };
}
mn(Ak, "mergeProps");
function zk(e) {
  var i, s;
  let t = (i = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : i.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
mn(zk, "getElementRef");
function Ok(e) {
  return w.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Tk;
}
mn(Ok, "isSlottable");
var fD = Symbol.for("react.lazy");
function um(e) {
  return e != null && typeof e == "object" && "$$typeof" in e && e.$$typeof === fD && "_payload" in e && Lk(e._payload);
}
mn(um, "isLazyComponent");
function Lk(e) {
  return typeof e == "object" && e !== null && "then" in e;
}
mn(Lk, "isPromiseLike");
function $k(e) {
  let t = e;
  for (; um(t) && typeof fu == "function"; )
    t = fu(t._payload);
  return t;
}
mn($k, "useUnwrappedLazy");
function Fk(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
mn(Fk, "concatAriaDescribedby");
var pD = /* @__PURE__ */ mn((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), hD = /* @__PURE__ */ mn((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), fu = hi[" use ".trim().toString()], mD = Object.defineProperty, gD = (e, t) => mD(e, "name", { value: t, configurable: !0 }), yD = [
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
], Be = yD.reduce((e, t) => {
  const r = /* @__PURE__ */ Xn(`Primitive.${t}`), i = w.forwardRef((s, a) => {
    const { asChild: c, ...u } = s, p = c ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ g.jsx(p, { ...u, ref: a });
  });
  return i.displayName = `Primitive.${t}`, { ...e, [t]: i };
}, {});
function dm(e, t) {
  e && Ss.flushSync(() => e.dispatchEvent(t));
}
gD(dm, "dispatchDiscreteCustomEvent");
var vD = Object.defineProperty, xD = (e, t) => vD(e, "name", { value: t, configurable: !0 }), Jv = hi[" useInsertionEffect ".trim().toString()];
function Nn(e) {
  const t = w.useRef(e);
  return typeof Jv == "function" ? Jv(() => {
    t.current = e;
  }) : ft(() => {
    t.current = e;
  }), w.useMemo(() => ((...r) => {
    var i;
    return (i = t.current) == null ? void 0 : i.call(t, ...r);
  }), []);
}
xD(Nn, "useCallbackRef");
var wD = Object.defineProperty, Nt = (e, t) => wD(e, "name", { value: t, configurable: !0 }), oh = "dismissableLayer.update", bD = "dismissableLayer.pointerDownOutside", kD = "dismissableLayer.focusOutside", ex, Hk = w.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), Za = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Nt(function(t, r) {
    const {
      disableOutsidePointerEvents: i = !1,
      deferPointerDownOutside: s = !1,
      onEscapeKeyDown: a,
      onPointerDownOutside: c,
      onFocusOutside: u,
      onInteractOutside: p,
      onDismiss: f,
      ...h
    } = t, m = w.useContext(Hk), [y, v] = w.useState(null), b = (y == null ? void 0 : y.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, k] = w.useState({}), S = Ve(r, v), C = Array.from(m.layers), [N] = [
      ...m.layersWithOutsidePointerEventsDisabled
    ].slice(-1), E = N ? C.indexOf(N) : -1, M = y ? C.indexOf(y) : -1, D = m.layersWithOutsidePointerEventsDisabled.size > 0, R = M >= E, z = w.useRef(!1), L = Bk(
      (Q) => {
        c == null || c(Q), p == null || p(Q), Q.defaultPrevented || f == null || f();
      },
      {
        ownerDocument: b,
        deferPointerDownOutside: s,
        isDeferredPointerDownOutsideRef: z,
        dismissableSurfaces: m.dismissableSurfaces,
        shouldHandlePointerDownOutside: w.useCallback(
          (Q) => {
            if (!(Q instanceof Node))
              return !1;
            const Y = [...m.branches].some(
              (I) => I.contains(Q)
            );
            return R && !Y;
          },
          [m.branches, R]
        )
      }
    ), H = Wk((Q) => {
      if (s && z.current)
        return;
      const Y = Q.target;
      [...m.branches].some((W) => W.contains(Y)) || (u == null || u(Q), p == null || p(Q), Q.defaultPrevented || f == null || f());
    }, b), X = y ? M === C.length - 1 : !1, U = Nn((Q) => {
      Q.key === "Escape" && (a == null || a(Q), !Q.defaultPrevented && f && (Q.preventDefault(), f()));
    });
    return w.useEffect(() => {
      if (X)
        return b.addEventListener("keydown", U, { capture: !0 }), () => b.removeEventListener("keydown", U, { capture: !0 });
    }, [b, X, U]), w.useEffect(() => {
      if (y)
        return i && (m.layersWithOutsidePointerEventsDisabled.size === 0 && (ex = b.body.style.pointerEvents, b.body.style.pointerEvents = "none"), m.layersWithOutsidePointerEventsDisabled.add(y)), m.layers.add(y), ih(), () => {
          i && (m.layersWithOutsidePointerEventsDisabled.delete(y), m.layersWithOutsidePointerEventsDisabled.size === 0 && (b.body.style.pointerEvents = ex));
        };
    }, [y, b, i, m]), w.useEffect(() => () => {
      y && (m.layers.delete(y), m.layersWithOutsidePointerEventsDisabled.delete(y), ih());
    }, [y, m]), w.useEffect(() => {
      const Q = /* @__PURE__ */ Nt(() => k({}), "handleUpdate");
      return document.addEventListener(oh, Q), () => document.removeEventListener(oh, Q);
    }, []), /* @__PURE__ */ g.jsx(
      Be.div,
      {
        ...h,
        ref: S,
        style: {
          pointerEvents: D ? R ? "auto" : "none" : void 0,
          ...t.style
        },
        onFocusCapture: Re(t.onFocusCapture, H.onFocusCapture),
        onBlurCapture: Re(t.onBlurCapture, H.onBlurCapture),
        onPointerDownCapture: Re(
          t.onPointerDownCapture,
          L.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
);
function Vk() {
  const e = w.useContext(Hk), [t, r] = w.useState(null);
  return w.useEffect(() => {
    if (t)
      return e.dismissableSurfaces.add(t), () => {
        e.dismissableSurfaces.delete(t);
      };
  }, [t, e.dismissableSurfaces]), r;
}
Nt(Vk, "useDismissableLayerSurface");
var _D = /* @__PURE__ */ Nt(() => !0, "IS_TRUE");
function Bk(e, t) {
  const {
    ownerDocument: r = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: i = !1,
    isDeferredPointerDownOutsideRef: s,
    dismissableSurfaces: a,
    shouldHandlePointerDownOutside: c = _D
  } = t, u = Nn(e), p = w.useRef(!1), f = w.useRef(!1), h = w.useRef(/* @__PURE__ */ new Map()), m = w.useRef(() => {
  });
  return w.useEffect(() => {
    function y() {
      f.current = !1, s.current = !1, h.current.clear();
    }
    Nt(y, "resetOutsideInteraction");
    function v() {
      return Array.from(h.current.values()).some(Boolean);
    }
    Nt(v, "isOutsideInteractionIntercepted");
    function b(E) {
      if (!f.current)
        return;
      const M = E.target;
      M instanceof Node && [...a].some((R) => R.contains(M)) || h.current.set(E.type, !0), E.type === "click" && window.setTimeout(() => {
        f.current && m.current();
      }, 0);
    }
    Nt(b, "handleInteractionCapture");
    function k(E) {
      f.current && h.current.set(E.type, !1);
    }
    Nt(k, "handleInteractionBubble");
    const S = /* @__PURE__ */ Nt((E) => {
      if (E.target && !p.current) {
        let M = function() {
          r.removeEventListener("click", m.current);
          const R = v();
          y(), R || fm(
            bD,
            u,
            D,
            { discrete: !0 }
          );
        };
        if (Nt(M, "handleAndDispatchPointerDownOutsideEvent"), !c(E.target)) {
          r.removeEventListener("click", m.current), y(), p.current = !1;
          return;
        }
        const D = { originalEvent: E };
        f.current = !0, s.current = i && E.button === 0, h.current.clear(), !i || E.button !== 0 ? M() : (r.removeEventListener("click", m.current), m.current = M, r.addEventListener("click", m.current, { once: !0 }));
      } else
        r.removeEventListener("click", m.current), y();
      p.current = !1;
    }, "handlePointerDown"), C = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const E of C)
      r.addEventListener(E, b, !0), r.addEventListener(E, k);
    const N = window.setTimeout(() => {
      r.addEventListener("pointerdown", S);
    }, 0);
    return () => {
      window.clearTimeout(N), r.removeEventListener("pointerdown", S), r.removeEventListener("click", m.current);
      for (const E of C)
        r.removeEventListener(E, b, !0), r.removeEventListener(E, k);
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
    onPointerDownCapture: /* @__PURE__ */ Nt(() => p.current = !0, "onPointerDownCapture")
  };
}
Nt(Bk, "usePointerDownOutside");
function Wk(e, t = globalThis == null ? void 0 : globalThis.document) {
  const r = Nn(e), i = w.useRef(!1);
  return w.useEffect(() => {
    const s = /* @__PURE__ */ Nt((a) => {
      a.target && !i.current && fm(kD, r, { originalEvent: a }, {
        discrete: !1
      });
    }, "handleFocus");
    return t.addEventListener("focusin", s), () => t.removeEventListener("focusin", s);
  }, [t, r]), {
    onFocusCapture: /* @__PURE__ */ Nt(() => i.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ Nt(() => i.current = !1, "onBlurCapture")
  };
}
Nt(Wk, "useFocusOutside");
function ih() {
  const e = new CustomEvent(oh);
  document.dispatchEvent(e);
}
Nt(ih, "dispatchUpdate");
function fm(e, t, r, { discrete: i }) {
  const s = r.originalEvent.target, a = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: r });
  t && s.addEventListener(e, t, { once: !0 }), i ? dm(s, a) : s.dispatchEvent(a);
}
Nt(fm, "handleAndDispatchCustomEvent");
var SD = Object.defineProperty, ht = (e, t) => SD(e, "name", { value: t, configurable: !0 }), vp = "focusScope.autoFocusOnMount", xp = "focusScope.autoFocusOnUnmount", tx = { bubbles: !1, cancelable: !0 }, Tu = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ ht(function(t, r) {
    const {
      loop: i = !1,
      trapped: s = !1,
      branches: a,
      onMountAutoFocus: c,
      onUnmountAutoFocus: u,
      ...p
    } = t, [f, h] = w.useState(null), m = Nn(c), y = Nn(u), v = w.useRef(null), b = Ve(r, h), k = w.useRef(a);
    w.useEffect(() => {
      k.current = a;
    });
    const S = w.useCallback(
      (E) => {
        var M;
        return E ? f != null && f.contains(E) ? !0 : !!((M = k.current) != null && M.some((D) => D.contains(E))) : !1;
      },
      [f]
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
        let E = function(z) {
          if (C.paused || !f) return;
          const L = z.target;
          S(L) ? v.current = L : Mr(v.current, { select: !0 });
        }, M = function(z) {
          if (C.paused || !f) return;
          const L = z.relatedTarget;
          L !== null && (S(L) || Mr(v.current, { select: !0 }));
        }, D = function(z) {
          if (document.activeElement === document.body)
            for (const H of z)
              H.removedNodes.length > 0 && Mr(f);
        };
        ht(E, "handleFocusIn"), ht(M, "handleFocusOut"), ht(D, "handleMutations"), document.addEventListener("focusin", E), document.addEventListener("focusout", M);
        const R = new MutationObserver(D);
        return f && R.observe(f, { childList: !0, subtree: !0 }), () => {
          document.removeEventListener("focusin", E), document.removeEventListener("focusout", M), R.disconnect();
        };
      }
    }, [s, f, C.paused, S]), w.useEffect(() => {
      if (f) {
        nx.add(C);
        const E = document.activeElement;
        if (!f.contains(E)) {
          const D = new CustomEvent(vp, tx);
          f.addEventListener(vp, m), f.dispatchEvent(D), D.defaultPrevented || (Yk(Qk(pm(f)), { select: !0 }), document.activeElement === E && Mr(f));
        }
        return () => {
          f.removeEventListener(vp, m);
          const D = f.ownerDocument, R = CustomEvent;
          setTimeout(() => {
            const z = new R(xp, tx);
            f.addEventListener(xp, y), f.dispatchEvent(z), z.defaultPrevented || Mr(E ?? D.body, { select: !0 }), f.removeEventListener(xp, y), nx.remove(C);
          }, 0);
        };
      }
    }, [f, m, y, C]);
    const N = w.useCallback(
      (E) => {
        if (!i && !s || C.paused) return;
        const M = E.key === "Tab" && !E.altKey && !E.ctrlKey && !E.metaKey, D = document.activeElement;
        if (M && D) {
          const R = E.currentTarget, [z, L] = Gk(R);
          z && L ? !E.shiftKey && D === L ? (E.preventDefault(), i && Mr(z, { select: !0 })) : E.shiftKey && D === z && (E.preventDefault(), i && Mr(L, { select: !0 })) : D === R && E.preventDefault();
        }
      },
      [i, s, C.paused]
    );
    return /* @__PURE__ */ g.jsx(Be.div, { tabIndex: -1, ...p, ref: b, onKeyDown: N });
  }, "FocusScope")
), Uk = w.createContext(null);
function Du({ registry: e, children: t }) {
  return e ? /* @__PURE__ */ g.jsx(Uk.Provider, { value: e, children: t }) : t;
}
ht(Du, "FocusScopeBranchProvider");
function Au() {
  const [e, t] = w.useState([]), r = w.useMemo(
    () => ({
      add: /* @__PURE__ */ ht((i) => t((s) => s.includes(i) ? s : [...s, i]), "add"),
      remove: /* @__PURE__ */ ht((i) => t((s) => s.filter((a) => a !== i)), "remove")
    }),
    []
  );
  return { nodes: e, registry: r };
}
ht(Au, "useFocusScopeBranchRegistry");
function zu(e) {
  const t = w.useContext(Uk);
  w.useEffect(() => {
    if (!(!e || !t))
      return t.add(e), () => t.remove(e);
  }, [e, t]);
}
ht(zu, "useFocusScopeBranch");
function Yk(e, { select: t = !1 } = {}) {
  const r = document.activeElement;
  for (const i of e)
    if (Mr(i, { select: t }), document.activeElement !== r) return;
}
ht(Yk, "focusFirst");
function Gk(e) {
  const t = pm(e), r = sh(t, e), i = sh(t.reverse(), e);
  return [r, i];
}
ht(Gk, "getTabbableEdges");
function pm(e) {
  const t = [], i = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ ht((s) => {
      const a = s.tagName === "INPUT" && s.type === "hidden";
      return s.disabled || s.hidden || a ? NodeFilter.FILTER_SKIP : s.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; i.nextNode(); )
    t.push(i.currentNode);
  return t;
}
ht(pm, "getTabbableCandidates");
function sh(e, t) {
  const r = typeof t.checkVisibility == "function" && t.checkVisibility({ checkVisibilityCSS: !0 });
  for (const i of e)
    if (!(r ? !i.checkVisibility({ checkVisibilityCSS: !0 }) : Xk(i, { upTo: t })))
      return i;
}
ht(sh, "findVisible");
function Xk(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
ht(Xk, "isHidden");
function qk(e) {
  return e.tagName === "INPUT" && typeof e.select == "function";
}
ht(qk, "isSelectableInput");
function Mr(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const i = (e.ownerDocument ?? document).activeElement;
    e.focus({ preventScroll: !0 }), e !== i && qk(e) && t && e.select();
  }
}
ht(Mr, "focus");
var nx = Kk();
function Kk() {
  let e = [];
  return {
    add(t) {
      const r = e[0];
      t !== r && (r == null || r.pause()), e = ah(e, t), e.unshift(t);
    },
    remove(t) {
      var r;
      e = ah(e, t), (r = e[0]) == null || r.resume();
    }
  };
}
ht(Kk, "createFocusScopesStack");
function ah(e, t) {
  const r = [...e], i = r.indexOf(t);
  return i !== -1 && r.splice(i, 1), r;
}
ht(ah, "arrayRemove");
function Qk(e) {
  return e.filter((t) => t.tagName !== "A");
}
ht(Qk, "removeLinks");
var CD = Object.defineProperty, ED = (e, t) => CD(e, "name", { value: t, configurable: !0 }), Ja = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ ED(function(t, r) {
    var p;
    const { container: i, ...s } = t, [a, c] = w.useState(!1);
    ft(() => c(!0), []);
    const u = i || a && ((p = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : p.body);
    return u ? Ss.createPortal(/* @__PURE__ */ g.jsx(Be.div, { ...s, ref: r }), u) : null;
  }, "Portal")
), MD = Object.defineProperty, zr = (e, t) => MD(e, "name", { value: t, configurable: !0 });
function Zk(e, t) {
  return w.useReducer((r, i) => t[r][i] ?? r, e);
}
zr(Zk, "useStateMachine");
var fr = /* @__PURE__ */ zr((e) => {
  const { present: t, children: r } = e, i = Jk(t), s = typeof r == "function" ? r({ present: i.isPresent }) : w.Children.only(r), a = e_(i.ref, t_(s));
  return typeof r == "function" || i.isPresent ? w.cloneElement(s, { ref: a }) : null;
}, "Presence");
function Jk(e) {
  const [t, r] = w.useState(), i = w.useRef(null), s = w.useRef(e), a = w.useRef("none"), c = w.useRef(void 0), u = e ? "mounted" : "unmounted", [p, f] = Zk(u, {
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
    p === "mounted" ? (a.current = c.current ?? ts(i.current), c.current = void 0) : a.current = "none";
  }, [p]), ft(() => {
    const h = i.current, m = s.current;
    if (m !== e) {
      const v = a.current, b = ts(h);
      e ? (c.current = b, f("MOUNT")) : b === "none" || (h == null ? void 0 : h.display) === "none" ? f("UNMOUNT") : f(m && v !== b ? "ANIMATION_OUT" : "UNMOUNT"), s.current = e;
    }
  }, [e, f]), ft(() => {
    if (t) {
      let h;
      const m = t.ownerDocument.defaultView ?? window, y = /* @__PURE__ */ zr((b) => {
        const S = ts(i.current).includes(CSS.escape(b.animationName));
        if (b.target === t && S && (f("ANIMATION_END"), !s.current)) {
          const C = t.style.animationFillMode;
          t.style.animationFillMode = "forwards", h = m.setTimeout(() => {
            t.style.animationFillMode === "forwards" && (t.style.animationFillMode = C);
          });
        }
      }, "handleAnimationEnd"), v = /* @__PURE__ */ zr((b) => {
        b.target === t && (a.current = ts(i.current));
      }, "handleAnimationStart");
      return t.addEventListener("animationstart", v), t.addEventListener("animationcancel", y), t.addEventListener("animationend", y), () => {
        m.clearTimeout(h), t.removeEventListener("animationstart", v), t.removeEventListener("animationcancel", y), t.removeEventListener("animationend", y);
      };
    } else
      f("ANIMATION_END");
  }, [t, f]), {
    isPresent: ["mounted", "unmountSuspended"].includes(p),
    ref: w.useCallback((h) => {
      if (h) {
        const m = getComputedStyle(h);
        i.current = m, c.current = ts(m);
      } else
        i.current = null;
      r(h);
    }, [])
  };
}
zr(Jk, "usePresence");
function lh(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
zr(lh, "setRef");
function e_(...e) {
  const t = w.useRef(e);
  return t.current = e, w.useCallback((r) => {
    const i = t.current;
    let s = !1;
    const a = i.map((c) => {
      const u = lh(c, r);
      return !s && typeof u == "function" && (s = !0), u;
    });
    if (s)
      return () => {
        for (let c = 0; c < a.length; c++) {
          const u = a[c];
          typeof u == "function" ? u() : lh(i[c], null);
        }
      };
  }, []);
}
zr(e_, "useStableComposedRefs");
function ts(e) {
  return (e == null ? void 0 : e.animationName) || "none";
}
zr(ts, "getAnimationName");
function t_(e) {
  var i, s;
  let t = (i = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : i.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
zr(t_, "getElementRef");
var ND = Object.defineProperty, hm = (e, t) => ND(e, "name", { value: t, configurable: !0 }), Rc = 0, rr = null;
function PD(e) {
  return Es(), e.children;
}
hm(PD, "FocusGuards");
function Es() {
  w.useEffect(() => {
    rr || (rr = { start: ch(), end: ch() });
    const { start: e, end: t } = rr;
    return document.body.firstElementChild !== e && document.body.insertAdjacentElement("afterbegin", e), document.body.lastElementChild !== t && document.body.insertAdjacentElement("beforeend", t), Rc++, () => {
      Rc === 1 && (rr == null || rr.start.remove(), rr == null || rr.end.remove(), rr = null), Rc = Math.max(0, Rc - 1);
    };
  }, []);
}
hm(Es, "useFocusGuards");
function ch() {
  const e = document.createElement("span");
  return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
hm(ch, "createFocusGuard");
var ir = function() {
  return ir = Object.assign || function(t) {
    for (var r, i = 1, s = arguments.length; i < s; i++) {
      r = arguments[i];
      for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, ir.apply(this, arguments);
};
function n_(e, t) {
  var r = {};
  for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (r[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, i = Object.getOwnPropertySymbols(e); s < i.length; s++)
      t.indexOf(i[s]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[s]) && (r[i[s]] = e[i[s]]);
  return r;
}
function RD(e, t, r) {
  if (r || arguments.length === 2) for (var i = 0, s = t.length, a; i < s; i++)
    (a || !(i in t)) && (a || (a = Array.prototype.slice.call(t, 0, i)), a[i] = t[i]);
  return e.concat(a || Array.prototype.slice.call(t));
}
var Yc = "right-scroll-bar-position", Gc = "width-before-scroll-bar", jD = "with-scroll-bars-hidden", ID = "--removed-body-scroll-bar-size";
function wp(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function TD(e, t) {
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
var DD = typeof window < "u" ? w.useLayoutEffect : w.useEffect, rx = /* @__PURE__ */ new WeakMap();
function AD(e, t) {
  var r = TD(null, function(i) {
    return e.forEach(function(s) {
      return wp(s, i);
    });
  });
  return DD(function() {
    var i = rx.get(r);
    if (i) {
      var s = new Set(i), a = new Set(e), c = r.current;
      s.forEach(function(u) {
        a.has(u) || wp(u, null);
      }), a.forEach(function(u) {
        s.has(u) || wp(u, c);
      });
    }
    rx.set(r, e);
  }, [e]), r;
}
function zD(e) {
  return e;
}
function OD(e, t) {
  t === void 0 && (t = zD);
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
      var p = function() {
        var h = c;
        c = [], h.forEach(a);
      }, f = function() {
        return Promise.resolve().then(p);
      };
      f(), r = {
        push: function(h) {
          c.push(h), f();
        },
        filter: function(h) {
          return c = c.filter(h), r;
        }
      };
    }
  };
  return s;
}
function LD(e) {
  e === void 0 && (e = {});
  var t = OD(null);
  return t.options = ir({ async: !0, ssr: !1 }, e), t;
}
var r_ = function(e) {
  var t = e.sideCar, r = n_(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var i = t.read();
  if (!i)
    throw new Error("Sidecar medium not found");
  return w.createElement(i, ir({}, r));
};
r_.isSideCarExport = !0;
function $D(e, t) {
  return e.useMedium(t), r_;
}
var o_ = LD(), bp = function() {
}, Ou = w.forwardRef(function(e, t) {
  var r = w.useRef(null), i = w.useState({
    onScrollCapture: bp,
    onWheelCapture: bp,
    onTouchMoveCapture: bp
  }), s = i[0], a = i[1], c = e.forwardProps, u = e.children, p = e.className, f = e.removeScrollBar, h = e.enabled, m = e.shards, y = e.sideCar, v = e.noRelative, b = e.noIsolation, k = e.inert, S = e.allowPinchZoom, C = e.as, N = C === void 0 ? "div" : C, E = e.gapMode, M = n_(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), D = y, R = AD([r, t]), z = ir(ir({}, M), s);
  return w.createElement(
    w.Fragment,
    null,
    h && w.createElement(D, { sideCar: o_, removeScrollBar: f, shards: m, noRelative: v, noIsolation: b, inert: k, setCallbacks: a, allowPinchZoom: !!S, lockRef: r, gapMode: E }),
    c ? w.cloneElement(w.Children.only(u), ir(ir({}, z), { ref: R })) : w.createElement(N, ir({}, z, { className: p, ref: R }), u)
  );
});
Ou.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Ou.classNames = {
  fullWidth: Gc,
  zeroRight: Yc
};
var FD = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function HD() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = FD();
  return t && e.setAttribute("nonce", t), e;
}
function VD(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function BD(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var WD = function() {
  var e = 0, t = null;
  return {
    add: function(r) {
      e == 0 && (t = HD()) && (VD(t, r), BD(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, UD = function() {
  var e = WD();
  return function(t, r) {
    w.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && r]);
  };
}, i_ = function() {
  var e = UD(), t = function(r) {
    var i = r.styles, s = r.dynamic;
    return e(i, s), null;
  };
  return t;
}, YD = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, kp = function(e) {
  return parseInt(e || "", 10) || 0;
}, GD = function(e) {
  var t = window.getComputedStyle(document.body), r = t[e === "padding" ? "paddingLeft" : "marginLeft"], i = t[e === "padding" ? "paddingTop" : "marginTop"], s = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [kp(r), kp(i), kp(s)];
}, XD = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return YD;
  var t = GD(e), r = document.documentElement.clientWidth, i = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, i - r + t[2] - t[0])
  };
}, qD = i_(), fs = "data-scroll-locked", KD = function(e, t, r, i) {
  var s = e.left, a = e.top, c = e.right, u = e.gap;
  return r === void 0 && (r = "margin"), `
  .`.concat(jD, ` {
   overflow: hidden `).concat(i, `;
   padding-right: `).concat(u, "px ").concat(i, `;
  }
  body[`).concat(fs, `] {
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
  
  .`).concat(Yc, ` {
    right: `).concat(u, "px ").concat(i, `;
  }
  
  .`).concat(Gc, ` {
    margin-right: `).concat(u, "px ").concat(i, `;
  }
  
  .`).concat(Yc, " .").concat(Yc, ` {
    right: 0 `).concat(i, `;
  }
  
  .`).concat(Gc, " .").concat(Gc, ` {
    margin-right: 0 `).concat(i, `;
  }
  
  body[`).concat(fs, `] {
    `).concat(ID, ": ").concat(u, `px;
  }
`);
}, ox = function() {
  var e = parseInt(document.body.getAttribute(fs) || "0", 10);
  return isFinite(e) ? e : 0;
}, QD = function() {
  w.useEffect(function() {
    return document.body.setAttribute(fs, (ox() + 1).toString()), function() {
      var e = ox() - 1;
      e <= 0 ? document.body.removeAttribute(fs) : document.body.setAttribute(fs, e.toString());
    };
  }, []);
}, ZD = function(e) {
  var t = e.noRelative, r = e.noImportant, i = e.gapMode, s = i === void 0 ? "margin" : i;
  QD();
  var a = w.useMemo(function() {
    return XD(s);
  }, [s]);
  return w.createElement(qD, { styles: KD(a, !t, s, r ? "" : "!important") });
}, uh = !1;
if (typeof window < "u")
  try {
    var jc = Object.defineProperty({}, "passive", {
      get: function() {
        return uh = !0, !0;
      }
    });
    window.addEventListener("test", jc, jc), window.removeEventListener("test", jc, jc);
  } catch {
    uh = !1;
  }
var Zi = uh ? { passive: !1 } : !1, JD = function(e) {
  return e.tagName === "TEXTAREA";
}, s_ = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var r = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    r[t] !== "hidden" && // contains scroll inside self
    !(r.overflowY === r.overflowX && !JD(e) && r[t] === "visible")
  );
}, eA = function(e) {
  return s_(e, "overflowY");
}, tA = function(e) {
  return s_(e, "overflowX");
}, ix = function(e, t) {
  var r = t.ownerDocument, i = t;
  do {
    typeof ShadowRoot < "u" && i instanceof ShadowRoot && (i = i.host);
    var s = a_(e, i);
    if (s) {
      var a = l_(e, i), c = a[1], u = a[2];
      if (c > u)
        return !0;
    }
    i = i.parentNode;
  } while (i && i !== r.body);
  return !1;
}, nA = function(e) {
  var t = e.scrollTop, r = e.scrollHeight, i = e.clientHeight;
  return [
    t,
    r,
    i
  ];
}, rA = function(e) {
  var t = e.scrollLeft, r = e.scrollWidth, i = e.clientWidth;
  return [
    t,
    r,
    i
  ];
}, a_ = function(e, t) {
  return e === "v" ? eA(t) : tA(t);
}, l_ = function(e, t) {
  return e === "v" ? nA(t) : rA(t);
}, oA = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, iA = function(e, t, r, i, s) {
  var a = oA(e, window.getComputedStyle(t).direction), c = a * i, u = r.target, p = t.contains(u), f = !1, h = c > 0, m = 0, y = 0;
  do {
    if (!u)
      break;
    var v = l_(e, u), b = v[0], k = v[1], S = v[2], C = k - S - a * b;
    (b || C) && a_(e, u) && (m += C, y += b);
    var N = u.parentNode;
    u = N && N.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? N.host : N;
  } while (
    // portaled content
    !p && u !== document.body || // self content
    p && (t.contains(u) || t === u)
  );
  return (h && Math.abs(m) < 1 || !h && Math.abs(y) < 1) && (f = !0), f;
}, Ic = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, sx = function(e) {
  return [e.deltaX, e.deltaY];
}, ax = function(e) {
  return e && "current" in e ? e.current : e;
}, sA = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, aA = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, lA = 0, Ji = [];
function cA(e) {
  var t = w.useRef([]), r = w.useRef([0, 0]), i = w.useRef(), s = w.useState(lA++)[0], a = w.useState(i_)[0], c = w.useRef(e);
  w.useEffect(function() {
    c.current = e;
  }, [e]), w.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(s));
      var k = RD([e.lockRef.current], (e.shards || []).map(ax), !0).filter(Boolean);
      return k.forEach(function(S) {
        return S.classList.add("allow-interactivity-".concat(s));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(s)), k.forEach(function(S) {
          return S.classList.remove("allow-interactivity-".concat(s));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var u = w.useCallback(function(k, S) {
    if ("touches" in k && k.touches.length === 2 || k.type === "wheel" && k.ctrlKey)
      return !c.current.allowPinchZoom;
    var C = Ic(k), N = r.current, E = "deltaX" in k ? k.deltaX : N[0] - C[0], M = "deltaY" in k ? k.deltaY : N[1] - C[1], D, R = k.target, z = Math.abs(E) > Math.abs(M) ? "h" : "v";
    if ("touches" in k && z === "h" && R.type === "range")
      return !1;
    var L = window.getSelection(), H = L && L.anchorNode, X = H ? H === R || H.contains(R) : !1;
    if (X)
      return !1;
    var U = ix(z, R);
    if (!U)
      return !0;
    if (U ? D = z : (D = z === "v" ? "h" : "v", U = ix(z, R)), !U)
      return !1;
    if (!i.current && "changedTouches" in k && (E || M) && (i.current = D), !D)
      return !0;
    var Q = i.current || D;
    return iA(Q, S, k, Q === "h" ? E : M);
  }, []), p = w.useCallback(function(k) {
    var S = k;
    if (!(!Ji.length || Ji[Ji.length - 1] !== a)) {
      var C = "deltaY" in S ? sx(S) : Ic(S), N = t.current.filter(function(D) {
        return D.name === S.type && (D.target === S.target || S.target === D.shadowParent) && sA(D.delta, C);
      })[0];
      if (N && N.should) {
        S.cancelable && S.preventDefault();
        return;
      }
      if (!N) {
        var E = (c.current.shards || []).map(ax).filter(Boolean).filter(function(D) {
          return D.contains(S.target);
        }), M = E.length > 0 ? u(S, E[0]) : !c.current.noIsolation;
        M && S.cancelable && S.preventDefault();
      }
    }
  }, []), f = w.useCallback(function(k, S, C, N) {
    var E = { name: k, delta: S, target: C, should: N, shadowParent: uA(C) };
    t.current.push(E), setTimeout(function() {
      t.current = t.current.filter(function(M) {
        return M !== E;
      });
    }, 1);
  }, []), h = w.useCallback(function(k) {
    r.current = Ic(k), i.current = void 0;
  }, []), m = w.useCallback(function(k) {
    f(k.type, sx(k), k.target, u(k, e.lockRef.current));
  }, []), y = w.useCallback(function(k) {
    f(k.type, Ic(k), k.target, u(k, e.lockRef.current));
  }, []);
  w.useEffect(function() {
    return Ji.push(a), e.setCallbacks({
      onScrollCapture: m,
      onWheelCapture: m,
      onTouchMoveCapture: y
    }), document.addEventListener("wheel", p, Zi), document.addEventListener("touchmove", p, Zi), document.addEventListener("touchstart", h, Zi), function() {
      Ji = Ji.filter(function(k) {
        return k !== a;
      }), document.removeEventListener("wheel", p, Zi), document.removeEventListener("touchmove", p, Zi), document.removeEventListener("touchstart", h, Zi);
    };
  }, []);
  var v = e.removeScrollBar, b = e.inert;
  return w.createElement(
    w.Fragment,
    null,
    b ? w.createElement(a, { styles: aA(s) }) : null,
    v ? w.createElement(ZD, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function uA(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const dA = $D(o_, cA);
var el = w.forwardRef(function(e, t) {
  return w.createElement(Ou, ir({}, e, { ref: t, sideCar: dA }));
});
el.classNames = Ou.classNames;
var fA = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, es = /* @__PURE__ */ new WeakMap(), Tc = /* @__PURE__ */ new WeakMap(), Dc = {}, _p = 0, c_ = function(e) {
  return e && (e.host || c_(e.parentNode));
}, pA = function(e, t) {
  return t.map(function(r) {
    if (e.contains(r))
      return r;
    var i = c_(r);
    return i && e.contains(i) ? i : (console.error("aria-hidden", r, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(r) {
    return !!r;
  });
}, hA = function(e, t, r, i) {
  var s = pA(t, Array.isArray(e) ? e : [e]);
  Dc[r] || (Dc[r] = /* @__PURE__ */ new WeakMap());
  var a = Dc[r], c = [], u = /* @__PURE__ */ new Set(), p = new Set(s), f = function(m) {
    !m || u.has(m) || (u.add(m), f(m.parentNode));
  };
  s.forEach(f);
  var h = function(m) {
    !m || p.has(m) || Array.prototype.forEach.call(m.children, function(y) {
      if (u.has(y))
        h(y);
      else
        try {
          var v = y.getAttribute(i), b = v !== null && v !== "false", k = (es.get(y) || 0) + 1, S = (a.get(y) || 0) + 1;
          es.set(y, k), a.set(y, S), c.push(y), k === 1 && b && Tc.set(y, !0), S === 1 && y.setAttribute(r, "true"), b || y.setAttribute(i, "true");
        } catch (C) {
          console.error("aria-hidden: cannot operate on ", y, C);
        }
    });
  };
  return h(t), u.clear(), _p++, function() {
    c.forEach(function(m) {
      var y = es.get(m) - 1, v = a.get(m) - 1;
      es.set(m, y), a.set(m, v), y || (Tc.has(m) || m.removeAttribute(i), Tc.delete(m)), v || m.removeAttribute(r);
    }), _p--, _p || (es = /* @__PURE__ */ new WeakMap(), es = /* @__PURE__ */ new WeakMap(), Tc = /* @__PURE__ */ new WeakMap(), Dc = {});
  };
}, Lu = function(e, t, r) {
  r === void 0 && (r = "data-aria-hidden");
  var i = Array.from(Array.isArray(e) ? e : [e]), s = fA(e);
  return s ? (i.push.apply(i, Array.from(s.querySelectorAll("[aria-live], script"))), hA(i, s, r, "aria-hidden")) : function() {
    return null;
  };
}, mA = Object.defineProperty, gn = (e, t) => mA(e, "name", { value: t, configurable: !0 }), mm = "Dialog", [u_, YL] = /* @__PURE__ */ Pn(mm), [gA, pr] = u_(mm), d_ = /* @__PURE__ */ gn((e) => {
  const {
    __scopeDialog: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    modal: c = !0
  } = e, u = w.useRef(null), p = w.useRef(null), { nodes: f, registry: h } = Au(), [m, y] = Ar({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: mm
  }), [v, b] = w.useState(0), [k, S] = w.useState(0);
  return /* @__PURE__ */ g.jsx(
    gA,
    {
      scope: t,
      triggerRef: u,
      contentRef: p,
      contentId: _t(),
      titleId: _t(),
      descriptionId: _t(),
      titlePresent: v > 0,
      descriptionPresent: k > 0,
      setTitleCount: b,
      setDescriptionCount: S,
      open: m,
      onOpenChange: y,
      onOpenToggle: w.useCallback(() => y((C) => !C), [y]),
      modal: c,
      branchNodes: f,
      branchRegistry: h,
      children: r
    }
  );
}, "Dialog"), f_ = "DialogPortal", [yA, p_] = u_(f_, {
  forceMount: void 0
}), h_ = /* @__PURE__ */ gn((e) => {
  const { __scopeDialog: t, forceMount: r, children: i, container: s } = e, a = pr(f_, t);
  return /* @__PURE__ */ g.jsx(yA, { scope: t, forceMount: r, children: w.Children.map(i, (c) => /* @__PURE__ */ g.jsx(fr, { present: r || a.open, children: /* @__PURE__ */ g.jsx(Ja, { asChild: !0, container: s, children: c }) })) });
}, "DialogPortal"), dh = "DialogOverlay", m_ = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ gn(function(t, r) {
    const i = p_(dh, t.__scopeDialog), { forceMount: s = i.forceMount, ...a } = t, c = pr(dh, t.__scopeDialog);
    return c.modal ? /* @__PURE__ */ g.jsx(fr, { present: s || c.open, children: /* @__PURE__ */ g.jsx(xA, { ...a, ref: r }) }) : null;
  }, "DialogOverlay")
), vA = /* @__PURE__ */ Xn("DialogOverlay.RemoveScroll"), xA = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ gn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = pr(dh, i), c = Vk(), u = Ve(r, c);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ g.jsx(
        el,
        {
          as: vA,
          allowPinchZoom: !0,
          shards: w.useMemo(
            () => [a.contentRef, ...a.branchNodes.map((p) => ({ current: p }))],
            [a.contentRef, a.branchNodes]
          ),
          children: /* @__PURE__ */ g.jsx(
            Be.div,
            {
              "data-state": gm(a.open),
              ...s,
              ref: u,
              style: { pointerEvents: "auto", ...s.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), Oa = "DialogContent", g_ = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ gn(function(t, r) {
    const i = p_(Oa, t.__scopeDialog), { forceMount: s = i.forceMount, ...a } = t, c = pr(Oa, t.__scopeDialog);
    return /* @__PURE__ */ g.jsx(fr, { present: s || c.open, children: c.modal ? /* @__PURE__ */ g.jsx(wA, { ...a, ref: r }) : /* @__PURE__ */ g.jsx(bA, { ...a, ref: r }) });
  }, "DialogContent")
), wA = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ gn(function(t, r) {
    const i = pr(Oa, t.__scopeDialog), s = w.useRef(null), a = Ve(r, i.contentRef, s);
    return w.useEffect(() => {
      const c = s.current;
      if (c) return Lu(c);
    }, []), /* @__PURE__ */ g.jsx(
      y_,
      {
        ...t,
        ref: a,
        trapFocus: i.open,
        disableOutsidePointerEvents: i.open,
        onCloseAutoFocus: Re(t.onCloseAutoFocus, (c) => {
          var u;
          c.preventDefault(), (u = i.triggerRef.current) == null || u.focus();
        }),
        onPointerDownOutside: Re(t.onPointerDownOutside, (c) => {
          const u = c.detail.originalEvent, p = u.button === 0 && u.ctrlKey === !0;
          (u.button === 2 || p) && c.preventDefault();
        }),
        onFocusOutside: Re(
          t.onFocusOutside,
          (c) => c.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), bA = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ gn(function(t, r) {
    const i = pr(Oa, t.__scopeDialog), s = w.useRef(!1), a = w.useRef(!1);
    return /* @__PURE__ */ g.jsx(
      y_,
      {
        ...t,
        ref: r,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (c) => {
          var u, p;
          (u = t.onCloseAutoFocus) == null || u.call(t, c), c.defaultPrevented || (s.current || (p = i.triggerRef.current) == null || p.focus(), c.preventDefault()), s.current = !1, a.current = !1;
        },
        onInteractOutside: (c) => {
          var f, h;
          (f = t.onInteractOutside) == null || f.call(t, c), c.defaultPrevented || (s.current = !0, c.detail.originalEvent.type === "pointerdown" && (a.current = !0));
          const u = c.target;
          ((h = i.triggerRef.current) == null ? void 0 : h.contains(u)) && c.preventDefault(), c.detail.originalEvent.type === "focusin" && a.current && c.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), y_ = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ gn(function(t, r) {
    const {
      __scopeDialog: i,
      trapFocus: s,
      onOpenAutoFocus: a,
      onCloseAutoFocus: c,
      "aria-describedby": u,
      children: p,
      ...f
    } = t, h = pr(Oa, i);
    return Es(), /* @__PURE__ */ g.jsx(Du, { registry: h.branchRegistry, children: /* @__PURE__ */ g.jsx(
      Tu,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: h.branchNodes,
        onMountAutoFocus: a,
        onUnmountAutoFocus: c,
        children: /* @__PURE__ */ g.jsx(
          Za,
          {
            role: "dialog",
            id: h.contentId,
            "aria-labelledby": h.titlePresent ? h.titleId : void 0,
            "aria-describedby": h.descriptionPresent ? v_(u, h.descriptionId) : u,
            "data-state": gm(h.open),
            ...f,
            ref: r,
            deferPointerDownOutside: !0,
            onDismiss: () => h.onOpenChange(!1),
            children: p
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), kA = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ gn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = pr("DialogTitle", i), { setTitleCount: c } = a;
    return ft(() => (c((u) => u + 1), () => c((u) => u - 1)), [c]), /* @__PURE__ */ g.jsx(Be.h2, { id: a.titleId, ...s, ref: r });
  }, "DialogTitle")
), _A = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ gn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = pr("DialogDescription", i), { setDescriptionCount: c } = a;
    return ft(() => (c((u) => u + 1), () => c((u) => u - 1)), [c]), /* @__PURE__ */ g.jsx(Be.p, { id: a.descriptionId, ...s, ref: r });
  }, "DialogDescription")
), SA = "DialogClose", CA = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ gn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = pr(SA, i);
    return /* @__PURE__ */ g.jsx(
      Be.button,
      {
        type: "button",
        ...s,
        ref: r,
        onClick: Re(t.onClick, () => a.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function v_(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
gn(v_, "concatAriaDescribedby");
function gm(e) {
  return e ? "open" : "closed";
}
gn(gm, "getState");
var EA = Object.defineProperty, bt = (e, t) => EA(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function $u(e) {
  const t = e + "CollectionProvider", [r, i] = /* @__PURE__ */ Pn(t), [s, a] = r(
    t,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), c = /* @__PURE__ */ bt((k) => {
    const { scope: S, children: C } = k, N = w.useRef(null), E = w.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ g.jsx(s, { scope: S, itemMap: E, collectionRef: N, children: C });
  }, "CollectionProvider");
  c.displayName = t;
  const u = e + "CollectionSlot", p = /* @__PURE__ */ Xn(u), f = w.forwardRef(
    (k, S) => {
      const { scope: C, children: N } = k, E = a(u, C), M = Ve(S, E.collectionRef);
      return /* @__PURE__ */ g.jsx(p, { ref: M, children: N });
    }
  );
  f.displayName = u;
  const h = e + "CollectionItemSlot", m = "data-radix-collection-item", y = /* @__PURE__ */ Xn(h), v = w.forwardRef(
    (k, S) => {
      const { scope: C, children: N, ...E } = k, M = w.useRef(null), D = Ve(S, M), R = a(h, C);
      return w.useEffect(() => (R.itemMap.set(M, { ref: M, ...E }), () => void R.itemMap.delete(M))), /* @__PURE__ */ g.jsx(y, { [m]: "", ref: D, children: N });
    }
  );
  v.displayName = h;
  function b(k) {
    const S = a(e + "CollectionConsumer", k);
    return w.useCallback(() => {
      const N = S.collectionRef.current;
      if (!N) return [];
      const E = Array.from(N.querySelectorAll(`[${m}]`));
      return Array.from(S.itemMap.values()).sort(
        (R, z) => E.indexOf(R.ref.current) - E.indexOf(z.ref.current)
      );
    }, [S.collectionRef, S.itemMap]);
  }
  return bt(b, "useCollection"), [
    { Provider: c, Slot: f, ItemSlot: v },
    b,
    i
  ];
}
bt($u, "createCollection");
var lx = /* @__PURE__ */ new WeakMap(), dt, fn, Ac = (fn = class extends Map {
  constructor(r) {
    super(r);
    wy(this, dt);
    Gf(this, dt, [...super.keys()]), lx.set(this, !0);
  }
  set(r, i) {
    return lx.get(this) && !this.has(r) && Dt(this, dt).push(r), super.set(r, i), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(r, i, s) {
    const a = this.has(i), c = a ? this.size : this.size + 1, u = ym(r), p = u >= 0 ? Math.min(u, c - 1) : Math.max(c + u, 0);
    if (a ? Dt(this, dt).indexOf(i) === p : p === this.size)
      return this.set(i, s), this;
    const f = Dt(this, dt).filter((m) => m !== i);
    f.splice(p, 0, i);
    const h = f.map((m) => [
      m,
      m === i ? s : this.get(m)
    ]);
    this.clear();
    for (const [m, y] of h)
      this.set(m, y);
    return this;
  }
  with(r, i, s) {
    const a = new fn(this);
    return a.insert(r, i, s), a;
  }
  before(r) {
    const i = Dt(this, dt).indexOf(r) - 1;
    if (!(i < 0))
      return this.entryAt(i);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(r, i, s) {
    const a = Dt(this, dt).indexOf(r);
    if (a === -1)
      return this;
    const c = Dt(this, dt).indexOf(i), u = c !== -1 && c < a ? a - 1 : a;
    return this.insert(u, i, s);
  }
  after(r) {
    let i = Dt(this, dt).indexOf(r);
    if (i = i === -1 || i === this.size - 1 ? -1 : i + 1, i !== -1)
      return this.entryAt(i);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(r, i, s) {
    const a = Dt(this, dt).indexOf(r);
    if (a === -1)
      return this;
    const c = Dt(this, dt).indexOf(i), u = c !== -1 && c <= a ? a : a + 1;
    return this.insert(u, i, s);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return Gf(this, dt, []), super.clear();
  }
  delete(r) {
    const i = super.delete(r);
    return i && Dt(this, dt).splice(Dt(this, dt).indexOf(r), 1), i;
  }
  deleteAt(r) {
    const i = this.keyAt(r);
    return i !== void 0 ? this.delete(i) : !1;
  }
  at(r) {
    const i = Xc(Dt(this, dt), r);
    if (i !== void 0)
      return this.get(i);
  }
  entryAt(r) {
    const i = Xc(Dt(this, dt), r);
    if (i !== void 0)
      return [i, this.get(i)];
  }
  indexOf(r) {
    return Dt(this, dt).indexOf(r);
  }
  keyAt(r) {
    return Xc(Dt(this, dt), r);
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
    return new fn(s);
  }
  map(r, i) {
    const s = [];
    let a = 0;
    for (const c of this)
      s.push([c[0], Reflect.apply(r, i, [c, a, this])]), a++;
    return new fn(s);
  }
  reduce(...r) {
    const [i, s] = r, a = r.length > 1;
    if (!a && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let c = 0, u = s;
    for (const p of this)
      c === 0 && !a ? u = p : u = Reflect.apply(i, this, [u, p, c, this]), c++;
    return u;
  }
  reduceRight(...r) {
    const [i, s] = r, a = r.length > 1;
    if (!a && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let c = s;
    for (let u = this.size - 1; u >= 0; u--) {
      const p = this.entryAt(u);
      u === this.size - 1 && !a ? c = p : c = Reflect.apply(i, this, [c, p, u, this]);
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
    return new fn(i);
  }
  toReversed() {
    const r = new fn();
    for (let i = this.size - 1; i >= 0; i--) {
      const s = this.keyAt(i), a = this.get(s);
      r.set(s, a);
    }
    return r;
  }
  toSpliced(...r) {
    const i = [...this.entries()];
    return i.splice(...r), new fn(i);
  }
  slice(r, i) {
    const s = new fn();
    for (const a of Dt(this, dt).slice(r, i))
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
}, dt = new WeakMap(), bt(fn, "OrderedDict"), fn);
function Xc(e, t) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(e, t);
  const r = x_(e, t);
  return r === -1 ? void 0 : e[r];
}
bt(Xc, "at");
function x_(e, t) {
  const r = e.length, i = ym(t), s = i >= 0 ? i : r + i;
  return s < 0 || s >= r ? -1 : s;
}
bt(x_, "toSafeIndex");
function ym(e) {
  return e !== e || e === 0 ? 0 : Math.trunc(e);
}
bt(ym, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function MA(e) {
  const t = e + "CollectionProvider", [r, i] = /* @__PURE__ */ Pn(t), [s, a] = r(t);
  s.displayName = e + "CollectionStableContextProvider";
  const [c, u] = r(t);
  c.displayName = e + "CollectionStatefulContextProvider";
  const p = /* @__PURE__ */ bt(({ state: R, ...z }) => R ? /* @__PURE__ */ g.jsx(h, { ...z, state: R }) : /* @__PURE__ */ g.jsx(f, { ...z }), "CollectionProvider");
  p.displayName = t;
  const f = /* @__PURE__ */ bt((R) => {
    const z = N();
    return /* @__PURE__ */ g.jsx(h, { ...R, state: z });
  }, "CollectionInit");
  f.displayName = e + "CollectionInit";
  const h = /* @__PURE__ */ bt((R) => {
    const { scope: z, children: L, state: H } = R, X = w.useRef(null), [U, Q] = w.useState(
      null
    ), Y = Ve(X, Q), [I, W] = H, V = w.useRef(
      new Ac()
    ), F = w.useCallback(() => {
      const j = V.current;
      return k_(j) || j.sort(qc), j;
    }, []);
    return w.useEffect(() => {
      if (!U)
        return;
      const j = __(() => {
        W(($) => {
          const O = $.toSorted(qc);
          return O.some(([A], ee) => $.keyAt(ee) !== A) ? O : $;
        });
      });
      return j.observe(U, {
        childList: !0,
        subtree: !0
      }), () => {
        j.disconnect();
      };
    }, [U, W]), /* @__PURE__ */ g.jsx(
      s,
      {
        scope: z,
        collectionElementRef: Y,
        collectionElementRefObject: X,
        getCollection: F,
        setCollection: W,
        registryRef: V,
        children: /* @__PURE__ */ g.jsx(
          c,
          {
            scope: z,
            collectionElement: U,
            collection: I,
            children: L
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  h.displayName = e + "CollectionProviderImpl";
  const m = e + "CollectionSlot", y = /* @__PURE__ */ Xn(m), v = w.forwardRef(
    (R, z) => {
      const { scope: L, children: H } = R, X = a(m, L), U = Ve(z, X.collectionElementRef);
      return /* @__PURE__ */ g.jsx(y, { ref: U, children: H });
    }
  );
  v.displayName = m;
  const b = e + "CollectionItemSlot", k = "data-radix-collection-item", S = /* @__PURE__ */ Xn(b), C = w.forwardRef(
    (R, z) => {
      const { scope: L, children: H, ...X } = R, U = w.useRef(null), Q = a(b, L), { setCollection: Y, registryRef: I } = Q, W = w.useRef(X);
      w_(W.current, X) || (W.current = X);
      const V = W.current, F = w.useCallback(
        (O) => {
          const T = I.current;
          O ? T.set(O, {
            ...W.current,
            element: O
          }) : U.current && T.delete(U.current);
        },
        [I]
      ), j = Ve(z, F, U);
      ft(() => {
        const O = U.current, T = I.current;
        O && T.has(O) && T.set(O, { ...V, element: O });
      }, [V, I]);
      const $ = w.useRef(null);
      return w.useEffect(() => {
        const O = U.current, T = $.current;
        ((T == null ? void 0 : T.element) ?? null) === O && (!O || (T == null ? void 0 : T.itemData) === V) || ($.current = O ? { element: O, itemData: V } : null, Y((A) => {
          const ee = new Ac(A);
          return T && T.element !== O && ee.delete(T.element), O && ee.set(O, { ...V, element: O }), ee.sort(qc);
        }));
      }), w.useEffect(() => () => {
        const O = $.current;
        $.current = null, O && Y((T) => {
          if (!T.has(O.element))
            return T;
          const A = new Ac(T);
          return A.delete(O.element), A;
        });
      }, [Y]), /* @__PURE__ */ g.jsx(S, { [k]: "", ref: j, children: H });
    }
  );
  C.displayName = b;
  function N() {
    return w.useState(new Ac());
  }
  bt(N, "useInitCollection");
  function E(R) {
    const { collection: z } = u(e + "CollectionConsumer", R);
    return z;
  }
  bt(E, "useCollection");
  function M(R) {
    const { getCollection: z } = a(e + "CollectionConsumer", R);
    return z;
  }
  return bt(M, "useGetCollection"), [
    { Provider: p, Slot: v, ItemSlot: C },
    {
      createCollectionScope: i,
      useCollection: E,
      useGetCollection: M,
      useInitCollection: N
    }
  ];
}
bt(MA, "createCollection");
function w_(e, t) {
  if (e === t) return !0;
  if (typeof e != "object" || typeof t != "object" || e == null || t == null) return !1;
  const r = Object.keys(e), i = Object.keys(t);
  if (r.length !== i.length) return !1;
  for (const s of r)
    if (!Object.prototype.hasOwnProperty.call(t, s) || e[s] !== t[s]) return !1;
  return !0;
}
bt(w_, "shallowEqual");
function b_(e, t) {
  return !!(t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING);
}
bt(b_, "isElementPreceding");
function k_(e) {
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
bt(k_, "isInDocumentOrder");
function qc(e, t) {
  return !e[1].element || !t[1].element ? 0 : b_(e[1].element, t[1].element) ? -1 : 1;
}
bt(qc, "sortByDocumentPosition");
function __(e) {
  return new MutationObserver((r) => {
    for (const i of r)
      if (i.type === "childList") {
        e();
        return;
      }
  });
}
bt(__, "getChildListObserver");
var NA = Object.defineProperty, PA = (e, t) => NA(e, "name", { value: t, configurable: !0 }), RA = {
  LTR: "ltr"
}, jA = w.createContext(void 0);
function Fu(e) {
  const t = w.useContext(jA);
  return e || t || RA.LTR;
}
PA(Fu, "useDirection");
const IA = ["top", "right", "bottom", "left"], wo = Math.min, Ir = Math.max, pu = Math.round, zc = Math.floor, Tr = (e) => ({
  x: e,
  y: e
}), TA = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function S_(e, t, r) {
  return Ir(e, wo(t, r));
}
function Or(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function bo(e) {
  return e.split("-")[0];
}
function Ms(e) {
  return e.split("-")[1];
}
function vm(e) {
  return e === "x" ? "y" : "x";
}
function xm(e) {
  return e === "y" ? "height" : "width";
}
function sr(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function wm(e) {
  return vm(sr(e));
}
function DA(e, t, r) {
  r === void 0 && (r = !1);
  const i = Ms(e), s = wm(e), a = xm(s);
  let c = s === "x" ? i === (r ? "end" : "start") ? "right" : "left" : i === "start" ? "bottom" : "top";
  return t.reference[a] > t.floating[a] && (c = hu(c)), [c, hu(c)];
}
function AA(e) {
  const t = hu(e);
  return [fh(e), t, fh(t)];
}
function fh(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const cx = ["left", "right"], ux = ["right", "left"], zA = ["top", "bottom"], OA = ["bottom", "top"];
function LA(e, t, r) {
  switch (e) {
    case "top":
    case "bottom":
      return r ? t ? ux : cx : t ? cx : ux;
    case "left":
    case "right":
      return t ? zA : OA;
    default:
      return [];
  }
}
function $A(e, t, r, i) {
  const s = Ms(e);
  let a = LA(bo(e), r === "start", i);
  return s && (a = a.map((c) => c + "-" + s), t && (a = a.concat(a.map(fh)))), a;
}
function hu(e) {
  const t = bo(e);
  return TA[t] + e.slice(t.length);
}
function FA(e) {
  var t, r, i, s;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (r = e.right) != null ? r : 0,
    bottom: (i = e.bottom) != null ? i : 0,
    left: (s = e.left) != null ? s : 0
  };
}
function C_(e) {
  return typeof e != "number" ? FA(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function mu(e) {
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
function dx(e, t, r) {
  let {
    reference: i,
    floating: s
  } = e;
  const a = sr(t), c = wm(t), u = xm(c), p = bo(t), f = a === "y", h = i.x + i.width / 2 - s.width / 2, m = i.y + i.height / 2 - s.height / 2, y = i[u] / 2 - s[u] / 2;
  let v;
  switch (p) {
    case "top":
      v = {
        x: h,
        y: i.y - s.height
      };
      break;
    case "bottom":
      v = {
        x: h,
        y: i.y + i.height
      };
      break;
    case "right":
      v = {
        x: i.x + i.width,
        y: m
      };
      break;
    case "left":
      v = {
        x: i.x - s.width,
        y: m
      };
      break;
    default:
      v = {
        x: i.x,
        y: i.y
      };
  }
  const b = Ms(t);
  return b && (v[c] += y * (b === "end" ? 1 : -1) * (r && f ? -1 : 1)), v;
}
async function HA(e, t) {
  var r;
  t === void 0 && (t = {});
  const {
    x: i,
    y: s,
    platform: a,
    rects: c,
    elements: u,
    strategy: p
  } = e, {
    boundary: f = "clippingAncestors",
    rootBoundary: h = "viewport",
    elementContext: m = "floating",
    altBoundary: y = !1,
    padding: v = 0
  } = Or(t, e), b = C_(v), S = u[y ? m === "floating" ? "reference" : "floating" : m], C = mu(await a.getClippingRect({
    element: (r = await (a.isElement == null ? void 0 : a.isElement(S))) == null || r ? S : S.contextElement || await (a.getDocumentElement == null ? void 0 : a.getDocumentElement(u.floating)),
    boundary: f,
    rootBoundary: h,
    strategy: p
  })), N = m === "floating" ? {
    x: i,
    y: s,
    width: c.floating.width,
    height: c.floating.height
  } : c.reference, E = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(u.floating)), M = await (a.isElement == null ? void 0 : a.isElement(E)) && await (a.getScale == null ? void 0 : a.getScale(E)) || {
    x: 1,
    y: 1
  }, D = mu(a.convertOffsetParentRelativeRectToViewportRelativeRect ? await a.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: u,
    rect: N,
    offsetParent: E,
    strategy: p
  }) : N);
  return {
    top: (C.top - D.top + b.top) / M.y,
    bottom: (D.bottom - C.bottom + b.bottom) / M.y,
    left: (C.left - D.left + b.left) / M.x,
    right: (D.right - C.right + b.right) / M.x
  };
}
const VA = 50, BA = async (e, t, r) => {
  const {
    placement: i = "bottom",
    strategy: s = "absolute",
    middleware: a = [],
    platform: c
  } = r, u = c.detectOverflow ? c : {
    ...c,
    detectOverflow: HA
  }, p = await (c.isRTL == null ? void 0 : c.isRTL(t));
  let f = await c.getElementRects({
    reference: e,
    floating: t,
    strategy: s
  }), {
    x: h,
    y: m
  } = dx(f, i, p), y = i, v = 0;
  const b = {};
  for (let k = 0; k < a.length; k++) {
    const S = a[k];
    if (!S)
      continue;
    const {
      name: C,
      fn: N
    } = S, {
      x: E,
      y: M,
      data: D,
      reset: R
    } = await N({
      x: h,
      y: m,
      initialPlacement: i,
      placement: y,
      strategy: s,
      middlewareData: b,
      rects: f,
      platform: u,
      elements: {
        reference: e,
        floating: t
      }
    });
    h = E ?? h, m = M ?? m, b[C] = {
      ...b[C],
      ...D
    }, R && v < VA && (v++, typeof R == "object" && (R.placement && (y = R.placement), R.rects && (f = R.rects === !0 ? await c.getElementRects({
      reference: e,
      floating: t,
      strategy: s
    }) : R.rects), {
      x: h,
      y: m
    } = dx(f, y, p)), k = -1);
  }
  return {
    x: h,
    y: m,
    placement: y,
    strategy: s,
    middlewareData: b
  };
}, WA = (e) => ({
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
      middlewareData: p
    } = t, {
      element: f,
      padding: h = 0
    } = Or(e, t) || {};
    if (f == null)
      return {};
    const m = C_(h), y = {
      x: r,
      y: i
    }, v = wm(s), b = xm(v), k = await c.getDimensions(f), S = v === "y", C = S ? "top" : "left", N = S ? "bottom" : "right", E = S ? "clientHeight" : "clientWidth", M = a.reference[b] + a.reference[v] - y[v] - a.floating[b], D = y[v] - a.reference[v], R = await (c.getOffsetParent == null ? void 0 : c.getOffsetParent(f));
    let z = R ? R[E] : 0;
    (!z || !await (c.isElement == null ? void 0 : c.isElement(R))) && (z = u.floating[E] || a.floating[b]);
    const L = M / 2 - D / 2, H = z / 2 - k[b] / 2 - 1, X = wo(m[C], H), U = wo(m[N], H), Q = z - k[b] - U, Y = z / 2 - k[b] / 2 + L, I = S_(X, Y, Q), W = !p.arrow && Ms(s) != null && Y !== I && a.reference[b] / 2 - (Y < X ? X : U) - k[b] / 2 < 0, V = W ? Y < X ? Y - X : Y - Q : 0;
    return {
      [v]: y[v] + V,
      data: {
        [v]: I,
        centerOffset: Y - I - V,
        ...W && {
          alignmentOffset: V
        }
      },
      reset: W
    };
  }
}), UA = function(e) {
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
        platform: p,
        elements: f
      } = t, {
        mainAxis: h = !0,
        crossAxis: m = !0,
        fallbackPlacements: y,
        fallbackStrategy: v = "bestFit",
        fallbackAxisSideDirection: b = "none",
        flipAlignment: k = !0,
        ...S
      } = Or(e, t);
      if ((r = a.arrow) != null && r.alignmentOffset)
        return {};
      const C = bo(s), N = sr(u), E = bo(u) === u, M = await (p.isRTL == null ? void 0 : p.isRTL(f.floating)), D = y || (E || !k ? [hu(u)] : AA(u)), R = b !== "none";
      !y && R && D.push(...$A(u, k, b, M));
      const z = [u, ...D], L = await p.detectOverflow(t, S), H = [];
      let X = ((i = a.flip) == null ? void 0 : i.overflows) || [];
      if (h && H.push(L[C]), m) {
        const I = DA(s, c, M);
        H.push(L[I[0]], L[I[1]]);
      }
      if (X = [...X, {
        placement: s,
        overflows: H
      }], !H.every((I) => I <= 0)) {
        var U, Q;
        const I = (((U = a.flip) == null ? void 0 : U.index) || 0) + 1, W = z[I];
        if (W && (!(m === "alignment" ? N !== sr(W) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        X.every((j) => sr(j.placement) === N ? j.overflows[0] > 0 : !0)))
          return {
            data: {
              index: I,
              overflows: X
            },
            reset: {
              placement: W
            }
          };
        let V = (Q = X.filter((F) => F.overflows[0] <= 0).sort((F, j) => F.overflows[1] - j.overflows[1])[0]) == null ? void 0 : Q.placement;
        if (!V)
          switch (v) {
            case "bestFit": {
              var Y;
              const F = (Y = X.filter((j) => {
                if (R) {
                  const $ = sr(j.placement);
                  return $ === N || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  $ === "y";
                }
                return !0;
              }).map((j) => [j.placement, j.overflows.filter(($) => $ > 0).reduce(($, O) => $ + O, 0)]).sort((j, $) => j[1] - $[1])[0]) == null ? void 0 : Y[0];
              F && (V = F);
              break;
            }
            case "initialPlacement":
              V = u;
              break;
          }
        if (s !== V)
          return {
            reset: {
              placement: V
            }
          };
      }
      return {};
    }
  };
};
function fx(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function px(e) {
  return IA.some((t) => e[t] >= 0);
}
const YA = function(e) {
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
      } = Or(e, t);
      switch (s) {
        case "referenceHidden": {
          const c = await i.detectOverflow(t, {
            ...a,
            elementContext: "reference"
          }), u = fx(c, r.reference);
          return {
            data: {
              referenceHiddenOffsets: u,
              referenceHidden: px(u)
            }
          };
        }
        case "escaped": {
          const c = await i.detectOverflow(t, {
            ...a,
            altBoundary: !0
          }), u = fx(c, r.floating);
          return {
            data: {
              escapedOffsets: u,
              escaped: px(u)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, E_ = /* @__PURE__ */ new Set(["left", "top"]);
async function GA(e, t) {
  const {
    placement: r,
    platform: i,
    elements: s
  } = e, a = await (i.isRTL == null ? void 0 : i.isRTL(s.floating)), c = bo(r), u = Ms(r), p = sr(r) === "y", f = E_.has(c) ? -1 : 1, h = a && p ? -1 : 1, m = Or(t, e);
  let {
    mainAxis: y,
    crossAxis: v,
    alignmentAxis: b
  } = typeof m == "number" ? {
    mainAxis: m,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: m.mainAxis || 0,
    crossAxis: m.crossAxis || 0,
    alignmentAxis: m.alignmentAxis
  };
  return u && typeof b == "number" && (v = u === "end" ? b * -1 : b), p ? {
    x: v * h,
    y: y * f
  } : {
    x: y * f,
    y: v * h
  };
}
const XA = function(e) {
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
      } = t, p = await GA(t, e);
      return c === ((r = u.offset) == null ? void 0 : r.placement) && (i = u.arrow) != null && i.alignmentOffset ? {} : {
        x: s + p.x,
        y: a + p.y,
        data: {
          ...p,
          placement: c
        }
      };
    }
  };
}, qA = function(e) {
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
        limiter: p = {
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
        ...f
      } = Or(e, t), h = {
        x: r,
        y: i
      }, m = await a.detectOverflow(t, f), y = sr(s), v = vm(y);
      let b = h[v], k = h[y];
      const S = (N, E) => S_(E + m[N === "y" ? "top" : "left"], E, E - m[N === "y" ? "bottom" : "right"]);
      c && (b = S(v, b)), u && (k = S(y, k));
      const C = p.fn({
        ...t,
        [v]: b,
        [y]: k
      });
      return {
        ...C,
        data: {
          x: C.x - r,
          y: C.y - i,
          enabled: {
            [v]: c,
            [y]: u
          }
        }
      };
    }
  };
}, KA = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      var r, i;
      const {
        x: s,
        y: a,
        placement: c,
        rects: u,
        middlewareData: p
      } = t, {
        offset: f = 0,
        mainAxis: h = !0,
        crossAxis: m = !0
      } = Or(e, t), y = {
        x: s,
        y: a
      }, v = sr(c), b = vm(v);
      let k = y[b], S = y[v];
      const C = Or(f, t), N = typeof C == "number" ? {
        mainAxis: C,
        crossAxis: 0
      } : {
        mainAxis: (r = C.mainAxis) != null ? r : 0,
        crossAxis: (i = C.crossAxis) != null ? i : 0
      };
      if (h) {
        const D = b === "y" ? "height" : "width", R = u.reference[b] - u.floating[D] + N.mainAxis, z = u.reference[b] + u.reference[D] - N.mainAxis;
        k < R ? k = R : k > z && (k = z);
      }
      if (m) {
        var E, M;
        const D = b === "y" ? "width" : "height", R = E_.has(bo(c)), z = u.reference[v] - u.floating[D] + (R && ((E = p.offset) == null ? void 0 : E[v]) || 0) + (R ? 0 : N.crossAxis), L = u.reference[v] + u.reference[D] + (R ? 0 : ((M = p.offset) == null ? void 0 : M[v]) || 0) - (R ? N.crossAxis : 0);
        S < z ? S = z : S > L && (S = L);
      }
      return {
        [b]: k,
        [v]: S
      };
    }
  };
}, QA = function(e) {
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
      } = Or(e, t), p = await s.detectOverflow(t, u), f = bo(r), h = Ms(r), m = sr(r) === "y", {
        width: y,
        height: v
      } = i.floating;
      let b, k;
      f === "top" || f === "bottom" ? (b = f, k = h === (await (s.isRTL == null ? void 0 : s.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (k = f, b = h === "end" ? "top" : "bottom");
      const S = v - p.top - p.bottom, C = y - p.left - p.right, N = wo(v - p[b], S), E = wo(y - p[k], C), M = t.middlewareData.shift, D = !M;
      let R = N, z = E;
      M != null && M.enabled.x && (z = C), M != null && M.enabled.y && (R = S), D && !h && (m ? z = y - 2 * Ir(p.left, p.right) : R = v - 2 * Ir(p.top, p.bottom)), await c({
        ...t,
        availableWidth: z,
        availableHeight: R
      });
      const L = await s.getDimensions(a.floating);
      return y !== L.width || v !== L.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Hu() {
  return typeof window < "u";
}
function Ns(e) {
  return M_(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Jt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Fr(e) {
  var t;
  return (t = (M_(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function M_(e) {
  return Hu() ? e instanceof Node || e instanceof Jt(e).Node : !1;
}
function cr(e) {
  return Hu() ? e instanceof Element || e instanceof Jt(e).Element : !1;
}
function Mo(e) {
  return Hu() ? e instanceof HTMLElement || e instanceof Jt(e).HTMLElement : !1;
}
function hx(e) {
  return !Hu() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Jt(e).ShadowRoot;
}
function Vu(e) {
  const {
    overflow: t,
    overflowX: r,
    overflowY: i,
    display: s
  } = ur(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + i + r) && s !== "inline" && s !== "contents";
}
function ZA(e) {
  return /^(table|td|th)$/.test(Ns(e));
}
function Bu(e) {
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
const JA = /transform|translate|scale|rotate|perspective|filter/, ez = /paint|layout|strict|content/, Xo = (e) => !!e && e !== "none";
let Sp;
function bm(e) {
  const t = cr(e) ? ur(e) : e;
  return Xo(t.transform) || Xo(t.translate) || Xo(t.scale) || Xo(t.rotate) || Xo(t.perspective) || !km() && (Xo(t.backdropFilter) || Xo(t.filter)) || JA.test(t.willChange || "") || ez.test(t.contain || "");
}
function tz(e) {
  let t = ui(e);
  for (; Mo(t) && !La(t); ) {
    if (bm(t))
      return t;
    if (Bu(t))
      return null;
    t = ui(t);
  }
  return null;
}
function km() {
  return Sp == null && (Sp = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Sp;
}
function La(e) {
  return /^(html|body|#document)$/.test(Ns(e));
}
function ur(e) {
  return Jt(e).getComputedStyle(e);
}
function Wu(e) {
  return cr(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function ui(e) {
  if (Ns(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    hx(e) && e.host || // Fallback.
    Fr(e)
  );
  return hx(t) ? t.host : t;
}
function N_(e) {
  const t = ui(e);
  return La(t) ? (e.ownerDocument || e).body : Mo(t) && Vu(t) ? t : N_(t);
}
function $a(e, t, r) {
  var i;
  t === void 0 && (t = []), r === void 0 && (r = !0);
  const s = N_(e), a = s === ((i = e.ownerDocument) == null ? void 0 : i.body), c = Jt(s);
  if (a) {
    const u = ph(c);
    return t.concat(c, c.visualViewport || [], Vu(s) ? s : [], u && r ? $a(u) : []);
  } else
    return t.concat(s, $a(s, [], r));
}
function ph(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function P_(e) {
  const t = ur(e);
  let r = parseFloat(t.width) || 0, i = parseFloat(t.height) || 0;
  const s = Mo(e), a = s ? e.offsetWidth : r, c = s ? e.offsetHeight : i, u = pu(r) !== a || pu(i) !== c;
  return u && (r = a, i = c), {
    width: r,
    height: i,
    $: u
  };
}
function _m(e) {
  return cr(e) ? e : e.contextElement;
}
function ps(e) {
  const t = _m(e);
  if (!Mo(t))
    return Tr(1);
  const r = t.getBoundingClientRect(), {
    width: i,
    height: s,
    $: a
  } = P_(t);
  let c = (a ? pu(r.width) : r.width) / i, u = (a ? pu(r.height) : r.height) / s;
  return (!c || !Number.isFinite(c)) && (c = 1), (!u || !Number.isFinite(u)) && (u = 1), {
    x: c,
    y: u
  };
}
const nz = /* @__PURE__ */ Tr(0);
function R_(e) {
  const t = Jt(e);
  return !km() || !t.visualViewport ? nz : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function rz(e, t, r) {
  return t === void 0 && (t = !1), !!r && t && r === Jt(e);
}
function di(e, t, r, i) {
  t === void 0 && (t = !1), r === void 0 && (r = !1);
  const s = e.getBoundingClientRect(), a = _m(e);
  let c = Tr(1);
  t && (i ? cr(i) && (c = ps(i)) : c = ps(e));
  const u = rz(a, r, i) ? R_(a) : Tr(0);
  let p = (s.left + u.x) / c.x, f = (s.top + u.y) / c.y, h = s.width / c.x, m = s.height / c.y;
  if (a && i) {
    const y = Jt(a), v = cr(i) ? Jt(i) : i;
    let b = y, k = ph(b);
    for (; k && v !== b; ) {
      const S = ps(k), C = k.getBoundingClientRect(), N = ur(k), E = C.left + (k.clientLeft + parseFloat(N.paddingLeft)) * S.x, M = C.top + (k.clientTop + parseFloat(N.paddingTop)) * S.y;
      p *= S.x, f *= S.y, h *= S.x, m *= S.y, p += E, f += M, b = Jt(k), k = ph(b);
    }
  }
  return mu({
    width: h,
    height: m,
    x: p,
    y: f
  });
}
function Uu(e, t) {
  const r = Wu(e).scrollLeft;
  return t ? t.left + r : di(Fr(e)).left + r;
}
function j_(e, t) {
  const r = e.getBoundingClientRect(), i = r.left + t.scrollLeft - Uu(e, r), s = r.top + t.scrollTop;
  return {
    x: i,
    y: s
  };
}
function oz(e) {
  let {
    elements: t,
    rect: r,
    offsetParent: i,
    strategy: s
  } = e;
  const a = s === "fixed", c = Fr(i), u = t ? Bu(t.floating) : !1;
  if (i === c || u && a)
    return r;
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  }, f = Tr(1);
  const h = Tr(0), m = Mo(i);
  if ((m || !a) && ((Ns(i) !== "body" || Vu(c)) && (p = Wu(i)), m)) {
    const v = di(i);
    f = ps(i), h.x = v.x + i.clientLeft, h.y = v.y + i.clientTop;
  }
  const y = c && !m && !a ? j_(c, p) : Tr(0);
  return {
    width: r.width * f.x,
    height: r.height * f.y,
    x: r.x * f.x - p.scrollLeft * f.x + h.x + y.x,
    y: r.y * f.y - p.scrollTop * f.y + h.y + y.y
  };
}
function iz(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function sz(e) {
  const t = Wu(e), r = e.ownerDocument.body, i = Ir(e.scrollWidth, e.clientWidth, r.scrollWidth, r.clientWidth), s = Ir(e.scrollHeight, e.clientHeight, r.scrollHeight, r.clientHeight);
  let a = -t.scrollLeft + Uu(e);
  const c = -t.scrollTop;
  return ur(r).direction === "rtl" && (a += Ir(e.clientWidth, r.clientWidth) - i), {
    width: i,
    height: s,
    x: a,
    y: c
  };
}
const az = 25;
function lz(e, t, r) {
  r === void 0 && (r = "viewport");
  const i = r === "layoutViewport", s = Jt(e), a = Fr(e), c = s.visualViewport;
  let u = a.clientWidth, p = a.clientHeight, f = 0, h = 0;
  if (c) {
    const y = !km() || t === "fixed";
    i ? y || (f = -c.offsetLeft, h = -c.offsetTop) : (u = c.width, p = c.height, y && (f = c.offsetLeft, h = c.offsetTop));
  }
  if (Uu(a) <= 0) {
    const y = a.ownerDocument, v = y.body, b = getComputedStyle(v), k = y.compatMode === "CSS1Compat" && parseFloat(b.marginLeft) + parseFloat(b.marginRight) || 0, S = Math.abs(a.clientWidth - v.clientWidth - k), C = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? S / 2 : S;
    C <= az && (u -= C);
  }
  return {
    width: u,
    height: p,
    x: f,
    y: h
  };
}
function cz(e, t) {
  const r = di(e, !0, t === "fixed"), i = r.top + e.clientTop, s = r.left + e.clientLeft, a = ps(e), c = e.clientWidth * a.x, u = e.clientHeight * a.y, p = s * a.x, f = i * a.y;
  return {
    width: c,
    height: u,
    x: p,
    y: f
  };
}
function mx(e, t, r) {
  let i;
  if (t === "viewport" || t === "layoutViewport")
    i = lz(e, r, t);
  else if (t === "document")
    i = sz(Fr(e));
  else if (cr(t))
    i = cz(t, r);
  else {
    const s = R_(e);
    i = {
      x: t.x - s.x,
      y: t.y - s.y,
      width: t.width,
      height: t.height
    };
  }
  return mu(i);
}
function uz(e, t) {
  const r = t.get(e);
  if (r)
    return r;
  let i = $a(e, [], !1).filter((u) => cr(u) && Ns(u) !== "body"), s = null;
  const a = ur(e).position === "fixed";
  let c = a ? ui(e) : e;
  for (; cr(c) && !La(c); ) {
    const u = ur(c), p = bm(c), f = s ? s.position : a ? "fixed" : "";
    !p && (f === "fixed" || f === "absolute" && u.position === "static") ? i = i.filter((m) => m !== c) : s = u, c = ui(c);
  }
  return t.set(e, i), i;
}
function dz(e) {
  let {
    element: t,
    boundary: r,
    rootBoundary: i,
    strategy: s
  } = e;
  const c = [...r === "clippingAncestors" ? Bu(t) ? [] : uz(t, this._c) : [].concat(r), i], u = mx(t, c[0], s);
  let p = u.top, f = u.right, h = u.bottom, m = u.left;
  for (let y = 1; y < c.length; y++) {
    const v = mx(t, c[y], s);
    p = Ir(v.top, p), f = wo(v.right, f), h = wo(v.bottom, h), m = Ir(v.left, m);
  }
  return {
    width: f - m,
    height: h - p,
    x: m,
    y: p
  };
}
function fz(e) {
  const {
    width: t,
    height: r
  } = P_(e);
  return {
    width: t,
    height: r
  };
}
function pz(e, t, r) {
  const i = Mo(t), s = Fr(t), a = r === "fixed", c = di(e, !0, a, t);
  let u = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const p = Tr(0);
  if ((i || !a) && ((Ns(t) !== "body" || Vu(s)) && (u = Wu(t)), i)) {
    const y = di(t, !0, a, t);
    p.x = y.x + t.clientLeft, p.y = y.y + t.clientTop;
  }
  !i && s && (p.x = Uu(s));
  const f = s && !i && !a ? j_(s, u) : Tr(0), h = c.left + u.scrollLeft - p.x - f.x, m = c.top + u.scrollTop - p.y - f.y;
  return {
    x: h,
    y: m,
    width: c.width,
    height: c.height
  };
}
function Cp(e) {
  return ur(e).position === "static";
}
function gx(e, t) {
  if (!Mo(e) || ur(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let r = e.offsetParent;
  return Fr(e) === r && (r = r.ownerDocument.body), r;
}
function I_(e, t) {
  const r = Jt(e);
  if (Bu(e))
    return r;
  if (!Mo(e)) {
    let s = ui(e);
    for (; s && !La(s); ) {
      if (cr(s) && !Cp(s))
        return s;
      s = ui(s);
    }
    return r;
  }
  let i = gx(e, t);
  for (; i && ZA(i) && Cp(i); )
    i = gx(i, t);
  return i && La(i) && Cp(i) && !bm(i) ? r : i || tz(e) || r;
}
const hz = async function(e) {
  const t = this.getOffsetParent || I_, r = this.getDimensions, i = await r(e.floating);
  return {
    reference: pz(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: i.width,
      height: i.height
    }
  };
};
function mz(e) {
  return ur(e).direction === "rtl";
}
const gz = {
  convertOffsetParentRelativeRectToViewportRelativeRect: oz,
  getDocumentElement: Fr,
  getClippingRect: dz,
  getOffsetParent: I_,
  getElementRects: hz,
  getClientRects: iz,
  getDimensions: fz,
  getScale: ps,
  isElement: cr,
  isRTL: mz
};
function T_(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function yz(e, t, r) {
  let i = null, s;
  const a = Fr(e);
  function c() {
    var h;
    clearTimeout(s), (h = i) == null || h.disconnect(), i = null;
  }
  function u(h, m) {
    h === void 0 && (h = !1), m === void 0 && (m = 1), c();
    const y = e.getBoundingClientRect(), {
      left: v,
      top: b,
      width: k,
      height: S
    } = y;
    if (h || t(), !k || !S)
      return;
    const C = zc(b), N = zc(a.clientWidth - (v + k)), E = zc(a.clientHeight - (b + S)), M = zc(v), R = {
      rootMargin: -C + "px " + -N + "px " + -E + "px " + -M + "px",
      threshold: Ir(0, wo(1, m)) || 1
    };
    let z = !0;
    function L(H) {
      const X = H[0].intersectionRatio;
      if (!T_(y, e.getBoundingClientRect()))
        return u();
      if (X !== m) {
        if (!z)
          return u();
        X ? u(!1, X) : s = setTimeout(() => {
          u(!1, 1e-7);
        }, 1e3);
      }
      z = !1;
    }
    try {
      i = new IntersectionObserver(L, {
        ...R,
        // Handle <iframe>s
        root: a.ownerDocument
      });
    } catch {
      i = new IntersectionObserver(L, R);
    }
    i.observe(e);
  }
  const p = Jt(e), f = () => u(r);
  return p.addEventListener("resize", f), u(!0), () => {
    p.removeEventListener("resize", f), c();
  };
}
function vz(e, t, r, i) {
  i === void 0 && (i = {});
  const {
    ancestorScroll: s = !0,
    ancestorResize: a = !0,
    elementResize: c = typeof ResizeObserver == "function",
    layoutShift: u = typeof IntersectionObserver == "function",
    animationFrame: p = !1
  } = i, f = _m(e), h = s || a ? [...f ? $a(f) : [], ...t ? $a(t) : []] : [];
  h.forEach((C) => {
    s && C.addEventListener("scroll", r), a && C.addEventListener("resize", r);
  });
  const m = f && u ? yz(f, r, a) : null;
  let y = -1, v = null;
  c && (v = new ResizeObserver((C) => {
    let [N] = C;
    N && N.target === f && v && t && (v.unobserve(t), cancelAnimationFrame(y), y = requestAnimationFrame(() => {
      var E;
      (E = v) == null || E.observe(t);
    })), r();
  }), f && !p && v.observe(f), t && v.observe(t));
  let b, k = p ? di(e) : null;
  p && S();
  function S() {
    const C = di(e);
    k && !T_(k, C) && r(), k = C, b = requestAnimationFrame(S);
  }
  return r(), () => {
    var C;
    h.forEach((N) => {
      s && N.removeEventListener("scroll", r), a && N.removeEventListener("resize", r);
    }), m == null || m(), (C = v) == null || C.disconnect(), v = null, p && cancelAnimationFrame(b);
  };
}
const xz = XA, wz = qA, bz = UA, kz = QA, _z = YA, yx = WA, Sz = KA, Cz = (e, t, r) => {
  const i = /* @__PURE__ */ new Map(), s = r ?? {}, a = {
    ...gz,
    ...s.platform,
    _c: i
  };
  return BA(e, t, {
    ...s,
    platform: a
  });
};
var Ez = typeof document < "u", Mz = function() {
}, Kc = Ez ? w.useLayoutEffect : Mz;
function gu(e, t) {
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
        if (!gu(e[i], t[i]))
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
      if (!(a === "_owner" && e.$$typeof) && !gu(e[a], t[a]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function D_(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function vx(e, t) {
  const r = D_(e);
  return Math.round(t * r) / r;
}
function Ep(e) {
  const t = w.useRef(e);
  return Kc(() => {
    t.current = e;
  }), t;
}
function Nz(e) {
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
    whileElementsMounted: p,
    open: f
  } = e, [h, m] = w.useState({
    x: 0,
    y: 0,
    strategy: r,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [y, v] = w.useState(i);
  gu(y, i) || v(i);
  const [b, k] = w.useState(null), [S, C] = w.useState(null), N = w.useCallback((j) => {
    j !== R.current && (R.current = j, k(j));
  }, []), E = w.useCallback((j) => {
    j !== z.current && (z.current = j, C(j));
  }, []), M = a || b, D = c || S, R = w.useRef(null), z = w.useRef(null), L = w.useRef(h), H = p != null, X = Ep(p), U = Ep(s), Q = Ep(f), Y = w.useCallback(() => {
    if (!R.current || !z.current)
      return;
    const j = {
      placement: t,
      strategy: r,
      middleware: y
    };
    U.current && (j.platform = U.current), Cz(R.current, z.current, j).then(($) => {
      const O = {
        ...$,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: Q.current !== !1
      };
      I.current && !gu(L.current, O) && (L.current = O, Ss.flushSync(() => {
        m(O);
      }));
    });
  }, [y, t, r, U, Q]);
  Kc(() => {
    f === !1 && L.current.isPositioned && (L.current.isPositioned = !1, m((j) => ({
      ...j,
      isPositioned: !1
    })));
  }, [f]);
  const I = w.useRef(!1);
  Kc(() => (I.current = !0, () => {
    I.current = !1;
  }), []), Kc(() => {
    if (M && (R.current = M), D && (z.current = D), M && D) {
      if (X.current)
        return X.current(M, D, Y);
      Y();
    }
  }, [M, D, Y, X, H]);
  const W = w.useMemo(() => ({
    reference: R,
    floating: z,
    setReference: N,
    setFloating: E
  }), [N, E]), V = w.useMemo(() => ({
    reference: M,
    floating: D
  }), [M, D]), F = w.useMemo(() => {
    const j = {
      position: r,
      left: 0,
      top: 0
    };
    if (!V.floating)
      return j;
    const $ = vx(V.floating, h.x), O = vx(V.floating, h.y);
    return u ? {
      ...j,
      transform: "translate(" + $ + "px, " + O + "px)",
      ...D_(V.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: r,
      left: $,
      top: O
    };
  }, [r, u, V.floating, h.x, h.y]);
  return w.useMemo(() => ({
    ...h,
    update: Y,
    refs: W,
    elements: V,
    floatingStyles: F
  }), [h, Y, W, V, F]);
}
const Pz = (e) => {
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
      return i && t(i) ? i.current != null ? yx({
        element: i.current,
        padding: s
      }).fn(r) : {} : i ? yx({
        element: i,
        padding: s
      }).fn(r) : {};
    }
  };
}, Rz = (e, t) => {
  const r = xz(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, jz = (e, t) => {
  const r = wz(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, Iz = (e, t) => ({
  fn: Sz(e).fn,
  options: [e, t]
}), Tz = (e, t) => {
  const r = bz(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, Dz = (e, t) => {
  const r = kz(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, Az = (e, t) => {
  const r = _z(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, zz = (e, t) => {
  const r = Pz(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
};
var Oz = Object.defineProperty, Lz = (e, t) => Oz(e, "name", { value: t, configurable: !0 });
function Sm(e) {
  const [t, r] = w.useState(void 0);
  return ft(() => {
    if (e) {
      r({ width: e.offsetWidth, height: e.offsetHeight });
      let i = 0;
      const s = new ResizeObserver((a) => {
        if (!Array.isArray(a) || !a.length)
          return;
        const c = a[0];
        window.cancelAnimationFrame(i), i = window.requestAnimationFrame(() => {
          let u, p;
          if ("borderBoxSize" in c) {
            const f = c.borderBoxSize, h = Array.isArray(f) ? f[0] : f;
            u = h.inlineSize, p = h.blockSize;
          } else
            u = e.offsetWidth, p = e.offsetHeight;
          r({ width: u, height: p });
        });
      });
      return s.observe(e, { box: "border-box" }), () => {
        window.cancelAnimationFrame(i), s.unobserve(e);
      };
    } else
      r(void 0);
  }, [e]), t;
}
Lz(Sm, "useSize");
var $z = Object.defineProperty, vo = (e, t) => $z(e, "name", { value: t, configurable: !0 }), xx = {
  Partial: "partial"
}, wx = {
  Optimized: "optimized",
  Always: "always"
}, A_ = "Popper", [z_, No] = /* @__PURE__ */ Pn(A_), [Fz, O_] = z_(A_), Yu = /* @__PURE__ */ vo((e) => {
  const { __scopePopper: t, children: r } = e, [i, s] = w.useState(null), [a, c] = w.useState(void 0);
  return /* @__PURE__ */ g.jsx(
    Fz,
    {
      scope: t,
      anchor: i,
      onAnchorChange: s,
      placementState: a,
      setPlacementState: c,
      children: r
    }
  );
}, "Popper"), Hz = "PopperAnchor", Gu = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ vo(function(t, r) {
    const { __scopePopper: i, virtualRef: s, ...a } = t, c = O_(Hz, i), u = w.useRef(null), p = c.onAnchorChange, f = w.useCallback(
      (k) => {
        u.current = k, k && p(k);
      },
      [p]
    ), h = Ve(r, f), m = w.useRef(null);
    w.useEffect(() => {
      if (!s)
        return;
      const k = m.current;
      m.current = s.current, k !== m.current && p(m.current);
    });
    const y = c.placementState && qu(c.placementState), v = y == null ? void 0 : y[0], b = y == null ? void 0 : y[1];
    return s ? null : /* @__PURE__ */ g.jsx(
      Be.div,
      {
        "data-radix-popper-side": v,
        "data-radix-popper-align": b,
        ...a,
        ref: h
      }
    );
  }, "PopperAnchor")
), L_ = "PopperContent", [Vz, GL] = z_(L_), Xu = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ vo(function(t, r) {
    var oe, K, de, ue, ce, se, ve;
    const {
      __scopePopper: i,
      side: s = "bottom",
      sideOffset: a = 0,
      align: c = "center",
      alignOffset: u = 0,
      arrowPadding: p = 0,
      avoidCollisions: f = !0,
      collisionBoundary: h = [],
      collisionPadding: m = 0,
      sticky: y = xx.Partial,
      hideWhenDetached: v = !1,
      updatePositionStrategy: b = wx.Optimized,
      onPlaced: k,
      ...S
    } = t, C = O_(L_, i), [N, E] = w.useState(null), M = Ve(r, E), [D, R] = w.useState(null), z = Sm(D), L = (z == null ? void 0 : z.width) ?? 0, H = (z == null ? void 0 : z.height) ?? 0, X = s + (c !== "center" ? "-" + c : ""), U = typeof m == "number" ? m : { top: 0, right: 0, bottom: 0, left: 0, ...m }, Q = Array.isArray(h) ? h : [h], Y = Q.length > 0, I = {
      padding: U,
      boundary: Q.filter($_),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: Y
    }, { refs: W, floatingStyles: V, placement: F, isPositioned: j, middlewareData: $ } = Nz({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: X,
      whileElementsMounted: /* @__PURE__ */ vo((...Ee) => vz(...Ee, {
        animationFrame: b === wx.Always
      }), "whileElementsMounted"),
      elements: {
        reference: C.anchor
      },
      middleware: [
        Rz({ mainAxis: a + H, alignmentAxis: u }),
        f && jz({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...y === xx.Partial ? { limiter: Iz() } : {},
          ...I
        }),
        f && Tz({ ...I }),
        Dz({
          ...I,
          apply: /* @__PURE__ */ vo(({ elements: Ee, rects: Ie, availableWidth: Je, availableHeight: Xe }) => {
            const { width: rt, height: qe } = Ie.reference, St = Ee.floating.style;
            St.setProperty("--radix-popper-available-width", `${Je}px`), St.setProperty("--radix-popper-available-height", `${Xe}px`), St.setProperty("--radix-popper-anchor-width", `${rt}px`), St.setProperty("--radix-popper-anchor-height", `${qe}px`);
          }, "apply")
        }),
        D && zz({ element: D, padding: p }),
        Bz({ arrowWidth: L, arrowHeight: H }),
        v && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        Az(
          Y ? { strategy: "referenceHidden", ...I } : {
            strategy: "referenceHidden",
            padding: I.padding,
            altBoundary: I.altBoundary
          }
        )
      ]
    }), O = C.setPlacementState;
    ft(() => (O(F), () => {
      O(void 0);
    }), [F, O]);
    const [T, A] = qu(F), ee = Nn(k);
    ft(() => {
      j && (ee == null || ee());
    }, [j, ee]);
    const ie = (oe = $.arrow) == null ? void 0 : oe.x, te = (K = $.arrow) == null ? void 0 : K.y, J = ((de = $.arrow) == null ? void 0 : de.centerOffset) !== 0, [le, q] = w.useState();
    return ft(() => {
      N && q(window.getComputedStyle(N).zIndex);
    }, [N]), /* @__PURE__ */ g.jsx(
      "div",
      {
        ref: W.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...V,
          transform: j ? V.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: le,
          "--radix-popper-transform-origin": [
            (ue = $.transformOrigin) == null ? void 0 : ue.x,
            (ce = $.transformOrigin) == null ? void 0 : ce.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((se = $.hide) == null ? void 0 : se.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: t.dir,
        children: /* @__PURE__ */ g.jsx(
          Vz,
          {
            scope: i,
            placedSide: T,
            placedAlign: A,
            onArrowChange: R,
            arrowX: ie,
            arrowY: te,
            shouldHideArrow: J,
            children: /* @__PURE__ */ g.jsx(
              Be.div,
              {
                "data-side": T,
                "data-align": A,
                ...S,
                ref: M,
                style: {
                  ...S.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: j ? (ve = S.style) == null ? void 0 : ve.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function $_(e) {
  return e !== null;
}
vo($_, "isNotNull");
var Bz = /* @__PURE__ */ vo((e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var S, C, N;
    const { placement: r, rects: i, middlewareData: s } = t, c = ((S = s.arrow) == null ? void 0 : S.centerOffset) !== 0, u = c ? 0 : e.arrowWidth, p = c ? 0 : e.arrowHeight, [f, h] = qu(r), m = { start: "0%", center: "50%", end: "100%" }[h], y = (((C = s.arrow) == null ? void 0 : C.x) ?? 0) + u / 2, v = (((N = s.arrow) == null ? void 0 : N.y) ?? 0) + p / 2;
    let b = "", k = "";
    return f === "bottom" ? (b = c ? m : `${y}px`, k = `${-p}px`) : f === "top" ? (b = c ? m : `${y}px`, k = `${i.floating.height + p}px`) : f === "right" ? (b = `${-p}px`, k = c ? m : `${v}px`) : f === "left" && (b = `${i.floating.width + p}px`, k = c ? m : `${v}px`), { data: { x: b, y: k } };
  }
}), "transformOrigin");
function qu(e) {
  const [t, r = "center"] = e.split("-");
  return [t, r];
}
vo(qu, "getSideAndAlignFromPlacement");
var Wz = Object.defineProperty, Cm = (e, t) => Wz(e, "name", { value: t, configurable: !0 }), Mp = !1;
function F_() {
  const [e, t] = w.useState(Mp);
  return w.useEffect(() => {
    Mp || (Mp = !0, t(!0));
  }, []), e;
}
Cm(F_, "useIsHydrated");
var H_ = hi[" useSyncExternalStore ".trim().toString()];
function V_() {
  return () => {
  };
}
Cm(V_, "subscribe");
function B_() {
  return H_(
    V_,
    () => !0,
    () => !1
  );
}
Cm(B_, "useIsHydratedModern");
var Uz = typeof H_ == "function" ? B_ : F_, Yz = Object.defineProperty, gi = (e, t) => Yz(e, "name", { value: t, configurable: !0 }), Np = "rovingFocusGroup.onEntryFocus", Gz = { bubbles: !1, cancelable: !0 }, Ku = "RovingFocusGroup", [hh, W_, Xz] = /* @__PURE__ */ $u(Ku), [qz, U_] = /* @__PURE__ */ Pn(
  Ku,
  [Xz]
), bx = {
  Vertical: "vertical",
  Horizontal: "horizontal"
}, Kz = {
  RTL: "rtl"
}, [Qz, Zz] = qz(Ku), Jz = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ gi(function(t, r) {
    return /* @__PURE__ */ g.jsx(hh.Provider, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ g.jsx(hh.Slot, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ g.jsx(eO, { ...t, ref: r }) }) });
  }, "RovingFocusGroup")
), eO = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ gi(function(t, r) {
  const {
    __scopeRovingFocusGroup: i,
    orientation: s,
    loop: a = !1,
    dir: c,
    currentTabStopId: u,
    defaultCurrentTabStopId: p,
    onCurrentTabStopIdChange: f,
    onEntryFocus: h,
    preventScrollOnEntryFocus: m = !1,
    ...y
  } = t, v = w.useRef(null), b = Ve(r, v), k = Fu(c), [S, C] = Ar({
    prop: u,
    defaultProp: p ?? null,
    onChange: f,
    caller: Ku
  }), [N, E] = w.useState(!1), M = Nn(h), D = W_(i), R = w.useRef(!1), [z, L] = w.useState(0);
  return w.useEffect(() => {
    const H = v.current;
    if (H)
      return H.addEventListener(Np, M), () => H.removeEventListener(Np, M);
  }, [M]), /* @__PURE__ */ g.jsx(
    Qz,
    {
      scope: i,
      orientation: s,
      dir: k,
      loop: a,
      currentTabStopId: S,
      onItemFocus: w.useCallback(
        (H) => C(H),
        [C]
      ),
      onItemShiftTab: w.useCallback(() => E(!0), []),
      onFocusableItemAdd: w.useCallback(
        () => L((H) => H + 1),
        []
      ),
      onFocusableItemRemove: w.useCallback(
        () => L((H) => H - 1),
        []
      ),
      children: /* @__PURE__ */ g.jsx(
        Be.div,
        {
          tabIndex: N || z === 0 ? -1 : 0,
          "data-orientation": s,
          ...y,
          ref: b,
          style: { outline: "none", ...t.style },
          onMouseDown: Re(t.onMouseDown, () => {
            R.current = !0;
          }),
          onFocus: Re(t.onFocus, (H) => {
            const X = !R.current;
            if (H.target === H.currentTarget && X && !N) {
              const U = new CustomEvent(Np, Gz);
              if (H.currentTarget.dispatchEvent(U), !U.defaultPrevented) {
                const Q = D().filter((F) => F.focusable), Y = Q.find((F) => F.active), I = Q.find((F) => F.id === S), V = [Y, I, ...Q].filter(
                  Boolean
                ).map((F) => F.ref.current);
                Em(V, m);
              }
            }
            R.current = !1;
          }),
          onBlur: Re(t.onBlur, () => E(!1))
        }
      )
    }
  );
}, "RovingFocusGroupImpl")), tO = "RovingFocusGroupItem", nO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ gi(function(t, r) {
    const {
      __scopeRovingFocusGroup: i,
      focusable: s = !0,
      active: a = !1,
      tabStopId: c,
      children: u,
      ...p
    } = t, f = _t(), h = c || f, m = Zz(tO, i), y = m.currentTabStopId === h, v = W_(i), { onFocusableItemAdd: b, onFocusableItemRemove: k, currentTabStopId: S } = m, C = Uz();
    return ft(() => {
      if (!(!C || !s))
        return b(), () => k();
    }, [C, s, b, k]), w.useEffect(() => {
      if (!(C || !s))
        return b(), () => k();
    }, [C, s, b, k]), /* @__PURE__ */ g.jsx(
      hh.ItemSlot,
      {
        scope: i,
        id: h,
        focusable: s,
        active: a,
        children: /* @__PURE__ */ g.jsx(
          Be.span,
          {
            tabIndex: y ? 0 : -1,
            "data-orientation": m.orientation,
            ...p,
            ref: r,
            onMouseDown: Re(t.onMouseDown, (N) => {
              s ? m.onItemFocus(h) : N.preventDefault();
            }),
            onFocus: Re(t.onFocus, () => m.onItemFocus(h)),
            onKeyDown: Re(t.onKeyDown, (N) => {
              if (N.key === "Tab" && N.shiftKey) {
                m.onItemShiftTab();
                return;
              }
              if (N.target !== N.currentTarget) return;
              const E = G_(N, m.orientation, m.dir);
              if (E !== void 0) {
                if (N.metaKey || N.ctrlKey || N.altKey || N.shiftKey) return;
                N.preventDefault();
                let D = v().filter((R) => R.focusable).map((R) => R.ref.current);
                if (E === "last") D.reverse();
                else if (E === "prev" || E === "next") {
                  E === "prev" && D.reverse();
                  const R = D.indexOf(N.currentTarget);
                  D = m.loop ? X_(D, R + 1) : D.slice(R + 1);
                }
                setTimeout(() => Em(D));
              }
            }),
            children: typeof u == "function" ? u({ isCurrentTabStop: y, hasTabStop: S != null }) : u
          }
        )
      }
    );
  }, "RovingFocusGroupItem")
), rO = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function Y_(e, t) {
  return t !== Kz.RTL ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
gi(Y_, "getDirectionAwareKey");
function G_(e, t, r) {
  const i = Y_(e.key, r);
  if (!(t === bx.Vertical && ["ArrowLeft", "ArrowRight"].includes(i)) && !(t === bx.Horizontal && ["ArrowUp", "ArrowDown"].includes(i)))
    return rO[i];
}
gi(G_, "getFocusIntent");
function Em(e, t = !1) {
  const r = document.activeElement;
  for (const i of e)
    if (i === r || (i.focus({ preventScroll: t }), document.activeElement !== r)) return;
}
gi(Em, "focusFirst");
function X_(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
gi(X_, "wrapArray");
var oO = Object.defineProperty, nt = (e, t) => oO(e, "name", { value: t, configurable: !0 }), iO = ["Enter", " "], sO = ["ArrowDown", "PageUp", "Home"], q_ = ["ArrowUp", "PageDown", "End"], aO = [...sO, ...q_], Qu = "Menu", [mh, lO, cO] = /* @__PURE__ */ $u(Qu), [yi, K_] = /* @__PURE__ */ Pn(Qu, [
  cO,
  No,
  U_
]), Mm = No(), Q_ = U_(), [uO, tl] = yi(Qu), [dO, Nm] = yi(Qu), fO = /* @__PURE__ */ nt((e) => {
  const { __scopeMenu: t, open: r = !1, children: i, dir: s, onOpenChange: a, modal: c = !0 } = e, u = Mm(t), [p, f] = w.useState(null), h = w.useRef(!1), m = Nn(a), y = Fu(s);
  return w.useEffect(() => {
    const v = /* @__PURE__ */ nt(() => {
      h.current = !0, document.addEventListener("pointerdown", b, { capture: !0, once: !0 }), document.addEventListener("pointermove", b, { capture: !0, once: !0 });
    }, "handleKeyDown"), b = /* @__PURE__ */ nt(() => h.current = !1, "handlePointer");
    return document.addEventListener("keydown", v, { capture: !0 }), () => {
      document.removeEventListener("keydown", v, { capture: !0 }), document.removeEventListener("pointerdown", b, { capture: !0 }), document.removeEventListener("pointermove", b, { capture: !0 });
    };
  }, []), w.useEffect(() => {
    if (!r)
      return;
    const v = /* @__PURE__ */ nt(() => m(!1), "handleBlur");
    return window.addEventListener("blur", v), () => window.removeEventListener("blur", v);
  }, [r, m]), /* @__PURE__ */ g.jsx(Yu, { ...u, children: /* @__PURE__ */ g.jsx(
    uO,
    {
      scope: t,
      open: r,
      onOpenChange: m,
      content: p,
      onContentChange: f,
      children: /* @__PURE__ */ g.jsx(
        dO,
        {
          scope: t,
          onClose: w.useCallback(() => m(!1), [m]),
          isUsingKeyboardRef: h,
          dir: y,
          modal: c,
          children: i
        }
      )
    }
  ) });
}, "Menu"), pO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ nt(function(t, r) {
    const { __scopeMenu: i, ...s } = t, a = Mm(i);
    return /* @__PURE__ */ g.jsx(Gu, { ...a, ...s, ref: r });
  }, "MenuAnchor")
), Z_ = "MenuPortal", [hO, mO] = yi(Z_, {
  forceMount: void 0
}), gO = /* @__PURE__ */ nt((e) => {
  const { __scopeMenu: t, forceMount: r, children: i, container: s } = e, a = tl(Z_, t);
  return /* @__PURE__ */ g.jsx(hO, { scope: t, forceMount: r, children: /* @__PURE__ */ g.jsx(fr, { present: r || a.open, children: /* @__PURE__ */ g.jsx(Ja, { asChild: !0, container: s, children: i }) }) });
}, "MenuPortal"), xo = "MenuContent", [yO, J_] = yi(xo), vO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ nt(function(t, r) {
    const i = mO(xo, t.__scopeMenu), { forceMount: s = i.forceMount, ...a } = t, c = tl(xo, t.__scopeMenu), u = Nm(xo, t.__scopeMenu);
    return /* @__PURE__ */ g.jsx(mh.Provider, { scope: t.__scopeMenu, children: /* @__PURE__ */ g.jsx(fr, { present: s || c.open, children: /* @__PURE__ */ g.jsx(mh.Slot, { scope: t.__scopeMenu, children: u.modal ? /* @__PURE__ */ g.jsx(xO, { ...a, ref: r }) : /* @__PURE__ */ g.jsx(wO, { ...a, ref: r }) }) }) });
  }, "MenuContent")
), xO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ nt(function(t, r) {
    const i = tl(xo, t.__scopeMenu), s = w.useRef(null), a = Ve(r, s);
    return w.useEffect(() => {
      const c = s.current;
      if (c) return Lu(c);
    }, []), /* @__PURE__ */ g.jsx(
      eS,
      {
        ...t,
        ref: a,
        trapFocus: i.open,
        disableOutsidePointerEvents: i.open,
        disableOutsideScroll: !0,
        onFocusOutside: Re(
          t.onFocusOutside,
          (c) => c.preventDefault(),
          { checkForDefaultPrevented: !1 }
        ),
        onDismiss: () => i.onOpenChange(!1)
      }
    );
  }, "MenuRootContentModal")
), wO = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ nt(function(t, r) {
  const i = tl(xo, t.__scopeMenu);
  return /* @__PURE__ */ g.jsx(
    eS,
    {
      ...t,
      ref: r,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      disableOutsideScroll: !1,
      onDismiss: () => i.onOpenChange(!1)
    }
  );
}, "MenuRootContentNonModal")), bO = /* @__PURE__ */ Xn("MenuContent.ScrollLock"), eS = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ nt(function(t, r) {
    const {
      __scopeMenu: i,
      loop: s = !1,
      trapFocus: a,
      onOpenAutoFocus: c,
      onCloseAutoFocus: u,
      disableOutsidePointerEvents: p,
      onEntryFocus: f,
      onEscapeKeyDown: h,
      onPointerDownOutside: m,
      onFocusOutside: y,
      onInteractOutside: v,
      onDismiss: b,
      disableOutsideScroll: k,
      ...S
    } = t, C = tl(xo, i), N = Nm(xo, i), E = Mm(i), M = Q_(i), D = lO(i), [R, z] = w.useState(null), L = w.useRef(null), [H, X] = w.useState(null);
    zu(H);
    const { nodes: U, registry: Q } = Au(), Y = !!(a || k), I = Ve(
      r,
      L,
      C.onContentChange,
      X
    ), W = w.useRef(0), V = w.useRef(""), F = w.useRef(0), j = w.useRef(null), $ = w.useRef("right"), O = w.useRef(0), T = w.useMemo(
      () => k ? [L, ...U.map((J) => ({ current: J }))] : [],
      [L, U, k]
    ), A = k ? el : w.Fragment, ee = k ? {
      as: bO,
      allowPinchZoom: !0,
      shards: T
    } : void 0, ie = /* @__PURE__ */ nt((J) => {
      var ve, Ee;
      const le = V.current + J, q = D().filter((Ie) => !Ie.disabled), oe = document.activeElement, K = (ve = q.find((Ie) => Ie.ref.current === oe)) == null ? void 0 : ve.textValue, de = q.map((Ie) => Ie.textValue), ue = iS(de, le, K), ce = (Ee = q.find((Ie) => Ie.textValue === ue)) == null ? void 0 : Ee.ref.current;
      function se(Ie) {
        V.current = Ie, window.clearTimeout(W.current), Ie !== "" && (W.current = window.setTimeout(() => se(""), 1e3));
      }
      nt(se, "updateSearch"), se(le), ce && setTimeout(() => ce.focus());
    }, "handleTypeaheadSearch");
    w.useEffect(() => () => window.clearTimeout(W.current), []), Es();
    const te = w.useCallback((J) => {
      var q, oe;
      return $.current === ((q = j.current) == null ? void 0 : q.side) && aS(J, (oe = j.current) == null ? void 0 : oe.area);
    }, []);
    return /* @__PURE__ */ g.jsx(
      yO,
      {
        scope: i,
        searchRef: V,
        onItemEnter: w.useCallback(
          (J) => {
            te(J) && J.preventDefault();
          },
          [te]
        ),
        onItemLeave: w.useCallback(
          (J) => {
            var le;
            te(J) || ((le = L.current) == null || le.focus(), z(null));
          },
          [te]
        ),
        onTriggerLeave: w.useCallback(
          (J) => {
            te(J) && J.preventDefault();
          },
          [te]
        ),
        pointerGraceTimerRef: F,
        onPointerGraceIntentChange: w.useCallback((J) => {
          j.current = J;
        }, []),
        children: /* @__PURE__ */ g.jsx(Du, { registry: Y ? Q : null, children: /* @__PURE__ */ g.jsx(A, { ...ee, children: /* @__PURE__ */ g.jsx(
          Tu,
          {
            asChild: !0,
            trapped: a,
            branches: U,
            onMountAutoFocus: Re(c, (J) => {
              var le;
              J.preventDefault(), (le = L.current) == null || le.focus({ preventScroll: !0 });
            }),
            onUnmountAutoFocus: u,
            children: /* @__PURE__ */ g.jsx(
              Za,
              {
                asChild: !0,
                disableOutsidePointerEvents: p,
                onEscapeKeyDown: h,
                onPointerDownOutside: m,
                onFocusOutside: y,
                onInteractOutside: v,
                onDismiss: b,
                children: /* @__PURE__ */ g.jsx(
                  Jz,
                  {
                    asChild: !0,
                    ...M,
                    dir: N.dir,
                    orientation: "vertical",
                    loop: s,
                    currentTabStopId: R,
                    onCurrentTabStopIdChange: z,
                    onEntryFocus: Re(f, (J) => {
                      N.isUsingKeyboardRef.current || J.preventDefault();
                    }),
                    preventScrollOnEntryFocus: !0,
                    children: /* @__PURE__ */ g.jsx(
                      Xu,
                      {
                        role: "menu",
                        "aria-orientation": "vertical",
                        "data-state": tS(C.open),
                        "data-radix-menu-content": "",
                        dir: N.dir,
                        ...E,
                        ...S,
                        ref: I,
                        style: { outline: "none", ...S.style },
                        onKeyDown: Re(S.onKeyDown, (J) => {
                          const q = J.target.closest("[data-radix-menu-content]") === J.currentTarget, oe = J.ctrlKey || J.altKey || J.metaKey, K = J.key.length === 1;
                          q && (J.key === "Tab" && J.preventDefault(), !oe && K && ie(J.key));
                          const de = L.current;
                          if (J.target !== de || !aO.includes(J.key)) return;
                          J.preventDefault();
                          const ce = D().filter((se) => !se.disabled).map((se) => se.ref.current);
                          q_.includes(J.key) && ce.reverse(), rS(ce);
                        }),
                        onBlur: Re(t.onBlur, (J) => {
                          J.currentTarget.contains(J.target) || (window.clearTimeout(W.current), V.current = "");
                        }),
                        onPointerMove: Re(
                          t.onPointerMove,
                          yu((J) => {
                            const le = J.target, q = O.current !== J.clientX;
                            if (J.currentTarget.contains(le) && q) {
                              const oe = J.clientX > O.current ? "right" : "left";
                              $.current = oe, O.current = J.clientX;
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
), gh = "MenuItem", kx = "menu.itemSelect", kO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ nt(function(t, r) {
    const { disabled: i = !1, onSelect: s, ...a } = t, c = w.useRef(null), u = Nm(gh, t.__scopeMenu), p = J_(gh, t.__scopeMenu), f = Ve(r, c), h = w.useRef(!1), m = /* @__PURE__ */ nt(() => {
      const y = c.current;
      if (!i && y) {
        const v = new CustomEvent(kx, { bubbles: !0, cancelable: !0 });
        y.addEventListener(kx, (b) => s == null ? void 0 : s(b), { once: !0 }), dm(y, v), v.defaultPrevented ? h.current = !1 : u.onClose();
      }
    }, "handleSelect");
    return /* @__PURE__ */ g.jsx(
      _O,
      {
        ...a,
        ref: f,
        disabled: i,
        onClick: Re(t.onClick, m),
        onPointerDown: (y) => {
          var v;
          (v = t.onPointerDown) == null || v.call(t, y), h.current = !0;
        },
        onPointerUp: Re(t.onPointerUp, (y) => {
          var v;
          h.current || (v = y.currentTarget) == null || v.click();
        }),
        onKeyDown: Re(t.onKeyDown, (y) => {
          i || y.target !== y.currentTarget || p.searchRef.current !== "" && y.key === " " || iO.includes(y.key) && (y.currentTarget.click(), y.preventDefault());
        })
      }
    );
  }, "MenuItem")
), _O = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ nt(function(t, r) {
    const { __scopeMenu: i, disabled: s = !1, textValue: a, ...c } = t, u = J_(gh, i), p = Q_(i), f = w.useRef(null), h = Ve(r, f), [m, y] = w.useState(!1), [v, b] = w.useState("");
    return w.useEffect(() => {
      const k = f.current;
      k && b((k.textContent ?? "").trim());
    }, [c.children]), /* @__PURE__ */ g.jsx(
      mh.ItemSlot,
      {
        scope: i,
        disabled: s,
        textValue: a ?? v,
        children: /* @__PURE__ */ g.jsx(nO, { asChild: !0, ...p, focusable: !s, children: /* @__PURE__ */ g.jsx(
          Be.div,
          {
            role: "menuitem",
            "data-highlighted": m ? "" : void 0,
            "aria-disabled": s || void 0,
            "data-disabled": s ? "" : void 0,
            ...c,
            ref: h,
            onPointerMove: Re(
              t.onPointerMove,
              yu((k) => {
                s ? u.onItemLeave(k) : (u.onItemEnter(k), k.defaultPrevented || k.currentTarget.focus({ preventScroll: !0 }));
              })
            ),
            onPointerLeave: Re(
              t.onPointerLeave,
              yu((k) => u.onItemLeave(k))
            ),
            onFocus: Re(t.onFocus, () => y(!0)),
            onBlur: Re(t.onBlur, () => y(!1))
          }
        ) })
      }
    );
  }, "MenuItemImpl")
), SO = "MenuRadioGroup", [XL, qL] = yi(
  SO,
  { value: void 0, onValueChange: /* @__PURE__ */ nt(() => {
  }, "onValueChange") }
), CO = "MenuItemIndicator", [KL, QL] = yi(
  CO,
  { checked: !1 }
), EO = "MenuSub", [ZL, JL] = yi(EO);
function tS(e) {
  return e ? "open" : "closed";
}
nt(tS, "getOpenState");
function nS(e) {
  return e === "indeterminate";
}
nt(nS, "isIndeterminate");
function MO(e) {
  return nS(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
nt(MO, "getCheckedState");
function rS(e) {
  const t = document.activeElement;
  for (const r of e)
    if (r === t || (r.focus(), document.activeElement !== t)) return;
}
nt(rS, "focusFirst");
function oS(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
nt(oS, "wrapArray");
function iS(e, t, r) {
  const s = t.length > 1 && Array.from(t).every((f) => f === t[0]) ? t[0] : t, a = r ? e.indexOf(r) : -1;
  let c = oS(e, Math.max(a, 0));
  s.length === 1 && (c = c.filter((f) => f !== r));
  const p = c.find(
    (f) => f.toLowerCase().startsWith(s.toLowerCase())
  );
  return p !== r ? p : void 0;
}
nt(iS, "getNextMatch");
function sS(e, t) {
  const { x: r, y: i } = e;
  let s = !1;
  for (let a = 0, c = t.length - 1; a < t.length; c = a++) {
    const u = t[a], p = t[c], f = u.x, h = u.y, m = p.x, y = p.y;
    h > i != y > i && r < (m - f) * (i - h) / (y - h) + f && (s = !s);
  }
  return s;
}
nt(sS, "isPointInPolygon");
function aS(e, t) {
  if (!t) return !1;
  const r = { x: e.clientX, y: e.clientY };
  return sS(r, t);
}
nt(aS, "isPointerInGraceArea");
function yu(e) {
  return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}
nt(yu, "whenMouse");
var NO = Object.defineProperty, nl = (e, t) => NO(e, "name", { value: t, configurable: !0 }), Pm = "DropdownMenu", [PO, e$] = /* @__PURE__ */ Pn(
  Pm,
  [K_]
), rl = K_(), [RO, lS] = PO(Pm), jO = /* @__PURE__ */ nl((e) => {
  const {
    __scopeDropdownMenu: t,
    children: r,
    dir: i,
    open: s,
    defaultOpen: a,
    onOpenChange: c,
    modal: u = !0
  } = e, p = rl(t), f = w.useRef(null), [h, m] = Ar({
    prop: s,
    defaultProp: a ?? !1,
    onChange: c,
    caller: Pm
  });
  return /* @__PURE__ */ g.jsx(
    RO,
    {
      scope: t,
      triggerId: _t(),
      triggerRef: f,
      contentId: _t(),
      open: h,
      onOpenChange: m,
      onOpenToggle: w.useCallback(() => m((y) => !y), [m]),
      modal: u,
      children: /* @__PURE__ */ g.jsx(fO, { ...p, open: h, onOpenChange: m, dir: i, modal: u, children: r })
    }
  );
}, "DropdownMenu"), IO = "DropdownMenuTrigger", TO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ nl(function(t, r) {
    const { __scopeDropdownMenu: i, disabled: s = !1, ...a } = t, c = lS(IO, i), u = rl(i), p = Ve(r, c.triggerRef);
    return /* @__PURE__ */ g.jsx(pO, { asChild: !0, ...u, children: /* @__PURE__ */ g.jsx(
      Be.button,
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
        ref: p,
        onPointerDown: Re(t.onPointerDown, (f) => {
          !s && f.button === 0 && f.ctrlKey === !1 && (c.onOpenToggle(), c.open || f.preventDefault());
        }),
        onKeyDown: Re(t.onKeyDown, (f) => {
          s || (["Enter", " "].includes(f.key) && c.onOpenToggle(), f.key === "ArrowDown" && c.onOpenChange(!0), ["Enter", " ", "ArrowDown"].includes(f.key) && f.preventDefault());
        })
      }
    ) });
  }, "DropdownMenuTrigger")
), DO = /* @__PURE__ */ nl((e) => {
  const { __scopeDropdownMenu: t, ...r } = e, i = rl(t);
  return /* @__PURE__ */ g.jsx(gO, { ...i, ...r });
}, "DropdownMenuPortal"), AO = "DropdownMenuContent", zO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ nl(function(t, r) {
    const { __scopeDropdownMenu: i, ...s } = t, a = lS(AO, i), c = rl(i), u = w.useRef(!1);
    return /* @__PURE__ */ g.jsx(
      vO,
      {
        id: a.contentId,
        "aria-labelledby": a.triggerId,
        ...c,
        ...s,
        ref: r,
        onCloseAutoFocus: Re(t.onCloseAutoFocus, (p) => {
          var f;
          u.current || (f = a.triggerRef.current) == null || f.focus(), u.current = !1, p.preventDefault();
        }),
        onInteractOutside: Re(t.onInteractOutside, (p) => {
          const f = p.detail.originalEvent, h = f.button === 0 && f.ctrlKey === !0, m = f.button === 2 || h;
          (!a.modal || m) && (u.current = !0);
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
), OO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ nl(function(t, r) {
    const { __scopeDropdownMenu: i, ...s } = t, a = rl(i);
    return /* @__PURE__ */ g.jsx(kO, { ...a, ...s, ref: r });
  }, "DropdownMenuItem")
), LO = Object.defineProperty, Hr = (e, t) => LO(e, "name", { value: t, configurable: !0 }), Rm = "Popover", [cS, t$] = /* @__PURE__ */ Pn(Rm, [
  No
]), jm = No(), [$O, Ps] = cS(Rm), FO = /* @__PURE__ */ Hr((e) => {
  const {
    __scopePopover: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    modal: c = !1
  } = e, u = jm(t), p = w.useRef(null), [f, h] = w.useState(!1), [m, y] = w.useState(0), [v, b] = w.useState(0), [k, S] = Ar({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: Rm
  });
  return /* @__PURE__ */ g.jsx(Yu, { ...u, children: /* @__PURE__ */ g.jsx(
    $O,
    {
      scope: t,
      contentId: _t(),
      titleId: _t(),
      descriptionId: _t(),
      titlePresent: m > 0,
      descriptionPresent: v > 0,
      setTitleCount: y,
      setDescriptionCount: b,
      triggerRef: p,
      open: k,
      onOpenChange: S,
      onOpenToggle: w.useCallback(() => S((C) => !C), [S]),
      hasCustomAnchor: f,
      onCustomAnchorAdd: w.useCallback(() => h(!0), []),
      onCustomAnchorRemove: w.useCallback(() => h(!1), []),
      modal: c,
      children: r
    }
  ) });
}, "Popover"), HO = "PopoverTrigger", VO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Hr(function(t, r) {
    const { __scopePopover: i, ...s } = t, a = Ps(HO, i), c = jm(i), u = Ve(r, a.triggerRef), p = /* @__PURE__ */ g.jsx(
      Be.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": a.open,
        "aria-controls": a.open ? a.contentId : void 0,
        "data-state": Im(a.open),
        ...s,
        ref: u,
        onClick: Re(t.onClick, a.onOpenToggle)
      }
    );
    return a.hasCustomAnchor ? p : /* @__PURE__ */ g.jsx(Gu, { asChild: !0, ...c, children: p });
  }, "PopoverTrigger")
), uS = "PopoverPortal", [BO, WO] = cS(uS, {
  forceMount: void 0
}), UO = /* @__PURE__ */ Hr((e) => {
  const { __scopePopover: t, forceMount: r, children: i, container: s } = e, a = Ps(uS, t);
  return /* @__PURE__ */ g.jsx(BO, { scope: t, forceMount: r, children: /* @__PURE__ */ g.jsx(fr, { present: r || a.open, children: /* @__PURE__ */ g.jsx(Ja, { asChild: !0, container: s, children: i }) }) });
}, "PopoverPortal"), Fa = "PopoverContent", YO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Hr(function(t, r) {
    const i = WO(Fa, t.__scopePopover), { forceMount: s = i.forceMount, ...a } = t, c = Ps(Fa, t.__scopePopover);
    return /* @__PURE__ */ g.jsx(fr, { present: s || c.open, children: c.modal ? /* @__PURE__ */ g.jsx(XO, { ...a, ref: r }) : /* @__PURE__ */ g.jsx(qO, { ...a, ref: r }) });
  }, "PopoverContent")
), GO = /* @__PURE__ */ Xn("PopoverContent.RemoveScroll"), XO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Hr(function(t, r) {
    const i = Ps(Fa, t.__scopePopover), s = w.useRef(null), a = Ve(r, s), c = w.useRef(!1), { nodes: u, registry: p } = Au();
    return w.useEffect(() => {
      const f = s.current;
      if (f) return Lu(f);
    }, []), /* @__PURE__ */ g.jsx(
      el,
      {
        as: GO,
        allowPinchZoom: !0,
        shards: w.useMemo(
          () => [s, ...u.map((f) => ({ current: f }))],
          [s, u]
        ),
        children: /* @__PURE__ */ g.jsx(
          dS,
          {
            ...t,
            ref: a,
            branchNodes: u,
            branchRegistry: p,
            trapFocus: i.open,
            disableOutsidePointerEvents: !0,
            onCloseAutoFocus: Re(t.onCloseAutoFocus, (f) => {
              var h;
              f.preventDefault(), c.current || (h = i.triggerRef.current) == null || h.focus();
            }),
            onPointerDownOutside: Re(
              t.onPointerDownOutside,
              (f) => {
                const h = f.detail.originalEvent, m = h.button === 0 && h.ctrlKey === !0, y = h.button === 2 || m;
                c.current = y;
              },
              { checkForDefaultPrevented: !1 }
            ),
            onFocusOutside: Re(
              t.onFocusOutside,
              (f) => f.preventDefault(),
              { checkForDefaultPrevented: !1 }
            )
          }
        )
      }
    );
  }, "PopoverContentModal")
), qO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Hr(function(t, r) {
    const i = Ps(Fa, t.__scopePopover), s = w.useRef(!1), a = w.useRef(!1);
    return /* @__PURE__ */ g.jsx(
      dS,
      {
        ...t,
        ref: r,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (c) => {
          var u, p;
          (u = t.onCloseAutoFocus) == null || u.call(t, c), c.defaultPrevented || (s.current || (p = i.triggerRef.current) == null || p.focus(), c.preventDefault()), s.current = !1, a.current = !1;
        },
        onInteractOutside: (c) => {
          var f, h;
          (f = t.onInteractOutside) == null || f.call(t, c), c.defaultPrevented || (s.current = !0, c.detail.originalEvent.type === "pointerdown" && (a.current = !0));
          const u = c.target;
          ((h = i.triggerRef.current) == null ? void 0 : h.contains(u)) && c.preventDefault(), c.detail.originalEvent.type === "focusin" && a.current && c.preventDefault();
        }
      }
    );
  }, "PopoverContentNonModal")
), dS = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Hr(function(t, r) {
    const {
      __scopePopover: i,
      trapFocus: s,
      onOpenAutoFocus: a,
      onCloseAutoFocus: c,
      disableOutsidePointerEvents: u,
      onEscapeKeyDown: p,
      onPointerDownOutside: f,
      onFocusOutside: h,
      onInteractOutside: m,
      "aria-describedby": y,
      branchNodes: v,
      branchRegistry: b,
      ...k
    } = t, S = Ps(Fa, i), C = jm(i), [N, E] = w.useState(null), M = Ve(r, E);
    return zu(N), Es(), /* @__PURE__ */ g.jsx(Du, { registry: b, children: /* @__PURE__ */ g.jsx(
      Tu,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: v,
        onMountAutoFocus: a,
        onUnmountAutoFocus: c,
        children: /* @__PURE__ */ g.jsx(
          Za,
          {
            asChild: !0,
            disableOutsidePointerEvents: u,
            onInteractOutside: m,
            onEscapeKeyDown: p,
            onPointerDownOutside: f,
            onFocusOutside: h,
            onDismiss: () => S.onOpenChange(!1),
            deferPointerDownOutside: !0,
            children: /* @__PURE__ */ g.jsx(
              Xu,
              {
                "data-state": Im(S.open),
                role: "dialog",
                id: S.contentId,
                "aria-labelledby": S.titlePresent ? S.titleId : void 0,
                "aria-describedby": S.descriptionPresent ? fS(y, S.descriptionId) : y,
                ...C,
                ...k,
                ref: M,
                style: {
                  ...k.style,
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
function Im(e) {
  return e ? "open" : "closed";
}
Hr(Im, "getState");
function fS(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
Hr(fS, "concatAriaDescribedby");
var KO = Object.defineProperty, QO = (e, t) => KO(e, "name", { value: t, configurable: !0 });
function yh(e, [t, r]) {
  return Math.min(r, Math.max(t, e));
}
QO(yh, "clamp");
var ZO = Object.defineProperty, JO = (e, t) => ZO(e, "name", { value: t, configurable: !0 }), pS = Object.freeze({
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
}), e6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ JO(function(t, r) {
    return /* @__PURE__ */ g.jsx(
      Be.span,
      {
        ...t,
        ref: r,
        style: { ...pS, ...t.style }
      }
    );
  }, "VisuallyHidden")
), t6 = Object.defineProperty, Ke = (e, t) => t6(e, "name", { value: t, configurable: !0 }), _x = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, n6 = {
  RTL: "rtl"
}, r6 = [" ", "Enter", "ArrowUp", "ArrowDown"], o6 = [" ", "Enter"], ks = "Select", [Zu, Tm, i6] = /* @__PURE__ */ $u(ks), [vi, n$] = /* @__PURE__ */ Pn(ks, [
  i6,
  No
]), Dm = No(), [s6, Po] = vi(ks), [a6, l6] = vi(ks);
function hS(e) {
  const {
    __scopeSelect: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    value: c,
    defaultValue: u,
    onValueChange: p,
    dir: f,
    name: h,
    autoComplete: m,
    disabled: y,
    required: v,
    form: b,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: k
  } = e, S = Dm(t), [C, N] = w.useState(null), [E, M] = w.useState(null), [D, R] = w.useState(!1), z = Fu(f), [L, H] = Ar({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: ks
  }), [X, U] = Ar({
    prop: c,
    defaultProp: u,
    onChange: p,
    caller: ks
  }), Q = w.useRef(null), Y = w.useRef(!1), [I, W] = w.useState(null), V = /* @__PURE__ */ Ke((J) => {
    W({
      value: J,
      hasConsumerStoppedPropagation: Y.current
    }), U(J);
  }, "handleUserSelect"), F = w.useRef(X);
  w.useEffect(() => {
    const J = b ? C == null ? void 0 : C.ownerDocument.getElementById(b) : C == null ? void 0 : C.form;
    if (J instanceof HTMLFormElement) {
      const le = /* @__PURE__ */ Ke(() => U(F.current), "reset");
      return J.addEventListener("reset", le), () => J.removeEventListener("reset", le);
    }
  }, [b, C, U]);
  const j = C ? !!b || !!C.closest("form") : !0, [$, O] = w.useState(/* @__PURE__ */ new Set()), T = _t(), A = Array.from($).map((J) => J.props.value).join(";"), ee = w.useCallback((J) => {
    O((le) => new Set(le).add(J));
  }, []), ie = w.useCallback((J) => {
    O((le) => {
      const q = new Set(le);
      return q.delete(J), q;
    });
  }, []), te = {
    required: v,
    trigger: C,
    onTriggerChange: N,
    valueNode: E,
    onValueNodeChange: M,
    valueNodeHasChildren: D,
    onValueNodeHasChildrenChange: R,
    contentId: T,
    value: X,
    onValueChange: U,
    hasConsumerStoppedPropagationRef: Y,
    userSelection: I,
    onUserSelect: V,
    open: L,
    onOpenChange: H,
    dir: z,
    triggerPointerDownPosRef: Q,
    disabled: y,
    name: h,
    autoComplete: m,
    form: b,
    nativeOptions: $,
    nativeSelectKey: A,
    isFormControl: j
  };
  return /* @__PURE__ */ g.jsx(Yu, { ...S, children: /* @__PURE__ */ g.jsx(s6, { scope: t, ...te, children: /* @__PURE__ */ g.jsx(Zu.Provider, { scope: t, children: /* @__PURE__ */ g.jsx(
    a6,
    {
      scope: t,
      onNativeOptionAdd: ee,
      onNativeOptionRemove: ie,
      children: yS(k) ? k(te) : r
    }
  ) }) }) });
}
Ke(hS, "SelectProvider");
var c6 = /* @__PURE__ */ Ke((e) => {
  const { __scopeSelect: t, children: r, ...i } = e;
  return /* @__PURE__ */ g.jsx(
    hS,
    {
      __scopeSelect: t,
      ...i,
      internal_do_not_use_render: ({ isFormControl: s }) => /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
        r,
        s ? /* @__PURE__ */ g.jsx(
          T6,
          {
            __scopeSelect: t
          }
        ) : null
      ] })
    }
  );
}, "Select"), u6 = "SelectTrigger", d6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Ke(function(t, r) {
    const { __scopeSelect: i, disabled: s = !1, ...a } = t, c = Dm(i), u = Po(u6, i), p = u.disabled || s, f = Ve(r, u.onTriggerChange), h = Tm(i), m = w.useRef("touch"), [y, v, b] = Am((S) => {
      const C = h().filter((M) => !M.disabled), N = C.find((M) => M.value === u.value), E = zm(C, S, N);
      E !== void 0 && u.onUserSelect(E.value);
    }), k = /* @__PURE__ */ Ke((S) => {
      p || (u.onOpenChange(!0), b()), S && (u.triggerPointerDownPosRef.current = {
        x: Math.round(S.pageX),
        y: Math.round(S.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ g.jsx(Gu, { asChild: !0, ...c, children: /* @__PURE__ */ g.jsx(
      Be.button,
      {
        type: "button",
        role: "combobox",
        "aria-controls": u.open ? u.contentId : void 0,
        "aria-expanded": u.open,
        "aria-required": u.required,
        "aria-autocomplete": "none",
        dir: u.dir,
        "data-state": u.open ? "open" : "closed",
        disabled: p,
        "data-disabled": p ? "" : void 0,
        "data-placeholder": ol(u.value) ? "" : void 0,
        ...a,
        ref: f,
        onClick: Re(a.onClick, (S) => {
          S.currentTarget.focus(), m.current !== "mouse" && k(S);
        }),
        onPointerDown: Re(a.onPointerDown, (S) => {
          m.current = S.pointerType;
          const C = S.target;
          C.hasPointerCapture(S.pointerId) && C.releasePointerCapture(S.pointerId), S.button === 0 && S.ctrlKey === !1 && S.pointerType === "mouse" && (k(S), S.preventDefault());
        }),
        onKeyDown: Re(a.onKeyDown, (S) => {
          const C = y.current !== "";
          !(S.ctrlKey || S.altKey || S.metaKey) && S.key.length === 1 && (u.hasConsumerStoppedPropagationRef.current = S.isPropagationStopped(), v(S.key)), !(C && S.key === " ") && r6.includes(S.key) && (k(), S.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), f6 = "SelectValue", p6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Ke(function(t, r) {
    const { __scopeSelect: i, className: s, style: a, children: c, placeholder: u = "", ...p } = t, f = Po(f6, i), { onValueNodeHasChildrenChange: h } = f, m = c !== void 0, y = Ve(r, f.onValueNodeChange);
    ft(() => {
      h(m);
    }, [h, m]);
    const v = ol(f.value);
    return /* @__PURE__ */ g.jsx(
      Be.span,
      {
        ...p,
        asChild: v ? !1 : p.asChild,
        ref: y,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ g.jsx(w.Fragment, { children: v ? u : c }, v ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), h6 = "SelectPortal", [m6, g6] = vi(h6, {
  forceMount: void 0
}), y6 = /* @__PURE__ */ Ke((e) => {
  const { __scopeSelect: t, forceMount: r, ...i } = e;
  return /* @__PURE__ */ g.jsx(m6, { scope: e.__scopeSelect, forceMount: r, children: /* @__PURE__ */ g.jsx(Ja, { asChild: !0, ...i }) });
}, "SelectPortal"), fi = "SelectContent", v6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Ke(function(t, r) {
    const i = g6(fi, t.__scopeSelect), { forceMount: s = i.forceMount, ...a } = t, c = Po(fi, t.__scopeSelect), [u, p] = w.useState();
    return ft(() => {
      p(new DocumentFragment());
    }, []), /* @__PURE__ */ g.jsx(fr, { present: s || c.open, children: ({ present: f }) => f ? /* @__PURE__ */ g.jsx(b6, { ...a, ref: r }) : /* @__PURE__ */ g.jsx(x6, { ...a, fragment: u }) });
  }, "SelectContent")
), x6 = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ Ke(function(t, r) {
  const { __scopeSelect: i, children: s, fragment: a } = t;
  return a ? Ss.createPortal(
    /* @__PURE__ */ g.jsx(mS, { scope: i, children: /* @__PURE__ */ g.jsx(Zu.Slot, { scope: i, children: /* @__PURE__ */ g.jsx("div", { ref: r, children: s }) }) }),
    a
  ) : null;
}, "SelectContentFragment")), $n = 10, [mS, Ju] = vi(fi), w6 = /* @__PURE__ */ Xn("SelectContent.RemoveScroll"), b6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ke(function(t, r) {
    const { __scopeSelect: i } = t, {
      position: s = _x.ItemAligned,
      onCloseAutoFocus: a,
      onEscapeKeyDown: c,
      onPointerDownOutside: u,
      //
      // PopperContent props
      side: p,
      sideOffset: f,
      align: h,
      alignOffset: m,
      arrowPadding: y,
      collisionBoundary: v,
      collisionPadding: b,
      sticky: k,
      hideWhenDetached: S,
      avoidCollisions: C,
      //
      ...N
    } = t, E = Po(fi, i), [M, D] = w.useState(null), [R, z] = w.useState(null), L = Ve(r, D), [H, X] = w.useState(null), [U, Q] = w.useState(
      null
    ), Y = Tm(i), [I, W] = w.useState(!1), V = w.useRef(!1), F = w.useRef(!1), j = w.useRef(!1);
    w.useEffect(() => {
      if (M) return Lu(M);
    }, [M]), Es();
    const $ = w.useCallback(
      (K) => {
        const [de, ...ue] = Y().map((ve) => ve.ref.current), [ce] = ue.slice(-1), se = document.activeElement;
        for (const ve of K)
          if (ve === se || (ve == null || ve.scrollIntoView({ block: "nearest" }), ve === de && R && (R.scrollTop = 0), ve === ce && R && (R.scrollTop = R.scrollHeight), ve == null || ve.focus(), document.activeElement !== se)) return;
      },
      [Y, R]
    ), O = w.useCallback(
      () => $([H, M]),
      [$, H, M]
    );
    w.useEffect(() => {
      I && O();
    }, [I, O]);
    const { onOpenChange: T, triggerPointerDownPosRef: A } = E;
    w.useEffect(() => {
      if (M) {
        let K = { x: 0, y: 0 };
        const de = /* @__PURE__ */ Ke((ce) => {
          var se, ve;
          K = {
            x: Math.abs(Math.round(ce.pageX) - (((se = A.current) == null ? void 0 : se.x) ?? 0)),
            y: Math.abs(Math.round(ce.pageY) - (((ve = A.current) == null ? void 0 : ve.y) ?? 0))
          };
        }, "handlePointerMove"), ue = /* @__PURE__ */ Ke((ce) => {
          K.x <= 10 && K.y <= 10 ? ce.preventDefault() : ce.composedPath().includes(M) || T(!1), document.removeEventListener("pointermove", de), A.current = null;
        }, "handlePointerUp");
        return A.current !== null && (document.addEventListener("pointermove", de), document.addEventListener("pointerup", ue, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", de), document.removeEventListener("pointerup", ue, { capture: !0 });
        };
      }
    }, [M, T, A]), w.useEffect(() => {
      const K = /* @__PURE__ */ Ke(() => T(!1), "close");
      return window.addEventListener("blur", K), window.addEventListener("resize", K), () => {
        window.removeEventListener("blur", K), window.removeEventListener("resize", K);
      };
    }, [T]);
    const [ee, ie] = Am((K) => {
      const de = Y().filter((se) => !se.disabled), ue = de.find((se) => se.ref.current === document.activeElement), ce = zm(de, K, ue);
      ce && setTimeout(() => {
        var se;
        return (se = ce.ref.current) == null ? void 0 : se.focus();
      });
    }), te = w.useCallback(
      (K, de, ue) => {
        const ce = !F.current;
        ce && (F.current = !0);
        const se = !V.current && !ue;
        E.value !== void 0 && E.value === de || se ? (X(K), se && (V.current = !0)) : ce && X(K);
      },
      [E.value]
    ), J = w.useCallback(() => M == null ? void 0 : M.focus(), [M]), le = w.useCallback(
      (K, de, ue) => {
        if (!K) return;
        const ce = !j.current;
        ce && (j.current = !0);
        const se = !V.current && !ue;
        (E.value !== void 0 && E.value === de || se || ce) && Q(K);
      },
      [E.value]
    ), q = s === _x.Popper ? Sx : k6, oe = q === Sx ? {
      side: p,
      sideOffset: f,
      align: h,
      alignOffset: m,
      arrowPadding: y,
      collisionBoundary: v,
      collisionPadding: b,
      sticky: k,
      hideWhenDetached: S,
      avoidCollisions: C
    } : {};
    return /* @__PURE__ */ g.jsx(
      mS,
      {
        scope: i,
        content: M,
        viewport: R,
        onViewportChange: z,
        itemRefCallback: te,
        selectedItem: H,
        onItemLeave: J,
        itemTextRefCallback: le,
        focusSelectedItem: O,
        selectedItemText: U,
        position: s,
        isPositioned: I,
        searchRef: ee,
        children: /* @__PURE__ */ g.jsx(el, { as: w6, allowPinchZoom: !0, children: /* @__PURE__ */ g.jsx(
          Tu,
          {
            asChild: !0,
            trapped: E.open,
            onMountAutoFocus: (K) => {
              K.preventDefault();
            },
            onUnmountAutoFocus: Re(a, (K) => {
              var de;
              (de = E.trigger) == null || de.focus({ preventScroll: !0 }), K.preventDefault();
            }),
            children: /* @__PURE__ */ g.jsx(
              Za,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: c,
                onPointerDownOutside: u,
                onFocusOutside: (K) => K.preventDefault(),
                onDismiss: () => E.onOpenChange(!1),
                children: /* @__PURE__ */ g.jsx(
                  q,
                  {
                    role: "listbox",
                    id: E.contentId,
                    "data-state": E.open ? "open" : "closed",
                    dir: E.dir,
                    onContextMenu: (K) => K.preventDefault(),
                    ...N,
                    ...oe,
                    onPlaced: () => W(!0),
                    ref: L,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...N.style
                    },
                    onKeyDown: Re(N.onKeyDown, (K) => {
                      const de = K.ctrlKey || K.altKey || K.metaKey;
                      if (K.key === "Tab" && K.preventDefault(), !de && K.key.length === 1 && ie(K.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(K.key)) {
                        let ce = Y().filter((se) => !se.disabled).map((se) => se.ref.current);
                        if (["ArrowUp", "End"].includes(K.key) && (ce = ce.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(K.key)) {
                          const se = K.target, ve = ce.indexOf(se);
                          ce = ce.slice(ve + 1);
                        }
                        setTimeout(() => $(ce)), K.preventDefault();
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
), k6 = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ Ke(function(t, r) {
  const { __scopeSelect: i, onPlaced: s, ...a } = t, c = Po(fi, i), u = Ju(fi, i), [p, f] = w.useState(null), [h, m] = w.useState(null), y = Ve(r, m), v = Tm(i), b = w.useRef(!1), k = w.useRef(!0), { viewport: S, selectedItem: C, selectedItemText: N, focusSelectedItem: E } = u, M = w.useCallback(() => {
    if (c.trigger && c.valueNode && p && h && S && C && N) {
      const L = c.trigger.getBoundingClientRect(), H = h.getBoundingClientRect(), X = c.valueNode.getBoundingClientRect(), U = N.getBoundingClientRect();
      if (c.dir !== n6.RTL) {
        const ue = U.left - H.left, ce = X.left - ue, se = L.left - ce, ve = L.width + se, Ee = Math.max(ve, H.width), Ie = window.innerWidth - $n, Je = yh(ce, [
          $n,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max($n, Ie - Ee)
        ]);
        p.style.minWidth = ve + "px", p.style.left = Je + "px";
      } else {
        const ue = H.right - U.right, ce = window.innerWidth - X.right - ue, se = window.innerWidth - L.right - ce, ve = L.width + se, Ee = Math.max(ve, H.width), Ie = window.innerWidth - $n, Je = yh(ce, [
          $n,
          Math.max($n, Ie - Ee)
        ]);
        p.style.minWidth = ve + "px", p.style.right = Je + "px";
      }
      const Q = v(), Y = window.innerHeight - $n * 2, I = S.scrollHeight, W = window.getComputedStyle(h), V = parseInt(W.borderTopWidth, 10), F = parseInt(W.paddingTop, 10), j = parseInt(W.borderBottomWidth, 10), $ = parseInt(W.paddingBottom, 10), O = V + F + I + $ + j, T = Math.min(C.offsetHeight * 5, O), A = window.getComputedStyle(S), ee = parseInt(A.paddingTop, 10), ie = parseInt(A.paddingBottom, 10), te = L.top + L.height / 2 - $n, J = Y - te, le = C.offsetHeight / 2, q = C.offsetTop + le, oe = V + F + q, K = O - oe;
      if (oe <= te) {
        const ue = Q.length > 0 && C === Q[Q.length - 1].ref.current;
        p.style.bottom = "0px";
        const ce = h.clientHeight - S.offsetTop - S.offsetHeight, se = Math.max(
          J,
          le + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (ue ? ie : 0) + ce + j
        ), ve = oe + se;
        p.style.height = ve + "px";
      } else {
        const ue = Q.length > 0 && C === Q[0].ref.current;
        p.style.top = "0px";
        const se = Math.max(
          te,
          V + S.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (ue ? ee : 0) + le
        ) + K;
        p.style.height = se + "px", S.scrollTop = oe - te + S.offsetTop;
      }
      p.style.margin = `${$n}px 0`, p.style.minHeight = T + "px", p.style.maxHeight = Y + "px", s == null || s(), requestAnimationFrame(() => b.current = !0);
    }
  }, [
    v,
    c.trigger,
    c.valueNode,
    p,
    h,
    S,
    C,
    N,
    c.dir,
    s
  ]);
  ft(() => M(), [M]);
  const [D, R] = w.useState();
  ft(() => {
    h && R(window.getComputedStyle(h).zIndex);
  }, [h]);
  const z = w.useCallback(
    (L) => {
      L && k.current === !0 && (M(), E == null || E(), k.current = !1);
    },
    [M, E]
  );
  return /* @__PURE__ */ g.jsx(
    _6,
    {
      scope: i,
      contentWrapper: p,
      shouldExpandOnScrollRef: b,
      onScrollButtonChange: z,
      children: /* @__PURE__ */ g.jsx(
        "div",
        {
          ref: f,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: D
          },
          children: /* @__PURE__ */ g.jsx(
            Be.div,
            {
              ...a,
              ref: y,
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
}, "SelectItemAlignedPosition")), Sx = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ Ke(function(t, r) {
  const {
    __scopeSelect: i,
    align: s = "start",
    collisionPadding: a = $n,
    ...c
  } = t, u = Dm(i);
  return /* @__PURE__ */ g.jsx(
    Xu,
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
}, "SelectPopperPosition")), [_6, S6] = vi(fi, {}), Cx = "SelectViewport", C6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Ke(function(t, r) {
    const { __scopeSelect: i, nonce: s, ...a } = t, c = Ju(Cx, i), u = S6(Cx, i), p = Ve(r, c.onViewportChange), f = w.useRef(0);
    return /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
      /* @__PURE__ */ g.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: s
        }
      ),
      /* @__PURE__ */ g.jsx(Zu.Slot, { scope: i, children: /* @__PURE__ */ g.jsx(
        Be.div,
        {
          "data-radix-select-viewport": "",
          role: "presentation",
          ...a,
          ref: p,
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
          onScroll: Re(a.onScroll, (h) => {
            const m = h.currentTarget, { contentWrapper: y, shouldExpandOnScrollRef: v } = u;
            if (v != null && v.current && y) {
              const b = Math.abs(f.current - m.scrollTop);
              if (b > 0) {
                const k = window.innerHeight - $n * 2, S = parseFloat(y.style.minHeight), C = parseFloat(y.style.height), N = Math.max(S, C);
                if (N < k) {
                  const E = N + b, M = Math.min(k, E), D = E - M;
                  y.style.height = M + "px", y.style.bottom === "0px" && (m.scrollTop = D > 0 ? D : 0, y.style.justifyContent = "flex-end");
                }
              }
            }
            f.current = m.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), E6 = "SelectGroup", [r$, o$] = vi(E6), vh = "SelectItem", [M6, gS] = vi(vh), N6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Ke(function(t, r) {
    const {
      __scopeSelect: i,
      value: s,
      disabled: a = !1,
      textValue: c,
      ...u
    } = t, p = Po(vh, i), f = Ju(vh, i), h = p.value === s, [m, y] = w.useState(c ?? ""), [v, b] = w.useState(!1), k = Nn(
      (M) => {
        var D;
        return (D = f.itemRefCallback) == null ? void 0 : D.call(f, M, s, a);
      }
    ), S = Ve(r, k), C = _t(), N = w.useRef("touch");
    function E(M) {
      p.hasConsumerStoppedPropagationRef.current = M.isPropagationStopped(), p.onUserSelect(s), p.onOpenChange(!1);
    }
    return Ke(E, "handleSelect"), /* @__PURE__ */ g.jsx(
      M6,
      {
        scope: i,
        value: s,
        disabled: a,
        textId: C,
        isSelected: h,
        onItemTextChange: w.useCallback((M) => {
          y((D) => D || ((M == null ? void 0 : M.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ g.jsx(
          Zu.ItemSlot,
          {
            scope: i,
            value: s,
            disabled: a,
            textValue: m,
            children: /* @__PURE__ */ g.jsx(
              Be.div,
              {
                role: "option",
                "aria-labelledby": C,
                "data-highlighted": v ? "" : void 0,
                "aria-selected": h && v,
                "data-state": h ? "checked" : "unchecked",
                "aria-disabled": a || void 0,
                "data-disabled": a ? "" : void 0,
                tabIndex: a ? void 0 : -1,
                ...u,
                ref: S,
                onFocus: Re(u.onFocus, () => b(!0)),
                onBlur: Re(u.onBlur, () => b(!1)),
                onClick: Re(u.onClick, (M) => {
                  a || N.current !== "mouse" && E(M);
                }),
                onPointerUp: Re(u.onPointerUp, (M) => {
                  a || N.current === "mouse" && E(M);
                }),
                onPointerDown: Re(u.onPointerDown, (M) => {
                  N.current = M.pointerType;
                }),
                onPointerMove: Re(u.onPointerMove, (M) => {
                  var D;
                  N.current = M.pointerType, a ? (D = f.onItemLeave) == null || D.call(f) : N.current === "mouse" && M.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: Re(u.onPointerLeave, (M) => {
                  var D;
                  M.currentTarget === document.activeElement && ((D = f.onItemLeave) == null || D.call(f));
                }),
                onKeyDown: Re(u.onKeyDown, (M) => {
                  var R;
                  a || M.target !== M.currentTarget || ((R = f.searchRef) == null ? void 0 : R.current) !== "" && M.key === " " || (o6.includes(M.key) && E(M), M.key === " " && M.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), Oc = "SelectItemText", P6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Ke(function(t, r) {
    const { __scopeSelect: i, className: s, style: a, ...c } = t, u = Po(Oc, i), p = Ju(Oc, i), f = gS(Oc, i), h = l6(Oc, i), [m, y] = w.useState(null), v = Nn(
      (E) => {
        var M;
        return (M = p.itemTextRefCallback) == null ? void 0 : M.call(p, E, f.value, f.disabled);
      }
    ), b = Ve(
      r,
      y,
      f.onItemTextChange,
      v
    ), k = m == null ? void 0 : m.textContent, S = w.useMemo(
      () => /* @__PURE__ */ g.jsx("option", { value: f.value, disabled: f.disabled, children: k }, f.value),
      [f.disabled, f.value, k]
    ), { onNativeOptionAdd: C, onNativeOptionRemove: N } = h;
    return ft(() => (C(S), () => N(S)), [C, N, S]), /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
      /* @__PURE__ */ g.jsx(Be.span, { id: f.textId, ...c, ref: b }),
      f.isSelected && u.valueNode && !u.valueNodeHasChildren && !ol(u.value) ? Ss.createPortal(c.children, u.valueNode) : null
    ] });
  }, "SelectItemText")
), R6 = "SelectItemIndicator", j6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ke(function(t, r) {
    const { __scopeSelect: i, ...s } = t;
    return gS(R6, i).isSelected ? /* @__PURE__ */ g.jsx(Be.span, { "aria-hidden": !0, ...s, ref: r }) : null;
  }, "SelectItemIndicator")
), I6 = "SelectBubbleInput", T6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ke(function({ __scopeSelect: t, ...r }, i) {
    const s = Po(I6, t), { value: a, onValueChange: c, required: u, disabled: p, name: f, autoComplete: h, form: m, userSelection: y } = s, { nativeOptions: v, nativeSelectKey: b } = s, k = w.useRef(null), S = Ve(i, k), C = a ?? "", N = w.useRef(C), E = w.useRef(y), M = w.useRef(!1), D = Array.from(v).some(
      (R) => (R.props.value ?? "") === ""
    );
    return w.useEffect(() => {
      const R = k.current;
      if (!R) return;
      const z = window.HTMLSelectElement.prototype, H = Object.getOwnPropertyDescriptor(
        z,
        "value"
      ).set, X = y !== null && y !== E.current;
      E.current = y;
      const U = N.current !== C;
      N.current = C;
      const Q = X && U;
      if (X && !U && y.value !== C && !y.hasConsumerStoppedPropagation && H) {
        M.current = !0;
        try {
          H.call(R, y.value), R.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          M.current = !1, H.call(R, C);
        }
        return;
      }
      const Y = Q && !y.hasConsumerStoppedPropagation;
      if (U && H) {
        const I = new Event("change", { bubbles: Y });
        H.call(R, C), R.dispatchEvent(I);
      }
    }, [C, y]), /* @__PURE__ */ g.jsxs(
      Be.select,
      {
        "aria-hidden": !0,
        required: u,
        tabIndex: -1,
        name: f,
        autoComplete: h,
        disabled: p,
        form: m,
        onChange: (R) => {
          M.current || c(R.target.value);
        },
        ...r,
        style: { ...pS, ...r.style },
        ref: S,
        defaultValue: C,
        children: [
          ol(a) && !D ? /* @__PURE__ */ g.jsx("option", { value: "" }) : null,
          Array.from(v)
        ]
      },
      b
    );
  }, "SelectBubbleInput")
);
function yS(e) {
  return typeof e == "function";
}
Ke(yS, "isFunction");
function ol(e) {
  return e === "" || e === void 0;
}
Ke(ol, "shouldShowPlaceholder");
function Am(e) {
  const t = Nn(e), r = w.useRef(""), i = w.useRef(0), s = w.useCallback(
    (c) => {
      const u = r.current + c;
      t(u);
      function p(f) {
        r.current = f, window.clearTimeout(i.current), f !== "" && (i.current = window.setTimeout(() => p(""), 1e3));
      }
      Ke(p, "updateSearch"), p(u);
    },
    [t]
  ), a = w.useCallback(() => {
    r.current = "", window.clearTimeout(i.current);
  }, []);
  return w.useEffect(() => () => window.clearTimeout(i.current), []), [r, s, a];
}
Ke(Am, "useTypeaheadSearch");
function zm(e, t, r) {
  const s = t.length > 1 && Array.from(t).every((f) => f === t[0]) ? t[0] : t, a = r ? e.indexOf(r) : -1;
  let c = vS(e, Math.max(a, 0));
  s.length === 1 && (c = c.filter((f) => f !== r));
  const p = c.find(
    (f) => f.textValue.toLowerCase().startsWith(s.toLowerCase())
  );
  return p !== r ? p : void 0;
}
Ke(zm, "findNextItem");
function vS(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
Ke(vS, "wrapArray");
var D6 = Object.defineProperty, ko = (e, t) => D6(e, "name", { value: t, configurable: !0 }), Om = "Switch", [A6, i$] = /* @__PURE__ */ Pn(Om), [z6, Lm] = A6(Om);
function xS(e) {
  const {
    __scopeSwitch: t,
    checked: r,
    children: i,
    defaultChecked: s,
    disabled: a,
    form: c,
    name: u,
    onCheckedChange: p,
    required: f,
    value: h = "on",
    // @ts-expect-error
    internal_do_not_use_render: m
  } = e, [y, v] = Ar({
    prop: r,
    defaultProp: s ?? !1,
    onChange: p,
    caller: Om
  }), [b, k] = w.useState(null), [S, C] = w.useState(null), [N, E] = w.useState(null), M = b ? !!c || !!b.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !0
  ), D = {
    checked: y,
    setChecked: v,
    disabled: a,
    control: b,
    setControl: k,
    name: u,
    form: c,
    value: h,
    userClick: N,
    onUserClick: E,
    required: f,
    defaultChecked: s,
    isFormControl: M,
    bubbleInput: S,
    setBubbleInput: C
  };
  return /* @__PURE__ */ g.jsx(z6, { scope: t, ...D, children: wS(m) ? m(D) : i });
}
ko(xS, "SwitchProvider");
var O6 = "SwitchTrigger", L6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ ko(function({ __scopeSwitch: t, onClick: r, ...i }, s) {
    const {
      control: a,
      form: c,
      value: u,
      disabled: p,
      checked: f,
      required: h,
      setControl: m,
      setChecked: y,
      onUserClick: v,
      isFormControl: b,
      bubbleInput: k
    } = Lm(O6, t), S = Ve(s, m), C = w.useRef(f);
    return w.useEffect(() => {
      const N = c ? a == null ? void 0 : a.ownerDocument.getElementById(c) : a == null ? void 0 : a.form;
      if (N instanceof HTMLFormElement) {
        const E = /* @__PURE__ */ ko(() => y(C.current), "reset");
        return N.addEventListener("reset", E), () => N.removeEventListener("reset", E);
      }
    }, [a, c, y]), /* @__PURE__ */ g.jsx(
      Be.button,
      {
        type: "button",
        role: "switch",
        "aria-checked": f,
        "aria-required": h,
        "data-state": $m(f),
        "data-disabled": p ? "" : void 0,
        disabled: p,
        value: u,
        ...i,
        ref: S,
        onClick: Re(r, (N) => {
          const E = N.isPropagationStopped();
          v({ requestedChecked: !f, hasConsumerStoppedPropagation: E }), y((M) => !M), k && b && (E || N.stopPropagation());
        })
      }
    );
  }, "SwitchTrigger")
), $6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ko(function(t, r) {
    const {
      __scopeSwitch: i,
      name: s,
      checked: a,
      defaultChecked: c,
      required: u,
      disabled: p,
      value: f,
      onCheckedChange: h,
      form: m,
      ...y
    } = t;
    return /* @__PURE__ */ g.jsx(
      xS,
      {
        __scopeSwitch: i,
        checked: a,
        defaultChecked: c,
        disabled: p,
        required: u,
        onCheckedChange: h,
        name: s,
        form: m,
        value: f,
        internal_do_not_use_render: ({ isFormControl: v }) => /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
          /* @__PURE__ */ g.jsx(
            L6,
            {
              ...y,
              ref: r,
              __scopeSwitch: i
            }
          ),
          v && /* @__PURE__ */ g.jsx(
            B6,
            {
              __scopeSwitch: i
            }
          )
        ] })
      }
    );
  }, "Switch")
), F6 = "SwitchThumb", H6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ ko(function(t, r) {
    const { __scopeSwitch: i, ...s } = t, a = Lm(F6, i);
    return /* @__PURE__ */ g.jsx(
      Be.span,
      {
        "data-state": $m(a.checked),
        "data-disabled": a.disabled ? "" : void 0,
        ...s,
        ref: r
      }
    );
  }, "SwitchThumb")
), V6 = "SwitchBubbleInput", B6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ko(function({ __scopeSwitch: t, onClick: r, ...i }, s) {
    const {
      control: a,
      userClick: c,
      checked: u,
      defaultChecked: p,
      required: f,
      disabled: h,
      name: m,
      value: y,
      form: v,
      bubbleInput: b,
      setBubbleInput: k
    } = Lm(V6, t), S = Ve(s, k), C = Sm(a), N = w.useRef(!1), E = w.useRef(u), M = w.useRef(c), D = w.useRef(null);
    w.useEffect(() => {
      const z = b;
      if (!z) return;
      const L = window.HTMLInputElement.prototype, X = Object.getOwnPropertyDescriptor(
        L,
        "checked"
      ).set;
      if (!X)
        return;
      const U = E.current !== u;
      E.current = u;
      const Q = c !== null && c !== M.current;
      if (M.current = c, Q)
        D.current = U ? null : c, U && X.call(z, u), z.dispatchEvent(
          new Event("click", { bubbles: !c.hasConsumerStoppedPropagation })
        );
      else if (U) {
        const Y = D.current;
        D.current = null;
        const I = (Y == null ? void 0 : Y.requestedChecked) === u;
        N.current = !0, X.call(z, u), z.dispatchEvent(
          new Event("click", {
            bubbles: !(I && Y.hasConsumerStoppedPropagation)
          })
        ), N.current = !1;
      }
    }, [b, u, c]);
    const R = w.useRef(u);
    return /* @__PURE__ */ g.jsx(
      Be.input,
      {
        type: "checkbox",
        "aria-hidden": !0,
        defaultChecked: p ?? R.current,
        required: f,
        disabled: h,
        name: m,
        value: y,
        form: v,
        ...i,
        tabIndex: -1,
        ref: S,
        onClick: Re(r, (z) => {
          N.current && z.stopPropagation();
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
function wS(e) {
  return typeof e == "function";
}
ko(wS, "isFunction");
function $m(e) {
  return e ? "checked" : "unchecked";
}
ko($m, "getState");
var W6 = Object.defineProperty, kt = (e, t) => W6(e, "name", { value: t, configurable: !0 }), [Fm, s$] = /* @__PURE__ */ Pn("Tooltip", [
  No
]), Hm = No(), U6 = "TooltipProvider", Y6 = 700, xh = "tooltip.open", [G6, Vm] = Fm(U6), X6 = /* @__PURE__ */ kt((e) => {
  const {
    __scopeTooltip: t,
    delayDuration: r = Y6,
    skipDelayDuration: i = 300,
    disableHoverableContent: s = !1,
    children: a
  } = e, c = w.useRef(!0), u = w.useRef(!1), p = w.useRef(0);
  return w.useEffect(() => {
    const f = p.current;
    return () => window.clearTimeout(f);
  }, []), /* @__PURE__ */ g.jsx(
    G6,
    {
      scope: t,
      isOpenDelayedRef: c,
      delayDuration: r,
      onOpen: w.useCallback(() => {
        i <= 0 || (window.clearTimeout(p.current), c.current = !1);
      }, [i]),
      onClose: w.useCallback(() => {
        i <= 0 || (window.clearTimeout(p.current), p.current = window.setTimeout(
          () => c.current = !0,
          i
        ));
      }, [i]),
      isPointerInTransitRef: u,
      onPointerInTransitChange: w.useCallback((f) => {
        u.current = f;
      }, []),
      disableHoverableContent: s,
      children: a
    }
  );
}, "TooltipProvider"), wh = "Tooltip", [q6, il] = Fm(wh), K6 = /* @__PURE__ */ kt((e) => {
  const {
    __scopeTooltip: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    disableHoverableContent: c,
    delayDuration: u
  } = e, p = Vm(wh, e.__scopeTooltip), f = Hm(t), [h, m] = w.useState(null), [y, v] = w.useState(void 0), b = _t(), k = w.useRef(0), S = c ?? p.disableHoverableContent, C = u ?? p.delayDuration, N = w.useRef(!1), [E, M] = Ar({
    prop: i,
    defaultProp: s ?? !1,
    onChange: /* @__PURE__ */ kt((X) => {
      X ? (p.onOpen(), document.dispatchEvent(new CustomEvent(xh))) : p.onClose(), a == null || a(X);
    }, "onChange"),
    caller: wh
  }), D = w.useMemo(() => E ? N.current ? "delayed-open" : "instant-open" : "closed", [E]), R = w.useCallback(() => {
    window.clearTimeout(k.current), k.current = 0, N.current = !1, M(!0);
  }, [M]), z = w.useCallback(() => {
    window.clearTimeout(k.current), k.current = 0, M(!1);
  }, [M]), L = w.useCallback(() => {
    window.clearTimeout(k.current), k.current = window.setTimeout(() => {
      N.current = !0, M(!0), k.current = 0;
    }, C);
  }, [C, M]);
  w.useEffect(() => () => {
    k.current && (window.clearTimeout(k.current), k.current = 0);
  }, []);
  const H = y ?? b;
  return /* @__PURE__ */ g.jsx(Yu, { ...f, children: /* @__PURE__ */ g.jsx(
    q6,
    {
      scope: t,
      contentId: H,
      setContentId: v,
      open: E,
      stateAttribute: D,
      trigger: h,
      onTriggerChange: m,
      onTriggerEnter: w.useCallback(() => {
        p.isOpenDelayedRef.current ? L() : R();
      }, [p.isOpenDelayedRef, L, R]),
      onTriggerLeave: w.useCallback(() => {
        S ? z() : (window.clearTimeout(k.current), k.current = 0);
      }, [z, S]),
      onOpen: R,
      onClose: z,
      disableHoverableContent: S,
      children: r
    }
  ) });
}, "Tooltip"), Ex = "TooltipTrigger", Q6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ kt(function(t, r) {
    const { __scopeTooltip: i, "aria-describedby": s, ...a } = t, c = il(Ex, i), u = Vm(Ex, i), p = Hm(i), f = w.useRef(null), h = Ve(r, f, c.onTriggerChange), m = w.useRef(!1), y = w.useRef(!1), v = w.useCallback(() => m.current = !1, []);
    return w.useEffect(() => () => document.removeEventListener("pointerup", v), [v]), /* @__PURE__ */ g.jsx(Gu, { asChild: !0, ...p, children: /* @__PURE__ */ g.jsx(
      Be.button,
      {
        "aria-describedby": c.open ? PS(s, c.contentId) : s,
        "data-state": c.stateAttribute,
        ...a,
        ref: h,
        onPointerMove: Re(t.onPointerMove, (b) => {
          b.pointerType !== "touch" && !y.current && !u.isPointerInTransitRef.current && (c.onTriggerEnter(), y.current = !0);
        }),
        onPointerLeave: Re(t.onPointerLeave, () => {
          c.onTriggerLeave(), y.current = !1;
        }),
        onPointerDown: Re(t.onPointerDown, () => {
          c.open && c.onClose(), m.current = !0, document.addEventListener("pointerup", v, { once: !0 });
        }),
        onFocus: Re(t.onFocus, () => {
          m.current || c.onOpen();
        }),
        onBlur: Re(t.onBlur, c.onClose),
        onClick: Re(t.onClick, c.onClose)
      }
    ) });
  }, "TooltipTrigger")
), bS = "TooltipPortal", [Z6, J6] = Fm(bS, {
  forceMount: void 0
}), e8 = /* @__PURE__ */ kt((e) => {
  const { __scopeTooltip: t, forceMount: r, children: i, container: s } = e, a = il(bS, t);
  return /* @__PURE__ */ g.jsx(Z6, { scope: t, forceMount: r, children: /* @__PURE__ */ g.jsx(fr, { present: r || a.open, children: /* @__PURE__ */ g.jsx(Ja, { asChild: !0, container: s, children: i }) }) });
}, "TooltipPortal"), Ha = "TooltipContent", t8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ kt(function(t, r) {
    const i = J6(Ha, t.__scopeTooltip), { forceMount: s = i.forceMount, side: a = "top", ...c } = t, u = il(Ha, t.__scopeTooltip);
    return /* @__PURE__ */ g.jsx(fr, { present: s || u.open, children: u.disableHoverableContent ? /* @__PURE__ */ g.jsx(kS, { side: a, ...c, ref: r }) : /* @__PURE__ */ g.jsx(n8, { side: a, ...c, ref: r }) });
  }, "TooltipContent")
), n8 = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ kt(function(t, r) {
  const i = il(Ha, t.__scopeTooltip), s = Vm(Ha, t.__scopeTooltip), a = w.useRef(null), c = Ve(r, a), [u, p] = w.useState(null), { trigger: f, onClose: h } = i, m = a.current, { onPointerInTransitChange: y } = s, v = w.useCallback(() => {
    p(null), y(!1);
  }, [y]), b = w.useCallback(
    (k, S) => {
      const C = k.currentTarget, N = { x: k.clientX, y: k.clientY }, E = _S(N, C.getBoundingClientRect()), M = SS(N, E), D = CS(S.getBoundingClientRect()), R = MS([...M, ...D]);
      p(R), y(!0);
    },
    [y]
  );
  return w.useEffect(() => () => v(), [v]), w.useEffect(() => {
    if (f && m) {
      const k = /* @__PURE__ */ kt((C) => b(C, m), "handleTriggerLeave"), S = /* @__PURE__ */ kt((C) => b(C, f), "handleContentLeave");
      return f.addEventListener("pointerleave", k), m.addEventListener("pointerleave", S), () => {
        f.removeEventListener("pointerleave", k), m.removeEventListener("pointerleave", S);
      };
    }
  }, [f, m, b, v]), w.useEffect(() => {
    if (u) {
      const k = /* @__PURE__ */ kt((S) => {
        const C = S.target, N = { x: S.clientX, y: S.clientY }, E = (f == null ? void 0 : f.contains(C)) || (m == null ? void 0 : m.contains(C)), M = !ES(N, u);
        E ? v() : M && (v(), h());
      }, "handleTrackPointerGrace");
      return document.addEventListener("pointermove", k), () => document.removeEventListener("pointermove", k);
    }
  }, [f, m, u, h, v]), /* @__PURE__ */ g.jsx(kS, { ...t, ref: c });
}, "TooltipContentHoverable")), r8 = /* @__PURE__ */ Dk("TooltipContent"), kS = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ kt(function(t, r) {
    const {
      __scopeTooltip: i,
      children: s,
      "aria-label": a,
      id: c,
      onEscapeKeyDown: u,
      onPointerDownOutside: p,
      ...f
    } = t, h = il(Ha, i), m = Hm(i), { onClose: y } = h, [v, b] = w.useState(null), k = Ve(r, b);
    zu(v), w.useEffect(() => (document.addEventListener(xh, y), () => document.removeEventListener(xh, y)), [y]), w.useEffect(() => {
      if (h.trigger) {
        const C = /* @__PURE__ */ kt((N) => {
          N.target instanceof Node && N.target.contains(h.trigger) && y();
        }, "handleScroll");
        return window.addEventListener("scroll", C, { capture: !0 }), () => window.removeEventListener("scroll", C, { capture: !0 });
      }
    }, [h.trigger, y]);
    const { setContentId: S } = h;
    return ft(() => (S(c), () => {
      S(void 0);
    }), [c, S]), /* @__PURE__ */ g.jsx(
      Za,
      {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: u,
        onPointerDownOutside: p,
        onFocusOutside: (C) => C.preventDefault(),
        onDismiss: y,
        children: /* @__PURE__ */ g.jsxs(
          Xu,
          {
            "data-state": h.stateAttribute,
            role: a ? void 0 : "tooltip",
            id: a ? void 0 : h.contentId,
            ...m,
            ...f,
            ref: k,
            style: {
              ...f.style,
              "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
              "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
              "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
              "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
              "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
            },
            children: [
              /* @__PURE__ */ g.jsx(r8, { children: s }),
              a ? /* @__PURE__ */ g.jsx(e6, { id: h.contentId, role: "tooltip", children: a }) : null
            ]
          }
        )
      }
    );
  }, "TooltipContentImpl")
);
function _S(e, t) {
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
kt(_S, "getExitSideFromRect");
function SS(e, t, r = 5) {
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
kt(SS, "getPaddedExitPoints");
function CS(e) {
  const { top: t, right: r, bottom: i, left: s } = e;
  return [
    { x: s, y: t },
    { x: r, y: t },
    { x: r, y: i },
    { x: s, y: i }
  ];
}
kt(CS, "getPointsFromRect");
function ES(e, t) {
  const { x: r, y: i } = e;
  let s = !1;
  for (let a = 0, c = t.length - 1; a < t.length; c = a++) {
    const u = t[a], p = t[c], f = u.x, h = u.y, m = p.x, y = p.y;
    h > i != y > i && r < (m - f) * (i - h) / (y - h) + f && (s = !s);
  }
  return s;
}
kt(ES, "isPointInPolygon");
function MS(e) {
  const t = e.slice();
  return t.sort((r, i) => r.x < i.x ? -1 : r.x > i.x ? 1 : r.y < i.y ? -1 : r.y > i.y ? 1 : 0), NS(t);
}
kt(MS, "getHull");
function NS(e) {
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
kt(NS, "getHullPresorted");
function PS(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
kt(PS, "concatAriaDescribedby");
const Mx = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Nx = ok, o8 = (e, t) => (r) => {
  var i;
  if ((t == null ? void 0 : t.variants) == null) return Nx(e, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
  const { variants: s, defaultVariants: a } = t, c = Object.keys(s).map((f) => {
    const h = r == null ? void 0 : r[f], m = a == null ? void 0 : a[f];
    if (h === null) return null;
    const y = Mx(h) || Mx(m);
    return s[f][y];
  }), u = r && Object.entries(r).reduce((f, h) => {
    let [m, y] = h;
    return y === void 0 || (f[m] = y), f;
  }, {}), p = t == null || (i = t.compoundVariants) === null || i === void 0 ? void 0 : i.reduce((f, h) => {
    let { class: m, className: y, ...v } = h;
    return Object.entries(v).every((b) => {
      let [k, S] = b;
      return Array.isArray(S) ? S.includes({
        ...a,
        ...u
      }[k]) : {
        ...a,
        ...u
      }[k] === S;
    }) ? [
      ...f,
      m,
      y
    ] : f;
  }, []);
  return Nx(e, c, p, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
};
var Px = 1, i8 = 0.9, s8 = 0.8, a8 = 0.17, Pp = 0.1, Rp = 0.999, l8 = 0.9999, c8 = 0.99, u8 = /[\\\/_+.#"@\[\(\{&]/, d8 = /[\\\/_+.#"@\[\(\{&]/g, f8 = /[\s-]/, RS = /[\s-]/g;
function bh(e, t, r, i, s, a, c) {
  if (a === t.length) return s === e.length ? Px : c8;
  var u = `${s},${a}`;
  if (c[u] !== void 0) return c[u];
  for (var p = i.charAt(a), f = r.indexOf(p, s), h = 0, m, y, v, b; f >= 0; ) m = bh(e, t, r, i, f + 1, a + 1, c), m > h && (f === s ? m *= Px : u8.test(e.charAt(f - 1)) ? (m *= s8, v = e.slice(s, f - 1).match(d8), v && s > 0 && (m *= Math.pow(Rp, v.length))) : f8.test(e.charAt(f - 1)) ? (m *= i8, b = e.slice(s, f - 1).match(RS), b && s > 0 && (m *= Math.pow(Rp, b.length))) : (m *= a8, s > 0 && (m *= Math.pow(Rp, f - s))), e.charAt(f) !== t.charAt(a) && (m *= l8)), (m < Pp && r.charAt(f - 1) === i.charAt(a + 1) || i.charAt(a + 1) === i.charAt(a) && r.charAt(f - 1) !== i.charAt(a)) && (y = bh(e, t, r, i, f + 1, a + 2, c), y * Pp > m && (m = y * Pp)), m > h && (h = m), f = r.indexOf(p, f + 1);
  return c[u] = h, h;
}
function Rx(e) {
  return e.toLowerCase().replace(RS, " ");
}
function p8(e, t, r) {
  return e = r && r.length > 0 ? `${e + " " + r.join(" ")}` : e, bh(e, t, Rx(e), Rx(t), 0, 0, {});
}
var ga = '[cmdk-group=""]', jp = '[cmdk-group-items=""]', h8 = '[cmdk-group-heading=""]', jS = '[cmdk-item=""]', jx = `${jS}:not([aria-disabled="true"])`, kh = "cmdk-item-select", ns = "data-value", m8 = (e, t, r) => p8(e, t, r), IS = w.createContext(void 0), sl = () => w.useContext(IS), TS = w.createContext(void 0), Bm = () => w.useContext(TS), DS = w.createContext(void 0), AS = w.forwardRef((e, t) => {
  let r = rs(() => {
    var A, ee;
    return { search: "", value: (ee = (A = e.value) != null ? A : e.defaultValue) != null ? ee : "", selectedItemId: void 0, filtered: { count: 0, items: /* @__PURE__ */ new Map(), groups: /* @__PURE__ */ new Set() } };
  }), i = rs(() => /* @__PURE__ */ new Set()), s = rs(() => /* @__PURE__ */ new Map()), a = rs(() => /* @__PURE__ */ new Map()), c = rs(() => /* @__PURE__ */ new Set()), u = zS(e), { label: p, children: f, value: h, onValueChange: m, filter: y, shouldFilter: v, loop: b, disablePointerSelection: k = !1, vimBindings: S = !0, ...C } = e, N = _t(), E = _t(), M = _t(), D = w.useRef(null), R = E8();
  pi(() => {
    if (h !== void 0) {
      let A = h.trim();
      r.current.value = A, z.emit();
    }
  }, [h]), pi(() => {
    R(6, Y);
  }, []);
  let z = w.useMemo(() => ({ subscribe: (A) => (c.current.add(A), () => c.current.delete(A)), snapshot: () => r.current, setState: (A, ee, ie) => {
    var te, J, le, q;
    if (!Object.is(r.current[A], ee)) {
      if (r.current[A] = ee, A === "search") Q(), X(), R(1, U);
      else if (A === "value") {
        if (document.activeElement.hasAttribute("cmdk-input") || document.activeElement.hasAttribute("cmdk-root")) {
          let oe = document.getElementById(M);
          oe ? oe.focus() : (te = document.getElementById(N)) == null || te.focus();
        }
        if (R(7, () => {
          var oe;
          r.current.selectedItemId = (oe = I()) == null ? void 0 : oe.id, z.emit();
        }), ie || R(5, Y), ((J = u.current) == null ? void 0 : J.value) !== void 0) {
          let oe = ee ?? "";
          (q = (le = u.current).onValueChange) == null || q.call(le, oe);
          return;
        }
      }
      z.emit();
    }
  }, emit: () => {
    c.current.forEach((A) => A());
  } }), []), L = w.useMemo(() => ({ value: (A, ee, ie) => {
    var te;
    ee !== ((te = a.current.get(A)) == null ? void 0 : te.value) && (a.current.set(A, { value: ee, keywords: ie }), r.current.filtered.items.set(A, H(ee, ie)), R(2, () => {
      X(), z.emit();
    }));
  }, item: (A, ee) => (i.current.add(A), ee && (s.current.has(ee) ? s.current.get(ee).add(A) : s.current.set(ee, /* @__PURE__ */ new Set([A]))), R(3, () => {
    Q(), X(), r.current.value || U(), z.emit();
  }), () => {
    a.current.delete(A), i.current.delete(A), r.current.filtered.items.delete(A);
    let ie = I();
    R(4, () => {
      Q(), (ie == null ? void 0 : ie.getAttribute("id")) === A && U(), z.emit();
    });
  }), group: (A) => (s.current.has(A) || s.current.set(A, /* @__PURE__ */ new Set()), () => {
    a.current.delete(A), s.current.delete(A);
  }), filter: () => u.current.shouldFilter, label: p || e["aria-label"], getDisablePointerSelection: () => u.current.disablePointerSelection, listId: N, inputId: M, labelId: E, listInnerRef: D }), []);
  function H(A, ee) {
    var ie, te;
    let J = (te = (ie = u.current) == null ? void 0 : ie.filter) != null ? te : m8;
    return A ? J(A, r.current.search, ee) : 0;
  }
  function X() {
    if (!r.current.search || u.current.shouldFilter === !1) return;
    let A = r.current.filtered.items, ee = [];
    r.current.filtered.groups.forEach((te) => {
      let J = s.current.get(te), le = 0;
      J.forEach((q) => {
        let oe = A.get(q);
        le = Math.max(oe, le);
      }), ee.push([te, le]);
    });
    let ie = D.current;
    W().sort((te, J) => {
      var le, q;
      let oe = te.getAttribute("id"), K = J.getAttribute("id");
      return ((le = A.get(K)) != null ? le : 0) - ((q = A.get(oe)) != null ? q : 0);
    }).forEach((te) => {
      let J = te.closest(jp);
      J ? J.appendChild(te.parentElement === J ? te : te.closest(`${jp} > *`)) : ie.appendChild(te.parentElement === ie ? te : te.closest(`${jp} > *`));
    }), ee.sort((te, J) => J[1] - te[1]).forEach((te) => {
      var J;
      let le = (J = D.current) == null ? void 0 : J.querySelector(`${ga}[${ns}="${encodeURIComponent(te[0])}"]`);
      le == null || le.parentElement.appendChild(le);
    });
  }
  function U() {
    let A = W().find((ie) => ie.getAttribute("aria-disabled") !== "true"), ee = A == null ? void 0 : A.getAttribute(ns);
    z.setState("value", ee || void 0);
  }
  function Q() {
    var A, ee, ie, te;
    if (!r.current.search || u.current.shouldFilter === !1) {
      r.current.filtered.count = i.current.size;
      return;
    }
    r.current.filtered.groups = /* @__PURE__ */ new Set();
    let J = 0;
    for (let le of i.current) {
      let q = (ee = (A = a.current.get(le)) == null ? void 0 : A.value) != null ? ee : "", oe = (te = (ie = a.current.get(le)) == null ? void 0 : ie.keywords) != null ? te : [], K = H(q, oe);
      r.current.filtered.items.set(le, K), K > 0 && J++;
    }
    for (let [le, q] of s.current) for (let oe of q) if (r.current.filtered.items.get(oe) > 0) {
      r.current.filtered.groups.add(le);
      break;
    }
    r.current.filtered.count = J;
  }
  function Y() {
    var A, ee, ie;
    let te = I();
    te && (((A = te.parentElement) == null ? void 0 : A.firstChild) === te && ((ie = (ee = te.closest(ga)) == null ? void 0 : ee.querySelector(h8)) == null || ie.scrollIntoView({ block: "nearest" })), te.scrollIntoView({ block: "nearest" }));
  }
  function I() {
    var A;
    return (A = D.current) == null ? void 0 : A.querySelector(`${jS}[aria-selected="true"]`);
  }
  function W() {
    var A;
    return Array.from(((A = D.current) == null ? void 0 : A.querySelectorAll(jx)) || []);
  }
  function V(A) {
    let ee = W()[A];
    ee && z.setState("value", ee.getAttribute(ns));
  }
  function F(A) {
    var ee;
    let ie = I(), te = W(), J = te.findIndex((q) => q === ie), le = te[J + A];
    (ee = u.current) != null && ee.loop && (le = J + A < 0 ? te[te.length - 1] : J + A === te.length ? te[0] : te[J + A]), le && z.setState("value", le.getAttribute(ns));
  }
  function j(A) {
    let ee = I(), ie = ee == null ? void 0 : ee.closest(ga), te;
    for (; ie && !te; ) ie = A > 0 ? S8(ie, ga) : C8(ie, ga), te = ie == null ? void 0 : ie.querySelector(jx);
    te ? z.setState("value", te.getAttribute(ns)) : F(A);
  }
  let $ = () => V(W().length - 1), O = (A) => {
    A.preventDefault(), A.metaKey ? $() : A.altKey ? j(1) : F(1);
  }, T = (A) => {
    A.preventDefault(), A.metaKey ? V(0) : A.altKey ? j(-1) : F(-1);
  };
  return w.createElement(Be.div, { ref: t, tabIndex: -1, ...C, "cmdk-root": "", onKeyDown: (A) => {
    var ee;
    (ee = C.onKeyDown) == null || ee.call(C, A);
    let ie = A.nativeEvent.isComposing || A.keyCode === 229;
    if (!(A.defaultPrevented || ie)) switch (A.key) {
      case "n":
      case "j": {
        S && A.ctrlKey && O(A);
        break;
      }
      case "ArrowDown": {
        O(A);
        break;
      }
      case "p":
      case "k": {
        S && A.ctrlKey && T(A);
        break;
      }
      case "ArrowUp": {
        T(A);
        break;
      }
      case "Home": {
        A.preventDefault(), V(0);
        break;
      }
      case "End": {
        A.preventDefault(), $();
        break;
      }
      case "Enter": {
        A.preventDefault();
        let te = I();
        if (te) {
          let J = new Event(kh);
          te.dispatchEvent(J);
        }
      }
    }
  } }, w.createElement("label", { "cmdk-label": "", htmlFor: L.inputId, id: L.labelId, style: N8 }, p), ed(e, (A) => w.createElement(TS.Provider, { value: z }, w.createElement(IS.Provider, { value: L }, A))));
}), g8 = w.forwardRef((e, t) => {
  var r, i;
  let s = _t(), a = w.useRef(null), c = w.useContext(DS), u = sl(), p = zS(e), f = (i = (r = p.current) == null ? void 0 : r.forceMount) != null ? i : c == null ? void 0 : c.forceMount;
  pi(() => {
    if (!f) return u.item(s, c == null ? void 0 : c.id);
  }, [f]);
  let h = OS(s, a, [e.value, e.children, a], e.keywords), m = Bm(), y = _o((R) => R.value && R.value === h.current), v = _o((R) => f || u.filter() === !1 ? !0 : R.search ? R.filtered.items.get(s) > 0 : !0);
  w.useEffect(() => {
    let R = a.current;
    if (!(!R || e.disabled)) return R.addEventListener(kh, b), () => R.removeEventListener(kh, b);
  }, [v, e.onSelect, e.disabled]);
  function b() {
    var R, z;
    k(), (z = (R = p.current).onSelect) == null || z.call(R, h.current);
  }
  function k() {
    m.setState("value", h.current, !0);
  }
  if (!v) return null;
  let { disabled: S, value: C, onSelect: N, forceMount: E, keywords: M, ...D } = e;
  return w.createElement(Be.div, { ref: ci(a, t), ...D, id: s, "cmdk-item": "", role: "option", "aria-disabled": !!S, "aria-selected": !!y, "data-disabled": !!S, "data-selected": !!y, onPointerMove: S || u.getDisablePointerSelection() ? void 0 : k, onClick: S ? void 0 : b }, e.children);
}), y8 = w.forwardRef((e, t) => {
  let { heading: r, children: i, forceMount: s, ...a } = e, c = _t(), u = w.useRef(null), p = w.useRef(null), f = _t(), h = sl(), m = _o((v) => s || h.filter() === !1 ? !0 : v.search ? v.filtered.groups.has(c) : !0);
  pi(() => h.group(c), []), OS(c, u, [e.value, e.heading, p]);
  let y = w.useMemo(() => ({ id: c, forceMount: s }), [s]);
  return w.createElement(Be.div, { ref: ci(u, t), ...a, "cmdk-group": "", role: "presentation", hidden: m ? void 0 : !0 }, r && w.createElement("div", { ref: p, "cmdk-group-heading": "", "aria-hidden": !0, id: f }, r), ed(e, (v) => w.createElement("div", { "cmdk-group-items": "", role: "group", "aria-labelledby": r ? f : void 0 }, w.createElement(DS.Provider, { value: y }, v))));
}), v8 = w.forwardRef((e, t) => {
  let { alwaysRender: r, ...i } = e, s = w.useRef(null), a = _o((c) => !c.search);
  return !r && !a ? null : w.createElement(Be.div, { ref: ci(s, t), ...i, "cmdk-separator": "", role: "separator" });
}), x8 = w.forwardRef((e, t) => {
  let { onValueChange: r, ...i } = e, s = e.value != null, a = Bm(), c = _o((f) => f.search), u = _o((f) => f.selectedItemId), p = sl();
  return w.useEffect(() => {
    e.value != null && a.setState("search", e.value);
  }, [e.value]), w.createElement(Be.input, { ref: t, ...i, "cmdk-input": "", autoComplete: "off", autoCorrect: "off", spellCheck: !1, "aria-autocomplete": "list", role: "combobox", "aria-expanded": !0, "aria-controls": p.listId, "aria-labelledby": p.labelId, "aria-activedescendant": u, id: p.inputId, type: "text", value: s ? e.value : c, onChange: (f) => {
    s || a.setState("search", f.target.value), r == null || r(f.target.value);
  } });
}), w8 = w.forwardRef((e, t) => {
  let { children: r, label: i = "Suggestions", ...s } = e, a = w.useRef(null), c = w.useRef(null), u = _o((f) => f.selectedItemId), p = sl();
  return w.useEffect(() => {
    if (c.current && a.current) {
      let f = c.current, h = a.current, m, y = new ResizeObserver(() => {
        m = requestAnimationFrame(() => {
          let v = f.offsetHeight;
          h.style.setProperty("--cmdk-list-height", v.toFixed(1) + "px");
        });
      });
      return y.observe(f), () => {
        cancelAnimationFrame(m), y.unobserve(f);
      };
    }
  }, []), w.createElement(Be.div, { ref: ci(a, t), ...s, "cmdk-list": "", role: "listbox", tabIndex: -1, "aria-activedescendant": u, "aria-label": i, id: p.listId }, ed(e, (f) => w.createElement("div", { ref: ci(c, p.listInnerRef), "cmdk-list-sizer": "" }, f)));
}), b8 = w.forwardRef((e, t) => {
  let { open: r, onOpenChange: i, overlayClassName: s, contentClassName: a, container: c, ...u } = e;
  return w.createElement(d_, { open: r, onOpenChange: i }, w.createElement(h_, { container: c }, w.createElement(m_, { "cmdk-overlay": "", className: s }), w.createElement(g_, { "aria-label": e.label, "cmdk-dialog": "", className: a }, w.createElement(AS, { ref: t, ...u }))));
}), k8 = w.forwardRef((e, t) => _o((r) => r.filtered.count === 0) ? w.createElement(Be.div, { ref: t, ...e, "cmdk-empty": "", role: "presentation" }) : null), _8 = w.forwardRef((e, t) => {
  let { progress: r, children: i, label: s = "Loading...", ...a } = e;
  return w.createElement(Be.div, { ref: t, ...a, "cmdk-loading": "", role: "progressbar", "aria-valuenow": r, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": s }, ed(e, (c) => w.createElement("div", { "aria-hidden": !0 }, c)));
}), Rs = Object.assign(AS, { List: w8, Item: g8, Input: x8, Group: y8, Separator: v8, Dialog: b8, Empty: k8, Loading: _8 });
function S8(e, t) {
  let r = e.nextElementSibling;
  for (; r; ) {
    if (r.matches(t)) return r;
    r = r.nextElementSibling;
  }
}
function C8(e, t) {
  let r = e.previousElementSibling;
  for (; r; ) {
    if (r.matches(t)) return r;
    r = r.previousElementSibling;
  }
}
function zS(e) {
  let t = w.useRef(e);
  return pi(() => {
    t.current = e;
  }), t;
}
var pi = typeof window > "u" ? w.useEffect : w.useLayoutEffect;
function rs(e) {
  let t = w.useRef();
  return t.current === void 0 && (t.current = e()), t;
}
function _o(e) {
  let t = Bm(), r = () => e(t.snapshot());
  return w.useSyncExternalStore(t.subscribe, r, r);
}
function OS(e, t, r, i = []) {
  let s = w.useRef(), a = sl();
  return pi(() => {
    var c;
    let u = (() => {
      var f;
      for (let h of r) {
        if (typeof h == "string") return h.trim();
        if (typeof h == "object" && "current" in h) return h.current ? (f = h.current.textContent) == null ? void 0 : f.trim() : s.current;
      }
    })(), p = i.map((f) => f.trim());
    a.value(e, u, p), (c = t.current) == null || c.setAttribute(ns, u), s.current = u;
  }), s;
}
var E8 = () => {
  let [e, t] = w.useState(), r = rs(() => /* @__PURE__ */ new Map());
  return pi(() => {
    r.current.forEach((i) => i()), r.current = /* @__PURE__ */ new Map();
  }, [e]), (i, s) => {
    r.current.set(i, s), t({});
  };
};
function M8(e) {
  let t = e.type;
  return typeof t == "function" ? t(e.props) : "render" in t ? t.render(e.props) : e;
}
function ed({ asChild: e, children: t }, r) {
  return e && w.isValidElement(t) ? w.cloneElement(M8(t), { ref: t.ref }, r(t.props.children)) : r(t);
}
var N8 = { position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", borderWidth: "0" };
const P8 = o8(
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
), $e = w.forwardRef(({ className: e, variant: t, size: r, asChild: i, ...s }, a) => {
  const c = i ? uD : "button";
  return /* @__PURE__ */ g.jsx(c, { ref: a, type: "button", className: Fe(P8({ variant: t, size: r }), e), ...s });
}), Wm = "w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50", Rt = w.forwardRef(
  ({ className: e, ...t }, r) => /* @__PURE__ */ g.jsx("input", { ref: r, className: Fe(Wm, "h-9", e), ...t })
), LS = w.forwardRef(
  ({ className: e, ...t }, r) => /* @__PURE__ */ g.jsx("textarea", { ref: r, className: Fe(Wm, "min-h-16 py-2", e), ...t })
);
function Nr({
  value: e,
  onChange: t,
  ...r
}) {
  const [i, s] = w.useState(null);
  return /* @__PURE__ */ g.jsx(
    Rt,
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
function Ht({ label: e, help: t, children: r }) {
  return /* @__PURE__ */ g.jsxs("label", { className: "flex flex-col gap-1.5", children: [
    /* @__PURE__ */ g.jsx("span", { className: "text-xs font-medium", children: e }),
    r,
    t && /* @__PURE__ */ g.jsx("span", { className: "text-xs text-muted-foreground", children: t })
  ] });
}
function Ca({ className: e, ...t }) {
  return /* @__PURE__ */ g.jsx(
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
function $S(e) {
  return /* @__PURE__ */ g.jsx(
    $6,
    {
      className: "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      ...e,
      children: /* @__PURE__ */ g.jsx(H6, { className: "pointer-events-none block size-4 rounded-full bg-background shadow-lg transition-transform data-[state=checked]:translate-x-4" })
    }
  );
}
const Um = "z-50 rounded-md border bg-popover text-popover-foreground shadow-lg focus:outline-none", Lc = "__none__";
function Qo({
  value: e,
  onChange: t,
  options: r,
  className: i,
  placeholder: s
}) {
  return /* @__PURE__ */ g.jsxs(c6, { value: e || Lc, onValueChange: (a) => t(a === Lc ? "" : a), children: [
    /* @__PURE__ */ g.jsxs(
      d6,
      {
        className: Fe(Wm, "flex h-9 items-center justify-between gap-2 [&>span]:truncate", i),
        children: [
          /* @__PURE__ */ g.jsx(p6, { placeholder: s }),
          /* @__PURE__ */ g.jsx(_M, { className: "size-4 shrink-0 opacity-50" })
        ]
      }
    ),
    /* @__PURE__ */ g.jsx(y6, { children: /* @__PURE__ */ g.jsx(
      v6,
      {
        position: "popper",
        sideOffset: 4,
        className: Fe(Um, "max-h-72 min-w-[var(--radix-select-trigger-width)] overflow-hidden"),
        children: /* @__PURE__ */ g.jsx(C6, { className: "p-1", children: r.map((a) => /* @__PURE__ */ g.jsxs(
          N6,
          {
            value: a.value || Lc,
            className: "relative flex cursor-pointer select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none data-[highlighted]:bg-accent",
            children: [
              /* @__PURE__ */ g.jsx(P6, { children: a.label }),
              /* @__PURE__ */ g.jsx(j6, { className: "absolute right-2", children: /* @__PURE__ */ g.jsx(mw, { className: "size-4" }) })
            ]
          },
          a.value || Lc
        )) })
      }
    ) })
  ] });
}
const R8 = FO, j8 = VO;
function I8({ className: e, ...t }) {
  return /* @__PURE__ */ g.jsx(UO, { children: /* @__PURE__ */ g.jsx(
    YO,
    {
      sideOffset: 4,
      align: "start",
      collisionPadding: 8,
      className: Fe(Um, "w-80 overflow-hidden", e),
      ...t
    }
  ) });
}
function FS({ className: e, ...t }) {
  return /* @__PURE__ */ g.jsx(Rs, { className: Fe("flex flex-col overflow-hidden", e), ...t });
}
function HS(e) {
  return /* @__PURE__ */ g.jsxs("div", { className: "flex items-center gap-2 border-b px-3", children: [
    /* @__PURE__ */ g.jsx(jh, { className: "size-4 shrink-0 opacity-50" }),
    /* @__PURE__ */ g.jsx(
      Rs.Input,
      {
        className: "h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground",
        ...e
      }
    )
  ] });
}
function VS({ className: e, ...t }) {
  return /* @__PURE__ */ g.jsx(Rs.List, { className: Fe("max-h-72 overflow-y-auto p-1", e), ...t });
}
function BS(e) {
  return /* @__PURE__ */ g.jsx(Rs.Empty, { className: "py-6 text-center text-sm text-muted-foreground", ...e });
}
function T8(e) {
  return /* @__PURE__ */ g.jsx(
    Rs.Group,
    {
      className: "[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground",
      ...e
    }
  );
}
function _h({ className: e, ...t }) {
  return /* @__PURE__ */ g.jsx(
    Rs.Item,
    {
      className: Fe(
        "flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm data-[selected=true]:bg-accent [&_svg]:size-4 [&_svg]:shrink-0",
        e
      ),
      ...t
    }
  );
}
function al({
  open: e,
  onOpenChange: t,
  title: r,
  description: i,
  children: s,
  side: a,
  className: c
}) {
  return /* @__PURE__ */ g.jsx(d_, { open: e, onOpenChange: t, children: /* @__PURE__ */ g.jsxs(h_, { children: [
    /* @__PURE__ */ g.jsx(m_, { className: "fixed inset-0 z-50 bg-black/60" }),
    /* @__PURE__ */ g.jsxs(
      g_,
      {
        "aria-describedby": void 0,
        className: Fe(
          "fixed z-50 flex flex-col gap-4 overflow-y-auto border bg-background p-6 shadow-xl focus:outline-none",
          a ? "inset-y-0 right-0 w-full max-w-md" : "left-1/2 top-1/2 max-h-[90vh] w-[calc(100%-32px)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-lg",
          c
        ),
        children: [
          /* @__PURE__ */ g.jsxs("div", { className: "flex flex-col gap-1.5 pr-8", children: [
            /* @__PURE__ */ g.jsx(kA, { className: "text-lg font-semibold leading-none", children: r }),
            i && /* @__PURE__ */ g.jsx(_A, { className: "text-sm text-muted-foreground", children: i })
          ] }),
          s,
          /* @__PURE__ */ g.jsxs(CA, { className: "absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100", children: [
            /* @__PURE__ */ g.jsx(Lr, { className: "size-4" }),
            /* @__PURE__ */ g.jsx("span", { className: "sr-only", children: "Fermer" })
          ] })
        ]
      }
    )
  ] }) });
}
const D8 = jO, A8 = TO;
function z8(e) {
  return /* @__PURE__ */ g.jsx(DO, { children: /* @__PURE__ */ g.jsx(zO, { sideOffset: 4, align: "end", className: Fe(Um, "min-w-48 p-1"), ...e }) });
}
function ya({ className: e, ...t }) {
  return /* @__PURE__ */ g.jsx(
    OO,
    {
      className: Fe(
        "flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled]:pointer-events-none data-[highlighted]:bg-accent data-[disabled]:opacity-50 [&_svg]:size-4",
        e
      ),
      ...t
    }
  );
}
const O8 = X6;
function ti({ label: e, children: t }) {
  return /* @__PURE__ */ g.jsxs(K6, { children: [
    /* @__PURE__ */ g.jsx(Q6, { asChild: !0, children: t }),
    /* @__PURE__ */ g.jsx(e8, { children: /* @__PURE__ */ g.jsx(
      t8,
      {
        sideOffset: 6,
        className: "z-50 max-w-64 rounded-md bg-primary px-2.5 py-1.5 text-xs text-primary-foreground shadow-md",
        children: e
      }
    ) })
  ] });
}
const L8 = {
  entity: Mh,
  entities: hM,
  entity_info: VM,
  number_constant: Qc,
  text_constant: Ea,
  bool_constant: _N,
  clock: PM,
  current_value: g1,
  add: mi,
  multiply: Lr,
  subtract: KM,
  divide: IM,
  modulo: iN,
  power: mN,
  percentage: ZM,
  function: pN,
  round: vN,
  noise_gate: OM,
  clamp: lM,
  map_range: aN,
  agg_sum: E1,
  agg_mean: wM,
  agg_median: Ph,
  agg_min: oM,
  agg_max: sM,
  agg_spread: aM,
  agg_stdev: kM,
  count_true: YM,
  count_available: GM,
  integral: xM,
  window: bM,
  derivative: CN,
  low_pass: PN,
  delta: EN,
  counter: yN,
  running_total: JM,
  on_time: kN,
  on_delay: nM,
  off_delay: bN,
  hysteresis: iM,
  latch: eN,
  sample_hold: yM,
  time_range: aw,
  tempo: AM,
  compare: EM,
  between: dM,
  and: rM,
  or: FM,
  xor: jM,
  not: cM,
  if: fN,
  lookup: gN,
  default: WM,
  is_available: kw,
  to_number: fM,
  to_bool: Zc,
  format: mM,
  text_transform: vM,
  text_contains: xN,
  jinja: RM,
  trigger_on: nN,
  trigger_off: tN,
  trigger_press: n1,
  trigger_set: dN,
  when_state: Zx,
  when_number: LM,
  when_time: tM,
  when_true: uM,
  call_service: $p,
  branch: $M,
  wait: HM,
  output: Qw,
  comment: I1
}, $8 = {
  input: Mh,
  math: gM,
  stats: E1,
  time: xu,
  schedule: aw,
  logic: uN,
  text: Ea,
  event: $p,
  action: $p,
  output: Qw
};
function vu({ type: e, category: t, className: r }) {
  const i = L8[e] ?? $8[t] ?? Mh, s = sm[t];
  return /* @__PURE__ */ g.jsx(
    "span",
    {
      className: Fe("flex size-6 shrink-0 items-center justify-center rounded-sm", r),
      style: { background: `${s}26`, color: s },
      children: /* @__PURE__ */ g.jsx(i, { "aria-hidden": !0, style: { width: 14, height: 14 } })
    }
  );
}
const F8 = {
  light: UM,
  switch: Zc,
  input_boolean: Zc,
  binary_sensor: Ph,
  sensor: xu,
  number: Qc,
  input_number: Qc,
  climate: wN,
  fan: zM,
  lock: qM,
  person: Ry,
  device_tracker: Ry,
  select: Lp,
  input_select: Lp,
  text: Ea,
  input_text: Ea,
  notify: Zx
}, Ip = 80, Ix = (e) => e.toLowerCase().normalize("NFD").replace(new RegExp("\\p{Diacritic}", "gu"), "");
function H8(e, t, r) {
  const i = Ix(t).split(/\s+/).filter(Boolean);
  return i.length ? e.filter((s) => {
    const a = Ix(r(s));
    return i.every((c) => a.includes(c));
  }) : e;
}
const td = (e) => String(e.attributes.friendly_name ?? e.entity_id), WS = (e) => Ka(e.state, e.attributes.unit_of_measurement), US = w.createContext(null);
function YS() {
  const e = w.useContext(US);
  return (t, r) => {
    if (!e) return r ? WS(r) : "?";
    const i = e[t];
    return i ? Ka(i.state, i.unit ?? void 0) : "sans historique";
  };
}
function Ym({
  trigger: e,
  placeholder: t,
  items: r,
  onPick: i,
  isSelected: s,
  render: a,
  text: c,
  keepOpen: u,
  allowCustom: p
}) {
  const [f, h] = w.useState(!1), [m, y] = w.useState(""), v = w.useMemo(() => f ? r() : [], [f]), b = w.useMemo(() => H8(v, m, c), [v, m]), k = p && m.trim() && !v.includes(m.trim()) ? m.trim() : null, S = (C) => {
    i(C), u || h(!1);
  };
  return /* @__PURE__ */ g.jsxs(
    R8,
    {
      open: f,
      onOpenChange: (C) => {
        h(C), y("");
      },
      children: [
        /* @__PURE__ */ g.jsx(j8, { asChild: !0, children: e }),
        /* @__PURE__ */ g.jsx(I8, { className: "w-96 max-w-[calc(100vw-16px)]", children: /* @__PURE__ */ g.jsxs(FS, { shouldFilter: !1, children: [
          /* @__PURE__ */ g.jsx(HS, { value: m, onValueChange: y, placeholder: t }),
          /* @__PURE__ */ g.jsxs(VS, { className: "nowheel", children: [
            /* @__PURE__ */ g.jsx(BS, { children: "Aucun résultat" }),
            k && /* @__PURE__ */ g.jsxs(_h, { value: `custom:${k}`, onSelect: () => S(k), children: [
              "Utiliser « ",
              k,
              " »"
            ] }),
            b.slice(0, Ip).map((C) => /* @__PURE__ */ g.jsxs(_h, { value: C, onSelect: () => S(C), children: [
              a(C),
              /* @__PURE__ */ g.jsx(mw, { className: Fe("ml-auto", s(C) ? "opacity-100" : "opacity-0") })
            ] }, C)),
            b.length > Ip && /* @__PURE__ */ g.jsxs("div", { className: "px-2 py-1.5 text-xs text-muted-foreground", children: [
              b.length - Ip,
              " autres résultats : précisez la recherche"
            ] })
          ] })
        ] }) })
      ]
    }
  );
}
function GS({ entityId: e }) {
  const t = Mn((i) => i.states[e]), r = F8[e.split(".")[0]] ?? xu;
  return /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
    /* @__PURE__ */ g.jsx(r, { className: "text-muted-foreground" }),
    /* @__PURE__ */ g.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ g.jsx("span", { className: "truncate", children: t ? td(t) : e }),
      /* @__PURE__ */ g.jsx("span", { className: "truncate text-xs text-muted-foreground", children: e })
    ] }),
    t && /* @__PURE__ */ g.jsx("span", { className: "max-w-24 truncate text-xs text-muted-foreground", children: WS(t) })
  ] });
}
function XS() {
  const e = Mn((t) => t);
  return {
    items: () => Object.keys(e.states).sort(),
    text: (t) => `${t} ${e.states[t] ? td(e.states[t]) : ""}`
  };
}
const Gm = "nodrag h-auto min-h-9 w-full justify-between px-2 py-1 font-normal";
function V8({ value: e, onChange: t }) {
  const r = Mn((a) => a.states[e]), i = XS(), s = YS();
  return /* @__PURE__ */ g.jsx(
    Ym,
    {
      ...i,
      placeholder: "Rechercher une entité…",
      onPick: t,
      isSelected: (a) => a === e,
      render: (a) => /* @__PURE__ */ g.jsx(GS, { entityId: a }),
      trigger: /* @__PURE__ */ g.jsxs($e, { variant: "outline", className: Gm, children: [
        e ? /* @__PURE__ */ g.jsxs("span", { className: "flex min-w-0 flex-col items-start", children: [
          /* @__PURE__ */ g.jsx("span", { className: "max-w-full truncate", children: r ? td(r) : e }),
          /* @__PURE__ */ g.jsx("span", { className: Fe("max-w-full truncate text-xs", r ? "text-muted-foreground" : "text-destructive"), children: r ? `${e} · ${s(e, r)}` : "entité introuvable" })
        ] }) : /* @__PURE__ */ g.jsx("span", { className: "text-muted-foreground", children: "Choisir une entité…" }),
        /* @__PURE__ */ g.jsx(Nh, { className: "opacity-50" })
      ] })
    }
  );
}
function B8({ value: e, onChange: t }) {
  const r = XS(), i = Mn((c) => c.states), s = YS(), a = (c) => t(e.includes(c) ? e.filter((u) => u !== c) : [...e, c]);
  return /* @__PURE__ */ g.jsxs("div", { className: "flex flex-col gap-1", children: [
    e.map((c) => /* @__PURE__ */ g.jsxs("div", { className: "flex items-center gap-1 rounded-md border bg-secondary/50 py-1 pl-2 pr-1", children: [
      /* @__PURE__ */ g.jsx("span", { className: "min-w-0 flex-1 truncate text-xs", title: c, children: i[c] ? td(i[c]) : c }),
      /* @__PURE__ */ g.jsx("span", { className: "max-w-20 truncate text-xs text-muted-foreground", children: s(c, i[c]) }),
      /* @__PURE__ */ g.jsx($e, { variant: "ghost", size: "icon-sm", className: "nodrag size-5", onClick: () => a(c), children: /* @__PURE__ */ g.jsx(Lr, {}) })
    ] }, c)),
    /* @__PURE__ */ g.jsx(
      Ym,
      {
        ...r,
        keepOpen: !0,
        placeholder: "Ajouter des entités…",
        onPick: a,
        isSelected: (c) => e.includes(c),
        render: (c) => /* @__PURE__ */ g.jsx(GS, { entityId: c }),
        trigger: /* @__PURE__ */ g.jsxs($e, { variant: "outline", className: Gm, children: [
          /* @__PURE__ */ g.jsx("span", { className: "text-muted-foreground", children: "Ajouter des entités…" }),
          /* @__PURE__ */ g.jsx(Nh, { className: "opacity-50" })
        ] })
      }
    )
  ] });
}
function W8({
  entityId: e,
  value: t,
  onChange: r
}) {
  const i = Mn((a) => a.states[e]), s = Object.keys((i == null ? void 0 : i.attributes) ?? {});
  return t && !s.includes(t) && s.unshift(t), /* @__PURE__ */ g.jsx(
    Qo,
    {
      className: "nodrag",
      value: t,
      onChange: r,
      options: [{ value: "", label: "État de l'entité" }, ...s.map((a) => ({ value: a, label: a }))]
    }
  );
}
function U8({ value: e, onChange: t }) {
  const r = Mn((s) => s.services), i = (s) => {
    var u, p;
    const [a, c] = s.split(".");
    return ((p = (u = r[a]) == null ? void 0 : u[c]) == null ? void 0 : p.name) ?? "";
  };
  return /* @__PURE__ */ g.jsx(
    Ym,
    {
      allowCustom: !0,
      placeholder: "Rechercher une action…",
      items: () => Object.entries(r).flatMap(([s, a]) => Object.keys(a).map((c) => `${s}.${c}`)).sort(),
      text: (s) => `${s} ${i(s)}`,
      onPick: t,
      isSelected: (s) => s === e,
      render: (s) => /* @__PURE__ */ g.jsxs("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: [
        /* @__PURE__ */ g.jsx(l1, { className: "text-muted-foreground" }),
        /* @__PURE__ */ g.jsxs("span", { className: "flex min-w-0 flex-col", children: [
          /* @__PURE__ */ g.jsx("span", { className: "truncate", children: i(s) || s }),
          /* @__PURE__ */ g.jsx("span", { className: "truncate text-xs text-muted-foreground", children: s })
        ] })
      ] }),
      trigger: /* @__PURE__ */ g.jsxs($e, { variant: "outline", className: Gm, children: [
        /* @__PURE__ */ g.jsx("span", { className: Fe("truncate", !e && "text-muted-foreground"), children: e || "Choisir une action…" }),
        /* @__PURE__ */ g.jsx(Nh, { className: "opacity-50" })
      ] })
    }
  );
}
const Xm = w.createContext({ defs: {}, preview: null, duplicate: () => {
}, shared: {}, setShared: () => {
} }), qS = (e) => ({
  ...Object.fromEntries(e.params.map((t) => [t.id, structuredClone(t.default)])),
  ...Object.fromEntries(e.inputs.filter((t) => t.default !== null).map((t) => [t.id, t.default]))
});
function nd({ id: e, type: t, side: r }) {
  return /* @__PURE__ */ g.jsx(
    za,
    {
      id: e,
      type: r === "in" ? "target" : "source",
      position: r === "in" ? je.Left : je.Right,
      className: Fe(t === "exec" && "exec"),
      style: { background: kk[t] }
    }
  );
}
const Yn = "nodrag h-7 px-2 text-xs";
function Tp({
  port: e,
  connected: t,
  value: r,
  onChange: i,
  label: s,
  literal: a
}) {
  const c = !t && i && (a || e.default !== null && e.default !== void 0);
  return /* @__PURE__ */ g.jsxs("div", { className: "relative flex min-h-7 items-center gap-2 px-3", children: [
    /* @__PURE__ */ g.jsx(nd, { id: e.id, type: e.type, side: "in" }),
    /* @__PURE__ */ g.jsx("span", { className: Fe("shrink-0 text-xs", e.optional && "text-muted-foreground"), children: s }),
    c && (e.type === "number" ? /* @__PURE__ */ g.jsx(
      Nr,
      {
        className: Fe(Yn, "ml-auto w-24 text-right"),
        placeholder: a ? "valeur" : void 0,
        value: r,
        onChange: (u) => i(u ?? void 0)
      }
    ) : a && e.type === "bool" ? /* @__PURE__ */ g.jsx(
      Qo,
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
    ) : /* @__PURE__ */ g.jsx(
      Rt,
      {
        className: Fe(Yn, "ml-auto w-28"),
        placeholder: a ? "valeur" : void 0,
        value: r ?? "",
        onChange: (u) => i(a ? u.target.value || void 0 : u.target.value)
      }
    ))
  ] });
}
function Y8({ port: e, value: t, hasPreview: r }) {
  return /* @__PURE__ */ g.jsxs("div", { className: "relative flex min-h-7 items-center justify-end gap-2 px-3", children: [
    e.kind === "value" && r && /* @__PURE__ */ g.jsx(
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
    /* @__PURE__ */ g.jsx("span", { className: "text-xs", children: e.label }),
    /* @__PURE__ */ g.jsx(nd, { id: e.id, type: e.type, side: "out" })
  ] });
}
function KS(e) {
  const { setEdges: t } = Co();
  return (r, i) => t(
    (s) => s.flatMap((a) => a.target !== e || a.targetHandle !== r ? [a] : i ? [{ ...a, targetHandle: i }] : [])
  );
}
function G8({ value: e, onCommit: t }) {
  const [r, i] = w.useState(e);
  return w.useEffect(() => i(e), [e]), /* @__PURE__ */ g.jsx(
    Rt,
    {
      className: Yn,
      value: r,
      onChange: (s) => i(s.target.value),
      onBlur: () => t(r.trim()),
      onKeyDown: (s) => s.key === "Enter" && s.currentTarget.blur()
    }
  );
}
function X8({ nodeId: e, config: t, set: r, connected: i }) {
  const s = t.attributes ?? [], a = KS(e);
  return /* @__PURE__ */ g.jsxs("div", { className: "-mx-3 flex flex-col gap-1", children: [
    s.map((c, u) => /* @__PURE__ */ g.jsxs("div", { className: "relative flex items-center gap-1 px-3", children: [
      /* @__PURE__ */ g.jsx(nd, { id: `attr:${c}`, type: "any", side: "in" }),
      /* @__PURE__ */ g.jsx(
        G8,
        {
          value: c,
          onCommit: (p) => {
            !p || p === c || s.includes(p) || (a(`attr:${c}`, `attr:${p}`), r("attributes", s.map((f, h) => h === u ? p : f)));
          }
        }
      ),
      i.has(`attr:${c}`) && /* @__PURE__ */ g.jsx("span", { className: "size-1.5 shrink-0 rounded-full bg-primary" }),
      /* @__PURE__ */ g.jsx(
        $e,
        {
          variant: "ghost",
          size: "icon-sm",
          className: "nodrag",
          onClick: () => {
            a(`attr:${c}`, null), r("attributes", s.filter((p, f) => f !== u));
          },
          children: /* @__PURE__ */ g.jsx(Lr, {})
        }
      )
    ] }, `${u}-${c}`)),
    /* @__PURE__ */ g.jsxs(
      $e,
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
          /* @__PURE__ */ g.jsx(mi, {}),
          " Ajouter un attribut"
        ]
      }
    )
  ] });
}
function q8({ config: e, set: t, param: r }) {
  const i = e[r.id] ?? [], s = (a, c) => t(r.id, i.map((u, p) => p === a ? { ...u, ...c } : u));
  return /* @__PURE__ */ g.jsxs("div", { className: "flex flex-col gap-1", children: [
    i.map((a, c) => /* @__PURE__ */ g.jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ g.jsx(Rt, { className: Yn, placeholder: "Si égal à", value: a.key, onChange: (u) => s(c, { key: u.target.value }) }),
      /* @__PURE__ */ g.jsx("span", { className: "text-muted-foreground", children: "→" }),
      /* @__PURE__ */ g.jsx(Rt, { className: Yn, placeholder: "Alors", value: a.value, onChange: (u) => s(c, { value: u.target.value }) }),
      /* @__PURE__ */ g.jsx($e, { variant: "ghost", size: "icon-sm", className: "nodrag", onClick: () => t(r.id, i.filter((u, p) => p !== c)), children: /* @__PURE__ */ g.jsx(Lr, {}) })
    ] }, c)),
    /* @__PURE__ */ g.jsxs($e, { variant: "ghost", size: "sm", className: "nodrag justify-start text-muted-foreground", onClick: () => t(r.id, [...i, { key: "", value: "" }]), children: [
      /* @__PURE__ */ g.jsx(mi, {}),
      " Ajouter un cas"
    ] })
  ] });
}
function K8({ nodeId: e, config: t, set: r, connected: i }) {
  const s = t.data ?? [], a = t.service ?? "", c = Mn((h) => {
    var v, b;
    const [m, y] = a.split(".");
    return (b = (v = h.services[m]) == null ? void 0 : v[y]) == null ? void 0 : b.fields;
  }), u = KS(e), p = `fields-${e}`, f = (h, m) => r("data", s.map((y, v) => v === h ? { ...y, ...m } : y));
  return /* @__PURE__ */ g.jsxs("div", { className: "-mx-3 flex flex-col gap-1", children: [
    /* @__PURE__ */ g.jsx("datalist", { id: p, children: Object.keys(c ?? {}).map((h) => /* @__PURE__ */ g.jsx("option", { value: h }, h)) }),
    s.map((h, m) => /* @__PURE__ */ g.jsxs("div", { className: "relative flex items-center gap-1 px-3", children: [
      h.key && /* @__PURE__ */ g.jsx(nd, { id: `data:${h.key}`, type: "any", side: "in" }),
      /* @__PURE__ */ g.jsx(
        Rt,
        {
          className: Yn,
          list: p,
          placeholder: "champ",
          value: h.key,
          onChange: (y) => {
            const v = y.target.value;
            h.key && u(`data:${h.key}`, v ? `data:${v}` : null), f(m, { key: v });
          }
        }
      ),
      i.has(`data:${h.key}`) ? /* @__PURE__ */ g.jsx("span", { className: "w-full text-xs italic text-muted-foreground", children: "branché" }) : /* @__PURE__ */ g.jsx(Rt, { className: Yn, placeholder: "valeur", value: h.value, onChange: (y) => f(m, { value: y.target.value }) }),
      /* @__PURE__ */ g.jsx(
        $e,
        {
          variant: "ghost",
          size: "icon-sm",
          className: "nodrag",
          onClick: () => {
            u(`data:${h.key}`, null), r("data", s.filter((y, v) => v !== m));
          },
          children: /* @__PURE__ */ g.jsx(Lr, {})
        }
      )
    ] }, m)),
    /* @__PURE__ */ g.jsxs($e, { variant: "ghost", size: "sm", className: "nodrag mx-3 justify-start text-muted-foreground", onClick: () => r("data", [...s, { key: "", value: "" }]), children: [
      /* @__PURE__ */ g.jsx(mi, {}),
      " Ajouter une donnée"
    ] })
  ] });
}
function Q8({ value: e, onChange: t }) {
  return /* @__PURE__ */ g.jsx("div", { className: "nodrag flex gap-1", role: "group", "aria-label": "Jours", children: ["L", "M", "M", "J", "V", "S", "D"].map((r, i) => {
    const s = i + 1, a = e.includes(s);
    return /* @__PURE__ */ g.jsx(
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
function Z8(e) {
  const { param: t, config: r, set: i } = e, s = r[t.id], a = (c) => i(t.id, c);
  switch (t.kind) {
    case "entity":
      return /* @__PURE__ */ g.jsx(
        V8,
        {
          value: s ?? "",
          onChange: (c) => {
            a(c), "attribute" in r && i("attribute", "");
          }
        }
      );
    case "entities":
      return /* @__PURE__ */ g.jsx(B8, { value: s ?? [], onChange: a });
    case "attribute":
      return /* @__PURE__ */ g.jsx(W8, { entityId: r.entity_id, value: s ?? "", onChange: a });
    case "service":
      return /* @__PURE__ */ g.jsx(U8, { value: s ?? "", onChange: a });
    case "select":
      return /* @__PURE__ */ g.jsx(Qo, { className: "nodrag h-8 text-xs", value: s, onChange: a, options: t.options ?? [] });
    case "number":
      return /* @__PURE__ */ g.jsx(Nr, { className: Yn, value: s, onChange: a });
    case "time":
      return /* @__PURE__ */ g.jsx(Rt, { type: "time", className: Yn, value: s ?? "", onChange: (c) => a(c.target.value) });
    case "time_seconds":
      return /* @__PURE__ */ g.jsx(Rt, { type: "time", step: 1, className: Yn, value: s ?? "", onChange: (c) => a(c.target.value) });
    case "days":
      return /* @__PURE__ */ g.jsx(Q8, { value: s ?? [], onChange: a });
    case "boolean":
      return /* @__PURE__ */ g.jsx("div", { className: "nodrag flex", children: /* @__PURE__ */ g.jsx($S, { checked: !!s, onCheckedChange: a }) });
    case "textarea":
      return /* @__PURE__ */ g.jsx(
        LS,
        {
          className: "nodrag nowheel min-h-20 resize font-mono text-xs",
          spellCheck: !1,
          value: s ?? "",
          onChange: (c) => a(c.target.value)
        }
      );
    case "mapping":
      return /* @__PURE__ */ g.jsx(q8, { ...e });
    case "ports":
      return /* @__PURE__ */ g.jsx(X8, { ...e });
    case "service_data":
      return /* @__PURE__ */ g.jsx(K8, { ...e });
    default:
      return /* @__PURE__ */ g.jsx(Rt, { className: Yn, value: s ?? "", onChange: (c) => a(c.target.value) });
  }
}
const J8 = (e) => e < 26 ? String.fromCharCode(65 + e) : `${e + 1}`;
function eL({ id: e, data: t, selected: r }) {
  var Y, I, W, V;
  const { defs: i, preview: s, duplicate: a, unit: c, shared: u, setShared: p, run: f } = w.useContext(Xm), { updateNodeData: h, deleteElements: m } = Co(), y = yI(), v = He(
    (F) => F.edges.filter((j) => j.target === e).map((j) => j.targetHandle).sort().join(`
`)
  ), b = new Set(v ? v.split(`
`) : []), k = i[t.type], S = k ? { ...qS(k), ...t.config } : t.config, C = Object.keys(S).filter((F) => S[F] !== void 0 && S[F] !== ""), N = [...b, ...C].map((F) => {
    var j;
    return (j = /^in(\d+)$/.exec(F)) == null ? void 0 : j[1];
  }).filter(Boolean).map(Number), E = k != null && k.variadic ? Math.max(2, (N.length ? Math.max(...N) + 1 : 0) + 1) : 0, M = `${E}|${JSON.stringify(S.attributes)}|${JSON.stringify((I = (Y = S.data) == null ? void 0 : Y.map) == null ? void 0 : I.call(Y, (F) => F.key))}`, D = w.useRef(M);
  if (w.useEffect(() => {
    D.current !== M && (D.current = M, y(e));
  }, [M]), !k)
    return /* @__PURE__ */ g.jsxs("div", { className: "rounded-lg border border-destructive bg-card p-3 text-sm", children: [
      "Nœud inconnu : ",
      t.type
    ] });
  const R = (F, j) => h(e, ($) => ({ config: { ...$.data.config, [F]: j } })), z = sm[k.category], L = (s == null ? void 0 : s.errors[e]) ?? ((W = s == null ? void 0 : s.runtime_errors) == null ? void 0 : W[e]), H = s == null ? void 0 : s.outputs[e], X = k.inputs.filter((F) => F.kind === "exec"), U = k.inputs.filter((F) => F.kind === "value"), Q = t.type === "output" && ((V = s == null ? void 0 : s.result) != null && V.has_value) ? s.result : null;
  return /* @__PURE__ */ g.jsxs(
    "div",
    {
      className: Fe(
        "w-64 rounded-lg border bg-card text-card-foreground shadow-md transition-shadow",
        r && "border-ring ring-2 ring-ring/40",
        L && "border-destructive",
        t.type === "output" && "w-72"
      ),
      children: [
        /* @__PURE__ */ g.jsxs("div", { className: "group flex items-center gap-2 rounded-t-lg border-b px-3 py-2", style: { background: `${z}14` }, children: [
          /* @__PURE__ */ g.jsx(vu, { type: k.type, category: k.category }),
          /* @__PURE__ */ g.jsx(ti, { label: k.description, children: /* @__PURE__ */ g.jsx("span", { className: "min-w-0 flex-1 truncate text-sm font-semibold", children: k.label }) }),
          L && /* @__PURE__ */ g.jsx(ti, { label: L, children: /* @__PURE__ */ g.jsx("span", { className: "text-destructive", children: /* @__PURE__ */ g.jsx(Y1, { className: "size-4" }) }) }),
          f && k.type.startsWith("when_") && /* @__PURE__ */ g.jsx(
            $e,
            {
              variant: "ghost",
              size: "icon-sm",
              className: "nodrag size-6",
              disabled: !f.available,
              title: f.available ? "Lancer les actions de ce déclencheur maintenant" : "Enregistrez d'abord l'automatisation",
              onClick: () => f.trigger(e),
              children: /* @__PURE__ */ g.jsx(l1, {})
            }
          ),
          /* @__PURE__ */ g.jsxs("span", { className: Fe("flex opacity-0 transition-opacity group-hover:opacity-100", r && "opacity-100"), children: [
            t.type !== "output" && /* @__PURE__ */ g.jsx($e, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Dupliquer", onClick: () => a(e), children: /* @__PURE__ */ g.jsx(Rh, {}) }),
            /* @__PURE__ */ g.jsx($e, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Supprimer", onClick: () => m({ nodes: [{ id: e }] }), children: /* @__PURE__ */ g.jsx(Lr, {}) })
          ] })
        ] }),
        /* @__PURE__ */ g.jsxs("div", { className: "flex flex-col gap-1 py-2", children: [
          X.map((F) => /* @__PURE__ */ g.jsx(Tp, { port: F, connected: !0, label: F.label || "Exécuter", value: null }, F.id)),
          U.map((F) => /* @__PURE__ */ g.jsx(
            Tp,
            {
              port: F,
              connected: b.has(F.id),
              label: F.label,
              value: S[F.id],
              onChange: (j) => R(F.id, j)
            },
            F.id
          )),
          Array.from({ length: E }, (F, j) => /* @__PURE__ */ g.jsx(
            Tp,
            {
              port: { id: `in${j}`, type: k.variadic, default: null, optional: !b.has(`in${j}`) },
              connected: b.has(`in${j}`),
              label: J8(j),
              literal: !0,
              value: S[`in${j}`],
              onChange: ($) => R(`in${j}`, $)
            },
            `in${j}`
          )),
          k.params.length > 0 && /* @__PURE__ */ g.jsx("div", { className: "flex flex-col gap-2 px-3 py-1", children: k.params.map((F, j) => {
            const $ = F.shared, O = $ ? u[$] : void 0;
            return /* @__PURE__ */ g.jsxs("div", { className: "flex flex-col gap-1", children: [
              $ && k.params.findIndex((T) => T.shared === $) === j && /* @__PURE__ */ g.jsxs("span", { className: "rounded-sm bg-muted px-2 py-1 text-[11px] text-muted-foreground", children: [
                "Réglages communs à toutes les cartes « ",
                k.label,
                " », enregistrés immédiatement."
              ] }),
              /* @__PURE__ */ g.jsx("span", { className: "text-[11px] font-medium text-muted-foreground", children: F.label }),
              /* @__PURE__ */ g.jsx(
                Z8,
                {
                  nodeId: e,
                  param: F,
                  config: O && F.id in O ? { ...S, [F.id]: O[F.id] } : S,
                  set: $ ? (T, A) => p($, T, A) : R,
                  connected: b
                }
              ),
              F.help && /* @__PURE__ */ g.jsx("span", { className: "text-[11px] text-muted-foreground", children: F.help })
            ] }, F.id);
          }) }),
          k.outputs.length > 0 && t.type !== "output" && /* @__PURE__ */ g.jsx("div", { className: Fe("flex flex-col gap-1", (k.params.length > 0 || U.length > 0 || E > 0) && "mt-1 border-t pt-2"), children: k.outputs.map((F) => /* @__PURE__ */ g.jsx(Y8, { port: F, value: H == null ? void 0 : H[F.id], hasPreview: !!H }, F.id)) }),
          Q && /* @__PURE__ */ g.jsxs("div", { className: "mx-3 mt-1 rounded-md bg-muted px-3 py-2", children: [
            /* @__PURE__ */ g.jsx("div", { className: "text-[11px] text-muted-foreground", children: "Résultat" }),
            /* @__PURE__ */ g.jsx("div", { className: "truncate font-mono text-lg font-semibold", title: En(Q.value), children: Q.available === !1 ? "indisponible" : Ck(Q.value, c) }),
            am(c) && Q.available !== !1 && typeof Q.value == "number" && /* @__PURE__ */ g.jsxs("div", { className: "font-mono text-[11px] text-muted-foreground", children: [
              En(Q.value),
              " ",
              c
            ] })
          ] }),
          L && /* @__PURE__ */ g.jsx("div", { className: "px-3 text-xs text-destructive", children: L })
        ] })
      ]
    }
  );
}
const tL = w.memo(eL);
function nL(e) {
  return Object.fromEntries(
    e.nodes.filter((t) => t.type !== "comment").map((t) => {
      const r = e.edges.filter((i) => i.target === t.id).map((i) => `${i.targetHandle}<${i.source}.${i.sourceHandle}`).sort();
      return [t.id, JSON.stringify([t.type, t.config, r])];
    })
  );
}
function rL(e, t, r) {
  var a;
  const i = Object.keys(r).filter((c) => r[c] !== t[c]), s = /* @__PURE__ */ new Set();
  for (; i.length; ) {
    const c = i.pop();
    s.has(c) || (s.add(c), e.edges.filter((u) => u.source === c).forEach((u) => i.push(u.target)), ((a = e.nodes.find((u) => u.id === c)) == null ? void 0 : a.type) === "output" && e.nodes.filter((u) => u.type === "current_value").forEach((u) => i.push(u.id)));
  }
  return [...s];
}
const va = (e, t) => Object.fromEntries(Object.entries(e).filter(([r]) => !t(r)));
function Tx(e, t, r) {
  var y;
  if (t && (t.frames.length !== e.frames.length || t.frames.some((v, b) => Math.abs(v.t - e.frames[b].t) > 0.01)))
    return null;
  const i = new Set(r.nodes.map((v) => v.id)), s = new Set((t == null ? void 0 : t.nodes) ?? []), a = (y = r.nodes.find((v) => v.type === "output")) == null ? void 0 : y.id, c = (v) => !i.has(v) || s.has(v), u = !a || s.has(a), p = new Set(
    r.nodes.flatMap((v) => [v.config.entity_id, ...v.config.entity_ids ?? []]).filter(Boolean)
  ), f = e.frames.map((v, b) => {
    const k = t == null ? void 0 : t.frames[b], S = va(v.ranges, (N) => N === "result" ? u : c(N.slice(0, N.lastIndexOf(".")))), C = k ? va(k.ranges, (N) => N === "result" && !u) : {};
    return {
      t: v.t,
      outputs: { ...va(v.outputs, c), ...k == null ? void 0 : k.outputs },
      errors: { ...va(v.errors, c), ...k == null ? void 0 : k.errors },
      result: u ? a ? (k == null ? void 0 : k.result) ?? null : null : v.result,
      ranges: { ...S, ...C },
      states: va({ ...v.states, ...k == null ? void 0 : k.states }, (N) => !p.has(N))
    };
  }), h = r.nodes.some((v) => v.type === "jinja"), m = [...e.warnings, ...(t == null ? void 0 : t.warnings) ?? []].filter(
    (v) => v.startsWith("Les templates") ? h : [...p].some((b) => v.endsWith(` ${b}`))
  );
  return { ...e, frames: f, warnings: [...new Set(m)] };
}
const $c = "#3b82f6", wt = { left: 52, right: 14, top: 18, bottom: 24 }, Dp = [60, 120, 300, 600, 900, 1800, 3600, 7200, 10800, 14400, 21600, 43200, 86400, 172800], Sh = (e) => e.toLocaleString("fr-FR", { maximumFractionDigits: 2 }), QS = (e, t) => am(t) ? Sk(e, t) : t ? `${Sh(e)} ${t}` : Sh(e), xa = (e, t) => typeof e == "number" ? QS(e, t) : En(e);
function oL(e, t, r) {
  e === t && (e -= 1, t += 1), e >= 0 && e <= t - e && (e = 0);
  const i = (t - e) / r, s = 10 ** Math.floor(Math.log10(i)), a = s * ([1, 2, 2.5, 5, 10].find((p) => p * s >= i) ?? 10), c = Math.floor(e / a), u = Math.ceil(t / a);
  return Array.from({ length: u - c + 1 }, (p, f) => Number(((c + f) * a).toPrecision(12)));
}
function iL(e, t, r, i = 72) {
  const s = Dp.find((u) => u / (t - e) * r >= i) ?? Dp[Dp.length - 1], a = new Date(t * 1e3).getTimezoneOffset() * 60, c = [];
  for (let u = Math.ceil((e - a) / s) * s + a; u <= t; u += s) {
    const p = new Date(u * 1e3), f = p.getHours() === 0 && p.getMinutes() === 0;
    c.push({
      t: u,
      day: f,
      label: f ? p.toLocaleDateString("fr-FR", { day: "numeric", month: "short" }) : p.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
    });
  }
  return c;
}
function sL() {
  const e = w.useRef(null), [t, r] = w.useState(0);
  return w.useLayoutEffect(() => {
    const i = e.current, s = new ResizeObserver(() => r(i.clientWidth));
    return s.observe(i), r(i.clientWidth), () => s.disconnect();
  }, []), [e, t];
}
function aL({
  points: e,
  index: t,
  onSeek: r,
  unit: i,
  label: s,
  formatTime: a
}) {
  var V, F;
  const [c, u] = sL(), [p, f] = w.useState(null), h = u < 500 ? 140 : 190, m = Math.max(1, u - wt.left - wt.right), y = h - wt.top - wt.bottom, v = wt.top + y, b = ((V = e[0]) == null ? void 0 : V.t) ?? 0, k = ((F = e[e.length - 1]) == null ? void 0 : F.t) ?? 1, S = (j) => wt.left + (j - b) / Math.max(1, k - b) * m, C = e.filter((j) => j.value !== null && j.value !== void 0), N = e.some((j) => j.range || typeof j.value == "number") && C.every((j) => typeof j.value == "number"), E = e.map(
    (j) => j.range ?? (typeof j.value == "number" ? [j.value, j.value, j.value] : null)
  ), M = E.filter((j) => j !== null), D = N && M.length ? oL(Math.min(...M.map((j) => j[1])), Math.max(...M.map((j) => j[2])), h < 160 ? 3 : 5) : [], R = D[0] ?? 0, z = D[D.length - 1] ?? 1, L = (j) => v - (j - R) / (z - R || 1) * y;
  let H = "", X = "";
  if (N) {
    let j = [];
    const $ = () => {
      if (j.length) {
        const O = (T, A) => `${S(e[T].t).toFixed(1)},${L(E[T][A]).toFixed(1)}`;
        H += `M${j.map((T) => O(T, 0)).join("L")}`, X += `M${j.map((T) => O(T, 2)).join("L")}L${[...j].reverse().map((T) => O(T, 1)).join("L")}Z`;
      }
      j = [];
    };
    E.forEach((O, T) => O ? j.push(T) : $()), $();
  }
  const U = [];
  N || e.forEach((j, $) => {
    const O = U[U.length - 1];
    O && En(O.value) === En(j.value) ? O.to = $ : U.push({ from: $, to: $, value: j.value });
  });
  const Q = (j) => {
    const $ = j.currentTarget.getBoundingClientRect(), O = b + (j.clientX - $.left - wt.left) / m * (k - b);
    let T = 0;
    return e.forEach((A, ee) => {
      Math.abs(A.t - O) < Math.abs(e[T].t - O) && (T = ee);
    }), T;
  }, Y = (j) => {
    const $ = j.shiftKey ? 10 : 1, O = {
      ArrowLeft: t - $,
      ArrowRight: t + $,
      Home: 0,
      End: e.length - 1
    }[j.key];
    O !== void 0 && (j.preventDefault(), r(Math.max(0, Math.min(e.length - 1, O))));
  }, I = e[t], W = p === null ? null : e[p];
  return /* @__PURE__ */ g.jsxs("div", { ref: c, className: "relative w-full select-none", style: { height: h }, children: [
    u > 0 && e.length > 0 && /* @__PURE__ */ g.jsxs(
      "svg",
      {
        width: u,
        height: h,
        tabIndex: 0,
        role: "slider",
        "aria-label": `${s} : instant affiché`,
        "aria-valuemin": 0,
        "aria-valuemax": e.length - 1,
        "aria-valuenow": t,
        "aria-valuetext": I && `${a(I.t)} : ${xa(I.value, i)}`,
        className: "cursor-crosshair touch-none rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
        onKeyDown: Y,
        onPointerDown: (j) => {
          j.currentTarget.focus(), j.currentTarget.setPointerCapture(j.pointerId), r(Q(j));
        },
        onPointerMove: (j) => {
          const $ = Q(j);
          f($), j.buttons === 1 && r($);
        },
        onPointerLeave: () => f(null),
        children: [
          i && /* @__PURE__ */ g.jsx("text", { x: wt.left - 8, y: 10, textAnchor: "end", className: "fill-muted-foreground text-[11px]", children: i }),
          D.map((j) => /* @__PURE__ */ g.jsxs("g", { children: [
            /* @__PURE__ */ g.jsx("line", { x1: wt.left, x2: u - wt.right, y1: L(j), y2: L(j), stroke: "hsl(var(--border))" }),
            /* @__PURE__ */ g.jsx("text", { x: wt.left - 8, y: L(j), dy: "0.32em", textAnchor: "end", className: "fill-muted-foreground text-[11px]", children: Sh(j) })
          ] }, j)),
          iL(b, k, m).map((j) => /* @__PURE__ */ g.jsxs("g", { children: [
            /* @__PURE__ */ g.jsx("line", { x1: S(j.t), x2: S(j.t), y1: wt.top, y2: v, stroke: "hsl(var(--border))" }),
            /* @__PURE__ */ g.jsx(
              "text",
              {
                x: S(j.t),
                y: v + 16,
                textAnchor: "middle",
                className: j.day ? "fill-foreground text-[11px] font-semibold" : "fill-muted-foreground text-[11px]",
                children: j.label
              }
            )
          ] }, j.t)),
          /* @__PURE__ */ g.jsx("line", { x1: wt.left, x2: u - wt.right, y1: v, y2: v, stroke: "hsl(var(--muted-foreground) / 0.5)" }),
          N ? /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
            /* @__PURE__ */ g.jsx("path", { d: X, fill: $c, opacity: 0.18 }),
            /* @__PURE__ */ g.jsx("path", { d: H, fill: "none", stroke: $c, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" })
          ] }) : U.map((j, $) => {
            if (j.value === null || j.value === void 0) return null;
            const O = S(e[j.from].t), T = S(e[Math.min(j.to + 1, e.length - 1)].t), A = Math.max(1, T - O - 2), ee = j.value === !1;
            return /* @__PURE__ */ g.jsxs("g", { children: [
              /* @__PURE__ */ g.jsx(
                "rect",
                {
                  x: O,
                  y: wt.top + y * 0.2,
                  width: A,
                  height: y * 0.6,
                  rx: Math.min(4, A / 2),
                  fill: ee ? "hsl(var(--muted-foreground))" : $c,
                  opacity: ee ? 0.25 : j.value === !0 || $ % 2 === 0 ? 0.85 : 0.55
                }
              ),
              A > 48 && /* @__PURE__ */ g.jsx("text", { x: O + A / 2, y: wt.top + y / 2, dy: "0.32em", textAnchor: "middle", className: "fill-foreground text-[11px] font-medium", children: En(j.value).slice(0, Math.floor(A / 7)) })
            ] }, j.from);
          }),
          W && /* @__PURE__ */ g.jsx("line", { x1: S(W.t), x2: S(W.t), y1: wt.top, y2: v, stroke: "hsl(var(--muted-foreground))", strokeDasharray: "3 3" }),
          I && /* @__PURE__ */ g.jsxs("g", { children: [
            /* @__PURE__ */ g.jsx("line", { x1: S(I.t), x2: S(I.t), y1: wt.top - 4, y2: v, stroke: "hsl(var(--foreground))", strokeWidth: 1.5 }),
            /* @__PURE__ */ g.jsx("path", { d: `M${S(I.t) - 5},${wt.top - 10}h10l-5,7z`, fill: "hsl(var(--foreground))" })
          ] })
        ]
      }
    ),
    W && /* @__PURE__ */ g.jsxs(
      "div",
      {
        className: "pointer-events-none absolute top-1 whitespace-nowrap rounded-md border bg-popover px-2.5 py-1.5 text-xs shadow-lg",
        style: S(W.t) > u / 2 ? { right: u - S(W.t) + 10 } : { left: S(W.t) + 10 },
        children: [
          /* @__PURE__ */ g.jsx("div", { className: "text-muted-foreground", children: a(W.t) }),
          /* @__PURE__ */ g.jsxs("div", { className: "flex items-center gap-1.5 font-semibold", children: [
            /* @__PURE__ */ g.jsx("span", { className: "size-2 rounded-full", style: { background: $c } }),
            xa(W.value, i)
          ] }),
          W.range && W.range[1] !== W.range[2] && /* @__PURE__ */ g.jsxs("div", { className: "text-muted-foreground", children: [
            "min ",
            xa(W.range[1], i),
            " · moy. ",
            xa(W.range[0], i),
            " · max ",
            xa(W.range[2], i)
          ] })
        ]
      }
    )
  ] });
}
const lL = [
  { hours: 1, label: "1 h" },
  { hours: 6, label: "6 h" },
  { hours: 24, label: "24 h" },
  { hours: 72, label: "3 j" },
  { hours: 168, label: "7 j" }
], is = () => Date.now() / 1e3;
function cL(e, t, r = 0) {
  const [i, s] = w.useState(null), [a, c] = w.useState(null), [u, p] = w.useState(0), [f, h] = w.useState(!1), [m, y] = w.useState(null), v = w.useRef(null);
  w.useEffect(() => {
    if (!i) return;
    let k = !1;
    const S = setTimeout(async () => {
      const { id: C, platform: N, options: E, graph: M } = e(), D = nL(M), R = JSON.stringify([E, r]), z = v.current, L = z && z.query === i && z.options === R ? z : null, H = L ? rL(M, L.nodes, D) : null, X = (Y) => {
        v.current = { query: i, options: R, nodes: D, data: Y }, c(Y), y(null);
      }, U = (Y, I) => Sn({
        type: "hanode/history",
        flow: { id: C ?? null, platform: N, options: E, graph: M },
        ...I,
        ...i.at ? { at: i.at } : {},
        ...Y ? { only: Y } : {}
      }), Q = { start: i.end - i.hours * 3600, end: i.end };
      if (L && H && !H.length) {
        X(Tx(L.data, null, M)), h(!1);
        return;
      }
      h(!0);
      try {
        let Y = null;
        if (L && H) {
          const I = await U(H, { start: L.data.start, end: L.data.end });
          Y = Tx(L.data, I, M);
        }
        if (Y ?? (Y = await U(null, Q)), k) return;
        X(Y);
      } catch (Y) {
        k || y(Fn(Y));
      }
      k || h(!1);
    }, 200);
    return () => {
      k = !0, clearTimeout(S);
    };
  }, [i, t]);
  const b = w.useMemo(() => {
    const k = (a == null ? void 0 : a.frames) ?? [];
    let S = 0;
    return k.forEach((C, N) => {
      Math.abs(C.t - u) < Math.abs(k[S].t - u) && (S = N);
    }), S;
  }, [a, u]);
  return {
    active: i !== null,
    hours: (i == null ? void 0 : i.hours) ?? 24,
    data: a,
    index: b,
    frame: i ? (a == null ? void 0 : a.frames[b]) ?? null : null,
    cursor: u,
    loading: f,
    error: m,
    open() {
      const k = is();
      p(k), s({ hours: 24, end: k });
    },
    close() {
      v.current = null, s(null), c(null), y(null);
    },
    setRange(k) {
      const S = is(), C = Math.max(S - k * 3600, u);
      p(C), s({ hours: k, end: S, at: C });
    },
    seek(k) {
      const S = a == null ? void 0 : a.frames[Math.max(0, Math.min(k, a.frames.length - 1))];
      S && p(S.t);
    },
    goTo(k) {
      if (!i) return;
      const S = Math.min(k, is()), N = S >= i.end - i.hours * 3600 && S <= i.end ? i.end : Math.min(is(), S + i.hours * 1800);
      p(S), s({ hours: i.hours, end: N, at: S });
    }
  };
}
const Fc = (e) => String(e).padStart(2, "0"), Dx = (e) => {
  const t = new Date(e * 1e3);
  return `${t.getFullYear()}-${Fc(t.getMonth() + 1)}-${Fc(t.getDate())}T${Fc(t.getHours())}:${Fc(t.getMinutes())}`;
}, ZS = (e) => new Date(e * 1e3).toLocaleString("fr-FR", {
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit"
});
function uL({
  timeline: e,
  series: t
}) {
  const { data: r, index: i, frame: s, cursor: a, hours: c } = e, u = Mn((b) => b.states), [p, f] = w.useState(null), h = ((r == null ? void 0 : r.frames) ?? []).map((b) => ({
    t: b.t,
    value: t.pick(b) ?? null,
    range: b.ranges[t.key]
  })), m = (s == null ? void 0 : s.t) ?? a, y = s ? t.pick(s) : void 0, v = t.unit || void 0;
  return /* @__PURE__ */ g.jsxs("section", { className: "flex shrink-0 flex-col gap-2 border-t bg-card px-3 py-2", "aria-label": "Historique", children: [
    /* @__PURE__ */ g.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ g.jsx("div", { className: "flex rounded-md border p-0.5", role: "group", "aria-label": "Période", children: lL.map((b) => /* @__PURE__ */ g.jsx(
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
      /* @__PURE__ */ g.jsx($e, { variant: "outline", size: "icon-sm", title: "Instant précédent", onClick: () => e.seek(i - 1), children: /* @__PURE__ */ g.jsx(SM, {}) }),
      /* @__PURE__ */ g.jsx(
        Rt,
        {
          type: "datetime-local",
          "aria-label": "Aller à la date et l'heure",
          className: "h-7 w-48 px-2 text-xs",
          value: p ?? Dx(m),
          max: Dx(is()),
          onChange: (b) => {
            f(b.target.value);
            const k = new Date(b.target.value).getTime() / 1e3;
            k > is() - 400 * 86400 && e.goTo(k);
          },
          onBlur: () => f(null)
        }
      ),
      /* @__PURE__ */ g.jsx($e, { variant: "outline", size: "icon-sm", title: "Instant suivant", onClick: () => e.seek(i + 1), children: /* @__PURE__ */ g.jsx(CM, {}) }),
      /* @__PURE__ */ g.jsxs("span", { className: "min-w-0 truncate text-xs", children: [
        /* @__PURE__ */ g.jsxs("span", { className: "text-muted-foreground", children: [
          t.label,
          " : "
        ] }),
        /* @__PURE__ */ g.jsx("span", { className: "font-mono font-semibold", children: s ? typeof y == "number" ? QS(y, v) : En(y) : "…" })
      ] }),
      e.loading && /* @__PURE__ */ g.jsx("span", { className: "text-xs text-muted-foreground", children: "Calcul…" }),
      !!(r != null && r.warnings.length) && /* @__PURE__ */ g.jsx(ti, { label: r.warnings.map((b) => /* @__PURE__ */ g.jsx("div", { children: b }, b)), children: /* @__PURE__ */ g.jsx("span", { className: "text-amber-500", "aria-label": r.warnings.join(". "), children: /* @__PURE__ */ g.jsx(Y1, { className: "size-4" }) }) }),
      /* @__PURE__ */ g.jsxs($e, { size: "sm", className: "ml-auto h-7", onClick: e.close, children: [
        /* @__PURE__ */ g.jsx(rN, {}),
        " Retour au direct"
      ] })
    ] }),
    e.error ? /* @__PURE__ */ g.jsx("p", { className: "text-xs text-destructive", children: e.error }) : /* @__PURE__ */ g.jsx(aL, { points: h, index: i, onSeek: e.seek, unit: v, label: t.label, formatTime: ZS }),
    s && Object.keys(s.states).length > 0 && /* @__PURE__ */ g.jsx("div", { className: "flex max-h-14 flex-wrap gap-1 overflow-y-auto", children: Object.entries(s.states).map(([b, k]) => {
      var S;
      return /* @__PURE__ */ g.jsxs("span", { title: b, className: "rounded-sm border px-1.5 py-0.5 text-xs", children: [
        /* @__PURE__ */ g.jsxs("span", { className: "text-muted-foreground", children: [
          ((S = u[b]) == null ? void 0 : S.attributes.friendly_name) ?? b,
          " "
        ] }),
        /* @__PURE__ */ g.jsx("span", { className: "font-mono font-medium", children: Ka(k.state, k.unit ?? void 0) })
      ] }, b);
    }) })
  ] });
}
const dL = 5;
function fL(e) {
  const [t, r] = w.useState(null), i = w.useRef(!1), s = w.useRef();
  return w.useEffect(() => () => {
    var u;
    return (u = s.current) == null ? void 0 : u.call(s);
  }, []), { ghost: t, start: (u, p) => {
    var y;
    if (p.button !== 0) return;
    (y = s.current) == null || y.call(s), i.current = !1, p.pointerType === "mouse" && p.preventDefault();
    const f = (v) => {
      !i.current && Math.hypot(v.clientX - p.clientX, v.clientY - p.clientY) < dL || (i.current = !0, r({ def: u, x: v.clientX, y: v.clientY }));
    }, h = () => {
      window.removeEventListener("pointermove", f), window.removeEventListener("pointerup", m), window.removeEventListener("pointercancel", h), r(null);
    }, m = (v) => {
      h(), i.current && e(u.type, v.clientX, v.clientY);
    };
    window.addEventListener("pointermove", f), window.addEventListener("pointerup", m), window.addEventListener("pointercancel", h), s.current = h;
  }, wasDragged: (u) => u > 0 && i.current };
}
const pL = (e, t) => `${e.label} ${e.description} ${e.type}`.toLowerCase().includes(t.toLowerCase());
function hL({
  info: e,
  nodes: t,
  onAdd: r,
  onDrop: i,
  className: s
}) {
  const [a, c] = w.useState(""), u = fL(i);
  return /* @__PURE__ */ g.jsxs("aside", { className: Fe("flex w-52 shrink-0 flex-col border-r bg-background", s), children: [
    /* @__PURE__ */ g.jsxs("div", { className: "relative border-b p-2", children: [
      /* @__PURE__ */ g.jsx(jh, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
      /* @__PURE__ */ g.jsx(Rt, { className: "h-8 pl-8 text-xs", placeholder: "Chercher un nœud…", value: a, onChange: (p) => c(p.target.value) })
    ] }),
    /* @__PURE__ */ g.jsx("div", { className: "flex-1 overflow-y-auto p-2", children: e.catalog.categories.map((p) => {
      const f = t.filter((h) => h.category === p.id && pL(h, a));
      return f.length ? /* @__PURE__ */ g.jsxs("div", { className: "mb-3", children: [
        /* @__PURE__ */ g.jsx("div", { className: "px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: p.label }),
        f.map((h) => /* @__PURE__ */ g.jsx(ti, { label: h.description, children: /* @__PURE__ */ g.jsxs(
          "button",
          {
            type: "button",
            onPointerDown: (m) => u.start(h, m),
            onClick: (m) => !u.wasDragged(m.detail) && r(h.type),
            className: "flex w-full cursor-grab touch-pan-y select-none items-center gap-2 rounded-md px-2 py-1 text-left text-[13px] hover:bg-accent",
            children: [
              /* @__PURE__ */ g.jsx(vu, { type: h.type, category: h.category }),
              /* @__PURE__ */ g.jsx("span", { className: "truncate", children: h.label })
            ]
          }
        ) }, h.type))
      ] }, p.id) : null;
    }) }),
    u.ghost && /* @__PURE__ */ g.jsxs(
      "div",
      {
        className: "pointer-events-none fixed z-50 flex items-center gap-2 rounded-md border bg-popover px-2 py-1.5 text-[13px] shadow-lg",
        style: { left: u.ghost.x + 8, top: u.ghost.y + 8 },
        children: [
          /* @__PURE__ */ g.jsx(vu, { type: u.ghost.def.type, category: u.ghost.def.category }),
          u.ghost.def.label
        ]
      }
    )
  ] });
}
function mL({
  open: e,
  onClose: t,
  info: r,
  nodes: i,
  onAdd: s
}) {
  return /* @__PURE__ */ g.jsx(al, { open: e, onOpenChange: (a) => !a && t(), title: "Ajouter un nœud", children: /* @__PURE__ */ g.jsxs(
    FS,
    {
      className: "-mx-2 rounded-md border",
      filter: (a, c, u) => `${a} ${u == null ? void 0 : u.join(" ")}`.toLowerCase().includes(c.toLowerCase()) ? 1 : 0,
      children: [
        /* @__PURE__ */ g.jsx(HS, { autoFocus: !0, placeholder: "Addition, intégrale, comparer…" }),
        /* @__PURE__ */ g.jsxs(VS, { className: "max-h-[50vh]", children: [
          /* @__PURE__ */ g.jsx(BS, { children: "Aucun nœud" }),
          r.catalog.categories.map((a) => {
            const c = i.filter((u) => u.category === a.id);
            return c.length ? /* @__PURE__ */ g.jsx(T8, { heading: a.label, children: c.map((u) => /* @__PURE__ */ g.jsxs(
              _h,
              {
                value: u.type,
                keywords: [u.label, u.description, a.label],
                onSelect: () => s(u.type),
                children: [
                  /* @__PURE__ */ g.jsx(vu, { type: u.type, category: u.category }),
                  /* @__PURE__ */ g.jsx("span", { className: "shrink-0", children: u.label }),
                  /* @__PURE__ */ g.jsx("span", { className: "truncate text-xs text-muted-foreground", children: u.description })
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
function gL(e) {
  const [t, r, i] = qh(e), { deleteElements: s } = Co(), [a, c] = w.useState(!1), u = w.useRef();
  w.useEffect(() => () => clearTimeout(u.current), []);
  const p = () => {
    clearTimeout(u.current), c(!0);
  }, f = () => {
    u.current = setTimeout(() => c(!1), 400);
  };
  return /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
    /* @__PURE__ */ g.jsx("g", { onMouseEnter: p, onMouseLeave: f, children: /* @__PURE__ */ g.jsx(
      qa,
      {
        id: e.id,
        path: t,
        interactionWidth: 24,
        style: { ...e.style, ...(a || e.selected) && { strokeWidth: 3.5 } }
      }
    ) }),
    (a || e.selected) && /* @__PURE__ */ g.jsx(gI, { children: /* @__PURE__ */ g.jsx(
      "button",
      {
        type: "button",
        title: "Supprimer le fil",
        "aria-label": "Supprimer le fil",
        className: "nodrag nopan pointer-events-auto absolute flex size-6 items-center justify-center rounded-full border bg-card text-foreground shadow-md hover:border-destructive hover:bg-destructive hover:text-destructive-foreground",
        style: { transform: `translate(-50%, -50%) translate(${r}px, ${i}px)`, zIndex: 1001 },
        onMouseEnter: p,
        onMouseLeave: f,
        onClick: () => s({ edges: [{ id: e.id }] }),
        children: /* @__PURE__ */ g.jsx(Lr, { className: "size-3.5" })
      }
    ) })
  ] });
}
const yL = 80, vL = 24, xL = 64;
function wL(e, t) {
  if (!e.length) return {};
  const r = new Map(e.map((h) => [h.id, h])), i = new Map(e.map((h) => [h.id, []])), s = new Map(e.map((h) => [h.id, []]));
  for (const h of t)
    !r.has(h.source) || !r.has(h.target) || (i.get(h.target).push(h), s.get(h.source).push(h));
  const a = /* @__PURE__ */ new Set(), c = [];
  for (const h of [...e].sort((m, y) => m.y - y.y || m.x - y.x)) {
    if (a.has(h.id)) continue;
    const m = [], y = [h.id];
    for (a.add(h.id); y.length; ) {
      const v = y.pop();
      m.push(r.get(v));
      for (const b of [...i.get(v).map((k) => k.source), ...s.get(v).map((k) => k.target)])
        a.has(b) || (a.add(b), y.push(b));
    }
    c.push(m);
  }
  c.sort((h, m) => +(h.length === 1) - +(m.length === 1));
  const u = Math.min(...e.map((h) => h.x));
  let p = Math.min(...e.map((h) => h.y));
  const f = {};
  for (const h of c) {
    const m = /* @__PURE__ */ new Map(), y = (N) => (m.has(N) || m.set(N, Math.max(0, ...i.get(N).map((E) => y(E.source) + 1))), m.get(N));
    h.forEach((N) => y(N.id));
    for (const N of [...h].sort((E, M) => m.get(M.id) - m.get(E.id))) {
      const E = s.get(N.id).map((M) => m.get(M.target));
      E.length && m.set(N.id, Math.min(...E) - 1);
    }
    const v = Array.from({ length: Math.max(...m.values()) + 1 }, () => []);
    h.forEach((N) => v[m.get(N.id)].push(N));
    const b = /* @__PURE__ */ new Map();
    for (let N = v.length - 1; N >= 0; N--) {
      const E = (M) => {
        const D = s.get(M.id).map((R) => b.get(R.target) * 1e4 + (r.get(R.target).ports[R.targetHandle] ?? 0));
        return D.length ? Math.min(...D) : 1e9 + M.y;
      };
      v[N].sort((M, D) => E(M) - E(D)), v[N].forEach((M, D) => b.set(M.id, D));
    }
    let k = u, S = p;
    const C = {};
    for (const N of v) {
      let E = p;
      for (const M of N) {
        const D = i.get(M.id).map((z) => C[z.source] + (r.get(z.source).ports[z.sourceHandle] ?? 0) - (M.ports[z.targetHandle] ?? 0)), R = Math.max(E, D.length ? D.reduce((z, L) => z + L) / D.length : E);
        C[M.id] = R, f[M.id] = { x: Math.round(k), y: Math.round(R) }, E = R + M.height + vL, S = Math.max(S, R + M.height);
      }
      k += Math.max(0, ...N.map((M) => M.width)) + yL;
    }
    p = S + xL;
  }
  return f;
}
const Ax = { width: 260, height: 140 };
function bL({ id: e, data: t, selected: r }) {
  const { duplicate: i } = w.useContext(Xm), { updateNodeData: s, deleteElements: a } = Co();
  return /* @__PURE__ */ g.jsxs(
    "div",
    {
      className: Fe(
        "group flex h-full w-full flex-col rounded-lg border border-amber-500/50 bg-amber-500/10 text-foreground shadow-sm",
        r && "border-amber-500 ring-2 ring-amber-500/30"
      ),
      children: [
        /* @__PURE__ */ g.jsx(qI, { isVisible: r, minWidth: 160, minHeight: 80, color: "#f59e0b" }),
        /* @__PURE__ */ g.jsxs("div", { className: "flex h-7 shrink-0 items-center gap-1.5 pl-2 pr-1 text-[11px] font-medium text-muted-foreground", children: [
          /* @__PURE__ */ g.jsx(I1, { className: "size-3.5 text-amber-500" }),
          /* @__PURE__ */ g.jsx("span", { className: "flex-1", children: "Commentaire" }),
          /* @__PURE__ */ g.jsxs("span", { className: Fe("flex opacity-0 transition-opacity group-hover:opacity-100", r && "opacity-100"), children: [
            /* @__PURE__ */ g.jsx($e, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Dupliquer", onClick: () => i(e), children: /* @__PURE__ */ g.jsx(Rh, {}) }),
            /* @__PURE__ */ g.jsx($e, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Supprimer", onClick: () => a({ nodes: [{ id: e }] }), children: /* @__PURE__ */ g.jsx(Lr, {}) })
          ] })
        ] }),
        /* @__PURE__ */ g.jsx(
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
const kL = w.memo(bL), _L = {
  running: { label: "En cours", icon: XM, color: "text-sky-500", spin: !0 },
  ok: { label: "Terminée", icon: kw, color: "text-emerald-500" },
  error: { label: "Échec", icon: MM, color: "text-destructive" },
  skipped: { label: "Ignorée", icon: NM, color: "text-muted-foreground" },
  interrupted: { label: "Interrompue", icon: hN, color: "text-amber-500" }
};
function SL({ open: e, onClose: t, automationId: r, name: i }) {
  const [s, a] = w.useState(null), [c, u] = w.useState(null), p = w.useCallback(async () => {
    if (r)
      try {
        a(await Sn({ type: "hanode/automations/journal", automation_id: r })), u(null);
      } catch (f) {
        u(Fn(f));
      }
  }, [r]);
  return w.useEffect(() => {
    if (!e) return;
    p();
    const f = setInterval(p, 3e3);
    return () => clearInterval(f);
  }, [e, p]), /* @__PURE__ */ g.jsx(al, { side: !0, open: e, onOpenChange: (f) => !f && t(), title: "Journal", description: `${i} · les 20 dernières exécutions, perdues au redémarrage.`, children: /* @__PURE__ */ g.jsxs("div", { className: "flex flex-col gap-2", children: [
    c && /* @__PURE__ */ g.jsx("p", { className: "text-sm text-destructive", children: c }),
    s && !s.length && /* @__PURE__ */ g.jsx("p", { className: "rounded-md border border-dashed p-4 text-center text-sm text-muted-foreground", children: "Aucune exécution pour l'instant. Le bouton ▶ d'un déclencheur permet d'en lancer une pour tester." }),
    s == null ? void 0 : s.map((f, h) => {
      const { label: m, icon: y, color: v, spin: b } = _L[f.status];
      return /* @__PURE__ */ g.jsxs("div", { className: "flex flex-col gap-1.5 rounded-md border p-3", children: [
        /* @__PURE__ */ g.jsxs("div", { className: "flex items-start gap-2", children: [
          /* @__PURE__ */ g.jsx(y, { className: Fe("mt-0.5 size-4 shrink-0", v, b && "animate-spin") }),
          /* @__PURE__ */ g.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ g.jsx("div", { className: "text-sm font-medium", children: f.trigger }),
            /* @__PURE__ */ g.jsxs("div", { className: "text-xs text-muted-foreground", title: qv(f.t), children: [
              m,
              " · ",
              lm(f.t),
              " · ",
              qv(f.t)
            ] })
          ] })
        ] }),
        f.steps.length > 0 && /* @__PURE__ */ g.jsx("ol", { className: "ml-6 list-decimal text-xs text-muted-foreground", children: f.steps.map((k, S) => /* @__PURE__ */ g.jsx("li", { children: k }, S)) }),
        f.steps.length === 0 && f.status === "ok" && /* @__PURE__ */ g.jsx("p", { className: "ml-6 text-xs text-muted-foreground", children: "Aucune action n'est reliée à ce déclencheur." }),
        f.error && /* @__PURE__ */ g.jsx("p", { className: "ml-6 text-xs text-destructive", children: f.error })
      ] }, `${f.t}-${h}`);
    }),
    /* @__PURE__ */ g.jsxs($e, { variant: "outline", size: "sm", className: "self-start", onClick: p, children: [
      /* @__PURE__ */ g.jsx(v1, {}),
      " Actualiser"
    ] })
  ] }) });
}
const zx = [
  { value: "single", label: "Une seule exécution à la fois", help: "Un déclenchement qui arrive pendant une exécution est ignoré." },
  { value: "restart", label: "Relancer", help: "Un nouveau déclenchement interrompt l'exécution en cours et repart de zéro." },
  { value: "parallel", label: "En parallèle", help: "Les exécutions se chevauchent sans s'attendre." }
], CL = ["W", "kW", "Wh", "kWh", "V", "A", "°C", "°F", "%", "lx", "ppm", "hPa", "m", "km", "km/h", "L", "m³", "€", "ms", "s", "min", "h", "d"];
function EL({
  open: e,
  onClose: t,
  flow: r,
  info: i,
  onChange: s
}) {
  const { platform: a, options: c } = r, u = a === "automation", p = zx.find((v) => v.value === (r.mode ?? "single")), f = (v) => s({ options: { ...c, ...v } }), h = i.device_classes[a], m = (v) => [{ value: "", label: "Aucune" }, ...v.map((b) => ({ value: b, label: b }))], y = a === "sensor" || a === "number";
  return /* @__PURE__ */ g.jsxs(
    al,
    {
      side: !0,
      open: e,
      onOpenChange: (v) => !v && t(),
      title: u ? "Réglages de l'automatisation" : "Réglages de l'entité",
      description: `${im(a).label} · enregistrez pour appliquer.`,
      children: [
        /* @__PURE__ */ g.jsx(Ht, { label: "Nom", children: /* @__PURE__ */ g.jsx(Rt, { value: r.name, onChange: (v) => s({ name: v.target.value }) }) }),
        u && /* @__PURE__ */ g.jsx(Ht, { label: "Si elle se déclenche pendant qu'elle s'exécute", help: p.help, children: /* @__PURE__ */ g.jsx(Qo, { value: p.value, onChange: (v) => s({ mode: v }), options: zx }) }),
        !u && /* @__PURE__ */ g.jsx(Ht, { label: "Icône", help: "Nom Material Design, ex. mdi:flash", children: /* @__PURE__ */ g.jsx(Rt, { value: c.icon ?? "", placeholder: "mdi:…", onChange: (v) => f({ icon: v.target.value }) }) }),
        h && /* @__PURE__ */ g.jsx(Ht, { label: "Classe d'appareil", children: /* @__PURE__ */ g.jsx(Qo, { value: c.device_class ?? "", onChange: (v) => f({ device_class: v || null }), options: m(h) }) }),
        y && /* @__PURE__ */ g.jsxs(Ht, { label: "Unité", children: [
          /* @__PURE__ */ g.jsx(Rt, { list: "hanode-units", value: c.unit_of_measurement ?? "", onChange: (v) => f({ unit_of_measurement: v.target.value }) }),
          /* @__PURE__ */ g.jsx("datalist", { id: "hanode-units", children: CL.map((v) => /* @__PURE__ */ g.jsx("option", { value: v }, v)) })
        ] }),
        a === "sensor" && /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
          /* @__PURE__ */ g.jsx(Ht, { label: "Classe d'état", help: "« measurement » ou « total » activent les statistiques long terme.", children: /* @__PURE__ */ g.jsx(Qo, { value: c.state_class ?? "", onChange: (v) => f({ state_class: v || null }), options: m(i.state_classes) }) }),
          /* @__PURE__ */ g.jsx(Ht, { label: "Décimales affichées", children: /* @__PURE__ */ g.jsx(Nr, { value: c.precision, onChange: (v) => f({ precision: v === null ? null : Math.max(0, Math.min(10, Math.round(v))) }) }) })
        ] }),
        a === "number" && /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
          /* @__PURE__ */ g.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
            /* @__PURE__ */ g.jsx(Ht, { label: "Minimum", children: /* @__PURE__ */ g.jsx(Nr, { value: c.min, placeholder: "0", onChange: (v) => f({ min: v }) }) }),
            /* @__PURE__ */ g.jsx(Ht, { label: "Maximum", children: /* @__PURE__ */ g.jsx(Nr, { value: c.max, placeholder: "100", onChange: (v) => f({ max: v }) }) }),
            /* @__PURE__ */ g.jsx(Ht, { label: "Pas", children: /* @__PURE__ */ g.jsx(Nr, { value: c.step, placeholder: "1", onChange: (v) => f({ step: v }) }) })
          ] }),
          /* @__PURE__ */ g.jsx(Ht, { label: "Affichage", children: /* @__PURE__ */ g.jsx(
            Qo,
            {
              value: c.mode ?? "auto",
              onChange: (v) => f({ mode: v }),
              options: [
                { value: "auto", label: "Automatique" },
                { value: "box", label: "Champ de saisie" },
                { value: "slider", label: "Curseur" }
              ]
            }
          ) })
        ] }),
        a === "select" && /* @__PURE__ */ g.jsx(Ht, { label: "Options", help: "Une option par ligne.", children: /* @__PURE__ */ g.jsx(
          LS,
          {
            className: "min-h-32",
            value: (c.options ?? []).join(`
`),
            onChange: (v) => f({ options: v.target.value.split(`
`) })
          }
        ) }),
        a === "text" && /* @__PURE__ */ g.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
          /* @__PURE__ */ g.jsx(Ht, { label: "Longueur min.", children: /* @__PURE__ */ g.jsx(Nr, { value: c.min_length, placeholder: "0", onChange: (v) => f({ min_length: v }) }) }),
          /* @__PURE__ */ g.jsx(Ht, { label: "Longueur max.", children: /* @__PURE__ */ g.jsx(Nr, { value: c.max_length, placeholder: "255", onChange: (v) => f({ max_length: v }) }) })
        ] }),
        !u && /* @__PURE__ */ g.jsx(Ht, { label: "Intervalle de recalcul (s)", help: "Pour les nœuds liés au temps (intégrale, fenêtre glissante…).", children: /* @__PURE__ */ g.jsx(Nr, { value: c.update_interval, placeholder: "10", onChange: (v) => f({ update_interval: v }) }) }),
        /* @__PURE__ */ g.jsx($e, { className: "mt-auto", onClick: t, children: "Fermer" })
      ]
    }
  );
}
const ML = { hanode: tL, comment: kL }, JS = (e, t = {}) => e === "comment" ? { type: "comment", width: t.width ?? Ax.width, height: t.height ?? Ax.height } : { type: "hanode" }, NL = { removable: gL }, Ap = (e) => e.nodes.map((t) => ({
  id: t.id,
  ...JS(t.type, t.config),
  position: t.position,
  data: { type: t.type, config: t.config }
})), PL = (e, t) => ({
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
}), qm = (e) => JSON.stringify([e.name, e.options, e.graph, e.mode ?? null]);
function RL(e) {
  const t = new Set(Object.values(e ?? {}).map((r) => r.unit));
  return t.size === 1 ? [...t][0] ?? void 0 : void 0;
}
let zp = null;
function jL(e, t, r, i) {
  var a, c;
  const s = t.find((u) => u.id === r);
  return ((c = (a = e[(s == null ? void 0 : s.data.type) ?? ""]) == null ? void 0 : a.outputs.find((u) => u.id === i)) == null ? void 0 : c.type) ?? "any";
}
function IL(e) {
  var Wr, Ur;
  const { info: t, flow: r, dirty: i, saving: s, onChange: a, onSave: c, narrow: u } = e, p = w.useMemo(() => Object.fromEntries(t.catalog.nodes.map((fe) => [fe.type, fe])), [t]), f = w.useMemo(
    () => t.catalog.nodes.filter((fe) => !fe.platforms || fe.platforms.includes(r.platform)),
    [t, r.platform]
  ), [h, m, y] = vI(Ap(r.graph)), [v, b, k] = xI(r.graph.edges), { screenToFlowPosition: S, getInternalNode: C, fitView: N } = Co(), E = w.useRef(null), [M, D] = w.useState(!1), [R, z] = w.useState(!1), [L, H] = w.useState(!1), X = r.platform === "automation", [U, Q] = w.useState(null), [Y, I] = w.useState(null), [W, V] = w.useState(null), F = w.useMemo(() => PL(h, v), [h, v]), j = JSON.stringify(F);
  w.useEffect(() => {
    j !== JSON.stringify(r.graph) && a({ ...r, graph: F });
  }, [j]);
  const $ = w.useRef(r);
  $.current = { ...r, graph: F };
  const O = w.useCallback(async () => {
    const { id: fe, platform: xe, options: we, graph: Pe } = $.current;
    try {
      I(await Sn({ type: "hanode/preview", flow: { id: fe ?? null, platform: xe, options: we, graph: Pe } })), V(null);
    } catch (ze) {
      I(null), V(Fn(ze));
    }
  }, []), T = JSON.stringify([
    F.nodes.filter((fe) => fe.type !== "comment").map((fe) => [fe.id, fe.type, fe.config]),
    F.edges,
    r.options,
    e.sharedVersion
  ]);
  w.useEffect(() => {
    const fe = setTimeout(O, 200);
    return () => clearTimeout(fe);
  }, [T]), w.useEffect(() => {
    const fe = setInterval(() => document.visibilityState === "visible" && O(), 2e3);
    return () => clearInterval(fe);
  }, []);
  const A = cL(() => $.current, T, e.sharedVersion), ee = A.frame, ie = w.useMemo(
    () => A.active ? ee && { ...ee, action_error: null } : Y,
    [A.active, ee, Y]
  ), te = h.find((fe) => fe.selected && fe.data.type !== "output"), J = (Wr = p[(te == null ? void 0 : te.data.type) ?? ""]) == null ? void 0 : Wr.outputs.find((fe) => fe.kind === "value"), le = te && J ? {
    label: `${p[te.data.type].label} (${J.label.toLowerCase()})`,
    key: `${te.id}.${J.id}`,
    // Seule la lecture d'une entité a une unité connue.
    unit: te.data.type === "entity" ? ((Ur = ee == null ? void 0 : ee.states[te.data.config.entity_id]) == null ? void 0 : Ur.unit) ?? void 0 : void 0,
    pick: (fe) => {
      var xe;
      return (xe = fe.outputs[te.id]) == null ? void 0 : xe[J.id];
    }
  } : {
    label: "Résultat",
    key: "result",
    // À défaut d'unité réglée, celle commune à toutes les entrées.
    unit: r.options.unit_of_measurement || RL(ee == null ? void 0 : ee.states),
    pick: (fe) => {
      var xe;
      return (xe = fe.result) == null ? void 0 : xe.value;
    }
  }, q = w.useRef({ past: [], future: [], current: j }), [, oe] = w.useState(0);
  w.useEffect(() => {
    const fe = setTimeout(() => {
      const xe = q.current;
      xe.current !== j && (xe.past = [...xe.past.slice(-99), xe.current], xe.future = [], xe.current = j, oe((we) => we + 1));
    }, 350);
    return () => clearTimeout(fe);
  }, [j]);
  const K = w.useCallback((fe) => {
    const xe = q.current, Pe = (fe === "undo" ? xe.past : xe.future).pop();
    if (Pe === void 0) return;
    (fe === "undo" ? xe.future : xe.past).push(xe.current), xe.current = Pe;
    const ze = JSON.parse(Pe);
    m(Ap(ze)), b(ze.edges), oe((Ue) => Ue + 1);
  }, []), de = () => {
    const fe = E.current.getBoundingClientRect();
    return S({ x: fe.x + fe.width / 2, y: fe.y + fe.height / 2 });
  }, ue = (fe, xe, we) => {
    var on, jt, Yt, wi;
    const Pe = p[fe];
    if (fe === "output" && h.some((gt) => gt.data.type === "output")) return;
    const ze = xe ?? de(), Ue = xe ? 0 : h.length % 6 * 24, nn = {
      id: Un(),
      ...JS(fe),
      position: { x: ze.x - (xe ? 0 : 128) + Ue, y: ze.y - (xe ? 20 : 80) + Ue },
      data: { type: fe, config: qS(Pe) },
      selected: !0
    };
    if (m((gt) => [...gt.map((Yr) => ({ ...Yr, selected: !1 })), nn]), !we) return;
    const yn = h.find((gt) => gt.id === we.node), rn = we.handle === "exec" || ((jt = (on = p[(yn == null ? void 0 : yn.data.type) ?? ""]) == null ? void 0 : on.outputs.find((gt) => gt.id === we.handle)) == null ? void 0 : jt.kind) === "exec", In = we.side === "source" ? ((Yt = Pe.inputs.find((gt) => gt.kind === "exec" === rn)) == null ? void 0 : Yt.id) ?? (!rn && Pe.variadic ? "in0" : void 0) : (wi = Pe.outputs.find((gt) => gt.kind === "exec" === rn)) == null ? void 0 : wi.id;
    In && se(
      we.side === "source" ? { source: we.node, sourceHandle: we.handle, target: nn.id, targetHandle: In } : { source: nn.id, sourceHandle: In, target: we.node, targetHandle: we.handle },
      rn
    );
  }, ce = (fe, xe) => {
    var we, Pe, ze;
    return ((ze = (Pe = p[((we = h.find((Ue) => Ue.id === fe)) == null ? void 0 : we.data.type) ?? ""]) == null ? void 0 : Pe.outputs.find((Ue) => Ue.id === xe)) == null ? void 0 : ze.kind) === "exec";
  }, se = (fe, xe = ce(fe.source, fe.sourceHandle)) => b(
    (we) => E2(
      { ...fe, id: Un() },
      // Une entrée de valeur n'accepte qu'un lien : le nouveau remplace l'ancien.
      xe ? we : we.filter((Pe) => !(Pe.target === fe.target && Pe.targetHandle === fe.targetHandle))
    )
  ), ve = (fe) => {
    var In, on;
    const { source: xe, target: we, sourceHandle: Pe, targetHandle: ze } = fe;
    if (!xe || !we || !Pe || !ze || xe === we) return !1;
    const Ue = p[((In = h.find((jt) => jt.id === we)) == null ? void 0 : In.data.type) ?? ""], nn = ((on = Ue == null ? void 0 : Ue.inputs.find((jt) => jt.id === ze)) == null ? void 0 : on.kind) === "exec";
    if (!!ce(xe, Pe) !== nn) return !1;
    const yn = [we], rn = /* @__PURE__ */ new Set();
    for (; yn.length; ) {
      const jt = yn.pop();
      if (jt === xe) return !1;
      rn.has(jt) || (rn.add(jt), v.filter((Yt) => Yt.source === jt).forEach((Yt) => yn.push(Yt.target)));
    }
    return !0;
  }, Ee = w.useRef(null), Ie = (fe, xe) => {
    Ee.current && (Ee.current.done = !0), b((we) => we.filter((Pe) => Pe.id !== fe.id)), se(xe);
  }, Je = (fe, xe) => {
    Ee.current && !Ee.current.done && b((we) => we.filter((Pe) => Pe.id !== xe.id)), Ee.current = null;
  }, Xe = (fe, xe) => {
    if (Ee.current || xe.isValid || xe.toNode || !xe.fromNode || !xe.fromHandle) return;
    const we = "changedTouches" in fe ? fe.changedTouches[0] : fe;
    Q({
      position: S({ x: we.clientX, y: we.clientY }),
      from: { node: xe.fromNode.id, handle: xe.fromHandle.id, side: xe.fromHandle.type }
    });
  }, rt = (fe) => {
    const xe = F.nodes.filter((Pe) => fe.includes(Pe.id) && Pe.type !== "output"), we = new Set(xe.map((Pe) => Pe.id));
    return structuredClone({ nodes: xe, edges: F.edges.filter((Pe) => we.has(Pe.source) && we.has(Pe.target)) });
  }, qe = (fe) => {
    const xe = fe.nodes.filter((ze) => f.some((Ue) => Ue.type === ze.type)), we = new Map(xe.map((ze) => [ze.id, Un()])), Pe = xe.map((ze) => ({
      ...structuredClone(ze),
      id: we.get(ze.id),
      position: { x: ze.position.x + 32, y: ze.position.y + 32 }
    }));
    m((ze) => [
      ...ze.map((Ue) => ({ ...Ue, selected: !1 })),
      ...Ap({ nodes: Pe }).map((Ue) => ({ ...Ue, selected: !0 }))
    ]), b((ze) => [
      ...ze,
      ...fe.edges.filter((Ue) => we.has(Ue.source) && we.has(Ue.target)).map((Ue) => ({ ...Ue, id: Un(), source: we.get(Ue.source), target: we.get(Ue.target) }))
    ]);
  }, St = () => {
    const fe = h.filter((we) => we.data.type !== "comment").map((we) => {
      const Pe = C(we.id), ze = Pe == null ? void 0 : Pe.internals.handleBounds, Ue = [...(ze == null ? void 0 : ze.source) ?? [], ...(ze == null ? void 0 : ze.target) ?? []];
      return {
        id: we.id,
        ...we.position,
        width: (Pe == null ? void 0 : Pe.measured.width) ?? 256,
        height: (Pe == null ? void 0 : Pe.measured.height) ?? 150,
        ports: Object.fromEntries(Ue.map((nn) => [nn.id, nn.y]))
      };
    }), xe = wL(fe, F.edges);
    m((we) => we.map((Pe) => ({ ...Pe, position: xe[Pe.id] ?? Pe.position }))), setTimeout(() => N({ maxZoom: 1, padding: 0.2, duration: 300 }), 50);
  }, en = () => h.filter((fe) => fe.selected).map((fe) => fe.id), tn = w.useRef(() => {
  });
  tn.current = (fe) => {
    const xe = fe.ctrlKey || fe.metaKey, we = fe.key.toLowerCase();
    if (xe && we === "s") {
      fe.preventDefault(), i && c();
      return;
    }
    const Pe = fe.target;
    if (!Pe.closest("input, textarea, select, [role=dialog], [role=menu], [role=listbox]")) {
      if (xe && we === "z") K(fe.shiftKey ? "redo" : "undo");
      else if (xe && we === "y") K("redo");
      else if (xe && we === "c") zp = rt(en());
      else if (xe && we === "v" && zp) qe(zp);
      else if (xe && we === "d") qe(rt(en()));
      else if (fe.key === "Tab" && Pe === document.body) Q({});
      else return;
      fe.preventDefault();
    }
  }, w.useEffect(() => {
    const fe = (xe) => tn.current(xe);
    return window.addEventListener("keydown", fe), () => window.removeEventListener("keydown", fe);
  }, []);
  const At = (fe, xe, we) => {
    var ze;
    if (!((ze = E.current) != null && ze.contains(document.elementFromPoint(xe, we)))) return;
    const Pe = S({ x: xe, y: we });
    ue(fe, { x: Pe.x - 128, y: Pe.y - 20 });
  }, Vt = w.useCallback((fe) => qe(rt([fe])), [j]), zt = r.platform === "sensor" || r.platform === "number" ? r.options.unit_of_measurement : null, Bt = X && !!r.id && !i, Vr = w.useMemo(
    () => ({
      defs: p,
      preview: ie,
      duplicate: Vt,
      unit: zt,
      shared: e.shared,
      setShared: e.onShared,
      run: X ? { available: Bt, trigger: e.onRun } : void 0
    }),
    [p, ie, Vt, zt, e.shared, X, Bt]
  ), Rn = w.useMemo(
    () => v.map((fe) => {
      const xe = jL(p, h, fe.source, fe.sourceHandle);
      return { ...fe, type: "removable", animated: xe === "exec", style: { stroke: kk[xe] } };
    }),
    [v, p, h.map((fe) => fe.id).join()]
  ), hr = Mn((fe) => {
    var xe;
    return !!((xe = fe.themes) != null && xe.darkMode);
  }), Ro = Mn((fe) => r.entity_id ? fe.states[r.entity_id] : void 0), xi = im(r.platform).icon, jo = w.useRef(null), [mr, jn] = w.useState(null), Br = W ?? (Y == null ? void 0 : Y.action_error);
  return /* @__PURE__ */ g.jsx(Xm.Provider, { value: Vr, children: /* @__PURE__ */ g.jsxs(US.Provider, { value: A.active ? (ee == null ? void 0 : ee.states) ?? {} : null, children: [
    /* @__PURE__ */ g.jsxs("div", { className: "flex h-full min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ g.jsxs("header", { className: "flex h-14 shrink-0 items-center gap-2 border-b px-2 sm:px-3", children: [
        u && /* @__PURE__ */ g.jsx($e, { variant: "ghost", size: "icon", onClick: e.onMenu, title: "Menu Home Assistant", children: /* @__PURE__ */ g.jsx(Jw, {}) }),
        /* @__PURE__ */ g.jsx($e, { variant: "ghost", size: "icon", onClick: e.onToggleList, title: X ? "Liste des automatisations" : "Liste des entités", children: /* @__PURE__ */ g.jsx(QM, {}) }),
        /* @__PURE__ */ g.jsx(xi, { className: "hidden size-4 shrink-0 text-muted-foreground sm:block" }),
        /* @__PURE__ */ g.jsx(
          Rt,
          {
            className: "h-8 w-32 min-w-0 shrink border-transparent px-2 text-base font-semibold shadow-none hover:border-input sm:w-64",
            value: r.name,
            onChange: (fe) => a({ ...r, name: fe.target.value })
          }
        ),
        /* @__PURE__ */ g.jsx("div", { className: "hidden min-w-0 items-center gap-2 lg:flex", children: X ? r.id ? /* @__PURE__ */ g.jsx("span", { className: "truncate text-sm text-muted-foreground", children: r.enabled === !1 ? "Désactivée" : r.last_triggered ? `Dernière exécution ${lm(r.last_triggered)}` : "Aucune exécution" }) : /* @__PURE__ */ g.jsx(Ca, { children: "brouillon" }) : r.entity_id ? /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
          /* @__PURE__ */ g.jsx(Ca, { className: "truncate font-mono", children: r.entity_id }),
          /* @__PURE__ */ g.jsx("span", { className: "truncate text-sm text-muted-foreground", children: Ro ? Ka(Ro.state, Ro.attributes.unit_of_measurement) : "désactivée" })
        ] }) : /* @__PURE__ */ g.jsx(Ca, { children: "brouillon" }) }),
        /* @__PURE__ */ g.jsxs("div", { className: "ml-auto flex items-center gap-1", children: [
          /* @__PURE__ */ g.jsx(ti, { label: "Annuler (Ctrl+Z)", children: /* @__PURE__ */ g.jsx($e, { variant: "ghost", size: "icon", className: "hidden sm:inline-flex", disabled: !q.current.past.length, onClick: () => K("undo"), children: /* @__PURE__ */ g.jsx(MN, {}) }) }),
          /* @__PURE__ */ g.jsx(ti, { label: "Rétablir (Ctrl+Y)", children: /* @__PURE__ */ g.jsx($e, { variant: "ghost", size: "icon", className: "hidden sm:inline-flex", disabled: !q.current.future.length, onClick: () => K("redo"), children: /* @__PURE__ */ g.jsx(oN, {}) }) }),
          X && r.id && /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
            /* @__PURE__ */ g.jsx(ti, { label: r.enabled === !1 ? "Activer l'automatisation" : "Désactiver l'automatisation", children: /* @__PURE__ */ g.jsx("span", { className: "mr-1 flex items-center", children: /* @__PURE__ */ g.jsx($S, { "aria-label": "Activée", checked: r.enabled !== !1, onCheckedChange: e.onEnable }) }) }),
            /* @__PURE__ */ g.jsxs($e, { variant: "outline", size: "sm", onClick: () => z(!0), children: [
              /* @__PURE__ */ g.jsx(lN, {}),
              /* @__PURE__ */ g.jsx("span", { className: "hidden md:inline", children: "Journal" })
            ] })
          ] }),
          /* @__PURE__ */ g.jsxs($e, { variant: "outline", size: "sm", onClick: () => D(!0), children: [
            /* @__PURE__ */ g.jsx(cN, {}),
            /* @__PURE__ */ g.jsx("span", { className: "hidden md:inline", children: "Réglages" })
          ] }),
          /* @__PURE__ */ g.jsxs(D8, { children: [
            /* @__PURE__ */ g.jsx(A8, { asChild: !0, children: /* @__PURE__ */ g.jsx($e, { variant: "ghost", size: "icon", children: /* @__PURE__ */ g.jsx(DM, {}) }) }),
            /* @__PURE__ */ g.jsxs(z8, { children: [
              /* @__PURE__ */ g.jsxs(ya, { onSelect: e.onDuplicate, children: [
                /* @__PURE__ */ g.jsx(Rh, {}),
                " ",
                X ? "Dupliquer l'automatisation" : "Dupliquer l'entité"
              ] }),
              /* @__PURE__ */ g.jsxs(ya, { onSelect: () => XT(r.name, { name: r.name, platform: r.platform, options: r.options, mode: r.mode, graph: F }), children: [
                /* @__PURE__ */ g.jsx(TM, {}),
                " Exporter en JSON"
              ] }),
              /* @__PURE__ */ g.jsxs(ya, { onSelect: () => {
                var fe;
                return (fe = jo.current) == null ? void 0 : fe.click();
              }, children: [
                /* @__PURE__ */ g.jsx(NN, {}),
                " Importer un JSON"
              ] }),
              !X && /* @__PURE__ */ g.jsxs(ya, { disabled: !r.id, onSelect: () => jn("reset"), children: [
                /* @__PURE__ */ g.jsx(v1, {}),
                " Vider la mémoire"
              ] }),
              /* @__PURE__ */ g.jsxs(ya, { className: "text-destructive", onSelect: () => jn("delete"), children: [
                /* @__PURE__ */ g.jsx(SN, {}),
                " Supprimer"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ g.jsxs($e, { size: "sm", disabled: !i || s, onClick: c, title: "Ctrl+S", children: [
            /* @__PURE__ */ g.jsx(sN, {}),
            /* @__PURE__ */ g.jsx("span", { className: "hidden sm:inline", children: s ? "Enregistrement…" : r.id ? "Enregistrer" : "Créer" })
          ] })
        ] }),
        /* @__PURE__ */ g.jsx(
          "input",
          {
            ref: jo,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            onChange: async (fe) => {
              var we;
              const xe = (we = fe.target.files) == null ? void 0 : we[0];
              fe.target.value = "", xe && e.onImport(await xe.text());
            }
          }
        )
      ] }),
      /* @__PURE__ */ g.jsxs("div", { className: "flex min-h-0 flex-1", children: [
        /* @__PURE__ */ g.jsx(hL, { info: t, nodes: f, onAdd: (fe) => ue(fe), onDrop: At, className: Fe("hidden md:flex", L && "flex") }),
        /* @__PURE__ */ g.jsxs("div", { ref: E, className: "relative min-w-0 flex-1", children: [
          /* @__PURE__ */ g.jsxs(
            hI,
            {
              nodes: h,
              edges: Rn,
              nodeTypes: ML,
              onNodesChange: y,
              onEdgesChange: k,
              onConnect: (fe) => se(fe),
              onConnectEnd: Xe,
              edgeTypes: NL,
              onReconnect: Ie,
              reconnectRadius: 22,
              onReconnectStart: () => Ee.current = { done: !1 },
              onReconnectEnd: Je,
              isValidConnection: ve,
              fitView: !0,
              fitViewOptions: { maxZoom: 1, padding: 0.2 },
              deleteKeyCode: ["Backspace", "Delete"],
              colorMode: hr ? "dark" : "light",
              minZoom: 0.2,
              maxZoom: 1.75,
              children: [
                /* @__PURE__ */ g.jsx(SI, { variant: jr.Dots, gap: 20, size: 1.5, color: "hsl(var(--dot))" }),
                /* @__PURE__ */ g.jsx(jI, { showInteractive: !1 }),
                !u && !A.active && /* @__PURE__ */ g.jsx(UI, { pannable: !0, zoomable: !0, nodeColor: (fe) => {
                  var xe;
                  return sm[(xe = p[fe.data.type]) == null ? void 0 : xe.category] ?? "#888";
                } })
              ]
            }
          ),
          /* @__PURE__ */ g.jsxs("div", { className: "absolute left-3 top-3 flex gap-2", children: [
            /* @__PURE__ */ g.jsxs($e, { variant: "outline", size: "sm", onClick: () => Q({}), children: [
              /* @__PURE__ */ g.jsx(mi, {}),
              " Nœud"
            ] }),
            /* @__PURE__ */ g.jsx($e, { variant: "outline", size: "sm", className: "md:hidden", onClick: () => H((fe) => !fe), children: "Palette" }),
            /* @__PURE__ */ g.jsxs(
              $e,
              {
                variant: A.active ? "default" : "outline",
                size: "sm",
                "aria-pressed": A.active,
                onClick: A.active ? A.close : A.open,
                children: [
                  /* @__PURE__ */ g.jsx(g1, {}),
                  " ",
                  /* @__PURE__ */ g.jsx("span", { className: "hidden sm:inline", children: "Historique" })
                ]
              }
            ),
            /* @__PURE__ */ g.jsxs($e, { variant: "outline", size: "sm", title: "Ranger les nœuds automatiquement", onClick: St, children: [
              /* @__PURE__ */ g.jsx(BM, {}),
              " ",
              /* @__PURE__ */ g.jsx("span", { className: "hidden sm:inline", children: "Ranger" })
            ] })
          ] }),
          A.active && /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
            /* @__PURE__ */ g.jsx("div", { className: "pointer-events-none absolute inset-0 border-2 border-amber-500" }),
            /* @__PURE__ */ g.jsxs("div", { className: "pointer-events-none absolute right-3 top-14 rounded-md sm:top-3 bg-amber-500 px-2 py-1 text-xs font-medium text-black", children: [
              "Passé · ",
              ZS((ee == null ? void 0 : ee.t) ?? A.cursor)
            ] })
          ] }),
          Br && /* @__PURE__ */ g.jsx("div", { className: "absolute bottom-3 left-1/2 max-w-[80%] -translate-x-1/2 rounded-md border border-destructive bg-card px-3 py-2 text-xs text-destructive shadow-md", children: Br })
        ] })
      ] }),
      A.active && /* @__PURE__ */ g.jsx(uL, { timeline: A, series: le })
    ] }),
    /* @__PURE__ */ g.jsx(
      mL,
      {
        open: U !== null,
        onClose: () => Q(null),
        info: t,
        nodes: f,
        onAdd: (fe) => {
          ue(fe, U == null ? void 0 : U.position, U == null ? void 0 : U.from), Q(null);
        }
      }
    ),
    /* @__PURE__ */ g.jsx(SL, { open: R, onClose: () => z(!1), automationId: r.id, name: r.name }),
    /* @__PURE__ */ g.jsx(EL, { open: M, onClose: () => D(!1), flow: r, info: t, onChange: (fe) => a({ ...r, graph: F, ...fe }) }),
    /* @__PURE__ */ g.jsx(
      al,
      {
        open: mr !== null,
        onOpenChange: (fe) => !fe && jn(null),
        title: mr === "delete" ? `Supprimer « ${r.name} » ?` : "Vider la mémoire ?",
        description: mr === "delete" ? X ? "L'automatisation et son graphe seront définitivement supprimés." : "L'entité et son graphe seront définitivement supprimés." : "Intégrales, compteurs et valeurs mémorisées repartiront de zéro.",
        children: /* @__PURE__ */ g.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ g.jsx($e, { variant: "outline", onClick: () => jn(null), children: "Annuler" }),
          /* @__PURE__ */ g.jsx(
            $e,
            {
              variant: "destructive",
              onClick: () => {
                (mr === "delete" ? e.onDelete : e.onReset)(), jn(null);
              },
              children: mr === "delete" ? "Supprimer" : "Vider"
            }
          )
        ] })
      }
    )
  ] }) });
}
function TL(e) {
  return /* @__PURE__ */ g.jsx(J2, { children: /* @__PURE__ */ g.jsx(IL, { ...e }) });
}
const ss = (e, t, r, i) => ({ id: e, type: t, position: { x: r, y: i }, config: {} }), Ch = (e, t, r, i) => ({
  id: Un(),
  source: e,
  sourceHandle: t,
  target: r,
  targetHandle: i
});
function DL(e) {
  const t = ss("output", "output", 420, 80), r = (a, c) => {
    const u = ss(Un(), a, 40, c), p = ss(Un(), "call_service", 420, c);
    return { nodes: [u, p], edges: [Ch(u.id, "exec", p.id, "exec")] };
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
      const a = ss(Un(), "entity", 40, 80);
      return { nodes: [a, t], edges: [Ch(a.id, "value", "output", "value")] };
    }
  }
}
function AL() {
  const e = ss(Un(), "when_state", 40, 80), t = ss(Un(), "call_service", 460, 80);
  return { nodes: [e, t], edges: [Ch(e.id, "exec", t.id, "exec")] };
}
const zL = [
  { id: "entities", label: "Entités" },
  { id: "automations", label: "Automatisations" }
], eC = (e) => e.platform === "automation", as = (e) => eC(e) ? "automations" : "entities", OL = (e) => ({ key: e.id, flow: e, saved: qm(e) }), Eh = (e) => e.saved !== qm(e.flow);
function LL({
  tab: e,
  open: t,
  onClose: r,
  onCreate: i
}) {
  return /* @__PURE__ */ g.jsx(
    al,
    {
      open: t,
      onOpenChange: (s) => !s && r(),
      title: e === "automations" ? "Nouvelle automatisation" : "Nouvelle entité",
      description: e === "automations" ? "Des déclencheurs, des conditions et des actions, dans un graphe." : "Chaque entité possède son propre graphe.",
      children: /* @__PURE__ */ g.jsx($L, { automation: e === "automations", onCreate: i })
    }
  );
}
function $L({ automation: e, onCreate: t }) {
  const [r, i] = w.useState(""), [s, a] = w.useState("sensor");
  return /* @__PURE__ */ g.jsxs(
    "form",
    {
      className: "flex flex-col gap-4",
      onSubmit: (c) => {
        c.preventDefault(), r.trim() && t(r.trim(), e ? "automation" : s);
      },
      children: [
        /* @__PURE__ */ g.jsx(Ht, { label: "Nom", children: /* @__PURE__ */ g.jsx(
          Rt,
          {
            autoFocus: !0,
            value: r,
            onChange: (c) => i(c.target.value),
            placeholder: e ? "Chauffe-eau au soleil" : "Puissance totale"
          }
        ) }),
        !e && /* @__PURE__ */ g.jsx("div", { className: "grid grid-cols-1 gap-2 sm:grid-cols-2", children: Object.keys(bs).map((c) => {
          const { label: u, description: p, icon: f } = bs[c];
          return /* @__PURE__ */ g.jsxs(
            "button",
            {
              type: "button",
              onClick: () => a(c),
              className: Fe(
                "flex items-start gap-3 rounded-lg border p-3 text-left transition-colors hover:bg-accent",
                s === c && "border-primary ring-1 ring-primary"
              ),
              children: [
                /* @__PURE__ */ g.jsx(f, { className: "mt-0.5 size-4 shrink-0" }),
                /* @__PURE__ */ g.jsxs("span", { className: "flex flex-col gap-0.5", children: [
                  /* @__PURE__ */ g.jsx("span", { className: "text-sm font-medium", children: u }),
                  /* @__PURE__ */ g.jsx("span", { className: "text-xs text-muted-foreground", children: p })
                ] })
              ]
            },
            c
          );
        }) }),
        /* @__PURE__ */ g.jsx($e, { type: "submit", disabled: !r.trim(), children: "Continuer" })
      ]
    }
  );
}
function FL({ tab: e, onTab: t, drafts: r }) {
  return /* @__PURE__ */ g.jsx("div", { role: "tablist", className: "grid grid-cols-2 gap-1 border-b p-2", children: zL.map(({ id: i, label: s }) => {
    const a = r.filter((c) => as(c.flow) === i).length;
    return /* @__PURE__ */ g.jsxs(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": e === i,
        onClick: () => t(i),
        className: Fe(
          "flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium transition-colors",
          e === i ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-accent/50"
        ),
        children: [
          s,
          /* @__PURE__ */ g.jsx("span", { className: "text-[11px] font-normal text-muted-foreground", children: a })
        ]
      },
      i
    );
  }) });
}
function HL({
  tab: e,
  onTab: t,
  drafts: r,
  selected: i,
  onSelect: s,
  onCreate: a,
  className: c,
  narrow: u,
  onMenu: p
}) {
  const [f, h] = w.useState(""), m = Mn((b) => b.states), y = r.filter((b) => as(b.flow) === e).filter((b) => `${b.flow.name} ${b.flow.entity_id ?? ""}`.toLowerCase().includes(f.toLowerCase())).sort((b, k) => b.flow.name.localeCompare(k.flow.name)), v = (b, k, S) => {
    const C = k;
    return /* @__PURE__ */ g.jsxs(
      "button",
      {
        type: "button",
        onClick: () => s(b.key),
        className: Fe(
          "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-accent",
          b.key === i && "bg-accent font-medium"
        ),
        children: [
          /* @__PURE__ */ g.jsx(C, { className: "size-4 shrink-0 text-muted-foreground" }),
          /* @__PURE__ */ g.jsx("span", { className: "min-w-0 flex-1 truncate", children: b.flow.name }),
          b.flow.id ? Eh(b) ? /* @__PURE__ */ g.jsx("span", { className: "size-2 shrink-0 rounded-full bg-amber-500", title: "Modifications non enregistrées" }) : S : /* @__PURE__ */ g.jsx(Ca, { children: "brouillon" })
        ]
      },
      b.key
    );
  };
  return /* @__PURE__ */ g.jsxs("nav", { className: Fe("flex w-72 shrink-0 flex-col border-r bg-card", c), children: [
    /* @__PURE__ */ g.jsxs("div", { className: "flex h-14 shrink-0 items-center gap-2 border-b px-3", children: [
      u && /* @__PURE__ */ g.jsx($e, { variant: "ghost", size: "icon", onClick: p, title: "Menu Home Assistant", children: /* @__PURE__ */ g.jsx(Jw, {}) }),
      /* @__PURE__ */ g.jsx(eb, { className: "size-5" }),
      /* @__PURE__ */ g.jsx("span", { className: "font-semibold", children: "HANode" }),
      /* @__PURE__ */ g.jsxs($e, { size: "sm", className: "ml-auto", onClick: a, children: [
        /* @__PURE__ */ g.jsx(mi, {}),
        " ",
        e === "automations" ? "Automatisation" : "Entité"
      ] })
    ] }),
    /* @__PURE__ */ g.jsx(FL, { tab: e, onTab: t, drafts: r }),
    /* @__PURE__ */ g.jsxs("div", { className: "relative p-2", children: [
      /* @__PURE__ */ g.jsx(jh, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
      /* @__PURE__ */ g.jsx(Rt, { className: "h-8 pl-8 text-xs", placeholder: "Filtrer…", value: f, onChange: (b) => h(b.target.value) })
    ] }),
    /* @__PURE__ */ g.jsxs("div", { className: "flex-1 overflow-y-auto px-2 pb-2", children: [
      e === "automations" ? y.map(
        (b) => v(
          b,
          bk.icon,
          b.flow.enabled === !1 ? /* @__PURE__ */ g.jsx(Ca, { children: "désactivée" }) : b.flow.last_triggered && /* @__PURE__ */ g.jsx("span", { className: "max-w-28 truncate text-xs text-muted-foreground", children: lm(b.flow.last_triggered) })
        )
      ) : Object.keys(bs).map((b) => {
        const k = y.filter((N) => N.flow.platform === b);
        if (!k.length) return null;
        const { label: S, icon: C } = bs[b];
        return /* @__PURE__ */ g.jsxs("div", { className: "mb-3", children: [
          /* @__PURE__ */ g.jsx("div", { className: "px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: S }),
          k.map((N) => {
            const E = N.flow.entity_id ? m[N.flow.entity_id] : void 0;
            return v(
              N,
              C,
              b !== "button" && /* @__PURE__ */ g.jsx("span", { className: "max-w-28 truncate text-xs text-muted-foreground", children: E ? Ka(E.state, E.attributes.unit_of_measurement) : "" })
            );
          })
        ] }, b);
      }),
      !y.length && /* @__PURE__ */ g.jsx("p", { className: "px-2 py-4 text-center text-xs text-muted-foreground", children: e === "automations" ? "Aucune automatisation pour l'instant." : "Aucune entité pour l'instant." })
    ] })
  ] });
}
function VL({ narrow: e, onMenu: t }) {
  const [r, i] = w.useState(null), [s, a] = w.useState({}), [c, u] = w.useState(0), p = w.useRef({}), [f, h] = w.useState([]), [m, y] = w.useState("entities"), [v, b] = w.useState({ entities: null, automations: null }), k = v[m], [S, C] = w.useState(!1), [N, E] = w.useState(!1), [M, D] = w.useState(!0), [R, z] = w.useState(null), [L, H] = w.useState(null), [X, U] = w.useState(0), Q = w.useRef(), Y = Mn((K) => {
    var de;
    return !!((de = K.themes) != null && de.darkMode);
  }), I = (K, de = !1) => {
    H({ text: K, error: de }), clearTimeout(Q.current), Q.current = setTimeout(() => H(null), de ? 7e3 : 3e3);
  };
  w.useEffect(() => {
    document.documentElement.classList.toggle("dark", Y);
  }, [Y]), w.useEffect(() => {
    (async () => {
      var K, de;
      try {
        const [ue, ce, se] = await Promise.all([
          Sn({ type: "hanode/info" }),
          Sn({ type: "hanode/flows/list" }),
          Sn({ type: "hanode/automations/list" })
        ]);
        i(ue), a(ue.shared), h([...ce, ...se].map(OL)), b({ entities: ((K = ce[0]) == null ? void 0 : K.id) ?? null, automations: ((de = se[0]) == null ? void 0 : de.id) ?? null }), !ce.length && se.length && y("automations");
      } catch (ue) {
        z(Fn(ue));
      }
    })();
  }, []);
  const W = f.some(Eh);
  w.useEffect(() => {
    if (!W) return;
    const K = (de) => de.preventDefault();
    return window.addEventListener("beforeunload", K), () => window.removeEventListener("beforeunload", K);
  }, [W]);
  const V = (K, de, ue) => {
    var se;
    a((ve) => ({ ...ve, [K]: { ...ve[K], [de]: ue } }));
    const ce = (se = p.current)[K] ?? (se[K] = { values: {} });
    ce.values[de] = ue, clearTimeout(ce.timer), ce.timer = setTimeout(async () => {
      const ve = ce.values;
      ce.values = {};
      try {
        await Sn({ type: "hanode/settings/save", group: K, values: ve }), u((Ee) => Ee + 1);
      } catch (Ee) {
        I(Fn(Ee), !0);
      }
    }, 400);
  }, F = (K, de = m) => b((ue) => ({ ...ue, [de]: K })), j = f.find((K) => K.key === k && as(K.flow) === m) ?? null, $ = (K) => {
    const de = `draft-${Un()}`;
    h((ue) => [...ue, { key: de, flow: K, saved: null }]), y(as(K)), F(de, as(K)), e && D(!1);
  }, O = (K, de) => {
    $(de === "automation" ? { name: K, platform: de, options: {}, mode: "single", graph: AL() } : { name: K, platform: de, options: de === "select" ? { options: ["Option 1", "Option 2"] } : {}, graph: DL(de) }), C(!1);
  }, T = (K, de) => h((ue) => ue.map((ce) => ce.key === K ? { ...ce, flow: de } : ce)), A = async (K) => {
    E(!0);
    const { id: de, name: ue, platform: ce, options: se, graph: ve, mode: Ee } = K.flow, Ie = ce === "automation", Je = se.options ? { ...se, options: se.options.map((Xe) => Xe.trim()).filter(Boolean) } : se;
    try {
      const Xe = await Sn(
        Ie ? { type: "hanode/automations/save", automation: { id: de ?? null, name: ue, mode: Ee, graph: ve } } : { type: "hanode/flows/save", flow: { id: de ?? null, name: ue, platform: ce, options: Je, graph: ve } }
      );
      h(
        (rt) => rt.map((qe) => {
          if (qe.key !== K.key) return qe;
          const St = { ...qe.flow, id: Xe.id, entity_id: Xe.entity_id, enabled: Xe.enabled, name: qe.flow.name.trim() };
          return { key: qe.key, flow: St, saved: qm({ ...K.flow, name: K.flow.name.trim() }) };
        })
      ), I(
        Ie ? de ? "Automatisation mise à jour" : "Automatisation créée" : de ? "Entité mise à jour" : `Entité créée : ${Xe.entity_id ?? Xe.name}`
      );
    } catch (Xe) {
      I(Fn(Xe), !0);
    } finally {
      E(!1);
    }
  }, ee = async (K) => {
    var ue;
    const de = eC(K.flow);
    try {
      K.flow.id && await Sn(
        de ? { type: "hanode/automations/delete", automation_id: K.flow.id } : { type: "hanode/flows/delete", flow_id: K.flow.id }
      );
      const ce = f.filter((se) => se.key !== K.key);
      h(ce), F(((ue = ce.find((se) => as(se.flow) === m)) == null ? void 0 : ue.key) ?? null), I(de ? "Automatisation supprimée" : "Entité supprimée");
    } catch (ce) {
      I(Fn(ce), !0);
    }
  }, ie = async (K, de) => {
    try {
      const ue = await Sn({ type: "hanode/automations/enable", automation_id: K.flow.id, enabled: de });
      h((ce) => ce.map((se) => se.key === K.key ? { ...se, flow: { ...se.flow, enabled: ue.enabled } } : se)), I(ue.enabled ? "Automatisation activée" : "Automatisation désactivée");
    } catch (ue) {
      I(Fn(ue), !0);
    }
  }, te = async (K, de) => {
    try {
      const ue = await Sn({ type: "hanode/automations/run", automation_id: K.flow.id, node_id: de });
      ue.status === "error" || ue.status === "skipped" ? I(ue.error ?? "Non exécutée", ue.status === "error") : ue.status === "running" ? I("Exécution en cours… voir le journal") : I(ue.steps.length ? `Exécutée : ${ue.steps.join(" → ")}` : "Exécutée : aucune action n'est reliée à ce déclencheur"), h((ce) => ce.map((se) => se.key === K.key ? { ...se, flow: { ...se.flow, last_triggered: ue.t } } : se));
    } catch (ue) {
      I(Fn(ue), !0);
    }
  }, J = (K, de) => {
    var ue, ce;
    try {
      const se = JSON.parse(String(de));
      if (!Array.isArray((ue = se == null ? void 0 : se.graph) == null ? void 0 : ue.nodes) || !Array.isArray((ce = se == null ? void 0 : se.graph) == null ? void 0 : ce.edges)) throw new Error("graphe manquant");
      se.platform !== K.flow.platform ? $({
        name: se.name ?? "Import",
        platform: se.platform in bs || se.platform === "automation" ? se.platform : "sensor",
        options: se.options ?? {},
        mode: se.platform === "automation" ? se.mode ?? "single" : void 0,
        graph: se.graph
      }) : (T(K.key, { ...K.flow, options: se.options ?? {}, mode: se.mode ?? K.flow.mode, graph: se.graph }), U((ve) => ve + 1)), I("Graphe importé : vérifiez puis enregistrez");
    } catch (se) {
      I(`Fichier invalide : ${Fn(se)}`, !0);
    }
  };
  if (R) return /* @__PURE__ */ g.jsxs("div", { className: "p-6 text-destructive", children: [
    "Impossible de charger HANode : ",
    R
  ] });
  if (!r) return /* @__PURE__ */ g.jsx("div", { className: "flex h-full items-center justify-center text-muted-foreground", children: "Chargement…" });
  const le = M || !j, q = m === "automations", oe = q ? im("automation").icon : eb;
  return /* @__PURE__ */ g.jsxs(O8, { delayDuration: 400, children: [
    /* @__PURE__ */ g.jsxs("div", { className: "flex h-full", children: [
      le && /* @__PURE__ */ g.jsx(
        HL,
        {
          className: Fe(e && "w-full"),
          tab: m,
          onTab: y,
          drafts: f,
          selected: k,
          narrow: e,
          onMenu: t,
          onSelect: (K) => {
            F(K), e && D(!1);
          },
          onCreate: () => C(!0)
        }
      ),
      e && le ? null : j ? /* @__PURE__ */ g.jsx(
        TL,
        {
          info: r,
          shared: s,
          sharedVersion: c,
          onShared: V,
          flow: j.flow,
          dirty: Eh(j),
          saving: N,
          narrow: e,
          onMenu: t,
          onToggleList: () => D((K) => !K),
          onChange: (K) => T(j.key, K),
          onSave: () => A(j),
          onDelete: () => ee(j),
          onEnable: (K) => ie(j, K),
          onRun: (K) => te(j, K),
          onDuplicate: () => {
            const { name: K, platform: de, options: ue, graph: ce, mode: se } = j.flow;
            $(structuredClone({ name: `${K} (copie)`, platform: de, options: ue, graph: ce, mode: se }));
          },
          onImport: (K) => J(j, K),
          onReset: async () => {
            try {
              await Sn({ type: "hanode/flows/reset", flow_id: j.flow.id }), I("Mémoire vidée");
            } catch (K) {
              I(Fn(K), !0);
            }
          }
        },
        `${j.key}-${X}`
      ) : /* @__PURE__ */ g.jsxs("main", { className: "flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center", children: [
        /* @__PURE__ */ g.jsx(oe, { className: "size-10 text-muted-foreground" }),
        /* @__PURE__ */ g.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ g.jsx("h1", { className: "text-lg font-semibold", children: q ? "Créez votre première automatisation" : "Créez votre première entité" }),
          /* @__PURE__ */ g.jsx("p", { className: "max-w-sm text-sm text-muted-foreground", children: q ? "Choisissez ce qui la déclenche (un changement, une heure, une condition), ajoutez des conditions, puis enchaînez des actions." : "Reliez des entités à des calculs, de la logique ou des actions, et publiez le résultat dans Home Assistant." })
        ] }),
        /* @__PURE__ */ g.jsxs($e, { onClick: () => C(!0), children: [
          /* @__PURE__ */ g.jsx(mi, {}),
          " ",
          q ? "Nouvelle automatisation" : "Nouvelle entité"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ g.jsx(LL, { tab: m, open: S, onClose: () => C(!1), onCreate: O }),
    L && /* @__PURE__ */ g.jsx(
      "div",
      {
        role: "status",
        className: Fe(
          "fixed bottom-4 right-4 z-50 max-w-sm rounded-lg border bg-popover px-4 py-3 text-sm shadow-lg",
          L.error && "border-destructive text-destructive"
        ),
        children: L.text
      }
    )
  ] });
}
const BL = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}:root{--background: 0 0% 100%;--foreground: 240 10% 3.9%;--card: 0 0% 100%;--card-foreground: 240 10% 3.9%;--popover: 0 0% 100%;--popover-foreground: 240 10% 3.9%;--primary: 240 5.9% 10%;--primary-foreground: 0 0% 98%;--secondary: 240 4.8% 95.9%;--secondary-foreground: 240 5.9% 10%;--muted: 240 4.8% 95.9%;--muted-foreground: 240 3.8% 46.1%;--accent: 240 4.8% 95.9%;--accent-foreground: 240 5.9% 10%;--destructive: 0 72% 51%;--destructive-foreground: 0 0% 98%;--border: 240 5.9% 90%;--input: 240 5.9% 90%;--ring: 240 5% 64.9%;--canvas: 240 5% 97.5%;--dot: 240 5% 82%;color-scheme:light}.dark{--background: 240 10% 3.9%;--foreground: 0 0% 98%;--card: 240 8% 7.5%;--card-foreground: 0 0% 98%;--popover: 240 8% 7.5%;--popover-foreground: 0 0% 98%;--primary: 0 0% 98%;--primary-foreground: 240 5.9% 10%;--secondary: 240 3.7% 15.9%;--secondary-foreground: 0 0% 98%;--muted: 240 3.7% 15.9%;--muted-foreground: 240 5% 64.9%;--accent: 240 3.7% 15.9%;--accent-foreground: 0 0% 98%;--destructive: 0 70% 55%;--destructive-foreground: 0 0% 98%;--border: 240 3.7% 17%;--input: 240 3.7% 19%;--ring: 240 4.9% 50%;--canvas: 240 10% 3.9%;--dot: 240 4% 22%;color-scheme:dark}*{--tw-border-opacity: 1;border-color:hsl(var(--border) / var(--tw-border-opacity, 1))}html,body{margin:0;height:100%;overflow:hidden}body{--tw-bg-opacity: 1;background-color:hsl(var(--background) / var(--tw-bg-opacity, 1));--tw-text-opacity: 1;color:hsl(var(--foreground) / var(--tw-text-opacity, 1));-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:14px}hanode-panel{display:block;height:100vh;height:100dvh}input::-webkit-outer-spin-button,input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-thumb{background:hsl(var(--border));border-radius:8px;border:2px solid transparent;background-clip:content-box}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.pointer-events-auto{pointer-events:auto}.visible{visibility:visible}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{top:0;right:0;bottom:0;left:0}.inset-y-0{top:0;bottom:0}.bottom-3{bottom:12px}.bottom-4{bottom:16px}.left-1\\/2{left:50%}.left-3{left:12px}.left-4{left:16px}.right-0{right:0}.right-2{right:8px}.right-3{right:12px}.right-4{right:16px}.top-1{top:4px}.top-1\\/2{top:50%}.top-14{top:56px}.top-3{top:12px}.top-4{top:16px}.z-50{z-index:50}.-mx-2{margin-left:-8px;margin-right:-8px}.-mx-3{margin-left:-12px;margin-right:-12px}.mx-3{margin-left:12px;margin-right:12px}.mb-3{margin-bottom:12px}.ml-6{margin-left:24px}.ml-auto{margin-left:auto}.mr-1{margin-right:4px}.mr-auto{margin-right:auto}.mt-0\\.5{margin-top:2px}.mt-1{margin-top:4px}.mt-auto{margin-top:auto}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.size-1\\.5{width:6px;height:6px}.size-10{width:40px;height:40px}.size-2{width:8px;height:8px}.size-3\\.5{width:14px;height:14px}.size-4{width:16px;height:16px}.size-5{width:20px;height:20px}.size-6{width:24px;height:24px}.size-7{width:28px;height:28px}.size-9{width:36px;height:36px}.h-10{height:40px}.h-14{height:56px}.h-5{height:20px}.h-7{height:28px}.h-8{height:32px}.h-9{height:36px}.h-auto{height:auto}.h-full{height:100%}.max-h-14{max-height:56px}.max-h-72{max-height:288px}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[90vh\\]{max-height:90vh}.min-h-0{min-height:0px}.min-h-16{min-height:64px}.min-h-20{min-height:80px}.min-h-32{min-height:128px}.min-h-7{min-height:28px}.min-h-9{min-height:36px}.w-24{width:96px}.w-28{width:112px}.w-32{width:128px}.w-48{width:192px}.w-52{width:208px}.w-64{width:256px}.w-72{width:288px}.w-80{width:320px}.w-9{width:36px}.w-96{width:384px}.w-\\[calc\\(100\\%-32px\\)\\]{width:calc(100% - 32px)}.w-full{width:100%}.min-w-0{min-width:0px}.min-w-48{min-width:192px}.min-w-\\[var\\(--radix-select-trigger-width\\)\\]{min-width:var(--radix-select-trigger-width)}.max-w-20{max-width:80px}.max-w-24{max-width:96px}.max-w-28{max-width:112px}.max-w-40{max-width:160px}.max-w-64{max-width:256px}.max-w-\\[80\\%\\]{max-width:80%}.max-w-\\[calc\\(100vw-16px\\)\\]{max-width:calc(100vw - 16px)}.max-w-full{max-width:100%}.max-w-lg{max-width:512px}.max-w-md{max-width:448px}.max-w-sm{max-width:384px}.flex-1{flex:1 1 0%}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.transform{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-crosshair{cursor:crosshair}.cursor-grab{cursor:grab}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.touch-pan-y{--tw-pan-y: pan-y;touch-action:var(--tw-pan-x) var(--tw-pan-y) var(--tw-pinch-zoom)}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.resize-none{resize:none}.resize{resize:both}.list-decimal{list-style-type:decimal}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.justify-start{justify-content:flex-start}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-0\\.5{gap:2px}.gap-1{gap:4px}.gap-1\\.5{gap:6px}.gap-2{gap:8px}.gap-3{gap:12px}.gap-4{gap:16px}.self-start{align-self:flex-start}.overflow-hidden{overflow:hidden}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:10px}.rounded-md{border-radius:8px}.rounded-sm{border-radius:6px}.rounded-t-lg{border-top-left-radius:10px;border-top-right-radius:10px}.border{border-width:1px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-r{border-right-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500{--tw-border-opacity: 1;border-color:rgb(245 158 11 / var(--tw-border-opacity, 1))}.border-amber-500\\/50{border-color:#f59e0b80}.border-destructive{--tw-border-opacity: 1;border-color:hsl(var(--destructive) / var(--tw-border-opacity, 1))}.border-input{--tw-border-opacity: 1;border-color:hsl(var(--input) / var(--tw-border-opacity, 1))}.border-primary{--tw-border-opacity: 1;border-color:hsl(var(--primary) / var(--tw-border-opacity, 1))}.border-ring{--tw-border-opacity: 1;border-color:hsl(var(--ring) / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.bg-accent{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-background{--tw-bg-opacity: 1;background-color:hsl(var(--background) / var(--tw-bg-opacity, 1))}.bg-black\\/60{background-color:#0009}.bg-card{--tw-bg-opacity: 1;background-color:hsl(var(--card) / var(--tw-bg-opacity, 1))}.bg-destructive{--tw-bg-opacity: 1;background-color:hsl(var(--destructive) / var(--tw-bg-opacity, 1))}.bg-muted{--tw-bg-opacity: 1;background-color:hsl(var(--muted) / var(--tw-bg-opacity, 1))}.bg-popover{--tw-bg-opacity: 1;background-color:hsl(var(--popover) / var(--tw-bg-opacity, 1))}.bg-primary{--tw-bg-opacity: 1;background-color:hsl(var(--primary) / var(--tw-bg-opacity, 1))}.bg-secondary{--tw-bg-opacity: 1;background-color:hsl(var(--secondary) / var(--tw-bg-opacity, 1))}.bg-secondary\\/50{background-color:hsl(var(--secondary) / .5)}.bg-transparent{background-color:transparent}.fill-foreground{fill:hsl(var(--foreground) / 1)}.fill-muted-foreground{fill:hsl(var(--muted-foreground) / 1)}.p-0\\.5{padding:2px}.p-1{padding:4px}.p-2{padding:8px}.p-3{padding:12px}.p-4{padding:16px}.p-6{padding:24px}.px-1\\.5{padding-left:6px;padding-right:6px}.px-2{padding-left:8px;padding-right:8px}.px-2\\.5{padding-left:10px;padding-right:10px}.px-3{padding-left:12px;padding-right:12px}.px-4{padding-left:16px;padding-right:16px}.py-0\\.5{padding-top:2px;padding-bottom:2px}.py-1{padding-top:4px;padding-bottom:4px}.py-1\\.5{padding-top:6px;padding-bottom:6px}.py-2{padding-top:8px;padding-bottom:8px}.py-3{padding-top:12px;padding-bottom:12px}.py-4{padding-top:16px;padding-bottom:16px}.py-6{padding-top:24px;padding-bottom:24px}.pb-1{padding-bottom:4px}.pb-2{padding-bottom:8px}.pl-2{padding-left:8px}.pl-8{padding-left:32px}.pr-1{padding-right:4px}.pr-8{padding-right:32px}.pt-2{padding-top:8px}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.text-\\[11px\\]{font-size:11px}.text-\\[13px\\]{font-size:13px}.text-base{font-size:16px;line-height:24px}.text-lg{font-size:18px;line-height:28px}.text-sm{font-size:14px;line-height:20px}.text-xs{font-size:12px;line-height:16px}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.italic{font-style:italic}.leading-none{line-height:1}.tracking-wide{letter-spacing:.025em}.text-accent-foreground{--tw-text-opacity: 1;color:hsl(var(--accent-foreground) / var(--tw-text-opacity, 1))}.text-amber-500{--tw-text-opacity: 1;color:rgb(245 158 11 / var(--tw-text-opacity, 1))}.text-black{--tw-text-opacity: 1;color:rgb(0 0 0 / var(--tw-text-opacity, 1))}.text-card-foreground{--tw-text-opacity: 1;color:hsl(var(--card-foreground) / var(--tw-text-opacity, 1))}.text-destructive{--tw-text-opacity: 1;color:hsl(var(--destructive) / var(--tw-text-opacity, 1))}.text-destructive-foreground{--tw-text-opacity: 1;color:hsl(var(--destructive-foreground) / var(--tw-text-opacity, 1))}.text-emerald-500{--tw-text-opacity: 1;color:rgb(16 185 129 / var(--tw-text-opacity, 1))}.text-foreground{--tw-text-opacity: 1;color:hsl(var(--foreground) / var(--tw-text-opacity, 1))}.text-muted-foreground{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.text-popover-foreground{--tw-text-opacity: 1;color:hsl(var(--popover-foreground) / var(--tw-text-opacity, 1))}.text-primary-foreground{--tw-text-opacity: 1;color:hsl(var(--primary-foreground) / var(--tw-text-opacity, 1))}.text-secondary-foreground{--tw-text-opacity: 1;color:hsl(var(--secondary-foreground) / var(--tw-text-opacity, 1))}.text-sky-500{--tw-text-opacity: 1;color:rgb(14 165 233 / var(--tw-text-opacity, 1))}.opacity-0{opacity:0}.opacity-100{opacity:1}.opacity-50{opacity:.5}.opacity-70{opacity:.7}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-none{--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-1{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-amber-500\\/30{--tw-ring-color: rgb(245 158 11 / .3)}.ring-primary{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--primary) / var(--tw-ring-opacity, 1))}.ring-ring\\/40{--tw-ring-color: hsl(var(--ring) / .4)}.blur{--tw-blur: blur(8px);filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-shadow{transition-property:box-shadow;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.react-flow{background:hsl(var(--canvas));--xy-edge-stroke-width: 2;--xy-selection-background-color: hsl(var(--ring) / .1)}.react-flow .react-flow__handle{width:11px;height:11px;min-width:0;min-height:0;border:2px solid hsl(var(--card))}.react-flow .react-flow__handle.exec{border-radius:2px;width:10px;height:10px}.react-flow .react-flow__handle:after{content:"";position:absolute;top:-7px;right:-7px;bottom:-7px;left:-7px}.react-flow__edge.selected .react-flow__edge-path{stroke-width:3.5}.react-flow__controls{overflow:hidden;border-radius:8px;border-width:1px;--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.react-flow__controls-button{background:hsl(var(--card));border-bottom-color:hsl(var(--border));color:hsl(var(--foreground));fill:currentColor}.react-flow__controls-button:hover{background:hsl(var(--accent))}.react-flow__minimap{overflow:hidden;border-radius:8px;border-width:1px;--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow);background:hsl(var(--card))}.react-flow__attribution{background:transparent}.react-flow__attribution a{color:hsl(var(--muted-foreground))}.placeholder\\:text-muted-foreground::-moz-placeholder{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.placeholder\\:text-muted-foreground::placeholder{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.hover\\:border-destructive:hover{--tw-border-opacity: 1;border-color:hsl(var(--destructive) / var(--tw-border-opacity, 1))}.hover\\:border-input:hover{--tw-border-opacity: 1;border-color:hsl(var(--input) / var(--tw-border-opacity, 1))}.hover\\:bg-accent:hover{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.hover\\:bg-accent\\/50:hover{background-color:hsl(var(--accent) / .5)}.hover\\:bg-destructive:hover{--tw-bg-opacity: 1;background-color:hsl(var(--destructive) / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:text-accent-foreground:hover{--tw-text-opacity: 1;color:hsl(var(--accent-foreground) / var(--tw-text-opacity, 1))}.hover\\:text-destructive-foreground:hover{--tw-text-opacity: 1;color:hsl(var(--destructive-foreground) / var(--tw-text-opacity, 1))}.hover\\:opacity-100:hover{opacity:1}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--ring) / var(--tw-ring-opacity, 1))}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:opacity-50:disabled{opacity:.5}.group:hover .group-hover\\:opacity-100{opacity:1}.data-\\[disabled\\]\\:pointer-events-none[data-disabled]{pointer-events:none}.data-\\[state\\=checked\\]\\:translate-x-4[data-state=checked]{--tw-translate-x: 16px;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[highlighted\\]\\:bg-accent[data-highlighted],.data-\\[selected\\=true\\]\\:bg-accent[data-selected=true]{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.data-\\[state\\=checked\\]\\:bg-primary[data-state=checked]{--tw-bg-opacity: 1;background-color:hsl(var(--primary) / var(--tw-bg-opacity, 1))}.data-\\[state\\=unchecked\\]\\:bg-input[data-state=unchecked]{--tw-bg-opacity: 1;background-color:hsl(var(--input) / var(--tw-bg-opacity, 1))}.data-\\[disabled\\]\\:opacity-50[data-disabled]{opacity:.5}@media(min-width:640px){.sm\\:top-3{top:12px}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:inline-flex{display:inline-flex}.sm\\:w-64{width:256px}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:px-3{padding-left:12px;padding-right:12px}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}}@media(min-width:1024px){.lg\\:flex{display:flex}}.\\[\\&\\>span\\]\\:truncate>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:px-2 [cmdk-group-heading]{padding-left:8px;padding-right:8px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:py-1\\.5 [cmdk-group-heading]{padding-top:6px;padding-bottom:6px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:text-xs [cmdk-group-heading]{font-size:12px;line-height:16px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:font-medium [cmdk-group-heading]{font-weight:500}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:text-muted-foreground [cmdk-group-heading]{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.\\[\\&_svg\\]\\:size-4 svg{width:16px;height:16px}.\\[\\&_svg\\]\\:shrink-0 svg{flex-shrink:0}';
class WL extends HTMLElement {
  constructor() {
    super(...arguments);
    yc(this, "root", null);
    yc(this, "ready", !1);
    yc(this, "isNarrow", !1);
  }
  set hass(r) {
    YT(r), this.ready || (this.ready = !0, this.render());
  }
  set narrow(r) {
    r !== this.isNarrow && (this.isNarrow = r, this.render());
  }
  connectedCallback() {
    if (!document.getElementById("hanode-styles")) {
      const r = document.createElement("style");
      r.id = "hanode-styles", r.textContent = $E + BL, document.head.appendChild(r);
    }
    this.root ?? (this.root = WE.createRoot(this)), this.render();
  }
  disconnectedCallback() {
    setTimeout(() => {
      var r;
      this.isConnected || ((r = this.root) == null || r.unmount(), this.root = null);
    });
  }
  render() {
    !this.ready || !this.root || this.root.render(
      /* @__PURE__ */ g.jsx(
        VL,
        {
          narrow: this.isNarrow,
          onMenu: () => this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 }))
        }
      )
    );
  }
}
customElements.get("hanode-panel") || customElements.define("hanode-panel", WL);
