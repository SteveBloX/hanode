var qE = Object.defineProperty;
var Sy = (e) => {
  throw TypeError(e);
};
var KE = (e, t, r) => t in e ? qE(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var Sc = (e, t, r) => KE(e, typeof t != "symbol" ? t + "" : t, r), Cy = (e, t, r) => t.has(e) || Sy("Cannot " + r);
var Bt = (e, t, r) => (Cy(e, t, "read from private field"), r ? r.call(e) : t.get(e)), Ey = (e, t, r) => t.has(e) ? Sy("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), Zf = (e, t, r, i) => (Cy(e, t, "write to private field"), i ? i.call(e, r) : t.set(e, r), r);
function QE(e, t) {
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
function Wx(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Jf = { exports: {} }, Ea = {}, ep = { exports: {} }, Ve = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var My;
function ZE() {
  if (My) return Ve;
  My = 1;
  var e = Symbol.for("react.element"), t = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), a = Symbol.for("react.provider"), c = Symbol.for("react.context"), u = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), f = Symbol.for("react.memo"), h = Symbol.for("react.lazy"), g = Symbol.iterator;
  function y(T) {
    return T === null || typeof T != "object" ? null : (T = g && T[g] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var v = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, b = Object.assign, _ = {};
  function k(T, I, Q) {
    this.props = T, this.context = I, this.refs = _, this.updater = Q || v;
  }
  k.prototype.isReactComponent = {}, k.prototype.setState = function(T, I) {
    if (typeof T != "object" && typeof T != "function" && T != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, T, I, "setState");
  }, k.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function C() {
  }
  C.prototype = k.prototype;
  function N(T, I, Q) {
    this.props = T, this.context = I, this.refs = _, this.updater = Q || v;
  }
  var E = N.prototype = new C();
  E.constructor = N, b(E, k.prototype), E.isPureReactComponent = !0;
  var M = Array.isArray, z = Object.prototype.hasOwnProperty, j = { current: null }, A = { key: !0, ref: !0, __self: !0, __source: !0 };
  function L(T, I, Q) {
    var ne, te = {}, ee = null, ue = null;
    if (I != null) for (ne in I.ref !== void 0 && (ue = I.ref), I.key !== void 0 && (ee = "" + I.key), I) z.call(I, ne) && !A.hasOwnProperty(ne) && (te[ne] = I[ne]);
    var q = arguments.length - 2;
    if (q === 1) te.children = Q;
    else if (1 < q) {
      for (var ie = Array(q), K = 0; K < q; K++) ie[K] = arguments[K + 2];
      te.children = ie;
    }
    if (T && T.defaultProps) for (ne in q = T.defaultProps, q) te[ne] === void 0 && (te[ne] = q[ne]);
    return { $$typeof: e, type: T, key: ee, ref: ue, props: te, _owner: j.current };
  }
  function V(T, I) {
    return { $$typeof: e, type: T.type, key: I, ref: T.ref, props: T.props, _owner: T._owner };
  }
  function X(T) {
    return typeof T == "object" && T !== null && T.$$typeof === e;
  }
  function Y(T) {
    var I = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(Q) {
      return I[Q];
    });
  }
  var J = /\/+/g;
  function U(T, I) {
    return typeof T == "object" && T !== null && T.key != null ? Y("" + T.key) : I.toString(36);
  }
  function R(T, I, Q, ne, te) {
    var ee = typeof T;
    (ee === "undefined" || ee === "boolean") && (T = null);
    var ue = !1;
    if (T === null) ue = !0;
    else switch (ee) {
      case "string":
      case "number":
        ue = !0;
        break;
      case "object":
        switch (T.$$typeof) {
          case e:
          case t:
            ue = !0;
        }
    }
    if (ue) return ue = T, te = te(ue), T = ne === "" ? "." + U(ue, 0) : ne, M(te) ? (Q = "", T != null && (Q = T.replace(J, "$&/") + "/"), R(te, I, Q, "", function(K) {
      return K;
    })) : te != null && (X(te) && (te = V(te, Q + (!te.key || ue && ue.key === te.key ? "" : ("" + te.key).replace(J, "$&/") + "/") + T)), I.push(te)), 1;
    if (ue = 0, ne = ne === "" ? "." : ne + ":", M(T)) for (var q = 0; q < T.length; q++) {
      ee = T[q];
      var ie = ne + U(ee, q);
      ue += R(ee, I, Q, ie, te);
    }
    else if (ie = y(T), typeof ie == "function") for (T = ie.call(T), q = 0; !(ee = T.next()).done; ) ee = ee.value, ie = ne + U(ee, q++), ue += R(ee, I, Q, ie, te);
    else if (ee === "object") throw I = String(T), Error("Objects are not valid as a React child (found: " + (I === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : I) + "). If you meant to render a collection of children, use an array instead.");
    return ue;
  }
  function H(T, I, Q) {
    if (T == null) return T;
    var ne = [], te = 0;
    return R(T, ne, "", "", function(ee) {
      return I.call(Q, ee, te++);
    }), ne;
  }
  function F(T) {
    if (T._status === -1) {
      var I = T._result;
      I = I(), I.then(function(Q) {
        (T._status === 0 || T._status === -1) && (T._status = 1, T._result = Q);
      }, function(Q) {
        (T._status === 0 || T._status === -1) && (T._status = 2, T._result = Q);
      }), T._status === -1 && (T._status = 0, T._result = I);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var W = { current: null }, D = { transition: null }, $ = { ReactCurrentDispatcher: W, ReactCurrentBatchConfig: D, ReactCurrentOwner: j };
  function O() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ve.Children = { map: H, forEach: function(T, I, Q) {
    H(T, function() {
      I.apply(this, arguments);
    }, Q);
  }, count: function(T) {
    var I = 0;
    return H(T, function() {
      I++;
    }), I;
  }, toArray: function(T) {
    return H(T, function(I) {
      return I;
    }) || [];
  }, only: function(T) {
    if (!X(T)) throw Error("React.Children.only expected to receive a single React element child.");
    return T;
  } }, Ve.Component = k, Ve.Fragment = r, Ve.Profiler = s, Ve.PureComponent = N, Ve.StrictMode = i, Ve.Suspense = p, Ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = $, Ve.act = O, Ve.cloneElement = function(T, I, Q) {
    if (T == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + T + ".");
    var ne = b({}, T.props), te = T.key, ee = T.ref, ue = T._owner;
    if (I != null) {
      if (I.ref !== void 0 && (ee = I.ref, ue = j.current), I.key !== void 0 && (te = "" + I.key), T.type && T.type.defaultProps) var q = T.type.defaultProps;
      for (ie in I) z.call(I, ie) && !A.hasOwnProperty(ie) && (ne[ie] = I[ie] === void 0 && q !== void 0 ? q[ie] : I[ie]);
    }
    var ie = arguments.length - 2;
    if (ie === 1) ne.children = Q;
    else if (1 < ie) {
      q = Array(ie);
      for (var K = 0; K < ie; K++) q[K] = arguments[K + 2];
      ne.children = q;
    }
    return { $$typeof: e, type: T.type, key: te, ref: ee, props: ne, _owner: ue };
  }, Ve.createContext = function(T) {
    return T = { $$typeof: c, _currentValue: T, _currentValue2: T, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, T.Provider = { $$typeof: a, _context: T }, T.Consumer = T;
  }, Ve.createElement = L, Ve.createFactory = function(T) {
    var I = L.bind(null, T);
    return I.type = T, I;
  }, Ve.createRef = function() {
    return { current: null };
  }, Ve.forwardRef = function(T) {
    return { $$typeof: u, render: T };
  }, Ve.isValidElement = X, Ve.lazy = function(T) {
    return { $$typeof: h, _payload: { _status: -1, _result: T }, _init: F };
  }, Ve.memo = function(T, I) {
    return { $$typeof: f, type: T, compare: I === void 0 ? null : I };
  }, Ve.startTransition = function(T) {
    var I = D.transition;
    D.transition = {};
    try {
      T();
    } finally {
      D.transition = I;
    }
  }, Ve.unstable_act = O, Ve.useCallback = function(T, I) {
    return W.current.useCallback(T, I);
  }, Ve.useContext = function(T) {
    return W.current.useContext(T);
  }, Ve.useDebugValue = function() {
  }, Ve.useDeferredValue = function(T) {
    return W.current.useDeferredValue(T);
  }, Ve.useEffect = function(T, I) {
    return W.current.useEffect(T, I);
  }, Ve.useId = function() {
    return W.current.useId();
  }, Ve.useImperativeHandle = function(T, I, Q) {
    return W.current.useImperativeHandle(T, I, Q);
  }, Ve.useInsertionEffect = function(T, I) {
    return W.current.useInsertionEffect(T, I);
  }, Ve.useLayoutEffect = function(T, I) {
    return W.current.useLayoutEffect(T, I);
  }, Ve.useMemo = function(T, I) {
    return W.current.useMemo(T, I);
  }, Ve.useReducer = function(T, I, Q) {
    return W.current.useReducer(T, I, Q);
  }, Ve.useRef = function(T) {
    return W.current.useRef(T);
  }, Ve.useState = function(T) {
    return W.current.useState(T);
  }, Ve.useSyncExternalStore = function(T, I, Q) {
    return W.current.useSyncExternalStore(T, I, Q);
  }, Ve.useTransition = function() {
    return W.current.useTransition();
  }, Ve.version = "18.3.1", Ve;
}
var Ny;
function tl() {
  return Ny || (Ny = 1, ep.exports = ZE()), ep.exports;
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
var Py;
function JE() {
  if (Py) return Ea;
  Py = 1;
  var e = tl(), t = Symbol.for("react.element"), r = Symbol.for("react.fragment"), i = Object.prototype.hasOwnProperty, s = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, a = { key: !0, ref: !0, __self: !0, __source: !0 };
  function c(u, p, f) {
    var h, g = {}, y = null, v = null;
    f !== void 0 && (y = "" + f), p.key !== void 0 && (y = "" + p.key), p.ref !== void 0 && (v = p.ref);
    for (h in p) i.call(p, h) && !a.hasOwnProperty(h) && (g[h] = p[h]);
    if (u && u.defaultProps) for (h in p = u.defaultProps, p) g[h] === void 0 && (g[h] = p[h]);
    return { $$typeof: t, type: u, key: y, ref: v, props: g, _owner: s.current };
  }
  return Ea.Fragment = r, Ea.jsx = c, Ea.jsxs = c, Ea;
}
var jy;
function eM() {
  return jy || (jy = 1, Jf.exports = JE()), Jf.exports;
}
var m = eM();
const tM = ".react-flow{direction:ltr;--xy-edge-stroke-default: #b1b1b7;--xy-edge-stroke-width-default: 1;--xy-edge-stroke-selected-default: #555;--xy-connectionline-stroke-default: #b1b1b7;--xy-connectionline-stroke-width-default: 1;--xy-attribution-background-color-default: rgba(255, 255, 255, .5);--xy-minimap-background-color-default: #fff;--xy-minimap-mask-background-color-default: rgba(240, 240, 240, .6);--xy-minimap-mask-stroke-color-default: transparent;--xy-minimap-mask-stroke-width-default: 1;--xy-minimap-node-background-color-default: #e2e2e2;--xy-minimap-node-stroke-color-default: transparent;--xy-minimap-node-stroke-width-default: 2;--xy-background-color-default: transparent;--xy-background-pattern-dots-color-default: #91919a;--xy-background-pattern-lines-color-default: #eee;--xy-background-pattern-cross-color-default: #e2e2e2;background-color:var(--xy-background-color, var(--xy-background-color-default));--xy-node-color-default: inherit;--xy-node-border-default: 1px solid #1a192b;--xy-node-background-color-default: #fff;--xy-node-group-background-color-default: rgba(240, 240, 240, .25);--xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(0, 0, 0, .08);--xy-node-boxshadow-selected-default: 0 0 0 .5px #1a192b;--xy-node-border-radius-default: 3px;--xy-handle-background-color-default: #1a192b;--xy-handle-border-color-default: #fff;--xy-selection-background-color-default: rgba(0, 89, 220, .08);--xy-selection-border-default: 1px dotted rgba(0, 89, 220, .8);--xy-controls-button-background-color-default: #fefefe;--xy-controls-button-background-color-hover-default: #f4f4f4;--xy-controls-button-color-default: inherit;--xy-controls-button-color-hover-default: inherit;--xy-controls-button-border-color-default: #eee;--xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, .08);--xy-edge-label-background-color-default: #ffffff;--xy-edge-label-color-default: inherit;--xy-resize-background-color-default: #3367d9}.react-flow.dark{--xy-edge-stroke-default: #3e3e3e;--xy-edge-stroke-width-default: 1;--xy-edge-stroke-selected-default: #727272;--xy-connectionline-stroke-default: #b1b1b7;--xy-connectionline-stroke-width-default: 1;--xy-attribution-background-color-default: rgba(150, 150, 150, .25);--xy-minimap-background-color-default: #141414;--xy-minimap-mask-background-color-default: rgba(60, 60, 60, .6);--xy-minimap-mask-stroke-color-default: transparent;--xy-minimap-mask-stroke-width-default: 1;--xy-minimap-node-background-color-default: #2b2b2b;--xy-minimap-node-stroke-color-default: transparent;--xy-minimap-node-stroke-width-default: 2;--xy-background-color-default: #141414;--xy-background-pattern-dots-color-default: #555;--xy-background-pattern-lines-color-default: #333;--xy-background-pattern-cross-color-default: #333;--xy-node-color-default: #f8f8f8;--xy-node-border-default: 1px solid #3c3c3c;--xy-node-background-color-default: #1e1e1e;--xy-node-group-background-color-default: rgba(240, 240, 240, .25);--xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(255, 255, 255, .08);--xy-node-boxshadow-selected-default: 0 0 0 .5px #999;--xy-handle-background-color-default: #bebebe;--xy-handle-border-color-default: #1e1e1e;--xy-selection-background-color-default: rgba(200, 200, 220, .08);--xy-selection-border-default: 1px dotted rgba(200, 200, 220, .8);--xy-controls-button-background-color-default: #2b2b2b;--xy-controls-button-background-color-hover-default: #3e3e3e;--xy-controls-button-color-default: #f8f8f8;--xy-controls-button-color-hover-default: #fff;--xy-controls-button-border-color-default: #5b5b5b;--xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, .08);--xy-edge-label-background-color-default: #141414;--xy-edge-label-color-default: #f8f8f8}.react-flow__background{background-color:var(--xy-background-color-props, var(--xy-background-color, var(--xy-background-color-default)));pointer-events:none;z-index:-1}.react-flow__container{position:absolute;width:100%;height:100%;top:0;left:0}.react-flow__pane{z-index:1;touch-action:none}.react-flow__pane.draggable{cursor:grab}.react-flow__pane.dragging{cursor:grabbing}.react-flow__pane.selection{cursor:pointer}.react-flow__viewport{transform-origin:0 0;z-index:2;pointer-events:none}.react-flow__renderer{z-index:4}.react-flow__selection{z-index:6}.react-flow__nodesselection-rect:focus,.react-flow__nodesselection-rect:focus-visible{outline:none}.react-flow__edge-path{stroke:var(--xy-edge-stroke, var(--xy-edge-stroke-default));stroke-width:var(--xy-edge-stroke-width, var(--xy-edge-stroke-width-default));fill:none}.react-flow__connection-path{stroke:var(--xy-connectionline-stroke, var(--xy-connectionline-stroke-default));stroke-width:var(--xy-connectionline-stroke-width, var(--xy-connectionline-stroke-width-default));fill:none}.react-flow .react-flow__edges{position:absolute}.react-flow .react-flow__edges svg{overflow:visible;position:absolute;pointer-events:none}.react-flow__edge{pointer-events:visibleStroke}.react-flow__edge.selectable{cursor:pointer}.react-flow__edge.animated path{stroke-dasharray:5;animation:dashdraw .5s linear infinite}.react-flow__edge.animated path.react-flow__edge-interaction{stroke-dasharray:none;animation:none}.react-flow__edge.inactive{pointer-events:none}.react-flow__edge.selected,.react-flow__edge:focus,.react-flow__edge:focus-visible{outline:none}.react-flow__edge.selected .react-flow__edge-path,.react-flow__edge.selectable:focus .react-flow__edge-path,.react-flow__edge.selectable:focus-visible .react-flow__edge-path{stroke:var(--xy-edge-stroke-selected, var(--xy-edge-stroke-selected-default))}.react-flow__edge-textwrapper{pointer-events:all}.react-flow__edge .react-flow__edge-text{pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__arrowhead polyline{stroke:var(--xy-edge-stroke, var(--xy-edge-stroke-default))}.react-flow__arrowhead polyline.arrowclosed{fill:var(--xy-edge-stroke, var(--xy-edge-stroke-default))}.react-flow__connection{pointer-events:none}.react-flow__connection .animated{stroke-dasharray:5;animation:dashdraw .5s linear infinite}svg.react-flow__connectionline{z-index:1001;overflow:visible;position:absolute}.react-flow__nodes{pointer-events:none;transform-origin:0 0}.react-flow__node{position:absolute;-webkit-user-select:none;-moz-user-select:none;user-select:none;pointer-events:all;transform-origin:0 0;box-sizing:border-box;cursor:default}.react-flow__node.selectable{cursor:pointer}.react-flow__node.draggable{cursor:grab;pointer-events:all}.react-flow__node.draggable.dragging{cursor:grabbing}.react-flow__nodesselection{z-index:3;transform-origin:left top;pointer-events:none}.react-flow__nodesselection-rect{position:absolute;pointer-events:all;cursor:grab}.react-flow__handle{position:absolute;pointer-events:none;min-width:5px;min-height:5px;width:6px;height:6px;background-color:var(--xy-handle-background-color, var(--xy-handle-background-color-default));border:1px solid var(--xy-handle-border-color, var(--xy-handle-border-color-default));border-radius:100%}.react-flow__handle.connectingfrom{pointer-events:all}.react-flow__handle.connectionindicator{pointer-events:all;cursor:crosshair}.react-flow__handle-bottom{top:auto;left:50%;bottom:0;transform:translate(-50%,50%)}.react-flow__handle-top{top:0;left:50%;transform:translate(-50%,-50%)}.react-flow__handle-left{top:50%;left:0;transform:translate(-50%,-50%)}.react-flow__handle-right{top:50%;right:0;transform:translate(50%,-50%)}.react-flow__edgeupdater{cursor:move;pointer-events:all}.react-flow__pane.selection .react-flow__panel{pointer-events:none}.react-flow__panel{position:absolute;z-index:5;margin:15px}.react-flow__panel.top{top:0}.react-flow__panel.bottom{bottom:0}.react-flow__panel.top.center,.react-flow__panel.bottom.center{left:50%;transform:translate(-15px) translate(-50%)}.react-flow__panel.left{left:0}.react-flow__panel.right{right:0}.react-flow__panel.left.center,.react-flow__panel.right.center{top:50%;transform:translateY(-15px) translateY(-50%)}.react-flow__attribution{font-size:10px;background:var(--xy-attribution-background-color, var(--xy-attribution-background-color-default));padding:2px 3px;margin:0}.react-flow__attribution a{text-decoration:none;color:#999}@keyframes dashdraw{0%{stroke-dashoffset:10}}.react-flow__edgelabel-renderer{position:absolute;width:100%;height:100%;pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;left:0;top:0}.react-flow__viewport-portal{position:absolute;width:100%;height:100%;left:0;top:0;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__minimap{background:var( --xy-minimap-background-color-props, var(--xy-minimap-background-color, var(--xy-minimap-background-color-default)) )}.react-flow__minimap-svg{display:block}.react-flow__minimap-mask{fill:var( --xy-minimap-mask-background-color-props, var(--xy-minimap-mask-background-color, var(--xy-minimap-mask-background-color-default)) );stroke:var( --xy-minimap-mask-stroke-color-props, var(--xy-minimap-mask-stroke-color, var(--xy-minimap-mask-stroke-color-default)) );stroke-width:var( --xy-minimap-mask-stroke-width-props, var(--xy-minimap-mask-stroke-width, var(--xy-minimap-mask-stroke-width-default)) )}.react-flow__minimap-node{fill:var( --xy-minimap-node-background-color-props, var(--xy-minimap-node-background-color, var(--xy-minimap-node-background-color-default)) );stroke:var( --xy-minimap-node-stroke-color-props, var(--xy-minimap-node-stroke-color, var(--xy-minimap-node-stroke-color-default)) );stroke-width:var( --xy-minimap-node-stroke-width-props, var(--xy-minimap-node-stroke-width, var(--xy-minimap-node-stroke-width-default)) )}.react-flow__background-pattern.dots{fill:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-dots-color-default)) )}.react-flow__background-pattern.lines{stroke:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-lines-color-default)) )}.react-flow__background-pattern.cross{stroke:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-cross-color-default)) )}.react-flow__controls{display:flex;flex-direction:column;box-shadow:var(--xy-controls-box-shadow, var(--xy-controls-box-shadow-default))}.react-flow__controls.horizontal{flex-direction:row}.react-flow__controls-button{display:flex;justify-content:center;align-items:center;height:26px;width:26px;padding:4px;border:none;background:var(--xy-controls-button-background-color, var(--xy-controls-button-background-color-default));border-bottom:1px solid var( --xy-controls-button-border-color-props, var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default)) );color:var( --xy-controls-button-color-props, var(--xy-controls-button-color, var(--xy-controls-button-color-default)) );cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__controls-button svg{width:100%;max-width:12px;max-height:12px;fill:currentColor}.react-flow__edge.updating .react-flow__edge-path{stroke:#777}.react-flow__edge-text{font-size:10px}.react-flow__node.selectable:focus,.react-flow__node.selectable:focus-visible{outline:none}.react-flow__node-input,.react-flow__node-default,.react-flow__node-output,.react-flow__node-group{padding:10px;border-radius:var(--xy-node-border-radius, var(--xy-node-border-radius-default));width:150px;font-size:12px;color:var(--xy-node-color, var(--xy-node-color-default));text-align:center;border:var(--xy-node-border, var(--xy-node-border-default));background-color:var(--xy-node-background-color, var(--xy-node-background-color-default))}.react-flow__node-input.selectable:hover,.react-flow__node-default.selectable:hover,.react-flow__node-output.selectable:hover,.react-flow__node-group.selectable:hover{box-shadow:var(--xy-node-boxshadow-hover, var(--xy-node-boxshadow-hover-default))}.react-flow__node-input.selectable.selected,.react-flow__node-input.selectable:focus,.react-flow__node-input.selectable:focus-visible,.react-flow__node-default.selectable.selected,.react-flow__node-default.selectable:focus,.react-flow__node-default.selectable:focus-visible,.react-flow__node-output.selectable.selected,.react-flow__node-output.selectable:focus,.react-flow__node-output.selectable:focus-visible,.react-flow__node-group.selectable.selected,.react-flow__node-group.selectable:focus,.react-flow__node-group.selectable:focus-visible{box-shadow:var(--xy-node-boxshadow-selected, var(--xy-node-boxshadow-selected-default))}.react-flow__node-group{background-color:var(--xy-node-group-background-color, var(--xy-node-group-background-color-default))}.react-flow__nodesselection-rect,.react-flow__selection{background:var(--xy-selection-background-color, var(--xy-selection-background-color-default));border:var(--xy-selection-border, var(--xy-selection-border-default))}.react-flow__nodesselection-rect:focus,.react-flow__nodesselection-rect:focus-visible,.react-flow__selection:focus,.react-flow__selection:focus-visible{outline:none}.react-flow__controls-button:hover{background:var( --xy-controls-button-background-color-hover-props, var(--xy-controls-button-background-color-hover, var(--xy-controls-button-background-color-hover-default)) );color:var( --xy-controls-button-color-hover-props, var(--xy-controls-button-color-hover, var(--xy-controls-button-color-hover-default)) )}.react-flow__controls-button:disabled{pointer-events:none}.react-flow__controls-button:disabled svg{fill-opacity:.4}.react-flow__controls-button:last-child{border-bottom:none}.react-flow__controls.horizontal .react-flow__controls-button{border-bottom:none;border-right:1px solid var( --xy-controls-button-border-color-props, var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default)) )}.react-flow__controls.horizontal .react-flow__controls-button:last-child{border-right:none}.react-flow__resize-control{position:absolute}.react-flow__resize-control.left,.react-flow__resize-control.right{cursor:ew-resize}.react-flow__resize-control.top,.react-flow__resize-control.bottom{cursor:ns-resize}.react-flow__resize-control.top.left,.react-flow__resize-control.bottom.right{cursor:nwse-resize}.react-flow__resize-control.bottom.left,.react-flow__resize-control.top.right{cursor:nesw-resize}.react-flow__resize-control.handle{width:5px;height:5px;border:1px solid #fff;border-radius:1px;background-color:var(--xy-resize-background-color, var(--xy-resize-background-color-default));translate:-50% -50%}.react-flow__resize-control.handle.left{left:0;top:50%}.react-flow__resize-control.handle.right{left:100%;top:50%}.react-flow__resize-control.handle.top{left:50%;top:0}.react-flow__resize-control.handle.bottom{left:50%;top:100%}.react-flow__resize-control.handle.top.left,.react-flow__resize-control.handle.bottom.left{left:0}.react-flow__resize-control.handle.top.right,.react-flow__resize-control.handle.bottom.right{left:100%}.react-flow__resize-control.line{border-color:var(--xy-resize-background-color, var(--xy-resize-background-color-default));border-width:0;border-style:solid}.react-flow__resize-control.line.left,.react-flow__resize-control.line.right{width:1px;transform:translate(-50%);top:0;height:100%}.react-flow__resize-control.line.left{left:0;border-left-width:1px}.react-flow__resize-control.line.right{left:100%;border-right-width:1px}.react-flow__resize-control.line.top,.react-flow__resize-control.line.bottom{height:1px;transform:translateY(-50%);left:0;width:100%}.react-flow__resize-control.line.top{top:0;border-top-width:1px}.react-flow__resize-control.line.bottom{border-bottom-width:1px;top:100%}.react-flow__edge-textbg{fill:var(--xy-edge-label-background-color, var(--xy-edge-label-background-color-default))}.react-flow__edge-text{fill:var(--xy-edge-label-color, var(--xy-edge-label-color-default))}";
var Cc = {}, tp = { exports: {} }, cn = {}, np = { exports: {} }, rp = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ry;
function nM() {
  return Ry || (Ry = 1, (function(e) {
    function t(D, $) {
      var O = D.length;
      D.push($);
      e: for (; 0 < O; ) {
        var T = O - 1 >>> 1, I = D[T];
        if (0 < s(I, $)) D[T] = $, D[O] = I, O = T;
        else break e;
      }
    }
    function r(D) {
      return D.length === 0 ? null : D[0];
    }
    function i(D) {
      if (D.length === 0) return null;
      var $ = D[0], O = D.pop();
      if (O !== $) {
        D[0] = O;
        e: for (var T = 0, I = D.length, Q = I >>> 1; T < Q; ) {
          var ne = 2 * (T + 1) - 1, te = D[ne], ee = ne + 1, ue = D[ee];
          if (0 > s(te, O)) ee < I && 0 > s(ue, te) ? (D[T] = ue, D[ee] = O, T = ee) : (D[T] = te, D[ne] = O, T = ne);
          else if (ee < I && 0 > s(ue, O)) D[T] = ue, D[ee] = O, T = ee;
          else break e;
        }
      }
      return $;
    }
    function s(D, $) {
      var O = D.sortIndex - $.sortIndex;
      return O !== 0 ? O : D.id - $.id;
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
    var p = [], f = [], h = 1, g = null, y = 3, v = !1, b = !1, _ = !1, k = typeof setTimeout == "function" ? setTimeout : null, C = typeof clearTimeout == "function" ? clearTimeout : null, N = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function E(D) {
      for (var $ = r(f); $ !== null; ) {
        if ($.callback === null) i(f);
        else if ($.startTime <= D) i(f), $.sortIndex = $.expirationTime, t(p, $);
        else break;
        $ = r(f);
      }
    }
    function M(D) {
      if (_ = !1, E(D), !b) if (r(p) !== null) b = !0, F(z);
      else {
        var $ = r(f);
        $ !== null && W(M, $.startTime - D);
      }
    }
    function z(D, $) {
      b = !1, _ && (_ = !1, C(L), L = -1), v = !0;
      var O = y;
      try {
        for (E($), g = r(p); g !== null && (!(g.expirationTime > $) || D && !Y()); ) {
          var T = g.callback;
          if (typeof T == "function") {
            g.callback = null, y = g.priorityLevel;
            var I = T(g.expirationTime <= $);
            $ = e.unstable_now(), typeof I == "function" ? g.callback = I : g === r(p) && i(p), E($);
          } else i(p);
          g = r(p);
        }
        if (g !== null) var Q = !0;
        else {
          var ne = r(f);
          ne !== null && W(M, ne.startTime - $), Q = !1;
        }
        return Q;
      } finally {
        g = null, y = O, v = !1;
      }
    }
    var j = !1, A = null, L = -1, V = 5, X = -1;
    function Y() {
      return !(e.unstable_now() - X < V);
    }
    function J() {
      if (A !== null) {
        var D = e.unstable_now();
        X = D;
        var $ = !0;
        try {
          $ = A(!0, D);
        } finally {
          $ ? U() : (j = !1, A = null);
        }
      } else j = !1;
    }
    var U;
    if (typeof N == "function") U = function() {
      N(J);
    };
    else if (typeof MessageChannel < "u") {
      var R = new MessageChannel(), H = R.port2;
      R.port1.onmessage = J, U = function() {
        H.postMessage(null);
      };
    } else U = function() {
      k(J, 0);
    };
    function F(D) {
      A = D, j || (j = !0, U());
    }
    function W(D, $) {
      L = k(function() {
        D(e.unstable_now());
      }, $);
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(D) {
      D.callback = null;
    }, e.unstable_continueExecution = function() {
      b || v || (b = !0, F(z));
    }, e.unstable_forceFrameRate = function(D) {
      0 > D || 125 < D ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : V = 0 < D ? Math.floor(1e3 / D) : 5;
    }, e.unstable_getCurrentPriorityLevel = function() {
      return y;
    }, e.unstable_getFirstCallbackNode = function() {
      return r(p);
    }, e.unstable_next = function(D) {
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
        return D();
      } finally {
        y = O;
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
      var O = y;
      y = D;
      try {
        return $();
      } finally {
        y = O;
      }
    }, e.unstable_scheduleCallback = function(D, $, O) {
      var T = e.unstable_now();
      switch (typeof O == "object" && O !== null ? (O = O.delay, O = typeof O == "number" && 0 < O ? T + O : T) : O = T, D) {
        case 1:
          var I = -1;
          break;
        case 2:
          I = 250;
          break;
        case 5:
          I = 1073741823;
          break;
        case 4:
          I = 1e4;
          break;
        default:
          I = 5e3;
      }
      return I = O + I, D = { id: h++, callback: $, priorityLevel: D, startTime: O, expirationTime: I, sortIndex: -1 }, O > T ? (D.sortIndex = O, t(f, D), r(p) === null && D === r(f) && (_ ? (C(L), L = -1) : _ = !0, W(M, O - T))) : (D.sortIndex = I, t(p, D), b || v || (b = !0, F(z))), D;
    }, e.unstable_shouldYield = Y, e.unstable_wrapCallback = function(D) {
      var $ = y;
      return function() {
        var O = y;
        y = $;
        try {
          return D.apply(this, arguments);
        } finally {
          y = O;
        }
      };
    };
  })(rp)), rp;
}
var Iy;
function rM() {
  return Iy || (Iy = 1, np.exports = nM()), np.exports;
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
var Ty;
function oM() {
  if (Ty) return cn;
  Ty = 1;
  var e = tl(), t = rM();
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
  var u = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), p = Object.prototype.hasOwnProperty, f = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, h = {}, g = {};
  function y(n) {
    return p.call(g, n) ? !0 : p.call(h, n) ? !1 : f.test(n) ? g[n] = !0 : (h[n] = !0, !1);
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
  function _(n, o, l, d, x, S, P) {
    this.acceptsBooleans = o === 2 || o === 3 || o === 4, this.attributeName = d, this.attributeNamespace = x, this.mustUseProperty = l, this.propertyName = n, this.type = o, this.sanitizeURL = S, this.removeEmptyString = P;
  }
  var k = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n) {
    k[n] = new _(n, 0, !1, n, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(n) {
    var o = n[0];
    k[o] = new _(o, 1, !1, n[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(n) {
    k[n] = new _(n, 2, !1, n.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(n) {
    k[n] = new _(n, 2, !1, n, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n) {
    k[n] = new _(n, 3, !1, n.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(n) {
    k[n] = new _(n, 3, !0, n, null, !1, !1);
  }), ["capture", "download"].forEach(function(n) {
    k[n] = new _(n, 4, !1, n, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(n) {
    k[n] = new _(n, 6, !1, n, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(n) {
    k[n] = new _(n, 5, !1, n.toLowerCase(), null, !1, !1);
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
    k[o] = new _(o, 1, !1, n, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n) {
    var o = n.replace(C, N);
    k[o] = new _(o, 1, !1, n, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(n) {
    var o = n.replace(C, N);
    k[o] = new _(o, 1, !1, n, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(n) {
    k[n] = new _(n, 1, !1, n.toLowerCase(), null, !1, !1);
  }), k.xlinkHref = new _("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(n) {
    k[n] = new _(n, 1, !1, n.toLowerCase(), null, !0, !0);
  });
  function E(n, o, l, d) {
    var x = k.hasOwnProperty(o) ? k[o] : null;
    (x !== null ? x.type !== 0 : d || !(2 < o.length) || o[0] !== "o" && o[0] !== "O" || o[1] !== "n" && o[1] !== "N") && (b(o, l, x, d) && (l = null), d || x === null ? y(o) && (l === null ? n.removeAttribute(o) : n.setAttribute(o, "" + l)) : x.mustUseProperty ? n[x.propertyName] = l === null ? x.type === 3 ? !1 : "" : l : (o = x.attributeName, d = x.attributeNamespace, l === null ? n.removeAttribute(o) : (x = x.type, l = x === 3 || x === 4 && l === !0 ? "" : "" + l, d ? n.setAttributeNS(d, o, l) : n.setAttribute(o, l))));
  }
  var M = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, z = Symbol.for("react.element"), j = Symbol.for("react.portal"), A = Symbol.for("react.fragment"), L = Symbol.for("react.strict_mode"), V = Symbol.for("react.profiler"), X = Symbol.for("react.provider"), Y = Symbol.for("react.context"), J = Symbol.for("react.forward_ref"), U = Symbol.for("react.suspense"), R = Symbol.for("react.suspense_list"), H = Symbol.for("react.memo"), F = Symbol.for("react.lazy"), W = Symbol.for("react.offscreen"), D = Symbol.iterator;
  function $(n) {
    return n === null || typeof n != "object" ? null : (n = D && n[D] || n["@@iterator"], typeof n == "function" ? n : null);
  }
  var O = Object.assign, T;
  function I(n) {
    if (T === void 0) try {
      throw Error();
    } catch (l) {
      var o = l.stack.trim().match(/\n( *(at )?)/);
      T = o && o[1] || "";
    }
    return `
` + T + n;
  }
  var Q = !1;
  function ne(n, o) {
    if (!n || Q) return "";
    Q = !0;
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
        } catch (de) {
          var d = de;
        }
        Reflect.construct(n, [], o);
      } else {
        try {
          o.call();
        } catch (de) {
          d = de;
        }
        n.call(o.prototype);
      }
      else {
        try {
          throw Error();
        } catch (de) {
          d = de;
        }
        n();
      }
    } catch (de) {
      if (de && d && typeof de.stack == "string") {
        for (var x = de.stack.split(`
`), S = d.stack.split(`
`), P = x.length - 1, B = S.length - 1; 1 <= P && 0 <= B && x[P] !== S[B]; ) B--;
        for (; 1 <= P && 0 <= B; P--, B--) if (x[P] !== S[B]) {
          if (P !== 1 || B !== 1)
            do
              if (P--, B--, 0 > B || x[P] !== S[B]) {
                var G = `
` + x[P].replace(" at new ", " at ");
                return n.displayName && G.includes("<anonymous>") && (G = G.replace("<anonymous>", n.displayName)), G;
              }
            while (1 <= P && 0 <= B);
          break;
        }
      }
    } finally {
      Q = !1, Error.prepareStackTrace = l;
    }
    return (n = n ? n.displayName || n.name : "") ? I(n) : "";
  }
  function te(n) {
    switch (n.tag) {
      case 5:
        return I(n.type);
      case 16:
        return I("Lazy");
      case 13:
        return I("Suspense");
      case 19:
        return I("SuspenseList");
      case 0:
      case 2:
      case 15:
        return n = ne(n.type, !1), n;
      case 11:
        return n = ne(n.type.render, !1), n;
      case 1:
        return n = ne(n.type, !0), n;
      default:
        return "";
    }
  }
  function ee(n) {
    if (n == null) return null;
    if (typeof n == "function") return n.displayName || n.name || null;
    if (typeof n == "string") return n;
    switch (n) {
      case A:
        return "Fragment";
      case j:
        return "Portal";
      case V:
        return "Profiler";
      case L:
        return "StrictMode";
      case U:
        return "Suspense";
      case R:
        return "SuspenseList";
    }
    if (typeof n == "object") switch (n.$$typeof) {
      case Y:
        return (n.displayName || "Context") + ".Consumer";
      case X:
        return (n._context.displayName || "Context") + ".Provider";
      case J:
        var o = n.render;
        return n = n.displayName, n || (n = o.displayName || o.name || "", n = n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef"), n;
      case H:
        return o = n.displayName || null, o !== null ? o : ee(n.type) || "Memo";
      case F:
        o = n._payload, n = n._init;
        try {
          return ee(n(o));
        } catch {
        }
    }
    return null;
  }
  function ue(n) {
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
        return ee(o);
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
  function ie(n) {
    var o = n.type;
    return (n = n.nodeName) && n.toLowerCase() === "input" && (o === "checkbox" || o === "radio");
  }
  function K(n) {
    var o = ie(n) ? "checked" : "value", l = Object.getOwnPropertyDescriptor(n.constructor.prototype, o), d = "" + n[o];
    if (!n.hasOwnProperty(o) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var x = l.get, S = l.set;
      return Object.defineProperty(n, o, { configurable: !0, get: function() {
        return x.call(this);
      }, set: function(P) {
        d = "" + P, S.call(this, P);
      } }), Object.defineProperty(n, o, { enumerable: l.enumerable }), { getValue: function() {
        return d;
      }, setValue: function(P) {
        d = "" + P;
      }, stopTracking: function() {
        n._valueTracker = null, delete n[o];
      } };
    }
  }
  function ce(n) {
    n._valueTracker || (n._valueTracker = K(n));
  }
  function ae(n) {
    if (!n) return !1;
    var o = n._valueTracker;
    if (!o) return !0;
    var l = o.getValue(), d = "";
    return n && (d = ie(n) ? n.checked ? "true" : "false" : n.value), n = d, n !== l ? (o.setValue(n), !0) : !1;
  }
  function fe(n) {
    if (n = n || (typeof document < "u" ? document : void 0), typeof n > "u") return null;
    try {
      return n.activeElement || n.body;
    } catch {
      return n.body;
    }
  }
  function le(n, o) {
    var l = o.checked;
    return O({}, o, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: l ?? n._wrapperState.initialChecked });
  }
  function ye(n, o) {
    var l = o.defaultValue == null ? "" : o.defaultValue, d = o.checked != null ? o.checked : o.defaultChecked;
    l = q(o.value != null ? o.value : l), n._wrapperState = { initialChecked: d, initialValue: l, controlled: o.type === "checkbox" || o.type === "radio" ? o.checked != null : o.value != null };
  }
  function Pe(n, o) {
    o = o.checked, o != null && E(n, "checked", o, !1);
  }
  function Ie(n, o) {
    Pe(n, o);
    var l = q(o.value), d = o.type;
    if (l != null) d === "number" ? (l === 0 && n.value === "" || n.value != l) && (n.value = "" + l) : n.value !== "" + l && (n.value = "" + l);
    else if (d === "submit" || d === "reset") {
      n.removeAttribute("value");
      return;
    }
    o.hasOwnProperty("value") ? qe(n, o.type, l) : o.hasOwnProperty("defaultValue") && qe(n, o.type, q(o.defaultValue)), o.checked == null && o.defaultChecked != null && (n.defaultChecked = !!o.defaultChecked);
  }
  function Ze(n, o, l) {
    if (o.hasOwnProperty("value") || o.hasOwnProperty("defaultValue")) {
      var d = o.type;
      if (!(d !== "submit" && d !== "reset" || o.value !== void 0 && o.value !== null)) return;
      o = "" + n._wrapperState.initialValue, l || o === n.value || (n.value = o), n.defaultValue = o;
    }
    l = n.name, l !== "" && (n.name = ""), n.defaultChecked = !!n._wrapperState.initialChecked, l !== "" && (n.name = l);
  }
  function qe(n, o, l) {
    (o !== "number" || fe(n.ownerDocument) !== n) && (l == null ? n.defaultValue = "" + n._wrapperState.initialValue : n.defaultValue !== "" + l && (n.defaultValue = "" + l));
  }
  var rt = Array.isArray;
  function et(n, o, l, d) {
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
  function pt(n, o) {
    if (o.dangerouslySetInnerHTML != null) throw Error(r(91));
    return O({}, o, { value: void 0, defaultValue: void 0, children: "" + n._wrapperState.initialValue });
  }
  function dn(n, o) {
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
  function en(n, o) {
    var l = q(o.value), d = q(o.defaultValue);
    l != null && (l = "" + l, l !== n.value && (n.value = l), o.defaultValue == null && n.defaultValue !== l && (n.defaultValue = l)), d != null && (n.defaultValue = "" + d);
  }
  function Wt(n) {
    var o = n.textContent;
    o === n._wrapperState.initialValue && o !== "" && o !== null && (n.value = o);
  }
  function vt(n) {
    switch (n) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Qt(n, o) {
    return n == null || n === "http://www.w3.org/1999/xhtml" ? vt(o) : n === "http://www.w3.org/2000/svg" && o === "foreignObject" ? "http://www.w3.org/1999/xhtml" : n;
  }
  var tn, Zr = (function(n) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(o, l, d, x) {
      MSApp.execUnsafeLocalFunction(function() {
        return n(o, l, d, x);
      });
    } : n;
  })(function(n, o) {
    if (n.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in n) n.innerHTML = o;
    else {
      for (tn = tn || document.createElement("div"), tn.innerHTML = "<svg>" + o.valueOf().toString() + "</svg>", o = tn.firstChild; n.firstChild; ) n.removeChild(n.firstChild);
      for (; o.firstChild; ) n.appendChild(o.firstChild);
    }
  });
  function fn(n, o) {
    if (o) {
      var l = n.firstChild;
      if (l && l === n.lastChild && l.nodeType === 3) {
        l.nodeValue = o;
        return;
      }
    }
    n.textContent = o;
  }
  var Ln = {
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
  }, Ys = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Ln).forEach(function(n) {
    Ys.forEach(function(o) {
      o = o + n.charAt(0).toUpperCase() + n.substring(1), Ln[o] = Ln[n];
    });
  });
  function Ho(n, o, l) {
    return o == null || typeof o == "boolean" || o === "" ? "" : l || typeof o != "number" || o === 0 || Ln.hasOwnProperty(n) && Ln[n] ? ("" + o).trim() : o + "px";
  }
  function Vo(n, o) {
    n = n.style;
    for (var l in o) if (o.hasOwnProperty(l)) {
      var d = l.indexOf("--") === 0, x = Ho(l, o[l], d);
      l === "float" && (l = "cssFloat"), d ? n.setProperty(l, x) : n[l] = x;
    }
  }
  var Gs = O({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function pn(n, o) {
    if (o) {
      if (Gs[n] && (o.children != null || o.dangerouslySetInnerHTML != null)) throw Error(r(137, n));
      if (o.dangerouslySetInnerHTML != null) {
        if (o.children != null) throw Error(r(60));
        if (typeof o.dangerouslySetInnerHTML != "object" || !("__html" in o.dangerouslySetInnerHTML)) throw Error(r(61));
      }
      if (o.style != null && typeof o.style != "object") throw Error(r(62));
    }
  }
  function Bo(n, o) {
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
  var Wo = null;
  function Jr(n) {
    return n = n.target || n.srcElement || window, n.correspondingUseElement && (n = n.correspondingUseElement), n.nodeType === 3 ? n.parentNode : n;
  }
  var eo = null, $n = null, ir = null;
  function Di(n) {
    if (n = da(n)) {
      if (typeof eo != "function") throw Error(r(280));
      var o = n.stateNode;
      o && (o = $l(o), eo(n.stateNode, n.type, o));
    }
  }
  function zi(n) {
    $n ? ir ? ir.push(n) : ir = [n] : $n = n;
  }
  function to() {
    if ($n) {
      var n = $n, o = ir;
      if (ir = $n = null, Di(n), o) for (n = 0; n < o.length; n++) Di(o[n]);
    }
  }
  function Ai(n, o) {
    return n(o);
  }
  function Uo() {
  }
  var Fn = !1;
  function sr(n, o, l) {
    if (Fn) return n(o, l);
    Fn = !0;
    try {
      return Ai(n, o, l);
    } finally {
      Fn = !1, ($n !== null || ir !== null) && (Uo(), to());
    }
  }
  function ar(n, o) {
    var l = n.stateNode;
    if (l === null) return null;
    var d = $l(l);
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
  var no = !1;
  if (u) try {
    var lr = {};
    Object.defineProperty(lr, "passive", { get: function() {
      no = !0;
    } }), window.addEventListener("test", lr, lr), window.removeEventListener("test", lr, lr);
  } catch {
    no = !1;
  }
  function se(n, o, l, d, x, S, P, B, G) {
    var de = Array.prototype.slice.call(arguments, 3);
    try {
      o.apply(l, de);
    } catch (ge) {
      this.onError(ge);
    }
  }
  var he = !1, we = null, be = !1, Te = null, $e = { onError: function(n) {
    he = !0, we = n;
  } };
  function _t(n, o, l, d, x, S, P, B, G) {
    he = !1, we = null, se.apply($e, arguments);
  }
  function $t(n, o, l, d, x, S, P, B, G) {
    if (_t.apply(this, arguments), he) {
      if (he) {
        var de = we;
        he = !1, we = null;
      } else throw Error(r(198));
      be || (be = !0, Te = de);
    }
  }
  function ht(n) {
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
  function Ft(n) {
    if (n.tag === 13) {
      var o = n.memoizedState;
      if (o === null && (n = n.alternate, n !== null && (o = n.memoizedState)), o !== null) return o.dehydrated;
    }
    return null;
  }
  function Ut(n) {
    if (ht(n) !== n) throw Error(r(188));
  }
  function It(n) {
    var o = n.alternate;
    if (!o) {
      if (o = ht(n), o === null) throw Error(r(188));
      return o !== n ? null : n;
    }
    for (var l = n, d = o; ; ) {
      var x = l.return;
      if (x === null) break;
      var S = x.alternate;
      if (S === null) {
        if (d = x.return, d !== null) {
          l = d;
          continue;
        }
        break;
      }
      if (x.child === S.child) {
        for (S = x.child; S; ) {
          if (S === l) return Ut(x), n;
          if (S === d) return Ut(x), o;
          S = S.sibling;
        }
        throw Error(r(188));
      }
      if (l.return !== d.return) l = x, d = S;
      else {
        for (var P = !1, B = x.child; B; ) {
          if (B === l) {
            P = !0, l = x, d = S;
            break;
          }
          if (B === d) {
            P = !0, d = x, l = S;
            break;
          }
          B = B.sibling;
        }
        if (!P) {
          for (B = S.child; B; ) {
            if (B === l) {
              P = !0, l = S, d = x;
              break;
            }
            if (B === d) {
              P = !0, d = S, l = x;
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
  function nn(n) {
    return n = It(n), n !== null ? Hn(n) : null;
  }
  function Hn(n) {
    if (n.tag === 5 || n.tag === 6) return n;
    for (n = n.child; n !== null; ) {
      var o = Hn(n);
      if (o !== null) return o;
      n = n.sibling;
    }
    return null;
  }
  var Er = t.unstable_scheduleCallback, St = t.unstable_cancelCallback, Le = t.unstable_shouldYield, Ke = t.unstable_requestPaint, Xe = t.unstable_now, Cn = t.unstable_getCurrentPriorityLevel, dt = t.unstable_ImmediatePriority, Yo = t.unstable_UserBlockingPriority, ro = t.unstable_NormalPriority, hd = t.unstable_LowPriority, bl = t.unstable_IdlePriority, Oi = null, hn = null;
  function md(n) {
    if (hn && typeof hn.onCommitFiberRoot == "function") try {
      hn.onCommitFiberRoot(Oi, n, void 0, (n.current.flags & 128) === 128);
    } catch {
    }
  }
  var mn = Math.clz32 ? Math.clz32 : vd, gd = Math.log, yd = Math.LN2;
  function vd(n) {
    return n >>>= 0, n === 0 ? 32 : 31 - (gd(n) / yd | 0) | 0;
  }
  var Li = 64, $i = 4194304;
  function Go(n) {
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
  function Mr(n, o) {
    var l = n.pendingLanes;
    if (l === 0) return 0;
    var d = 0, x = n.suspendedLanes, S = n.pingedLanes, P = l & 268435455;
    if (P !== 0) {
      var B = P & ~x;
      B !== 0 ? d = Go(B) : (S &= P, S !== 0 && (d = Go(S)));
    } else P = l & ~x, P !== 0 ? d = Go(P) : S !== 0 && (d = Go(S));
    if (d === 0) return 0;
    if (o !== 0 && o !== d && (o & x) === 0 && (x = d & -d, S = o & -o, x >= S || x === 16 && (S & 4194240) !== 0)) return o;
    if ((d & 4) !== 0 && (d |= l & 16), o = n.entangledLanes, o !== 0) for (n = n.entanglements, o &= d; 0 < o; ) l = 31 - mn(o), x = 1 << l, d |= n[l], o &= ~x;
    return d;
  }
  function xd(n, o) {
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
  function kl(n, o) {
    for (var l = n.suspendedLanes, d = n.pingedLanes, x = n.expirationTimes, S = n.pendingLanes; 0 < S; ) {
      var P = 31 - mn(S), B = 1 << P, G = x[P];
      G === -1 ? ((B & l) === 0 || (B & d) !== 0) && (x[P] = xd(B, o)) : G <= o && (n.expiredLanes |= B), S &= ~B;
    }
  }
  function Xs(n) {
    return n = n.pendingLanes & -1073741825, n !== 0 ? n : n & 1073741824 ? 1073741824 : 0;
  }
  function _l() {
    var n = Li;
    return Li <<= 1, (Li & 4194240) === 0 && (Li = 64), n;
  }
  function Xo(n) {
    for (var o = [], l = 0; 31 > l; l++) o.push(n);
    return o;
  }
  function qo(n, o, l) {
    n.pendingLanes |= o, o !== 536870912 && (n.suspendedLanes = 0, n.pingedLanes = 0), n = n.eventTimes, o = 31 - mn(o), n[o] = l;
  }
  function wd(n, o) {
    var l = n.pendingLanes & ~o;
    n.pendingLanes = o, n.suspendedLanes = 0, n.pingedLanes = 0, n.expiredLanes &= o, n.mutableReadLanes &= o, n.entangledLanes &= o, o = n.entanglements;
    var d = n.eventTimes;
    for (n = n.expirationTimes; 0 < l; ) {
      var x = 31 - mn(l), S = 1 << x;
      o[x] = 0, d[x] = -1, n[x] = -1, l &= ~S;
    }
  }
  function Fi(n, o) {
    var l = n.entangledLanes |= o;
    for (n = n.entanglements; l; ) {
      var d = 31 - mn(l), x = 1 << d;
      x & o | n[d] & o && (n[d] |= o), l &= ~x;
    }
  }
  var Qe = 0;
  function ng(n) {
    return n &= -n, 1 < n ? 4 < n ? (n & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var rg, bd, og, ig, sg, kd = !1, Sl = [], oo = null, io = null, so = null, qs = /* @__PURE__ */ new Map(), Ks = /* @__PURE__ */ new Map(), ao = [], yC = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function ag(n, o) {
    switch (n) {
      case "focusin":
      case "focusout":
        oo = null;
        break;
      case "dragenter":
      case "dragleave":
        io = null;
        break;
      case "mouseover":
      case "mouseout":
        so = null;
        break;
      case "pointerover":
      case "pointerout":
        qs.delete(o.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ks.delete(o.pointerId);
    }
  }
  function Qs(n, o, l, d, x, S) {
    return n === null || n.nativeEvent !== S ? (n = { blockedOn: o, domEventName: l, eventSystemFlags: d, nativeEvent: S, targetContainers: [x] }, o !== null && (o = da(o), o !== null && bd(o)), n) : (n.eventSystemFlags |= d, o = n.targetContainers, x !== null && o.indexOf(x) === -1 && o.push(x), n);
  }
  function vC(n, o, l, d, x) {
    switch (o) {
      case "focusin":
        return oo = Qs(oo, n, o, l, d, x), !0;
      case "dragenter":
        return io = Qs(io, n, o, l, d, x), !0;
      case "mouseover":
        return so = Qs(so, n, o, l, d, x), !0;
      case "pointerover":
        var S = x.pointerId;
        return qs.set(S, Qs(qs.get(S) || null, n, o, l, d, x)), !0;
      case "gotpointercapture":
        return S = x.pointerId, Ks.set(S, Qs(Ks.get(S) || null, n, o, l, d, x)), !0;
    }
    return !1;
  }
  function lg(n) {
    var o = Ko(n.target);
    if (o !== null) {
      var l = ht(o);
      if (l !== null) {
        if (o = l.tag, o === 13) {
          if (o = Ft(l), o !== null) {
            n.blockedOn = o, sg(n.priority, function() {
              og(l);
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
  function Cl(n) {
    if (n.blockedOn !== null) return !1;
    for (var o = n.targetContainers; 0 < o.length; ) {
      var l = Sd(n.domEventName, n.eventSystemFlags, o[0], n.nativeEvent);
      if (l === null) {
        l = n.nativeEvent;
        var d = new l.constructor(l.type, l);
        Wo = d, l.target.dispatchEvent(d), Wo = null;
      } else return o = da(l), o !== null && bd(o), n.blockedOn = l, !1;
      o.shift();
    }
    return !0;
  }
  function cg(n, o, l) {
    Cl(n) && l.delete(o);
  }
  function xC() {
    kd = !1, oo !== null && Cl(oo) && (oo = null), io !== null && Cl(io) && (io = null), so !== null && Cl(so) && (so = null), qs.forEach(cg), Ks.forEach(cg);
  }
  function Zs(n, o) {
    n.blockedOn === o && (n.blockedOn = null, kd || (kd = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, xC)));
  }
  function Js(n) {
    function o(x) {
      return Zs(x, n);
    }
    if (0 < Sl.length) {
      Zs(Sl[0], n);
      for (var l = 1; l < Sl.length; l++) {
        var d = Sl[l];
        d.blockedOn === n && (d.blockedOn = null);
      }
    }
    for (oo !== null && Zs(oo, n), io !== null && Zs(io, n), so !== null && Zs(so, n), qs.forEach(o), Ks.forEach(o), l = 0; l < ao.length; l++) d = ao[l], d.blockedOn === n && (d.blockedOn = null);
    for (; 0 < ao.length && (l = ao[0], l.blockedOn === null); ) lg(l), l.blockedOn === null && ao.shift();
  }
  var Hi = M.ReactCurrentBatchConfig, El = !0;
  function wC(n, o, l, d) {
    var x = Qe, S = Hi.transition;
    Hi.transition = null;
    try {
      Qe = 1, _d(n, o, l, d);
    } finally {
      Qe = x, Hi.transition = S;
    }
  }
  function bC(n, o, l, d) {
    var x = Qe, S = Hi.transition;
    Hi.transition = null;
    try {
      Qe = 4, _d(n, o, l, d);
    } finally {
      Qe = x, Hi.transition = S;
    }
  }
  function _d(n, o, l, d) {
    if (El) {
      var x = Sd(n, o, l, d);
      if (x === null) Hd(n, o, d, Ml, l), ag(n, d);
      else if (vC(x, n, o, l, d)) d.stopPropagation();
      else if (ag(n, d), o & 4 && -1 < yC.indexOf(n)) {
        for (; x !== null; ) {
          var S = da(x);
          if (S !== null && rg(S), S = Sd(n, o, l, d), S === null && Hd(n, o, d, Ml, l), S === x) break;
          x = S;
        }
        x !== null && d.stopPropagation();
      } else Hd(n, o, d, null, l);
    }
  }
  var Ml = null;
  function Sd(n, o, l, d) {
    if (Ml = null, n = Jr(d), n = Ko(n), n !== null) if (o = ht(n), o === null) n = null;
    else if (l = o.tag, l === 13) {
      if (n = Ft(o), n !== null) return n;
      n = null;
    } else if (l === 3) {
      if (o.stateNode.current.memoizedState.isDehydrated) return o.tag === 3 ? o.stateNode.containerInfo : null;
      n = null;
    } else o !== n && (n = null);
    return Ml = n, null;
  }
  function ug(n) {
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
        switch (Cn()) {
          case dt:
            return 1;
          case Yo:
            return 4;
          case ro:
          case hd:
            return 16;
          case bl:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var lo = null, Cd = null, Nl = null;
  function dg() {
    if (Nl) return Nl;
    var n, o = Cd, l = o.length, d, x = "value" in lo ? lo.value : lo.textContent, S = x.length;
    for (n = 0; n < l && o[n] === x[n]; n++) ;
    var P = l - n;
    for (d = 1; d <= P && o[l - d] === x[S - d]; d++) ;
    return Nl = x.slice(n, 1 < d ? 1 - d : void 0);
  }
  function Pl(n) {
    var o = n.keyCode;
    return "charCode" in n ? (n = n.charCode, n === 0 && o === 13 && (n = 13)) : n = o, n === 10 && (n = 13), 32 <= n || n === 13 ? n : 0;
  }
  function jl() {
    return !0;
  }
  function fg() {
    return !1;
  }
  function gn(n) {
    function o(l, d, x, S, P) {
      this._reactName = l, this._targetInst = x, this.type = d, this.nativeEvent = S, this.target = P, this.currentTarget = null;
      for (var B in n) n.hasOwnProperty(B) && (l = n[B], this[B] = l ? l(S) : S[B]);
      return this.isDefaultPrevented = (S.defaultPrevented != null ? S.defaultPrevented : S.returnValue === !1) ? jl : fg, this.isPropagationStopped = fg, this;
    }
    return O(o.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var l = this.nativeEvent;
      l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = jl);
    }, stopPropagation: function() {
      var l = this.nativeEvent;
      l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = jl);
    }, persist: function() {
    }, isPersistent: jl }), o;
  }
  var Vi = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(n) {
    return n.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Ed = gn(Vi), ea = O({}, Vi, { view: 0, detail: 0 }), kC = gn(ea), Md, Nd, ta, Rl = O({}, ea, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: jd, button: 0, buttons: 0, relatedTarget: function(n) {
    return n.relatedTarget === void 0 ? n.fromElement === n.srcElement ? n.toElement : n.fromElement : n.relatedTarget;
  }, movementX: function(n) {
    return "movementX" in n ? n.movementX : (n !== ta && (ta && n.type === "mousemove" ? (Md = n.screenX - ta.screenX, Nd = n.screenY - ta.screenY) : Nd = Md = 0, ta = n), Md);
  }, movementY: function(n) {
    return "movementY" in n ? n.movementY : Nd;
  } }), pg = gn(Rl), _C = O({}, Rl, { dataTransfer: 0 }), SC = gn(_C), CC = O({}, ea, { relatedTarget: 0 }), Pd = gn(CC), EC = O({}, Vi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), MC = gn(EC), NC = O({}, Vi, { clipboardData: function(n) {
    return "clipboardData" in n ? n.clipboardData : window.clipboardData;
  } }), PC = gn(NC), jC = O({}, Vi, { data: 0 }), hg = gn(jC), RC = {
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
  }, IC = {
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
  }, TC = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function DC(n) {
    var o = this.nativeEvent;
    return o.getModifierState ? o.getModifierState(n) : (n = TC[n]) ? !!o[n] : !1;
  }
  function jd() {
    return DC;
  }
  var zC = O({}, ea, { key: function(n) {
    if (n.key) {
      var o = RC[n.key] || n.key;
      if (o !== "Unidentified") return o;
    }
    return n.type === "keypress" ? (n = Pl(n), n === 13 ? "Enter" : String.fromCharCode(n)) : n.type === "keydown" || n.type === "keyup" ? IC[n.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: jd, charCode: function(n) {
    return n.type === "keypress" ? Pl(n) : 0;
  }, keyCode: function(n) {
    return n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  }, which: function(n) {
    return n.type === "keypress" ? Pl(n) : n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  } }), AC = gn(zC), OC = O({}, Rl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), mg = gn(OC), LC = O({}, ea, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: jd }), $C = gn(LC), FC = O({}, Vi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), HC = gn(FC), VC = O({}, Rl, {
    deltaX: function(n) {
      return "deltaX" in n ? n.deltaX : "wheelDeltaX" in n ? -n.wheelDeltaX : 0;
    },
    deltaY: function(n) {
      return "deltaY" in n ? n.deltaY : "wheelDeltaY" in n ? -n.wheelDeltaY : "wheelDelta" in n ? -n.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), BC = gn(VC), WC = [9, 13, 27, 32], Rd = u && "CompositionEvent" in window, na = null;
  u && "documentMode" in document && (na = document.documentMode);
  var UC = u && "TextEvent" in window && !na, gg = u && (!Rd || na && 8 < na && 11 >= na), yg = " ", vg = !1;
  function xg(n, o) {
    switch (n) {
      case "keyup":
        return WC.indexOf(o.keyCode) !== -1;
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
  function wg(n) {
    return n = n.detail, typeof n == "object" && "data" in n ? n.data : null;
  }
  var Bi = !1;
  function YC(n, o) {
    switch (n) {
      case "compositionend":
        return wg(o);
      case "keypress":
        return o.which !== 32 ? null : (vg = !0, yg);
      case "textInput":
        return n = o.data, n === yg && vg ? null : n;
      default:
        return null;
    }
  }
  function GC(n, o) {
    if (Bi) return n === "compositionend" || !Rd && xg(n, o) ? (n = dg(), Nl = Cd = lo = null, Bi = !1, n) : null;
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
        return gg && o.locale !== "ko" ? null : o.data;
      default:
        return null;
    }
  }
  var XC = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function bg(n) {
    var o = n && n.nodeName && n.nodeName.toLowerCase();
    return o === "input" ? !!XC[n.type] : o === "textarea";
  }
  function kg(n, o, l, d) {
    zi(d), o = Al(o, "onChange"), 0 < o.length && (l = new Ed("onChange", "change", null, l, d), n.push({ event: l, listeners: o }));
  }
  var ra = null, oa = null;
  function qC(n) {
    Fg(n, 0);
  }
  function Il(n) {
    var o = Xi(n);
    if (ae(o)) return n;
  }
  function KC(n, o) {
    if (n === "change") return o;
  }
  var _g = !1;
  if (u) {
    var Id;
    if (u) {
      var Td = "oninput" in document;
      if (!Td) {
        var Sg = document.createElement("div");
        Sg.setAttribute("oninput", "return;"), Td = typeof Sg.oninput == "function";
      }
      Id = Td;
    } else Id = !1;
    _g = Id && (!document.documentMode || 9 < document.documentMode);
  }
  function Cg() {
    ra && (ra.detachEvent("onpropertychange", Eg), oa = ra = null);
  }
  function Eg(n) {
    if (n.propertyName === "value" && Il(oa)) {
      var o = [];
      kg(o, oa, n, Jr(n)), sr(qC, o);
    }
  }
  function QC(n, o, l) {
    n === "focusin" ? (Cg(), ra = o, oa = l, ra.attachEvent("onpropertychange", Eg)) : n === "focusout" && Cg();
  }
  function ZC(n) {
    if (n === "selectionchange" || n === "keyup" || n === "keydown") return Il(oa);
  }
  function JC(n, o) {
    if (n === "click") return Il(o);
  }
  function eE(n, o) {
    if (n === "input" || n === "change") return Il(o);
  }
  function tE(n, o) {
    return n === o && (n !== 0 || 1 / n === 1 / o) || n !== n && o !== o;
  }
  var Vn = typeof Object.is == "function" ? Object.is : tE;
  function ia(n, o) {
    if (Vn(n, o)) return !0;
    if (typeof n != "object" || n === null || typeof o != "object" || o === null) return !1;
    var l = Object.keys(n), d = Object.keys(o);
    if (l.length !== d.length) return !1;
    for (d = 0; d < l.length; d++) {
      var x = l[d];
      if (!p.call(o, x) || !Vn(n[x], o[x])) return !1;
    }
    return !0;
  }
  function Mg(n) {
    for (; n && n.firstChild; ) n = n.firstChild;
    return n;
  }
  function Ng(n, o) {
    var l = Mg(n);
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
      l = Mg(l);
    }
  }
  function Pg(n, o) {
    return n && o ? n === o ? !0 : n && n.nodeType === 3 ? !1 : o && o.nodeType === 3 ? Pg(n, o.parentNode) : "contains" in n ? n.contains(o) : n.compareDocumentPosition ? !!(n.compareDocumentPosition(o) & 16) : !1 : !1;
  }
  function jg() {
    for (var n = window, o = fe(); o instanceof n.HTMLIFrameElement; ) {
      try {
        var l = typeof o.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) n = o.contentWindow;
      else break;
      o = fe(n.document);
    }
    return o;
  }
  function Dd(n) {
    var o = n && n.nodeName && n.nodeName.toLowerCase();
    return o && (o === "input" && (n.type === "text" || n.type === "search" || n.type === "tel" || n.type === "url" || n.type === "password") || o === "textarea" || n.contentEditable === "true");
  }
  function nE(n) {
    var o = jg(), l = n.focusedElem, d = n.selectionRange;
    if (o !== l && l && l.ownerDocument && Pg(l.ownerDocument.documentElement, l)) {
      if (d !== null && Dd(l)) {
        if (o = d.start, n = d.end, n === void 0 && (n = o), "selectionStart" in l) l.selectionStart = o, l.selectionEnd = Math.min(n, l.value.length);
        else if (n = (o = l.ownerDocument || document) && o.defaultView || window, n.getSelection) {
          n = n.getSelection();
          var x = l.textContent.length, S = Math.min(d.start, x);
          d = d.end === void 0 ? S : Math.min(d.end, x), !n.extend && S > d && (x = d, d = S, S = x), x = Ng(l, S);
          var P = Ng(
            l,
            d
          );
          x && P && (n.rangeCount !== 1 || n.anchorNode !== x.node || n.anchorOffset !== x.offset || n.focusNode !== P.node || n.focusOffset !== P.offset) && (o = o.createRange(), o.setStart(x.node, x.offset), n.removeAllRanges(), S > d ? (n.addRange(o), n.extend(P.node, P.offset)) : (o.setEnd(P.node, P.offset), n.addRange(o)));
        }
      }
      for (o = [], n = l; n = n.parentNode; ) n.nodeType === 1 && o.push({ element: n, left: n.scrollLeft, top: n.scrollTop });
      for (typeof l.focus == "function" && l.focus(), l = 0; l < o.length; l++) n = o[l], n.element.scrollLeft = n.left, n.element.scrollTop = n.top;
    }
  }
  var rE = u && "documentMode" in document && 11 >= document.documentMode, Wi = null, zd = null, sa = null, Ad = !1;
  function Rg(n, o, l) {
    var d = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Ad || Wi == null || Wi !== fe(d) || (d = Wi, "selectionStart" in d && Dd(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), sa && ia(sa, d) || (sa = d, d = Al(zd, "onSelect"), 0 < d.length && (o = new Ed("onSelect", "select", null, o, l), n.push({ event: o, listeners: d }), o.target = Wi)));
  }
  function Tl(n, o) {
    var l = {};
    return l[n.toLowerCase()] = o.toLowerCase(), l["Webkit" + n] = "webkit" + o, l["Moz" + n] = "moz" + o, l;
  }
  var Ui = { animationend: Tl("Animation", "AnimationEnd"), animationiteration: Tl("Animation", "AnimationIteration"), animationstart: Tl("Animation", "AnimationStart"), transitionend: Tl("Transition", "TransitionEnd") }, Od = {}, Ig = {};
  u && (Ig = document.createElement("div").style, "AnimationEvent" in window || (delete Ui.animationend.animation, delete Ui.animationiteration.animation, delete Ui.animationstart.animation), "TransitionEvent" in window || delete Ui.transitionend.transition);
  function Dl(n) {
    if (Od[n]) return Od[n];
    if (!Ui[n]) return n;
    var o = Ui[n], l;
    for (l in o) if (o.hasOwnProperty(l) && l in Ig) return Od[n] = o[l];
    return n;
  }
  var Tg = Dl("animationend"), Dg = Dl("animationiteration"), zg = Dl("animationstart"), Ag = Dl("transitionend"), Og = /* @__PURE__ */ new Map(), Lg = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function co(n, o) {
    Og.set(n, o), a(o, [n]);
  }
  for (var Ld = 0; Ld < Lg.length; Ld++) {
    var $d = Lg[Ld], oE = $d.toLowerCase(), iE = $d[0].toUpperCase() + $d.slice(1);
    co(oE, "on" + iE);
  }
  co(Tg, "onAnimationEnd"), co(Dg, "onAnimationIteration"), co(zg, "onAnimationStart"), co("dblclick", "onDoubleClick"), co("focusin", "onFocus"), co("focusout", "onBlur"), co(Ag, "onTransitionEnd"), c("onMouseEnter", ["mouseout", "mouseover"]), c("onMouseLeave", ["mouseout", "mouseover"]), c("onPointerEnter", ["pointerout", "pointerover"]), c("onPointerLeave", ["pointerout", "pointerover"]), a("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), a("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), a("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), a("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), a("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), a("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var aa = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), sE = new Set("cancel close invalid load scroll toggle".split(" ").concat(aa));
  function $g(n, o, l) {
    var d = n.type || "unknown-event";
    n.currentTarget = l, $t(d, o, void 0, n), n.currentTarget = null;
  }
  function Fg(n, o) {
    o = (o & 4) !== 0;
    for (var l = 0; l < n.length; l++) {
      var d = n[l], x = d.event;
      d = d.listeners;
      e: {
        var S = void 0;
        if (o) for (var P = d.length - 1; 0 <= P; P--) {
          var B = d[P], G = B.instance, de = B.currentTarget;
          if (B = B.listener, G !== S && x.isPropagationStopped()) break e;
          $g(x, B, de), S = G;
        }
        else for (P = 0; P < d.length; P++) {
          if (B = d[P], G = B.instance, de = B.currentTarget, B = B.listener, G !== S && x.isPropagationStopped()) break e;
          $g(x, B, de), S = G;
        }
      }
    }
    if (be) throw n = Te, be = !1, Te = null, n;
  }
  function ot(n, o) {
    var l = o[Gd];
    l === void 0 && (l = o[Gd] = /* @__PURE__ */ new Set());
    var d = n + "__bubble";
    l.has(d) || (Hg(o, n, 2, !1), l.add(d));
  }
  function Fd(n, o, l) {
    var d = 0;
    o && (d |= 4), Hg(l, n, d, o);
  }
  var zl = "_reactListening" + Math.random().toString(36).slice(2);
  function la(n) {
    if (!n[zl]) {
      n[zl] = !0, i.forEach(function(l) {
        l !== "selectionchange" && (sE.has(l) || Fd(l, !1, n), Fd(l, !0, n));
      });
      var o = n.nodeType === 9 ? n : n.ownerDocument;
      o === null || o[zl] || (o[zl] = !0, Fd("selectionchange", !1, o));
    }
  }
  function Hg(n, o, l, d) {
    switch (ug(o)) {
      case 1:
        var x = wC;
        break;
      case 4:
        x = bC;
        break;
      default:
        x = _d;
    }
    l = x.bind(null, o, l, n), x = void 0, !no || o !== "touchstart" && o !== "touchmove" && o !== "wheel" || (x = !0), d ? x !== void 0 ? n.addEventListener(o, l, { capture: !0, passive: x }) : n.addEventListener(o, l, !0) : x !== void 0 ? n.addEventListener(o, l, { passive: x }) : n.addEventListener(o, l, !1);
  }
  function Hd(n, o, l, d, x) {
    var S = d;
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
          if (P = Ko(B), P === null) return;
          if (G = P.tag, G === 5 || G === 6) {
            d = S = P;
            continue e;
          }
          B = B.parentNode;
        }
      }
      d = d.return;
    }
    sr(function() {
      var de = S, ge = Jr(l), ve = [];
      e: {
        var me = Og.get(n);
        if (me !== void 0) {
          var ke = Ed, Ee = n;
          switch (n) {
            case "keypress":
              if (Pl(l) === 0) break e;
            case "keydown":
            case "keyup":
              ke = AC;
              break;
            case "focusin":
              Ee = "focus", ke = Pd;
              break;
            case "focusout":
              Ee = "blur", ke = Pd;
              break;
            case "beforeblur":
            case "afterblur":
              ke = Pd;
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
              ke = pg;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ke = SC;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ke = $C;
              break;
            case Tg:
            case Dg:
            case zg:
              ke = MC;
              break;
            case Ag:
              ke = HC;
              break;
            case "scroll":
              ke = kC;
              break;
            case "wheel":
              ke = BC;
              break;
            case "copy":
            case "cut":
            case "paste":
              ke = PC;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ke = mg;
          }
          var Me = (o & 4) !== 0, mt = !Me && n === "scroll", re = Me ? me !== null ? me + "Capture" : null : me;
          Me = [];
          for (var Z = de, oe; Z !== null; ) {
            oe = Z;
            var xe = oe.stateNode;
            if (oe.tag === 5 && xe !== null && (oe = xe, re !== null && (xe = ar(Z, re), xe != null && Me.push(ca(Z, xe, oe)))), mt) break;
            Z = Z.return;
          }
          0 < Me.length && (me = new ke(me, Ee, null, l, ge), ve.push({ event: me, listeners: Me }));
        }
      }
      if ((o & 7) === 0) {
        e: {
          if (me = n === "mouseover" || n === "pointerover", ke = n === "mouseout" || n === "pointerout", me && l !== Wo && (Ee = l.relatedTarget || l.fromElement) && (Ko(Ee) || Ee[Nr])) break e;
          if ((ke || me) && (me = ge.window === ge ? ge : (me = ge.ownerDocument) ? me.defaultView || me.parentWindow : window, ke ? (Ee = l.relatedTarget || l.toElement, ke = de, Ee = Ee ? Ko(Ee) : null, Ee !== null && (mt = ht(Ee), Ee !== mt || Ee.tag !== 5 && Ee.tag !== 6) && (Ee = null)) : (ke = null, Ee = de), ke !== Ee)) {
            if (Me = pg, xe = "onMouseLeave", re = "onMouseEnter", Z = "mouse", (n === "pointerout" || n === "pointerover") && (Me = mg, xe = "onPointerLeave", re = "onPointerEnter", Z = "pointer"), mt = ke == null ? me : Xi(ke), oe = Ee == null ? me : Xi(Ee), me = new Me(xe, Z + "leave", ke, l, ge), me.target = mt, me.relatedTarget = oe, xe = null, Ko(ge) === de && (Me = new Me(re, Z + "enter", Ee, l, ge), Me.target = oe, Me.relatedTarget = mt, xe = Me), mt = xe, ke && Ee) t: {
              for (Me = ke, re = Ee, Z = 0, oe = Me; oe; oe = Yi(oe)) Z++;
              for (oe = 0, xe = re; xe; xe = Yi(xe)) oe++;
              for (; 0 < Z - oe; ) Me = Yi(Me), Z--;
              for (; 0 < oe - Z; ) re = Yi(re), oe--;
              for (; Z--; ) {
                if (Me === re || re !== null && Me === re.alternate) break t;
                Me = Yi(Me), re = Yi(re);
              }
              Me = null;
            }
            else Me = null;
            ke !== null && Vg(ve, me, ke, Me, !1), Ee !== null && mt !== null && Vg(ve, mt, Ee, Me, !0);
          }
        }
        e: {
          if (me = de ? Xi(de) : window, ke = me.nodeName && me.nodeName.toLowerCase(), ke === "select" || ke === "input" && me.type === "file") var Ne = KC;
          else if (bg(me)) if (_g) Ne = eE;
          else {
            Ne = ZC;
            var De = QC;
          }
          else (ke = me.nodeName) && ke.toLowerCase() === "input" && (me.type === "checkbox" || me.type === "radio") && (Ne = JC);
          if (Ne && (Ne = Ne(n, de))) {
            kg(ve, Ne, l, ge);
            break e;
          }
          De && De(n, me, de), n === "focusout" && (De = me._wrapperState) && De.controlled && me.type === "number" && qe(me, "number", me.value);
        }
        switch (De = de ? Xi(de) : window, n) {
          case "focusin":
            (bg(De) || De.contentEditable === "true") && (Wi = De, zd = de, sa = null);
            break;
          case "focusout":
            sa = zd = Wi = null;
            break;
          case "mousedown":
            Ad = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ad = !1, Rg(ve, l, ge);
            break;
          case "selectionchange":
            if (rE) break;
          case "keydown":
          case "keyup":
            Rg(ve, l, ge);
        }
        var ze;
        if (Rd) e: {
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
        else Bi ? xg(n, l) && (Ae = "onCompositionEnd") : n === "keydown" && l.keyCode === 229 && (Ae = "onCompositionStart");
        Ae && (gg && l.locale !== "ko" && (Bi || Ae !== "onCompositionStart" ? Ae === "onCompositionEnd" && Bi && (ze = dg()) : (lo = ge, Cd = "value" in lo ? lo.value : lo.textContent, Bi = !0)), De = Al(de, Ae), 0 < De.length && (Ae = new hg(Ae, n, null, l, ge), ve.push({ event: Ae, listeners: De }), ze ? Ae.data = ze : (ze = wg(l), ze !== null && (Ae.data = ze)))), (ze = UC ? YC(n, l) : GC(n, l)) && (de = Al(de, "onBeforeInput"), 0 < de.length && (ge = new hg("onBeforeInput", "beforeinput", null, l, ge), ve.push({ event: ge, listeners: de }), ge.data = ze));
      }
      Fg(ve, o);
    });
  }
  function ca(n, o, l) {
    return { instance: n, listener: o, currentTarget: l };
  }
  function Al(n, o) {
    for (var l = o + "Capture", d = []; n !== null; ) {
      var x = n, S = x.stateNode;
      x.tag === 5 && S !== null && (x = S, S = ar(n, l), S != null && d.unshift(ca(n, S, x)), S = ar(n, o), S != null && d.push(ca(n, S, x))), n = n.return;
    }
    return d;
  }
  function Yi(n) {
    if (n === null) return null;
    do
      n = n.return;
    while (n && n.tag !== 5);
    return n || null;
  }
  function Vg(n, o, l, d, x) {
    for (var S = o._reactName, P = []; l !== null && l !== d; ) {
      var B = l, G = B.alternate, de = B.stateNode;
      if (G !== null && G === d) break;
      B.tag === 5 && de !== null && (B = de, x ? (G = ar(l, S), G != null && P.unshift(ca(l, G, B))) : x || (G = ar(l, S), G != null && P.push(ca(l, G, B)))), l = l.return;
    }
    P.length !== 0 && n.push({ event: o, listeners: P });
  }
  var aE = /\r\n?/g, lE = /\u0000|\uFFFD/g;
  function Bg(n) {
    return (typeof n == "string" ? n : "" + n).replace(aE, `
`).replace(lE, "");
  }
  function Ol(n, o, l) {
    if (o = Bg(o), Bg(n) !== o && l) throw Error(r(425));
  }
  function Ll() {
  }
  var Vd = null, Bd = null;
  function Wd(n, o) {
    return n === "textarea" || n === "noscript" || typeof o.children == "string" || typeof o.children == "number" || typeof o.dangerouslySetInnerHTML == "object" && o.dangerouslySetInnerHTML !== null && o.dangerouslySetInnerHTML.__html != null;
  }
  var Ud = typeof setTimeout == "function" ? setTimeout : void 0, cE = typeof clearTimeout == "function" ? clearTimeout : void 0, Wg = typeof Promise == "function" ? Promise : void 0, uE = typeof queueMicrotask == "function" ? queueMicrotask : typeof Wg < "u" ? function(n) {
    return Wg.resolve(null).then(n).catch(dE);
  } : Ud;
  function dE(n) {
    setTimeout(function() {
      throw n;
    });
  }
  function Yd(n, o) {
    var l = o, d = 0;
    do {
      var x = l.nextSibling;
      if (n.removeChild(l), x && x.nodeType === 8) if (l = x.data, l === "/$") {
        if (d === 0) {
          n.removeChild(x), Js(o);
          return;
        }
        d--;
      } else l !== "$" && l !== "$?" && l !== "$!" || d++;
      l = x;
    } while (l);
    Js(o);
  }
  function uo(n) {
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
  function Ug(n) {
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
  var Gi = Math.random().toString(36).slice(2), cr = "__reactFiber$" + Gi, ua = "__reactProps$" + Gi, Nr = "__reactContainer$" + Gi, Gd = "__reactEvents$" + Gi, fE = "__reactListeners$" + Gi, pE = "__reactHandles$" + Gi;
  function Ko(n) {
    var o = n[cr];
    if (o) return o;
    for (var l = n.parentNode; l; ) {
      if (o = l[Nr] || l[cr]) {
        if (l = o.alternate, o.child !== null || l !== null && l.child !== null) for (n = Ug(n); n !== null; ) {
          if (l = n[cr]) return l;
          n = Ug(n);
        }
        return o;
      }
      n = l, l = n.parentNode;
    }
    return null;
  }
  function da(n) {
    return n = n[cr] || n[Nr], !n || n.tag !== 5 && n.tag !== 6 && n.tag !== 13 && n.tag !== 3 ? null : n;
  }
  function Xi(n) {
    if (n.tag === 5 || n.tag === 6) return n.stateNode;
    throw Error(r(33));
  }
  function $l(n) {
    return n[ua] || null;
  }
  var Xd = [], qi = -1;
  function fo(n) {
    return { current: n };
  }
  function it(n) {
    0 > qi || (n.current = Xd[qi], Xd[qi] = null, qi--);
  }
  function tt(n, o) {
    qi++, Xd[qi] = n.current, n.current = o;
  }
  var po = {}, Yt = fo(po), rn = fo(!1), Qo = po;
  function Ki(n, o) {
    var l = n.type.contextTypes;
    if (!l) return po;
    var d = n.stateNode;
    if (d && d.__reactInternalMemoizedUnmaskedChildContext === o) return d.__reactInternalMemoizedMaskedChildContext;
    var x = {}, S;
    for (S in l) x[S] = o[S];
    return d && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = o, n.__reactInternalMemoizedMaskedChildContext = x), x;
  }
  function on(n) {
    return n = n.childContextTypes, n != null;
  }
  function Fl() {
    it(rn), it(Yt);
  }
  function Yg(n, o, l) {
    if (Yt.current !== po) throw Error(r(168));
    tt(Yt, o), tt(rn, l);
  }
  function Gg(n, o, l) {
    var d = n.stateNode;
    if (o = o.childContextTypes, typeof d.getChildContext != "function") return l;
    d = d.getChildContext();
    for (var x in d) if (!(x in o)) throw Error(r(108, ue(n) || "Unknown", x));
    return O({}, l, d);
  }
  function Hl(n) {
    return n = (n = n.stateNode) && n.__reactInternalMemoizedMergedChildContext || po, Qo = Yt.current, tt(Yt, n), tt(rn, rn.current), !0;
  }
  function Xg(n, o, l) {
    var d = n.stateNode;
    if (!d) throw Error(r(169));
    l ? (n = Gg(n, o, Qo), d.__reactInternalMemoizedMergedChildContext = n, it(rn), it(Yt), tt(Yt, n)) : it(rn), tt(rn, l);
  }
  var Pr = null, Vl = !1, qd = !1;
  function qg(n) {
    Pr === null ? Pr = [n] : Pr.push(n);
  }
  function hE(n) {
    Vl = !0, qg(n);
  }
  function ho() {
    if (!qd && Pr !== null) {
      qd = !0;
      var n = 0, o = Qe;
      try {
        var l = Pr;
        for (Qe = 1; n < l.length; n++) {
          var d = l[n];
          do
            d = d(!0);
          while (d !== null);
        }
        Pr = null, Vl = !1;
      } catch (x) {
        throw Pr !== null && (Pr = Pr.slice(n + 1)), Er(dt, ho), x;
      } finally {
        Qe = o, qd = !1;
      }
    }
    return null;
  }
  var Qi = [], Zi = 0, Bl = null, Wl = 0, En = [], Mn = 0, Zo = null, jr = 1, Rr = "";
  function Jo(n, o) {
    Qi[Zi++] = Wl, Qi[Zi++] = Bl, Bl = n, Wl = o;
  }
  function Kg(n, o, l) {
    En[Mn++] = jr, En[Mn++] = Rr, En[Mn++] = Zo, Zo = n;
    var d = jr;
    n = Rr;
    var x = 32 - mn(d) - 1;
    d &= ~(1 << x), l += 1;
    var S = 32 - mn(o) + x;
    if (30 < S) {
      var P = x - x % 5;
      S = (d & (1 << P) - 1).toString(32), d >>= P, x -= P, jr = 1 << 32 - mn(o) + x | l << x | d, Rr = S + n;
    } else jr = 1 << S | l << x | d, Rr = n;
  }
  function Kd(n) {
    n.return !== null && (Jo(n, 1), Kg(n, 1, 0));
  }
  function Qd(n) {
    for (; n === Bl; ) Bl = Qi[--Zi], Qi[Zi] = null, Wl = Qi[--Zi], Qi[Zi] = null;
    for (; n === Zo; ) Zo = En[--Mn], En[Mn] = null, Rr = En[--Mn], En[Mn] = null, jr = En[--Mn], En[Mn] = null;
  }
  var yn = null, vn = null, at = !1, Bn = null;
  function Qg(n, o) {
    var l = Rn(5, null, null, 0);
    l.elementType = "DELETED", l.stateNode = o, l.return = n, o = n.deletions, o === null ? (n.deletions = [l], n.flags |= 16) : o.push(l);
  }
  function Zg(n, o) {
    switch (n.tag) {
      case 5:
        var l = n.type;
        return o = o.nodeType !== 1 || l.toLowerCase() !== o.nodeName.toLowerCase() ? null : o, o !== null ? (n.stateNode = o, yn = n, vn = uo(o.firstChild), !0) : !1;
      case 6:
        return o = n.pendingProps === "" || o.nodeType !== 3 ? null : o, o !== null ? (n.stateNode = o, yn = n, vn = null, !0) : !1;
      case 13:
        return o = o.nodeType !== 8 ? null : o, o !== null ? (l = Zo !== null ? { id: jr, overflow: Rr } : null, n.memoizedState = { dehydrated: o, treeContext: l, retryLane: 1073741824 }, l = Rn(18, null, null, 0), l.stateNode = o, l.return = n, n.child = l, yn = n, vn = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Zd(n) {
    return (n.mode & 1) !== 0 && (n.flags & 128) === 0;
  }
  function Jd(n) {
    if (at) {
      var o = vn;
      if (o) {
        var l = o;
        if (!Zg(n, o)) {
          if (Zd(n)) throw Error(r(418));
          o = uo(l.nextSibling);
          var d = yn;
          o && Zg(n, o) ? Qg(d, l) : (n.flags = n.flags & -4097 | 2, at = !1, yn = n);
        }
      } else {
        if (Zd(n)) throw Error(r(418));
        n.flags = n.flags & -4097 | 2, at = !1, yn = n;
      }
    }
  }
  function Jg(n) {
    for (n = n.return; n !== null && n.tag !== 5 && n.tag !== 3 && n.tag !== 13; ) n = n.return;
    yn = n;
  }
  function Ul(n) {
    if (n !== yn) return !1;
    if (!at) return Jg(n), at = !0, !1;
    var o;
    if ((o = n.tag !== 3) && !(o = n.tag !== 5) && (o = n.type, o = o !== "head" && o !== "body" && !Wd(n.type, n.memoizedProps)), o && (o = vn)) {
      if (Zd(n)) throw e0(), Error(r(418));
      for (; o; ) Qg(n, o), o = uo(o.nextSibling);
    }
    if (Jg(n), n.tag === 13) {
      if (n = n.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(r(317));
      e: {
        for (n = n.nextSibling, o = 0; n; ) {
          if (n.nodeType === 8) {
            var l = n.data;
            if (l === "/$") {
              if (o === 0) {
                vn = uo(n.nextSibling);
                break e;
              }
              o--;
            } else l !== "$" && l !== "$!" && l !== "$?" || o++;
          }
          n = n.nextSibling;
        }
        vn = null;
      }
    } else vn = yn ? uo(n.stateNode.nextSibling) : null;
    return !0;
  }
  function e0() {
    for (var n = vn; n; ) n = uo(n.nextSibling);
  }
  function Ji() {
    vn = yn = null, at = !1;
  }
  function ef(n) {
    Bn === null ? Bn = [n] : Bn.push(n);
  }
  var mE = M.ReactCurrentBatchConfig;
  function fa(n, o, l) {
    if (n = l.ref, n !== null && typeof n != "function" && typeof n != "object") {
      if (l._owner) {
        if (l = l._owner, l) {
          if (l.tag !== 1) throw Error(r(309));
          var d = l.stateNode;
        }
        if (!d) throw Error(r(147, n));
        var x = d, S = "" + n;
        return o !== null && o.ref !== null && typeof o.ref == "function" && o.ref._stringRef === S ? o.ref : (o = function(P) {
          var B = x.refs;
          P === null ? delete B[S] : B[S] = P;
        }, o._stringRef = S, o);
      }
      if (typeof n != "string") throw Error(r(284));
      if (!l._owner) throw Error(r(290, n));
    }
    return n;
  }
  function Yl(n, o) {
    throw n = Object.prototype.toString.call(o), Error(r(31, n === "[object Object]" ? "object with keys {" + Object.keys(o).join(", ") + "}" : n));
  }
  function t0(n) {
    var o = n._init;
    return o(n._payload);
  }
  function n0(n) {
    function o(re, Z) {
      if (n) {
        var oe = re.deletions;
        oe === null ? (re.deletions = [Z], re.flags |= 16) : oe.push(Z);
      }
    }
    function l(re, Z) {
      if (!n) return null;
      for (; Z !== null; ) o(re, Z), Z = Z.sibling;
      return null;
    }
    function d(re, Z) {
      for (re = /* @__PURE__ */ new Map(); Z !== null; ) Z.key !== null ? re.set(Z.key, Z) : re.set(Z.index, Z), Z = Z.sibling;
      return re;
    }
    function x(re, Z) {
      return re = ko(re, Z), re.index = 0, re.sibling = null, re;
    }
    function S(re, Z, oe) {
      return re.index = oe, n ? (oe = re.alternate, oe !== null ? (oe = oe.index, oe < Z ? (re.flags |= 2, Z) : oe) : (re.flags |= 2, Z)) : (re.flags |= 1048576, Z);
    }
    function P(re) {
      return n && re.alternate === null && (re.flags |= 2), re;
    }
    function B(re, Z, oe, xe) {
      return Z === null || Z.tag !== 6 ? (Z = Yf(oe, re.mode, xe), Z.return = re, Z) : (Z = x(Z, oe), Z.return = re, Z);
    }
    function G(re, Z, oe, xe) {
      var Ne = oe.type;
      return Ne === A ? ge(re, Z, oe.props.children, xe, oe.key) : Z !== null && (Z.elementType === Ne || typeof Ne == "object" && Ne !== null && Ne.$$typeof === F && t0(Ne) === Z.type) ? (xe = x(Z, oe.props), xe.ref = fa(re, Z, oe), xe.return = re, xe) : (xe = gc(oe.type, oe.key, oe.props, null, re.mode, xe), xe.ref = fa(re, Z, oe), xe.return = re, xe);
    }
    function de(re, Z, oe, xe) {
      return Z === null || Z.tag !== 4 || Z.stateNode.containerInfo !== oe.containerInfo || Z.stateNode.implementation !== oe.implementation ? (Z = Gf(oe, re.mode, xe), Z.return = re, Z) : (Z = x(Z, oe.children || []), Z.return = re, Z);
    }
    function ge(re, Z, oe, xe, Ne) {
      return Z === null || Z.tag !== 7 ? (Z = ai(oe, re.mode, xe, Ne), Z.return = re, Z) : (Z = x(Z, oe), Z.return = re, Z);
    }
    function ve(re, Z, oe) {
      if (typeof Z == "string" && Z !== "" || typeof Z == "number") return Z = Yf("" + Z, re.mode, oe), Z.return = re, Z;
      if (typeof Z == "object" && Z !== null) {
        switch (Z.$$typeof) {
          case z:
            return oe = gc(Z.type, Z.key, Z.props, null, re.mode, oe), oe.ref = fa(re, null, Z), oe.return = re, oe;
          case j:
            return Z = Gf(Z, re.mode, oe), Z.return = re, Z;
          case F:
            var xe = Z._init;
            return ve(re, xe(Z._payload), oe);
        }
        if (rt(Z) || $(Z)) return Z = ai(Z, re.mode, oe, null), Z.return = re, Z;
        Yl(re, Z);
      }
      return null;
    }
    function me(re, Z, oe, xe) {
      var Ne = Z !== null ? Z.key : null;
      if (typeof oe == "string" && oe !== "" || typeof oe == "number") return Ne !== null ? null : B(re, Z, "" + oe, xe);
      if (typeof oe == "object" && oe !== null) {
        switch (oe.$$typeof) {
          case z:
            return oe.key === Ne ? G(re, Z, oe, xe) : null;
          case j:
            return oe.key === Ne ? de(re, Z, oe, xe) : null;
          case F:
            return Ne = oe._init, me(
              re,
              Z,
              Ne(oe._payload),
              xe
            );
        }
        if (rt(oe) || $(oe)) return Ne !== null ? null : ge(re, Z, oe, xe, null);
        Yl(re, oe);
      }
      return null;
    }
    function ke(re, Z, oe, xe, Ne) {
      if (typeof xe == "string" && xe !== "" || typeof xe == "number") return re = re.get(oe) || null, B(Z, re, "" + xe, Ne);
      if (typeof xe == "object" && xe !== null) {
        switch (xe.$$typeof) {
          case z:
            return re = re.get(xe.key === null ? oe : xe.key) || null, G(Z, re, xe, Ne);
          case j:
            return re = re.get(xe.key === null ? oe : xe.key) || null, de(Z, re, xe, Ne);
          case F:
            var De = xe._init;
            return ke(re, Z, oe, De(xe._payload), Ne);
        }
        if (rt(xe) || $(xe)) return re = re.get(oe) || null, ge(Z, re, xe, Ne, null);
        Yl(Z, xe);
      }
      return null;
    }
    function Ee(re, Z, oe, xe) {
      for (var Ne = null, De = null, ze = Z, Ae = Z = 0, zt = null; ze !== null && Ae < oe.length; Ae++) {
        ze.index > Ae ? (zt = ze, ze = null) : zt = ze.sibling;
        var Ge = me(re, ze, oe[Ae], xe);
        if (Ge === null) {
          ze === null && (ze = zt);
          break;
        }
        n && ze && Ge.alternate === null && o(re, ze), Z = S(Ge, Z, Ae), De === null ? Ne = Ge : De.sibling = Ge, De = Ge, ze = zt;
      }
      if (Ae === oe.length) return l(re, ze), at && Jo(re, Ae), Ne;
      if (ze === null) {
        for (; Ae < oe.length; Ae++) ze = ve(re, oe[Ae], xe), ze !== null && (Z = S(ze, Z, Ae), De === null ? Ne = ze : De.sibling = ze, De = ze);
        return at && Jo(re, Ae), Ne;
      }
      for (ze = d(re, ze); Ae < oe.length; Ae++) zt = ke(ze, re, Ae, oe[Ae], xe), zt !== null && (n && zt.alternate !== null && ze.delete(zt.key === null ? Ae : zt.key), Z = S(zt, Z, Ae), De === null ? Ne = zt : De.sibling = zt, De = zt);
      return n && ze.forEach(function(_o) {
        return o(re, _o);
      }), at && Jo(re, Ae), Ne;
    }
    function Me(re, Z, oe, xe) {
      var Ne = $(oe);
      if (typeof Ne != "function") throw Error(r(150));
      if (oe = Ne.call(oe), oe == null) throw Error(r(151));
      for (var De = Ne = null, ze = Z, Ae = Z = 0, zt = null, Ge = oe.next(); ze !== null && !Ge.done; Ae++, Ge = oe.next()) {
        ze.index > Ae ? (zt = ze, ze = null) : zt = ze.sibling;
        var _o = me(re, ze, Ge.value, xe);
        if (_o === null) {
          ze === null && (ze = zt);
          break;
        }
        n && ze && _o.alternate === null && o(re, ze), Z = S(_o, Z, Ae), De === null ? Ne = _o : De.sibling = _o, De = _o, ze = zt;
      }
      if (Ge.done) return l(
        re,
        ze
      ), at && Jo(re, Ae), Ne;
      if (ze === null) {
        for (; !Ge.done; Ae++, Ge = oe.next()) Ge = ve(re, Ge.value, xe), Ge !== null && (Z = S(Ge, Z, Ae), De === null ? Ne = Ge : De.sibling = Ge, De = Ge);
        return at && Jo(re, Ae), Ne;
      }
      for (ze = d(re, ze); !Ge.done; Ae++, Ge = oe.next()) Ge = ke(ze, re, Ae, Ge.value, xe), Ge !== null && (n && Ge.alternate !== null && ze.delete(Ge.key === null ? Ae : Ge.key), Z = S(Ge, Z, Ae), De === null ? Ne = Ge : De.sibling = Ge, De = Ge);
      return n && ze.forEach(function(XE) {
        return o(re, XE);
      }), at && Jo(re, Ae), Ne;
    }
    function mt(re, Z, oe, xe) {
      if (typeof oe == "object" && oe !== null && oe.type === A && oe.key === null && (oe = oe.props.children), typeof oe == "object" && oe !== null) {
        switch (oe.$$typeof) {
          case z:
            e: {
              for (var Ne = oe.key, De = Z; De !== null; ) {
                if (De.key === Ne) {
                  if (Ne = oe.type, Ne === A) {
                    if (De.tag === 7) {
                      l(re, De.sibling), Z = x(De, oe.props.children), Z.return = re, re = Z;
                      break e;
                    }
                  } else if (De.elementType === Ne || typeof Ne == "object" && Ne !== null && Ne.$$typeof === F && t0(Ne) === De.type) {
                    l(re, De.sibling), Z = x(De, oe.props), Z.ref = fa(re, De, oe), Z.return = re, re = Z;
                    break e;
                  }
                  l(re, De);
                  break;
                } else o(re, De);
                De = De.sibling;
              }
              oe.type === A ? (Z = ai(oe.props.children, re.mode, xe, oe.key), Z.return = re, re = Z) : (xe = gc(oe.type, oe.key, oe.props, null, re.mode, xe), xe.ref = fa(re, Z, oe), xe.return = re, re = xe);
            }
            return P(re);
          case j:
            e: {
              for (De = oe.key; Z !== null; ) {
                if (Z.key === De) if (Z.tag === 4 && Z.stateNode.containerInfo === oe.containerInfo && Z.stateNode.implementation === oe.implementation) {
                  l(re, Z.sibling), Z = x(Z, oe.children || []), Z.return = re, re = Z;
                  break e;
                } else {
                  l(re, Z);
                  break;
                }
                else o(re, Z);
                Z = Z.sibling;
              }
              Z = Gf(oe, re.mode, xe), Z.return = re, re = Z;
            }
            return P(re);
          case F:
            return De = oe._init, mt(re, Z, De(oe._payload), xe);
        }
        if (rt(oe)) return Ee(re, Z, oe, xe);
        if ($(oe)) return Me(re, Z, oe, xe);
        Yl(re, oe);
      }
      return typeof oe == "string" && oe !== "" || typeof oe == "number" ? (oe = "" + oe, Z !== null && Z.tag === 6 ? (l(re, Z.sibling), Z = x(Z, oe), Z.return = re, re = Z) : (l(re, Z), Z = Yf(oe, re.mode, xe), Z.return = re, re = Z), P(re)) : l(re, Z);
    }
    return mt;
  }
  var es = n0(!0), r0 = n0(!1), Gl = fo(null), Xl = null, ts = null, tf = null;
  function nf() {
    tf = ts = Xl = null;
  }
  function rf(n) {
    var o = Gl.current;
    it(Gl), n._currentValue = o;
  }
  function of(n, o, l) {
    for (; n !== null; ) {
      var d = n.alternate;
      if ((n.childLanes & o) !== o ? (n.childLanes |= o, d !== null && (d.childLanes |= o)) : d !== null && (d.childLanes & o) !== o && (d.childLanes |= o), n === l) break;
      n = n.return;
    }
  }
  function ns(n, o) {
    Xl = n, tf = ts = null, n = n.dependencies, n !== null && n.firstContext !== null && ((n.lanes & o) !== 0 && (sn = !0), n.firstContext = null);
  }
  function Nn(n) {
    var o = n._currentValue;
    if (tf !== n) if (n = { context: n, memoizedValue: o, next: null }, ts === null) {
      if (Xl === null) throw Error(r(308));
      ts = n, Xl.dependencies = { lanes: 0, firstContext: n };
    } else ts = ts.next = n;
    return o;
  }
  var ei = null;
  function sf(n) {
    ei === null ? ei = [n] : ei.push(n);
  }
  function o0(n, o, l, d) {
    var x = o.interleaved;
    return x === null ? (l.next = l, sf(o)) : (l.next = x.next, x.next = l), o.interleaved = l, Ir(n, d);
  }
  function Ir(n, o) {
    n.lanes |= o;
    var l = n.alternate;
    for (l !== null && (l.lanes |= o), l = n, n = n.return; n !== null; ) n.childLanes |= o, l = n.alternate, l !== null && (l.childLanes |= o), l = n, n = n.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var mo = !1;
  function af(n) {
    n.updateQueue = { baseState: n.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function i0(n, o) {
    n = n.updateQueue, o.updateQueue === n && (o.updateQueue = { baseState: n.baseState, firstBaseUpdate: n.firstBaseUpdate, lastBaseUpdate: n.lastBaseUpdate, shared: n.shared, effects: n.effects });
  }
  function Tr(n, o) {
    return { eventTime: n, lane: o, tag: 0, payload: null, callback: null, next: null };
  }
  function go(n, o, l) {
    var d = n.updateQueue;
    if (d === null) return null;
    if (d = d.shared, (Ye & 2) !== 0) {
      var x = d.pending;
      return x === null ? o.next = o : (o.next = x.next, x.next = o), d.pending = o, Ir(n, l);
    }
    return x = d.interleaved, x === null ? (o.next = o, sf(d)) : (o.next = x.next, x.next = o), d.interleaved = o, Ir(n, l);
  }
  function ql(n, o, l) {
    if (o = o.updateQueue, o !== null && (o = o.shared, (l & 4194240) !== 0)) {
      var d = o.lanes;
      d &= n.pendingLanes, l |= d, o.lanes = l, Fi(n, l);
    }
  }
  function s0(n, o) {
    var l = n.updateQueue, d = n.alternate;
    if (d !== null && (d = d.updateQueue, l === d)) {
      var x = null, S = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var P = { eventTime: l.eventTime, lane: l.lane, tag: l.tag, payload: l.payload, callback: l.callback, next: null };
          S === null ? x = S = P : S = S.next = P, l = l.next;
        } while (l !== null);
        S === null ? x = S = o : S = S.next = o;
      } else x = S = o;
      l = { baseState: d.baseState, firstBaseUpdate: x, lastBaseUpdate: S, shared: d.shared, effects: d.effects }, n.updateQueue = l;
      return;
    }
    n = l.lastBaseUpdate, n === null ? l.firstBaseUpdate = o : n.next = o, l.lastBaseUpdate = o;
  }
  function Kl(n, o, l, d) {
    var x = n.updateQueue;
    mo = !1;
    var S = x.firstBaseUpdate, P = x.lastBaseUpdate, B = x.shared.pending;
    if (B !== null) {
      x.shared.pending = null;
      var G = B, de = G.next;
      G.next = null, P === null ? S = de : P.next = de, P = G;
      var ge = n.alternate;
      ge !== null && (ge = ge.updateQueue, B = ge.lastBaseUpdate, B !== P && (B === null ? ge.firstBaseUpdate = de : B.next = de, ge.lastBaseUpdate = G));
    }
    if (S !== null) {
      var ve = x.baseState;
      P = 0, ge = de = G = null, B = S;
      do {
        var me = B.lane, ke = B.eventTime;
        if ((d & me) === me) {
          ge !== null && (ge = ge.next = {
            eventTime: ke,
            lane: 0,
            tag: B.tag,
            payload: B.payload,
            callback: B.callback,
            next: null
          });
          e: {
            var Ee = n, Me = B;
            switch (me = o, ke = l, Me.tag) {
              case 1:
                if (Ee = Me.payload, typeof Ee == "function") {
                  ve = Ee.call(ke, ve, me);
                  break e;
                }
                ve = Ee;
                break e;
              case 3:
                Ee.flags = Ee.flags & -65537 | 128;
              case 0:
                if (Ee = Me.payload, me = typeof Ee == "function" ? Ee.call(ke, ve, me) : Ee, me == null) break e;
                ve = O({}, ve, me);
                break e;
              case 2:
                mo = !0;
            }
          }
          B.callback !== null && B.lane !== 0 && (n.flags |= 64, me = x.effects, me === null ? x.effects = [B] : me.push(B));
        } else ke = { eventTime: ke, lane: me, tag: B.tag, payload: B.payload, callback: B.callback, next: null }, ge === null ? (de = ge = ke, G = ve) : ge = ge.next = ke, P |= me;
        if (B = B.next, B === null) {
          if (B = x.shared.pending, B === null) break;
          me = B, B = me.next, me.next = null, x.lastBaseUpdate = me, x.shared.pending = null;
        }
      } while (!0);
      if (ge === null && (G = ve), x.baseState = G, x.firstBaseUpdate = de, x.lastBaseUpdate = ge, o = x.shared.interleaved, o !== null) {
        x = o;
        do
          P |= x.lane, x = x.next;
        while (x !== o);
      } else S === null && (x.shared.lanes = 0);
      ri |= P, n.lanes = P, n.memoizedState = ve;
    }
  }
  function a0(n, o, l) {
    if (n = o.effects, o.effects = null, n !== null) for (o = 0; o < n.length; o++) {
      var d = n[o], x = d.callback;
      if (x !== null) {
        if (d.callback = null, d = l, typeof x != "function") throw Error(r(191, x));
        x.call(d);
      }
    }
  }
  var pa = {}, ur = fo(pa), ha = fo(pa), ma = fo(pa);
  function ti(n) {
    if (n === pa) throw Error(r(174));
    return n;
  }
  function lf(n, o) {
    switch (tt(ma, o), tt(ha, n), tt(ur, pa), n = o.nodeType, n) {
      case 9:
      case 11:
        o = (o = o.documentElement) ? o.namespaceURI : Qt(null, "");
        break;
      default:
        n = n === 8 ? o.parentNode : o, o = n.namespaceURI || null, n = n.tagName, o = Qt(o, n);
    }
    it(ur), tt(ur, o);
  }
  function rs() {
    it(ur), it(ha), it(ma);
  }
  function l0(n) {
    ti(ma.current);
    var o = ti(ur.current), l = Qt(o, n.type);
    o !== l && (tt(ha, n), tt(ur, l));
  }
  function cf(n) {
    ha.current === n && (it(ur), it(ha));
  }
  var lt = fo(0);
  function Ql(n) {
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
  var uf = [];
  function df() {
    for (var n = 0; n < uf.length; n++) uf[n]._workInProgressVersionPrimary = null;
    uf.length = 0;
  }
  var Zl = M.ReactCurrentDispatcher, ff = M.ReactCurrentBatchConfig, ni = 0, ct = null, Ct = null, Tt = null, Jl = !1, ga = !1, ya = 0, gE = 0;
  function Gt() {
    throw Error(r(321));
  }
  function pf(n, o) {
    if (o === null) return !1;
    for (var l = 0; l < o.length && l < n.length; l++) if (!Vn(n[l], o[l])) return !1;
    return !0;
  }
  function hf(n, o, l, d, x, S) {
    if (ni = S, ct = o, o.memoizedState = null, o.updateQueue = null, o.lanes = 0, Zl.current = n === null || n.memoizedState === null ? wE : bE, n = l(d, x), ga) {
      S = 0;
      do {
        if (ga = !1, ya = 0, 25 <= S) throw Error(r(301));
        S += 1, Tt = Ct = null, o.updateQueue = null, Zl.current = kE, n = l(d, x);
      } while (ga);
    }
    if (Zl.current = nc, o = Ct !== null && Ct.next !== null, ni = 0, Tt = Ct = ct = null, Jl = !1, o) throw Error(r(300));
    return n;
  }
  function mf() {
    var n = ya !== 0;
    return ya = 0, n;
  }
  function dr() {
    var n = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Tt === null ? ct.memoizedState = Tt = n : Tt = Tt.next = n, Tt;
  }
  function Pn() {
    if (Ct === null) {
      var n = ct.alternate;
      n = n !== null ? n.memoizedState : null;
    } else n = Ct.next;
    var o = Tt === null ? ct.memoizedState : Tt.next;
    if (o !== null) Tt = o, Ct = n;
    else {
      if (n === null) throw Error(r(310));
      Ct = n, n = { memoizedState: Ct.memoizedState, baseState: Ct.baseState, baseQueue: Ct.baseQueue, queue: Ct.queue, next: null }, Tt === null ? ct.memoizedState = Tt = n : Tt = Tt.next = n;
    }
    return Tt;
  }
  function va(n, o) {
    return typeof o == "function" ? o(n) : o;
  }
  function gf(n) {
    var o = Pn(), l = o.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = n;
    var d = Ct, x = d.baseQueue, S = l.pending;
    if (S !== null) {
      if (x !== null) {
        var P = x.next;
        x.next = S.next, S.next = P;
      }
      d.baseQueue = x = S, l.pending = null;
    }
    if (x !== null) {
      S = x.next, d = d.baseState;
      var B = P = null, G = null, de = S;
      do {
        var ge = de.lane;
        if ((ni & ge) === ge) G !== null && (G = G.next = { lane: 0, action: de.action, hasEagerState: de.hasEagerState, eagerState: de.eagerState, next: null }), d = de.hasEagerState ? de.eagerState : n(d, de.action);
        else {
          var ve = {
            lane: ge,
            action: de.action,
            hasEagerState: de.hasEagerState,
            eagerState: de.eagerState,
            next: null
          };
          G === null ? (B = G = ve, P = d) : G = G.next = ve, ct.lanes |= ge, ri |= ge;
        }
        de = de.next;
      } while (de !== null && de !== S);
      G === null ? P = d : G.next = B, Vn(d, o.memoizedState) || (sn = !0), o.memoizedState = d, o.baseState = P, o.baseQueue = G, l.lastRenderedState = d;
    }
    if (n = l.interleaved, n !== null) {
      x = n;
      do
        S = x.lane, ct.lanes |= S, ri |= S, x = x.next;
      while (x !== n);
    } else x === null && (l.lanes = 0);
    return [o.memoizedState, l.dispatch];
  }
  function yf(n) {
    var o = Pn(), l = o.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = n;
    var d = l.dispatch, x = l.pending, S = o.memoizedState;
    if (x !== null) {
      l.pending = null;
      var P = x = x.next;
      do
        S = n(S, P.action), P = P.next;
      while (P !== x);
      Vn(S, o.memoizedState) || (sn = !0), o.memoizedState = S, o.baseQueue === null && (o.baseState = S), l.lastRenderedState = S;
    }
    return [S, d];
  }
  function c0() {
  }
  function u0(n, o) {
    var l = ct, d = Pn(), x = o(), S = !Vn(d.memoizedState, x);
    if (S && (d.memoizedState = x, sn = !0), d = d.queue, vf(p0.bind(null, l, d, n), [n]), d.getSnapshot !== o || S || Tt !== null && Tt.memoizedState.tag & 1) {
      if (l.flags |= 2048, xa(9, f0.bind(null, l, d, x, o), void 0, null), Dt === null) throw Error(r(349));
      (ni & 30) !== 0 || d0(l, o, x);
    }
    return x;
  }
  function d0(n, o, l) {
    n.flags |= 16384, n = { getSnapshot: o, value: l }, o = ct.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, ct.updateQueue = o, o.stores = [n]) : (l = o.stores, l === null ? o.stores = [n] : l.push(n));
  }
  function f0(n, o, l, d) {
    o.value = l, o.getSnapshot = d, h0(o) && m0(n);
  }
  function p0(n, o, l) {
    return l(function() {
      h0(o) && m0(n);
    });
  }
  function h0(n) {
    var o = n.getSnapshot;
    n = n.value;
    try {
      var l = o();
      return !Vn(n, l);
    } catch {
      return !0;
    }
  }
  function m0(n) {
    var o = Ir(n, 1);
    o !== null && Gn(o, n, 1, -1);
  }
  function g0(n) {
    var o = dr();
    return typeof n == "function" && (n = n()), o.memoizedState = o.baseState = n, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: va, lastRenderedState: n }, o.queue = n, n = n.dispatch = xE.bind(null, ct, n), [o.memoizedState, n];
  }
  function xa(n, o, l, d) {
    return n = { tag: n, create: o, destroy: l, deps: d, next: null }, o = ct.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, ct.updateQueue = o, o.lastEffect = n.next = n) : (l = o.lastEffect, l === null ? o.lastEffect = n.next = n : (d = l.next, l.next = n, n.next = d, o.lastEffect = n)), n;
  }
  function y0() {
    return Pn().memoizedState;
  }
  function ec(n, o, l, d) {
    var x = dr();
    ct.flags |= n, x.memoizedState = xa(1 | o, l, void 0, d === void 0 ? null : d);
  }
  function tc(n, o, l, d) {
    var x = Pn();
    d = d === void 0 ? null : d;
    var S = void 0;
    if (Ct !== null) {
      var P = Ct.memoizedState;
      if (S = P.destroy, d !== null && pf(d, P.deps)) {
        x.memoizedState = xa(o, l, S, d);
        return;
      }
    }
    ct.flags |= n, x.memoizedState = xa(1 | o, l, S, d);
  }
  function v0(n, o) {
    return ec(8390656, 8, n, o);
  }
  function vf(n, o) {
    return tc(2048, 8, n, o);
  }
  function x0(n, o) {
    return tc(4, 2, n, o);
  }
  function w0(n, o) {
    return tc(4, 4, n, o);
  }
  function b0(n, o) {
    if (typeof o == "function") return n = n(), o(n), function() {
      o(null);
    };
    if (o != null) return n = n(), o.current = n, function() {
      o.current = null;
    };
  }
  function k0(n, o, l) {
    return l = l != null ? l.concat([n]) : null, tc(4, 4, b0.bind(null, o, n), l);
  }
  function xf() {
  }
  function _0(n, o) {
    var l = Pn();
    o = o === void 0 ? null : o;
    var d = l.memoizedState;
    return d !== null && o !== null && pf(o, d[1]) ? d[0] : (l.memoizedState = [n, o], n);
  }
  function S0(n, o) {
    var l = Pn();
    o = o === void 0 ? null : o;
    var d = l.memoizedState;
    return d !== null && o !== null && pf(o, d[1]) ? d[0] : (n = n(), l.memoizedState = [n, o], n);
  }
  function C0(n, o, l) {
    return (ni & 21) === 0 ? (n.baseState && (n.baseState = !1, sn = !0), n.memoizedState = l) : (Vn(l, o) || (l = _l(), ct.lanes |= l, ri |= l, n.baseState = !0), o);
  }
  function yE(n, o) {
    var l = Qe;
    Qe = l !== 0 && 4 > l ? l : 4, n(!0);
    var d = ff.transition;
    ff.transition = {};
    try {
      n(!1), o();
    } finally {
      Qe = l, ff.transition = d;
    }
  }
  function E0() {
    return Pn().memoizedState;
  }
  function vE(n, o, l) {
    var d = wo(n);
    if (l = { lane: d, action: l, hasEagerState: !1, eagerState: null, next: null }, M0(n)) N0(o, l);
    else if (l = o0(n, o, l, d), l !== null) {
      var x = Jt();
      Gn(l, n, d, x), P0(l, o, d);
    }
  }
  function xE(n, o, l) {
    var d = wo(n), x = { lane: d, action: l, hasEagerState: !1, eagerState: null, next: null };
    if (M0(n)) N0(o, x);
    else {
      var S = n.alternate;
      if (n.lanes === 0 && (S === null || S.lanes === 0) && (S = o.lastRenderedReducer, S !== null)) try {
        var P = o.lastRenderedState, B = S(P, l);
        if (x.hasEagerState = !0, x.eagerState = B, Vn(B, P)) {
          var G = o.interleaved;
          G === null ? (x.next = x, sf(o)) : (x.next = G.next, G.next = x), o.interleaved = x;
          return;
        }
      } catch {
      } finally {
      }
      l = o0(n, o, x, d), l !== null && (x = Jt(), Gn(l, n, d, x), P0(l, o, d));
    }
  }
  function M0(n) {
    var o = n.alternate;
    return n === ct || o !== null && o === ct;
  }
  function N0(n, o) {
    ga = Jl = !0;
    var l = n.pending;
    l === null ? o.next = o : (o.next = l.next, l.next = o), n.pending = o;
  }
  function P0(n, o, l) {
    if ((l & 4194240) !== 0) {
      var d = o.lanes;
      d &= n.pendingLanes, l |= d, o.lanes = l, Fi(n, l);
    }
  }
  var nc = { readContext: Nn, useCallback: Gt, useContext: Gt, useEffect: Gt, useImperativeHandle: Gt, useInsertionEffect: Gt, useLayoutEffect: Gt, useMemo: Gt, useReducer: Gt, useRef: Gt, useState: Gt, useDebugValue: Gt, useDeferredValue: Gt, useTransition: Gt, useMutableSource: Gt, useSyncExternalStore: Gt, useId: Gt, unstable_isNewReconciler: !1 }, wE = { readContext: Nn, useCallback: function(n, o) {
    return dr().memoizedState = [n, o === void 0 ? null : o], n;
  }, useContext: Nn, useEffect: v0, useImperativeHandle: function(n, o, l) {
    return l = l != null ? l.concat([n]) : null, ec(
      4194308,
      4,
      b0.bind(null, o, n),
      l
    );
  }, useLayoutEffect: function(n, o) {
    return ec(4194308, 4, n, o);
  }, useInsertionEffect: function(n, o) {
    return ec(4, 2, n, o);
  }, useMemo: function(n, o) {
    var l = dr();
    return o = o === void 0 ? null : o, n = n(), l.memoizedState = [n, o], n;
  }, useReducer: function(n, o, l) {
    var d = dr();
    return o = l !== void 0 ? l(o) : o, d.memoizedState = d.baseState = o, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: n, lastRenderedState: o }, d.queue = n, n = n.dispatch = vE.bind(null, ct, n), [d.memoizedState, n];
  }, useRef: function(n) {
    var o = dr();
    return n = { current: n }, o.memoizedState = n;
  }, useState: g0, useDebugValue: xf, useDeferredValue: function(n) {
    return dr().memoizedState = n;
  }, useTransition: function() {
    var n = g0(!1), o = n[0];
    return n = yE.bind(null, n[1]), dr().memoizedState = n, [o, n];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(n, o, l) {
    var d = ct, x = dr();
    if (at) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else {
      if (l = o(), Dt === null) throw Error(r(349));
      (ni & 30) !== 0 || d0(d, o, l);
    }
    x.memoizedState = l;
    var S = { value: l, getSnapshot: o };
    return x.queue = S, v0(p0.bind(
      null,
      d,
      S,
      n
    ), [n]), d.flags |= 2048, xa(9, f0.bind(null, d, S, l, o), void 0, null), l;
  }, useId: function() {
    var n = dr(), o = Dt.identifierPrefix;
    if (at) {
      var l = Rr, d = jr;
      l = (d & ~(1 << 32 - mn(d) - 1)).toString(32) + l, o = ":" + o + "R" + l, l = ya++, 0 < l && (o += "H" + l.toString(32)), o += ":";
    } else l = gE++, o = ":" + o + "r" + l.toString(32) + ":";
    return n.memoizedState = o;
  }, unstable_isNewReconciler: !1 }, bE = {
    readContext: Nn,
    useCallback: _0,
    useContext: Nn,
    useEffect: vf,
    useImperativeHandle: k0,
    useInsertionEffect: x0,
    useLayoutEffect: w0,
    useMemo: S0,
    useReducer: gf,
    useRef: y0,
    useState: function() {
      return gf(va);
    },
    useDebugValue: xf,
    useDeferredValue: function(n) {
      var o = Pn();
      return C0(o, Ct.memoizedState, n);
    },
    useTransition: function() {
      var n = gf(va)[0], o = Pn().memoizedState;
      return [n, o];
    },
    useMutableSource: c0,
    useSyncExternalStore: u0,
    useId: E0,
    unstable_isNewReconciler: !1
  }, kE = { readContext: Nn, useCallback: _0, useContext: Nn, useEffect: vf, useImperativeHandle: k0, useInsertionEffect: x0, useLayoutEffect: w0, useMemo: S0, useReducer: yf, useRef: y0, useState: function() {
    return yf(va);
  }, useDebugValue: xf, useDeferredValue: function(n) {
    var o = Pn();
    return Ct === null ? o.memoizedState = n : C0(o, Ct.memoizedState, n);
  }, useTransition: function() {
    var n = yf(va)[0], o = Pn().memoizedState;
    return [n, o];
  }, useMutableSource: c0, useSyncExternalStore: u0, useId: E0, unstable_isNewReconciler: !1 };
  function Wn(n, o) {
    if (n && n.defaultProps) {
      o = O({}, o), n = n.defaultProps;
      for (var l in n) o[l] === void 0 && (o[l] = n[l]);
      return o;
    }
    return o;
  }
  function wf(n, o, l, d) {
    o = n.memoizedState, l = l(d, o), l = l == null ? o : O({}, o, l), n.memoizedState = l, n.lanes === 0 && (n.updateQueue.baseState = l);
  }
  var rc = { isMounted: function(n) {
    return (n = n._reactInternals) ? ht(n) === n : !1;
  }, enqueueSetState: function(n, o, l) {
    n = n._reactInternals;
    var d = Jt(), x = wo(n), S = Tr(d, x);
    S.payload = o, l != null && (S.callback = l), o = go(n, S, x), o !== null && (Gn(o, n, x, d), ql(o, n, x));
  }, enqueueReplaceState: function(n, o, l) {
    n = n._reactInternals;
    var d = Jt(), x = wo(n), S = Tr(d, x);
    S.tag = 1, S.payload = o, l != null && (S.callback = l), o = go(n, S, x), o !== null && (Gn(o, n, x, d), ql(o, n, x));
  }, enqueueForceUpdate: function(n, o) {
    n = n._reactInternals;
    var l = Jt(), d = wo(n), x = Tr(l, d);
    x.tag = 2, o != null && (x.callback = o), o = go(n, x, d), o !== null && (Gn(o, n, d, l), ql(o, n, d));
  } };
  function j0(n, o, l, d, x, S, P) {
    return n = n.stateNode, typeof n.shouldComponentUpdate == "function" ? n.shouldComponentUpdate(d, S, P) : o.prototype && o.prototype.isPureReactComponent ? !ia(l, d) || !ia(x, S) : !0;
  }
  function R0(n, o, l) {
    var d = !1, x = po, S = o.contextType;
    return typeof S == "object" && S !== null ? S = Nn(S) : (x = on(o) ? Qo : Yt.current, d = o.contextTypes, S = (d = d != null) ? Ki(n, x) : po), o = new o(l, S), n.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = rc, n.stateNode = o, o._reactInternals = n, d && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = x, n.__reactInternalMemoizedMaskedChildContext = S), o;
  }
  function I0(n, o, l, d) {
    n = o.state, typeof o.componentWillReceiveProps == "function" && o.componentWillReceiveProps(l, d), typeof o.UNSAFE_componentWillReceiveProps == "function" && o.UNSAFE_componentWillReceiveProps(l, d), o.state !== n && rc.enqueueReplaceState(o, o.state, null);
  }
  function bf(n, o, l, d) {
    var x = n.stateNode;
    x.props = l, x.state = n.memoizedState, x.refs = {}, af(n);
    var S = o.contextType;
    typeof S == "object" && S !== null ? x.context = Nn(S) : (S = on(o) ? Qo : Yt.current, x.context = Ki(n, S)), x.state = n.memoizedState, S = o.getDerivedStateFromProps, typeof S == "function" && (wf(n, o, S, l), x.state = n.memoizedState), typeof o.getDerivedStateFromProps == "function" || typeof x.getSnapshotBeforeUpdate == "function" || typeof x.UNSAFE_componentWillMount != "function" && typeof x.componentWillMount != "function" || (o = x.state, typeof x.componentWillMount == "function" && x.componentWillMount(), typeof x.UNSAFE_componentWillMount == "function" && x.UNSAFE_componentWillMount(), o !== x.state && rc.enqueueReplaceState(x, x.state, null), Kl(n, l, x, d), x.state = n.memoizedState), typeof x.componentDidMount == "function" && (n.flags |= 4194308);
  }
  function os(n, o) {
    try {
      var l = "", d = o;
      do
        l += te(d), d = d.return;
      while (d);
      var x = l;
    } catch (S) {
      x = `
Error generating stack: ` + S.message + `
` + S.stack;
    }
    return { value: n, source: o, stack: x, digest: null };
  }
  function kf(n, o, l) {
    return { value: n, source: null, stack: l ?? null, digest: o ?? null };
  }
  function _f(n, o) {
    try {
      console.error(o.value);
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  var _E = typeof WeakMap == "function" ? WeakMap : Map;
  function T0(n, o, l) {
    l = Tr(-1, l), l.tag = 3, l.payload = { element: null };
    var d = o.value;
    return l.callback = function() {
      uc || (uc = !0, Lf = d), _f(n, o);
    }, l;
  }
  function D0(n, o, l) {
    l = Tr(-1, l), l.tag = 3;
    var d = n.type.getDerivedStateFromError;
    if (typeof d == "function") {
      var x = o.value;
      l.payload = function() {
        return d(x);
      }, l.callback = function() {
        _f(n, o);
      };
    }
    var S = n.stateNode;
    return S !== null && typeof S.componentDidCatch == "function" && (l.callback = function() {
      _f(n, o), typeof d != "function" && (vo === null ? vo = /* @__PURE__ */ new Set([this]) : vo.add(this));
      var P = o.stack;
      this.componentDidCatch(o.value, { componentStack: P !== null ? P : "" });
    }), l;
  }
  function z0(n, o, l) {
    var d = n.pingCache;
    if (d === null) {
      d = n.pingCache = new _E();
      var x = /* @__PURE__ */ new Set();
      d.set(o, x);
    } else x = d.get(o), x === void 0 && (x = /* @__PURE__ */ new Set(), d.set(o, x));
    x.has(l) || (x.add(l), n = OE.bind(null, n, o, l), o.then(n, n));
  }
  function A0(n) {
    do {
      var o;
      if ((o = n.tag === 13) && (o = n.memoizedState, o = o !== null ? o.dehydrated !== null : !0), o) return n;
      n = n.return;
    } while (n !== null);
    return null;
  }
  function O0(n, o, l, d, x) {
    return (n.mode & 1) === 0 ? (n === o ? n.flags |= 65536 : (n.flags |= 128, l.flags |= 131072, l.flags &= -52805, l.tag === 1 && (l.alternate === null ? l.tag = 17 : (o = Tr(-1, 1), o.tag = 2, go(l, o, 1))), l.lanes |= 1), n) : (n.flags |= 65536, n.lanes = x, n);
  }
  var SE = M.ReactCurrentOwner, sn = !1;
  function Zt(n, o, l, d) {
    o.child = n === null ? r0(o, null, l, d) : es(o, n.child, l, d);
  }
  function L0(n, o, l, d, x) {
    l = l.render;
    var S = o.ref;
    return ns(o, x), d = hf(n, o, l, d, S, x), l = mf(), n !== null && !sn ? (o.updateQueue = n.updateQueue, o.flags &= -2053, n.lanes &= ~x, Dr(n, o, x)) : (at && l && Kd(o), o.flags |= 1, Zt(n, o, d, x), o.child);
  }
  function $0(n, o, l, d, x) {
    if (n === null) {
      var S = l.type;
      return typeof S == "function" && !Uf(S) && S.defaultProps === void 0 && l.compare === null && l.defaultProps === void 0 ? (o.tag = 15, o.type = S, F0(n, o, S, d, x)) : (n = gc(l.type, null, d, o, o.mode, x), n.ref = o.ref, n.return = o, o.child = n);
    }
    if (S = n.child, (n.lanes & x) === 0) {
      var P = S.memoizedProps;
      if (l = l.compare, l = l !== null ? l : ia, l(P, d) && n.ref === o.ref) return Dr(n, o, x);
    }
    return o.flags |= 1, n = ko(S, d), n.ref = o.ref, n.return = o, o.child = n;
  }
  function F0(n, o, l, d, x) {
    if (n !== null) {
      var S = n.memoizedProps;
      if (ia(S, d) && n.ref === o.ref) if (sn = !1, o.pendingProps = d = S, (n.lanes & x) !== 0) (n.flags & 131072) !== 0 && (sn = !0);
      else return o.lanes = n.lanes, Dr(n, o, x);
    }
    return Sf(n, o, l, d, x);
  }
  function H0(n, o, l) {
    var d = o.pendingProps, x = d.children, S = n !== null ? n.memoizedState : null;
    if (d.mode === "hidden") if ((o.mode & 1) === 0) o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, tt(ss, xn), xn |= l;
    else {
      if ((l & 1073741824) === 0) return n = S !== null ? S.baseLanes | l : l, o.lanes = o.childLanes = 1073741824, o.memoizedState = { baseLanes: n, cachePool: null, transitions: null }, o.updateQueue = null, tt(ss, xn), xn |= n, null;
      o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, d = S !== null ? S.baseLanes : l, tt(ss, xn), xn |= d;
    }
    else S !== null ? (d = S.baseLanes | l, o.memoizedState = null) : d = l, tt(ss, xn), xn |= d;
    return Zt(n, o, x, l), o.child;
  }
  function V0(n, o) {
    var l = o.ref;
    (n === null && l !== null || n !== null && n.ref !== l) && (o.flags |= 512, o.flags |= 2097152);
  }
  function Sf(n, o, l, d, x) {
    var S = on(l) ? Qo : Yt.current;
    return S = Ki(o, S), ns(o, x), l = hf(n, o, l, d, S, x), d = mf(), n !== null && !sn ? (o.updateQueue = n.updateQueue, o.flags &= -2053, n.lanes &= ~x, Dr(n, o, x)) : (at && d && Kd(o), o.flags |= 1, Zt(n, o, l, x), o.child);
  }
  function B0(n, o, l, d, x) {
    if (on(l)) {
      var S = !0;
      Hl(o);
    } else S = !1;
    if (ns(o, x), o.stateNode === null) ic(n, o), R0(o, l, d), bf(o, l, d, x), d = !0;
    else if (n === null) {
      var P = o.stateNode, B = o.memoizedProps;
      P.props = B;
      var G = P.context, de = l.contextType;
      typeof de == "object" && de !== null ? de = Nn(de) : (de = on(l) ? Qo : Yt.current, de = Ki(o, de));
      var ge = l.getDerivedStateFromProps, ve = typeof ge == "function" || typeof P.getSnapshotBeforeUpdate == "function";
      ve || typeof P.UNSAFE_componentWillReceiveProps != "function" && typeof P.componentWillReceiveProps != "function" || (B !== d || G !== de) && I0(o, P, d, de), mo = !1;
      var me = o.memoizedState;
      P.state = me, Kl(o, d, P, x), G = o.memoizedState, B !== d || me !== G || rn.current || mo ? (typeof ge == "function" && (wf(o, l, ge, d), G = o.memoizedState), (B = mo || j0(o, l, B, d, me, G, de)) ? (ve || typeof P.UNSAFE_componentWillMount != "function" && typeof P.componentWillMount != "function" || (typeof P.componentWillMount == "function" && P.componentWillMount(), typeof P.UNSAFE_componentWillMount == "function" && P.UNSAFE_componentWillMount()), typeof P.componentDidMount == "function" && (o.flags |= 4194308)) : (typeof P.componentDidMount == "function" && (o.flags |= 4194308), o.memoizedProps = d, o.memoizedState = G), P.props = d, P.state = G, P.context = de, d = B) : (typeof P.componentDidMount == "function" && (o.flags |= 4194308), d = !1);
    } else {
      P = o.stateNode, i0(n, o), B = o.memoizedProps, de = o.type === o.elementType ? B : Wn(o.type, B), P.props = de, ve = o.pendingProps, me = P.context, G = l.contextType, typeof G == "object" && G !== null ? G = Nn(G) : (G = on(l) ? Qo : Yt.current, G = Ki(o, G));
      var ke = l.getDerivedStateFromProps;
      (ge = typeof ke == "function" || typeof P.getSnapshotBeforeUpdate == "function") || typeof P.UNSAFE_componentWillReceiveProps != "function" && typeof P.componentWillReceiveProps != "function" || (B !== ve || me !== G) && I0(o, P, d, G), mo = !1, me = o.memoizedState, P.state = me, Kl(o, d, P, x);
      var Ee = o.memoizedState;
      B !== ve || me !== Ee || rn.current || mo ? (typeof ke == "function" && (wf(o, l, ke, d), Ee = o.memoizedState), (de = mo || j0(o, l, de, d, me, Ee, G) || !1) ? (ge || typeof P.UNSAFE_componentWillUpdate != "function" && typeof P.componentWillUpdate != "function" || (typeof P.componentWillUpdate == "function" && P.componentWillUpdate(d, Ee, G), typeof P.UNSAFE_componentWillUpdate == "function" && P.UNSAFE_componentWillUpdate(d, Ee, G)), typeof P.componentDidUpdate == "function" && (o.flags |= 4), typeof P.getSnapshotBeforeUpdate == "function" && (o.flags |= 1024)) : (typeof P.componentDidUpdate != "function" || B === n.memoizedProps && me === n.memoizedState || (o.flags |= 4), typeof P.getSnapshotBeforeUpdate != "function" || B === n.memoizedProps && me === n.memoizedState || (o.flags |= 1024), o.memoizedProps = d, o.memoizedState = Ee), P.props = d, P.state = Ee, P.context = G, d = de) : (typeof P.componentDidUpdate != "function" || B === n.memoizedProps && me === n.memoizedState || (o.flags |= 4), typeof P.getSnapshotBeforeUpdate != "function" || B === n.memoizedProps && me === n.memoizedState || (o.flags |= 1024), d = !1);
    }
    return Cf(n, o, l, d, S, x);
  }
  function Cf(n, o, l, d, x, S) {
    V0(n, o);
    var P = (o.flags & 128) !== 0;
    if (!d && !P) return x && Xg(o, l, !1), Dr(n, o, S);
    d = o.stateNode, SE.current = o;
    var B = P && typeof l.getDerivedStateFromError != "function" ? null : d.render();
    return o.flags |= 1, n !== null && P ? (o.child = es(o, n.child, null, S), o.child = es(o, null, B, S)) : Zt(n, o, B, S), o.memoizedState = d.state, x && Xg(o, l, !0), o.child;
  }
  function W0(n) {
    var o = n.stateNode;
    o.pendingContext ? Yg(n, o.pendingContext, o.pendingContext !== o.context) : o.context && Yg(n, o.context, !1), lf(n, o.containerInfo);
  }
  function U0(n, o, l, d, x) {
    return Ji(), ef(x), o.flags |= 256, Zt(n, o, l, d), o.child;
  }
  var Ef = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Mf(n) {
    return { baseLanes: n, cachePool: null, transitions: null };
  }
  function Y0(n, o, l) {
    var d = o.pendingProps, x = lt.current, S = !1, P = (o.flags & 128) !== 0, B;
    if ((B = P) || (B = n !== null && n.memoizedState === null ? !1 : (x & 2) !== 0), B ? (S = !0, o.flags &= -129) : (n === null || n.memoizedState !== null) && (x |= 1), tt(lt, x & 1), n === null)
      return Jd(o), n = o.memoizedState, n !== null && (n = n.dehydrated, n !== null) ? ((o.mode & 1) === 0 ? o.lanes = 1 : n.data === "$!" ? o.lanes = 8 : o.lanes = 1073741824, null) : (P = d.children, n = d.fallback, S ? (d = o.mode, S = o.child, P = { mode: "hidden", children: P }, (d & 1) === 0 && S !== null ? (S.childLanes = 0, S.pendingProps = P) : S = yc(P, d, 0, null), n = ai(n, d, l, null), S.return = o, n.return = o, S.sibling = n, o.child = S, o.child.memoizedState = Mf(l), o.memoizedState = Ef, n) : Nf(o, P));
    if (x = n.memoizedState, x !== null && (B = x.dehydrated, B !== null)) return CE(n, o, P, d, B, x, l);
    if (S) {
      S = d.fallback, P = o.mode, x = n.child, B = x.sibling;
      var G = { mode: "hidden", children: d.children };
      return (P & 1) === 0 && o.child !== x ? (d = o.child, d.childLanes = 0, d.pendingProps = G, o.deletions = null) : (d = ko(x, G), d.subtreeFlags = x.subtreeFlags & 14680064), B !== null ? S = ko(B, S) : (S = ai(S, P, l, null), S.flags |= 2), S.return = o, d.return = o, d.sibling = S, o.child = d, d = S, S = o.child, P = n.child.memoizedState, P = P === null ? Mf(l) : { baseLanes: P.baseLanes | l, cachePool: null, transitions: P.transitions }, S.memoizedState = P, S.childLanes = n.childLanes & ~l, o.memoizedState = Ef, d;
    }
    return S = n.child, n = S.sibling, d = ko(S, { mode: "visible", children: d.children }), (o.mode & 1) === 0 && (d.lanes = l), d.return = o, d.sibling = null, n !== null && (l = o.deletions, l === null ? (o.deletions = [n], o.flags |= 16) : l.push(n)), o.child = d, o.memoizedState = null, d;
  }
  function Nf(n, o) {
    return o = yc({ mode: "visible", children: o }, n.mode, 0, null), o.return = n, n.child = o;
  }
  function oc(n, o, l, d) {
    return d !== null && ef(d), es(o, n.child, null, l), n = Nf(o, o.pendingProps.children), n.flags |= 2, o.memoizedState = null, n;
  }
  function CE(n, o, l, d, x, S, P) {
    if (l)
      return o.flags & 256 ? (o.flags &= -257, d = kf(Error(r(422))), oc(n, o, P, d)) : o.memoizedState !== null ? (o.child = n.child, o.flags |= 128, null) : (S = d.fallback, x = o.mode, d = yc({ mode: "visible", children: d.children }, x, 0, null), S = ai(S, x, P, null), S.flags |= 2, d.return = o, S.return = o, d.sibling = S, o.child = d, (o.mode & 1) !== 0 && es(o, n.child, null, P), o.child.memoizedState = Mf(P), o.memoizedState = Ef, S);
    if ((o.mode & 1) === 0) return oc(n, o, P, null);
    if (x.data === "$!") {
      if (d = x.nextSibling && x.nextSibling.dataset, d) var B = d.dgst;
      return d = B, S = Error(r(419)), d = kf(S, d, void 0), oc(n, o, P, d);
    }
    if (B = (P & n.childLanes) !== 0, sn || B) {
      if (d = Dt, d !== null) {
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
        x = (x & (d.suspendedLanes | P)) !== 0 ? 0 : x, x !== 0 && x !== S.retryLane && (S.retryLane = x, Ir(n, x), Gn(d, n, x, -1));
      }
      return Wf(), d = kf(Error(r(421))), oc(n, o, P, d);
    }
    return x.data === "$?" ? (o.flags |= 128, o.child = n.child, o = LE.bind(null, n), x._reactRetry = o, null) : (n = S.treeContext, vn = uo(x.nextSibling), yn = o, at = !0, Bn = null, n !== null && (En[Mn++] = jr, En[Mn++] = Rr, En[Mn++] = Zo, jr = n.id, Rr = n.overflow, Zo = o), o = Nf(o, d.children), o.flags |= 4096, o);
  }
  function G0(n, o, l) {
    n.lanes |= o;
    var d = n.alternate;
    d !== null && (d.lanes |= o), of(n.return, o, l);
  }
  function Pf(n, o, l, d, x) {
    var S = n.memoizedState;
    S === null ? n.memoizedState = { isBackwards: o, rendering: null, renderingStartTime: 0, last: d, tail: l, tailMode: x } : (S.isBackwards = o, S.rendering = null, S.renderingStartTime = 0, S.last = d, S.tail = l, S.tailMode = x);
  }
  function X0(n, o, l) {
    var d = o.pendingProps, x = d.revealOrder, S = d.tail;
    if (Zt(n, o, d.children, l), d = lt.current, (d & 2) !== 0) d = d & 1 | 2, o.flags |= 128;
    else {
      if (n !== null && (n.flags & 128) !== 0) e: for (n = o.child; n !== null; ) {
        if (n.tag === 13) n.memoizedState !== null && G0(n, l, o);
        else if (n.tag === 19) G0(n, l, o);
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
    if (tt(lt, d), (o.mode & 1) === 0) o.memoizedState = null;
    else switch (x) {
      case "forwards":
        for (l = o.child, x = null; l !== null; ) n = l.alternate, n !== null && Ql(n) === null && (x = l), l = l.sibling;
        l = x, l === null ? (x = o.child, o.child = null) : (x = l.sibling, l.sibling = null), Pf(o, !1, x, l, S);
        break;
      case "backwards":
        for (l = null, x = o.child, o.child = null; x !== null; ) {
          if (n = x.alternate, n !== null && Ql(n) === null) {
            o.child = x;
            break;
          }
          n = x.sibling, x.sibling = l, l = x, x = n;
        }
        Pf(o, !0, l, null, S);
        break;
      case "together":
        Pf(o, !1, null, null, void 0);
        break;
      default:
        o.memoizedState = null;
    }
    return o.child;
  }
  function ic(n, o) {
    (o.mode & 1) === 0 && n !== null && (n.alternate = null, o.alternate = null, o.flags |= 2);
  }
  function Dr(n, o, l) {
    if (n !== null && (o.dependencies = n.dependencies), ri |= o.lanes, (l & o.childLanes) === 0) return null;
    if (n !== null && o.child !== n.child) throw Error(r(153));
    if (o.child !== null) {
      for (n = o.child, l = ko(n, n.pendingProps), o.child = l, l.return = o; n.sibling !== null; ) n = n.sibling, l = l.sibling = ko(n, n.pendingProps), l.return = o;
      l.sibling = null;
    }
    return o.child;
  }
  function EE(n, o, l) {
    switch (o.tag) {
      case 3:
        W0(o), Ji();
        break;
      case 5:
        l0(o);
        break;
      case 1:
        on(o.type) && Hl(o);
        break;
      case 4:
        lf(o, o.stateNode.containerInfo);
        break;
      case 10:
        var d = o.type._context, x = o.memoizedProps.value;
        tt(Gl, d._currentValue), d._currentValue = x;
        break;
      case 13:
        if (d = o.memoizedState, d !== null)
          return d.dehydrated !== null ? (tt(lt, lt.current & 1), o.flags |= 128, null) : (l & o.child.childLanes) !== 0 ? Y0(n, o, l) : (tt(lt, lt.current & 1), n = Dr(n, o, l), n !== null ? n.sibling : null);
        tt(lt, lt.current & 1);
        break;
      case 19:
        if (d = (l & o.childLanes) !== 0, (n.flags & 128) !== 0) {
          if (d) return X0(n, o, l);
          o.flags |= 128;
        }
        if (x = o.memoizedState, x !== null && (x.rendering = null, x.tail = null, x.lastEffect = null), tt(lt, lt.current), d) break;
        return null;
      case 22:
      case 23:
        return o.lanes = 0, H0(n, o, l);
    }
    return Dr(n, o, l);
  }
  var q0, jf, K0, Q0;
  q0 = function(n, o) {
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
  }, jf = function() {
  }, K0 = function(n, o, l, d) {
    var x = n.memoizedProps;
    if (x !== d) {
      n = o.stateNode, ti(ur.current);
      var S = null;
      switch (l) {
        case "input":
          x = le(n, x), d = le(n, d), S = [];
          break;
        case "select":
          x = O({}, x, { value: void 0 }), d = O({}, d, { value: void 0 }), S = [];
          break;
        case "textarea":
          x = pt(n, x), d = pt(n, d), S = [];
          break;
        default:
          typeof x.onClick != "function" && typeof d.onClick == "function" && (n.onclick = Ll);
      }
      pn(l, d);
      var P;
      l = null;
      for (de in x) if (!d.hasOwnProperty(de) && x.hasOwnProperty(de) && x[de] != null) if (de === "style") {
        var B = x[de];
        for (P in B) B.hasOwnProperty(P) && (l || (l = {}), l[P] = "");
      } else de !== "dangerouslySetInnerHTML" && de !== "children" && de !== "suppressContentEditableWarning" && de !== "suppressHydrationWarning" && de !== "autoFocus" && (s.hasOwnProperty(de) ? S || (S = []) : (S = S || []).push(de, null));
      for (de in d) {
        var G = d[de];
        if (B = x != null ? x[de] : void 0, d.hasOwnProperty(de) && G !== B && (G != null || B != null)) if (de === "style") if (B) {
          for (P in B) !B.hasOwnProperty(P) || G && G.hasOwnProperty(P) || (l || (l = {}), l[P] = "");
          for (P in G) G.hasOwnProperty(P) && B[P] !== G[P] && (l || (l = {}), l[P] = G[P]);
        } else l || (S || (S = []), S.push(
          de,
          l
        )), l = G;
        else de === "dangerouslySetInnerHTML" ? (G = G ? G.__html : void 0, B = B ? B.__html : void 0, G != null && B !== G && (S = S || []).push(de, G)) : de === "children" ? typeof G != "string" && typeof G != "number" || (S = S || []).push(de, "" + G) : de !== "suppressContentEditableWarning" && de !== "suppressHydrationWarning" && (s.hasOwnProperty(de) ? (G != null && de === "onScroll" && ot("scroll", n), S || B === G || (S = [])) : (S = S || []).push(de, G));
      }
      l && (S = S || []).push("style", l);
      var de = S;
      (o.updateQueue = de) && (o.flags |= 4);
    }
  }, Q0 = function(n, o, l, d) {
    l !== d && (o.flags |= 4);
  };
  function wa(n, o) {
    if (!at) switch (n.tailMode) {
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
  function Xt(n) {
    var o = n.alternate !== null && n.alternate.child === n.child, l = 0, d = 0;
    if (o) for (var x = n.child; x !== null; ) l |= x.lanes | x.childLanes, d |= x.subtreeFlags & 14680064, d |= x.flags & 14680064, x.return = n, x = x.sibling;
    else for (x = n.child; x !== null; ) l |= x.lanes | x.childLanes, d |= x.subtreeFlags, d |= x.flags, x.return = n, x = x.sibling;
    return n.subtreeFlags |= d, n.childLanes = l, o;
  }
  function ME(n, o, l) {
    var d = o.pendingProps;
    switch (Qd(o), o.tag) {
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
        return Xt(o), null;
      case 1:
        return on(o.type) && Fl(), Xt(o), null;
      case 3:
        return d = o.stateNode, rs(), it(rn), it(Yt), df(), d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null), (n === null || n.child === null) && (Ul(o) ? o.flags |= 4 : n === null || n.memoizedState.isDehydrated && (o.flags & 256) === 0 || (o.flags |= 1024, Bn !== null && (Hf(Bn), Bn = null))), jf(n, o), Xt(o), null;
      case 5:
        cf(o);
        var x = ti(ma.current);
        if (l = o.type, n !== null && o.stateNode != null) K0(n, o, l, d, x), n.ref !== o.ref && (o.flags |= 512, o.flags |= 2097152);
        else {
          if (!d) {
            if (o.stateNode === null) throw Error(r(166));
            return Xt(o), null;
          }
          if (n = ti(ur.current), Ul(o)) {
            d = o.stateNode, l = o.type;
            var S = o.memoizedProps;
            switch (d[cr] = o, d[ua] = S, n = (o.mode & 1) !== 0, l) {
              case "dialog":
                ot("cancel", d), ot("close", d);
                break;
              case "iframe":
              case "object":
              case "embed":
                ot("load", d);
                break;
              case "video":
              case "audio":
                for (x = 0; x < aa.length; x++) ot(aa[x], d);
                break;
              case "source":
                ot("error", d);
                break;
              case "img":
              case "image":
              case "link":
                ot(
                  "error",
                  d
                ), ot("load", d);
                break;
              case "details":
                ot("toggle", d);
                break;
              case "input":
                ye(d, S), ot("invalid", d);
                break;
              case "select":
                d._wrapperState = { wasMultiple: !!S.multiple }, ot("invalid", d);
                break;
              case "textarea":
                dn(d, S), ot("invalid", d);
            }
            pn(l, S), x = null;
            for (var P in S) if (S.hasOwnProperty(P)) {
              var B = S[P];
              P === "children" ? typeof B == "string" ? d.textContent !== B && (S.suppressHydrationWarning !== !0 && Ol(d.textContent, B, n), x = ["children", B]) : typeof B == "number" && d.textContent !== "" + B && (S.suppressHydrationWarning !== !0 && Ol(
                d.textContent,
                B,
                n
              ), x = ["children", "" + B]) : s.hasOwnProperty(P) && B != null && P === "onScroll" && ot("scroll", d);
            }
            switch (l) {
              case "input":
                ce(d), Ze(d, S, !0);
                break;
              case "textarea":
                ce(d), Wt(d);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof S.onClick == "function" && (d.onclick = Ll);
            }
            d = x, o.updateQueue = d, d !== null && (o.flags |= 4);
          } else {
            P = x.nodeType === 9 ? x : x.ownerDocument, n === "http://www.w3.org/1999/xhtml" && (n = vt(l)), n === "http://www.w3.org/1999/xhtml" ? l === "script" ? (n = P.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(n.firstChild)) : typeof d.is == "string" ? n = P.createElement(l, { is: d.is }) : (n = P.createElement(l), l === "select" && (P = n, d.multiple ? P.multiple = !0 : d.size && (P.size = d.size))) : n = P.createElementNS(n, l), n[cr] = o, n[ua] = d, q0(n, o, !1, !1), o.stateNode = n;
            e: {
              switch (P = Bo(l, d), l) {
                case "dialog":
                  ot("cancel", n), ot("close", n), x = d;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  ot("load", n), x = d;
                  break;
                case "video":
                case "audio":
                  for (x = 0; x < aa.length; x++) ot(aa[x], n);
                  x = d;
                  break;
                case "source":
                  ot("error", n), x = d;
                  break;
                case "img":
                case "image":
                case "link":
                  ot(
                    "error",
                    n
                  ), ot("load", n), x = d;
                  break;
                case "details":
                  ot("toggle", n), x = d;
                  break;
                case "input":
                  ye(n, d), x = le(n, d), ot("invalid", n);
                  break;
                case "option":
                  x = d;
                  break;
                case "select":
                  n._wrapperState = { wasMultiple: !!d.multiple }, x = O({}, d, { value: void 0 }), ot("invalid", n);
                  break;
                case "textarea":
                  dn(n, d), x = pt(n, d), ot("invalid", n);
                  break;
                default:
                  x = d;
              }
              pn(l, x), B = x;
              for (S in B) if (B.hasOwnProperty(S)) {
                var G = B[S];
                S === "style" ? Vo(n, G) : S === "dangerouslySetInnerHTML" ? (G = G ? G.__html : void 0, G != null && Zr(n, G)) : S === "children" ? typeof G == "string" ? (l !== "textarea" || G !== "") && fn(n, G) : typeof G == "number" && fn(n, "" + G) : S !== "suppressContentEditableWarning" && S !== "suppressHydrationWarning" && S !== "autoFocus" && (s.hasOwnProperty(S) ? G != null && S === "onScroll" && ot("scroll", n) : G != null && E(n, S, G, P));
              }
              switch (l) {
                case "input":
                  ce(n), Ze(n, d, !1);
                  break;
                case "textarea":
                  ce(n), Wt(n);
                  break;
                case "option":
                  d.value != null && n.setAttribute("value", "" + q(d.value));
                  break;
                case "select":
                  n.multiple = !!d.multiple, S = d.value, S != null ? et(n, !!d.multiple, S, !1) : d.defaultValue != null && et(
                    n,
                    !!d.multiple,
                    d.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof x.onClick == "function" && (n.onclick = Ll);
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
        return Xt(o), null;
      case 6:
        if (n && o.stateNode != null) Q0(n, o, n.memoizedProps, d);
        else {
          if (typeof d != "string" && o.stateNode === null) throw Error(r(166));
          if (l = ti(ma.current), ti(ur.current), Ul(o)) {
            if (d = o.stateNode, l = o.memoizedProps, d[cr] = o, (S = d.nodeValue !== l) && (n = yn, n !== null)) switch (n.tag) {
              case 3:
                Ol(d.nodeValue, l, (n.mode & 1) !== 0);
                break;
              case 5:
                n.memoizedProps.suppressHydrationWarning !== !0 && Ol(d.nodeValue, l, (n.mode & 1) !== 0);
            }
            S && (o.flags |= 4);
          } else d = (l.nodeType === 9 ? l : l.ownerDocument).createTextNode(d), d[cr] = o, o.stateNode = d;
        }
        return Xt(o), null;
      case 13:
        if (it(lt), d = o.memoizedState, n === null || n.memoizedState !== null && n.memoizedState.dehydrated !== null) {
          if (at && vn !== null && (o.mode & 1) !== 0 && (o.flags & 128) === 0) e0(), Ji(), o.flags |= 98560, S = !1;
          else if (S = Ul(o), d !== null && d.dehydrated !== null) {
            if (n === null) {
              if (!S) throw Error(r(318));
              if (S = o.memoizedState, S = S !== null ? S.dehydrated : null, !S) throw Error(r(317));
              S[cr] = o;
            } else Ji(), (o.flags & 128) === 0 && (o.memoizedState = null), o.flags |= 4;
            Xt(o), S = !1;
          } else Bn !== null && (Hf(Bn), Bn = null), S = !0;
          if (!S) return o.flags & 65536 ? o : null;
        }
        return (o.flags & 128) !== 0 ? (o.lanes = l, o) : (d = d !== null, d !== (n !== null && n.memoizedState !== null) && d && (o.child.flags |= 8192, (o.mode & 1) !== 0 && (n === null || (lt.current & 1) !== 0 ? Et === 0 && (Et = 3) : Wf())), o.updateQueue !== null && (o.flags |= 4), Xt(o), null);
      case 4:
        return rs(), jf(n, o), n === null && la(o.stateNode.containerInfo), Xt(o), null;
      case 10:
        return rf(o.type._context), Xt(o), null;
      case 17:
        return on(o.type) && Fl(), Xt(o), null;
      case 19:
        if (it(lt), S = o.memoizedState, S === null) return Xt(o), null;
        if (d = (o.flags & 128) !== 0, P = S.rendering, P === null) if (d) wa(S, !1);
        else {
          if (Et !== 0 || n !== null && (n.flags & 128) !== 0) for (n = o.child; n !== null; ) {
            if (P = Ql(n), P !== null) {
              for (o.flags |= 128, wa(S, !1), d = P.updateQueue, d !== null && (o.updateQueue = d, o.flags |= 4), o.subtreeFlags = 0, d = l, l = o.child; l !== null; ) S = l, n = d, S.flags &= 14680066, P = S.alternate, P === null ? (S.childLanes = 0, S.lanes = n, S.child = null, S.subtreeFlags = 0, S.memoizedProps = null, S.memoizedState = null, S.updateQueue = null, S.dependencies = null, S.stateNode = null) : (S.childLanes = P.childLanes, S.lanes = P.lanes, S.child = P.child, S.subtreeFlags = 0, S.deletions = null, S.memoizedProps = P.memoizedProps, S.memoizedState = P.memoizedState, S.updateQueue = P.updateQueue, S.type = P.type, n = P.dependencies, S.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }), l = l.sibling;
              return tt(lt, lt.current & 1 | 2), o.child;
            }
            n = n.sibling;
          }
          S.tail !== null && Xe() > as && (o.flags |= 128, d = !0, wa(S, !1), o.lanes = 4194304);
        }
        else {
          if (!d) if (n = Ql(P), n !== null) {
            if (o.flags |= 128, d = !0, l = n.updateQueue, l !== null && (o.updateQueue = l, o.flags |= 4), wa(S, !0), S.tail === null && S.tailMode === "hidden" && !P.alternate && !at) return Xt(o), null;
          } else 2 * Xe() - S.renderingStartTime > as && l !== 1073741824 && (o.flags |= 128, d = !0, wa(S, !1), o.lanes = 4194304);
          S.isBackwards ? (P.sibling = o.child, o.child = P) : (l = S.last, l !== null ? l.sibling = P : o.child = P, S.last = P);
        }
        return S.tail !== null ? (o = S.tail, S.rendering = o, S.tail = o.sibling, S.renderingStartTime = Xe(), o.sibling = null, l = lt.current, tt(lt, d ? l & 1 | 2 : l & 1), o) : (Xt(o), null);
      case 22:
      case 23:
        return Bf(), d = o.memoizedState !== null, n !== null && n.memoizedState !== null !== d && (o.flags |= 8192), d && (o.mode & 1) !== 0 ? (xn & 1073741824) !== 0 && (Xt(o), o.subtreeFlags & 6 && (o.flags |= 8192)) : Xt(o), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(r(156, o.tag));
  }
  function NE(n, o) {
    switch (Qd(o), o.tag) {
      case 1:
        return on(o.type) && Fl(), n = o.flags, n & 65536 ? (o.flags = n & -65537 | 128, o) : null;
      case 3:
        return rs(), it(rn), it(Yt), df(), n = o.flags, (n & 65536) !== 0 && (n & 128) === 0 ? (o.flags = n & -65537 | 128, o) : null;
      case 5:
        return cf(o), null;
      case 13:
        if (it(lt), n = o.memoizedState, n !== null && n.dehydrated !== null) {
          if (o.alternate === null) throw Error(r(340));
          Ji();
        }
        return n = o.flags, n & 65536 ? (o.flags = n & -65537 | 128, o) : null;
      case 19:
        return it(lt), null;
      case 4:
        return rs(), null;
      case 10:
        return rf(o.type._context), null;
      case 22:
      case 23:
        return Bf(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var sc = !1, qt = !1, PE = typeof WeakSet == "function" ? WeakSet : Set, Se = null;
  function is(n, o) {
    var l = n.ref;
    if (l !== null) if (typeof l == "function") try {
      l(null);
    } catch (d) {
      ft(n, o, d);
    }
    else l.current = null;
  }
  function Rf(n, o, l) {
    try {
      l();
    } catch (d) {
      ft(n, o, d);
    }
  }
  var Z0 = !1;
  function jE(n, o) {
    if (Vd = El, n = jg(), Dd(n)) {
      if ("selectionStart" in n) var l = { start: n.selectionStart, end: n.selectionEnd };
      else e: {
        l = (l = n.ownerDocument) && l.defaultView || window;
        var d = l.getSelection && l.getSelection();
        if (d && d.rangeCount !== 0) {
          l = d.anchorNode;
          var x = d.anchorOffset, S = d.focusNode;
          d = d.focusOffset;
          try {
            l.nodeType, S.nodeType;
          } catch {
            l = null;
            break e;
          }
          var P = 0, B = -1, G = -1, de = 0, ge = 0, ve = n, me = null;
          t: for (; ; ) {
            for (var ke; ve !== l || x !== 0 && ve.nodeType !== 3 || (B = P + x), ve !== S || d !== 0 && ve.nodeType !== 3 || (G = P + d), ve.nodeType === 3 && (P += ve.nodeValue.length), (ke = ve.firstChild) !== null; )
              me = ve, ve = ke;
            for (; ; ) {
              if (ve === n) break t;
              if (me === l && ++de === x && (B = P), me === S && ++ge === d && (G = P), (ke = ve.nextSibling) !== null) break;
              ve = me, me = ve.parentNode;
            }
            ve = ke;
          }
          l = B === -1 || G === -1 ? null : { start: B, end: G };
        } else l = null;
      }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (Bd = { focusedElem: n, selectionRange: l }, El = !1, Se = o; Se !== null; ) if (o = Se, n = o.child, (o.subtreeFlags & 1028) !== 0 && n !== null) n.return = o, Se = n;
    else for (; Se !== null; ) {
      o = Se;
      try {
        var Ee = o.alternate;
        if ((o.flags & 1024) !== 0) switch (o.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Ee !== null) {
              var Me = Ee.memoizedProps, mt = Ee.memoizedState, re = o.stateNode, Z = re.getSnapshotBeforeUpdate(o.elementType === o.type ? Me : Wn(o.type, Me), mt);
              re.__reactInternalSnapshotBeforeUpdate = Z;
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
      } catch (xe) {
        ft(o, o.return, xe);
      }
      if (n = o.sibling, n !== null) {
        n.return = o.return, Se = n;
        break;
      }
      Se = o.return;
    }
    return Ee = Z0, Z0 = !1, Ee;
  }
  function ba(n, o, l) {
    var d = o.updateQueue;
    if (d = d !== null ? d.lastEffect : null, d !== null) {
      var x = d = d.next;
      do {
        if ((x.tag & n) === n) {
          var S = x.destroy;
          x.destroy = void 0, S !== void 0 && Rf(o, l, S);
        }
        x = x.next;
      } while (x !== d);
    }
  }
  function ac(n, o) {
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
  function If(n) {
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
  function J0(n) {
    var o = n.alternate;
    o !== null && (n.alternate = null, J0(o)), n.child = null, n.deletions = null, n.sibling = null, n.tag === 5 && (o = n.stateNode, o !== null && (delete o[cr], delete o[ua], delete o[Gd], delete o[fE], delete o[pE])), n.stateNode = null, n.return = null, n.dependencies = null, n.memoizedProps = null, n.memoizedState = null, n.pendingProps = null, n.stateNode = null, n.updateQueue = null;
  }
  function ey(n) {
    return n.tag === 5 || n.tag === 3 || n.tag === 4;
  }
  function ty(n) {
    e: for (; ; ) {
      for (; n.sibling === null; ) {
        if (n.return === null || ey(n.return)) return null;
        n = n.return;
      }
      for (n.sibling.return = n.return, n = n.sibling; n.tag !== 5 && n.tag !== 6 && n.tag !== 18; ) {
        if (n.flags & 2 || n.child === null || n.tag === 4) continue e;
        n.child.return = n, n = n.child;
      }
      if (!(n.flags & 2)) return n.stateNode;
    }
  }
  function Tf(n, o, l) {
    var d = n.tag;
    if (d === 5 || d === 6) n = n.stateNode, o ? l.nodeType === 8 ? l.parentNode.insertBefore(n, o) : l.insertBefore(n, o) : (l.nodeType === 8 ? (o = l.parentNode, o.insertBefore(n, l)) : (o = l, o.appendChild(n)), l = l._reactRootContainer, l != null || o.onclick !== null || (o.onclick = Ll));
    else if (d !== 4 && (n = n.child, n !== null)) for (Tf(n, o, l), n = n.sibling; n !== null; ) Tf(n, o, l), n = n.sibling;
  }
  function Df(n, o, l) {
    var d = n.tag;
    if (d === 5 || d === 6) n = n.stateNode, o ? l.insertBefore(n, o) : l.appendChild(n);
    else if (d !== 4 && (n = n.child, n !== null)) for (Df(n, o, l), n = n.sibling; n !== null; ) Df(n, o, l), n = n.sibling;
  }
  var Ht = null, Un = !1;
  function yo(n, o, l) {
    for (l = l.child; l !== null; ) ny(n, o, l), l = l.sibling;
  }
  function ny(n, o, l) {
    if (hn && typeof hn.onCommitFiberUnmount == "function") try {
      hn.onCommitFiberUnmount(Oi, l);
    } catch {
    }
    switch (l.tag) {
      case 5:
        qt || is(l, o);
      case 6:
        var d = Ht, x = Un;
        Ht = null, yo(n, o, l), Ht = d, Un = x, Ht !== null && (Un ? (n = Ht, l = l.stateNode, n.nodeType === 8 ? n.parentNode.removeChild(l) : n.removeChild(l)) : Ht.removeChild(l.stateNode));
        break;
      case 18:
        Ht !== null && (Un ? (n = Ht, l = l.stateNode, n.nodeType === 8 ? Yd(n.parentNode, l) : n.nodeType === 1 && Yd(n, l), Js(n)) : Yd(Ht, l.stateNode));
        break;
      case 4:
        d = Ht, x = Un, Ht = l.stateNode.containerInfo, Un = !0, yo(n, o, l), Ht = d, Un = x;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!qt && (d = l.updateQueue, d !== null && (d = d.lastEffect, d !== null))) {
          x = d = d.next;
          do {
            var S = x, P = S.destroy;
            S = S.tag, P !== void 0 && ((S & 2) !== 0 || (S & 4) !== 0) && Rf(l, o, P), x = x.next;
          } while (x !== d);
        }
        yo(n, o, l);
        break;
      case 1:
        if (!qt && (is(l, o), d = l.stateNode, typeof d.componentWillUnmount == "function")) try {
          d.props = l.memoizedProps, d.state = l.memoizedState, d.componentWillUnmount();
        } catch (B) {
          ft(l, o, B);
        }
        yo(n, o, l);
        break;
      case 21:
        yo(n, o, l);
        break;
      case 22:
        l.mode & 1 ? (qt = (d = qt) || l.memoizedState !== null, yo(n, o, l), qt = d) : yo(n, o, l);
        break;
      default:
        yo(n, o, l);
    }
  }
  function ry(n) {
    var o = n.updateQueue;
    if (o !== null) {
      n.updateQueue = null;
      var l = n.stateNode;
      l === null && (l = n.stateNode = new PE()), o.forEach(function(d) {
        var x = $E.bind(null, n, d);
        l.has(d) || (l.add(d), d.then(x, x));
      });
    }
  }
  function Yn(n, o) {
    var l = o.deletions;
    if (l !== null) for (var d = 0; d < l.length; d++) {
      var x = l[d];
      try {
        var S = n, P = o, B = P;
        e: for (; B !== null; ) {
          switch (B.tag) {
            case 5:
              Ht = B.stateNode, Un = !1;
              break e;
            case 3:
              Ht = B.stateNode.containerInfo, Un = !0;
              break e;
            case 4:
              Ht = B.stateNode.containerInfo, Un = !0;
              break e;
          }
          B = B.return;
        }
        if (Ht === null) throw Error(r(160));
        ny(S, P, x), Ht = null, Un = !1;
        var G = x.alternate;
        G !== null && (G.return = null), x.return = null;
      } catch (de) {
        ft(x, o, de);
      }
    }
    if (o.subtreeFlags & 12854) for (o = o.child; o !== null; ) oy(o, n), o = o.sibling;
  }
  function oy(n, o) {
    var l = n.alternate, d = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Yn(o, n), fr(n), d & 4) {
          try {
            ba(3, n, n.return), ac(3, n);
          } catch (Me) {
            ft(n, n.return, Me);
          }
          try {
            ba(5, n, n.return);
          } catch (Me) {
            ft(n, n.return, Me);
          }
        }
        break;
      case 1:
        Yn(o, n), fr(n), d & 512 && l !== null && is(l, l.return);
        break;
      case 5:
        if (Yn(o, n), fr(n), d & 512 && l !== null && is(l, l.return), n.flags & 32) {
          var x = n.stateNode;
          try {
            fn(x, "");
          } catch (Me) {
            ft(n, n.return, Me);
          }
        }
        if (d & 4 && (x = n.stateNode, x != null)) {
          var S = n.memoizedProps, P = l !== null ? l.memoizedProps : S, B = n.type, G = n.updateQueue;
          if (n.updateQueue = null, G !== null) try {
            B === "input" && S.type === "radio" && S.name != null && Pe(x, S), Bo(B, P);
            var de = Bo(B, S);
            for (P = 0; P < G.length; P += 2) {
              var ge = G[P], ve = G[P + 1];
              ge === "style" ? Vo(x, ve) : ge === "dangerouslySetInnerHTML" ? Zr(x, ve) : ge === "children" ? fn(x, ve) : E(x, ge, ve, de);
            }
            switch (B) {
              case "input":
                Ie(x, S);
                break;
              case "textarea":
                en(x, S);
                break;
              case "select":
                var me = x._wrapperState.wasMultiple;
                x._wrapperState.wasMultiple = !!S.multiple;
                var ke = S.value;
                ke != null ? et(x, !!S.multiple, ke, !1) : me !== !!S.multiple && (S.defaultValue != null ? et(
                  x,
                  !!S.multiple,
                  S.defaultValue,
                  !0
                ) : et(x, !!S.multiple, S.multiple ? [] : "", !1));
            }
            x[ua] = S;
          } catch (Me) {
            ft(n, n.return, Me);
          }
        }
        break;
      case 6:
        if (Yn(o, n), fr(n), d & 4) {
          if (n.stateNode === null) throw Error(r(162));
          x = n.stateNode, S = n.memoizedProps;
          try {
            x.nodeValue = S;
          } catch (Me) {
            ft(n, n.return, Me);
          }
        }
        break;
      case 3:
        if (Yn(o, n), fr(n), d & 4 && l !== null && l.memoizedState.isDehydrated) try {
          Js(o.containerInfo);
        } catch (Me) {
          ft(n, n.return, Me);
        }
        break;
      case 4:
        Yn(o, n), fr(n);
        break;
      case 13:
        Yn(o, n), fr(n), x = n.child, x.flags & 8192 && (S = x.memoizedState !== null, x.stateNode.isHidden = S, !S || x.alternate !== null && x.alternate.memoizedState !== null || (Of = Xe())), d & 4 && ry(n);
        break;
      case 22:
        if (ge = l !== null && l.memoizedState !== null, n.mode & 1 ? (qt = (de = qt) || ge, Yn(o, n), qt = de) : Yn(o, n), fr(n), d & 8192) {
          if (de = n.memoizedState !== null, (n.stateNode.isHidden = de) && !ge && (n.mode & 1) !== 0) for (Se = n, ge = n.child; ge !== null; ) {
            for (ve = Se = ge; Se !== null; ) {
              switch (me = Se, ke = me.child, me.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  ba(4, me, me.return);
                  break;
                case 1:
                  is(me, me.return);
                  var Ee = me.stateNode;
                  if (typeof Ee.componentWillUnmount == "function") {
                    d = me, l = me.return;
                    try {
                      o = d, Ee.props = o.memoizedProps, Ee.state = o.memoizedState, Ee.componentWillUnmount();
                    } catch (Me) {
                      ft(d, l, Me);
                    }
                  }
                  break;
                case 5:
                  is(me, me.return);
                  break;
                case 22:
                  if (me.memoizedState !== null) {
                    ay(ve);
                    continue;
                  }
              }
              ke !== null ? (ke.return = me, Se = ke) : ay(ve);
            }
            ge = ge.sibling;
          }
          e: for (ge = null, ve = n; ; ) {
            if (ve.tag === 5) {
              if (ge === null) {
                ge = ve;
                try {
                  x = ve.stateNode, de ? (S = x.style, typeof S.setProperty == "function" ? S.setProperty("display", "none", "important") : S.display = "none") : (B = ve.stateNode, G = ve.memoizedProps.style, P = G != null && G.hasOwnProperty("display") ? G.display : null, B.style.display = Ho("display", P));
                } catch (Me) {
                  ft(n, n.return, Me);
                }
              }
            } else if (ve.tag === 6) {
              if (ge === null) try {
                ve.stateNode.nodeValue = de ? "" : ve.memoizedProps;
              } catch (Me) {
                ft(n, n.return, Me);
              }
            } else if ((ve.tag !== 22 && ve.tag !== 23 || ve.memoizedState === null || ve === n) && ve.child !== null) {
              ve.child.return = ve, ve = ve.child;
              continue;
            }
            if (ve === n) break e;
            for (; ve.sibling === null; ) {
              if (ve.return === null || ve.return === n) break e;
              ge === ve && (ge = null), ve = ve.return;
            }
            ge === ve && (ge = null), ve.sibling.return = ve.return, ve = ve.sibling;
          }
        }
        break;
      case 19:
        Yn(o, n), fr(n), d & 4 && ry(n);
        break;
      case 21:
        break;
      default:
        Yn(
          o,
          n
        ), fr(n);
    }
  }
  function fr(n) {
    var o = n.flags;
    if (o & 2) {
      try {
        e: {
          for (var l = n.return; l !== null; ) {
            if (ey(l)) {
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
            d.flags & 32 && (fn(x, ""), d.flags &= -33);
            var S = ty(n);
            Df(n, S, x);
            break;
          case 3:
          case 4:
            var P = d.stateNode.containerInfo, B = ty(n);
            Tf(n, B, P);
            break;
          default:
            throw Error(r(161));
        }
      } catch (G) {
        ft(n, n.return, G);
      }
      n.flags &= -3;
    }
    o & 4096 && (n.flags &= -4097);
  }
  function RE(n, o, l) {
    Se = n, iy(n);
  }
  function iy(n, o, l) {
    for (var d = (n.mode & 1) !== 0; Se !== null; ) {
      var x = Se, S = x.child;
      if (x.tag === 22 && d) {
        var P = x.memoizedState !== null || sc;
        if (!P) {
          var B = x.alternate, G = B !== null && B.memoizedState !== null || qt;
          B = sc;
          var de = qt;
          if (sc = P, (qt = G) && !de) for (Se = x; Se !== null; ) P = Se, G = P.child, P.tag === 22 && P.memoizedState !== null ? ly(x) : G !== null ? (G.return = P, Se = G) : ly(x);
          for (; S !== null; ) Se = S, iy(S), S = S.sibling;
          Se = x, sc = B, qt = de;
        }
        sy(n);
      } else (x.subtreeFlags & 8772) !== 0 && S !== null ? (S.return = x, Se = S) : sy(n);
    }
  }
  function sy(n) {
    for (; Se !== null; ) {
      var o = Se;
      if ((o.flags & 8772) !== 0) {
        var l = o.alternate;
        try {
          if ((o.flags & 8772) !== 0) switch (o.tag) {
            case 0:
            case 11:
            case 15:
              qt || ac(5, o);
              break;
            case 1:
              var d = o.stateNode;
              if (o.flags & 4 && !qt) if (l === null) d.componentDidMount();
              else {
                var x = o.elementType === o.type ? l.memoizedProps : Wn(o.type, l.memoizedProps);
                d.componentDidUpdate(x, l.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
              }
              var S = o.updateQueue;
              S !== null && a0(o, S, d);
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
                a0(o, P, l);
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
                var de = o.alternate;
                if (de !== null) {
                  var ge = de.memoizedState;
                  if (ge !== null) {
                    var ve = ge.dehydrated;
                    ve !== null && Js(ve);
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
          qt || o.flags & 512 && If(o);
        } catch (me) {
          ft(o, o.return, me);
        }
      }
      if (o === n) {
        Se = null;
        break;
      }
      if (l = o.sibling, l !== null) {
        l.return = o.return, Se = l;
        break;
      }
      Se = o.return;
    }
  }
  function ay(n) {
    for (; Se !== null; ) {
      var o = Se;
      if (o === n) {
        Se = null;
        break;
      }
      var l = o.sibling;
      if (l !== null) {
        l.return = o.return, Se = l;
        break;
      }
      Se = o.return;
    }
  }
  function ly(n) {
    for (; Se !== null; ) {
      var o = Se;
      try {
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            var l = o.return;
            try {
              ac(4, o);
            } catch (G) {
              ft(o, l, G);
            }
            break;
          case 1:
            var d = o.stateNode;
            if (typeof d.componentDidMount == "function") {
              var x = o.return;
              try {
                d.componentDidMount();
              } catch (G) {
                ft(o, x, G);
              }
            }
            var S = o.return;
            try {
              If(o);
            } catch (G) {
              ft(o, S, G);
            }
            break;
          case 5:
            var P = o.return;
            try {
              If(o);
            } catch (G) {
              ft(o, P, G);
            }
        }
      } catch (G) {
        ft(o, o.return, G);
      }
      if (o === n) {
        Se = null;
        break;
      }
      var B = o.sibling;
      if (B !== null) {
        B.return = o.return, Se = B;
        break;
      }
      Se = o.return;
    }
  }
  var IE = Math.ceil, lc = M.ReactCurrentDispatcher, zf = M.ReactCurrentOwner, jn = M.ReactCurrentBatchConfig, Ye = 0, Dt = null, xt = null, Vt = 0, xn = 0, ss = fo(0), Et = 0, ka = null, ri = 0, cc = 0, Af = 0, _a = null, an = null, Of = 0, as = 1 / 0, zr = null, uc = !1, Lf = null, vo = null, dc = !1, xo = null, fc = 0, Sa = 0, $f = null, pc = -1, hc = 0;
  function Jt() {
    return (Ye & 6) !== 0 ? Xe() : pc !== -1 ? pc : pc = Xe();
  }
  function wo(n) {
    return (n.mode & 1) === 0 ? 1 : (Ye & 2) !== 0 && Vt !== 0 ? Vt & -Vt : mE.transition !== null ? (hc === 0 && (hc = _l()), hc) : (n = Qe, n !== 0 || (n = window.event, n = n === void 0 ? 16 : ug(n.type)), n);
  }
  function Gn(n, o, l, d) {
    if (50 < Sa) throw Sa = 0, $f = null, Error(r(185));
    qo(n, l, d), ((Ye & 2) === 0 || n !== Dt) && (n === Dt && ((Ye & 2) === 0 && (cc |= l), Et === 4 && bo(n, Vt)), ln(n, d), l === 1 && Ye === 0 && (o.mode & 1) === 0 && (as = Xe() + 500, Vl && ho()));
  }
  function ln(n, o) {
    var l = n.callbackNode;
    kl(n, o);
    var d = Mr(n, n === Dt ? Vt : 0);
    if (d === 0) l !== null && St(l), n.callbackNode = null, n.callbackPriority = 0;
    else if (o = d & -d, n.callbackPriority !== o) {
      if (l != null && St(l), o === 1) n.tag === 0 ? hE(uy.bind(null, n)) : qg(uy.bind(null, n)), uE(function() {
        (Ye & 6) === 0 && ho();
      }), l = null;
      else {
        switch (ng(d)) {
          case 1:
            l = dt;
            break;
          case 4:
            l = Yo;
            break;
          case 16:
            l = ro;
            break;
          case 536870912:
            l = bl;
            break;
          default:
            l = ro;
        }
        l = vy(l, cy.bind(null, n));
      }
      n.callbackPriority = o, n.callbackNode = l;
    }
  }
  function cy(n, o) {
    if (pc = -1, hc = 0, (Ye & 6) !== 0) throw Error(r(327));
    var l = n.callbackNode;
    if (ls() && n.callbackNode !== l) return null;
    var d = Mr(n, n === Dt ? Vt : 0);
    if (d === 0) return null;
    if ((d & 30) !== 0 || (d & n.expiredLanes) !== 0 || o) o = mc(n, d);
    else {
      o = d;
      var x = Ye;
      Ye |= 2;
      var S = fy();
      (Dt !== n || Vt !== o) && (zr = null, as = Xe() + 500, ii(n, o));
      do
        try {
          zE();
          break;
        } catch (B) {
          dy(n, B);
        }
      while (!0);
      nf(), lc.current = S, Ye = x, xt !== null ? o = 0 : (Dt = null, Vt = 0, o = Et);
    }
    if (o !== 0) {
      if (o === 2 && (x = Xs(n), x !== 0 && (d = x, o = Ff(n, x))), o === 1) throw l = ka, ii(n, 0), bo(n, d), ln(n, Xe()), l;
      if (o === 6) bo(n, d);
      else {
        if (x = n.current.alternate, (d & 30) === 0 && !TE(x) && (o = mc(n, d), o === 2 && (S = Xs(n), S !== 0 && (d = S, o = Ff(n, S))), o === 1)) throw l = ka, ii(n, 0), bo(n, d), ln(n, Xe()), l;
        switch (n.finishedWork = x, n.finishedLanes = d, o) {
          case 0:
          case 1:
            throw Error(r(345));
          case 2:
            si(n, an, zr);
            break;
          case 3:
            if (bo(n, d), (d & 130023424) === d && (o = Of + 500 - Xe(), 10 < o)) {
              if (Mr(n, 0) !== 0) break;
              if (x = n.suspendedLanes, (x & d) !== d) {
                Jt(), n.pingedLanes |= n.suspendedLanes & x;
                break;
              }
              n.timeoutHandle = Ud(si.bind(null, n, an, zr), o);
              break;
            }
            si(n, an, zr);
            break;
          case 4:
            if (bo(n, d), (d & 4194240) === d) break;
            for (o = n.eventTimes, x = -1; 0 < d; ) {
              var P = 31 - mn(d);
              S = 1 << P, P = o[P], P > x && (x = P), d &= ~S;
            }
            if (d = x, d = Xe() - d, d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * IE(d / 1960)) - d, 10 < d) {
              n.timeoutHandle = Ud(si.bind(null, n, an, zr), d);
              break;
            }
            si(n, an, zr);
            break;
          case 5:
            si(n, an, zr);
            break;
          default:
            throw Error(r(329));
        }
      }
    }
    return ln(n, Xe()), n.callbackNode === l ? cy.bind(null, n) : null;
  }
  function Ff(n, o) {
    var l = _a;
    return n.current.memoizedState.isDehydrated && (ii(n, o).flags |= 256), n = mc(n, o), n !== 2 && (o = an, an = l, o !== null && Hf(o)), n;
  }
  function Hf(n) {
    an === null ? an = n : an.push.apply(an, n);
  }
  function TE(n) {
    for (var o = n; ; ) {
      if (o.flags & 16384) {
        var l = o.updateQueue;
        if (l !== null && (l = l.stores, l !== null)) for (var d = 0; d < l.length; d++) {
          var x = l[d], S = x.getSnapshot;
          x = x.value;
          try {
            if (!Vn(S(), x)) return !1;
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
  function bo(n, o) {
    for (o &= ~Af, o &= ~cc, n.suspendedLanes |= o, n.pingedLanes &= ~o, n = n.expirationTimes; 0 < o; ) {
      var l = 31 - mn(o), d = 1 << l;
      n[l] = -1, o &= ~d;
    }
  }
  function uy(n) {
    if ((Ye & 6) !== 0) throw Error(r(327));
    ls();
    var o = Mr(n, 0);
    if ((o & 1) === 0) return ln(n, Xe()), null;
    var l = mc(n, o);
    if (n.tag !== 0 && l === 2) {
      var d = Xs(n);
      d !== 0 && (o = d, l = Ff(n, d));
    }
    if (l === 1) throw l = ka, ii(n, 0), bo(n, o), ln(n, Xe()), l;
    if (l === 6) throw Error(r(345));
    return n.finishedWork = n.current.alternate, n.finishedLanes = o, si(n, an, zr), ln(n, Xe()), null;
  }
  function Vf(n, o) {
    var l = Ye;
    Ye |= 1;
    try {
      return n(o);
    } finally {
      Ye = l, Ye === 0 && (as = Xe() + 500, Vl && ho());
    }
  }
  function oi(n) {
    xo !== null && xo.tag === 0 && (Ye & 6) === 0 && ls();
    var o = Ye;
    Ye |= 1;
    var l = jn.transition, d = Qe;
    try {
      if (jn.transition = null, Qe = 1, n) return n();
    } finally {
      Qe = d, jn.transition = l, Ye = o, (Ye & 6) === 0 && ho();
    }
  }
  function Bf() {
    xn = ss.current, it(ss);
  }
  function ii(n, o) {
    n.finishedWork = null, n.finishedLanes = 0;
    var l = n.timeoutHandle;
    if (l !== -1 && (n.timeoutHandle = -1, cE(l)), xt !== null) for (l = xt.return; l !== null; ) {
      var d = l;
      switch (Qd(d), d.tag) {
        case 1:
          d = d.type.childContextTypes, d != null && Fl();
          break;
        case 3:
          rs(), it(rn), it(Yt), df();
          break;
        case 5:
          cf(d);
          break;
        case 4:
          rs();
          break;
        case 13:
          it(lt);
          break;
        case 19:
          it(lt);
          break;
        case 10:
          rf(d.type._context);
          break;
        case 22:
        case 23:
          Bf();
      }
      l = l.return;
    }
    if (Dt = n, xt = n = ko(n.current, null), Vt = xn = o, Et = 0, ka = null, Af = cc = ri = 0, an = _a = null, ei !== null) {
      for (o = 0; o < ei.length; o++) if (l = ei[o], d = l.interleaved, d !== null) {
        l.interleaved = null;
        var x = d.next, S = l.pending;
        if (S !== null) {
          var P = S.next;
          S.next = x, d.next = P;
        }
        l.pending = d;
      }
      ei = null;
    }
    return n;
  }
  function dy(n, o) {
    do {
      var l = xt;
      try {
        if (nf(), Zl.current = nc, Jl) {
          for (var d = ct.memoizedState; d !== null; ) {
            var x = d.queue;
            x !== null && (x.pending = null), d = d.next;
          }
          Jl = !1;
        }
        if (ni = 0, Tt = Ct = ct = null, ga = !1, ya = 0, zf.current = null, l === null || l.return === null) {
          Et = 1, ka = o, xt = null;
          break;
        }
        e: {
          var S = n, P = l.return, B = l, G = o;
          if (o = Vt, B.flags |= 32768, G !== null && typeof G == "object" && typeof G.then == "function") {
            var de = G, ge = B, ve = ge.tag;
            if ((ge.mode & 1) === 0 && (ve === 0 || ve === 11 || ve === 15)) {
              var me = ge.alternate;
              me ? (ge.updateQueue = me.updateQueue, ge.memoizedState = me.memoizedState, ge.lanes = me.lanes) : (ge.updateQueue = null, ge.memoizedState = null);
            }
            var ke = A0(P);
            if (ke !== null) {
              ke.flags &= -257, O0(ke, P, B, S, o), ke.mode & 1 && z0(S, de, o), o = ke, G = de;
              var Ee = o.updateQueue;
              if (Ee === null) {
                var Me = /* @__PURE__ */ new Set();
                Me.add(G), o.updateQueue = Me;
              } else Ee.add(G);
              break e;
            } else {
              if ((o & 1) === 0) {
                z0(S, de, o), Wf();
                break e;
              }
              G = Error(r(426));
            }
          } else if (at && B.mode & 1) {
            var mt = A0(P);
            if (mt !== null) {
              (mt.flags & 65536) === 0 && (mt.flags |= 256), O0(mt, P, B, S, o), ef(os(G, B));
              break e;
            }
          }
          S = G = os(G, B), Et !== 4 && (Et = 2), _a === null ? _a = [S] : _a.push(S), S = P;
          do {
            switch (S.tag) {
              case 3:
                S.flags |= 65536, o &= -o, S.lanes |= o;
                var re = T0(S, G, o);
                s0(S, re);
                break e;
              case 1:
                B = G;
                var Z = S.type, oe = S.stateNode;
                if ((S.flags & 128) === 0 && (typeof Z.getDerivedStateFromError == "function" || oe !== null && typeof oe.componentDidCatch == "function" && (vo === null || !vo.has(oe)))) {
                  S.flags |= 65536, o &= -o, S.lanes |= o;
                  var xe = D0(S, B, o);
                  s0(S, xe);
                  break e;
                }
            }
            S = S.return;
          } while (S !== null);
        }
        hy(l);
      } catch (Ne) {
        o = Ne, xt === l && l !== null && (xt = l = l.return);
        continue;
      }
      break;
    } while (!0);
  }
  function fy() {
    var n = lc.current;
    return lc.current = nc, n === null ? nc : n;
  }
  function Wf() {
    (Et === 0 || Et === 3 || Et === 2) && (Et = 4), Dt === null || (ri & 268435455) === 0 && (cc & 268435455) === 0 || bo(Dt, Vt);
  }
  function mc(n, o) {
    var l = Ye;
    Ye |= 2;
    var d = fy();
    (Dt !== n || Vt !== o) && (zr = null, ii(n, o));
    do
      try {
        DE();
        break;
      } catch (x) {
        dy(n, x);
      }
    while (!0);
    if (nf(), Ye = l, lc.current = d, xt !== null) throw Error(r(261));
    return Dt = null, Vt = 0, Et;
  }
  function DE() {
    for (; xt !== null; ) py(xt);
  }
  function zE() {
    for (; xt !== null && !Le(); ) py(xt);
  }
  function py(n) {
    var o = yy(n.alternate, n, xn);
    n.memoizedProps = n.pendingProps, o === null ? hy(n) : xt = o, zf.current = null;
  }
  function hy(n) {
    var o = n;
    do {
      var l = o.alternate;
      if (n = o.return, (o.flags & 32768) === 0) {
        if (l = ME(l, o, xn), l !== null) {
          xt = l;
          return;
        }
      } else {
        if (l = NE(l, o), l !== null) {
          l.flags &= 32767, xt = l;
          return;
        }
        if (n !== null) n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null;
        else {
          Et = 6, xt = null;
          return;
        }
      }
      if (o = o.sibling, o !== null) {
        xt = o;
        return;
      }
      xt = o = n;
    } while (o !== null);
    Et === 0 && (Et = 5);
  }
  function si(n, o, l) {
    var d = Qe, x = jn.transition;
    try {
      jn.transition = null, Qe = 1, AE(n, o, l, d);
    } finally {
      jn.transition = x, Qe = d;
    }
    return null;
  }
  function AE(n, o, l, d) {
    do
      ls();
    while (xo !== null);
    if ((Ye & 6) !== 0) throw Error(r(327));
    l = n.finishedWork;
    var x = n.finishedLanes;
    if (l === null) return null;
    if (n.finishedWork = null, n.finishedLanes = 0, l === n.current) throw Error(r(177));
    n.callbackNode = null, n.callbackPriority = 0;
    var S = l.lanes | l.childLanes;
    if (wd(n, S), n === Dt && (xt = Dt = null, Vt = 0), (l.subtreeFlags & 2064) === 0 && (l.flags & 2064) === 0 || dc || (dc = !0, vy(ro, function() {
      return ls(), null;
    })), S = (l.flags & 15990) !== 0, (l.subtreeFlags & 15990) !== 0 || S) {
      S = jn.transition, jn.transition = null;
      var P = Qe;
      Qe = 1;
      var B = Ye;
      Ye |= 4, zf.current = null, jE(n, l), oy(l, n), nE(Bd), El = !!Vd, Bd = Vd = null, n.current = l, RE(l), Ke(), Ye = B, Qe = P, jn.transition = S;
    } else n.current = l;
    if (dc && (dc = !1, xo = n, fc = x), S = n.pendingLanes, S === 0 && (vo = null), md(l.stateNode), ln(n, Xe()), o !== null) for (d = n.onRecoverableError, l = 0; l < o.length; l++) x = o[l], d(x.value, { componentStack: x.stack, digest: x.digest });
    if (uc) throw uc = !1, n = Lf, Lf = null, n;
    return (fc & 1) !== 0 && n.tag !== 0 && ls(), S = n.pendingLanes, (S & 1) !== 0 ? n === $f ? Sa++ : (Sa = 0, $f = n) : Sa = 0, ho(), null;
  }
  function ls() {
    if (xo !== null) {
      var n = ng(fc), o = jn.transition, l = Qe;
      try {
        if (jn.transition = null, Qe = 16 > n ? 16 : n, xo === null) var d = !1;
        else {
          if (n = xo, xo = null, fc = 0, (Ye & 6) !== 0) throw Error(r(331));
          var x = Ye;
          for (Ye |= 4, Se = n.current; Se !== null; ) {
            var S = Se, P = S.child;
            if ((Se.flags & 16) !== 0) {
              var B = S.deletions;
              if (B !== null) {
                for (var G = 0; G < B.length; G++) {
                  var de = B[G];
                  for (Se = de; Se !== null; ) {
                    var ge = Se;
                    switch (ge.tag) {
                      case 0:
                      case 11:
                      case 15:
                        ba(8, ge, S);
                    }
                    var ve = ge.child;
                    if (ve !== null) ve.return = ge, Se = ve;
                    else for (; Se !== null; ) {
                      ge = Se;
                      var me = ge.sibling, ke = ge.return;
                      if (J0(ge), ge === de) {
                        Se = null;
                        break;
                      }
                      if (me !== null) {
                        me.return = ke, Se = me;
                        break;
                      }
                      Se = ke;
                    }
                  }
                }
                var Ee = S.alternate;
                if (Ee !== null) {
                  var Me = Ee.child;
                  if (Me !== null) {
                    Ee.child = null;
                    do {
                      var mt = Me.sibling;
                      Me.sibling = null, Me = mt;
                    } while (Me !== null);
                  }
                }
                Se = S;
              }
            }
            if ((S.subtreeFlags & 2064) !== 0 && P !== null) P.return = S, Se = P;
            else e: for (; Se !== null; ) {
              if (S = Se, (S.flags & 2048) !== 0) switch (S.tag) {
                case 0:
                case 11:
                case 15:
                  ba(9, S, S.return);
              }
              var re = S.sibling;
              if (re !== null) {
                re.return = S.return, Se = re;
                break e;
              }
              Se = S.return;
            }
          }
          var Z = n.current;
          for (Se = Z; Se !== null; ) {
            P = Se;
            var oe = P.child;
            if ((P.subtreeFlags & 2064) !== 0 && oe !== null) oe.return = P, Se = oe;
            else e: for (P = Z; Se !== null; ) {
              if (B = Se, (B.flags & 2048) !== 0) try {
                switch (B.tag) {
                  case 0:
                  case 11:
                  case 15:
                    ac(9, B);
                }
              } catch (Ne) {
                ft(B, B.return, Ne);
              }
              if (B === P) {
                Se = null;
                break e;
              }
              var xe = B.sibling;
              if (xe !== null) {
                xe.return = B.return, Se = xe;
                break e;
              }
              Se = B.return;
            }
          }
          if (Ye = x, ho(), hn && typeof hn.onPostCommitFiberRoot == "function") try {
            hn.onPostCommitFiberRoot(Oi, n);
          } catch {
          }
          d = !0;
        }
        return d;
      } finally {
        Qe = l, jn.transition = o;
      }
    }
    return !1;
  }
  function my(n, o, l) {
    o = os(l, o), o = T0(n, o, 1), n = go(n, o, 1), o = Jt(), n !== null && (qo(n, 1, o), ln(n, o));
  }
  function ft(n, o, l) {
    if (n.tag === 3) my(n, n, l);
    else for (; o !== null; ) {
      if (o.tag === 3) {
        my(o, n, l);
        break;
      } else if (o.tag === 1) {
        var d = o.stateNode;
        if (typeof o.type.getDerivedStateFromError == "function" || typeof d.componentDidCatch == "function" && (vo === null || !vo.has(d))) {
          n = os(l, n), n = D0(o, n, 1), o = go(o, n, 1), n = Jt(), o !== null && (qo(o, 1, n), ln(o, n));
          break;
        }
      }
      o = o.return;
    }
  }
  function OE(n, o, l) {
    var d = n.pingCache;
    d !== null && d.delete(o), o = Jt(), n.pingedLanes |= n.suspendedLanes & l, Dt === n && (Vt & l) === l && (Et === 4 || Et === 3 && (Vt & 130023424) === Vt && 500 > Xe() - Of ? ii(n, 0) : Af |= l), ln(n, o);
  }
  function gy(n, o) {
    o === 0 && ((n.mode & 1) === 0 ? o = 1 : (o = $i, $i <<= 1, ($i & 130023424) === 0 && ($i = 4194304)));
    var l = Jt();
    n = Ir(n, o), n !== null && (qo(n, o, l), ln(n, l));
  }
  function LE(n) {
    var o = n.memoizedState, l = 0;
    o !== null && (l = o.retryLane), gy(n, l);
  }
  function $E(n, o) {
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
    d !== null && d.delete(o), gy(n, l);
  }
  var yy;
  yy = function(n, o, l) {
    if (n !== null) if (n.memoizedProps !== o.pendingProps || rn.current) sn = !0;
    else {
      if ((n.lanes & l) === 0 && (o.flags & 128) === 0) return sn = !1, EE(n, o, l);
      sn = (n.flags & 131072) !== 0;
    }
    else sn = !1, at && (o.flags & 1048576) !== 0 && Kg(o, Wl, o.index);
    switch (o.lanes = 0, o.tag) {
      case 2:
        var d = o.type;
        ic(n, o), n = o.pendingProps;
        var x = Ki(o, Yt.current);
        ns(o, l), x = hf(null, o, d, n, x, l);
        var S = mf();
        return o.flags |= 1, typeof x == "object" && x !== null && typeof x.render == "function" && x.$$typeof === void 0 ? (o.tag = 1, o.memoizedState = null, o.updateQueue = null, on(d) ? (S = !0, Hl(o)) : S = !1, o.memoizedState = x.state !== null && x.state !== void 0 ? x.state : null, af(o), x.updater = rc, o.stateNode = x, x._reactInternals = o, bf(o, d, n, l), o = Cf(null, o, d, !0, S, l)) : (o.tag = 0, at && S && Kd(o), Zt(null, o, x, l), o = o.child), o;
      case 16:
        d = o.elementType;
        e: {
          switch (ic(n, o), n = o.pendingProps, x = d._init, d = x(d._payload), o.type = d, x = o.tag = HE(d), n = Wn(d, n), x) {
            case 0:
              o = Sf(null, o, d, n, l);
              break e;
            case 1:
              o = B0(null, o, d, n, l);
              break e;
            case 11:
              o = L0(null, o, d, n, l);
              break e;
            case 14:
              o = $0(null, o, d, Wn(d.type, n), l);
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
        return d = o.type, x = o.pendingProps, x = o.elementType === d ? x : Wn(d, x), Sf(n, o, d, x, l);
      case 1:
        return d = o.type, x = o.pendingProps, x = o.elementType === d ? x : Wn(d, x), B0(n, o, d, x, l);
      case 3:
        e: {
          if (W0(o), n === null) throw Error(r(387));
          d = o.pendingProps, S = o.memoizedState, x = S.element, i0(n, o), Kl(o, d, null, l);
          var P = o.memoizedState;
          if (d = P.element, S.isDehydrated) if (S = { element: d, isDehydrated: !1, cache: P.cache, pendingSuspenseBoundaries: P.pendingSuspenseBoundaries, transitions: P.transitions }, o.updateQueue.baseState = S, o.memoizedState = S, o.flags & 256) {
            x = os(Error(r(423)), o), o = U0(n, o, d, l, x);
            break e;
          } else if (d !== x) {
            x = os(Error(r(424)), o), o = U0(n, o, d, l, x);
            break e;
          } else for (vn = uo(o.stateNode.containerInfo.firstChild), yn = o, at = !0, Bn = null, l = r0(o, null, d, l), o.child = l; l; ) l.flags = l.flags & -3 | 4096, l = l.sibling;
          else {
            if (Ji(), d === x) {
              o = Dr(n, o, l);
              break e;
            }
            Zt(n, o, d, l);
          }
          o = o.child;
        }
        return o;
      case 5:
        return l0(o), n === null && Jd(o), d = o.type, x = o.pendingProps, S = n !== null ? n.memoizedProps : null, P = x.children, Wd(d, x) ? P = null : S !== null && Wd(d, S) && (o.flags |= 32), V0(n, o), Zt(n, o, P, l), o.child;
      case 6:
        return n === null && Jd(o), null;
      case 13:
        return Y0(n, o, l);
      case 4:
        return lf(o, o.stateNode.containerInfo), d = o.pendingProps, n === null ? o.child = es(o, null, d, l) : Zt(n, o, d, l), o.child;
      case 11:
        return d = o.type, x = o.pendingProps, x = o.elementType === d ? x : Wn(d, x), L0(n, o, d, x, l);
      case 7:
        return Zt(n, o, o.pendingProps, l), o.child;
      case 8:
        return Zt(n, o, o.pendingProps.children, l), o.child;
      case 12:
        return Zt(n, o, o.pendingProps.children, l), o.child;
      case 10:
        e: {
          if (d = o.type._context, x = o.pendingProps, S = o.memoizedProps, P = x.value, tt(Gl, d._currentValue), d._currentValue = P, S !== null) if (Vn(S.value, P)) {
            if (S.children === x.children && !rn.current) {
              o = Dr(n, o, l);
              break e;
            }
          } else for (S = o.child, S !== null && (S.return = o); S !== null; ) {
            var B = S.dependencies;
            if (B !== null) {
              P = S.child;
              for (var G = B.firstContext; G !== null; ) {
                if (G.context === d) {
                  if (S.tag === 1) {
                    G = Tr(-1, l & -l), G.tag = 2;
                    var de = S.updateQueue;
                    if (de !== null) {
                      de = de.shared;
                      var ge = de.pending;
                      ge === null ? G.next = G : (G.next = ge.next, ge.next = G), de.pending = G;
                    }
                  }
                  S.lanes |= l, G = S.alternate, G !== null && (G.lanes |= l), of(
                    S.return,
                    l,
                    o
                  ), B.lanes |= l;
                  break;
                }
                G = G.next;
              }
            } else if (S.tag === 10) P = S.type === o.type ? null : S.child;
            else if (S.tag === 18) {
              if (P = S.return, P === null) throw Error(r(341));
              P.lanes |= l, B = P.alternate, B !== null && (B.lanes |= l), of(P, l, o), P = S.sibling;
            } else P = S.child;
            if (P !== null) P.return = S;
            else for (P = S; P !== null; ) {
              if (P === o) {
                P = null;
                break;
              }
              if (S = P.sibling, S !== null) {
                S.return = P.return, P = S;
                break;
              }
              P = P.return;
            }
            S = P;
          }
          Zt(n, o, x.children, l), o = o.child;
        }
        return o;
      case 9:
        return x = o.type, d = o.pendingProps.children, ns(o, l), x = Nn(x), d = d(x), o.flags |= 1, Zt(n, o, d, l), o.child;
      case 14:
        return d = o.type, x = Wn(d, o.pendingProps), x = Wn(d.type, x), $0(n, o, d, x, l);
      case 15:
        return F0(n, o, o.type, o.pendingProps, l);
      case 17:
        return d = o.type, x = o.pendingProps, x = o.elementType === d ? x : Wn(d, x), ic(n, o), o.tag = 1, on(d) ? (n = !0, Hl(o)) : n = !1, ns(o, l), R0(o, d, x), bf(o, d, x, l), Cf(null, o, d, !0, n, l);
      case 19:
        return X0(n, o, l);
      case 22:
        return H0(n, o, l);
    }
    throw Error(r(156, o.tag));
  };
  function vy(n, o) {
    return Er(n, o);
  }
  function FE(n, o, l, d) {
    this.tag = n, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = o, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = d, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Rn(n, o, l, d) {
    return new FE(n, o, l, d);
  }
  function Uf(n) {
    return n = n.prototype, !(!n || !n.isReactComponent);
  }
  function HE(n) {
    if (typeof n == "function") return Uf(n) ? 1 : 0;
    if (n != null) {
      if (n = n.$$typeof, n === J) return 11;
      if (n === H) return 14;
    }
    return 2;
  }
  function ko(n, o) {
    var l = n.alternate;
    return l === null ? (l = Rn(n.tag, o, n.key, n.mode), l.elementType = n.elementType, l.type = n.type, l.stateNode = n.stateNode, l.alternate = n, n.alternate = l) : (l.pendingProps = o, l.type = n.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = n.flags & 14680064, l.childLanes = n.childLanes, l.lanes = n.lanes, l.child = n.child, l.memoizedProps = n.memoizedProps, l.memoizedState = n.memoizedState, l.updateQueue = n.updateQueue, o = n.dependencies, l.dependencies = o === null ? null : { lanes: o.lanes, firstContext: o.firstContext }, l.sibling = n.sibling, l.index = n.index, l.ref = n.ref, l;
  }
  function gc(n, o, l, d, x, S) {
    var P = 2;
    if (d = n, typeof n == "function") Uf(n) && (P = 1);
    else if (typeof n == "string") P = 5;
    else e: switch (n) {
      case A:
        return ai(l.children, x, S, o);
      case L:
        P = 8, x |= 8;
        break;
      case V:
        return n = Rn(12, l, o, x | 2), n.elementType = V, n.lanes = S, n;
      case U:
        return n = Rn(13, l, o, x), n.elementType = U, n.lanes = S, n;
      case R:
        return n = Rn(19, l, o, x), n.elementType = R, n.lanes = S, n;
      case W:
        return yc(l, x, S, o);
      default:
        if (typeof n == "object" && n !== null) switch (n.$$typeof) {
          case X:
            P = 10;
            break e;
          case Y:
            P = 9;
            break e;
          case J:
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
    return o = Rn(P, l, o, x), o.elementType = n, o.type = d, o.lanes = S, o;
  }
  function ai(n, o, l, d) {
    return n = Rn(7, n, d, o), n.lanes = l, n;
  }
  function yc(n, o, l, d) {
    return n = Rn(22, n, d, o), n.elementType = W, n.lanes = l, n.stateNode = { isHidden: !1 }, n;
  }
  function Yf(n, o, l) {
    return n = Rn(6, n, null, o), n.lanes = l, n;
  }
  function Gf(n, o, l) {
    return o = Rn(4, n.children !== null ? n.children : [], n.key, o), o.lanes = l, o.stateNode = { containerInfo: n.containerInfo, pendingChildren: null, implementation: n.implementation }, o;
  }
  function VE(n, o, l, d, x) {
    this.tag = o, this.containerInfo = n, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Xo(0), this.expirationTimes = Xo(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Xo(0), this.identifierPrefix = d, this.onRecoverableError = x, this.mutableSourceEagerHydrationData = null;
  }
  function Xf(n, o, l, d, x, S, P, B, G) {
    return n = new VE(n, o, l, B, G), o === 1 ? (o = 1, S === !0 && (o |= 8)) : o = 0, S = Rn(3, null, null, o), n.current = S, S.stateNode = n, S.memoizedState = { element: d, isDehydrated: l, cache: null, transitions: null, pendingSuspenseBoundaries: null }, af(S), n;
  }
  function BE(n, o, l) {
    var d = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: j, key: d == null ? null : "" + d, children: n, containerInfo: o, implementation: l };
  }
  function xy(n) {
    if (!n) return po;
    n = n._reactInternals;
    e: {
      if (ht(n) !== n || n.tag !== 1) throw Error(r(170));
      var o = n;
      do {
        switch (o.tag) {
          case 3:
            o = o.stateNode.context;
            break e;
          case 1:
            if (on(o.type)) {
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
      if (on(l)) return Gg(n, l, o);
    }
    return o;
  }
  function wy(n, o, l, d, x, S, P, B, G) {
    return n = Xf(l, d, !0, n, x, S, P, B, G), n.context = xy(null), l = n.current, d = Jt(), x = wo(l), S = Tr(d, x), S.callback = o ?? null, go(l, S, x), n.current.lanes = x, qo(n, x, d), ln(n, d), n;
  }
  function vc(n, o, l, d) {
    var x = o.current, S = Jt(), P = wo(x);
    return l = xy(l), o.context === null ? o.context = l : o.pendingContext = l, o = Tr(S, P), o.payload = { element: n }, d = d === void 0 ? null : d, d !== null && (o.callback = d), n = go(x, o, P), n !== null && (Gn(n, x, P, S), ql(n, x, P)), P;
  }
  function xc(n) {
    if (n = n.current, !n.child) return null;
    switch (n.child.tag) {
      case 5:
        return n.child.stateNode;
      default:
        return n.child.stateNode;
    }
  }
  function by(n, o) {
    if (n = n.memoizedState, n !== null && n.dehydrated !== null) {
      var l = n.retryLane;
      n.retryLane = l !== 0 && l < o ? l : o;
    }
  }
  function qf(n, o) {
    by(n, o), (n = n.alternate) && by(n, o);
  }
  function WE() {
    return null;
  }
  var ky = typeof reportError == "function" ? reportError : function(n) {
    console.error(n);
  };
  function Kf(n) {
    this._internalRoot = n;
  }
  wc.prototype.render = Kf.prototype.render = function(n) {
    var o = this._internalRoot;
    if (o === null) throw Error(r(409));
    vc(n, o, null, null);
  }, wc.prototype.unmount = Kf.prototype.unmount = function() {
    var n = this._internalRoot;
    if (n !== null) {
      this._internalRoot = null;
      var o = n.containerInfo;
      oi(function() {
        vc(null, n, null, null);
      }), o[Nr] = null;
    }
  };
  function wc(n) {
    this._internalRoot = n;
  }
  wc.prototype.unstable_scheduleHydration = function(n) {
    if (n) {
      var o = ig();
      n = { blockedOn: null, target: n, priority: o };
      for (var l = 0; l < ao.length && o !== 0 && o < ao[l].priority; l++) ;
      ao.splice(l, 0, n), l === 0 && lg(n);
    }
  };
  function Qf(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11);
  }
  function bc(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11 && (n.nodeType !== 8 || n.nodeValue !== " react-mount-point-unstable "));
  }
  function _y() {
  }
  function UE(n, o, l, d, x) {
    if (x) {
      if (typeof d == "function") {
        var S = d;
        d = function() {
          var de = xc(P);
          S.call(de);
        };
      }
      var P = wy(o, d, n, 0, null, !1, !1, "", _y);
      return n._reactRootContainer = P, n[Nr] = P.current, la(n.nodeType === 8 ? n.parentNode : n), oi(), P;
    }
    for (; x = n.lastChild; ) n.removeChild(x);
    if (typeof d == "function") {
      var B = d;
      d = function() {
        var de = xc(G);
        B.call(de);
      };
    }
    var G = Xf(n, 0, !1, null, null, !1, !1, "", _y);
    return n._reactRootContainer = G, n[Nr] = G.current, la(n.nodeType === 8 ? n.parentNode : n), oi(function() {
      vc(o, G, l, d);
    }), G;
  }
  function kc(n, o, l, d, x) {
    var S = l._reactRootContainer;
    if (S) {
      var P = S;
      if (typeof x == "function") {
        var B = x;
        x = function() {
          var G = xc(P);
          B.call(G);
        };
      }
      vc(o, P, n, x);
    } else P = UE(l, o, n, x, d);
    return xc(P);
  }
  rg = function(n) {
    switch (n.tag) {
      case 3:
        var o = n.stateNode;
        if (o.current.memoizedState.isDehydrated) {
          var l = Go(o.pendingLanes);
          l !== 0 && (Fi(o, l | 1), ln(o, Xe()), (Ye & 6) === 0 && (as = Xe() + 500, ho()));
        }
        break;
      case 13:
        oi(function() {
          var d = Ir(n, 1);
          if (d !== null) {
            var x = Jt();
            Gn(d, n, 1, x);
          }
        }), qf(n, 1);
    }
  }, bd = function(n) {
    if (n.tag === 13) {
      var o = Ir(n, 134217728);
      if (o !== null) {
        var l = Jt();
        Gn(o, n, 134217728, l);
      }
      qf(n, 134217728);
    }
  }, og = function(n) {
    if (n.tag === 13) {
      var o = wo(n), l = Ir(n, o);
      if (l !== null) {
        var d = Jt();
        Gn(l, n, o, d);
      }
      qf(n, o);
    }
  }, ig = function() {
    return Qe;
  }, sg = function(n, o) {
    var l = Qe;
    try {
      return Qe = n, o();
    } finally {
      Qe = l;
    }
  }, eo = function(n, o, l) {
    switch (o) {
      case "input":
        if (Ie(n, l), o = l.name, l.type === "radio" && o != null) {
          for (l = n; l.parentNode; ) l = l.parentNode;
          for (l = l.querySelectorAll("input[name=" + JSON.stringify("" + o) + '][type="radio"]'), o = 0; o < l.length; o++) {
            var d = l[o];
            if (d !== n && d.form === n.form) {
              var x = $l(d);
              if (!x) throw Error(r(90));
              ae(d), Ie(d, x);
            }
          }
        }
        break;
      case "textarea":
        en(n, l);
        break;
      case "select":
        o = l.value, o != null && et(n, !!l.multiple, o, !1);
    }
  }, Ai = Vf, Uo = oi;
  var YE = { usingClientEntryPoint: !1, Events: [da, Xi, $l, zi, to, Vf] }, Ca = { findFiberByHostInstance: Ko, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, GE = { bundleType: Ca.bundleType, version: Ca.version, rendererPackageName: Ca.rendererPackageName, rendererConfig: Ca.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: M.ReactCurrentDispatcher, findHostInstanceByFiber: function(n) {
    return n = nn(n), n === null ? null : n.stateNode;
  }, findFiberByHostInstance: Ca.findFiberByHostInstance || WE, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var _c = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!_c.isDisabled && _c.supportsFiber) try {
      Oi = _c.inject(GE), hn = _c;
    } catch {
    }
  }
  return cn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = YE, cn.createPortal = function(n, o) {
    var l = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Qf(o)) throw Error(r(200));
    return BE(n, o, null, l);
  }, cn.createRoot = function(n, o) {
    if (!Qf(n)) throw Error(r(299));
    var l = !1, d = "", x = ky;
    return o != null && (o.unstable_strictMode === !0 && (l = !0), o.identifierPrefix !== void 0 && (d = o.identifierPrefix), o.onRecoverableError !== void 0 && (x = o.onRecoverableError)), o = Xf(n, 1, !1, null, null, l, !1, d, x), n[Nr] = o.current, la(n.nodeType === 8 ? n.parentNode : n), new Kf(o);
  }, cn.findDOMNode = function(n) {
    if (n == null) return null;
    if (n.nodeType === 1) return n;
    var o = n._reactInternals;
    if (o === void 0)
      throw typeof n.render == "function" ? Error(r(188)) : (n = Object.keys(n).join(","), Error(r(268, n)));
    return n = nn(o), n = n === null ? null : n.stateNode, n;
  }, cn.flushSync = function(n) {
    return oi(n);
  }, cn.hydrate = function(n, o, l) {
    if (!bc(o)) throw Error(r(200));
    return kc(null, n, o, !0, l);
  }, cn.hydrateRoot = function(n, o, l) {
    if (!Qf(n)) throw Error(r(405));
    var d = l != null && l.hydratedSources || null, x = !1, S = "", P = ky;
    if (l != null && (l.unstable_strictMode === !0 && (x = !0), l.identifierPrefix !== void 0 && (S = l.identifierPrefix), l.onRecoverableError !== void 0 && (P = l.onRecoverableError)), o = wy(o, null, n, 1, l ?? null, x, !1, S, P), n[Nr] = o.current, la(n), d) for (n = 0; n < d.length; n++) l = d[n], x = l._getVersion, x = x(l._source), o.mutableSourceEagerHydrationData == null ? o.mutableSourceEagerHydrationData = [l, x] : o.mutableSourceEagerHydrationData.push(
      l,
      x
    );
    return new wc(o);
  }, cn.render = function(n, o, l) {
    if (!bc(o)) throw Error(r(200));
    return kc(null, n, o, !1, l);
  }, cn.unmountComponentAtNode = function(n) {
    if (!bc(n)) throw Error(r(40));
    return n._reactRootContainer ? (oi(function() {
      kc(null, null, n, !1, function() {
        n._reactRootContainer = null, n[Nr] = null;
      });
    }), !0) : !1;
  }, cn.unstable_batchedUpdates = Vf, cn.unstable_renderSubtreeIntoContainer = function(n, o, l, d) {
    if (!bc(l)) throw Error(r(200));
    if (n == null || n._reactInternals === void 0) throw Error(r(38));
    return kc(n, o, l, !1, d);
  }, cn.version = "18.3.1-next-f1338f8080-20240426", cn;
}
var Dy;
function Ux() {
  if (Dy) return tp.exports;
  Dy = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (t) {
        console.error(t);
      }
  }
  return e(), tp.exports = oM(), tp.exports;
}
var zy;
function iM() {
  if (zy) return Cc;
  zy = 1;
  var e = Ux();
  return Cc.createRoot = e.createRoot, Cc.hydrateRoot = e.hydrateRoot, Cc;
}
var sM = iM(), w = tl();
const Yx = /* @__PURE__ */ Wx(w), Pi = /* @__PURE__ */ QE({
  __proto__: null,
  default: Yx
}, [w]), aM = (e) => (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
function lM(e, t, r = []) {
  if (t == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: aM(e),
    size: 24,
    node: t,
    ...r.length > 0 ? { aliases: r } : {}
  };
}
const cM = (e) => {
  let t = "", r = !1;
  for (const i of e) {
    if (i === "-" || i === "_" || i <= " ") {
      r = t.length > 0;
      continue;
    }
    t.length === 0 ? t += i.toLowerCase() : t += r ? i.toUpperCase() : i, r = !1;
  }
  return t;
}, uM = (e) => {
  const t = cM(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, Hp = (...e) => {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of r.split(/\s+/))
        i && t.add(i);
  return [...t].join(" ");
}, cs = {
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
function op(e) {
  return e != null;
}
function dM(e, t = {}) {
  var y, v;
  const r = t.attributeNames ?? {}, i = (b) => r[b] ?? b, s = e.size ?? e.width ?? cs.width, a = e.size ?? e.height ?? cs.height, c = ((y = e.aliases) == null ? void 0 : y.filter((b) => typeof b == "string" && b.trim() !== "").map((b) => `lucide-${b}`)) ?? [], u = [...e.name ? [`lucide-${e.name}`] : [], ...c], p = ((v = t.className) == null ? void 0 : v.split(" ").filter(Boolean)) ?? [], f = t.includeDefaultClasses === !1 ? Hp(...p) : Hp("lucide", ...u, ...p);
  let h = t.strokeWidth ?? cs["stroke-width"];
  if (t.absoluteStrokeWidth) {
    const b = Number(h) * Number(e.size ?? e.width ?? cs.width) / Number(t.size ?? t.width ?? cs.width);
    Number.isFinite(b) && (h = b);
  }
  return [
    "svg",
    {
      ...Object.entries(cs).reduce((b, [_, k]) => (b[i(_)] = k, b), {}),
      ..."color" in t && t.color && {
        [i("stroke")]: t.color
      },
      ..."size" in t && op(t.size) && {
        [i("width")]: t.size,
        [i("height")]: t.size
      },
      ..."width" in t && op(t.width) && {
        [i("width")]: t.width
      },
      ..."height" in t && op(t.height) && {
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
      const [_, k, C] = b, N = t.nonScalingStroke ? { [i("vector-effect")]: "non-scaling-stroke", ...k } : k;
      return C ? [_, N, C] : [_, N];
    })
  ];
}
function fM(e, t = {}) {
  return dM(e, {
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
const pM = (e) => {
  if (e == null || typeof e != "object")
    return !1;
  for (const t in e)
    if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null)
      return !0;
  return !1;
}, hM = w.createContext({}), mM = () => w.useContext(hM), gM = w.forwardRef(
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
    ...g
  }, y) => {
    const {
      size: v = 24,
      strokeWidth: b = 2,
      absoluteStrokeWidth: _ = !1,
      nonScalingStroke: k = !1,
      color: C = "currentColor",
      className: N = ""
    } = mM() ?? {}, E = !!p || pM(g), [M, z, j = []] = fM(h, {
      color: e ?? C,
      width: r ?? t ?? v,
      height: i ?? t ?? v,
      strokeWidth: s ?? b,
      absoluteStrokeWidth: a ?? _,
      nonScalingStroke: c ?? k,
      className: Hp(N, u),
      hasA11yProp: E,
      attributes: g
    });
    return w.createElement(
      M,
      {
        ref: y,
        ...z
      },
      [
        ...j.map(([A, L]) => w.createElement(A, L)),
        ...Array.isArray(p) ? p : [p]
      ]
    );
  }
);
function pe(e, t = [], r = []) {
  const i = typeof e == "string" ? lM(e, t, r) : e, s = w.forwardRef(
    ({ className: a, ...c }, u) => w.createElement(gM, {
      ref: u,
      icon: i,
      className: a,
      ...c
    })
  );
  return i.name && (s.displayName = uM(i.name)), s;
}
const Gx = {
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
Gx.node;
const Pu = pe(Gx), Xx = {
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
Xx.node;
const yM = pe(Xx), qx = {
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
qx.node;
const vM = pe(qx), Kx = {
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
Kx.node;
const xM = pe(Kx), Qx = {
  name: "arrow-down-to-line",
  size: 24,
  node: [
    ["path", { d: "M12 17V3", key: "1cwfxf" }],
    ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
    ["path", { d: "M19 21H5", key: "150jfl" }]
  ]
};
Qx.node;
const wM = pe(Qx), Zx = {
  name: "arrow-left",
  size: 24,
  node: [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }]
  ]
};
Zx.node;
const bM = pe(Zx), Jx = {
  name: "arrow-right-from-line",
  size: 24,
  node: [
    ["path", { d: "M3 5v14", key: "1nt18q" }],
    ["path", { d: "M21 12H7", key: "13ipq5" }],
    ["path", { d: "m15 18 6-6-6-6", key: "6tx3qv" }]
  ]
};
Jx.node;
const kM = pe(Jx), ew = {
  name: "arrow-up-down",
  size: 24,
  node: [
    ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
    ["path", { d: "M17 20V4", key: "1ejh1v" }],
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }]
  ]
};
ew.node;
const _M = pe(ew), tw = {
  name: "arrow-up-to-line",
  size: 24,
  node: [
    ["path", { d: "M5 3h14", key: "7usisc" }],
    ["path", { d: "m18 13-6-6-6 6", key: "1kf1n9" }],
    ["path", { d: "M12 7v14", key: "1akyts" }]
  ]
};
tw.node;
const SM = pe(tw), nw = {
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
nw.node;
const CM = pe(nw), rw = {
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
rw.node;
const EM = pe(rw), ow = {
  name: "ban",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M4.929 4.929 19.07 19.071", key: "196cmz" }]
  ]
};
ow.node;
const MM = pe(ow), iw = {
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
iw.node;
const NM = pe(iw), sw = {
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
sw.node;
const aw = pe(sw), lw = {
  name: "between-horizontal-start",
  size: 24,
  node: [
    ["rect", { width: "13", height: "7", x: "8", y: "3", rx: "1", key: "pkso9a" }],
    ["path", { d: "m2 9 3 3-3 3", key: "1agib5" }],
    ["rect", { width: "13", height: "7", x: "8", y: "14", rx: "1", key: "1q5fc1" }]
  ],
  aliases: ["between-horizonal-start"]
};
lw.node;
const PM = pe(lw), cw = {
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
cw.node;
const jM = pe(cw), uw = {
  name: "blocks",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2",
        key: "1ah6g2"
      }
    ],
    ["rect", { x: "14", y: "2", width: "8", height: "8", rx: "1", key: "88lufb" }]
  ]
};
uw.node;
const dw = pe(uw), fw = {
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
fw.node;
const RM = pe(fw), pw = {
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
pw.node;
const ju = pe(pw), hw = {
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
hw.node;
const IM = pe(hw), mw = {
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
mw.node;
const TM = pe(mw), gw = {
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
gw.node;
const DM = pe(gw), yw = {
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
yw.node;
const vw = pe(yw), xw = {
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
xw.node;
const zM = pe(xw), ww = {
  name: "case-sensitive",
  size: 24,
  node: [
    ["path", { d: "m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16", key: "d5nyq2" }],
    ["path", { d: "M22 9v7", key: "pvm9v3" }],
    ["path", { d: "M3.304 13h6.392", key: "1q3zxz" }],
    ["circle", { cx: "18.5", cy: "12.5", r: "3.5", key: "z97x68" }]
  ]
};
ww.node;
const AM = pe(ww), bw = {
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
bw.node;
const OM = pe(bw), kw = {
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
kw.node;
const LM = pe(kw), _w = {
  name: "chart-line",
  size: 24,
  node: [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "m19 9-5 5-4-4-3 3", key: "2osh9i" }]
  ],
  aliases: ["line-chart"]
};
_w.node;
const $M = pe(_w), Sw = {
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
Sw.node;
const FM = pe(Sw), Cw = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
Cw.node;
const Ew = pe(Cw), Mw = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
Mw.node;
const Nw = pe(Mw), Pw = {
  name: "chevron-left",
  size: 24,
  node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
};
Pw.node;
const HM = pe(Pw), jw = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
jw.node;
const Rw = pe(jw), Iw = {
  name: "chevron-up",
  size: 24,
  node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
};
Iw.node;
const VM = pe(Iw), Tw = {
  name: "chevrons-left-right",
  size: 24,
  node: [
    ["path", { d: "m9 7-5 5 5 5", key: "j5w590" }],
    ["path", { d: "m15 7 5 5-5 5", key: "1bl6da" }]
  ]
};
Tw.node;
const BM = pe(Tw), Dw = {
  name: "chevrons-up-down",
  size: 24,
  node: [
    ["path", { d: "m7 15 5 5 5-5", key: "1hf1tw" }],
    ["path", { d: "m7 9 5-5 5 5", key: "sgt6xg" }]
  ]
};
Dw.node;
const Th = pe(Dw), zw = {
  name: "circle-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
  ],
  aliases: ["check-circle-2"]
};
zw.node;
const Aw = pe(zw), Ow = {
  name: "circle-dot",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ]
};
Ow.node;
const Dh = pe(Ow), Lw = {
  name: "circle-exclamation-point",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ],
  aliases: ["alert-circle", "circle-alert"]
};
Lw.node;
const WM = pe(Lw), $w = {
  name: "circle-slash",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "9", x2: "15", y1: "15", y2: "9", key: "1dfufj" }]
  ]
};
$w.node;
const UM = pe($w), Fw = {
  name: "clock",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
  ]
};
Fw.node;
const YM = pe(Fw), Hw = {
  name: "code-xml",
  size: 24,
  node: [
    ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
    ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
    ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
  ],
  aliases: ["code-2"]
};
Hw.node;
const GM = pe(Hw), Vw = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
Vw.node;
const zh = pe(Vw), Bw = {
  name: "diff",
  size: 24,
  node: [
    ["path", { d: "M12 3v14", key: "7cf3v8" }],
    ["path", { d: "M5 10h14", key: "elsbfy" }],
    ["path", { d: "M5 21h14", key: "11awu3" }]
  ]
};
Bw.node;
const XM = pe(Bw), Ww = {
  name: "divide",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "6", r: "1", key: "1bh7o1" }],
    ["line", { x1: "5", x2: "19", y1: "12", y2: "12", key: "13b5wn" }],
    ["circle", { cx: "12", cy: "18", r: "1", key: "lqb9t5" }]
  ]
};
Ww.node;
const qM = pe(Ww), Uw = {
  name: "download",
  size: 24,
  node: [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ]
};
Uw.node;
const KM = pe(Uw), Yw = {
  name: "ellipsis-vertical",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
    ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
  ],
  aliases: ["more-vertical"]
};
Yw.node;
const QM = pe(Yw), Gw = {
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
Gw.node;
const ZM = pe(Gw), Xw = {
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
Xw.node;
const JM = pe(Xw), qw = {
  name: "gauge",
  size: 24,
  node: [
    ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
    ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
  ]
};
qw.node;
const eN = pe(qw), Kw = {
  name: "git-branch",
  size: 24,
  node: [
    ["path", { d: "M15 6a9 9 0 0 0-9 9V3", key: "1cii5b" }],
    ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
    ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }]
  ]
};
Kw.node;
const tN = pe(Kw), Qw = {
  name: "git-merge",
  size: 24,
  node: [
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M6 21V9a9 9 0 0 0 9 9", key: "7kw0sc" }]
  ]
};
Qw.node;
const nN = pe(Qw), Zw = {
  name: "hash",
  size: 24,
  node: [
    ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
    ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
    ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
    ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
  ]
};
Zw.node;
const su = pe(Zw), Jw = {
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
Jw.node;
const rN = pe(Jw), e1 = {
  name: "info",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 16v-4", key: "1dtifu" }],
    ["path", { d: "M12 8h.01", key: "e9boi3" }]
  ]
};
e1.node;
const oN = pe(e1), t1 = {
  name: "layout-grid",
  size: 24,
  node: [
    ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
    ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
    ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
    ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
  ]
};
t1.node;
const iN = pe(t1), n1 = {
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
n1.node;
const sN = pe(n1), r1 = {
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
r1.node;
const aN = pe(r1), o1 = {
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
o1.node;
const lN = pe(o1), i1 = {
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
i1.node;
const cN = pe(i1), s1 = {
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
s1.node;
const Vp = pe(s1), a1 = {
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
a1.node;
const uN = pe(a1), l1 = {
  name: "lock",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ]
};
l1.node;
const dN = pe(l1), c1 = {
  name: "log-in",
  size: 24,
  node: [
    ["path", { d: "m10 17 5-5-5-5", key: "1bsop3" }],
    ["path", { d: "M15 12H3", key: "6jk70r" }],
    ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }]
  ]
};
c1.node;
const fN = pe(c1), u1 = {
  name: "log-out",
  size: 24,
  node: [
    ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
    ["path", { d: "M21 12H9", key: "dn1m92" }],
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
  ]
};
u1.node;
const d1 = pe(u1), f1 = {
  name: "menu",
  size: 24,
  node: [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }]
  ]
};
f1.node;
const p1 = pe(f1), h1 = {
  name: "minus",
  size: 24,
  node: [["path", { d: "M5 12h14", key: "1ays0h" }]]
};
h1.node;
const pN = pe(h1), m1 = {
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
m1.node;
const g1 = pe(m1), y1 = {
  name: "panel-left",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }]
  ],
  aliases: ["sidebar"]
};
y1.node;
const hN = pe(y1), v1 = {
  name: "percent",
  size: 24,
  node: [
    ["line", { x1: "19", x2: "5", y1: "5", y2: "19", key: "1x9vlm" }],
    ["circle", { cx: "6.5", cy: "6.5", r: "2.5", key: "4mh3h7" }],
    ["circle", { cx: "17.5", cy: "17.5", r: "2.5", key: "1mdrzq" }]
  ]
};
v1.node;
const mN = pe(v1), x1 = {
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
x1.node;
const gN = pe(x1), w1 = {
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
w1.node;
const b1 = pe(w1), k1 = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
k1.node;
const ji = pe(k1), _1 = {
  name: "power-off",
  size: 24,
  node: [
    ["path", { d: "M18.36 6.64A9 9 0 0 1 20.77 15", key: "dxknvb" }],
    ["path", { d: "M6.16 6.16a9 9 0 1 0 12.68 12.68", key: "1x7qb5" }],
    ["path", { d: "M12 2v4", key: "3427ic" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]
};
_1.node;
const yN = pe(_1), S1 = {
  name: "power",
  size: 24,
  node: [
    ["path", { d: "M12 2v10", key: "mnfbl" }],
    ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]
  ]
};
S1.node;
const vN = pe(S1), C1 = {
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
C1.node;
const xN = pe(C1), E1 = {
  name: "redo-2",
  size: 24,
  node: [
    ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
    ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
  ]
};
E1.node;
const wN = pe(E1), M1 = {
  name: "repeat",
  size: 24,
  node: [
    ["path", { d: "m17 2 4 4-4 4", key: "nntrym" }],
    ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }],
    ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }],
    ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }]
  ]
};
M1.node;
const bN = pe(M1), N1 = {
  name: "rotate-ccw-clock",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
    ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
  ],
  aliases: ["history"]
};
N1.node;
const P1 = pe(N1), j1 = {
  name: "rotate-ccw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ]
};
j1.node;
const R1 = pe(j1), I1 = {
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
I1.node;
const kN = pe(I1), T1 = {
  name: "scaling",
  size: 24,
  node: [
    ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
    ["path", { d: "M14 15H9v-5", key: "pi4jk9" }],
    ["path", { d: "M16 3h5v5", key: "1806ms" }],
    ["path", { d: "M21 3 9 15", key: "15kdhq" }]
  ]
};
T1.node;
const _N = pe(T1), D1 = {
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
D1.node;
const SN = pe(D1), z1 = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
z1.node;
const Ah = pe(z1), A1 = {
  name: "settings-2",
  size: 24,
  node: [
    ["path", { d: "M14 17H5", key: "gfn3mx" }],
    ["path", { d: "M19 7h-9", key: "6i9tg" }],
    ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
    ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
  ]
};
A1.node;
const CN = pe(A1), O1 = {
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
O1.node;
const EN = pe(O1), L1 = {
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
L1.node;
const $1 = pe(L1), F1 = {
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
F1.node;
const MN = pe(F1), H1 = {
  name: "split",
  size: 24,
  node: [
    ["path", { d: "M16 3h5v5", key: "1806ms" }],
    ["path", { d: "M8 3H3v5", key: "15dfkv" }],
    ["path", { d: "M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3", key: "1qrqzj" }],
    ["path", { d: "m15 9 6-6", key: "ko1vev" }]
  ]
};
H1.node;
const NN = pe(H1), V1 = {
  name: "square-function",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["path", { d: "M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3", key: "m1af9g" }],
    ["path", { d: "M9 11.2h5.7", key: "3zgcl2" }]
  ],
  aliases: ["function-square"]
};
V1.node;
const PN = pe(V1), B1 = {
  name: "square",
  size: 24,
  node: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]]
};
B1.node;
const jN = pe(B1), W1 = {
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
W1.node;
const Oh = pe(W1), U1 = {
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
U1.node;
const RN = pe(U1), Y1 = {
  name: "table-properties",
  size: 24,
  node: [
    ["path", { d: "M15 3v18", key: "14nvp0" }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M21 9H3", key: "1338ky" }],
    ["path", { d: "M21 15H3", key: "9uk58r" }]
  ]
};
Y1.node;
const IN = pe(Y1), G1 = {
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
G1.node;
const TN = pe(G1), X1 = {
  name: "target",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
  ]
};
X1.node;
const DN = pe(X1), q1 = {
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
q1.node;
const zN = pe(q1), K1 = {
  name: "thermometer",
  size: 24,
  node: [["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]]
};
K1.node;
const AN = pe(K1), Q1 = {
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
Q1.node;
const ON = pe(Q1), Z1 = {
  name: "timer",
  size: 24,
  node: [
    ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
    ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
    ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]
  ]
};
Z1.node;
const LN = pe(Z1), J1 = {
  name: "toggle-left",
  size: 24,
  node: [
    ["circle", { cx: "9", cy: "12", r: "3", key: "u3jwor" }],
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
  ]
};
J1.node;
const $N = pe(J1), eb = {
  name: "toggle-right",
  size: 24,
  node: [
    ["circle", { cx: "15", cy: "12", r: "3", key: "1afu0r" }],
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
  ]
};
eb.node;
const au = pe(eb), tb = {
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
tb.node;
const FN = pe(tb), nb = {
  name: "trending-up",
  size: 24,
  node: [
    ["path", { d: "M16 7h6v6", key: "box55l" }],
    ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
  ]
};
nb.node;
const HN = pe(nb), rb = {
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
rb.node;
const ob = pe(rb), ib = {
  name: "triangle",
  size: 24,
  node: [
    [
      "path",
      { d: "M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z", key: "14u9p9" }
    ]
  ]
};
ib.node;
const VN = pe(ib), sb = {
  name: "type",
  size: 24,
  node: [
    ["path", { d: "M12 4v16", key: "1654pz" }],
    ["path", { d: "M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2", key: "e0r10z" }],
    ["path", { d: "M9 20h6", key: "s66wpe" }]
  ]
};
sb.node;
const $a = pe(sb), ab = {
  name: "undo-2",
  size: 24,
  node: [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
  ]
};
ab.node;
const BN = pe(ab), lb = {
  name: "upload",
  size: 24,
  node: [
    ["path", { d: "M12 3v12", key: "1x0j5s" }],
    ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
  ]
};
lb.node;
const WN = pe(lb), cb = {
  name: "user",
  size: 24,
  node: [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
    ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
  ]
};
cb.node;
const Ay = pe(cb), ub = {
  name: "waves-horizontal",
  size: 24,
  node: [
    ["path", { d: "M2 12q2.5 2 5 0t5 0 5 0 5 0", key: "8ddzzs" }],
    ["path", { d: "M2 19q2.5 2 5 0t5 0 5 0 5 0", key: "1wj4st" }],
    ["path", { d: "M2 5q2.5 2 5 0t5 0 5 0 5 0", key: "69x50u" }]
  ],
  aliases: ["waves"]
};
ub.node;
const UN = pe(ub), db = {
  name: "workflow",
  size: 24,
  node: [
    ["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" }],
    ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
    ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" }]
  ]
};
db.node;
const fb = pe(db), pb = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
pb.node;
const kr = pe(pb), hb = {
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
hb.node;
const Bp = pe(hb);
function kt(e) {
  if (typeof e == "string" || typeof e == "number") return "" + e;
  let t = "";
  if (Array.isArray(e))
    for (let r = 0, i; r < e.length; r++)
      (i = kt(e[r])) !== "" && (t += (t && " ") + i);
  else
    for (let r in e)
      e[r] && (t += (t && " ") + r);
  return t;
}
var YN = { value: () => {
} };
function Ru() {
  for (var e = 0, t = arguments.length, r = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in r || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    r[i] = [];
  }
  return new Kc(r);
}
function Kc(e) {
  this._ = e;
}
function GN(e, t) {
  return e.trim().split(/^|\s+/).map(function(r) {
    var i = "", s = r.indexOf(".");
    if (s >= 0 && (i = r.slice(s + 1), r = r.slice(0, s)), r && !t.hasOwnProperty(r)) throw new Error("unknown type: " + r);
    return { type: r, name: i };
  });
}
Kc.prototype = Ru.prototype = {
  constructor: Kc,
  on: function(e, t) {
    var r = this._, i = GN(e + "", r), s, a = -1, c = i.length;
    if (arguments.length < 2) {
      for (; ++a < c; ) if ((s = (e = i[a]).type) && (s = XN(r[s], e.name))) return s;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++a < c; )
      if (s = (e = i[a]).type) r[s] = Oy(r[s], e.name, t);
      else if (t == null) for (s in r) r[s] = Oy(r[s], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var r in t) e[r] = t[r].slice();
    return new Kc(e);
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
function XN(e, t) {
  for (var r = 0, i = e.length, s; r < i; ++r)
    if ((s = e[r]).name === t)
      return s.value;
}
function Oy(e, t, r) {
  for (var i = 0, s = e.length; i < s; ++i)
    if (e[i].name === t) {
      e[i] = YN, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return r != null && e.push({ name: t, value: r }), e;
}
var Wp = "http://www.w3.org/1999/xhtml", Ly = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Wp,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Iu(e) {
  var t = e += "", r = t.indexOf(":");
  return r >= 0 && (t = e.slice(0, r)) !== "xmlns" && (e = e.slice(r + 1)), Ly.hasOwnProperty(t) ? { space: Ly[t], local: e } : e;
}
function qN(e) {
  return function() {
    var t = this.ownerDocument, r = this.namespaceURI;
    return r === Wp && t.documentElement.namespaceURI === Wp ? t.createElement(e) : t.createElementNS(r, e);
  };
}
function KN(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function mb(e) {
  var t = Iu(e);
  return (t.local ? KN : qN)(t);
}
function QN() {
}
function Lh(e) {
  return e == null ? QN : function() {
    return this.querySelector(e);
  };
}
function ZN(e) {
  typeof e != "function" && (e = Lh(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = new Array(c), p, f, h = 0; h < c; ++h)
      (p = a[h]) && (f = e.call(p, p.__data__, h, a)) && ("__data__" in p && (f.__data__ = p.__data__), u[h] = f);
  return new kn(i, this._parents);
}
function JN(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function e4() {
  return [];
}
function gb(e) {
  return e == null ? e4 : function() {
    return this.querySelectorAll(e);
  };
}
function t4(e) {
  return function() {
    return JN(e.apply(this, arguments));
  };
}
function n4(e) {
  typeof e == "function" ? e = t4(e) : e = gb(e);
  for (var t = this._groups, r = t.length, i = [], s = [], a = 0; a < r; ++a)
    for (var c = t[a], u = c.length, p, f = 0; f < u; ++f)
      (p = c[f]) && (i.push(e.call(p, p.__data__, f, c)), s.push(p));
  return new kn(i, s);
}
function yb(e) {
  return function() {
    return this.matches(e);
  };
}
function vb(e) {
  return function(t) {
    return t.matches(e);
  };
}
var r4 = Array.prototype.find;
function o4(e) {
  return function() {
    return r4.call(this.children, e);
  };
}
function i4() {
  return this.firstElementChild;
}
function s4(e) {
  return this.select(e == null ? i4 : o4(typeof e == "function" ? e : vb(e)));
}
var a4 = Array.prototype.filter;
function l4() {
  return Array.from(this.children);
}
function c4(e) {
  return function() {
    return a4.call(this.children, e);
  };
}
function u4(e) {
  return this.selectAll(e == null ? l4 : c4(typeof e == "function" ? e : vb(e)));
}
function d4(e) {
  typeof e != "function" && (e = yb(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = [], p, f = 0; f < c; ++f)
      (p = a[f]) && e.call(p, p.__data__, f, a) && u.push(p);
  return new kn(i, this._parents);
}
function xb(e) {
  return new Array(e.length);
}
function f4() {
  return new kn(this._enter || this._groups.map(xb), this._parents);
}
function lu(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
lu.prototype = {
  constructor: lu,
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
function p4(e) {
  return function() {
    return e;
  };
}
function h4(e, t, r, i, s, a) {
  for (var c = 0, u, p = t.length, f = a.length; c < f; ++c)
    (u = t[c]) ? (u.__data__ = a[c], i[c] = u) : r[c] = new lu(e, a[c]);
  for (; c < p; ++c)
    (u = t[c]) && (s[c] = u);
}
function m4(e, t, r, i, s, a, c) {
  var u, p, f = /* @__PURE__ */ new Map(), h = t.length, g = a.length, y = new Array(h), v;
  for (u = 0; u < h; ++u)
    (p = t[u]) && (y[u] = v = c.call(p, p.__data__, u, t) + "", f.has(v) ? s[u] = p : f.set(v, p));
  for (u = 0; u < g; ++u)
    v = c.call(e, a[u], u, a) + "", (p = f.get(v)) ? (i[u] = p, p.__data__ = a[u], f.delete(v)) : r[u] = new lu(e, a[u]);
  for (u = 0; u < h; ++u)
    (p = t[u]) && f.get(y[u]) === p && (s[u] = p);
}
function g4(e) {
  return e.__data__;
}
function y4(e, t) {
  if (!arguments.length) return Array.from(this, g4);
  var r = t ? m4 : h4, i = this._parents, s = this._groups;
  typeof e != "function" && (e = p4(e));
  for (var a = s.length, c = new Array(a), u = new Array(a), p = new Array(a), f = 0; f < a; ++f) {
    var h = i[f], g = s[f], y = g.length, v = v4(e.call(h, h && h.__data__, f, i)), b = v.length, _ = u[f] = new Array(b), k = c[f] = new Array(b), C = p[f] = new Array(y);
    r(h, g, _, k, C, v, t);
    for (var N = 0, E = 0, M, z; N < b; ++N)
      if (M = _[N]) {
        for (N >= E && (E = N + 1); !(z = k[E]) && ++E < b; ) ;
        M._next = z || null;
      }
  }
  return c = new kn(c, i), c._enter = u, c._exit = p, c;
}
function v4(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function x4() {
  return new kn(this._exit || this._groups.map(xb), this._parents);
}
function w4(e, t, r) {
  var i = this.enter(), s = this, a = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (s = t(s), s && (s = s.selection())), r == null ? a.remove() : r(a), i && s ? i.merge(s).order() : s;
}
function b4(e) {
  for (var t = e.selection ? e.selection() : e, r = this._groups, i = t._groups, s = r.length, a = i.length, c = Math.min(s, a), u = new Array(s), p = 0; p < c; ++p)
    for (var f = r[p], h = i[p], g = f.length, y = u[p] = new Array(g), v, b = 0; b < g; ++b)
      (v = f[b] || h[b]) && (y[b] = v);
  for (; p < s; ++p)
    u[p] = r[p];
  return new kn(u, this._parents);
}
function k4() {
  for (var e = this._groups, t = -1, r = e.length; ++t < r; )
    for (var i = e[t], s = i.length - 1, a = i[s], c; --s >= 0; )
      (c = i[s]) && (a && c.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(c, a), a = c);
  return this;
}
function _4(e) {
  e || (e = S4);
  function t(g, y) {
    return g && y ? e(g.__data__, y.__data__) : !g - !y;
  }
  for (var r = this._groups, i = r.length, s = new Array(i), a = 0; a < i; ++a) {
    for (var c = r[a], u = c.length, p = s[a] = new Array(u), f, h = 0; h < u; ++h)
      (f = c[h]) && (p[h] = f);
    p.sort(t);
  }
  return new kn(s, this._parents).order();
}
function S4(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function C4() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function E4() {
  return Array.from(this);
}
function M4() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, a = i.length; s < a; ++s) {
      var c = i[s];
      if (c) return c;
    }
  return null;
}
function N4() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function P4() {
  return !this.node();
}
function j4(e) {
  for (var t = this._groups, r = 0, i = t.length; r < i; ++r)
    for (var s = t[r], a = 0, c = s.length, u; a < c; ++a)
      (u = s[a]) && e.call(u, u.__data__, a, s);
  return this;
}
function R4(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function I4(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function T4(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function D4(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function z4(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttribute(e) : this.setAttribute(e, r);
  };
}
function A4(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, r);
  };
}
function O4(e, t) {
  var r = Iu(e);
  if (arguments.length < 2) {
    var i = this.node();
    return r.local ? i.getAttributeNS(r.space, r.local) : i.getAttribute(r);
  }
  return this.each((t == null ? r.local ? I4 : R4 : typeof t == "function" ? r.local ? A4 : z4 : r.local ? D4 : T4)(r, t));
}
function wb(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function L4(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function $4(e, t, r) {
  return function() {
    this.style.setProperty(e, t, r);
  };
}
function F4(e, t, r) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, r);
  };
}
function H4(e, t, r) {
  return arguments.length > 1 ? this.each((t == null ? L4 : typeof t == "function" ? F4 : $4)(e, t, r ?? "")) : Ns(this.node(), e);
}
function Ns(e, t) {
  return e.style.getPropertyValue(t) || wb(e).getComputedStyle(e, null).getPropertyValue(t);
}
function V4(e) {
  return function() {
    delete this[e];
  };
}
function B4(e, t) {
  return function() {
    this[e] = t;
  };
}
function W4(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? delete this[e] : this[e] = r;
  };
}
function U4(e, t) {
  return arguments.length > 1 ? this.each((t == null ? V4 : typeof t == "function" ? W4 : B4)(e, t)) : this.node()[e];
}
function bb(e) {
  return e.trim().split(/^|\s+/);
}
function $h(e) {
  return e.classList || new kb(e);
}
function kb(e) {
  this._node = e, this._names = bb(e.getAttribute("class") || "");
}
kb.prototype = {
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
function _b(e, t) {
  for (var r = $h(e), i = -1, s = t.length; ++i < s; ) r.add(t[i]);
}
function Sb(e, t) {
  for (var r = $h(e), i = -1, s = t.length; ++i < s; ) r.remove(t[i]);
}
function Y4(e) {
  return function() {
    _b(this, e);
  };
}
function G4(e) {
  return function() {
    Sb(this, e);
  };
}
function X4(e, t) {
  return function() {
    (t.apply(this, arguments) ? _b : Sb)(this, e);
  };
}
function q4(e, t) {
  var r = bb(e + "");
  if (arguments.length < 2) {
    for (var i = $h(this.node()), s = -1, a = r.length; ++s < a; ) if (!i.contains(r[s])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? X4 : t ? Y4 : G4)(r, t));
}
function K4() {
  this.textContent = "";
}
function Q4(e) {
  return function() {
    this.textContent = e;
  };
}
function Z4(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function J4(e) {
  return arguments.length ? this.each(e == null ? K4 : (typeof e == "function" ? Z4 : Q4)(e)) : this.node().textContent;
}
function eP() {
  this.innerHTML = "";
}
function tP(e) {
  return function() {
    this.innerHTML = e;
  };
}
function nP(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function rP(e) {
  return arguments.length ? this.each(e == null ? eP : (typeof e == "function" ? nP : tP)(e)) : this.node().innerHTML;
}
function oP() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function iP() {
  return this.each(oP);
}
function sP() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function aP() {
  return this.each(sP);
}
function lP(e) {
  var t = typeof e == "function" ? e : mb(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function cP() {
  return null;
}
function uP(e, t) {
  var r = typeof e == "function" ? e : mb(e), i = t == null ? cP : typeof t == "function" ? t : Lh(t);
  return this.select(function() {
    return this.insertBefore(r.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function dP() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function fP() {
  return this.each(dP);
}
function pP() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function hP() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function mP(e) {
  return this.select(e ? hP : pP);
}
function gP(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function yP(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function vP(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var r = "", i = t.indexOf(".");
    return i >= 0 && (r = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: r };
  });
}
function xP(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var r = 0, i = -1, s = t.length, a; r < s; ++r)
        a = t[r], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++i] = a;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function wP(e, t, r) {
  return function() {
    var i = this.__on, s, a = yP(t);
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
function bP(e, t, r) {
  var i = vP(e + ""), s, a = i.length, c;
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
  for (u = t ? wP : xP, s = 0; s < a; ++s) this.each(u(i[s], t, r));
  return this;
}
function Cb(e, t, r) {
  var i = wb(e), s = i.CustomEvent;
  typeof s == "function" ? s = new s(t, r) : (s = i.document.createEvent("Event"), r ? (s.initEvent(t, r.bubbles, r.cancelable), s.detail = r.detail) : s.initEvent(t, !1, !1)), e.dispatchEvent(s);
}
function kP(e, t) {
  return function() {
    return Cb(this, e, t);
  };
}
function _P(e, t) {
  return function() {
    return Cb(this, e, t.apply(this, arguments));
  };
}
function SP(e, t) {
  return this.each((typeof t == "function" ? _P : kP)(e, t));
}
function* CP() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, a = i.length, c; s < a; ++s)
      (c = i[s]) && (yield c);
}
var Eb = [null];
function kn(e, t) {
  this._groups = e, this._parents = t;
}
function nl() {
  return new kn([[document.documentElement]], Eb);
}
function EP() {
  return this;
}
kn.prototype = nl.prototype = {
  constructor: kn,
  select: ZN,
  selectAll: n4,
  selectChild: s4,
  selectChildren: u4,
  filter: d4,
  data: y4,
  enter: f4,
  exit: x4,
  join: w4,
  merge: b4,
  selection: EP,
  order: k4,
  sort: _4,
  call: C4,
  nodes: E4,
  node: M4,
  size: N4,
  empty: P4,
  each: j4,
  attr: O4,
  style: H4,
  property: U4,
  classed: q4,
  text: J4,
  html: rP,
  raise: iP,
  lower: aP,
  append: lP,
  insert: uP,
  remove: fP,
  clone: mP,
  datum: gP,
  on: bP,
  dispatch: SP,
  [Symbol.iterator]: CP
};
function bn(e) {
  return typeof e == "string" ? new kn([[document.querySelector(e)]], [document.documentElement]) : new kn([[e]], Eb);
}
var MP = 0;
function $y() {
  this._ = "@" + (++MP).toString(36);
}
$y.prototype = {
  constructor: $y,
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
function NP(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function Kn(e, t) {
  if (e = NP(e), t === void 0 && (t = e.currentTarget), t) {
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
const PP = { passive: !1 }, Fa = { capture: !0, passive: !1 };
function ip(e) {
  e.stopImmediatePropagation();
}
function ks(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Mb(e) {
  var t = e.document.documentElement, r = bn(e).on("dragstart.drag", ks, Fa);
  "onselectstart" in t ? r.on("selectstart.drag", ks, Fa) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function Nb(e, t) {
  var r = e.document.documentElement, i = bn(e).on("dragstart.drag", null);
  t && (i.on("click.drag", ks, Fa), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in r ? i.on("selectstart.drag", null) : (r.style.MozUserSelect = r.__noselect, delete r.__noselect);
}
var Ec = (e) => () => e;
function Up(e, {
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
Up.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function jP(e) {
  return !e.ctrlKey && !e.button;
}
function RP() {
  return this.parentNode;
}
function IP(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function TP() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Pb() {
  var e = jP, t = RP, r = IP, i = TP, s = {}, a = Ru("start", "drag", "end"), c = 0, u, p, f, h, g = 0;
  function y(M) {
    M.on("mousedown.drag", v).filter(i).on("touchstart.drag", k).on("touchmove.drag", C, PP).on("touchend.drag touchcancel.drag", N).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function v(M, z) {
    if (!(h || !e.call(this, M, z))) {
      var j = E(this, t.call(this, M, z), M, z, "mouse");
      j && (bn(M.view).on("mousemove.drag", b, Fa).on("mouseup.drag", _, Fa), Mb(M.view), ip(M), f = !1, u = M.clientX, p = M.clientY, j("start", M));
    }
  }
  function b(M) {
    if (ks(M), !f) {
      var z = M.clientX - u, j = M.clientY - p;
      f = z * z + j * j > g;
    }
    s.mouse("drag", M);
  }
  function _(M) {
    bn(M.view).on("mousemove.drag mouseup.drag", null), Nb(M.view, f), ks(M), s.mouse("end", M);
  }
  function k(M, z) {
    if (e.call(this, M, z)) {
      var j = M.changedTouches, A = t.call(this, M, z), L = j.length, V, X;
      for (V = 0; V < L; ++V)
        (X = E(this, A, M, z, j[V].identifier, j[V])) && (ip(M), X("start", M, j[V]));
    }
  }
  function C(M) {
    var z = M.changedTouches, j = z.length, A, L;
    for (A = 0; A < j; ++A)
      (L = s[z[A].identifier]) && (ks(M), L("drag", M, z[A]));
  }
  function N(M) {
    var z = M.changedTouches, j = z.length, A, L;
    for (h && clearTimeout(h), h = setTimeout(function() {
      h = null;
    }, 500), A = 0; A < j; ++A)
      (L = s[z[A].identifier]) && (ip(M), L("end", M, z[A]));
  }
  function E(M, z, j, A, L, V) {
    var X = a.copy(), Y = Kn(V || j, z), J, U, R;
    if ((R = r.call(M, new Up("beforestart", {
      sourceEvent: j,
      target: y,
      identifier: L,
      active: c,
      x: Y[0],
      y: Y[1],
      dx: 0,
      dy: 0,
      dispatch: X
    }), A)) != null)
      return J = R.x - Y[0] || 0, U = R.y - Y[1] || 0, function H(F, W, D) {
        var $ = Y, O;
        switch (F) {
          case "start":
            s[L] = H, O = c++;
            break;
          case "end":
            delete s[L], --c;
          // falls through
          case "drag":
            Y = Kn(D || W, z), O = c;
            break;
        }
        X.call(
          F,
          M,
          new Up(F, {
            sourceEvent: W,
            subject: R,
            target: y,
            identifier: L,
            active: O,
            x: Y[0] + J,
            y: Y[1] + U,
            dx: Y[0] - $[0],
            dy: Y[1] - $[1],
            dispatch: X
          }),
          A
        );
      };
  }
  return y.filter = function(M) {
    return arguments.length ? (e = typeof M == "function" ? M : Ec(!!M), y) : e;
  }, y.container = function(M) {
    return arguments.length ? (t = typeof M == "function" ? M : Ec(M), y) : t;
  }, y.subject = function(M) {
    return arguments.length ? (r = typeof M == "function" ? M : Ec(M), y) : r;
  }, y.touchable = function(M) {
    return arguments.length ? (i = typeof M == "function" ? M : Ec(!!M), y) : i;
  }, y.on = function() {
    var M = a.on.apply(a, arguments);
    return M === a ? y : M;
  }, y.clickDistance = function(M) {
    return arguments.length ? (g = (M = +M) * M, y) : Math.sqrt(g);
  }, y;
}
function Ls(e, t, r) {
  e.prototype = t.prototype = r, r.constructor = e;
}
function rl(e, t) {
  var r = Object.create(e.prototype);
  for (var i in t) r[i] = t[i];
  return r;
}
function zo() {
}
var yi = 0.7, Ps = 1 / yi, _s = "\\s*([+-]?\\d+)\\s*", Ha = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", vr = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", DP = /^#([0-9a-f]{3,8})$/, zP = new RegExp(`^rgb\\(${_s},${_s},${_s}\\)$`), AP = new RegExp(`^rgb\\(${vr},${vr},${vr}\\)$`), OP = new RegExp(`^rgba\\(${_s},${_s},${_s},${Ha}\\)$`), LP = new RegExp(`^rgba\\(${vr},${vr},${vr},${Ha}\\)$`), $P = new RegExp(`^hsl\\(${Ha},${vr},${vr}\\)$`), FP = new RegExp(`^hsla\\(${Ha},${vr},${vr},${Ha}\\)$`), Fy = {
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
Ls(zo, vi, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Hy,
  // Deprecated! Use color.formatHex.
  formatHex: Hy,
  formatHex8: HP,
  formatHsl: VP,
  formatRgb: Vy,
  toString: Vy
});
function Hy() {
  return this.rgb().formatHex();
}
function HP() {
  return this.rgb().formatHex8();
}
function VP() {
  return jb(this).formatHsl();
}
function Vy() {
  return this.rgb().formatRgb();
}
function vi(e) {
  var t, r;
  return e = (e + "").trim().toLowerCase(), (t = DP.exec(e)) ? (r = t[1].length, t = parseInt(t[1], 16), r === 6 ? By(t) : r === 3 ? new Ot(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : r === 8 ? Mc(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : r === 4 ? Mc(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = zP.exec(e)) ? new Ot(t[1], t[2], t[3], 1) : (t = AP.exec(e)) ? new Ot(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = OP.exec(e)) ? Mc(t[1], t[2], t[3], t[4]) : (t = LP.exec(e)) ? Mc(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = $P.exec(e)) ? Yy(t[1], t[2] / 100, t[3] / 100, 1) : (t = FP.exec(e)) ? Yy(t[1], t[2] / 100, t[3] / 100, t[4]) : Fy.hasOwnProperty(e) ? By(Fy[e]) : e === "transparent" ? new Ot(NaN, NaN, NaN, 0) : null;
}
function By(e) {
  return new Ot(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Mc(e, t, r, i) {
  return i <= 0 && (e = t = r = NaN), new Ot(e, t, r, i);
}
function Fh(e) {
  return e instanceof zo || (e = vi(e)), e ? (e = e.rgb(), new Ot(e.r, e.g, e.b, e.opacity)) : new Ot();
}
function Yp(e, t, r, i) {
  return arguments.length === 1 ? Fh(e) : new Ot(e, t, r, i ?? 1);
}
function Ot(e, t, r, i) {
  this.r = +e, this.g = +t, this.b = +r, this.opacity = +i;
}
Ls(Ot, Yp, rl(zo, {
  brighter(e) {
    return e = e == null ? Ps : Math.pow(Ps, e), new Ot(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? yi : Math.pow(yi, e), new Ot(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Ot(pi(this.r), pi(this.g), pi(this.b), cu(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Wy,
  // Deprecated! Use color.formatHex.
  formatHex: Wy,
  formatHex8: BP,
  formatRgb: Uy,
  toString: Uy
}));
function Wy() {
  return `#${di(this.r)}${di(this.g)}${di(this.b)}`;
}
function BP() {
  return `#${di(this.r)}${di(this.g)}${di(this.b)}${di((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Uy() {
  const e = cu(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${pi(this.r)}, ${pi(this.g)}, ${pi(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function cu(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function pi(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function di(e) {
  return e = pi(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Yy(e, t, r, i) {
  return i <= 0 ? e = t = r = NaN : r <= 0 || r >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Qn(e, t, r, i);
}
function jb(e) {
  if (e instanceof Qn) return new Qn(e.h, e.s, e.l, e.opacity);
  if (e instanceof zo || (e = vi(e)), !e) return new Qn();
  if (e instanceof Qn) return e;
  e = e.rgb();
  var t = e.r / 255, r = e.g / 255, i = e.b / 255, s = Math.min(t, r, i), a = Math.max(t, r, i), c = NaN, u = a - s, p = (a + s) / 2;
  return u ? (t === a ? c = (r - i) / u + (r < i) * 6 : r === a ? c = (i - t) / u + 2 : c = (t - r) / u + 4, u /= p < 0.5 ? a + s : 2 - a - s, c *= 60) : u = p > 0 && p < 1 ? 0 : c, new Qn(c, u, p, e.opacity);
}
function WP(e, t, r, i) {
  return arguments.length === 1 ? jb(e) : new Qn(e, t, r, i ?? 1);
}
function Qn(e, t, r, i) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +i;
}
Ls(Qn, WP, rl(zo, {
  brighter(e) {
    return e = e == null ? Ps : Math.pow(Ps, e), new Qn(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? yi : Math.pow(yi, e), new Qn(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, r = this.l, i = r + (r < 0.5 ? r : 1 - r) * t, s = 2 * r - i;
    return new Ot(
      sp(e >= 240 ? e - 240 : e + 120, s, i),
      sp(e, s, i),
      sp(e < 120 ? e + 240 : e - 120, s, i),
      this.opacity
    );
  },
  clamp() {
    return new Qn(Gy(this.h), Nc(this.s), Nc(this.l), cu(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = cu(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Gy(this.h)}, ${Nc(this.s) * 100}%, ${Nc(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Gy(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Nc(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function sp(e, t, r) {
  return (e < 60 ? t + (r - t) * e / 60 : e < 180 ? r : e < 240 ? t + (r - t) * (240 - e) / 60 : t) * 255;
}
const Rb = Math.PI / 180, Ib = 180 / Math.PI, uu = 18, Tb = 0.96422, Db = 1, zb = 0.82521, Ab = 4 / 29, Ss = 6 / 29, Ob = 3 * Ss * Ss, UP = Ss * Ss * Ss;
function Lb(e) {
  if (e instanceof xr) return new xr(e.l, e.a, e.b, e.opacity);
  if (e instanceof Fr) return $b(e);
  e instanceof Ot || (e = Fh(e));
  var t = up(e.r), r = up(e.g), i = up(e.b), s = ap((0.2225045 * t + 0.7168786 * r + 0.0606169 * i) / Db), a, c;
  return t === r && r === i ? a = c = s : (a = ap((0.4360747 * t + 0.3850649 * r + 0.1430804 * i) / Tb), c = ap((0.0139322 * t + 0.0971045 * r + 0.7141733 * i) / zb)), new xr(116 * s - 16, 500 * (a - s), 200 * (s - c), e.opacity);
}
function YP(e, t, r, i) {
  return arguments.length === 1 ? Lb(e) : new xr(e, t, r, i ?? 1);
}
function xr(e, t, r, i) {
  this.l = +e, this.a = +t, this.b = +r, this.opacity = +i;
}
Ls(xr, YP, rl(zo, {
  brighter(e) {
    return new xr(this.l + uu * (e ?? 1), this.a, this.b, this.opacity);
  },
  darker(e) {
    return new xr(this.l - uu * (e ?? 1), this.a, this.b, this.opacity);
  },
  rgb() {
    var e = (this.l + 16) / 116, t = isNaN(this.a) ? e : e + this.a / 500, r = isNaN(this.b) ? e : e - this.b / 200;
    return t = Tb * lp(t), e = Db * lp(e), r = zb * lp(r), new Ot(
      cp(3.1338561 * t - 1.6168667 * e - 0.4906146 * r),
      cp(-0.9787684 * t + 1.9161415 * e + 0.033454 * r),
      cp(0.0719453 * t - 0.2289914 * e + 1.4052427 * r),
      this.opacity
    );
  }
}));
function ap(e) {
  return e > UP ? Math.pow(e, 1 / 3) : e / Ob + Ab;
}
function lp(e) {
  return e > Ss ? e * e * e : Ob * (e - Ab);
}
function cp(e) {
  return 255 * (e <= 31308e-7 ? 12.92 * e : 1.055 * Math.pow(e, 1 / 2.4) - 0.055);
}
function up(e) {
  return (e /= 255) <= 0.04045 ? e / 12.92 : Math.pow((e + 0.055) / 1.055, 2.4);
}
function GP(e) {
  if (e instanceof Fr) return new Fr(e.h, e.c, e.l, e.opacity);
  if (e instanceof xr || (e = Lb(e)), e.a === 0 && e.b === 0) return new Fr(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
  var t = Math.atan2(e.b, e.a) * Ib;
  return new Fr(t < 0 ? t + 360 : t, Math.sqrt(e.a * e.a + e.b * e.b), e.l, e.opacity);
}
function XP(e, t, r, i) {
  return arguments.length === 1 ? GP(e) : new Fr(e, t, r, i ?? 1);
}
function Fr(e, t, r, i) {
  this.h = +e, this.c = +t, this.l = +r, this.opacity = +i;
}
function $b(e) {
  if (isNaN(e.h)) return new xr(e.l, 0, 0, e.opacity);
  var t = e.h * Rb;
  return new xr(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
Ls(Fr, XP, rl(zo, {
  brighter(e) {
    return new Fr(this.h, this.c, this.l + uu * (e ?? 1), this.opacity);
  },
  darker(e) {
    return new Fr(this.h, this.c, this.l - uu * (e ?? 1), this.opacity);
  },
  rgb() {
    return $b(this).rgb();
  }
}));
var Fb = -0.14861, Hh = 1.78277, Vh = -0.29227, Tu = -0.90649, Va = 1.97294, Xy = Va * Tu, qy = Va * Hh, Ky = Hh * Vh - Tu * Fb;
function qP(e) {
  if (e instanceof hi) return new hi(e.h, e.s, e.l, e.opacity);
  e instanceof Ot || (e = Fh(e));
  var t = e.r / 255, r = e.g / 255, i = e.b / 255, s = (Ky * i + Xy * t - qy * r) / (Ky + Xy - qy), a = i - s, c = (Va * (r - s) - Vh * a) / Tu, u = Math.sqrt(c * c + a * a) / (Va * s * (1 - s)), p = u ? Math.atan2(c, a) * Ib - 120 : NaN;
  return new hi(p < 0 ? p + 360 : p, u, s, e.opacity);
}
function Gp(e, t, r, i) {
  return arguments.length === 1 ? qP(e) : new hi(e, t, r, i ?? 1);
}
function hi(e, t, r, i) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +i;
}
Ls(hi, Gp, rl(zo, {
  brighter(e) {
    return e = e == null ? Ps : Math.pow(Ps, e), new hi(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? yi : Math.pow(yi, e), new hi(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = isNaN(this.h) ? 0 : (this.h + 120) * Rb, t = +this.l, r = isNaN(this.s) ? 0 : this.s * t * (1 - t), i = Math.cos(e), s = Math.sin(e);
    return new Ot(
      255 * (t + r * (Fb * i + Hh * s)),
      255 * (t + r * (Vh * i + Tu * s)),
      255 * (t + r * (Va * i)),
      this.opacity
    );
  }
}));
var Du = (e) => () => e;
function Hb(e, t) {
  return function(r) {
    return e + r * t;
  };
}
function KP(e, t, r) {
  return e = Math.pow(e, r), t = Math.pow(t, r) - e, r = 1 / r, function(i) {
    return Math.pow(e + i * t, r);
  };
}
function QP(e, t) {
  var r = t - e;
  return r ? Hb(e, r > 180 || r < -180 ? r - 360 * Math.round(r / 360) : r) : Du(isNaN(e) ? t : e);
}
function ZP(e) {
  return (e = +e) == 1 ? Cs : function(t, r) {
    return r - t ? KP(t, r, e) : Du(isNaN(t) ? r : t);
  };
}
function Cs(e, t) {
  var r = t - e;
  return r ? Hb(e, r) : Du(isNaN(e) ? t : e);
}
var du = (function e(t) {
  var r = ZP(t);
  function i(s, a) {
    var c = r((s = Yp(s)).r, (a = Yp(a)).r), u = r(s.g, a.g), p = r(s.b, a.b), f = Cs(s.opacity, a.opacity);
    return function(h) {
      return s.r = c(h), s.g = u(h), s.b = p(h), s.opacity = f(h), s + "";
    };
  }
  return i.gamma = e, i;
})(1);
function JP(e, t) {
  t || (t = []);
  var r = e ? Math.min(t.length, e.length) : 0, i = t.slice(), s;
  return function(a) {
    for (s = 0; s < r; ++s) i[s] = e[s] * (1 - a) + t[s] * a;
    return i;
  };
}
function e5(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function t5(e, t) {
  var r = t ? t.length : 0, i = e ? Math.min(r, e.length) : 0, s = new Array(i), a = new Array(r), c;
  for (c = 0; c < i; ++c) s[c] = Aa(e[c], t[c]);
  for (; c < r; ++c) a[c] = t[c];
  return function(u) {
    for (c = 0; c < i; ++c) a[c] = s[c](u);
    return a;
  };
}
function n5(e, t) {
  var r = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(i) {
    return r.setTime(e * (1 - i) + t * i), r;
  };
}
function mr(e, t) {
  return e = +e, t = +t, function(r) {
    return e * (1 - r) + t * r;
  };
}
function r5(e, t) {
  var r = {}, i = {}, s;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (s in t)
    s in e ? r[s] = Aa(e[s], t[s]) : i[s] = t[s];
  return function(a) {
    for (s in r) i[s] = r[s](a);
    return i;
  };
}
var Xp = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, dp = new RegExp(Xp.source, "g");
function o5(e) {
  return function() {
    return e;
  };
}
function i5(e) {
  return function(t) {
    return e(t) + "";
  };
}
function Vb(e, t) {
  var r = Xp.lastIndex = dp.lastIndex = 0, i, s, a, c = -1, u = [], p = [];
  for (e = e + "", t = t + ""; (i = Xp.exec(e)) && (s = dp.exec(t)); )
    (a = s.index) > r && (a = t.slice(r, a), u[c] ? u[c] += a : u[++c] = a), (i = i[0]) === (s = s[0]) ? u[c] ? u[c] += s : u[++c] = s : (u[++c] = null, p.push({ i: c, x: mr(i, s) })), r = dp.lastIndex;
  return r < t.length && (a = t.slice(r), u[c] ? u[c] += a : u[++c] = a), u.length < 2 ? p[0] ? i5(p[0].x) : o5(t) : (t = p.length, function(f) {
    for (var h = 0, g; h < t; ++h) u[(g = p[h]).i] = g.x(f);
    return u.join("");
  });
}
function Aa(e, t) {
  var r = typeof t, i;
  return t == null || r === "boolean" ? Du(t) : (r === "number" ? mr : r === "string" ? (i = vi(t)) ? (t = i, du) : Vb : t instanceof vi ? du : t instanceof Date ? n5 : e5(t) ? JP : Array.isArray(t) ? t5 : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? r5 : mr)(e, t);
}
var Qy = 180 / Math.PI, qp = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function Bb(e, t, r, i, s, a) {
  var c, u, p;
  return (c = Math.sqrt(e * e + t * t)) && (e /= c, t /= c), (p = e * r + t * i) && (r -= e * p, i -= t * p), (u = Math.sqrt(r * r + i * i)) && (r /= u, i /= u, p /= u), e * i < t * r && (e = -e, t = -t, p = -p, c = -c), {
    translateX: s,
    translateY: a,
    rotate: Math.atan2(t, e) * Qy,
    skewX: Math.atan(p) * Qy,
    scaleX: c,
    scaleY: u
  };
}
var Pc;
function s5(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? qp : Bb(t.a, t.b, t.c, t.d, t.e, t.f);
}
function a5(e) {
  return e == null || (Pc || (Pc = document.createElementNS("http://www.w3.org/2000/svg", "g")), Pc.setAttribute("transform", e), !(e = Pc.transform.baseVal.consolidate())) ? qp : (e = e.matrix, Bb(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Wb(e, t, r, i) {
  function s(f) {
    return f.length ? f.pop() + " " : "";
  }
  function a(f, h, g, y, v, b) {
    if (f !== g || h !== y) {
      var _ = v.push("translate(", null, t, null, r);
      b.push({ i: _ - 4, x: mr(f, g) }, { i: _ - 2, x: mr(h, y) });
    } else (g || y) && v.push("translate(" + g + t + y + r);
  }
  function c(f, h, g, y) {
    f !== h ? (f - h > 180 ? h += 360 : h - f > 180 && (f += 360), y.push({ i: g.push(s(g) + "rotate(", null, i) - 2, x: mr(f, h) })) : h && g.push(s(g) + "rotate(" + h + i);
  }
  function u(f, h, g, y) {
    f !== h ? y.push({ i: g.push(s(g) + "skewX(", null, i) - 2, x: mr(f, h) }) : h && g.push(s(g) + "skewX(" + h + i);
  }
  function p(f, h, g, y, v, b) {
    if (f !== g || h !== y) {
      var _ = v.push(s(v) + "scale(", null, ",", null, ")");
      b.push({ i: _ - 4, x: mr(f, g) }, { i: _ - 2, x: mr(h, y) });
    } else (g !== 1 || y !== 1) && v.push(s(v) + "scale(" + g + "," + y + ")");
  }
  return function(f, h) {
    var g = [], y = [];
    return f = e(f), h = e(h), a(f.translateX, f.translateY, h.translateX, h.translateY, g, y), c(f.rotate, h.rotate, g, y), u(f.skewX, h.skewX, g, y), p(f.scaleX, f.scaleY, h.scaleX, h.scaleY, g, y), f = h = null, function(v) {
      for (var b = -1, _ = y.length, k; ++b < _; ) g[(k = y[b]).i] = k.x(v);
      return g.join("");
    };
  };
}
var l5 = Wb(s5, "px, ", "px)", "deg)"), c5 = Wb(a5, ", ", ")", ")"), u5 = 1e-12;
function Zy(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function d5(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function f5(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
var Qc = (function e(t, r, i) {
  function s(a, c) {
    var u = a[0], p = a[1], f = a[2], h = c[0], g = c[1], y = c[2], v = h - u, b = g - p, _ = v * v + b * b, k, C;
    if (_ < u5)
      C = Math.log(y / f) / t, k = function(A) {
        return [
          u + A * v,
          p + A * b,
          f * Math.exp(t * A * C)
        ];
      };
    else {
      var N = Math.sqrt(_), E = (y * y - f * f + i * _) / (2 * f * r * N), M = (y * y - f * f - i * _) / (2 * y * r * N), z = Math.log(Math.sqrt(E * E + 1) - E), j = Math.log(Math.sqrt(M * M + 1) - M);
      C = (j - z) / t, k = function(A) {
        var L = A * C, V = Zy(z), X = f / (r * N) * (V * f5(t * L + z) - d5(z));
        return [
          u + X * v,
          p + X * b,
          f * V / Zy(t * L + z)
        ];
      };
    }
    return k.duration = Math.abs(C) * 1e3 * t / Math.SQRT2, k;
  }
  return s.rho = function(a) {
    var c = Math.max(1e-3, +a), u = c * c, p = u * u;
    return e(c, u, p);
  }, s;
})(Math.SQRT2, 2, 4);
function Ub(e) {
  return (function t(r) {
    r = +r;
    function i(s, a) {
      var c = e((s = Gp(s)).h, (a = Gp(a)).h), u = Cs(s.s, a.s), p = Cs(s.l, a.l), f = Cs(s.opacity, a.opacity);
      return function(h) {
        return s.h = c(h), s.s = u(h), s.l = p(Math.pow(h, r)), s.opacity = f(h), s + "";
      };
    }
    return i.gamma = t, i;
  })(1);
}
Ub(QP);
Ub(Cs);
var js = 0, Ta = 0, Ma = 0, Yb = 1e3, fu, Da, pu = 0, xi = 0, zu = 0, Ba = typeof performance == "object" && performance.now ? performance : Date, Gb = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Bh() {
  return xi || (Gb(p5), xi = Ba.now() + zu);
}
function p5() {
  xi = 0;
}
function hu() {
  this._call = this._time = this._next = null;
}
hu.prototype = Xb.prototype = {
  constructor: hu,
  restart: function(e, t, r) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    r = (r == null ? Bh() : +r) + (t == null ? 0 : +t), !this._next && Da !== this && (Da ? Da._next = this : fu = this, Da = this), this._call = e, this._time = r, Kp();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Kp());
  }
};
function Xb(e, t, r) {
  var i = new hu();
  return i.restart(e, t, r), i;
}
function h5() {
  Bh(), ++js;
  for (var e = fu, t; e; )
    (t = xi - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --js;
}
function Jy() {
  xi = (pu = Ba.now()) + zu, js = Ta = 0;
  try {
    h5();
  } finally {
    js = 0, g5(), xi = 0;
  }
}
function m5() {
  var e = Ba.now(), t = e - pu;
  t > Yb && (zu -= t, pu = e);
}
function g5() {
  for (var e, t = fu, r, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (r = t._next, t._next = null, t = e ? e._next = r : fu = r);
  Da = e, Kp(i);
}
function Kp(e) {
  if (!js) {
    Ta && (Ta = clearTimeout(Ta));
    var t = e - xi;
    t > 24 ? (e < 1 / 0 && (Ta = setTimeout(Jy, Math.ceil(e - Ba.now() - zu) + 1)), Ma && (Ma = clearInterval(Ma))) : (Ma || (pu = Ba.now(), Ma = setInterval(m5, Yb)), js = 1, Gb(Jy));
  }
}
function ev(e, t, r) {
  var i = new hu();
  return t = t == null ? 0 : +t, i.restart((s) => {
    i.stop(), e(s + t);
  }, t, r), i;
}
function y5(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var Wh = 3;
(function e(t) {
  t = +t;
  function r(i) {
    return Math.pow(i, t);
  }
  return r.exponent = e, r;
})(Wh);
(function e(t) {
  t = +t;
  function r(i) {
    return 1 - Math.pow(1 - i, t);
  }
  return r.exponent = e, r;
})(Wh);
(function e(t) {
  t = +t;
  function r(i) {
    return ((i *= 2) <= 1 ? Math.pow(i, t) : 2 - Math.pow(2 - i, t)) / 2;
  }
  return r.exponent = e, r;
})(Wh);
function mu(e) {
  return (Math.pow(2, -10 * e) - 9765625e-10) * 1.0009775171065494;
}
var Uh = 1.70158;
(function e(t) {
  t = +t;
  function r(i) {
    return (i = +i) * i * (t * (i - 1) + i);
  }
  return r.overshoot = e, r;
})(Uh);
(function e(t) {
  t = +t;
  function r(i) {
    return --i * i * ((i + 1) * t + i) + 1;
  }
  return r.overshoot = e, r;
})(Uh);
(function e(t) {
  t = +t;
  function r(i) {
    return ((i *= 2) < 1 ? i * i * ((t + 1) * i - t) : (i -= 2) * i * ((t + 1) * i + t) + 2) / 2;
  }
  return r.overshoot = e, r;
})(Uh);
var Rs = 2 * Math.PI, Yh = 1, Gh = 0.3;
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= Rs);
  function s(a) {
    return t * mu(- --a) * Math.sin((i - a) / r);
  }
  return s.amplitude = function(a) {
    return e(a, r * Rs);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(Yh, Gh);
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= Rs);
  function s(a) {
    return 1 - t * mu(a = +a) * Math.sin((a + i) / r);
  }
  return s.amplitude = function(a) {
    return e(a, r * Rs);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(Yh, Gh);
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= Rs);
  function s(a) {
    return ((a = a * 2 - 1) < 0 ? t * mu(-a) * Math.sin((i - a) / r) : 2 - t * mu(a) * Math.sin((i + a) / r)) / 2;
  }
  return s.amplitude = function(a) {
    return e(a, r * Rs);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(Yh, Gh);
var v5 = Ru("start", "end", "cancel", "interrupt"), x5 = [], qb = 0, tv = 1, Qp = 2, Zc = 3, nv = 4, Zp = 5, Jc = 6;
function Au(e, t, r, i, s, a) {
  var c = e.__transition;
  if (!c) e.__transition = {};
  else if (r in c) return;
  w5(e, r, {
    name: t,
    index: i,
    // For context during callback.
    group: s,
    // For context during callback.
    on: v5,
    tween: x5,
    time: a.time,
    delay: a.delay,
    duration: a.duration,
    ease: a.ease,
    timer: null,
    state: qb
  });
}
function Xh(e, t) {
  var r = rr(e, t);
  if (r.state > qb) throw new Error("too late; already scheduled");
  return r;
}
function _r(e, t) {
  var r = rr(e, t);
  if (r.state > Zc) throw new Error("too late; already running");
  return r;
}
function rr(e, t) {
  var r = e.__transition;
  if (!r || !(r = r[t])) throw new Error("transition not found");
  return r;
}
function w5(e, t, r) {
  var i = e.__transition, s;
  i[t] = r, r.timer = Xb(a, 0, r.time);
  function a(f) {
    r.state = tv, r.timer.restart(c, r.delay, r.time), r.delay <= f && c(f - r.delay);
  }
  function c(f) {
    var h, g, y, v;
    if (r.state !== tv) return p();
    for (h in i)
      if (v = i[h], v.name === r.name) {
        if (v.state === Zc) return ev(c);
        v.state === nv ? (v.state = Jc, v.timer.stop(), v.on.call("interrupt", e, e.__data__, v.index, v.group), delete i[h]) : +h < t && (v.state = Jc, v.timer.stop(), v.on.call("cancel", e, e.__data__, v.index, v.group), delete i[h]);
      }
    if (ev(function() {
      r.state === Zc && (r.state = nv, r.timer.restart(u, r.delay, r.time), u(f));
    }), r.state = Qp, r.on.call("start", e, e.__data__, r.index, r.group), r.state === Qp) {
      for (r.state = Zc, s = new Array(y = r.tween.length), h = 0, g = -1; h < y; ++h)
        (v = r.tween[h].value.call(e, e.__data__, r.index, r.group)) && (s[++g] = v);
      s.length = g + 1;
    }
  }
  function u(f) {
    for (var h = f < r.duration ? r.ease.call(null, f / r.duration) : (r.timer.restart(p), r.state = Zp, 1), g = -1, y = s.length; ++g < y; )
      s[g].call(e, h);
    r.state === Zp && (r.on.call("end", e, e.__data__, r.index, r.group), p());
  }
  function p() {
    r.state = Jc, r.timer.stop(), delete i[t];
    for (var f in i) return;
    delete e.__transition;
  }
}
function eu(e, t) {
  var r = e.__transition, i, s, a = !0, c;
  if (r) {
    t = t == null ? null : t + "";
    for (c in r) {
      if ((i = r[c]).name !== t) {
        a = !1;
        continue;
      }
      s = i.state > Qp && i.state < Zp, i.state = Jc, i.timer.stop(), i.on.call(s ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete r[c];
    }
    a && delete e.__transition;
  }
}
function b5(e) {
  return this.each(function() {
    eu(this, e);
  });
}
function k5(e, t) {
  var r, i;
  return function() {
    var s = _r(this, e), a = s.tween;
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
function _5(e, t, r) {
  var i, s;
  if (typeof r != "function") throw new Error();
  return function() {
    var a = _r(this, e), c = a.tween;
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
function S5(e, t) {
  var r = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = rr(this.node(), r).tween, s = 0, a = i.length, c; s < a; ++s)
      if ((c = i[s]).name === e)
        return c.value;
    return null;
  }
  return this.each((t == null ? k5 : _5)(r, e, t));
}
function qh(e, t, r) {
  var i = e._id;
  return e.each(function() {
    var s = _r(this, i);
    (s.value || (s.value = {}))[t] = r.apply(this, arguments);
  }), function(s) {
    return rr(s, i).value[t];
  };
}
function Kb(e, t) {
  var r;
  return (typeof t == "number" ? mr : t instanceof vi ? du : (r = vi(t)) ? (t = r, du) : Vb)(e, t);
}
function C5(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function E5(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function M5(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = this.getAttribute(e);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function N5(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = this.getAttributeNS(e.space, e.local);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function P5(e, t, r) {
  var i, s, a;
  return function() {
    var c, u = r(this), p;
    return u == null ? void this.removeAttribute(e) : (c = this.getAttribute(e), p = u + "", c === p ? null : c === i && p === s ? a : (s = p, a = t(i = c, u)));
  };
}
function j5(e, t, r) {
  var i, s, a;
  return function() {
    var c, u = r(this), p;
    return u == null ? void this.removeAttributeNS(e.space, e.local) : (c = this.getAttributeNS(e.space, e.local), p = u + "", c === p ? null : c === i && p === s ? a : (s = p, a = t(i = c, u)));
  };
}
function R5(e, t) {
  var r = Iu(e), i = r === "transform" ? c5 : Kb;
  return this.attrTween(e, typeof t == "function" ? (r.local ? j5 : P5)(r, i, qh(this, "attr." + e, t)) : t == null ? (r.local ? E5 : C5)(r) : (r.local ? N5 : M5)(r, i, t));
}
function I5(e, t) {
  return function(r) {
    this.setAttribute(e, t.call(this, r));
  };
}
function T5(e, t) {
  return function(r) {
    this.setAttributeNS(e.space, e.local, t.call(this, r));
  };
}
function D5(e, t) {
  var r, i;
  function s() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && T5(e, a)), r;
  }
  return s._value = t, s;
}
function z5(e, t) {
  var r, i;
  function s() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && I5(e, a)), r;
  }
  return s._value = t, s;
}
function A5(e, t) {
  var r = "attr." + e;
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (t == null) return this.tween(r, null);
  if (typeof t != "function") throw new Error();
  var i = Iu(e);
  return this.tween(r, (i.local ? D5 : z5)(i, t));
}
function O5(e, t) {
  return function() {
    Xh(this, e).delay = +t.apply(this, arguments);
  };
}
function L5(e, t) {
  return t = +t, function() {
    Xh(this, e).delay = t;
  };
}
function $5(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? O5 : L5)(t, e)) : rr(this.node(), t).delay;
}
function F5(e, t) {
  return function() {
    _r(this, e).duration = +t.apply(this, arguments);
  };
}
function H5(e, t) {
  return t = +t, function() {
    _r(this, e).duration = t;
  };
}
function V5(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? F5 : H5)(t, e)) : rr(this.node(), t).duration;
}
function B5(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    _r(this, e).ease = t;
  };
}
function W5(e) {
  var t = this._id;
  return arguments.length ? this.each(B5(t, e)) : rr(this.node(), t).ease;
}
function U5(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    if (typeof r != "function") throw new Error();
    _r(this, e).ease = r;
  };
}
function Y5(e) {
  if (typeof e != "function") throw new Error();
  return this.each(U5(this._id, e));
}
function G5(e) {
  typeof e != "function" && (e = yb(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = [], p, f = 0; f < c; ++f)
      (p = a[f]) && e.call(p, p.__data__, f, a) && u.push(p);
  return new Ur(i, this._parents, this._name, this._id);
}
function X5(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, r = e._groups, i = t.length, s = r.length, a = Math.min(i, s), c = new Array(i), u = 0; u < a; ++u)
    for (var p = t[u], f = r[u], h = p.length, g = c[u] = new Array(h), y, v = 0; v < h; ++v)
      (y = p[v] || f[v]) && (g[v] = y);
  for (; u < i; ++u)
    c[u] = t[u];
  return new Ur(c, this._parents, this._name, this._id);
}
function q5(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var r = t.indexOf(".");
    return r >= 0 && (t = t.slice(0, r)), !t || t === "start";
  });
}
function K5(e, t, r) {
  var i, s, a = q5(t) ? Xh : _r;
  return function() {
    var c = a(this, e), u = c.on;
    u !== i && (s = (i = u).copy()).on(t, r), c.on = s;
  };
}
function Q5(e, t) {
  var r = this._id;
  return arguments.length < 2 ? rr(this.node(), r).on.on(e) : this.each(K5(r, e, t));
}
function Z5(e) {
  return function() {
    var t = this.parentNode;
    for (var r in this.__transition) if (+r !== e) return;
    t && t.removeChild(this);
  };
}
function J5() {
  return this.on("end.remove", Z5(this._id));
}
function ej(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = Lh(e));
  for (var i = this._groups, s = i.length, a = new Array(s), c = 0; c < s; ++c)
    for (var u = i[c], p = u.length, f = a[c] = new Array(p), h, g, y = 0; y < p; ++y)
      (h = u[y]) && (g = e.call(h, h.__data__, y, u)) && ("__data__" in h && (g.__data__ = h.__data__), f[y] = g, Au(f[y], t, r, y, f, rr(h, r)));
  return new Ur(a, this._parents, t, r);
}
function tj(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = gb(e));
  for (var i = this._groups, s = i.length, a = [], c = [], u = 0; u < s; ++u)
    for (var p = i[u], f = p.length, h, g = 0; g < f; ++g)
      if (h = p[g]) {
        for (var y = e.call(h, h.__data__, g, p), v, b = rr(h, r), _ = 0, k = y.length; _ < k; ++_)
          (v = y[_]) && Au(v, t, r, _, y, b);
        a.push(y), c.push(h);
      }
  return new Ur(a, c, t, r);
}
var nj = nl.prototype.constructor;
function rj() {
  return new nj(this._groups, this._parents);
}
function oj(e, t) {
  var r, i, s;
  return function() {
    var a = Ns(this, e), c = (this.style.removeProperty(e), Ns(this, e));
    return a === c ? null : a === r && c === i ? s : s = t(r = a, i = c);
  };
}
function Qb(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function ij(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = Ns(this, e);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function sj(e, t, r) {
  var i, s, a;
  return function() {
    var c = Ns(this, e), u = r(this), p = u + "";
    return u == null && (p = u = (this.style.removeProperty(e), Ns(this, e))), c === p ? null : c === i && p === s ? a : (s = p, a = t(i = c, u));
  };
}
function aj(e, t) {
  var r, i, s, a = "style." + t, c = "end." + a, u;
  return function() {
    var p = _r(this, e), f = p.on, h = p.value[a] == null ? u || (u = Qb(t)) : void 0;
    (f !== r || s !== h) && (i = (r = f).copy()).on(c, s = h), p.on = i;
  };
}
function lj(e, t, r) {
  var i = (e += "") == "transform" ? l5 : Kb;
  return t == null ? this.styleTween(e, oj(e, i)).on("end.style." + e, Qb(e)) : typeof t == "function" ? this.styleTween(e, sj(e, i, qh(this, "style." + e, t))).each(aj(this._id, e)) : this.styleTween(e, ij(e, i, t), r).on("end.style." + e, null);
}
function cj(e, t, r) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), r);
  };
}
function uj(e, t, r) {
  var i, s;
  function a() {
    var c = t.apply(this, arguments);
    return c !== s && (i = (s = c) && cj(e, c, r)), i;
  }
  return a._value = t, a;
}
function dj(e, t, r) {
  var i = "style." + (e += "");
  if (arguments.length < 2) return (i = this.tween(i)) && i._value;
  if (t == null) return this.tween(i, null);
  if (typeof t != "function") throw new Error();
  return this.tween(i, uj(e, t, r ?? ""));
}
function fj(e) {
  return function() {
    this.textContent = e;
  };
}
function pj(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function hj(e) {
  return this.tween("text", typeof e == "function" ? pj(qh(this, "text", e)) : fj(e == null ? "" : e + ""));
}
function mj(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function gj(e) {
  var t, r;
  function i() {
    var s = e.apply(this, arguments);
    return s !== r && (t = (r = s) && mj(s)), t;
  }
  return i._value = e, i;
}
function yj(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, gj(e));
}
function vj() {
  for (var e = this._name, t = this._id, r = Zb(), i = this._groups, s = i.length, a = 0; a < s; ++a)
    for (var c = i[a], u = c.length, p, f = 0; f < u; ++f)
      if (p = c[f]) {
        var h = rr(p, t);
        Au(p, e, r, f, c, {
          time: h.time + h.delay + h.duration,
          delay: 0,
          duration: h.duration,
          ease: h.ease
        });
      }
  return new Ur(i, this._parents, e, r);
}
function xj() {
  var e, t, r = this, i = r._id, s = r.size();
  return new Promise(function(a, c) {
    var u = { value: c }, p = { value: function() {
      --s === 0 && a();
    } };
    r.each(function() {
      var f = _r(this, i), h = f.on;
      h !== e && (t = (e = h).copy(), t._.cancel.push(u), t._.interrupt.push(u), t._.end.push(p)), f.on = t;
    }), s === 0 && a();
  });
}
var wj = 0;
function Ur(e, t, r, i) {
  this._groups = e, this._parents = t, this._name = r, this._id = i;
}
function Zb() {
  return ++wj;
}
var Ar = nl.prototype;
Ur.prototype = {
  constructor: Ur,
  select: ej,
  selectAll: tj,
  selectChild: Ar.selectChild,
  selectChildren: Ar.selectChildren,
  filter: G5,
  merge: X5,
  selection: rj,
  transition: vj,
  call: Ar.call,
  nodes: Ar.nodes,
  node: Ar.node,
  size: Ar.size,
  empty: Ar.empty,
  each: Ar.each,
  on: Q5,
  attr: R5,
  attrTween: A5,
  style: lj,
  styleTween: dj,
  text: hj,
  textTween: yj,
  remove: J5,
  tween: S5,
  delay: $5,
  duration: V5,
  ease: W5,
  easeVarying: Y5,
  end: xj,
  [Symbol.iterator]: Ar[Symbol.iterator]
};
var bj = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: y5
};
function kj(e, t) {
  for (var r; !(r = e.__transition) || !(r = r[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return r;
}
function _j(e) {
  var t, r;
  e instanceof Ur ? (t = e._id, e = e._name) : (t = Zb(), (r = bj).time = Bh(), e = e == null ? null : e + "");
  for (var i = this._groups, s = i.length, a = 0; a < s; ++a)
    for (var c = i[a], u = c.length, p, f = 0; f < u; ++f)
      (p = c[f]) && Au(p, e, t, f, c, r || kj(p, t));
  return new Ur(i, this._parents, e, t);
}
nl.prototype.interrupt = b5;
nl.prototype.transition = _j;
var jc = (e) => () => e;
function Sj(e, {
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
function Hr(e, t, r) {
  this.k = e, this.x = t, this.y = r;
}
Hr.prototype = {
  constructor: Hr,
  scale: function(e) {
    return e === 1 ? this : new Hr(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new Hr(this.k, this.x + this.k * e, this.y + this.k * t);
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
var Ou = new Hr(1, 0, 0);
Jb.prototype = Hr.prototype;
function Jb(e) {
  for (; !e.__zoom; ) if (!(e = e.parentNode)) return Ou;
  return e.__zoom;
}
function fp(e) {
  e.stopImmediatePropagation();
}
function Na(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Cj(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function Ej() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function rv() {
  return this.__zoom || Ou;
}
function Mj(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function Nj() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Pj(e, t, r) {
  var i = e.invertX(t[0][0]) - r[0][0], s = e.invertX(t[1][0]) - r[1][0], a = e.invertY(t[0][1]) - r[0][1], c = e.invertY(t[1][1]) - r[1][1];
  return e.translate(
    s > i ? (i + s) / 2 : Math.min(0, i) || Math.max(0, s),
    c > a ? (a + c) / 2 : Math.min(0, a) || Math.max(0, c)
  );
}
function e2() {
  var e = Cj, t = Ej, r = Pj, i = Mj, s = Nj, a = [0, 1 / 0], c = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], u = 250, p = Qc, f = Ru("start", "zoom", "end"), h, g, y, v = 500, b = 150, _ = 0, k = 10;
  function C(R) {
    R.property("__zoom", rv).on("wheel.zoom", L, { passive: !1 }).on("mousedown.zoom", V).on("dblclick.zoom", X).filter(s).on("touchstart.zoom", Y).on("touchmove.zoom", J).on("touchend.zoom touchcancel.zoom", U).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  C.transform = function(R, H, F, W) {
    var D = R.selection ? R.selection() : R;
    D.property("__zoom", rv), R !== D ? z(R, H, F, W) : D.interrupt().each(function() {
      j(this, arguments).event(W).start().zoom(null, typeof H == "function" ? H.apply(this, arguments) : H).end();
    });
  }, C.scaleBy = function(R, H, F, W) {
    C.scaleTo(R, function() {
      var D = this.__zoom.k, $ = typeof H == "function" ? H.apply(this, arguments) : H;
      return D * $;
    }, F, W);
  }, C.scaleTo = function(R, H, F, W) {
    C.transform(R, function() {
      var D = t.apply(this, arguments), $ = this.__zoom, O = F == null ? M(D) : typeof F == "function" ? F.apply(this, arguments) : F, T = $.invert(O), I = typeof H == "function" ? H.apply(this, arguments) : H;
      return r(E(N($, I), O, T), D, c);
    }, F, W);
  }, C.translateBy = function(R, H, F, W) {
    C.transform(R, function() {
      return r(this.__zoom.translate(
        typeof H == "function" ? H.apply(this, arguments) : H,
        typeof F == "function" ? F.apply(this, arguments) : F
      ), t.apply(this, arguments), c);
    }, null, W);
  }, C.translateTo = function(R, H, F, W, D) {
    C.transform(R, function() {
      var $ = t.apply(this, arguments), O = this.__zoom, T = W == null ? M($) : typeof W == "function" ? W.apply(this, arguments) : W;
      return r(Ou.translate(T[0], T[1]).scale(O.k).translate(
        typeof H == "function" ? -H.apply(this, arguments) : -H,
        typeof F == "function" ? -F.apply(this, arguments) : -F
      ), $, c);
    }, W, D);
  };
  function N(R, H) {
    return H = Math.max(a[0], Math.min(a[1], H)), H === R.k ? R : new Hr(H, R.x, R.y);
  }
  function E(R, H, F) {
    var W = H[0] - F[0] * R.k, D = H[1] - F[1] * R.k;
    return W === R.x && D === R.y ? R : new Hr(R.k, W, D);
  }
  function M(R) {
    return [(+R[0][0] + +R[1][0]) / 2, (+R[0][1] + +R[1][1]) / 2];
  }
  function z(R, H, F, W) {
    R.on("start.zoom", function() {
      j(this, arguments).event(W).start();
    }).on("interrupt.zoom end.zoom", function() {
      j(this, arguments).event(W).end();
    }).tween("zoom", function() {
      var D = this, $ = arguments, O = j(D, $).event(W), T = t.apply(D, $), I = F == null ? M(T) : typeof F == "function" ? F.apply(D, $) : F, Q = Math.max(T[1][0] - T[0][0], T[1][1] - T[0][1]), ne = D.__zoom, te = typeof H == "function" ? H.apply(D, $) : H, ee = p(ne.invert(I).concat(Q / ne.k), te.invert(I).concat(Q / te.k));
      return function(ue) {
        if (ue === 1) ue = te;
        else {
          var q = ee(ue), ie = Q / q[2];
          ue = new Hr(ie, I[0] - q[0] * ie, I[1] - q[1] * ie);
        }
        O.zoom(null, ue);
      };
    });
  }
  function j(R, H, F) {
    return !F && R.__zooming || new A(R, H);
  }
  function A(R, H) {
    this.that = R, this.args = H, this.active = 0, this.sourceEvent = null, this.extent = t.apply(R, H), this.taps = 0;
  }
  A.prototype = {
    event: function(R) {
      return R && (this.sourceEvent = R), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(R, H) {
      return this.mouse && R !== "mouse" && (this.mouse[1] = H.invert(this.mouse[0])), this.touch0 && R !== "touch" && (this.touch0[1] = H.invert(this.touch0[0])), this.touch1 && R !== "touch" && (this.touch1[1] = H.invert(this.touch1[0])), this.that.__zoom = H, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(R) {
      var H = bn(this.that).datum();
      f.call(
        R,
        this.that,
        new Sj(R, {
          sourceEvent: this.sourceEvent,
          target: C,
          transform: this.that.__zoom,
          dispatch: f
        }),
        H
      );
    }
  };
  function L(R, ...H) {
    if (!e.apply(this, arguments)) return;
    var F = j(this, H).event(R), W = this.__zoom, D = Math.max(a[0], Math.min(a[1], W.k * Math.pow(2, i.apply(this, arguments)))), $ = Kn(R);
    if (F.wheel)
      (F.mouse[0][0] !== $[0] || F.mouse[0][1] !== $[1]) && (F.mouse[1] = W.invert(F.mouse[0] = $)), clearTimeout(F.wheel);
    else {
      if (W.k === D) return;
      F.mouse = [$, W.invert($)], eu(this), F.start();
    }
    Na(R), F.wheel = setTimeout(O, b), F.zoom("mouse", r(E(N(W, D), F.mouse[0], F.mouse[1]), F.extent, c));
    function O() {
      F.wheel = null, F.end();
    }
  }
  function V(R, ...H) {
    if (y || !e.apply(this, arguments)) return;
    var F = R.currentTarget, W = j(this, H, !0).event(R), D = bn(R.view).on("mousemove.zoom", I, !0).on("mouseup.zoom", Q, !0), $ = Kn(R, F), O = R.clientX, T = R.clientY;
    Mb(R.view), fp(R), W.mouse = [$, this.__zoom.invert($)], eu(this), W.start();
    function I(ne) {
      if (Na(ne), !W.moved) {
        var te = ne.clientX - O, ee = ne.clientY - T;
        W.moved = te * te + ee * ee > _;
      }
      W.event(ne).zoom("mouse", r(E(W.that.__zoom, W.mouse[0] = Kn(ne, F), W.mouse[1]), W.extent, c));
    }
    function Q(ne) {
      D.on("mousemove.zoom mouseup.zoom", null), Nb(ne.view, W.moved), Na(ne), W.event(ne).end();
    }
  }
  function X(R, ...H) {
    if (e.apply(this, arguments)) {
      var F = this.__zoom, W = Kn(R.changedTouches ? R.changedTouches[0] : R, this), D = F.invert(W), $ = F.k * (R.shiftKey ? 0.5 : 2), O = r(E(N(F, $), W, D), t.apply(this, H), c);
      Na(R), u > 0 ? bn(this).transition().duration(u).call(z, O, W, R) : bn(this).call(C.transform, O, W, R);
    }
  }
  function Y(R, ...H) {
    if (e.apply(this, arguments)) {
      var F = R.touches, W = F.length, D = j(this, H, R.changedTouches.length === W).event(R), $, O, T, I;
      for (fp(R), O = 0; O < W; ++O)
        T = F[O], I = Kn(T, this), I = [I, this.__zoom.invert(I), T.identifier], D.touch0 ? !D.touch1 && D.touch0[2] !== I[2] && (D.touch1 = I, D.taps = 0) : (D.touch0 = I, $ = !0, D.taps = 1 + !!h);
      h && (h = clearTimeout(h)), $ && (D.taps < 2 && (g = I[0], h = setTimeout(function() {
        h = null;
      }, v)), eu(this), D.start());
    }
  }
  function J(R, ...H) {
    if (this.__zooming) {
      var F = j(this, H).event(R), W = R.changedTouches, D = W.length, $, O, T, I;
      for (Na(R), $ = 0; $ < D; ++$)
        O = W[$], T = Kn(O, this), F.touch0 && F.touch0[2] === O.identifier ? F.touch0[0] = T : F.touch1 && F.touch1[2] === O.identifier && (F.touch1[0] = T);
      if (O = F.that.__zoom, F.touch1) {
        var Q = F.touch0[0], ne = F.touch0[1], te = F.touch1[0], ee = F.touch1[1], ue = (ue = te[0] - Q[0]) * ue + (ue = te[1] - Q[1]) * ue, q = (q = ee[0] - ne[0]) * q + (q = ee[1] - ne[1]) * q;
        O = N(O, Math.sqrt(ue / q)), T = [(Q[0] + te[0]) / 2, (Q[1] + te[1]) / 2], I = [(ne[0] + ee[0]) / 2, (ne[1] + ee[1]) / 2];
      } else if (F.touch0) T = F.touch0[0], I = F.touch0[1];
      else return;
      F.zoom("touch", r(E(O, T, I), F.extent, c));
    }
  }
  function U(R, ...H) {
    if (this.__zooming) {
      var F = j(this, H).event(R), W = R.changedTouches, D = W.length, $, O;
      for (fp(R), y && clearTimeout(y), y = setTimeout(function() {
        y = null;
      }, v), $ = 0; $ < D; ++$)
        O = W[$], F.touch0 && F.touch0[2] === O.identifier ? delete F.touch0 : F.touch1 && F.touch1[2] === O.identifier && delete F.touch1;
      if (F.touch1 && !F.touch0 && (F.touch0 = F.touch1, delete F.touch1), F.touch0) F.touch0[1] = this.__zoom.invert(F.touch0[0]);
      else if (F.end(), F.taps === 2 && (O = Kn(O, this), Math.hypot(g[0] - O[0], g[1] - O[1]) < k)) {
        var T = bn(this).on("dblclick.zoom");
        T && T.apply(this, arguments);
      }
    }
  }
  return C.wheelDelta = function(R) {
    return arguments.length ? (i = typeof R == "function" ? R : jc(+R), C) : i;
  }, C.filter = function(R) {
    return arguments.length ? (e = typeof R == "function" ? R : jc(!!R), C) : e;
  }, C.touchable = function(R) {
    return arguments.length ? (s = typeof R == "function" ? R : jc(!!R), C) : s;
  }, C.extent = function(R) {
    return arguments.length ? (t = typeof R == "function" ? R : jc([[+R[0][0], +R[0][1]], [+R[1][0], +R[1][1]]]), C) : t;
  }, C.scaleExtent = function(R) {
    return arguments.length ? (a[0] = +R[0], a[1] = +R[1], C) : [a[0], a[1]];
  }, C.translateExtent = function(R) {
    return arguments.length ? (c[0][0] = +R[0][0], c[1][0] = +R[1][0], c[0][1] = +R[0][1], c[1][1] = +R[1][1], C) : [[c[0][0], c[0][1]], [c[1][0], c[1][1]]];
  }, C.constrain = function(R) {
    return arguments.length ? (r = R, C) : r;
  }, C.duration = function(R) {
    return arguments.length ? (u = +R, C) : u;
  }, C.interpolate = function(R) {
    return arguments.length ? (p = R, C) : p;
  }, C.on = function() {
    var R = f.on.apply(f, arguments);
    return R === f ? C : R;
  }, C.clickDistance = function(R) {
    return arguments.length ? (_ = (R = +R) * R, C) : Math.sqrt(_);
  }, C.tapDistance = function(R) {
    return arguments.length ? (k = +R, C) : k;
  }, C;
}
const tr = {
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
}, Wa = [
  [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
  [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
], t2 = ["Enter", " ", "Escape"], n2 = {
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
var Is;
(function(e) {
  e.Strict = "strict", e.Loose = "loose";
})(Is || (Is = {}));
var mi;
(function(e) {
  e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal";
})(mi || (mi = {}));
var Ua;
(function(e) {
  e.Partial = "partial", e.Full = "full";
})(Ua || (Ua = {}));
const r2 = {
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
var No;
(function(e) {
  e.Bezier = "default", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e.SimpleBezier = "simplebezier";
})(No || (No = {}));
var gu;
(function(e) {
  e.Arrow = "arrow", e.ArrowClosed = "arrowclosed";
})(gu || (gu = {}));
var Re;
(function(e) {
  e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom";
})(Re || (Re = {}));
const ov = {
  [Re.Left]: Re.Right,
  [Re.Right]: Re.Left,
  [Re.Top]: Re.Bottom,
  [Re.Bottom]: Re.Top
}, o2 = (e) => !!e && typeof e == "object" && "id" in e && "source" in e && "target" in e, jj = (e) => !!e && typeof e == "object" && "id" in e && "position" in e && !("source" in e) && !("target" in e), Kh = (e) => !!e && typeof e == "object" && "id" in e && "internals" in e && !("source" in e) && !("target" in e), ol = (e, t = [0, 0]) => {
  const { width: r, height: i } = or(e), s = e.origin ?? t, a = r * s[0], c = i * s[1];
  return {
    x: e.position.x - a,
    y: e.position.y - c
  };
}, Rj = (e, t = { nodeOrigin: [0, 0] }) => {
  if (e.length === 0)
    return { x: 0, y: 0, width: 0, height: 0 };
  let r = !1;
  const i = e.reduce((s, a) => {
    const c = typeof a == "string";
    let u = !t.nodeLookup && !c ? a : void 0;
    return t.nodeLookup && (u = c ? t.nodeLookup.get(a) : Kh(a) ? a : t.nodeLookup.get(a.id)), u ? (r = !0, Lu(s, yu(u, t.nodeOrigin))) : s;
  }, { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 });
  return r ? $u(i) : { x: 0, y: 0, width: 0, height: 0 };
}, il = (e, t = {}) => {
  let r = { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 }, i = !1;
  return e.forEach((s) => {
    (t.filter === void 0 || t.filter(s)) && (r = Lu(r, yu(s)), i = !0);
  }), i ? $u(r) : { x: 0, y: 0, width: 0, height: 0 };
}, Qh = (e, t, [r, i, s] = [0, 0, 1], a = !1, c = !1) => {
  const u = (t.x - r) / s, p = (t.y - i) / s, f = t.width / s, h = t.height / s, g = [];
  for (const y of e.values()) {
    const { measured: v, selectable: b = !0, hidden: _ = !1 } = y;
    if (c && !b || _)
      continue;
    const k = v.width ?? y.width ?? y.initialWidth ?? 0, C = v.height ?? y.height ?? y.initialHeight ?? 0, { x: N, y: E } = y.internals.positionAbsolute, M = l2(u, p, f, h, N, E, k, C), z = k * C, j = a && M > 0;
    (!y.internals.handleBounds || j || M >= z || y.dragging) && g.push(y);
  }
  return g;
}, Ij = (e, t) => {
  const r = /* @__PURE__ */ new Set();
  return e.forEach((i) => {
    r.add(i.id);
  }), t.filter((i) => r.has(i.source) || r.has(i.target));
};
function Tj(e, t) {
  const r = /* @__PURE__ */ new Map(), i = t != null && t.nodes ? new Set(t.nodes.map((s) => s.id)) : null;
  return e.forEach((s) => {
    let a;
    if (t != null && t.includeHiddenNodes) {
      const { width: c, height: u } = or(s);
      a = c > 0 && u > 0;
    } else
      a = !!(s.measured.width && s.measured.height && !s.hidden);
    a && (!i || i.has(s.id)) && r.set(s.id, s);
  }), r;
}
async function Dj({ nodes: e, width: t, height: r, panZoom: i, minZoom: s, maxZoom: a }, c) {
  if (e.size === 0)
    return !0;
  const u = Tj(e, c), p = il(u), f = Jh(p, t, r, (c == null ? void 0 : c.minZoom) ?? s, (c == null ? void 0 : c.maxZoom) ?? a, (c == null ? void 0 : c.padding) ?? 0.1);
  return await i.setViewport(f, {
    duration: c == null ? void 0 : c.duration,
    ease: c == null ? void 0 : c.ease,
    interpolate: c == null ? void 0 : c.interpolate
  }), !0;
}
function i2({ nodeId: e, nextPosition: t, nodeLookup: r, nodeOrigin: i = [0, 0], nodeExtent: s, onError: a }) {
  const c = r.get(e), u = c.parentId ? r.get(c.parentId) : void 0, { x: p, y: f } = u ? u.internals.positionAbsolute : { x: 0, y: 0 }, h = c.origin ?? i;
  let g = c.extent || s;
  if (c.extent === "parent" && !c.expandParent)
    if (!u)
      a == null || a("005", tr.error005());
    else {
      const { width: v, height: b } = or(u);
      v && b && (g = [
        [p, f],
        [p + v, f + b]
      ]);
    }
  else u && bi(c.extent) && (g = [
    [c.extent[0][0] + p, c.extent[0][1] + f],
    [c.extent[1][0] + p, c.extent[1][1] + f]
  ]);
  const y = bi(g) ? wi(t, g, c.measured) : t;
  return (c.measured.width === void 0 || c.measured.height === void 0) && (a == null || a("015", tr.error015())), {
    position: {
      x: y.x - p + (c.measured.width ?? 0) * h[0],
      y: y.y - f + (c.measured.height ?? 0) * h[1]
    },
    positionAbsolute: y
  };
}
async function zj({ nodesToRemove: e = [], edgesToRemove: t = [], nodes: r, edges: i, onBeforeDelete: s }) {
  const a = new Set(e.map((y) => y.id)), c = [];
  for (const y of r) {
    if (y.deletable === !1)
      continue;
    const v = a.has(y.id), b = !v && y.parentId && c.find((_) => _.id === y.parentId);
    (v || b) && c.push(y);
  }
  const u = new Set(t.map((y) => y.id)), p = i.filter((y) => y.deletable !== !1), h = Ij(c, p);
  for (const y of p)
    u.has(y.id) && !h.find((b) => b.id === y.id) && h.push(y);
  if (!s)
    return {
      edges: h,
      nodes: c
    };
  const g = await s({
    nodes: c,
    edges: h
  });
  return typeof g == "boolean" ? g ? { edges: h, nodes: c } : { edges: [], nodes: [] } : g;
}
const Ts = (e, t = 0, r = 1) => Math.min(Math.max(e, t), r), wi = (e = { x: 0, y: 0 }, t, r) => ({
  x: Ts(e.x, t[0][0], t[1][0] - ((r == null ? void 0 : r.width) ?? 0)),
  y: Ts(e.y, t[0][1], t[1][1] - ((r == null ? void 0 : r.height) ?? 0))
});
function s2(e, t, r) {
  const { width: i, height: s } = or(r), { x: a, y: c } = r.internals.positionAbsolute;
  return wi(e, [
    [a, c],
    [a + i, c + s]
  ], t);
}
const iv = (e, t, r) => e < t ? Ts(Math.abs(e - t), 1, t) / t : e > r ? -Ts(Math.abs(e - r), 1, t) / t : 0, Zh = (e, t, r = 15, i = 40) => {
  const s = iv(e.x, i, t.width - i) * r, a = iv(e.y, i, t.height - i) * r;
  return [s, a];
}, Lu = (e, t) => ({
  x: Math.min(e.x, t.x),
  y: Math.min(e.y, t.y),
  x2: Math.max(e.x2, t.x2),
  y2: Math.max(e.y2, t.y2)
}), Jp = ({ x: e, y: t, width: r, height: i }) => ({
  x: e,
  y: t,
  x2: e + r,
  y2: t + i
}), $u = ({ x: e, y: t, x2: r, y2: i }) => ({
  x: e,
  y: t,
  width: r - e,
  height: i - t
}), Ya = (e, t = [0, 0]) => {
  var s, a;
  const { x: r, y: i } = Kh(e) ? e.internals.positionAbsolute : ol(e, t);
  return {
    x: r,
    y: i,
    width: ((s = e.measured) == null ? void 0 : s.width) ?? e.width ?? e.initialWidth ?? 0,
    height: ((a = e.measured) == null ? void 0 : a.height) ?? e.height ?? e.initialHeight ?? 0
  };
}, yu = (e, t = [0, 0]) => {
  var s, a;
  const { x: r, y: i } = Kh(e) ? e.internals.positionAbsolute : ol(e, t);
  return {
    x: r,
    y: i,
    x2: r + (((s = e.measured) == null ? void 0 : s.width) ?? e.width ?? e.initialWidth ?? 0),
    y2: i + (((a = e.measured) == null ? void 0 : a.height) ?? e.height ?? e.initialHeight ?? 0)
  };
}, a2 = (e, t) => $u(Lu(Jp(e), Jp(t))), l2 = (e, t, r, i, s, a, c, u) => {
  const p = Math.max(0, Math.min(e + r, s + c) - Math.max(e, s)), f = Math.max(0, Math.min(t + i, a + u) - Math.max(t, a));
  return Math.ceil(p * f);
}, vu = (e, t) => l2(e.x, e.y, e.width, e.height, t.x, t.y, t.width, t.height), sv = (e) => Zn(e.width) && Zn(e.height) && Zn(e.x) && Zn(e.y), Zn = (e) => !isNaN(e) && isFinite(e), c2 = (e, t) => (r, i) => {
}, sl = (e, t = [1, 1]) => ({
  x: t[0] * Math.round(e.x / t[0]),
  y: t[1] * Math.round(e.y / t[1])
}), al = ({ x: e, y: t }, [r, i, s], a = !1, c = [1, 1]) => {
  const u = {
    x: (e - r) / s,
    y: (t - i) / s
  };
  return a ? sl(u, c) : u;
}, Ds = ({ x: e, y: t }, [r, i, s]) => ({
  x: e * s + r,
  y: t * s + i
});
function us(e, t) {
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
function Aj(e, t, r) {
  if (typeof e == "string" || typeof e == "number") {
    const i = us(e, r), s = us(e, t);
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
    const i = us(e.top ?? e.y ?? 0, r), s = us(e.bottom ?? e.y ?? 0, r), a = us(e.left ?? e.x ?? 0, t), c = us(e.right ?? e.x ?? 0, t);
    return { top: i, right: c, bottom: s, left: a, x: a + c, y: i + s };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function Oj(e, t, r, i, s, a) {
  const { x: c, y: u } = Ds(e, [t, r, i]), { x: p, y: f } = Ds({ x: e.x + e.width, y: e.y + e.height }, [t, r, i]), h = s - p, g = a - f;
  return {
    left: Math.floor(c),
    top: Math.floor(u),
    right: Math.floor(h),
    bottom: Math.floor(g)
  };
}
const Jh = (e, t, r, i, s, a) => {
  const c = Aj(a, t, r), u = (t - c.x) / e.width, p = (r - c.y) / e.height, f = Math.min(u, p), h = Ts(f, i, s), g = e.x + e.width / 2, y = e.y + e.height / 2, v = t / 2 - g * h, b = r / 2 - y * h, _ = Oj(e, v, b, h, t, r), k = {
    left: Math.min(_.left - c.left, 0),
    top: Math.min(_.top - c.top, 0),
    right: Math.min(_.right - c.right, 0),
    bottom: Math.min(_.bottom - c.bottom, 0)
  };
  return {
    x: v - k.left + k.right,
    y: b - k.top + k.bottom,
    zoom: h
  };
}, Ga = () => {
  var e;
  return typeof navigator < "u" && ((e = navigator == null ? void 0 : navigator.userAgent) == null ? void 0 : e.indexOf("Mac")) >= 0;
};
function bi(e) {
  return e != null && e !== "parent";
}
function or(e) {
  var t, r;
  return {
    width: ((t = e.measured) == null ? void 0 : t.width) ?? e.width ?? e.initialWidth ?? 0,
    height: ((r = e.measured) == null ? void 0 : r.height) ?? e.height ?? e.initialHeight ?? 0
  };
}
function u2(e) {
  var t, r;
  return (((t = e.measured) == null ? void 0 : t.width) ?? e.width ?? e.initialWidth) !== void 0 && (((r = e.measured) == null ? void 0 : r.height) ?? e.height ?? e.initialHeight) !== void 0;
}
function d2(e, t = { width: 0, height: 0 }, r, i, s) {
  const a = { ...e }, c = i.get(r);
  if (c) {
    const u = c.origin || s;
    a.x += c.internals.positionAbsolute.x - (t.width ?? 0) * u[0], a.y += c.internals.positionAbsolute.y - (t.height ?? 0) * u[1];
  }
  return a;
}
function av(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const r of e)
    if (!t.has(r))
      return !1;
  return !0;
}
function Lj() {
  let e, t;
  return { promise: new Promise((i, s) => {
    e = i, t = s;
  }), resolve: e, reject: t };
}
function $j(e) {
  return { ...n2, ...e || {} };
}
function f2(e) {
  return e === null ? null : e ? "valid" : "invalid";
}
function Oa(e, { snapGrid: t = [0, 0], snapToGrid: r = !1, transform: i, containerBounds: s }) {
  const { x: a, y: c } = Jn(e), u = al({ x: a - ((s == null ? void 0 : s.left) ?? 0), y: c - ((s == null ? void 0 : s.top) ?? 0) }, i), { x: p, y: f } = r ? sl(u, t) : u;
  return {
    xSnapped: p,
    ySnapped: f,
    ...u
  };
}
const em = (e) => ({
  width: e.offsetWidth,
  height: e.offsetHeight
}), p2 = (e) => {
  var t;
  return ((t = e == null ? void 0 : e.getRootNode) == null ? void 0 : t.call(e)) || (window == null ? void 0 : window.document);
}, Fj = ["INPUT", "SELECT", "TEXTAREA"];
function h2(e) {
  var i, s;
  const t = ((s = (i = e.composedPath) == null ? void 0 : i.call(e)) == null ? void 0 : s[0]) || e.target;
  return (t == null ? void 0 : t.nodeType) !== 1 ? !1 : Fj.includes(t.nodeName) || t.hasAttribute("contenteditable") || !!t.closest(".nokey");
}
const m2 = (e) => "clientX" in e, Jn = (e, t) => {
  var a, c;
  const r = m2(e), i = r ? e.clientX : (a = e.touches) == null ? void 0 : a[0].clientX, s = r ? e.clientY : (c = e.touches) == null ? void 0 : c[0].clientY;
  return {
    x: i - ((t == null ? void 0 : t.left) ?? 0),
    y: s - ((t == null ? void 0 : t.top) ?? 0)
  };
}, lv = (e, t, r, i, s) => {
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
      ...em(c)
    };
  });
};
function g2({ sourceX: e, sourceY: t, targetX: r, targetY: i, sourceControlX: s, sourceControlY: a, targetControlX: c, targetControlY: u }) {
  const p = e * 0.125 + s * 0.375 + c * 0.375 + r * 0.125, f = t * 0.125 + a * 0.375 + u * 0.375 + i * 0.125, h = Math.abs(p - e), g = Math.abs(f - t);
  return [p, f, h, g];
}
function Rc(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function cv({ pos: e, x1: t, y1: r, x2: i, y2: s, c: a }) {
  switch (e) {
    case Re.Left:
      return [t - Rc(t - i, a), r];
    case Re.Right:
      return [t + Rc(i - t, a), r];
    case Re.Top:
      return [t, r - Rc(r - s, a)];
    case Re.Bottom:
      return [t, r + Rc(s - r, a)];
  }
}
function tm({ sourceX: e, sourceY: t, sourcePosition: r = Re.Bottom, targetX: i, targetY: s, targetPosition: a = Re.Top, curvature: c = 0.25 }) {
  const [u, p] = cv({
    pos: r,
    x1: e,
    y1: t,
    x2: i,
    y2: s,
    c
  }), [f, h] = cv({
    pos: a,
    x1: i,
    y1: s,
    x2: e,
    y2: t,
    c
  }), [g, y, v, b] = g2({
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
    g,
    y,
    v,
    b
  ];
}
function y2({ sourceX: e, sourceY: t, targetX: r, targetY: i }) {
  const s = Math.abs(r - e) / 2, a = r < e ? r + s : r - s, c = Math.abs(i - t) / 2, u = i < t ? i + c : i - c;
  return [a, u, s, c];
}
function Hj({ sourceNode: e, targetNode: t, selected: r = !1, zIndex: i = 0, elevateOnSelect: s = !1, zIndexMode: a = "basic" }) {
  if (a === "manual")
    return i;
  const c = s && r ? i + 1e3 : i, u = Math.max(e.parentId || s && e.selected ? e.internals.z : 0, t.parentId || s && t.selected ? t.internals.z : 0);
  return c + u;
}
function Vj({ sourceNode: e, targetNode: t, width: r, height: i, transform: s }) {
  const a = Lu(yu(e), yu(t));
  a.x === a.x2 && (a.x2 += 1), a.y === a.y2 && (a.y2 += 1);
  const c = {
    x: -s[0] / s[2],
    y: -s[1] / s[2],
    width: r / s[2],
    height: i / s[2]
  };
  return vu(c, $u(a)) > 0;
}
const Bj = ({ source: e, sourceHandle: t, target: r, targetHandle: i }) => `xy-edge__${e}${t || ""}-${r}${i || ""}`, Wj = (e, t) => t.some((r) => r.source === e.source && r.target === e.target && (r.sourceHandle === e.sourceHandle || !r.sourceHandle && !e.sourceHandle) && (r.targetHandle === e.targetHandle || !r.targetHandle && !e.targetHandle)), Uj = (e, t, r = {}) => {
  var a;
  if (!e.source || !e.target)
    return (a = r.onError) == null || a.call(r, "006", tr.error006()), t;
  const i = r.getEdgeId || Bj;
  let s;
  return o2(e) ? s = { ...e } : s = {
    ...e,
    id: i(e)
  }, Wj(s, t) ? t : (s.sourceHandle === null && delete s.sourceHandle, s.targetHandle === null && delete s.targetHandle, t.concat(s));
};
function v2({ sourceX: e, sourceY: t, targetX: r, targetY: i }) {
  const [s, a, c, u] = y2({
    sourceX: e,
    sourceY: t,
    targetX: r,
    targetY: i
  });
  return [`M ${e},${t}L ${r},${i}`, s, a, c, u];
}
const uv = {
  [Re.Left]: { x: -1, y: 0 },
  [Re.Right]: { x: 1, y: 0 },
  [Re.Top]: { x: 0, y: -1 },
  [Re.Bottom]: { x: 0, y: 1 }
}, Yj = ({ source: e, sourcePosition: t = Re.Bottom, target: r }) => t === Re.Left || t === Re.Right ? e.x < r.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < r.y ? { x: 0, y: 1 } : { x: 0, y: -1 }, dv = (e, t) => Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2)), Gj = (e, t, r) => e.x === t.x && t.x === r.x && (t.y - e.y) * (r.y - t.y) >= 0 || e.y === t.y && t.y === r.y && (t.x - e.x) * (r.x - t.x) >= 0;
function Xj({ source: e, sourcePosition: t = Re.Bottom, target: r, targetPosition: i = Re.Top, center: s, offset: a, stepPosition: c }) {
  const u = uv[t], p = uv[i], f = { x: e.x + u.x * a, y: e.y + u.y * a }, h = { x: r.x + p.x * a, y: r.y + p.y * a }, g = Yj({
    source: f,
    sourcePosition: t,
    target: h
  }), y = g.x !== 0 ? "x" : "y", v = g[y];
  let b = [], _, k;
  const C = { x: 0, y: 0 }, N = { x: 0, y: 0 }, [, , E, M] = y2({
    sourceX: e.x,
    sourceY: e.y,
    targetX: r.x,
    targetY: r.y
  });
  if (u[y] * p[y] === -1) {
    y === "x" ? (_ = s.x ?? f.x + (h.x - f.x) * c, k = s.y ?? (f.y + h.y) / 2) : (_ = s.x ?? (f.x + h.x) / 2, k = s.y ?? f.y + (h.y - f.y) * c);
    const L = [
      { x: _, y: f.y },
      { x: _, y: h.y }
    ], V = [
      { x: f.x, y: k },
      { x: h.x, y: k }
    ];
    u[y] === v ? b = y === "x" ? L : V : b = y === "x" ? V : L;
  } else {
    const L = [{ x: f.x, y: h.y }], V = [{ x: h.x, y: f.y }];
    if (y === "x" ? b = u.x === v ? V : L : b = u.y === v ? L : V, t === i) {
      const R = Math.abs(e[y] - r[y]);
      if (R <= a) {
        const H = Math.min(a - 1, a - R);
        u[y] === v ? C[y] = (f[y] > e[y] ? -1 : 1) * H : N[y] = (h[y] > r[y] ? -1 : 1) * H;
      }
    }
    if (t !== i) {
      const R = y === "x" ? "y" : "x", H = u[y] === p[R], F = f[R] > h[R], W = f[R] < h[R];
      (u[y] === 1 && (!H && F || H && W) || u[y] !== 1 && (!H && W || H && F)) && (b = y === "x" ? L : V);
    }
    const X = { x: f.x + C.x, y: f.y + C.y }, Y = { x: h.x + N.x, y: h.y + N.y }, J = Math.max(Math.abs(X.x - b[0].x), Math.abs(Y.x - b[0].x)), U = Math.max(Math.abs(X.y - b[0].y), Math.abs(Y.y - b[0].y));
    J >= U ? (_ = (X.x + Y.x) / 2, k = b[0].y) : (_ = b[0].x, k = (X.y + Y.y) / 2);
  }
  const z = { x: f.x + C.x, y: f.y + C.y }, j = { x: h.x + N.x, y: h.y + N.y }, A = [];
  for (const L of [e, z, ...b, j, r]) {
    const [V, X] = A.slice(-2);
    X && Gj(V, X, L) && A.pop(), A.push(L);
  }
  return [A, _, k, E, M];
}
function qj(e, t, r, i) {
  const s = Math.min(dv(e, t) / 2, dv(t, r) / 2, i), { x: a, y: c } = t;
  if (e.x === a && a === r.x || e.y === c && c === r.y)
    return `L${a} ${c}`;
  if (e.y === c) {
    const f = e.x < r.x ? -1 : 1, h = e.y < r.y ? 1 : -1;
    return `L ${a + s * f},${c}Q ${a},${c} ${a},${c + s * h}`;
  }
  const u = e.x < r.x ? 1 : -1, p = e.y < r.y ? -1 : 1;
  return `L ${a},${c + s * p}Q ${a},${c} ${a + s * u},${c}`;
}
function eh({ sourceX: e, sourceY: t, sourcePosition: r = Re.Bottom, targetX: i, targetY: s, targetPosition: a = Re.Top, borderRadius: c = 5, centerX: u, centerY: p, offset: f = 20, stepPosition: h = 0.5 }) {
  const [g, y, v, b, _] = Xj({
    source: { x: e, y: t },
    sourcePosition: r,
    target: { x: i, y: s },
    targetPosition: a,
    center: { x: u, y: p },
    offset: f,
    stepPosition: h
  });
  let k = `M${g[0].x} ${g[0].y}`;
  for (let C = 1; C < g.length - 1; C++)
    k += qj(g[C - 1], g[C], g[C + 1], c);
  return k += `L${g[g.length - 1].x} ${g[g.length - 1].y}`, [k, y, v, b, _];
}
function fv(e) {
  var t;
  return e && !!(e.internals.handleBounds || (t = e.handles) != null && t.length) && !!(e.measured.width || e.width || e.initialWidth);
}
function Kj(e) {
  var g;
  const { sourceNode: t, targetNode: r } = e;
  if (!fv(t) || !fv(r))
    return null;
  const i = t.internals.handleBounds || pv(t.handles), s = r.internals.handleBounds || pv(r.handles), a = hv((i == null ? void 0 : i.source) ?? [], e.sourceHandle), c = hv(
    // when connection type is loose we can define all handles as sources and connect source -> source
    e.connectionMode === Is.Strict ? (s == null ? void 0 : s.target) ?? [] : ((s == null ? void 0 : s.target) ?? []).concat((s == null ? void 0 : s.source) ?? []),
    e.targetHandle
  );
  if (!a || !c)
    return (g = e.onError) == null || g.call(e, "008", tr.error008(a ? "target" : "source", {
      id: e.id,
      sourceHandle: e.sourceHandle,
      targetHandle: e.targetHandle
    })), null;
  const u = (a == null ? void 0 : a.position) || Re.Bottom, p = (c == null ? void 0 : c.position) || Re.Top, f = ki(t, a, u), h = ki(r, c, p);
  return {
    sourceX: f.x,
    sourceY: f.y,
    targetX: h.x,
    targetY: h.y,
    sourcePosition: u,
    targetPosition: p
  };
}
function pv(e) {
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
function ki(e, t, r = Re.Left, i = !1) {
  const s = ((t == null ? void 0 : t.x) ?? 0) + e.internals.positionAbsolute.x, a = ((t == null ? void 0 : t.y) ?? 0) + e.internals.positionAbsolute.y, { width: c, height: u } = t ?? or(e);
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
function hv(e, t) {
  return e && (t ? e.find((r) => r.id === t) : e[0]) || null;
}
function th(e, t) {
  return e ? typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((i) => `${i}=${e[i]}`).join("&")}` : "";
}
function Qj(e, { id: t, defaultColor: r, defaultMarkerStart: i, defaultMarkerEnd: s }) {
  const a = /* @__PURE__ */ new Set();
  return e.reduce((c, u) => ([u.markerStart || i, u.markerEnd || s].forEach((p) => {
    if (p && typeof p == "object") {
      const f = th(p, t);
      a.has(f) || (c.push({ id: f, color: p.color || r, ...p }), a.add(f));
    }
  }), c), []).sort((c, u) => c.id.localeCompare(u.id));
}
const x2 = 1e3, Zj = 10, nm = {
  nodeOrigin: [0, 0],
  nodeExtent: Wa,
  elevateNodesOnSelect: !0,
  zIndexMode: "basic",
  defaults: {}
}, Jj = {
  ...nm,
  checkEquality: !0
};
function rm(e, t) {
  const r = { ...e };
  for (const i in t)
    t[i] !== void 0 && (r[i] = t[i]);
  return r;
}
function eR(e, t, r) {
  const i = rm(nm, r);
  for (const s of e.values())
    if (s.parentId)
      im(s, e, t, i);
    else {
      const a = ol(s, i.nodeOrigin), c = bi(s.extent) ? s.extent : i.nodeExtent, u = wi(a, c, or(s));
      s.internals.positionAbsolute = u;
    }
}
function tR(e, t) {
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
function om(e) {
  return e === "manual";
}
function nh(e, t, r, i = {}) {
  var h, g;
  const s = rm(Jj, i), a = { i: 0 }, c = new Map(t), u = s != null && s.elevateNodesOnSelect && !om(s.zIndexMode) ? x2 : 0;
  let p = e.length > 0, f = !1;
  t.clear(), r.clear();
  for (const y of e) {
    let v = c.get(y.id);
    if (s.checkEquality && y === (v == null ? void 0 : v.internals.userNode))
      t.set(y.id, v);
    else {
      const b = ol(y, s.nodeOrigin), _ = bi(y.extent) ? y.extent : s.nodeExtent, k = wi(b, _, or(y));
      v = {
        ...s.defaults,
        ...y,
        measured: {
          width: (h = y.measured) == null ? void 0 : h.width,
          height: (g = y.measured) == null ? void 0 : g.height
        },
        internals: {
          positionAbsolute: k,
          // if user re-initializes the node or removes `measured` for whatever reason, we reset the handleBounds so that the node gets re-measured
          handleBounds: tR(y, v),
          z: w2(y, u, s.zIndexMode),
          userNode: y
        }
      }, t.set(y.id, v);
    }
    (v.measured === void 0 || v.measured.width === void 0 || v.measured.height === void 0) && !v.hidden && (p = !1), y.parentId && im(v, t, r, i, a), f || (f = y.selected ?? !1);
  }
  return { nodesInitialized: p, hasSelectedNodes: f };
}
function nR(e, t) {
  if (!e.parentId)
    return;
  const r = t.get(e.parentId);
  r ? r.set(e.id, e) : t.set(e.parentId, /* @__PURE__ */ new Map([[e.id, e]]));
}
function im(e, t, r, i, s) {
  const { elevateNodesOnSelect: a, nodeOrigin: c, nodeExtent: u, zIndexMode: p } = rm(nm, i), f = e.parentId, h = t.get(f);
  if (!h) {
    console.warn(`Parent node ${f} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);
    return;
  }
  nR(e, r), s && !h.parentId && h.internals.rootParentIndex === void 0 && p === "auto" && (h.internals.rootParentIndex = ++s.i, h.internals.z = h.internals.z + s.i * Zj), s && h.internals.rootParentIndex !== void 0 && (s.i = h.internals.rootParentIndex);
  const g = a && !om(p) ? x2 : 0, { x: y, y: v, z: b } = rR(e, h, c, u, g, p), { positionAbsolute: _ } = e.internals, k = y !== _.x || v !== _.y;
  (k || b !== e.internals.z) && t.set(e.id, {
    ...e,
    internals: {
      ...e.internals,
      positionAbsolute: k ? { x: y, y: v } : _,
      z: b
    }
  });
}
function w2(e, t, r) {
  const i = Zn(e.zIndex) ? e.zIndex : 0;
  return om(r) ? i : i + (e.selected ? t : 0);
}
function rR(e, t, r, i, s, a) {
  const { x: c, y: u } = t.internals.positionAbsolute, p = or(e), f = ol(e, r), h = bi(e.extent) ? wi(f, e.extent, p) : f;
  let g = wi({ x: c + h.x, y: u + h.y }, i, p);
  e.extent === "parent" && (g = s2(g, p, t));
  const y = w2(e, s, a), v = t.internals.z ?? 0;
  return {
    x: g.x,
    y: g.y,
    z: v >= y ? v + 1 : y
  };
}
function sm(e, t, r, i = [0, 0]) {
  var c;
  const s = [], a = /* @__PURE__ */ new Map();
  for (const u of e) {
    const p = t.get(u.parentId);
    if (!p)
      continue;
    const f = ((c = a.get(u.parentId)) == null ? void 0 : c.expandedRect) ?? Ya(p), h = a2(f, u.rect);
    a.set(u.parentId, { expandedRect: h, parent: p });
  }
  return a.size > 0 && a.forEach(({ expandedRect: u, parent: p }, f) => {
    var E;
    const h = p.internals.positionAbsolute, g = or(p), y = p.origin ?? i, v = u.x < h.x ? Math.round(Math.abs(h.x - u.x)) : 0, b = u.y < h.y ? Math.round(Math.abs(h.y - u.y)) : 0, _ = Math.max(g.width, Math.round(u.width)), k = Math.max(g.height, Math.round(u.height)), C = (_ - g.width) * y[0], N = (k - g.height) * y[1];
    (v > 0 || b > 0 || C || N) && (s.push({
      id: f,
      type: "position",
      position: {
        x: p.position.x - v + C,
        y: p.position.y - b + N
      }
    }), (E = r.get(f)) == null || E.forEach((M) => {
      e.some((z) => z.id === M.id) || s.push({
        id: M.id,
        type: "position",
        position: {
          x: M.position.x + v,
          y: M.position.y + b
        }
      });
    })), (g.width < u.width || g.height < u.height || v || b) && s.push({
      id: f,
      type: "dimensions",
      setAttributes: !0,
      dimensions: {
        width: _ + (v ? y[0] * v - C : 0),
        height: k + (b ? y[1] * b - N : 0)
      }
    });
  }), s;
}
function oR(e, t, r, i, s, a, c) {
  const u = i == null ? void 0 : i.querySelector(".xyflow__viewport");
  let p = !1;
  if (!u)
    return { changes: [], updatedInternals: p };
  const f = [], h = window.getComputedStyle(u), { m22: g } = new window.DOMMatrixReadOnly(h.transform), y = [];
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
    const _ = em(v.nodeElement), k = b.measured.width !== _.width || b.measured.height !== _.height;
    if (!!(_.width && _.height && (k || !b.internals.handleBounds || v.force))) {
      const N = v.nodeElement.getBoundingClientRect(), E = bi(b.extent) ? b.extent : a;
      let { positionAbsolute: M } = b.internals;
      if (b.parentId && b.extent === "parent") {
        const j = t.get(b.parentId);
        j && (M = s2(M, _, j));
      } else E && (M = wi(M, E, _));
      const z = {
        ...b,
        measured: _,
        internals: {
          ...b.internals,
          positionAbsolute: M,
          handleBounds: {
            source: lv("source", v.nodeElement, N, g, b.id),
            target: lv("target", v.nodeElement, N, g, b.id)
          }
        }
      };
      t.set(b.id, z), b.parentId && im(z, t, r, { nodeOrigin: s, zIndexMode: c }), p = !0, k && (f.push({
        id: b.id,
        type: "dimensions",
        dimensions: _
      }), b.expandParent && b.parentId && y.push({
        id: b.id,
        parentId: b.parentId,
        rect: Ya(z, s)
      }));
    }
  }
  if (y.length > 0) {
    const v = sm(y, t, r, s);
    f.push(...v);
  }
  return { changes: f, updatedInternals: p };
}
async function iR({ delta: e, panZoom: t, transform: r, translateExtent: i, width: s, height: a }) {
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
function mv(e, t, r, i, s, a) {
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
function b2(e, t, r) {
  e.clear(), t.clear();
  for (const i of r) {
    const { source: s, target: a, sourceHandle: c = null, targetHandle: u = null } = i, p = { edgeId: i.id, source: s, target: a, sourceHandle: c, targetHandle: u }, f = `${s}-${c}--${a}-${u}`, h = `${a}-${u}--${s}-${c}`;
    mv("source", p, h, e, s, c), mv("target", p, f, e, a, u), t.set(i.id, i);
  }
}
function k2(e, t) {
  if (!e.parentId)
    return !1;
  const r = t.get(e.parentId);
  return r ? r.selected ? !0 : k2(r, t) : !1;
}
function gv(e, t, r) {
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
function sR(e, t, r, i, s) {
  const a = /* @__PURE__ */ new Map();
  for (const [c, u] of e)
    if ((s ? u.id === i : u.selected || u.id === i) && (s || !u.parentId || !k2(u, e)) && (u.draggable || t && typeof u.draggable > "u")) {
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
function pp({ nodeId: e, dragItems: t, nodeLookup: r, dragging: i = !0 }) {
  var c, u, p;
  const s = [];
  for (const [f, h] of t) {
    const g = (c = r.get(f)) == null ? void 0 : c.internals.userNode;
    g && s.push({
      ...g,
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
function aR({ dragItems: e, snapGrid: t, x: r, y: i }) {
  const s = e.values().next().value;
  if (!s)
    return null;
  const a = {
    x: r - s.distance.x,
    y: i - s.distance.y
  }, c = sl(a, t);
  return {
    x: c.x - a.x,
    y: c.y - a.y
  };
}
function lR({ onNodeMouseDown: e, getStoreItems: t, onDragStart: r, onDrag: i, onDragStop: s }) {
  let a = { x: null, y: null }, c = 0, u = /* @__PURE__ */ new Map(), p = !1, f = { x: 0, y: 0 }, h = null, g = !1, y = null, v = !1, b = !1, _ = null;
  function k({ noDragClassName: N, handleSelector: E, domNode: M, isSelectable: z, nodeId: j, nodeClickDistance: A = 0 }) {
    y = bn(M);
    function L({ x: J, y: U }) {
      const { nodeLookup: R, nodeExtent: H, snapGrid: F, snapToGrid: W, nodeOrigin: D, onNodeDrag: $, onSelectionDrag: O, onError: T, updateNodePositions: I } = t();
      a = { x: J, y: U };
      let Q = !1;
      const ne = u.size > 1, te = ne && H ? Jp(il(u)) : null, ee = ne && W ? aR({
        dragItems: u,
        snapGrid: F,
        x: J,
        y: U
      }) : null;
      for (const [ue, q] of u) {
        if (!R.has(ue))
          continue;
        let ie = { x: J - q.distance.x, y: U - q.distance.y };
        W && (ie = ee ? {
          x: Math.round(ie.x + ee.x),
          y: Math.round(ie.y + ee.y)
        } : sl(ie, F));
        let K = null;
        if (ne && H && !q.extent && te) {
          const { positionAbsolute: fe } = q.internals, le = fe.x - te.x + H[0][0], ye = fe.x + q.measured.width - te.x2 + H[1][0], Pe = fe.y - te.y + H[0][1], Ie = fe.y + q.measured.height - te.y2 + H[1][1];
          K = [
            [le, Pe],
            [ye, Ie]
          ];
        }
        const { position: ce, positionAbsolute: ae } = i2({
          nodeId: ue,
          nextPosition: ie,
          nodeLookup: R,
          nodeExtent: K || H,
          nodeOrigin: D,
          onError: T
        });
        Q = Q || q.position.x !== ce.x || q.position.y !== ce.y, q.position = ce, q.internals.positionAbsolute = ae;
      }
      if (b = b || Q, !!Q && (I(u, !0), _ && (i || $ || !j && O))) {
        const [ue, q] = pp({
          nodeId: j,
          dragItems: u,
          nodeLookup: R
        });
        i == null || i(_, u, ue, q), $ == null || $(_, ue, q), j || O == null || O(_, q);
      }
    }
    async function V() {
      if (!h)
        return;
      const { transform: J, panBy: U, autoPanSpeed: R, autoPanOnNodeDrag: H } = t();
      if (!H) {
        p = !1, cancelAnimationFrame(c);
        return;
      }
      const [F, W] = Zh(f, h, R);
      (F !== 0 || W !== 0) && (a.x = (a.x ?? 0) - F / J[2], a.y = (a.y ?? 0) - W / J[2], await U({ x: F, y: W }) && L(a)), c = requestAnimationFrame(V);
    }
    function X(J) {
      var te, ee;
      const { nodeLookup: U, multiSelectionActive: R, nodesDraggable: H, transform: F, snapGrid: W, snapToGrid: D, selectNodesOnDrag: $, onNodeDragStart: O, onSelectionDragStart: T, unselectNodesAndEdges: I } = t();
      g = !0;
      const Q = !!j && !R && !((te = U.get(j)) != null && te.selected);
      (!$ || !z) && !R && j && ((ee = U.get(j)) != null && ee.selected || I()), z && $ && j && (e == null || e(j));
      const ne = Oa(J.sourceEvent, { transform: F, snapGrid: W, snapToGrid: D, containerBounds: h });
      if (a = ne, u = sR(U, H, ne, j, Q), u.size > 0 && (r || O || !j && T)) {
        const [ue, q] = pp({
          nodeId: j,
          dragItems: u,
          nodeLookup: U
        });
        r == null || r(J.sourceEvent, u, ue, q), O == null || O(J.sourceEvent, ue, q), j || T == null || T(J.sourceEvent, q);
      }
    }
    const Y = Pb().clickDistance(A).on("start", (J) => {
      const { domNode: U, nodeDragThreshold: R, transform: H, snapGrid: F, snapToGrid: W } = t();
      h = (U == null ? void 0 : U.getBoundingClientRect()) || null, v = !1, b = !1, _ = J.sourceEvent, R === 0 && X(J), a = Oa(J.sourceEvent, { transform: H, snapGrid: F, snapToGrid: W, containerBounds: h }), f = Jn(J.sourceEvent, h);
    }).on("drag", (J) => {
      const { autoPanOnNodeDrag: U, transform: R, snapGrid: H, snapToGrid: F, nodeDragThreshold: W, nodeLookup: D } = t(), $ = Oa(J.sourceEvent, { transform: R, snapGrid: H, snapToGrid: F, containerBounds: h });
      if (_ = J.sourceEvent, (J.sourceEvent.type === "touchmove" && J.sourceEvent.touches.length > 1 || // if user deletes a node while dragging, we need to abort the drag to prevent errors
      j && !D.has(j)) && (v = !0), !v) {
        if (!p && U && g && (p = !0, V()), !g) {
          const O = Jn(J.sourceEvent, h), T = O.x - f.x, I = O.y - f.y;
          Math.sqrt(T * T + I * I) > W && X(J);
        }
        (a.x !== $.xSnapped || a.y !== $.ySnapped) && u && g && (f = Jn(J.sourceEvent, h), L($));
      }
    }).on("end", (J) => {
      if (!g || v) {
        v && u.size > 0 && t().updateNodePositions(u, !1);
        return;
      }
      if (p = !1, g = !1, cancelAnimationFrame(c), u.size > 0) {
        const { nodeLookup: U, updateNodePositions: R, onNodeDragStop: H, onSelectionDragStop: F } = t();
        if (b && (R(u, !1), b = !1), s || H || !j && F) {
          const [W, D] = pp({
            nodeId: j,
            dragItems: u,
            nodeLookup: U,
            dragging: !1
          });
          s == null || s(J.sourceEvent, u, W, D), H == null || H(J.sourceEvent, W, D), j || F == null || F(J.sourceEvent, D);
        }
      }
    }).filter((J) => {
      const U = J.target;
      return !J.button && (!N || !gv(U, `.${N}`, M)) && (!E || gv(U, E, M));
    });
    y.call(Y);
  }
  function C() {
    y == null || y.on(".drag", null);
  }
  return {
    update: k,
    destroy: C
  };
}
function cR(e, t, r) {
  const i = [], s = {
    x: e.x - r,
    y: e.y - r,
    width: r * 2,
    height: r * 2
  };
  for (const a of t.values())
    vu(s, Ya(a)) > 0 && i.push(a);
  return i;
}
const uR = 250;
function dR(e, t, r, i) {
  var u, p;
  let s = [], a = 1 / 0;
  const c = cR(e, r, t + uR);
  for (const f of c) {
    const h = [...((u = f.internals.handleBounds) == null ? void 0 : u.source) ?? [], ...((p = f.internals.handleBounds) == null ? void 0 : p.target) ?? []];
    for (const g of h) {
      if (i.nodeId === g.nodeId && i.type === g.type && i.id === g.id)
        continue;
      const { x: y, y: v } = ki(f, g, g.position, !0), b = Math.sqrt(Math.pow(y - e.x, 2) + Math.pow(v - e.y, 2));
      b > t || (b < a ? (s = [{ ...g, x: y, y: v }], a = b) : b === a && s.push({ ...g, x: y, y: v }));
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
function _2(e, t, r, i, s, a = !1) {
  var f, h, g;
  const c = i.get(e);
  if (!c)
    return null;
  const u = s === "strict" ? (f = c.internals.handleBounds) == null ? void 0 : f[t] : [...((h = c.internals.handleBounds) == null ? void 0 : h.source) ?? [], ...((g = c.internals.handleBounds) == null ? void 0 : g.target) ?? []], p = (r ? u == null ? void 0 : u.find((y) => y.id === r) : u == null ? void 0 : u[0]) ?? null;
  return p && a ? { ...p, ...ki(c, p, p.position, !0) } : p;
}
function S2(e, t) {
  return e || (t != null && t.classList.contains("target") ? "target" : t != null && t.classList.contains("source") ? "source" : null);
}
function fR(e, t) {
  let r = null;
  return t ? r = !0 : e && !t && (r = !1), r;
}
const C2 = () => !0;
function pR(e, { connectionMode: t, connectionRadius: r, handleId: i, nodeId: s, edgeUpdaterType: a, isTarget: c, domNode: u, nodeLookup: p, lib: f, autoPanOnConnect: h, flowId: g, panBy: y, cancelConnection: v, onConnectStart: b, onConnect: _, onConnectEnd: k, isValidConnection: C = C2, onReconnectEnd: N, updateConnection: E, getTransform: M, getFromHandle: z, autoPanSpeed: j, dragThreshold: A = 1, handleDomNode: L }) {
  const V = p2(e.target);
  let X = 0, Y;
  const { x: J, y: U } = Jn(e), R = S2(a, L), H = u == null ? void 0 : u.getBoundingClientRect();
  let F = !1;
  if (!H || !R)
    return;
  const W = _2(s, R, i, p, t);
  if (!W)
    return;
  let D = Jn(e, H), $ = !1, O = null, T = !1, I = null;
  function Q() {
    if (!h || !H)
      return;
    const [ce, ae] = Zh(D, H, j);
    y({ x: ce, y: ae }), X = requestAnimationFrame(Q);
  }
  const ne = {
    ...W,
    nodeId: s,
    type: R,
    position: W.position
  }, te = p.get(s);
  let ue = {
    inProgress: !0,
    isValid: null,
    from: ki(te, ne, Re.Left, !0),
    fromHandle: ne,
    fromPosition: ne.position,
    fromNode: te,
    to: D,
    toHandle: null,
    toPosition: ov[ne.position],
    toNode: null,
    pointer: D
  };
  function q() {
    F = !0, E(ue), b == null || b(e, { nodeId: s, handleId: i, handleType: R });
  }
  A === 0 && q();
  function ie(ce) {
    if (!F) {
      const { x: Ie, y: Ze } = Jn(ce), qe = Ie - J, rt = Ze - U;
      if (!(qe * qe + rt * rt > A * A))
        return;
      q();
    }
    if (!z() || !ne) {
      K(ce);
      return;
    }
    const ae = M();
    D = Jn(ce, H), Y = dR(al(D, ae, !1, [1, 1]), r, p, ne), $ || (Q(), $ = !0);
    const fe = E2(ce, {
      handle: Y,
      connectionMode: t,
      fromNodeId: s,
      fromHandleId: i,
      fromType: c ? "target" : "source",
      isValidConnection: C,
      doc: V,
      lib: f,
      flowId: g,
      nodeLookup: p
    });
    I = fe.handleDomNode, O = fe.connection, T = fR(!!Y, fe.isValid);
    const le = p.get(s), ye = le ? ki(le, ne, Re.Left, !0) : ue.from, Pe = {
      ...ue,
      from: ye,
      isValid: T,
      to: fe.toHandle && T ? Ds({ x: fe.toHandle.x, y: fe.toHandle.y }, ae) : D,
      toHandle: fe.toHandle,
      toPosition: T && fe.toHandle ? fe.toHandle.position : ov[ne.position],
      toNode: fe.toHandle ? p.get(fe.toHandle.nodeId) : null,
      pointer: D
    };
    E(Pe), ue = Pe;
  }
  function K(ce) {
    if (!("touches" in ce && ce.touches.length > 0)) {
      if (F) {
        (Y || I) && O && T && (_ == null || _(O));
        const { inProgress: ae, ...fe } = ue, le = {
          ...fe,
          toPosition: ue.toHandle ? ue.toPosition : null
        };
        k == null || k(ce, le), a && (N == null || N(ce, le));
      }
      v(), cancelAnimationFrame(X), $ = !1, T = !1, O = null, I = null, V.removeEventListener("mousemove", ie), V.removeEventListener("mouseup", K), V.removeEventListener("touchmove", ie), V.removeEventListener("touchend", K);
    }
  }
  V.addEventListener("mousemove", ie), V.addEventListener("mouseup", K), V.addEventListener("touchmove", ie), V.addEventListener("touchend", K);
}
function E2(e, { handle: t, connectionMode: r, fromNodeId: i, fromHandleId: s, fromType: a, doc: c, lib: u, flowId: p, isValidConnection: f = C2, nodeLookup: h }) {
  const g = a === "target", y = t ? c.querySelector(`.${u}-flow__handle[data-id="${p}-${t == null ? void 0 : t.nodeId}-${t == null ? void 0 : t.id}-${t == null ? void 0 : t.type}"]`) : null, { x: v, y: b } = Jn(e), _ = c.elementFromPoint(v, b), k = _ != null && _.classList.contains(`${u}-flow__handle`) ? _ : y, C = {
    handleDomNode: k,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (k) {
    const N = S2(void 0, k), E = k.getAttribute("data-nodeid"), M = k.getAttribute("data-handleid"), z = k.classList.contains("connectable"), j = k.classList.contains("connectableend");
    if (!E || !N)
      return C;
    const A = {
      source: g ? E : i,
      sourceHandle: g ? M : s,
      target: g ? i : E,
      targetHandle: g ? s : M
    };
    C.connection = A;
    const V = z && j && (r === Is.Strict ? g && N === "source" || !g && N === "target" : E !== i || M !== s);
    C.isValid = V && f(A), C.toHandle = _2(E, N, M, h, r, !0);
  }
  return C;
}
const rh = {
  onPointerDown: pR,
  isValid: E2
};
function hR({ domNode: e, panZoom: t, getTransform: r, getViewScale: i }) {
  const s = bn(e);
  function a({ translateExtent: u, width: p, height: f, zoomStep: h = 1, pannable: g = !0, zoomable: y = !0, inversePan: v = !1 }) {
    const b = (E) => {
      if (E.sourceEvent.type !== "wheel" || !t)
        return;
      const M = r(), z = E.sourceEvent.ctrlKey && Ga() ? 10 : 1, j = -E.sourceEvent.deltaY * (E.sourceEvent.deltaMode === 1 ? 0.05 : E.sourceEvent.deltaMode ? 1 : 2e-3) * h, A = M[2] * Math.pow(2, j * z);
      t.scaleTo(A);
    };
    let _ = [0, 0];
    const k = (E) => {
      (E.sourceEvent.type === "mousedown" || E.sourceEvent.type === "touchstart") && (_ = [
        E.sourceEvent.clientX ?? E.sourceEvent.touches[0].clientX,
        E.sourceEvent.clientY ?? E.sourceEvent.touches[0].clientY
      ]);
    }, C = (E) => {
      const M = r();
      if (E.sourceEvent.type !== "mousemove" && E.sourceEvent.type !== "touchmove" || !t)
        return;
      const z = [
        E.sourceEvent.clientX ?? E.sourceEvent.touches[0].clientX,
        E.sourceEvent.clientY ?? E.sourceEvent.touches[0].clientY
      ], j = [z[0] - _[0], z[1] - _[1]];
      _ = z;
      const A = i() * Math.max(M[2], Math.log(M[2])) * (v ? -1 : 1), L = {
        x: M[0] - j[0] * A,
        y: M[1] - j[1] * A
      }, V = [
        [0, 0],
        [p, f]
      ];
      t.setViewportConstrained({
        x: L.x,
        y: L.y,
        zoom: M[2]
      }, V, u);
    }, N = e2().on("start", k).on("zoom", g ? C : null).on("zoom.wheel", y ? b : null);
    s.call(N, {});
  }
  function c() {
    s.on("zoom", null);
  }
  return {
    update: a,
    destroy: c,
    pointer: Kn
  };
}
const Fu = (e) => ({
  x: e.x,
  y: e.y,
  zoom: e.k
}), hp = ({ x: e, y: t, zoom: r }) => Ou.translate(e, t).scale(r), Mo = (e, t) => e.target.closest(`.${t}`), M2 = (e, t) => t === 2 && Array.isArray(e) && e.includes(2), mR = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2, mp = (e, t = 0, r = mR, i = () => {
}) => {
  const s = typeof t == "number" && t > 0;
  return s || i(), s ? e.transition().duration(t).ease(r).on("end", i) : e;
}, N2 = (e) => {
  const t = e.ctrlKey && Ga() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
};
function gR({ zoomPanValues: e, noWheelClassName: t, d3Selection: r, d3Zoom: i, panOnScrollMode: s, panOnScrollSpeed: a, zoomOnPinch: c, onPanZoomStart: u, onPanZoom: p, onPanZoomEnd: f }) {
  return (h) => {
    if (Mo(h, t))
      return h.ctrlKey && h.preventDefault(), !1;
    h.preventDefault(), h.stopImmediatePropagation();
    const g = r.property("__zoom").k || 1;
    if (h.ctrlKey && c) {
      const k = Kn(h), C = N2(h), N = g * Math.pow(2, C);
      i.scaleTo(r, N, k, h);
      return;
    }
    const y = h.deltaMode === 1 ? 20 : 1;
    let v = s === mi.Vertical ? 0 : h.deltaX * y, b = s === mi.Horizontal ? 0 : h.deltaY * y;
    !Ga() && h.shiftKey && s !== mi.Vertical && (v = h.deltaY * y, b = 0), i.translateBy(
      r,
      -(v / g) * a,
      -(b / g) * a,
      // @ts-ignore
      { internal: !0 }
    );
    const _ = Fu(r.property("__zoom"));
    clearTimeout(e.panScrollTimeout), e.isPanScrolling ? p == null || p(h, _) : (e.isPanScrolling = !0, u == null || u(h, _)), e.panScrollTimeout = setTimeout(() => {
      f == null || f(h, _), e.isPanScrolling = !1;
    }, 150);
  };
}
function yR({ noWheelClassName: e, preventScrolling: t, d3ZoomHandler: r }) {
  return function(i, s) {
    const a = i.type === "wheel", c = !t && a && !i.ctrlKey, u = Mo(i, e);
    if (i.ctrlKey && a && u && i.preventDefault(), c || u)
      return null;
    i.preventDefault(), r.call(this, i, s);
  };
}
function vR({ zoomPanValues: e, onDraggingChange: t, onPanZoomStart: r }) {
  return (i) => {
    var a, c, u;
    if ((a = i.sourceEvent) != null && a.internal)
      return;
    const s = Fu(i.transform);
    e.mouseButton = ((c = i.sourceEvent) == null ? void 0 : c.button) || 0, e.isZoomingOrPanning = !0, e.prevViewport = s, ((u = i.sourceEvent) == null ? void 0 : u.type) === "mousedown" && t(!0), r && (r == null || r(i.sourceEvent, s));
  };
}
function xR({ zoomPanValues: e, panOnDrag: t, onPaneContextMenu: r, onTransformChange: i, onPanZoom: s }) {
  return (a) => {
    var c, u;
    e.usedRightMouseButton = !!(r && M2(t, e.mouseButton ?? 0)), (c = a.sourceEvent) != null && c.sync || i([a.transform.x, a.transform.y, a.transform.k]), s && !((u = a.sourceEvent) != null && u.internal) && (s == null || s(a.sourceEvent, Fu(a.transform)));
  };
}
function wR({ zoomPanValues: e, panOnDrag: t, panOnScroll: r, onDraggingChange: i, onPanZoomEnd: s, onPaneContextMenu: a }) {
  return (c) => {
    var u;
    if (!((u = c.sourceEvent) != null && u.internal) && (e.isZoomingOrPanning = !1, a && M2(t, e.mouseButton ?? 0) && !e.usedRightMouseButton && c.sourceEvent && a(c.sourceEvent), e.usedRightMouseButton = !1, i(!1), s)) {
      const p = Fu(c.transform);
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
function bR({ panActivationKeyPressed: e, zoomActivationKeyPressed: t, zoomOnScroll: r, zoomOnPinch: i, panOnDrag: s, panOnScroll: a, zoomOnDoubleClick: c, userSelectionActive: u, noWheelClassName: p, noPanClassName: f, lib: h, connectionInProgress: g }) {
  return (y) => {
    var C;
    const v = t || r, b = i && y.ctrlKey, _ = y.type === "wheel";
    if (y.button === 1 && y.type === "mousedown" && (Mo(y, `${h}-flow__node`) || Mo(y, `${h}-flow__edge`) || Mo(y, `${h}-flow__selection`) || Mo(y, `${h}-flow__nodesselection`)))
      return !0;
    if (!s && !v && !a && !c && !i || u || g && !_ || Mo(y, p) && _ || Mo(y, f) && (!_ || a && _ && !t) || !i && y.ctrlKey && _)
      return !1;
    if (!i && y.type === "touchstart" && ((C = y.touches) == null ? void 0 : C.length) > 1)
      return y.preventDefault(), !1;
    if (!v && !a && !b && _ || !s && (y.type === "mousedown" || y.type === "touchstart") || Array.isArray(s) && !s.includes(y.button) && y.type === "mousedown")
      return !1;
    const k = Array.isArray(s) && s.includes(y.button) || !y.button || y.button <= 1;
    return (!y.ctrlKey || _ || e) && k;
  };
}
function kR({ domNode: e, minZoom: t, maxZoom: r, translateExtent: i, viewport: s, onPanZoom: a, onPanZoomStart: c, onPanZoomEnd: u, onDraggingChange: p }) {
  const f = {
    isZoomingOrPanning: !1,
    usedRightMouseButton: !1,
    prevViewport: {},
    mouseButton: 0,
    timerId: void 0,
    panScrollTimeout: void 0,
    isPanScrolling: !1
  }, h = e.getBoundingClientRect();
  let g = [
    [0, 0],
    [h.width, h.height]
  ];
  const y = typeof ResizeObserver < "u" ? new ResizeObserver((U) => {
    const R = U[0];
    R != null && R.contentRect && (g = [
      [0, 0],
      [R.contentRect.width, R.contentRect.height]
    ]);
  }) : null;
  y == null || y.observe(e);
  const v = e2().extent(() => g).scaleExtent([t, r]).translateExtent(i), b = bn(e).call(v);
  M({
    x: s.x,
    y: s.y,
    zoom: Ts(s.zoom, t, r)
  }, [
    [0, 0],
    [h.width, h.height]
  ], i);
  const _ = b.on("wheel.zoom"), k = b.on("dblclick.zoom");
  v.wheelDelta(N2);
  async function C(U, R) {
    return b ? new Promise((H) => {
      v == null || v.interpolate((R == null ? void 0 : R.interpolate) === "linear" ? Aa : Qc).transform(mp(b, R == null ? void 0 : R.duration, R == null ? void 0 : R.ease, () => H(!0)), U);
    }) : !1;
  }
  function N({ noWheelClassName: U, noPanClassName: R, onPaneContextMenu: H, userSelectionActive: F, panOnScroll: W, panOnDrag: D, panOnScrollMode: $, panOnScrollSpeed: O, preventScrolling: T, zoomOnPinch: I, zoomOnScroll: Q, zoomOnDoubleClick: ne, panActivationKeyPressed: te = !1, zoomActivationKeyPressed: ee, lib: ue, onTransformChange: q, connectionInProgress: ie, paneClickDistance: K, selectionOnDrag: ce }) {
    F && !f.isZoomingOrPanning && v.on("zoom", null);
    const ae = W && !ee && !F;
    v.clickDistance(ce ? 1 / 0 : !Zn(K) || K < 0 ? 0 : K);
    const fe = ae ? gR({
      zoomPanValues: f,
      noWheelClassName: U,
      d3Selection: b,
      d3Zoom: v,
      panOnScrollMode: $,
      panOnScrollSpeed: O,
      zoomOnPinch: I,
      onPanZoomStart: c,
      onPanZoom: a,
      onPanZoomEnd: u
    }) : yR({
      noWheelClassName: U,
      preventScrolling: T,
      d3ZoomHandler: _
    });
    b.on("wheel.zoom", fe, { passive: !1 });
    const le = vR({
      zoomPanValues: f,
      onDraggingChange: p,
      onPanZoomStart: c
    });
    v.on("start", le);
    const ye = xR({
      zoomPanValues: f,
      panOnDrag: D,
      onPaneContextMenu: !!H,
      onPanZoom: a,
      onTransformChange: q
    });
    v.on("zoom", ye);
    const Pe = wR({
      zoomPanValues: f,
      panOnDrag: D,
      panOnScroll: W,
      onPaneContextMenu: H,
      onPanZoomEnd: u,
      onDraggingChange: p
    });
    v.on("end", Pe);
    const Ie = bR({
      panActivationKeyPressed: te,
      zoomActivationKeyPressed: ee,
      panOnDrag: D,
      zoomOnScroll: Q,
      panOnScroll: W,
      zoomOnDoubleClick: ne,
      zoomOnPinch: I,
      userSelectionActive: F,
      noPanClassName: R,
      noWheelClassName: U,
      lib: ue,
      connectionInProgress: ie
    });
    v.filter(Ie), ne ? b.on("dblclick.zoom", k) : b.on("dblclick.zoom", null);
  }
  function E() {
    v.on("zoom", null), y == null || y.disconnect();
  }
  async function M(U, R, H) {
    const F = hp(U), W = v == null ? void 0 : v.constrain()(F, R, H);
    return W && await C(W), W;
  }
  async function z(U, R) {
    const H = hp(U);
    return await C(H, R), H;
  }
  function j(U) {
    if (b) {
      const R = hp(U), H = b.property("__zoom");
      (H.k !== U.zoom || H.x !== U.x || H.y !== U.y) && (v == null || v.transform(b, R, null, { sync: !0 }));
    }
  }
  function A() {
    const U = b ? Jb(b.node()) : { x: 0, y: 0, k: 1 };
    return { x: U.x, y: U.y, zoom: U.k };
  }
  async function L(U, R) {
    return b ? new Promise((H) => {
      v == null || v.interpolate((R == null ? void 0 : R.interpolate) === "linear" ? Aa : Qc).scaleTo(mp(b, R == null ? void 0 : R.duration, R == null ? void 0 : R.ease, () => H(!0)), U);
    }) : !1;
  }
  async function V(U, R) {
    return b ? new Promise((H) => {
      v == null || v.interpolate((R == null ? void 0 : R.interpolate) === "linear" ? Aa : Qc).scaleBy(mp(b, R == null ? void 0 : R.duration, R == null ? void 0 : R.ease, () => H(!0)), U);
    }) : !1;
  }
  function X(U) {
    v == null || v.scaleExtent(U);
  }
  function Y(U) {
    v == null || v.translateExtent(U);
  }
  function J(U) {
    const R = !Zn(U) || U < 0 ? 0 : U;
    v == null || v.clickDistance(R);
  }
  return {
    update: N,
    destroy: E,
    setViewport: z,
    setViewportConstrained: M,
    getViewport: A,
    scaleTo: L,
    scaleBy: V,
    setScaleExtent: X,
    setTranslateExtent: Y,
    syncViewport: j,
    setClickDistance: J
  };
}
var _i;
(function(e) {
  e.Line = "line", e.Handle = "handle";
})(_i || (_i = {}));
const _R = ["top-left", "top-right", "bottom-left", "bottom-right"], SR = ["top", "right", "bottom", "left"];
function CR({ width: e, prevWidth: t, height: r, prevHeight: i, affectsX: s, affectsY: a }) {
  const c = e - t, u = r - i, p = [c > 0 ? 1 : c < 0 ? -1 : 0, u > 0 ? 1 : u < 0 ? -1 : 0];
  return c && s && (p[0] = p[0] * -1), u && a && (p[1] = p[1] * -1), p;
}
function yv(e) {
  const t = e.includes("right") || e.includes("left"), r = e.includes("bottom") || e.includes("top"), i = e.includes("left"), s = e.includes("top");
  return {
    isHorizontal: t,
    isVertical: r,
    affectsX: i,
    affectsY: s
  };
}
function So(e, t) {
  return Math.max(0, t - e);
}
function Co(e, t) {
  return Math.max(0, e - t);
}
function Ic(e, t, r) {
  return Math.max(0, t - e, e - r);
}
function vv(e, t) {
  return e ? !t : t;
}
function ER(e, t, r, i, s, a, c, u) {
  let { affectsX: p, affectsY: f } = t;
  const { isHorizontal: h, isVertical: g } = t, y = h && g, { xSnapped: v, ySnapped: b } = r, { minWidth: _, maxWidth: k, minHeight: C, maxHeight: N } = i, { x: E, y: M, width: z, height: j, aspectRatio: A } = e;
  let L = Math.floor(h ? v - e.pointerX : 0), V = Math.floor(g ? b - e.pointerY : 0);
  const X = z + (p ? -L : L), Y = j + (f ? -V : V), J = -a[0] * z, U = -a[1] * j;
  let R = Ic(X, _, k), H = Ic(Y, C, N);
  if (c) {
    let D = 0, $ = 0;
    p && L < 0 ? D = So(E + L + J, c[0][0]) : !p && L > 0 && (D = Co(E + X + J, c[1][0])), f && V < 0 ? $ = So(M + V + U, c[0][1]) : !f && V > 0 && ($ = Co(M + Y + U, c[1][1])), R = Math.max(R, D), H = Math.max(H, $);
  }
  if (u) {
    let D = 0, $ = 0;
    p && L > 0 ? D = Co(E + L, u[0][0]) : !p && L < 0 && (D = So(E + X, u[1][0])), f && V > 0 ? $ = Co(M + V, u[0][1]) : !f && V < 0 && ($ = So(M + Y, u[1][1])), R = Math.max(R, D), H = Math.max(H, $);
  }
  if (s) {
    if (h) {
      const D = Ic(X / A, C, N) * A;
      if (R = Math.max(R, D), c) {
        let $ = 0;
        !p && !f || p && !f && y ? $ = Co(M + U + X / A, c[1][1]) * A : $ = So(M + U + (p ? L : -L) / A, c[0][1]) * A, R = Math.max(R, $);
      }
      if (u) {
        let $ = 0;
        !p && !f || p && !f && y ? $ = So(M + X / A, u[1][1]) * A : $ = Co(M + (p ? L : -L) / A, u[0][1]) * A, R = Math.max(R, $);
      }
    }
    if (g) {
      const D = Ic(Y * A, _, k) / A;
      if (H = Math.max(H, D), c) {
        let $ = 0;
        !p && !f || f && !p && y ? $ = Co(E + Y * A + J, c[1][0]) / A : $ = So(E + (f ? V : -V) * A + J, c[0][0]) / A, H = Math.max(H, $);
      }
      if (u) {
        let $ = 0;
        !p && !f || f && !p && y ? $ = So(E + Y * A, u[1][0]) / A : $ = Co(E + (f ? V : -V) * A, u[0][0]) / A, H = Math.max(H, $);
      }
    }
  }
  V = V + (V < 0 ? H : -H), L = L + (L < 0 ? R : -R), s && (y ? X > Y * A ? V = (vv(p, f) ? -L : L) / A : L = (vv(p, f) ? -V : V) * A : h ? (V = L / A, f = p) : (L = V * A, p = f));
  const F = p ? E + L : E, W = f ? M + V : M;
  return {
    width: z + (p ? -L : L),
    height: j + (f ? -V : V),
    x: a[0] * L * (p ? -1 : 1) + F,
    y: a[1] * V * (f ? -1 : 1) + W
  };
}
const P2 = { width: 0, height: 0, x: 0, y: 0 }, MR = {
  ...P2,
  pointerX: 0,
  pointerY: 0,
  aspectRatio: 1
};
function NR(e, t, r) {
  const i = t.position.x + e.position.x, s = t.position.y + e.position.y, a = e.measured.width ?? 0, c = e.measured.height ?? 0, u = r[0] * a, p = r[1] * c;
  return [
    [i - u, s - p],
    [i + a - u, s + c - p]
  ];
}
function PR({ domNode: e, nodeId: t, getStoreItems: r, onChange: i, onEnd: s }) {
  const a = bn(e);
  let c = {
    controlDirection: yv("bottom-right"),
    boundaries: {
      minWidth: 0,
      minHeight: 0,
      maxWidth: Number.MAX_VALUE,
      maxHeight: Number.MAX_VALUE
    },
    resizeDirection: void 0,
    keepAspectRatio: !1
  };
  function u({ controlPosition: f, boundaries: h, keepAspectRatio: g, resizeDirection: y, onResizeStart: v, onResize: b, onResizeEnd: _, shouldResize: k }) {
    let C = { ...P2 }, N = { ...MR };
    c = {
      boundaries: h,
      resizeDirection: y,
      keepAspectRatio: g,
      controlDirection: yv(f)
    };
    let E, M = null, z = [], j, A, L;
    const V = Pb().on("start", (X) => {
      const { nodeLookup: Y, transform: J, snapGrid: U, snapToGrid: R, nodeOrigin: H, paneDomNode: F } = r();
      if (E = Y.get(t), !E)
        return;
      M = (F == null ? void 0 : F.getBoundingClientRect()) ?? null;
      const { xSnapped: W, ySnapped: D } = Oa(X.sourceEvent, {
        transform: J,
        snapGrid: U,
        snapToGrid: R,
        containerBounds: M
      });
      C = {
        width: E.measured.width ?? 0,
        height: E.measured.height ?? 0,
        x: E.position.x ?? 0,
        y: E.position.y ?? 0
      }, N = {
        ...C,
        pointerX: W,
        pointerY: D,
        aspectRatio: C.width / C.height
      }, j = void 0, A = bi(E.extent) ? E.extent : void 0, E.parentId && (E.extent === "parent" || E.expandParent) && (j = Y.get(E.parentId)), j && E.extent === "parent" && (A = [
        [0, 0],
        [j.measured.width, j.measured.height]
      ]), z = [], L = void 0;
      for (const [$, O] of Y)
        if (O.parentId === t && (z.push({
          id: $,
          position: { ...O.position },
          extent: O.extent
        }), O.extent === "parent" || O.expandParent)) {
          const T = NR(O, E, O.origin ?? H);
          L ? L = [
            [Math.min(T[0][0], L[0][0]), Math.min(T[0][1], L[0][1])],
            [Math.max(T[1][0], L[1][0]), Math.max(T[1][1], L[1][1])]
          ] : L = T;
        }
      v == null || v(X, { ...C });
    }).on("drag", (X) => {
      const { transform: Y, snapGrid: J, snapToGrid: U, nodeOrigin: R } = r(), H = Oa(X.sourceEvent, {
        transform: Y,
        snapGrid: J,
        snapToGrid: U,
        containerBounds: M
      }), F = [];
      if (!E)
        return;
      const { x: W, y: D, width: $, height: O } = C, T = {}, I = E.origin ?? R, { width: Q, height: ne, x: te, y: ee } = ER(N, c.controlDirection, H, c.boundaries, c.keepAspectRatio, I, A, L), ue = Q !== $, q = ne !== O, ie = te !== W && ue, K = ee !== D && q;
      if (!ie && !K && !ue && !q)
        return;
      const ce = {
        prevValues: { ...C },
        startX: N.x,
        startY: N.y,
        childNodes: z.map((ye) => ({
          ...ye,
          position: { ...ye.position }
        }))
      };
      if ((ie || K || I[0] === 1 || I[1] === 1) && (T.x = ie ? te : C.x, T.y = K ? ee : C.y, C.x = T.x, C.y = T.y, z.length > 0)) {
        const ye = te - W, Pe = ee - D;
        for (const Ie of z)
          Ie.position = {
            x: Ie.position.x - ye + I[0] * (Q - $),
            y: Ie.position.y - Pe + I[1] * (ne - O)
          }, F.push(Ie);
      }
      if ((ue || q) && (T.width = ue && (!c.resizeDirection || c.resizeDirection === "horizontal") ? Q : C.width, T.height = q && (!c.resizeDirection || c.resizeDirection === "vertical") ? ne : C.height, C.width = T.width, C.height = T.height), j && E.expandParent) {
        const ye = I[0] * (T.width ?? 0);
        T.x && T.x < ye && (C.x = ye, N.x = N.x - (T.x - ye));
        const Pe = I[1] * (T.height ?? 0);
        T.y && T.y < Pe && (C.y = Pe, N.y = N.y - (T.y - Pe));
      }
      const ae = CR({
        width: C.width,
        prevWidth: $,
        height: C.height,
        prevHeight: O,
        affectsX: c.controlDirection.affectsX,
        affectsY: c.controlDirection.affectsY
      }), fe = { ...C, direction: ae };
      if ((k == null ? void 0 : k(X, fe)) === !1) {
        C = ce.prevValues, N.x = ce.startX, N.y = ce.startY, z.forEach((ye, Pe) => {
          ye.position = ce.childNodes[Pe].position;
        });
        return;
      }
      b == null || b(X, fe), i(T, F);
    }).on("end", (X) => {
      _ == null || _(X, { ...C }), s == null || s({ ...C });
    });
    a.call(V);
  }
  function p() {
    a.on(".drag", null);
  }
  return {
    update: u,
    destroy: p
  };
}
var gp = { exports: {} }, yp = {}, vp = { exports: {} }, xp = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xv;
function jR() {
  if (xv) return xp;
  xv = 1;
  var e = tl();
  function t(g, y) {
    return g === y && (g !== 0 || 1 / g === 1 / y) || g !== g && y !== y;
  }
  var r = typeof Object.is == "function" ? Object.is : t, i = e.useState, s = e.useEffect, a = e.useLayoutEffect, c = e.useDebugValue;
  function u(g, y) {
    var v = y(), b = i({ inst: { value: v, getSnapshot: y } }), _ = b[0].inst, k = b[1];
    return a(
      function() {
        _.value = v, _.getSnapshot = y, p(_) && k({ inst: _ });
      },
      [g, v, y]
    ), s(
      function() {
        return p(_) && k({ inst: _ }), g(function() {
          p(_) && k({ inst: _ });
        });
      },
      [g]
    ), c(v), v;
  }
  function p(g) {
    var y = g.getSnapshot;
    g = g.value;
    try {
      var v = y();
      return !r(g, v);
    } catch {
      return !0;
    }
  }
  function f(g, y) {
    return y();
  }
  var h = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? f : u;
  return xp.useSyncExternalStore = e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : h, xp;
}
var wv;
function RR() {
  return wv || (wv = 1, vp.exports = jR()), vp.exports;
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
var bv;
function IR() {
  if (bv) return yp;
  bv = 1;
  var e = tl(), t = RR();
  function r(f, h) {
    return f === h && (f !== 0 || 1 / f === 1 / h) || f !== f && h !== h;
  }
  var i = typeof Object.is == "function" ? Object.is : r, s = t.useSyncExternalStore, a = e.useRef, c = e.useEffect, u = e.useMemo, p = e.useDebugValue;
  return yp.useSyncExternalStoreWithSelector = function(f, h, g, y, v) {
    var b = a(null);
    if (b.current === null) {
      var _ = { hasValue: !1, value: null };
      b.current = _;
    } else _ = b.current;
    b = u(
      function() {
        function C(j) {
          if (!N) {
            if (N = !0, E = j, j = y(j), v !== void 0 && _.hasValue) {
              var A = _.value;
              if (v(A, j))
                return M = A;
            }
            return M = j;
          }
          if (A = M, i(E, j)) return A;
          var L = y(j);
          return v !== void 0 && v(A, L) ? (E = j, A) : (E = j, M = L);
        }
        var N = !1, E, M, z = g === void 0 ? null : g;
        return [
          function() {
            return C(h());
          },
          z === null ? void 0 : function() {
            return C(z());
          }
        ];
      },
      [h, g, y, v]
    );
    var k = s(f, b[0], b[1]);
    return c(
      function() {
        _.hasValue = !0, _.value = k;
      },
      [k]
    ), p(k), k;
  }, yp;
}
var kv;
function TR() {
  return kv || (kv = 1, gp.exports = IR()), gp.exports;
}
var DR = TR();
const zR = /* @__PURE__ */ Wx(DR), AR = {}, _v = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), i = (h, g) => {
    const y = typeof h == "function" ? h(t) : h;
    if (!Object.is(y, t)) {
      const v = t;
      t = g ?? (typeof y != "object" || y === null) ? y : Object.assign({}, t, y), r.forEach((b) => b(t, v));
    }
  }, s = () => t, p = { setState: i, getState: s, getInitialState: () => f, subscribe: (h) => (r.add(h), () => r.delete(h)), destroy: () => {
    (AR ? "production" : void 0) !== "production" && console.warn(
      "[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."
    ), r.clear();
  } }, f = t = e(i, s, p);
  return p;
}, OR = (e) => e ? _v(e) : _v, { useDebugValue: LR } = Yx, { useSyncExternalStoreWithSelector: $R } = zR, FR = (e) => e;
function j2(e, t = FR, r) {
  const i = $R(
    e.subscribe,
    e.getState,
    e.getServerState || e.getInitialState,
    t,
    r
  );
  return LR(i), i;
}
const Sv = (e, t) => {
  const r = OR(e), i = (s, a = t) => j2(r, s, a);
  return Object.assign(i, r), i;
}, HR = (e, t) => e ? Sv(e, t) : Sv;
function ut(e, t) {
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
var $s = Ux();
const Hu = w.createContext(null), VR = Hu.Provider, R2 = tr.error001("react");
function Be(e, t) {
  const r = w.useContext(Hu);
  if (r === null)
    throw new Error(R2);
  return j2(r, e, t);
}
function nt() {
  const e = w.useContext(Hu);
  if (e === null)
    throw new Error(R2);
  return w.useMemo(() => ({
    getState: e.getState,
    setState: e.setState,
    subscribe: e.subscribe
  }), [e]);
}
const Cv = { display: "none" }, BR = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  border: 0,
  padding: 0,
  overflow: "hidden",
  clip: "rect(0px, 0px, 0px, 0px)",
  clipPath: "inset(100%)"
}, I2 = "react-flow__node-desc", T2 = "react-flow__edge-desc", WR = "react-flow__aria-live", UR = (e) => e.ariaLiveMessage, YR = (e) => e.ariaLabelConfig;
function GR({ rfId: e }) {
  const t = Be(UR);
  return m.jsx("div", { id: `${WR}-${e}`, "aria-live": "assertive", "aria-atomic": "true", style: BR, children: t });
}
function XR({ rfId: e, disableKeyboardA11y: t }) {
  const r = Be(YR);
  return m.jsxs(m.Fragment, { children: [m.jsx("div", { id: `${I2}-${e}`, style: Cv, children: t ? r["node.a11yDescription.default"] : r["node.a11yDescription.keyboardDisabled"] }), m.jsx("div", { id: `${T2}-${e}`, style: Cv, children: r["edge.a11yDescription.default"] }), !t && m.jsx(GR, { rfId: e })] });
}
const Vu = w.forwardRef(({ position: e = "top-left", children: t, className: r, style: i, ...s }, a) => {
  const c = `${e}`.split("-");
  return m.jsx("div", { className: kt(["react-flow__panel", r, ...c]), style: i, ref: a, ...s, children: t });
});
Vu.displayName = "Panel";
const Ev = "https://reactflow.dev?utm_source=attribution";
function qR({ proOptions: e, position: t = "bottom-right" }) {
  return w.useEffect(() => {
  }, []), e != null && e.hideAttribution ? null : m.jsx(Vu, { position: t, className: "react-flow__attribution", "data-message": `Please only hide this attribution when you are subscribed to React Flow Pro: ${Ev}`, children: m.jsx("a", { href: Ev, target: "_blank", rel: "noopener noreferrer", "aria-label": "React Flow attribution", children: "React Flow" }) });
}
const KR = (e) => {
  const t = [], r = [];
  for (const [, i] of e.nodeLookup)
    i.selected && t.push(i.internals.userNode);
  for (const [, i] of e.edgeLookup)
    i.selected && r.push(i);
  return { selectedNodes: t, selectedEdges: r };
}, Tc = (e) => e.id;
function QR(e, t) {
  return ut(e.selectedNodes.map(Tc), t.selectedNodes.map(Tc)) && ut(e.selectedEdges.map(Tc), t.selectedEdges.map(Tc));
}
function ZR({ onSelectionChange: e }) {
  const t = nt(), { selectedNodes: r, selectedEdges: i } = Be(KR, QR);
  return w.useEffect(() => {
    const s = { nodes: r, edges: i };
    e == null || e(s), t.getState().onSelectionChangeHandlers.forEach((a) => a(s));
  }, [r, i, e]), null;
}
const JR = (e) => !!e.onSelectionChangeHandlers;
function e3({ onSelectionChange: e }) {
  const t = Be(JR);
  return e || t ? m.jsx(ZR, { onSelectionChange: e }) : null;
}
const D2 = [0, 0], t3 = { x: 0, y: 0, zoom: 1 }, n3 = [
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
], Mv = [...n3, "rfId"], r3 = (e) => ({
  setNodes: e.setNodes,
  setEdges: e.setEdges,
  setMinZoom: e.setMinZoom,
  setMaxZoom: e.setMaxZoom,
  setTranslateExtent: e.setTranslateExtent,
  setNodeExtent: e.setNodeExtent,
  reset: e.reset,
  setDefaultNodesAndEdges: e.setDefaultNodesAndEdges
}), Nv = {
  /*
   * these are values that are also passed directly to other components
   * than the StoreUpdater. We can reduce the number of setStore calls
   * by setting the same values here as prev fields.
   */
  translateExtent: Wa,
  nodeOrigin: D2,
  minZoom: 0.5,
  maxZoom: 2,
  elementsSelectable: !0,
  noPanClassName: "nopan",
  rfId: "1"
};
function o3(e) {
  const { setNodes: t, setEdges: r, setMinZoom: i, setMaxZoom: s, setTranslateExtent: a, setNodeExtent: c, reset: u, setDefaultNodesAndEdges: p } = Be(r3, ut), f = nt();
  w.useEffect(() => (p(e.defaultNodes, e.defaultEdges), () => {
    h.current = Nv, u();
  }), []);
  const h = w.useRef(Nv);
  return w.useEffect(
    () => {
      for (const g of Mv) {
        const y = e[g], v = h.current[g];
        y !== v && (typeof e[g] > "u" || (g === "nodes" ? t(y) : g === "edges" ? r(y) : g === "minZoom" ? i(y) : g === "maxZoom" ? s(y) : g === "translateExtent" ? a(y) : g === "nodeExtent" ? c(y) : g === "ariaLabelConfig" ? f.setState({ ariaLabelConfig: $j(y) }) : g === "fitView" ? f.setState({ fitViewQueued: y }) : g === "fitViewOptions" ? f.setState({ fitViewOptions: y }) : f.setState({ [g]: y })));
      }
      h.current = e;
    },
    // Only re-run the effect if one of the fields we track changes
    Mv.map((g) => e[g])
  ), null;
}
function Pv() {
  return typeof window > "u" || !window.matchMedia ? null : window.matchMedia("(prefers-color-scheme: dark)");
}
function i3(e) {
  var i;
  const [t, r] = w.useState(e === "system" ? null : e);
  return w.useEffect(() => {
    if (e !== "system") {
      r(e);
      return;
    }
    const s = Pv(), a = () => r(s != null && s.matches ? "dark" : "light");
    return a(), s == null || s.addEventListener("change", a), () => {
      s == null || s.removeEventListener("change", a);
    };
  }, [e]), t !== null ? t : (i = Pv()) != null && i.matches ? "dark" : "light";
}
const jv = typeof document < "u" ? document : null;
function Xa(e = null, t = { target: jv, actInsideInputWithModifier: !0 }) {
  const [r, i] = w.useState(!1), s = w.useRef(!1), a = w.useRef(/* @__PURE__ */ new Set([])), [c, u] = w.useMemo(() => {
    if (e !== null) {
      const f = (Array.isArray(e) ? e : [e]).filter((g) => typeof g == "string").map((g) => g.replace(/\+/g, `
`).replace(`

`, `
+`).split(`
`)), h = f.reduce((g, y) => g.concat(...y), []);
      return [f, h];
    }
    return [[], []];
  }, [e]);
  return w.useEffect(() => {
    const p = (t == null ? void 0 : t.target) ?? jv, f = (t == null ? void 0 : t.actInsideInputWithModifier) ?? !0;
    if (e !== null) {
      const h = (v) => {
        var k, C;
        if (s.current = v.ctrlKey || v.metaKey || v.shiftKey || v.altKey, (!s.current || s.current && !f) && h2(v))
          return !1;
        const _ = Iv(v.code, u);
        if (a.current.add(v[_]), Rv(c, a.current, !1)) {
          const N = ((C = (k = v.composedPath) == null ? void 0 : k.call(v)) == null ? void 0 : C[0]) || v.target, E = (N == null ? void 0 : N.nodeName) === "BUTTON" || (N == null ? void 0 : N.nodeName) === "A";
          t.preventDefault !== !1 && (s.current || !E) && v.preventDefault(), i(!0);
        }
      }, g = (v) => {
        const b = Iv(v.code, u);
        Rv(c, a.current, !0) ? (i(!1), a.current.clear()) : a.current.delete(v[b]), v.key === "Meta" && a.current.clear(), s.current = !1;
      }, y = () => {
        a.current.clear(), i(!1);
      };
      return p == null || p.addEventListener("keydown", h), p == null || p.addEventListener("keyup", g), window.addEventListener("blur", y), window.addEventListener("contextmenu", y), () => {
        p == null || p.removeEventListener("keydown", h), p == null || p.removeEventListener("keyup", g), window.removeEventListener("blur", y), window.removeEventListener("contextmenu", y);
      };
    }
  }, [e, i]), r;
}
function Rv(e, t, r) {
  return e.filter((i) => r || i.length === t.size).some((i) => i.every((s) => t.has(s)));
}
function Iv(e, t) {
  return t.includes(e) ? "code" : "key";
}
const s3 = () => {
  const e = nt();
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
      const { width: i, height: s, minZoom: a, maxZoom: c, panZoom: u } = e.getState(), p = Jh(t, i, s, a, c, (r == null ? void 0 : r.padding) ?? 0.1);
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
      }, h = r.snapGrid ?? s, g = r.snapToGrid ?? a;
      return al(f, i, g, h);
    },
    flowToScreenPosition: (t) => {
      const { transform: r, domNode: i } = e.getState();
      if (!i)
        return t;
      const { x: s, y: a } = i.getBoundingClientRect(), c = Ds(t, r);
      return {
        x: c.x + s,
        y: c.y + a
      };
    }
  }), []);
};
function z2(e, t) {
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
      a3(p, u);
    r.push(u);
  }
  return s.length && s.forEach((a) => {
    a.index !== void 0 ? r.splice(a.index, 0, { ...a.item }) : r.push({ ...a.item });
  }), r;
}
function a3(e, t) {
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
function A2(e, t) {
  return z2(e, t);
}
function O2(e, t) {
  return z2(e, t);
}
function ui(e, t) {
  return {
    id: e,
    type: "select",
    selected: t
  };
}
function vs(e, t = /* @__PURE__ */ new Set()) {
  const r = [];
  for (const [i, s] of e) {
    const a = t.has(i);
    !(s.selected === void 0 && !a) && s.selected !== a && r.push(ui(s.id, a));
  }
  return r;
}
function Tv({ items: e = [], lookup: t }) {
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
function Dv(e) {
  return {
    id: e.id,
    type: "remove"
  };
}
const l3 = c2();
function L2(e, t, r = {}) {
  return Uj(e, t, {
    ...r,
    onError: r.onError ?? l3
  });
}
const zv = (e) => jj(e), c3 = (e) => o2(e);
function $2(e) {
  return w.forwardRef(e);
}
const F2 = typeof window < "u" ? w.useLayoutEffect : w.useEffect;
function Av(e) {
  const [t, r] = w.useState(BigInt(0)), [i] = w.useState(() => u3(() => r((s) => s + BigInt(1))));
  return F2(() => {
    const s = i.get();
    s.length && (e(s), i.reset());
  }, [t]), i;
}
function u3(e) {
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
const H2 = w.createContext(null);
function d3({ children: e }) {
  const t = nt(), r = w.useCallback((u) => {
    const { nodes: p = [], setNodes: f, hasDefaultNodes: h, onNodesChange: g, nodeLookup: y, fitViewQueued: v, onNodesChangeMiddlewareMap: b } = t.getState();
    let _ = p;
    for (const C of u)
      _ = typeof C == "function" ? C(_) : C;
    let k = Tv({
      items: _,
      lookup: y
    });
    for (const C of b.values())
      k = C(k);
    h && f(_), k.length > 0 ? g == null || g(k) : v && window.requestAnimationFrame(() => {
      const { fitViewQueued: C, nodes: N, setNodes: E } = t.getState();
      C && E(N);
    });
  }, []), i = Av(r), s = w.useCallback((u) => {
    const { edges: p = [], setEdges: f, hasDefaultEdges: h, onEdgesChange: g, edgeLookup: y } = t.getState();
    let v = p;
    for (const b of u)
      v = typeof b == "function" ? b(v) : b;
    h ? f(v) : g && g(Tv({
      items: v,
      lookup: y
    }));
  }, []), a = Av(s), c = w.useMemo(() => ({ nodeQueue: i, edgeQueue: a }), []);
  return m.jsx(H2.Provider, { value: c, children: e });
}
function f3() {
  const e = w.useContext(H2);
  if (!e)
    throw new Error("useBatchContext must be used within a BatchProvider");
  return e;
}
const p3 = (e) => !!e.panZoom;
function Ao() {
  const e = s3(), t = nt(), r = f3(), i = Be(p3), s = w.useMemo(() => {
    const a = (g) => t.getState().nodeLookup.get(g), c = (g) => {
      r.nodeQueue.push(g);
    }, u = (g) => {
      r.edgeQueue.push(g);
    }, p = (g) => {
      var C, N;
      const { nodeLookup: y, nodeOrigin: v } = t.getState(), b = zv(g) ? g : y.get(g.id), _ = b.parentId ? d2(b.position, b.measured, b.parentId, y, v) : b.position, k = {
        ...b,
        position: _,
        width: ((C = b.measured) == null ? void 0 : C.width) ?? b.width,
        height: ((N = b.measured) == null ? void 0 : N.height) ?? b.height
      };
      return Ya(k, b.parentId ? void 0 : v);
    }, f = (g, y, v = { replace: !1 }) => {
      c((b) => b.map((_) => {
        if (_.id === g) {
          const k = typeof y == "function" ? y(_) : y;
          return v.replace && zv(k) ? k : { ..._, ...k };
        }
        return _;
      }));
    }, h = (g, y, v = { replace: !1 }) => {
      u((b) => b.map((_) => {
        if (_.id === g) {
          const k = typeof y == "function" ? y(_) : y;
          return v.replace && c3(k) ? k : { ..._, ...k };
        }
        return _;
      }));
    };
    return {
      getNodes: () => t.getState().nodes.map((g) => ({ ...g })),
      getNode: (g) => {
        var y;
        return (y = a(g)) == null ? void 0 : y.internals.userNode;
      },
      getInternalNode: a,
      getEdges: () => {
        const { edges: g = [] } = t.getState();
        return g.map((y) => ({ ...y }));
      },
      getEdge: (g) => t.getState().edgeLookup.get(g),
      setNodes: c,
      setEdges: u,
      addNodes: (g) => {
        const y = Array.isArray(g) ? g : [g];
        r.nodeQueue.push((v) => [...v, ...y]);
      },
      addEdges: (g) => {
        const y = Array.isArray(g) ? g : [g];
        r.edgeQueue.push((v) => [...v, ...y]);
      },
      toObject: () => {
        const { nodes: g = [], edges: y = [], transform: v } = t.getState(), [b, _, k] = v;
        return {
          nodes: g.map((C) => ({ ...C })),
          edges: y.map((C) => ({ ...C })),
          viewport: {
            x: b,
            y: _,
            zoom: k
          }
        };
      },
      deleteElements: async ({ nodes: g = [], edges: y = [] }) => {
        const { nodes: v, edges: b, onNodesDelete: _, onEdgesDelete: k, triggerNodeChanges: C, triggerEdgeChanges: N, onDelete: E, onBeforeDelete: M } = t.getState(), { nodes: z, edges: j } = await zj({
          nodesToRemove: g,
          edgesToRemove: y,
          nodes: v,
          edges: b,
          onBeforeDelete: M
        }), A = j.length > 0, L = z.length > 0;
        if (A) {
          const V = j.map(Dv);
          k == null || k(j), N(V);
        }
        if (L) {
          const V = z.map(Dv);
          _ == null || _(z), C(V);
        }
        return (L || A) && (E == null || E({ nodes: z, edges: j })), { deletedNodes: z, deletedEdges: j };
      },
      /**
       * Partial is defined as "the 2 nodes/areas are intersecting partially".
       * If a is contained in b or b is contained in a, they are both
       * considered fully intersecting.
       */
      getIntersectingNodes: (g, y = !0, v) => {
        const b = sv(g), _ = b ? g : p(g), k = v !== void 0;
        if (!_)
          return [];
        const { nodeOrigin: C } = t.getState();
        return (v || t.getState().nodes).filter((N) => {
          const E = t.getState().nodeLookup.get(N.id);
          if (E && !b && (N.id === g.id || !E.internals.positionAbsolute))
            return !1;
          const M = Ya(k ? N : E, C), z = vu(M, _);
          return y && z > 0 || z >= M.width * M.height || z >= _.width * _.height;
        });
      },
      isNodeIntersecting: (g, y, v = !0) => {
        const _ = sv(g) ? g : p(g);
        if (!_)
          return !1;
        const k = vu(_, y);
        return v && k > 0 || k >= y.width * y.height || k >= _.width * _.height;
      },
      updateNode: f,
      updateNodeData: (g, y, v = { replace: !1 }) => {
        f(g, (b) => {
          const _ = typeof y == "function" ? y(b) : y;
          return v.replace ? { ...b, data: _ } : { ...b, data: { ...b.data, ..._ } };
        }, v);
      },
      updateEdge: h,
      updateEdgeData: (g, y, v = { replace: !1 }) => {
        h(g, (b) => {
          const _ = typeof y == "function" ? y(b) : y;
          return v.replace ? { ...b, data: _ } : { ...b, data: { ...b.data, ..._ } };
        }, v);
      },
      getNodesBounds: (g) => {
        const { nodeLookup: y, nodeOrigin: v } = t.getState();
        return Rj(g, { nodeLookup: y, nodeOrigin: v });
      },
      getHandleConnections: ({ type: g, id: y, nodeId: v }) => {
        var b;
        return Array.from(((b = t.getState().connectionLookup.get(`${v}-${g}${y ? `-${y}` : ""}`)) == null ? void 0 : b.values()) ?? []);
      },
      getNodeConnections: ({ type: g, handleId: y, nodeId: v }) => {
        var b;
        return Array.from(((b = t.getState().connectionLookup.get(`${v}${g ? y ? `-${g}-${y}` : `-${g}` : ""}`)) == null ? void 0 : b.values()) ?? []);
      },
      fitView: async (g) => {
        const y = t.getState().fitViewResolver ?? Lj();
        return t.setState({ fitViewQueued: !0, fitViewOptions: g, fitViewResolver: y }), r.nodeQueue.push((v) => [...v]), y.promise;
      }
    };
  }, []);
  return w.useMemo(() => ({
    ...s,
    ...e,
    viewportInitialized: i
  }), [i]);
}
const Ov = (e) => e.selected, h3 = typeof window < "u" ? window : void 0;
function m3({ deleteKeyCode: e, multiSelectionKeyCode: t }) {
  const r = nt(), { deleteElements: i } = Ao(), s = Xa(e, { actInsideInputWithModifier: !1 }), a = Xa(t, { target: h3 });
  w.useEffect(() => {
    if (s) {
      const { edges: c, nodes: u } = r.getState();
      i({ nodes: u.filter(Ov), edges: c.filter(Ov) }), r.setState({ nodesSelectionActive: !1 });
    }
  }, [s]), w.useEffect(() => {
    r.setState({ multiSelectionActive: a });
  }, [a]);
}
function g3(e) {
  const t = nt();
  w.useEffect(() => {
    const r = () => {
      var s, a, c, u;
      if (!e.current || !(((a = (s = e.current).checkVisibility) == null ? void 0 : a.call(s)) ?? !0))
        return !1;
      const i = em(e.current);
      (i.height === 0 || i.width === 0) && ((u = (c = t.getState()).onError) == null || u.call(c, "004", tr.error004())), t.setState({ width: i.width || 500, height: i.height || 500 });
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
const Bu = {
  position: "absolute",
  width: "100%",
  height: "100%",
  top: 0,
  left: 0
}, y3 = (e) => ({
  userSelectionActive: e.userSelectionActive,
  lib: e.lib,
  connectionInProgress: e.connection.inProgress
});
function v3({ onPaneContextMenu: e, zoomOnScroll: t = !0, zoomOnPinch: r = !0, panOnScroll: i = !1, panActivationKeyPressed: s, panOnScrollSpeed: a = 0.5, panOnScrollMode: c = mi.Free, zoomOnDoubleClick: u = !0, panOnDrag: p = !0, defaultViewport: f, translateExtent: h, minZoom: g, maxZoom: y, zoomActivationKeyCode: v, preventScrolling: b = !0, children: _, noWheelClassName: k, noPanClassName: C, onViewportChange: N, isControlledViewport: E, paneClickDistance: M, selectionOnDrag: z }) {
  const j = nt(), A = w.useRef(null), { userSelectionActive: L, lib: V, connectionInProgress: X } = Be(y3, ut), Y = Xa(v), J = w.useRef();
  g3(A);
  const U = w.useCallback((R) => {
    N == null || N({ x: R[0], y: R[1], zoom: R[2] }), E || j.setState({ transform: R });
  }, [N, E]);
  return w.useEffect(() => {
    if (A.current) {
      J.current = kR({
        domNode: A.current,
        minZoom: g,
        maxZoom: y,
        translateExtent: h,
        viewport: f,
        onDraggingChange: (W) => j.setState((D) => D.paneDragging === W ? D : { paneDragging: W }),
        onPanZoomStart: (W, D) => {
          const { onViewportChangeStart: $, onMoveStart: O } = j.getState();
          O == null || O(W, D), $ == null || $(D);
        },
        onPanZoom: (W, D) => {
          const { onViewportChange: $, onMove: O } = j.getState();
          O == null || O(W, D), $ == null || $(D);
        },
        onPanZoomEnd: (W, D) => {
          const { onViewportChangeEnd: $, onMoveEnd: O } = j.getState();
          O == null || O(W, D), $ == null || $(D);
        }
      });
      const { x: R, y: H, zoom: F } = J.current.getViewport();
      return j.setState({
        panZoom: J.current,
        transform: [R, H, F],
        domNode: A.current.closest(".react-flow")
      }), () => {
        var W;
        (W = J.current) == null || W.destroy();
      };
    }
  }, []), w.useEffect(() => {
    var R;
    (R = J.current) == null || R.update({
      onPaneContextMenu: e,
      zoomOnScroll: t,
      zoomOnPinch: r,
      panOnScroll: i,
      panActivationKeyPressed: s,
      panOnScrollSpeed: a,
      panOnScrollMode: c,
      zoomOnDoubleClick: u,
      panOnDrag: p,
      zoomActivationKeyPressed: Y,
      preventScrolling: b,
      noPanClassName: C,
      userSelectionActive: L,
      noWheelClassName: k,
      lib: V,
      onTransformChange: U,
      connectionInProgress: X,
      selectionOnDrag: z,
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
    Y,
    b,
    C,
    L,
    k,
    V,
    U,
    X,
    z,
    M
  ]), m.jsx("div", { className: "react-flow__renderer", ref: A, style: Bu, children: _ });
}
const x3 = (e) => ({
  userSelectionActive: e.userSelectionActive,
  userSelectionRect: e.userSelectionRect
});
function w3() {
  const { userSelectionActive: e, userSelectionRect: t } = Be(x3, ut);
  return e && t ? m.jsx("div", { className: "react-flow__selection react-flow__container", style: {
    width: t.width,
    height: t.height,
    transform: `translate(${t.x}px, ${t.y}px)`
  } }) : null;
}
const wp = (e, t) => (r) => {
  r.target === t.current && (e == null || e(r));
}, b3 = (e) => ({
  userSelectionActive: e.userSelectionActive,
  elementsSelectable: e.elementsSelectable,
  dragging: e.paneDragging,
  panBy: e.panBy,
  autoPanSpeed: e.autoPanSpeed
});
function k3({ isSelecting: e, selectionKeyPressed: t, selectionMode: r = Ua.Full, panOnDrag: i, autoPanOnSelection: s, paneClickDistance: a, selectionOnDrag: c, onSelectionStart: u, onSelectionEnd: p, onPaneClick: f, onPaneContextMenu: h, onPaneScroll: g, onPaneMouseEnter: y, onPaneMouseMove: v, onPaneMouseLeave: b, children: _ }) {
  const k = w.useRef(0), C = nt(), { userSelectionActive: N, elementsSelectable: E, dragging: M, panBy: z, autoPanSpeed: j } = Be(b3, ut), A = E && (e || N), L = w.useRef(null), V = w.useRef(), X = w.useRef(/* @__PURE__ */ new Set()), Y = w.useRef(/* @__PURE__ */ new Set()), J = w.useRef(!1), U = w.useRef(!1), R = w.useRef({ x: 0, y: 0 }), H = w.useRef(!1), F = (q) => {
    if (U.current || J.current || C.getState().connection.inProgress) {
      U.current = !1, J.current = !1;
      return;
    }
    const { connectionClickStartHandle: ie, connection: K, onClickConnectEnd: ce, resetSelectedElements: ae } = C.getState();
    if (ie) {
      const fe = structuredClone(K);
      delete fe.inProgress, fe.toPosition = fe.toHandle ? fe.toHandle.position : null, ce == null || ce(q.nativeEvent, fe), C.setState({ connectionClickStartHandle: null });
    }
    f == null || f(q), ae(), C.setState({ nodesSelectionActive: !1 });
  }, W = (q) => {
    if (Array.isArray(i) && (i != null && i.includes(2))) {
      q.preventDefault();
      return;
    }
    h == null || h(q);
  }, D = g ? (q) => g(q) : void 0, $ = (q) => {
    U.current && (q.stopPropagation(), U.current = !1);
  }, O = (q) => {
    var Ie, Ze;
    if (q.pointerType === "touch" && i !== !1 && !t)
      return;
    const { domNode: ie, transform: K } = C.getState();
    if (V.current = ie == null ? void 0 : ie.getBoundingClientRect(), !V.current)
      return;
    const ce = q.target === L.current;
    if (!ce && !!q.target.closest(".nokey") || !e || !(c && ce || t) || q.button !== 0 || !q.isPrimary)
      return;
    (Ze = (Ie = q.target) == null ? void 0 : Ie.setPointerCapture) == null || Ze.call(Ie, q.pointerId), U.current = !1;
    const { x: le, y: ye } = Jn(q.nativeEvent, V.current), Pe = al({ x: le, y: ye }, K);
    C.setState({
      userSelectionRect: {
        width: 0,
        height: 0,
        startX: Pe.x,
        startY: Pe.y,
        x: le,
        y: ye
      }
    }), ce || (q.stopPropagation(), q.preventDefault());
  };
  function T(q, ie) {
    const { userSelectionRect: K } = C.getState();
    if (!K)
      return;
    const { transform: ce, nodeLookup: ae, edgeLookup: fe, connectionLookup: le, triggerNodeChanges: ye, triggerEdgeChanges: Pe, defaultEdgeOptions: Ie } = C.getState(), Ze = { x: K.startX, y: K.startY }, { x: qe, y: rt } = Ds(Ze, ce), et = {
      startX: Ze.x,
      startY: Ze.y,
      x: q < qe ? q : qe,
      y: ie < rt ? ie : rt,
      width: Math.abs(q - qe),
      height: Math.abs(ie - rt)
    }, pt = X.current, dn = Y.current;
    X.current = new Set(Qh(ae, et, ce, r === Ua.Partial, !0).map((Wt) => Wt.id)), Y.current = /* @__PURE__ */ new Set();
    const en = (Ie == null ? void 0 : Ie.selectable) ?? !0;
    for (const Wt of X.current) {
      const vt = le.get(Wt);
      if (vt)
        for (const { edgeId: Qt } of vt.values()) {
          const tn = fe.get(Qt);
          tn && (tn.selectable ?? en) && Y.current.add(Qt);
        }
    }
    if (!av(pt, X.current)) {
      const Wt = vs(ae, X.current);
      ye(Wt);
    }
    if (!av(dn, Y.current)) {
      const Wt = vs(fe, Y.current);
      Pe(Wt);
    }
    C.setState({
      userSelectionRect: et,
      userSelectionActive: !0,
      nodesSelectionActive: !1
    });
  }
  function I() {
    if (!s || !V.current)
      return;
    const [q, ie] = Zh(R.current, V.current, j);
    z({ x: q, y: ie }).then((K) => {
      if (!U.current || !K) {
        k.current = requestAnimationFrame(I);
        return;
      }
      const { x: ce, y: ae } = R.current;
      T(ce, ae), k.current = requestAnimationFrame(I);
    });
  }
  const Q = () => {
    cancelAnimationFrame(k.current), k.current = 0, H.current = !1;
  };
  w.useEffect(() => () => Q(), []);
  const ne = (q) => {
    const { userSelectionRect: ie, transform: K, resetSelectedElements: ce } = C.getState();
    if (!V.current || !ie)
      return;
    const { x: ae, y: fe } = Jn(q.nativeEvent, V.current);
    R.current = { x: ae, y: fe };
    const le = Ds({ x: ie.startX, y: ie.startY }, K);
    if (!U.current) {
      const ye = t ? 0 : a;
      if (Math.hypot(ae - le.x, fe - le.y) <= ye)
        return;
      ce(), u == null || u(q);
    }
    U.current = !0, H.current || (I(), H.current = !0), T(ae, fe);
  }, te = (q) => {
    var ie, K;
    if (!A) {
      q.target === L.current && C.getState().connection.inProgress && (J.current = !0);
      return;
    }
    q.button === 0 && ((K = (ie = q.target) == null ? void 0 : ie.releasePointerCapture) == null || K.call(ie, q.pointerId), !N && q.target === L.current && C.getState().userSelectionRect && (F == null || F(q)), C.setState({
      userSelectionActive: !1,
      userSelectionRect: null
    }), U.current && (p == null || p(q), C.setState({
      nodesSelectionActive: X.current.size > 0
    })), Q());
  }, ee = (q) => {
    var ie, K;
    (K = (ie = q.target) == null ? void 0 : ie.releasePointerCapture) == null || K.call(ie, q.pointerId), Q();
  }, ue = i === !0 || Array.isArray(i) && i.includes(0);
  return m.jsxs("div", { className: kt(["react-flow__pane", { draggable: ue, dragging: M, selection: e }]), onClick: A ? void 0 : wp(F, L), onContextMenu: wp(W, L), onWheel: wp(D, L), onPointerEnter: A ? void 0 : y, onPointerMove: A ? ne : v, onPointerUp: te, onPointerCancel: A ? ee : void 0, onPointerDownCapture: A ? O : void 0, onClickCapture: A ? $ : void 0, onPointerLeave: b, ref: L, style: Bu, children: [_, m.jsx(w3, {})] });
}
function oh({ id: e, store: t, unselect: r = !1, nodeRef: i }) {
  const { addSelectedNodes: s, unselectNodesAndEdges: a, multiSelectionActive: c, nodeLookup: u, onError: p } = t.getState(), f = u.get(e);
  if (!f) {
    p == null || p("012", tr.error012(e));
    return;
  }
  t.setState({ nodesSelectionActive: !1 }), f.selected ? (r || f.selected && c) && (a({ nodes: [f], edges: [] }), requestAnimationFrame(() => {
    var h;
    return (h = i == null ? void 0 : i.current) == null ? void 0 : h.blur();
  })) : s([e]);
}
function V2({ nodeRef: e, disabled: t = !1, noDragClassName: r, handleSelector: i, nodeId: s, isSelectable: a, nodeClickDistance: c }) {
  const u = nt(), [p, f] = w.useState(!1), h = w.useRef();
  return w.useEffect(() => {
    if (!t)
      return h.current = lR({
        getStoreItems: () => u.getState(),
        onNodeMouseDown: (g) => {
          oh({
            id: g,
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
        var g;
        (g = h.current) == null || g.destroy(), h.current = void 0;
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
const _3 = (e) => (t) => t.selected && (t.draggable || e && typeof t.draggable > "u");
function B2() {
  const e = nt();
  return w.useCallback((r) => {
    const { nodeExtent: i, snapToGrid: s, snapGrid: a, nodesDraggable: c, onError: u, updateNodePositions: p, nodeLookup: f, nodeOrigin: h } = e.getState(), g = /* @__PURE__ */ new Map(), y = _3(c), v = s ? a[0] : 5, b = s ? a[1] : 5, _ = r.direction.x * v * r.factor, k = r.direction.y * b * r.factor;
    for (const [, C] of f) {
      if (!y(C))
        continue;
      let N = {
        x: C.internals.positionAbsolute.x + _,
        y: C.internals.positionAbsolute.y + k
      };
      s && (N = sl(N, a));
      const { position: E, positionAbsolute: M } = i2({
        nodeId: C.id,
        nextPosition: N,
        nodeLookup: f,
        nodeExtent: i,
        nodeOrigin: h,
        onError: u
      });
      C.position = E, C.internals.positionAbsolute = M, g.set(C.id, C);
    }
    p(g);
  }, []);
}
const am = w.createContext(null), S3 = am.Provider;
am.Consumer;
const W2 = () => w.useContext(am), C3 = (e) => ({
  connectOnClick: e.connectOnClick,
  noPanClassName: e.noPanClassName,
  rfId: e.rfId
}), U2 = w.createContext(null);
function E3({ children: e }) {
  const t = Be(C3, ut);
  return m.jsx(U2.Provider, { value: t, children: e });
}
function M3() {
  const e = w.useContext(U2);
  if (!e)
    throw new Error("useHandleConfig must be used within a HandleConfigProvider");
  return e;
}
const N3 = {
  connectingFrom: !1,
  connectingTo: !1,
  clickConnecting: !1,
  isPossibleEndHandle: !0,
  connectionInProcess: !1,
  clickConnectionInProcess: !1,
  valid: !1
}, P3 = (e, t, r) => (i) => {
  const { connectionClickStartHandle: s, connectionMode: a, connection: c } = i, { fromHandle: u, toHandle: p, isValid: f } = c;
  if (!u && !s)
    return N3;
  const h = (p == null ? void 0 : p.nodeId) === e && (p == null ? void 0 : p.id) === t && (p == null ? void 0 : p.type) === r;
  return {
    connectingFrom: (u == null ? void 0 : u.nodeId) === e && (u == null ? void 0 : u.id) === t && (u == null ? void 0 : u.type) === r,
    connectingTo: h,
    clickConnecting: (s == null ? void 0 : s.nodeId) === e && (s == null ? void 0 : s.id) === t && (s == null ? void 0 : s.type) === r,
    isPossibleEndHandle: a === Is.Strict ? (u == null ? void 0 : u.type) !== r : e !== (u == null ? void 0 : u.nodeId) || t !== (u == null ? void 0 : u.id),
    connectionInProcess: !!u,
    clickConnectionInProcess: !!s,
    valid: h && f
  };
};
function j3({ type: e = "source", position: t = Re.Top, isValidConnection: r, isConnectable: i = !0, isConnectableStart: s = !0, isConnectableEnd: a = !0, id: c, onConnect: u, children: p, className: f, onMouseDown: h, onTouchStart: g, ...y }, v) {
  var H, F;
  const b = c || null, _ = e === "target", k = nt(), C = W2(), { connectOnClick: N, noPanClassName: E, rfId: M } = M3(), { connectingFrom: z, connectingTo: j, clickConnecting: A, isPossibleEndHandle: L, connectionInProcess: V, clickConnectionInProcess: X, valid: Y } = Be(P3(C, b, e), ut);
  C || (F = (H = k.getState()).onError) == null || F.call(H, "010", tr.error010());
  const J = (W) => {
    const { defaultEdgeOptions: D, onConnect: $, hasDefaultEdges: O } = k.getState(), T = {
      ...D,
      ...W
    };
    if (O) {
      const { edges: I, setEdges: Q, onError: ne } = k.getState();
      Q(L2(T, I, { onError: ne }));
    }
    $ == null || $(T), u == null || u(T);
  }, U = (W) => {
    if (!C)
      return;
    const D = m2(W.nativeEvent);
    if (s && (D && W.button === 0 || !D)) {
      const $ = k.getState();
      rh.onPointerDown(W.nativeEvent, {
        handleDomNode: W.currentTarget,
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
        onConnectEnd: (...O) => {
          var T, I;
          return (I = (T = k.getState()).onConnectEnd) == null ? void 0 : I.call(T, ...O);
        },
        updateConnection: $.updateConnection,
        onConnect: J,
        isValidConnection: r || ((...O) => {
          var T, I;
          return ((I = (T = k.getState()).isValidConnection) == null ? void 0 : I.call(T, ...O)) ?? !0;
        }),
        getTransform: () => k.getState().transform,
        getFromHandle: () => k.getState().connection.fromHandle,
        autoPanSpeed: $.autoPanSpeed,
        dragThreshold: $.connectionDragThreshold
      });
    }
    D ? h == null || h(W) : g == null || g(W);
  }, R = (W) => {
    const { onClickConnectStart: D, onClickConnectEnd: $, connectionClickStartHandle: O, connectionMode: T, isValidConnection: I, lib: Q, rfId: ne, nodeLookup: te, connection: ee } = k.getState();
    if (!C || !O && !s)
      return;
    if (!O) {
      D == null || D(W.nativeEvent, { nodeId: C, handleId: b, handleType: e }), k.setState({ connectionClickStartHandle: { nodeId: C, type: e, id: b } });
      return;
    }
    const ue = p2(W.target), q = r || I, { connection: ie, isValid: K } = rh.isValid(W.nativeEvent, {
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
      flowId: ne,
      doc: ue,
      lib: Q,
      nodeLookup: te
    });
    K && ie && J(ie);
    const ce = structuredClone(ee);
    delete ce.inProgress, ce.toPosition = ce.toHandle ? ce.toHandle.position : null, $ == null || $(W, ce), k.setState({ connectionClickStartHandle: null });
  };
  return m.jsx("div", { "data-handleid": b, "data-nodeid": C, "data-handlepos": t, "data-id": `${M}-${C}-${b}-${e}`, className: kt([
    "react-flow__handle",
    `react-flow__handle-${t}`,
    "nodrag",
    E,
    f,
    {
      source: !_,
      target: _,
      connectable: i,
      connectablestart: s,
      connectableend: a,
      clickconnecting: A,
      connectingfrom: z,
      connectingto: j,
      valid: Y,
      /*
       * shows where you can start a connection from
       * and where you can end it while connecting
       */
      connectionindicator: i && (!V || L) && (V || X ? a : s)
    }
  ]), onMouseDown: U, onTouchStart: U, onClick: N ? R : void 0, ref: v, ...y, children: p });
}
const qa = w.memo($2(j3));
function R3({ data: e, isConnectable: t, sourcePosition: r = Re.Bottom }) {
  return m.jsxs(m.Fragment, { children: [e == null ? void 0 : e.label, m.jsx(qa, { type: "source", position: r, isConnectable: t })] });
}
function I3({ data: e, isConnectable: t, targetPosition: r = Re.Top, sourcePosition: i = Re.Bottom }) {
  return m.jsxs(m.Fragment, { children: [m.jsx(qa, { type: "target", position: r, isConnectable: t }), e == null ? void 0 : e.label, m.jsx(qa, { type: "source", position: i, isConnectable: t })] });
}
function T3() {
  return null;
}
function D3({ data: e, isConnectable: t, targetPosition: r = Re.Top }) {
  return m.jsxs(m.Fragment, { children: [m.jsx(qa, { type: "target", position: r, isConnectable: t }), e == null ? void 0 : e.label] });
}
const xu = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
}, Lv = {
  input: R3,
  default: I3,
  output: D3,
  group: T3
};
function z3(e) {
  var t, r, i, s;
  return e.internals.handleBounds === void 0 ? {
    width: e.width ?? e.initialWidth ?? ((t = e.style) == null ? void 0 : t.width),
    height: e.height ?? e.initialHeight ?? ((r = e.style) == null ? void 0 : r.height)
  } : {
    width: e.width ?? ((i = e.style) == null ? void 0 : i.width),
    height: e.height ?? ((s = e.style) == null ? void 0 : s.height)
  };
}
const A3 = (e) => {
  const { width: t, height: r, x: i, y: s } = il(e.nodeLookup, {
    filter: (a) => !!a.selected
  });
  return {
    width: Zn(t) ? t : null,
    height: Zn(r) ? r : null,
    userSelectionActive: e.userSelectionActive,
    transformString: `translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${i}px,${s}px)`
  };
};
function O3({ onSelectionContextMenu: e, noPanClassName: t, disableKeyboardA11y: r }) {
  const i = nt(), { width: s, height: a, transformString: c, userSelectionActive: u } = Be(A3, ut), p = B2(), f = w.useRef(null);
  w.useEffect(() => {
    var v;
    r || (v = f.current) == null || v.focus({
      preventScroll: !0
    });
  }, [r]);
  const h = !u && s !== null && a !== null;
  if (V2({
    nodeRef: f,
    disabled: !h
  }), !h)
    return null;
  const g = e ? (v) => {
    const b = i.getState().nodes.filter((_) => _.selected);
    e(v, b);
  } : void 0, y = (v) => {
    Object.prototype.hasOwnProperty.call(xu, v.key) && (v.preventDefault(), p({
      direction: xu[v.key],
      factor: v.shiftKey ? 4 : 1
    }));
  };
  return m.jsx("div", { className: kt(["react-flow__nodesselection", "react-flow__container", t]), style: {
    transform: c
  }, children: m.jsx("div", { ref: f, className: "react-flow__nodesselection-rect", onContextMenu: g, tabIndex: r ? void 0 : -1, onKeyDown: r ? void 0 : y, style: {
    width: s,
    height: a
  } }) });
}
const $v = typeof window < "u" ? window : void 0, L3 = (e) => ({ nodesSelectionActive: e.nodesSelectionActive, userSelectionActive: e.userSelectionActive });
function Y2({ children: e, onPaneClick: t, onPaneMouseEnter: r, onPaneMouseMove: i, onPaneMouseLeave: s, onPaneContextMenu: a, onPaneScroll: c, paneClickDistance: u, deleteKeyCode: p, selectionKeyCode: f, selectionOnDrag: h, selectionMode: g, onSelectionStart: y, onSelectionEnd: v, multiSelectionKeyCode: b, panActivationKeyCode: _, zoomActivationKeyCode: k, elementsSelectable: C, zoomOnScroll: N, zoomOnPinch: E, panOnScroll: M, panOnScrollSpeed: z, panOnScrollMode: j, zoomOnDoubleClick: A, panOnDrag: L, autoPanOnSelection: V, defaultViewport: X, translateExtent: Y, minZoom: J, maxZoom: U, preventScrolling: R, onSelectionContextMenu: H, noWheelClassName: F, noPanClassName: W, disableKeyboardA11y: D, onViewportChange: $, isControlledViewport: O }) {
  const { nodesSelectionActive: T, userSelectionActive: I } = Be(L3, ut), Q = Xa(f, { target: $v }), ne = Xa(_, { target: $v }), te = ne || L, ee = ne || M, ue = h && te !== !0, q = Q || I || ue;
  return m3({ deleteKeyCode: p, multiSelectionKeyCode: b }), m.jsx(v3, { onPaneContextMenu: a, elementsSelectable: C, zoomOnScroll: N, zoomOnPinch: E, panOnScroll: ee, panActivationKeyPressed: ne, panOnScrollSpeed: z, panOnScrollMode: j, zoomOnDoubleClick: A, panOnDrag: !Q && te, defaultViewport: X, translateExtent: Y, minZoom: J, maxZoom: U, zoomActivationKeyCode: k, preventScrolling: R, noWheelClassName: F, noPanClassName: W, onViewportChange: $, isControlledViewport: O, paneClickDistance: u, selectionOnDrag: ue, children: m.jsxs(k3, { onSelectionStart: y, onSelectionEnd: v, onPaneClick: t, onPaneMouseEnter: r, onPaneMouseMove: i, onPaneMouseLeave: s, onPaneContextMenu: a, onPaneScroll: c, panOnDrag: te, autoPanOnSelection: V, isSelecting: !!q, selectionMode: g, selectionKeyPressed: Q, paneClickDistance: u, selectionOnDrag: ue, children: [e, T && m.jsx(O3, { onSelectionContextMenu: H, noPanClassName: W, disableKeyboardA11y: D })] }) });
}
Y2.displayName = "FlowRenderer";
const $3 = w.memo(Y2), F3 = (e) => (t) => e ? Qh(t.nodeLookup, { x: 0, y: 0, width: t.width, height: t.height }, t.transform, !0).map((r) => r.id) : Array.from(t.nodeLookup.keys());
function H3(e) {
  return Be(w.useCallback(F3(e), [e]), ut);
}
const V3 = (e) => e.updateNodeInternals;
function B3() {
  const e = Be(V3), [t] = w.useState(() => typeof ResizeObserver > "u" ? null : new ResizeObserver((r) => {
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
function W3({ node: e, nodeType: t, hasDimensions: r, resizeObserver: i }) {
  const s = nt(), a = w.useRef(null), c = w.useRef(null), u = w.useRef(e.sourcePosition), p = w.useRef(e.targetPosition), f = w.useRef(t), h = r && !!e.internals.handleBounds;
  return w.useEffect(() => {
    a.current && !e.hidden && (!h || c.current !== a.current) && (c.current && (i == null || i.unobserve(c.current)), i == null || i.observe(a.current), c.current = a.current);
  }, [h, e.hidden]), w.useEffect(() => () => {
    c.current && (i == null || i.unobserve(c.current), c.current = null);
  }, []), w.useEffect(() => {
    if (a.current) {
      const g = f.current !== t, y = u.current !== e.sourcePosition, v = p.current !== e.targetPosition;
      (g || y || v) && (f.current = t, u.current = e.sourcePosition, p.current = e.targetPosition, s.getState().updateNodeInternals(/* @__PURE__ */ new Map([[e.id, { id: e.id, nodeElement: a.current, force: !0 }]])));
    }
  }, [e.id, t, e.sourcePosition, e.targetPosition]), a;
}
function U3({ id: e, onClick: t, onMouseEnter: r, onMouseMove: i, onMouseLeave: s, onContextMenu: a, onDoubleClick: c, nodesDraggable: u, elementsSelectable: p, nodesConnectable: f, nodesFocusable: h, resizeObserver: g, noDragClassName: y, noPanClassName: v, disableKeyboardA11y: b, rfId: _, nodeTypes: k, nodeClickDistance: C, onError: N }) {
  const { node: E, internals: M, isParent: z } = Be((q) => {
    const ie = q.nodeLookup.get(e), K = q.parentLookup.has(e);
    return {
      node: ie,
      internals: ie.internals,
      isParent: K
    };
  }, ut);
  let j = E.type || "default", A = (k == null ? void 0 : k[j]) || Lv[j];
  A === void 0 && (N == null || N("003", tr.error003(j)), j = "default", A = (k == null ? void 0 : k.default) || Lv.default);
  const L = !!(E.draggable || u && typeof E.draggable > "u"), V = !!(E.selectable || p && typeof E.selectable > "u"), X = !!(E.connectable || f && typeof E.connectable > "u"), Y = !!(E.focusable || h && typeof E.focusable > "u"), J = nt(), U = u2(E), R = W3({ node: E, nodeType: j, hasDimensions: U, resizeObserver: g }), H = V2({
    nodeRef: R,
    disabled: E.hidden || !L,
    noDragClassName: y,
    handleSelector: E.dragHandle,
    nodeId: e,
    isSelectable: V,
    nodeClickDistance: C
  }), F = B2();
  if (E.hidden)
    return null;
  const W = or(E), D = z3(E), $ = V || L || t || r || i || s, O = r ? (q) => r(q, { ...M.userNode }) : void 0, T = i ? (q) => i(q, { ...M.userNode }) : void 0, I = s ? (q) => s(q, { ...M.userNode }) : void 0, Q = a ? (q) => a(q, { ...M.userNode }) : void 0, ne = c ? (q) => c(q, { ...M.userNode }) : void 0, te = (q) => {
    const { selectNodesOnDrag: ie, nodeDragThreshold: K } = J.getState();
    V && (!ie || !L || K > 0) && oh({
      id: e,
      store: J,
      nodeRef: R
    }), t && t(q, { ...M.userNode });
  }, ee = (q) => {
    if (!(h2(q.nativeEvent) || b)) {
      if (t2.includes(q.key) && V) {
        const ie = q.key === "Escape";
        oh({
          id: e,
          store: J,
          unselect: ie,
          nodeRef: R
        });
      } else if (L && E.selected && Object.prototype.hasOwnProperty.call(xu, q.key)) {
        q.preventDefault();
        const { ariaLabelConfig: ie } = J.getState();
        J.setState({
          ariaLiveMessage: ie["node.a11yDescription.ariaLiveMessage"]({
            direction: q.key.replace("Arrow", "").toLowerCase(),
            x: ~~M.positionAbsolute.x,
            y: ~~M.positionAbsolute.y
          })
        }), F({
          direction: xu[q.key],
          factor: q.shiftKey ? 4 : 1
        });
      }
    }
  }, ue = () => {
    var le;
    if (b || !((le = R.current) != null && le.matches(":focus-visible")))
      return;
    const { transform: q, width: ie, height: K, autoPanOnNodeFocus: ce, setCenter: ae } = J.getState();
    if (!ce)
      return;
    Qh(/* @__PURE__ */ new Map([[e, E]]), { x: 0, y: 0, width: ie, height: K }, q, !0).length > 0 || ae(E.position.x + W.width / 2, E.position.y + W.height / 2, {
      zoom: q[2]
    });
  };
  return m.jsx("div", { className: kt([
    "react-flow__node",
    `react-flow__node-${j}`,
    {
      // this is overwritable by passing `nopan` as a class name
      [v]: L
    },
    E.className,
    {
      selected: E.selected,
      selectable: V,
      parent: z,
      draggable: L,
      dragging: H
    }
  ]), ref: R, style: {
    zIndex: M.z,
    transform: `translate(${M.positionAbsolute.x}px,${M.positionAbsolute.y}px)`,
    pointerEvents: $ ? "all" : "none",
    visibility: U ? "visible" : "hidden",
    ...E.style,
    ...D
  }, "data-id": e, "data-testid": `rf__node-${e}`, onMouseEnter: O, onMouseMove: T, onMouseLeave: I, onContextMenu: Q, onClick: te, onDoubleClick: ne, onKeyDown: Y ? ee : void 0, tabIndex: Y ? 0 : void 0, onFocus: Y ? ue : void 0, role: E.ariaRole ?? (Y ? "group" : void 0), "aria-roledescription": "node", "aria-describedby": b ? void 0 : `${I2}-${_}`, "aria-label": E.ariaLabel, ...E.domAttributes, children: m.jsx(S3, { value: e, children: m.jsx(A, { id: e, data: E.data, type: j, positionAbsoluteX: M.positionAbsolute.x, positionAbsoluteY: M.positionAbsolute.y, selected: E.selected ?? !1, selectable: V, draggable: L, deletable: E.deletable ?? !0, isConnectable: X, sourcePosition: E.sourcePosition, targetPosition: E.targetPosition, dragging: H, dragHandle: E.dragHandle, zIndex: M.z, parentId: E.parentId, ...W }) }) });
}
var Y3 = w.memo(U3);
const G3 = (e) => ({
  nodesConnectable: e.nodesConnectable,
  nodesFocusable: e.nodesFocusable,
  elementsSelectable: e.elementsSelectable,
  onError: e.onError
});
function G2(e) {
  const { nodesConnectable: t, nodesFocusable: r, elementsSelectable: i, onError: s } = Be(G3, ut), a = H3(e.onlyRenderVisibleElements), c = B3();
  return m.jsx("div", { className: "react-flow__nodes", style: Bu, children: a.map((u) => (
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
    m.jsx(Y3, { id: u, nodeTypes: e.nodeTypes, nodeExtent: e.nodeExtent, onClick: e.onNodeClick, onMouseEnter: e.onNodeMouseEnter, onMouseMove: e.onNodeMouseMove, onMouseLeave: e.onNodeMouseLeave, onContextMenu: e.onNodeContextMenu, onDoubleClick: e.onNodeDoubleClick, noDragClassName: e.noDragClassName, noPanClassName: e.noPanClassName, rfId: e.rfId, disableKeyboardA11y: e.disableKeyboardA11y, resizeObserver: c, nodesDraggable: e.nodesDraggable ?? !0, nodesConnectable: t, nodesFocusable: r, elementsSelectable: i, nodeClickDistance: e.nodeClickDistance, onError: s }, u)
  )) });
}
G2.displayName = "NodeRenderer";
const X3 = w.memo(G2);
function q3(e) {
  return Be(w.useCallback((r) => {
    if (!e)
      return r.edges.map((s) => s.id);
    const i = [];
    if (r.width && r.height)
      for (const s of r.edges) {
        const a = r.nodeLookup.get(s.source), c = r.nodeLookup.get(s.target);
        a && c && Vj({
          sourceNode: a,
          targetNode: c,
          width: r.width,
          height: r.height,
          transform: r.transform
        }) && i.push(s.id);
      }
    return i;
  }, [e]), ut);
}
const K3 = ({ color: e = "none", strokeWidth: t = 1 }) => {
  const r = {
    strokeWidth: t,
    ...e && { stroke: e }
  };
  return m.jsx("polyline", { className: "arrow", style: r, strokeLinecap: "round", fill: "none", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4" });
}, Q3 = ({ color: e = "none", strokeWidth: t = 1 }) => {
  const r = {
    strokeWidth: t,
    ...e && { stroke: e, fill: e }
  };
  return m.jsx("polyline", { className: "arrowclosed", style: r, strokeLinecap: "round", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4 -5,-4" });
}, Fv = {
  [gu.Arrow]: K3,
  [gu.ArrowClosed]: Q3
};
function Z3(e) {
  const t = nt();
  return w.useMemo(() => {
    var s, a;
    return Object.prototype.hasOwnProperty.call(Fv, e) ? Fv[e] : ((a = (s = t.getState()).onError) == null || a.call(s, "009", tr.error009(e)), null);
  }, [e]);
}
const J3 = ({ id: e, type: t, color: r, width: i = 12.5, height: s = 12.5, markerUnits: a = "strokeWidth", strokeWidth: c, orient: u = "auto-start-reverse" }) => {
  const p = Z3(t);
  return p ? m.jsx("marker", { className: "react-flow__arrowhead", id: e, markerWidth: `${i}`, markerHeight: `${s}`, viewBox: "-10 -10 20 20", markerUnits: a, orient: u, refX: "0", refY: "0", children: m.jsx(p, { color: r, strokeWidth: c }) }) : null;
}, X2 = ({ defaultColor: e, rfId: t }) => {
  const r = Be((a) => a.edges), i = Be((a) => a.defaultEdgeOptions), s = w.useMemo(() => Qj(r, {
    id: t,
    defaultColor: e,
    defaultMarkerStart: i == null ? void 0 : i.markerStart,
    defaultMarkerEnd: i == null ? void 0 : i.markerEnd
  }), [r, i, t, e]);
  return s.length ? m.jsx("svg", { className: "react-flow__marker", "aria-hidden": "true", children: m.jsx("defs", { children: s.map((a) => m.jsx(J3, { id: a.id, type: a.type, color: a.color, width: a.width, height: a.height, markerUnits: a.markerUnits, strokeWidth: a.strokeWidth, orient: a.orient }, a.id)) }) }) : null;
};
X2.displayName = "MarkerDefinitions";
var eI = w.memo(X2);
function q2({ x: e, y: t, label: r, labelStyle: i, labelShowBg: s = !0, labelBgStyle: a, labelBgPadding: c = [2, 4], labelBgBorderRadius: u = 2, children: p, className: f, ...h }) {
  const [g, y] = w.useState({ x: 1, y: 0, width: 0, height: 0 }), v = kt(["react-flow__edge-textwrapper", f]), b = w.useRef(null);
  return w.useEffect(() => {
    if (b.current) {
      const _ = b.current.getBBox();
      y({
        x: _.x,
        y: _.y,
        width: _.width,
        height: _.height
      });
    }
  }, [r]), r ? m.jsxs("g", { transform: `translate(${e - g.width / 2} ${t - g.height / 2})`, className: v, visibility: g.width ? "visible" : "hidden", ...h, children: [s && m.jsx("rect", { width: g.width + 2 * c[0], x: -c[0], y: -c[1], height: g.height + 2 * c[1], className: "react-flow__edge-textbg", style: a, rx: u, ry: u }), m.jsx("text", { className: "react-flow__edge-text", y: g.height / 2, dy: "0.3em", ref: b, style: i, children: r }), p] }) : null;
}
q2.displayName = "EdgeText";
const tI = w.memo(q2);
function ll({ path: e, labelX: t, labelY: r, label: i, labelStyle: s, labelShowBg: a, labelBgStyle: c, labelBgPadding: u, labelBgBorderRadius: p, interactionWidth: f = 20, ...h }) {
  return m.jsxs(m.Fragment, { children: [m.jsx("path", { ...h, d: e, fill: "none", className: kt(["react-flow__edge-path", h.className]) }), f ? m.jsx("path", { d: e, fill: "none", strokeOpacity: 0, strokeWidth: f, className: "react-flow__edge-interaction" }) : null, i && Zn(t) && Zn(r) ? m.jsx(tI, { x: t, y: r, label: i, labelStyle: s, labelShowBg: a, labelBgStyle: c, labelBgPadding: u, labelBgBorderRadius: p }) : null] });
}
function Hv({ pos: e, x1: t, y1: r, x2: i, y2: s }) {
  return e === Re.Left || e === Re.Right ? [0.5 * (t + i), r] : [t, 0.5 * (r + s)];
}
function K2({ sourceX: e, sourceY: t, sourcePosition: r = Re.Bottom, targetX: i, targetY: s, targetPosition: a = Re.Top }) {
  const [c, u] = Hv({
    pos: r,
    x1: e,
    y1: t,
    x2: i,
    y2: s
  }), [p, f] = Hv({
    pos: a,
    x1: i,
    y1: s,
    x2: e,
    y2: t
  }), [h, g, y, v] = g2({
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
    g,
    y,
    v
  ];
}
function Q2(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, sourcePosition: c, targetPosition: u, label: p, labelStyle: f, labelShowBg: h, labelBgStyle: g, labelBgPadding: y, labelBgBorderRadius: v, style: b, markerEnd: _, markerStart: k, interactionWidth: C }) => {
    const [N, E, M] = K2({
      sourceX: r,
      sourceY: i,
      sourcePosition: c,
      targetX: s,
      targetY: a,
      targetPosition: u
    }), z = e.isInternal ? void 0 : t;
    return m.jsx(ll, { id: z, path: N, labelX: E, labelY: M, label: p, labelStyle: f, labelShowBg: h, labelBgStyle: g, labelBgPadding: y, labelBgBorderRadius: v, style: b, markerEnd: _, markerStart: k, interactionWidth: C });
  });
}
const nI = Q2({ isInternal: !1 }), Z2 = Q2({ isInternal: !0 });
nI.displayName = "SimpleBezierEdge";
Z2.displayName = "SimpleBezierEdgeInternal";
function J2(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: h, labelBgBorderRadius: g, style: y, sourcePosition: v = Re.Bottom, targetPosition: b = Re.Top, markerEnd: _, markerStart: k, pathOptions: C, interactionWidth: N }) => {
    const [E, M, z] = eh({
      sourceX: r,
      sourceY: i,
      sourcePosition: v,
      targetX: s,
      targetY: a,
      targetPosition: b,
      borderRadius: C == null ? void 0 : C.borderRadius,
      offset: C == null ? void 0 : C.offset,
      stepPosition: C == null ? void 0 : C.stepPosition
    }), j = e.isInternal ? void 0 : t;
    return m.jsx(ll, { id: j, path: E, labelX: M, labelY: z, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: h, labelBgBorderRadius: g, style: y, markerEnd: _, markerStart: k, interactionWidth: N });
  });
}
const ek = J2({ isInternal: !1 }), tk = J2({ isInternal: !0 });
ek.displayName = "SmoothStepEdge";
tk.displayName = "SmoothStepEdgeInternal";
function nk(e) {
  return w.memo(({ id: t, ...r }) => {
    var s;
    const i = e.isInternal ? void 0 : t;
    return m.jsx(ek, { ...r, id: i, pathOptions: w.useMemo(() => {
      var a;
      return { borderRadius: 0, offset: (a = r.pathOptions) == null ? void 0 : a.offset };
    }, [(s = r.pathOptions) == null ? void 0 : s.offset]) });
  });
}
const rI = nk({ isInternal: !1 }), rk = nk({ isInternal: !0 });
rI.displayName = "StepEdge";
rk.displayName = "StepEdgeInternal";
function ok(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: h, labelBgBorderRadius: g, style: y, markerEnd: v, markerStart: b, interactionWidth: _ }) => {
    const [k, C, N] = v2({ sourceX: r, sourceY: i, targetX: s, targetY: a }), E = e.isInternal ? void 0 : t;
    return m.jsx(ll, { id: E, path: k, labelX: C, labelY: N, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: h, labelBgBorderRadius: g, style: y, markerEnd: v, markerStart: b, interactionWidth: _ });
  });
}
const oI = ok({ isInternal: !1 }), ik = ok({ isInternal: !0 });
oI.displayName = "StraightEdge";
ik.displayName = "StraightEdgeInternal";
function sk(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, sourcePosition: c = Re.Bottom, targetPosition: u = Re.Top, label: p, labelStyle: f, labelShowBg: h, labelBgStyle: g, labelBgPadding: y, labelBgBorderRadius: v, style: b, markerEnd: _, markerStart: k, pathOptions: C, interactionWidth: N }) => {
    const [E, M, z] = tm({
      sourceX: r,
      sourceY: i,
      sourcePosition: c,
      targetX: s,
      targetY: a,
      targetPosition: u,
      curvature: C == null ? void 0 : C.curvature
    }), j = e.isInternal ? void 0 : t;
    return m.jsx(ll, { id: j, path: E, labelX: M, labelY: z, label: p, labelStyle: f, labelShowBg: h, labelBgStyle: g, labelBgPadding: y, labelBgBorderRadius: v, style: b, markerEnd: _, markerStart: k, interactionWidth: N });
  });
}
const iI = sk({ isInternal: !1 }), ak = sk({ isInternal: !0 });
iI.displayName = "BezierEdge";
ak.displayName = "BezierEdgeInternal";
const Vv = {
  default: ak,
  straight: ik,
  step: rk,
  smoothstep: tk,
  simplebezier: Z2
}, Bv = {
  sourceX: null,
  sourceY: null,
  targetX: null,
  targetY: null,
  sourcePosition: null,
  targetPosition: null,
  zIndex: void 0
}, sI = (e, t, r) => r === Re.Left ? e - t : r === Re.Right ? e + t : e, aI = (e, t, r) => r === Re.Top ? e - t : r === Re.Bottom ? e + t : e, Wv = "react-flow__edgeupdater";
function Uv({ position: e, centerX: t, centerY: r, radius: i = 10, onMouseDown: s, onMouseEnter: a, onMouseOut: c, type: u }) {
  return m.jsx("circle", { onMouseDown: s, onMouseEnter: a, onMouseOut: c, className: kt([Wv, `${Wv}-${u}`]), cx: sI(t, i, e), cy: aI(r, i, e), r: i, stroke: "transparent", fill: "transparent" });
}
function lI({ isReconnectable: e, reconnectRadius: t, edge: r, sourceX: i, sourceY: s, targetX: a, targetY: c, sourcePosition: u, targetPosition: p, onReconnect: f, onReconnectStart: h, onReconnectEnd: g, setReconnecting: y, setUpdateHover: v }) {
  const b = nt(), _ = (M, z) => {
    if (M.button !== 0)
      return;
    const { autoPanOnConnect: j, domNode: A, connectionMode: L, connectionRadius: V, lib: X, onConnectStart: Y, cancelConnection: J, nodeLookup: U, rfId: R, panBy: H, updateConnection: F } = b.getState(), W = z.type === "target", D = (T, I) => {
      y(!1), g == null || g(T, r, z.type, I);
    }, $ = (T) => f == null ? void 0 : f(r, T), O = (T, I) => {
      y(!0), h == null || h(M, r, z.type), Y == null || Y(T, I);
    };
    rh.onPointerDown(M.nativeEvent, {
      autoPanOnConnect: j,
      connectionMode: L,
      connectionRadius: V,
      domNode: A,
      handleId: z.id,
      nodeId: z.nodeId,
      nodeLookup: U,
      isTarget: W,
      edgeUpdaterType: z.type,
      lib: X,
      flowId: R,
      cancelConnection: J,
      panBy: H,
      isValidConnection: (...T) => {
        var I, Q;
        return ((Q = (I = b.getState()).isValidConnection) == null ? void 0 : Q.call(I, ...T)) ?? !0;
      },
      onConnect: $,
      onConnectStart: O,
      onConnectEnd: (...T) => {
        var I, Q;
        return (Q = (I = b.getState()).onConnectEnd) == null ? void 0 : Q.call(I, ...T);
      },
      onReconnectEnd: D,
      updateConnection: F,
      getTransform: () => b.getState().transform,
      getFromHandle: () => b.getState().connection.fromHandle,
      dragThreshold: b.getState().connectionDragThreshold,
      handleDomNode: M.currentTarget
    });
  }, k = (M) => _(M, { nodeId: r.target, id: r.targetHandle ?? null, type: "target" }), C = (M) => _(M, { nodeId: r.source, id: r.sourceHandle ?? null, type: "source" }), N = () => v(!0), E = () => v(!1);
  return m.jsxs(m.Fragment, { children: [(e === !0 || e === "source") && m.jsx(Uv, { position: u, centerX: i, centerY: s, radius: t, onMouseDown: k, onMouseEnter: N, onMouseOut: E, type: "source" }), (e === !0 || e === "target") && m.jsx(Uv, { position: p, centerX: a, centerY: c, radius: t, onMouseDown: C, onMouseEnter: N, onMouseOut: E, type: "target" })] });
}
function cI({ id: e, edgesFocusable: t, edgesReconnectable: r, elementsSelectable: i, onClick: s, onDoubleClick: a, onContextMenu: c, onMouseEnter: u, onMouseMove: p, onMouseLeave: f, reconnectRadius: h, onReconnect: g, onReconnectStart: y, onReconnectEnd: v, rfId: b, edgeTypes: _, noPanClassName: k, onError: C, disableKeyboardA11y: N }) {
  let E = Be((ae) => ae.edgeLookup.get(e));
  const M = Be((ae) => ae.defaultEdgeOptions);
  E = M ? { ...M, ...E } : E;
  let z = E.type || "default", j = (_ == null ? void 0 : _[z]) || Vv[z];
  j === void 0 && (C == null || C("011", tr.error011(z)), z = "default", j = (_ == null ? void 0 : _.default) || Vv.default);
  const A = !!(E.focusable || t && typeof E.focusable > "u"), L = typeof g < "u" && (E.reconnectable || r && typeof E.reconnectable > "u"), V = !!(E.selectable || i && typeof E.selectable > "u"), X = w.useRef(null), [Y, J] = w.useState(!1), [U, R] = w.useState(!1), H = nt(), { zIndex: F = E.zIndex, sourceX: W, sourceY: D, targetX: $, targetY: O, sourcePosition: T, targetPosition: I } = Be(w.useCallback((ae) => {
    const fe = ae.nodeLookup.get(E.source), le = ae.nodeLookup.get(E.target);
    if (!fe || !le)
      return Bv;
    const ye = Kj({
      id: e,
      sourceNode: fe,
      targetNode: le,
      sourceHandle: E.sourceHandle || null,
      targetHandle: E.targetHandle || null,
      connectionMode: ae.connectionMode,
      onError: C
    }), Pe = Hj({
      selected: E.selected,
      zIndex: E.zIndex,
      sourceNode: fe,
      targetNode: le,
      elevateOnSelect: ae.elevateEdgesOnSelect,
      zIndexMode: ae.zIndexMode
    });
    return {
      ...ye || Bv,
      zIndex: Pe
    };
  }, [E.source, E.target, E.sourceHandle, E.targetHandle, E.selected, E.zIndex, C]), ut), Q = w.useMemo(() => E.markerStart ? `url('#${th(E.markerStart, b)}')` : void 0, [E.markerStart, b]), ne = w.useMemo(() => E.markerEnd ? `url('#${th(E.markerEnd, b)}')` : void 0, [E.markerEnd, b]);
  if (E.hidden || W === null || D === null || $ === null || O === null)
    return null;
  const te = (ae) => {
    var Pe;
    const { addSelectedEdges: fe, unselectNodesAndEdges: le, multiSelectionActive: ye } = H.getState();
    V && (H.setState({ nodesSelectionActive: !1 }), E.selected && ye ? (le({ nodes: [], edges: [E] }), (Pe = X.current) == null || Pe.blur()) : fe([e])), s && s(ae, E);
  }, ee = a ? (ae) => {
    a(ae, { ...E });
  } : void 0, ue = c ? (ae) => {
    c(ae, { ...E });
  } : void 0, q = u ? (ae) => {
    u(ae, { ...E });
  } : void 0, ie = p ? (ae) => {
    p(ae, { ...E });
  } : void 0, K = f ? (ae) => {
    f(ae, { ...E });
  } : void 0, ce = (ae) => {
    var fe;
    if (!N && t2.includes(ae.key) && V) {
      const { unselectNodesAndEdges: le, addSelectedEdges: ye } = H.getState();
      ae.key === "Escape" ? ((fe = X.current) == null || fe.blur(), le({ edges: [E] })) : ye([e]);
    }
  };
  return m.jsx("svg", { style: { zIndex: F }, children: m.jsxs("g", { className: kt([
    "react-flow__edge",
    `react-flow__edge-${z}`,
    E.className,
    k,
    {
      selected: E.selected,
      animated: E.animated,
      inactive: !V && !s,
      updating: Y,
      selectable: V
    }
  ]), onClick: te, onDoubleClick: ee, onContextMenu: ue, onMouseEnter: q, onMouseMove: ie, onMouseLeave: K, onKeyDown: A ? ce : void 0, tabIndex: A ? 0 : void 0, role: E.ariaRole ?? (A ? "group" : "img"), "aria-roledescription": "edge", "data-id": e, "data-testid": `rf__edge-${e}`, "aria-label": E.ariaLabel === null ? void 0 : E.ariaLabel || `Edge from ${E.source} to ${E.target}`, "aria-describedby": A ? `${T2}-${b}` : void 0, ref: X, ...E.domAttributes, children: [!U && m.jsx(j, { id: e, source: E.source, target: E.target, type: E.type, selected: E.selected, animated: E.animated, selectable: V, deletable: E.deletable ?? !0, label: E.label, labelStyle: E.labelStyle, labelShowBg: E.labelShowBg, labelBgStyle: E.labelBgStyle, labelBgPadding: E.labelBgPadding, labelBgBorderRadius: E.labelBgBorderRadius, sourceX: W, sourceY: D, targetX: $, targetY: O, sourcePosition: T, targetPosition: I, data: E.data, style: E.style, sourceHandleId: E.sourceHandle, targetHandleId: E.targetHandle, markerStart: Q, markerEnd: ne, pathOptions: "pathOptions" in E ? E.pathOptions : void 0, interactionWidth: E.interactionWidth }), L && m.jsx(lI, { edge: E, isReconnectable: L, reconnectRadius: h, onReconnect: g, onReconnectStart: y, onReconnectEnd: v, sourceX: W, sourceY: D, targetX: $, targetY: O, sourcePosition: T, targetPosition: I, setUpdateHover: J, setReconnecting: R })] }) });
}
var uI = w.memo(cI);
const dI = (e) => ({
  edgesFocusable: e.edgesFocusable,
  edgesReconnectable: e.edgesReconnectable,
  elementsSelectable: e.elementsSelectable,
  connectionMode: e.connectionMode,
  onError: e.onError
});
function lk({ defaultMarkerColor: e, onlyRenderVisibleElements: t, rfId: r, edgeTypes: i, noPanClassName: s, onReconnect: a, onEdgeContextMenu: c, onEdgeMouseEnter: u, onEdgeMouseMove: p, onEdgeMouseLeave: f, onEdgeClick: h, reconnectRadius: g, onEdgeDoubleClick: y, onReconnectStart: v, onReconnectEnd: b, disableKeyboardA11y: _ }) {
  const { edgesFocusable: k, edgesReconnectable: C, elementsSelectable: N, onError: E } = Be(dI, ut), M = q3(t);
  return m.jsxs("div", { className: "react-flow__edges", children: [m.jsx(eI, { defaultColor: e, rfId: r }), M.map((z) => m.jsx(uI, { id: z, edgesFocusable: k, edgesReconnectable: C, elementsSelectable: N, noPanClassName: s, onReconnect: a, onContextMenu: c, onMouseEnter: u, onMouseMove: p, onMouseLeave: f, onClick: h, reconnectRadius: g, onDoubleClick: y, onReconnectStart: v, onReconnectEnd: b, rfId: r, onError: E, edgeTypes: i, disableKeyboardA11y: _ }, z))] });
}
lk.displayName = "EdgeRenderer";
const fI = w.memo(lk), Yv = (e) => `translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;
function pI({ children: e }) {
  const t = nt(), r = w.useRef(null), [i] = w.useState(() => t.getState().transform);
  return F2(() => {
    let s = null;
    const a = () => {
      const c = t.getState().transform;
      s && c[0] === s[0] && c[1] === s[1] && c[2] === s[2] || (s = c, r.current && (r.current.style.transform = Yv(c)));
    };
    return a(), t.subscribe(a);
  }, [t]), m.jsx("div", { ref: r, className: "react-flow__viewport xyflow__viewport react-flow__container", style: { transform: Yv(i) }, children: e });
}
function hI(e) {
  const t = Ao(), r = w.useRef(!1);
  w.useEffect(() => {
    !r.current && t.viewportInitialized && e && (setTimeout(() => e(t), 1), r.current = !0);
  }, [e, t.viewportInitialized]);
}
const mI = (e) => {
  var t;
  return (t = e.panZoom) == null ? void 0 : t.syncViewport;
};
function gI(e) {
  const t = Be(mI), r = nt();
  return w.useEffect(() => {
    e && (t == null || t(e), r.setState({ transform: [e.x, e.y, e.zoom] }));
  }, [e, t]), null;
}
function yI(e) {
  return e.connection.inProgress ? { ...e.connection, to: al(e.connection.to, e.transform) } : { ...e.connection };
}
function vI(e) {
  return yI;
}
function xI(e) {
  const t = vI();
  return Be(t, ut);
}
const wI = (e) => ({
  nodesConnectable: e.nodesConnectable,
  isValid: e.connection.isValid,
  inProgress: e.connection.inProgress,
  width: e.width,
  height: e.height
});
function bI({ containerStyle: e, style: t, type: r, component: i }) {
  const { nodesConnectable: s, width: a, height: c, isValid: u, inProgress: p } = Be(wI, ut);
  return !(a && s && p) ? null : m.jsx("svg", { style: e, width: a, height: c, className: "react-flow__connectionline react-flow__container", children: m.jsx("g", { className: kt(["react-flow__connection", f2(u)]), children: m.jsx(ck, { style: t, type: r, CustomComponent: i, isValid: u }) }) });
}
const ck = ({ style: e, type: t = No.Bezier, CustomComponent: r, isValid: i }) => {
  const { inProgress: s, from: a, fromNode: c, fromHandle: u, fromPosition: p, to: f, toNode: h, toHandle: g, toPosition: y, pointer: v } = xI();
  if (!s)
    return;
  if (r)
    return m.jsx(r, { connectionLineType: t, connectionLineStyle: e, fromNode: c, fromHandle: u, fromX: a.x, fromY: a.y, toX: f.x, toY: f.y, fromPosition: p, toPosition: y, connectionStatus: f2(i), toNode: h, toHandle: g, pointer: v });
  let b = "";
  const _ = {
    sourceX: a.x,
    sourceY: a.y,
    sourcePosition: p,
    targetX: f.x,
    targetY: f.y,
    targetPosition: y
  };
  switch (t) {
    case No.Bezier:
      [b] = tm(_);
      break;
    case No.SimpleBezier:
      [b] = K2(_);
      break;
    case No.Step:
      [b] = eh({
        ..._,
        borderRadius: 0
      });
      break;
    case No.SmoothStep:
      [b] = eh(_);
      break;
    default:
      [b] = v2(_);
  }
  return m.jsx("path", { d: b, fill: "none", className: "react-flow__connection-path", style: e });
};
ck.displayName = "ConnectionLine";
const kI = {};
function Gv(e = kI) {
  w.useRef(e), nt(), w.useEffect(() => {
  }, [e]);
}
function _I() {
  nt(), w.useRef(!1), w.useEffect(() => {
  }, []);
}
function uk({ nodeTypes: e, edgeTypes: t, onInit: r, onNodeClick: i, onEdgeClick: s, onNodeDoubleClick: a, onEdgeDoubleClick: c, onNodeMouseEnter: u, onNodeMouseMove: p, onNodeMouseLeave: f, onNodeContextMenu: h, onSelectionContextMenu: g, onSelectionStart: y, onSelectionEnd: v, connectionLineType: b, connectionLineStyle: _, connectionLineComponent: k, connectionLineContainerStyle: C, selectionKeyCode: N, selectionOnDrag: E, selectionMode: M, multiSelectionKeyCode: z, panActivationKeyCode: j, zoomActivationKeyCode: A, deleteKeyCode: L, onlyRenderVisibleElements: V, elementsSelectable: X, defaultViewport: Y, translateExtent: J, minZoom: U, maxZoom: R, preventScrolling: H, defaultMarkerColor: F, zoomOnScroll: W, zoomOnPinch: D, panOnScroll: $, panOnScrollSpeed: O, panOnScrollMode: T, zoomOnDoubleClick: I, panOnDrag: Q, autoPanOnSelection: ne, onPaneClick: te, onPaneMouseEnter: ee, onPaneMouseMove: ue, onPaneMouseLeave: q, onPaneScroll: ie, onPaneContextMenu: K, paneClickDistance: ce, nodeClickDistance: ae, onEdgeContextMenu: fe, onEdgeMouseEnter: le, onEdgeMouseMove: ye, onEdgeMouseLeave: Pe, reconnectRadius: Ie, onReconnect: Ze, onReconnectStart: qe, onReconnectEnd: rt, noDragClassName: et, noWheelClassName: pt, noPanClassName: dn, disableKeyboardA11y: en, nodeExtent: Wt, rfId: vt, viewport: Qt, onViewportChange: tn, nodesDraggable: Zr }) {
  return Gv(e), Gv(t), _I(), hI(r), gI(Qt), m.jsx($3, { onPaneClick: te, onPaneMouseEnter: ee, onPaneMouseMove: ue, onPaneMouseLeave: q, onPaneContextMenu: K, onPaneScroll: ie, paneClickDistance: ce, deleteKeyCode: L, selectionKeyCode: N, selectionOnDrag: E, selectionMode: M, onSelectionStart: y, onSelectionEnd: v, multiSelectionKeyCode: z, panActivationKeyCode: j, zoomActivationKeyCode: A, elementsSelectable: X, zoomOnScroll: W, zoomOnPinch: D, zoomOnDoubleClick: I, panOnScroll: $, panOnScrollSpeed: O, panOnScrollMode: T, panOnDrag: Q, autoPanOnSelection: ne, defaultViewport: Y, translateExtent: J, minZoom: U, maxZoom: R, onSelectionContextMenu: g, preventScrolling: H, noDragClassName: et, noWheelClassName: pt, noPanClassName: dn, disableKeyboardA11y: en, onViewportChange: tn, isControlledViewport: !!Qt, children: m.jsxs(pI, { children: [m.jsx(fI, { edgeTypes: t, onEdgeClick: s, onEdgeDoubleClick: c, onReconnect: Ze, onReconnectStart: qe, onReconnectEnd: rt, onlyRenderVisibleElements: V, onEdgeContextMenu: fe, onEdgeMouseEnter: le, onEdgeMouseMove: ye, onEdgeMouseLeave: Pe, reconnectRadius: Ie, defaultMarkerColor: F, noPanClassName: dn, disableKeyboardA11y: en, rfId: vt }), m.jsx(bI, { style: _, type: b, component: k, containerStyle: C }), m.jsx("div", { className: "react-flow__edgelabel-renderer" }), m.jsx(X3, { nodeTypes: e, onNodeClick: i, onNodeDoubleClick: a, onNodeMouseEnter: u, onNodeMouseMove: p, onNodeMouseLeave: f, onNodeContextMenu: h, nodeClickDistance: ae, onlyRenderVisibleElements: V, noPanClassName: dn, noDragClassName: et, disableKeyboardA11y: en, nodeExtent: Wt, rfId: vt, nodesDraggable: Zr }), m.jsx("div", { className: "react-flow__viewport-portal" })] }) });
}
uk.displayName = "GraphView";
const SI = w.memo(uk), CI = c2(), Xv = ({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, width: s, height: a, fitView: c, fitViewOptions: u, minZoom: p = 0.5, maxZoom: f = 2, nodeOrigin: h, nodeExtent: g, zIndexMode: y = "basic" } = {}) => {
  const v = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Map(), C = i ?? t ?? [], N = r ?? e ?? [], E = h ?? [0, 0], M = g ?? Wa;
  b2(_, k, C);
  const { nodesInitialized: z } = nh(N, v, b, {
    nodeOrigin: E,
    nodeExtent: M,
    zIndexMode: y
  });
  let j = [0, 0, 1];
  if (c && s && a) {
    const A = il(v, {
      filter: (Y) => !!((Y.width || Y.initialWidth) && (Y.height || Y.initialHeight))
    }), { x: L, y: V, zoom: X } = Jh(A, s, a, p, f, (u == null ? void 0 : u.padding) ?? 0.1);
    j = [L, V, X];
  }
  return {
    rfId: "1",
    width: s ?? 0,
    height: a ?? 0,
    transform: j,
    nodes: N,
    nodesInitialized: z,
    nodeLookup: v,
    parentLookup: b,
    edges: C,
    edgeLookup: k,
    connectionLookup: _,
    onNodesChange: null,
    onEdgesChange: null,
    hasDefaultNodes: r !== void 0,
    hasDefaultEdges: i !== void 0,
    panZoom: null,
    minZoom: p,
    maxZoom: f,
    translateExtent: Wa,
    nodeExtent: M,
    nodesSelectionActive: !1,
    userSelectionActive: !1,
    userSelectionRect: null,
    connectionMode: Is.Strict,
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
    connection: { ...r2 },
    connectionClickStartHandle: null,
    connectOnClick: !0,
    ariaLiveMessage: "",
    autoPanOnConnect: !0,
    autoPanOnNodeDrag: !0,
    autoPanOnNodeFocus: !0,
    autoPanSpeed: 15,
    connectionRadius: 20,
    onError: CI,
    isValidConnection: void 0,
    onSelectionChangeHandlers: [],
    lib: "react",
    debug: !1,
    ariaLabelConfig: n2,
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
}, EI = ({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, width: s, height: a, fitView: c, fitViewOptions: u, minZoom: p, maxZoom: f, nodeOrigin: h, nodeExtent: g, zIndexMode: y }) => HR((v, b) => {
  async function _() {
    const { nodeLookup: k, panZoom: C, fitViewOptions: N, fitViewResolver: E, width: M, height: z, minZoom: j, maxZoom: A } = b();
    C && (await Dj({
      nodes: k,
      width: M,
      height: z,
      panZoom: C,
      minZoom: j,
      maxZoom: A
    }, N), E == null || E.resolve(!0), v({ fitViewResolver: null }));
  }
  return {
    ...Xv({
      nodes: e,
      edges: t,
      width: s,
      height: a,
      fitView: c,
      fitViewOptions: u,
      minZoom: p,
      maxZoom: f,
      nodeOrigin: h,
      nodeExtent: g,
      defaultNodes: r,
      defaultEdges: i,
      zIndexMode: y
    }),
    setNodes: (k) => {
      const { nodeLookup: C, parentLookup: N, nodeOrigin: E, nodeExtent: M, elevateNodesOnSelect: z, fitViewQueued: j, zIndexMode: A, nodesSelectionActive: L } = b(), { nodesInitialized: V, hasSelectedNodes: X } = nh(k, C, N, {
        nodeOrigin: E,
        nodeExtent: M,
        elevateNodesOnSelect: z,
        checkEquality: !0,
        zIndexMode: A
      }), Y = L && X;
      j && V ? (_(), v({
        nodes: k,
        nodesInitialized: V,
        fitViewQueued: !1,
        fitViewOptions: void 0,
        nodesSelectionActive: Y
      })) : v({ nodes: k, nodesInitialized: V, nodesSelectionActive: Y });
    },
    setEdges: (k) => {
      const { connectionLookup: C, edgeLookup: N } = b();
      b2(C, N, k), v({ edges: k });
    },
    setDefaultNodesAndEdges: (k, C) => {
      if (k) {
        const { setNodes: N } = b();
        N(k), v({ hasDefaultNodes: !0 });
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
    updateNodeInternals: (k) => {
      const { triggerNodeChanges: C, nodeLookup: N, parentLookup: E, domNode: M, nodeOrigin: z, nodeExtent: j, debug: A, fitViewQueued: L, zIndexMode: V } = b(), { changes: X, updatedInternals: Y } = oR(k, N, E, M, z, j, V);
      Y && (eR(N, E, { nodeOrigin: z, nodeExtent: j, zIndexMode: V }), L ? (_(), v({ fitViewQueued: !1, fitViewOptions: void 0 })) : v({}), (X == null ? void 0 : X.length) > 0 && (A && console.log("React Flow: trigger node changes", X), C == null || C(X)));
    },
    updateNodePositions: (k, C = !1) => {
      const N = [];
      let E = [];
      const { nodeLookup: M, triggerNodeChanges: z, connection: j, updateConnection: A, onNodesChangeMiddlewareMap: L } = b();
      for (const [V, X] of k) {
        const Y = M.get(V), J = !!(Y != null && Y.expandParent && (Y != null && Y.parentId) && (X != null && X.position)), U = {
          id: V,
          type: "position",
          position: J ? {
            x: Math.max(0, X.position.x),
            y: Math.max(0, X.position.y)
          } : X.position,
          dragging: C
        };
        if (Y && j.inProgress && j.fromNode.id === Y.id) {
          const R = ki(Y, j.fromHandle, Re.Left, !0);
          A({ ...j, from: R });
        }
        J && Y.parentId && N.push({
          id: V,
          parentId: Y.parentId,
          rect: {
            ...X.internals.positionAbsolute,
            width: X.measured.width ?? 0,
            height: X.measured.height ?? 0
          }
        }), E.push(U);
      }
      if (N.length > 0) {
        const { parentLookup: V, nodeOrigin: X } = b(), Y = sm(N, M, V, X);
        E.push(...Y);
      }
      for (const V of L.values())
        E = V(E);
      z(E);
    },
    triggerNodeChanges: (k) => {
      const { onNodesChange: C, setNodes: N, nodes: E, hasDefaultNodes: M, debug: z } = b();
      if (k != null && k.length) {
        if (M) {
          const j = A2(k, E);
          N(j);
        }
        z && console.log("React Flow: trigger node changes", k), C == null || C(k);
      }
    },
    triggerEdgeChanges: (k) => {
      const { onEdgesChange: C, setEdges: N, edges: E, hasDefaultEdges: M, debug: z } = b();
      if (k != null && k.length) {
        if (M) {
          const j = O2(k, E);
          N(j);
        }
        z && console.log("React Flow: trigger edge changes", k), C == null || C(k);
      }
    },
    addSelectedNodes: (k) => {
      const { multiSelectionActive: C, edgeLookup: N, nodeLookup: E, triggerNodeChanges: M, triggerEdgeChanges: z } = b();
      if (C) {
        const j = k.map((A) => ui(A, !0));
        M(j);
        return;
      }
      M(vs(E, /* @__PURE__ */ new Set([...k]))), z(vs(N));
    },
    addSelectedEdges: (k) => {
      const { multiSelectionActive: C, edgeLookup: N, nodeLookup: E, triggerNodeChanges: M, triggerEdgeChanges: z } = b();
      if (C) {
        const j = k.map((A) => ui(A, !0));
        z(j);
        return;
      }
      z(vs(N, /* @__PURE__ */ new Set([...k]))), M(vs(E, /* @__PURE__ */ new Set()));
    },
    unselectNodesAndEdges: ({ nodes: k, edges: C } = {}) => {
      const { edges: N, nodes: E, nodeLookup: M, triggerNodeChanges: z, triggerEdgeChanges: j } = b(), A = k || E, L = C || N, V = [];
      for (const Y of A)
        Y.selected && V.push(ui(Y.id, !1));
      const X = [];
      for (const Y of L)
        Y.selected && X.push(ui(Y.id, !1));
      z(V), j(X);
    },
    setMinZoom: (k) => {
      const { panZoom: C, maxZoom: N } = b();
      C == null || C.setScaleExtent([k, N]), v({ minZoom: k });
    },
    setMaxZoom: (k) => {
      const { panZoom: C, minZoom: N } = b();
      C == null || C.setScaleExtent([N, k]), v({ maxZoom: k });
    },
    setTranslateExtent: (k) => {
      var C;
      (C = b().panZoom) == null || C.setTranslateExtent(k), v({ translateExtent: k });
    },
    resetSelectedElements: () => {
      const { edges: k, nodes: C, triggerNodeChanges: N, triggerEdgeChanges: E, elementsSelectable: M } = b();
      if (!M)
        return;
      const z = C.reduce((A, L) => L.selected ? [...A, ui(L.id, !1)] : A, []), j = k.reduce((A, L) => L.selected ? [...A, ui(L.id, !1)] : A, []);
      N(z), E(j);
    },
    setNodeExtent: (k) => {
      const { nodes: C, nodeLookup: N, parentLookup: E, nodeOrigin: M, elevateNodesOnSelect: z, nodeExtent: j, zIndexMode: A } = b();
      k[0][0] === j[0][0] && k[0][1] === j[0][1] && k[1][0] === j[1][0] && k[1][1] === j[1][1] || (nh(C, N, E, {
        nodeOrigin: M,
        nodeExtent: k,
        elevateNodesOnSelect: z,
        checkEquality: !1,
        zIndexMode: A
      }), v({ nodeExtent: k }));
    },
    panBy: (k) => {
      const { transform: C, width: N, height: E, panZoom: M, translateExtent: z } = b();
      return iR({ delta: k, panZoom: M, transform: C, translateExtent: z, width: N, height: E });
    },
    setCenter: async (k, C, N) => {
      const { width: E, height: M, maxZoom: z, panZoom: j } = b();
      if (!j)
        return !1;
      const A = typeof (N == null ? void 0 : N.zoom) < "u" ? N.zoom : z;
      return await j.setViewport({
        x: E / 2 - k * A,
        y: M / 2 - C * A,
        zoom: A
      }, { duration: N == null ? void 0 : N.duration, ease: N == null ? void 0 : N.ease, interpolate: N == null ? void 0 : N.interpolate }), !0;
    },
    cancelConnection: () => {
      v({
        connection: { ...r2 }
      });
    },
    updateConnection: (k) => {
      v({ connection: k });
    },
    reset: () => v({ ...Xv() })
  };
}, Object.is);
function dk({ initialNodes: e, initialEdges: t, defaultNodes: r, defaultEdges: i, initialWidth: s, initialHeight: a, initialMinZoom: c, initialMaxZoom: u, initialFitViewOptions: p, fitView: f, nodeOrigin: h, nodeExtent: g, zIndexMode: y, children: v }) {
  const [b] = w.useState(() => EI({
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
    nodeExtent: g,
    zIndexMode: y
  }));
  return m.jsx(VR, { value: b, children: m.jsx(d3, { children: m.jsx(E3, { children: v }) }) });
}
function MI({ children: e, nodes: t, edges: r, defaultNodes: i, defaultEdges: s, width: a, height: c, fitView: u, fitViewOptions: p, minZoom: f, maxZoom: h, nodeOrigin: g, nodeExtent: y, zIndexMode: v }) {
  return w.useContext(Hu) ? m.jsx(m.Fragment, { children: e }) : m.jsx(dk, { initialNodes: t, initialEdges: r, defaultNodes: i, defaultEdges: s, initialWidth: a, initialHeight: c, fitView: u, initialFitViewOptions: p, initialMinZoom: f, initialMaxZoom: h, nodeOrigin: g, nodeExtent: y, zIndexMode: v, children: e });
}
const NI = {
  width: "100%",
  height: "100%",
  overflow: "hidden",
  position: "relative",
  zIndex: 0
};
function PI({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, className: s, nodeTypes: a, edgeTypes: c, onNodeClick: u, onEdgeClick: p, onInit: f, onMove: h, onMoveStart: g, onMoveEnd: y, onConnect: v, onConnectStart: b, onConnectEnd: _, onClickConnectStart: k, onClickConnectEnd: C, onNodeMouseEnter: N, onNodeMouseMove: E, onNodeMouseLeave: M, onNodeContextMenu: z, onNodeDoubleClick: j, onNodeDragStart: A, onNodeDrag: L, onNodeDragStop: V, onNodesDelete: X, onEdgesDelete: Y, onDelete: J, onSelectionChange: U, onSelectionDragStart: R, onSelectionDrag: H, onSelectionDragStop: F, onSelectionContextMenu: W, onSelectionStart: D, onSelectionEnd: $, onBeforeDelete: O, connectionMode: T, connectionLineType: I = No.Bezier, connectionLineStyle: Q, connectionLineComponent: ne, connectionLineContainerStyle: te, deleteKeyCode: ee = "Backspace", selectionKeyCode: ue = "Shift", selectionOnDrag: q = !1, selectionMode: ie = Ua.Full, panActivationKeyCode: K = "Space", multiSelectionKeyCode: ce = Ga() ? "Meta" : "Control", zoomActivationKeyCode: ae = Ga() ? "Meta" : "Control", snapToGrid: fe, snapGrid: le, onlyRenderVisibleElements: ye = !1, selectNodesOnDrag: Pe, nodesDraggable: Ie, autoPanOnNodeFocus: Ze, nodesConnectable: qe, nodesFocusable: rt, nodeOrigin: et = D2, edgesFocusable: pt, edgesReconnectable: dn, elementsSelectable: en = !0, defaultViewport: Wt = t3, minZoom: vt = 0.5, maxZoom: Qt = 2, translateExtent: tn = Wa, preventScrolling: Zr = !0, nodeExtent: fn, defaultMarkerColor: Ln = "#b1b1b7", zoomOnScroll: Ys = !0, zoomOnPinch: Ho = !0, panOnScroll: Vo = !1, panOnScrollSpeed: Gs = 0.5, panOnScrollMode: pn = mi.Free, zoomOnDoubleClick: Bo = !0, panOnDrag: Wo = !0, onPaneClick: Jr, onPaneMouseEnter: eo, onPaneMouseMove: $n, onPaneMouseLeave: ir, onPaneScroll: Di, onPaneContextMenu: zi, paneClickDistance: to = 1, nodeClickDistance: Ai = 0, children: Uo, onReconnect: Fn, onReconnectStart: sr, onReconnectEnd: ar, onEdgeContextMenu: no, onEdgeDoubleClick: lr, onEdgeMouseEnter: se, onEdgeMouseMove: he, onEdgeMouseLeave: we, reconnectRadius: be = 10, onNodesChange: Te, onEdgesChange: $e, noDragClassName: _t = "nodrag", noWheelClassName: $t = "nowheel", noPanClassName: ht = "nopan", fitView: Ft, fitViewOptions: Ut, connectOnClick: It, attributionPosition: nn, proOptions: Hn, defaultEdgeOptions: Er, elevateNodesOnSelect: St = !0, elevateEdgesOnSelect: Le = !1, disableKeyboardA11y: Ke = !1, autoPanOnConnect: Xe, autoPanOnNodeDrag: Cn, autoPanOnSelection: dt = !0, autoPanSpeed: Yo, connectionRadius: ro, isValidConnection: hd, onError: bl, style: Oi, id: hn, nodeDragThreshold: md, connectionDragThreshold: mn, viewport: gd, onViewportChange: yd, width: vd, height: Li, colorMode: $i = "light", debug: Go, onScroll: Mr, ariaLabelConfig: xd, zIndexMode: kl = "basic", ...Xs }, _l) {
  const Xo = hn || "1", qo = i3($i), wd = w.useCallback((Fi) => {
    Fi.currentTarget.scrollTo({ top: 0, left: 0, behavior: "instant" }), Mr == null || Mr(Fi);
  }, [Mr]);
  return m.jsx("div", { "data-testid": "rf__wrapper", ...Xs, onScroll: wd, style: { ...Oi, ...NI }, ref: _l, className: kt(["react-flow", s, qo]), id: hn, role: "application", children: m.jsxs(MI, { nodes: e, edges: t, width: vd, height: Li, fitView: Ft, fitViewOptions: Ut, minZoom: vt, maxZoom: Qt, nodeOrigin: et, nodeExtent: fn, zIndexMode: kl, children: [m.jsx(o3, { nodes: e, edges: t, defaultNodes: r, defaultEdges: i, onConnect: v, onConnectStart: b, onConnectEnd: _, onClickConnectStart: k, onClickConnectEnd: C, nodesDraggable: Ie, autoPanOnNodeFocus: Ze, nodesConnectable: qe, nodesFocusable: rt, edgesFocusable: pt, edgesReconnectable: dn, elementsSelectable: en, elevateNodesOnSelect: St, elevateEdgesOnSelect: Le, minZoom: vt, maxZoom: Qt, nodeExtent: fn, onNodesChange: Te, onEdgesChange: $e, snapToGrid: fe, snapGrid: le, connectionMode: T, translateExtent: tn, connectOnClick: It, defaultEdgeOptions: Er, fitView: Ft, fitViewOptions: Ut, onNodesDelete: X, onEdgesDelete: Y, onDelete: J, onNodeDragStart: A, onNodeDrag: L, onNodeDragStop: V, onSelectionDrag: H, onSelectionDragStart: R, onSelectionDragStop: F, onMove: h, onMoveStart: g, onMoveEnd: y, noPanClassName: ht, nodeOrigin: et, rfId: Xo, autoPanOnConnect: Xe, autoPanOnNodeDrag: Cn, autoPanSpeed: Yo, onError: bl, connectionRadius: ro, isValidConnection: hd, selectNodesOnDrag: Pe, nodeDragThreshold: md, connectionDragThreshold: mn, onBeforeDelete: O, debug: Go, ariaLabelConfig: xd, zIndexMode: kl }), m.jsx(SI, { onInit: f, onNodeClick: u, onEdgeClick: p, onNodeMouseEnter: N, onNodeMouseMove: E, onNodeMouseLeave: M, onNodeContextMenu: z, onNodeDoubleClick: j, nodeTypes: a, edgeTypes: c, connectionLineType: I, connectionLineStyle: Q, connectionLineComponent: ne, connectionLineContainerStyle: te, selectionKeyCode: ue, selectionOnDrag: q, selectionMode: ie, deleteKeyCode: ee, multiSelectionKeyCode: ce, panActivationKeyCode: K, zoomActivationKeyCode: ae, onlyRenderVisibleElements: ye, defaultViewport: Wt, translateExtent: tn, minZoom: vt, maxZoom: Qt, preventScrolling: Zr, zoomOnScroll: Ys, zoomOnPinch: Ho, zoomOnDoubleClick: Bo, panOnScroll: Vo, panOnScrollSpeed: Gs, panOnScrollMode: pn, panOnDrag: Wo, autoPanOnSelection: dt, onPaneClick: Jr, onPaneMouseEnter: eo, onPaneMouseMove: $n, onPaneMouseLeave: ir, onPaneScroll: Di, onPaneContextMenu: zi, paneClickDistance: to, nodeClickDistance: Ai, onSelectionContextMenu: W, onSelectionStart: D, onSelectionEnd: $, onReconnect: Fn, onReconnectStart: sr, onReconnectEnd: ar, onEdgeContextMenu: no, onEdgeDoubleClick: lr, onEdgeMouseEnter: se, onEdgeMouseMove: he, onEdgeMouseLeave: we, reconnectRadius: be, defaultMarkerColor: Ln, noDragClassName: _t, noWheelClassName: $t, noPanClassName: ht, rfId: Xo, disableKeyboardA11y: Ke, nodeExtent: fn, viewport: gd, onViewportChange: yd, nodesDraggable: Ie }), m.jsx(e3, { onSelectionChange: U }), Uo, m.jsx(qR, { proOptions: Hn, position: nn }), m.jsx(XR, { rfId: Xo, disableKeyboardA11y: Ke })] }) });
}
var jI = $2(PI);
const RI = (e) => {
  var t;
  return (t = e.domNode) == null ? void 0 : t.querySelector(".react-flow__edgelabel-renderer");
};
function II({ children: e }) {
  const t = Be(RI);
  return t ? $s.createPortal(e, t) : null;
}
function TI() {
  const e = nt();
  return w.useCallback((t) => {
    const { domNode: r, updateNodeInternals: i } = e.getState(), s = Array.isArray(t) ? t : [t], a = /* @__PURE__ */ new Map();
    s.forEach((c) => {
      const u = r == null ? void 0 : r.querySelector(`.react-flow__node[data-id="${c}"]`);
      u && a.set(c, { id: c, nodeElement: u, force: !0 });
    }), requestAnimationFrame(() => i(a, { triggerFitView: !1 }));
  }, []);
}
function DI(e) {
  const [t, r] = w.useState(e), i = w.useCallback((s) => r((a) => A2(s, a)), []);
  return [t, r, i];
}
function zI(e) {
  const [t, r] = w.useState(e), i = w.useCallback((s) => r((a) => O2(s, a)), []);
  return [t, r, i];
}
function AI({ dimensions: e, lineWidth: t, variant: r, className: i }) {
  return m.jsx("path", { strokeWidth: t, d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`, className: kt(["react-flow__background-pattern", r, i]) });
}
function OI({ radius: e, className: t }) {
  return m.jsx("circle", { cx: e, cy: e, r: e, className: kt(["react-flow__background-pattern", "dots", t]) });
}
var Vr;
(function(e) {
  e.Lines = "lines", e.Dots = "dots", e.Cross = "cross";
})(Vr || (Vr = {}));
const LI = {
  [Vr.Dots]: 1,
  [Vr.Lines]: 1,
  [Vr.Cross]: 6
}, $I = (e) => ({ transform: e.transform, patternId: `pattern-${e.rfId}` });
function fk({
  id: e,
  variant: t = Vr.Dots,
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
  const g = w.useRef(null), { transform: y, patternId: v } = Be($I, ut), b = i || LI[t], _ = t === Vr.Dots, k = t === Vr.Cross, C = Array.isArray(r) ? r : [r, r], N = [C[0] * y[2] || 1, C[1] * y[2] || 1], E = b * y[2], M = Array.isArray(a) ? a : [a, a], z = k ? [E, E] : N, j = [
    M[0] * y[2] + z[0] / 2,
    M[1] * y[2] + z[1] / 2
  ], A = `${v}${e || ""}`;
  return m.jsxs("svg", { className: kt(["react-flow__background", f]), style: {
    ...p,
    ...Bu,
    "--xy-background-color-props": u,
    "--xy-background-pattern-color-props": c
  }, ref: g, "data-testid": "rf__background", children: [m.jsx("pattern", { id: A, x: y[0] % N[0], y: y[1] % N[1], width: N[0], height: N[1], patternUnits: "userSpaceOnUse", patternTransform: `translate(-${j[0]},-${j[1]})`, children: _ ? m.jsx(OI, { radius: E / 2, className: h }) : m.jsx(AI, { dimensions: z, lineWidth: s, variant: t, className: h }) }), m.jsx("rect", { x: "0", y: "0", width: "100%", height: "100%", fill: `url(#${A})` })] });
}
fk.displayName = "Background";
const FI = w.memo(fk);
function HI() {
  return m.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 32", children: m.jsx("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }) });
}
function VI() {
  return m.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 5", children: m.jsx("path", { d: "M0 0h32v4.2H0z" }) });
}
function BI() {
  return m.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 30", children: m.jsx("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }) });
}
function WI() {
  return m.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: m.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }) });
}
function UI() {
  return m.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: m.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z" }) });
}
function Dc({ children: e, className: t, ...r }) {
  return m.jsx("button", { type: "button", className: kt(["react-flow__controls-button", t]), ...r, children: e });
}
const YI = (e) => ({
  isInteractive: e.nodesDraggable || e.nodesConnectable || e.elementsSelectable,
  minZoomReached: e.transform[2] <= e.minZoom,
  maxZoomReached: e.transform[2] >= e.maxZoom,
  ariaLabelConfig: e.ariaLabelConfig
});
function pk({ style: e, showZoom: t = !0, showFitView: r = !0, showInteractive: i = !0, fitViewOptions: s, onZoomIn: a, onZoomOut: c, onFitView: u, onInteractiveChange: p, className: f, children: h, position: g = "bottom-left", orientation: y = "vertical", "aria-label": v }) {
  const b = nt(), { isInteractive: _, minZoomReached: k, maxZoomReached: C, ariaLabelConfig: N } = Be(YI, ut), { zoomIn: E, zoomOut: M, fitView: z } = Ao(), j = () => {
    E(), a == null || a();
  }, A = () => {
    M(), c == null || c();
  }, L = () => {
    z(s), u == null || u();
  }, V = () => {
    b.setState({
      nodesDraggable: !_,
      nodesConnectable: !_,
      elementsSelectable: !_
    }), p == null || p(!_);
  }, X = y === "horizontal" ? "horizontal" : "vertical";
  return m.jsxs(Vu, { className: kt(["react-flow__controls", X, f]), position: g, style: e, "data-testid": "rf__controls", "aria-label": v ?? N["controls.ariaLabel"], children: [t && m.jsxs(m.Fragment, { children: [m.jsx(Dc, { onClick: j, className: "react-flow__controls-zoomin", title: N["controls.zoomIn.ariaLabel"], "aria-label": N["controls.zoomIn.ariaLabel"], disabled: C, children: m.jsx(HI, {}) }), m.jsx(Dc, { onClick: A, className: "react-flow__controls-zoomout", title: N["controls.zoomOut.ariaLabel"], "aria-label": N["controls.zoomOut.ariaLabel"], disabled: k, children: m.jsx(VI, {}) })] }), r && m.jsx(Dc, { className: "react-flow__controls-fitview", onClick: L, title: N["controls.fitView.ariaLabel"], "aria-label": N["controls.fitView.ariaLabel"], children: m.jsx(BI, {}) }), i && m.jsx(Dc, { className: "react-flow__controls-interactive", onClick: V, title: N["controls.interactive.ariaLabel"], "aria-label": N["controls.interactive.ariaLabel"], children: _ ? m.jsx(UI, {}) : m.jsx(WI, {}) }), h] });
}
pk.displayName = "Controls";
const GI = w.memo(pk);
function XI({ id: e, x: t, y: r, width: i, height: s, style: a, color: c, strokeColor: u, strokeWidth: p, className: f, borderRadius: h, shapeRendering: g, selected: y, onClick: v }) {
  const { background: b, backgroundColor: _ } = a || {}, k = c || b || _;
  return m.jsx("rect", { className: kt(["react-flow__minimap-node", { selected: y }, f]), x: t, y: r, rx: h, ry: h, width: i, height: s, style: {
    fill: k,
    stroke: u,
    strokeWidth: p
  }, shapeRendering: g, onClick: v ? (C) => v(C, e) : void 0 });
}
const qI = w.memo(XI), KI = (e) => e.nodes.map((t) => t.id), bp = (e) => e instanceof Function ? e : () => e;
function QI({
  nodeStrokeColor: e,
  nodeColor: t,
  nodeClassName: r = "",
  nodeBorderRadius: i = 5,
  nodeStrokeWidth: s,
  /*
   * We need to rename the prop to be `CapitalCase` so that JSX will render it as
   * a component properly.
   */
  nodeComponent: a = qI,
  onClick: c
}) {
  const u = Be(KI, ut), p = bp(t), f = bp(e), h = bp(r), g = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision";
  return m.jsx(m.Fragment, { children: u.map((y) => (
    /*
     * The split of responsibilities between MiniMapNodes and
     * NodeComponentWrapper may appear weird. However, it’s designed to
     * minimize the cost of updates when individual nodes change.
     *
     * For more details, see a similar commit in `NodeRenderer/index.tsx`.
     */
    m.jsx(JI, { id: y, nodeColorFunc: p, nodeStrokeColorFunc: f, nodeClassNameFunc: h, nodeBorderRadius: i, nodeStrokeWidth: s, NodeComponent: a, onClick: c, shapeRendering: g }, y)
  )) });
}
function ZI({ id: e, nodeColorFunc: t, nodeStrokeColorFunc: r, nodeClassNameFunc: i, nodeBorderRadius: s, nodeStrokeWidth: a, shapeRendering: c, NodeComponent: u, onClick: p }) {
  const { node: f, x: h, y: g, width: y, height: v } = Be((b) => {
    const _ = b.nodeLookup.get(e);
    if (!_)
      return { node: void 0, x: 0, y: 0, width: 0, height: 0 };
    const k = _.internals.userNode, { x: C, y: N } = _.internals.positionAbsolute, { width: E, height: M } = or(k);
    return {
      node: k,
      x: C,
      y: N,
      width: E,
      height: M
    };
  }, ut);
  return !f || f.hidden || !u2(f) ? null : m.jsx(u, { x: h, y: g, width: y, height: v, style: f.style, selected: !!f.selected, className: i(f), color: t(f), borderRadius: s, strokeColor: r(f), strokeWidth: a, shapeRendering: c, onClick: p, id: f.id });
}
const JI = w.memo(ZI);
var eT = w.memo(QI);
const tT = 200, nT = 150, rT = (e) => !e.hidden, oT = (e) => {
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
    boundingRect: r ? a2(il(e.nodeLookup, { filter: rT }), t) : t,
    rfId: e.rfId,
    panZoom: e.panZoom,
    translateExtent: e.translateExtent,
    flowWidth: e.width,
    flowHeight: e.height,
    ariaLabelConfig: e.ariaLabelConfig
  };
}, qv = (e, t) => e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height, iT = (e, t) => qv(e.viewBB, t.viewBB) && qv(e.boundingRect, t.boundingRect) && e.rfId === t.rfId && e.panZoom === t.panZoom && e.translateExtent === t.translateExtent && e.flowWidth === t.flowWidth && e.flowHeight === t.flowHeight && e.ariaLabelConfig === t.ariaLabelConfig, sT = "react-flow__minimap-desc";
function hk({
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
  maskStrokeWidth: g,
  position: y = "bottom-right",
  onClick: v,
  onNodeClick: b,
  pannable: _ = !1,
  zoomable: k = !1,
  ariaLabel: C,
  inversePan: N,
  zoomStep: E = 1,
  offsetScale: M = 5
}) {
  const z = nt(), j = w.useRef(null), { boundingRect: A, panZoom: L, viewBB: V, rfId: X, translateExtent: Y, flowWidth: J, flowHeight: U, ariaLabelConfig: R } = Be(oT, iT), H = (e == null ? void 0 : e.width) ?? tT, F = (e == null ? void 0 : e.height) ?? nT, W = A.width / H, D = A.height / F, $ = Math.max(W, D), O = $ * H, T = $ * F, I = M * $, Q = A.x - (O - A.width) / 2 - I, ne = A.y - (T - A.height) / 2 - I, te = O + I * 2, ee = T + I * 2, ue = `${sT}-${X}`, q = w.useRef(0), ie = w.useRef();
  q.current = $, w.useEffect(() => {
    const le = z.getState().panZoom;
    if (j.current && le)
      return ie.current = hR({
        domNode: j.current,
        panZoom: le,
        getTransform: () => z.getState().transform,
        getViewScale: () => q.current
      }), () => {
        var ye;
        (ye = ie.current) == null || ye.destroy();
      };
  }, [L]), w.useEffect(() => {
    var le;
    (le = ie.current) == null || le.update({
      translateExtent: Y,
      width: J,
      height: U,
      inversePan: N,
      pannable: _,
      zoomStep: E,
      zoomable: k
    });
  }, [_, k, N, E, Y, J, U]);
  const K = v ? (le) => {
    var Ie;
    const [ye, Pe] = ((Ie = ie.current) == null ? void 0 : Ie.pointer(le)) || [0, 0];
    v(le, { x: ye, y: Pe });
  } : void 0, ce = w.useCallback((le, ye) => {
    const Pe = z.getState().nodeLookup.get(ye).internals.userNode;
    b == null || b(le, Pe);
  }, [b]), ae = b ? ce : void 0, fe = C ?? R["minimap.ariaLabel"];
  return m.jsx(Vu, { position: y, style: {
    ...e,
    "--xy-minimap-background-color-props": typeof p == "string" ? p : void 0,
    "--xy-minimap-mask-background-color-props": typeof f == "string" ? f : void 0,
    "--xy-minimap-mask-stroke-color-props": typeof h == "string" ? h : void 0,
    "--xy-minimap-mask-stroke-width-props": typeof g == "number" ? g * $ : void 0,
    "--xy-minimap-node-background-color-props": typeof i == "string" ? i : void 0,
    "--xy-minimap-node-stroke-color-props": typeof r == "string" ? r : void 0,
    "--xy-minimap-node-stroke-width-props": typeof c == "number" ? c : void 0
  }, className: kt(["react-flow__minimap", t]), "data-testid": "rf__minimap", children: m.jsxs("svg", { width: H, height: F, viewBox: `${Q} ${ne} ${te} ${ee}`, className: "react-flow__minimap-svg", role: "img", "aria-labelledby": ue, ref: j, onClick: K, children: [fe && m.jsx("title", { id: ue, children: fe }), m.jsx(eT, { onClick: ae, nodeColor: i, nodeStrokeColor: r, nodeBorderRadius: a, nodeClassName: s, nodeStrokeWidth: c, nodeComponent: u }), m.jsx("path", { className: "react-flow__minimap-mask", d: `M${Q - I},${ne - I}h${te + I * 2}v${ee + I * 2}h${-te - I * 2}z
        M${V.x},${V.y}h${V.width}v${V.height}h${-V.width}z`, fillRule: "evenodd", pointerEvents: "none" })] }) });
}
hk.displayName = "MiniMap";
const aT = w.memo(hk), lT = (e) => (t) => e ? `${Math.max(1 / t.transform[2], 1)}` : void 0, cT = {
  [_i.Line]: "right",
  [_i.Handle]: "bottom-right"
};
function uT({ nodeId: e, position: t, variant: r = _i.Handle, className: i, style: s = void 0, children: a, color: c, minWidth: u = 10, minHeight: p = 10, maxWidth: f = Number.MAX_VALUE, maxHeight: h = Number.MAX_VALUE, keepAspectRatio: g = !1, resizeDirection: y, autoScale: v = !0, shouldResize: b, onResizeStart: _, onResize: k, onResizeEnd: C }) {
  const N = W2(), E = typeof e == "string" ? e : N, M = nt(), z = w.useRef(null), j = r === _i.Handle, A = Be(w.useCallback(lT(j && v), [j, v]), ut), L = w.useRef(null), V = t ?? cT[r];
  w.useEffect(() => {
    if (!(!z.current || !E))
      return L.current || (L.current = PR({
        domNode: z.current,
        nodeId: E,
        getStoreItems: () => {
          const { nodeLookup: Y, transform: J, snapGrid: U, snapToGrid: R, nodeOrigin: H, domNode: F } = M.getState();
          return {
            nodeLookup: Y,
            transform: J,
            snapGrid: U,
            snapToGrid: R,
            nodeOrigin: H,
            paneDomNode: F
          };
        },
        onChange: (Y, J) => {
          const { triggerNodeChanges: U, nodeLookup: R, parentLookup: H, nodeOrigin: F } = M.getState(), W = [], D = { x: Y.x, y: Y.y }, $ = R.get(E);
          if ($ && $.expandParent && $.parentId) {
            const O = $.origin ?? F, T = Y.width ?? $.measured.width ?? 0, I = Y.height ?? $.measured.height ?? 0, Q = {
              id: $.id,
              parentId: $.parentId,
              rect: {
                width: T,
                height: I,
                ...d2({
                  x: Y.x ?? $.position.x,
                  y: Y.y ?? $.position.y
                }, { width: T, height: I }, $.parentId, R, O)
              }
            }, ne = sm([Q], R, H, F);
            W.push(...ne), D.x = Y.x ? Math.max(O[0] * T, Y.x) : void 0, D.y = Y.y ? Math.max(O[1] * I, Y.y) : void 0;
          }
          if (D.x !== void 0 && D.y !== void 0) {
            const O = {
              id: E,
              type: "position",
              position: { ...D }
            };
            W.push(O);
          }
          if (Y.width !== void 0 && Y.height !== void 0) {
            const T = {
              id: E,
              type: "dimensions",
              resizing: !0,
              setAttributes: y ? y === "horizontal" ? "width" : "height" : !0,
              dimensions: {
                width: Y.width,
                height: Y.height
              }
            };
            W.push(T);
          }
          for (const O of J) {
            const T = {
              ...O,
              type: "position"
            };
            W.push(T);
          }
          U(W);
        },
        onEnd: ({ width: Y, height: J }) => {
          const U = {
            id: E,
            type: "dimensions",
            resizing: !1,
            dimensions: {
              width: Y,
              height: J
            }
          };
          M.getState().triggerNodeChanges([U]);
        }
      })), L.current.update({
        controlPosition: V,
        boundaries: {
          minWidth: u,
          minHeight: p,
          maxWidth: f,
          maxHeight: h
        },
        keepAspectRatio: g,
        resizeDirection: y,
        onResizeStart: _,
        onResize: k,
        onResizeEnd: C,
        shouldResize: b
      }), () => {
        var Y;
        (Y = L.current) == null || Y.destroy();
      };
  }, [
    V,
    u,
    p,
    f,
    h,
    g,
    _,
    k,
    C,
    b
  ]);
  const X = V.split("-");
  return m.jsx("div", { className: kt(["react-flow__resize-control", "nodrag", ...X, r, i]), ref: z, style: {
    ...s,
    scale: A,
    ...c && { [j ? "backgroundColor" : "borderColor"]: c }
  }, children: a });
}
const Kv = w.memo(uT);
function dT({ nodeId: e, isVisible: t = !0, handleClassName: r, handleStyle: i, lineClassName: s, lineStyle: a, color: c, minWidth: u = 10, minHeight: p = 10, maxWidth: f = Number.MAX_VALUE, maxHeight: h = Number.MAX_VALUE, keepAspectRatio: g = !1, autoScale: y = !0, shouldResize: v, onResizeStart: b, onResize: _, onResizeEnd: k }) {
  return t ? m.jsxs(m.Fragment, { children: [SR.map((C) => m.jsx(Kv, { className: s, style: a, nodeId: e, position: C, variant: _i.Line, color: c, minWidth: u, minHeight: p, maxWidth: f, maxHeight: h, onResizeStart: b, keepAspectRatio: g, autoScale: y, shouldResize: v, onResize: _, onResizeEnd: k }, C)), _R.map((C) => m.jsx(Kv, { className: r, style: i, nodeId: e, position: C, color: c, minWidth: u, minHeight: p, maxWidth: f, maxHeight: h, onResizeStart: b, keepAspectRatio: g, autoScale: y, shouldResize: v, onResize: _, onResizeEnd: k }, C))] }) : null;
}
function mk(e) {
  var t, r, i = "";
  if (typeof e == "string" || typeof e == "number") i += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = mk(e[t])) && (i && (i += " "), i += r);
  } else for (r in e) e[r] && (i && (i += " "), i += r);
  return i;
}
function gk() {
  for (var e, t, r = 0, i = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = mk(e)) && (i && (i += " "), i += t);
  return i;
}
const fT = (e, t) => {
  const r = new Array(e.length + t.length);
  for (let i = 0; i < e.length; i++)
    r[i] = e[i];
  for (let i = 0; i < t.length; i++)
    r[e.length + i] = t[i];
  return r;
}, pT = (e, t) => ({
  classGroupId: e,
  validator: t
}), yk = (e = /* @__PURE__ */ new Map(), t = null, r) => ({
  nextPart: e,
  validators: t,
  classGroupId: r
}), wu = "-", Qv = [], hT = "arbitrary..", mT = (e) => {
  const t = yT(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: i
  } = e;
  return {
    getClassGroupId: (c) => {
      if (c.startsWith("[") && c.endsWith("]"))
        return gT(c);
      const u = c.split(wu), p = u[0] === "" && u.length > 1 ? 1 : 0;
      return vk(u, p, t);
    },
    getConflictingClassGroupIds: (c, u) => {
      if (u) {
        const p = i[c], f = r[c];
        return p ? f ? fT(f, p) : p : f || Qv;
      }
      return r[c] || Qv;
    }
  };
}, vk = (e, t, r) => {
  if (e.length - t === 0)
    return r.classGroupId;
  const s = e[t], a = r.nextPart.get(s);
  if (a) {
    const f = vk(e, t + 1, a);
    if (f) return f;
  }
  const c = r.validators;
  if (c === null)
    return;
  const u = t === 0 ? e.join(wu) : e.slice(t).join(wu), p = c.length;
  for (let f = 0; f < p; f++) {
    const h = c[f];
    if (h.validator(u))
      return h.classGroupId;
  }
}, gT = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const t = e.slice(1, -1), r = t.indexOf(":"), i = t.slice(0, r);
  return i ? hT + i : void 0;
})(), yT = (e) => {
  const {
    theme: t,
    classGroups: r
  } = e;
  return vT(r, t);
}, vT = (e, t) => {
  const r = yk();
  for (const i in e) {
    const s = e[i];
    lm(s, r, i, t);
  }
  return r;
}, lm = (e, t, r, i) => {
  const s = e.length;
  for (let a = 0; a < s; a++) {
    const c = e[a];
    xT(c, t, r, i);
  }
}, xT = (e, t, r, i) => {
  if (typeof e == "string") {
    wT(e, t, r);
    return;
  }
  if (typeof e == "function") {
    bT(e, t, r, i);
    return;
  }
  kT(e, t, r, i);
}, wT = (e, t, r) => {
  const i = e === "" ? t : xk(t, e);
  i.classGroupId = r;
}, bT = (e, t, r, i) => {
  if (_T(e)) {
    lm(e(i), t, r, i);
    return;
  }
  t.validators === null && (t.validators = []), t.validators.push(pT(r, e));
}, kT = (e, t, r, i) => {
  const s = Object.entries(e), a = s.length;
  for (let c = 0; c < a; c++) {
    const [u, p] = s[c];
    lm(p, xk(t, u), r, i);
  }
}, xk = (e, t) => {
  let r = e;
  const i = t.split(wu), s = i.length;
  for (let a = 0; a < s; a++) {
    const c = i[a];
    let u = r.nextPart.get(c);
    u || (u = yk(), r.nextPart.set(c, u)), r = u;
  }
  return r;
}, _T = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, ST = (e) => {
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
}, za = "!", Zv = ":", CT = [], Jv = (e, t, r, i, s) => ({
  modifiers: e,
  hasImportantModifier: t,
  baseClassName: r,
  maybePostfixModifierPosition: i,
  isExternal: s
}), ET = (e) => {
  const {
    prefix: t,
    experimentalParseClassName: r
  } = e;
  let i = (s) => {
    const a = [];
    let c = 0, u = 0, p = 0, f;
    const h = s.length;
    for (let k = 0; k < h; k++) {
      const C = s[k];
      if (c === 0 && u === 0) {
        if (C === Zv) {
          a.push(s.slice(p, k)), p = k + 1;
          continue;
        }
        if (C === "/") {
          f = k;
          continue;
        }
      }
      if (C === "[") c++;
      else if (C === "]") c--;
      else if (C === "(") u++;
      else if (C === ")") u--;
      else if (C === "\\") k++;
      else if (C === '"' || C === "'")
        for (; ++k < h; ) {
          const N = s[k];
          if (N === "\\") k++;
          else if (N === C) break;
        }
    }
    const g = a.length === 0 ? s : s.slice(p);
    let y = g, v = !1;
    g.endsWith(za) ? (y = g.slice(0, -1), v = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      g.startsWith(za) && (y = g.slice(1), v = !0)
    );
    const b = v && g.startsWith(za) ? za.length : 0, _ = f && f > p ? f - p - b : void 0;
    return Jv(a, v, y, _);
  };
  if (t) {
    const s = t + Zv, a = i;
    i = (c) => c.startsWith(s) ? a(c.slice(s.length)) : Jv(CT, !1, c, void 0, !0);
  }
  if (r) {
    const s = i;
    i = (a) => r({
      className: a,
      parseClassName: s
    });
  }
  return i;
}, MT = (e) => {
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
}, NT = (e) => ({
  cache: ST(e.cacheSize),
  parseClassName: ET(e),
  sortModifiers: MT(e),
  postfixLookupClassGroupIds: PT(e),
  ...mT(e)
}), PT = (e) => {
  const t = /* @__PURE__ */ Object.create(null), r = e.postfixLookupClassGroups;
  if (r)
    for (let i = 0; i < r.length; i++)
      t[r[i]] = !0;
  return t;
}, jT = /\s+/, RT = (e, t) => {
  const {
    parseClassName: r,
    getClassGroupId: i,
    getConflictingClassGroupIds: s,
    sortModifiers: a,
    postfixLookupClassGroupIds: c
  } = t, u = [], p = e.trim().split(jT);
  let f = "";
  for (let h = p.length - 1; h >= 0; h -= 1) {
    const g = p[h], {
      isExternal: y,
      modifiers: v,
      hasImportantModifier: b,
      baseClassName: _,
      maybePostfixModifierPosition: k
    } = r(g);
    if (y) {
      f = g + (f.length > 0 ? " " + f : f);
      continue;
    }
    let C = !!k, N;
    if (C) {
      const A = _.substring(0, k);
      N = i(A);
      const L = N && c[N] ? i(_) : void 0;
      L && L !== N && (N = L, C = !1);
    } else
      N = i(_);
    if (!N) {
      if (!C) {
        f = g + (f.length > 0 ? " " + f : f);
        continue;
      }
      if (N = i(_), !N) {
        f = g + (f.length > 0 ? " " + f : f);
        continue;
      }
      C = !1;
    }
    const E = v.length === 0 ? "" : v.length === 1 ? v[0] : a(v).join(":"), M = b ? E + za : E, z = M + N;
    if (u.indexOf(z) > -1)
      continue;
    u.push(z);
    const j = s(N, C);
    for (let A = 0; A < j.length; ++A) {
      const L = j[A];
      u.push(M + L);
    }
    f = g + (f.length > 0 ? " " + f : f);
  }
  return f;
}, IT = (...e) => {
  let t = 0, r, i, s = "";
  for (; t < e.length; )
    (r = e[t++]) && (i = wk(r)) && (s && (s += " "), s += i);
  return s;
}, wk = (e) => {
  if (typeof e == "string")
    return e;
  let t, r = "";
  for (let i = 0; i < e.length; i++)
    e[i] && (t = wk(e[i])) && (r && (r += " "), r += t);
  return r;
}, TT = (e, ...t) => {
  let r, i, s, a;
  const c = (p) => {
    const f = t.reduce((h, g) => g(h), e());
    return r = NT(f), i = r.cache.get, s = r.cache.set, a = u, u(p);
  }, u = (p) => {
    const f = i(p);
    if (f)
      return f;
    const h = RT(p, r);
    return s(p, h), h;
  };
  return a = c, (...p) => a(IT(...p));
}, DT = [], Mt = (e) => {
  const t = (r) => r[e] || DT;
  return t.isThemeGetter = !0, t.themeKey = e, t;
}, bk = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, kk = /^\((?:(\w[\w-]*):)?(.+)\)$/i, zT = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, AT = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, OT = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, _k = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, LT = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, $T = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, FT = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Eo = (e) => zT.test(e), Fe = (e) => !!e && !Number.isNaN(Number(e)), pr = (e) => !!e && Number.isInteger(Number(e)), kp = (e) => e.endsWith("%") && Fe(e.slice(0, -1)), Or = (e) => AT.test(e), Sk = () => !0, HT = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  OT.test(e) && !_k.test(e)
), VT = (e) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  LT.test(e) && !_k.test(e)
), cm = () => !1, BT = (e) => $T.test(e), WT = (e) => FT.test(e), UT = (e) => !_e(e) && !Ce(e), YT = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), GT = (e) => qr(e, Mk, cm), _e = (e) => bk.test(e), li = (e) => qr(e, Nk, HT), XT = (e) => qr(e, Pk, VT), qT = (e) => qr(e, iD, Fe), KT = (e) => qr(e, Rk, Sk), QT = (e) => qr(e, jk, cm), ZT = (e) => qr(e, Ck, cm), JT = (e) => qr(e, Ek, WT), zc = (e) => qr(e, Ik, BT), Ce = (e) => kk.test(e), ds = (e) => Oo(e, Nk), eD = (e) => Oo(e, Pk, !0), tD = (e) => Oo(e, jk), ex = (e) => Oo(e, Ck), nD = (e) => Oo(e, Mk), rD = (e) => Oo(e, Ek), Ac = (e) => Oo(e, Ik, !0), oD = (e) => Oo(e, Rk, !0), qr = (e, t, r) => {
  const i = bk.exec(e);
  return i ? i[1] ? t(i[1]) : r(i[2]) : !1;
}, Oo = (e, t, r = !1) => {
  const i = kk.exec(e);
  return i ? i[1] ? t(i[1]) : r : !1;
}, Ck = (e) => e === "position" || e === "percentage", Ek = (e) => e === "image" || e === "url", Mk = (e) => e === "length" || e === "size" || e === "bg-size", Nk = (e) => e === "length", Pk = (e) => e !== "color", iD = (e) => e === "number", jk = (e) => e === "family-name", Rk = (e) => e === "number" || e === "weight", Ik = (e) => e === "shadow", sD = () => {
  const e = Mt("color"), t = Mt("font"), r = Mt("text"), i = Mt("font-weight"), s = Mt("tracking"), a = Mt("leading"), c = Mt("breakpoint"), u = Mt("container"), p = Mt("spacing"), f = Mt("radius"), h = Mt("shadow"), g = Mt("inset-shadow"), y = Mt("text-shadow"), v = Mt("drop-shadow"), b = Mt("blur"), _ = Mt("perspective"), k = Mt("aspect"), C = Mt("ease"), N = Mt("animate"), E = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], M = () => [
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
  ], z = () => [...M(), Ce, _e], j = () => ["auto", "hidden", "clip", "visible", "scroll"], A = () => ["auto", "contain", "none"], L = () => [Ce, _e, p], V = () => [Eo, "full", "auto", ...L()], X = () => [pr, "none", "subgrid", Ce, _e], Y = () => ["auto", {
    span: ["full", pr, Ce, _e]
  }, pr, Ce, _e], J = () => [pr, "auto", Ce, _e], U = () => ["auto", "min", "max", "fr", Ce, _e], R = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], H = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], F = () => ["auto", ...L()], W = () => [Eo, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...L()], D = () => [u, Eo, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...L()], $ = () => [Eo, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...L()], O = () => [e, Ce, _e], T = () => [...M(), ex, ZT, {
    position: [Ce, _e]
  }], I = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], Q = () => ["auto", "cover", "contain", nD, GT, {
    size: [Ce, _e]
  }], ne = () => [kp, ds, li], te = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    f,
    Ce,
    _e
  ], ee = () => ["", Fe, ds, li], ue = () => ["solid", "dashed", "dotted", "double"], q = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], ie = () => [Fe, kp, eD, XT], K = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    b,
    Ce,
    _e
  ], ce = () => ["none", Fe, Ce, _e], ae = () => ["none", Fe, Ce, _e], fe = () => [Fe, Ce, _e], le = () => [Eo, "full", ...L()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [Or],
      breakpoint: [Or],
      color: [Sk],
      container: [Or],
      "drop-shadow": [Or],
      ease: ["in", "out", "in-out"],
      font: [UT],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [Or],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [Or],
      shadow: [Or],
      spacing: ["px", Fe],
      text: [Or],
      "text-shadow": [Or],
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
        aspect: ["auto", "square", Eo, _e, Ce, k]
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
        "@container": ["", "normal", "size", Ce, _e]
      }],
      /**
       * Container Name
       * @see https://tailwindcss.com/docs/responsive-design#named-containers
       */
      "container-named": [YT],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [Fe, "auto", _e, Ce, u]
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
        object: z()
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
        overscroll: A()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": A()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": A()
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
        z: [pr, "auto", Ce, _e]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [Eo, "full", "auto", u, ...L()]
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
        flex: [Fe, Eo, "auto", "initial", "none", Ce, _e]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", Fe, Ce, _e]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", Fe, Ce, _e]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [pr, "first", "last", "none", Ce, _e]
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
        col: Y()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": J()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": J()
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
        row: Y()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": J()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": J()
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
        "auto-cols": U()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": U()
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
        justify: [...R(), "normal"]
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
        content: ["normal", ...R()]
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
        "place-content": R()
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
        size: W()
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
        w: [u, "screen", ...W()]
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
          ...W()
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
          ...W()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...W()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...W()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", "none", ...W()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", r, ds, li]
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
        font: [i, oD, KT]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", kp, _e]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [tD, QT, t]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [_e]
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
        tracking: [s, Ce, _e]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [Fe, "none", Ce, _e]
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
        "list-image": ["none", Ce, _e]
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
        list: ["disc", "decimal", "none", Ce, _e]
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
        decoration: [...ue(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [Fe, "from-font", "auto", ds, ex, li]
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
        "underline-offset": [Fe, "auto", Ce, _e]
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
        tab: [pr, Ce, _e]
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", Ce, _e]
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
        content: ["none", Ce, _e]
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
        bg: I()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: Q()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, pr, Ce, _e],
          radial: ["", Ce, _e],
          conic: ["", pr, Ce, _e]
        }, rD, JT]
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
        from: ne()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: ne()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: ne()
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
        border: ee()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": ee()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": ee()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": ee()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": ee()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": ee()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": ee()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": ee()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": ee()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": ee()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": ee()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": ee()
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
        "divide-y": ee()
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
        border: [...ue(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...ue(), "hidden", "none"]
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
        outline: [...ue(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [Fe, Ce, _e]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", Fe, ds, li]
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
          Ac,
          zc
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
        "inset-shadow": ["none", g, Ac, zc]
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
        ring: ee()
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
        "ring-offset": [Fe, li]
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
        "inset-ring": ee()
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
        "text-shadow": ["none", y, Ac, zc]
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
        opacity: [Fe, Ce, _e]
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
        "mask-linear": [Fe]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": ie()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": ie()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": O()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": O()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": ie()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": ie()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": O()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": O()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": ie()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": ie()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": O()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": O()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": ie()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": ie()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": O()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": O()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": ie()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": ie()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": O()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": O()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": ie()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": ie()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": O()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": O()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": ie()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": ie()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": O()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": O()
      }],
      "mask-image-radial": [{
        "mask-radial": [Ce, _e]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": ie()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": ie()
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
        "mask-conic": [Fe]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": ie()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": ie()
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
        mask: I()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: Q()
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
        mask: ["none", Ce, _e]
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
          Ce,
          _e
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
        brightness: [Fe, Ce, _e]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [Fe, Ce, _e]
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
          Ac,
          zc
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
        grayscale: ["", Fe, Ce, _e]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [Fe, Ce, _e]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", Fe, Ce, _e]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [Fe, Ce, _e]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", Fe, Ce, _e]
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
          Ce,
          _e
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
        "backdrop-brightness": [Fe, Ce, _e]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [Fe, Ce, _e]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", Fe, Ce, _e]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [Fe, Ce, _e]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", Fe, Ce, _e]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [Fe, Ce, _e]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [Fe, Ce, _e]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", Fe, Ce, _e]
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
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", Ce, _e]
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
        duration: [Fe, "initial", Ce, _e]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", C, Ce, _e]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [Fe, Ce, _e]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", N, Ce, _e]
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
        perspective: [_, Ce, _e]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": z()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: ce()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": ce()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": ce()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": ce()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: ae()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": ae()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": ae()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": ae()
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
        skew: fe()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": fe()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": fe()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [Ce, _e, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: z()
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
        translate: le()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": le()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": le()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": le()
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
        zoom: [pr, Ce, _e]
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", Ce, _e]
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
        "will-change": ["auto", "scroll", "contents", "transform", Ce, _e]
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
        stroke: [Fe, ds, li, qT]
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
}, aD = /* @__PURE__ */ TT(sD), He = (...e) => aD(gk(e)), wt = () => Math.random().toString(36).slice(2, 10);
let um = null;
const ih = /* @__PURE__ */ new Set();
function lD(e) {
  um = e, ih.forEach((t) => t());
}
const cD = (e) => (ih.add(e), () => void ih.delete(e));
function zn(e) {
  return w.useSyncExternalStore(cD, () => e(um));
}
const In = (e) => um.callWS(e), qn = (e) => (e == null ? void 0 : e.message) ?? String(e), zs = {
  sensor: { label: "Capteur", description: "Une valeur calculée : nombre ou texte.", icon: Pu },
  binary_sensor: { label: "Capteur binaire", description: "Vrai ou faux selon vos conditions.", icon: Dh },
  number: { label: "Nombre", description: "Un réglage numérique qui peut agir.", icon: su },
  switch: { label: "Interrupteur", description: "Marche / arrêt avec vos actions.", icon: au },
  button: { label: "Bouton", description: "Lance des actions à l'appui.", icon: g1 },
  select: { label: "Liste", description: "Un choix parmi des options.", icon: Vp },
  text: { label: "Texte", description: "Un champ texte modifiable.", icon: $a }
}, Tk = {
  label: "Automatisation",
  description: "Réagit à un changement, une heure ou une condition, puis agit.",
  icon: RM
}, dm = (e) => e === "automation" ? Tk : zs[e], Dk = {
  number: "#3b82f6",
  bool: "#10b981",
  text: "#f59e0b",
  list: "#8b5cf6",
  any: "#94a3b8",
  exec: "#f43f5e"
}, fm = {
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
  sub: "#06b6d4",
  note: "#f59e0b"
};
function Dn(e) {
  return e == null ? "indisponible" : typeof e == "boolean" ? e ? "vrai" : "faux" : typeof e == "number" ? String(Math.round(e * 1e4) / 1e4) : Array.isArray(e) ? `[${e.map(Dn).join(", ")}]` : String(e);
}
const zk = { µs: 1e-6, ms: 1e-3, s: 1, min: 60, h: 3600, d: 86400, j: 86400, w: 604800 }, pm = (e) => !!e && Object.prototype.hasOwnProperty.call(zk, e);
function Ak(e, t) {
  const r = Math.abs(e) * zk[t], i = e < 0 && r > 0 ? "−" : "", s = (f) => String(Math.round(f * 10) / 10).replace(".", ",");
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
  return i + p.map(([f, h], g) => `${g ? String(f).padStart(2, "0") : f} ${h}`).join(" ");
}
function Ok(e, t) {
  const r = typeof e == "number" ? e : typeof e == "string" && e.trim() ? Number(e) : NaN;
  if (!Number.isFinite(r)) return Dn(e);
  if (pm(t)) return Ak(r, t);
  const i = Dn(r);
  return t ? `${i} ${t}` : i;
}
function cl(e, t) {
  const r = Number(e);
  return !e.trim() || !Number.isFinite(r) ? e : Ok(Math.round(r * 100) / 100, t);
}
function uD(e, t) {
  const r = URL.createObjectURL(new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }));
  Object.assign(document.createElement("a"), { href: r, download: `${e}.json` }).click(), URL.revokeObjectURL(r);
}
function hm(e, t = Date.now() / 1e3) {
  const r = Math.max(0, t - e);
  return r < 60 ? "à l'instant" : r < 3600 ? `il y a ${Math.floor(r / 60)} min` : r < 86400 ? `il y a ${Math.floor(r / 3600)} h` : new Date(e * 1e3).toLocaleDateString("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}
const tx = (e) => new Date(e * 1e3).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
var dD = Object.defineProperty, Fs = (e, t) => dD(e, "name", { value: t, configurable: !0 }), Lk = !!(typeof window < "u" && window.document && window.document.createElement);
function je(e, t, { checkForDefaultPrevented: r = !0 } = {}) {
  return /* @__PURE__ */ Fs(function(s) {
    if (e == null || e(s), r === !1 || !s || !s.defaultPrevented)
      return t == null ? void 0 : t(s);
  }, "handleEvent");
}
Fs(je, "composeEventHandlers");
function fD(e) {
  var t;
  if (!Lk)
    throw new Error("Cannot access window outside of the DOM");
  return ((t = e == null ? void 0 : e.ownerDocument) == null ? void 0 : t.defaultView) ?? window;
}
Fs(fD, "getOwnerWindow");
function sh(e) {
  if (!Lk)
    throw new Error("Cannot access document outside of the DOM");
  return (e == null ? void 0 : e.ownerDocument) ?? document;
}
Fs(sh, "getOwnerDocument");
function $k(e, t = !1) {
  const { activeElement: r } = sh(e);
  if (!(r != null && r.nodeName))
    return null;
  if (Fk(r) && r.contentDocument)
    return $k(r.contentDocument.body, t);
  if (t) {
    const i = r.getAttribute("aria-activedescendant");
    if (i) {
      const s = sh(r).getElementById(i);
      if (s)
        return s;
    }
  }
  return r;
}
Fs($k, "getActiveElement");
function Fk(e) {
  return e.tagName === "IFRAME";
}
Fs(Fk, "isFrame");
var pD = Object.defineProperty, mm = (e, t) => pD(e, "name", { value: t, configurable: !0 });
function ah(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
mm(ah, "setRef");
function Si(...e) {
  return (t) => {
    let r = !1;
    const i = e.map((s) => {
      const a = ah(s, t);
      return !r && typeof a == "function" && (r = !0), a;
    });
    if (r)
      return () => {
        for (let s = 0; s < i.length; s++) {
          const a = i[s];
          typeof a == "function" ? a() : ah(e[s], null);
        }
      };
  };
}
mm(Si, "composeRefs");
function We(...e) {
  return w.useCallback(Si(...e), e);
}
mm(We, "useComposedRefs");
var hD = Object.defineProperty, Tn = (e, t) => hD(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function mD(e, t) {
  const r = w.createContext(t);
  r.displayName = e + "Context";
  const i = /* @__PURE__ */ Tn((a) => {
    const { children: c, ...u } = a, p = w.useMemo(() => u, Object.values(u));
    return /* @__PURE__ */ m.jsx(r.Provider, { value: p, children: c });
  }, "Provider");
  i.displayName = e + "Provider";
  function s(a, c = {}) {
    const { optional: u = !1 } = c, p = w.useContext(r);
    if (p) return p;
    if (t !== void 0) return t;
    if (!u)
      throw new Error(`\`${a}\` must be used within \`${e}\``);
  }
  return Tn(s, "useContext"), [i, s];
}
Tn(mD, "createContext");
// @__NO_SIDE_EFFECTS__
function On(e, t = []) {
  let r = [];
  function i(a, c) {
    const u = w.createContext(c);
    u.displayName = a + "Context";
    const p = r.length;
    r = [...r, c];
    const f = /* @__PURE__ */ Tn((g) => {
      var C;
      const { scope: y, children: v, ...b } = g, _ = ((C = y == null ? void 0 : y[e]) == null ? void 0 : C[p]) || u, k = w.useMemo(() => b, Object.values(b));
      return /* @__PURE__ */ m.jsx(_.Provider, { value: k, children: v });
    }, "Provider");
    f.displayName = a + "Provider";
    function h(g, y, v = {}) {
      var C;
      const { optional: b = !1 } = v, _ = ((C = y == null ? void 0 : y[e]) == null ? void 0 : C[p]) || u, k = w.useContext(_);
      if (k) return k;
      if (c !== void 0) return c;
      if (!b)
        throw new Error(`\`${g}\` must be used within \`${a}\``);
    }
    return Tn(h, "useContext"), [f, h];
  }
  Tn(i, "createContext");
  const s = /* @__PURE__ */ Tn(() => {
    const a = r.map((c) => w.createContext(c));
    return /* @__PURE__ */ Tn(function(u) {
      const p = (u == null ? void 0 : u[e]) || a;
      return w.useMemo(
        () => ({ [`__scope${e}`]: { ...u, [e]: p } }),
        [u, p]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = e, [i, Hk(s, ...t)];
}
Tn(On, "createContextScope");
function Hk(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const r = /* @__PURE__ */ Tn(() => {
    const i = e.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ Tn(function(a) {
      const c = i.reduce((u, { useScope: p, scopeName: f }) => {
        const g = p(a)[`__scope${f}`];
        return { ...u, ...g };
      }, {});
      return w.useMemo(() => ({ [`__scope${t.scopeName}`]: c }), [c]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = t.scopeName, r;
}
Tn(Hk, "composeContextScopes");
var yt = globalThis != null && globalThis.document ? w.useLayoutEffect : () => {
}, gD = Object.defineProperty, yD = (e, t) => gD(e, "name", { value: t, configurable: !0 }), vD = Pi[" useId ".trim().toString()] || (() => {
}), xD = 0;
function Rt(e) {
  const [t, r] = w.useState(vD());
  return yt(() => {
    e || r((i) => i ?? String(xD++));
  }, [e]), e || (t ? `radix-${t}` : "");
}
yD(Rt, "useId");
var wD = Object.defineProperty, bD = (e, t) => wD(e, "name", { value: t, configurable: !0 }), nx = Pi[" useEffectEvent ".trim().toString()], rx = Pi[" useInsertionEffect ".trim().toString()];
function Vk(e) {
  if (typeof nx == "function")
    return nx(e);
  const t = w.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof rx == "function" ? rx(() => {
    t.current = e;
  }) : yt(() => {
    t.current = e;
  }), w.useMemo(() => ((...r) => {
    var i;
    return (i = t.current) == null ? void 0 : i.call(t, ...r);
  }), []);
}
bD(Vk, "useEffectEvent");
var kD = Object.defineProperty, ul = (e, t) => kD(e, "name", { value: t, configurable: !0 }), _D = Pi[" useInsertionEffect ".trim().toString()] || yt;
function Yr({
  prop: e,
  defaultProp: t,
  onChange: r = /* @__PURE__ */ ul(() => {
  }, "onChange"),
  caller: i
}) {
  const [s, a, c] = Bk({
    defaultProp: t,
    onChange: r
  }), u = e !== void 0, p = u ? e : s, f = w.useCallback(
    (h) => {
      var g;
      if (u) {
        const y = Wk(h) ? h(e) : h;
        y !== e && ((g = c.current) == null || g.call(c, y));
      } else
        a(h);
    },
    [u, e, a, c]
  );
  return [p, f];
}
ul(Yr, "useControllableState");
function Bk({
  defaultProp: e,
  onChange: t
}) {
  const [r, i] = w.useState(e), s = w.useRef(r), a = w.useRef(t);
  return _D(() => {
    a.current = t;
  }, [t]), w.useEffect(() => {
    var c;
    s.current !== r && ((c = a.current) == null || c.call(a, r), s.current = r);
  }, [r, s]), [r, i, a];
}
ul(Bk, "useUncontrolledState");
function Wk(e) {
  return typeof e == "function";
}
ul(Wk, "isFunction");
var ox = Symbol("RADIX:SYNC_STATE");
function SD(e, t, r, i) {
  const { prop: s, defaultProp: a, onChange: c, caller: u } = t, p = s !== void 0, f = Vk(c), h = [{ ...r, state: a }];
  i && h.push(i);
  const [g, y] = w.useReducer(
    (k, C) => {
      if (C.type === ox)
        return { ...k, state: C.state };
      const N = e(k, C);
      return p && !Object.is(N.state, k.state) && f(N.state), N;
    },
    ...h
  ), v = g.state, b = w.useRef(v);
  w.useEffect(() => {
    b.current !== v && (b.current = v, p || f(v));
  }, [v, b, p]);
  const _ = w.useMemo(() => s !== void 0 ? { ...g, state: s } : g, [g, s]);
  return w.useEffect(() => {
    p && !Object.is(s, g.state) && y({ type: ox, state: s });
  }, [s, g.state, p]), [_, y];
}
ul(SD, "useControllableStateReducer");
var CD = Object.defineProperty, _n = (e, t) => CD(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function nr(e) {
  const t = w.forwardRef((r, i) => {
    let { children: s, ...a } = r, c = null, u = !1;
    const p = [];
    s = Qk(s), w.Children.forEach(s, (y) => {
      var v;
      if (qk(y)) {
        u = !0;
        const b = y;
        let _ = "child" in b.props ? b.props.child : b.props.children;
        for (; gm(_) && typeof bu == "function"; )
          _ = bu(_._payload);
        c = MD(b, _), p.push((v = c == null ? void 0 : c.props) == null ? void 0 : v.children);
      } else
        p.push(y);
    }), c ? c = w.cloneElement(c, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !u && w.Children.count(s) === 1 && w.isValidElement(s) && (c = s)
    );
    const f = c ? Xk(c) : void 0, h = We(i, f);
    if (!c) {
      if (s || s === 0)
        throw new Error(
          u ? jD(e) : PD(e)
        );
      return s;
    }
    const g = Gk(a, c.props ?? {});
    return c.type !== w.Fragment && (g.ref = i ? h : f), w.cloneElement(c, g);
  });
  return t.displayName = `${e}.Slot`, t;
}
_n(nr, "createSlot");
var ED = /* @__PURE__ */ nr("Slot"), Uk = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function Yk(e) {
  const t = /* @__PURE__ */ _n((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return t.displayName = `${e}.Slottable`, t.__radixId = Uk, t;
}
_n(Yk, "createSlottable");
var MD = /* @__PURE__ */ _n((e, t) => "child" in e.props ? w.isValidElement(t) ? w.cloneElement(t, void 0, e.props.children(t.props.children)) : null : w.isValidElement(t) ? t : null, "getSlottableElementFromSlottable");
function Gk(e, t) {
  const r = { ...t };
  for (const i in t) {
    const s = e[i], a = t[i];
    /^on[A-Z]/.test(i) ? s && a ? r[i] = (...u) => {
      const p = a(...u);
      return s(...u), p;
    } : s && (r[i] = s) : i === "style" ? r[i] = { ...s, ...a } : i === "className" ? r[i] = [s, a].filter(Boolean).join(" ") : i === "aria-describedby" && (r[i] = Zk(a, s));
  }
  return { ...e, ...r };
}
_n(Gk, "mergeProps");
function Xk(e) {
  var i, s;
  let t = (i = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : i.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
_n(Xk, "getElementRef");
function qk(e) {
  return w.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Uk;
}
_n(qk, "isSlottable");
var ND = Symbol.for("react.lazy");
function gm(e) {
  return e != null && typeof e == "object" && "$$typeof" in e && e.$$typeof === ND && "_payload" in e && Kk(e._payload);
}
_n(gm, "isLazyComponent");
function Kk(e) {
  return typeof e == "object" && e !== null && "then" in e;
}
_n(Kk, "isPromiseLike");
function Qk(e) {
  let t = e;
  for (; gm(t) && typeof bu == "function"; )
    t = bu(t._payload);
  return t;
}
_n(Qk, "useUnwrappedLazy");
function Zk(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
_n(Zk, "concatAriaDescribedby");
var PD = /* @__PURE__ */ _n((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), jD = /* @__PURE__ */ _n((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), bu = Pi[" use ".trim().toString()], RD = Object.defineProperty, ID = (e, t) => RD(e, "name", { value: t, configurable: !0 }), TD = [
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
], Ue = TD.reduce((e, t) => {
  const r = /* @__PURE__ */ nr(`Primitive.${t}`), i = w.forwardRef((s, a) => {
    const { asChild: c, ...u } = s, p = c ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ m.jsx(p, { ...u, ref: a });
  });
  return i.displayName = `Primitive.${t}`, { ...e, [t]: i };
}, {});
function ym(e, t) {
  e && $s.flushSync(() => e.dispatchEvent(t));
}
ID(ym, "dispatchDiscreteCustomEvent");
var DD = Object.defineProperty, zD = (e, t) => DD(e, "name", { value: t, configurable: !0 }), ix = Pi[" useInsertionEffect ".trim().toString()];
function An(e) {
  const t = w.useRef(e);
  return typeof ix == "function" ? ix(() => {
    t.current = e;
  }) : yt(() => {
    t.current = e;
  }), w.useMemo(() => ((...r) => {
    var i;
    return (i = t.current) == null ? void 0 : i.call(t, ...r);
  }), []);
}
zD(An, "useCallbackRef");
var AD = Object.defineProperty, At = (e, t) => AD(e, "name", { value: t, configurable: !0 }), lh = "dismissableLayer.update", OD = "dismissableLayer.pointerDownOutside", LD = "dismissableLayer.focusOutside", sx, Jk = w.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), dl = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ At(function(t, r) {
    const {
      disableOutsidePointerEvents: i = !1,
      deferPointerDownOutside: s = !1,
      onEscapeKeyDown: a,
      onPointerDownOutside: c,
      onFocusOutside: u,
      onInteractOutside: p,
      onDismiss: f,
      ...h
    } = t, g = w.useContext(Jk), [y, v] = w.useState(null), b = (y == null ? void 0 : y.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, _] = w.useState({}), k = We(r, v), C = Array.from(g.layers), [N] = [
      ...g.layersWithOutsidePointerEventsDisabled
    ].slice(-1), E = N ? C.indexOf(N) : -1, M = y ? C.indexOf(y) : -1, z = g.layersWithOutsidePointerEventsDisabled.size > 0, j = M >= E, A = w.useRef(!1), L = t_(
      (J) => {
        c == null || c(J), p == null || p(J), J.defaultPrevented || f == null || f();
      },
      {
        ownerDocument: b,
        deferPointerDownOutside: s,
        isDeferredPointerDownOutsideRef: A,
        dismissableSurfaces: g.dismissableSurfaces,
        shouldHandlePointerDownOutside: w.useCallback(
          (J) => {
            if (!(J instanceof Node))
              return !1;
            const U = [...g.branches].some(
              (R) => R.contains(J)
            );
            return j && !U;
          },
          [g.branches, j]
        )
      }
    ), V = n_((J) => {
      if (s && A.current)
        return;
      const U = J.target;
      [...g.branches].some((H) => H.contains(U)) || (u == null || u(J), p == null || p(J), J.defaultPrevented || f == null || f());
    }, b), X = y ? M === C.length - 1 : !1, Y = An((J) => {
      J.key === "Escape" && (a == null || a(J), !J.defaultPrevented && f && (J.preventDefault(), f()));
    });
    return w.useEffect(() => {
      if (X)
        return b.addEventListener("keydown", Y, { capture: !0 }), () => b.removeEventListener("keydown", Y, { capture: !0 });
    }, [b, X, Y]), w.useEffect(() => {
      if (y)
        return i && (g.layersWithOutsidePointerEventsDisabled.size === 0 && (sx = b.body.style.pointerEvents, b.body.style.pointerEvents = "none"), g.layersWithOutsidePointerEventsDisabled.add(y)), g.layers.add(y), ch(), () => {
          i && (g.layersWithOutsidePointerEventsDisabled.delete(y), g.layersWithOutsidePointerEventsDisabled.size === 0 && (b.body.style.pointerEvents = sx));
        };
    }, [y, b, i, g]), w.useEffect(() => () => {
      y && (g.layers.delete(y), g.layersWithOutsidePointerEventsDisabled.delete(y), ch());
    }, [y, g]), w.useEffect(() => {
      const J = /* @__PURE__ */ At(() => _({}), "handleUpdate");
      return document.addEventListener(lh, J), () => document.removeEventListener(lh, J);
    }, []), /* @__PURE__ */ m.jsx(
      Ue.div,
      {
        ...h,
        ref: k,
        style: {
          pointerEvents: z ? j ? "auto" : "none" : void 0,
          ...t.style
        },
        onFocusCapture: je(t.onFocusCapture, V.onFocusCapture),
        onBlurCapture: je(t.onBlurCapture, V.onBlurCapture),
        onPointerDownCapture: je(
          t.onPointerDownCapture,
          L.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
);
function e_() {
  const e = w.useContext(Jk), [t, r] = w.useState(null);
  return w.useEffect(() => {
    if (t)
      return e.dismissableSurfaces.add(t), () => {
        e.dismissableSurfaces.delete(t);
      };
  }, [t, e.dismissableSurfaces]), r;
}
At(e_, "useDismissableLayerSurface");
var $D = /* @__PURE__ */ At(() => !0, "IS_TRUE");
function t_(e, t) {
  const {
    ownerDocument: r = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: i = !1,
    isDeferredPointerDownOutsideRef: s,
    dismissableSurfaces: a,
    shouldHandlePointerDownOutside: c = $D
  } = t, u = An(e), p = w.useRef(!1), f = w.useRef(!1), h = w.useRef(/* @__PURE__ */ new Map()), g = w.useRef(() => {
  });
  return w.useEffect(() => {
    function y() {
      f.current = !1, s.current = !1, h.current.clear();
    }
    At(y, "resetOutsideInteraction");
    function v() {
      return Array.from(h.current.values()).some(Boolean);
    }
    At(v, "isOutsideInteractionIntercepted");
    function b(E) {
      if (!f.current)
        return;
      const M = E.target;
      M instanceof Node && [...a].some((j) => j.contains(M)) || h.current.set(E.type, !0), E.type === "click" && window.setTimeout(() => {
        f.current && g.current();
      }, 0);
    }
    At(b, "handleInteractionCapture");
    function _(E) {
      f.current && h.current.set(E.type, !1);
    }
    At(_, "handleInteractionBubble");
    const k = /* @__PURE__ */ At((E) => {
      if (E.target && !p.current) {
        let M = function() {
          r.removeEventListener("click", g.current);
          const j = v();
          y(), j || vm(
            OD,
            u,
            z,
            { discrete: !0 }
          );
        };
        if (At(M, "handleAndDispatchPointerDownOutsideEvent"), !c(E.target)) {
          r.removeEventListener("click", g.current), y(), p.current = !1;
          return;
        }
        const z = { originalEvent: E };
        f.current = !0, s.current = i && E.button === 0, h.current.clear(), !i || E.button !== 0 ? M() : (r.removeEventListener("click", g.current), g.current = M, r.addEventListener("click", g.current, { once: !0 }));
      } else
        r.removeEventListener("click", g.current), y();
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
      r.addEventListener(E, b, !0), r.addEventListener(E, _);
    const N = window.setTimeout(() => {
      r.addEventListener("pointerdown", k);
    }, 0);
    return () => {
      window.clearTimeout(N), r.removeEventListener("pointerdown", k), r.removeEventListener("click", g.current);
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
    onPointerDownCapture: /* @__PURE__ */ At(() => p.current = !0, "onPointerDownCapture")
  };
}
At(t_, "usePointerDownOutside");
function n_(e, t = globalThis == null ? void 0 : globalThis.document) {
  const r = An(e), i = w.useRef(!1);
  return w.useEffect(() => {
    const s = /* @__PURE__ */ At((a) => {
      a.target && !i.current && vm(LD, r, { originalEvent: a }, {
        discrete: !1
      });
    }, "handleFocus");
    return t.addEventListener("focusin", s), () => t.removeEventListener("focusin", s);
  }, [t, r]), {
    onFocusCapture: /* @__PURE__ */ At(() => i.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ At(() => i.current = !1, "onBlurCapture")
  };
}
At(n_, "useFocusOutside");
function ch() {
  const e = new CustomEvent(lh);
  document.dispatchEvent(e);
}
At(ch, "dispatchUpdate");
function vm(e, t, r, { discrete: i }) {
  const s = r.originalEvent.target, a = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: r });
  t && s.addEventListener(e, t, { once: !0 }), i ? ym(s, a) : s.dispatchEvent(a);
}
At(vm, "handleAndDispatchCustomEvent");
var FD = Object.defineProperty, bt = (e, t) => FD(e, "name", { value: t, configurable: !0 }), _p = "focusScope.autoFocusOnMount", Sp = "focusScope.autoFocusOnUnmount", ax = { bubbles: !1, cancelable: !0 }, Wu = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ bt(function(t, r) {
    const {
      loop: i = !1,
      trapped: s = !1,
      branches: a,
      onMountAutoFocus: c,
      onUnmountAutoFocus: u,
      ...p
    } = t, [f, h] = w.useState(null), g = An(c), y = An(u), v = w.useRef(null), b = We(r, h), _ = w.useRef(a);
    w.useEffect(() => {
      _.current = a;
    });
    const k = w.useCallback(
      (E) => {
        var M;
        return E ? f != null && f.contains(E) ? !0 : !!((M = _.current) != null && M.some((z) => z.contains(E))) : !1;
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
        let E = function(A) {
          if (C.paused || !f) return;
          const L = A.target;
          k(L) ? v.current = L : Lr(v.current, { select: !0 });
        }, M = function(A) {
          if (C.paused || !f) return;
          const L = A.relatedTarget;
          L !== null && (k(L) || Lr(v.current, { select: !0 }));
        }, z = function(A) {
          if (document.activeElement === document.body)
            for (const V of A)
              V.removedNodes.length > 0 && Lr(f);
        };
        bt(E, "handleFocusIn"), bt(M, "handleFocusOut"), bt(z, "handleMutations"), document.addEventListener("focusin", E), document.addEventListener("focusout", M);
        const j = new MutationObserver(z);
        return f && j.observe(f, { childList: !0, subtree: !0 }), () => {
          document.removeEventListener("focusin", E), document.removeEventListener("focusout", M), j.disconnect();
        };
      }
    }, [s, f, C.paused, k]), w.useEffect(() => {
      if (f) {
        lx.add(C);
        const E = document.activeElement;
        if (!f.contains(E)) {
          const z = new CustomEvent(_p, ax);
          f.addEventListener(_p, g), f.dispatchEvent(z), z.defaultPrevented || (o_(c_(xm(f)), { select: !0 }), document.activeElement === E && Lr(f));
        }
        return () => {
          f.removeEventListener(_p, g);
          const z = f.ownerDocument, j = CustomEvent;
          setTimeout(() => {
            const A = new j(Sp, ax);
            f.addEventListener(Sp, y), f.dispatchEvent(A), A.defaultPrevented || Lr(E ?? z.body, { select: !0 }), f.removeEventListener(Sp, y), lx.remove(C);
          }, 0);
        };
      }
    }, [f, g, y, C]);
    const N = w.useCallback(
      (E) => {
        if (!i && !s || C.paused) return;
        const M = E.key === "Tab" && !E.altKey && !E.ctrlKey && !E.metaKey, z = document.activeElement;
        if (M && z) {
          const j = E.currentTarget, [A, L] = i_(j);
          A && L ? !E.shiftKey && z === L ? (E.preventDefault(), i && Lr(A, { select: !0 })) : E.shiftKey && z === A && (E.preventDefault(), i && Lr(L, { select: !0 })) : z === j && E.preventDefault();
        }
      },
      [i, s, C.paused]
    );
    return /* @__PURE__ */ m.jsx(Ue.div, { tabIndex: -1, ...p, ref: b, onKeyDown: N });
  }, "FocusScope")
), r_ = w.createContext(null);
function Uu({ registry: e, children: t }) {
  return e ? /* @__PURE__ */ m.jsx(r_.Provider, { value: e, children: t }) : t;
}
bt(Uu, "FocusScopeBranchProvider");
function Yu() {
  const [e, t] = w.useState([]), r = w.useMemo(
    () => ({
      add: /* @__PURE__ */ bt((i) => t((s) => s.includes(i) ? s : [...s, i]), "add"),
      remove: /* @__PURE__ */ bt((i) => t((s) => s.filter((a) => a !== i)), "remove")
    }),
    []
  );
  return { nodes: e, registry: r };
}
bt(Yu, "useFocusScopeBranchRegistry");
function Gu(e) {
  const t = w.useContext(r_);
  w.useEffect(() => {
    if (!(!e || !t))
      return t.add(e), () => t.remove(e);
  }, [e, t]);
}
bt(Gu, "useFocusScopeBranch");
function o_(e, { select: t = !1 } = {}) {
  const r = document.activeElement;
  for (const i of e)
    if (Lr(i, { select: t }), document.activeElement !== r) return;
}
bt(o_, "focusFirst");
function i_(e) {
  const t = xm(e), r = uh(t, e), i = uh(t.reverse(), e);
  return [r, i];
}
bt(i_, "getTabbableEdges");
function xm(e) {
  const t = [], i = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ bt((s) => {
      const a = s.tagName === "INPUT" && s.type === "hidden";
      return s.disabled || s.hidden || a ? NodeFilter.FILTER_SKIP : s.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; i.nextNode(); )
    t.push(i.currentNode);
  return t;
}
bt(xm, "getTabbableCandidates");
function uh(e, t) {
  const r = typeof t.checkVisibility == "function" && t.checkVisibility({ checkVisibilityCSS: !0 });
  for (const i of e)
    if (!(r ? !i.checkVisibility({ checkVisibilityCSS: !0 }) : s_(i, { upTo: t })))
      return i;
}
bt(uh, "findVisible");
function s_(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
bt(s_, "isHidden");
function a_(e) {
  return e.tagName === "INPUT" && typeof e.select == "function";
}
bt(a_, "isSelectableInput");
function Lr(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const i = (e.ownerDocument ?? document).activeElement;
    e.focus({ preventScroll: !0 }), e !== i && a_(e) && t && e.select();
  }
}
bt(Lr, "focus");
var lx = l_();
function l_() {
  let e = [];
  return {
    add(t) {
      const r = e[0];
      t !== r && (r == null || r.pause()), e = dh(e, t), e.unshift(t);
    },
    remove(t) {
      var r;
      e = dh(e, t), (r = e[0]) == null || r.resume();
    }
  };
}
bt(l_, "createFocusScopesStack");
function dh(e, t) {
  const r = [...e], i = r.indexOf(t);
  return i !== -1 && r.splice(i, 1), r;
}
bt(dh, "arrayRemove");
function c_(e) {
  return e.filter((t) => t.tagName !== "A");
}
bt(c_, "removeLinks");
var HD = Object.defineProperty, VD = (e, t) => HD(e, "name", { value: t, configurable: !0 }), fl = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ VD(function(t, r) {
    var p;
    const { container: i, ...s } = t, [a, c] = w.useState(!1);
    yt(() => c(!0), []);
    const u = i || a && ((p = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : p.body);
    return u ? $s.createPortal(/* @__PURE__ */ m.jsx(Ue.div, { ...s, ref: r }), u) : null;
  }, "Portal")
), BD = Object.defineProperty, Gr = (e, t) => BD(e, "name", { value: t, configurable: !0 });
function u_(e, t) {
  return w.useReducer((r, i) => t[r][i] ?? r, e);
}
Gr(u_, "useStateMachine");
var Sr = /* @__PURE__ */ Gr((e) => {
  const { present: t, children: r } = e, i = d_(t), s = typeof r == "function" ? r({ present: i.isPresent }) : w.Children.only(r), a = f_(i.ref, p_(s));
  return typeof r == "function" || i.isPresent ? w.cloneElement(s, { ref: a }) : null;
}, "Presence");
function d_(e) {
  const [t, r] = w.useState(), i = w.useRef(null), s = w.useRef(e), a = w.useRef("none"), c = w.useRef(void 0), u = e ? "mounted" : "unmounted", [p, f] = u_(u, {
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
    p === "mounted" ? (a.current = c.current ?? ms(i.current), c.current = void 0) : a.current = "none";
  }, [p]), yt(() => {
    const h = i.current, g = s.current;
    if (g !== e) {
      const v = a.current, b = ms(h);
      e ? (c.current = b, f("MOUNT")) : b === "none" || (h == null ? void 0 : h.display) === "none" ? f("UNMOUNT") : f(g && v !== b ? "ANIMATION_OUT" : "UNMOUNT"), s.current = e;
    }
  }, [e, f]), yt(() => {
    if (t) {
      let h;
      const g = t.ownerDocument.defaultView ?? window, y = /* @__PURE__ */ Gr((b) => {
        const k = ms(i.current).includes(CSS.escape(b.animationName));
        if (b.target === t && k && (f("ANIMATION_END"), !s.current)) {
          const C = t.style.animationFillMode;
          t.style.animationFillMode = "forwards", h = g.setTimeout(() => {
            t.style.animationFillMode === "forwards" && (t.style.animationFillMode = C);
          });
        }
      }, "handleAnimationEnd"), v = /* @__PURE__ */ Gr((b) => {
        b.target === t && (a.current = ms(i.current));
      }, "handleAnimationStart");
      return t.addEventListener("animationstart", v), t.addEventListener("animationcancel", y), t.addEventListener("animationend", y), () => {
        g.clearTimeout(h), t.removeEventListener("animationstart", v), t.removeEventListener("animationcancel", y), t.removeEventListener("animationend", y);
      };
    } else
      f("ANIMATION_END");
  }, [t, f]), {
    isPresent: ["mounted", "unmountSuspended"].includes(p),
    ref: w.useCallback((h) => {
      if (h) {
        const g = getComputedStyle(h);
        i.current = g, c.current = ms(g);
      } else
        i.current = null;
      r(h);
    }, [])
  };
}
Gr(d_, "usePresence");
function fh(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
Gr(fh, "setRef");
function f_(...e) {
  const t = w.useRef(e);
  return t.current = e, w.useCallback((r) => {
    const i = t.current;
    let s = !1;
    const a = i.map((c) => {
      const u = fh(c, r);
      return !s && typeof u == "function" && (s = !0), u;
    });
    if (s)
      return () => {
        for (let c = 0; c < a.length; c++) {
          const u = a[c];
          typeof u == "function" ? u() : fh(i[c], null);
        }
      };
  }, []);
}
Gr(f_, "useStableComposedRefs");
function ms(e) {
  return (e == null ? void 0 : e.animationName) || "none";
}
Gr(ms, "getAnimationName");
function p_(e) {
  var i, s;
  let t = (i = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : i.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
Gr(p_, "getElementRef");
var WD = Object.defineProperty, wm = (e, t) => WD(e, "name", { value: t, configurable: !0 }), Oc = 0, hr = null;
function UD(e) {
  return Hs(), e.children;
}
wm(UD, "FocusGuards");
function Hs() {
  w.useEffect(() => {
    hr || (hr = { start: ph(), end: ph() });
    const { start: e, end: t } = hr;
    return document.body.firstElementChild !== e && document.body.insertAdjacentElement("afterbegin", e), document.body.lastElementChild !== t && document.body.insertAdjacentElement("beforeend", t), Oc++, () => {
      Oc === 1 && (hr == null || hr.start.remove(), hr == null || hr.end.remove(), hr = null), Oc = Math.max(0, Oc - 1);
    };
  }, []);
}
wm(Hs, "useFocusGuards");
function ph() {
  const e = document.createElement("span");
  return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
wm(ph, "createFocusGuard");
var gr = function() {
  return gr = Object.assign || function(t) {
    for (var r, i = 1, s = arguments.length; i < s; i++) {
      r = arguments[i];
      for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, gr.apply(this, arguments);
};
function h_(e, t) {
  var r = {};
  for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (r[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, i = Object.getOwnPropertySymbols(e); s < i.length; s++)
      t.indexOf(i[s]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[s]) && (r[i[s]] = e[i[s]]);
  return r;
}
function YD(e, t, r) {
  if (r || arguments.length === 2) for (var i = 0, s = t.length, a; i < s; i++)
    (a || !(i in t)) && (a || (a = Array.prototype.slice.call(t, 0, i)), a[i] = t[i]);
  return e.concat(a || Array.prototype.slice.call(t));
}
var tu = "right-scroll-bar-position", nu = "width-before-scroll-bar", GD = "with-scroll-bars-hidden", XD = "--removed-body-scroll-bar-size";
function Cp(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function qD(e, t) {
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
var KD = typeof window < "u" ? w.useLayoutEffect : w.useEffect, cx = /* @__PURE__ */ new WeakMap();
function QD(e, t) {
  var r = qD(null, function(i) {
    return e.forEach(function(s) {
      return Cp(s, i);
    });
  });
  return KD(function() {
    var i = cx.get(r);
    if (i) {
      var s = new Set(i), a = new Set(e), c = r.current;
      s.forEach(function(u) {
        a.has(u) || Cp(u, null);
      }), a.forEach(function(u) {
        s.has(u) || Cp(u, c);
      });
    }
    cx.set(r, e);
  }, [e]), r;
}
function ZD(e) {
  return e;
}
function JD(e, t) {
  t === void 0 && (t = ZD);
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
function ez(e) {
  e === void 0 && (e = {});
  var t = JD(null);
  return t.options = gr({ async: !0, ssr: !1 }, e), t;
}
var m_ = function(e) {
  var t = e.sideCar, r = h_(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var i = t.read();
  if (!i)
    throw new Error("Sidecar medium not found");
  return w.createElement(i, gr({}, r));
};
m_.isSideCarExport = !0;
function tz(e, t) {
  return e.useMedium(t), m_;
}
var g_ = ez(), Ep = function() {
}, Xu = w.forwardRef(function(e, t) {
  var r = w.useRef(null), i = w.useState({
    onScrollCapture: Ep,
    onWheelCapture: Ep,
    onTouchMoveCapture: Ep
  }), s = i[0], a = i[1], c = e.forwardProps, u = e.children, p = e.className, f = e.removeScrollBar, h = e.enabled, g = e.shards, y = e.sideCar, v = e.noRelative, b = e.noIsolation, _ = e.inert, k = e.allowPinchZoom, C = e.as, N = C === void 0 ? "div" : C, E = e.gapMode, M = h_(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), z = y, j = QD([r, t]), A = gr(gr({}, M), s);
  return w.createElement(
    w.Fragment,
    null,
    h && w.createElement(z, { sideCar: g_, removeScrollBar: f, shards: g, noRelative: v, noIsolation: b, inert: _, setCallbacks: a, allowPinchZoom: !!k, lockRef: r, gapMode: E }),
    c ? w.cloneElement(w.Children.only(u), gr(gr({}, A), { ref: j })) : w.createElement(N, gr({}, A, { className: p, ref: j }), u)
  );
});
Xu.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Xu.classNames = {
  fullWidth: nu,
  zeroRight: tu
};
var nz = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function rz() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = nz();
  return t && e.setAttribute("nonce", t), e;
}
function oz(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function iz(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var sz = function() {
  var e = 0, t = null;
  return {
    add: function(r) {
      e == 0 && (t = rz()) && (oz(t, r), iz(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, az = function() {
  var e = sz();
  return function(t, r) {
    w.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && r]);
  };
}, y_ = function() {
  var e = az(), t = function(r) {
    var i = r.styles, s = r.dynamic;
    return e(i, s), null;
  };
  return t;
}, lz = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Mp = function(e) {
  return parseInt(e || "", 10) || 0;
}, cz = function(e) {
  var t = window.getComputedStyle(document.body), r = t[e === "padding" ? "paddingLeft" : "marginLeft"], i = t[e === "padding" ? "paddingTop" : "marginTop"], s = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [Mp(r), Mp(i), Mp(s)];
}, uz = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return lz;
  var t = cz(e), r = document.documentElement.clientWidth, i = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, i - r + t[2] - t[0])
  };
}, dz = y_(), Es = "data-scroll-locked", fz = function(e, t, r, i) {
  var s = e.left, a = e.top, c = e.right, u = e.gap;
  return r === void 0 && (r = "margin"), `
  .`.concat(GD, ` {
   overflow: hidden `).concat(i, `;
   padding-right: `).concat(u, "px ").concat(i, `;
  }
  body[`).concat(Es, `] {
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
  
  .`).concat(tu, ` {
    right: `).concat(u, "px ").concat(i, `;
  }
  
  .`).concat(nu, ` {
    margin-right: `).concat(u, "px ").concat(i, `;
  }
  
  .`).concat(tu, " .").concat(tu, ` {
    right: 0 `).concat(i, `;
  }
  
  .`).concat(nu, " .").concat(nu, ` {
    margin-right: 0 `).concat(i, `;
  }
  
  body[`).concat(Es, `] {
    `).concat(XD, ": ").concat(u, `px;
  }
`);
}, ux = function() {
  var e = parseInt(document.body.getAttribute(Es) || "0", 10);
  return isFinite(e) ? e : 0;
}, pz = function() {
  w.useEffect(function() {
    return document.body.setAttribute(Es, (ux() + 1).toString()), function() {
      var e = ux() - 1;
      e <= 0 ? document.body.removeAttribute(Es) : document.body.setAttribute(Es, e.toString());
    };
  }, []);
}, hz = function(e) {
  var t = e.noRelative, r = e.noImportant, i = e.gapMode, s = i === void 0 ? "margin" : i;
  pz();
  var a = w.useMemo(function() {
    return uz(s);
  }, [s]);
  return w.createElement(dz, { styles: fz(a, !t, s, r ? "" : "!important") });
}, hh = !1;
if (typeof window < "u")
  try {
    var Lc = Object.defineProperty({}, "passive", {
      get: function() {
        return hh = !0, !0;
      }
    });
    window.addEventListener("test", Lc, Lc), window.removeEventListener("test", Lc, Lc);
  } catch {
    hh = !1;
  }
var fs = hh ? { passive: !1 } : !1, mz = function(e) {
  return e.tagName === "TEXTAREA";
}, v_ = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var r = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    r[t] !== "hidden" && // contains scroll inside self
    !(r.overflowY === r.overflowX && !mz(e) && r[t] === "visible")
  );
}, gz = function(e) {
  return v_(e, "overflowY");
}, yz = function(e) {
  return v_(e, "overflowX");
}, dx = function(e, t) {
  var r = t.ownerDocument, i = t;
  do {
    typeof ShadowRoot < "u" && i instanceof ShadowRoot && (i = i.host);
    var s = x_(e, i);
    if (s) {
      var a = w_(e, i), c = a[1], u = a[2];
      if (c > u)
        return !0;
    }
    i = i.parentNode;
  } while (i && i !== r.body);
  return !1;
}, vz = function(e) {
  var t = e.scrollTop, r = e.scrollHeight, i = e.clientHeight;
  return [
    t,
    r,
    i
  ];
}, xz = function(e) {
  var t = e.scrollLeft, r = e.scrollWidth, i = e.clientWidth;
  return [
    t,
    r,
    i
  ];
}, x_ = function(e, t) {
  return e === "v" ? gz(t) : yz(t);
}, w_ = function(e, t) {
  return e === "v" ? vz(t) : xz(t);
}, wz = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, bz = function(e, t, r, i, s) {
  var a = wz(e, window.getComputedStyle(t).direction), c = a * i, u = r.target, p = t.contains(u), f = !1, h = c > 0, g = 0, y = 0;
  do {
    if (!u)
      break;
    var v = w_(e, u), b = v[0], _ = v[1], k = v[2], C = _ - k - a * b;
    (b || C) && x_(e, u) && (g += C, y += b);
    var N = u.parentNode;
    u = N && N.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? N.host : N;
  } while (
    // portaled content
    !p && u !== document.body || // self content
    p && (t.contains(u) || t === u)
  );
  return (h && Math.abs(g) < 1 || !h && Math.abs(y) < 1) && (f = !0), f;
}, $c = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, fx = function(e) {
  return [e.deltaX, e.deltaY];
}, px = function(e) {
  return e && "current" in e ? e.current : e;
}, kz = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, _z = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, Sz = 0, ps = [];
function Cz(e) {
  var t = w.useRef([]), r = w.useRef([0, 0]), i = w.useRef(), s = w.useState(Sz++)[0], a = w.useState(y_)[0], c = w.useRef(e);
  w.useEffect(function() {
    c.current = e;
  }, [e]), w.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(s));
      var _ = YD([e.lockRef.current], (e.shards || []).map(px), !0).filter(Boolean);
      return _.forEach(function(k) {
        return k.classList.add("allow-interactivity-".concat(s));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(s)), _.forEach(function(k) {
          return k.classList.remove("allow-interactivity-".concat(s));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var u = w.useCallback(function(_, k) {
    if ("touches" in _ && _.touches.length === 2 || _.type === "wheel" && _.ctrlKey)
      return !c.current.allowPinchZoom;
    var C = $c(_), N = r.current, E = "deltaX" in _ ? _.deltaX : N[0] - C[0], M = "deltaY" in _ ? _.deltaY : N[1] - C[1], z, j = _.target, A = Math.abs(E) > Math.abs(M) ? "h" : "v";
    if ("touches" in _ && A === "h" && j.type === "range")
      return !1;
    var L = window.getSelection(), V = L && L.anchorNode, X = V ? V === j || V.contains(j) : !1;
    if (X)
      return !1;
    var Y = dx(A, j);
    if (!Y)
      return !0;
    if (Y ? z = A : (z = A === "v" ? "h" : "v", Y = dx(A, j)), !Y)
      return !1;
    if (!i.current && "changedTouches" in _ && (E || M) && (i.current = z), !z)
      return !0;
    var J = i.current || z;
    return bz(J, k, _, J === "h" ? E : M);
  }, []), p = w.useCallback(function(_) {
    var k = _;
    if (!(!ps.length || ps[ps.length - 1] !== a)) {
      var C = "deltaY" in k ? fx(k) : $c(k), N = t.current.filter(function(z) {
        return z.name === k.type && (z.target === k.target || k.target === z.shadowParent) && kz(z.delta, C);
      })[0];
      if (N && N.should) {
        k.cancelable && k.preventDefault();
        return;
      }
      if (!N) {
        var E = (c.current.shards || []).map(px).filter(Boolean).filter(function(z) {
          return z.contains(k.target);
        }), M = E.length > 0 ? u(k, E[0]) : !c.current.noIsolation;
        M && k.cancelable && k.preventDefault();
      }
    }
  }, []), f = w.useCallback(function(_, k, C, N) {
    var E = { name: _, delta: k, target: C, should: N, shadowParent: Ez(C) };
    t.current.push(E), setTimeout(function() {
      t.current = t.current.filter(function(M) {
        return M !== E;
      });
    }, 1);
  }, []), h = w.useCallback(function(_) {
    r.current = $c(_), i.current = void 0;
  }, []), g = w.useCallback(function(_) {
    f(_.type, fx(_), _.target, u(_, e.lockRef.current));
  }, []), y = w.useCallback(function(_) {
    f(_.type, $c(_), _.target, u(_, e.lockRef.current));
  }, []);
  w.useEffect(function() {
    return ps.push(a), e.setCallbacks({
      onScrollCapture: g,
      onWheelCapture: g,
      onTouchMoveCapture: y
    }), document.addEventListener("wheel", p, fs), document.addEventListener("touchmove", p, fs), document.addEventListener("touchstart", h, fs), function() {
      ps = ps.filter(function(_) {
        return _ !== a;
      }), document.removeEventListener("wheel", p, fs), document.removeEventListener("touchmove", p, fs), document.removeEventListener("touchstart", h, fs);
    };
  }, []);
  var v = e.removeScrollBar, b = e.inert;
  return w.createElement(
    w.Fragment,
    null,
    b ? w.createElement(a, { styles: _z(s) }) : null,
    v ? w.createElement(hz, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function Ez(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const Mz = tz(g_, Cz);
var pl = w.forwardRef(function(e, t) {
  return w.createElement(Xu, gr({}, e, { ref: t, sideCar: Mz }));
});
pl.classNames = Xu.classNames;
var Nz = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, hs = /* @__PURE__ */ new WeakMap(), Fc = /* @__PURE__ */ new WeakMap(), Hc = {}, Np = 0, b_ = function(e) {
  return e && (e.host || b_(e.parentNode));
}, Pz = function(e, t) {
  return t.map(function(r) {
    if (e.contains(r))
      return r;
    var i = b_(r);
    return i && e.contains(i) ? i : (console.error("aria-hidden", r, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(r) {
    return !!r;
  });
}, jz = function(e, t, r, i) {
  var s = Pz(t, Array.isArray(e) ? e : [e]);
  Hc[r] || (Hc[r] = /* @__PURE__ */ new WeakMap());
  var a = Hc[r], c = [], u = /* @__PURE__ */ new Set(), p = new Set(s), f = function(g) {
    !g || u.has(g) || (u.add(g), f(g.parentNode));
  };
  s.forEach(f);
  var h = function(g) {
    !g || p.has(g) || Array.prototype.forEach.call(g.children, function(y) {
      if (u.has(y))
        h(y);
      else
        try {
          var v = y.getAttribute(i), b = v !== null && v !== "false", _ = (hs.get(y) || 0) + 1, k = (a.get(y) || 0) + 1;
          hs.set(y, _), a.set(y, k), c.push(y), _ === 1 && b && Fc.set(y, !0), k === 1 && y.setAttribute(r, "true"), b || y.setAttribute(i, "true");
        } catch (C) {
          console.error("aria-hidden: cannot operate on ", y, C);
        }
    });
  };
  return h(t), u.clear(), Np++, function() {
    c.forEach(function(g) {
      var y = hs.get(g) - 1, v = a.get(g) - 1;
      hs.set(g, y), a.set(g, v), y || (Fc.has(g) || g.removeAttribute(i), Fc.delete(g)), v || g.removeAttribute(r);
    }), Np--, Np || (hs = /* @__PURE__ */ new WeakMap(), hs = /* @__PURE__ */ new WeakMap(), Fc = /* @__PURE__ */ new WeakMap(), Hc = {});
  };
}, qu = function(e, t, r) {
  r === void 0 && (r = "data-aria-hidden");
  var i = Array.from(Array.isArray(e) ? e : [e]), s = Nz(e);
  return s ? (i.push.apply(i, Array.from(s.querySelectorAll("[aria-live], script"))), jz(i, s, r, "aria-hidden")) : function() {
    return null;
  };
}, Rz = Object.defineProperty, Sn = (e, t) => Rz(e, "name", { value: t, configurable: !0 }), bm = "Dialog", [k_, f$] = /* @__PURE__ */ On(bm), [Iz, Cr] = k_(bm), __ = /* @__PURE__ */ Sn((e) => {
  const {
    __scopeDialog: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    modal: c = !0
  } = e, u = w.useRef(null), p = w.useRef(null), { nodes: f, registry: h } = Yu(), [g, y] = Yr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: bm
  }), [v, b] = w.useState(0), [_, k] = w.useState(0);
  return /* @__PURE__ */ m.jsx(
    Iz,
    {
      scope: t,
      triggerRef: u,
      contentRef: p,
      contentId: Rt(),
      titleId: Rt(),
      descriptionId: Rt(),
      titlePresent: v > 0,
      descriptionPresent: _ > 0,
      setTitleCount: b,
      setDescriptionCount: k,
      open: g,
      onOpenChange: y,
      onOpenToggle: w.useCallback(() => y((C) => !C), [y]),
      modal: c,
      branchNodes: f,
      branchRegistry: h,
      children: r
    }
  );
}, "Dialog"), S_ = "DialogPortal", [Tz, C_] = k_(S_, {
  forceMount: void 0
}), E_ = /* @__PURE__ */ Sn((e) => {
  const { __scopeDialog: t, forceMount: r, children: i, container: s } = e, a = Cr(S_, t);
  return /* @__PURE__ */ m.jsx(Tz, { scope: t, forceMount: r, children: w.Children.map(i, (c) => /* @__PURE__ */ m.jsx(Sr, { present: r || a.open, children: /* @__PURE__ */ m.jsx(fl, { asChild: !0, container: s, children: c }) })) });
}, "DialogPortal"), mh = "DialogOverlay", M_ = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Sn(function(t, r) {
    const i = C_(mh, t.__scopeDialog), { forceMount: s = i.forceMount, ...a } = t, c = Cr(mh, t.__scopeDialog);
    return c.modal ? /* @__PURE__ */ m.jsx(Sr, { present: s || c.open, children: /* @__PURE__ */ m.jsx(zz, { ...a, ref: r }) }) : null;
  }, "DialogOverlay")
), Dz = /* @__PURE__ */ nr("DialogOverlay.RemoveScroll"), zz = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Sn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = Cr(mh, i), c = e_(), u = We(r, c);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ m.jsx(
        pl,
        {
          as: Dz,
          allowPinchZoom: !0,
          shards: w.useMemo(
            () => [a.contentRef, ...a.branchNodes.map((p) => ({ current: p }))],
            [a.contentRef, a.branchNodes]
          ),
          children: /* @__PURE__ */ m.jsx(
            Ue.div,
            {
              "data-state": km(a.open),
              ...s,
              ref: u,
              style: { pointerEvents: "auto", ...s.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), Ka = "DialogContent", N_ = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Sn(function(t, r) {
    const i = C_(Ka, t.__scopeDialog), { forceMount: s = i.forceMount, ...a } = t, c = Cr(Ka, t.__scopeDialog);
    return /* @__PURE__ */ m.jsx(Sr, { present: s || c.open, children: c.modal ? /* @__PURE__ */ m.jsx(Az, { ...a, ref: r }) : /* @__PURE__ */ m.jsx(Oz, { ...a, ref: r }) });
  }, "DialogContent")
), Az = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Sn(function(t, r) {
    const i = Cr(Ka, t.__scopeDialog), s = w.useRef(null), a = We(r, i.contentRef, s);
    return w.useEffect(() => {
      const c = s.current;
      if (c) return qu(c);
    }, []), /* @__PURE__ */ m.jsx(
      P_,
      {
        ...t,
        ref: a,
        trapFocus: i.open,
        disableOutsidePointerEvents: i.open,
        onCloseAutoFocus: je(t.onCloseAutoFocus, (c) => {
          var u;
          c.preventDefault(), (u = i.triggerRef.current) == null || u.focus();
        }),
        onPointerDownOutside: je(t.onPointerDownOutside, (c) => {
          const u = c.detail.originalEvent, p = u.button === 0 && u.ctrlKey === !0;
          (u.button === 2 || p) && c.preventDefault();
        }),
        onFocusOutside: je(
          t.onFocusOutside,
          (c) => c.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), Oz = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Sn(function(t, r) {
    const i = Cr(Ka, t.__scopeDialog), s = w.useRef(!1), a = w.useRef(!1);
    return /* @__PURE__ */ m.jsx(
      P_,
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
), P_ = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Sn(function(t, r) {
    const {
      __scopeDialog: i,
      trapFocus: s,
      onOpenAutoFocus: a,
      onCloseAutoFocus: c,
      "aria-describedby": u,
      children: p,
      ...f
    } = t, h = Cr(Ka, i);
    return Hs(), /* @__PURE__ */ m.jsx(Uu, { registry: h.branchRegistry, children: /* @__PURE__ */ m.jsx(
      Wu,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: h.branchNodes,
        onMountAutoFocus: a,
        onUnmountAutoFocus: c,
        children: /* @__PURE__ */ m.jsx(
          dl,
          {
            role: "dialog",
            id: h.contentId,
            "aria-labelledby": h.titlePresent ? h.titleId : void 0,
            "aria-describedby": h.descriptionPresent ? j_(u, h.descriptionId) : u,
            "data-state": km(h.open),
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
), Lz = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Sn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = Cr("DialogTitle", i), { setTitleCount: c } = a;
    return yt(() => (c((u) => u + 1), () => c((u) => u - 1)), [c]), /* @__PURE__ */ m.jsx(Ue.h2, { id: a.titleId, ...s, ref: r });
  }, "DialogTitle")
), $z = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Sn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = Cr("DialogDescription", i), { setDescriptionCount: c } = a;
    return yt(() => (c((u) => u + 1), () => c((u) => u - 1)), [c]), /* @__PURE__ */ m.jsx(Ue.p, { id: a.descriptionId, ...s, ref: r });
  }, "DialogDescription")
), Fz = "DialogClose", Hz = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Sn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = Cr(Fz, i);
    return /* @__PURE__ */ m.jsx(
      Ue.button,
      {
        type: "button",
        ...s,
        ref: r,
        onClick: je(t.onClick, () => a.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function j_(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
Sn(j_, "concatAriaDescribedby");
function km(e) {
  return e ? "open" : "closed";
}
Sn(km, "getState");
var Vz = Object.defineProperty, Pt = (e, t) => Vz(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Ku(e) {
  const t = e + "CollectionProvider", [r, i] = /* @__PURE__ */ On(t), [s, a] = r(
    t,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), c = /* @__PURE__ */ Pt((_) => {
    const { scope: k, children: C } = _, N = w.useRef(null), E = w.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ m.jsx(s, { scope: k, itemMap: E, collectionRef: N, children: C });
  }, "CollectionProvider");
  c.displayName = t;
  const u = e + "CollectionSlot", p = /* @__PURE__ */ nr(u), f = w.forwardRef(
    (_, k) => {
      const { scope: C, children: N } = _, E = a(u, C), M = We(k, E.collectionRef);
      return /* @__PURE__ */ m.jsx(p, { ref: M, children: N });
    }
  );
  f.displayName = u;
  const h = e + "CollectionItemSlot", g = "data-radix-collection-item", y = /* @__PURE__ */ nr(h), v = w.forwardRef(
    (_, k) => {
      const { scope: C, children: N, ...E } = _, M = w.useRef(null), z = We(k, M), j = a(h, C);
      return w.useEffect(() => (j.itemMap.set(M, { ref: M, ...E }), () => void j.itemMap.delete(M))), /* @__PURE__ */ m.jsx(y, { [g]: "", ref: z, children: N });
    }
  );
  v.displayName = h;
  function b(_) {
    const k = a(e + "CollectionConsumer", _);
    return w.useCallback(() => {
      const N = k.collectionRef.current;
      if (!N) return [];
      const E = Array.from(N.querySelectorAll(`[${g}]`));
      return Array.from(k.itemMap.values()).sort(
        (j, A) => E.indexOf(j.ref.current) - E.indexOf(A.ref.current)
      );
    }, [k.collectionRef, k.itemMap]);
  }
  return Pt(b, "useCollection"), [
    { Provider: c, Slot: f, ItemSlot: v },
    b,
    i
  ];
}
Pt(Ku, "createCollection");
var hx = /* @__PURE__ */ new WeakMap(), gt, wn, Vc = (wn = class extends Map {
  constructor(r) {
    super(r);
    Ey(this, gt);
    Zf(this, gt, [...super.keys()]), hx.set(this, !0);
  }
  set(r, i) {
    return hx.get(this) && !this.has(r) && Bt(this, gt).push(r), super.set(r, i), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(r, i, s) {
    const a = this.has(i), c = a ? this.size : this.size + 1, u = _m(r), p = u >= 0 ? Math.min(u, c - 1) : Math.max(c + u, 0);
    if (a ? Bt(this, gt).indexOf(i) === p : p === this.size)
      return this.set(i, s), this;
    const f = Bt(this, gt).filter((g) => g !== i);
    f.splice(p, 0, i);
    const h = f.map((g) => [
      g,
      g === i ? s : this.get(g)
    ]);
    this.clear();
    for (const [g, y] of h)
      this.set(g, y);
    return this;
  }
  with(r, i, s) {
    const a = new wn(this);
    return a.insert(r, i, s), a;
  }
  before(r) {
    const i = Bt(this, gt).indexOf(r) - 1;
    if (!(i < 0))
      return this.entryAt(i);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(r, i, s) {
    const a = Bt(this, gt).indexOf(r);
    if (a === -1)
      return this;
    const c = Bt(this, gt).indexOf(i), u = c !== -1 && c < a ? a - 1 : a;
    return this.insert(u, i, s);
  }
  after(r) {
    let i = Bt(this, gt).indexOf(r);
    if (i = i === -1 || i === this.size - 1 ? -1 : i + 1, i !== -1)
      return this.entryAt(i);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(r, i, s) {
    const a = Bt(this, gt).indexOf(r);
    if (a === -1)
      return this;
    const c = Bt(this, gt).indexOf(i), u = c !== -1 && c <= a ? a : a + 1;
    return this.insert(u, i, s);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return Zf(this, gt, []), super.clear();
  }
  delete(r) {
    const i = super.delete(r);
    return i && Bt(this, gt).splice(Bt(this, gt).indexOf(r), 1), i;
  }
  deleteAt(r) {
    const i = this.keyAt(r);
    return i !== void 0 ? this.delete(i) : !1;
  }
  at(r) {
    const i = ru(Bt(this, gt), r);
    if (i !== void 0)
      return this.get(i);
  }
  entryAt(r) {
    const i = ru(Bt(this, gt), r);
    if (i !== void 0)
      return [i, this.get(i)];
  }
  indexOf(r) {
    return Bt(this, gt).indexOf(r);
  }
  keyAt(r) {
    return ru(Bt(this, gt), r);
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
    return new wn(s);
  }
  map(r, i) {
    const s = [];
    let a = 0;
    for (const c of this)
      s.push([c[0], Reflect.apply(r, i, [c, a, this])]), a++;
    return new wn(s);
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
    return new wn(i);
  }
  toReversed() {
    const r = new wn();
    for (let i = this.size - 1; i >= 0; i--) {
      const s = this.keyAt(i), a = this.get(s);
      r.set(s, a);
    }
    return r;
  }
  toSpliced(...r) {
    const i = [...this.entries()];
    return i.splice(...r), new wn(i);
  }
  slice(r, i) {
    const s = new wn();
    for (const a of Bt(this, gt).slice(r, i))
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
}, gt = new WeakMap(), Pt(wn, "OrderedDict"), wn);
function ru(e, t) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(e, t);
  const r = R_(e, t);
  return r === -1 ? void 0 : e[r];
}
Pt(ru, "at");
function R_(e, t) {
  const r = e.length, i = _m(t), s = i >= 0 ? i : r + i;
  return s < 0 || s >= r ? -1 : s;
}
Pt(R_, "toSafeIndex");
function _m(e) {
  return e !== e || e === 0 ? 0 : Math.trunc(e);
}
Pt(_m, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function Bz(e) {
  const t = e + "CollectionProvider", [r, i] = /* @__PURE__ */ On(t), [s, a] = r(t);
  s.displayName = e + "CollectionStableContextProvider";
  const [c, u] = r(t);
  c.displayName = e + "CollectionStatefulContextProvider";
  const p = /* @__PURE__ */ Pt(({ state: j, ...A }) => j ? /* @__PURE__ */ m.jsx(h, { ...A, state: j }) : /* @__PURE__ */ m.jsx(f, { ...A }), "CollectionProvider");
  p.displayName = t;
  const f = /* @__PURE__ */ Pt((j) => {
    const A = N();
    return /* @__PURE__ */ m.jsx(h, { ...j, state: A });
  }, "CollectionInit");
  f.displayName = e + "CollectionInit";
  const h = /* @__PURE__ */ Pt((j) => {
    const { scope: A, children: L, state: V } = j, X = w.useRef(null), [Y, J] = w.useState(
      null
    ), U = We(X, J), [R, H] = V, F = w.useRef(
      new Vc()
    ), W = w.useCallback(() => {
      const D = F.current;
      return D_(D) || D.sort(ou), D;
    }, []);
    return w.useEffect(() => {
      if (!Y)
        return;
      const D = z_(() => {
        H(($) => {
          const O = $.toSorted(ou);
          return O.some(([I], Q) => $.keyAt(Q) !== I) ? O : $;
        });
      });
      return D.observe(Y, {
        childList: !0,
        subtree: !0
      }), () => {
        D.disconnect();
      };
    }, [Y, H]), /* @__PURE__ */ m.jsx(
      s,
      {
        scope: A,
        collectionElementRef: U,
        collectionElementRefObject: X,
        getCollection: W,
        setCollection: H,
        registryRef: F,
        children: /* @__PURE__ */ m.jsx(
          c,
          {
            scope: A,
            collectionElement: Y,
            collection: R,
            children: L
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  h.displayName = e + "CollectionProviderImpl";
  const g = e + "CollectionSlot", y = /* @__PURE__ */ nr(g), v = w.forwardRef(
    (j, A) => {
      const { scope: L, children: V } = j, X = a(g, L), Y = We(A, X.collectionElementRef);
      return /* @__PURE__ */ m.jsx(y, { ref: Y, children: V });
    }
  );
  v.displayName = g;
  const b = e + "CollectionItemSlot", _ = "data-radix-collection-item", k = /* @__PURE__ */ nr(b), C = w.forwardRef(
    (j, A) => {
      const { scope: L, children: V, ...X } = j, Y = w.useRef(null), J = a(b, L), { setCollection: U, registryRef: R } = J, H = w.useRef(X);
      I_(H.current, X) || (H.current = X);
      const F = H.current, W = w.useCallback(
        (O) => {
          const T = R.current;
          O ? T.set(O, {
            ...H.current,
            element: O
          }) : Y.current && T.delete(Y.current);
        },
        [R]
      ), D = We(A, W, Y);
      yt(() => {
        const O = Y.current, T = R.current;
        O && T.has(O) && T.set(O, { ...F, element: O });
      }, [F, R]);
      const $ = w.useRef(null);
      return w.useEffect(() => {
        const O = Y.current, T = $.current;
        ((T == null ? void 0 : T.element) ?? null) === O && (!O || (T == null ? void 0 : T.itemData) === F) || ($.current = O ? { element: O, itemData: F } : null, U((I) => {
          const Q = new Vc(I);
          return T && T.element !== O && Q.delete(T.element), O && Q.set(O, { ...F, element: O }), Q.sort(ou);
        }));
      }), w.useEffect(() => () => {
        const O = $.current;
        $.current = null, O && U((T) => {
          if (!T.has(O.element))
            return T;
          const I = new Vc(T);
          return I.delete(O.element), I;
        });
      }, [U]), /* @__PURE__ */ m.jsx(k, { [_]: "", ref: D, children: V });
    }
  );
  C.displayName = b;
  function N() {
    return w.useState(new Vc());
  }
  Pt(N, "useInitCollection");
  function E(j) {
    const { collection: A } = u(e + "CollectionConsumer", j);
    return A;
  }
  Pt(E, "useCollection");
  function M(j) {
    const { getCollection: A } = a(e + "CollectionConsumer", j);
    return A;
  }
  return Pt(M, "useGetCollection"), [
    { Provider: p, Slot: v, ItemSlot: C },
    {
      createCollectionScope: i,
      useCollection: E,
      useGetCollection: M,
      useInitCollection: N
    }
  ];
}
Pt(Bz, "createCollection");
function I_(e, t) {
  if (e === t) return !0;
  if (typeof e != "object" || typeof t != "object" || e == null || t == null) return !1;
  const r = Object.keys(e), i = Object.keys(t);
  if (r.length !== i.length) return !1;
  for (const s of r)
    if (!Object.prototype.hasOwnProperty.call(t, s) || e[s] !== t[s]) return !1;
  return !0;
}
Pt(I_, "shallowEqual");
function T_(e, t) {
  return !!(t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING);
}
Pt(T_, "isElementPreceding");
function D_(e) {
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
Pt(D_, "isInDocumentOrder");
function ou(e, t) {
  return !e[1].element || !t[1].element ? 0 : T_(e[1].element, t[1].element) ? -1 : 1;
}
Pt(ou, "sortByDocumentPosition");
function z_(e) {
  return new MutationObserver((r) => {
    for (const i of r)
      if (i.type === "childList") {
        e();
        return;
      }
  });
}
Pt(z_, "getChildListObserver");
var Wz = Object.defineProperty, Uz = (e, t) => Wz(e, "name", { value: t, configurable: !0 }), Yz = {
  LTR: "ltr"
}, Gz = w.createContext(void 0);
function Qu(e) {
  const t = w.useContext(Gz);
  return e || t || Yz.LTR;
}
Uz(Qu, "useDirection");
const Xz = ["top", "right", "bottom", "left"], Ro = Math.min, Br = Math.max, ku = Math.round, Bc = Math.floor, Wr = (e) => ({
  x: e,
  y: e
}), qz = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function A_(e, t, r) {
  return Br(e, Ro(t, r));
}
function Xr(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Io(e) {
  return e.split("-")[0];
}
function Vs(e) {
  return e.split("-")[1];
}
function Sm(e) {
  return e === "x" ? "y" : "x";
}
function Cm(e) {
  return e === "y" ? "height" : "width";
}
function yr(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function Em(e) {
  return Sm(yr(e));
}
function Kz(e, t, r) {
  r === void 0 && (r = !1);
  const i = Vs(e), s = Em(e), a = Cm(s);
  let c = s === "x" ? i === (r ? "end" : "start") ? "right" : "left" : i === "start" ? "bottom" : "top";
  return t.reference[a] > t.floating[a] && (c = _u(c)), [c, _u(c)];
}
function Qz(e) {
  const t = _u(e);
  return [gh(e), t, gh(t)];
}
function gh(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const mx = ["left", "right"], gx = ["right", "left"], Zz = ["top", "bottom"], Jz = ["bottom", "top"];
function eA(e, t, r) {
  switch (e) {
    case "top":
    case "bottom":
      return r ? t ? gx : mx : t ? mx : gx;
    case "left":
    case "right":
      return t ? Zz : Jz;
    default:
      return [];
  }
}
function tA(e, t, r, i) {
  const s = Vs(e);
  let a = eA(Io(e), r === "start", i);
  return s && (a = a.map((c) => c + "-" + s), t && (a = a.concat(a.map(gh)))), a;
}
function _u(e) {
  const t = Io(e);
  return qz[t] + e.slice(t.length);
}
function nA(e) {
  var t, r, i, s;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (r = e.right) != null ? r : 0,
    bottom: (i = e.bottom) != null ? i : 0,
    left: (s = e.left) != null ? s : 0
  };
}
function O_(e) {
  return typeof e != "number" ? nA(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function Su(e) {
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
function yx(e, t, r) {
  let {
    reference: i,
    floating: s
  } = e;
  const a = yr(t), c = Em(t), u = Cm(c), p = Io(t), f = a === "y", h = i.x + i.width / 2 - s.width / 2, g = i.y + i.height / 2 - s.height / 2, y = i[u] / 2 - s[u] / 2;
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
        y: g
      };
      break;
    case "left":
      v = {
        x: i.x - s.width,
        y: g
      };
      break;
    default:
      v = {
        x: i.x,
        y: i.y
      };
  }
  const b = Vs(t);
  return b && (v[c] += y * (b === "end" ? 1 : -1) * (r && f ? -1 : 1)), v;
}
async function rA(e, t) {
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
    elementContext: g = "floating",
    altBoundary: y = !1,
    padding: v = 0
  } = Xr(t, e), b = O_(v), k = u[y ? g === "floating" ? "reference" : "floating" : g], C = Su(await a.getClippingRect({
    element: (r = await (a.isElement == null ? void 0 : a.isElement(k))) == null || r ? k : k.contextElement || await (a.getDocumentElement == null ? void 0 : a.getDocumentElement(u.floating)),
    boundary: f,
    rootBoundary: h,
    strategy: p
  })), N = g === "floating" ? {
    x: i,
    y: s,
    width: c.floating.width,
    height: c.floating.height
  } : c.reference, E = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(u.floating)), M = await (a.isElement == null ? void 0 : a.isElement(E)) && await (a.getScale == null ? void 0 : a.getScale(E)) || {
    x: 1,
    y: 1
  }, z = Su(a.convertOffsetParentRelativeRectToViewportRelativeRect ? await a.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: u,
    rect: N,
    offsetParent: E,
    strategy: p
  }) : N);
  return {
    top: (C.top - z.top + b.top) / M.y,
    bottom: (z.bottom - C.bottom + b.bottom) / M.y,
    left: (C.left - z.left + b.left) / M.x,
    right: (z.right - C.right + b.right) / M.x
  };
}
const oA = 50, iA = async (e, t, r) => {
  const {
    placement: i = "bottom",
    strategy: s = "absolute",
    middleware: a = [],
    platform: c
  } = r, u = c.detectOverflow ? c : {
    ...c,
    detectOverflow: rA
  }, p = await (c.isRTL == null ? void 0 : c.isRTL(t));
  let f = await c.getElementRects({
    reference: e,
    floating: t,
    strategy: s
  }), {
    x: h,
    y: g
  } = yx(f, i, p), y = i, v = 0;
  const b = {};
  for (let _ = 0; _ < a.length; _++) {
    const k = a[_];
    if (!k)
      continue;
    const {
      name: C,
      fn: N
    } = k, {
      x: E,
      y: M,
      data: z,
      reset: j
    } = await N({
      x: h,
      y: g,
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
    h = E ?? h, g = M ?? g, b[C] = {
      ...b[C],
      ...z
    }, j && v < oA && (v++, typeof j == "object" && (j.placement && (y = j.placement), j.rects && (f = j.rects === !0 ? await c.getElementRects({
      reference: e,
      floating: t,
      strategy: s
    }) : j.rects), {
      x: h,
      y: g
    } = yx(f, y, p)), _ = -1);
  }
  return {
    x: h,
    y: g,
    placement: y,
    strategy: s,
    middlewareData: b
  };
}, sA = (e) => ({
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
    } = Xr(e, t) || {};
    if (f == null)
      return {};
    const g = O_(h), y = {
      x: r,
      y: i
    }, v = Em(s), b = Cm(v), _ = await c.getDimensions(f), k = v === "y", C = k ? "top" : "left", N = k ? "bottom" : "right", E = k ? "clientHeight" : "clientWidth", M = a.reference[b] + a.reference[v] - y[v] - a.floating[b], z = y[v] - a.reference[v], j = await (c.getOffsetParent == null ? void 0 : c.getOffsetParent(f));
    let A = j ? j[E] : 0;
    (!A || !await (c.isElement == null ? void 0 : c.isElement(j))) && (A = u.floating[E] || a.floating[b]);
    const L = M / 2 - z / 2, V = A / 2 - _[b] / 2 - 1, X = Ro(g[C], V), Y = Ro(g[N], V), J = A - _[b] - Y, U = A / 2 - _[b] / 2 + L, R = A_(X, U, J), H = !p.arrow && Vs(s) != null && U !== R && a.reference[b] / 2 - (U < X ? X : Y) - _[b] / 2 < 0, F = H ? U < X ? U - X : U - J : 0;
    return {
      [v]: y[v] + F,
      data: {
        [v]: R,
        centerOffset: U - R - F,
        ...H && {
          alignmentOffset: F
        }
      },
      reset: H
    };
  }
}), aA = function(e) {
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
        crossAxis: g = !0,
        fallbackPlacements: y,
        fallbackStrategy: v = "bestFit",
        fallbackAxisSideDirection: b = "none",
        flipAlignment: _ = !0,
        ...k
      } = Xr(e, t);
      if ((r = a.arrow) != null && r.alignmentOffset)
        return {};
      const C = Io(s), N = yr(u), E = Io(u) === u, M = await (p.isRTL == null ? void 0 : p.isRTL(f.floating)), z = y || (E || !_ ? [_u(u)] : Qz(u)), j = b !== "none";
      !y && j && z.push(...tA(u, _, b, M));
      const A = [u, ...z], L = await p.detectOverflow(t, k), V = [];
      let X = ((i = a.flip) == null ? void 0 : i.overflows) || [];
      if (h && V.push(L[C]), g) {
        const R = Kz(s, c, M);
        V.push(L[R[0]], L[R[1]]);
      }
      if (X = [...X, {
        placement: s,
        overflows: V
      }], !V.every((R) => R <= 0)) {
        var Y, J;
        const R = (((Y = a.flip) == null ? void 0 : Y.index) || 0) + 1, H = A[R];
        if (H && (!(g === "alignment" ? N !== yr(H) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        X.every((D) => yr(D.placement) === N ? D.overflows[0] > 0 : !0)))
          return {
            data: {
              index: R,
              overflows: X
            },
            reset: {
              placement: H
            }
          };
        let F = (J = X.filter((W) => W.overflows[0] <= 0).sort((W, D) => W.overflows[1] - D.overflows[1])[0]) == null ? void 0 : J.placement;
        if (!F)
          switch (v) {
            case "bestFit": {
              var U;
              const W = (U = X.filter((D) => {
                if (j) {
                  const $ = yr(D.placement);
                  return $ === N || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  $ === "y";
                }
                return !0;
              }).map((D) => [D.placement, D.overflows.filter(($) => $ > 0).reduce(($, O) => $ + O, 0)]).sort((D, $) => D[1] - $[1])[0]) == null ? void 0 : U[0];
              W && (F = W);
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
function vx(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function xx(e) {
  return Xz.some((t) => e[t] >= 0);
}
const lA = function(e) {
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
      } = Xr(e, t);
      switch (s) {
        case "referenceHidden": {
          const c = await i.detectOverflow(t, {
            ...a,
            elementContext: "reference"
          }), u = vx(c, r.reference);
          return {
            data: {
              referenceHiddenOffsets: u,
              referenceHidden: xx(u)
            }
          };
        }
        case "escaped": {
          const c = await i.detectOverflow(t, {
            ...a,
            altBoundary: !0
          }), u = vx(c, r.floating);
          return {
            data: {
              escapedOffsets: u,
              escaped: xx(u)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, L_ = /* @__PURE__ */ new Set(["left", "top"]);
async function cA(e, t) {
  const {
    placement: r,
    platform: i,
    elements: s
  } = e, a = await (i.isRTL == null ? void 0 : i.isRTL(s.floating)), c = Io(r), u = Vs(r), p = yr(r) === "y", f = L_.has(c) ? -1 : 1, h = a && p ? -1 : 1, g = Xr(t, e);
  let {
    mainAxis: y,
    crossAxis: v,
    alignmentAxis: b
  } = typeof g == "number" ? {
    mainAxis: g,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: g.mainAxis || 0,
    crossAxis: g.crossAxis || 0,
    alignmentAxis: g.alignmentAxis
  };
  return u && typeof b == "number" && (v = u === "end" ? b * -1 : b), p ? {
    x: v * h,
    y: y * f
  } : {
    x: y * f,
    y: v * h
  };
}
const uA = function(e) {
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
      } = t, p = await cA(t, e);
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
}, dA = function(e) {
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
      } = Xr(e, t), h = {
        x: r,
        y: i
      }, g = await a.detectOverflow(t, f), y = yr(s), v = Sm(y);
      let b = h[v], _ = h[y];
      const k = (N, E) => A_(E + g[N === "y" ? "top" : "left"], E, E - g[N === "y" ? "bottom" : "right"]);
      c && (b = k(v, b)), u && (_ = k(y, _));
      const C = p.fn({
        ...t,
        [v]: b,
        [y]: _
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
}, fA = function(e) {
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
        crossAxis: g = !0
      } = Xr(e, t), y = {
        x: s,
        y: a
      }, v = yr(c), b = Sm(v);
      let _ = y[b], k = y[v];
      const C = Xr(f, t), N = typeof C == "number" ? {
        mainAxis: C,
        crossAxis: 0
      } : {
        mainAxis: (r = C.mainAxis) != null ? r : 0,
        crossAxis: (i = C.crossAxis) != null ? i : 0
      };
      if (h) {
        const z = b === "y" ? "height" : "width", j = u.reference[b] - u.floating[z] + N.mainAxis, A = u.reference[b] + u.reference[z] - N.mainAxis;
        _ < j ? _ = j : _ > A && (_ = A);
      }
      if (g) {
        var E, M;
        const z = b === "y" ? "width" : "height", j = L_.has(Io(c)), A = u.reference[v] - u.floating[z] + (j && ((E = p.offset) == null ? void 0 : E[v]) || 0) + (j ? 0 : N.crossAxis), L = u.reference[v] + u.reference[z] + (j ? 0 : ((M = p.offset) == null ? void 0 : M[v]) || 0) - (j ? N.crossAxis : 0);
        k < A ? k = A : k > L && (k = L);
      }
      return {
        [b]: _,
        [v]: k
      };
    }
  };
}, pA = function(e) {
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
      } = Xr(e, t), p = await s.detectOverflow(t, u), f = Io(r), h = Vs(r), g = yr(r) === "y", {
        width: y,
        height: v
      } = i.floating;
      let b, _;
      f === "top" || f === "bottom" ? (b = f, _ = h === (await (s.isRTL == null ? void 0 : s.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (_ = f, b = h === "end" ? "top" : "bottom");
      const k = v - p.top - p.bottom, C = y - p.left - p.right, N = Ro(v - p[b], k), E = Ro(y - p[_], C), M = t.middlewareData.shift, z = !M;
      let j = N, A = E;
      M != null && M.enabled.x && (A = C), M != null && M.enabled.y && (j = k), z && !h && (g ? A = y - 2 * Br(p.left, p.right) : j = v - 2 * Br(p.top, p.bottom)), await c({
        ...t,
        availableWidth: A,
        availableHeight: j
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
function Zu() {
  return typeof window < "u";
}
function Bs(e) {
  return $_(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function un(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Kr(e) {
  var t;
  return (t = ($_(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function $_(e) {
  return Zu() ? e instanceof Node || e instanceof un(e).Node : !1;
}
function wr(e) {
  return Zu() ? e instanceof Element || e instanceof un(e).Element : !1;
}
function Lo(e) {
  return Zu() ? e instanceof HTMLElement || e instanceof un(e).HTMLElement : !1;
}
function wx(e) {
  return !Zu() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof un(e).ShadowRoot;
}
function Ju(e) {
  const {
    overflow: t,
    overflowX: r,
    overflowY: i,
    display: s
  } = br(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + i + r) && s !== "inline" && s !== "contents";
}
function hA(e) {
  return /^(table|td|th)$/.test(Bs(e));
}
function ed(e) {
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
const mA = /transform|translate|scale|rotate|perspective|filter/, gA = /paint|layout|strict|content/, ci = (e) => !!e && e !== "none";
let Pp;
function Mm(e) {
  const t = wr(e) ? br(e) : e;
  return ci(t.transform) || ci(t.translate) || ci(t.scale) || ci(t.rotate) || ci(t.perspective) || !Nm() && (ci(t.backdropFilter) || ci(t.filter)) || mA.test(t.willChange || "") || gA.test(t.contain || "");
}
function yA(e) {
  let t = Ci(e);
  for (; Lo(t) && !Qa(t); ) {
    if (Mm(t))
      return t;
    if (ed(t))
      return null;
    t = Ci(t);
  }
  return null;
}
function Nm() {
  return Pp == null && (Pp = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Pp;
}
function Qa(e) {
  return /^(html|body|#document)$/.test(Bs(e));
}
function br(e) {
  return un(e).getComputedStyle(e);
}
function td(e) {
  return wr(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function Ci(e) {
  if (Bs(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    wx(e) && e.host || // Fallback.
    Kr(e)
  );
  return wx(t) ? t.host : t;
}
function F_(e) {
  const t = Ci(e);
  return Qa(t) ? (e.ownerDocument || e).body : Lo(t) && Ju(t) ? t : F_(t);
}
function Za(e, t, r) {
  var i;
  t === void 0 && (t = []), r === void 0 && (r = !0);
  const s = F_(e), a = s === ((i = e.ownerDocument) == null ? void 0 : i.body), c = un(s);
  if (a) {
    const u = yh(c);
    return t.concat(c, c.visualViewport || [], Ju(s) ? s : [], u && r ? Za(u) : []);
  } else
    return t.concat(s, Za(s, [], r));
}
function yh(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function H_(e) {
  const t = br(e);
  let r = parseFloat(t.width) || 0, i = parseFloat(t.height) || 0;
  const s = Lo(e), a = s ? e.offsetWidth : r, c = s ? e.offsetHeight : i, u = ku(r) !== a || ku(i) !== c;
  return u && (r = a, i = c), {
    width: r,
    height: i,
    $: u
  };
}
function Pm(e) {
  return wr(e) ? e : e.contextElement;
}
function Ms(e) {
  const t = Pm(e);
  if (!Lo(t))
    return Wr(1);
  const r = t.getBoundingClientRect(), {
    width: i,
    height: s,
    $: a
  } = H_(t);
  let c = (a ? ku(r.width) : r.width) / i, u = (a ? ku(r.height) : r.height) / s;
  return (!c || !Number.isFinite(c)) && (c = 1), (!u || !Number.isFinite(u)) && (u = 1), {
    x: c,
    y: u
  };
}
const vA = /* @__PURE__ */ Wr(0);
function V_(e) {
  const t = un(e);
  return !Nm() || !t.visualViewport ? vA : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function xA(e, t, r) {
  return t === void 0 && (t = !1), !!r && t && r === un(e);
}
function Ei(e, t, r, i) {
  t === void 0 && (t = !1), r === void 0 && (r = !1);
  const s = e.getBoundingClientRect(), a = Pm(e);
  let c = Wr(1);
  t && (i ? wr(i) && (c = Ms(i)) : c = Ms(e));
  const u = xA(a, r, i) ? V_(a) : Wr(0);
  let p = (s.left + u.x) / c.x, f = (s.top + u.y) / c.y, h = s.width / c.x, g = s.height / c.y;
  if (a && i) {
    const y = un(a), v = wr(i) ? un(i) : i;
    let b = y, _ = yh(b);
    for (; _ && v !== b; ) {
      const k = Ms(_), C = _.getBoundingClientRect(), N = br(_), E = C.left + (_.clientLeft + parseFloat(N.paddingLeft)) * k.x, M = C.top + (_.clientTop + parseFloat(N.paddingTop)) * k.y;
      p *= k.x, f *= k.y, h *= k.x, g *= k.y, p += E, f += M, b = un(_), _ = yh(b);
    }
  }
  return Su({
    width: h,
    height: g,
    x: p,
    y: f
  });
}
function nd(e, t) {
  const r = td(e).scrollLeft;
  return t ? t.left + r : Ei(Kr(e)).left + r;
}
function B_(e, t) {
  const r = e.getBoundingClientRect(), i = r.left + t.scrollLeft - nd(e, r), s = r.top + t.scrollTop;
  return {
    x: i,
    y: s
  };
}
function wA(e) {
  let {
    elements: t,
    rect: r,
    offsetParent: i,
    strategy: s
  } = e;
  const a = s === "fixed", c = Kr(i), u = t ? ed(t.floating) : !1;
  if (i === c || u && a)
    return r;
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  }, f = Wr(1);
  const h = Wr(0), g = Lo(i);
  if ((g || !a) && ((Bs(i) !== "body" || Ju(c)) && (p = td(i)), g)) {
    const v = Ei(i);
    f = Ms(i), h.x = v.x + i.clientLeft, h.y = v.y + i.clientTop;
  }
  const y = c && !g && !a ? B_(c, p) : Wr(0);
  return {
    width: r.width * f.x,
    height: r.height * f.y,
    x: r.x * f.x - p.scrollLeft * f.x + h.x + y.x,
    y: r.y * f.y - p.scrollTop * f.y + h.y + y.y
  };
}
function bA(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function kA(e) {
  const t = td(e), r = e.ownerDocument.body, i = Br(e.scrollWidth, e.clientWidth, r.scrollWidth, r.clientWidth), s = Br(e.scrollHeight, e.clientHeight, r.scrollHeight, r.clientHeight);
  let a = -t.scrollLeft + nd(e);
  const c = -t.scrollTop;
  return br(r).direction === "rtl" && (a += Br(e.clientWidth, r.clientWidth) - i), {
    width: i,
    height: s,
    x: a,
    y: c
  };
}
const _A = 25;
function SA(e, t, r) {
  r === void 0 && (r = "viewport");
  const i = r === "layoutViewport", s = un(e), a = Kr(e), c = s.visualViewport;
  let u = a.clientWidth, p = a.clientHeight, f = 0, h = 0;
  if (c) {
    const y = !Nm() || t === "fixed";
    i ? y || (f = -c.offsetLeft, h = -c.offsetTop) : (u = c.width, p = c.height, y && (f = c.offsetLeft, h = c.offsetTop));
  }
  if (nd(a) <= 0) {
    const y = a.ownerDocument, v = y.body, b = getComputedStyle(v), _ = y.compatMode === "CSS1Compat" && parseFloat(b.marginLeft) + parseFloat(b.marginRight) || 0, k = Math.abs(a.clientWidth - v.clientWidth - _), C = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? k / 2 : k;
    C <= _A && (u -= C);
  }
  return {
    width: u,
    height: p,
    x: f,
    y: h
  };
}
function CA(e, t) {
  const r = Ei(e, !0, t === "fixed"), i = r.top + e.clientTop, s = r.left + e.clientLeft, a = Ms(e), c = e.clientWidth * a.x, u = e.clientHeight * a.y, p = s * a.x, f = i * a.y;
  return {
    width: c,
    height: u,
    x: p,
    y: f
  };
}
function bx(e, t, r) {
  let i;
  if (t === "viewport" || t === "layoutViewport")
    i = SA(e, r, t);
  else if (t === "document")
    i = kA(Kr(e));
  else if (wr(t))
    i = CA(t, r);
  else {
    const s = V_(e);
    i = {
      x: t.x - s.x,
      y: t.y - s.y,
      width: t.width,
      height: t.height
    };
  }
  return Su(i);
}
function EA(e, t) {
  const r = t.get(e);
  if (r)
    return r;
  let i = Za(e, [], !1).filter((u) => wr(u) && Bs(u) !== "body"), s = null;
  const a = br(e).position === "fixed";
  let c = a ? Ci(e) : e;
  for (; wr(c) && !Qa(c); ) {
    const u = br(c), p = Mm(c), f = s ? s.position : a ? "fixed" : "";
    !p && (f === "fixed" || f === "absolute" && u.position === "static") ? i = i.filter((g) => g !== c) : s = u, c = Ci(c);
  }
  return t.set(e, i), i;
}
function MA(e) {
  let {
    element: t,
    boundary: r,
    rootBoundary: i,
    strategy: s
  } = e;
  const c = [...r === "clippingAncestors" ? ed(t) ? [] : EA(t, this._c) : [].concat(r), i], u = bx(t, c[0], s);
  let p = u.top, f = u.right, h = u.bottom, g = u.left;
  for (let y = 1; y < c.length; y++) {
    const v = bx(t, c[y], s);
    p = Br(v.top, p), f = Ro(v.right, f), h = Ro(v.bottom, h), g = Br(v.left, g);
  }
  return {
    width: f - g,
    height: h - p,
    x: g,
    y: p
  };
}
function NA(e) {
  const {
    width: t,
    height: r
  } = H_(e);
  return {
    width: t,
    height: r
  };
}
function PA(e, t, r) {
  const i = Lo(t), s = Kr(t), a = r === "fixed", c = Ei(e, !0, a, t);
  let u = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const p = Wr(0);
  if ((i || !a) && ((Bs(t) !== "body" || Ju(s)) && (u = td(t)), i)) {
    const y = Ei(t, !0, a, t);
    p.x = y.x + t.clientLeft, p.y = y.y + t.clientTop;
  }
  !i && s && (p.x = nd(s));
  const f = s && !i && !a ? B_(s, u) : Wr(0), h = c.left + u.scrollLeft - p.x - f.x, g = c.top + u.scrollTop - p.y - f.y;
  return {
    x: h,
    y: g,
    width: c.width,
    height: c.height
  };
}
function jp(e) {
  return br(e).position === "static";
}
function kx(e, t) {
  if (!Lo(e) || br(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let r = e.offsetParent;
  return Kr(e) === r && (r = r.ownerDocument.body), r;
}
function W_(e, t) {
  const r = un(e);
  if (ed(e))
    return r;
  if (!Lo(e)) {
    let s = Ci(e);
    for (; s && !Qa(s); ) {
      if (wr(s) && !jp(s))
        return s;
      s = Ci(s);
    }
    return r;
  }
  let i = kx(e, t);
  for (; i && hA(i) && jp(i); )
    i = kx(i, t);
  return i && Qa(i) && jp(i) && !Mm(i) ? r : i || yA(e) || r;
}
const jA = async function(e) {
  const t = this.getOffsetParent || W_, r = this.getDimensions, i = await r(e.floating);
  return {
    reference: PA(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: i.width,
      height: i.height
    }
  };
};
function RA(e) {
  return br(e).direction === "rtl";
}
const IA = {
  convertOffsetParentRelativeRectToViewportRelativeRect: wA,
  getDocumentElement: Kr,
  getClippingRect: MA,
  getOffsetParent: W_,
  getElementRects: jA,
  getClientRects: bA,
  getDimensions: NA,
  getScale: Ms,
  isElement: wr,
  isRTL: RA
};
function U_(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function TA(e, t, r) {
  let i = null, s;
  const a = Kr(e);
  function c() {
    var h;
    clearTimeout(s), (h = i) == null || h.disconnect(), i = null;
  }
  function u(h, g) {
    h === void 0 && (h = !1), g === void 0 && (g = 1), c();
    const y = e.getBoundingClientRect(), {
      left: v,
      top: b,
      width: _,
      height: k
    } = y;
    if (h || t(), !_ || !k)
      return;
    const C = Bc(b), N = Bc(a.clientWidth - (v + _)), E = Bc(a.clientHeight - (b + k)), M = Bc(v), j = {
      rootMargin: -C + "px " + -N + "px " + -E + "px " + -M + "px",
      threshold: Br(0, Ro(1, g)) || 1
    };
    let A = !0;
    function L(V) {
      const X = V[0].intersectionRatio;
      if (!U_(y, e.getBoundingClientRect()))
        return u();
      if (X !== g) {
        if (!A)
          return u();
        X ? u(!1, X) : s = setTimeout(() => {
          u(!1, 1e-7);
        }, 1e3);
      }
      A = !1;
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
  const p = un(e), f = () => u(r);
  return p.addEventListener("resize", f), u(!0), () => {
    p.removeEventListener("resize", f), c();
  };
}
function DA(e, t, r, i) {
  i === void 0 && (i = {});
  const {
    ancestorScroll: s = !0,
    ancestorResize: a = !0,
    elementResize: c = typeof ResizeObserver == "function",
    layoutShift: u = typeof IntersectionObserver == "function",
    animationFrame: p = !1
  } = i, f = Pm(e), h = s || a ? [...f ? Za(f) : [], ...t ? Za(t) : []] : [];
  h.forEach((C) => {
    s && C.addEventListener("scroll", r), a && C.addEventListener("resize", r);
  });
  const g = f && u ? TA(f, r, a) : null;
  let y = -1, v = null;
  c && (v = new ResizeObserver((C) => {
    let [N] = C;
    N && N.target === f && v && t && (v.unobserve(t), cancelAnimationFrame(y), y = requestAnimationFrame(() => {
      var E;
      (E = v) == null || E.observe(t);
    })), r();
  }), f && !p && v.observe(f), t && v.observe(t));
  let b, _ = p ? Ei(e) : null;
  p && k();
  function k() {
    const C = Ei(e);
    _ && !U_(_, C) && r(), _ = C, b = requestAnimationFrame(k);
  }
  return r(), () => {
    var C;
    h.forEach((N) => {
      s && N.removeEventListener("scroll", r), a && N.removeEventListener("resize", r);
    }), g == null || g(), (C = v) == null || C.disconnect(), v = null, p && cancelAnimationFrame(b);
  };
}
const zA = uA, AA = dA, OA = aA, LA = pA, $A = lA, _x = sA, FA = fA, HA = (e, t, r) => {
  const i = /* @__PURE__ */ new Map(), s = r ?? {}, a = {
    ...IA,
    ...s.platform,
    _c: i
  };
  return iA(e, t, {
    ...s,
    platform: a
  });
};
var VA = typeof document < "u", BA = function() {
}, iu = VA ? w.useLayoutEffect : BA;
function Cu(e, t) {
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
        if (!Cu(e[i], t[i]))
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
      if (!(a === "_owner" && e.$$typeof) && !Cu(e[a], t[a]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function Y_(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Sx(e, t) {
  const r = Y_(e);
  return Math.round(t * r) / r;
}
function Rp(e) {
  const t = w.useRef(e);
  return iu(() => {
    t.current = e;
  }), t;
}
function WA(e) {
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
  } = e, [h, g] = w.useState({
    x: 0,
    y: 0,
    strategy: r,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [y, v] = w.useState(i);
  Cu(y, i) || v(i);
  const [b, _] = w.useState(null), [k, C] = w.useState(null), N = w.useCallback((D) => {
    D !== j.current && (j.current = D, _(D));
  }, []), E = w.useCallback((D) => {
    D !== A.current && (A.current = D, C(D));
  }, []), M = a || b, z = c || k, j = w.useRef(null), A = w.useRef(null), L = w.useRef(h), V = p != null, X = Rp(p), Y = Rp(s), J = Rp(f), U = w.useCallback(() => {
    if (!j.current || !A.current)
      return;
    const D = {
      placement: t,
      strategy: r,
      middleware: y
    };
    Y.current && (D.platform = Y.current), HA(j.current, A.current, D).then(($) => {
      const O = {
        ...$,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: J.current !== !1
      };
      R.current && !Cu(L.current, O) && (L.current = O, $s.flushSync(() => {
        g(O);
      }));
    });
  }, [y, t, r, Y, J]);
  iu(() => {
    f === !1 && L.current.isPositioned && (L.current.isPositioned = !1, g((D) => ({
      ...D,
      isPositioned: !1
    })));
  }, [f]);
  const R = w.useRef(!1);
  iu(() => (R.current = !0, () => {
    R.current = !1;
  }), []), iu(() => {
    if (M && (j.current = M), z && (A.current = z), M && z) {
      if (X.current)
        return X.current(M, z, U);
      U();
    }
  }, [M, z, U, X, V]);
  const H = w.useMemo(() => ({
    reference: j,
    floating: A,
    setReference: N,
    setFloating: E
  }), [N, E]), F = w.useMemo(() => ({
    reference: M,
    floating: z
  }), [M, z]), W = w.useMemo(() => {
    const D = {
      position: r,
      left: 0,
      top: 0
    };
    if (!F.floating)
      return D;
    const $ = Sx(F.floating, h.x), O = Sx(F.floating, h.y);
    return u ? {
      ...D,
      transform: "translate(" + $ + "px, " + O + "px)",
      ...Y_(F.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: r,
      left: $,
      top: O
    };
  }, [r, u, F.floating, h.x, h.y]);
  return w.useMemo(() => ({
    ...h,
    update: U,
    refs: H,
    elements: F,
    floatingStyles: W
  }), [h, U, H, F, W]);
}
const UA = (e) => {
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
      return i && t(i) ? i.current != null ? _x({
        element: i.current,
        padding: s
      }).fn(r) : {} : i ? _x({
        element: i,
        padding: s
      }).fn(r) : {};
    }
  };
}, YA = (e, t) => {
  const r = zA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, GA = (e, t) => {
  const r = AA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, XA = (e, t) => ({
  fn: FA(e).fn,
  options: [e, t]
}), qA = (e, t) => {
  const r = OA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, KA = (e, t) => {
  const r = LA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, QA = (e, t) => {
  const r = $A(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, ZA = (e, t) => {
  const r = UA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
};
var JA = Object.defineProperty, eO = (e, t) => JA(e, "name", { value: t, configurable: !0 });
function jm(e) {
  const [t, r] = w.useState(void 0);
  return yt(() => {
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
eO(jm, "useSize");
var tO = Object.defineProperty, Po = (e, t) => tO(e, "name", { value: t, configurable: !0 }), Cx = {
  Partial: "partial"
}, Ex = {
  Optimized: "optimized",
  Always: "always"
}, G_ = "Popper", [X_, $o] = /* @__PURE__ */ On(G_), [nO, q_] = X_(G_), rd = /* @__PURE__ */ Po((e) => {
  const { __scopePopper: t, children: r } = e, [i, s] = w.useState(null), [a, c] = w.useState(void 0);
  return /* @__PURE__ */ m.jsx(
    nO,
    {
      scope: t,
      anchor: i,
      onAnchorChange: s,
      placementState: a,
      setPlacementState: c,
      children: r
    }
  );
}, "Popper"), rO = "PopperAnchor", od = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Po(function(t, r) {
    const { __scopePopper: i, virtualRef: s, ...a } = t, c = q_(rO, i), u = w.useRef(null), p = c.onAnchorChange, f = w.useCallback(
      (_) => {
        u.current = _, _ && p(_);
      },
      [p]
    ), h = We(r, f), g = w.useRef(null);
    w.useEffect(() => {
      if (!s)
        return;
      const _ = g.current;
      g.current = s.current, _ !== g.current && p(g.current);
    });
    const y = c.placementState && sd(c.placementState), v = y == null ? void 0 : y[0], b = y == null ? void 0 : y[1];
    return s ? null : /* @__PURE__ */ m.jsx(
      Ue.div,
      {
        "data-radix-popper-side": v,
        "data-radix-popper-align": b,
        ...a,
        ref: h
      }
    );
  }, "PopperAnchor")
), K_ = "PopperContent", [oO, p$] = X_(K_), id = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Po(function(t, r) {
    var ie, K, ce, ae, fe, le, ye;
    const {
      __scopePopper: i,
      side: s = "bottom",
      sideOffset: a = 0,
      align: c = "center",
      alignOffset: u = 0,
      arrowPadding: p = 0,
      avoidCollisions: f = !0,
      collisionBoundary: h = [],
      collisionPadding: g = 0,
      sticky: y = Cx.Partial,
      hideWhenDetached: v = !1,
      updatePositionStrategy: b = Ex.Optimized,
      onPlaced: _,
      ...k
    } = t, C = q_(K_, i), [N, E] = w.useState(null), M = We(r, E), [z, j] = w.useState(null), A = jm(z), L = (A == null ? void 0 : A.width) ?? 0, V = (A == null ? void 0 : A.height) ?? 0, X = s + (c !== "center" ? "-" + c : ""), Y = typeof g == "number" ? g : { top: 0, right: 0, bottom: 0, left: 0, ...g }, J = Array.isArray(h) ? h : [h], U = J.length > 0, R = {
      padding: Y,
      boundary: J.filter(Q_),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: U
    }, { refs: H, floatingStyles: F, placement: W, isPositioned: D, middlewareData: $ } = WA({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: X,
      whileElementsMounted: /* @__PURE__ */ Po((...Pe) => DA(...Pe, {
        animationFrame: b === Ex.Always
      }), "whileElementsMounted"),
      elements: {
        reference: C.anchor
      },
      middleware: [
        YA({ mainAxis: a + V, alignmentAxis: u }),
        f && GA({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...y === Cx.Partial ? { limiter: XA() } : {},
          ...R
        }),
        f && qA({ ...R }),
        KA({
          ...R,
          apply: /* @__PURE__ */ Po(({ elements: Pe, rects: Ie, availableWidth: Ze, availableHeight: qe }) => {
            const { width: rt, height: et } = Ie.reference, pt = Pe.floating.style;
            pt.setProperty("--radix-popper-available-width", `${Ze}px`), pt.setProperty("--radix-popper-available-height", `${qe}px`), pt.setProperty("--radix-popper-anchor-width", `${rt}px`), pt.setProperty("--radix-popper-anchor-height", `${et}px`);
          }, "apply")
        }),
        z && ZA({ element: z, padding: p }),
        iO({ arrowWidth: L, arrowHeight: V }),
        v && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        QA(
          U ? { strategy: "referenceHidden", ...R } : {
            strategy: "referenceHidden",
            padding: R.padding,
            altBoundary: R.altBoundary
          }
        )
      ]
    }), O = C.setPlacementState;
    yt(() => (O(W), () => {
      O(void 0);
    }), [W, O]);
    const [T, I] = sd(W), Q = An(_);
    yt(() => {
      D && (Q == null || Q());
    }, [D, Q]);
    const ne = (ie = $.arrow) == null ? void 0 : ie.x, te = (K = $.arrow) == null ? void 0 : K.y, ee = ((ce = $.arrow) == null ? void 0 : ce.centerOffset) !== 0, [ue, q] = w.useState();
    return yt(() => {
      N && q(window.getComputedStyle(N).zIndex);
    }, [N]), /* @__PURE__ */ m.jsx(
      "div",
      {
        ref: H.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...F,
          transform: D ? F.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: ue,
          "--radix-popper-transform-origin": [
            (ae = $.transformOrigin) == null ? void 0 : ae.x,
            (fe = $.transformOrigin) == null ? void 0 : fe.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((le = $.hide) == null ? void 0 : le.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: t.dir,
        children: /* @__PURE__ */ m.jsx(
          oO,
          {
            scope: i,
            placedSide: T,
            placedAlign: I,
            onArrowChange: j,
            arrowX: ne,
            arrowY: te,
            shouldHideArrow: ee,
            children: /* @__PURE__ */ m.jsx(
              Ue.div,
              {
                "data-side": T,
                "data-align": I,
                ...k,
                ref: M,
                style: {
                  ...k.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: D ? (ye = k.style) == null ? void 0 : ye.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function Q_(e) {
  return e !== null;
}
Po(Q_, "isNotNull");
var iO = /* @__PURE__ */ Po((e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var k, C, N;
    const { placement: r, rects: i, middlewareData: s } = t, c = ((k = s.arrow) == null ? void 0 : k.centerOffset) !== 0, u = c ? 0 : e.arrowWidth, p = c ? 0 : e.arrowHeight, [f, h] = sd(r), g = { start: "0%", center: "50%", end: "100%" }[h], y = (((C = s.arrow) == null ? void 0 : C.x) ?? 0) + u / 2, v = (((N = s.arrow) == null ? void 0 : N.y) ?? 0) + p / 2;
    let b = "", _ = "";
    return f === "bottom" ? (b = c ? g : `${y}px`, _ = `${-p}px`) : f === "top" ? (b = c ? g : `${y}px`, _ = `${i.floating.height + p}px`) : f === "right" ? (b = `${-p}px`, _ = c ? g : `${v}px`) : f === "left" && (b = `${i.floating.width + p}px`, _ = c ? g : `${v}px`), { data: { x: b, y: _ } };
  }
}), "transformOrigin");
function sd(e) {
  const [t, r = "center"] = e.split("-");
  return [t, r];
}
Po(sd, "getSideAndAlignFromPlacement");
var sO = Object.defineProperty, Rm = (e, t) => sO(e, "name", { value: t, configurable: !0 }), Ip = !1;
function Z_() {
  const [e, t] = w.useState(Ip);
  return w.useEffect(() => {
    Ip || (Ip = !0, t(!0));
  }, []), e;
}
Rm(Z_, "useIsHydrated");
var J_ = Pi[" useSyncExternalStore ".trim().toString()];
function eS() {
  return () => {
  };
}
Rm(eS, "subscribe");
function tS() {
  return J_(
    eS,
    () => !0,
    () => !1
  );
}
Rm(tS, "useIsHydratedModern");
var aO = typeof J_ == "function" ? tS : Z_, lO = Object.defineProperty, Ri = (e, t) => lO(e, "name", { value: t, configurable: !0 }), Tp = "rovingFocusGroup.onEntryFocus", cO = { bubbles: !1, cancelable: !0 }, ad = "RovingFocusGroup", [vh, nS, uO] = /* @__PURE__ */ Ku(ad), [dO, rS] = /* @__PURE__ */ On(
  ad,
  [uO]
), Mx = {
  Vertical: "vertical",
  Horizontal: "horizontal"
}, fO = {
  RTL: "rtl"
}, [pO, hO] = dO(ad), mO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ri(function(t, r) {
    return /* @__PURE__ */ m.jsx(vh.Provider, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ m.jsx(vh.Slot, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ m.jsx(gO, { ...t, ref: r }) }) });
  }, "RovingFocusGroup")
), gO = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ Ri(function(t, r) {
  const {
    __scopeRovingFocusGroup: i,
    orientation: s,
    loop: a = !1,
    dir: c,
    currentTabStopId: u,
    defaultCurrentTabStopId: p,
    onCurrentTabStopIdChange: f,
    onEntryFocus: h,
    preventScrollOnEntryFocus: g = !1,
    ...y
  } = t, v = w.useRef(null), b = We(r, v), _ = Qu(c), [k, C] = Yr({
    prop: u,
    defaultProp: p ?? null,
    onChange: f,
    caller: ad
  }), [N, E] = w.useState(!1), M = An(h), z = nS(i), j = w.useRef(!1), [A, L] = w.useState(0);
  return w.useEffect(() => {
    const V = v.current;
    if (V)
      return V.addEventListener(Tp, M), () => V.removeEventListener(Tp, M);
  }, [M]), /* @__PURE__ */ m.jsx(
    pO,
    {
      scope: i,
      orientation: s,
      dir: _,
      loop: a,
      currentTabStopId: k,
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
      children: /* @__PURE__ */ m.jsx(
        Ue.div,
        {
          tabIndex: N || A === 0 ? -1 : 0,
          "data-orientation": s,
          ...y,
          ref: b,
          style: { outline: "none", ...t.style },
          onMouseDown: je(t.onMouseDown, () => {
            j.current = !0;
          }),
          onFocus: je(t.onFocus, (V) => {
            const X = !j.current;
            if (V.target === V.currentTarget && X && !N) {
              const Y = new CustomEvent(Tp, cO);
              if (V.currentTarget.dispatchEvent(Y), !Y.defaultPrevented) {
                const J = z().filter((W) => W.focusable), U = J.find((W) => W.active), R = J.find((W) => W.id === k), F = [U, R, ...J].filter(
                  Boolean
                ).map((W) => W.ref.current);
                Im(F, g);
              }
            }
            j.current = !1;
          }),
          onBlur: je(t.onBlur, () => E(!1))
        }
      )
    }
  );
}, "RovingFocusGroupImpl")), yO = "RovingFocusGroupItem", vO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ri(function(t, r) {
    const {
      __scopeRovingFocusGroup: i,
      focusable: s = !0,
      active: a = !1,
      tabStopId: c,
      children: u,
      ...p
    } = t, f = Rt(), h = c || f, g = hO(yO, i), y = g.currentTabStopId === h, v = nS(i), { onFocusableItemAdd: b, onFocusableItemRemove: _, currentTabStopId: k } = g, C = aO();
    return yt(() => {
      if (!(!C || !s))
        return b(), () => _();
    }, [C, s, b, _]), w.useEffect(() => {
      if (!(C || !s))
        return b(), () => _();
    }, [C, s, b, _]), /* @__PURE__ */ m.jsx(
      vh.ItemSlot,
      {
        scope: i,
        id: h,
        focusable: s,
        active: a,
        children: /* @__PURE__ */ m.jsx(
          Ue.span,
          {
            tabIndex: y ? 0 : -1,
            "data-orientation": g.orientation,
            ...p,
            ref: r,
            onMouseDown: je(t.onMouseDown, (N) => {
              s ? g.onItemFocus(h) : N.preventDefault();
            }),
            onFocus: je(t.onFocus, () => g.onItemFocus(h)),
            onKeyDown: je(t.onKeyDown, (N) => {
              if (N.key === "Tab" && N.shiftKey) {
                g.onItemShiftTab();
                return;
              }
              if (N.target !== N.currentTarget) return;
              const E = iS(N, g.orientation, g.dir);
              if (E !== void 0) {
                if (N.metaKey || N.ctrlKey || N.altKey || N.shiftKey) return;
                N.preventDefault();
                let z = v().filter((j) => j.focusable).map((j) => j.ref.current);
                if (E === "last") z.reverse();
                else if (E === "prev" || E === "next") {
                  E === "prev" && z.reverse();
                  const j = z.indexOf(N.currentTarget);
                  z = g.loop ? sS(z, j + 1) : z.slice(j + 1);
                }
                setTimeout(() => Im(z));
              }
            }),
            children: typeof u == "function" ? u({ isCurrentTabStop: y, hasTabStop: k != null }) : u
          }
        )
      }
    );
  }, "RovingFocusGroupItem")
), xO = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function oS(e, t) {
  return t !== fO.RTL ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
Ri(oS, "getDirectionAwareKey");
function iS(e, t, r) {
  const i = oS(e.key, r);
  if (!(t === Mx.Vertical && ["ArrowLeft", "ArrowRight"].includes(i)) && !(t === Mx.Horizontal && ["ArrowUp", "ArrowDown"].includes(i)))
    return xO[i];
}
Ri(iS, "getFocusIntent");
function Im(e, t = !1) {
  const r = document.activeElement;
  for (const i of e)
    if (i === r || (i.focus({ preventScroll: t }), document.activeElement !== r)) return;
}
Ri(Im, "focusFirst");
function sS(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
Ri(sS, "wrapArray");
var wO = Object.defineProperty, st = (e, t) => wO(e, "name", { value: t, configurable: !0 }), bO = ["Enter", " "], kO = ["ArrowDown", "PageUp", "Home"], aS = ["ArrowUp", "PageDown", "End"], _O = [...kO, ...aS], ld = "Menu", [xh, SO, CO] = /* @__PURE__ */ Ku(ld), [Ii, lS] = /* @__PURE__ */ On(ld, [
  CO,
  $o,
  rS
]), Tm = $o(), cS = rS(), [EO, hl] = Ii(ld), [MO, Dm] = Ii(ld), NO = /* @__PURE__ */ st((e) => {
  const { __scopeMenu: t, open: r = !1, children: i, dir: s, onOpenChange: a, modal: c = !0 } = e, u = Tm(t), [p, f] = w.useState(null), h = w.useRef(!1), g = An(a), y = Qu(s);
  return w.useEffect(() => {
    const v = /* @__PURE__ */ st(() => {
      h.current = !0, document.addEventListener("pointerdown", b, { capture: !0, once: !0 }), document.addEventListener("pointermove", b, { capture: !0, once: !0 });
    }, "handleKeyDown"), b = /* @__PURE__ */ st(() => h.current = !1, "handlePointer");
    return document.addEventListener("keydown", v, { capture: !0 }), () => {
      document.removeEventListener("keydown", v, { capture: !0 }), document.removeEventListener("pointerdown", b, { capture: !0 }), document.removeEventListener("pointermove", b, { capture: !0 });
    };
  }, []), w.useEffect(() => {
    if (!r)
      return;
    const v = /* @__PURE__ */ st(() => g(!1), "handleBlur");
    return window.addEventListener("blur", v), () => window.removeEventListener("blur", v);
  }, [r, g]), /* @__PURE__ */ m.jsx(rd, { ...u, children: /* @__PURE__ */ m.jsx(
    EO,
    {
      scope: t,
      open: r,
      onOpenChange: g,
      content: p,
      onContentChange: f,
      children: /* @__PURE__ */ m.jsx(
        MO,
        {
          scope: t,
          onClose: w.useCallback(() => g(!1), [g]),
          isUsingKeyboardRef: h,
          dir: y,
          modal: c,
          children: i
        }
      )
    }
  ) });
}, "Menu"), PO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ st(function(t, r) {
    const { __scopeMenu: i, ...s } = t, a = Tm(i);
    return /* @__PURE__ */ m.jsx(od, { ...a, ...s, ref: r });
  }, "MenuAnchor")
), uS = "MenuPortal", [jO, RO] = Ii(uS, {
  forceMount: void 0
}), IO = /* @__PURE__ */ st((e) => {
  const { __scopeMenu: t, forceMount: r, children: i, container: s } = e, a = hl(uS, t);
  return /* @__PURE__ */ m.jsx(jO, { scope: t, forceMount: r, children: /* @__PURE__ */ m.jsx(Sr, { present: r || a.open, children: /* @__PURE__ */ m.jsx(fl, { asChild: !0, container: s, children: i }) }) });
}, "MenuPortal"), jo = "MenuContent", [TO, dS] = Ii(jo), DO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ st(function(t, r) {
    const i = RO(jo, t.__scopeMenu), { forceMount: s = i.forceMount, ...a } = t, c = hl(jo, t.__scopeMenu), u = Dm(jo, t.__scopeMenu);
    return /* @__PURE__ */ m.jsx(xh.Provider, { scope: t.__scopeMenu, children: /* @__PURE__ */ m.jsx(Sr, { present: s || c.open, children: /* @__PURE__ */ m.jsx(xh.Slot, { scope: t.__scopeMenu, children: u.modal ? /* @__PURE__ */ m.jsx(zO, { ...a, ref: r }) : /* @__PURE__ */ m.jsx(AO, { ...a, ref: r }) }) }) });
  }, "MenuContent")
), zO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ st(function(t, r) {
    const i = hl(jo, t.__scopeMenu), s = w.useRef(null), a = We(r, s);
    return w.useEffect(() => {
      const c = s.current;
      if (c) return qu(c);
    }, []), /* @__PURE__ */ m.jsx(
      fS,
      {
        ...t,
        ref: a,
        trapFocus: i.open,
        disableOutsidePointerEvents: i.open,
        disableOutsideScroll: !0,
        onFocusOutside: je(
          t.onFocusOutside,
          (c) => c.preventDefault(),
          { checkForDefaultPrevented: !1 }
        ),
        onDismiss: () => i.onOpenChange(!1)
      }
    );
  }, "MenuRootContentModal")
), AO = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ st(function(t, r) {
  const i = hl(jo, t.__scopeMenu);
  return /* @__PURE__ */ m.jsx(
    fS,
    {
      ...t,
      ref: r,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      disableOutsideScroll: !1,
      onDismiss: () => i.onOpenChange(!1)
    }
  );
}, "MenuRootContentNonModal")), OO = /* @__PURE__ */ nr("MenuContent.ScrollLock"), fS = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ st(function(t, r) {
    const {
      __scopeMenu: i,
      loop: s = !1,
      trapFocus: a,
      onOpenAutoFocus: c,
      onCloseAutoFocus: u,
      disableOutsidePointerEvents: p,
      onEntryFocus: f,
      onEscapeKeyDown: h,
      onPointerDownOutside: g,
      onFocusOutside: y,
      onInteractOutside: v,
      onDismiss: b,
      disableOutsideScroll: _,
      ...k
    } = t, C = hl(jo, i), N = Dm(jo, i), E = Tm(i), M = cS(i), z = SO(i), [j, A] = w.useState(null), L = w.useRef(null), [V, X] = w.useState(null);
    Gu(V);
    const { nodes: Y, registry: J } = Yu(), U = !!(a || _), R = We(
      r,
      L,
      C.onContentChange,
      X
    ), H = w.useRef(0), F = w.useRef(""), W = w.useRef(0), D = w.useRef(null), $ = w.useRef("right"), O = w.useRef(0), T = w.useMemo(
      () => _ ? [L, ...Y.map((ee) => ({ current: ee }))] : [],
      [L, Y, _]
    ), I = _ ? pl : w.Fragment, Q = _ ? {
      as: OO,
      allowPinchZoom: !0,
      shards: T
    } : void 0, ne = /* @__PURE__ */ st((ee) => {
      var ye, Pe;
      const ue = F.current + ee, q = z().filter((Ie) => !Ie.disabled), ie = document.activeElement, K = (ye = q.find((Ie) => Ie.ref.current === ie)) == null ? void 0 : ye.textValue, ce = q.map((Ie) => Ie.textValue), ae = yS(ce, ue, K), fe = (Pe = q.find((Ie) => Ie.textValue === ae)) == null ? void 0 : Pe.ref.current;
      function le(Ie) {
        F.current = Ie, window.clearTimeout(H.current), Ie !== "" && (H.current = window.setTimeout(() => le(""), 1e3));
      }
      st(le, "updateSearch"), le(ue), fe && setTimeout(() => fe.focus());
    }, "handleTypeaheadSearch");
    w.useEffect(() => () => window.clearTimeout(H.current), []), Hs();
    const te = w.useCallback((ee) => {
      var q, ie;
      return $.current === ((q = D.current) == null ? void 0 : q.side) && xS(ee, (ie = D.current) == null ? void 0 : ie.area);
    }, []);
    return /* @__PURE__ */ m.jsx(
      TO,
      {
        scope: i,
        searchRef: F,
        onItemEnter: w.useCallback(
          (ee) => {
            te(ee) && ee.preventDefault();
          },
          [te]
        ),
        onItemLeave: w.useCallback(
          (ee) => {
            var ue;
            te(ee) || ((ue = L.current) == null || ue.focus(), A(null));
          },
          [te]
        ),
        onTriggerLeave: w.useCallback(
          (ee) => {
            te(ee) && ee.preventDefault();
          },
          [te]
        ),
        pointerGraceTimerRef: W,
        onPointerGraceIntentChange: w.useCallback((ee) => {
          D.current = ee;
        }, []),
        children: /* @__PURE__ */ m.jsx(Uu, { registry: U ? J : null, children: /* @__PURE__ */ m.jsx(I, { ...Q, children: /* @__PURE__ */ m.jsx(
          Wu,
          {
            asChild: !0,
            trapped: a,
            branches: Y,
            onMountAutoFocus: je(c, (ee) => {
              var ue;
              ee.preventDefault(), (ue = L.current) == null || ue.focus({ preventScroll: !0 });
            }),
            onUnmountAutoFocus: u,
            children: /* @__PURE__ */ m.jsx(
              dl,
              {
                asChild: !0,
                disableOutsidePointerEvents: p,
                onEscapeKeyDown: h,
                onPointerDownOutside: g,
                onFocusOutside: y,
                onInteractOutside: v,
                onDismiss: b,
                children: /* @__PURE__ */ m.jsx(
                  mO,
                  {
                    asChild: !0,
                    ...M,
                    dir: N.dir,
                    orientation: "vertical",
                    loop: s,
                    currentTabStopId: j,
                    onCurrentTabStopIdChange: A,
                    onEntryFocus: je(f, (ee) => {
                      N.isUsingKeyboardRef.current || ee.preventDefault();
                    }),
                    preventScrollOnEntryFocus: !0,
                    children: /* @__PURE__ */ m.jsx(
                      id,
                      {
                        role: "menu",
                        "aria-orientation": "vertical",
                        "data-state": pS(C.open),
                        "data-radix-menu-content": "",
                        dir: N.dir,
                        ...E,
                        ...k,
                        ref: R,
                        style: { outline: "none", ...k.style },
                        onKeyDown: je(k.onKeyDown, (ee) => {
                          const q = ee.target.closest("[data-radix-menu-content]") === ee.currentTarget, ie = ee.ctrlKey || ee.altKey || ee.metaKey, K = ee.key.length === 1;
                          q && (ee.key === "Tab" && ee.preventDefault(), !ie && K && ne(ee.key));
                          const ce = L.current;
                          if (ee.target !== ce || !_O.includes(ee.key)) return;
                          ee.preventDefault();
                          const fe = z().filter((le) => !le.disabled).map((le) => le.ref.current);
                          aS.includes(ee.key) && fe.reverse(), mS(fe);
                        }),
                        onBlur: je(t.onBlur, (ee) => {
                          ee.currentTarget.contains(ee.target) || (window.clearTimeout(H.current), F.current = "");
                        }),
                        onPointerMove: je(
                          t.onPointerMove,
                          Eu((ee) => {
                            const ue = ee.target, q = O.current !== ee.clientX;
                            if (ee.currentTarget.contains(ue) && q) {
                              const ie = ee.clientX > O.current ? "right" : "left";
                              $.current = ie, O.current = ee.clientX;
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
), wh = "MenuItem", Nx = "menu.itemSelect", LO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ st(function(t, r) {
    const { disabled: i = !1, onSelect: s, ...a } = t, c = w.useRef(null), u = Dm(wh, t.__scopeMenu), p = dS(wh, t.__scopeMenu), f = We(r, c), h = w.useRef(!1), g = /* @__PURE__ */ st(() => {
      const y = c.current;
      if (!i && y) {
        const v = new CustomEvent(Nx, { bubbles: !0, cancelable: !0 });
        y.addEventListener(Nx, (b) => s == null ? void 0 : s(b), { once: !0 }), ym(y, v), v.defaultPrevented ? h.current = !1 : u.onClose();
      }
    }, "handleSelect");
    return /* @__PURE__ */ m.jsx(
      $O,
      {
        ...a,
        ref: f,
        disabled: i,
        onClick: je(t.onClick, g),
        onPointerDown: (y) => {
          var v;
          (v = t.onPointerDown) == null || v.call(t, y), h.current = !0;
        },
        onPointerUp: je(t.onPointerUp, (y) => {
          var v;
          h.current || (v = y.currentTarget) == null || v.click();
        }),
        onKeyDown: je(t.onKeyDown, (y) => {
          i || y.target !== y.currentTarget || p.searchRef.current !== "" && y.key === " " || bO.includes(y.key) && (y.currentTarget.click(), y.preventDefault());
        })
      }
    );
  }, "MenuItem")
), $O = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ st(function(t, r) {
    const { __scopeMenu: i, disabled: s = !1, textValue: a, ...c } = t, u = dS(wh, i), p = cS(i), f = w.useRef(null), h = We(r, f), [g, y] = w.useState(!1), [v, b] = w.useState("");
    return w.useEffect(() => {
      const _ = f.current;
      _ && b((_.textContent ?? "").trim());
    }, [c.children]), /* @__PURE__ */ m.jsx(
      xh.ItemSlot,
      {
        scope: i,
        disabled: s,
        textValue: a ?? v,
        children: /* @__PURE__ */ m.jsx(vO, { asChild: !0, ...p, focusable: !s, children: /* @__PURE__ */ m.jsx(
          Ue.div,
          {
            role: "menuitem",
            "data-highlighted": g ? "" : void 0,
            "aria-disabled": s || void 0,
            "data-disabled": s ? "" : void 0,
            ...c,
            ref: h,
            onPointerMove: je(
              t.onPointerMove,
              Eu((_) => {
                s ? u.onItemLeave(_) : (u.onItemEnter(_), _.defaultPrevented || _.currentTarget.focus({ preventScroll: !0 }));
              })
            ),
            onPointerLeave: je(
              t.onPointerLeave,
              Eu((_) => u.onItemLeave(_))
            ),
            onFocus: je(t.onFocus, () => y(!0)),
            onBlur: je(t.onBlur, () => y(!1))
          }
        ) })
      }
    );
  }, "MenuItemImpl")
), FO = "MenuRadioGroup", [h$, m$] = Ii(
  FO,
  { value: void 0, onValueChange: /* @__PURE__ */ st(() => {
  }, "onValueChange") }
), HO = "MenuItemIndicator", [g$, y$] = Ii(
  HO,
  { checked: !1 }
), VO = "MenuSub", [v$, x$] = Ii(VO);
function pS(e) {
  return e ? "open" : "closed";
}
st(pS, "getOpenState");
function hS(e) {
  return e === "indeterminate";
}
st(hS, "isIndeterminate");
function BO(e) {
  return hS(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
st(BO, "getCheckedState");
function mS(e) {
  const t = document.activeElement;
  for (const r of e)
    if (r === t || (r.focus(), document.activeElement !== t)) return;
}
st(mS, "focusFirst");
function gS(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
st(gS, "wrapArray");
function yS(e, t, r) {
  const s = t.length > 1 && Array.from(t).every((f) => f === t[0]) ? t[0] : t, a = r ? e.indexOf(r) : -1;
  let c = gS(e, Math.max(a, 0));
  s.length === 1 && (c = c.filter((f) => f !== r));
  const p = c.find(
    (f) => f.toLowerCase().startsWith(s.toLowerCase())
  );
  return p !== r ? p : void 0;
}
st(yS, "getNextMatch");
function vS(e, t) {
  const { x: r, y: i } = e;
  let s = !1;
  for (let a = 0, c = t.length - 1; a < t.length; c = a++) {
    const u = t[a], p = t[c], f = u.x, h = u.y, g = p.x, y = p.y;
    h > i != y > i && r < (g - f) * (i - h) / (y - h) + f && (s = !s);
  }
  return s;
}
st(vS, "isPointInPolygon");
function xS(e, t) {
  if (!t) return !1;
  const r = { x: e.clientX, y: e.clientY };
  return vS(r, t);
}
st(xS, "isPointerInGraceArea");
function Eu(e) {
  return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}
st(Eu, "whenMouse");
var WO = Object.defineProperty, ml = (e, t) => WO(e, "name", { value: t, configurable: !0 }), zm = "DropdownMenu", [UO, w$] = /* @__PURE__ */ On(
  zm,
  [lS]
), gl = lS(), [YO, wS] = UO(zm), GO = /* @__PURE__ */ ml((e) => {
  const {
    __scopeDropdownMenu: t,
    children: r,
    dir: i,
    open: s,
    defaultOpen: a,
    onOpenChange: c,
    modal: u = !0
  } = e, p = gl(t), f = w.useRef(null), [h, g] = Yr({
    prop: s,
    defaultProp: a ?? !1,
    onChange: c,
    caller: zm
  });
  return /* @__PURE__ */ m.jsx(
    YO,
    {
      scope: t,
      triggerId: Rt(),
      triggerRef: f,
      contentId: Rt(),
      open: h,
      onOpenChange: g,
      onOpenToggle: w.useCallback(() => g((y) => !y), [g]),
      modal: u,
      children: /* @__PURE__ */ m.jsx(NO, { ...p, open: h, onOpenChange: g, dir: i, modal: u, children: r })
    }
  );
}, "DropdownMenu"), XO = "DropdownMenuTrigger", qO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ml(function(t, r) {
    const { __scopeDropdownMenu: i, disabled: s = !1, ...a } = t, c = wS(XO, i), u = gl(i), p = We(r, c.triggerRef);
    return /* @__PURE__ */ m.jsx(PO, { asChild: !0, ...u, children: /* @__PURE__ */ m.jsx(
      Ue.button,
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
        onPointerDown: je(t.onPointerDown, (f) => {
          !s && f.button === 0 && f.ctrlKey === !1 && (c.onOpenToggle(), c.open || f.preventDefault());
        }),
        onKeyDown: je(t.onKeyDown, (f) => {
          s || (["Enter", " "].includes(f.key) && c.onOpenToggle(), f.key === "ArrowDown" && c.onOpenChange(!0), ["Enter", " ", "ArrowDown"].includes(f.key) && f.preventDefault());
        })
      }
    ) });
  }, "DropdownMenuTrigger")
), KO = /* @__PURE__ */ ml((e) => {
  const { __scopeDropdownMenu: t, ...r } = e, i = gl(t);
  return /* @__PURE__ */ m.jsx(IO, { ...i, ...r });
}, "DropdownMenuPortal"), QO = "DropdownMenuContent", ZO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ml(function(t, r) {
    const { __scopeDropdownMenu: i, ...s } = t, a = wS(QO, i), c = gl(i), u = w.useRef(!1);
    return /* @__PURE__ */ m.jsx(
      DO,
      {
        id: a.contentId,
        "aria-labelledby": a.triggerId,
        ...c,
        ...s,
        ref: r,
        onCloseAutoFocus: je(t.onCloseAutoFocus, (p) => {
          var f;
          u.current || (f = a.triggerRef.current) == null || f.focus(), u.current = !1, p.preventDefault();
        }),
        onInteractOutside: je(t.onInteractOutside, (p) => {
          const f = p.detail.originalEvent, h = f.button === 0 && f.ctrlKey === !0, g = f.button === 2 || h;
          (!a.modal || g) && (u.current = !0);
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
), JO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ml(function(t, r) {
    const { __scopeDropdownMenu: i, ...s } = t, a = gl(i);
    return /* @__PURE__ */ m.jsx(LO, { ...a, ...s, ref: r });
  }, "DropdownMenuItem")
), e6 = Object.defineProperty, Qr = (e, t) => e6(e, "name", { value: t, configurable: !0 }), Am = "Popover", [bS, b$] = /* @__PURE__ */ On(Am, [
  $o
]), Om = $o(), [t6, Ws] = bS(Am), n6 = /* @__PURE__ */ Qr((e) => {
  const {
    __scopePopover: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    modal: c = !1
  } = e, u = Om(t), p = w.useRef(null), [f, h] = w.useState(!1), [g, y] = w.useState(0), [v, b] = w.useState(0), [_, k] = Yr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: Am
  });
  return /* @__PURE__ */ m.jsx(rd, { ...u, children: /* @__PURE__ */ m.jsx(
    t6,
    {
      scope: t,
      contentId: Rt(),
      titleId: Rt(),
      descriptionId: Rt(),
      titlePresent: g > 0,
      descriptionPresent: v > 0,
      setTitleCount: y,
      setDescriptionCount: b,
      triggerRef: p,
      open: _,
      onOpenChange: k,
      onOpenToggle: w.useCallback(() => k((C) => !C), [k]),
      hasCustomAnchor: f,
      onCustomAnchorAdd: w.useCallback(() => h(!0), []),
      onCustomAnchorRemove: w.useCallback(() => h(!1), []),
      modal: c,
      children: r
    }
  ) });
}, "Popover"), r6 = "PopoverTrigger", o6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Qr(function(t, r) {
    const { __scopePopover: i, ...s } = t, a = Ws(r6, i), c = Om(i), u = We(r, a.triggerRef), p = /* @__PURE__ */ m.jsx(
      Ue.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": a.open,
        "aria-controls": a.open ? a.contentId : void 0,
        "data-state": Lm(a.open),
        ...s,
        ref: u,
        onClick: je(t.onClick, a.onOpenToggle)
      }
    );
    return a.hasCustomAnchor ? p : /* @__PURE__ */ m.jsx(od, { asChild: !0, ...c, children: p });
  }, "PopoverTrigger")
), kS = "PopoverPortal", [i6, s6] = bS(kS, {
  forceMount: void 0
}), a6 = /* @__PURE__ */ Qr((e) => {
  const { __scopePopover: t, forceMount: r, children: i, container: s } = e, a = Ws(kS, t);
  return /* @__PURE__ */ m.jsx(i6, { scope: t, forceMount: r, children: /* @__PURE__ */ m.jsx(Sr, { present: r || a.open, children: /* @__PURE__ */ m.jsx(fl, { asChild: !0, container: s, children: i }) }) });
}, "PopoverPortal"), Ja = "PopoverContent", l6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Qr(function(t, r) {
    const i = s6(Ja, t.__scopePopover), { forceMount: s = i.forceMount, ...a } = t, c = Ws(Ja, t.__scopePopover);
    return /* @__PURE__ */ m.jsx(Sr, { present: s || c.open, children: c.modal ? /* @__PURE__ */ m.jsx(u6, { ...a, ref: r }) : /* @__PURE__ */ m.jsx(d6, { ...a, ref: r }) });
  }, "PopoverContent")
), c6 = /* @__PURE__ */ nr("PopoverContent.RemoveScroll"), u6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Qr(function(t, r) {
    const i = Ws(Ja, t.__scopePopover), s = w.useRef(null), a = We(r, s), c = w.useRef(!1), { nodes: u, registry: p } = Yu();
    return w.useEffect(() => {
      const f = s.current;
      if (f) return qu(f);
    }, []), /* @__PURE__ */ m.jsx(
      pl,
      {
        as: c6,
        allowPinchZoom: !0,
        shards: w.useMemo(
          () => [s, ...u.map((f) => ({ current: f }))],
          [s, u]
        ),
        children: /* @__PURE__ */ m.jsx(
          _S,
          {
            ...t,
            ref: a,
            branchNodes: u,
            branchRegistry: p,
            trapFocus: i.open,
            disableOutsidePointerEvents: !0,
            onCloseAutoFocus: je(t.onCloseAutoFocus, (f) => {
              var h;
              f.preventDefault(), c.current || (h = i.triggerRef.current) == null || h.focus();
            }),
            onPointerDownOutside: je(
              t.onPointerDownOutside,
              (f) => {
                const h = f.detail.originalEvent, g = h.button === 0 && h.ctrlKey === !0, y = h.button === 2 || g;
                c.current = y;
              },
              { checkForDefaultPrevented: !1 }
            ),
            onFocusOutside: je(
              t.onFocusOutside,
              (f) => f.preventDefault(),
              { checkForDefaultPrevented: !1 }
            )
          }
        )
      }
    );
  }, "PopoverContentModal")
), d6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Qr(function(t, r) {
    const i = Ws(Ja, t.__scopePopover), s = w.useRef(!1), a = w.useRef(!1);
    return /* @__PURE__ */ m.jsx(
      _S,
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
), _S = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Qr(function(t, r) {
    const {
      __scopePopover: i,
      trapFocus: s,
      onOpenAutoFocus: a,
      onCloseAutoFocus: c,
      disableOutsidePointerEvents: u,
      onEscapeKeyDown: p,
      onPointerDownOutside: f,
      onFocusOutside: h,
      onInteractOutside: g,
      "aria-describedby": y,
      branchNodes: v,
      branchRegistry: b,
      ..._
    } = t, k = Ws(Ja, i), C = Om(i), [N, E] = w.useState(null), M = We(r, E);
    return Gu(N), Hs(), /* @__PURE__ */ m.jsx(Uu, { registry: b, children: /* @__PURE__ */ m.jsx(
      Wu,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: v,
        onMountAutoFocus: a,
        onUnmountAutoFocus: c,
        children: /* @__PURE__ */ m.jsx(
          dl,
          {
            asChild: !0,
            disableOutsidePointerEvents: u,
            onInteractOutside: g,
            onEscapeKeyDown: p,
            onPointerDownOutside: f,
            onFocusOutside: h,
            onDismiss: () => k.onOpenChange(!1),
            deferPointerDownOutside: !0,
            children: /* @__PURE__ */ m.jsx(
              id,
              {
                "data-state": Lm(k.open),
                role: "dialog",
                id: k.contentId,
                "aria-labelledby": k.titlePresent ? k.titleId : void 0,
                "aria-describedby": k.descriptionPresent ? SS(y, k.descriptionId) : y,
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
function Lm(e) {
  return e ? "open" : "closed";
}
Qr(Lm, "getState");
function SS(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
Qr(SS, "concatAriaDescribedby");
var f6 = Object.defineProperty, p6 = (e, t) => f6(e, "name", { value: t, configurable: !0 });
function bh(e, [t, r]) {
  return Math.min(r, Math.max(t, e));
}
p6(bh, "clamp");
var h6 = Object.defineProperty, m6 = (e, t) => h6(e, "name", { value: t, configurable: !0 }), CS = Object.freeze({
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
}), g6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ m6(function(t, r) {
    return /* @__PURE__ */ m.jsx(
      Ue.span,
      {
        ...t,
        ref: r,
        style: { ...CS, ...t.style }
      }
    );
  }, "VisuallyHidden")
), y6 = Object.defineProperty, Je = (e, t) => y6(e, "name", { value: t, configurable: !0 }), Px = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, v6 = {
  RTL: "rtl"
}, x6 = [" ", "Enter", "ArrowUp", "ArrowDown"], w6 = [" ", "Enter"], As = "Select", [cd, $m, b6] = /* @__PURE__ */ Ku(As), [Ti, k$] = /* @__PURE__ */ On(As, [
  b6,
  $o
]), Fm = $o(), [k6, Fo] = Ti(As), [_6, S6] = Ti(As);
function ES(e) {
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
    autoComplete: g,
    disabled: y,
    required: v,
    form: b,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: _
  } = e, k = Fm(t), [C, N] = w.useState(null), [E, M] = w.useState(null), [z, j] = w.useState(!1), A = Qu(f), [L, V] = Yr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: As
  }), [X, Y] = Yr({
    prop: c,
    defaultProp: u,
    onChange: p,
    caller: As
  }), J = w.useRef(null), U = w.useRef(!1), [R, H] = w.useState(null), F = /* @__PURE__ */ Je((ee) => {
    H({
      value: ee,
      hasConsumerStoppedPropagation: U.current
    }), Y(ee);
  }, "handleUserSelect"), W = w.useRef(X);
  w.useEffect(() => {
    const ee = b ? C == null ? void 0 : C.ownerDocument.getElementById(b) : C == null ? void 0 : C.form;
    if (ee instanceof HTMLFormElement) {
      const ue = /* @__PURE__ */ Je(() => Y(W.current), "reset");
      return ee.addEventListener("reset", ue), () => ee.removeEventListener("reset", ue);
    }
  }, [b, C, Y]);
  const D = C ? !!b || !!C.closest("form") : !0, [$, O] = w.useState(/* @__PURE__ */ new Set()), T = Rt(), I = Array.from($).map((ee) => ee.props.value).join(";"), Q = w.useCallback((ee) => {
    O((ue) => new Set(ue).add(ee));
  }, []), ne = w.useCallback((ee) => {
    O((ue) => {
      const q = new Set(ue);
      return q.delete(ee), q;
    });
  }, []), te = {
    required: v,
    trigger: C,
    onTriggerChange: N,
    valueNode: E,
    onValueNodeChange: M,
    valueNodeHasChildren: z,
    onValueNodeHasChildrenChange: j,
    contentId: T,
    value: X,
    onValueChange: Y,
    hasConsumerStoppedPropagationRef: U,
    userSelection: R,
    onUserSelect: F,
    open: L,
    onOpenChange: V,
    dir: A,
    triggerPointerDownPosRef: J,
    disabled: y,
    name: h,
    autoComplete: g,
    form: b,
    nativeOptions: $,
    nativeSelectKey: I,
    isFormControl: D
  };
  return /* @__PURE__ */ m.jsx(rd, { ...k, children: /* @__PURE__ */ m.jsx(k6, { scope: t, ...te, children: /* @__PURE__ */ m.jsx(cd.Provider, { scope: t, children: /* @__PURE__ */ m.jsx(
    _6,
    {
      scope: t,
      onNativeOptionAdd: Q,
      onNativeOptionRemove: ne,
      children: PS(_) ? _(te) : r
    }
  ) }) }) });
}
Je(ES, "SelectProvider");
var C6 = /* @__PURE__ */ Je((e) => {
  const { __scopeSelect: t, children: r, ...i } = e;
  return /* @__PURE__ */ m.jsx(
    ES,
    {
      __scopeSelect: t,
      ...i,
      internal_do_not_use_render: ({ isFormControl: s }) => /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
        r,
        s ? /* @__PURE__ */ m.jsx(
          q6,
          {
            __scopeSelect: t
          }
        ) : null
      ] })
    }
  );
}, "Select"), E6 = "SelectTrigger", M6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Je(function(t, r) {
    const { __scopeSelect: i, disabled: s = !1, ...a } = t, c = Fm(i), u = Fo(E6, i), p = u.disabled || s, f = We(r, u.onTriggerChange), h = $m(i), g = w.useRef("touch"), [y, v, b] = Hm((k) => {
      const C = h().filter((M) => !M.disabled), N = C.find((M) => M.value === u.value), E = Vm(C, k, N);
      E !== void 0 && u.onUserSelect(E.value);
    }), _ = /* @__PURE__ */ Je((k) => {
      p || (u.onOpenChange(!0), b()), k && (u.triggerPointerDownPosRef.current = {
        x: Math.round(k.pageX),
        y: Math.round(k.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ m.jsx(od, { asChild: !0, ...c, children: /* @__PURE__ */ m.jsx(
      Ue.button,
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
        "data-placeholder": yl(u.value) ? "" : void 0,
        ...a,
        ref: f,
        onClick: je(a.onClick, (k) => {
          k.currentTarget.focus(), g.current !== "mouse" && _(k);
        }),
        onPointerDown: je(a.onPointerDown, (k) => {
          g.current = k.pointerType;
          const C = k.target;
          C.hasPointerCapture(k.pointerId) && C.releasePointerCapture(k.pointerId), k.button === 0 && k.ctrlKey === !1 && k.pointerType === "mouse" && (_(k), k.preventDefault());
        }),
        onKeyDown: je(a.onKeyDown, (k) => {
          const C = y.current !== "";
          !(k.ctrlKey || k.altKey || k.metaKey) && k.key.length === 1 && (u.hasConsumerStoppedPropagationRef.current = k.isPropagationStopped(), v(k.key)), !(C && k.key === " ") && x6.includes(k.key) && (_(), k.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), N6 = "SelectValue", P6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Je(function(t, r) {
    const { __scopeSelect: i, className: s, style: a, children: c, placeholder: u = "", ...p } = t, f = Fo(N6, i), { onValueNodeHasChildrenChange: h } = f, g = c !== void 0, y = We(r, f.onValueNodeChange);
    yt(() => {
      h(g);
    }, [h, g]);
    const v = yl(f.value);
    return /* @__PURE__ */ m.jsx(
      Ue.span,
      {
        ...p,
        asChild: v ? !1 : p.asChild,
        ref: y,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ m.jsx(w.Fragment, { children: v ? u : c }, v ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), j6 = "SelectPortal", [R6, I6] = Ti(j6, {
  forceMount: void 0
}), T6 = /* @__PURE__ */ Je((e) => {
  const { __scopeSelect: t, forceMount: r, ...i } = e;
  return /* @__PURE__ */ m.jsx(R6, { scope: e.__scopeSelect, forceMount: r, children: /* @__PURE__ */ m.jsx(fl, { asChild: !0, ...i }) });
}, "SelectPortal"), Mi = "SelectContent", D6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Je(function(t, r) {
    const i = I6(Mi, t.__scopeSelect), { forceMount: s = i.forceMount, ...a } = t, c = Fo(Mi, t.__scopeSelect), [u, p] = w.useState();
    return yt(() => {
      p(new DocumentFragment());
    }, []), /* @__PURE__ */ m.jsx(Sr, { present: s || c.open, children: ({ present: f }) => f ? /* @__PURE__ */ m.jsx(O6, { ...a, ref: r }) : /* @__PURE__ */ m.jsx(z6, { ...a, fragment: u }) });
  }, "SelectContent")
), z6 = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ Je(function(t, r) {
  const { __scopeSelect: i, children: s, fragment: a } = t;
  return a ? $s.createPortal(
    /* @__PURE__ */ m.jsx(MS, { scope: i, children: /* @__PURE__ */ m.jsx(cd.Slot, { scope: i, children: /* @__PURE__ */ m.jsx("div", { ref: r, children: s }) }) }),
    a
  ) : null;
}, "SelectContentFragment")), Xn = 10, [MS, ud] = Ti(Mi), A6 = /* @__PURE__ */ nr("SelectContent.RemoveScroll"), O6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Je(function(t, r) {
    const { __scopeSelect: i } = t, {
      position: s = Px.ItemAligned,
      onCloseAutoFocus: a,
      onEscapeKeyDown: c,
      onPointerDownOutside: u,
      //
      // PopperContent props
      side: p,
      sideOffset: f,
      align: h,
      alignOffset: g,
      arrowPadding: y,
      collisionBoundary: v,
      collisionPadding: b,
      sticky: _,
      hideWhenDetached: k,
      avoidCollisions: C,
      //
      ...N
    } = t, E = Fo(Mi, i), [M, z] = w.useState(null), [j, A] = w.useState(null), L = We(r, z), [V, X] = w.useState(null), [Y, J] = w.useState(
      null
    ), U = $m(i), [R, H] = w.useState(!1), F = w.useRef(!1), W = w.useRef(!1), D = w.useRef(!1);
    w.useEffect(() => {
      if (M) return qu(M);
    }, [M]), Hs();
    const $ = w.useCallback(
      (K) => {
        const [ce, ...ae] = U().map((ye) => ye.ref.current), [fe] = ae.slice(-1), le = document.activeElement;
        for (const ye of K)
          if (ye === le || (ye == null || ye.scrollIntoView({ block: "nearest" }), ye === ce && j && (j.scrollTop = 0), ye === fe && j && (j.scrollTop = j.scrollHeight), ye == null || ye.focus(), document.activeElement !== le)) return;
      },
      [U, j]
    ), O = w.useCallback(
      () => $([V, M]),
      [$, V, M]
    );
    w.useEffect(() => {
      R && O();
    }, [R, O]);
    const { onOpenChange: T, triggerPointerDownPosRef: I } = E;
    w.useEffect(() => {
      if (M) {
        let K = { x: 0, y: 0 };
        const ce = /* @__PURE__ */ Je((fe) => {
          var le, ye;
          K = {
            x: Math.abs(Math.round(fe.pageX) - (((le = I.current) == null ? void 0 : le.x) ?? 0)),
            y: Math.abs(Math.round(fe.pageY) - (((ye = I.current) == null ? void 0 : ye.y) ?? 0))
          };
        }, "handlePointerMove"), ae = /* @__PURE__ */ Je((fe) => {
          K.x <= 10 && K.y <= 10 ? fe.preventDefault() : fe.composedPath().includes(M) || T(!1), document.removeEventListener("pointermove", ce), I.current = null;
        }, "handlePointerUp");
        return I.current !== null && (document.addEventListener("pointermove", ce), document.addEventListener("pointerup", ae, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", ce), document.removeEventListener("pointerup", ae, { capture: !0 });
        };
      }
    }, [M, T, I]), w.useEffect(() => {
      const K = /* @__PURE__ */ Je(() => T(!1), "close");
      return window.addEventListener("blur", K), window.addEventListener("resize", K), () => {
        window.removeEventListener("blur", K), window.removeEventListener("resize", K);
      };
    }, [T]);
    const [Q, ne] = Hm((K) => {
      const ce = U().filter((le) => !le.disabled), ae = ce.find((le) => le.ref.current === document.activeElement), fe = Vm(ce, K, ae);
      fe && setTimeout(() => {
        var le;
        return (le = fe.ref.current) == null ? void 0 : le.focus();
      });
    }), te = w.useCallback(
      (K, ce, ae) => {
        const fe = !W.current;
        fe && (W.current = !0);
        const le = !F.current && !ae;
        E.value !== void 0 && E.value === ce || le ? (X(K), le && (F.current = !0)) : fe && X(K);
      },
      [E.value]
    ), ee = w.useCallback(() => M == null ? void 0 : M.focus(), [M]), ue = w.useCallback(
      (K, ce, ae) => {
        if (!K) return;
        const fe = !D.current;
        fe && (D.current = !0);
        const le = !F.current && !ae;
        (E.value !== void 0 && E.value === ce || le || fe) && J(K);
      },
      [E.value]
    ), q = s === Px.Popper ? jx : L6, ie = q === jx ? {
      side: p,
      sideOffset: f,
      align: h,
      alignOffset: g,
      arrowPadding: y,
      collisionBoundary: v,
      collisionPadding: b,
      sticky: _,
      hideWhenDetached: k,
      avoidCollisions: C
    } : {};
    return /* @__PURE__ */ m.jsx(
      MS,
      {
        scope: i,
        content: M,
        viewport: j,
        onViewportChange: A,
        itemRefCallback: te,
        selectedItem: V,
        onItemLeave: ee,
        itemTextRefCallback: ue,
        focusSelectedItem: O,
        selectedItemText: Y,
        position: s,
        isPositioned: R,
        searchRef: Q,
        children: /* @__PURE__ */ m.jsx(pl, { as: A6, allowPinchZoom: !0, children: /* @__PURE__ */ m.jsx(
          Wu,
          {
            asChild: !0,
            trapped: E.open,
            onMountAutoFocus: (K) => {
              K.preventDefault();
            },
            onUnmountAutoFocus: je(a, (K) => {
              var ce;
              (ce = E.trigger) == null || ce.focus({ preventScroll: !0 }), K.preventDefault();
            }),
            children: /* @__PURE__ */ m.jsx(
              dl,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: c,
                onPointerDownOutside: u,
                onFocusOutside: (K) => K.preventDefault(),
                onDismiss: () => E.onOpenChange(!1),
                children: /* @__PURE__ */ m.jsx(
                  q,
                  {
                    role: "listbox",
                    id: E.contentId,
                    "data-state": E.open ? "open" : "closed",
                    dir: E.dir,
                    onContextMenu: (K) => K.preventDefault(),
                    ...N,
                    ...ie,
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
                    onKeyDown: je(N.onKeyDown, (K) => {
                      const ce = K.ctrlKey || K.altKey || K.metaKey;
                      if (K.key === "Tab" && K.preventDefault(), !ce && K.key.length === 1 && ne(K.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(K.key)) {
                        let fe = U().filter((le) => !le.disabled).map((le) => le.ref.current);
                        if (["ArrowUp", "End"].includes(K.key) && (fe = fe.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(K.key)) {
                          const le = K.target, ye = fe.indexOf(le);
                          fe = fe.slice(ye + 1);
                        }
                        setTimeout(() => $(fe)), K.preventDefault();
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
), L6 = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ Je(function(t, r) {
  const { __scopeSelect: i, onPlaced: s, ...a } = t, c = Fo(Mi, i), u = ud(Mi, i), [p, f] = w.useState(null), [h, g] = w.useState(null), y = We(r, g), v = $m(i), b = w.useRef(!1), _ = w.useRef(!0), { viewport: k, selectedItem: C, selectedItemText: N, focusSelectedItem: E } = u, M = w.useCallback(() => {
    if (c.trigger && c.valueNode && p && h && k && C && N) {
      const L = c.trigger.getBoundingClientRect(), V = h.getBoundingClientRect(), X = c.valueNode.getBoundingClientRect(), Y = N.getBoundingClientRect();
      if (c.dir !== v6.RTL) {
        const ae = Y.left - V.left, fe = X.left - ae, le = L.left - fe, ye = L.width + le, Pe = Math.max(ye, V.width), Ie = window.innerWidth - Xn, Ze = bh(fe, [
          Xn,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(Xn, Ie - Pe)
        ]);
        p.style.minWidth = ye + "px", p.style.left = Ze + "px";
      } else {
        const ae = V.right - Y.right, fe = window.innerWidth - X.right - ae, le = window.innerWidth - L.right - fe, ye = L.width + le, Pe = Math.max(ye, V.width), Ie = window.innerWidth - Xn, Ze = bh(fe, [
          Xn,
          Math.max(Xn, Ie - Pe)
        ]);
        p.style.minWidth = ye + "px", p.style.right = Ze + "px";
      }
      const J = v(), U = window.innerHeight - Xn * 2, R = k.scrollHeight, H = window.getComputedStyle(h), F = parseInt(H.borderTopWidth, 10), W = parseInt(H.paddingTop, 10), D = parseInt(H.borderBottomWidth, 10), $ = parseInt(H.paddingBottom, 10), O = F + W + R + $ + D, T = Math.min(C.offsetHeight * 5, O), I = window.getComputedStyle(k), Q = parseInt(I.paddingTop, 10), ne = parseInt(I.paddingBottom, 10), te = L.top + L.height / 2 - Xn, ee = U - te, ue = C.offsetHeight / 2, q = C.offsetTop + ue, ie = F + W + q, K = O - ie;
      if (ie <= te) {
        const ae = J.length > 0 && C === J[J.length - 1].ref.current;
        p.style.bottom = "0px";
        const fe = h.clientHeight - k.offsetTop - k.offsetHeight, le = Math.max(
          ee,
          ue + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (ae ? ne : 0) + fe + D
        ), ye = ie + le;
        p.style.height = ye + "px";
      } else {
        const ae = J.length > 0 && C === J[0].ref.current;
        p.style.top = "0px";
        const le = Math.max(
          te,
          F + k.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (ae ? Q : 0) + ue
        ) + K;
        p.style.height = le + "px", k.scrollTop = ie - te + k.offsetTop;
      }
      p.style.margin = `${Xn}px 0`, p.style.minHeight = T + "px", p.style.maxHeight = U + "px", s == null || s(), requestAnimationFrame(() => b.current = !0);
    }
  }, [
    v,
    c.trigger,
    c.valueNode,
    p,
    h,
    k,
    C,
    N,
    c.dir,
    s
  ]);
  yt(() => M(), [M]);
  const [z, j] = w.useState();
  yt(() => {
    h && j(window.getComputedStyle(h).zIndex);
  }, [h]);
  const A = w.useCallback(
    (L) => {
      L && _.current === !0 && (M(), E == null || E(), _.current = !1);
    },
    [M, E]
  );
  return /* @__PURE__ */ m.jsx(
    $6,
    {
      scope: i,
      contentWrapper: p,
      shouldExpandOnScrollRef: b,
      onScrollButtonChange: A,
      children: /* @__PURE__ */ m.jsx(
        "div",
        {
          ref: f,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: z
          },
          children: /* @__PURE__ */ m.jsx(
            Ue.div,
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
}, "SelectItemAlignedPosition")), jx = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ Je(function(t, r) {
  const {
    __scopeSelect: i,
    align: s = "start",
    collisionPadding: a = Xn,
    ...c
  } = t, u = Fm(i);
  return /* @__PURE__ */ m.jsx(
    id,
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
}, "SelectPopperPosition")), [$6, F6] = Ti(Mi, {}), Rx = "SelectViewport", H6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Je(function(t, r) {
    const { __scopeSelect: i, nonce: s, ...a } = t, c = ud(Rx, i), u = F6(Rx, i), p = We(r, c.onViewportChange), f = w.useRef(0);
    return /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
      /* @__PURE__ */ m.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: s
        }
      ),
      /* @__PURE__ */ m.jsx(cd.Slot, { scope: i, children: /* @__PURE__ */ m.jsx(
        Ue.div,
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
          onScroll: je(a.onScroll, (h) => {
            const g = h.currentTarget, { contentWrapper: y, shouldExpandOnScrollRef: v } = u;
            if (v != null && v.current && y) {
              const b = Math.abs(f.current - g.scrollTop);
              if (b > 0) {
                const _ = window.innerHeight - Xn * 2, k = parseFloat(y.style.minHeight), C = parseFloat(y.style.height), N = Math.max(k, C);
                if (N < _) {
                  const E = N + b, M = Math.min(_, E), z = E - M;
                  y.style.height = M + "px", y.style.bottom === "0px" && (g.scrollTop = z > 0 ? z : 0, y.style.justifyContent = "flex-end");
                }
              }
            }
            f.current = g.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), V6 = "SelectGroup", [_$, S$] = Ti(V6), kh = "SelectItem", [B6, NS] = Ti(kh), W6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Je(function(t, r) {
    const {
      __scopeSelect: i,
      value: s,
      disabled: a = !1,
      textValue: c,
      ...u
    } = t, p = Fo(kh, i), f = ud(kh, i), h = p.value === s, [g, y] = w.useState(c ?? ""), [v, b] = w.useState(!1), _ = An(
      (M) => {
        var z;
        return (z = f.itemRefCallback) == null ? void 0 : z.call(f, M, s, a);
      }
    ), k = We(r, _), C = Rt(), N = w.useRef("touch");
    function E(M) {
      p.hasConsumerStoppedPropagationRef.current = M.isPropagationStopped(), p.onUserSelect(s), p.onOpenChange(!1);
    }
    return Je(E, "handleSelect"), /* @__PURE__ */ m.jsx(
      B6,
      {
        scope: i,
        value: s,
        disabled: a,
        textId: C,
        isSelected: h,
        onItemTextChange: w.useCallback((M) => {
          y((z) => z || ((M == null ? void 0 : M.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ m.jsx(
          cd.ItemSlot,
          {
            scope: i,
            value: s,
            disabled: a,
            textValue: g,
            children: /* @__PURE__ */ m.jsx(
              Ue.div,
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
                ref: k,
                onFocus: je(u.onFocus, () => b(!0)),
                onBlur: je(u.onBlur, () => b(!1)),
                onClick: je(u.onClick, (M) => {
                  a || N.current !== "mouse" && E(M);
                }),
                onPointerUp: je(u.onPointerUp, (M) => {
                  a || N.current === "mouse" && E(M);
                }),
                onPointerDown: je(u.onPointerDown, (M) => {
                  N.current = M.pointerType;
                }),
                onPointerMove: je(u.onPointerMove, (M) => {
                  var z;
                  N.current = M.pointerType, a ? (z = f.onItemLeave) == null || z.call(f) : N.current === "mouse" && M.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: je(u.onPointerLeave, (M) => {
                  var z;
                  M.currentTarget === document.activeElement && ((z = f.onItemLeave) == null || z.call(f));
                }),
                onKeyDown: je(u.onKeyDown, (M) => {
                  var j;
                  a || M.target !== M.currentTarget || ((j = f.searchRef) == null ? void 0 : j.current) !== "" && M.key === " " || (w6.includes(M.key) && E(M), M.key === " " && M.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), Wc = "SelectItemText", U6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Je(function(t, r) {
    const { __scopeSelect: i, className: s, style: a, ...c } = t, u = Fo(Wc, i), p = ud(Wc, i), f = NS(Wc, i), h = S6(Wc, i), [g, y] = w.useState(null), v = An(
      (E) => {
        var M;
        return (M = p.itemTextRefCallback) == null ? void 0 : M.call(p, E, f.value, f.disabled);
      }
    ), b = We(
      r,
      y,
      f.onItemTextChange,
      v
    ), _ = g == null ? void 0 : g.textContent, k = w.useMemo(
      () => /* @__PURE__ */ m.jsx("option", { value: f.value, disabled: f.disabled, children: _ }, f.value),
      [f.disabled, f.value, _]
    ), { onNativeOptionAdd: C, onNativeOptionRemove: N } = h;
    return yt(() => (C(k), () => N(k)), [C, N, k]), /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
      /* @__PURE__ */ m.jsx(Ue.span, { id: f.textId, ...c, ref: b }),
      f.isSelected && u.valueNode && !u.valueNodeHasChildren && !yl(u.value) ? $s.createPortal(c.children, u.valueNode) : null
    ] });
  }, "SelectItemText")
), Y6 = "SelectItemIndicator", G6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Je(function(t, r) {
    const { __scopeSelect: i, ...s } = t;
    return NS(Y6, i).isSelected ? /* @__PURE__ */ m.jsx(Ue.span, { "aria-hidden": !0, ...s, ref: r }) : null;
  }, "SelectItemIndicator")
), X6 = "SelectBubbleInput", q6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Je(function({ __scopeSelect: t, ...r }, i) {
    const s = Fo(X6, t), { value: a, onValueChange: c, required: u, disabled: p, name: f, autoComplete: h, form: g, userSelection: y } = s, { nativeOptions: v, nativeSelectKey: b } = s, _ = w.useRef(null), k = We(i, _), C = a ?? "", N = w.useRef(C), E = w.useRef(y), M = w.useRef(!1), z = Array.from(v).some(
      (j) => (j.props.value ?? "") === ""
    );
    return w.useEffect(() => {
      const j = _.current;
      if (!j) return;
      const A = window.HTMLSelectElement.prototype, V = Object.getOwnPropertyDescriptor(
        A,
        "value"
      ).set, X = y !== null && y !== E.current;
      E.current = y;
      const Y = N.current !== C;
      N.current = C;
      const J = X && Y;
      if (X && !Y && y.value !== C && !y.hasConsumerStoppedPropagation && V) {
        M.current = !0;
        try {
          V.call(j, y.value), j.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          M.current = !1, V.call(j, C);
        }
        return;
      }
      const U = J && !y.hasConsumerStoppedPropagation;
      if (Y && V) {
        const R = new Event("change", { bubbles: U });
        V.call(j, C), j.dispatchEvent(R);
      }
    }, [C, y]), /* @__PURE__ */ m.jsxs(
      Ue.select,
      {
        "aria-hidden": !0,
        required: u,
        tabIndex: -1,
        name: f,
        autoComplete: h,
        disabled: p,
        form: g,
        onChange: (j) => {
          M.current || c(j.target.value);
        },
        ...r,
        style: { ...CS, ...r.style },
        ref: k,
        defaultValue: C,
        children: [
          yl(a) && !z ? /* @__PURE__ */ m.jsx("option", { value: "" }) : null,
          Array.from(v)
        ]
      },
      b
    );
  }, "SelectBubbleInput")
);
function PS(e) {
  return typeof e == "function";
}
Je(PS, "isFunction");
function yl(e) {
  return e === "" || e === void 0;
}
Je(yl, "shouldShowPlaceholder");
function Hm(e) {
  const t = An(e), r = w.useRef(""), i = w.useRef(0), s = w.useCallback(
    (c) => {
      const u = r.current + c;
      t(u);
      function p(f) {
        r.current = f, window.clearTimeout(i.current), f !== "" && (i.current = window.setTimeout(() => p(""), 1e3));
      }
      Je(p, "updateSearch"), p(u);
    },
    [t]
  ), a = w.useCallback(() => {
    r.current = "", window.clearTimeout(i.current);
  }, []);
  return w.useEffect(() => () => window.clearTimeout(i.current), []), [r, s, a];
}
Je(Hm, "useTypeaheadSearch");
function Vm(e, t, r) {
  const s = t.length > 1 && Array.from(t).every((f) => f === t[0]) ? t[0] : t, a = r ? e.indexOf(r) : -1;
  let c = jS(e, Math.max(a, 0));
  s.length === 1 && (c = c.filter((f) => f !== r));
  const p = c.find(
    (f) => f.textValue.toLowerCase().startsWith(s.toLowerCase())
  );
  return p !== r ? p : void 0;
}
Je(Vm, "findNextItem");
function jS(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
Je(jS, "wrapArray");
var K6 = Object.defineProperty, To = (e, t) => K6(e, "name", { value: t, configurable: !0 }), Bm = "Switch", [Q6, C$] = /* @__PURE__ */ On(Bm), [Z6, Wm] = Q6(Bm);
function RS(e) {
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
    internal_do_not_use_render: g
  } = e, [y, v] = Yr({
    prop: r,
    defaultProp: s ?? !1,
    onChange: p,
    caller: Bm
  }), [b, _] = w.useState(null), [k, C] = w.useState(null), [N, E] = w.useState(null), M = b ? !!c || !!b.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !0
  ), z = {
    checked: y,
    setChecked: v,
    disabled: a,
    control: b,
    setControl: _,
    name: u,
    form: c,
    value: h,
    userClick: N,
    onUserClick: E,
    required: f,
    defaultChecked: s,
    isFormControl: M,
    bubbleInput: k,
    setBubbleInput: C
  };
  return /* @__PURE__ */ m.jsx(Z6, { scope: t, ...z, children: IS(g) ? g(z) : i });
}
To(RS, "SwitchProvider");
var J6 = "SwitchTrigger", e8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ To(function({ __scopeSwitch: t, onClick: r, ...i }, s) {
    const {
      control: a,
      form: c,
      value: u,
      disabled: p,
      checked: f,
      required: h,
      setControl: g,
      setChecked: y,
      onUserClick: v,
      isFormControl: b,
      bubbleInput: _
    } = Wm(J6, t), k = We(s, g), C = w.useRef(f);
    return w.useEffect(() => {
      const N = c ? a == null ? void 0 : a.ownerDocument.getElementById(c) : a == null ? void 0 : a.form;
      if (N instanceof HTMLFormElement) {
        const E = /* @__PURE__ */ To(() => y(C.current), "reset");
        return N.addEventListener("reset", E), () => N.removeEventListener("reset", E);
      }
    }, [a, c, y]), /* @__PURE__ */ m.jsx(
      Ue.button,
      {
        type: "button",
        role: "switch",
        "aria-checked": f,
        "aria-required": h,
        "data-state": Um(f),
        "data-disabled": p ? "" : void 0,
        disabled: p,
        value: u,
        ...i,
        ref: k,
        onClick: je(r, (N) => {
          const E = N.isPropagationStopped();
          v({ requestedChecked: !f, hasConsumerStoppedPropagation: E }), y((M) => !M), _ && b && (E || N.stopPropagation());
        })
      }
    );
  }, "SwitchTrigger")
), t8 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ To(function(t, r) {
    const {
      __scopeSwitch: i,
      name: s,
      checked: a,
      defaultChecked: c,
      required: u,
      disabled: p,
      value: f,
      onCheckedChange: h,
      form: g,
      ...y
    } = t;
    return /* @__PURE__ */ m.jsx(
      RS,
      {
        __scopeSwitch: i,
        checked: a,
        defaultChecked: c,
        disabled: p,
        required: u,
        onCheckedChange: h,
        name: s,
        form: g,
        value: f,
        internal_do_not_use_render: ({ isFormControl: v }) => /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
          /* @__PURE__ */ m.jsx(
            e8,
            {
              ...y,
              ref: r,
              __scopeSwitch: i
            }
          ),
          v && /* @__PURE__ */ m.jsx(
            i8,
            {
              __scopeSwitch: i
            }
          )
        ] })
      }
    );
  }, "Switch")
), n8 = "SwitchThumb", r8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ To(function(t, r) {
    const { __scopeSwitch: i, ...s } = t, a = Wm(n8, i);
    return /* @__PURE__ */ m.jsx(
      Ue.span,
      {
        "data-state": Um(a.checked),
        "data-disabled": a.disabled ? "" : void 0,
        ...s,
        ref: r
      }
    );
  }, "SwitchThumb")
), o8 = "SwitchBubbleInput", i8 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ To(function({ __scopeSwitch: t, onClick: r, ...i }, s) {
    const {
      control: a,
      userClick: c,
      checked: u,
      defaultChecked: p,
      required: f,
      disabled: h,
      name: g,
      value: y,
      form: v,
      bubbleInput: b,
      setBubbleInput: _
    } = Wm(o8, t), k = We(s, _), C = jm(a), N = w.useRef(!1), E = w.useRef(u), M = w.useRef(c), z = w.useRef(null);
    w.useEffect(() => {
      const A = b;
      if (!A) return;
      const L = window.HTMLInputElement.prototype, X = Object.getOwnPropertyDescriptor(
        L,
        "checked"
      ).set;
      if (!X)
        return;
      const Y = E.current !== u;
      E.current = u;
      const J = c !== null && c !== M.current;
      if (M.current = c, J)
        z.current = Y ? null : c, Y && X.call(A, u), A.dispatchEvent(
          new Event("click", { bubbles: !c.hasConsumerStoppedPropagation })
        );
      else if (Y) {
        const U = z.current;
        z.current = null;
        const R = (U == null ? void 0 : U.requestedChecked) === u;
        N.current = !0, X.call(A, u), A.dispatchEvent(
          new Event("click", {
            bubbles: !(R && U.hasConsumerStoppedPropagation)
          })
        ), N.current = !1;
      }
    }, [b, u, c]);
    const j = w.useRef(u);
    return /* @__PURE__ */ m.jsx(
      Ue.input,
      {
        type: "checkbox",
        "aria-hidden": !0,
        defaultChecked: p ?? j.current,
        required: f,
        disabled: h,
        name: g,
        value: y,
        form: v,
        ...i,
        tabIndex: -1,
        ref: k,
        onClick: je(r, (A) => {
          N.current && A.stopPropagation();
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
function IS(e) {
  return typeof e == "function";
}
To(IS, "isFunction");
function Um(e) {
  return e ? "checked" : "unchecked";
}
To(Um, "getState");
var s8 = Object.defineProperty, jt = (e, t) => s8(e, "name", { value: t, configurable: !0 }), [Ym, E$] = /* @__PURE__ */ On("Tooltip", [
  $o
]), Gm = $o(), a8 = "TooltipProvider", l8 = 700, _h = "tooltip.open", [c8, Xm] = Ym(a8), u8 = /* @__PURE__ */ jt((e) => {
  const {
    __scopeTooltip: t,
    delayDuration: r = l8,
    skipDelayDuration: i = 300,
    disableHoverableContent: s = !1,
    children: a
  } = e, c = w.useRef(!0), u = w.useRef(!1), p = w.useRef(0);
  return w.useEffect(() => {
    const f = p.current;
    return () => window.clearTimeout(f);
  }, []), /* @__PURE__ */ m.jsx(
    c8,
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
}, "TooltipProvider"), Sh = "Tooltip", [d8, vl] = Ym(Sh), f8 = /* @__PURE__ */ jt((e) => {
  const {
    __scopeTooltip: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    disableHoverableContent: c,
    delayDuration: u
  } = e, p = Xm(Sh, e.__scopeTooltip), f = Gm(t), [h, g] = w.useState(null), [y, v] = w.useState(void 0), b = Rt(), _ = w.useRef(0), k = c ?? p.disableHoverableContent, C = u ?? p.delayDuration, N = w.useRef(!1), [E, M] = Yr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: /* @__PURE__ */ jt((X) => {
      X ? (p.onOpen(), document.dispatchEvent(new CustomEvent(_h))) : p.onClose(), a == null || a(X);
    }, "onChange"),
    caller: Sh
  }), z = w.useMemo(() => E ? N.current ? "delayed-open" : "instant-open" : "closed", [E]), j = w.useCallback(() => {
    window.clearTimeout(_.current), _.current = 0, N.current = !1, M(!0);
  }, [M]), A = w.useCallback(() => {
    window.clearTimeout(_.current), _.current = 0, M(!1);
  }, [M]), L = w.useCallback(() => {
    window.clearTimeout(_.current), _.current = window.setTimeout(() => {
      N.current = !0, M(!0), _.current = 0;
    }, C);
  }, [C, M]);
  w.useEffect(() => () => {
    _.current && (window.clearTimeout(_.current), _.current = 0);
  }, []);
  const V = y ?? b;
  return /* @__PURE__ */ m.jsx(rd, { ...f, children: /* @__PURE__ */ m.jsx(
    d8,
    {
      scope: t,
      contentId: V,
      setContentId: v,
      open: E,
      stateAttribute: z,
      trigger: h,
      onTriggerChange: g,
      onTriggerEnter: w.useCallback(() => {
        p.isOpenDelayedRef.current ? L() : j();
      }, [p.isOpenDelayedRef, L, j]),
      onTriggerLeave: w.useCallback(() => {
        k ? A() : (window.clearTimeout(_.current), _.current = 0);
      }, [A, k]),
      onOpen: j,
      onClose: A,
      disableHoverableContent: k,
      children: r
    }
  ) });
}, "Tooltip"), Ix = "TooltipTrigger", p8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ jt(function(t, r) {
    const { __scopeTooltip: i, "aria-describedby": s, ...a } = t, c = vl(Ix, i), u = Xm(Ix, i), p = Gm(i), f = w.useRef(null), h = We(r, f, c.onTriggerChange), g = w.useRef(!1), y = w.useRef(!1), v = w.useCallback(() => g.current = !1, []);
    return w.useEffect(() => () => document.removeEventListener("pointerup", v), [v]), /* @__PURE__ */ m.jsx(od, { asChild: !0, ...p, children: /* @__PURE__ */ m.jsx(
      Ue.button,
      {
        "aria-describedby": c.open ? HS(s, c.contentId) : s,
        "data-state": c.stateAttribute,
        ...a,
        ref: h,
        onPointerMove: je(t.onPointerMove, (b) => {
          b.pointerType !== "touch" && !y.current && !u.isPointerInTransitRef.current && (c.onTriggerEnter(), y.current = !0);
        }),
        onPointerLeave: je(t.onPointerLeave, () => {
          c.onTriggerLeave(), y.current = !1;
        }),
        onPointerDown: je(t.onPointerDown, () => {
          c.open && c.onClose(), g.current = !0, document.addEventListener("pointerup", v, { once: !0 });
        }),
        onFocus: je(t.onFocus, () => {
          g.current || c.onOpen();
        }),
        onBlur: je(t.onBlur, c.onClose),
        onClick: je(t.onClick, c.onClose)
      }
    ) });
  }, "TooltipTrigger")
), TS = "TooltipPortal", [h8, m8] = Ym(TS, {
  forceMount: void 0
}), g8 = /* @__PURE__ */ jt((e) => {
  const { __scopeTooltip: t, forceMount: r, children: i, container: s } = e, a = vl(TS, t);
  return /* @__PURE__ */ m.jsx(h8, { scope: t, forceMount: r, children: /* @__PURE__ */ m.jsx(Sr, { present: r || a.open, children: /* @__PURE__ */ m.jsx(fl, { asChild: !0, container: s, children: i }) }) });
}, "TooltipPortal"), el = "TooltipContent", y8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ jt(function(t, r) {
    const i = m8(el, t.__scopeTooltip), { forceMount: s = i.forceMount, side: a = "top", ...c } = t, u = vl(el, t.__scopeTooltip);
    return /* @__PURE__ */ m.jsx(Sr, { present: s || u.open, children: u.disableHoverableContent ? /* @__PURE__ */ m.jsx(DS, { side: a, ...c, ref: r }) : /* @__PURE__ */ m.jsx(v8, { side: a, ...c, ref: r }) });
  }, "TooltipContent")
), v8 = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ jt(function(t, r) {
  const i = vl(el, t.__scopeTooltip), s = Xm(el, t.__scopeTooltip), a = w.useRef(null), c = We(r, a), [u, p] = w.useState(null), { trigger: f, onClose: h } = i, g = a.current, { onPointerInTransitChange: y } = s, v = w.useCallback(() => {
    p(null), y(!1);
  }, [y]), b = w.useCallback(
    (_, k) => {
      const C = _.currentTarget, N = { x: _.clientX, y: _.clientY }, E = zS(N, C.getBoundingClientRect()), M = AS(N, E), z = OS(k.getBoundingClientRect()), j = $S([...M, ...z]);
      p(j), y(!0);
    },
    [y]
  );
  return w.useEffect(() => () => v(), [v]), w.useEffect(() => {
    if (f && g) {
      const _ = /* @__PURE__ */ jt((C) => b(C, g), "handleTriggerLeave"), k = /* @__PURE__ */ jt((C) => b(C, f), "handleContentLeave");
      return f.addEventListener("pointerleave", _), g.addEventListener("pointerleave", k), () => {
        f.removeEventListener("pointerleave", _), g.removeEventListener("pointerleave", k);
      };
    }
  }, [f, g, b, v]), w.useEffect(() => {
    if (u) {
      const _ = /* @__PURE__ */ jt((k) => {
        const C = k.target, N = { x: k.clientX, y: k.clientY }, E = (f == null ? void 0 : f.contains(C)) || (g == null ? void 0 : g.contains(C)), M = !LS(N, u);
        E ? v() : M && (v(), h());
      }, "handleTrackPointerGrace");
      return document.addEventListener("pointermove", _), () => document.removeEventListener("pointermove", _);
    }
  }, [f, g, u, h, v]), /* @__PURE__ */ m.jsx(DS, { ...t, ref: c });
}, "TooltipContentHoverable")), x8 = /* @__PURE__ */ Yk("TooltipContent"), DS = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ jt(function(t, r) {
    const {
      __scopeTooltip: i,
      children: s,
      "aria-label": a,
      id: c,
      onEscapeKeyDown: u,
      onPointerDownOutside: p,
      ...f
    } = t, h = vl(el, i), g = Gm(i), { onClose: y } = h, [v, b] = w.useState(null), _ = We(r, b);
    Gu(v), w.useEffect(() => (document.addEventListener(_h, y), () => document.removeEventListener(_h, y)), [y]), w.useEffect(() => {
      if (h.trigger) {
        const C = /* @__PURE__ */ jt((N) => {
          N.target instanceof Node && N.target.contains(h.trigger) && y();
        }, "handleScroll");
        return window.addEventListener("scroll", C, { capture: !0 }), () => window.removeEventListener("scroll", C, { capture: !0 });
      }
    }, [h.trigger, y]);
    const { setContentId: k } = h;
    return yt(() => (k(c), () => {
      k(void 0);
    }), [c, k]), /* @__PURE__ */ m.jsx(
      dl,
      {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: u,
        onPointerDownOutside: p,
        onFocusOutside: (C) => C.preventDefault(),
        onDismiss: y,
        children: /* @__PURE__ */ m.jsxs(
          id,
          {
            "data-state": h.stateAttribute,
            role: a ? void 0 : "tooltip",
            id: a ? void 0 : h.contentId,
            ...g,
            ...f,
            ref: _,
            style: {
              ...f.style,
              "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
              "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
              "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
              "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
              "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
            },
            children: [
              /* @__PURE__ */ m.jsx(x8, { children: s }),
              a ? /* @__PURE__ */ m.jsx(g6, { id: h.contentId, role: "tooltip", children: a }) : null
            ]
          }
        )
      }
    );
  }, "TooltipContentImpl")
);
function zS(e, t) {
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
jt(zS, "getExitSideFromRect");
function AS(e, t, r = 5) {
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
jt(AS, "getPaddedExitPoints");
function OS(e) {
  const { top: t, right: r, bottom: i, left: s } = e;
  return [
    { x: s, y: t },
    { x: r, y: t },
    { x: r, y: i },
    { x: s, y: i }
  ];
}
jt(OS, "getPointsFromRect");
function LS(e, t) {
  const { x: r, y: i } = e;
  let s = !1;
  for (let a = 0, c = t.length - 1; a < t.length; c = a++) {
    const u = t[a], p = t[c], f = u.x, h = u.y, g = p.x, y = p.y;
    h > i != y > i && r < (g - f) * (i - h) / (y - h) + f && (s = !s);
  }
  return s;
}
jt(LS, "isPointInPolygon");
function $S(e) {
  const t = e.slice();
  return t.sort((r, i) => r.x < i.x ? -1 : r.x > i.x ? 1 : r.y < i.y ? -1 : r.y > i.y ? 1 : 0), FS(t);
}
jt($S, "getHull");
function FS(e) {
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
jt(FS, "getHullPresorted");
function HS(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
jt(HS, "concatAriaDescribedby");
const Tx = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Dx = gk, w8 = (e, t) => (r) => {
  var i;
  if ((t == null ? void 0 : t.variants) == null) return Dx(e, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
  const { variants: s, defaultVariants: a } = t, c = Object.keys(s).map((f) => {
    const h = r == null ? void 0 : r[f], g = a == null ? void 0 : a[f];
    if (h === null) return null;
    const y = Tx(h) || Tx(g);
    return s[f][y];
  }), u = r && Object.entries(r).reduce((f, h) => {
    let [g, y] = h;
    return y === void 0 || (f[g] = y), f;
  }, {}), p = t == null || (i = t.compoundVariants) === null || i === void 0 ? void 0 : i.reduce((f, h) => {
    let { class: g, className: y, ...v } = h;
    return Object.entries(v).every((b) => {
      let [_, k] = b;
      return Array.isArray(k) ? k.includes({
        ...a,
        ...u
      }[_]) : {
        ...a,
        ...u
      }[_] === k;
    }) ? [
      ...f,
      g,
      y
    ] : f;
  }, []);
  return Dx(e, c, p, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
};
var zx = 1, b8 = 0.9, k8 = 0.8, _8 = 0.17, Dp = 0.1, zp = 0.999, S8 = 0.9999, C8 = 0.99, E8 = /[\\\/_+.#"@\[\(\{&]/, M8 = /[\\\/_+.#"@\[\(\{&]/g, N8 = /[\s-]/, VS = /[\s-]/g;
function Ch(e, t, r, i, s, a, c) {
  if (a === t.length) return s === e.length ? zx : C8;
  var u = `${s},${a}`;
  if (c[u] !== void 0) return c[u];
  for (var p = i.charAt(a), f = r.indexOf(p, s), h = 0, g, y, v, b; f >= 0; ) g = Ch(e, t, r, i, f + 1, a + 1, c), g > h && (f === s ? g *= zx : E8.test(e.charAt(f - 1)) ? (g *= k8, v = e.slice(s, f - 1).match(M8), v && s > 0 && (g *= Math.pow(zp, v.length))) : N8.test(e.charAt(f - 1)) ? (g *= b8, b = e.slice(s, f - 1).match(VS), b && s > 0 && (g *= Math.pow(zp, b.length))) : (g *= _8, s > 0 && (g *= Math.pow(zp, f - s))), e.charAt(f) !== t.charAt(a) && (g *= S8)), (g < Dp && r.charAt(f - 1) === i.charAt(a + 1) || i.charAt(a + 1) === i.charAt(a) && r.charAt(f - 1) !== i.charAt(a)) && (y = Ch(e, t, r, i, f + 1, a + 2, c), y * Dp > g && (g = y * Dp)), g > h && (h = g), f = r.indexOf(p, f + 1);
  return c[u] = h, h;
}
function Ax(e) {
  return e.toLowerCase().replace(VS, " ");
}
function P8(e, t, r) {
  return e = r && r.length > 0 ? `${e + " " + r.join(" ")}` : e, Ch(e, t, Ax(e), Ax(t), 0, 0, {});
}
var Pa = '[cmdk-group=""]', Ap = '[cmdk-group-items=""]', j8 = '[cmdk-group-heading=""]', BS = '[cmdk-item=""]', Ox = `${BS}:not([aria-disabled="true"])`, Eh = "cmdk-item-select", gs = "data-value", R8 = (e, t, r) => P8(e, t, r), WS = w.createContext(void 0), xl = () => w.useContext(WS), US = w.createContext(void 0), qm = () => w.useContext(US), YS = w.createContext(void 0), GS = w.forwardRef((e, t) => {
  let r = ys(() => {
    var I, Q;
    return { search: "", value: (Q = (I = e.value) != null ? I : e.defaultValue) != null ? Q : "", selectedItemId: void 0, filtered: { count: 0, items: /* @__PURE__ */ new Map(), groups: /* @__PURE__ */ new Set() } };
  }), i = ys(() => /* @__PURE__ */ new Set()), s = ys(() => /* @__PURE__ */ new Map()), a = ys(() => /* @__PURE__ */ new Map()), c = ys(() => /* @__PURE__ */ new Set()), u = XS(e), { label: p, children: f, value: h, onValueChange: g, filter: y, shouldFilter: v, loop: b, disablePointerSelection: _ = !1, vimBindings: k = !0, ...C } = e, N = Rt(), E = Rt(), M = Rt(), z = w.useRef(null), j = V8();
  Ni(() => {
    if (h !== void 0) {
      let I = h.trim();
      r.current.value = I, A.emit();
    }
  }, [h]), Ni(() => {
    j(6, U);
  }, []);
  let A = w.useMemo(() => ({ subscribe: (I) => (c.current.add(I), () => c.current.delete(I)), snapshot: () => r.current, setState: (I, Q, ne) => {
    var te, ee, ue, q;
    if (!Object.is(r.current[I], Q)) {
      if (r.current[I] = Q, I === "search") J(), X(), j(1, Y);
      else if (I === "value") {
        if (document.activeElement.hasAttribute("cmdk-input") || document.activeElement.hasAttribute("cmdk-root")) {
          let ie = document.getElementById(M);
          ie ? ie.focus() : (te = document.getElementById(N)) == null || te.focus();
        }
        if (j(7, () => {
          var ie;
          r.current.selectedItemId = (ie = R()) == null ? void 0 : ie.id, A.emit();
        }), ne || j(5, U), ((ee = u.current) == null ? void 0 : ee.value) !== void 0) {
          let ie = Q ?? "";
          (q = (ue = u.current).onValueChange) == null || q.call(ue, ie);
          return;
        }
      }
      A.emit();
    }
  }, emit: () => {
    c.current.forEach((I) => I());
  } }), []), L = w.useMemo(() => ({ value: (I, Q, ne) => {
    var te;
    Q !== ((te = a.current.get(I)) == null ? void 0 : te.value) && (a.current.set(I, { value: Q, keywords: ne }), r.current.filtered.items.set(I, V(Q, ne)), j(2, () => {
      X(), A.emit();
    }));
  }, item: (I, Q) => (i.current.add(I), Q && (s.current.has(Q) ? s.current.get(Q).add(I) : s.current.set(Q, /* @__PURE__ */ new Set([I]))), j(3, () => {
    J(), X(), r.current.value || Y(), A.emit();
  }), () => {
    a.current.delete(I), i.current.delete(I), r.current.filtered.items.delete(I);
    let ne = R();
    j(4, () => {
      J(), (ne == null ? void 0 : ne.getAttribute("id")) === I && Y(), A.emit();
    });
  }), group: (I) => (s.current.has(I) || s.current.set(I, /* @__PURE__ */ new Set()), () => {
    a.current.delete(I), s.current.delete(I);
  }), filter: () => u.current.shouldFilter, label: p || e["aria-label"], getDisablePointerSelection: () => u.current.disablePointerSelection, listId: N, inputId: M, labelId: E, listInnerRef: z }), []);
  function V(I, Q) {
    var ne, te;
    let ee = (te = (ne = u.current) == null ? void 0 : ne.filter) != null ? te : R8;
    return I ? ee(I, r.current.search, Q) : 0;
  }
  function X() {
    if (!r.current.search || u.current.shouldFilter === !1) return;
    let I = r.current.filtered.items, Q = [];
    r.current.filtered.groups.forEach((te) => {
      let ee = s.current.get(te), ue = 0;
      ee.forEach((q) => {
        let ie = I.get(q);
        ue = Math.max(ie, ue);
      }), Q.push([te, ue]);
    });
    let ne = z.current;
    H().sort((te, ee) => {
      var ue, q;
      let ie = te.getAttribute("id"), K = ee.getAttribute("id");
      return ((ue = I.get(K)) != null ? ue : 0) - ((q = I.get(ie)) != null ? q : 0);
    }).forEach((te) => {
      let ee = te.closest(Ap);
      ee ? ee.appendChild(te.parentElement === ee ? te : te.closest(`${Ap} > *`)) : ne.appendChild(te.parentElement === ne ? te : te.closest(`${Ap} > *`));
    }), Q.sort((te, ee) => ee[1] - te[1]).forEach((te) => {
      var ee;
      let ue = (ee = z.current) == null ? void 0 : ee.querySelector(`${Pa}[${gs}="${encodeURIComponent(te[0])}"]`);
      ue == null || ue.parentElement.appendChild(ue);
    });
  }
  function Y() {
    let I = H().find((ne) => ne.getAttribute("aria-disabled") !== "true"), Q = I == null ? void 0 : I.getAttribute(gs);
    A.setState("value", Q || void 0);
  }
  function J() {
    var I, Q, ne, te;
    if (!r.current.search || u.current.shouldFilter === !1) {
      r.current.filtered.count = i.current.size;
      return;
    }
    r.current.filtered.groups = /* @__PURE__ */ new Set();
    let ee = 0;
    for (let ue of i.current) {
      let q = (Q = (I = a.current.get(ue)) == null ? void 0 : I.value) != null ? Q : "", ie = (te = (ne = a.current.get(ue)) == null ? void 0 : ne.keywords) != null ? te : [], K = V(q, ie);
      r.current.filtered.items.set(ue, K), K > 0 && ee++;
    }
    for (let [ue, q] of s.current) for (let ie of q) if (r.current.filtered.items.get(ie) > 0) {
      r.current.filtered.groups.add(ue);
      break;
    }
    r.current.filtered.count = ee;
  }
  function U() {
    var I, Q, ne;
    let te = R();
    te && (((I = te.parentElement) == null ? void 0 : I.firstChild) === te && ((ne = (Q = te.closest(Pa)) == null ? void 0 : Q.querySelector(j8)) == null || ne.scrollIntoView({ block: "nearest" })), te.scrollIntoView({ block: "nearest" }));
  }
  function R() {
    var I;
    return (I = z.current) == null ? void 0 : I.querySelector(`${BS}[aria-selected="true"]`);
  }
  function H() {
    var I;
    return Array.from(((I = z.current) == null ? void 0 : I.querySelectorAll(Ox)) || []);
  }
  function F(I) {
    let Q = H()[I];
    Q && A.setState("value", Q.getAttribute(gs));
  }
  function W(I) {
    var Q;
    let ne = R(), te = H(), ee = te.findIndex((q) => q === ne), ue = te[ee + I];
    (Q = u.current) != null && Q.loop && (ue = ee + I < 0 ? te[te.length - 1] : ee + I === te.length ? te[0] : te[ee + I]), ue && A.setState("value", ue.getAttribute(gs));
  }
  function D(I) {
    let Q = R(), ne = Q == null ? void 0 : Q.closest(Pa), te;
    for (; ne && !te; ) ne = I > 0 ? F8(ne, Pa) : H8(ne, Pa), te = ne == null ? void 0 : ne.querySelector(Ox);
    te ? A.setState("value", te.getAttribute(gs)) : W(I);
  }
  let $ = () => F(H().length - 1), O = (I) => {
    I.preventDefault(), I.metaKey ? $() : I.altKey ? D(1) : W(1);
  }, T = (I) => {
    I.preventDefault(), I.metaKey ? F(0) : I.altKey ? D(-1) : W(-1);
  };
  return w.createElement(Ue.div, { ref: t, tabIndex: -1, ...C, "cmdk-root": "", onKeyDown: (I) => {
    var Q;
    (Q = C.onKeyDown) == null || Q.call(C, I);
    let ne = I.nativeEvent.isComposing || I.keyCode === 229;
    if (!(I.defaultPrevented || ne)) switch (I.key) {
      case "n":
      case "j": {
        k && I.ctrlKey && O(I);
        break;
      }
      case "ArrowDown": {
        O(I);
        break;
      }
      case "p":
      case "k": {
        k && I.ctrlKey && T(I);
        break;
      }
      case "ArrowUp": {
        T(I);
        break;
      }
      case "Home": {
        I.preventDefault(), F(0);
        break;
      }
      case "End": {
        I.preventDefault(), $();
        break;
      }
      case "Enter": {
        I.preventDefault();
        let te = R();
        if (te) {
          let ee = new Event(Eh);
          te.dispatchEvent(ee);
        }
      }
    }
  } }, w.createElement("label", { "cmdk-label": "", htmlFor: L.inputId, id: L.labelId, style: W8 }, p), dd(e, (I) => w.createElement(US.Provider, { value: A }, w.createElement(WS.Provider, { value: L }, I))));
}), I8 = w.forwardRef((e, t) => {
  var r, i;
  let s = Rt(), a = w.useRef(null), c = w.useContext(YS), u = xl(), p = XS(e), f = (i = (r = p.current) == null ? void 0 : r.forceMount) != null ? i : c == null ? void 0 : c.forceMount;
  Ni(() => {
    if (!f) return u.item(s, c == null ? void 0 : c.id);
  }, [f]);
  let h = qS(s, a, [e.value, e.children, a], e.keywords), g = qm(), y = Do((j) => j.value && j.value === h.current), v = Do((j) => f || u.filter() === !1 ? !0 : j.search ? j.filtered.items.get(s) > 0 : !0);
  w.useEffect(() => {
    let j = a.current;
    if (!(!j || e.disabled)) return j.addEventListener(Eh, b), () => j.removeEventListener(Eh, b);
  }, [v, e.onSelect, e.disabled]);
  function b() {
    var j, A;
    _(), (A = (j = p.current).onSelect) == null || A.call(j, h.current);
  }
  function _() {
    g.setState("value", h.current, !0);
  }
  if (!v) return null;
  let { disabled: k, value: C, onSelect: N, forceMount: E, keywords: M, ...z } = e;
  return w.createElement(Ue.div, { ref: Si(a, t), ...z, id: s, "cmdk-item": "", role: "option", "aria-disabled": !!k, "aria-selected": !!y, "data-disabled": !!k, "data-selected": !!y, onPointerMove: k || u.getDisablePointerSelection() ? void 0 : _, onClick: k ? void 0 : b }, e.children);
}), T8 = w.forwardRef((e, t) => {
  let { heading: r, children: i, forceMount: s, ...a } = e, c = Rt(), u = w.useRef(null), p = w.useRef(null), f = Rt(), h = xl(), g = Do((v) => s || h.filter() === !1 ? !0 : v.search ? v.filtered.groups.has(c) : !0);
  Ni(() => h.group(c), []), qS(c, u, [e.value, e.heading, p]);
  let y = w.useMemo(() => ({ id: c, forceMount: s }), [s]);
  return w.createElement(Ue.div, { ref: Si(u, t), ...a, "cmdk-group": "", role: "presentation", hidden: g ? void 0 : !0 }, r && w.createElement("div", { ref: p, "cmdk-group-heading": "", "aria-hidden": !0, id: f }, r), dd(e, (v) => w.createElement("div", { "cmdk-group-items": "", role: "group", "aria-labelledby": r ? f : void 0 }, w.createElement(YS.Provider, { value: y }, v))));
}), D8 = w.forwardRef((e, t) => {
  let { alwaysRender: r, ...i } = e, s = w.useRef(null), a = Do((c) => !c.search);
  return !r && !a ? null : w.createElement(Ue.div, { ref: Si(s, t), ...i, "cmdk-separator": "", role: "separator" });
}), z8 = w.forwardRef((e, t) => {
  let { onValueChange: r, ...i } = e, s = e.value != null, a = qm(), c = Do((f) => f.search), u = Do((f) => f.selectedItemId), p = xl();
  return w.useEffect(() => {
    e.value != null && a.setState("search", e.value);
  }, [e.value]), w.createElement(Ue.input, { ref: t, ...i, "cmdk-input": "", autoComplete: "off", autoCorrect: "off", spellCheck: !1, "aria-autocomplete": "list", role: "combobox", "aria-expanded": !0, "aria-controls": p.listId, "aria-labelledby": p.labelId, "aria-activedescendant": u, id: p.inputId, type: "text", value: s ? e.value : c, onChange: (f) => {
    s || a.setState("search", f.target.value), r == null || r(f.target.value);
  } });
}), A8 = w.forwardRef((e, t) => {
  let { children: r, label: i = "Suggestions", ...s } = e, a = w.useRef(null), c = w.useRef(null), u = Do((f) => f.selectedItemId), p = xl();
  return w.useEffect(() => {
    if (c.current && a.current) {
      let f = c.current, h = a.current, g, y = new ResizeObserver(() => {
        g = requestAnimationFrame(() => {
          let v = f.offsetHeight;
          h.style.setProperty("--cmdk-list-height", v.toFixed(1) + "px");
        });
      });
      return y.observe(f), () => {
        cancelAnimationFrame(g), y.unobserve(f);
      };
    }
  }, []), w.createElement(Ue.div, { ref: Si(a, t), ...s, "cmdk-list": "", role: "listbox", tabIndex: -1, "aria-activedescendant": u, "aria-label": i, id: p.listId }, dd(e, (f) => w.createElement("div", { ref: Si(c, p.listInnerRef), "cmdk-list-sizer": "" }, f)));
}), O8 = w.forwardRef((e, t) => {
  let { open: r, onOpenChange: i, overlayClassName: s, contentClassName: a, container: c, ...u } = e;
  return w.createElement(__, { open: r, onOpenChange: i }, w.createElement(E_, { container: c }, w.createElement(M_, { "cmdk-overlay": "", className: s }), w.createElement(N_, { "aria-label": e.label, "cmdk-dialog": "", className: a }, w.createElement(GS, { ref: t, ...u }))));
}), L8 = w.forwardRef((e, t) => Do((r) => r.filtered.count === 0) ? w.createElement(Ue.div, { ref: t, ...e, "cmdk-empty": "", role: "presentation" }) : null), $8 = w.forwardRef((e, t) => {
  let { progress: r, children: i, label: s = "Loading...", ...a } = e;
  return w.createElement(Ue.div, { ref: t, ...a, "cmdk-loading": "", role: "progressbar", "aria-valuenow": r, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": s }, dd(e, (c) => w.createElement("div", { "aria-hidden": !0 }, c)));
}), Us = Object.assign(GS, { List: A8, Item: I8, Input: z8, Group: T8, Separator: D8, Dialog: O8, Empty: L8, Loading: $8 });
function F8(e, t) {
  let r = e.nextElementSibling;
  for (; r; ) {
    if (r.matches(t)) return r;
    r = r.nextElementSibling;
  }
}
function H8(e, t) {
  let r = e.previousElementSibling;
  for (; r; ) {
    if (r.matches(t)) return r;
    r = r.previousElementSibling;
  }
}
function XS(e) {
  let t = w.useRef(e);
  return Ni(() => {
    t.current = e;
  }), t;
}
var Ni = typeof window > "u" ? w.useEffect : w.useLayoutEffect;
function ys(e) {
  let t = w.useRef();
  return t.current === void 0 && (t.current = e()), t;
}
function Do(e) {
  let t = qm(), r = () => e(t.snapshot());
  return w.useSyncExternalStore(t.subscribe, r, r);
}
function qS(e, t, r, i = []) {
  let s = w.useRef(), a = xl();
  return Ni(() => {
    var c;
    let u = (() => {
      var f;
      for (let h of r) {
        if (typeof h == "string") return h.trim();
        if (typeof h == "object" && "current" in h) return h.current ? (f = h.current.textContent) == null ? void 0 : f.trim() : s.current;
      }
    })(), p = i.map((f) => f.trim());
    a.value(e, u, p), (c = t.current) == null || c.setAttribute(gs, u), s.current = u;
  }), s;
}
var V8 = () => {
  let [e, t] = w.useState(), r = ys(() => /* @__PURE__ */ new Map());
  return Ni(() => {
    r.current.forEach((i) => i()), r.current = /* @__PURE__ */ new Map();
  }, [e]), (i, s) => {
    r.current.set(i, s), t({});
  };
};
function B8(e) {
  let t = e.type;
  return typeof t == "function" ? t(e.props) : "render" in t ? t.render(e.props) : e;
}
function dd({ asChild: e, children: t }, r) {
  return e && w.isValidElement(t) ? w.cloneElement(B8(t), { ref: t.ref }, r(t.props.children)) : r(t);
}
var W8 = { position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", borderWidth: "0" };
const U8 = w8(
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
), Oe = w.forwardRef(({ className: e, variant: t, size: r, asChild: i, ...s }, a) => {
  const c = i ? ED : "button";
  return /* @__PURE__ */ m.jsx(c, { ref: a, type: "button", className: He(U8({ variant: t, size: r }), e), ...s });
}), Km = "w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50", Lt = w.forwardRef(
  ({ className: e, ...t }, r) => /* @__PURE__ */ m.jsx("input", { ref: r, className: He(Km, "h-9", e), ...t })
), KS = w.forwardRef(
  ({ className: e, ...t }, r) => /* @__PURE__ */ m.jsx("textarea", { ref: r, className: He(Km, "min-h-16 py-2", e), ...t })
);
function $r({
  value: e,
  onChange: t,
  ...r
}) {
  const [i, s] = w.useState(null);
  return /* @__PURE__ */ m.jsx(
    Lt,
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
function Kt({ label: e, help: t, children: r }) {
  return /* @__PURE__ */ m.jsxs("label", { className: "flex flex-col gap-1.5", children: [
    /* @__PURE__ */ m.jsx("span", { className: "text-xs font-medium", children: e }),
    r,
    t && /* @__PURE__ */ m.jsx("span", { className: "text-xs text-muted-foreground", children: t })
  ] });
}
function La({ className: e, ...t }) {
  return /* @__PURE__ */ m.jsx(
    "span",
    {
      className: He(
        "inline-flex items-center gap-1 rounded-sm border bg-secondary px-1.5 py-0.5 text-xs font-medium text-secondary-foreground",
        e
      ),
      ...t
    }
  );
}
function QS(e) {
  return /* @__PURE__ */ m.jsx(
    t8,
    {
      className: "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      ...e,
      children: /* @__PURE__ */ m.jsx(r8, { className: "pointer-events-none block size-4 rounded-full bg-background shadow-lg transition-transform data-[state=checked]:translate-x-4" })
    }
  );
}
const Qm = "z-50 rounded-md border bg-popover text-popover-foreground shadow-lg focus:outline-none", Uc = "__none__";
function fi({
  value: e,
  onChange: t,
  options: r,
  className: i,
  placeholder: s
}) {
  return /* @__PURE__ */ m.jsxs(C6, { value: e || Uc, onValueChange: (a) => t(a === Uc ? "" : a), children: [
    /* @__PURE__ */ m.jsxs(
      M6,
      {
        className: He(Km, "flex h-9 items-center justify-between gap-2 [&>span]:truncate", i),
        children: [
          /* @__PURE__ */ m.jsx(P6, { placeholder: s }),
          /* @__PURE__ */ m.jsx(Nw, { className: "size-4 shrink-0 opacity-50" })
        ]
      }
    ),
    /* @__PURE__ */ m.jsx(T6, { children: /* @__PURE__ */ m.jsx(
      D6,
      {
        position: "popper",
        sideOffset: 4,
        className: He(Qm, "max-h-72 min-w-[var(--radix-select-trigger-width)] overflow-hidden"),
        children: /* @__PURE__ */ m.jsx(H6, { className: "p-1", children: r.map((a) => /* @__PURE__ */ m.jsxs(
          W6,
          {
            value: a.value || Uc,
            className: "relative flex cursor-pointer select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none data-[highlighted]:bg-accent",
            children: [
              /* @__PURE__ */ m.jsx(U6, { children: a.label }),
              /* @__PURE__ */ m.jsx(G6, { className: "absolute right-2", children: /* @__PURE__ */ m.jsx(Ew, { className: "size-4" }) })
            ]
          },
          a.value || Uc
        )) })
      }
    ) })
  ] });
}
const Y8 = n6, G8 = o6;
function X8({ className: e, ...t }) {
  return /* @__PURE__ */ m.jsx(a6, { children: /* @__PURE__ */ m.jsx(
    l6,
    {
      sideOffset: 4,
      align: "start",
      collisionPadding: 8,
      className: He(Qm, "w-80 overflow-hidden", e),
      ...t
    }
  ) });
}
function ZS({ className: e, ...t }) {
  return /* @__PURE__ */ m.jsx(Us, { className: He("flex flex-col overflow-hidden", e), ...t });
}
function JS(e) {
  return /* @__PURE__ */ m.jsxs("div", { className: "flex items-center gap-2 border-b px-3", children: [
    /* @__PURE__ */ m.jsx(Ah, { className: "size-4 shrink-0 opacity-50" }),
    /* @__PURE__ */ m.jsx(
      Us.Input,
      {
        className: "h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground",
        ...e
      }
    )
  ] });
}
function eC({ className: e, ...t }) {
  return /* @__PURE__ */ m.jsx(Us.List, { className: He("max-h-72 overflow-y-auto p-1", e), ...t });
}
function tC(e) {
  return /* @__PURE__ */ m.jsx(Us.Empty, { className: "py-6 text-center text-sm text-muted-foreground", ...e });
}
function q8(e) {
  return /* @__PURE__ */ m.jsx(
    Us.Group,
    {
      className: "[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground",
      ...e
    }
  );
}
function Mh({ className: e, ...t }) {
  return /* @__PURE__ */ m.jsx(
    Us.Item,
    {
      className: He(
        "flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm data-[selected=true]:bg-accent [&_svg]:size-4 [&_svg]:shrink-0",
        e
      ),
      ...t
    }
  );
}
function wl({
  open: e,
  onOpenChange: t,
  title: r,
  description: i,
  children: s,
  side: a,
  className: c
}) {
  return /* @__PURE__ */ m.jsx(__, { open: e, onOpenChange: t, children: /* @__PURE__ */ m.jsxs(E_, { children: [
    /* @__PURE__ */ m.jsx(M_, { className: "fixed inset-0 z-50 bg-black/60" }),
    /* @__PURE__ */ m.jsxs(
      N_,
      {
        "aria-describedby": void 0,
        className: He(
          "fixed z-50 flex flex-col gap-4 overflow-y-auto border bg-background p-6 shadow-xl focus:outline-none",
          a ? "inset-y-0 right-0 w-full max-w-md" : "left-1/2 top-1/2 max-h-[90vh] w-[calc(100%-32px)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-lg",
          c
        ),
        children: [
          /* @__PURE__ */ m.jsxs("div", { className: "flex flex-col gap-1.5 pr-8", children: [
            /* @__PURE__ */ m.jsx(Lz, { className: "text-lg font-semibold leading-none", children: r }),
            i && /* @__PURE__ */ m.jsx($z, { className: "text-sm text-muted-foreground", children: i })
          ] }),
          s,
          /* @__PURE__ */ m.jsxs(Hz, { className: "absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100", children: [
            /* @__PURE__ */ m.jsx(kr, { className: "size-4" }),
            /* @__PURE__ */ m.jsx("span", { className: "sr-only", children: "Fermer" })
          ] })
        ]
      }
    )
  ] }) });
}
const K8 = GO, Q8 = qO;
function Z8(e) {
  return /* @__PURE__ */ m.jsx(KO, { children: /* @__PURE__ */ m.jsx(ZO, { sideOffset: 4, align: "end", className: He(Qm, "min-w-48 p-1"), ...e }) });
}
function ja({ className: e, ...t }) {
  return /* @__PURE__ */ m.jsx(
    JO,
    {
      className: He(
        "flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled]:pointer-events-none data-[highlighted]:bg-accent data-[disabled]:opacity-50 [&_svg]:size-4",
        e
      ),
      ...t
    }
  );
}
const J8 = u8;
function gi({ label: e, children: t }) {
  return /* @__PURE__ */ m.jsxs(f8, { children: [
    /* @__PURE__ */ m.jsx(p8, { asChild: !0, children: t }),
    /* @__PURE__ */ m.jsx(g8, { children: /* @__PURE__ */ m.jsx(
      y8,
      {
        sideOffset: 6,
        className: "z-50 max-w-64 rounded-md bg-primary px-2.5 py-1.5 text-xs text-primary-foreground shadow-md",
        children: e
      }
    ) })
  ] });
}
const eL = { nodes: [], edges: [] }, Os = (e) => e.config.graph ?? eL;
function nC(e) {
  const t = (r, i) => ((e == null ? void 0 : e.nodes) ?? []).filter((s) => s.type === r).map((s) => ({ id: s.id, label: s.config.name || i }));
  return { inputs: t("sub_input", "Entrée"), outputs: t("sub_output", "Sortie") };
}
function Yc(e, t) {
  let r = e;
  for (const i of t) {
    const s = r.nodes.find((a) => a.id === i && a.type === "subflow");
    if (!s) return null;
    r = Os(s);
  }
  return r;
}
function rC(e, t, r) {
  if (!t.length) return r;
  const [i, ...s] = t;
  return {
    ...e,
    nodes: e.nodes.map(
      (a) => a.id === i && a.type === "subflow" ? { ...a, config: { ...a.config, graph: rC(Os(a), s, r) } } : a
    )
  };
}
function oC(e) {
  const t = e.nodes.map(
    (a) => a.type === "subflow" ? { ...a, config: { ...a.config, graph: oC(Os(a)) } } : a
  ), r = new Map(t.filter((a) => a.type === "subflow").map((a) => [a.id, nC(Os(a))])), i = (a, c) => a.some((u) => u.id === c), s = e.edges.filter((a) => {
    const c = r.get(a.target), u = r.get(a.source);
    return (!c || i(c.inputs, a.targetHandle)) && (!u || i(u.outputs, a.sourceHandle));
  });
  return { nodes: t, edges: s };
}
const Mu = (e) => e.nodes.flatMap((t) => t.type === "subflow" ? [t, ...Mu(Os(t))] : [t]);
function iC(e) {
  const { note: t, width: r, height: i, collapsed: s, ...a } = e.config;
  return [e.type, e.type === "subflow" ? { ...a, graph: sC(Os(e)) } : a];
}
function sC(e) {
  return [e.nodes.filter((t) => t.type !== "comment").map((t) => [t.id, iC(t)]), e.edges];
}
const tL = {
  entity: ju,
  entities: IM,
  entity_info: oN,
  number_constant: su,
  text_constant: $a,
  bool_constant: $N,
  clock: YM,
  current_value: P1,
  add: ji,
  multiply: kr,
  subtract: pN,
  divide: qM,
  modulo: bN,
  power: RN,
  percentage: mN,
  function: PN,
  round: DN,
  clamp: EM,
  map_range: _N,
  agg_sum: $1,
  agg_mean: LM,
  agg_median: Dh,
  agg_min: wM,
  agg_max: SM,
  agg_spread: CM,
  agg_stdev: FM,
  count_true: lN,
  count_available: cN,
  integral: OM,
  window: $M,
  derivative: HN,
  low_pass: UN,
  delta: VN,
  counter: TN,
  on_time: LN,
  on_delay: vM,
  off_delay: ON,
  hysteresis: _M,
  latch: gN,
  sample_hold: zM,
  time_range: vw,
  tempo: ZM,
  compare: BM,
  between: PM,
  and: xM,
  or: nN,
  xor: XM,
  not: MM,
  if: NN,
  lookup: IN,
  default: sN,
  is_available: Aw,
  to_number: jM,
  to_bool: au,
  format: TM,
  text_transform: AM,
  text_contains: zN,
  jinja: GM,
  trigger_on: vN,
  trigger_off: yN,
  trigger_press: g1,
  trigger_set: MN,
  when_state: aw,
  when_number: eN,
  when_time: yM,
  when_true: NM,
  call_service: Bp,
  branch: tN,
  wait: rN,
  output: d1,
  comment: Oh,
  subflow: dw,
  sub_input: fN,
  sub_output: kM
}, nL = {
  input: ju,
  math: DM,
  stats: $1,
  time: Pu,
  schedule: vw,
  logic: EN,
  text: $a,
  event: Bp,
  action: Bp,
  output: d1
};
function Nu({ type: e, category: t, className: r }) {
  const i = tL[e] ?? nL[t] ?? ju, s = fm[t];
  return /* @__PURE__ */ m.jsx(
    "span",
    {
      className: He("flex size-6 shrink-0 items-center justify-center rounded-sm", r),
      style: { background: `${s}26`, color: s },
      children: /* @__PURE__ */ m.jsx(i, { "aria-hidden": !0, style: { width: 14, height: 14 } })
    }
  );
}
const rL = {
  light: aN,
  switch: au,
  input_boolean: au,
  binary_sensor: Dh,
  sensor: Pu,
  number: su,
  input_number: su,
  climate: AN,
  fan: JM,
  lock: dN,
  person: Ay,
  device_tracker: Ay,
  select: Vp,
  input_select: Vp,
  text: $a,
  input_text: $a,
  notify: aw
}, Op = 80, Lx = (e) => e.toLowerCase().normalize("NFD").replace(new RegExp("\\p{Diacritic}", "gu"), "");
function oL(e, t, r) {
  const i = Lx(t).split(/\s+/).filter(Boolean);
  return i.length ? e.filter((s) => {
    const a = Lx(r(s));
    return i.every((c) => a.includes(c));
  }) : e;
}
const fd = (e) => String(e.attributes.friendly_name ?? e.entity_id), aC = (e) => cl(e.state, e.attributes.unit_of_measurement), lC = w.createContext(null);
function cC() {
  const e = w.useContext(lC);
  return (t, r) => {
    if (!e) return r ? aC(r) : "?";
    const i = e[t];
    return i ? cl(i.state, i.unit ?? void 0) : "sans historique";
  };
}
function Zm({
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
  const [f, h] = w.useState(!1), [g, y] = w.useState(""), v = w.useMemo(() => f ? r() : [], [f]), b = w.useMemo(() => oL(v, g, c), [v, g]), _ = p && g.trim() && !v.includes(g.trim()) ? g.trim() : null, k = (C) => {
    i(C), u || h(!1);
  };
  return /* @__PURE__ */ m.jsxs(
    Y8,
    {
      open: f,
      onOpenChange: (C) => {
        h(C), y("");
      },
      children: [
        /* @__PURE__ */ m.jsx(G8, { asChild: !0, children: e }),
        /* @__PURE__ */ m.jsx(X8, { className: "w-96 max-w-[calc(100vw-16px)]", children: /* @__PURE__ */ m.jsxs(ZS, { shouldFilter: !1, children: [
          /* @__PURE__ */ m.jsx(JS, { value: g, onValueChange: y, placeholder: t }),
          /* @__PURE__ */ m.jsxs(eC, { className: "nowheel", children: [
            /* @__PURE__ */ m.jsx(tC, { children: "Aucun résultat" }),
            _ && /* @__PURE__ */ m.jsxs(Mh, { value: `custom:${_}`, onSelect: () => k(_), children: [
              "Utiliser « ",
              _,
              " »"
            ] }),
            b.slice(0, Op).map((C) => /* @__PURE__ */ m.jsxs(Mh, { value: C, onSelect: () => k(C), children: [
              a(C),
              /* @__PURE__ */ m.jsx(Ew, { className: He("ml-auto", s(C) ? "opacity-100" : "opacity-0") })
            ] }, C)),
            b.length > Op && /* @__PURE__ */ m.jsxs("div", { className: "px-2 py-1.5 text-xs text-muted-foreground", children: [
              b.length - Op,
              " autres résultats : précisez la recherche"
            ] })
          ] })
        ] }) })
      ]
    }
  );
}
function uC({ entityId: e }) {
  const t = zn((i) => i.states[e]), r = rL[e.split(".")[0]] ?? Pu;
  return /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
    /* @__PURE__ */ m.jsx(r, { className: "text-muted-foreground" }),
    /* @__PURE__ */ m.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ m.jsx("span", { className: "truncate", children: t ? fd(t) : e }),
      /* @__PURE__ */ m.jsx("span", { className: "truncate text-xs text-muted-foreground", children: e })
    ] }),
    t && /* @__PURE__ */ m.jsx("span", { className: "max-w-24 truncate text-xs text-muted-foreground", children: aC(t) })
  ] });
}
function dC() {
  const e = zn((t) => t);
  return {
    items: () => Object.keys(e.states).sort(),
    text: (t) => `${t} ${e.states[t] ? fd(e.states[t]) : ""}`
  };
}
const Jm = "nodrag h-auto min-h-9 w-full justify-between px-2 py-1 font-normal";
function iL({ value: e, onChange: t }) {
  const r = zn((a) => a.states[e]), i = dC(), s = cC();
  return /* @__PURE__ */ m.jsx(
    Zm,
    {
      ...i,
      placeholder: "Rechercher une entité…",
      onPick: t,
      isSelected: (a) => a === e,
      render: (a) => /* @__PURE__ */ m.jsx(uC, { entityId: a }),
      trigger: /* @__PURE__ */ m.jsxs(Oe, { variant: "outline", className: Jm, children: [
        e ? /* @__PURE__ */ m.jsxs("span", { className: "flex min-w-0 flex-col items-start", children: [
          /* @__PURE__ */ m.jsx("span", { className: "max-w-full truncate", children: r ? fd(r) : e }),
          /* @__PURE__ */ m.jsx("span", { className: He("max-w-full truncate text-xs", r ? "text-muted-foreground" : "text-destructive"), children: r ? `${e} · ${s(e, r)}` : "entité introuvable" })
        ] }) : /* @__PURE__ */ m.jsx("span", { className: "text-muted-foreground", children: "Choisir une entité…" }),
        /* @__PURE__ */ m.jsx(Th, { className: "opacity-50" })
      ] })
    }
  );
}
function sL({ value: e, onChange: t }) {
  const r = dC(), i = zn((c) => c.states), s = cC(), a = (c) => t(e.includes(c) ? e.filter((u) => u !== c) : [...e, c]);
  return /* @__PURE__ */ m.jsxs("div", { className: "flex flex-col gap-1", children: [
    e.map((c) => /* @__PURE__ */ m.jsxs("div", { className: "flex items-center gap-1 rounded-md border bg-secondary/50 py-1 pl-2 pr-1", children: [
      /* @__PURE__ */ m.jsx("span", { className: "min-w-0 flex-1 truncate text-xs", title: c, children: i[c] ? fd(i[c]) : c }),
      /* @__PURE__ */ m.jsx("span", { className: "max-w-20 truncate text-xs text-muted-foreground", children: s(c, i[c]) }),
      /* @__PURE__ */ m.jsx(Oe, { variant: "ghost", size: "icon-sm", className: "nodrag size-5", onClick: () => a(c), children: /* @__PURE__ */ m.jsx(kr, {}) })
    ] }, c)),
    /* @__PURE__ */ m.jsx(
      Zm,
      {
        ...r,
        keepOpen: !0,
        placeholder: "Ajouter des entités…",
        onPick: a,
        isSelected: (c) => e.includes(c),
        render: (c) => /* @__PURE__ */ m.jsx(uC, { entityId: c }),
        trigger: /* @__PURE__ */ m.jsxs(Oe, { variant: "outline", className: Jm, children: [
          /* @__PURE__ */ m.jsx("span", { className: "text-muted-foreground", children: "Ajouter des entités…" }),
          /* @__PURE__ */ m.jsx(Th, { className: "opacity-50" })
        ] })
      }
    )
  ] });
}
function aL({
  entityId: e,
  value: t,
  onChange: r
}) {
  const i = zn((a) => a.states[e]), s = Object.keys((i == null ? void 0 : i.attributes) ?? {});
  return t && !s.includes(t) && s.unshift(t), /* @__PURE__ */ m.jsx(
    fi,
    {
      className: "nodrag",
      value: t,
      onChange: r,
      options: [{ value: "", label: "État de l'entité" }, ...s.map((a) => ({ value: a, label: a }))]
    }
  );
}
function lL({ value: e, onChange: t }) {
  const r = zn((s) => s.services), i = (s) => {
    var u, p;
    const [a, c] = s.split(".");
    return ((p = (u = r[a]) == null ? void 0 : u[c]) == null ? void 0 : p.name) ?? "";
  };
  return /* @__PURE__ */ m.jsx(
    Zm,
    {
      allowCustom: !0,
      placeholder: "Rechercher une action…",
      items: () => Object.entries(r).flatMap(([s, a]) => Object.keys(a).map((c) => `${s}.${c}`)).sort(),
      text: (s) => `${s} ${i(s)}`,
      onPick: t,
      isSelected: (s) => s === e,
      render: (s) => /* @__PURE__ */ m.jsxs("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: [
        /* @__PURE__ */ m.jsx(b1, { className: "text-muted-foreground" }),
        /* @__PURE__ */ m.jsxs("span", { className: "flex min-w-0 flex-col", children: [
          /* @__PURE__ */ m.jsx("span", { className: "truncate", children: i(s) || s }),
          /* @__PURE__ */ m.jsx("span", { className: "truncate text-xs text-muted-foreground", children: s })
        ] })
      ] }),
      trigger: /* @__PURE__ */ m.jsxs(Oe, { variant: "outline", className: Jm, children: [
        /* @__PURE__ */ m.jsx("span", { className: He("truncate", !e && "text-muted-foreground"), children: e || "Choisir une action…" }),
        /* @__PURE__ */ m.jsx(Th, { className: "opacity-50" })
      ] })
    }
  );
}
const eg = w.createContext({ defs: {}, preview: null, duplicate: () => {
}, shared: {}, setShared: () => {
} }), fC = (e) => ({
  ...Object.fromEntries(e.params.map((t) => [t.id, structuredClone(t.default)])),
  ...Object.fromEntries(e.inputs.filter((t) => t.default !== null).map((t) => [t.id, t.default]))
});
function pd({ id: e, type: t, side: r }) {
  return /* @__PURE__ */ m.jsx(
    qa,
    {
      id: e,
      type: r === "in" ? "target" : "source",
      position: r === "in" ? Re.Left : Re.Right,
      className: He(t === "exec" && "exec"),
      style: { background: Dk[t] }
    }
  );
}
const er = "nodrag h-7 px-2 text-xs";
function Lp({
  port: e,
  connected: t,
  value: r,
  onChange: i,
  label: s,
  literal: a
}) {
  const c = !t && i && (a || e.default !== null && e.default !== void 0);
  return /* @__PURE__ */ m.jsxs("div", { className: "relative flex min-h-7 items-center gap-2 px-3", children: [
    /* @__PURE__ */ m.jsx(pd, { id: e.id, type: e.type, side: "in" }),
    /* @__PURE__ */ m.jsx("span", { className: He("shrink-0 text-xs", e.optional && "text-muted-foreground"), children: s }),
    c && (e.type === "number" ? /* @__PURE__ */ m.jsx(
      $r,
      {
        className: He(er, "ml-auto w-24 text-right"),
        placeholder: a ? "valeur" : void 0,
        value: r,
        onChange: (u) => i(u ?? void 0)
      }
    ) : a && e.type === "bool" ? /* @__PURE__ */ m.jsx(
      fi,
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
    ) : /* @__PURE__ */ m.jsx(
      Lt,
      {
        className: He(er, "ml-auto w-28"),
        placeholder: a ? "valeur" : void 0,
        value: r ?? "",
        onChange: (u) => i(a ? u.target.value || void 0 : u.target.value)
      }
    ))
  ] });
}
function cL({ port: e, value: t, hasPreview: r }) {
  return /* @__PURE__ */ m.jsxs("div", { className: "relative flex min-h-7 items-center justify-end gap-2 px-3", children: [
    e.kind === "value" && r && /* @__PURE__ */ m.jsx(
      "span",
      {
        className: He(
          "mr-auto max-w-40 truncate rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[11px]",
          t == null && "italic text-muted-foreground"
        ),
        title: Dn(t),
        children: Dn(t)
      }
    ),
    /* @__PURE__ */ m.jsx("span", { className: "text-xs", children: e.label }),
    /* @__PURE__ */ m.jsx(pd, { id: e.id, type: e.type, side: "out" })
  ] });
}
function pC(e) {
  const { setEdges: t } = Ao();
  return (r, i) => t(
    (s) => s.flatMap((a) => a.target !== e || a.targetHandle !== r ? [a] : i ? [{ ...a, targetHandle: i }] : [])
  );
}
function uL({ value: e, onCommit: t }) {
  const [r, i] = w.useState(e);
  return w.useEffect(() => i(e), [e]), /* @__PURE__ */ m.jsx(
    Lt,
    {
      className: er,
      value: r,
      onChange: (s) => i(s.target.value),
      onBlur: () => t(r.trim()),
      onKeyDown: (s) => s.key === "Enter" && s.currentTarget.blur()
    }
  );
}
function dL({ nodeId: e, config: t, set: r, connected: i }) {
  const s = t.attributes ?? [], a = pC(e);
  return /* @__PURE__ */ m.jsxs("div", { className: "-mx-3 flex flex-col gap-1", children: [
    s.map((c, u) => /* @__PURE__ */ m.jsxs("div", { className: "relative flex items-center gap-1 px-3", children: [
      /* @__PURE__ */ m.jsx(pd, { id: `attr:${c}`, type: "any", side: "in" }),
      /* @__PURE__ */ m.jsx(
        uL,
        {
          value: c,
          onCommit: (p) => {
            !p || p === c || s.includes(p) || (a(`attr:${c}`, `attr:${p}`), r("attributes", s.map((f, h) => h === u ? p : f)));
          }
        }
      ),
      i.has(`attr:${c}`) && /* @__PURE__ */ m.jsx("span", { className: "size-1.5 shrink-0 rounded-full bg-primary" }),
      /* @__PURE__ */ m.jsx(
        Oe,
        {
          variant: "ghost",
          size: "icon-sm",
          className: "nodrag",
          onClick: () => {
            a(`attr:${c}`, null), r("attributes", s.filter((p, f) => f !== u));
          },
          children: /* @__PURE__ */ m.jsx(kr, {})
        }
      )
    ] }, `${u}-${c}`)),
    /* @__PURE__ */ m.jsxs(
      Oe,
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
          /* @__PURE__ */ m.jsx(ji, {}),
          " Ajouter un attribut"
        ]
      }
    )
  ] });
}
function fL({ config: e, set: t, param: r }) {
  const i = e[r.id] ?? [], s = (a, c) => t(r.id, i.map((u, p) => p === a ? { ...u, ...c } : u));
  return /* @__PURE__ */ m.jsxs("div", { className: "flex flex-col gap-1", children: [
    i.map((a, c) => /* @__PURE__ */ m.jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ m.jsx(Lt, { className: er, placeholder: "Si égal à", value: a.key, onChange: (u) => s(c, { key: u.target.value }) }),
      /* @__PURE__ */ m.jsx("span", { className: "text-muted-foreground", children: "→" }),
      /* @__PURE__ */ m.jsx(Lt, { className: er, placeholder: "Alors", value: a.value, onChange: (u) => s(c, { value: u.target.value }) }),
      /* @__PURE__ */ m.jsx(Oe, { variant: "ghost", size: "icon-sm", className: "nodrag", onClick: () => t(r.id, i.filter((u, p) => p !== c)), children: /* @__PURE__ */ m.jsx(kr, {}) })
    ] }, c)),
    /* @__PURE__ */ m.jsxs(Oe, { variant: "ghost", size: "sm", className: "nodrag justify-start text-muted-foreground", onClick: () => t(r.id, [...i, { key: "", value: "" }]), children: [
      /* @__PURE__ */ m.jsx(ji, {}),
      " Ajouter un cas"
    ] })
  ] });
}
function pL({ nodeId: e, config: t, set: r, connected: i }) {
  const s = t.data ?? [], a = t.service ?? "", c = zn((h) => {
    var v, b;
    const [g, y] = a.split(".");
    return (b = (v = h.services[g]) == null ? void 0 : v[y]) == null ? void 0 : b.fields;
  }), u = pC(e), p = `fields-${e}`, f = (h, g) => r("data", s.map((y, v) => v === h ? { ...y, ...g } : y));
  return /* @__PURE__ */ m.jsxs("div", { className: "-mx-3 flex flex-col gap-1", children: [
    /* @__PURE__ */ m.jsx("datalist", { id: p, children: Object.keys(c ?? {}).map((h) => /* @__PURE__ */ m.jsx("option", { value: h }, h)) }),
    s.map((h, g) => /* @__PURE__ */ m.jsxs("div", { className: "relative flex items-center gap-1 px-3", children: [
      h.key && /* @__PURE__ */ m.jsx(pd, { id: `data:${h.key}`, type: "any", side: "in" }),
      /* @__PURE__ */ m.jsx(
        Lt,
        {
          className: er,
          list: p,
          placeholder: "champ",
          value: h.key,
          onChange: (y) => {
            const v = y.target.value;
            h.key && u(`data:${h.key}`, v ? `data:${v}` : null), f(g, { key: v });
          }
        }
      ),
      i.has(`data:${h.key}`) ? /* @__PURE__ */ m.jsx("span", { className: "w-full text-xs italic text-muted-foreground", children: "branché" }) : /* @__PURE__ */ m.jsx(Lt, { className: er, placeholder: "valeur", value: h.value, onChange: (y) => f(g, { value: y.target.value }) }),
      /* @__PURE__ */ m.jsx(
        Oe,
        {
          variant: "ghost",
          size: "icon-sm",
          className: "nodrag",
          onClick: () => {
            u(`data:${h.key}`, null), r("data", s.filter((y, v) => v !== g));
          },
          children: /* @__PURE__ */ m.jsx(kr, {})
        }
      )
    ] }, g)),
    /* @__PURE__ */ m.jsxs(Oe, { variant: "ghost", size: "sm", className: "nodrag mx-3 justify-start text-muted-foreground", onClick: () => r("data", [...s, { key: "", value: "" }]), children: [
      /* @__PURE__ */ m.jsx(ji, {}),
      " Ajouter une donnée"
    ] })
  ] });
}
function hL({ value: e, onChange: t }) {
  return /* @__PURE__ */ m.jsx("div", { className: "nodrag flex gap-1", role: "group", "aria-label": "Jours", children: ["L", "M", "M", "J", "V", "S", "D"].map((r, i) => {
    const s = i + 1, a = e.includes(s);
    return /* @__PURE__ */ m.jsx(
      "button",
      {
        type: "button",
        "aria-pressed": a,
        title: ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"][i],
        onClick: () => t(a ? e.filter((c) => c !== s) : [...e, s].sort()),
        className: He(
          "size-7 rounded-md border text-xs",
          a ? "border-primary bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent"
        ),
        children: r
      },
      s
    );
  }) });
}
function mL({ value: e, onChange: t }) {
  return /* @__PURE__ */ m.jsxs("div", { className: "flex items-start gap-1 border-b bg-amber-500/10 px-3 py-1.5", children: [
    /* @__PURE__ */ m.jsx(
      "textarea",
      {
        autoFocus: e === "",
        "aria-label": "Note",
        rows: 1,
        className: "nodrag nowheel min-h-5 flex-1 resize-none bg-transparent text-xs outline-none [field-sizing:content] placeholder:text-muted-foreground",
        placeholder: "Écrire une note…",
        value: e,
        onChange: (r) => t(r.target.value),
        onBlur: () => !e.trim() && t(void 0)
      }
    ),
    /* @__PURE__ */ m.jsx(Oe, { variant: "ghost", size: "icon-sm", className: "nodrag size-5 shrink-0", title: "Retirer la note", onClick: () => t(void 0), children: /* @__PURE__ */ m.jsx(kr, {}) })
  ] });
}
function gL(e) {
  const { param: t, config: r, set: i } = e, s = r[t.id], a = (c) => i(t.id, c);
  switch (t.kind) {
    case "entity":
      return /* @__PURE__ */ m.jsx(
        iL,
        {
          value: s ?? "",
          onChange: (c) => {
            a(c), "attribute" in r && i("attribute", "");
          }
        }
      );
    case "entities":
      return /* @__PURE__ */ m.jsx(sL, { value: s ?? [], onChange: a });
    case "attribute":
      return /* @__PURE__ */ m.jsx(aL, { entityId: r.entity_id, value: s ?? "", onChange: a });
    case "service":
      return /* @__PURE__ */ m.jsx(lL, { value: s ?? "", onChange: a });
    case "select":
      return /* @__PURE__ */ m.jsx(fi, { className: "nodrag h-8 text-xs", value: s, onChange: a, options: t.options ?? [] });
    case "number":
      return /* @__PURE__ */ m.jsx($r, { className: er, value: s, onChange: a });
    case "time":
      return /* @__PURE__ */ m.jsx(Lt, { type: "time", className: er, value: s ?? "", onChange: (c) => a(c.target.value) });
    case "time_seconds":
      return /* @__PURE__ */ m.jsx(Lt, { type: "time", step: 1, className: er, value: s ?? "", onChange: (c) => a(c.target.value) });
    case "days":
      return /* @__PURE__ */ m.jsx(hL, { value: s ?? [], onChange: a });
    case "boolean":
      return /* @__PURE__ */ m.jsx("div", { className: "nodrag flex", children: /* @__PURE__ */ m.jsx(QS, { checked: !!s, onCheckedChange: a }) });
    case "textarea":
      return /* @__PURE__ */ m.jsx(
        KS,
        {
          className: "nodrag nowheel min-h-20 resize font-mono text-xs",
          spellCheck: !1,
          value: s ?? "",
          onChange: (c) => a(c.target.value)
        }
      );
    case "mapping":
      return /* @__PURE__ */ m.jsx(fL, { ...e });
    case "ports":
      return /* @__PURE__ */ m.jsx(dL, { ...e });
    case "service_data":
      return /* @__PURE__ */ m.jsx(pL, { ...e });
    default:
      return /* @__PURE__ */ m.jsx(Lt, { className: er, value: s ?? "", onChange: (c) => a(c.target.value) });
  }
}
const yL = (e) => e < 26 ? String.fromCharCode(65 + e) : `${e + 1}`;
function vL({ id: e, data: t, selected: r }) {
  var D, $, O, T;
  const { defs: i, preview: s, duplicate: a, unit: c, shared: u, setShared: p, run: f, open: h } = w.useContext(eg), { updateNodeData: g, deleteElements: y } = Ao(), v = TI(), b = Be(
    (I) => I.edges.filter((Q) => Q.target === e).map((Q) => Q.targetHandle).sort().join(`
`)
  ), _ = new Set(b ? b.split(`
`) : []), k = i[t.type], C = k ? { ...fC(k), ...t.config } : t.config, N = Object.keys(C).filter((I) => C[I] !== void 0 && C[I] !== ""), E = [..._, ...N].map((I) => {
    var Q;
    return (Q = /^in(\d+)$/.exec(I)) == null ? void 0 : Q[1];
  }).filter(Boolean).map(Number), M = k != null && k.variadic ? Math.max(2, (E.length ? Math.max(...E) + 1 : 0) + 1) : 0, z = t.type === "subflow" ? nC(C.graph) : null, j = (I) => ({ id: I.id, label: I.label, type: "any", kind: "value", default: null, optional: !1 }), A = !!C.collapsed && !!k && k.params.length > 0, L = `${A}|${JSON.stringify(z)}|${M}|${JSON.stringify(C.attributes)}|${JSON.stringify(($ = (D = C.data) == null ? void 0 : D.map) == null ? void 0 : $.call(D, (I) => I.key))}`, V = w.useRef(L);
  if (w.useEffect(() => {
    V.current !== L && (V.current = L, v(e));
  }, [L]), !k)
    return /* @__PURE__ */ m.jsxs("div", { className: "rounded-lg border border-destructive bg-card p-3 text-sm", children: [
      "Nœud inconnu : ",
      t.type
    ] });
  const X = (I, Q) => g(e, (ne) => ({ config: { ...ne.data.config, [I]: Q } })), Y = fm[k.category], J = (s == null ? void 0 : s.errors[e]) ?? ((O = s == null ? void 0 : s.runtime_errors) == null ? void 0 : O[e]), U = s == null ? void 0 : s.outputs[e], R = k.inputs.filter((I) => I.kind === "exec"), H = z ? z.inputs.map(j) : k.inputs.filter((I) => I.kind === "value"), F = z ? z.outputs.map(j) : k.outputs, W = t.type === "output" && ((T = s == null ? void 0 : s.result) != null && T.has_value) ? s.result : null;
  return /* @__PURE__ */ m.jsxs(
    "div",
    {
      className: He(
        "w-64 rounded-lg border bg-card text-card-foreground shadow-md transition-shadow",
        r && "border-ring ring-2 ring-ring/40",
        J && "border-destructive",
        t.type === "output" && "w-72"
      ),
      onDoubleClick: z ? () => h == null ? void 0 : h(e) : void 0,
      children: [
        /* @__PURE__ */ m.jsxs("div", { className: "group flex items-center gap-2 rounded-t-lg border-b px-3 py-2", style: { background: `${Y}14` }, children: [
          /* @__PURE__ */ m.jsx(Nu, { type: k.type, category: k.category }),
          /* @__PURE__ */ m.jsx(gi, { label: k.description, children: /* @__PURE__ */ m.jsx("span", { className: "min-w-0 flex-1 truncate text-sm font-semibold", children: z && C.name || k.label }) }),
          J && /* @__PURE__ */ m.jsx(gi, { label: J, children: /* @__PURE__ */ m.jsx("span", { className: "text-destructive", children: /* @__PURE__ */ m.jsx(ob, { className: "size-4" }) }) }),
          f && k.type.startsWith("when_") && /* @__PURE__ */ m.jsx(
            Oe,
            {
              variant: "ghost",
              size: "icon-sm",
              className: "nodrag size-6",
              disabled: !f.available,
              title: f.available ? "Lancer les actions de ce déclencheur maintenant" : "Enregistrez d'abord l'automatisation",
              onClick: () => f.trigger(e),
              children: /* @__PURE__ */ m.jsx(b1, {})
            }
          ),
          /* @__PURE__ */ m.jsxs("span", { className: He("flex opacity-0 transition-opacity group-hover:opacity-100", r && "opacity-100"), children: [
            k.params.length > 0 && !z && /* @__PURE__ */ m.jsx(
              Oe,
              {
                variant: "ghost",
                size: "icon-sm",
                className: "nodrag size-6",
                title: A ? "Afficher les réglages" : "Replier les réglages",
                onClick: () => X("collapsed", A ? void 0 : !0),
                children: A ? /* @__PURE__ */ m.jsx(Nw, {}) : /* @__PURE__ */ m.jsx(VM, {})
              }
            ),
            t.config.note === void 0 && /* @__PURE__ */ m.jsx(Oe, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Ajouter une note", onClick: () => X("note", ""), children: /* @__PURE__ */ m.jsx(Oh, {}) }),
            t.type !== "output" && /* @__PURE__ */ m.jsx(Oe, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Dupliquer", onClick: () => a(e), children: /* @__PURE__ */ m.jsx(zh, {}) }),
            /* @__PURE__ */ m.jsx(Oe, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Supprimer", onClick: () => y({ nodes: [{ id: e }] }), children: /* @__PURE__ */ m.jsx(kr, {}) })
          ] })
        ] }),
        typeof t.config.note == "string" && /* @__PURE__ */ m.jsx(mL, { value: t.config.note, onChange: (I) => X("note", I) }),
        /* @__PURE__ */ m.jsxs("div", { className: "flex flex-col gap-1 py-2", children: [
          R.map((I) => /* @__PURE__ */ m.jsx(Lp, { port: I, connected: !0, label: I.label || "Exécuter", value: null }, I.id)),
          H.map((I) => /* @__PURE__ */ m.jsx(
            Lp,
            {
              port: I,
              connected: _.has(I.id),
              label: I.label,
              value: C[I.id],
              onChange: (Q) => X(I.id, Q)
            },
            I.id
          )),
          Array.from({ length: M }, (I, Q) => /* @__PURE__ */ m.jsx(
            Lp,
            {
              port: { id: `in${Q}`, type: k.variadic, default: null, optional: !_.has(`in${Q}`) },
              connected: _.has(`in${Q}`),
              label: yL(Q),
              literal: !0,
              value: C[`in${Q}`],
              onChange: (ne) => X(`in${Q}`, ne)
            },
            `in${Q}`
          )),
          A && /* @__PURE__ */ m.jsx(
            "button",
            {
              type: "button",
              className: "nodrag mx-3 rounded-md bg-muted px-2 py-1 text-left text-[11px] text-muted-foreground hover:bg-accent",
              onClick: () => X("collapsed", void 0),
              children: "Réglages masqués · afficher"
            }
          ),
          k.params.length > 0 && !A && /* @__PURE__ */ m.jsx("div", { className: "flex flex-col gap-2 px-3 py-1", children: k.params.map((I, Q) => {
            const ne = I.shared, te = ne ? u[ne] : void 0;
            return /* @__PURE__ */ m.jsxs("div", { className: "flex flex-col gap-1", children: [
              ne && k.params.findIndex((ee) => ee.shared === ne) === Q && /* @__PURE__ */ m.jsxs("span", { className: "rounded-sm bg-muted px-2 py-1 text-[11px] text-muted-foreground", children: [
                "Réglages communs à toutes les cartes « ",
                k.label,
                " », enregistrés immédiatement."
              ] }),
              /* @__PURE__ */ m.jsx("span", { className: "text-[11px] font-medium text-muted-foreground", children: I.label }),
              /* @__PURE__ */ m.jsx(
                gL,
                {
                  nodeId: e,
                  param: I,
                  config: te && I.id in te ? { ...C, [I.id]: te[I.id] } : C,
                  set: ne ? (ee, ue) => p(ne, ee, ue) : X,
                  connected: _
                }
              ),
              I.help && /* @__PURE__ */ m.jsx("span", { className: "text-[11px] text-muted-foreground", children: I.help })
            ] }, I.id);
          }) }),
          z && /* @__PURE__ */ m.jsx("div", { className: "px-3 pb-1", children: /* @__PURE__ */ m.jsx(Oe, { variant: "outline", size: "sm", className: "nodrag w-full", onClick: () => h == null ? void 0 : h(e), children: "Ouvrir le sous-bloc" }) }),
          F.length > 0 && t.type !== "output" && /* @__PURE__ */ m.jsx("div", { className: He("flex flex-col gap-1", (k.params.length > 0 || H.length > 0 || M > 0) && "mt-1 border-t pt-2"), children: F.map((I) => /* @__PURE__ */ m.jsx(cL, { port: I, value: U == null ? void 0 : U[I.id], hasPreview: !!U }, I.id)) }),
          W && /* @__PURE__ */ m.jsxs("div", { className: "mx-3 mt-1 rounded-md bg-muted px-3 py-2", children: [
            /* @__PURE__ */ m.jsx("div", { className: "text-[11px] text-muted-foreground", children: "Résultat" }),
            /* @__PURE__ */ m.jsx("div", { className: "truncate font-mono text-lg font-semibold", title: Dn(W.value), children: W.available === !1 ? "indisponible" : Ok(W.value, c) }),
            pm(c) && W.available !== !1 && typeof W.value == "number" && /* @__PURE__ */ m.jsxs("div", { className: "font-mono text-[11px] text-muted-foreground", children: [
              Dn(W.value),
              " ",
              c
            ] })
          ] }),
          J && /* @__PURE__ */ m.jsx("div", { className: "px-3 text-xs text-destructive", children: J })
        ] })
      ]
    }
  );
}
const xL = w.memo(vL);
function wL(e) {
  return Object.fromEntries(
    e.nodes.filter((t) => t.type !== "comment").map((t) => {
      const r = e.edges.filter((i) => i.target === t.id).map((i) => `${i.targetHandle}<${i.source}.${i.sourceHandle}`).sort();
      return [t.id, JSON.stringify([iC(t), r])];
    })
  );
}
function bL(e, t, r) {
  var a;
  const i = Object.keys(r).filter((c) => r[c] !== t[c]), s = /* @__PURE__ */ new Set();
  for (; i.length; ) {
    const c = i.pop();
    s.has(c) || (s.add(c), e.edges.filter((u) => u.source === c).forEach((u) => i.push(u.target)), ((a = e.nodes.find((u) => u.id === c)) == null ? void 0 : a.type) === "output" && e.nodes.filter((u) => Mu({ nodes: [u] }).some((p) => p.type === "current_value")).forEach((u) => i.push(u.id)));
  }
  return [...s];
}
const Ra = (e, t) => Object.fromEntries(Object.entries(e).filter(([r]) => !t(r)));
function $x(e, t, r) {
  var v;
  if (t && (t.frames.length !== e.frames.length || t.frames.some((b, _) => Math.abs(b.t - e.frames[_].t) > 0.01)))
    return null;
  const i = new Set(r.nodes.map((b) => b.id)), s = new Set((t == null ? void 0 : t.nodes) ?? []), a = (v = r.nodes.find((b) => b.type === "output")) == null ? void 0 : v.id, c = (b) => b.split("/")[0], u = (b) => !i.has(c(b)) || s.has(c(b)), p = !a || s.has(a), f = new Set(
    Mu(r).flatMap((b) => [b.config.entity_id, ...b.config.entity_ids ?? []]).filter(Boolean)
  ), h = e.frames.map((b, _) => {
    const k = t == null ? void 0 : t.frames[_], C = Ra(b.ranges, (E) => E === "result" ? p : u(E.slice(0, E.lastIndexOf(".")))), N = k ? Ra(k.ranges, (E) => E === "result" && !p) : {};
    return {
      t: b.t,
      outputs: { ...Ra(b.outputs, u), ...k == null ? void 0 : k.outputs },
      errors: { ...Ra(b.errors, u), ...k == null ? void 0 : k.errors },
      result: p ? a ? (k == null ? void 0 : k.result) ?? null : null : b.result,
      ranges: { ...C, ...N },
      states: Ra({ ...b.states, ...k == null ? void 0 : k.states }, (E) => !f.has(E))
    };
  }), g = Mu(r).some((b) => b.type === "jinja"), y = [...e.warnings, ...(t == null ? void 0 : t.warnings) ?? []].filter(
    (b) => b.startsWith("Les templates") ? g : [...f].some((_) => b.endsWith(` ${_}`))
  );
  return { ...e, frames: h, warnings: [...new Set(y)] };
}
const Gc = "#3b82f6", Nt = { left: 52, right: 14, top: 18, bottom: 24 }, $p = [60, 120, 300, 600, 900, 1800, 3600, 7200, 10800, 14400, 21600, 43200, 86400, 172800], Nh = (e) => e.toLocaleString("fr-FR", { maximumFractionDigits: 2 }), hC = (e, t) => pm(t) ? Ak(e, t) : t ? `${Nh(e)} ${t}` : Nh(e), Ia = (e, t) => typeof e == "number" ? hC(e, t) : Dn(e);
function kL(e, t, r) {
  e === t && (e -= 1, t += 1), e >= 0 && e <= t - e && (e = 0);
  const i = (t - e) / r, s = 10 ** Math.floor(Math.log10(i)), a = s * ([1, 2, 2.5, 5, 10].find((p) => p * s >= i) ?? 10), c = Math.floor(e / a), u = Math.ceil(t / a);
  return Array.from({ length: u - c + 1 }, (p, f) => Number(((c + f) * a).toPrecision(12)));
}
function _L(e, t, r, i = 72) {
  const s = $p.find((u) => u / (t - e) * r >= i) ?? $p[$p.length - 1], a = new Date(t * 1e3).getTimezoneOffset() * 60, c = [];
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
function SL() {
  const e = w.useRef(null), [t, r] = w.useState(0);
  return w.useLayoutEffect(() => {
    const i = e.current, s = new ResizeObserver(() => r(i.clientWidth));
    return s.observe(i), r(i.clientWidth), () => s.disconnect();
  }, []), [e, t];
}
function CL({
  points: e,
  index: t,
  onSeek: r,
  unit: i,
  label: s,
  formatTime: a
}) {
  var F, W;
  const [c, u] = SL(), [p, f] = w.useState(null), h = u < 500 ? 140 : 190, g = Math.max(1, u - Nt.left - Nt.right), y = h - Nt.top - Nt.bottom, v = Nt.top + y, b = ((F = e[0]) == null ? void 0 : F.t) ?? 0, _ = ((W = e[e.length - 1]) == null ? void 0 : W.t) ?? 1, k = (D) => Nt.left + (D - b) / Math.max(1, _ - b) * g, C = e.filter((D) => D.value !== null && D.value !== void 0), N = e.some((D) => D.range || typeof D.value == "number") && C.every((D) => typeof D.value == "number"), E = e.map(
    (D) => D.range ?? (typeof D.value == "number" ? [D.value, D.value, D.value] : null)
  ), M = E.filter((D) => D !== null), z = N && M.length ? kL(Math.min(...M.map((D) => D[1])), Math.max(...M.map((D) => D[2])), h < 160 ? 3 : 5) : [], j = z[0] ?? 0, A = z[z.length - 1] ?? 1, L = (D) => v - (D - j) / (A - j || 1) * y;
  let V = "", X = "";
  if (N) {
    let D = [];
    const $ = () => {
      if (D.length) {
        const O = (T, I) => `${k(e[T].t).toFixed(1)},${L(E[T][I]).toFixed(1)}`;
        V += `M${D.map((T) => O(T, 0)).join("L")}`, X += `M${D.map((T) => O(T, 2)).join("L")}L${[...D].reverse().map((T) => O(T, 1)).join("L")}Z`;
      }
      D = [];
    };
    E.forEach((O, T) => O ? D.push(T) : $()), $();
  }
  const Y = [];
  N || e.forEach((D, $) => {
    const O = Y[Y.length - 1];
    O && Dn(O.value) === Dn(D.value) ? O.to = $ : Y.push({ from: $, to: $, value: D.value });
  });
  const J = (D) => {
    const $ = D.currentTarget.getBoundingClientRect(), O = b + (D.clientX - $.left - Nt.left) / g * (_ - b);
    let T = 0;
    return e.forEach((I, Q) => {
      Math.abs(I.t - O) < Math.abs(e[T].t - O) && (T = Q);
    }), T;
  }, U = (D) => {
    const $ = D.shiftKey ? 10 : 1, O = {
      ArrowLeft: t - $,
      ArrowRight: t + $,
      Home: 0,
      End: e.length - 1
    }[D.key];
    O !== void 0 && (D.preventDefault(), r(Math.max(0, Math.min(e.length - 1, O))));
  }, R = e[t], H = p === null ? null : e[p];
  return /* @__PURE__ */ m.jsxs("div", { ref: c, className: "relative w-full select-none", style: { height: h }, children: [
    u > 0 && e.length > 0 && /* @__PURE__ */ m.jsxs(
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
        "aria-valuetext": R && `${a(R.t)} : ${Ia(R.value, i)}`,
        className: "cursor-crosshair touch-none rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
        onKeyDown: U,
        onPointerDown: (D) => {
          D.currentTarget.focus(), D.currentTarget.setPointerCapture(D.pointerId), r(J(D));
        },
        onPointerMove: (D) => {
          const $ = J(D);
          f($), D.buttons === 1 && r($);
        },
        onPointerLeave: () => f(null),
        children: [
          i && /* @__PURE__ */ m.jsx("text", { x: Nt.left - 8, y: 10, textAnchor: "end", className: "fill-muted-foreground text-[11px]", children: i }),
          z.map((D) => /* @__PURE__ */ m.jsxs("g", { children: [
            /* @__PURE__ */ m.jsx("line", { x1: Nt.left, x2: u - Nt.right, y1: L(D), y2: L(D), stroke: "hsl(var(--border))" }),
            /* @__PURE__ */ m.jsx("text", { x: Nt.left - 8, y: L(D), dy: "0.32em", textAnchor: "end", className: "fill-muted-foreground text-[11px]", children: Nh(D) })
          ] }, D)),
          _L(b, _, g).map((D) => /* @__PURE__ */ m.jsxs("g", { children: [
            /* @__PURE__ */ m.jsx("line", { x1: k(D.t), x2: k(D.t), y1: Nt.top, y2: v, stroke: "hsl(var(--border))" }),
            /* @__PURE__ */ m.jsx(
              "text",
              {
                x: k(D.t),
                y: v + 16,
                textAnchor: "middle",
                className: D.day ? "fill-foreground text-[11px] font-semibold" : "fill-muted-foreground text-[11px]",
                children: D.label
              }
            )
          ] }, D.t)),
          /* @__PURE__ */ m.jsx("line", { x1: Nt.left, x2: u - Nt.right, y1: v, y2: v, stroke: "hsl(var(--muted-foreground) / 0.5)" }),
          N ? /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
            /* @__PURE__ */ m.jsx("path", { d: X, fill: Gc, opacity: 0.18 }),
            /* @__PURE__ */ m.jsx("path", { d: V, fill: "none", stroke: Gc, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" })
          ] }) : Y.map((D, $) => {
            if (D.value === null || D.value === void 0) return null;
            const O = k(e[D.from].t), T = k(e[Math.min(D.to + 1, e.length - 1)].t), I = Math.max(1, T - O - 2), Q = D.value === !1;
            return /* @__PURE__ */ m.jsxs("g", { children: [
              /* @__PURE__ */ m.jsx(
                "rect",
                {
                  x: O,
                  y: Nt.top + y * 0.2,
                  width: I,
                  height: y * 0.6,
                  rx: Math.min(4, I / 2),
                  fill: Q ? "hsl(var(--muted-foreground))" : Gc,
                  opacity: Q ? 0.25 : D.value === !0 || $ % 2 === 0 ? 0.85 : 0.55
                }
              ),
              I > 48 && /* @__PURE__ */ m.jsx("text", { x: O + I / 2, y: Nt.top + y / 2, dy: "0.32em", textAnchor: "middle", className: "fill-foreground text-[11px] font-medium", children: Dn(D.value).slice(0, Math.floor(I / 7)) })
            ] }, D.from);
          }),
          H && /* @__PURE__ */ m.jsx("line", { x1: k(H.t), x2: k(H.t), y1: Nt.top, y2: v, stroke: "hsl(var(--muted-foreground))", strokeDasharray: "3 3" }),
          R && /* @__PURE__ */ m.jsxs("g", { children: [
            /* @__PURE__ */ m.jsx("line", { x1: k(R.t), x2: k(R.t), y1: Nt.top - 4, y2: v, stroke: "hsl(var(--foreground))", strokeWidth: 1.5 }),
            /* @__PURE__ */ m.jsx("path", { d: `M${k(R.t) - 5},${Nt.top - 10}h10l-5,7z`, fill: "hsl(var(--foreground))" })
          ] })
        ]
      }
    ),
    H && /* @__PURE__ */ m.jsxs(
      "div",
      {
        className: "pointer-events-none absolute top-1 whitespace-nowrap rounded-md border bg-popover px-2.5 py-1.5 text-xs shadow-lg",
        style: k(H.t) > u / 2 ? { right: u - k(H.t) + 10 } : { left: k(H.t) + 10 },
        children: [
          /* @__PURE__ */ m.jsx("div", { className: "text-muted-foreground", children: a(H.t) }),
          /* @__PURE__ */ m.jsxs("div", { className: "flex items-center gap-1.5 font-semibold", children: [
            /* @__PURE__ */ m.jsx("span", { className: "size-2 rounded-full", style: { background: Gc } }),
            Ia(H.value, i)
          ] }),
          H.range && H.range[1] !== H.range[2] && /* @__PURE__ */ m.jsxs("div", { className: "text-muted-foreground", children: [
            "min ",
            Ia(H.range[1], i),
            " · moy. ",
            Ia(H.range[0], i),
            " · max ",
            Ia(H.range[2], i)
          ] })
        ]
      }
    )
  ] });
}
const EL = [
  { hours: 1, label: "1 h" },
  { hours: 6, label: "6 h" },
  { hours: 24, label: "24 h" },
  { hours: 72, label: "3 j" },
  { hours: 168, label: "7 j" }
], xs = () => Date.now() / 1e3;
function ML(e, t, r = 0) {
  const [i, s] = w.useState(null), [a, c] = w.useState(null), [u, p] = w.useState(0), [f, h] = w.useState(!1), [g, y] = w.useState(null), v = w.useRef(null);
  w.useEffect(() => {
    if (!i) return;
    let _ = !1;
    const k = setTimeout(async () => {
      const { id: C, platform: N, options: E, graph: M } = e(), z = wL(M), j = JSON.stringify([E, r]), A = v.current, L = A && A.query === i && A.options === j ? A : null, V = L ? bL(M, L.nodes, z) : null, X = (U) => {
        v.current = { query: i, options: j, nodes: z, data: U }, c(U), y(null);
      }, Y = (U, R) => In({
        type: "hanode/history",
        flow: { id: C ?? null, platform: N, options: E, graph: M },
        ...R,
        ...i.at ? { at: i.at } : {},
        ...U ? { only: U } : {}
      }), J = { start: i.end - i.hours * 3600, end: i.end };
      if (L && V && !V.length) {
        X($x(L.data, null, M)), h(!1);
        return;
      }
      h(!0);
      try {
        let U = null;
        if (L && V) {
          const R = await Y(V, { start: L.data.start, end: L.data.end });
          U = $x(L.data, R, M);
        }
        if (U ?? (U = await Y(null, J)), _) return;
        X(U);
      } catch (U) {
        _ || y(qn(U));
      }
      _ || h(!1);
    }, 200);
    return () => {
      _ = !0, clearTimeout(k);
    };
  }, [i, t]);
  const b = w.useMemo(() => {
    const _ = (a == null ? void 0 : a.frames) ?? [];
    let k = 0;
    return _.forEach((C, N) => {
      Math.abs(C.t - u) < Math.abs(_[k].t - u) && (k = N);
    }), k;
  }, [a, u]);
  return {
    active: i !== null,
    hours: (i == null ? void 0 : i.hours) ?? 24,
    data: a,
    index: b,
    frame: i ? (a == null ? void 0 : a.frames[b]) ?? null : null,
    cursor: u,
    loading: f,
    error: g,
    open() {
      const _ = xs();
      p(_), s({ hours: 24, end: _ });
    },
    close() {
      v.current = null, s(null), c(null), y(null);
    },
    setRange(_) {
      const k = xs(), C = Math.max(k - _ * 3600, u);
      p(C), s({ hours: _, end: k, at: C });
    },
    seek(_) {
      const k = a == null ? void 0 : a.frames[Math.max(0, Math.min(_, a.frames.length - 1))];
      k && p(k.t);
    },
    goTo(_) {
      if (!i) return;
      const k = Math.min(_, xs()), N = k >= i.end - i.hours * 3600 && k <= i.end ? i.end : Math.min(xs(), k + i.hours * 1800);
      p(k), s({ hours: i.hours, end: N, at: k });
    }
  };
}
const Xc = (e) => String(e).padStart(2, "0"), Fx = (e) => {
  const t = new Date(e * 1e3);
  return `${t.getFullYear()}-${Xc(t.getMonth() + 1)}-${Xc(t.getDate())}T${Xc(t.getHours())}:${Xc(t.getMinutes())}`;
}, mC = (e) => new Date(e * 1e3).toLocaleString("fr-FR", {
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit"
});
function NL({
  timeline: e,
  series: t
}) {
  const { data: r, index: i, frame: s, cursor: a, hours: c } = e, u = zn((b) => b.states), [p, f] = w.useState(null), h = ((r == null ? void 0 : r.frames) ?? []).map((b) => ({
    t: b.t,
    value: t.pick(b) ?? null,
    range: b.ranges[t.key]
  })), g = (s == null ? void 0 : s.t) ?? a, y = s ? t.pick(s) : void 0, v = t.unit || void 0;
  return /* @__PURE__ */ m.jsxs("section", { className: "flex shrink-0 flex-col gap-2 border-t bg-card px-3 py-2", "aria-label": "Historique", children: [
    /* @__PURE__ */ m.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ m.jsx("div", { className: "flex rounded-md border p-0.5", role: "group", "aria-label": "Période", children: EL.map((b) => /* @__PURE__ */ m.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": b.hours === c,
          onClick: () => e.setRange(b.hours),
          className: He("rounded-sm px-2 py-0.5 text-xs", b.hours === c ? "bg-accent font-medium" : "text-muted-foreground"),
          children: b.label
        },
        b.hours
      )) }),
      /* @__PURE__ */ m.jsx(Oe, { variant: "outline", size: "icon-sm", title: "Instant précédent", onClick: () => e.seek(i - 1), children: /* @__PURE__ */ m.jsx(HM, {}) }),
      /* @__PURE__ */ m.jsx(
        Lt,
        {
          type: "datetime-local",
          "aria-label": "Aller à la date et l'heure",
          className: "h-7 w-48 px-2 text-xs",
          value: p ?? Fx(g),
          max: Fx(xs()),
          onChange: (b) => {
            f(b.target.value);
            const _ = new Date(b.target.value).getTime() / 1e3;
            _ > xs() - 400 * 86400 && e.goTo(_);
          },
          onBlur: () => f(null)
        }
      ),
      /* @__PURE__ */ m.jsx(Oe, { variant: "outline", size: "icon-sm", title: "Instant suivant", onClick: () => e.seek(i + 1), children: /* @__PURE__ */ m.jsx(Rw, {}) }),
      /* @__PURE__ */ m.jsxs("span", { className: "min-w-0 truncate text-xs", children: [
        /* @__PURE__ */ m.jsxs("span", { className: "text-muted-foreground", children: [
          t.label,
          " : "
        ] }),
        /* @__PURE__ */ m.jsx("span", { className: "font-mono font-semibold", children: s ? typeof y == "number" ? hC(y, v) : Dn(y) : "…" })
      ] }),
      e.loading && /* @__PURE__ */ m.jsx("span", { className: "text-xs text-muted-foreground", children: "Calcul…" }),
      !!(r != null && r.warnings.length) && /* @__PURE__ */ m.jsx(gi, { label: r.warnings.map((b) => /* @__PURE__ */ m.jsx("div", { children: b }, b)), children: /* @__PURE__ */ m.jsx("span", { className: "text-amber-500", "aria-label": r.warnings.join(". "), children: /* @__PURE__ */ m.jsx(ob, { className: "size-4" }) }) }),
      /* @__PURE__ */ m.jsxs(Oe, { size: "sm", className: "ml-auto h-7", onClick: e.close, children: [
        /* @__PURE__ */ m.jsx(xN, {}),
        " Retour au direct"
      ] })
    ] }),
    e.error ? /* @__PURE__ */ m.jsx("p", { className: "text-xs text-destructive", children: e.error }) : /* @__PURE__ */ m.jsx(CL, { points: h, index: i, onSeek: e.seek, unit: v, label: t.label, formatTime: mC }),
    s && Object.keys(s.states).length > 0 && /* @__PURE__ */ m.jsx("div", { className: "flex max-h-14 flex-wrap gap-1 overflow-y-auto", children: Object.entries(s.states).map(([b, _]) => {
      var k;
      return /* @__PURE__ */ m.jsxs("span", { title: b, className: "rounded-sm border px-1.5 py-0.5 text-xs", children: [
        /* @__PURE__ */ m.jsxs("span", { className: "text-muted-foreground", children: [
          ((k = u[b]) == null ? void 0 : k.attributes.friendly_name) ?? b,
          " "
        ] }),
        /* @__PURE__ */ m.jsx("span", { className: "font-mono font-medium", children: cl(_.state, _.unit ?? void 0) })
      ] }, b);
    }) })
  ] });
}
const PL = 5;
function jL(e) {
  const [t, r] = w.useState(null), i = w.useRef(!1), s = w.useRef();
  return w.useEffect(() => () => {
    var u;
    return (u = s.current) == null ? void 0 : u.call(s);
  }, []), { ghost: t, start: (u, p) => {
    var y;
    if (p.button !== 0) return;
    (y = s.current) == null || y.call(s), i.current = !1, p.pointerType === "mouse" && p.preventDefault();
    const f = (v) => {
      !i.current && Math.hypot(v.clientX - p.clientX, v.clientY - p.clientY) < PL || (i.current = !0, r({ def: u, x: v.clientX, y: v.clientY }));
    }, h = () => {
      window.removeEventListener("pointermove", f), window.removeEventListener("pointerup", g), window.removeEventListener("pointercancel", h), r(null);
    }, g = (v) => {
      h(), i.current && e(u.type, v.clientX, v.clientY);
    };
    window.addEventListener("pointermove", f), window.addEventListener("pointerup", g), window.addEventListener("pointercancel", h), s.current = h;
  }, wasDragged: (u) => u > 0 && i.current };
}
const RL = (e, t) => `${e.label} ${e.description} ${e.type}`.toLowerCase().includes(t.toLowerCase());
function IL({
  info: e,
  nodes: t,
  onAdd: r,
  onDrop: i,
  className: s
}) {
  const [a, c] = w.useState(""), u = jL(i);
  return /* @__PURE__ */ m.jsxs("aside", { className: He("flex w-52 shrink-0 flex-col border-r bg-background", s), children: [
    /* @__PURE__ */ m.jsxs("div", { className: "relative border-b p-2", children: [
      /* @__PURE__ */ m.jsx(Ah, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
      /* @__PURE__ */ m.jsx(Lt, { className: "h-8 pl-8 text-xs", placeholder: "Chercher un nœud…", value: a, onChange: (p) => c(p.target.value) })
    ] }),
    /* @__PURE__ */ m.jsx("div", { className: "flex-1 overflow-y-auto p-2", children: e.catalog.categories.map((p) => {
      const f = t.filter((h) => h.category === p.id && RL(h, a));
      return f.length ? /* @__PURE__ */ m.jsxs("div", { className: "mb-3", children: [
        /* @__PURE__ */ m.jsx("div", { className: "px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: p.label }),
        f.map((h) => /* @__PURE__ */ m.jsx(gi, { label: h.description, children: /* @__PURE__ */ m.jsxs(
          "button",
          {
            type: "button",
            onPointerDown: (g) => u.start(h, g),
            onClick: (g) => !u.wasDragged(g.detail) && r(h.type),
            className: "flex w-full cursor-grab touch-pan-y select-none items-center gap-2 rounded-md px-2 py-1 text-left text-[13px] hover:bg-accent",
            children: [
              /* @__PURE__ */ m.jsx(Nu, { type: h.type, category: h.category }),
              /* @__PURE__ */ m.jsx("span", { className: "truncate", children: h.label })
            ]
          }
        ) }, h.type))
      ] }, p.id) : null;
    }) }),
    u.ghost && /* @__PURE__ */ m.jsxs(
      "div",
      {
        className: "pointer-events-none fixed z-50 flex items-center gap-2 rounded-md border bg-popover px-2 py-1.5 text-[13px] shadow-lg",
        style: { left: u.ghost.x + 8, top: u.ghost.y + 8 },
        children: [
          /* @__PURE__ */ m.jsx(Nu, { type: u.ghost.def.type, category: u.ghost.def.category }),
          u.ghost.def.label
        ]
      }
    )
  ] });
}
function TL({
  open: e,
  onClose: t,
  info: r,
  nodes: i,
  onAdd: s
}) {
  return /* @__PURE__ */ m.jsx(wl, { open: e, onOpenChange: (a) => !a && t(), title: "Ajouter un nœud", children: /* @__PURE__ */ m.jsxs(
    ZS,
    {
      className: "-mx-2 rounded-md border",
      filter: (a, c, u) => `${a} ${u == null ? void 0 : u.join(" ")}`.toLowerCase().includes(c.toLowerCase()) ? 1 : 0,
      children: [
        /* @__PURE__ */ m.jsx(JS, { autoFocus: !0, placeholder: "Addition, intégrale, comparer…" }),
        /* @__PURE__ */ m.jsxs(eC, { className: "max-h-[50vh]", children: [
          /* @__PURE__ */ m.jsx(tC, { children: "Aucun nœud" }),
          r.catalog.categories.map((a) => {
            const c = i.filter((u) => u.category === a.id);
            return c.length ? /* @__PURE__ */ m.jsx(q8, { heading: a.label, children: c.map((u) => /* @__PURE__ */ m.jsxs(
              Mh,
              {
                value: u.type,
                keywords: [u.label, u.description, a.label],
                onSelect: () => s(u.type),
                children: [
                  /* @__PURE__ */ m.jsx(Nu, { type: u.type, category: u.category }),
                  /* @__PURE__ */ m.jsx("span", { className: "shrink-0", children: u.label }),
                  /* @__PURE__ */ m.jsx("span", { className: "truncate text-xs text-muted-foreground", children: u.description })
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
function DL(e) {
  const [t, r, i] = tm(e), { deleteElements: s } = Ao(), [a, c] = w.useState(!1), u = w.useRef();
  w.useEffect(() => () => clearTimeout(u.current), []);
  const p = () => {
    clearTimeout(u.current), c(!0);
  }, f = () => {
    u.current = setTimeout(() => c(!1), 400);
  };
  return /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
    /* @__PURE__ */ m.jsx("g", { onMouseEnter: p, onMouseLeave: f, children: /* @__PURE__ */ m.jsx(
      ll,
      {
        id: e.id,
        path: t,
        interactionWidth: 24,
        style: { ...e.style, ...(a || e.selected) && { strokeWidth: 3.5 } }
      }
    ) }),
    (a || e.selected) && /* @__PURE__ */ m.jsx(II, { children: /* @__PURE__ */ m.jsx(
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
        children: /* @__PURE__ */ m.jsx(kr, { className: "size-3.5" })
      }
    ) })
  ] });
}
const Ph = "hanode:drop-entity", zL = 5;
function AL() {
  const [e, t] = w.useState(null), r = w.useRef(!1), i = w.useRef();
  return w.useEffect(() => () => {
    var c;
    return (c = i.current) == null ? void 0 : c.call(i);
  }, []), { ghost: e, start: (c, u, p) => {
    var y;
    if (p.button !== 0) return;
    (y = i.current) == null || y.call(i), r.current = !1;
    const f = (v) => {
      !r.current && Math.hypot(v.clientX - p.clientX, v.clientY - p.clientY) < zL || (r.current = !0, t({ label: u, x: v.clientX, y: v.clientY }));
    }, h = () => {
      window.removeEventListener("pointermove", f), window.removeEventListener("pointerup", g), window.removeEventListener("pointercancel", h), t(null);
    }, g = (v) => {
      h(), r.current && window.dispatchEvent(new CustomEvent(Ph, { detail: { entityId: c, x: v.clientX, y: v.clientY } }));
    };
    window.addEventListener("pointermove", f), window.addEventListener("pointerup", g), window.addEventListener("pointercancel", h), i.current = h;
  }, wasDragged: () => r.current };
}
const OL = 80, LL = 24, $L = 64;
function FL(e, t) {
  if (!e.length) return {};
  const r = new Map(e.map((h) => [h.id, h])), i = new Map(e.map((h) => [h.id, []])), s = new Map(e.map((h) => [h.id, []]));
  for (const h of t)
    !r.has(h.source) || !r.has(h.target) || (i.get(h.target).push(h), s.get(h.source).push(h));
  const a = /* @__PURE__ */ new Set(), c = [];
  for (const h of [...e].sort((g, y) => g.y - y.y || g.x - y.x)) {
    if (a.has(h.id)) continue;
    const g = [], y = [h.id];
    for (a.add(h.id); y.length; ) {
      const v = y.pop();
      g.push(r.get(v));
      for (const b of [...i.get(v).map((_) => _.source), ...s.get(v).map((_) => _.target)])
        a.has(b) || (a.add(b), y.push(b));
    }
    c.push(g);
  }
  c.sort((h, g) => +(h.length === 1) - +(g.length === 1));
  const u = Math.min(...e.map((h) => h.x));
  let p = Math.min(...e.map((h) => h.y));
  const f = {};
  for (const h of c) {
    const g = /* @__PURE__ */ new Map(), y = (N) => (g.has(N) || g.set(N, Math.max(0, ...i.get(N).map((E) => y(E.source) + 1))), g.get(N));
    h.forEach((N) => y(N.id));
    for (const N of [...h].sort((E, M) => g.get(M.id) - g.get(E.id))) {
      const E = s.get(N.id).map((M) => g.get(M.target));
      E.length && g.set(N.id, Math.min(...E) - 1);
    }
    const v = Array.from({ length: Math.max(...g.values()) + 1 }, () => []);
    h.forEach((N) => v[g.get(N.id)].push(N));
    const b = /* @__PURE__ */ new Map();
    for (let N = v.length - 1; N >= 0; N--) {
      const E = (M) => {
        const z = s.get(M.id).map((j) => b.get(j.target) * 1e4 + (r.get(j.target).ports[j.targetHandle] ?? 0));
        return z.length ? Math.min(...z) : 1e9 + M.y;
      };
      v[N].sort((M, z) => E(M) - E(z)), v[N].forEach((M, z) => b.set(M.id, z));
    }
    let _ = u, k = p;
    const C = {};
    for (const N of v) {
      let E = p;
      for (const M of N) {
        const z = i.get(M.id).map((A) => C[A.source] + (r.get(A.source).ports[A.sourceHandle] ?? 0) - (M.ports[A.targetHandle] ?? 0)), j = Math.max(E, z.length ? z.reduce((A, L) => A + L) / z.length : E);
        C[M.id] = j, f[M.id] = { x: Math.round(_), y: Math.round(j) }, E = j + M.height + LL, k = Math.max(k, j + M.height);
      }
      _ += Math.max(0, ...N.map((M) => M.width)) + OL;
    }
    p = k + $L;
  }
  return f;
}
const Hx = { width: 260, height: 140 };
function HL({ id: e, data: t, selected: r }) {
  const { duplicate: i } = w.useContext(eg), { updateNodeData: s, deleteElements: a } = Ao();
  return /* @__PURE__ */ m.jsxs(
    "div",
    {
      className: He(
        "group flex h-full w-full flex-col rounded-lg border border-amber-500/50 bg-amber-500/10 text-foreground shadow-sm",
        r && "border-amber-500 ring-2 ring-amber-500/30"
      ),
      children: [
        /* @__PURE__ */ m.jsx(dT, { isVisible: r, minWidth: 160, minHeight: 80, color: "#f59e0b" }),
        /* @__PURE__ */ m.jsxs("div", { className: "flex h-7 shrink-0 items-center gap-1.5 pl-2 pr-1 text-[11px] font-medium text-muted-foreground", children: [
          /* @__PURE__ */ m.jsx(Oh, { className: "size-3.5 text-amber-500" }),
          /* @__PURE__ */ m.jsx("span", { className: "flex-1", children: "Commentaire" }),
          /* @__PURE__ */ m.jsxs("span", { className: He("flex opacity-0 transition-opacity group-hover:opacity-100", r && "opacity-100"), children: [
            /* @__PURE__ */ m.jsx(Oe, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Dupliquer", onClick: () => i(e), children: /* @__PURE__ */ m.jsx(zh, {}) }),
            /* @__PURE__ */ m.jsx(Oe, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Supprimer", onClick: () => a({ nodes: [{ id: e }] }), children: /* @__PURE__ */ m.jsx(kr, {}) })
          ] })
        ] }),
        /* @__PURE__ */ m.jsx(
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
const VL = w.memo(HL), BL = {
  running: { label: "En cours", icon: uN, color: "text-sky-500", spin: !0 },
  ok: { label: "Terminée", icon: Aw, color: "text-emerald-500" },
  error: { label: "Échec", icon: WM, color: "text-destructive" },
  skipped: { label: "Ignorée", icon: UM, color: "text-muted-foreground" },
  interrupted: { label: "Interrompue", icon: jN, color: "text-amber-500" }
};
function WL({ open: e, onClose: t, automationId: r, name: i }) {
  const [s, a] = w.useState(null), [c, u] = w.useState(null), p = w.useCallback(async () => {
    if (r)
      try {
        a(await In({ type: "hanode/automations/journal", automation_id: r })), u(null);
      } catch (f) {
        u(qn(f));
      }
  }, [r]);
  return w.useEffect(() => {
    if (!e) return;
    p();
    const f = setInterval(p, 3e3);
    return () => clearInterval(f);
  }, [e, p]), /* @__PURE__ */ m.jsx(wl, { side: !0, open: e, onOpenChange: (f) => !f && t(), title: "Journal", description: `${i} · les 20 dernières exécutions, perdues au redémarrage.`, children: /* @__PURE__ */ m.jsxs("div", { className: "flex flex-col gap-2", children: [
    c && /* @__PURE__ */ m.jsx("p", { className: "text-sm text-destructive", children: c }),
    s && !s.length && /* @__PURE__ */ m.jsx("p", { className: "rounded-md border border-dashed p-4 text-center text-sm text-muted-foreground", children: "Aucune exécution pour l'instant. Le bouton ▶ d'un déclencheur permet d'en lancer une pour tester." }),
    s == null ? void 0 : s.map((f, h) => {
      const { label: g, icon: y, color: v, spin: b } = BL[f.status];
      return /* @__PURE__ */ m.jsxs("div", { className: "flex flex-col gap-1.5 rounded-md border p-3", children: [
        /* @__PURE__ */ m.jsxs("div", { className: "flex items-start gap-2", children: [
          /* @__PURE__ */ m.jsx(y, { className: He("mt-0.5 size-4 shrink-0", v, b && "animate-spin") }),
          /* @__PURE__ */ m.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ m.jsx("div", { className: "text-sm font-medium", children: f.trigger }),
            /* @__PURE__ */ m.jsxs("div", { className: "text-xs text-muted-foreground", title: tx(f.t), children: [
              g,
              " · ",
              hm(f.t),
              " · ",
              tx(f.t)
            ] })
          ] })
        ] }),
        f.steps.length > 0 && /* @__PURE__ */ m.jsx("ol", { className: "ml-6 list-decimal text-xs text-muted-foreground", children: f.steps.map((_, k) => /* @__PURE__ */ m.jsx("li", { children: _ }, k)) }),
        f.steps.length === 0 && f.status === "ok" && /* @__PURE__ */ m.jsx("p", { className: "ml-6 text-xs text-muted-foreground", children: "Aucune action n'est reliée à ce déclencheur." }),
        f.error && /* @__PURE__ */ m.jsx("p", { className: "ml-6 text-xs text-destructive", children: f.error })
      ] }, `${f.t}-${h}`);
    }),
    /* @__PURE__ */ m.jsxs(Oe, { variant: "outline", size: "sm", className: "self-start", onClick: p, children: [
      /* @__PURE__ */ m.jsx(R1, {}),
      " Actualiser"
    ] })
  ] }) });
}
const Vx = [
  { value: "single", label: "Une seule exécution à la fois", help: "Un déclenchement qui arrive pendant une exécution est ignoré." },
  { value: "restart", label: "Relancer", help: "Un nouveau déclenchement interrompt l'exécution en cours et repart de zéro." },
  { value: "parallel", label: "En parallèle", help: "Les exécutions se chevauchent sans s'attendre." }
], UL = ["W", "kW", "Wh", "kWh", "V", "A", "°C", "°F", "%", "lx", "ppm", "hPa", "m", "km", "km/h", "L", "m³", "€", "ms", "s", "min", "h", "d"];
function YL({
  open: e,
  onClose: t,
  flow: r,
  info: i,
  onChange: s
}) {
  const { platform: a, options: c } = r, u = a === "automation", p = Vx.find((v) => v.value === (r.mode ?? "single")), f = (v) => s({ options: { ...c, ...v } }), h = i.device_classes[a], g = (v) => [{ value: "", label: "Aucune" }, ...v.map((b) => ({ value: b, label: b }))], y = a === "sensor" || a === "number";
  return /* @__PURE__ */ m.jsxs(
    wl,
    {
      side: !0,
      open: e,
      onOpenChange: (v) => !v && t(),
      title: u ? "Réglages de l'automatisation" : "Réglages de l'entité",
      description: `${dm(a).label} · enregistrez pour appliquer.`,
      children: [
        /* @__PURE__ */ m.jsx(Kt, { label: "Nom", children: /* @__PURE__ */ m.jsx(Lt, { value: r.name, onChange: (v) => s({ name: v.target.value }) }) }),
        u && /* @__PURE__ */ m.jsx(Kt, { label: "Si elle se déclenche pendant qu'elle s'exécute", help: p.help, children: /* @__PURE__ */ m.jsx(fi, { value: p.value, onChange: (v) => s({ mode: v }), options: Vx }) }),
        !u && /* @__PURE__ */ m.jsx(Kt, { label: "Icône", help: "Nom Material Design, ex. mdi:flash", children: /* @__PURE__ */ m.jsx(Lt, { value: c.icon ?? "", placeholder: "mdi:…", onChange: (v) => f({ icon: v.target.value }) }) }),
        h && /* @__PURE__ */ m.jsx(Kt, { label: "Classe d'appareil", children: /* @__PURE__ */ m.jsx(fi, { value: c.device_class ?? "", onChange: (v) => f({ device_class: v || null }), options: g(h) }) }),
        y && /* @__PURE__ */ m.jsxs(Kt, { label: "Unité", children: [
          /* @__PURE__ */ m.jsx(Lt, { list: "hanode-units", value: c.unit_of_measurement ?? "", onChange: (v) => f({ unit_of_measurement: v.target.value }) }),
          /* @__PURE__ */ m.jsx("datalist", { id: "hanode-units", children: UL.map((v) => /* @__PURE__ */ m.jsx("option", { value: v }, v)) })
        ] }),
        a === "sensor" && /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
          /* @__PURE__ */ m.jsx(Kt, { label: "Classe d'état", help: "« measurement » ou « total » activent les statistiques long terme.", children: /* @__PURE__ */ m.jsx(fi, { value: c.state_class ?? "", onChange: (v) => f({ state_class: v || null }), options: g(i.state_classes) }) }),
          /* @__PURE__ */ m.jsx(Kt, { label: "Décimales affichées", children: /* @__PURE__ */ m.jsx($r, { value: c.precision, onChange: (v) => f({ precision: v === null ? null : Math.max(0, Math.min(10, Math.round(v))) }) }) })
        ] }),
        a === "number" && /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
          /* @__PURE__ */ m.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
            /* @__PURE__ */ m.jsx(Kt, { label: "Minimum", children: /* @__PURE__ */ m.jsx($r, { value: c.min, placeholder: "0", onChange: (v) => f({ min: v }) }) }),
            /* @__PURE__ */ m.jsx(Kt, { label: "Maximum", children: /* @__PURE__ */ m.jsx($r, { value: c.max, placeholder: "100", onChange: (v) => f({ max: v }) }) }),
            /* @__PURE__ */ m.jsx(Kt, { label: "Pas", children: /* @__PURE__ */ m.jsx($r, { value: c.step, placeholder: "1", onChange: (v) => f({ step: v }) }) })
          ] }),
          /* @__PURE__ */ m.jsx(Kt, { label: "Affichage", children: /* @__PURE__ */ m.jsx(
            fi,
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
        a === "select" && /* @__PURE__ */ m.jsx(Kt, { label: "Options", help: "Une option par ligne.", children: /* @__PURE__ */ m.jsx(
          KS,
          {
            className: "min-h-32",
            value: (c.options ?? []).join(`
`),
            onChange: (v) => f({ options: v.target.value.split(`
`) })
          }
        ) }),
        a === "text" && /* @__PURE__ */ m.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
          /* @__PURE__ */ m.jsx(Kt, { label: "Longueur min.", children: /* @__PURE__ */ m.jsx($r, { value: c.min_length, placeholder: "0", onChange: (v) => f({ min_length: v }) }) }),
          /* @__PURE__ */ m.jsx(Kt, { label: "Longueur max.", children: /* @__PURE__ */ m.jsx($r, { value: c.max_length, placeholder: "255", onChange: (v) => f({ max_length: v }) }) })
        ] }),
        !u && /* @__PURE__ */ m.jsx(Kt, { label: "Intervalle de recalcul (s)", help: "Pour les nœuds liés au temps (intégrale, fenêtre glissante…).", children: /* @__PURE__ */ m.jsx($r, { value: c.update_interval, placeholder: "10", onChange: (v) => f({ update_interval: v }) }) }),
        /* @__PURE__ */ m.jsx(Oe, { className: "mt-auto", onClick: t, children: "Fermer" })
      ]
    }
  );
}
const GL = { hanode: xL, comment: VL }, jh = (e, t = {}) => e === "comment" ? { type: "comment", width: t.width ?? Hx.width, height: t.height ?? Hx.height } : { type: "hanode" }, XL = { removable: DL }, qc = (e) => e.nodes.map((t) => ({
  id: t.id,
  ...jh(t.type, t.config),
  position: t.position,
  data: { type: t.type, config: t.config }
})), Bx = (e, t) => ({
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
}), tg = (e) => JSON.stringify([e.name, e.options, e.graph, e.mode ?? null]);
function qL(e) {
  const t = new Set(Object.values(e ?? {}).map((r) => r.unit));
  return t.size === 1 ? [...t][0] ?? void 0 : void 0;
}
function KL(e, t) {
  if (!e || !t) return e;
  const r = (i) => Object.fromEntries(Object.entries(i ?? {}).filter(([s]) => s.startsWith(t)).map(([s, a]) => [s.slice(t.length), a]));
  return { ...e, outputs: r(e.outputs), errors: r(e.errors), runtime_errors: r(e.runtime_errors ?? {}), result: null };
}
let Fp = null;
function QL(e, t, r, i) {
  var a, c;
  const s = t.find((u) => u.id === r);
  return ((c = (a = e[(s == null ? void 0 : s.data.type) ?? ""]) == null ? void 0 : a.outputs.find((u) => u.id === i)) == null ? void 0 : c.type) ?? "any";
}
function ZL(e) {
  var no, lr;
  const { info: t, flow: r, dirty: i, saving: s, onChange: a, onSave: c, narrow: u } = e, p = w.useMemo(() => Object.fromEntries(t.catalog.nodes.map((se) => [se.type, se])), [t]), [f, h] = w.useState([]), g = f.length > 0, y = w.useMemo(
    () => t.catalog.nodes.filter(
      (se) => (!se.platforms || se.platforms.includes(r.platform)) && // Dans un sous-bloc : que des valeurs, avec entrées et sorties ; à la racine, pas de prises.
      (g ? se.type !== "output" && ![...se.inputs, ...se.outputs].some((he) => he.kind === "exec") : se.type !== "sub_input" && se.type !== "sub_output")
    ),
    [t, r.platform, g]
  ), [v, b, _] = DI(qc(r.graph)), [k, C, N] = zI(r.graph.edges), { screenToFlowPosition: E, getInternalNode: M, fitView: z } = Ao(), j = w.useRef(null), [A, L] = w.useState(!1), [V, X] = w.useState(!1), [Y, J] = w.useState(!1), U = r.platform === "automation", [R, H] = w.useState(null), [F, W] = w.useState(null), [D, $] = w.useState(null), O = w.useMemo(() => Bx(v, k), [v, k]), T = w.useMemo(() => oC(rC(r.graph, f, O)), [r.graph, f, O]), I = JSON.stringify(T), Q = w.useRef(T);
  Q.current = T;
  const ne = w.useRef(f);
  ne.current = f, w.useEffect(() => {
    I !== JSON.stringify(r.graph) && a({ ...r, graph: T });
  }, [I]);
  const te = (se, he) => {
    const we = Yc(se, he) ?? { nodes: [], edges: [] };
    h(he), b(qc(we)), C(we.edges), setTimeout(() => z({ maxZoom: 1, padding: 0.2 }), 50);
  }, ee = w.useCallback((se) => te(Q.current, [...ne.current, se]), []), ue = f.map((se, he) => {
    var we, be;
    return ((be = (we = Yc(T, f.slice(0, he))) == null ? void 0 : we.nodes.find((Te) => Te.id === se)) == null ? void 0 : be.config.name) || "Sous-bloc";
  }), q = w.useRef(r);
  q.current = { ...r, graph: T };
  const ie = w.useCallback(async () => {
    const { id: se, platform: he, options: we, graph: be } = q.current;
    try {
      W(await In({ type: "hanode/preview", flow: { id: se ?? null, platform: he, options: we, graph: be } })), $(null);
    } catch (Te) {
      W(null), $(qn(Te));
    }
  }, []), K = JSON.stringify([sC(T), r.options, e.sharedVersion]);
  w.useEffect(() => {
    const se = setTimeout(ie, 200);
    return () => clearTimeout(se);
  }, [K]), w.useEffect(() => {
    const se = setInterval(() => document.visibilityState === "visible" && ie(), 2e3);
    return () => clearInterval(se);
  }, []);
  const ce = ML(() => q.current, K, e.sharedVersion), ae = ce.frame, fe = f.map((se) => `${se}/`).join(""), le = w.useMemo(
    () => KL(ce.active ? ae && { ...ae, action_error: null } : F, fe),
    [ce.active, ae, F, fe]
  ), ye = v.find((se) => se.selected && se.data.type !== "output"), Pe = (no = p[(ye == null ? void 0 : ye.data.type) ?? ""]) == null ? void 0 : no.outputs.find((se) => se.kind === "value"), Ie = ye && Pe ? {
    label: `${p[ye.data.type].label} (${Pe.label.toLowerCase()})`,
    key: `${fe}${ye.id}.${Pe.id}`,
    // Seule la lecture d'une entité a une unité connue.
    unit: ye.data.type === "entity" ? ((lr = ae == null ? void 0 : ae.states[ye.data.config.entity_id]) == null ? void 0 : lr.unit) ?? void 0 : void 0,
    pick: (se) => {
      var he;
      return (he = se.outputs[fe + ye.id]) == null ? void 0 : he[Pe.id];
    }
  } : {
    label: "Résultat",
    key: "result",
    // À défaut d'unité réglée, celle commune à toutes les entrées.
    unit: r.options.unit_of_measurement || qL(ae == null ? void 0 : ae.states),
    pick: (se) => {
      var he;
      return (he = se.result) == null ? void 0 : he.value;
    }
  }, Ze = w.useRef({ past: [], future: [], current: I }), [, qe] = w.useState(0);
  w.useEffect(() => {
    const se = setTimeout(() => {
      const he = Ze.current;
      he.current !== I && (he.past = [...he.past.slice(-99), he.current], he.future = [], he.current = I, qe((we) => we + 1));
    }, 350);
    return () => clearTimeout(se);
  }, [I]);
  const rt = w.useCallback((se) => {
    const he = Ze.current, be = (se === "undo" ? he.past : he.future).pop();
    if (be === void 0) return;
    (se === "undo" ? he.future : he.past).push(he.current), he.current = be;
    const Te = JSON.parse(be);
    let $e = ne.current;
    for (; $e.length && !Yc(Te, $e); ) $e = $e.slice(0, -1);
    const _t = Yc(Te, $e);
    h($e), b(qc(_t)), C(_t.edges), qe(($t) => $t + 1);
  }, []), et = () => {
    const se = j.current.getBoundingClientRect();
    return E({ x: se.x + se.width / 2, y: se.y + se.height / 2 });
  }, pt = (se, he, we, be) => {
    var It, nn, Hn, Er;
    const Te = p[se];
    if (se === "output" && v.some((St) => St.data.type === "output")) return;
    se === "subflow" && !(be != null && be.graph) && (be = {
      ...be,
      graph: {
        nodes: [
          { id: wt(), type: "sub_input", position: { x: 0, y: 40 }, config: { name: "Entrée" } },
          { id: wt(), type: "sub_output", position: { x: 520, y: 40 }, config: { name: "Sortie" } }
        ],
        edges: []
      }
    });
    const $e = he ?? et(), _t = he ? 0 : v.length % 6 * 24, $t = {
      id: wt(),
      ...jh(se),
      position: { x: $e.x - (he ? 0 : 128) + _t, y: $e.y - (he ? 20 : 80) + _t },
      data: { type: se, config: { ...fC(Te), ...be } },
      selected: !0
    };
    if (b((St) => [...St.map((Le) => ({ ...Le, selected: !1 })), $t]), !we) return;
    const ht = v.find((St) => St.id === we.node), Ft = we.handle === "exec" || ((nn = (It = p[(ht == null ? void 0 : ht.data.type) ?? ""]) == null ? void 0 : It.outputs.find((St) => St.id === we.handle)) == null ? void 0 : nn.kind) === "exec", Ut = we.side === "source" ? ((Hn = Te.inputs.find((St) => St.kind === "exec" === Ft)) == null ? void 0 : Hn.id) ?? (!Ft && Te.variadic ? "in0" : void 0) : (Er = Te.outputs.find((St) => St.kind === "exec" === Ft)) == null ? void 0 : Er.id;
    Ut && en(
      we.side === "source" ? { source: we.node, sourceHandle: we.handle, target: $t.id, targetHandle: Ut } : { source: $t.id, sourceHandle: Ut, target: we.node, targetHandle: we.handle },
      Ft
    );
  }, dn = (se, he) => {
    var we, be, Te;
    return ((Te = (be = p[((we = v.find(($e) => $e.id === se)) == null ? void 0 : we.data.type) ?? ""]) == null ? void 0 : be.outputs.find(($e) => $e.id === he)) == null ? void 0 : Te.kind) === "exec";
  }, en = (se, he = dn(se.source, se.sourceHandle)) => C(
    (we) => L2(
      { ...se, id: wt() },
      // Une entrée de valeur n'accepte qu'un lien : le nouveau remplace l'ancien.
      he ? we : we.filter((be) => !(be.target === se.target && be.targetHandle === se.targetHandle))
    )
  ), Wt = (se) => {
    var Ft, Ut;
    const { source: he, target: we, sourceHandle: be, targetHandle: Te } = se;
    if (!he || !we || !be || !Te || he === we) return !1;
    const $e = p[((Ft = v.find((It) => It.id === we)) == null ? void 0 : Ft.data.type) ?? ""], _t = ((Ut = $e == null ? void 0 : $e.inputs.find((It) => It.id === Te)) == null ? void 0 : Ut.kind) === "exec";
    if (!!dn(he, be) !== _t) return !1;
    const $t = [we], ht = /* @__PURE__ */ new Set();
    for (; $t.length; ) {
      const It = $t.pop();
      if (It === he) return !1;
      ht.has(It) || (ht.add(It), k.filter((nn) => nn.source === It).forEach((nn) => $t.push(nn.target)));
    }
    return !0;
  }, vt = w.useRef(null), Qt = (se, he) => {
    vt.current && (vt.current.done = !0), C((we) => we.filter((be) => be.id !== se.id)), en(he);
  }, tn = (se, he) => {
    vt.current && !vt.current.done && C((we) => we.filter((be) => be.id !== he.id)), vt.current = null;
  }, Zr = (se, he) => {
    if (vt.current || he.isValid || he.toNode || !he.fromNode || !he.fromHandle) return;
    const we = "changedTouches" in se ? se.changedTouches[0] : se;
    H({
      position: E({ x: we.clientX, y: we.clientY }),
      from: { node: he.fromNode.id, handle: he.fromHandle.id, side: he.fromHandle.type }
    });
  }, fn = (se) => {
    const he = O.nodes.filter((be) => se.includes(be.id) && be.type !== "output"), we = new Set(he.map((be) => be.id));
    return structuredClone({ nodes: he, edges: O.edges.filter((be) => we.has(be.source) && we.has(be.target)) });
  }, Ln = (se) => {
    const he = se.nodes.filter((Te) => y.some(($e) => $e.type === Te.type)), we = new Map(he.map((Te) => [Te.id, wt()])), be = he.map((Te) => ({
      ...structuredClone(Te),
      id: we.get(Te.id),
      position: { x: Te.position.x + 32, y: Te.position.y + 32 }
    }));
    b((Te) => [
      ...Te.map(($e) => ({ ...$e, selected: !1 })),
      ...qc({ nodes: be }).map(($e) => ({ ...$e, selected: !0 }))
    ]), C((Te) => [
      ...Te,
      ...se.edges.filter(($e) => we.has($e.source) && we.has($e.target)).map(($e) => ({ ...$e, id: wt(), source: we.get($e.source), target: we.get($e.target) }))
    ]);
  }, Ys = () => {
    const se = v.filter((we) => we.data.type !== "comment").map((we) => {
      const be = M(we.id), Te = be == null ? void 0 : be.internals.handleBounds, $e = [...(Te == null ? void 0 : Te.source) ?? [], ...(Te == null ? void 0 : Te.target) ?? []];
      return {
        id: we.id,
        ...we.position,
        width: (be == null ? void 0 : be.measured.width) ?? 256,
        height: (be == null ? void 0 : be.measured.height) ?? 150,
        ports: Object.fromEntries($e.map((_t) => [_t.id, _t.y]))
      };
    }), he = FL(se, O.edges);
    b((we) => we.map((be) => ({ ...be, position: he[be.id] ?? be.position }))), setTimeout(() => z({ maxZoom: 1, padding: 0.2, duration: 300 }), 50);
  }, Ho = () => v.filter((se) => se.selected).map((se) => se.id), Vo = w.useRef(() => {
  });
  Vo.current = (se) => {
    const he = se.ctrlKey || se.metaKey, we = se.key.toLowerCase();
    if (he && we === "s") {
      se.preventDefault(), i && c();
      return;
    }
    const be = se.target;
    if (!be.closest("input, textarea, select, [role=dialog], [role=menu], [role=listbox]")) {
      if (he && we === "z") rt(se.shiftKey ? "redo" : "undo");
      else if (he && we === "y") rt("redo");
      else if (he && we === "c") Fp = fn(Ho());
      else if (he && we === "v" && Fp) Ln(Fp);
      else if (he && we === "d") Ln(fn(Ho()));
      else if (se.key === "Tab" && be === document.body) H({});
      else return;
      se.preventDefault();
    }
  }, w.useEffect(() => {
    const se = (he) => Vo.current(he);
    return window.addEventListener("keydown", se), () => window.removeEventListener("keydown", se);
  }, []);
  const Gs = (se, he, we) => {
    var Te;
    if (!((Te = j.current) != null && Te.contains(document.elementFromPoint(he, we)))) return;
    const be = E({ x: he, y: we });
    pt(se, { x: be.x - 128, y: be.y - 20 });
  };
  w.useEffect(() => {
    const se = (he) => {
      var _t;
      const { entityId: we, x: be, y: Te } = he.detail;
      if (we === r.entity_id || !((_t = j.current) != null && _t.contains(document.elementFromPoint(be, Te)))) return;
      const $e = E({ x: be, y: Te });
      pt("entity", { x: $e.x - 128, y: $e.y - 20 }, void 0, { entity_id: we });
    };
    return window.addEventListener(Ph, se), () => window.removeEventListener(Ph, se);
  });
  const pn = v.filter((se) => se.selected), Bo = pn.length > 0 && pn.every(
    (se) => {
      var he, we;
      return se.data.type !== "output" && se.data.type !== "sub_input" && se.data.type !== "sub_output" && !(((he = p[se.data.type]) == null ? void 0 : he.inputs) ?? []).concat(((we = p[se.data.type]) == null ? void 0 : we.outputs) ?? []).some((be) => be.kind === "exec");
    }
  ), Wo = () => {
    var St;
    const se = new Set(pn.map((Le) => Le.id)), he = Bx(pn, []), we = Math.min(...pn.map((Le) => Le.position.x)), be = Math.max(...pn.map((Le) => Le.position.x + (Le.width ?? 256))), Te = Math.min(...pn.map((Le) => Le.position.y)), $e = (Le) => {
      var Ke;
      return ((Ke = v.find((Xe) => Xe.id === Le)) == null ? void 0 : Ke.data.type) ?? "";
    }, _t = (Le, Ke) => {
      var Cn, dt, Yo;
      const Xe = (Cn = /^in(\d+)$/.exec(Ke)) == null ? void 0 : Cn[1];
      return ((Yo = (dt = p[$e(Le)]) == null ? void 0 : dt.inputs.find((ro) => ro.id === Ke)) == null ? void 0 : Yo.label) || (Xe ? String.fromCharCode(65 + Number(Xe)) : Ke);
    }, $t = [], ht = k.filter((Le) => se.has(Le.source) && se.has(Le.target)), Ft = /* @__PURE__ */ new Map(), Ut = /* @__PURE__ */ new Map(), It = [], nn = [];
    for (const Le of k) {
      const Ke = se.has(Le.source), Xe = se.has(Le.target);
      if (!Ke && Xe) {
        const Cn = `${Le.source}|${Le.sourceHandle}`;
        let dt = Ft.get(Cn);
        dt || (dt = wt(), Ft.set(Cn, dt), $t.push({ id: dt, type: "sub_input", position: { x: we - 320, y: Te + (Ft.size - 1) * 100 }, config: { name: _t(Le.target, Le.targetHandle) } }), It.push({ id: dt, source: Le.source, sourceHandle: Le.sourceHandle })), ht.push({ id: wt(), source: dt, sourceHandle: "value", target: Le.target, targetHandle: Le.targetHandle });
      } else if (Ke && !Xe) {
        const Cn = `${Le.source}|${Le.sourceHandle}`;
        let dt = Ut.get(Cn);
        dt || (dt = wt(), Ut.set(Cn, dt), $t.push({ id: dt, type: "sub_output", position: { x: be + 120, y: Te + (Ut.size - 1) * 100 }, config: { name: ((St = p[$e(Le.source)]) == null ? void 0 : St.label) ?? "Sortie" } }), ht.push({ id: wt(), source: Le.source, sourceHandle: Le.sourceHandle, target: dt, targetHandle: "value" })), nn.push({ id: dt, target: Le.target, targetHandle: Le.targetHandle });
      }
    }
    const Hn = wt(), Er = {
      id: Hn,
      ...jh("subflow"),
      position: { x: Math.round(we), y: Math.round(Te) },
      data: { type: "subflow", config: { name: "Sous-bloc", graph: { nodes: [...he.nodes, ...$t], edges: ht } } },
      selected: !0
    };
    b((Le) => [...Le.filter((Ke) => !se.has(Ke.id)).map((Ke) => ({ ...Ke, selected: !1 })), Er]), C((Le) => [
      ...Le.filter((Ke) => !se.has(Ke.source) && !se.has(Ke.target)),
      ...It.map((Ke) => ({ id: wt(), source: Ke.source, sourceHandle: Ke.sourceHandle, target: Hn, targetHandle: Ke.id })),
      ...nn.map((Ke) => ({ id: wt(), source: Hn, sourceHandle: Ke.id, target: Ke.target, targetHandle: Ke.targetHandle }))
    ]);
  }, Jr = w.useCallback((se) => Ln(fn([se])), [I]), eo = r.platform === "sensor" || r.platform === "number" ? r.options.unit_of_measurement : null, $n = U && !!r.id && !i, ir = w.useMemo(
    () => ({
      defs: p,
      preview: le,
      duplicate: Jr,
      unit: eo,
      shared: e.shared,
      setShared: e.onShared,
      run: U ? { available: $n, trigger: e.onRun } : void 0,
      open: ee
    }),
    [p, le, Jr, eo, e.shared, U, $n, ee]
  ), Di = w.useMemo(
    () => k.map((se) => {
      const he = QL(p, v, se.source, se.sourceHandle);
      return { ...se, type: "removable", animated: he === "exec", style: { stroke: Dk[he] } };
    }),
    [k, p, v.map((se) => se.id).join()]
  ), zi = zn((se) => {
    var he;
    return !!((he = se.themes) != null && he.darkMode);
  }), to = zn((se) => r.entity_id ? se.states[r.entity_id] : void 0), Ai = dm(r.platform).icon, Uo = w.useRef(null), [Fn, sr] = w.useState(null), ar = D ?? (F == null ? void 0 : F.action_error);
  return /* @__PURE__ */ m.jsx(eg.Provider, { value: ir, children: /* @__PURE__ */ m.jsxs(lC.Provider, { value: ce.active ? (ae == null ? void 0 : ae.states) ?? {} : null, children: [
    /* @__PURE__ */ m.jsxs("div", { className: "flex h-full min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ m.jsxs("header", { className: "flex h-14 shrink-0 items-center gap-2 border-b px-2 sm:px-3", children: [
        u && /* @__PURE__ */ m.jsx(Oe, { variant: "ghost", size: "icon", onClick: e.onMenu, title: "Menu Home Assistant", children: /* @__PURE__ */ m.jsx(p1, {}) }),
        /* @__PURE__ */ m.jsx(Oe, { variant: "ghost", size: "icon", onClick: e.onToggleList, title: U ? "Liste des automatisations" : "Liste des entités", children: /* @__PURE__ */ m.jsx(hN, {}) }),
        /* @__PURE__ */ m.jsx(Ai, { className: "hidden size-4 shrink-0 text-muted-foreground sm:block" }),
        /* @__PURE__ */ m.jsx(
          Lt,
          {
            className: "h-8 w-32 min-w-0 shrink border-transparent px-2 text-base font-semibold shadow-none hover:border-input sm:w-64",
            value: r.name,
            onChange: (se) => a({ ...r, name: se.target.value })
          }
        ),
        /* @__PURE__ */ m.jsx("div", { className: "hidden min-w-0 items-center gap-2 lg:flex", children: U ? r.id ? /* @__PURE__ */ m.jsx("span", { className: "truncate text-sm text-muted-foreground", children: r.enabled === !1 ? "Désactivée" : r.last_triggered ? `Dernière exécution ${hm(r.last_triggered)}` : "Aucune exécution" }) : /* @__PURE__ */ m.jsx(La, { children: "brouillon" }) : r.entity_id ? /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
          /* @__PURE__ */ m.jsx(La, { className: "truncate font-mono", children: r.entity_id }),
          /* @__PURE__ */ m.jsx("span", { className: "truncate text-sm text-muted-foreground", children: to ? cl(to.state, to.attributes.unit_of_measurement) : "désactivée" })
        ] }) : /* @__PURE__ */ m.jsx(La, { children: "brouillon" }) }),
        /* @__PURE__ */ m.jsxs("div", { className: "ml-auto flex items-center gap-1", children: [
          /* @__PURE__ */ m.jsx(gi, { label: "Annuler (Ctrl+Z)", children: /* @__PURE__ */ m.jsx(Oe, { variant: "ghost", size: "icon", className: "hidden sm:inline-flex", disabled: !Ze.current.past.length, onClick: () => rt("undo"), children: /* @__PURE__ */ m.jsx(BN, {}) }) }),
          /* @__PURE__ */ m.jsx(gi, { label: "Rétablir (Ctrl+Y)", children: /* @__PURE__ */ m.jsx(Oe, { variant: "ghost", size: "icon", className: "hidden sm:inline-flex", disabled: !Ze.current.future.length, onClick: () => rt("redo"), children: /* @__PURE__ */ m.jsx(wN, {}) }) }),
          U && r.id && /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
            /* @__PURE__ */ m.jsx(gi, { label: r.enabled === !1 ? "Activer l'automatisation" : "Désactiver l'automatisation", children: /* @__PURE__ */ m.jsx("span", { className: "mr-1 flex items-center", children: /* @__PURE__ */ m.jsx(QS, { "aria-label": "Activée", checked: r.enabled !== !1, onCheckedChange: e.onEnable }) }) }),
            /* @__PURE__ */ m.jsxs(Oe, { variant: "outline", size: "sm", onClick: () => X(!0), children: [
              /* @__PURE__ */ m.jsx(SN, {}),
              /* @__PURE__ */ m.jsx("span", { className: "hidden md:inline", children: "Journal" })
            ] })
          ] }),
          /* @__PURE__ */ m.jsxs(Oe, { variant: "outline", size: "sm", onClick: () => L(!0), children: [
            /* @__PURE__ */ m.jsx(CN, {}),
            /* @__PURE__ */ m.jsx("span", { className: "hidden md:inline", children: "Réglages" })
          ] }),
          /* @__PURE__ */ m.jsxs(K8, { children: [
            /* @__PURE__ */ m.jsx(Q8, { asChild: !0, children: /* @__PURE__ */ m.jsx(Oe, { variant: "ghost", size: "icon", children: /* @__PURE__ */ m.jsx(QM, {}) }) }),
            /* @__PURE__ */ m.jsxs(Z8, { children: [
              /* @__PURE__ */ m.jsxs(ja, { onSelect: e.onDuplicate, children: [
                /* @__PURE__ */ m.jsx(zh, {}),
                " ",
                U ? "Dupliquer l'automatisation" : "Dupliquer l'entité"
              ] }),
              /* @__PURE__ */ m.jsxs(ja, { onSelect: () => uD(r.name, { name: r.name, platform: r.platform, options: r.options, mode: r.mode, graph: T }), children: [
                /* @__PURE__ */ m.jsx(KM, {}),
                " Exporter en JSON"
              ] }),
              /* @__PURE__ */ m.jsxs(ja, { onSelect: () => {
                var se;
                return (se = Uo.current) == null ? void 0 : se.click();
              }, children: [
                /* @__PURE__ */ m.jsx(WN, {}),
                " Importer un JSON"
              ] }),
              !U && /* @__PURE__ */ m.jsxs(ja, { disabled: !r.id, onSelect: () => sr("reset"), children: [
                /* @__PURE__ */ m.jsx(R1, {}),
                " Vider la mémoire"
              ] }),
              /* @__PURE__ */ m.jsxs(ja, { className: "text-destructive", onSelect: () => sr("delete"), children: [
                /* @__PURE__ */ m.jsx(FN, {}),
                " Supprimer"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ m.jsxs(Oe, { size: "sm", disabled: !i || s, onClick: c, title: "Ctrl+S", children: [
            /* @__PURE__ */ m.jsx(kN, {}),
            /* @__PURE__ */ m.jsx("span", { className: "hidden sm:inline", children: s ? "Enregistrement…" : r.id ? "Enregistrer" : "Créer" })
          ] })
        ] }),
        /* @__PURE__ */ m.jsx(
          "input",
          {
            ref: Uo,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            onChange: async (se) => {
              var we;
              const he = (we = se.target.files) == null ? void 0 : we[0];
              se.target.value = "", he && e.onImport(await he.text());
            }
          }
        )
      ] }),
      /* @__PURE__ */ m.jsxs("div", { className: "flex min-h-0 flex-1", children: [
        /* @__PURE__ */ m.jsx(IL, { info: t, nodes: y, onAdd: (se) => pt(se), onDrop: Gs, className: He("hidden md:flex", Y && "flex") }),
        /* @__PURE__ */ m.jsxs("div", { ref: j, className: "relative min-w-0 flex-1", children: [
          /* @__PURE__ */ m.jsxs(
            jI,
            {
              nodes: v,
              edges: Di,
              nodeTypes: GL,
              onNodesChange: _,
              onEdgesChange: N,
              onConnect: (se) => en(se),
              onConnectEnd: Zr,
              edgeTypes: XL,
              onReconnect: Qt,
              reconnectRadius: 22,
              onReconnectStart: () => vt.current = { done: !1 },
              onReconnectEnd: tn,
              isValidConnection: Wt,
              fitView: !0,
              fitViewOptions: { maxZoom: 1, padding: 0.2 },
              deleteKeyCode: ["Backspace", "Delete"],
              colorMode: zi ? "dark" : "light",
              minZoom: 0.2,
              maxZoom: 1.75,
              children: [
                /* @__PURE__ */ m.jsx(FI, { variant: Vr.Dots, gap: 20, size: 1.5, color: "hsl(var(--dot))" }),
                /* @__PURE__ */ m.jsx(GI, { showInteractive: !1 }),
                !u && !ce.active && /* @__PURE__ */ m.jsx(aT, { pannable: !0, zoomable: !0, nodeColor: (se) => {
                  var he;
                  return fm[(he = p[se.data.type]) == null ? void 0 : he.category] ?? "#888";
                } })
              ]
            }
          ),
          /* @__PURE__ */ m.jsxs("div", { className: "absolute left-3 top-3 flex flex-wrap gap-2", children: [
            g && /* @__PURE__ */ m.jsxs("div", { className: "flex items-center gap-1 rounded-md border bg-card px-1 text-sm shadow-sm", children: [
              /* @__PURE__ */ m.jsxs(Oe, { variant: "ghost", size: "sm", title: "Remonter d'un niveau", onClick: () => te(T, f.slice(0, -1)), children: [
                /* @__PURE__ */ m.jsx(bM, {}),
                " Retour"
              ] }),
              /* @__PURE__ */ m.jsx("button", { type: "button", className: "rounded px-1 text-muted-foreground hover:text-foreground", onClick: () => te(T, []), children: U ? "Automatisation" : "Entité" }),
              ue.map((se, he) => /* @__PURE__ */ m.jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ m.jsx(Rw, { className: "size-3.5 text-muted-foreground" }),
                /* @__PURE__ */ m.jsx(
                  "button",
                  {
                    type: "button",
                    className: He("max-w-40 truncate rounded px-1", he === ue.length - 1 ? "font-medium" : "text-muted-foreground hover:text-foreground"),
                    onClick: () => te(T, f.slice(0, he + 1)),
                    children: se
                  }
                )
              ] }, he))
            ] }),
            /* @__PURE__ */ m.jsxs(Oe, { variant: "outline", size: "sm", onClick: () => H({}), children: [
              /* @__PURE__ */ m.jsx(ji, {}),
              " Nœud"
            ] }),
            /* @__PURE__ */ m.jsx(Oe, { variant: "outline", size: "sm", className: "md:hidden", onClick: () => J((se) => !se), children: "Palette" }),
            /* @__PURE__ */ m.jsxs(
              Oe,
              {
                variant: ce.active ? "default" : "outline",
                size: "sm",
                "aria-pressed": ce.active,
                onClick: ce.active ? ce.close : ce.open,
                children: [
                  /* @__PURE__ */ m.jsx(P1, {}),
                  " ",
                  /* @__PURE__ */ m.jsx("span", { className: "hidden sm:inline", children: "Historique" })
                ]
              }
            ),
            /* @__PURE__ */ m.jsxs(Oe, { variant: "outline", size: "sm", title: "Ranger les nœuds automatiquement", onClick: Ys, children: [
              /* @__PURE__ */ m.jsx(iN, {}),
              " ",
              /* @__PURE__ */ m.jsx("span", { className: "hidden sm:inline", children: "Ranger" })
            ] }),
            /* @__PURE__ */ m.jsxs(Oe, { variant: "outline", size: "sm", disabled: !Bo, title: "Regrouper les nœuds sélectionnés en un sous-bloc", onClick: Wo, children: [
              /* @__PURE__ */ m.jsx(dw, {}),
              " ",
              /* @__PURE__ */ m.jsx("span", { className: "hidden sm:inline", children: "Regrouper" })
            ] })
          ] }),
          ce.active && /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
            /* @__PURE__ */ m.jsx("div", { className: "pointer-events-none absolute inset-0 border-2 border-amber-500" }),
            /* @__PURE__ */ m.jsxs("div", { className: "pointer-events-none absolute right-3 top-14 rounded-md sm:top-3 bg-amber-500 px-2 py-1 text-xs font-medium text-black", children: [
              "Passé · ",
              mC((ae == null ? void 0 : ae.t) ?? ce.cursor)
            ] })
          ] }),
          ar && /* @__PURE__ */ m.jsx("div", { className: "absolute bottom-3 left-1/2 max-w-[80%] -translate-x-1/2 rounded-md border border-destructive bg-card px-3 py-2 text-xs text-destructive shadow-md", children: ar })
        ] })
      ] }),
      ce.active && /* @__PURE__ */ m.jsx(NL, { timeline: ce, series: Ie })
    ] }),
    /* @__PURE__ */ m.jsx(
      TL,
      {
        open: R !== null,
        onClose: () => H(null),
        info: t,
        nodes: y,
        onAdd: (se) => {
          pt(se, R == null ? void 0 : R.position, R == null ? void 0 : R.from), H(null);
        }
      }
    ),
    /* @__PURE__ */ m.jsx(WL, { open: V, onClose: () => X(!1), automationId: r.id, name: r.name }),
    /* @__PURE__ */ m.jsx(YL, { open: A, onClose: () => L(!1), flow: r, info: t, onChange: (se) => a({ ...r, graph: T, ...se }) }),
    /* @__PURE__ */ m.jsx(
      wl,
      {
        open: Fn !== null,
        onOpenChange: (se) => !se && sr(null),
        title: Fn === "delete" ? `Supprimer « ${r.name} » ?` : "Vider la mémoire ?",
        description: Fn === "delete" ? U ? "L'automatisation et son graphe seront définitivement supprimés." : "L'entité et son graphe seront définitivement supprimés." : "Intégrales, compteurs et valeurs mémorisées repartiront de zéro.",
        children: /* @__PURE__ */ m.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ m.jsx(Oe, { variant: "outline", onClick: () => sr(null), children: "Annuler" }),
          /* @__PURE__ */ m.jsx(
            Oe,
            {
              variant: "destructive",
              onClick: () => {
                (Fn === "delete" ? e.onDelete : e.onReset)(), sr(null);
              },
              children: Fn === "delete" ? "Supprimer" : "Vider"
            }
          )
        ] })
      }
    )
  ] }) });
}
function JL(e) {
  return /* @__PURE__ */ m.jsx(dk, { children: /* @__PURE__ */ m.jsx(ZL, { ...e }) });
}
const ws = (e, t, r, i) => ({ id: e, type: t, position: { x: r, y: i }, config: {} }), Rh = (e, t, r, i) => ({
  id: wt(),
  source: e,
  sourceHandle: t,
  target: r,
  targetHandle: i
});
function e$(e) {
  const t = ws("output", "output", 420, 80), r = (a, c) => {
    const u = ws(wt(), a, 40, c), p = ws(wt(), "call_service", 420, c);
    return { nodes: [u, p], edges: [Rh(u.id, "exec", p.id, "exec")] };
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
      const a = ws(wt(), "entity", 40, 80);
      return { nodes: [a, t], edges: [Rh(a.id, "value", "output", "value")] };
    }
  }
}
function t$() {
  const e = ws(wt(), "when_state", 40, 80), t = ws(wt(), "call_service", 460, 80);
  return { nodes: [e, t], edges: [Rh(e.id, "exec", t.id, "exec")] };
}
const n$ = [
  { id: "entities", label: "Entités" },
  { id: "automations", label: "Automatisations" }
], gC = (e) => e.platform === "automation", bs = (e) => gC(e) ? "automations" : "entities", r$ = (e) => ({ key: e.id, flow: e, saved: tg(e) }), Ih = (e) => e.saved !== tg(e.flow);
function o$({
  tab: e,
  open: t,
  onClose: r,
  onCreate: i
}) {
  return /* @__PURE__ */ m.jsx(
    wl,
    {
      open: t,
      onOpenChange: (s) => !s && r(),
      title: e === "automations" ? "Nouvelle automatisation" : "Nouvelle entité",
      description: e === "automations" ? "Des déclencheurs, des conditions et des actions, dans un graphe." : "Chaque entité possède son propre graphe.",
      children: /* @__PURE__ */ m.jsx(i$, { automation: e === "automations", onCreate: i })
    }
  );
}
function i$({ automation: e, onCreate: t }) {
  const [r, i] = w.useState(""), [s, a] = w.useState("sensor");
  return /* @__PURE__ */ m.jsxs(
    "form",
    {
      className: "flex flex-col gap-4",
      onSubmit: (c) => {
        c.preventDefault(), r.trim() && t(r.trim(), e ? "automation" : s);
      },
      children: [
        /* @__PURE__ */ m.jsx(Kt, { label: "Nom", children: /* @__PURE__ */ m.jsx(
          Lt,
          {
            autoFocus: !0,
            value: r,
            onChange: (c) => i(c.target.value),
            placeholder: e ? "Chauffe-eau au soleil" : "Puissance totale"
          }
        ) }),
        !e && /* @__PURE__ */ m.jsx("div", { className: "grid grid-cols-1 gap-2 sm:grid-cols-2", children: Object.keys(zs).map((c) => {
          const { label: u, description: p, icon: f } = zs[c];
          return /* @__PURE__ */ m.jsxs(
            "button",
            {
              type: "button",
              onClick: () => a(c),
              className: He(
                "flex items-start gap-3 rounded-lg border p-3 text-left transition-colors hover:bg-accent",
                s === c && "border-primary ring-1 ring-primary"
              ),
              children: [
                /* @__PURE__ */ m.jsx(f, { className: "mt-0.5 size-4 shrink-0" }),
                /* @__PURE__ */ m.jsxs("span", { className: "flex flex-col gap-0.5", children: [
                  /* @__PURE__ */ m.jsx("span", { className: "text-sm font-medium", children: u }),
                  /* @__PURE__ */ m.jsx("span", { className: "text-xs text-muted-foreground", children: p })
                ] })
              ]
            },
            c
          );
        }) }),
        /* @__PURE__ */ m.jsx(Oe, { type: "submit", disabled: !r.trim(), children: "Continuer" })
      ]
    }
  );
}
function s$({ tab: e, onTab: t, drafts: r }) {
  return /* @__PURE__ */ m.jsx("div", { role: "tablist", className: "grid grid-cols-2 gap-1 border-b p-2", children: n$.map(({ id: i, label: s }) => {
    const a = r.filter((c) => bs(c.flow) === i).length;
    return /* @__PURE__ */ m.jsxs(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": e === i,
        onClick: () => t(i),
        className: He(
          "flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium transition-colors",
          e === i ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-accent/50"
        ),
        children: [
          s,
          /* @__PURE__ */ m.jsx("span", { className: "text-[11px] font-normal text-muted-foreground", children: a })
        ]
      },
      i
    );
  }) });
}
function a$({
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
  const [f, h] = w.useState(""), g = AL(), y = zn((_) => _.states), v = r.filter((_) => bs(_.flow) === e).filter((_) => `${_.flow.name} ${_.flow.entity_id ?? ""}`.toLowerCase().includes(f.toLowerCase())).sort((_, k) => _.flow.name.localeCompare(k.flow.name)), b = (_, k, C) => {
    const N = k;
    return /* @__PURE__ */ m.jsxs(
      "button",
      {
        type: "button",
        onPointerDown: (E) => _.flow.entity_id && g.start(_.flow.entity_id, _.flow.name, E),
        onClick: () => !g.wasDragged() && s(_.key),
        className: He(
          "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-accent",
          _.key === i && "bg-accent font-medium"
        ),
        children: [
          /* @__PURE__ */ m.jsx(N, { className: "size-4 shrink-0 text-muted-foreground" }),
          /* @__PURE__ */ m.jsx("span", { className: "min-w-0 flex-1 truncate", children: _.flow.name }),
          _.flow.id ? Ih(_) ? /* @__PURE__ */ m.jsx("span", { className: "size-2 shrink-0 rounded-full bg-amber-500", title: "Modifications non enregistrées" }) : C : /* @__PURE__ */ m.jsx(La, { children: "brouillon" })
        ]
      },
      _.key
    );
  };
  return /* @__PURE__ */ m.jsxs("nav", { className: He("flex w-72 shrink-0 flex-col border-r bg-card", c), children: [
    g.ghost && /* @__PURE__ */ m.jsxs(
      "div",
      {
        className: "pointer-events-none fixed z-50 flex items-center gap-2 rounded-md border bg-popover px-2 py-1.5 text-[13px] shadow-lg",
        style: { left: g.ghost.x + 8, top: g.ghost.y + 8 },
        children: [
          /* @__PURE__ */ m.jsx(ju, { className: "size-4 text-muted-foreground" }),
          g.ghost.label
        ]
      }
    ),
    /* @__PURE__ */ m.jsxs("div", { className: "flex h-14 shrink-0 items-center gap-2 border-b px-3", children: [
      u && /* @__PURE__ */ m.jsx(Oe, { variant: "ghost", size: "icon", onClick: p, title: "Menu Home Assistant", children: /* @__PURE__ */ m.jsx(p1, {}) }),
      /* @__PURE__ */ m.jsx(fb, { className: "size-5" }),
      /* @__PURE__ */ m.jsx("span", { className: "font-semibold", children: "HANode" }),
      /* @__PURE__ */ m.jsxs(Oe, { size: "sm", className: "ml-auto", onClick: a, children: [
        /* @__PURE__ */ m.jsx(ji, {}),
        " ",
        e === "automations" ? "Automatisation" : "Entité"
      ] })
    ] }),
    /* @__PURE__ */ m.jsx(s$, { tab: e, onTab: t, drafts: r }),
    /* @__PURE__ */ m.jsxs("div", { className: "relative p-2", children: [
      /* @__PURE__ */ m.jsx(Ah, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
      /* @__PURE__ */ m.jsx(Lt, { className: "h-8 pl-8 text-xs", placeholder: "Filtrer…", value: f, onChange: (_) => h(_.target.value) })
    ] }),
    /* @__PURE__ */ m.jsxs("div", { className: "flex-1 overflow-y-auto px-2 pb-2", children: [
      e === "automations" ? v.map(
        (_) => b(
          _,
          Tk.icon,
          _.flow.enabled === !1 ? /* @__PURE__ */ m.jsx(La, { children: "désactivée" }) : _.flow.last_triggered && /* @__PURE__ */ m.jsx("span", { className: "max-w-28 truncate text-xs text-muted-foreground", children: hm(_.flow.last_triggered) })
        )
      ) : Object.keys(zs).map((_) => {
        const k = v.filter((E) => E.flow.platform === _);
        if (!k.length) return null;
        const { label: C, icon: N } = zs[_];
        return /* @__PURE__ */ m.jsxs("div", { className: "mb-3", children: [
          /* @__PURE__ */ m.jsx("div", { className: "px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: C }),
          k.map((E) => {
            const M = E.flow.entity_id ? y[E.flow.entity_id] : void 0;
            return b(
              E,
              N,
              _ !== "button" && /* @__PURE__ */ m.jsx("span", { className: "max-w-28 truncate text-xs text-muted-foreground", children: M ? cl(M.state, M.attributes.unit_of_measurement) : "" })
            );
          })
        ] }, _);
      }),
      !v.length && /* @__PURE__ */ m.jsx("p", { className: "px-2 py-4 text-center text-xs text-muted-foreground", children: e === "automations" ? "Aucune automatisation pour l'instant." : "Aucune entité pour l'instant." })
    ] })
  ] });
}
function l$({ narrow: e, onMenu: t }) {
  const [r, i] = w.useState(null), [s, a] = w.useState({}), [c, u] = w.useState(0), p = w.useRef({}), [f, h] = w.useState([]), [g, y] = w.useState("entities"), [v, b] = w.useState({ entities: null, automations: null }), _ = v[g], [k, C] = w.useState(!1), [N, E] = w.useState(!1), [M, z] = w.useState(!0), [j, A] = w.useState(null), [L, V] = w.useState(null), [X, Y] = w.useState(0), J = w.useRef(), U = zn((K) => {
    var ce;
    return !!((ce = K.themes) != null && ce.darkMode);
  }), R = (K, ce = !1) => {
    V({ text: K, error: ce }), clearTimeout(J.current), J.current = setTimeout(() => V(null), ce ? 7e3 : 3e3);
  };
  w.useEffect(() => {
    document.documentElement.classList.toggle("dark", U);
  }, [U]), w.useEffect(() => {
    (async () => {
      var K, ce;
      try {
        const [ae, fe, le] = await Promise.all([
          In({ type: "hanode/info" }),
          In({ type: "hanode/flows/list" }),
          In({ type: "hanode/automations/list" })
        ]);
        i(ae), a(ae.shared), h([...fe, ...le].map(r$)), b({ entities: ((K = fe[0]) == null ? void 0 : K.id) ?? null, automations: ((ce = le[0]) == null ? void 0 : ce.id) ?? null }), !fe.length && le.length && y("automations");
      } catch (ae) {
        A(qn(ae));
      }
    })();
  }, []);
  const H = f.some(Ih);
  w.useEffect(() => {
    if (!H) return;
    const K = (ce) => ce.preventDefault();
    return window.addEventListener("beforeunload", K), () => window.removeEventListener("beforeunload", K);
  }, [H]);
  const F = (K, ce, ae) => {
    var le;
    a((ye) => ({ ...ye, [K]: { ...ye[K], [ce]: ae } }));
    const fe = (le = p.current)[K] ?? (le[K] = { values: {} });
    fe.values[ce] = ae, clearTimeout(fe.timer), fe.timer = setTimeout(async () => {
      const ye = fe.values;
      fe.values = {};
      try {
        await In({ type: "hanode/settings/save", group: K, values: ye }), u((Pe) => Pe + 1);
      } catch (Pe) {
        R(qn(Pe), !0);
      }
    }, 400);
  }, W = (K, ce = g) => b((ae) => ({ ...ae, [ce]: K })), D = f.find((K) => K.key === _ && bs(K.flow) === g) ?? null, $ = (K) => {
    const ce = `draft-${wt()}`;
    h((ae) => [...ae, { key: ce, flow: K, saved: null }]), y(bs(K)), W(ce, bs(K)), e && z(!1);
  }, O = (K, ce) => {
    $(ce === "automation" ? { name: K, platform: ce, options: {}, mode: "single", graph: t$() } : { name: K, platform: ce, options: ce === "select" ? { options: ["Option 1", "Option 2"] } : {}, graph: e$(ce) }), C(!1);
  }, T = (K, ce) => h((ae) => ae.map((fe) => fe.key === K ? { ...fe, flow: ce } : fe)), I = async (K) => {
    E(!0);
    const { id: ce, name: ae, platform: fe, options: le, graph: ye, mode: Pe } = K.flow, Ie = fe === "automation", Ze = le.options ? { ...le, options: le.options.map((qe) => qe.trim()).filter(Boolean) } : le;
    try {
      const qe = await In(
        Ie ? { type: "hanode/automations/save", automation: { id: ce ?? null, name: ae, mode: Pe, graph: ye } } : { type: "hanode/flows/save", flow: { id: ce ?? null, name: ae, platform: fe, options: Ze, graph: ye } }
      );
      h(
        (rt) => rt.map((et) => {
          if (et.key !== K.key) return et;
          const pt = { ...et.flow, id: qe.id, entity_id: qe.entity_id, enabled: qe.enabled, name: et.flow.name.trim() };
          return { key: et.key, flow: pt, saved: tg({ ...K.flow, name: K.flow.name.trim() }) };
        })
      ), R(
        Ie ? ce ? "Automatisation mise à jour" : "Automatisation créée" : ce ? "Entité mise à jour" : `Entité créée : ${qe.entity_id ?? qe.name}`
      );
    } catch (qe) {
      R(qn(qe), !0);
    } finally {
      E(!1);
    }
  }, Q = async (K) => {
    var ae;
    const ce = gC(K.flow);
    try {
      K.flow.id && await In(
        ce ? { type: "hanode/automations/delete", automation_id: K.flow.id } : { type: "hanode/flows/delete", flow_id: K.flow.id }
      );
      const fe = f.filter((le) => le.key !== K.key);
      h(fe), W(((ae = fe.find((le) => bs(le.flow) === g)) == null ? void 0 : ae.key) ?? null), R(ce ? "Automatisation supprimée" : "Entité supprimée");
    } catch (fe) {
      R(qn(fe), !0);
    }
  }, ne = async (K, ce) => {
    try {
      const ae = await In({ type: "hanode/automations/enable", automation_id: K.flow.id, enabled: ce });
      h((fe) => fe.map((le) => le.key === K.key ? { ...le, flow: { ...le.flow, enabled: ae.enabled } } : le)), R(ae.enabled ? "Automatisation activée" : "Automatisation désactivée");
    } catch (ae) {
      R(qn(ae), !0);
    }
  }, te = async (K, ce) => {
    try {
      const ae = await In({ type: "hanode/automations/run", automation_id: K.flow.id, node_id: ce });
      ae.status === "error" || ae.status === "skipped" ? R(ae.error ?? "Non exécutée", ae.status === "error") : ae.status === "running" ? R("Exécution en cours… voir le journal") : R(ae.steps.length ? `Exécutée : ${ae.steps.join(" → ")}` : "Exécutée : aucune action n'est reliée à ce déclencheur"), h((fe) => fe.map((le) => le.key === K.key ? { ...le, flow: { ...le.flow, last_triggered: ae.t } } : le));
    } catch (ae) {
      R(qn(ae), !0);
    }
  }, ee = (K, ce) => {
    var ae, fe;
    try {
      const le = JSON.parse(String(ce));
      if (!Array.isArray((ae = le == null ? void 0 : le.graph) == null ? void 0 : ae.nodes) || !Array.isArray((fe = le == null ? void 0 : le.graph) == null ? void 0 : fe.edges)) throw new Error("graphe manquant");
      le.platform !== K.flow.platform ? $({
        name: le.name ?? "Import",
        platform: le.platform in zs || le.platform === "automation" ? le.platform : "sensor",
        options: le.options ?? {},
        mode: le.platform === "automation" ? le.mode ?? "single" : void 0,
        graph: le.graph
      }) : (T(K.key, { ...K.flow, options: le.options ?? {}, mode: le.mode ?? K.flow.mode, graph: le.graph }), Y((ye) => ye + 1)), R("Graphe importé : vérifiez puis enregistrez");
    } catch (le) {
      R(`Fichier invalide : ${qn(le)}`, !0);
    }
  };
  if (j) return /* @__PURE__ */ m.jsxs("div", { className: "p-6 text-destructive", children: [
    "Impossible de charger HANode : ",
    j
  ] });
  if (!r) return /* @__PURE__ */ m.jsx("div", { className: "flex h-full items-center justify-center text-muted-foreground", children: "Chargement…" });
  const ue = M || !D, q = g === "automations", ie = q ? dm("automation").icon : fb;
  return /* @__PURE__ */ m.jsxs(J8, { delayDuration: 400, children: [
    /* @__PURE__ */ m.jsxs("div", { className: "flex h-full", children: [
      ue && /* @__PURE__ */ m.jsx(
        a$,
        {
          className: He(e && "w-full"),
          tab: g,
          onTab: y,
          drafts: f,
          selected: _,
          narrow: e,
          onMenu: t,
          onSelect: (K) => {
            W(K), e && z(!1);
          },
          onCreate: () => C(!0)
        }
      ),
      e && ue ? null : D ? /* @__PURE__ */ m.jsx(
        JL,
        {
          info: r,
          shared: s,
          sharedVersion: c,
          onShared: F,
          flow: D.flow,
          dirty: Ih(D),
          saving: N,
          narrow: e,
          onMenu: t,
          onToggleList: () => z((K) => !K),
          onChange: (K) => T(D.key, K),
          onSave: () => I(D),
          onDelete: () => Q(D),
          onEnable: (K) => ne(D, K),
          onRun: (K) => te(D, K),
          onDuplicate: () => {
            const { name: K, platform: ce, options: ae, graph: fe, mode: le } = D.flow;
            $(structuredClone({ name: `${K} (copie)`, platform: ce, options: ae, graph: fe, mode: le }));
          },
          onImport: (K) => ee(D, K),
          onReset: async () => {
            try {
              await In({ type: "hanode/flows/reset", flow_id: D.flow.id }), R("Mémoire vidée");
            } catch (K) {
              R(qn(K), !0);
            }
          }
        },
        `${D.key}-${X}`
      ) : /* @__PURE__ */ m.jsxs("main", { className: "flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center", children: [
        /* @__PURE__ */ m.jsx(ie, { className: "size-10 text-muted-foreground" }),
        /* @__PURE__ */ m.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ m.jsx("h1", { className: "text-lg font-semibold", children: q ? "Créez votre première automatisation" : "Créez votre première entité" }),
          /* @__PURE__ */ m.jsx("p", { className: "max-w-sm text-sm text-muted-foreground", children: q ? "Choisissez ce qui la déclenche (un changement, une heure, une condition), ajoutez des conditions, puis enchaînez des actions." : "Reliez des entités à des calculs, de la logique ou des actions, et publiez le résultat dans Home Assistant." })
        ] }),
        /* @__PURE__ */ m.jsxs(Oe, { onClick: () => C(!0), children: [
          /* @__PURE__ */ m.jsx(ji, {}),
          " ",
          q ? "Nouvelle automatisation" : "Nouvelle entité"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ m.jsx(o$, { tab: g, open: k, onClose: () => C(!1), onCreate: O }),
    L && /* @__PURE__ */ m.jsx(
      "div",
      {
        role: "status",
        className: He(
          "fixed bottom-4 right-4 z-50 max-w-sm rounded-lg border bg-popover px-4 py-3 text-sm shadow-lg",
          L.error && "border-destructive text-destructive"
        ),
        children: L.text
      }
    )
  ] });
}
const c$ = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}:root{--background: 0 0% 100%;--foreground: 240 10% 3.9%;--card: 0 0% 100%;--card-foreground: 240 10% 3.9%;--popover: 0 0% 100%;--popover-foreground: 240 10% 3.9%;--primary: 240 5.9% 10%;--primary-foreground: 0 0% 98%;--secondary: 240 4.8% 95.9%;--secondary-foreground: 240 5.9% 10%;--muted: 240 4.8% 95.9%;--muted-foreground: 240 3.8% 46.1%;--accent: 240 4.8% 95.9%;--accent-foreground: 240 5.9% 10%;--destructive: 0 72% 51%;--destructive-foreground: 0 0% 98%;--border: 240 5.9% 90%;--input: 240 5.9% 90%;--ring: 240 5% 64.9%;--canvas: 240 5% 97.5%;--dot: 240 5% 82%;color-scheme:light}.dark{--background: 240 10% 3.9%;--foreground: 0 0% 98%;--card: 240 8% 7.5%;--card-foreground: 0 0% 98%;--popover: 240 8% 7.5%;--popover-foreground: 0 0% 98%;--primary: 0 0% 98%;--primary-foreground: 240 5.9% 10%;--secondary: 240 3.7% 15.9%;--secondary-foreground: 0 0% 98%;--muted: 240 3.7% 15.9%;--muted-foreground: 240 5% 64.9%;--accent: 240 3.7% 15.9%;--accent-foreground: 0 0% 98%;--destructive: 0 70% 55%;--destructive-foreground: 0 0% 98%;--border: 240 3.7% 17%;--input: 240 3.7% 19%;--ring: 240 4.9% 50%;--canvas: 240 10% 3.9%;--dot: 240 4% 22%;color-scheme:dark}*{--tw-border-opacity: 1;border-color:hsl(var(--border) / var(--tw-border-opacity, 1))}html,body{margin:0;height:100%;overflow:hidden}body{--tw-bg-opacity: 1;background-color:hsl(var(--background) / var(--tw-bg-opacity, 1));--tw-text-opacity: 1;color:hsl(var(--foreground) / var(--tw-text-opacity, 1));-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:14px}hanode-panel{display:block;height:100vh;height:100dvh}input::-webkit-outer-spin-button,input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-thumb{background:hsl(var(--border));border-radius:8px;border:2px solid transparent;background-clip:content-box}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.pointer-events-auto{pointer-events:auto}.visible{visibility:visible}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{top:0;right:0;bottom:0;left:0}.inset-y-0{top:0;bottom:0}.bottom-3{bottom:12px}.bottom-4{bottom:16px}.left-1\\/2{left:50%}.left-3{left:12px}.left-4{left:16px}.right-0{right:0}.right-2{right:8px}.right-3{right:12px}.right-4{right:16px}.top-1{top:4px}.top-1\\/2{top:50%}.top-14{top:56px}.top-3{top:12px}.top-4{top:16px}.z-50{z-index:50}.-mx-2{margin-left:-8px;margin-right:-8px}.-mx-3{margin-left:-12px;margin-right:-12px}.mx-3{margin-left:12px;margin-right:12px}.mb-3{margin-bottom:12px}.ml-6{margin-left:24px}.ml-auto{margin-left:auto}.mr-1{margin-right:4px}.mr-auto{margin-right:auto}.mt-0\\.5{margin-top:2px}.mt-1{margin-top:4px}.mt-auto{margin-top:auto}.\\!block{display:block!important}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.size-1\\.5{width:6px;height:6px}.size-10{width:40px;height:40px}.size-2{width:8px;height:8px}.size-3\\.5{width:14px;height:14px}.size-4{width:16px;height:16px}.size-5{width:20px;height:20px}.size-6{width:24px;height:24px}.size-7{width:28px;height:28px}.size-9{width:36px;height:36px}.h-10{height:40px}.h-14{height:56px}.h-5{height:20px}.h-7{height:28px}.h-8{height:32px}.h-9{height:36px}.h-auto{height:auto}.h-full{height:100%}.max-h-14{max-height:56px}.max-h-72{max-height:288px}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[90vh\\]{max-height:90vh}.min-h-0{min-height:0px}.min-h-16{min-height:64px}.min-h-20{min-height:80px}.min-h-32{min-height:128px}.min-h-5{min-height:20px}.min-h-7{min-height:28px}.min-h-9{min-height:36px}.w-24{width:96px}.w-28{width:112px}.w-32{width:128px}.w-48{width:192px}.w-52{width:208px}.w-64{width:256px}.w-72{width:288px}.w-80{width:320px}.w-9{width:36px}.w-96{width:384px}.w-\\[calc\\(100\\%-32px\\)\\]{width:calc(100% - 32px)}.w-full{width:100%}.min-w-0{min-width:0px}.min-w-48{min-width:192px}.min-w-\\[var\\(--radix-select-trigger-width\\)\\]{min-width:var(--radix-select-trigger-width)}.max-w-20{max-width:80px}.max-w-24{max-width:96px}.max-w-28{max-width:112px}.max-w-40{max-width:160px}.max-w-64{max-width:256px}.max-w-\\[80\\%\\]{max-width:80%}.max-w-\\[calc\\(100vw-16px\\)\\]{max-width:calc(100vw - 16px)}.max-w-full{max-width:100%}.max-w-lg{max-width:512px}.max-w-md{max-width:448px}.max-w-sm{max-width:384px}.flex-1{flex:1 1 0%}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.transform{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-crosshair{cursor:crosshair}.cursor-grab{cursor:grab}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.touch-pan-y{--tw-pan-y: pan-y;touch-action:var(--tw-pan-x) var(--tw-pan-y) var(--tw-pinch-zoom)}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.resize-none{resize:none}.resize{resize:both}.list-decimal{list-style-type:decimal}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.justify-start{justify-content:flex-start}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-0\\.5{gap:2px}.gap-1{gap:4px}.gap-1\\.5{gap:6px}.gap-2{gap:8px}.gap-3{gap:12px}.gap-4{gap:16px}.self-start{align-self:flex-start}.overflow-hidden{overflow:hidden}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.rounded{border-radius:4px}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:10px}.rounded-md{border-radius:8px}.rounded-sm{border-radius:6px}.rounded-t-lg{border-top-left-radius:10px;border-top-right-radius:10px}.border{border-width:1px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-r{border-right-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500{--tw-border-opacity: 1;border-color:rgb(245 158 11 / var(--tw-border-opacity, 1))}.border-amber-500\\/50{border-color:#f59e0b80}.border-destructive{--tw-border-opacity: 1;border-color:hsl(var(--destructive) / var(--tw-border-opacity, 1))}.border-input{--tw-border-opacity: 1;border-color:hsl(var(--input) / var(--tw-border-opacity, 1))}.border-primary{--tw-border-opacity: 1;border-color:hsl(var(--primary) / var(--tw-border-opacity, 1))}.border-ring{--tw-border-opacity: 1;border-color:hsl(var(--ring) / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.bg-accent{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-background{--tw-bg-opacity: 1;background-color:hsl(var(--background) / var(--tw-bg-opacity, 1))}.bg-black\\/60{background-color:#0009}.bg-card{--tw-bg-opacity: 1;background-color:hsl(var(--card) / var(--tw-bg-opacity, 1))}.bg-destructive{--tw-bg-opacity: 1;background-color:hsl(var(--destructive) / var(--tw-bg-opacity, 1))}.bg-muted{--tw-bg-opacity: 1;background-color:hsl(var(--muted) / var(--tw-bg-opacity, 1))}.bg-popover{--tw-bg-opacity: 1;background-color:hsl(var(--popover) / var(--tw-bg-opacity, 1))}.bg-primary{--tw-bg-opacity: 1;background-color:hsl(var(--primary) / var(--tw-bg-opacity, 1))}.bg-secondary{--tw-bg-opacity: 1;background-color:hsl(var(--secondary) / var(--tw-bg-opacity, 1))}.bg-secondary\\/50{background-color:hsl(var(--secondary) / .5)}.bg-transparent{background-color:transparent}.fill-foreground{fill:hsl(var(--foreground) / 1)}.fill-muted-foreground{fill:hsl(var(--muted-foreground) / 1)}.p-0\\.5{padding:2px}.p-1{padding:4px}.p-2{padding:8px}.p-3{padding:12px}.p-4{padding:16px}.p-6{padding:24px}.px-1{padding-left:4px;padding-right:4px}.px-1\\.5{padding-left:6px;padding-right:6px}.px-2{padding-left:8px;padding-right:8px}.px-2\\.5{padding-left:10px;padding-right:10px}.px-3{padding-left:12px;padding-right:12px}.px-4{padding-left:16px;padding-right:16px}.py-0\\.5{padding-top:2px;padding-bottom:2px}.py-1{padding-top:4px;padding-bottom:4px}.py-1\\.5{padding-top:6px;padding-bottom:6px}.py-2{padding-top:8px;padding-bottom:8px}.py-3{padding-top:12px;padding-bottom:12px}.py-4{padding-top:16px;padding-bottom:16px}.py-6{padding-top:24px;padding-bottom:24px}.pb-1{padding-bottom:4px}.pb-2{padding-bottom:8px}.pl-2{padding-left:8px}.pl-8{padding-left:32px}.pr-1{padding-right:4px}.pr-8{padding-right:32px}.pt-2{padding-top:8px}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.text-\\[11px\\]{font-size:11px}.text-\\[13px\\]{font-size:13px}.text-base{font-size:16px;line-height:24px}.text-lg{font-size:18px;line-height:28px}.text-sm{font-size:14px;line-height:20px}.text-xs{font-size:12px;line-height:16px}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.italic{font-style:italic}.leading-none{line-height:1}.tracking-wide{letter-spacing:.025em}.text-accent-foreground{--tw-text-opacity: 1;color:hsl(var(--accent-foreground) / var(--tw-text-opacity, 1))}.text-amber-500{--tw-text-opacity: 1;color:rgb(245 158 11 / var(--tw-text-opacity, 1))}.text-black{--tw-text-opacity: 1;color:rgb(0 0 0 / var(--tw-text-opacity, 1))}.text-card-foreground{--tw-text-opacity: 1;color:hsl(var(--card-foreground) / var(--tw-text-opacity, 1))}.text-destructive{--tw-text-opacity: 1;color:hsl(var(--destructive) / var(--tw-text-opacity, 1))}.text-destructive-foreground{--tw-text-opacity: 1;color:hsl(var(--destructive-foreground) / var(--tw-text-opacity, 1))}.text-emerald-500{--tw-text-opacity: 1;color:rgb(16 185 129 / var(--tw-text-opacity, 1))}.text-foreground{--tw-text-opacity: 1;color:hsl(var(--foreground) / var(--tw-text-opacity, 1))}.text-muted-foreground{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.text-popover-foreground{--tw-text-opacity: 1;color:hsl(var(--popover-foreground) / var(--tw-text-opacity, 1))}.text-primary-foreground{--tw-text-opacity: 1;color:hsl(var(--primary-foreground) / var(--tw-text-opacity, 1))}.text-secondary-foreground{--tw-text-opacity: 1;color:hsl(var(--secondary-foreground) / var(--tw-text-opacity, 1))}.text-sky-500{--tw-text-opacity: 1;color:rgb(14 165 233 / var(--tw-text-opacity, 1))}.opacity-0{opacity:0}.opacity-100{opacity:1}.opacity-50{opacity:.5}.opacity-70{opacity:.7}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-none{--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-1{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-amber-500\\/30{--tw-ring-color: rgb(245 158 11 / .3)}.ring-primary{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--primary) / var(--tw-ring-opacity, 1))}.ring-ring\\/40{--tw-ring-color: hsl(var(--ring) / .4)}.blur{--tw-blur: blur(8px);filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-shadow{transition-property:box-shadow;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.\\[field-sizing\\:content\\]{field-sizing:content}.react-flow{background:hsl(var(--canvas));--xy-edge-stroke-width: 2;--xy-selection-background-color: hsl(var(--ring) / .1)}.react-flow .react-flow__handle{width:11px;height:11px;min-width:0;min-height:0;border:2px solid hsl(var(--card))}.react-flow .react-flow__handle.exec{border-radius:2px;width:10px;height:10px}.react-flow .react-flow__handle:after{content:"";position:absolute;top:-7px;right:-7px;bottom:-7px;left:-7px}.react-flow__edge.selected .react-flow__edge-path{stroke-width:3.5}.react-flow__controls{overflow:hidden;border-radius:8px;border-width:1px;--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.react-flow__controls-button{background:hsl(var(--card));border-bottom-color:hsl(var(--border));color:hsl(var(--foreground));fill:currentColor}.react-flow__controls-button:hover{background:hsl(var(--accent))}.react-flow__minimap{overflow:hidden;border-radius:8px;border-width:1px;--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow);background:hsl(var(--card))}.react-flow__attribution{background:transparent}.react-flow__attribution a{color:hsl(var(--muted-foreground))}.placeholder\\:text-muted-foreground::-moz-placeholder{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.placeholder\\:text-muted-foreground::placeholder{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.hover\\:border-destructive:hover{--tw-border-opacity: 1;border-color:hsl(var(--destructive) / var(--tw-border-opacity, 1))}.hover\\:border-input:hover{--tw-border-opacity: 1;border-color:hsl(var(--input) / var(--tw-border-opacity, 1))}.hover\\:bg-accent:hover{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.hover\\:bg-accent\\/50:hover{background-color:hsl(var(--accent) / .5)}.hover\\:bg-destructive:hover{--tw-bg-opacity: 1;background-color:hsl(var(--destructive) / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:text-accent-foreground:hover{--tw-text-opacity: 1;color:hsl(var(--accent-foreground) / var(--tw-text-opacity, 1))}.hover\\:text-destructive-foreground:hover{--tw-text-opacity: 1;color:hsl(var(--destructive-foreground) / var(--tw-text-opacity, 1))}.hover\\:text-foreground:hover{--tw-text-opacity: 1;color:hsl(var(--foreground) / var(--tw-text-opacity, 1))}.hover\\:opacity-100:hover{opacity:1}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--ring) / var(--tw-ring-opacity, 1))}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:opacity-50:disabled{opacity:.5}.group:hover .group-hover\\:opacity-100{opacity:1}.data-\\[disabled\\]\\:pointer-events-none[data-disabled]{pointer-events:none}.data-\\[state\\=checked\\]\\:translate-x-4[data-state=checked]{--tw-translate-x: 16px;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[highlighted\\]\\:bg-accent[data-highlighted],.data-\\[selected\\=true\\]\\:bg-accent[data-selected=true]{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.data-\\[state\\=checked\\]\\:bg-primary[data-state=checked]{--tw-bg-opacity: 1;background-color:hsl(var(--primary) / var(--tw-bg-opacity, 1))}.data-\\[state\\=unchecked\\]\\:bg-input[data-state=unchecked]{--tw-bg-opacity: 1;background-color:hsl(var(--input) / var(--tw-bg-opacity, 1))}.data-\\[disabled\\]\\:opacity-50[data-disabled]{opacity:.5}@media(min-width:640px){.sm\\:top-3{top:12px}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:inline-flex{display:inline-flex}.sm\\:w-64{width:256px}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:px-3{padding-left:12px;padding-right:12px}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}}@media(min-width:1024px){.lg\\:flex{display:flex}}.\\[\\&\\>span\\]\\:truncate>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:px-2 [cmdk-group-heading]{padding-left:8px;padding-right:8px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:py-1\\.5 [cmdk-group-heading]{padding-top:6px;padding-bottom:6px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:text-xs [cmdk-group-heading]{font-size:12px;line-height:16px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:font-medium [cmdk-group-heading]{font-weight:500}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:text-muted-foreground [cmdk-group-heading]{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.\\[\\&_svg\\]\\:size-4 svg{width:16px;height:16px}.\\[\\&_svg\\]\\:shrink-0 svg{flex-shrink:0}';
class u$ extends HTMLElement {
  constructor() {
    super(...arguments);
    Sc(this, "root", null);
    Sc(this, "ready", !1);
    Sc(this, "isNarrow", !1);
  }
  set hass(r) {
    lD(r), this.ready || (this.ready = !0, this.render());
  }
  set narrow(r) {
    r !== this.isNarrow && (this.isNarrow = r, this.render());
  }
  connectedCallback() {
    if (!document.getElementById("hanode-styles")) {
      const r = document.createElement("style");
      r.id = "hanode-styles", r.textContent = tM + c$, document.head.appendChild(r);
    }
    this.root ?? (this.root = sM.createRoot(this)), this.render();
  }
  disconnectedCallback() {
    setTimeout(() => {
      var r;
      this.isConnected || ((r = this.root) == null || r.unmount(), this.root = null);
    });
  }
  render() {
    !this.ready || !this.root || this.root.render(
      /* @__PURE__ */ m.jsx(
        l$,
        {
          narrow: this.isNarrow,
          onMenu: () => this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 }))
        }
      )
    );
  }
}
customElements.get("hanode-panel") || customElements.define("hanode-panel", u$);
